/* ================= BONUSES ================= */
function mkPick(t){const g=new THREE.Group(),c=BONUS[t].color,m=M(c,{emissive:c,emissiveIntensity:.9,roughness:.3});let o;
 if(t==0){o=new THREE.Mesh(new THREE.TorusGeometry(.32,.12,10,18,Math.PI),m);o.rotation.z=Math.PI}
 else if(t==1){o=new THREE.Mesh(new THREE.ConeGeometry(.35,.9,4),m);o.rotation.x=-Math.PI/2}
 else if(t==2)o=new THREE.Mesh(new THREE.IcosahedronGeometry(.45,1),m);
 else{o=new THREE.Mesh(new THREE.TorusGeometry(.42,.1,8,20),m);const p=new THREE.Mesh(new THREE.PlaneGeometry(.7,.7),new THREE.MeshBasicMaterial({map:x2Tex,transparent:true,side:THREE.DoubleSide}));o.add(p)}
 g.add(o);const h=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));h.scale.set(2.4,2.4,1);g.add(h);return g}
const BonusManager={t:Object.fromEntries(BONUS.map(b=>[b.key,0])),get shield(){return this.t.shield>0},set shield(v){if(!v)this.t.shield=0},pool:[[],[],[],[]],act:[],dur:BONUS.map(b=>b.dur),keys:BONUS.map(b=>b.key),
 init(){for(let t=0;t<4;t++)for(let i=0;i<3;i++){const g=mkPick(t);g.visible=false;scene.add(g);this.pool[t].push(g)}},
 spawn(t,x,z){const g=this.pool[t].pop();if(!g)return;g.position.set(x,1.1,z);g.visible=true;g.userData.t=t;this.act.push(g)},
 rel(i){const g=this.act[i];g.visible=false;this.pool[g.userData.t].push(g);this.act.splice(i,1)},
 reset(){while(this.act.length)this.rel(this.act.length-1);this.t=Object.fromEntries(BONUS.map(b=>[b.key,0]))},
 update(dt,mv){const P=PlayerController,play=Game.state=='play';
  for(let i=this.act.length-1;i>=0;i--){const g=this.act[i],before=g.position.z;g.position.z+=mv;g.rotation.y+=dt*3;g.position.y=1.1+Math.sin(performance.now()/300)*.12;
   if(play&&before<P.z+1.1&&g.position.z>P.z-1.1&&Math.abs(g.position.x-P.x)<1.2&&Math.abs(g.position.y-(P.y+.9))<1.5){this.give(g.userData.t,g.position);this.rel(i);continue}
   if(g.position.z>8)this.rel(i)}
  if(play)for(const k in this.t)if(this.t[k]>0){this.t[k]=Math.max(0,this.t[k]-dt);if(this.t[k]==0&&k=='shield'){FX.emit(P.x,1,0,0x27e8ff,26,5);AudioManager.sfx('slide')}}},
 give(t,p){AudioManager.sfx('bonus');FX.emit(p.x,p.y,p.z,BONUS[t].color,18,4);PlayerController.pulse=.6;Save.d.tb++;
  this.t[this.keys[t]]=this.dur[t]}};

