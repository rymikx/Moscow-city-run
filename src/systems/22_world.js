
/* ================= WORLD ================= */
const WorldGenerator={segs:[],
 init(){const dk=M(0x252a40),grM=M(0x2b2547,{roughness:.95}),trG=new THREE.PlaneGeometry(8.8,40),grG=new THREE.PlaneGeometry(200,40);
  for(let i=0;i<7;i++){const g=new THREE.Group(),s={g,b:[],bb:[],rf:[],lm:[]};
   const tr=new THREE.Mesh(trG,ROAD[0]);tr.rotation.x=-Math.PI/2;tr.receiveShadow=true;g.add(tr);s.tr=tr;
   const gr=new THREE.Mesh(grG,grM.clone());gr.material.map=pavT;gr.rotation.x=-Math.PI/2;gr.position.y=-.06;gr.receiveShadow=true;g.add(gr);s.gr=gr;
   [-1,1].forEach(sd=>mesh(boxG,curbM,g,sd*4.6,.08,0,.5,.16,40,false));
   s.street=Square.lights();
   s.poles=Streets.install();
   s.pools=Streets.lightPools(trG);
   s.walk=new THREE.Group();
   g.add(s.street,s.poles,s.pools,s.walk);
   for(let k=0;k<16;k++){const b=new THREE.Mesh(bldG,FACM[0]);g.add(b);s.b.push(b)}
   for(let k=0;k<2;k++){const bg=new THREE.Group(),sc=new THREE.Mesh(new THREE.PlaneGeometry(7,3.4),new THREE.MeshBasicMaterial({map:billTex[0]}));sc.position.z=.18;bg.add(sc);bg.userData.sc=sc;
    mesh(boxG,dk,bg,0,0,0,7.4,3.8,.3,false);mesh(cylG,dk,bg,0,-5.5,-.3,.15,7.6,.15,false);g.add(bg);s.bb.push(bg)}
   s.br=Streets.crossing();
   g.add(s.br);
   for(let k=0;k<12;k++){const r=new THREE.Mesh(roofG,RFM[0]);r.visible=false;g.add(r);s.rf.push(r)}
   s.trees=Planting.create();
   g.add(s.trees);
   s.wall=Square.fortification();
   g.add(s.wall);
   const wg=s.wt=new THREE.Group();wg.visible=false;g.add(wg);const wp=s.water=new THREE.Mesh(waterG,waterM);wp.rotation.x=-Math.PI/2;wp.position.set(-31,-.03,0);s.bank=Streets.farBank();
   s.grove=Planting.create();s.bank.add(s.grove);
   wg.add(wp,s.bank,Streets.embankment());
   g.position.z=40-i*40;this.segs.push(s);this.reroll(s);scene.add(g)}},
 reroll(s,distance=Game.dist-s.g.position.z){
  // Keep the absolute address, including the segment behind the starting line.
  // Game.dist advances after the scenery and can lag by a whole frame.
  s.distance=distance;
  const d=Math.max(0,distance),q=zoneAt(d),Z0=q.Z;
  const landmarks=d<ZTOT?Z0.lm:[];
  const li=Math.floor(q.local/40),sec=Z0.secs.find(x=>li<x.to)||Z0.secs[Z0.secs.length-1],Z=Object.assign({},Z0,sec),skip=[0,0],cl=[0,0],end=[Z.nb,Z.nb];
  let fm=Z.fm;if(li>=Z0.len-3){const nx=ZONES[(q.zi+1)%ZONES.length];fm=fm.concat(nx.secs[0].fm||nx.fm)}   /* \u043f\u043b\u0430\u0432\u043d\u044b\u0439 \u043f\u0435\u0440\u0435\u0445\u043e\u0434: \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 3 \u0441\u0435\u0433\u043c\u0435\u043d\u0442\u0430 \u0437\u043e\u043d\u044b \u043f\u0440\u0438\u043c\u0435\u0448\u0438\u0432\u0430\u044e\u0442 \u0444\u0430\u0441\u0430\u0434\u044b \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0439 */
  const square=q.zi===0;
  s.street.visible=square;
  s.tr.material=square?Square.road:ROAD[Z.rd];
  s.gr.material.color.setHex(square?0xbdb9be:Z.grass?0xc1bdac:Z.gr);s.gr.material.map=Z.grass?grassT:pavT;
  s.lm.forEach(o=>{s.g.remove(o);o.userData.free=true;if(LS.parent===o)LS.intensity=0});s.lm=[];
  // The two Lubyanka Square plots share a segment on opposite sides.
  const setbacks=[0,0],frontRow=[12,12],terraces=[false,false];
  // The last river crossing would hide the twin towers in the next zone.
  let clearBridges=q.zi===5&&li>=Z0.len-3&&d<ZTOT;
  let byHall=false,clearTrees=0,reverseLamps=false,festoon=0;
  landmarks.forEach(([i,id,x,scale=1,turn=0])=>{
   // Wide facades occupy part of both neighbours. Leave the approach clear
   // and reserve two 8 m building slots beyond the far edge of the landmark.
   const historicChurch=id==='church'||id==='church2';
   if(id==='tower5'&&li<=i)clearBridges=true;
   if((id==='cathedral'||id==='stalinK'||id==='peter'||id==='ferris')&&li<=i&&li>=i-4){
     // Keep the cross-river sightline open between the railings and the skyline.
     clearBridges=true;
     if(li>=i-3)clearTrees=-1;
   }
   const gates=id==='station'||id==='arch';
   const tverskaya=gates||id==='mossovet'||id==='stalin'||id==='mfa';
   const forecourt=tverskaya||id==='metropol'||id==='bolshoi'||id==='kgwall'||historicChurch;
   const wide=forecourt||id==='duma'||id==='hotel'||id==='manege'||id==='lubyanka'||id==='detmir'||id==='tsum';
   if(id==='manege'&&Math.abs(i-li)<=1)byHall=true;
   // Put the left lamp farther from the gable and the right lamps beyond the monuments.
   if((id==='manege'&&i===li+2)||(id==='fount'&&i===li+1)||(i===li&&['grotto','obelisk','flame'].includes(id)))
     reverseLamps=true;
   if(((id==='grotto'||id==='fount')&&i===li+1)||(id==='manege'&&i===li+2))clearTrees=Math.sign(x);
   const side=x>0?1:0;
   // Low shops taper towards the plaza. Keep the skyline visible above them.
   if(q.zi===6&&li>=i-4&&li<=i+1){
     setbacks[side]=24;
     if(li<=i){
       clearBridges=true;
       clearTrees=Math.sign(x);
       terraces[side]=true;
       frontRow[side]=i===li+1?20:13;
     }
   }
   // Keep the approaches to the street monuments clear of trees and signs.
   const arbat=id==='tsoi'||id==='turandot'||id==='matry';
   if(arbat&&i===li){
     clearTrees=Math.sign(x);
     if(x>0)reverseLamps=true;
   }
   if((arbat||id==='pushkin'||id==='mayak')&&(i===li+1||i===li+2)){
     clearTrees=Math.sign(x);
     cl[side]=Math.max(cl[side],1);
     if(arbat&&i===li+1)festoon=Math.sign(x);
     else if(i===li+1)reverseLamps=true;
   }
   // Turning the facade brings one rear corner closer to the backdrop.
   if((wide||id==='metro'||id==='gum'||id==='hist')&&Math.abs(i-li)<=1)
     setbacks[side]=Math.max(setbacks[side],id==='bolshoi'?21:turn?17:9);
   if((forecourt||id==='detmir'||id==='tsum')&&i===li+2){
     cl[side]=3;
     clearTrees=Math.sign(x);
   }
   if(i===li)skip[side]=1;
   // The station block has three longer plots. Its last plot would
   // extend back into the landmark even with the usual three-house cap.
   if(wide&&i===li-1)end[side]=Math.min(gates?Z.nb-1:Z.nb,3);
   if(i===li+1){
     if(forecourt||id==='metro'||id==='tsum'){
       // Keep two shops facing the forecourt without blocking the entrance.
       cl[side]=3;
       frontRow[side]=21;
     }
     else if(!terraces[side])cl[side]=wide||id==='basil'||id==='hist'?6:2;
   }
   if(id==='hist'&&i===li+2)cl[side]=3;
   if((historicChurch||gates)&&i>=li&&i<=li+2)clearBridges=true;
   if(id==='basil'&&(i===li+1||i===li+2)){
     clearBridges=true;
     if(i===li+2)cl[side]=3;
   }
   if(i!==li||!LM[id])return;
   const o=getLM(id);
   // Reserve space in the approach view for all three faces and the river spire.
   const forwardLimit=id==='matry'?-2:id==='stalinK'?-1.5:3;
   o.position.set(x,0,R(-3,forwardLimit));
   o.rotation.y=-Math.sign(x)*(Math.PI/2-turn);
   o.scale.setScalar(scale);
   if(Z.wt&&x<0)o.userData.river={x,scale};
   if(o.userData.lit){
     o.add(LS);
     if(id==='pushkin'||id==='mayak'){
       // Light the bronze faces in the evening, using the existing shared light.
       LS.position.set(-2.2,12.25,5.4);
       LS.distance=15;
       LS.intensity=1.48;
     }else if(id==='turandot'){
       LS.position.set(-2.2,7.4,5.4);
       LS.distance=13;
       LS.intensity=1.04;
     }else if(id==='station'){
       LS.position.set(-5.4,11.6,10.2);
       LS.distance=25;
       LS.intensity=1.46;
     }else if(id==='basil'){
       LS.position.set(0,12,13);
       LS.distance=22;
       LS.intensity=.52;
     }else{
       // Grazing light from above the pediment avoids washing out the columns.
       LS.position.set(0,53/scale,15/scale);
       LS.distance=70;
       LS.intensity=2.4;
     }
   }
   s.g.add(o);
   s.lm.push(o);
  });
  const plot=Z0.walk?.[li];
  StreetWalk.place(s,plot);
  Streets.select(s.poles,q.zi,festoon);
  s.pools.visible=!festoon;
  s.poles.scale.x=festoon===1?-1:1;
  // Always restore both transforms when recycling a segment.
  s.poles.scale.z=s.pools.scale.y=reverseLamps?-1:1;
  const pitch=40/Math.max(5,Z.nb);
  const souvenir=s.lm.find(o=>o.userData.placeId==='matry');
  s.b.forEach((m,i)=>{const far=i>=12,sd=i%2,side=sd?1:-1,k=far?(i-12)>>1:i>>1,r=s.rf[i];if(r)r.visible=false;
   const on=Z.sd[sd]&&(far?Z.far:(!skip[sd]&&k<end[sd]&&k>=cl[sd]));m.visible=!!on;if(!on)return;
   const arcade=!far&&terraces[sd];
   const spacing=arcade?40/Z.nb:pitch;
   const w=far?R(12,17):R(6,9);
   // Leave room for the cornice, which projects past both ends of a shop.
   const dp=far?R(10,14):spacing*(arcade?.90:R(.84,.9));
   const h=far?R(Z.fh[0],Z.fh[1]):R(Z.bh[0],Z.bh[1]);
   m.material=arcade?cityArcades[(k+li)%2]:FACM[far?Z.ff:fm[RI(0,fm.length-1)]];
   m.geometry=far?bldG:streetEnvelope(m.material);
   // Reserve depth for the wings and keep the roofline clear of the backdrop.
   const backdrop=far&&setbacks[sd]>0;
   // At the far end of the landmark, step the first row back down to street scale.
   const height=arcade?5.5+((li+k*2)%4)*.56:
     q.zi===6&&backdrop?Math.min(h*.21,24):byHall&&setbacks[sd]>0?Math.min(h,10):
     backdrop?h*.4:!far&&setbacks[sd]>0?Math.min(h,20):h;
   m.scale.set(w,height,dp);
   const setback=setbacks[sd]||(skip[sd]?9:0);
   const x=side*(far?R(26,40)+w/2+setback:frontRow[sd]+w/2+R(0,3));
   const z=far?-10+k*20+R(-3,3):-20+(k+.5)*spacing+R(-.1,.1);
   // Close the gap behind the display with the two existing background houses.
   if(far&&souvenir&&side*souvenir.position.x>0){
     m.position.set(side*(25+w/2),0,k*20-10);
     m.scale.set(w,height*.51,19.93);
   }else m.position.set(x,0,z);
   if(r&&Z.rf){r.visible=true;r.material=RFM[RI(0,2)];r.scale.set(.74*w,R(2.5,4),.74*dp);r.position.set(x,height+r.scale.y/2,z)}});
  // Reserve the pavement around low monuments and steps, including their view corridor.
  const occupied=s.lm.filter(o=>Math.abs(o.position.x)<15||o.userData.placeId==='basil'||o.userData.placeId==='gum').map(o=>Math.sign(o.position.x));
  // Trees also need to clear the projecting wings on adjacent segments.
  const treeExclusions=occupied.slice();
  if(setbacks[0])treeExclusions.push(-1);
  if(setbacks[1])treeExclusions.push(1);
  if(clearTrees)treeExclusions.push(clearTrees);
  if(plot)treeExclusions.push(plot[1]);
  Planting.plant(s.trees,q.zi,li,Z.tr,Z.wt,treeExclusions);
  Planting.level(s.trees,s.g.position.z);
  s.bb.forEach((b,i)=>{const side=i?1:-1,sg=!!Z.signs;b.visible=plot?.[1]!==side&&(!!Z.bill||sg)&&!skip[i]&&!cl[i]&&!terraces[i]&&Math.random()<(sg?.85:.6);b.scale.setScalar(sg?.4:1);b.position.set(side*(sg?7.6:9.5),sg?3.8:8.5,side*6.5);b.rotation.y=-side*Math.PI/2;b.userData.sc.material.map=sg?shopTex[RI(0,4)]:billTex[RI(0,3)]});
  // Avoid hiding the skyline behind a pedestrian bridge on the approach.
  s.br.visible=!occupied.length&&Math.random()<(Z.bridge||0)&&!clearBridges;
  s.br.position.z=2;s.wall.visible=!!Z.wall;s.wt.visible=!!Z.wt;
  if(Z.wt){
    // The two unused left-side background slots form a low, varied skyline.
    // Leave space for the steps, outlying wings and the rotating wheel.
    const reserved=landmarks.filter(([,id,x])=>x<-53).map(([i])=>(li-i)*40);
    s.grove.visible=!reserved.includes(0);
    if(s.grove.visible)Planting.bank(s.grove,li);
    for(const [slot,z] of [[12,-10],[14,10]]){
      if(reserved.some(center=>Math.abs(center-z)<44))continue;
      const m=s.b[slot],variant=(li*7+slot)%9;
      m.visible=true;
      m.material=FACM[[1,3,11,2,6,1,8,4,5][variant]];
      m.geometry=bldG;
      m.scale.set(12,9+variant*.65,16+variant%4);
      m.position.z=z;
    }
    this.fitRiver(s);
  }
 },
 // Shorten the view across the river in portrait. Keep the near edge fixed
 // at the railing, scale models uniformly, and never move the track or camera.
 fitRiver(s){
   const narrow=clamp((1-cam.aspect)/.54,0,1);
   const rail=-9,fullWidth=44,fullBank=rail-fullWidth;
   const width=fullWidth-30*narrow,bank=rail-width;
   s.bank.position.x=bank;
   for(const slot of [12,14]){
     const m=s.b[slot];
     if(m.visible)m.position.x=bank-36-m.scale.y*.42;
   }
   s.water.scale.x=width/fullWidth;
   s.water.position.x=rail-width/2;
   for(const o of s.lm){
     const river=o.userData.river;
     if(!river)continue;
     const scale=1-.415*narrow;
     o.scale.setScalar(river.scale*scale);
     // The monument is on an island. All other buildings stand behind the bank.
     o.position.x=river.x>fullBank
       ?rail+lerp((river.x-rail)/fullWidth,-.5,narrow)*width
       :bank+(river.x-fullBank)*scale;
   }
 },
 resizeRiver(){
   for(const s of this.segs)if(s.wt.visible)this.fitRiver(s);
 },
 animate(dt){
   Streets.water(dt);
   for(const s of this.segs){
     Planting.level(s.trees,s.g.position.z);
     for(const o of s.lm)if(o.userData.anim)o.userData.anim(dt);
   }
 },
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
   if(s.g.position.z>60){
     const span=this.segs.length*40;
     s.g.position.z-=span;
     this.reroll(s,s.distance+span);
   }}}};

