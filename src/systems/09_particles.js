/* ================= PARTICLES ================= */
const FX={n:200,i:0,init(){const n=this.n;this.pos=new Float32Array(n*3).fill(-999);this.col=new Float32Array(n*3);this.vel=new Float32Array(n*3);this.life=new Float32Array(n);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));g.setAttribute('color',new THREE.BufferAttribute(this.col,3));
  const spark = ctex(32,32,ctx => {
    const glow = ctx.createRadialGradient(16,16,0,16,16,16);
    glow.addColorStop(0,'#fff');
    glow.addColorStop(.35,'#ffffffaa');
    glow.addColorStop(1,'#ffffff00');
    ctx.fillStyle = glow;
    ctx.fillRect(0,0,32,32);
  });
  this.pts=new THREE.Points(g,new THREE.PointsMaterial({map:spark,size:.24,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));this.pts.frustumCulled=false;scene.add(this.pts)},
 emit(x,y,z,c,k,sp){const col=new THREE.Color(c);for(let j=0;j<k;j++){const i=this.i=(this.i+1)%this.n,p=i*3;this.pos[p]=x;this.pos[p+1]=y;this.pos[p+2]=z;this.vel[p]=R(-1,1)*sp;this.vel[p+1]=R(0,1.2)*sp;this.vel[p+2]=R(-1,1)*sp;this.col[p]=col.r;this.col[p+1]=col.g;this.col[p+2]=col.b;this.life[i]=R(.4,.8)}this.pts.geometry.attributes.color.needsUpdate=true},
 update(dt,mv){for(let i=0;i<this.n;i++){if(this.life[i]<=0)continue;const p=i*3;this.life[i]-=dt;this.vel[p+1]-=7*dt;this.pos[p]+=this.vel[p]*dt;this.pos[p+1]+=this.vel[p+1]*dt;this.pos[p+2]+=this.vel[p+2]*dt+mv;if(this.life[i]<=0)this.pos[p+1]=-999}
  this.pts.geometry.attributes.position.needsUpdate=true}};

