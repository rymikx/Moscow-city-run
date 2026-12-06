/* ================= MOSCOW: FACADES / ROADS / LANDMARKS / ZONES ================= */
const FACM=[];
function fac(base,frame,glass,o){o=o||{};const c=o.c||6,r=o.r||12,W=128,H=256,cw=W/c,rh=H/r;
 const map=ctex(W,H,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.fillStyle='rgba(0,0,0,'+R(0,.07)+')';x.fillRect(R(0,w),R(0,h),RI(1,3),RI(1,3))}
  for(let j=0;j<r;j++){x.fillStyle='rgba(0,0,0,.14)';x.fillRect(0,j*rh,w,2)}
  for(let j=1;j<r-1;j++)for(let i=0;i<c;i++){const X=i*cw+cw*.2,Y=j*rh+rh*.2,ww=cw*.6,hh=rh*.62;x.fillStyle=frame;x.fillRect(X-2,Y-2,ww+4,hh+4);x.fillStyle=glass;x.fillRect(X,Y,ww,hh);x.fillStyle=frame;x.fillRect(X+ww/2-1,Y,2,hh)}});
 const em=ctex(W,H,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let j=1;j<r-1;j++)for(let i=0;i<c;i++)if(Math.random()<(o.lit||.5)){x.fillStyle=['#ffd98a','#ffe9b8','#ffc070'][RI(0,2)];x.fillRect(i*cw+cw*.2,j*rh+rh*.2,cw*.6,rh*.62)}});
 const m=M(0xffffff,{map,emissiveMap:em,emissive:0xffffff,emissiveIntensity:.15,roughness:o.rg||.75,metalness:o.mt||0});FACM.push(m);return m}
fac('#a8452f','#efe3cf','#2b2a33',{c:6,r:12});fac('#eadfb4','#ffffff','#33465e',{c:7,r:14});fac('#d9a441','#ffffff','#3a3a4a',{c:7,r:8});fac('#f0d479','#ffffff','#3b4a5a',{c:5,r:10});fac('#e9a3ac','#ffffff','#3b4a5a',{c:5,r:10});fac('#a3d6b2','#ffffff','#3b4a5a',{c:5,r:10});fac('#92b7e3','#ffffff','#3b4a5a',{c:5,r:10});fac('#2f6f9f','#9fd9ff','#14344f',{c:10,r:40,lit:.6,mt:.4,rg:.25});fac('#f3eee2','#d8cdb8','#4a5566',{c:6,r:10});
fac('#9aa0a6','#e8eaed','#2b3440',{c:6,r:14});fac('#c0705a','#f4e6d8','#3a2f30',{c:5,r:10});fac('#d9cfb4','#ffffff','#3b4658',{c:7,r:10});fac('#7d3a2c','#e8dccb','#241f26',{c:6,r:12});fac('#6fa59a','#f3f0e6','#2c3a3e',{c:7,r:12});
const rtex=fn=>{const t=ctex(512,128,fn);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,4);return t};
const cobT=rtex((x,w,h)=>{x.fillStyle='#6b645c';x.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=0;i<48;i++){const g=RI(95,150);x.fillStyle='rgb('+g+','+(g-8)+','+(g-16)+')';x.fillRect(i*10.7+(j%2?5:0),j*8+1,9,6)}});
const asT=rtex((x,w,h)=>{x.fillStyle='#3a3d46';x.fillRect(0,0,w,h);for(let i=0;i<1200;i++){const g=RI(40,80);x.fillStyle='rgb('+g+','+g+','+(g+6)+')';x.fillRect(Math.random()*w,Math.random()*h,2,2)}x.fillStyle='#e8e8e8';[.375,.625].forEach(u=>{for(let k=0;k<2;k++)x.fillRect(u*w-2,k*64+8,4,30)});x.fillStyle='#d9b300';[.04,.96].forEach(u=>x.fillRect(u*w-2,0,4,h))});
const tlT=rtex((x,w,h)=>{x.fillStyle='#b9a998';x.fillRect(0,0,w,h);x.fillStyle='#8f8272';for(let i=0;i<=16;i++)x.fillRect(i*32,0,2,h);for(let j=0;j<=8;j++)x.fillRect(0,j*16,w,2);x.fillStyle='#c98f8f';x.fillRect(w*.45,0,w*.1,h)});
const grvT=rtex((x,w,h)=>{x.fillStyle='#b9a77f';x.fillRect(0,0,w,h);for(let i=0;i<1400;i++){const g=RI(150,210);x.fillStyle='rgb('+g+','+(g-12)+','+(g-40)+')';x.fillRect(Math.random()*w,Math.random()*h,2,2)}});
const grnT=rtex((x,w,h)=>{x.fillStyle='#8d8f92';x.fillRect(0,0,w,h);x.fillStyle='#6c6f73';for(let i=0;i<=8;i++)x.fillRect(i*64,0,2,h);for(let j=0;j<=4;j++)x.fillRect(0,j*32,w,2)});
const pavT=ctex(256,256,(x,w,h)=>{x.fillStyle='#bdb7ab';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){const g=RI(150,200);x.fillStyle='rgb('+g+','+(g-4)+','+(g-10)+')';x.fillRect(Math.random()*w,Math.random()*h,3,3)}x.fillStyle='#8f897d';for(let i=0;i<=4;i++){x.fillRect(i*64,0,2,h);x.fillRect(0,i*64,w,2)}});
const grassT=ctex(128,128,(x,w,h)=>{x.fillStyle='#7fb55a';x.fillRect(0,0,w,h);for(let i=0;i<1200;i++){const g=RI(110,190);x.fillStyle='rgb('+(g-50)+','+g+','+(g-80)+')';x.fillRect(Math.random()*w,Math.random()*h,2,3)}});
[pavT,grassT].forEach(t=>t.wrapS=t.wrapT=THREE.RepeatWrapping);pavT.repeat.set(50,10);grassT.repeat.set(40,8);
/* ROAD: 0 брусчатка, 1 асфальт, 2 плитка (Арбат), 3 гравий (парки), 4 гранит (набережная) */
const ROAD=[M(0xcfcfcf,{map:cobT,roughness:.85}),M(0xffffff,{map:asT,roughness:.8}),M(0xffffff,{map:tlT,roughness:.3,metalness:.15}),M(0xa6a6a6,{map:grvT,roughness:.95}),M(0xc2c2c2,{map:grnT,roughness:.7})];
const treeT=ctex(16,64,(x,w,h)=>{x.fillStyle='#6b4a2f';x.fillRect(0,48,w,16);const g=x.createLinearGradient(0,0,0,48);g.addColorStop(0,'#86cc5e');g.addColorStop(1,'#2f7a3a');x.fillStyle=g;x.fillRect(0,0,w,48)});
const V2=a=>a.map(p=>new THREE.Vector2(p[0],p[1]));
const treeG=new THREE.LatheGeometry(V2([[.001,0],[.14,0],[.12,1.1],[.5,1.3],[1,1.9],[1.1,2.5],[.8,3.2],[.4,3.7],[.001,4]]),10),treeM=M(0xffffff,{map:treeT,roughness:.9});
const roofG=new THREE.ConeGeometry(1,1,4);roofG.rotateY(Math.PI/4);const RFM=[0x7a3b2e,0x4f7a5a,0x6f7480].map(c=>M(c,{roughness:.7}));
const curbM=M(0x9a948a),waterM=M(0x2a6fa8,{roughness:.12,metalness:.3,emissive:0x0a2a4a,emissiveIntensity:.4}),waterG=new THREE.PlaneGeometry(44,40);
const wallT=ctex(64,32,(x,w,h)=>{x.fillStyle='#a8452f';x.fillRect(0,0,w,h);x.fillStyle='#7a2c1e';for(let j=0;j<4;j++){x.fillRect(0,j*8,w,1);for(let i=0;i<4;i++)x.fillRect(i*16+(j%2)*8,j*8,1,8)}});wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping;wallT.repeat.set(20,7);const wallM=M(0xffffff,{map:wallT,roughness:.85});
const onionG=new THREE.LatheGeometry(V2([[.001,0],[.5,.08],[.9,.5],[1,.9],[.85,1.35],[.45,1.8],[.12,2.25],[.001,2.55]]),20);
const domeMs=[['#2e9c4a','#f2c14e'],['#d9342b','#f6e7c8'],['#2f64c9','#f2c14e'],['#f2c14e','#c0392b'],['#2e9c4a','#f6e7c8']].map(([a,b])=>M(0xffffff,{map:ctex(64,64,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;for(let i=-8;i<16;i++){x.beginPath();x.moveTo(i*8,h);x.lineTo(i*8+4,h);x.lineTo(i*8+20,0);x.lineTo(i*8+16,0);x.fill()}}),roughness:.35,metalness:.2}));
const onion=(g,m,x,y,z,s)=>mesh(onionG,m,g,x,y,z,s,s,s),pyr=(g,m,x,y,z,sx,sy,sz)=>{const r=mesh(roofG,m,g,x,y,z,sx,sy,sz);return r},cone8=new THREE.ConeGeometry(1,1,8);
const gold=()=>M(0xf2c14e,{metalness:.7,roughness:.3,emissive:0x5a3a00,emissiveIntensity:.25}),ruby=()=>M(0xd01a2a,{emissive:0xd01a2a,emissiveIntensity:.8});
const glM=(rx,ry)=>{const m=FACM[7].clone(),a=m.map.clone(),b=m.emissiveMap.clone();a.repeat.set(rx,ry);b.repeat.set(rx,ry);a.needsUpdate=b.needsUpdate=true;m.map=a;m.emissiveMap=b;FACM.push(m);return m};
function clockTex(){const n=new Date(),hh=n.getHours()%12,mm=n.getMinutes();return ctex(256,256,(x,w,h)=>{const c=128,T=6.2832;x.fillStyle='#10182c';x.beginPath();x.arc(c,c,126,0,T);x.fill();x.strokeStyle='#e8c25a';x.lineWidth=6;x.beginPath();x.arc(c,c,120,0,T);x.stroke();
  for(let i=0;i<60;i++){const a=i/60*T,l=i%5?6:14;x.lineWidth=i%5?1.5:3.5;x.beginPath();x.moveTo(c+Math.sin(a)*(112-l),c-Math.cos(a)*(112-l));x.lineTo(c+Math.sin(a)*112,c-Math.cos(a)*112);x.stroke()}
  x.fillStyle='#e8c25a';x.font='bold 22px serif';x.textAlign='center';x.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{const a=i/12*T;x.fillText(t,c+Math.sin(a)*84,c-Math.cos(a)*84)});
  const hand=(a,len,wd)=>{x.lineCap='round';x.strokeStyle='#0a0f1c';x.lineWidth=wd+4;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.sin(a)*len,c-Math.cos(a)*len);x.stroke();x.strokeStyle='#f2d070';x.lineWidth=wd;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.sin(a)*len,c-Math.cos(a)*len);x.stroke()};
  hand((hh+mm/60)/12*T,58,9);hand(mm/60*T,88,6);x.fillStyle='#f2d070';x.beginPath();x.arc(c,c,9,0,T);x.fill()})}
const CLKT=clockTex(),CLK=M(0xffffff,{map:CLKT,emissiveMap:CLKT,emissive:0xffffff,emissiveIntensity:.25,roughness:.35});
const LM={};
LM.basil=()=>{const g=new THREE.Group(),br=M(0xb5452e,{roughness:.8}),wh=M(0xf1e8d6),gd=gold();
 mesh(boxG,br,g,0,3.5,0,17,7,17);mesh(boxG,wh,g,0,7.1,0,17.6,.4,17.6);mesh(cylG,br,g,0,11.5,0,2.6,9,2.6);mesh(cylG,wh,g,0,16.2,0,2.9,.5,2.9);
 mesh(cone8,M(0xc7452e,{roughness:.6}),g,0,20,0,2.7,7.5,2.7);mesh(cylG,gd,g,0,24,0,.12,1.2,.12);onion(g,gd,0,24.3,0,.7);
 [[-5.5,-5.5,0],[5.5,-5.5,1],[-5.5,5.5,2],[5.5,5.5,3]].forEach(([x,z,k])=>{mesh(cylG,k%2?wh:br,g,x,9,z,1.5,3.8,1.5);onion(g,domeMs[k],x,10.9,z,1.7)});
 [[-7.2,0,4],[7.2,0,1],[0,7.2,3],[0,-7.2,0]].forEach(([x,z,k])=>{mesh(cylG,br,g,x,8.4,z,1.1,2.6,1.1);onion(g,domeMs[k],x,9.7,z,1.2)});return g};
LM.tower=()=>{const g=new THREE.Group(),wh=M(0xf1e8d6);mesh(boxG,wallM,g,0,10,0,4.6,20,4.6);mesh(boxG,wh,g,0,20.3,0,5.2,.6,5.2);mesh(boxG,FACM[0],g,0,23,0,3.6,5,3.6);mesh(boxG,wh,g,0,25.7,0,4,.5,4);
 [-1,1].forEach(s=>{mesh(cylG,gold(),g,0,17.5,s*2.34,1.78,.14,1.78,false).rotation.x=Math.PI/2;const c=new THREE.Mesh(new THREE.CircleGeometry(1.62,48),CLK);c.position.set(0,17.5,s*2.42);if(s<0)c.rotation.y=Math.PI;g.add(c)});pyr(g,M(0x2f8a4f,{roughness:.5}),0,30,0,3.9,8,3.9);mesh(cylG,gold(),g,0,35,0,.1,2,.1);mesh(new THREE.OctahedronGeometry(1),ruby(),g,0,36.4,0,.9,1.1,.3);return g};
LM.gum=()=>{const g=new THREE.Group(),wh=M(0xf1e8d6),rd=M(0xb5452e);for(let i=-1;i<=1;i++){mesh(boxG,FACM[8],g,i*13,7,0,13,14,10);mesh(boxG,wh,g,i*13,14.2,0,13.4,.5,10.4);pyr(g,rd,i*13,15.3,0,9.2,2.2,7.4)}
 [-19.5,-6.5,6.5,19.5].forEach(x=>{mesh(cylG,wh,g,x,16.5,0,1.6,4,1.6);mesh(cone8,rd,g,x,20.5,0,1.9,4.5,1.9)});return g};
LM.manege=()=>{const g=new THREE.Group(),wh=M(0xf4efe0);for(let i=-1;i<=1;i++)mesh(boxG,FACM[2],g,i*12,4.5,0,12,9,9);mesh(boxG,wh,g,0,9.2,0,36.4,.5,9.4);for(let i=-5;i<=5;i++)mesh(cylG,wh,g,i*3,4,4.8,.3,8,.3);pyr(g,M(0x6f7480),0,11,0,26,3.4,6.6);return g};
LM.fount=()=>{const g=new THREE.Group(),wt=M(0x5ec8ff,{emissive:0x2a8ac0,emissiveIntensity:.6,roughness:.1});mesh(cylG,M(0xcfc8b8),g,0,.22,0,4.8,.6,4.8);mesh(cylG,wt,g,0,.55,0,4.4,.06,4.4,false);mesh(new THREE.TorusGeometry(4.7,.32,8,28),M(0xe6dfcf),g,0,.6,0,1,1,1).rotation.x=Math.PI/2;mesh(cylG,M(0xe6dfcf),g,0,1,0,.45,.8,.45);
 const d=new THREE.Mesh(new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xaee6ff,transparent:true,opacity:.45,roughness:.1,metalness:.4}));d.scale.set(1.9,1.7,1.9);d.position.y=.6;g.add(d);
 for(let i=0;i<6;i++){const a=i/6*6.28;mesh(new THREE.ConeGeometry(.4,1,8),M(0xffffff,{transparent:true,opacity:.6}),g,Math.cos(a)*3.2,1.2,Math.sin(a)*3.2,.5,1.6,.5,false)}return g};
LM.bolshoi=()=>{const g=new THREE.Group(),cr=M(0xefe3c0),wh=M(0xfaf6ea),gd=gold();mesh(boxG,FACM[2],g,0,5.5,0,26,11,12);mesh(boxG,cr,g,0,11.3,0,26.6,.6,12.6);
 for(let i=0;i<8;i++)mesh(cylG,wh,g,-7+i*2,5,6.8,.6,10,.6);mesh(boxG,wh,g,0,10.4,6.3,16.4,1.2,2.2);mesh(boxG,cr,g,0,.5,6.3,17,1,2.6);
 mesh(new THREE.CylinderGeometry(1,1,1,3),wh,g,0,12,6.3,8.5,2.2,2).rotation.x=-Math.PI/2;mesh(boxG,gd,g,0,15.2,6.3,2.4,.6,1.2);for(let i=-1.5;i<=1.5;i++)mesh(sphG,gd,g,i*.6,16.1,6.3,.28,.6,.4);mesh(boxG,gd,g,0,16.6,6.3,.5,1.6,.5);return g};
LM.stalin=()=>{const g=new THREE.Group(),m=FACM[1],gn=M(0xd7c9a0);mesh(boxG,m,g,0,8,0,22,16,14);mesh(boxG,m,g,0,21,0,15,10,10);mesh(boxG,m,g,0,30.5,0,9,9,8);mesh(boxG,gn,g,0,35.5,0,10,1,9);
 pyr(g,M(0x9ec9b0,{metalness:.4}),0,41,0,6.4,10,6.4);mesh(cylG,gold(),g,0,48,0,.12,5,.12);mesh(new THREE.OctahedronGeometry(1),ruby(),g,0,50.8,0,.8,.9,.3);[-1,1].forEach(s=>mesh(boxG,gn,g,s*8,17.4,0,4,2,8));return g};
LM.cathedral=()=>{const g=new THREE.Group(),wh=FACM[8],gd=gold();mesh(boxG,wh,g,0,10,0,30,20,30);mesh(cylG,wh,g,0,25,0,7,10,7);mesh(domeG,gd,g,0,30,0,7.5,6,7.5);mesh(cylG,gd,g,0,38,0,.2,6,.2);mesh(boxG,gd,g,0,39,0,1.6,.3,.3);
 [[-11,-11],[11,-11],[-11,11],[11,11]].forEach(([x,z])=>{mesh(cylG,wh,g,x,22,z,2.6,4,2.6);mesh(domeG,gd,g,x,24,z,3.2,3,3.2)});return g};
LM.fed=()=>{const g=new THREE.Group(),m=glM(4,5),pr=(rb,rt,h,x,z)=>{const o=mesh(new THREE.CylinderGeometry(rt,rb,h,4),m,g,x,h/2,z,1,1,1,false);o.rotation.y=Math.PI/4};pr(7,4,95,0,0);pr(7,5,60,9,6);pyr(g,m,0,102,0,5,14,5);mesh(cylG,M(0xcfd8e0),g,0,112,0,.2,8,.2);return g};
LM.evo=()=>{const g=new THREE.Group(),m=glM(1,1);for(let i=0;i<16;i++){const s=1-i*.012;mesh(boxG,m,g,0,i*4.6+2.3,0,9*s,4.7,9*s,false).rotation.y=i*.085}return g};
LM.merc=()=>{const g=new THREE.Group(),m=glM(3,5);m.color.setHex(0xffc08a);mesh(boxG,m,g,0,35,0,12,70,12,false);pyr(g,m,0,76,0,8.5,12,8.5);return g};
