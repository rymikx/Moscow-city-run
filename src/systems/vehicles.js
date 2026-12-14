// All vehicles face +Z. Road width and roof height come from the physics registry.
const Fleet = (() => {
  const ink=0x142137, tyre=0x101827, rim=0x9caec2, ivory=0xf5ebd6;
  const glass=0x204561, reflection=0x497e9b, ice=0xaff6ff, amber=0xffb228;
  const paint='paint', signs='light';
  const ends=[-1,1];
  function chassis(m,w,front,rear) {
    m.shell(tyre,[[.13,w-.24,rear+.19,front-.16,.11],
      [.29,w-.11,rear+.07,front-.07,.13],[.55,w-.09,rear+.09,front-.09,.14]]);
  }
  function lights(m,z,x,y,w) {
    for(const s of ends){
      m.plate(ink,s*x,y,z,w,.18,.05);
      m.plate(signs,s*x,y+.014,z+.006,w-.045,.088,.024,0xfffcdb);
      m.plate(signs,s*x,y-.055,z+.007,w-.1,.029,0,amber);
    }
  }
  function windows(m,w,from,to,n,y,h) {
    const span=(to-from)/n;
    for(const s of ends) {
      for(let i=0;i<n;i++) {
        const z=from+(i+.5)*span;
        const door=i===1||i===n-2;
        if(door){
          m.side(ink,s*(w-.009),1.34,z,span-.04,2.1,.075);
          m.side(rim,s*(w-.006),1.34,z,span-.09,2.01,.058);
        }
        m.side(ink,s*(w-.005),y,z,span-.087,h,.065);
        m.side(glass,s*(w-.003),y,z,span-.135,h-.086,.055);
        m.side(reflection,s*(w-.002),y+h*.29,z,span-.14,h*.19,.035);
        if(door)m.side(ink,s*w,1.34,z,.025,2.01);
      }
    }
  }
  function routePanel(m,z,y,number) {
    // Amber LED route digits, readable at a distance and independent of locale.
    m.plate(tyre,0,y,z,1.25,.25,.045);
    const digits=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
    const bars=[[0,.073,.08,.019],[.043,.036,.018,.062],[.043,-.036,.018,.062],
      [0,-.073,.08,.019],[-.043,-.036,.018,.062],[-.043,.036,.018,.062],[0,0,.08,.017]];
    for(let i=0;i<number.length;i++)for(const key of digits[Number(number[i])]){
      const [x0,y0,w,h]=bars[key.charCodeAt(0)-97];
      m.plate(signs,(i-(number.length-1)*.5)*.136+x0,y+y0,z+.006,w,h,0,amber);
    }
    for(const s of ends)m.plate(signs,s*.428,y,z+.006,.24,.018,0,amber);
  }
  function roof(m,w,front,rear,h) {
    m.shell(0xd0dce5,[[h-.21,w-.03,rear+.05,front-.07,.16],
      [h-.084,w-.065,rear+.094,front-.123,.165],
      [h,w-.12,rear+.18,front-.25,.17]]);
    for(const s of ends) {
      m.trim(rim,s*(w-.21),h-.004,(front+rear)/2,.046,.008,front-rear-.75);
    }
  }
  function train(m,d) {
    const w=d.hw, z=d.len/2, h=d.y1;
    chassis(m,w,z,-z);
    for(const axle of [-5.55,-4.24,4.24,5.55])m.wheels(axle,.305,w-.055);
    m.shell(paint,[[.31,w-.1,-z+.14,z-.15,.19],[.59,w-.01,-z+.05,z-.035,.17],
      [1.01,w-.01,-z,z-.035,.16],[2.67,w-.01,-z+.06,z-.189,.17],
      [h-.18,w-.036,-z+.09,z-.27,.17]]);
    roof(m,w,z,-z,h);
    windows(m,w,-z+.4,z-1.11,9,1.94,.846);
    for(const s of ends){
      m.side(ivory,s*(w-.009),1.29,-.21,12.92,.109);
      m.side(ink,s*(w-.008),.6,-.22,12.89,.086);
    }
    m.shell(ink,[[.68,.74,z-.45,z-.022,.085],[1.22,.84,z-.5,z-.018,.09],
      [2.67,.807,z-.6,z-.103,.1],[2.963,.7,z-.68,z-.211,.097]]);
    m.face(glass,z-.014,[[-.68,1.35],[.68,1.35],[.741,1.54],[.692,2.47],
      [.624,2.53],[-.624,2.53],[-.692,2.47],[-.741,1.54]]);
    m.face(reflection,z-.012,[[-.691,2.44],[.685,2.44],[.694,2.31],[-.72,1.93]]);
    m.plate(ink,0,1.96,z-.009,.035,1.17);
    m.plate(ink,0,1.21,z-.008,1.42,.111,.04);
    routePanel(m,z-.104,2.714,'01');
    for(const s of ends){
      m.face(signs,z-.006,[[s*.775,1.24],[s*.679,.87],[s*.61,.961],[s*.69,1.24]],ice);
      m.face(signs,z-.006,[[s*.679,.87],[s*.38,.87],[s*.405,.961],[s*.61,.961]],ice);
      m.plate(signs,s*.782,1.828,z-.007,.034,1.09,.01,ice);
    }
    m.plate(paint,0,.63,z-.006,1.54,.236,.077);
    m.plate(tyre,0,.552,z-.003,.47,.216,.042);
    m.plate(rim,0,.536,z,.314,.11,.025);
    // Always-on amber warning triangles distinguish the moving variant.
    for(const s of ends){
      const x=s*.502;
      m.face('approach',z-.003,[[x-.122,1.52],[x+.122,1.52],[x,1.761]],amber);
      m.plate('approach',x,1.613,z-.002,.029,.08,0,ink);
      m.plate('approach',x,1.548,z-.002,.029,.025,0,ink);
    }
  }

  function bus(m,d) {
    const w=d.hw,z=d.len/2;
    chassis(m,w,z,-z);
    for(const axle of [-3.16,3.21])m.wheels(axle,.42,w);
    m.shell(paint,[[.34,w-.045,-z+.05,z-.1,.2],
      [.688,w-.018,-z,z-.033,.16],
      [2.66,w-.018,-z+.032,z-.107,.18],[2.84,.942,-z+.055,z-.126,.21]]);
    windows(m,w,-z+.216,z-.245,7,1.947,1.055);
    roof(m,w,z,-z,d.y1);
    for(const s of ends){
      m.side(ivory,s*.984,1.191,0,9.52,.118);
      m.side(ink,s*.985,.791,0,9.56,.058);
      m.side(rim,s*.988,.56,0,9.51,.05);
    }
    m.plate(ink,0,1.948,z-.021,1.734,1.64,.177);
    m.plate(glass,0,1.824,z-.016,1.57,1.146,.092);
    m.face(reflection,z-.014,[[-.77,2.03],[.77,2.28],[.703,2.38],[-.71,2.38]]);
    m.plate(tyre,0,1.538,z-.013,.03,.56);
    routePanel(m,z-.012,2.574,'77');
    m.plate(ivory,0,1.074,z-.02,1.613,.086,.029);
    m.plate(tyre,0,.674,z-.015,.94,.299,.053);
    for(let i=0;i<3;i++)m.plate(rim,0,.61+.065*i,z-.008,.76,.018);
    lights(m,z-.008,.682,.84,.336);
    m.plate(ivory,0,.43,z,.396,.114,.019);
  }

  function taxi(m,d) {
    const gold=0xffaf08, w=d.hw,z=d.len/2;
    chassis(m,w,z,-z);
    for(const axle of [-1.34,1.32])m.wheels(axle,.34,w);
    m.shell(gold,[[.211,.799,-z+.045,z-.099,.23],[.376,.903,-z,z-.008,.23],
      [.658,.924,-z+.04,z-.078,.238],[.753,.898,-z+.083,z-.195,.24],
      [.835,.872,-z+.243,z-.78,.194]]);
    m.shell(ink,[[.828,.854,-1.774,1.283,.19],[1.26,.738,-1.179,.665,.221],
      [1.389,.69,-.93,.426,.21]]);
    m.panel(glass,[[-.788,.868,1.248],[.788,.868,1.248],[.576,1.302,.612],[-.576,1.302,.612]],[0,1,1]);
    m.panel(reflection,[[-.667,1.115,.894],[.6,1.255,.678],[.573,1.3,.616],[-.574,1.3,.616]],[0,1,1]);
    m.shell(gold,[[1.31,.716,-1.121,.621,.177],[1.422,.658,-1.038,.495,.21],
      [1.48,.57,-.9,.39,.2]]);
    m.trim(ink,0,1.485,0,.592,.034,.268);
    m.trim(0xff9d04,0,1.525,0,.512,.05,.22);
    for(const s of ends){
      const pts=[[s*.851,.86,-1.475],[s*.851,.86,1.016],[s*.733,1.24,.519],[s*.733,1.24,-1.017]];
      m.panel(glass,pts,[s,0,0]);
      m.panel(ink,[[s*.862,.83,-.35],[s*.862,.83,-.281],[s*.732,1.3,-.24],[s*.732,1.3,-.318]],[s,0,0]);
      for(let i=0;i<12;i++)
        m.side(tyre,s*.927,.635+(i%2)*.083,-.55+i*.1,.099,.085);
      m.trim(ink,s*.86,.894,.888,.169,.086,.164,.035);
    }
    m.plate(ink,0,.459,z-.005,.866,.294,.083);
    for(let i=0;i<3;i++)m.plate(rim,0,.4+.063*i,z-.002,.738,.015);
    lights(m,z-.009,.608,.57,.405);
    m.plate(ivory,0,.422,z,.322,.088,.015);
    for(let i=0;i<5;i++)m.plate(tyre,(i-2)*.079,.701,z-.064,.057,.044);
  }

  function truck(m,d) {
    const w=d.hw,z=d.len/2,h=d.y1;
    chassis(m,w,z,-z);
    for(const axle of [-4.47,-3.38,2.872,4.895])m.wheels(axle,.419,w);
    m.shell(paint,[[.594,.928,-z,3.56,.064],[h-.09,.975,-z,3.56,.061],
      [h,.91,-z+.052,3.514,.089]]);
    for(const s of ends) {
      m.side(ink,s*.98,.697,-1.195,9.47,.128);
      for(let i=0;i<15;i++)m.side(rim,s*.977,1.562,-5.7+i*.635,.027,1.57);
      m.side(0xe6492d,s*.98,1.207,-1.19,9.35,.13);
    }
    m.shell(0x0b819a,[[.343,.849,3.602,z-.065,.12],
      [.673,.94,3.6,z-.019,.114],[1.89,.928,3.6,z-.099,.142],
      [2.294,.871,3.61,z-.198,.154],[h,.811,3.64,z-.293,.184]]);
    m.plate(ink,0,1.719,z-.039,1.69,.874,.073);
    m.plate(glass,0,1.737,z-.037,1.598,.727,.051);
    m.plate(reflection,0,1.964,z-.034,1.576,.139,.028);
    for(const s of ends) m.side(glass,s*.937,1.718,4.883,1.545,.703,.053);
    m.plate(ink,0,.904,z-.01,1.018,.648,.097);
    for(let i=0;i<5;i++)m.plate(rim,0,.707+.101*i,z,.928,.031);
    lights(m,z-.008,.71,.698,.329);
    for(let i=-2;i<=2;i++)m.plate(signs,i*.268,2.244,z-.129,.099,.045,0,amber);
  }

  return {
    train:StreetMesh(train,[0x147ddd,0x2454cd,0x02989f,0xe83944]),
    bus:StreetMesh(bus,[0xe64137,0x08a6bc,0x2659bf,0xff9023]),
    taxi:StreetMesh(taxi),
    truck:StreetMesh(truck,[0xece9df,0x8db7ce,0xf5c15d,0x92c9bc])
  };
})();
