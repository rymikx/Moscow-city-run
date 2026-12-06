import {open,sleep} from './lib.mjs';
const want=(process.argv[2]||'').split(',').filter(Boolean);const modes=(process.argv[3]||'game,close,solo').split(',');
const {b,pg,errs}=await open(640,400);
const ids=await pg.evaluate(()=>{const o=[];ZONES.forEach((Z,zi)=>Z.lm.forEach(([i,id,x])=>{if(!o.find(a=>a.id==id))o.push({id,zi,i,x})}));return o});
for(const L of ids){ if(want.length&&!want.includes(L.id))continue;
 for(const mode of modes){
  const r=await pg.evaluate(({zi,i,id,x,mode})=>{
   Game.start();Object.values(LMC).flat().forEach(o=>o.visible=true);if(Game.state=='pause')Game.togglePause();let st=0;for(let k=0;k<zi;k++)st+=ZONES[k].len*40;
   Game.dist=st+i*40-60;ObstacleManager.nextZ=-9999;ObstacleManager.reset();CoinManager.clear();
   WorldGenerator.segs.forEach((s,k)=>{s.g.position.z=40-k*40;WorldGenerator.reroll(s)});Game.state='pause';
   let ob=null;WorldGenerator.segs.forEach(s=>s.lm.forEach(o=>{if(LMC[id]&&LMC[id].includes(o))ob=o}));if(!ob)return{err:'not placed'};
   ob.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(ob),c=bb.getCenter(new THREE.Vector3()),sz=bb.getSize(new THREE.Vector3());Env.update(Game.dist+110);
   const side=Math.sign(x)||1;
   if(mode=='game'){cam.position.set(0,4.6,c.z+Math.max(46,sz.y*1.0));cam.lookAt(c.x*.85,Math.min(sz.y*.4,22),c.z);cam.fov=62}
   else if(mode=='close'){const D=Math.max(22,Math.max(sz.y,sz.z)*1.25);cam.position.set(c.x-side*Math.min(D*.55,Math.abs(c.x)),Math.max(5,sz.y*.42),c.z+D*.9);cam.lookAt(c.x,sz.y*.42,c.z);cam.fov=50}
   else{WorldGenerator.segs.forEach(s=>{s.b.forEach(m=>m.visible=false);s.lm.forEach(o=>{if(o!==ob)o.visible=false});s.bb.forEach(x=>x.visible=false);s.br.visible=false});Env.update(5);scene.fog.far=1e5;const D=Math.max(34,sz.y*1.25,sz.z*1.1);cam.position.set(c.x+D*.2*(-side),Math.max(6,sz.y*.4),c.z+D);cam.lookAt(c.x,sz.y*.42,c.z);cam.fov=50}
   sky.position.copy(cam.position);cam.updateProjectionMatrix();return{size:[sz.x,sz.y,sz.z].map(v=>+v.toFixed(1)),minY:+bb.min.y.toFixed(2),xr:[+bb.min.x.toFixed(1),+bb.max.x.toFixed(1)]}},{...L,mode});
  await sleep(350);await pg.screenshot({path:`t2_${L.id}_${mode}.png`});if(mode==modes[0])console.log(L.id,JSON.stringify(r));
 }}
console.log('errs',JSON.stringify(errs));await b.close();
