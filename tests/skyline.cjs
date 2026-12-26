const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const errors=[];
    const page=await browser.newPage({offline:true});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160));});
    await page.addInitScript(()=>{
      let seed=981;
      Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    });
    await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/moscow-city-run.html')).href);
    await page.evaluate(()=>{
      window.requestAnimationFrame=()=>{};
      Game.start();
      Game.sp=21;
    });
    for(const [width,height] of [[1080,608],[390,844]]){
      await page.setViewportSize({width,height});
      const result=await page.evaluate(capture=>{
        resize();
        const narrow=innerWidth<innerHeight;
        const sheet=document.createElement('canvas');
        const w=narrow?212:480,h=narrow?459:270;
        sheet.width=w*3;
        sheet.height=h*3;
        const ctx=sheet.getContext('2d');
        const ids=['ferris','fed','evo','merc','oko','ostankino','imperia','tower4','tower5'];
        const costs=[];
        for(const [index,id] of ids.entries()){
          const zone=ZONES.findIndex(z=>z.lm.some(entry=>entry[1]===id));
          const row=ZONES[zone].lm.find(entry=>entry[1]===id);
          const distance=ZSEG.slice(0,zone).reduce((a,b)=>a+b,0)+40*row[0];
          const approach=id.startsWith('tower')?74:id==='ferris'?(narrow?135:100):narrow?121:153;
          const start=Math.ceil(approach/40)*40;
          Game.dist=distance-start;
          Game.clearAll();
          for(let step=start;step>approach;step--){
            WorldGenerator.update(1);
            Game.dist++;
          }
          Env.update(Game.dist+110);
          for(let i=0;i<60;i++)Game.cam(1/60);
          WorldGenerator.animate(1/60);
          const model=WorldGenerator.segs.flatMap(s=>s.lm).find(m=>m.userData.placeId===id);
          if(!model)throw Error('Missing '+id);
          if(id==='ferris'){
            const batches=model.children.filter(c=>c.name==='cabins');
            const m=new THREE.Matrix4();
            if(batches.length!==2)throw Error('Missing wheel cabins');
            for(const batch of batches){
              batch.getMatrixAt(0,m);
              const y=m.elements[13];
              model.userData.anim(1);
              batch.getMatrixAt(0,m);
              if(m.elements[13]===y||batch.count!==24||m.elements[5]!==1)
                throw Error('Wheel motion or cabin orientation');
            }
          }
          sky.position.copy(cam.position);
          renderer.render(scene,cam);
          const box=new THREE.Box3().setFromObject(model);
          const center=box.getCenter(new THREE.Vector3()).project(cam);
          if(Math.abs(center.x)>=1||Math.abs(center.y)>=1||center.z>1)
            throw Error('Landmark out of frame '+id);
          if(box.min.x<5&&box.max.x>-5)throw Error('Road blocked by '+id);
          const meshes=model.children.length;
          if(meshes>6)throw Error('Unbatched '+id);
          costs.push([id,renderer.info.render.calls,renderer.info.render.triangles]);
          const cols=3;
          ctx.drawImage(renderer.domElement,index%cols*w,Math.floor(index/cols)*h,w,h);
        }
        return {costs,photo:capture?sheet.toDataURL():null};
      },!!process.env.SHOTS);
      console.log(width,result.costs);
      if(result.photo)fs.writeFileSync(path.join(process.env.SHOTS,'city-'+width+'.png'),
        Buffer.from(result.photo.split(',')[1],'base64'));
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
