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
const test=`window.__t=async()=>{const L=__log;
 const cnt={};PATTERNS.forEach(p=>{const m=p.make;p.make=function(c){const z=zoneAt(Game.dist-c.f).zi;(cnt[z]=cnt[z]||{})[p.id]=((cnt[z]||{})[p.id]||0)+1;return m.call(this,c)}});
 const placed={};const rr=WorldGenerator.reroll.bind(WorldGenerator);WorldGenerator.reroll=function(s){rr(s);s.lm.forEach(o=>{for(const id in LMC)if(LMC[id].includes(o))placed[id]=(placed[id]||0)+1})};
 Game.start();Game.grace=1e12;let meshMax=0,objMax=0,coinMax=0,t0=Date.now(),sceneN0=scene.children.length,zv={};
 const N=150000;for(let i=0;i<N;i++){Game.update(.016);Game.grace=1e12;if(Game.state!='play'){L('left play state at '+i+': '+Game.state);break}
  zv[zoneAt(Game.dist).zi]=1;
  if(i%6000==0){let vm=0;scene.traverse(o=>{if(o.isMesh&&o.visible){let p=o,ok=true;while(p){if(!p.visible){ok=false;break}p=p.parent}if(ok)vm++}});meshMax=Math.max(meshMax,vm);objMax=Math.max(objMax,ObstacleManager.act.length);coinMax=Math.max(coinMax,CoinManager.act.length)}}
 const ms=Date.now()-t0;
 L('simulated '+(N*.016/60).toFixed(0)+' min of play, dist '+Math.round(Game.dist)+' m ('+(Game.dist/ZTOT).toFixed(1)+' laps), speed '+Game.speed.toFixed(1)+', wall time '+ms+' ms => '+(ms/N).toFixed(3)+' ms/update (no GPU)');
 L('scene root children '+sceneN0+' -> '+scene.children.length+' (stable=no leak), max visible meshes '+meshMax+', max obstacles '+objMax+', max coins '+coinMax+', coin pool '+CoinManager.pool.length+', obstacle pools '+Object.entries(ObstacleManager.pool).map(([k,v])=>k+':'+v.length).join(' '));
 L('zones visited '+Object.keys(zv).length+'/7');
 L('landmarks placed: '+Object.keys(placed).length+' distinct -> '+Object.entries(placed).map(([k,v])=>k+':'+v).join(' '));
 ZONES.forEach((Z,i)=>L('zone '+i+' patterns: '+Object.entries(cnt[i]||{}).map(([k,v])=>k+':'+v).join(' ')));
 L('LM instances: '+Object.entries(LMC).map(([k,v])=>k+':'+v.length).join(' '));
 if (Save.d.places.length !== PLACES.length || new Set(Explore.found).size !== PLACES.length) {
   throw Error('Collection did not match the route');
 }
 if (Object.keys(zv).length !== ZONES.length || Game.state !== 'play') throw Error('Incomplete route');
};`;
w.eval(code + test);
w.__t().then(() => console.log("Heap MB", Math.round(process.memoryUsage().heapUsed / 1e6))).catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => w.close());
