/* ================= OBSTACLES ================= */
function mkTrain(){const g=new THREE.Group(),bm=M(0x3b82f6,{roughness:.35,metalness:.3});
 mesh(boxG,bm,g,0,1.5,0,1.9,2.5,14);mesh(boxG,M(0x1a2038),g,0,.32,0,1.6,.5,13.4);mesh(boxG,M(0xdfe6f5,{roughness:.4}),g,0,2.98,0,1.7,.45,13.6);
 mesh(boxG,M(0x7fe9ff,{emissive:0x39c8ff,emissiveIntensity:.7}),g,0,2.15,0,1.93,.7,12.2);mesh(boxG,M(0xf5f5f5),g,0,1.4,0,1.94,.18,13.9);
 mesh(boxG,M(0x111522),g,0,1.55,7.02,1.7,2,.1);mesh(boxG,M(0xcff6ff,{emissive:0x7fe9ff,emissiveIntensity:.9}),g,0,2.25,7.1,1.4,.6,.06);
 [-.6,.6].forEach(x=>mesh(boxG,M(0xfff6c0,{emissive:0xfff0a0,emissiveIntensity:1.5}),g,x,.9,7.1,.3,.2,.06,false));g.userData.paint=[bm];g.userData.cols=[0xd32f2f,0x1e88e5,0x2e7d32,0xf9a825,0xeceff1];return g}
function mkCont(){const g=new THREE.Group(),m=M(0xe0592a,{roughness:.6,metalness:.2}),dk=M(0x222222);mesh(boxG,m,g,0,1.2,0,2,2.1,4.6);for(let i=-2;i<=2;i++)mesh(boxG,dk,g,0,1.2,i*.95,2.08,2.14,.12);mesh(boxG,dk,g,0,.12,0,2.05,.2,4.7);g.userData.paint=[m];g.userData.cols=[0xf59e0b,0x1e88e5,0x6b7280,0xe0592a];return g}
function mkBarr(){const g=new THREE.Group(),dk=M(0x2a2a35);[-.9,.9].forEach(x=>mesh(boxG,dk,g,x,.45,0,.18,.9,.18));mesh(boxG,hazMat,g,0,.55,0,2,.5,.22);
 g.userData.blink=mesh(sphG,M(0xff2030,{emissive:0xff2030,emissiveIntensity:2}),g,0,.97,0,.12,.12,.12,false);return g}
function mkGate(w){const g=new THREE.Group(),dk=M(0x2c3550,{metalness:.4,roughness:.4});[-1,1].forEach(s=>mesh(boxG,dk,g,s*w/2,1.7,0,.4,3.4,.5));mesh(boxG,dk,g,0,2.85,0,w,1.1,.6);mesh(boxG,hazMat,g,0,1.55,0,w-.4,.36,.3);mesh(boxG,B(0x27e8ff),g,0,2.45,.31,w-.2,.1,.04,false);return g}
const doorT=ctex(64,64,(x,w,h)=>{x.fillStyle='#b8c0c8';x.fillRect(0,0,w,h);x.fillStyle='#8a929a';for(let i=0;i<8;i++)x.fillRect(0,i*8,w,2)});
function mkGarage(){const g=new THREE.Group(),m=M(0x7f8c8d,{roughness:.8}),dk=M(0x333a44);mesh(boxG,m,g,0,1.1,0,2,2.2,6);mesh(boxG,dk,g,0,2.3,0,2.2,.24,6.3);mesh(boxG,M(0xffffff,{map:doorT,roughness:.6}),g,0,1,3.03,1.7,1.9,.06);
 [-1,1].forEach(s=>mesh(boxG,M(0x9fd8ff,{emissive:0x1a3a5a,emissiveIntensity:.4}),g,s*1.02,1.5,0,.05,.5,2.2,false));g.userData.paint=[m];g.userData.cols=[0x7f8c8d,0x2e7d6b,0xa1887f,0x5c6bc0];return g}
/* Поверхности: solid=1 — на верх можно вспрыгнуть (y1 = высота крыши), бок/торец — смерть */

