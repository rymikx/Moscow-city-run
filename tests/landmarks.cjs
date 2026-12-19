const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
const fs=require('node:fs');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    for(const viewport of [{width:1080,height:608},{width:390,height:844}]){
      const errors=[];
      const page=await browser.newPage({offline:true,viewport});
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200));});
      await page.addInitScript(()=>{
        let seed=8735;
        Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      });
      await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/moscow-city-run.html')).href);
      const result=await page.evaluate(shots=>{
        window.requestAnimationFrame=()=>{};
        Game.start();
        const stats=[],ids=['tower2','tower','gum'];
        const portrait=innerWidth<innerHeight;
        function canvas(width,height){
          const c=document.createElement('canvas');
          c.width=width;c.height=height;
          return c.getContext('2d');
        }
        const w=portrait?190:420,h=portrait?411:236;
        const route=canvas(w*3,h*3);
        const studio=canvas(1440,540);
        const display=new THREE.Scene();
        display.background=new THREE.Color(0xc3deed);
        display.add(new THREE.HemisphereLight(0xfffaf5,0xeccbcc,.83));
        const sun=new THREE.DirectionalLight(0xfff1de,1.05);
        sun.position.set(-5,7,5);
        display.add(sun);
        for(const [index,id] of ids.entries()){
          const [segment,,side]=ZONES[0].lm.find(([,key])=>key===id);
          const model=LM[id]();
          const box=new THREE.Box3().setFromObject(model);
          const size=box.getSize(new THREE.Vector3());
          let meshes=0,dials=0,triangles=0;
          model.traverse(o=>{
            if(!o.isMesh)return;
            meshes++;
            if(o.material===CLK)dials++;
            triangles+=(o.geometry.index||o.geometry.attributes.position).count/3;
          });
          if(!size.toArray().every(n=>Number.isFinite(n)&&n>0)||Math.abs(box.min.y)>.01)
            throw Error('Invalid bounds or floating base '+id);
          // Keep the entire footprint inside a 40 m segment with up to 3 m jitter.
          if(Math.max(-box.min.x,box.max.x)+3>20)throw Error('Crosses segment '+id);
          if(meshes>8||triangles>12000)throw Error('Geometry budget exceeded '+id);
          if(dials!==(id==='tower'?4:0))throw Error('Wrong dial count '+id);
          stats.push({id,meshes,triangles,dials,size:size.toArray().map(n=>n.toFixed(1))});
          if(!portrait && shots){
            display.add(model);
            const width=index===2?780:330;
            const elevation=id==='gum'?.26:.12;
            const extent=Math.max(size.y+size.z*elevation,(size.x+size.z*.3)*540/width)*.55;
            const span=extent*innerWidth/innerHeight;
            const camera=new THREE.OrthographicCamera(-span,span,extent,-extent,.1,250);
            const center=box.getCenter(new THREE.Vector3());
            camera.position.copy(center).add(new THREE.Vector3(36,elevation*100,100));
            camera.lookAt(center);
            renderer.render(display,camera);
            const el=renderer.domElement,sw=el.height*width/540;
            studio.drawImage(el,(el.width-sw)/2,0,sw,el.height,index*330,0,width,540);
            display.remove(model);
          }
          Game.dist=segment*40-80;
          Game.clearAll();
          Game.sp=19;
          Env.update(Game.dist);
          for(let k=0;k<36;k++)Game.cam(.016);
          const s=WorldGenerator.segs.find(s=>s.lm.some(o=>o.userData.placeId===id));
          const active=s.lm.find(o=>o.userData.placeId===id);
          const worldBox=new THREE.Box3().setFromObject(active);
          if(side>0?worldBox.min.x<4.8:worldBox.max.x> -4.8)throw Error('Road overlap '+id);
          const vertices=s.street.geometry.attributes.position;
          const point=new THREE.Vector3();
          s.street.updateWorldMatrix(true,false);
          for(let j=0;j<vertices.count;j++){
            point.fromBufferAttribute(vertices,j).applyMatrix4(s.street.matrixWorld);
            if(worldBox.containsPoint(point))throw Error('Lamp or bollard inside '+id);
          }
          if(model===active||model.children[0].geometry!==active.children[0].geometry)
            throw Error('Geometry should be shared between distinct instances '+id);
          const relief=active.getObjectByName('relief');
          const start=s.g.position.z;
          for(const [quality,z,visible] of [['high',-120,false],['high',-45,true],
            ['low',-45,false],['high',-45,true]]){
            Save.d.quality=quality;
            s.g.position.z=z;
            WorldGenerator.animate(.016);
            if(relief.visible!==visible||!model.getObjectByName('relief').visible)
              throw Error('Unexpected relief visibility '+id);
          }
          s.g.position.z=start;
          let inFrame=false;
          for(let k=0;k<=64;k++){
            if(k){WorldGenerator.update(1);Game.dist++;}
            WorldGenerator.animate(1/19);
            const column=[8,36,55].indexOf(k);
            if(column<0)continue;
            PlayerController.animate(.016,false);
            Game.cam(.016);
            sky.position.copy(cam.position);
            renderer.render(scene,cam);
            const center=new THREE.Box3().setFromObject(active).getCenter(point).project(cam);
            if(Math.abs(center.x)<.95&&Math.abs(center.y)<.95&&Math.abs(center.z)<1)inFrame=true;
            if(shots)route.drawImage(renderer.domElement,column*w,index*h,w,h);
          }
          if(!inFrame)throw Error("Outside camera view "+id);
        }
        return {stats,route:shots&&route.canvas.toDataURL(),studio:shots&&!portrait&&studio.canvas.toDataURL()};
      },!!process.env.SHOTS);
      if(viewport.width>500)console.table(result.stats);
      for(const key of ['studio','route'])if(result[key]){
        const filename=(process.env.VIEW||'landmarks')+'-'+key+viewport.width+'.png';
        fs.writeFileSync(path.join(process.env.SHOTS,filename),Buffer.from(result[key].split(',')[1],'base64'));
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
