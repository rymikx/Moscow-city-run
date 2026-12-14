// Deterministic offscreen views of the actual skinned mesh and its in-game poses.
const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:840},offline:true});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type()==='error') errors.push(m.text().slice(0,200)); });
    await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/moscow-city-run.html')).href);
    await page.waitForFunction(() => typeof PlayerController!=='undefined');
    await page.locator('#bShop').click();
    await page.locator('#shop.on').waitFor();
    if (process.env.SHOTS) await page.screenshot({path:path.join(process.env.SHOTS,'courier-shop.png')});
    await page.locator('#shopList .card').nth(1).click();
    assert.deepEqual(await page.evaluate(()=>[PlayerController.m.visible,PlayerController.courier.mesh.visible]),[true,false]);
    await page.locator('#shopList .card').first().click();
    assert.deepEqual(await page.evaluate(()=>[PlayerController.m.visible,PlayerController.courier.mesh.visible]),[false,true]);
    await page.locator('#shop [data-back]').click();
    const result = await page.evaluate(() => {
      const group = new THREE.Scene();
      group.background = new THREE.Color(0xdce5f6);
      const key = new THREE.DirectionalLight(0xfff0dd,.73);
      key.position.set(-4,6,-5);
      const rim = new THREE.DirectionalLight(0xcfe8ff,.63);
      rim.position.set(1,3,3);
      group.add(key,rim,new THREE.HemisphereLight(0xffffff,0xdfdfff,.55));
      const camera = new THREE.OrthographicCamera(-1.77,1.77,1.033,-1.033,.1,30);
      camera.position.set(0,1.15,-7);
      camera.lookAt(0,.935,0);
      const meshes=[];
      for (let i=0;i<3;i++) {
        const rig=createCourier();
        group.add(rig.mesh);
        rig.mesh.position.x=1.09-i*1.09;
        rig.mesh.rotation.y=[-.15,-1.57,3.04][i];
        rig.update({},.15,true);
        meshes.push(rig);
      }
      const render = () => {
        renderer.render(group,camera);
        return renderer.domElement.toDataURL();
      };
      const sheet=render();
      const poses=[{ph:.12},{aT:1,vy:1},{sT:1}];
      for (const [i,rig] of meshes.entries()) {
        rig.mesh.rotation.y=[-2.46,-1.29,-1.29][i];
        rig.update({ph:1,crash:0,vx:0,pulse:0,sT:0,aT:0,...poses[i]},.016,false);
      }
      camera.left=-2.2; camera.right=2.2;
      camera.top=2.2*840/1440; camera.bottom=-camera.top;
      camera.updateProjectionMatrix();
      meshes[1].mesh.position.y+=.36;
      meshes[2].mesh.position.x=-1.24;
      meshes[1].mesh.position.x=.21;
      meshes[0].mesh.position.x=1.55;
      const movement=render();
      const rig=meshes[0];
      return {sheet,movement,bones:rig.mesh.skeleton.bones.length,draws:renderer.info.render.calls};
    });
    if (process.env.SHOTS) {
      for (const name of ['sheet','movement']) {
        require('node:fs').writeFileSync(path.join(process.env.SHOTS,'courier-'+name+'.png'),
          Buffer.from(result[name].split(',')[1],'base64'));
      }
    }
    assert.equal(result.bones,14);
    assert.equal(result.draws,3);
    assert.deepEqual(errors,[]);
    console.log('Offline skin preview, switching and 3 single-draw meshes OK');
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
