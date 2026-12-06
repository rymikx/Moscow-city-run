import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';import fs from 'fs';
const exe=await chromium.executablePath();
const b=await puppeteer.launch({executablePath:exe,args:[...chromium.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],headless:'shell',defaultViewport:{width:540,height:960,isMobile:true,hasTouch:true}});
async function run(label,file,pts){
 const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await pg.setRequestInterception(true);pg.on('request',r=>{const u=r.url();if(u.includes('three.min.js'))r.respond({status:200,contentType:'application/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')});else if(u.startsWith('file:'))r.continue();else r.abort()});
 await pg.goto('file://'+file,{waitUntil:'domcontentloaded'});await new Promise(r=>setTimeout(r,2500));
 await pg.evaluate(()=>{Game.start()});
 const out=[];
 for(const d of pts){
  await pg.evaluate(d=>{Game.dist=d;Game.grace=1e12;WorldGenerator.segs.forEach((s,i)=>{s.g.position.z=40-i*40;WorldGenerator.reroll(s)});ObstacleManager.reset();CoinManager.clear();ObstacleManager.nextZ=-45},d);
  await new Promise(r=>setTimeout(r,2500));
  const m=await pg.evaluate(()=>new Promise(res=>{let n=0,t0=performance.now();const f=()=>{if(++n==30){const i=renderer.info;res({calls:i.render.calls,tris:i.render.triangles,geo:i.memory.geometries,tex:i.memory.textures,ms:(performance.now()-t0)/30,prog:i.programs.length})}else requestAnimationFrame(f)};requestAnimationFrame(f)}));
  out.push(Object.assign({d},m));
 }
 console.log(label,'errs',JSON.stringify(errs));out.forEach(o=>console.log('  dist',o.d,'draw calls',o.calls,'tris',o.tris,'geoms',o.geo,'textures',o.tex,'shader programs',o.prog));
 await pg.close();
}
await run('BASELINE (before this update)','/home/claude/t/baseline_v_parkour.html',[100,600]);
await run('NEW','/mnt/user-data/outputs/neon-dash.html',[100,1500,2500,4200,6000,7800,9000]);
await b.close();
