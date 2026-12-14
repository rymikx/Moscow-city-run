/* ================= GEOMETRY / MATERIAL HELPERS ================= */
const boxG=new THREE.BoxGeometry(1,1,1),sphG=new THREE.SphereGeometry(1,20,14),cylG=new THREE.CylinderGeometry(1,1,1,16),domeG=new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2);
const bldG=new THREE.BoxGeometry(1,1,1).translate(0,.5,0);
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.05},o));
const B=(c)=>new THREE.MeshBasicMaterial({color:c});
function mesh(g,m,p,x,y,z,sx,sy,sz,sh){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.scale.set(sx==null?1:sx,sy==null?1:sy,sz==null?1:sz);o.castShadow=sh!==false;p.add(o);return o}
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
const winTex=ctex(128,256,(x,w,h)=>{x.fillStyle='#1b1d3a';x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let c=0;c<8;c++){x.fillStyle=Math.random()<.55?['#ffe9a8','#8ff3ff','#ffb0e0','#ffffff'][RI(0,3)]:'#272a52';x.fillRect(c*16+3,r*16+3,10,10)}});
const winMats=[0xffffff,0xb8c4ff,0xffc8e8,0xc8fff0].map(c=>M(c,{map:winTex,emissiveMap:winTex,emissive:0xffffff,emissiveIntensity:.5,roughness:.6}));
const billTex=['МОСКВА','ТВЕРСКАЯ','MOSCOW','СИТИ'].map((t,i)=>ctex(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,['#ff3d9a','#27e8ff','#ffd23f','#8a5cff'][i]);g.addColorStop(1,'#1a1250');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 54px Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='#fff';x.shadowBlur=14;x.fillText(t,w/2,h/2)}));
const haloTex=ctex(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const x2Tex=ctex(64,64,x=>{x.fillStyle='#fff';x.font='bold 40px Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('x2',32,34)});

