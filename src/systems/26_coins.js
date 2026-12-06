/* ================= COINS ================= */
const CoinManager={pool:[],act:[],
 init(){const g=new THREE.CylinderGeometry(.42,.42,.1,20);g.rotateX(Math.PI/2);const m=M(0xffc21a,{emissive:0xff9a00,emissiveIntensity:.7,metalness:.7,roughness:.25});
  for(let i=0;i<160;i++){const o=new THREE.Mesh(g,m);o.visible=false;scene.add(o);this.pool.push(o)}},
 spawn(x,y,z){const o=this.pool.pop();if(!o)return;o.position.set(x,y,z);o.visible=true;this.act.push(o)},
 rel(i){const o=this.act[i];o.visible=false;this.pool.push(o);this.act.splice(i,1)},
 clear(){while(this.act.length)this.rel(this.act.length-1)},
 update(dt,mv){const P=PlayerController,play=Game.state=='play',mag=BonusManager.t.mag>0;
  for(let i=this.act.length-1;i>=0;i--){const o=this.act[i],p=o.position;p.z+=mv;o.rotation.y+=dt*5;
   if(play){if(mag&&p.z>-14&&p.z<3){const k=Math.min(1,dt*9);p.x=lerp(p.x,P.x,k);p.y=lerp(p.y,P.y+.9,k);p.z=lerp(p.z,0,k*.5)}
    if(Math.abs(p.z-(P.z||0))<.9&&Math.abs(p.x-P.x)<1.1&&Math.abs(p.y-(P.y+.9))<1.1){Game.addCoin();FX.emit(p.x,p.y,p.z,0xffd23f,8,3);if(RK[SKINS[Save.d.sel].r]>1)FX.emit(p.x,p.y,p.z,SKINS[Save.d.sel].tr,6,3);AudioManager.sfx('coin');this.rel(i);continue}}
   if(p.z>8)this.rel(i)}}};

