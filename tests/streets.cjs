const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
const fs=require('node:fs');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const errors=[];
    const portrait=!!process.env.STREET_MOBILE;
    const page=await browser.newPage({offline:true,viewport:portrait?{width:390,height:844}:{width:1080,height:608}});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200));});
    await page.addInitScript(()=>{
      let seed=8735;
      Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    });
    await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/moscow-city-run.html')).href);
    const results=await page.evaluate(capture=>{
      window.requestAnimationFrame=()=>{};
      Game.start();
      Game.sp=19;
      const stats=[],photos={};
      const sheet=document.createElement('canvas');
      const w=innerWidth<innerHeight?211:530,h=innerWidth<innerHeight?457:300;
      const columns=innerWidth<innerHeight?4:2;
      sheet.width=w*columns;sheet.height=h*(8/columns);
      const ctx=sheet.getContext('2d');
      const samples=[0,11,14,9,13,16,11];
      function picture(i,segment,index) {
        const d=ZSEG.slice(0,i).reduce((a,b)=>a+b,0)+segment*40+2;
        Game.dist=d;
        Game.clearAll();
        PlayerController.ph=.14;
        PlayerController.animate(.016,false);
        Env.update(d+110);
        ObstacleManager.spawn('duck',-LANE,-15);
        ObstacleManager.spawn('barr',0,-11);
        ObstacleManager.spawn('bus',LANE,-26);
        for(let k=0;k<36;k++)Game.cam(.016);
        sky.position.copy(cam.position);
        renderer.render(scene,cam);
        stats.push([i,renderer.info.render.calls,renderer.info.render.triangles]);
        if(index!==undefined) {
          ctx.drawImage(renderer.domElement,index%columns*w,Math.floor(index/columns)*h,w,h);
          photos[index]=renderer.domElement.toDataURL();
        }
      }
      samples.forEach((s,i)=>picture(i,s,i));
      picture(5,25,7);
      photos.sheet=sheet.toDataURL();
      // A low profile must actually reduce tree geometry, including after a
      // quality change while a segment is still in view.
      const cost=[];
      for(const quality of ['high','low']){
        Save.d.quality=quality;
        applyGraphics();
        Game.dist=ZSEG[0]+40*12;
        Game.clearAll();
        WorldGenerator.animate(.016);
        const grove=WorldGenerator.segs[1].trees;
        if(!grove.count)throw Error('Missing garden trees');
        cost.push(grove.geometry.attributes.position.count/3);
        if(grove.castShadow!==(quality==='high'))throw Error('Invalid tree shadow profile');
      }
      const s=WorldGenerator.segs[1],matrix=new THREE.Matrix4();
      const bounds=new THREE.Box3();
      const samplesChecked=new Set();
      const walks=new Map(),gardens=new Map();
      const landmarks=new Map();
      let segments=0;
      for(let d=0;d<ZTOT;d+=40){
        Game.dist=d;
        segments++;
        WorldGenerator.reroll(s);
        const zone=zoneAt(d).zi;
        samplesChecked.add(zone);
        for(const obj of s.lm){
          const id=obj.userData.placeId;
          if(landmarks.has(id))throw Error('Repeated '+id+' at '+landmarks.get(id)+' and '+d);
          landmarks.set(id,d);
        }
        if(s.wt.visible!==(zone===5))throw Error('Unexpected river at '+d);
        if(s.poles.visible!==(zone!==0))throw Error('Wrong street light at '+d);
        if(s.poles.children.filter(c=>c.visible).length!==1)throw Error('Duplicated lights');
        const festoon=zone===4&&ZONES[zone].lm.some(([i,id])=>
          (id==='tsoi'||id==='turandot'||id==='matry')&&i===Math.floor(zoneAt(d).local/40)+1);
        if(s.poles.getObjectByName('festoon').visible!==festoon||s.pools.visible===festoon)
          throw Error('Wrong Arbat garland or light pools after recycling at '+d);
        const segment=Math.floor(zoneAt(d).local/40);
        const plot=ZONES[zone].walk?.[segment];
        if(s.walk.visible!==!!plot||s.poles.scale.x!==(zone===4&&segment===14?-1:1))
          throw Error('Arbat scenery not reset at '+d);
        if(zone===4&&s.tr.material!==ROAD[segment<24?2:1])throw Error('Arbat paving at '+d);
        if(plot){
          const [kind,side]=plot;
          const visible=s.walk.children.filter(o=>o.visible);
          if(visible.length!==1||visible[0].name!==kind||s.walk.scale.x!==side||s.bb[side>0?1:0].visible)
            throw Error('Wrong or obscured display at '+d);
          const item=visible[0];
          const garden=['parterre','avenue','grove'].includes(kind);
          const pool=garden?gardens:walks;
          if(pool.has(kind)&&pool.get(kind)!==item)throw Error('Unpooled '+kind);
          pool.set(kind,item);
          s.g.updateMatrixWorld(true);
          const area=new THREE.Box3().setFromObject(item);
          if(garden){
            if((side>0?area.min.x:-area.max.x)<7||Math.max(-area.min.x,area.max.x)>17.5||
               area.min.z< -5.1||area.max.z>15.1||area.max.y>3.5||item.children.length!==1)
              throw Error('Garden outside plot '+kind+' '+JSON.stringify(area));
          }else if((side>0?area.min.x:-area.max.x)<6.5||Math.max(-area.min.x,area.max.x)>11.99||
             area.min.y<-.001||area.min.y>.001||Math.max(-area.min.z,area.max.z)>6)
            throw Error('Arbat display outside pavement '+kind+' '+JSON.stringify(area));
          for(const obj of [...s.b,...s.lm,...s.bb])
            if(obj.visible&&area.intersectsBox(new THREE.Box3().setFromObject(obj)))
              throw Error('Pavement display overlaps neighbouring object at '+d);
          if(item.children.length>2)throw Error('Too many meshes in '+kind);
        }
        if(s.trees.count>6)throw Error('Excess tree instances');
        for(let i=0;i<s.trees.count;i++){
          s.trees.getMatrixAt(i,matrix);
          const x=matrix.elements[12];
          if(plot&&x*plot[1]>0)throw Error('Tree in display at '+d);
          if(Math.abs(x)<6.4)throw Error('Tree in road');
          if(s.lm.some(o=>Math.abs(o.position.x)<15&&o.position.x*x>0))
            throw Error('Tree in monument corridor');
        }
        for(const mesh of s.b){
          if(!mesh.visible)continue;
          if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
          mesh.updateMatrix();
          bounds.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrix);
          if(bounds.min.x<4.4 && bounds.max.x> -4.4)throw Error('Building inside road');
          if(Math.max(Math.abs(bounds.min.z),Math.abs(bounds.max.z))>20.01)
            throw Error('Building crosses segment at '+d);
        }
      }
      if(landmarks.size!==49)throw Error('Expected 49 unique landmarks, got '+landmarks.size);
      // Recycle real segments at variable speeds. Checking only the static
      // schedule misses drift at cell boundaries and the wrap to the start.
      const passed=[];
      const record=id=>passed.push(id);
      Bus.on('landmark',record);
      Game.dist=0;
      Game.clearAll();
      while(Game.dist<3*ZTOT){
        const step=Game.dist<5000?.27:Game.dist<12000?1.33:2.47;
        WorldGenerator.update(step);
        Game.dist+=step;
      }
      if(passed.join()!==[...landmarks.keys()].join())
        throw Error('Unexpected landmark sequence over three laps: '+passed.join());
      // Rebuild the active window with the last tower just ahead, then
      // cross the boundary after a pause and verify that no museum reappears.
      passed.length=0;
      Game.dist=ZTOT-240;
      Game.clearAll();
      Game.togglePause();
      Game.update(1);
      Game.togglePause();
      if(Game.dist!==ZTOT-240)throw Error('Route shifted while paused');
      for(let i=0;i<400;i++){
        WorldGenerator.update(1);
        Game.dist++;
      }
      if(passed.join()!=='imperia')throw Error('Rebuilt route repeated '+passed.join());
      Game.dist=0;
      Game.clearAll();
      if(!WorldGenerator.segs.some(seg=>seg.lm.some(o=>o.userData.placeId==='hist')))
        throw Error('Missing museum on restart');
      if(gardens.size!==3||walks.size!==2||s.walk.children.length!==walks.size+gardens.size)throw Error('Missing Arbat terrace or gallery');
      for(const obj of [s.br,...s.poles.children]){
        obj.traverse(mesh=>{
          if(!mesh.isMesh)return;
          const p=mesh.geometry.attributes.position;
          for(let i=0;i<p.count;i++){
            if(Math.abs(p.getX(i))<4.4 && p.getY(i)<7.8)
              throw Error('Not enough clearance for roof jumps '+[obj.name,p.getX(i),p.getY(i)]);
          }
        });
      }
      Env.update(ZSEG.slice(0,6).reduce((a,b)=>a+b,0));
      if(!s.pools.material.visible||s.pools.material.opacity<=0)throw Error('Missing night lighting');
      Env.update(0);
      if(s.pools.material.visible)throw Error('Daytime lamp glare');
      if(capture){
        Save.d.quality='high';
        applyGraphics();
        const start=ZSEG.slice(0,4).reduce((a,b)=>a+b,0);
        for(const [key,index] of [['gallery',5],['terrace',15]]){
          Game.dist=start+index*40-40;
          Game.clearAll();
          WorldGenerator.update(23);
          Game.dist+=23;
          Env.update(Game.dist);
          for(let k=0;k<36;k++)Game.cam(.016);
          WorldGenerator.animate(1/60);
          sky.position.copy(cam.position);
          renderer.render(scene,cam);
          photos[key]=renderer.domElement.toDataURL();
        }
      }
      return {stats,photos,cost,segments,zones:samplesChecked.size};
    },!!process.env.SHOTS);
    console.log('Zone, calls, triangles',JSON.stringify(results.stats));
    if(process.env.SHOTS)for(const [id,png] of Object.entries(results.photos)){
      fs.writeFileSync(path.join(process.env.SHOTS,(process.env.VIEW||'street')+id+'.png'),Buffer.from(png.split(',')[1],'base64'));
    }
    assert.equal(results.stats.length,8);
    assert.equal(results.zones,7);
    assert.equal(results.segments,248);
    assert.ok(results.cost[0]>results.cost[1]);
    console.log('Tree triangles, high / low',results.cost);
    // Rotate in place, including the 2:3 intermediate layout. The water must
    // stay flush with both banks, and landmarks retain their discovery offsets.
    for(const pair of [['cathedral','peter'],['ferris','stalinK']]){
      const before=await page.evaluate(([first])=>{
        const index=ZONES[5].lm.find(row=>row[1]===first)[0];
        Game.dist=ZSEG.slice(0,5).reduce((a,b)=>a+b,0)+40*index;
        Game.clearAll();
        return [Game.dist,Save.d.places.slice()];
      },pair);
      let original;
      for(const [width,height] of [[1080,608],[390,844],[560,840],[1080,608]]){
        await page.setViewportSize({width,height});
        await page.waitForFunction(()=>cam.aspect===innerWidth/innerHeight,null,{polling:50,timeout:4000});
        const result=await page.evaluate(ids=>{
          scene.updateMatrixWorld(true);
          const pose=[],view=[],point=new THREE.Vector3();
          let span;
          for(const s of WorldGenerator.segs){
            if(!s.wt.visible)continue;
            const water=new THREE.Box3().setFromObject(s.water);
            if(Math.abs(water.max.x+9)>.001||Math.abs(s.bank.position.x-water.min.x)>.001||
              Math.abs(water.max.z-water.min.z-40)>.001||span!==undefined&&Math.abs(span-water.min.x)>.001)
              throw Error('Break in embankment at '+s.g.position.z);
            span=water.min.x;
            for(const i of [12,14]){
              const house=s.b[i];
              if(house.visible&&new THREE.Box3().setFromObject(house).max.x>=span)
                throw Error('Background house crossed the river');
            }
            for(const o of s.lm){
              const id=o.userData.placeId;
              if(!ids.includes(id))continue;
              if(o.scale.x!==o.scale.y||o.scale.x!==o.scale.z)throw Error('Distorted '+id);
              // Rotated bounding boxes can extend over water at an empty corner.
              // Test the actual vertices, including the steps and the ticket booth.
              o.traverse(mesh=>{
                if(!mesh.isMesh)return;
                const p=mesh.geometry.attributes.position;
                for(let i=0;i<p.count;i++){
                  point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);
                  if(id==='peter'?point.x<=water.min.x||point.x>=water.max.x:point.x>=water.min.x)
                    throw Error('Wrong side of bank '+id+' '+point.x+' / '+water.min.x);
                }
              });
              pose.push([id,o.uuid,o.position.z]);
              view.push([o.position.x,o.scale.x]);
            }
          }
          return {pose,span,view,state:[Game.dist,Save.d.places]};
        },pair);
        assert.deepEqual(result.pose.map(row=>row[0]),pair);
        assert.deepEqual(result.state,before);
        if(!original)original=result;
        assert.deepEqual(result.pose,original.pose);
        if(width===1080)assert.deepEqual(result,original);
        else {
          assert.ok(result.span>original.span);
          result.view.forEach(([x,scale],i)=>{
            assert.ok(x>original.view[i][0]&&scale<original.view[i][1]);
          });
        }
      }
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
