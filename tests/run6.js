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
w.__touch=(type,x,y)=>{const e=new w.Event(type,{bubbles:true});e.touches=type=='touchend'?[]:[{clientX:x,clientY:y}];w.document.body.dispatchEvent(e)};
const test=`window.__t=async()=>{const L=__log,P=PlayerController;try{
const run=(n,f)=>{for(let i=0;i<n;i++){f&&f(i);Game.update(.016)}};
// ---- 1. lane smoothing
Game.start();ObstacleManager.nextZ=-9999;run(20);
Input.q.push('L');let xs=[];for(let i=0;i<40;i++){Game.update(.016);xs.push(P.x)}
const mx=Math.max(...xs.map((v,i)=>Math.abs(v-(i?xs[i-1]:0))));let t95=xs.findIndex(v=>v<=-2.2*.95);
L('L swipe: target '+P.lane+' final x '+xs[39].toFixed(3)+' max step/frame '+mx.toFixed(2)+' (lane width 2.2) t95='+(t95*16)+'ms overshoot '+Math.max(0,Math.max(...xs.map(v=>-2.2-v)).toFixed(3)<0?0:(Math.min(...xs)+2.2).toFixed(3)<0?(-(Math.min(...xs)+2.2)).toFixed(3):0));
Input.q.push('R');xs=[];for(let i=0;i<60;i++){Game.update(.016);xs.push(P.x)}L('then R -> lane '+P.lane+' x '+xs[59].toFixed(3)+' (centre) min x '+Math.min(...xs).toFixed(3)+' max x '+Math.max(...xs).toFixed(3));
// rapid L R L L
xs=[];['L','R','L'].forEach((a,i)=>{Input.q.push(a);for(let k=0;k<4;k++){Game.update(.016);xs.push(P.x)}});for(let i=0;i<60;i++){Game.update(.016);xs.push(P.x)}
let flips=0;for(let i=2;i<xs.length;i++){const d1=xs[i-1]-xs[i-2],d2=xs[i]-xs[i-1];if(d1*d2<-1e-6)flips++}
L('rapid L,R,L: lane '+P.lane+' final '+xs[xs.length-1].toFixed(3)+' within bounds '+(Math.min(...xs)>=-2.2-.001&&Math.max(...xs)<=2.2+.001)+' direction reversals '+flips+' (expected 2)');
// settle jitter
xs=[];for(let i=0;i<30;i++){Game.update(.016);xs.push(P.x)}L('settled jitter '+(Math.max(...xs)-Math.min(...xs)).toExponential(1));
// ---- touch swipe lock
Input.q.length=0;__touch('touchstart',200,400);__touch('touchmove',230,402);__touch('touchmove',320,405);__touch('touchmove',420,410);__touch('touchend');L('one long horizontal swipe -> commands queued: '+Input.q.length+' ('+Input.q.join(',')+')');
Input.q.length=0;__touch('touchstart',200,400);__touch('touchmove',203,360);__touch('touchmove',204,330);__touch('touchend');L('swipe up -> '+Input.q.join(',')+' ; ');
Input.q.length=0;__touch('touchstart',200,400);__touch('touchmove',203,440);__touch('touchend');L('swipe down -> '+Input.q.join(','));
Input.q.length=0;__touch('touchstart',200,400);__touch('touchmove',210,410);__touch('touchend');L('tiny move (<threshold) -> '+Input.q.length);
// ---- 2. PARKOUR
const bot=(maxn=900)=>{let n=0,log={rideMax:0,minAlive:true,roof:0,ys:[]};while(Game.state=='play'&&n++<maxn){const sp=Game.sp;let jump=false;for(const o of ObstacleManager.act){if(!o.d.solid||Math.abs(o.x-P.x)>1.2)continue;const front=-(o.z+o.d.len/2);if(front>0&&front<(P.ride?2.6+sp*.08:sp*.28)&&P.y<o.d.y1+.6){jump=true}}if(jump&&P.grounded)Input.q.push('U');if(!P.grounded&&P.vy<0&&!P.dived){for(const o of ObstacleManager.act){if(o.d.solid&&Math.abs(o.x-P.x)<1&&Math.abs(o.z)<o.d.len/2-.3&&P.y>o.d.y1+.5){Input.q.push('D');P.dived=1}}}if(P.grounded)P.dived=0;Game.update(.016);log.ys.push(+P.y.toFixed(2));if(P.ride)log.rideMax=Math.max(log.rideMax,P.y)}return log};
const fresh=()=>{Game.start();ObstacleManager.nextZ=-9999;P.lane=0;P.x=0;run(5)};
fresh();ObstacleManager.spawn('cont',0,-40);let lg=bot(260);L('jump onto box: alive '+(Game.state=='play')+' maxRideY '+lg.rideMax.toFixed(2)+' lands '+Game.run.lands+' (box top 2.27)');
fresh();ObstacleManager.spawn('garage',0,-40);lg=bot(260);L('jump onto garage: alive '+(Game.state=='play')+' maxRideY '+lg.rideMax.toFixed(2)+' (garage top 2.4)');
fresh();ObstacleManager.spawn('cont',0,-40);ObstacleManager.spawn('garage',0,-40-2.3-2.6-3);lg=bot(900);L('box -> garage: alive '+(Game.state=='play')+' lands '+Game.run.lands+' chain max '+Game.run.maxChain+' state '+Game.state);
fresh();ObstacleManager.spawn('garage',0,-40);ObstacleManager.spawn('train',0,-40-3-2.6-7);lg=bot(1100);L('garage -> train: alive '+(Game.state=='play')+' maxRideY '+lg.rideMax.toFixed(2)+' lands '+Game.run.lands+' roof time '+Game.run.roof.toFixed(2)+'s grounded '+P.grounded+' y '+P.y.toFixed(2)+' ride '+(P.ride&&P.ride.k));
// full combo via row generator
fresh();Game.dist=500;ObstacleManager.act.length&&0;ObstacleManager.spawn('cont',0,-40);ObstacleManager.spawn('garage',0,-40-2.3-2.6-3);ObstacleManager.spawn('train',0,-60.5);lg=bot(2200);
L('COMBO box->garage->train->ground: alive '+(Game.state=='play')+' maxChain '+Game.run.maxChain+' roof '+Game.run.roof.toFixed(2)+'s finalY '+P.y.toFixed(2)+' grounded '+P.grounded+' minY '+Math.min(...lg.ys));
// run along train roof then walk off + jump off
fresh();ObstacleManager.spawn('garage',0,-40);ObstacleManager.spawn('train',0,-40-3-2.6-7);let onTop=0,fell=false;{let n=0;while(Game.state=='play'&&n++<1500){const sp=Game.sp;let jump=false;for(const o of ObstacleManager.act){if(!o.d.solid||Math.abs(o.x-P.x)>1.2)continue;const front=-(o.z+o.d.len/2);if(front>0&&front<(P.ride?2.6+sp*.08:sp*.28)&&P.y<o.d.y1+.6)jump=true}if(jump&&P.grounded)Input.q.push('U');if(!P.grounded&&P.vy<0&&!P.dived){for(const o of ObstacleManager.act){if(o.d.solid&&Math.abs(o.x-P.x)<1&&Math.abs(o.z)<o.d.len/2-.3&&P.y>o.d.y1+.5){Input.q.push('D');P.dived=1}}}if(P.grounded)P.dived=0;Game.update(.016);if(P.ride&&P.ride.k=='train')onTop++;if(onTop>5&&!P.ride&&P.y<.01)fell=true}}
L('run on train roof frames '+onTop+' then descended to ground '+fell+' alive '+(Game.state=='play'));
// jump off train mid-roof
fresh();ObstacleManager.spawn('train',0,-12);{let n=0,jumped=false;while(Game.state=='play'&&n++<400){const sp=Game.sp;let jump=false;for(const o of ObstacleManager.act){const front=-(o.z+o.d.len/2);if(front>0&&front<(P.ride?2.6+sp*.08:sp*.28)&&P.y<o.d.y1+.6)jump=true}if(jump&&P.grounded&&!jumped){Input.q.push('U')}Game.update(.016);if(P.ride&&!jumped&&n>40){Input.q.push('U');jumped=true}}L('train: climbed? (needs ledge: from ground y max 2.6 < 2.8) ride seen '+!!P.ride+' state '+Game.state)}
// ---- hazards
fresh();ObstacleManager.spawn('train',0,-40);run(200);L('ground run into train front: '+Game.state+' ct '+P.ct);
fresh();ObstacleManager.spawn('cont',2.2,-3);P.lane=1;run(60);L('lane change into box side: '+Game.state+' ct '+P.ct);
fresh();ObstacleManager.spawn('garage',0,-40);run(30);Input.q.push('U');run(10);L('too early jump hits garage face? state '+Game.state);
// double jump check
fresh();Input.q.push('U');run(3);Input.q.push('U');run(1);const vyBefore=P.vy;Input.q.push('U');run(1);L('double jump blocked: vy still falling/rising normally '+(P.vy<15.5)+' grounded '+P.grounded);
// infinite jump? land after
fresh();Input.q.push('U');run(60);L('jump lands: grounded '+P.grounded+' y '+P.y);
// moving train ride
fresh();ObstacleManager.spawn('garage',0,-40);ObstacleManager.spawn('train',0,-40-3-2.6-7,true);ObstacleManager.act[1].mv=1;let zmax=0;{let n=0;while(Game.state=='play'&&n++<900){const sp=Game.sp;let jump=false;for(const o of ObstacleManager.act){if(!o.d.solid||Math.abs(o.x-P.x)>1.2)continue;const front=-(o.z+o.d.len/2);if(front>0&&front<(P.ride?2.6+sp*.08:sp*.28)&&P.y<o.d.y1+.6)jump=true}if(jump&&P.grounded)Input.q.push('U');if(!P.grounded&&P.vy<0&&!P.dived){for(const o of ObstacleManager.act){if(o.d.solid&&Math.abs(o.x-P.x)<1&&Math.abs(o.z)<o.d.len/2-.3&&P.y>o.d.y1+.5){Input.q.push('D');P.dived=1}}}if(P.grounded)P.dived=0;Game.update(.016);zmax=Math.max(zmax,P.z||0)}}L('moving train: alive '+(Game.state=='play')+' max carry z '+zmax.toFixed(2)+' z now '+(P.z||0).toFixed(2));
// moving train carry (teleport rider onto an advancing train)
fresh();ObstacleManager.spawn('train',0,-5);ObstacleManager.act[0].mv=1;P.y=3.2;P.vy=0;P.grounded=false;let zs=[],ok=0;for(let i=0;i<60;i++){Game.update(.016);zs.push(+(P.z||0).toFixed(2));if(P.ride)ok++}L('moving-train ride frames '+ok+'/60, carry z '+zs.filter((v,i)=>i%10==9).join(',')+' alive '+(Game.state=='play'));
for(let i=0;i<200;i++)Game.update(.016);L('after train passes: z back to '+(P.z||0).toFixed(2)+' grounded '+P.grounded+' y '+P.y.toFixed(2)+' state '+Game.state);
// ---- death / restart / revive physics
fresh();ObstacleManager.spawn('cont',0,-30);run(200);L('dead state '+Game.state+' , after: ');run(90);Game.doRevive();run(30);L('revived '+Game.state+' y '+P.y+' z '+P.z+' grounded '+P.grounded);Input.q.push('U');run(60);L('can jump after revive: lands grounded '+P.grounded);
for(let r=0;r<4;r++){fresh();Game.dist=0;ObstacleManager.spawn('train',0,-40);run(300);}L('4 restarts OK; state '+Game.state+' grounded after start '+(Game.start(),P.grounded));
// ---- achievements
Game.start();Game.state='menu';const c0=Save.d.coins,g0=Save.d.gems;Save.d.best=15000;Game.checkAch();const c1=Save.d.coins,g1=Save.d.gems;Game.checkAch();const c2=Save.d.coins,g2=Save.d.gems;Game.checkAch();Game.checkAch();
L('ach d15k: skin20 owned '+Save.d.owned.includes(20)+' gems +'+(g1-g0)+' (expect 80+30+25+10+5+... multiple tiers) third pass changes nothing: gems '+(Save.d.gems===g2)+' coins '+(Save.d.coins===c2)+' owned dup '+(Save.d.owned.filter(v=>v==20).length));
const saved=JSON.parse(localStorage.getItem('ndcr')||'{}');L('persisted ach count '+Object.keys(saved.ach||{}).length+' owned '+JSON.stringify(saved.owned)+' st present '+!!saved.st);
UI.achs();L('ach cards '+document.querySelectorAll('#achBox .ac').length+' done '+document.querySelectorAll('#achBox .ac.d').length);
Save.d.ach.roof60=undefined;delete Save.d.ach.roof60;Save.d.st.b.roof=61;Game.checkAch();L('roof60 reward skin21 '+Save.d.owned.includes(21)+' fx unlocked '+JSON.stringify(Save.d.fx));
UI.shop();const locked=[...document.querySelectorAll('#shopList .card button')].map(b=>b.textContent).filter(t=>/ACHIEVEMENT/.test(t)).length;L('shop locked-by-achievement buttons '+locked);Game.buySkin(23);L('buySkin(23 locked) owned '+Save.d.owned.includes(23));
setLang('ru');UI.achs();await new Promise(r=>setTimeout(r,20));L('ru card sample: '+document.querySelector('#achBox .ac small').textContent+' | '+document.querySelector('#achBox .ac b').textContent);
UI.sets();L('fx select options '+document.getElementById('sFx').options.length);
// aspect ratio camera
cam.aspect=.46;Game.cam(.016);L('portrait cam z '+cam.position.z.toFixed(1)+' fov '+cam.fov.toFixed(0));cam.aspect=1.8;Game.start();Game.cam(.016);L('landscape cam z '+cam.position.z.toFixed(1));
}catch(e){L('ERR '+e.stack.split('\\n').slice(0,6).join('\\n'))}};`;
try{w.eval(code+test);w.__t().then(()=>process.exit())}catch(e){console.log('EVAL ERR',e.stack.split('\n').slice(0,6).join('\n'))}
