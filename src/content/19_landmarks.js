/* ---- Собор Василия Блаженного (повторное определение перекрывает простую версию выше) ---- */
const tex2=(fn,rx,ry)=>{const t=ctex(128,128,fn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);return t};
const dm=fn=>M(0xffffff,{map:tex2(fn),roughness:.35,metalness:.2});
const latF=(a,b)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.strokeStyle=b;x.lineWidth=5;for(let i=-h;i<w+h;i+=22){x.beginPath();x.moveTo(i,0);x.lineTo(i+h,h);x.stroke();x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.stroke()}};
const ribF=(a,b)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;for(let i=0;i<w;i+=16)x.fillRect(i,0,7,h)};
const spiF=(a,b)=>(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;for(let i=-8;i<16;i++){x.beginPath();x.moveTo(i*16,h);x.lineTo(i*16+8,h);x.lineTo(i*16+40,0);x.lineTo(i*16+32,0);x.fill()}};
const DOMES=[spiF('#2e9c4a','#f2c14e'),latF('#2e9c4a','#f2c14e'),ribF('#2f64c9','#f6e7c8'),spiF('#d9342b','#f6e7c8'),ribF('#f2c14e','#b8862a'),latF('#d9342b','#f2c14e'),ribF('#2e9c4a','#f6e7c8'),spiF('#2f64c9','#f2c14e')].map(dm);
const oct8=new THREE.CylinderGeometry(1,1,1,8);
/* ================= \u0411\u0438\u0431\u043b\u0438\u043e\u0442\u0435\u043a\u0430 \u0434\u043e\u0441\u0442\u043e\u043f\u0440\u0438\u043c\u0435\u0447\u0430\u0442\u0435\u043b\u044c\u043d\u043e\u0441\u0442\u0435\u0439 v2: LM.<id>=()=>THREE.Group (\u043b\u0438\u0446\u043e = +z, \u043d\u0443\u043b\u044c \u043d\u0430 \u0437\u0435\u043c\u043b\u0435, userData.anim(dt) \u2014 \u0430\u043d\u0438\u043c\u0430\u0446\u0438\u044f) ================= */
const B_=(g,m,x,y,z,w,h,d)=>mesh(boxG,m,g,x,y,z,w,h,d),C_=(g,m,x,y,z,r,h)=>mesh(cylG,m,g,x,y,z,r,h,r),K_=(g,m,x,y,z,r,h)=>mesh(cone8,m,g,x,y,z,r,h,r),Y_=(g,m,x,y,z,w,h,d)=>mesh(roofG,m,g,x,y,z,w,h,d),D_=(g,m,x,y,z,r,h)=>mesh(domeG,m,g,x,y,z,r,h,r),OCT=new THREE.OctahedronGeometry(1),PRISM=new THREE.CylinderGeometry(1,1,1,3);
const stn=M(0xe3d9c4),wht=M(0xf4efe0),brk=M(0xb5452e,{roughness:.8}),dkm=M(0x30343e),grn=M(0x2f8a4f,{roughness:.5}),gry=M(0x6f7480),brz=M(0x4a3a24,{metalness:.6,roughness:.4});
const pedi=(g,m,x,y,z,w,h,d)=>{const o=mesh(PRISM,m,g,x,y,z,w,d,h);o.rotation.x=-Math.PI/2;return o};
const stat=(g,h,m,s)=>{C_(g,m,-.18*s,h*.25,0,.13*s,h*.5);C_(g,m,.18*s,h*.25,0,.13*s,h*.5);C_(g,m,0,h*.62,0,.3*s,h*.28);mesh(sphG,m,g,0,h*.86,0,.17*s,.2*s,.17*s);C_(g,m,-.4*s,h*.6,0,.09*s,h*.3);B_(g,m,0,h*.5,.05*s,.6*s,.05*s,.3*s)};
const signT=(t,bg)=>ctex(256,64,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 34px Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+2)});
const clockFace=(g,x,y,z,r,flip)=>{const d=new THREE.Mesh(new THREE.CircleGeometry(r,40),CLK);d.position.set(x,y,z);if(flip)d.rotation.y=Math.PI;g.add(d)};
const mosT=ctex(256,96,(x,w,h)=>{const cs=['#2a6fb8','#e0b030','#c0392b','#2e9c4a','#f2e6c8'];for(let i=0;i<60;i++){x.fillStyle=cs[RI(0,4)];x.beginPath();x.arc(R(0,w),R(0,h),R(8,24),0,6.28);x.fill()}});
LM.metropol=()=>{const g=new THREE.Group(),p=new THREE.Mesh(new THREE.PlaneGeometry(12,4.6),new THREE.MeshStandardMaterial({map:mosT,roughness:.4}));B_(g,FACM[3],0,9,0,26,18,12);B_(g,wht,0,18.4,0,26.8,.8,12.8);p.position.set(0,14.5,6.05);g.add(p);for(let i=-2;i<=2;i++){C_(g,wht,i*5,19.8,0,1.6,1.4);Y_(g,gry,i*5,21.6,0,2.2,2.2,2.2)}mesh(sphG,gold(),g,0,23.2,0,.5,.5,.5);return g};
LM.kgwall=()=>{const g=new THREE.Group();B_(g,wallM,0,3.2,0,34,6.4,1.8);for(let i=0;i<17;i++)B_(g,wallM,-16+i*2,7.2,0,1.2,1.6,1.1);B_(g,FACM[0],-10,6,0,5,12,5);Y_(g,grn,-10,14,0,3.6,5,3.6);return g};
const churchV=(bm,dm,tall)=>{const g=new THREE.Group(),gd=gold();B_(g,bm,0,4.5,0,9,9,12);B_(g,wht,0,9.2,0,9.4,.5,12.4);C_(g,bm,0,11.5,0,2.4,4.6);onion(g,dm,0,13.8,0,1.9);[-3.6,3.6].forEach(x=>{C_(g,bm,x,10.5,-4,1,2.5);onion(g,dm,x,11.8,-4,.8)});B_(g,bm,0,tall/2,6.8,3.6,tall,3.6);K_(g,dm,0,tall+3,6.8,2.4,6);mesh(cylG,gd,g,0,tall+7.2,6.8,.1,2,.1);Y_(g,wht,0,3,8,5,2.4,2.4);return g};
LM.church=()=>churchV(wht,DOMES[4],13);LM.church2=()=>churchV(FACM[3],DOMES[0],11);
LM.pushkin=()=>{const g=new THREE.Group(),f=new THREE.Group();C_(g,stn,0,.1,0,3.6,.5);B_(g,M(0x8a8f96),0,1.8,0,2.6,3,2.6);f.position.y=3.3;g.add(f);stat(f,3.6,brz,1);return g};
LM.mayak=()=>{const g=new THREE.Group(),f=new THREE.Group();B_(g,M(0x777c84),0,3,0,2.6,6,2.6);f.position.y=6;f.rotation.x=-.1;g.add(f);stat(f,7,M(0x55585f,{metalness:.6,roughness:.4}),1.4);return g};
LM.station=()=>{const g=new THREE.Group();B_(g,FACM[13],0,7,0,38,14,14);B_(g,wht,0,14.3,0,38.6,.6,14.6);B_(g,FACM[13],0,10,0,11,20,15);B_(g,wht,0,20.3,0,11.6,.6,15.6);pedi(g,wht,0,22,7.6,5.4,3.4,2.6);clockFace(g,0,17,7.55,2.2);[-1,1].forEach(s=>{B_(g,FACM[13],s*14,17,0,6,6,12);Y_(g,gry,s*14,21,0,4.6,3,8)});B_(g,M(0x4a5a58),0,5.6,12.4,26,.5,6);for(let i=-2;i<=2;i++)C_(g,dkm,i*6,2.8,14.6,.25,5.6);return g};
LM.arch=()=>{const g=new THREE.Group(),gd=gold();B_(g,stn,0,6,0,20,12,4.4);[-6.8,0,6.8].forEach(x=>{B_(g,dkm,x,3.6+(x?0:1),2.25,x?3.4:5,x?7.2:9.2,.3);B_(g,dkm,x,3.6+(x?0:1),-2.25,x?3.4:5,x?7.2:9.2,.3)});for(let i=0;i<8;i++)C_(g,wht,-8.4+i*2.4,5.2,2.6,.45,10.4);B_(g,stn,0,13.4,0,21,3,5);B_(g,gd,0,15.4,0,6,.6,2.4);for(let i=0;i<4;i++)mesh(sphG,gd,g,-2.1+i*1.4,16.4,0,.5,.8,.8);mesh(sphG,gd,g,0,17.6,0,.6,1.2,.6);return g};
const grafT=ctex(256,128,(x,w,h)=>{x.fillStyle='#8a8f96';x.fillRect(0,0,w,h);const cs=['#ff3d9a','#27e8ff','#ffd23f','#7a3cff','#2e9c4a','#ffffff'];for(let i=0;i<40;i++){x.fillStyle=cs[RI(0,5)];x.globalAlpha=.7;x.fillRect(R(0,w),R(0,h),R(10,60),R(4,18))}x.globalAlpha=1;x.fillStyle='#fff';x.font='bold 30px Impact,sans-serif';x.fillText('\u0426\u041e\u0419 \u0416\u0418\u0412',40,70)});
LM.tsoi=()=>{const g=new THREE.Group();B_(g,M(0xffffff,{map:grafT}),0,2.4,0,18,4.8,.6);B_(g,stn,0,.2,0,18.4,.5,1.4);return g};
LM.turandot=()=>{const g=new THREE.Group();C_(g,stn,0,.3,0,2.4,.8);C_(g,M(0x5ec8ff,{emissive:0x2a8ac0,emissiveIntensity:.5}),0,.72,0,2.1,.05);C_(g,stn,0,1.6,0,.5,1.8);mesh(sphG,gold(),g,0,3,0,.5,.9,.5);mesh(new THREE.ConeGeometry(.3,1.6,8),M(0xffffff,{transparent:true,opacity:.6}),g,0,3.2,0,1,1,1,false);return g};
const matT=ctex(128,256,(x,w,h)=>{x.fillStyle='#d9342b';x.fillRect(0,0,w,h);x.fillStyle='#f2c14e';x.beginPath();x.arc(64,86,38,0,6.28);x.fill();x.fillStyle='#f6d9b0';x.beginPath();x.arc(64,92,30,0,6.28);x.fill();x.fillStyle='#2a2a30';x.fillRect(48,86,7,7);x.fillRect(73,86,7,7);x.fillStyle='#d9342b';x.fillRect(54,106,20,5);x.fillStyle='#fff';x.fillRect(20,150,88,86);for(let i=0;i<14;i++){x.fillStyle=['#2f64c9','#2e9c4a','#f2c14e','#d9342b'][i%4];x.beginPath();x.arc(R(26,102),R(160,230),R(6,12),0,6.28);x.fill()}});
LM.matry=()=>{const g=new THREE.Group(),m=new THREE.Mesh(new THREE.LatheGeometry(V2([[.001,0],[1.5,.1],[2.1,1.4],[2,3],[1.4,4.4],[.9,5.2],[.001,5.6]]),24),M(0xffffff,{map:matT,roughness:.4}));m.rotation.y=Math.PI;g.add(m);C_(g,stn,0,-.05,0,2.6,.5);return g};
LM.peter=()=>{const g=new THREE.Group(),wd=M(0x8a5a3a),sl=M(0xf2efe6,{roughness:.6});C_(g,stn,0,.3,0,7,1);for(let i=0;i<4;i++){const y=3+i*9,w=3.6-i*.4;B_(g,wd,0,y+1.6,0,w,3.2,12-i*1.6);mesh(cone8,wd,g,0,y+1.6,-6.8+i*.8,1.5,3.6,1.5).rotation.x=-Math.PI/2;C_(g,wd,0,y+6,0,.25,9);B_(g,sl,0,y+6,.4,.2,6,3.4-i*.4)}C_(g,wd,0,50,0,.3,26);B_(g,sl,0,50,.4,.2,10,5);const f=new THREE.Group();f.position.y=60;g.add(f);stat(f,8,gold(),1.6);return g};
LM.ferris=()=>{const g=new THREE.Group(),w=new THREE.Group(),st=M(0xdfe6ef,{metalness:.4,roughness:.4});w.position.y=21;g.add(w);[-1.2,1.2].forEach(z=>mesh(new THREE.TorusGeometry(18,.3,6,44),st,w,0,0,z,1,1,1,false));for(let i=0;i<10;i++){const s=mesh(boxG,st,w,0,0,0,.25,36,.25,false);s.rotation.z=i/10*Math.PI}
 const gs=[];for(let i=0;i<14;i++){const a=i/14*6.2832,c=new THREE.Group();c.position.set(Math.sin(a)*18,Math.cos(a)*18,0);mesh(boxG,M([0xe53935,0x1e88e5,0xfdd835][i%3]),c,0,-1,0,1.8,1.6,2.4,false);w.add(c);gs.push(c)}
 [-1,1].forEach(s=>{const l=mesh(boxG,st,g,0,10.5,s*4,.5,22,.5,false);l.rotation.x=s*.2});B_(g,st,0,.4,0,3,.8,14);g.userData.anim=dt=>{w.rotation.z+=dt*.15;gs.forEach(c=>c.rotation.z=-w.rotation.z)};return g};
LM.oko=()=>{const g=new THREE.Group(),m1=glM(2,6),m2=glM(2,8);m1.color.setHex(0xdfeaff);B_(g,m1,-9,45,0,13,90,13);Y_(g,m1,-9,96,0,9.2,12,9.2);B_(g,m2,8,60,0,11,120,11);Y_(g,m2,8,126,0,8,12,8);return g};
LM.imperia=()=>{const g=new THREE.Group(),m=glM(3,6);m.color.setHex(0xffe0b0);B_(g,m,0,40,0,12,80,12);const c=new THREE.Mesh(new THREE.CylinderGeometry(7,7,12,24,1,false,0,Math.PI),m);c.rotation.z=Math.PI/2;c.rotation.y=Math.PI/2;c.position.y=88;g.add(c);return g};
LM.ostankino=()=>{const g=new THREE.Group(),c=M(0xd8d8d2,{roughness:.8});mesh(new THREE.CylinderGeometry(.9,5,60,14),c,g,0,30,0,1,1,1,false);mesh(new THREE.CylinderGeometry(.5,.9,30,12),c,g,0,75,0,1,1,1,false);C_(g,c,0,66,0,6.5,5);C_(g,M(0x9fb0c0),0,70.5,0,5.6,4);C_(g,c,0,98,0,.3,50);mesh(sphG,M(0xff3030,{emissive:0xff2020,emissiveIntensity:2}),g,0,123,0,.6,.6,.6,false);return g};

const gumT=ctex(256,256,(x,w,h)=>{x.fillStyle='#b4574a';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle='rgba(0,0,0,'+R(0,.07)+')';x.fillRect(R(0,w),R(0,h),RI(1,3),RI(1,3))}
 x.fillStyle='#6f3b34';x.fillRect(0,h*.82,w,h*.18);x.fillStyle='#e9dccb';[.03,.44,.80].forEach(f=>x.fillRect(0,h*f,w,5));
 for(let r=0;r<2;r++)for(let c=0;c<6;c++){const X=c*(w/6)+8,W=w/6-16,Y=h*(.07+r*.38),H=h*.3;x.fillStyle='#f1e8d8';x.fillRect(X-3,Y-3,W+6,H+6);x.beginPath();x.arc(X+W/2,Y-3,W/2+3,Math.PI,0);x.fill();x.fillStyle='#1d2433';x.fillRect(X,Y,W,H);x.beginPath();x.arc(X+W/2,Y,W/2,Math.PI,0);x.fill();x.fillStyle='#f1e8d8';x.fillRect(X+W/2-1,Y-W/2,2,H+W/2)}
 for(let c=0;c<6;c++){x.fillStyle='#2a1f22';x.fillRect(c*(w/6)+10,h*.84,w/6-20,h*.1)}});
const gumE=ctex(256,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let r=0;r<2;r++)for(let c=0;c<6;c++)if(Math.random()<.6){const X=c*(w/6)+8,W=w/6-16,Y=h*(.07+r*.38),H=h*.3;x.fillStyle=['#ffd98a','#ffe9b8','#ffc070'][RI(0,2)];x.fillRect(X,Y,W,H);x.beginPath();x.arc(X+W/2,Y,W/2,Math.PI,0);x.fill()}});
const gumM=M(0xffffff,{map:gumT,emissiveMap:gumE,emissive:0xffffff,emissiveIntensity:.15,roughness:.7});FACM.push(gumM);
const shopTex=[['КАФЕ','#8a3b2a'],['СУВЕНИРЫ','#2a5a8a'],['КНИГИ','#3a6a3a'],['ЧАЙ','#7a4a1a'],['МУЗЫКА','#5a2a7a']].map(([t,c])=>signT(t,c));
/* ================= LANDMARKS v3: \u0438\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u044b (\u0444\u0430\u0441\u0430\u0434\u044b \u0441 \u0430\u0440\u043a\u0430\u043c\u0438/\u043f\u0438\u043b\u044f\u0441\u0442\u0440\u0430\u043c\u0438, \u0437\u0435\u043b\u0451\u043d\u0430\u044f \u0447\u0435\u0440\u0435\u043f\u0438\u0446\u0430, \u0437\u0432\u0451\u0437\u0434\u044b, \u043a\u043e\u043b\u043e\u043d\u043d\u0430\u0434\u044b, \u043a\u0432\u0430\u0434\u0440\u0438\u0433\u0430) ================= */
/* \u0424\u0430\u0441\u0430\u0434\u043d\u0430\u044f \u0444\u0430\u0431\u0440\u0438\u043a\u0430: fx(base,trim,glass,{shape:'rect|arch|lancet|round', c, r, pil, band:[\u0434\u043e\u043b\u0438 \u0432\u044b\u0441\u043e\u0442\u044b], rust, j0, j1}) -> \u043c\u0430\u0442\u0435\u0440\u0438\u0430\u043b \u0441 \u043e\u043a\u043d\u0430\u043c\u0438 \u0438 \u043d\u043e\u0447\u043d\u043e\u0439 \u043f\u043e\u0434\u0441\u0432\u0435\u0442\u043a\u043e\u0439 (\u043a\u0435\u0448 \u043f\u043e \u043f\u0430\u0440\u0430\u043c\u0435\u0442\u0440\u0430\u043c) */
const FXC={};
function fx(base,trim,glass,o){o=o||{};const key=[base,trim,o.shape,o.c,o.r,o.pil,(o.band||[]).join(),o.rust,o.j0,o.j1].join('|');if(FXC[key])return FXC[key];
 const c=o.c||6,r=o.r||8,W=128,H=256,cw=W/c,rh=H/r,sh=o.shape||'rect',j0=o.j0===undefined?1:o.j0,j1=o.j1===undefined?0:o.j1;
 const win=(x,X,Y,W2,H2,col)=>{x.fillStyle=col;const cx=X+W2/2;if(sh=='arch'){x.fillRect(X,Y+W2/2,W2,H2-W2/2);x.beginPath();x.arc(cx,Y+W2/2,W2/2,Math.PI,0);x.fill()}else if(sh=='lancet'){x.beginPath();x.moveTo(X,Y+H2);x.lineTo(X,Y+W2*.8);x.lineTo(cx,Y);x.lineTo(X+W2,Y+W2*.8);x.lineTo(X+W2,Y+H2);x.fill()}else if(sh=='round'){x.beginPath();x.arc(cx,Y+H2/2,Math.min(W2,H2)/2,0,6.29);x.fill()}else x.fillRect(X,Y,W2,H2)};
 const map=ctex(W,H,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<280;i++){x.fillStyle='rgba(0,0,0,'+R(0,.06)+')';x.fillRect(R(0,w),R(0,h),RI(1,3),RI(1,3))}
  if(o.rust){x.fillStyle='rgba(0,0,0,.16)';for(let j=0;j<9;j++)x.fillRect(0,h-rh*.9+j*rh*.1,w,1)}
  x.fillStyle=trim;(o.band||[]).forEach(f=>x.fillRect(0,h*f,w,4));if(o.pil)for(let i=0;i<=c;i++)x.fillRect(i*cw-2,0,4,h);
  for(let j=j0;j<r-j1;j++)for(let i=0;i<c;i++){const X=i*cw+cw*.24,W2=cw*.52,Y=j*rh+rh*.16,H2=rh*.66;win(x,X-2,Y-2,W2+4,H2+4,trim);win(x,X,Y,W2,H2,glass);x.fillStyle=trim;x.fillRect(X+W2/2-1,Y+W2*.5,2,H2-W2*.5)}});
 const em=ctex(W,H,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let j=j0;j<r-j1;j++)for(let i=0;i<c;i++)if(Math.random()<.55){x.fillStyle=['#ffd98a','#ffe9b8','#ffc070'][RI(0,2)];win(x,i*cw+cw*.24,j*rh+rh*.16,cw*.52,rh*.66,x.fillStyle)}});
 const m=M(0xffffff,{map,emissiveMap:em,emissive:0xffffff,emissiveIntensity:.15,roughness:.75});FACM.push(m);return FXC[key]=m}
/* \u043f\u043e\u0434\u0431\u043e\u0440 \u0447\u0438\u0441\u043b\u0430 \u043e\u043a\u043e\u043d \u043f\u043e \u0440\u0430\u0437\u043c\u0435\u0440\u0443 \u0433\u0440\u0430\u043d\u0438: \u043e\u043a\u043d\u0430 \u043d\u0435 \u00ab\u0440\u0430\u0441\u0442\u044f\u0433\u0438\u0432\u0430\u044e\u0442\u0441\u044f\u00bb */
const fxs=(base,trim,glass,w,h,o)=>fx(base,trim,glass,Object.assign({c:Math.max(2,Math.round(w/3.1)),r:Math.max(2,Math.round(h/3.6))},o||{}));
const archGeoC={},archGeo=(w,h,pt)=>{const k=w+'x'+h+(pt?'p':'');return archGeoC[k]||(archGeoC[k]=(()=>{const s=new THREE.Shape(),r=w/2;s.moveTo(-r,0);s.lineTo(-r,h-r);if(pt){s.lineTo(0,h)}else s.absarc(0,h-r,r,Math.PI,0,true);s.lineTo(r,h-r);s.lineTo(r,0);s.lineTo(-r,0);return new THREE.ShapeGeometry(s,10)})())};
const ARCHM=M(0x171c28,{roughness:.5}),GLOWM=M(0xffe9b0,{emissive:0xffc860,emissiveIntensity:.6});
const arch=(g,x,y,z,w,h,o)=>{o=o||{};const m=new THREE.Mesh(archGeo(w,h,o.pt),o.m||ARCHM);m.position.set(x,y,z);if(o.ry)m.rotation.y=o.ry;g.add(m);return m};
const cols=(g,m,x0,x1,y,z,r,h,n)=>{for(let i=0;i<n;i++){const x=n>1?x0+(x1-x0)*i/(n-1):x0;C_(g,m,x,y+h/2,z,r,h);B_(g,m,x,y+h+.15,z,r*2.6,.3,r*2.6);B_(g,m,x,y+.15,z,r*2.4,.3,r*2.4)}};
const merl=(g,m,x0,x1,y,z,n,w,h,d)=>{for(let i=0;i<n;i++)B_(g,m,x0+(x1-x0)*i/Math.max(1,n-1),y,z,w,h,d)};
const rib=(m)=>m;
/* \u0417\u0435\u043b\u0451\u043d\u0430\u044f \u0447\u0435\u0440\u0435\u043f\u0438\u0446\u0430 \u0448\u0430\u0442\u0440\u043e\u0432 (\u0440\u0435\u0431\u0440\u0430 + \u0447\u0435\u0448\u0443\u044f) */
const greenT=ctex(128,128,(x,w,h)=>{x.fillStyle='#2e8a56';x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let c=0;c<16;c++){x.fillStyle=((r+c)%2)?'#38a468':'#277a4a';x.beginPath();x.arc(c*8+(r%2)*4,r*8+4,5.5,0,Math.PI);x.fill()}x.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<8;i++)x.fillRect(i*16+6,0,3,h)});
greenT.wrapS=greenT.wrapT=THREE.RepeatWrapping;
const GRN=M(0xffffff,{map:greenT,roughness:.45,metalness:.2}),GRN4=GRN;
const starG=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.42:1;if(i)s.lineTo(Math.cos(a)*r,Math.sin(a)*r);else s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false})})();
const rstar=(g,x,y,z,s)=>{const o=mesh(starG,ruby(),g,x,y,z-.15*s,s,s,s,false);return o};
const spireG=new THREE.ConeGeometry(1,1,8);
/* \u041a\u0432\u0430\u0434\u0440\u0438\u0433\u0430 \u0410\u043f\u043e\u043b\u043b\u043e\u043d\u0430: 4 \u043b\u043e\u0448\u0430\u0434\u0438 + \u043a\u043e\u043b\u0435\u0441\u043d\u0438\u0446\u0430 + \u0444\u0438\u0433\u0443\u0440\u0430 */
const quadriga=(g,x,y,z,s)=>{const gd=gold();for(let i=0;i<4;i++){const hx=x+(i-1.5)*.9*s;mesh(sphG,gd,g,hx,y+.9*s,z,.34*s,.5*s,.9*s);C_(g,gd,hx,y+1.5*s,z-.75*s,.14*s,1*s).rotation.x=.7;mesh(sphG,gd,g,hx,y+2.0*s,z-1.15*s,.16*s,.2*s,.3*s);for(const[a,b]of[[-.15,-.55],[.15,-.55],[-.15,.55],[.15,.55]])C_(g,gd,hx+a*s,y+.35*s,z+b*s,.07*s,.7*s)}
 B_(g,gd,x,y+1*s,z+2*s,3.2*s,.8*s,1.6*s);C_(g,gd,x,y+2.1*s,z+2*s,.28*s,1.3*s);mesh(sphG,gd,g,x,y+3*s,z+2*s,.26*s,.3*s,.26*s);B_(g,gd,x+.5*s,y+2.6*s,z+2*s,1.2*s,.1*s,.1*s)};
/* \u0424\u0438\u0433\u0443\u0440\u0430 \u043c\u043e\u043d\u0443\u043c\u0435\u043d\u0442\u0430: \u043d\u043e\u0433\u0438, \u043f\u0430\u043b\u044c\u0442\u043e, \u0442\u043e\u0440\u0441, \u0433\u043e\u043b\u043e\u0432\u0430, \u0440\u0443\u043a\u0438, \u0448\u0430\u0440\u0444 */
const figure=(g,h,m,lean)=>{const f=new THREE.Group();f.rotation.x=lean||0;g.add(f);C_(f,m,-.16*h/3.6,h*.27,0,.12*h/3.6,h*.54);C_(f,m,.16*h/3.6,h*.27,0,.12*h/3.6,h*.54);mesh(cone8,m,f,0,h*.52,0,.34*h/3.6,h*.5,.28*h/3.6);C_(f,m,0,h*.76,0,.2*h/3.6,h*.26);mesh(sphG,m,f,0,h*.93,0,.15*h/3.6,.18*h/3.6,.15*h/3.6);C_(f,m,-.33*h/3.6,h*.66,0,.07*h/3.6,h*.3);C_(f,m,.3*h/3.6,h*.68,-.08,.07*h/3.6,h*.28).rotation.x=-.5;return f};

/*LM3-BLOCK lm3_b1.js*/
/* ---- \u041a\u0420\u0410\u0421\u041d\u0410\u042f \u041f\u041b\u041e\u0429\u0410\u0414\u042c v3 ---- */
const stone=M(0xe9e2d2,{roughness:.7}),kbr=wallM;
LM.tower4=()=>{const g=new THREE.Group();   /* \u0421\u0435\u043d\u0430\u0442\u0441\u043a\u0430\u044f: \u043a\u0432\u0430\u0434\u0440\u0430\u0442\u043d\u0430\u044f, \u043a\u043e\u0440\u043e\u0442\u043a\u0430\u044f, \u0447\u0451\u0442\u0432\u0451\u0440\u0442\u044b\u0439 \u044f\u0440\u0443\u0441 \u0441 \u043a\u0440\u0443\u0433\u043b\u044b\u043c\u0438 \u043e\u043a\u043d\u0430\u043c\u0438, \u0448\u0430\u0442\u0451\u0440 */
 B_(g,kbr,0,8,0,5.6,16,5.6);B_(g,stone,0,.3,0,6,.6,6);B_(g,stone,0,16.3,0,6.2,.6,6.2);merl(g,kbr,-2.4,2.4,17.2,2.9,5,.6,1.1,.5);merl(g,kbr,-2.4,2.4,17.2,-2.9,5,.6,1.1,.5);B_(g,kbr,0,19.5,0,4.4,4.6,4.4);for(let a=0;a<4;a++){const ry=a*Math.PI/2,fg=new THREE.Group();fg.rotation.y=ry;fg.position.set(Math.sin(ry)*2.22,19.5,Math.cos(ry)*2.22);g.add(fg);arch(fg,0,-1.2,0,1.2,2.4,{pt:1})}
 B_(g,stone,0,22,0,4.8,.5,4.8);Y_(g,GRN,0,28,0,3.4,12,3.4);rstar(g,0,34.8,0,.8);return g};
LM.tower5=()=>{const g=new THREE.Group();   /* \u0411\u0435\u043a\u043b\u0435\u043c\u0438\u0448\u0435\u0432\u0441\u043a\u0430\u044f: \u043a\u0440\u0443\u0433\u043b\u0430\u044f \u0431\u0430\u0448\u043d\u044f \u0441 \u043a\u043e\u043d\u0443\u0441\u043d\u043e\u0439 \u0437\u0435\u043b\u0451\u043d\u043e\u0439 \u043a\u0440\u044b\u0448\u0435\u0439 */
 C_(g,stone,0,.7,0,4.6,1.4);C_(g,kbr,0,10,0,4,18);C_(g,stone,0,6,0,4.1,.5);C_(g,stone,0,17.5,0,4.1,.6);mesh(new THREE.TorusGeometry(4.1,.3,6,32),stone,g,0,18.4,0,1,1,1).rotation.x=Math.PI/2;
 for(let i=0;i<20;i++){const a=i/20*6.2832;B_(g,kbr,Math.sin(a)*4.1,19.5,Math.cos(a)*4.1,1,1.2,.6).rotation.y=a}for(let i=0;i<5;i++){const a=i/5*6.2832;arch(g,Math.sin(a)*4,10,Math.cos(a)*4,.9,3,{ry:a,pt:1})}
 K_(g,GRN,0,24,0,3.8,9);mesh(cylG,gold(),g,0,29,0,.08,2,.08);mesh(sphG,gold(),g,0,30.2,0,.28,.28,.28);return g};

/*LM3-BLOCK-END lm3_b1.js*/
/*LM3-BLOCK lm3_bA.js*/
/* ---- Batch A: Senate, Ivan the Great, churches, Duma, Hotel Moskva, obelisk, Eternal Flame, Grotto, Manege, fountain ---- */
const fA=(g,half,y,w,h,o)=>[0,Math.PI,Math.PI/2,-Math.PI/2].forEach(ry=>arch(g,Math.sin(ry)*(half+.03),y,Math.cos(ry)*(half+.03),w,h,Object.assign({ry},o||{})));
/* Orthodox church (two variants): arched windows, kokoshnik gables, apse, five domes, porch arcade, tent bell tower */
const churchV2=(hex,css,trim,dm,tall)=>{const g=new THREE.Group(),gd=gold(),W=9,H=8,D=12,bm=(w,h)=>fxs(css,trim,'#26232b',w,h,{shape:'arch',band:[.7],j0:1,j1:1}),pm=M(hex,{roughness:.8});
 B_(g,bm(W,H),0,H/2,0,W,H,D);B_(g,stone,0,H+.25,0,W+.6,.5,D+.6);C_(g,pm,0,H/2,-D/2-1.2,2.6,H);K_(g,GRN,0,H+1.4,-D/2-1.2,2.8,2.8);
 for(let i=0;i<4;i++){Y_(g,stone,W/2+.1,H+1.2,-4.2+i*2.8,.9,1.5,1.3);Y_(g,stone,-W/2-.1,H+1.2,-4.2+i*2.8,.9,1.5,1.3)}Y_(g,stone,0,H+1.5,D/2-.3,3.4,2,1);
 C_(g,pm,0,H+2.4,0,2.3,4.8);for(let i=0;i<4;i++)arch(g,Math.sin(i*Math.PI/2)*2.32,H+1,Math.cos(i*Math.PI/2)*2.32,.9,2.4,{ry:i*Math.PI/2});C_(g,stone,0,H+4.9,0,2.5,.4);onion(g,dm,0,H+5.1,0,1.9);mesh(cylG,gd,g,0,H+10.2,0,.07,1.5,.07);B_(g,gd,0,H+10.6,0,.7,.08,.08);
 [[-3.3,-3.8],[3.3,-3.8],[-3.3,3.8],[3.3,3.8]].forEach(([x,z])=>{C_(g,pm,x,H+1.6,z,.8,2.4);onion(g,dm,x,H+2.8,z,.8)});
 B_(g,pm,-1.5,tall/2,D/2+1.9,3.6,tall,3.6);B_(g,stone,-1.5,tall+.25,D/2+1.9,4.2,.5,4.2);fA(g,1.8,tall-3.2,1.2,2.6,{});K_(g,GRN,-1.5,tall+3.6,D/2+1.9,2.3,6.8);mesh(cylG,gd,g,-1.5,tall+7.8,D/2+1.9,.07,1.5,.07);
 for(let i=-1;i<=1;i++)arch(g,2.4+i*1.5,0,D/2+.04,1.2,3);B_(g,stone,2.4,3.4,D/2+.15,5.2,.5,.8);for(let i=0;i<3;i++)B_(g,stone,0,.15+i*.15,D/2+1.2+(2-i)*.6,6,.3,.8);return g};
LM.church=()=>churchV2(0xf2efe6,'#f2efe6','#c8b88a',DOMES[4],14);LM.church2=()=>churchV2(0xe6c25a,'#e6c25a','#f9f3e0',DOMES[0],12);
// Existing stepped towers for the other districts.
const hotelB=(css,sc)=>{const g=new THREE.Group(),m=(w,h)=>fxs(css,'#fbf5e6','#33465e',w,h,{shape:'rect',pil:1,rust:1,band:[.9]});
 B_(g,M(0xb89a6a),0,1.5,0,36,3,15);B_(g,m(14,18*sc),-11,3+9*sc,0,14,18*sc,14);B_(g,m(14,14*sc),11,3+7*sc,0,14,14*sc,14);B_(g,m(14,28*sc),0,3+14*sc,0,14,28*sc,13);B_(g,stone,0,3+28*sc+.3,0,15,.6,14);
 B_(g,m(10,10*sc),0,3+28*sc+5*sc+.6,0,10,10*sc,10);B_(g,m(6,7*sc),0,3+38*sc+3.6+.6,0,6,7*sc,6);B_(g,stone,0,3+45*sc+.9,0,7,.6,7);Y_(g,M(0x9ec9b0,{metalness:.4}),0,3+45*sc+6,0,4.4,10,4.4);mesh(cylG,gold(),g,0,3+45*sc+12.5,0,.1,4,.1);rstar(g,0,3+45*sc+15.2,0,1.2);
 [[-11,18*sc],[11,14*sc]].forEach(([x,h])=>{B_(g,stone,x,3+h+.3,0,14.8,.6,14.8);for(let i=0;i<9;i++)B_(g,stone,x-6+i*1.5,3+h+1,7,.25,1,.25);B_(g,M(0x9ec9b0,{metalness:.4}),x,3+h+3,0,6,4,6)});
 for(let k=1;k<5;k++)B_(g,stone,0,3+k*6.5,7.1,13,.25,.8);return g};
LM.mossovet=()=>hotelB('#e6b8b0',.8);LM.stalinK=()=>hotelB('#d9c28a',1.15);LM.mfa=()=>hotelB('#e4e0d0',1.25);
/*LM3-BLOCK-END lm3_bA.js*/

/*LM3-BLOCK lm3_bB.js*/
/* ---- Batch B: Theatre Square ---- */
const mosT2=ctex(256,128,(x,w,h)=>{x.fillStyle='#7aa8c0';x.fillRect(0,0,w,h);const cs=['#2a6fb8','#e0b030','#c0392b','#2e9c4a','#f2e6c8','#8a3a8a','#46b3a8'];for(let i=0;i<260;i++){x.fillStyle=cs[RI(0,6)];x.beginPath();x.arc(R(0,w),R(0,h),R(4,13),0,6.28);x.fill()}x.fillStyle='#f6d9b0';x.beginPath();x.arc(w*.5,h*.42,17,0,6.28);x.fill();x.fillStyle='#c0392b';x.fillRect(w*.5-30,h*.62,60,50);x.fillStyle='#e0b030';x.fillRect(w*.5-6,h*.1,12,6);x.strokeStyle='#e8d9a8';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6)});
/* Hotel Metropol: Art Nouveau: mustard walls with arched windows, scalloped attic, large mosaic 'Princess of Dreams' panel, ceramic frieze, wrought-iron balconies */
LM.metropol=()=>{const g=new THREE.Group(),fm=(w,h)=>fxs('#dcb450','#fff6e0','#2e3340',w,h,{shape:'arch',band:[.06,.4,.86],j0:1,j1:0});B_(g,fm(26,17),0,8.5,0,26,17,12);B_(g,wht,0,17.4,0,26.8,.8,12.8);const fr=new THREE.Mesh(new THREE.PlaneGeometry(25,1.6),new THREE.MeshStandardMaterial({map:mosT2,roughness:.4}));fr.position.set(0,16,6.04);g.add(fr);
 const p=new THREE.Mesh(new THREE.PlaneGeometry(13,6),new THREE.MeshStandardMaterial({map:mosT2,roughness:.4,emissive:0x302010,emissiveIntensity:.15}));p.position.set(0,12.2,6.05);g.add(p);B_(g,gold(),0,12.2,6.02,13.6,6.6,.06);
 for(let i=-4;i<=4;i++){const h=i==0?3.4:(Math.abs(i)%2?1.6:2.3);D_(g,M(i%2?0x8a9a74:0x7a8a64,{roughness:.5}),i*2.8,18,0,1.5,h)}B_(g,wht,0,21.4,0,6,.4,6);for(let i=0;i<12;i++)B_(g,M(0x222222),-11+i*2,5.5,6.2,.1,.5,1).scale.z=1;for(const x of[-9,9])B_(g,M(0x222222),x,6,6.4,5,.15,1.4);return g};
/* Bolshoi Theatre: rusticated base, eight Ionic columns, pediment with gilded Apollo quadriga, wings with arched windows, grand stairs */
LM.bolshoi=()=>{const g=new THREE.Group(),cr='#eadfb8',fm=(w,h)=>fxs(cr,'#fbf5e6','#2e3340',w,h,{shape:'arch',band:[.08,.88],rust:1,j0:1,j1:0});B_(g,fm(34,12),0,6,0,34,12,12);B_(g,wht,0,12.3,0,34.8,.7,12.8);B_(g,M(0xb8a878),0,1.1,0,35,2.2,13);
 B_(g,fm(18,12),0,6,5.5,18,12,3);cols(g,wht,-7.4,7.4,2.2,7.7,.62,10,8);B_(g,wht,0,12.6,7.7,17.6,1.6,1.9);pedi(g,wht,0,14.4,7.7,9.2,2.6,1.4);B_(g,M(0xd9cba0),0,13.4,7.2,7,1,.1);quadriga(g,0,16.8,7.7,1.1);
 [-1,1].forEach(s=>{B_(g,fm(6,15),s*16,7.5,0,6,15,12.6);B_(g,wht,s*16,15.3,0,6.8,.6,13.4)});for(let i=0;i<6;i++)B_(g,M(0xbdb090),0,.15+i*.2,9.1+(5-i)*.5,19,.4,.7);arch(g,0,2.2,7.14,3.2,6.4);[-12,12].forEach(x=>C_(g,wht,x,2.8,7,.4,5.6));return g};
/* Kitay-gorod wall: red brick with swallowtail merlons, loopholes, gate tower with arch and hipped tile roof, small corner tower */
LM.kgwall=()=>{const g=new THREE.Group();B_(g,wallM,0,3.6,0,34,7.2,2);for(let i=0;i<17;i++){const x=-16+i*2;B_(g,wallM,x,8,0,1.2,1.6,1.1);Y_(g,wallM,x,9.2,0,.75,.8,.75)}for(let i=0;i<8;i++)arch(g,-14+i*4,3.2,1.04,.35,1.2);B_(g,stone,0,.2,0,34.6,.4,2.5);
 B_(g,wallM,-9,7,0,6,14,6);arch(g,-9,0,3.04,2.6,5.6);arch(g,-9,0,-3.04,2.6,5.6,{ry:Math.PI});B_(g,stone,-9,14.2,0,6.8,.5,6.8);merl(g,wallM,-11.5,-6.5,15.1,2.8,5,.9,1,.6);Y_(g,M(0x6b3a2a,{roughness:.6}),-9,18,0,4.4,6.4,4.4);
 B_(g,wallM,10,6,0,4,12,4);B_(g,stone,10,12.2,0,4.6,.5,4.6);Y_(g,M(0x6b3a2a,{roughness:.6}),10,15.4,0,3.1,5.6,3.1);return g};
/*LM3-BLOCK-END lm3_bB.js*/

/*LM3-BLOCK lm3_bC.js*/
/* ---- Batch C: Tverskaya + Arbat ---- */
const grafT2=ctex(512,256,(x,w,h)=>{x.fillStyle='#8a7f78';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle='rgba(60,50,45,.25)';x.fillRect(R(0,w),R(0,h),R(20,80),2)}
 const cs=['#ff3d9a','#27e8ff','#ffd23f','#7a3cff','#2e9c4a','#ffffff','#ff7a1a'];for(let i=0;i<46;i++){x.fillStyle=cs[RI(0,6)];x.globalAlpha=.75;x.fillRect(R(0,w),R(0,h),R(10,70),R(5,22))}x.globalAlpha=1;
 x.fillStyle='#2a2a30';x.beginPath();x.ellipse(256,100,50,64,0,0,6.29);x.fill();x.fillStyle='#e8c9a0';x.beginPath();x.ellipse(256,104,38,52,0,0,6.29);x.fill();x.fillStyle='#15151a';x.beginPath();x.moveTo(206,90);x.quadraticCurveTo(256,20,306,90);x.lineTo(296,70);x.quadraticCurveTo(256,40,216,70);x.fill();x.fillRect(228,96,16,6);x.fillRect(268,96,16,6);x.fillRect(240,132,32,4);
 x.fillStyle='#d9342b';x.fillRect(190,160,132,70);x.fillStyle='#fff';x.font='bold 44px Impact,sans-serif';x.textAlign='center';x.fillText('\u0426\u041e\u0419 \u0416\u0418\u0412',256,214);x.font='bold 26px Impact,sans-serif';x.fillStyle='#ffd23f';x.fillText('\u041a\u0418\u041d\u041e',70,50);x.fillText('\u0412\u0418\u041a\u0422\u041e\u0420',440,60);x.fillStyle='#27e8ff';x.font='22px Impact,sans-serif';x.fillText('\u0417\u0412\u0415\u0417\u0414\u0410 \u041f\u041e \u0418\u041c\u0415\u041d\u0418 \u0421\u041e\u041b\u041d\u0426\u0415',90,236);
 x.strokeStyle='#27e8ff';x.lineWidth=3;for(let i=0;i<12;i++){x.beginPath();x.moveTo(R(0,w),R(150,h));x.lineTo(R(0,w),h);x.stroke()}});
/* Stalinist high-rise (Tverskaya, Arbat): stepped tiers, corner turrets, rusticated base, spire with star */
LM.stalin=()=>{const g=new THREE.Group(),fm=(w,h)=>fxs('#e8dcb0','#ffffff','#33465e',w,h,{shape:'rect',pil:1,rust:1,band:[.92]}),sp=M(0x9ec9b0,{metalness:.4,roughness:.4});
 B_(g,M(0xb8a070),0,1.4,0,24,2.8,15);B_(g,fm(22,16),0,10.8,0,22,16,14);B_(g,stone,0,19.1,0,23,.6,15);B_(g,fm(16,12),0,25.4,0,16,12,11);B_(g,stone,0,31.7,0,17,.6,12);B_(g,fm(10,9),0,36.5,0,10,9,8);B_(g,stone,0,41.2,0,11,.5,9);
 B_(g,fm(6,6),0,44.7,0,6,6,6);Y_(g,sp,0,52,0,4.4,9,4.4);mesh(cylG,gold(),g,0,58.5,0,.1,4,.1);rstar(g,0,61.2,0,1.3);[-1,1].forEach(s=>{B_(g,fm(5,14),s*9.5,26.8,0,5,12,9);Y_(g,sp,s*9.5,35.5,0,3.8,5.5,3.8);B_(g,fm(4,8),s*7.2,23,0,4,8,10)});
 for(let k=0;k<3;k++)for(let i=-3;i<=3;i+=2)B_(g,stone,i*2.6,6+k*4.5,7.2,2,.2,.5);arch(g,0,2.8,7.04,3.4,5);return g};
/* Pushkin monument: gilded-bronze figure with hand behind back on a tall granite pedestal, steps, inscriptions and four lamps */
LM.pushkin=()=>{const g=new THREE.Group(),gr=M(0x8a8f96,{roughness:.5}),br=M(0x4a3a24,{metalness:.6,roughness:.4});C_(g,stone,0,.15,0,4.6,.4);for(let i=0;i<3;i++)B_(g,gr,0,.5+i*.3,0,3.8-i*.5,.3,3.8-i*.5);B_(g,gr,0,3.2,0,2.6,3.2,2.6);B_(g,gr,0,5,0,3,.4,3);B_(g,M(0x2a2d33),0,3.2,1.32,1.8,1.2,.05);
 const f=figure(g,4.6,br,.05);f.position.y=5.2;mesh(boxG,br,f,0,2.4,-.15,.7,1.5,.25);[[-2.8,2.8],[2.8,2.8],[-2.8,-2.8],[2.8,-2.8]].forEach(([x,z])=>{C_(g,dkm,x,1.6,z,.07,3.2);mesh(sphG,M(0xffe2a0,{emissive:0xffcf70,emissiveIntensity:.8}),g,x,3.3,z,.22,.22,.22,false)});return g};
/* Mayakovsky monument: tall dark-metal figure leaning forward on a high plinth */
LM.mayak=()=>{const g=new THREE.Group(),m=M(0x55585f,{metalness:.6,roughness:.4}),gr=M(0x777c84,{roughness:.5});for(let i=0;i<3;i++)B_(g,gr,0,.25+i*.4,0,4-i*.6,.4,4-i*.6);B_(g,gr,0,3.6,0,2.4,4.8,2.4);B_(g,M(0x2a2d33),0,3.5,1.23,1.6,1.4,.05);
 const f=figure(g,8,m,-.18);f.position.y=6;f.position.z=-.2;mesh(boxG,m,f,0,6,.1,2.2,.12,.12);[-1,1].forEach(s=>mesh(boxG,m,g,s*1.3,6.2,.4,.4,.4,.4));return g};
/* Belorussky station: green & white neoclassical, central arched hall with clock and pediment, wings with arched windows, glass platform canopy, train */
LM.station=()=>{const g=new THREE.Group(),fm=(w,h)=>fxs('#6fa59a','#fbf5e6','#2c3a3e',w,h,{shape:'arch',band:[.9],j0:1,j1:0}),gn=M(0x4f8a78,{roughness:.6});B_(g,fm(40,14),0,7,0,40,14,14);B_(g,wht,0,14.3,0,41,.7,15);B_(g,fm(12,21),0,10.5,0,12,21,15);B_(g,wht,0,21.3,0,12.8,.7,15.8);pedi(g,wht,0,23.2,7.8,6.4,3.2,1.6);
 arch(g,0,5,7.55,6.2,10);clockFace(g,0,24.6,7.9,1.9);cols(g,wht,-5,5,1,7.8,.38,8,5);B_(g,wht,0,9.2,7.8,11.6,.8,1.2);
 [-1,1].forEach(s=>{B_(g,fm(7,18),s*17,9,0,7,18,14.4);B_(g,wht,s*17,18.3,0,7.8,.6,15.2);Y_(g,gn,s*17,21.6,0,5.6,6,5.6)});for(let i=0;i<5;i++)B_(g,stone,0,.15+i*.15,9.2+(4-i)*.5,13,.3,.7);
 const gl=M(0x9fd8ff,{transparent:true,opacity:.5,roughness:.1,emissive:0x1a3a5a,emissiveIntensity:.3});B_(g,gl,0,6,17,34,.3,9);for(let i=0;i<9;i++)C_(g,dkm,-16+i*4,3,13.5,.12,6);B_(g,gn,0,1.7,19,3,3.2,24).rotation.y=0;B_(g,wht,0,2.5,19,3.1,.5,24.2);B_(g,M(0xdfe6ef),0,3.3,19.2,3.05,1.1,22);return g};
/* Triumphal Gates: single huge arch with paired columns, relief panels, attic with inscription, gilded chariot and soldier statues on plinths */
LM.arch=()=>{const g=new THREE.Group(),gd=gold(),br=M(0x6b5a3a,{metalness:.5,roughness:.4});B_(g,stone,0,6.5,0,22,13,5.2);B_(g,dkm,0,5,2.68,6.4,10,.4);arch(g,0,.2,2.62,6.4,10.2);arch(g,0,.2,-2.62,6.4,10.2,{ry:Math.PI});
 for(const s of[-1,1])for(const z of[2.9,-2.9])cols(g,wht,s*5.2,s*8.2,.4,z,.5,10.6,2);B_(g,wht,0,11.6,2.9,22.6,1.2,.9);B_(g,wht,0,11.6,-2.9,22.6,1.2,.9);B_(g,stone,0,14.2,0,23,3.6,5.8);B_(g,M(0x2a2d33),0,14.2,2.95,13,1.8,.06);B_(g,gd,0,16.4,0,23,.5,6);
 for(const s of[-1,1]){B_(g,stone,s*9.8,6.5,2.96,3.4,5.4,.08);B_(g,stone,s*9.8,14.2,3.02,2.4,1.6,.08)}quadriga(g,0,17,0,1.25);for(const x of[-7,7]){B_(g,stone,x,15.4,0,2,1.6,2);const f=figure(g,3.2,br,0);f.position.set(x,16.2,0)}return g};
/* Wall of Tsoi: painted brick wall with a portrait, slogans, drips, shrine candles and a lamp */
LM.tsoi=()=>{const g=new THREE.Group();B_(g,M(0xffffff,{map:grafT2,roughness:.9}),0,2.6,0,18,5.2,.6);B_(g,stone,0,5.4,0,18.4,.4,.9);B_(g,stone,0,.15,0,18.6,.3,1);B_(g,M(0x5a5048),0,2.6,-.5,18,5.2,.4);[-6,0,6].forEach(x=>{const c=mesh(cylG,M(0xfff0c0,{emissive:0xffd070,emissiveIntensity:.8}),g,x,.5,1,.08,.4,.08,false);mesh(sphG,M(0xffb040,{emissive:0xff8a20,emissiveIntensity:1.2}),g,x,.78,1,.07,.1,.07,false)});C_(g,dkm,-9.2,2.2,1,.07,4.4);mesh(sphG,M(0xffe2a0,{emissive:0xffcf70,emissiveIntensity:.8}),g,-9.2,4.5,1,.22,.22,.22,false);return g};
/* Turandot fountain: round basin, gilded Turandot figure on a pedestal with four attendants, animated jets and lamps */
LM.turandot=()=>{const g=new THREE.Group(),gd=gold(),wt=M(0x5ec8ff,{emissive:0x2a8ac0,emissiveIntensity:.5,roughness:.1});C_(g,stone,0,.35,0,3.3,.9);C_(g,wt,0,.78,0,2.9,.06);mesh(new THREE.TorusGeometry(3.1,.22,8,32),stone,g,0,.85,0,1,1,1).rotation.x=Math.PI/2;C_(g,stone,0,1.7,0,.9,1.6);C_(g,stone,0,2.6,0,1.15,.4);
 mesh(cone8,gd,g,0,3.6,0,.7,1.6,.7);C_(g,gd,0,4.7,0,.28,.8);mesh(sphG,gd,g,0,5.3,0,.26,.3,.26);[-.6,.6].forEach(s=>C_(g,gd,s,4.5,0,.07,.9).rotation.z=-s*.6);const jets=[];
 for(let i=0;i<4;i++){const a=i/4*Math.PI*2+Math.PI/4,x=Math.sin(a)*2,z=Math.cos(a)*2;mesh(cone8,gd,g,x,1.3,z,.3,.9,.3);mesh(sphG,gd,g,x,1.9,z,.14,.16,.14);jets.push(mesh(new THREE.ConeGeometry(.15,1,8),M(0xffffff,{transparent:true,opacity:.55}),g,Math.sin(a)*2.5,1.2,Math.cos(a)*2.5,1,2,1,false))}
 g.userData.anim=()=>{const t=performance.now()/260;jets.forEach((j,i)=>{j.scale.y=1.4+Math.sin(t+i)*.6;j.position.y=.8+j.scale.y*.45})};return g};
/* Matryoshka: giant two-piece nesting doll with painted shawl, face, floral apron + two smaller dolls */
const matT2=ctex(128,256,(x,w,h)=>{x.fillStyle='#d9342b';x.fillRect(0,0,w,h);x.fillStyle='#f2c14e';x.beginPath();x.moveTo(8,96);x.quadraticCurveTo(64,0,120,96);x.lineTo(112,150);x.lineTo(16,150);x.fill();x.fillStyle='#f6d9b0';x.beginPath();x.ellipse(64,92,31,36,0,0,6.29);x.fill();x.fillStyle='#d9342b';x.beginPath();x.moveTo(22,74);x.quadraticCurveTo(64,30,106,74);x.quadraticCurveTo(64,56,22,74);x.fill();
 x.fillStyle='#2a2a30';x.fillRect(48,86,8,6);x.fillRect(72,86,8,6);x.fillStyle='#c0392b';x.beginPath();x.arc(64,106,7,0,Math.PI);x.fill();x.fillStyle='#f4a0a0';x.beginPath();x.arc(46,100,6,0,6.29);x.arc(82,100,6,0,6.29);x.fill();
 x.fillStyle='#fff';x.beginPath();x.moveTo(16,160);x.lineTo(112,160);x.lineTo(124,250);x.lineTo(4,250);x.fill();for(let i=0;i<22;i++){x.fillStyle=['#2f64c9','#2e9c4a','#f2c14e','#d9342b','#8a3a8a'][i%5];x.beginPath();x.arc(R(20,108),R(170,240),R(5,10),0,6.28);x.fill();x.fillStyle='#2e9c4a';x.fillRect(R(20,108),R(170,240),10,3)}x.strokeStyle='#f2c14e';x.lineWidth=5;x.strokeRect(4,158,120,92);x.fillStyle='#f2c14e';x.fillRect(0,152,w,6)});
LM.matry=()=>{const g=new THREE.Group(),one=(s,x,z,ry)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(V2([[.001,0],[1.45,.08],[2.05,1.3],[2.0,2.9],[1.5,4.3],[.95,5.1],[.001,5.7]]),28),M(0xffffff,{map:matT2,roughness:.35,metalness:.1}));m.scale.setScalar(s);m.position.set(x,0,z);m.rotation.y=ry;g.add(m);C_(g,stone,x,-.05,z,2.5*s,.5)};one(1,0,0,Math.PI);one(.7,4.2,1.5,Math.PI*.85);one(.5,6.6,2.6,Math.PI*.8);return g};
/*LM3-BLOCK-END lm3_bC.js*/

/*LM3-BLOCK lm3_bD.js*/
/* ---- Batch D: Embankment + Moscow City ---- */
/* Cathedral of Christ the Saviour: marble cross-in-square body with gabled arms, arched windows, relief panels, huge gilded ribbed dome on colonnaded drum, four corner domes, stylobate */
LM.cathedral=()=>{const g=new THREE.Group(),gd=gold(),m=(w,h)=>fxs('#f3eee2','#d9cba8','#3a4a5a',w,h,{shape:'arch',band:[.1,.5,.9],j0:1,j1:0}),rib=DOMES[4];B_(g,stone,0,1,0,44,2,44);for(let i=0;i<4;i++)B_(g,stone,0,.2+i*.35,24+(3-i)*.8,20,.4,1.2);
 B_(g,m(26,19),0,11.5,0,26,19,26);B_(g,wht,0,21.2,0,27,.8,27);
 [[0,16],[0,-16],[16,0],[-16,0]].forEach(([x,z],i)=>{const rz=i<2?1:0,w=i<2?14:14;B_(g,m(14,16),x*(.5)+ (i<2?0:x*.0),10,z*.5+(i<2?0:0),i<2?14:6,16,i<2?6:14);B_(g,m(14,16),x*.75,10,z*.75,i<2?14:6,16,i<2?6:14)});
 cols(g,wht,-5.5,5.5,2,13.6,.55,13,6);B_(g,wht,0,15.4,13.6,13,1.2,1.8);pedi(g,wht,0,17.2,13.6,7,3.2,1.4);arch(g,0,2,13.1,4,9);for(const s of[-1,1])B_(g,M(0xd9cfb0),s*9,9,13.08,3,5,.1);
 C_(g,wht,0,26.5,0,9,10);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;C_(g,wht,Math.sin(a)*8.6,26.5,Math.cos(a)*8.6,.38,8.6);arch(g,Math.sin(a+Math.PI/16)*8.9,24.6,Math.cos(a+Math.PI/16)*8.9,1.2,3.4,{ry:a+Math.PI/16})}C_(g,stone,0,31.8,0,9.6,.7);
 D_(g,rib,0,32,0,9.4,9);C_(g,stone,0,41.6,0,2.4,2.6);D_(g,rib,0,42.8,0,2.6,2.8);mesh(cylG,gd,g,0,48,0,.14,5,.14);B_(g,gd,0,48.5,0,1.8,.2,.2);
 [[-11,-11],[11,-11],[-11,11],[11,11]].forEach(([x,z])=>{C_(g,wht,x,24.4,z,3,6);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;C_(g,wht,x+Math.sin(a)*2.8,24.4,z+Math.cos(a)*2.8,.2,5)}D_(g,rib,x,27.6,z,3.3,3.4);mesh(cylG,gd,g,x,32,z,.08,2.6,.08)});return g};
/* Peter the Great monument (Tsereteli): rocky base, four tiers of tall ships with hulls, bowsprits, gun-port stripes, masts, billowing sails, flags; gilded Peter with raised scroll on top */
LM.peter=()=>{const g=new THREE.Group(),wd=M(0x8a5a3a,{roughness:.8}),dk=M(0x5a3a22),sl=M(0xf2efe6,{roughness:.6,side:THREE.DoubleSide}),gd=gold();C_(g,M(0x4a5a4a),0,.6,0,8,1.6);C_(g,stn,0,1.8,0,5.6,1.4);
 for(let i=0;i<4;i++){const y=3+i*10,w=4.4-i*.4,L=14-i*2;B_(g,wd,0,y+1.8,0,w,3.6,L);B_(g,dk,0,y+.35,0,w+.4,.7,L+.4);for(let k=0;k<5;k++)B_(g,M(0xf2c14e),0,y+2.2,-L/2+2+k*(L-4)/4,w+.15,.35,.8);mesh(cone8,wd,g,0,y+2,-L/2-1.5,w*.5,4,w*.5).rotation.x=-Math.PI/2;B_(g,wd,0,y+4.6,L/2-1.6,w*.9,2.4,3.2);
  C_(g,dk,0,y+9,0,.28,10);C_(g,dk,0,y+9,-3.2,.22,8);C_(g,dk,0,y+9,3.2,.22,8);for(const z of[-3.2,0,3.2]){const s=B_(g,sl,0,y+8,z-.5,.12,5.4,3.6-i*.2);s.rotation.z=(z?.08:-.1);s.rotation.x=.2}B_(g,M(0xd52b1e),0,y+14.2,0,.1,1,1.8)}
 C_(g,dk,0,48,0,.35,22);B_(g,sl,0,50,.5,.12,9,5);const f=new THREE.Group();f.position.set(0,59,0);g.add(f);figure(f,9,gd,0);mesh(cone8,gd,f,0,3.5,.9,1.3,6,.5).rotation.x=.2;C_(f,gd,1.3,6.6,.4,.12,2.2).rotation.z=-.9;return g};
/* Ferris wheel (Gorky Park): twin rims, inner ring, 24 spokes, hub, 20 lit gondolas kept upright, A-frame supports, deck and ticket booth; rotates */
LM.ferris=()=>{const g=new THREE.Group(),w=new THREE.Group(),st=M(0xdfe6ef,{metalness:.4,roughness:.4}),dk=M(0x44505e);w.position.y=22;g.add(w);[-1.2,1.2].forEach(z=>{mesh(new THREE.TorusGeometry(19,.32,6,60),st,w,0,0,z,1,1,1,false);mesh(new THREE.TorusGeometry(9,.2,6,40),st,w,0,0,z,1,1,1,false)});
 for(let i=0;i<12;i++){[-1.2,1.2].forEach(z=>{const s=mesh(boxG,st,w,0,0,z,.14,38,.14,false);s.rotation.z=i/12*Math.PI})}C_(w,dk,0,0,0,1.6,3.4).rotation.x=Math.PI/2;const gs=[],cols=[0xe53935,0x1e88e5,0xfdd835,0x43a047];
 for(let i=0;i<20;i++){const a=i/20*Math.PI*2,c=new THREE.Group();c.position.set(Math.sin(a)*19,Math.cos(a)*19,0);mesh(boxG,M(cols[i%4]),c,0,-1.4,0,2,1.8,2.8,false);mesh(boxG,M(0xffe9b0,{emissive:0xffc860,emissiveIntensity:.5}),c,0,-1.3,0,2.04,.8,2.84,false);mesh(boxG,dk,c,0,-.4,0,2.1,.12,2.9,false);C_(c,dk,0,-.2,0,.05,.7);w.add(c);gs.push(c)}
 [-1,1].forEach(s=>{const a=mesh(boxG,st,g,0,11.8,s*5,.6,24,.6,false);a.rotation.x=s*.22;const b=mesh(boxG,st,g,s*.0,10.5,s*-5,.01,.01,.01,false);b.visible=false});B_(g,st,0,.4,0,3.4,.8,16);B_(g,M(0x8a8f96),0,.3,8,10,.6,6);B_(g,M(0xd9342b),3,1.4,9,3,2.2,2.4);Y_(g,M(0x555a66),3,3.4,9,2.4,1.4,2);
 g.userData.anim=dt=>{w.rotation.z+=dt*.15;gs.forEach(c=>c.rotation.z=-w.rotation.z)};return g};
/* Moscow City towers (glass, faceted, distinct silhouettes) */
const prismT=(g,m,rb,rt,h,x,z,y0)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,4),m);o.rotation.y=Math.PI/4;o.position.set(x,y0+h/2,z);g.add(o);return o};
const glassGlow=(g,x,y,z,w,h,d)=>B_(g,M(0x9fe9ff,{emissive:0x39c8ff,emissiveIntensity:.8}),x,y,z,w,h,d);
LM.fed=()=>{const g=new THREE.Group(),m=glM(4,8),m2=glM(4,6);m.color.setHex(0xcfe4f4);B_(g,M(0x30343e),0,3,2,34,6,26);[-1,1].forEach(s=>B_(g,M(0xffe9b0,{emissive:0xffc860,emissiveIntensity:.7}),s*16,2,2,.8,3,.8));
 prismT(g,m,8.2,6.6,45,0,0,5);prismT(g,m,6.6,4.8,35,0,0,50);prismT(g,m,4.8,2.6,18,0,0,85);const sail=new THREE.Mesh(new THREE.CylinderGeometry(.2,3.4,18,4),m);sail.rotation.y=Math.PI/4;sail.position.set(0,112,0);g.add(sail);C_(g,M(0xcfd8e0),0,128,0,.2,16);
 prismT(g,m2,6.4,5.2,36,10.5,4,5);const dm=new THREE.Mesh(new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),m2);dm.scale.set(5.3,9,5.3);dm.position.set(10.5,41,4);g.add(dm);for(const[x,z]of[[7,-1],[14,-1],[7,9],[14,9]])glassGlow(g,x,20,z,.25,34,.25);for(const[x,z]of[[-4.2,0],[4.2,0],[0,-4.2],[0,4.2]])glassGlow(g,x,30,z,.25,50,.25);return g};
/* Evolution Tower: 40 glass slices twisting ~150 degrees with slight taper, crowned by a spiral cap */
LM.evo=()=>{const g=new THREE.Group(),m=glM(1,.5);m.color.setHex(0xbfe0f0);B_(g,M(0x30343e),0,2,0,18,4,18);for(let i=0;i<40;i++){const s=1-i*.0045;const o=mesh(boxG,m,g,0,4+i*1.9+.95,0,9.4*s,2,9.4*s,false);o.rotation.y=i*.066}
 const top=mesh(new THREE.ConeGeometry(1,1,4),m,g,0,82,0,5.4,8,5.4,false);top.rotation.y=40*.066+Math.PI/4;glassGlow(g,0,40,0,.4,80,.4).visible=false;C_(g,M(0xcfd8e0),0,90,0,.15,8);return g};
/* Mercury City: copper-bronze glass tower with a stepped, angular crown and a slanted cut roof */
LM.merc=()=>{const g=new THREE.Group(),m=glM(3,8);m.color.setHex(0xffb878);B_(g,M(0x3a2e24),0,2,0,16,4,16);B_(g,m,0,38,0,13,68,13);B_(g,m,0,75,0,10,12,10);B_(g,m,0,84,0,7,8,7);const sl=B_(g,m,0,90,0,7.4,7,7.4);sl.rotation.z=.14;Y_(g,m,0,95,0,5,7,5);C_(g,M(0xcfd8e0),0,102,0,.15,9);for(const x of[-6.6,6.6])glassGlow(g,x,36,6.6,.22,60,.22);for(const z of[-6.6,6.6])glassGlow(g,6.6,36,z,.22,60,.22);return g};
/* OKO: two towers with chamfered, sloped crowns on a lit podium; vertical light bands */
LM.oko=()=>{const g=new THREE.Group(),m1=glM(2,10),m2=glM(2,12);m1.color.setHex(0xdfeaff);m2.color.setHex(0xcfe0f2);B_(g,M(0x30343e),0,3,0,40,6,22);B_(g,m1,-9,50,0,13,88,13);B_(g,m1,-9,96,0,13,8,13).rotation.z=.2;Y_(g,m1,-9,102,0,8,9,8);B_(g,m2,9,64,0,11,116,11);const t=B_(g,m2,9,126,0,11,12,11);t.rotation.z=-.22;Y_(g,m2,9,134,0,7,10,7);C_(g,M(0xcfd8e0),9,146,0,.15,10);[-15.4,-2.6].forEach(x=>glassGlow(g,x,50,6.6,.3,86,.3));[3.4,14.6].forEach(x=>glassGlow(g,x,62,5.6,.3,112,.3));return g};
/* Imperia Tower: tall central glass tower flanked by two slender towers, faceted crown with sloped wedge and crescent cap */
LM.imperia=()=>{const g=new THREE.Group(),m=glM(3,10);m.color.setHex(0xffe0b0);B_(g,M(0x30343e),0,2,0,22,4,14);B_(g,m,0,44,0,12,80,12);[-8,8].forEach(x=>{B_(g,m,x,34,0,4.4,60,10);Y_(g,m,x,66,0,3.2,6,7)});const w=Y_(g,m,0,90,0,8.6,12,8.6);const c=new THREE.Mesh(new THREE.CylinderGeometry(6.6,6.6,10,24,1,false,0,Math.PI),m);c.rotation.z=Math.PI/2;c.rotation.y=Math.PI/2;c.position.y=87;g.add(c);glassGlow(g,0,44,6.2,.3,78,.3);C_(g,M(0xcfd8e0),0,100,0,.15,8);return g};
/* Ostankino TV tower: tapered concrete shaft on ten angled legs, three-level observation pod, banded red-white antenna with beacons */
LM.ostankino=()=>{const g=new THREE.Group(),c=M(0xd8d8d2,{roughness:.8}),dk=M(0x9fb0c0);for(let i=0;i<10;i++){const a=i/10*Math.PI*2,o=mesh(new THREE.CylinderGeometry(.35,.9,26,6),c,g,Math.sin(a)*5.4,12.9,Math.cos(a)*5.4,1,1,1,false);o.rotation.z=-Math.sin(a)*.32;o.rotation.x=Math.cos(a)*.32}
 mesh(new THREE.CylinderGeometry(1.2,5.8,60,16),c,g,0,50,0,1,1,1,false);mesh(new THREE.CylinderGeometry(.8,1.2,12,12),c,g,0,86,0,1,1,1,false);
 C_(g,c,0,92,0,6.8,1.2);C_(g,dk,0,94.4,0,6.2,3.4);C_(g,c,0,96.6,0,7.2,1);C_(g,dk,0,98.4,0,5.2,2.6);C_(g,c,0,100,0,5.6,.8);for(let i=0;i<8;i++){C_(g,i%2?M(0xd52b1e):M(0xffffff),0,103+i*4.2,0,.34-i*.02,4.2)}mesh(sphG,M(0xff3030,{emissive:0xff2020,emissiveIntensity:2}),g,0,138,0,.7,.7,.7,false);mesh(sphG,M(0xff3030,{emissive:0xff2020,emissiveIntensity:2}),g,0,101,0,.5,.5,.5,false);return g};
/*LM3-BLOCK-END lm3_bD.js*/

/*LM3-END*/
