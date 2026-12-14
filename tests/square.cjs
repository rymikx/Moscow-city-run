const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    const page = await browser.newPage({offline:true,locale:'ru-RU'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if(m.type()==='error') errors.push(m.text().slice(0,200)); });
    const url = pathToFileURL(path.resolve(__dirname,'../dist/moscow-city-run.html')).href;
    await page.goto(url);
    await page.waitForFunction(()=>typeof WorldGenerator!=='undefined');
    const segments=await page.evaluate(()=>{
      const s=WorldGenerator.segs[2];
      const check=()=>[s.tr.material===Square.road,s.wall.visible,s.street.visible,s.poles.visible];
      const states=[check()];
      for(const distance of [ZSEG[0],ZSEG[0]+ZSEG[1],ZTOT]){
        Game.dist=distance;
        WorldGenerator.reroll(s);
        states.push(check());
      }
      Game.dist=0;
      return states;
    });
    assert.deepEqual(segments,[[true,true,true,false],[false,true,false,true],
      [false,false,false,true],[true,true,true,false]]);
    // Freeze the game clock for camera and clearance checks.
    await page.evaluate(()=>{
      window.requestAnimationFrame=()=>{};
      Game.start();
      for(let i=0;i<30;i++) Game.update(.016);
    });
    for(const [width,height] of [[1280,720],[390,844],[740,360]]){
      await page.setViewportSize({width,height});
      const result=await page.evaluate(()=>{
        resize();
        for(let i=0;i<45;i++) Game.cam(.016);
        renderer.render(scene,cam);
        const point=new THREE.Vector3();
        const feet=point.set(0,0,0).project(cam).y;
        const head=point.set(0,1.8,0).project(cam).y;
        const edge=point.set(LANE+.45,.86,0).project(cam).x;
        return {feet,head,edge,calls:renderer.info.render.calls};
      });
      console.log('Square viewport',width,height,'calls',result.calls);
      assert.ok(result.head>result.feet && result.feet>-.96 && result.head<.6);
      assert.ok(result.edge<.98);
      if(process.env.SHOTS) await page.screenshot({path:path.join(process.env.SHOTS,'square'+width+'.png')});
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
