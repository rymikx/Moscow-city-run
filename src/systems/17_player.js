/* ================= PLAYER ================= */
const PlayerController={g:new THREE.Group(),lane:0,x:0,y:0,vy:0,sl:0,ph:0,crash:0,pulse:0,sT:0,aT:0,dx:0,
 build(){const mt=this.mt={shoe:M(0xffffff),gl:M(0x27e8ff,{emissive:0x27e8ff,emissiveIntensity:1.6}),mt:M(0xaab4c8,{metalness:.8,roughness:.25}),cap:M(0xe02424),jk:M(0x1f5fd6),sh:M(0xffffff),pt:M(0x23283a),sk:M(0xf2b48c)};
  const hd=M(0x2b1a12),wh=M(0xffffff,{roughness:.3}),bk=M(0x0d0d12),sole=M(0xc9d4ea),m=this.m=new THREE.Group();this.g.add(m);
  this.legs=[-1,1].map(s=>{const L=new THREE.Group();L.position.set(s*.16,.82,0);m.add(L);mesh(cylG,mt.pt,L,0,-.2,0,.115,.42,.115);
   const K=new THREE.Group();K.position.y=-.4;L.add(K);mesh(cylG,mt.pt,K,0,-.19,0,.1,.4,.1);mesh(sphG,mt.shoe,K,0,-.4,-.06,.13,.09,.23);mesh(boxG,sole,K,0,-.47,-.06,.24,.05,.42);return{L,K}});
  const T=this.T=new THREE.Group();T.position.y=.82;m.add(T);
  mesh(cylG,mt.jk,T,0,.24,0,.25,.5,.2);mesh(boxG,mt.sh,T,0,.26,-.17,.16,.4,.06);mesh(cylG,bk,T,0,.01,0,.23,.06,.19);
  
  
  this.flame=mesh(new THREE.ConeGeometry(.12,.7,8),new THREE.MeshBasicMaterial({color:0xffa030}),T,0,.02,.7,1,1,1,false);this.flame.rotation.x=Math.PI/2;this.flame.visible=false;
  const H=this.H=new THREE.Group();H.position.y=.56;T.add(H);
  mesh(sphG,mt.sk,H,0,.32,0,.3,.3,.29);this.acc=new THREE.Group();H.add(this.acc);this.bkg=new THREE.Group();T.add(this.bkg);
  
  [-1,1].forEach(s=>{mesh(sphG,wh,H,s*.12,.3,-.25,.09,.115,.06,false);mesh(sphG,bk,H,s*.12,.3,-.298,.055,.075,.03,false);mesh(sphG,wh,H,s*.105,.325,-.325,.022,.022,.01,false);mesh(sphG,mt.sk,H,s*.3,.3,0,.05,.07,.04)});
  mesh(sphG,mt.sk,H,0,.26,-.3,.04,.035,.035,false);const sm=new THREE.Mesh(new THREE.TorusGeometry(.07,.014,6,12,Math.PI),bk);sm.rotation.z=Math.PI;sm.position.set(0,.2,-.285);H.add(sm);
  this.arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(s*.31,.46,0);T.add(A);mesh(sphG,mt.jk,A,0,0,0,.1,.1,.1);mesh(cylG,mt.jk,A,0,-.13,0,.075,.3,.075);
   const F=new THREE.Group();F.position.y=-.27;A.add(F);mesh(cylG,mt.jk,F,0,-.11,0,.065,.26,.065);mesh(sphG,mt.sk,F,0,-.26,0,.075,.075,.075);return{A,F}});
  this.shield=new THREE.Mesh(new THREE.SphereGeometry(1.15,20,14),new THREE.MeshBasicMaterial({color:0x27e8ff,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));this.shield.position.y=.9;this.shield.visible=false;this.g.add(this.shield);
  this.courier=createCourier();
  this.g.add(this.courier.mesh);
  this.jet=this.flame.clone();
  this.jet.position.set(0,1.04,.61);
  this.g.add(this.jet);
  const shadow=ctex(64,64,ctx=>{
    const ink=ctx.createRadialGradient(32,32,4,32,32,31);
    ink.addColorStop(0,'rgba(21,22,37,.46)');
    ink.addColorStop(.52,'rgba(21,22,37,.29)');
    ink.addColorStop(1,'rgba(21,22,37,0)');
    ctx.fillStyle=ink;
    ctx.fillRect(0,0,64,64);
  });
  const contact=this.contact=new THREE.Mesh(new THREE.PlaneGeometry(1.55,2),
    new THREE.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}));
  contact.rotation.x=-Math.PI/2;
  contact.visible=false;
  scene.add(this.g,contact)},
 apply(i){const S=SKINS[i];
  this.courier.mesh.visible=i===0;
  this.m.visible=i!==0;
  if(i!==0)dress(this,S);
  FX.pts&&FX.emit(this.x,1,0,S.tr,18,3)},
 reset(){this.lane=0;this.x=0;this.y=0;this.vy=0;this.sl=0;this.crash=0;this.dx=0;this.z=0;this.ct=null;this.sT=0;this.aT=0;this.st='RUN';this.vx=0;this.pulse=0;this.ride=null;this.grounded=true;this.jb=0;this.cy=0;this.g.position.set(0,0,0)},
 get h(){return this.sl>0?.8:1.7},
 step(dt){this.y0=this.y;this.x0=this.x;this.z0=this.z||0;for(const a of Input.q.splice(0)){
   if(a=='L'&&this.lane>-1)this.lane--;else if(a=='R'&&this.lane<1)this.lane++;
   else if(a=='U'){if(this.grounded||this.cy>0)this.doJump();else this.jb=.14}
   else if(a=='D'){if(!this.grounded)this.vy=-28;else Bus.emit('slide');this.sl=.75;AudioManager.sfx('slide')}}
  const py=this.y;this.vy-=46*dt;let ny=py+this.vy*dt;const f=ObstacleManager.floor(this.x,this.z||0,py,ny,this.vy),gt=f?f.top:0;
  if(ny<=gt+.0001){const hard=this.vy<-8,was=this.grounded;ny=gt;this.vy=0;this.grounded=true;this.ride=f?f.o:null;if(!was){if(hard)FX.emit(this.x,gt+.1,this.z||0,0xffffff,6,2);if(f)Bus.emit('land',f.o);else Bus.emit('ground')}
   if(this.jb>0){this.jb=0;this.doJump()}}else{this.grounded=false;this.ride=null}
  this.y=ny;this.cy=this.grounded?.09:Math.max(0,(this.cy||0)-dt);this.jb=Math.max(0,(this.jb||0)-dt);
  this.sl=Math.max(0,this.sl-dt);
  /* плавный переход между полосами: критически демпфированная пружина (без перелёта), коллайдер берёт ту же this.x */
  const tx=this.lane*LANE,om=2/.07,k=om*dt,e=1/(1+k+.48*k*k+.235*k*k*k),ch=this.x-tx,tmp=(this.vx+om*ch)*dt;this.vx=(this.vx-om*tmp)*e;let nx=tx+(ch+tmp)*e;
  if((tx-this.x>0)==(nx>tx)||(Math.abs(nx-tx)<.004&&Math.abs(this.vx)<.05)){nx=tx;this.vx=0}this.x=nx;this.dx=tx-nx;
  const r=this.ride;if(r&&r.mvOn)this.z=Math.min(2.5,(this.z||0)+9*dt);else this.z=lerp(this.z||0,0,Math.min(1,dt*5));
  if(r&&r.k=='train'){Game.run.roof+=dt}
  this.st=!this.grounded?'JUMP':this.sl>0?'SLIDE':'RUN'},
 doJump(){this.vy=15.5;this.sl=0;this.grounded=false;this.ride=null;this.cy=0;this.jb=0;AudioManager.sfx('jump');const S=SKINS[Save.d.sel];FX.emit(this.x,this.y+.1,this.z||0,S.tr,8+RK[S.r]*5,3);Bus.emit('jump')},
 animate(dt,dead){const gf=this.ride?this.ride.d.y1:0;if(dead&&this.y>gf)this.y=Math.max(gf,this.y-dt*14);const air=dead?this.y>gf+.02:!this.grounded,ph=this.ph+=(dead&&this.crash>=1?0:dt*(9+Game.sp*.22));
  this.sT=lerp(this.sT,this.sl>0&&!dead?1:0,Math.min(1,dt*(dead?30:14)));this.aT=lerp(this.aT,air?1:0,Math.min(1,dt*12));
  if(dead)this.crash=Math.min(1,this.crash+dt*2.2);this.pulse=Math.max(0,this.pulse-dt);
  const sT=this.sT,aT=this.aT,cr=this.crash,pu=this.pulse>0?1:0;
  const courier=this.courier.mesh.visible;
  if(courier)this.courier.update(this,dt,UI.cur==='shop'||Game.state==='menu');
  else {
  this.legs.forEach((l,i)=>{const a=ph+i*Math.PI;let lr=Math.sin(a)*.95,kr=-(.5+.5*Math.sin(a-1.3))*1.25;
   lr=lerp(lr,i?.7:-.4,aT);kr=lerp(kr,i?-.9:-.5,aT);lr=lerp(lr,.15,sT);kr=lerp(kr,0,sT);if(cr>0){lr=lerp(lr,(this.ct?1:-1)*(.35+.25*Math.sin(ph*2+i)),cr);kr=lerp(kr,-.3,cr)}
   l.L.rotation.x=lr;l.K.rotation.x=kr});
  this.arms.forEach((a,i)=>{const p=ph+(1-i)*Math.PI;let ar=Math.sin(p)*.85,fr=1.05;ar=lerp(ar,2.2,aT);fr=lerp(fr,.3,aT);ar=lerp(ar,-.6,sT);fr=lerp(fr,.2,sT);ar=lerp(ar,2.8,pu);if(cr>0){ar=lerp(ar,2.4+i*.3,cr);fr=lerp(fr,.2,cr)}
   a.A.rotation.x=ar;a.F.rotation.x=fr;a.A.rotation.z=(i?-1:1)*(cr*.6)});
  const m=this.m;m.position.y=(1-aT)*(1-sT)*Math.abs(Math.cos(ph))*.07+sT*.1-cr*.1;
  const ct=this.ct||'fwd',ce=cr*cr*(3-2*cr),cd=this.cd||1;
  m.rotation.x=Math.min(1.5,sT*1.2+(ct=='back'?ce*1.45:ct=='tumble'?ce*1.5:ct=='side'?0:-cr*1.4));m.rotation.z=-this.dx*.1+(ct=='side'?cd*ce*1.45:0);m.rotation.y=-this.dx*.15+(ct=='tumble'?ce*.7*cd:0);
  m.position.y+=(ct=='tumble'?Math.sin(cr*Math.PI)*1.1:ct=='back'?Math.sin(cr*Math.PI)*.25:0)+ce*(ct=='fwd'?.34:.38);
  this.T.rotation.x=lerp(-.22-aT*.08-(this.lean||0),.1,sT);this.H.rotation.x=-(this.T.rotation.x+m.rotation.x)*.8;
  this.anim&&this.anim.forEach(f=>f(ph,dt));
  }
  const b=BonusManager.t.boost>0;
  this.flame.visible=b&&!courier;
  this.jet.visible=b&&courier;
  if(b)(courier?this.jet:this.flame).scale.set(1,1+Math.random()*.5,1);
  const sr=BonusManager.t.shield,tn=performance.now();this.shield.visible=sr>0&&(sr>2.5||Math.sin(tn/70)>-.2);this.shield.scale.setScalar(1+Math.sin(tn/260)*.04);this.shield.material.opacity=sr>2.5?.22:.1+Math.abs(Math.sin(tn/90))*.2;this.shield.rotation.y+=dt*2;
  if(Game.state=='play'){const S=SKINS[Save.d.sel];const fxs=Save.d.fxSel,col=fxs=='rb'?new THREE.Color().setHSL(performance.now()/700%1,1,.6).getHex():fxs=='gd'?0xffd23f:fxs=='ic'?0x9fe8ff:S.tr;FX.emit(this.x,.2+this.y,(this.z||0)+.5,col,1+(RK[S.r]>1?1:0),.4)}if(dead){const k=this.ct=='tumble'?5:this.ct=='back'?1.6:0;this.z=(this.z||0)+dt*k*(1-cr)}this.g.position.set(this.x,this.y,this.z||0);
  const shadow=this.contact;
  shadow.visible=!renderer.shadowMap.enabled&&Game.state==='play'&&UI.cur==='hud'&&this.y<.6;
  if(shadow.visible){
    shadow.position.set(this.x,.018,(this.z||0)+.12);
    shadow.material.opacity=1-clamp(this.y/.6,0,1);
  }
 }};
