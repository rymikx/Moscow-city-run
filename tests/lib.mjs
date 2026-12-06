import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';import fs from 'fs';
export async function open(w=900,h=520,mobile=false){
 const exe=await chromium.executablePath();
 const b=await puppeteer.launch({executablePath:exe,args:[...chromium.args,'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],headless:'shell',defaultViewport:{width:w,height:h,isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1}});
 const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,300)));pg.on('console',m=>{if(m.type()=='error'&&!/ERR_NAME|Failed to load resource/.test(m.text()))errs.push(m.text().slice(0,200))});
 await pg.setRequestInterception(true);
 pg.on('request',r=>{const u=r.url();if(u.includes('three.min.js'))r.respond({status:200,contentType:'application/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')});else if(u.startsWith('file:'))r.continue();else r.abort()});
 await pg.goto('file://'+(process.env.GAME_ABS||process.cwd()+'/../dist/moscow-city-run.html')+'',{waitUntil:'domcontentloaded'});
 await new Promise(r=>setTimeout(r,2500));
 return {b,pg,errs};
}
export const sleep=ms=>new Promise(r=>setTimeout(r,ms));
