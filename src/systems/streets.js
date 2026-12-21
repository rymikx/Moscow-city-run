// Reusable street details, one opaque and one luminous batch per design.
const Streets=(()=>{
  const iron=0x202c40, edge=0x506075, bronze=0xb68146, honey=0xffdb8a, ice=0x8febff;
  function bench(m,side,z){
    const x=side*5.99;
    for(const k of [-1,1]){
      m.trim(iron,x,.221,z+.813*k,.486,.55,.079);
      m.trim(iron,x+side*.263,.65,z+.813*k,.081,.711,.069);
      m.trim(iron,x,.631,z+.862*k,.604,.066,.081);
      m.trim(iron,x-side*.23,.526,z+.862*k,.071,.227,.072);
    }
    for(let i=0;i<4;i++){
      m.trim(i%2?0xa05e38:0xca8251,x+(i-1.5)*.136,.486,z,.124,.063,2.1);
      m.trim(i%2?0xa05e38:0xca8251,x+side*.208,.616+i*.108,z,.053,.092,2.1);
    }
  }

  function arbatCrown(m,x,z){
    const {drum}=SquareArchitecture;
    // A tall central globe and two smaller ones on curved iron arms.
    for(const k of [-1,0,1]){
      const u=x+k*.76,y=k?5.29:5.83,r=k?.297:.391;
      if(k){
        const arm=[[0,4.54],[.09,4.78],[.24,4.91],[.54,4.94],[.68,5],[.76,5.17]];
        SquareArchitecture.sculpture(m,x,0,z,0,5)(iron,arm.map(([u,v])=>[u*k,v,.062]));
      }
      drum(m,u,z,8,[[y-.16,.082],[y-.06,.22,iron],[y,.184,bronze]]);
      const ring=(j,l)=>[u+r*Math.cos(j*Math.PI/5)*Math.sin(l*Math.PI/6),
        y+r*(.84-Math.cos(l*Math.PI/6)),z+r*Math.sin(j*Math.PI/5)*Math.sin(l*Math.PI/6)];
      for(let i=0;i<10;i++)for(let j=1;j<6;j++){
        const a=ring(i,j),normal=[a[0]-u,a[1]-y-.84*r,a[2]-z];
        const face=[a,ring(i+1,j),ring(i+1,j+1)];
        if(j<5)face.push(ring(i,j+1));
        m.panel('light',face,normal,[0,0xec8872,0xffbf9d,0xffe3ca,0xfff1e3,0xfff9ef][j]);
      }
    }
  }

  function lamp(m,s,style){
    const x=s*5.48,z=10*s;
    const modern=style==='city', glow=modern?ice:honey;
    const pole=(c,y,w,h)=>m.trim(c,x,y,z,w,h,w,w*.36);
    pole(iron,.144,.423,.389);
    pole(edge,.358,.338,.098);
    pole(iron,.713,.268,.656);
    pole(modern?edge:bronze,1.076,.259,.091);
    pole(iron,3.319,.153,4.466);
    pole(edge,5.493,.19,.248);
    if(style==='arbat')arbatCrown(m,x,z);
    else if(modern){
      m.trim(iron,x-s*.455,5.551,z,1.076,.177,.239);
      m.trim('light',x-s*.616,5.451,z,.776,.042,.216);
      m.plate('light',x,3.947,z+.083,.046,2.759,0,glow);
    }else{
      const fixture=x-s*.69;
      m.trim(iron,x-s*.37,5.319,z,.946,.138,.134);
      pole(bronze,5.689,.16,.152);
      m.trim(bronze,fixture,5.177,z,.089,.224,.086);
      m.trim(iron,fixture,5.045,z,.613,.132,.613,.18);
      m.shell('light',[[4.429,.163,z-.163,z+.163,.073],[4.982,.248,z-.248,z+.248,.116]],fixture,1);
      m.trim(iron,fixture,4.395,z,.411,.08,.41,.133);
      for(const k of [-1,1])m.trim(iron,fixture+k*.157,4.715,z+.164,.029,.584,.038);
      m.plate('light',fixture,4.715,z+.196,.272,.548,.027,glow);
    }
  }

  const designs={};
  for(const style of ['classic','city','arbat','festoon']){
    designs[style]=StreetMesh(m=>{
      for(const s of [-1,1]){
        if(style!=='festoon')lamp(m,s,style);
        if(style!=='city')bench(m,s,5*s);
      }
      if(style==='city'){
        for(const s of [-1,1]){
          const x=s*5.45;
          m.trim(iron,s*4.876,.092,0,.132,.197,40);
          m.trim('light',s*4.808,.158,0,.042,.044,40);
          for(let j=0;j<5;j++){
            const z=-16+j*8;
            m.trim(iron,x,.453,z,.198,1.016,.226,.06);
            m.trim(edge,x,.926,z,.232,.054,.249,.056);
            m.plate('light',x,.747,z+.118,.087,.197,.025,ice);
          }
        }
      }
      if(style==='arbat'||style==='festoon'){
        // The wider end is mirrored to the side of the landmark on each approach.
        const left=style==='festoon'?-11.4:-5.5,right=5.5,z=style==='festoon'?10:0;
        for(const x of [left,right])m.trim(iron,x,4.72,z,.076,9.55,.075);
        const point=t=>[left+(right-left)*(t+1)/2,8.36+1.09*t*t];
        for(let i=0;i<20;i++){
          const [x,y]=point(i/10-1),[u,v]=point((i+1)/10-1);
          m.face(iron,z+.021,[[x,y],[u,v],[u,v+.035],[x,y+.035]]);
          m.trim('light',(x+u)/2,(y+v)/2-.092,z,.115,.187,.117,.042);
        }
      }
    });
  }
  const lampMaterials=new Map();
  function install(){
    const group=new THREE.Group();
    for(const [name,make] of Object.entries(designs)){
      const style=make();
      style.name=name;
      const emitter=style.getObjectByName('light');
      if(!lampMaterials.has(name)){
        const tint=emitter.material.clone();
        tint.color.setHex(name==='city'?0x85e2ff:0xffde9c);
        lampMaterials.set(name,tint);
      }
      emitter.material=lampMaterials.get(name);
      group.add(style);
    }
    return group;
  }
  function select(group,i,festoon){
    const style=festoon?'festoon':i===3||i===6?'city':i===4?'arbat':'classic';
    group.visible=i!==0;
    for(const child of group.children)child.visible=child.name===style;
  }

  // Projected pools use a single transparent surface. No extra scene lights
  // are required as the road segments and shadow casters scroll.
  const wash=ctex(192,512,(c,w,h)=>{
    for(const s of [-1,1]){
      c.save();
      c.translate(w*(.5+s*.344),h*(.5+s*.25));
      c.scale(1,.74);
      const gradient=c.createRadialGradient(0,0,0,0,0,128);
      gradient.addColorStop(0,'rgba(255,232,189,.78)');
      gradient.addColorStop(.4,'rgba(244,182,154,.38)');
      gradient.addColorStop(1,'rgba(139,160,255,0)');
      c.fillStyle=gradient;
      c.fillRect(-128,-128,256,256);
      c.restore();
    }
  });
  const patch=new THREE.MeshBasicMaterial({map:wash,transparent:true,opacity:0,
    blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  function lightPools(plane){
    const o=new THREE.Mesh(plane,patch);
    o.rotation.x=-Math.PI/2;
    o.position.y=.008;
    return o;
  }
  function illumination(night){
    patch.opacity=.24*night;
    patch.visible=night>.18;
    patch.color.setRGB(1-.48*night,.85+.14*night,1);
  }

  // Enclosed crossing above the run. Keep the entire span clear of the
  // combined train roof, jump apex and runner height.
  const crossing=StreetMesh(m=>{
    const span=24;
    for(const s of [-1,1]){
      const x=s*6.28;
      m.trim(iron,x,3.98,0,.76,8.08,1.31,.21);
      m.trim(edge,x,.42,0,.98,.91,1.61,.26);
      m.trim(edge,x,7.744,0,1.52,.496,1.684,.227);
      m.trim(bronze,x,.931,0,.835,.189,1.477,.19);
      m.trim('light',x,4.27,.664,.065,5.17,.029);
    }
    m.trim(iron,0,8.12,0,span,.41,3.37,.11);
    m.trim(edge,0,8.394,0,span,.169,3.57,.081);
    m.trim(0x204465,0,9.43,0,span,1.976,3.11,.1);
    m.trim(edge,0,10.48,0,span,.197,3.55,.086);
    m.trim(iron,0,10.623,0,span-.1,.175,3.136);
    for(let i=0;i<16;i++){
      const x=-span/2+1.5*i;
      m.face(i%3===0?0x6187a8:0x507491,1.56,[[x,9.72],[x+1.5,9.18],[x+1.5,10.36],[x,10.36]]);
      m.trim(iron,x+.046,9.413,1.59,.102,2.035,.152);
      m.plate('light',x+.748,8.523,1.624,1.286,.035,0,ice);
      const end=i%2?8.53:10.34,start=i%2?10.34:8.53;
      m.face(0xc3b49a,1.691,[[x,start],[x+.123,start],[x+1.55,end],[x+1.427,end]]);
    }
    m.trim('light',0,8.113,1.696,23.89,.054,.022);
    for(let i=-2;i<=2;i++)m.trim('light',i*2.39,7.903,0,1.022,.031,.18);
  });

  const embankment=StreetMesh(m=>{
    m.trim(0x877b74,-9.41,.181,0,.701,.458,40);
    m.trim(0xc3ac91,-9.41,.432,0,.791,.112,40);
    for(const y of [.659,1.184])m.trim(iron,-9.41,y,0,.102,.069,40);
    for(let j=0;j<20;j++){
      const z=2*j-19;
      m.trim(iron,-9.41,.849,z,.111,.808,.127);
      m.trim(bronze,-9.41,1.279,z,.149,.112,.161);
      m.trim(iron,-9.41,.849,z+.99,.049,.696,.05);
    }
  });

  // Low retaining wall along the water edge, repeated every 40 m.
  const farBank=StreetMesh(m=>{
    m.trim(0x69505a,-.27,.188,0,.54,.49,40);
    m.trim(0xc19779,-.279,.527,0,.62,.204,40);
    for(let i=-18;i<20;i+=4){
      m.trim(0x896a67,-.23,.67,i,.51,.63,.49);
      m.trim(0xd7b48b,-.23,1.014,i,.56,.116,.54);
      m.trim(iron,-.22,.803,i,.071,.071,4);
    }
  });

  // Long ripples catch the sunset. Matching texture periods along the road
  // keep the surface continuous at the joint between neighbouring segments.
  const ripples=ctex(512,512,(c,w,h)=>{
    c.fillStyle='#387ca3';c.fillRect(0,0,w,h);
    for(let i=0;i<1800;i++){
      const x=(i*173+Math.cos(i)*31+w)%w, y=(i*67)%h;
      const span=9+23*(1+Math.sin(i*1.33));
      c.fillStyle=i%8===0?'rgba(255,224,172,.39)':i%2?'rgba(149,220,237,.41)':'rgba(18,55,104,.23)';
      for(const dx of [0,-w])c.fillRect(x+dx,y,span,1.7);
    }
  });
  ripples.wrapS=ripples.wrapT=THREE.RepeatWrapping;
  ripples.repeat.set(2,2);
  waterM.map=ripples;
  waterM.color.setHex(0xe4f6ff);
  waterM.roughness=.45;
  function water(dt){
    ripples.offset.x=(ripples.offset.x+.017*dt)%1;
    ripples.offset.y=(ripples.offset.y+.025*dt)%1;
  }
  return {install,select,embankment,farBank,lightPools,illumination,water,crossing};
})();
