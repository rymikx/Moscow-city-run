const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(process.env.GAME||'../dist/moscow-city-run.html','utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const body=html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<link[^>]*>/g,'');
const w=new JSDOM(body,{runScripts:'outside-only',pretendToBeVisual:true,url:'http://localhost/'}).window;
const THREE=require('three');
const px=()=>new Proxy(function(){},{get:(t,p)=>p=='createLinearGradient'||p=='createRadialGradient'?()=>({addColorStop(){}}):px(),set:()=>true,apply:()=>px()});
w.HTMLCanvasElement.prototype.getContext=()=>px();
class FR{constructor(){this.shadowMap={}}setPixelRatio(){}setSize(){}render(){}}
Object.defineProperty(w,'THREE',{value:Object.assign(Object.create(THREE),{WebGLRenderer:FR})});
w.matchMedia=()=>({matches:false});w.devicePixelRatio=1;w.requestAnimationFrame=()=>{};w.__log=m=>console.log(m);
const test=`window.__t=async()=>{const L=__log,P=PlayerController;try{
const minY=()=>{P.g.updateMatrixWorld(true);let mn=9,pos=new THREE.Vector3(),v=new THREE.Vector3();P.m.traverse(o=>{if(o.isMesh&&o.geometry&&o!==P.flame){o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;for(const x of [bb.min.x,bb.max.x])for(const y of [bb.min.y,bb.max.y])for(const z of [bb.min.z,bb.max.z]){v.set(x,y,z).applyMatrix4(o.matrixWorld);mn=Math.min(mn,v.y)}}});return +mn.toFixed(3)};
const legs=()=>P.legs.map(l=>+l.L.rotation.x.toFixed(4)).join(',');
const low=()=>{P.g.updateMatrixWorld(true);const v=new THREE.Vector3(),r=[];P.m.traverse(o=>{if(o.isMesh&&o.geometry&&o!==P.flame){o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;let mn=9;for(const x of [bb.min.x,bb.max.x])for(const y of [bb.min.y,bb.max.y])for(const z of [bb.min.z,bb.max.z]){v.set(x,y,z).applyMatrix4(o.matrixWorld);mn=Math.min(mn,v.y)}let p=o.parent,nm='m';while(p&&p!==P.m){nm=(p===P.T?'T':p===P.H?'H':p===P.acc?'hat':p===P.bkg?'back':nm);p=p.parent}r.push([+mn.toFixed(2),o.geometry.type,nm])}});return r.sort((a,b)=>a[0]-b[0]).slice(0,4).map(x=>x.join(':')).join(' | ')};
const scen=(name,k,x,z0,slide,jump)=>{Game.start();P.lane=Math.round(x/LANE);P.x=x;ObstacleManager.nextZ=-500;ObstacleManager.spawn(k,x,z0);
 if(slide){Input.q.push('D')}if(jump){Input.q.push('U')}
 let n=0,worst=9,slideSeen=false;while(Game.state=='play'&&n++<800){if(slide&&P.sl<.2)Input.q.push('D');Game.update(.016);if(P.st=='SLIDE')slideSeen=true}
 const hitSt=Game.state;let wm=minY();const stAtHit=P.st;
 for(let i=0;i<120;i++){Game.update(.016);worst=Math.min(worst,minY())}
 L(name+' FINAL lowest: '+low()+' pos y '+P.m.position.y.toFixed(2));const l1=legs();for(let i=0;i<30;i++)Game.update(.016);const l2=legs();
 L(name+' | hit:'+hitSt+' slide-before-hit:'+slideSeen+' st:'+stAtHit+'->'+P.st+' state:'+Game.state+' minBodyY(worst after hit):'+worst+' y:'+P.y.toFixed(2)+' ct:'+P.ct+' legsFrozen:'+(l1==l2)+' sT:'+P.sT.toFixed(2)+' rotX:'+P.m.rotation.x.toFixed(2))};
scen('slide+box','cont',0,-45,true);scen('slide+train','train',0,-70,true);scen('run+box','cont',0,-45);scen('jump+box','cont',0,-30,false,true);scen('run+train','train',0,-70);scen('slide+small','barr',0,-45,true);
// revive after slide crash then more runs
Game.start();ObstacleManager.nextZ=-500;ObstacleManager.spawn('train',0,-60);Input.q.push('D');let n=0;while(Game.state=='play'&&n++<800){if(P.sl<.2)Input.q.push('D');Game.update(.016)}
for(let i=0;i<90;i++)Game.update(.016);L('after slide-crash state '+Game.state+' (revive screen)');Game.doRevive();for(let i=0;i<5;i++)Game.update(.016);L('revived: y '+P.y+' z '+P.z+' x '+P.x+' rotX '+P.m.rotation.x.toFixed(2)+' st '+P.st+' sT '+P.sT+' minY '+minY()+' state '+Game.state);
for(let r=0;r<5;r++){scen('repeat run '+r,'cont',0,-45,r%2==0)}
// slide without collision
Game.start();ObstacleManager.nextZ=-500;Input.q.push('D');for(let i=0;i<30;i++)Game.update(.016);L('slide only: st '+P.st+' minY '+minY()+' sT '+P.sT.toFixed(2));for(let i=0;i<80;i++)Game.update(.016);L('after slide ends: st '+P.st+' sT '+P.sT.toFixed(2));
// density
Game.home();let vis=[];WorldGenerator.segs.forEach(s=>vis.push(s.b.filter(m=>m.visible).length));L('visible buildings per seg (initial): '+vis.join(','));
for(let z=0;z<7;z++){Game.dist=z*400;let a=[];for(let k=0;k<10;k++){WorldGenerator.segs.forEach((s,i)=>{s.g.position.z=40-i*40});Game.dist=z*400+k*40+20;WorldGenerator.segs[2].g.position.z=0;WorldGenerator.reroll(WorldGenerator.segs[2]);a.push(WorldGenerator.segs[2].b.filter(m=>m.visible).length)}L('zone '+z+' buildings/seg by idx: '+a.join(' '))}
// basil
const b=getLM('basil');let meshes=0;b.traverse(m=>{if(m.isMesh)meshes++});const bb=new THREE.Box3().setFromObject(b);L('basil meshes '+meshes+' size '+bb.getSize(new THREE.Vector3()).toArray().map(v=>v.toFixed(1)).join('x')+' minY '+bb.min.y.toFixed(2));
// premium UI
Game.home();UI.prem();UI.show('premium');for(let i=0;i<20;i++)Game.update(.016);await new Promise(r=>setTimeout(r,30));
const txt=document.getElementById('premium').textContent;L('premium text: '+txt.replace(/\\s+/g,' ').slice(0,160));L('has neon_ ids: '+/neon_(small|medium|large|mega)/.test(document.getElementById('premium').innerHTML)+' | gem mesh in scene: '+!!Game.gem+' | player visible: '+P.g.visible);
setLang('ru');UI.prem();await new Promise(r=>setTimeout(r,30));L('ru packs: '+[...document.querySelectorAll('#packList small')].map(e=>e.textContent).join(' / '));
}catch(e){L('ERR '+e.stack.split('\\n').slice(0,6).join('\\n'))}};`;
try{w.eval(code+test);w.__t().then(()=>process.exit())}catch(e){console.log('EVAL ERR',e.stack.split('\n').slice(0,5).join('\n'))}
