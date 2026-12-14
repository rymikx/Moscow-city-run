const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const page=await browser.newPage({offline:true,locale:'ru-RU'});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,200));});
    await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/moscow-city-run.html')).href);
    await page.waitForFunction(()=>typeof ObstacleManager!=='undefined');
    await page.evaluate(()=>{
      window.requestAnimationFrame=()=>{};
      Game.start();
      ObstacleManager.nextZ=-999;
      for(let i=0;i<32;i++)Game.update(.016);
    });
    for(const [width,height] of [[1280,720],[390,844]]){
      await page.setViewportSize({width,height});
      for(const row of [['train','taxi','bus'],['truck','cont','garage'],['duck','barr','stall'],['gate'],['crate','barr','train']]){
        const count=await page.evaluate(keys=>{
          resize();
          for(let i=0;i<50;i++)Game.cam(.016);
          ObstacleManager.reset();
          for(let i=0;i<keys.length;i++){
            const id=keys[i];
            const x=keys.length===1?0:(i-1)*LANE;
            const front=keys.length===1?4:4.7+(i===1?-.61:0);
            ObstacleManager.spawn(id,x,-front-OB[id].len/2,id==='train'&&keys[0]==='crate');
          }
          Rails.update(0);
          renderer.render(scene,cam);
          return ObstacleManager.act.length;
        },row);
        assert.equal(count,row.length);
        if(process.env.SHOTS)await page.screenshot({path:path.join(process.env.SHOTS,row[0]+width+'.png')});
      }
    }
    const checks=await page.evaluate(()=>{
      const p=PlayerController,manager=ObstacleManager;
      const results=[];
      for(const [id,d] of Object.entries(OBSTACLES)){
        manager.reset();
        manager.spawn(id,0,0,false);
        const obstacle=manager.act[0];
        p.reset();p.x0=p.y0=p.z0=0;
        if(!Game.sweep(obstacle))throw Error(id+' has no frontal collision');
        if(d.solid){
          p.y=d.y1+.01;p.vy=-2;
          p.step(.02);
          if(p.ride!==obstacle||p.y!==d.y1||!p.grounded)throw Error(id+' landing');
          p.animate(.02,false);
          if(p.g.position.y!==d.y1)throw Error(id+' roof offset');
          obstacle.z=d.len;
          p.step(.016);
          if(p.ride||p.grounded||p.y>=d.y1)throw Error(id+' roof exit');
        }else if(d.y0>0){
          p.sl=.5;
          if(Game.sweep(obstacle))throw Error(id+' blocks slide');
        }else{
          p.y=p.y0=1.15;
          if(Game.sweep(obstacle))throw Error(id+' blocks jump');
        }
        manager.reset();
        manager.spawn(id,0,-10,true);
        if(manager.act[0].g!==obstacle.g)throw Error(id+' pool');
        results.push(id);
      }
      manager.reset();
      manager.nextZ=-999;
      manager.spawn('train',0,-44,true);
      manager.update(0,0);
      const signal=manager.act[0].g.userData.signal;
      if(signal.part.geometry!==signal.moving)throw Error('Missing approach signal');
      const n=Rails.tiles.count;
      if(n<6)throw Error('Incomplete rail approach');
      const matrix=new THREE.Matrix4();
      Rails.tiles.getMatrixAt(0,matrix);
      const start=matrix.elements[14];
      manager.update(.1,2);
      Rails.tiles.getMatrixAt(0,matrix);
      if(Math.abs(matrix.elements[14]-start-2)>.001||Math.abs(manager.act[0].z+41.1)>.001)
        throw Error('Train and rail relative motion');
      manager.reset();
      if(Rails.tiles.count||Rails.tiles.visible)throw Error('Tracks after reset');
      manager.spawn('train',0,-44,false);
      if(signal.part.geometry!==signal.normal)throw Error('Stale approach signal');
      return results;
    });
    assert.equal(checks.length,11);
    assert.deepEqual(errors,[]);
    console.log('Offline traffic, roof contacts, clearance and reuse OK');
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
