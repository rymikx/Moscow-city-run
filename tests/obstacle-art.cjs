const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const THREE=require('three');

const modules=['systems/obstacle_mesh','systems/vehicles','systems/23_obstacles','config/24_obstacles_patterns'];
const source=modules.map(file=>fs.readFileSync(path.join(__dirname,'../src/'+file+'.js'),'utf8')).join('\n');
const defs=vm.runInNewContext(source+'\nOBSTACLES',{THREE,LANE:2.2,M:(color,options)=>new THREE.MeshStandardMaterial({color,...options})});
const ray=new THREE.Raycaster();
const close=(a,b,label)=>assert.ok(Math.abs(a-b)<.001,label+' '+a+' vs '+b);
for(const [id,d] of Object.entries(defs)){
  const g=d.b(),other=d.b();
  const bounds=new THREE.Box3().setFromObject(g);
  close(bounds.max.y,d.y1,id+' top');
  close(bounds.min.y,0,id+' base');
  close(bounds.min.z,-d.len/2,id+' rear');
  close(bounds.max.z,d.len/2,id+' nose');
  close(bounds.max.x,d.hw,id+' right');
  close(bounds.min.x,-d.hw,id+' left');
  assert.ok(g.children.length<=3,id+' geometry batches');
  if(id==='train'){
    const signal=g.userData.signal;
    assert.equal(signal.part.geometry,signal.normal);
    assert.equal(signal.moving,other.userData.signal.moving);
    assert.ok(signal.moving.index.count>signal.normal.index.count);
  }
  for(const [i,child] of g.children.entries()){
    assert.equal(child.geometry,other.children[i].geometry);
    if(child.name==='paint')assert.notEqual(child.material,other.children[i].material);
    for(const attr of Object.values(child.geometry.attributes))assert.ok(attr.array.every(Number.isFinite));
  }
  if(d.solid){
    ray.set(new THREE.Vector3(0,6,0),new THREE.Vector3(0,-1,0));
    const top=ray.intersectObject(g,true)[0];
    assert.ok(top,id+' missing roof');
    close(top.point.y,d.y1,id+' landing');
  }
  if(d.y0>0){
    for(const x of (id==='gate'?[-2.2,0,2.2]:[0])){
      ray.set(new THREE.Vector3(x,.3,0),new THREE.Vector3(0,1,0));
      const opening=ray.intersectObject(g,true)[0];
      assert.ok(opening);
      close(opening.point.y,d.y0,id+' clearance');
    }
  }
  const triangles=g.children.reduce((sum,c)=>sum+c.geometry.index.count/3,0);
  console.log(id,triangles,'triangles in',g.children.length,'batches');
}
