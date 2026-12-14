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
const test=`window.__t=async()=>{const L=__log,P=PlayerController,B=BonusManager,DUR=(typeof BONUS!=='undefined')?BONUS[2].dur:0;
const fresh=(runT)=>{Game.start();Game.grace=0;Game.runT=runT||0;ObstacleManager.nextZ=-9999;P.lane=0;P.x=0};
const sim=(sec,fps,runT,stopWhen)=>{const dt=1/fps;let e=0;while(e<sec-1e-9){Game.update(dt);Game.runT=runT||0;e+=dt;if(stopWhen&&stopWhen())break}return e};
const give=()=>B.give(2,{x:0,y:1,z:0});
const T=(sh)=>B.t&&B.t.shield!==undefined?B.t.shield.toFixed(2):'n/a';
L('config shield duration: '+DUR+' s (game-time seconds)');
// 1-2,8: activation + expiry by timer, across frame rates and world speeds
for(const fps of [60,30,15])for(const [nm,rt] of [['speed x1',0],['speed x2',1000]]){fresh(rt);give();const on=B.shield;const e=sim(40,fps,rt,()=>!B.shield);L('expiry  fps '+String(fps).padEnd(2)+' '+nm+': active after pickup='+on+', lasted '+(B.shield?'NEVER ENDED (40 s limit)':e.toFixed(2)+' s'))}
// 3: absorbs one hit and switches off
fresh();give();ObstacleManager.spawn('cont',0,-20);sim(4,60,0,()=>!B.shield);const abs1={state:Game.state,shield:B.shield,grace:+Game.grace.toFixed(2),obstacleLeft:ObstacleManager.act.filter(o=>o.k=='cont').length};
sim(2,60,0);ObstacleManager.spawn('cont',0,-20);sim(4,60,0,()=>Game.state!='play');L('absorb  : first hit -> '+JSON.stringify(abs1)+' | second hit (no shield) -> state '+Game.state);
// 4: normal damage after natural expiry
fresh();give();sim(40,60,0,()=>!B.shield);ObstacleManager.spawn('cont',0,-20);sim(4,60,0,()=>Game.state!='play');L('after expiry: obstacle -> state '+Game.state+' (expected dead)');
// 5: re-pickup refreshes to the full duration (does not add)
fresh();give();sim(6,60,0);const before=T();give();const after=T();const e5=sim(40,60,0,()=>!B.shield);L('re-pickup: remaining before '+before+' s -> after pickup '+after+' s (must be '+DUR+', not '+(DUR+ +before)+'); ended '+e5.toFixed(2)+' s after 2nd pickup');
// 6: several shields in a row never exceed one duration
fresh();let mx=0,last=0,e6=0;const dt=1/60;for(let sec=0;sec<14;sec+=.0166667){if(Math.abs(sec%2)<.0167||sec<.01){give();last=e6}Game.update(dt);Game.runT=0;e6+=dt;mx=Math.max(mx,B.t.shield||0)}
const tail=sim(40,60,0,()=>!B.shield);L('chain x7 pickups every 2 s: max remaining ever '+mx.toFixed(2)+' (limit '+DUR+'); ended '+(e6-last+tail).toFixed(1)+' s after the LAST pickup');
// 7: restart clears the shield
fresh();give();sim(2,60,0);Game.start();L('restart : shield after new run = '+B.shield+', timer '+T());
fresh();give();ObstacleManager.spawn('cont',0,-20);sim(4,60,0,()=>!B.shield);sim(2,60,0);ObstacleManager.spawn('cont',0,-20);sim(4,60,0,()=>Game.state!='play');Game.start();L('restart after dying : shield='+B.shield+' timer '+T()+' state '+Game.state);
// pause freezes the timer
fresh();give();sim(3,60,0);const p0=T();Game.togglePause();for(let i=0;i<600;i++)Game.update(1/60);const p1=T();Game.togglePause();L('pause 10 s: timer '+p0+' -> '+p1+' (frozen)');
// 9-10: HUD indicator + visual effect
fresh();give();Game.update(1/60);UI.hud();const c=document.getElementById('b2');const s0={on:c.classList.contains('on'),n:c.dataset.t,bar:c.querySelector('u').style.transform,vis:P.shield.visible};
sim(5,60,0);UI.hud();const s1={n:c.dataset.t,bar:c.querySelector('u').style.transform};sim(40,60,0,()=>!B.shield);P.animate(.016,false);UI.hud();const s2={on:c.classList.contains('on'),vis:P.shield.visible};
if (p0 !== p1 || !s0.on || !s0.vis || s2.on || s2.vis || mx > DUR) throw Error('Shield state mismatch');
L('HUD/visual: at pickup '+JSON.stringify(s0)+' | after 5 s '+JSON.stringify(s1)+' | after expiry '+JSON.stringify(s2));
};`;
w.eval(code + test);
w.__t().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => w.close());
