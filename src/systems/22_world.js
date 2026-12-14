
/* ================= WORLD ================= */
const WorldGenerator={segs:[],
 init(){const dk=M(0x252a40),trM=M(0xffffff,{map:trackTex,roughness:.85}),grM=M(0x2b2547,{roughness:.95}),trG=new THREE.PlaneGeometry(8.8,40),grG=new THREE.PlaneGeometry(200,40);
  const neon=[B(0x27e8ff),B(0xff3d9a)],lamp=B(0xffe2a0);
  for(let i=0;i<7;i++){const g=new THREE.Group(),s={g,b:[],bb:[],rf:[],lm:[],tt:[]};
   const tr=new THREE.Mesh(trG,trM);tr.rotation.x=-Math.PI/2;tr.receiveShadow=true;g.add(tr);s.tr=tr;
   const gr=new THREE.Mesh(grG,grM.clone());gr.material.map=pavT;gr.rotation.x=-Math.PI/2;gr.position.y=-.06;gr.receiveShadow=true;g.add(gr);s.gr=gr;
   [-1,1].forEach(sd=>mesh(boxG,curbM,g,sd*4.6,.08,0,.5,.16,40,false));
   [[-1,-10],[1,10],[-1,12],[1,-12]].slice(0,2).forEach(([sd,z])=>{const x=sd*5.7;mesh(cylG,dk,g,x,3,z,.08,6,.08,false);mesh(boxG,dk,g,x-sd*.8,6,z,1.6,.1,.1,false);mesh(sphG,lamp,g,x-sd*1.5,5.9,z,.22,.22,.22,false)});
   for(let k=0;k<16;k++){const b=new THREE.Mesh(bldG,winMats[0]);g.add(b);s.b.push(b)}
   for(let k=0;k<2;k++){const bg=new THREE.Group(),sc=new THREE.Mesh(new THREE.PlaneGeometry(7,3.4),new THREE.MeshBasicMaterial({map:billTex[0]}));sc.position.z=.18;bg.add(sc);bg.userData.sc=sc;
    mesh(boxG,dk,bg,0,0,0,7.4,3.8,.3,false);mesh(cylG,dk,bg,0,-5.5,-.3,.15,7.6,.15,false);g.add(bg);s.bb.push(bg)}
   const br=s.br=new THREE.Group();mesh(boxG,dk,br,0,8,0,24,1,5,false);mesh(boxG,neon[1],br,0,7.45,2.55,24,.1,.1,false);[-1,1].forEach(sd=>mesh(boxG,dk,br,sd*6.6,4,0,1.2,8,1.2,false));
   for(let k=-2;k<=2;k++)mesh(sphG,neon[0],br,k*4.5,7.35,0,.18,.18,.18,false);g.add(br);
   for(let k=0;k<12;k++){const r=new THREE.Mesh(roofG,RFM[0]);r.visible=false;g.add(r);s.rf.push(r)}
   for(let k=0;k<6;k++){const t=new THREE.Mesh(treeG,treeM);t.visible=false;g.add(t);s.tt.push(t)}
   const wl=s.wall=new THREE.Group();wl.position.x=13;wl.visible=false;mesh(boxG,wallM,wl,0,3.5,0,1.8,7,40,false);const mr=new THREE.InstancedMesh(boxG,wallM,20),mx=new THREE.Matrix4();
   for(let k=0;k<20;k++){mx.compose(new THREE.Vector3(0,7.7,-19+k*2),new THREE.Quaternion(),new THREE.Vector3(1.4,1.4,1));mr.setMatrixAt(k,mx)}wl.add(mr);g.add(wl);
   const wg=s.wt=new THREE.Group();wg.visible=false;g.add(wg);const wp=new THREE.Mesh(waterG,waterM);wp.rotation.x=-Math.PI/2;wp.position.set(-31,-.03,0);wg.add(wp);mesh(boxG,M(0x9a958b),wg,-9.3,.5,0,.8,1,40,false);
   g.position.z=40-i*40;this.segs.push(s);this.reroll(s);scene.add(g)}},
 reroll(s){const d=Math.max(0,Game.dist-s.g.position.z),q=zoneAt(d),Z0=q.Z,li=Math.floor(q.local/40),sec=Z0.secs.find(x=>li<x.to)||Z0.secs[Z0.secs.length-1],Z=Object.assign({},Z0,sec),skip=[0,0],cl=[0,0];
  let fm=Z.fm;if(li>=Z0.len-3){const nx=ZONES[(q.zi+1)%ZONES.length];fm=fm.concat(nx.secs[0].fm||nx.fm)}   /* \u043f\u043b\u0430\u0432\u043d\u044b\u0439 \u043f\u0435\u0440\u0435\u0445\u043e\u0434: \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 3 \u0441\u0435\u0433\u043c\u0435\u043d\u0442\u0430 \u0437\u043e\u043d\u044b \u043f\u0440\u0438\u043c\u0435\u0448\u0438\u0432\u0430\u044e\u0442 \u0444\u0430\u0441\u0430\u0434\u044b \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0439 */
  s.tr.material=ROAD[Z.rd];s.gr.material.color.setHex(Z.grass?0xb9d6a0:Z.gr);s.gr.material.map=Z.grass?grassT:pavT;
  s.lm.forEach(o=>{s.g.remove(o);o.userData.free=true;if(o.userData.lit)LS.intensity=0});s.lm=[];
  Z0.lm.forEach(([i,id,x])=>{if(i==li)skip[x>0?1:0]=1;if(i==li+1)cl[x>0?1:0]=id=='basil'?6:2;if(i==li+2&&id=='basil')cl[x>0?1:0]=3;if(i!=li||!LM[id])return;const o=getLM(id);o.position.set(x,0,R(-3,3));o.rotation.y=x<0?Math.PI/2:-Math.PI/2;o.scale.setScalar(id=='basil'?1.12:1);if(o.userData.lit){o.add(LS);LS.position.set(0,16,18);LS.intensity=2.4}s.g.add(o);s.lm.push(o)});
  s.b.forEach((m,i)=>{const far=i>=12,sd=i%2,side=sd?1:-1,k=far?(i-12)>>1:i>>1,r=s.rf[i];if(r)r.visible=false;
   const on=Z.sd[sd]&&(far?Z.far:(!skip[sd]&&k<Z.nb&&k>=cl[sd]));m.visible=!!on;if(!on)return;
   const w=far?R(12,17):R(6,9),dp=far?R(10,14):R(6,7),h=far?R(Z.fh[0],Z.fh[1]):R(Z.bh[0],Z.bh[1]);
   m.material=FACM[far?Z.ff:fm[RI(0,fm.length-1)]];m.scale.set(w,h,dp);
   const x=side*(far?R(26,40)+w/2+(skip[sd]?9:0):12+w/2+R(0,3)),z=far?-10+k*20+R(-3,3):-17+k*7.6+R(-.5,.5);m.position.set(x,0,z);
   if(r&&Z.rf){r.visible=true;r.material=RFM[RI(0,2)];r.scale.set(.74*w,R(2.5,4),.74*dp);r.position.set(x,h+r.scale.y/2,z)}});
  s.tt.forEach((t,i)=>{t.visible=i<Z.tr;if(t.visible){t.position.set((i%2?1:-1)*R(6.2,8),0,R(-18,18));t.scale.setScalar(R(.8,1.2))}});
  s.bb.forEach((b,i)=>{const side=i?1:-1,sg=!!Z.signs;b.visible=(!!Z.bill||sg)&&!skip[i]&&!cl[i]&&Math.random()<(sg?.85:.6);b.scale.setScalar(sg?.4:1);b.position.set(side*(sg?7.6:9.5),sg?3.8:8.5,R(-14,14));b.rotation.y=-side*Math.PI/2;b.userData.sc.material.map=sg?shopTex[RI(0,4)]:billTex[RI(0,3)]});
  s.br.visible=Math.random()<(Z.bridge||0);s.br.position.z=R(-8,8);s.wall.visible=!!Z.wall;s.wt.visible=!!Z.wt},
 animate(dt){for(const s of this.segs)for(const o of s.lm)if(o.userData.anim)o.userData.anim(dt)},
 update(mv){for(const s of this.segs){const before = s.g.position.z;
   s.g.position.z += mv;
   if (Game.state === 'play' && before <= 3 && s.g.position.z >= -3) {
     for (const model of s.lm) {
       const offset = model.position.z;
       if (before + offset < 0 && s.g.position.z + offset >= 0) {
         Bus.emit('landmark', model.userData.placeId);
       }
     }
   }
   if(s.g.position.z>60){s.g.position.z-=280;this.reroll(s)}}}};

