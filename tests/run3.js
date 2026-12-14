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
w.matchMedia=()=>({matches:false});w.devicePixelRatio=1;w.requestAnimationFrame=()=>{};
w.__log=m=>console.log(m);
const test=`window.__t=async()=>{const L=__log,P=PlayerController,out=[];
const snap=()=>JSON.stringify({d:+Game.dist.toFixed(3),sp:+Game.sp.toFixed(3),x:+P.x.toFixed(3),nz:+ObstacleManager.nextZ.toFixed(3),seg:WorldGenerator.segs.map(s=>+s.g.position.z.toFixed(2)),ob:ObstacleManager.act.map(o=>+o.z.toFixed(2)),bt:BonusManager.t,co:CoinManager.act.length});
Game.start();
CoinManager.spawn(0,.9,-2);
CoinManager.update(.1,5);
if (Game.coins !== 1) throw Error('Missed coin at high speed');
CoinManager.sequence = 54;
const initialGems = Save.d.gems;
CoinManager.spawn(0,.9,-2);
CoinManager.update(.1,5);
CoinManager.update(.1,5);
if (Save.d.gems !== initialGems + 1 || Game.runGems !== 1) throw Error('Crystal collection failed');
BonusManager.spawn(2,0,-2);
BonusManager.update(.1,5);
if (!BonusManager.shield) throw Error('Missed shield at high speed');
for (const bonus of BONUS) {
  Game.start();
  ObstacleManager.nextZ = -10000;
  BonusManager.give(BONUS.indexOf(bonus), P.g.position);
  Game.togglePause();
  Game.update(5);
  if (BonusManager.t[bonus.key] !== bonus.dur) throw Error('Paused timer changed');
  Game.togglePause();
  for (let frame=0; frame<=bonus.dur*60; frame++) Game.update(1/60);
  if (BonusManager.t[bonus.key] !== 0) throw Error('Bonus did not expire: '+bonus.key);
}
// --- PAUSE
Game.start();Game.grace=1e9;for(let i=0;i<200;i++){Game.update(.016);Game.grace=1e9}const before=snap();Game.togglePause();
for(let i=0;i<625;i++)Game.update(.016); // ~10s paused
const mid=snap();L('PAUSE unchanged after 10s: '+(before==mid));
Game.togglePause();Game.update(.016);const after=JSON.parse(snap()),b=JSON.parse(before);L('resume dist delta '+(after.d-b.d).toFixed(3)+' (expected ~'+(b.sp*.016).toFixed(3)+') state '+Game.state);
Game.togglePause();L('re-pause ok '+Game.state);Game.togglePause();
// --- COLLISIONS
const crash=(k,x,z0,y)=>{Game.start();P.lane=Math.round(x/LANE);P.x=x;ObstacleManager.nextZ=-500;ObstacleManager.spawn(k,x,z0);if(y){P.y=y;P.vy=0}
 let n=0;while(Game.state=='play'&&n++<600)Game.update(.016);const o=ObstacleManager.act[0];
 const hitInfo={st:Game.state,Pz:+P.z.toFixed(2),Px:+P.x.toFixed(2),front:o?+(o.z+o.d.len/2).toFixed(2):null,ct:P.ct};
 for(let i=0;i<40;i++)Game.update(.016);
 P.g.updateMatrixWorld(true);const head=new THREE.Vector3();P.H.getWorldPosition(head);const feet=new THREE.Vector3();P.m.getWorldPosition(feet);
 return Object.assign(hitInfo,{headY:+head.y.toFixed(2),headZ:+head.z.toFixed(2),Pz2:+P.z.toFixed(2),visible:P.m.visible&&P.g.visible,world_sp:+Game.sp.toFixed(2),obstFront2:o?+(o.z+o.d.len/2).toFixed(2):null})};
L('small barr: '+JSON.stringify(crash('barr',0,-40)));
L('box cont: '+JSON.stringify(crash('cont',0,-40)));
L('train: '+JSON.stringify(crash('train',0,-60)));
L('train side: '+JSON.stringify((()=>{Game.start();ObstacleManager.nextZ=-500;ObstacleManager.spawn('train',2.2,-3);P.x=0;P.lane=1;let n=0;while(Game.state=='play'&&n++<200)Game.update(.016);const r={st:Game.state,ct:P.ct,Px:+P.x.toFixed(2),cd:P.cd};for(let i=0;i<40;i++)Game.update(.016);P.g.updateMatrixWorld(true);const hd=new THREE.Vector3();P.H.getWorldPosition(hd);r.headX=+hd.x.toFixed(2);r.headY=+hd.y.toFixed(2);r.trainLeftEdge=+(2.2-.95).toFixed(2);return r})()));
L('train while airborne: '+JSON.stringify(crash('train',0,-60,2)));
Game.state='revive';Game.showRevive();Game.doRevive();L('revive ok '+Game.state+' z='+P.z+' ct='+P.ct);
// --- fountain bounds / clock / zones
Game.home();const f=getLM('fount');const bb=new THREE.Box3().setFromObject(f);L('fountain y '+bb.min.y.toFixed(2)+'..'+bb.max.y.toFixed(2)+' x '+bb.min.x.toFixed(1)+'..'+bb.max.x.toFixed(1));
const t=getLM('tower');let clk=0;t.traverse(m=>{if(m.material===CLK)clk++});L('clock dials '+clk);
for(let z=0;z<7;z++){Game.dist=ZSEG.slice(0,z).reduce((a,b)=>a+b,0)+160;WorldGenerator.segs.forEach(s=>WorldGenerator.reroll(s))}L('zones ok');
Game.dist=0;WorldGenerator.segs.forEach(s=>WorldGenerator.reroll(s));
let basil=0,bl=[];WorldGenerator.segs.forEach(s=>{s.lm.forEach(o=>{if(LMC.basil&&LMC.basil.includes(o))basil++})});L('basil present in initial segs: '+basil);
// basil seg: left buildings cleared?
const basilSlot = ZONES[0].lm.find(([,id]) => id === 'basil');
Game.dist = basilSlot[0] * 40 + 5;
WorldGenerator.segs.forEach(s=>s.g.position.z=0);WorldGenerator.segs.forEach((s,i)=>{s.g.position.z=40-i*40;WorldGenerator.reroll(s)});
WorldGenerator.segs.forEach(s=>{const li=Math.floor(Math.max(0,Game.dist-s.g.position.z)%ZSEG[0]/40);L('seg local idx '+li+' left near/far visible: '+s.b.filter((m,i)=>i%2==0&&m.visible).length)});const bs=WorldGenerator.segs.filter(s=>s.lm.some(o=>LMC.basil.includes(o)));L('basil seg found '+bs.length+' left near visible: '+(bs[0]?bs[0].b.filter((m,i)=>i%2==0&&m.visible).length:'-'));
if (bs.length !== 1 || bs[0].b.slice(0,12).some((m,i) => i%2 === 0 && m.visible)) throw Error('Cathedral sightline blocked');
if (before !== mid || after.d <= b.d) throw Error('Pause or resume failed');
// --- UI: premium, shop buy
Game.home();UI.prem();UI.show('premium');for(let i=0;i<30;i++)Game.update(.016);L('premium gem visible '+Game.gem.visible+' player hidden '+!P.g.visible+' gemScale '+Game.gem.scale.x.toFixed(2));
UI.show('menu');Game.update(.016);L('player visible again '+P.g.visible);
Save.d.coins=5000;Game.buySkin(1);L('bought skin1 owned '+Save.d.owned.includes(1)+' coins '+Save.d.coins);Game.buySkin(1);L('no double charge '+Save.d.coins);
L('gems never negative '+(Save.spend('gems',99999)===false&&Save.d.gems>=0));
};`;
w.eval(code + test);
w.__t().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => w.close());
