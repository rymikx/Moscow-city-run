const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const THREE = require('three');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const bytes = fs.readFileSync(path.join(root,'assets/courier.glb'));

// Exercise a standard reader independently of the embedded game's reader.
global.THREE = THREE;
require(path.join(path.dirname(require.resolve('three')),'../examples/js/loaders/GLTFLoader.js'));
async function main() {
  const model = await new Promise((resolve,reject) => new THREE.GLTFLoader().parse(
    bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'',resolve,reject));
  assert.deepEqual(model.animations.map(a=>a.name),['Run','Idle','Jump','Slide','Impact','Cheer']);
  const imported = model.scene.getObjectByName('Courier');
  assert.equal(imported.skeleton.bones.length,14);
  const mixer = new THREE.AnimationMixer(model.scene);
  for (const clip of model.animations) {
    assert.ok(clip.validate());
    const action=mixer.clipAction(clip);
    action.clampWhenFinished=true;
    action.setLoop(THREE.LoopOnce,1).play();
    const heights=[];
    for(const t of clip.tracks[0].times) {
      mixer.setTime(t);
      model.scene.updateMatrixWorld(true);
      const point=new THREE.Vector3();
      let low=Infinity, high=-Infinity;
      for(let i=0;i<imported.geometry.attributes.position.count;i++) {
        imported.boneTransform(i,point);
        low=Math.min(low,point.y);
        high=Math.max(high,point.y);
      }
      heights.push([+low.toFixed(3),+high.toFixed(3)]);
    }
    assert.ok(heights.every(([lo,hi])=>lo>=-.005 && hi<2.6 && hi>lo),clip.name);
    if(clip.name==='Slide') assert.ok(heights[8][1]<=.8);
    if(clip.name==='Jump') assert.ok(heights[4][0]>.8);
    if(clip.name==='Impact') assert.ok(heights.at(-1)[1]<.8);
    action.stop();
  }
  const html = fs.readFileSync(path.join(root,'dist/moscow-city-run.html'),'utf8');
  const js = html.slice(html.indexOf('function createCourier()'),html.indexOf('/* ================= PLAYER'));
  const rig = vm.runInNewContext(js+'\ncreateCourier()', {THREE, atob, clamp:THREE.MathUtils.clamp,lerp:THREE.MathUtils.lerp});
  const mesh = rig.mesh;
  const {position,skinWeight,skinIndex} = mesh.geometry.attributes;
  assert.equal(position.count,imported.geometry.attributes.position.count);
  assert.deepEqual([...position.array],[...imported.geometry.attributes.position.array]);
  for(let i=0;i<position.count;i++){
    const weights = new THREE.Vector4().fromBufferAttribute(skinWeight,i);
    assert.ok(Math.abs(weights.toArray().reduce((a,b)=>a+b)-1)<1e-6);
    assert.ok(new THREE.Vector4().fromBufferAttribute(skinIndex,i).toArray().every(j=>j<14));
  }
  const v = new THREE.Vector3();
  function bounds(state) {
    rig.update({ph:0,crash:0,vx:0,pulse:0,sT:0,aT:0,vy:0,...state},.016,false);
    mesh.updateMatrixWorld(true);
    let min=Infinity, max=-Infinity;
    for(let i=0;i<position.count;i++){
      mesh.boneTransform(i,v);
      v.applyMatrix4(mesh.matrixWorld);
      min=Math.min(min,v.y);
      max=Math.max(max,v.y);
    }
    assert.ok(Number.isFinite(min) && Number.isFinite(max));
    return [min,max].map(y=>+y.toFixed(3));
  }
  const sweep = f => Array.from({length:13},(_,i)=>bounds(f(i/12)));
  const samples = {
    run:sweep(t=>({ph:t*Math.PI*2})),
    slide:sweep(t=>({sT:t})),
    fall:sweep(t=>({crash:t})), side:sweep(t=>({crash:t,ct:'side',cd:1})),
    otherSide:sweep(t=>({crash:t,ct:'side',cd:-1})),
    tumble:sweep(t=>({crash:t,ct:'tumble',cd:1})),
    back:sweep(t=>({crash:t,ct:'back'})), lane:sweep(t=>({vx:19,ph:t*Math.PI*2})),
    jump:sweep(t=>({vy:15.5-31*t,aT:1})), cheer:sweep(t=>({pulse:t*.6}))
  };
  for (const [name,states] of Object.entries(samples)) {
    const bottom = Math.min(...states.map(([y])=>y));
    assert.ok(bottom >= -.021, name+' penetrates the road by '+(-bottom)+' m');
  }
  for(const frame of [0,6,12]){
    assert.ok(Math.abs(samples.run[frame][0])<.005,'shoe misses its contact frame');
  }
  assert.ok(samples.slide.at(-1)[1]<=.8,'slide exceeds clearance');
  assert.ok(samples.jump[6][0]>.08,'knees do not tuck during jump');
  console.log('GLB import, weights, stride, slide, jump, turns and impacts OK');
}
main().catch(e=>{console.error(e.message.slice(0,320),e.stack.split('\n').slice(-3));process.exitCode=1;});
