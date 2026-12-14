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
const test=`window.__t=async()=>{const L=__log,P=PlayerController;
function refHit(prev,py,px0,pz0){for(const [o,z0] of prev){const d=o.d,h=P.h;for(let i=0;i<=150;i++){const t=i/150,dz=z0+(o.z-z0)*t-(pz0+((P.z||0)-pz0)*t),y=py+(P.y-py)*t,x=px0+(P.x-px0)*t;
  if(Math.abs(dz)<d.len/2+.3&&Math.abs(o.x-x)<d.hw+.22&&(d.solid?y<d.y1-.5:y<d.y1-.06&&y+h>d.y0+.06))return o}}return null}
function run(setup,fps,mode,delay,maxT){const dt=1/fps;Game.start();Game.grace=0;Game.runT=mode[1];BonusManager.t.boost=mode[2]?999:0;ObstacleManager.nextZ=-9999;P.lane=0;P.x=0;setup();
 let viol=0,roof=false,fr=0,jumped=false,t0=0;const stand=()=>P.ride;
 while(fr++<maxT*fps&&Game.state=='play'){
  if(delay>=0&&!jumped&&stand()&&++t0>delay){Input.q.push('U');jumped=true}
  const prev=new Map(ObstacleManager.act.map(o=>[o,o.z])),py=P.y,px0=P.x,pz0=P.z||0;
  BonusManager.t.boost=mode[2]?999:0;Game.update(dt);Game.runT=mode[1];
  const hit=refHit(prev,py,px0,pz0);if(hit&&Game.state=='play'&&!(mode[2]&&!hit.d.solid)&&ObstacleManager.act.includes(hit))viol++;
  if(P.ride&&P.ride.k=='train')roof=true}
 return{died:Game.state!='play',roof,viol}}
const MODES=[['normal 16 u/s',0,0],['max x2 32 u/s',1000,0],['BOOST 51 u/s',1000,1]];
// A) leap from the 2nd garage toward the train
const setupA=()=>{ObstacleManager.spawn('garage',0,8.6);ObstacleManager.spawn('garage',0,-1);ObstacleManager.spawn('train',0,-13.6);P.y=2.4;P.grounded=true};
for(const fps of [60,30,15]){for(const m of MODES){let d=0,r=0,o=0,v=0,n=0;for(let k=0;k<=30;k++){const dl=Math.round(k*fps/60);const x=run(setupA,fps,m,dl,5);n++;if(x.died)d++;else if(x.roof)r++;else o++;v+=x.viol}
 if (v) throw Error('Missed roof collision');
 L('A garage->train  fps '+String(fps).padEnd(2)+' | '+m[0].padEnd(14)+' | '+n+' timings: died '+d+', landed on roof '+r+', alive-elsewhere '+o+' | MISSED COLLISIONS '+v)}}
// Use only jump input and the actual freight pattern. Both adjacent lanes stay open.
for(const fps of [30,60]){
  for(const speed of [16,24,32]){
    const dt=1/fps;
    Game.start();
    Game.speed=Game.sp=speed;
    Game.runT=(speed-16)/.2;
    Game.grace=0;
    ObstacleManager.nextZ=-999;
    const drops=[];
    const c={
      f:-speed*.55,sh:[0,-1,1],speed,
      put(k,l,z){
        if(l!==0)throw Error('Freight path must leave adjacent lanes free');
        ObstacleManager.spawn(k,0,z-OB[k].len/2,false);
        return z-OB[k].len;
      },
      top(l,y,z){drops.push(z)}
    };
    PATTERNS.find(p=>p.id==='freight').make(c);
    if(drops.length!==3)throw Error('Missing freight rewards');
    const visited=[];
    Input.q.push('U');
    for(let i=0;i<fps*3;i++){
      Game.update(dt);
      if(Game.state!=='play')throw Error('Freight crash at '+speed+' m/s '+fps+' fps, roofs: '+visited);
      if(P.ride&&P.ride.k!==visited.at(-1)){
        visited.push(P.ride.k);
        if(visited.length<3)Input.q.push('U');
      }
    }
    if(visited.join()!=='crate,garage,train'||!P.grounded||P.y!==0)
      throw Error('Freight route incomplete at '+speed+' m/s '+fps+' fps: '+visited);
    L('Freight jumps and descent OK: '+speed+' m/s '+fps+' fps');
  }
}
// B) thin / solid obstacle ahead, player simply runs into it at low FPS
const OBS=Object.keys(OBSTACLES);
for(const fps of [60,20,10]){for(const m of MODES.slice(0,2)){const res=OBS.map(k=>{const x=run(()=>ObstacleManager.spawn(k,0,-25),fps,m,-1,3);if (!x.died || x.viol) throw Error('Missed obstacle: '+k);return k+':'+(x.died?'dies':'PASSED')+(x.viol?'(missed '+x.viol+')':'')});L('B run into obstacle  fps '+String(fps).padEnd(2)+' | '+m[0].padEnd(14)+' | '+res.join('  '))}}
};`;
w.eval(code + test);
w.__t().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => w.close());
