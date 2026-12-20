// Static bronze monuments on Tverskaya. Coordinates for the castings
// start at the soles. A separate relief batch carries the fine details.
(() => {
  const {PI,sin,cos}=Math;
  const {monument,drum,facade,lettering,sculpture}=SquareArchitecture;
  const bronze=0x74513c,coat=0x543e35,shade=0x332a2b,edge=0xa77852,
    patina=0x385358,metal=0x4c6061,deep=0x233539,rim=0x82948b,
    silver=0xd4c3a9,granite=0x776a6d,ash=0x9c8983,slate=0x48424b,
    black=0x272933,gilding=0xf2c370;
  const heights={pushkin:6.14,mayak:6.51};

  // Sections [y,x,z,half width,half depth] follow a weight shift, even
  // where the centre of a section moves out of the plane of the last one.
  function casting(b,base){
    const place=([x,y,z])=>[x,base+y,z];
    function volume(color,rows,n=12,pose=place){
      let prev;
      for(const [y,x,z,w,d] of rows){
        const ring=Array.from({length:n},(_,i)=>{
          const a=2*PI*i/n;
          return pose([x+sin(a)*w,y,z+cos(a)*d]);
        });
        if(!prev)b.panel(color,ring,[0,-1,0]);
        else for(let i=0;i<n;i++){
          const j=(i+1)%n,a=(i+.5)*2*PI/n;
          b.panel(color,[prev[i],prev[j],ring[j],ring[i]],[sin(a),0,cos(a)]);
        }
        prev=ring;
      }
      b.panel(color,prev,[0,1,0]);
    }
    function relief(color,points,pose=place){
      b.panel(color,points.map(pose),[0,0,1]);
    }
    function bead(color,x,y,z,w,h,d,pose=place){
      volume(color,[[-.96,.28],[-.43,.88],[.12,1],[.71,.73],[.99,.23]]
        .map(([k,r])=>[y+h*k,x,z,w*r,d*r]),8,pose);
    }
    return {place,volume,relief,bead};
  }

  function portrait(c,poet,detail){
    const {volume,bead,relief,place}=c;
    const face=poet?edge:rim,hair=poet?shade:deep,shadow=poet?coat:patina;
    const tilt=poet?.31:-.066,turn=poet?-.29:.24;
    function pose([x,y,z]){
      const v=y*cos(tilt)-z*sin(tilt),d=z*cos(tilt)+y*sin(tilt);
      return place([x*cos(turn)+d*sin(turn)+(poet?-.11:.03),6.39+v,
        d*cos(turn)-x*sin(turn)+(poet?.29:.11)]);
    }
    if(!detail){
      volume(shadow,[[5.87,0,0,.33,.32],[6.26,0,.06,.237,.25],
        [6.82,poet?-.1:.04,poet?.24:.12,.26,.24]]);
      volume(face,[[.014,0,.18,.166,.167],[.095,0,.11,.26,.26],
        [.26,0,.044,.34,.33],[.45,0,0,.392,.412],[.62,0,-.015,.387,.421],
        [.83,0,-.04,.35,.365],[.99,0,-.06,.22,.24],[1.045,0,-.065,.1,.11]],12,pose);
      volume(face,[[.28,0,.396,.075,.05],[.341,0,.433,.09,.102],
        [.58,0,.369,.043,.041]],8,pose);
      volume(hair,[[.47,0,-.17,.392,.295],[poet?.71:.806,0,-.054,.411,.438],
        [.93,0,-.086,.352,.355],[1.052,0,-.09,.21,.22],[1.085,0,-.09,.084,.093]],12,pose);
      for(const s of [-1,1]){
        bead(face,s*.377,.394,-.029,.073,.126,.091,pose);
        relief(shadow,[[.051*s,.515,.406],[.081*s,.57,.409],[.29*s,.562,.28],[.23*s,.51,.335]],pose);
        if(poet){
          bead(hair,s*.321,.349,.16,.076,.223,.118,pose);
          for(let j=0;j<7;j++){
            const t=j*.44;
            bead(coat,s*(.389-.249*sin(t)*sin(t)),.65+.334*sin(t),.27*cos(t)-.049,.138,.147,.147,pose);
          }
        }
      }
      if(poet)for(let i=-2;i<=2;i++)
        bead(coat,i*.154,.934+.085*cos(i*1.12),.261-.018*i*i,.152,.144,.146,pose);
    }else{
      for(const s of [-1,1]){
        bead(hair,s*.15,.455,.379,.078,.026,.015,pose);
        relief(face,[[.084*s,.404,.407],[.247*s,.413,.321],[.149*s,.46,.39]],pose);
      }
      bead(shadow,0,.194,.381,.13,.021,.022,pose);
    }
  }

  function legs(c,poet){
    const {volume}=c;
    for(const s of [-1,1]){
      const x=s*(poet?.35:.51),z=poet?s*.33:-s*.2;
      const paint=poet?coat:metal;
      volume(poet?shade:deep,[[0,x,z+.139,.234,.462],[.103,x,z+.14,.232,.463],
        [.207,x,z+.11,.207,.396],[.29,x,z,.19,.232],[.51,x,z-.02,.173,.181]]);
      volume(paint,[[.246,x,z,.249,.255],[.43,x,z,.254,.293],
        [.6,x,z-.03,.221,.247],[1.16,.94*x,z-.06,.24,.245],
        [1.73,.86*x,z+.071,.225,.245],[1.92,.84*x,z+.093,.247,.25],
        [2.26,.78*x,z*.84,.269,.28],[3.14,s*.296,z*.46,.319,.344],
        [3.81,s*.257,0,.36,.359]]);
    }
  }

  function pushkin(b,detail=false){
    const c=casting(b,heights.pushkin);
    const {volume,bead,relief}=c;
    portrait(c,true,detail);
    if(detail){
      for(let j=0;j<4;j++)bead(edge,.04,4.14+j*.216,.403,.043,.043,.039);
      for(const s of [-1,1])relief(edge,[[0,5.76,.618],[s*.27,6.01,.459],
        [s*.3,5.79,.477],[s*.066,5.67,.596]]);
      return;
    }
    legs(c,true);
    volume(bronze,[[3.41,0,0,.62,.427],[3.89,.01,0,.63,.397],
      [4.45,0,0,.539,.395],[5.41,-.012,.05,.704,.476],
      [5.81,-.035,.035,.802,.455],[6.02,-.058,.061,.649,.389],[6.17,-.05,.098,.321,.299]]);
    // The cloak hangs clear of the legs, folding around the left shoulder.
    volume(coat,[[1.54,.21,-.57,.82,.39],[1.86,.18,-.535,.895,.478],
      [3.01,.124,-.421,.911,.53],[4.07,.15,-.244,.79,.611],
      [5.17,.13,-.126,.809,.514],[5.91,.068,-.077,.913,.55],[6.14,.026,.01,.58,.41]]);
    for(let i=-2;i<=2;i++){
      const u=i*.32;
      volume(i%2?bronze:coat,[[1.61+.106*cos(i*3),u+.22,-.92+.19*u*u,.165,.117],
        [2.71,u+.15,-.92+.3*u*u,.202,.149],[4.91,u+.054,-.62+.31*u*u,.118,.089],
        [5.88,u,-.531+.31*u*u,.093,.074]],8);
    }
    volume(coat,[[1.88,.82,-.426,.18,.31],[2.25,.84,-.414,.31,.454],
      [4.42,.68,-.08,.24,.49],[5.89,.62,.049,.37,.407],[6.07,.48,.039,.249,.302]]);
    for(const s of [-1,1]){
      relief(s===1?coat:shade,[[s*.12,5.08,.561],[s*.674,5.69,.351],[s*.379,6.095,.395]]);
      relief(edge,[[s*.12,5.08,.572],[s*.674,5.69,.357],[s*.49,5.597,.479]]);
    }
    volume(shade,[[5.9,-.04,.153,.379,.342],[6.08,-.053,.18,.41,.38],[6.29,-.06,.218,.314,.322]]);
    // Right forearm across the waistcoat, hat held behind the back.
    volume(coat,[[4.53,-.92,.166,.19,.215],[4.71,-.92,.16,.29,.291],
      [5.17,-.867,.05,.276,.292],[5.72,-.724,.037,.31,.349],[5.91,-.69,.02,.217,.211]]);
    sculpture(b,0,heights.pushkin,0,0,10)(bronze,[[-1,4.68,.189],[-.838,4.75,.256],
      [-.48,4.94,.229],[-.19,5.1,.175]],.51);
    bead(edge,-.086,5.12,.592,.228,.139,.118);
    volume(bronze,[[3.65,.696,-.602,.161,.14],[4.69,.937,-.27,.205,.29],
      [5.74,.698,-.025,.271,.317]]);
    bead(edge,.637,3.588,-.666,.167,.224,.16);
    volume(shade,[[2.71,.631,-.889,.491,.431],[3.37,.631,-.889,.446,.411],
      [3.385,.631,-.889,.68,.585],[3.468,.631,-.889,.671,.57]]);
  }

  function mayakovsky(b,detail=false){
    const c=casting(b,heights.mayak);
    const {volume,bead,relief}=c;
    portrait(c,false,detail);
    if(detail){
      for(let j=0;j<3;j++)bead(rim,-.02,4.23+j*.319,.482,.049,.049,.048);
      for(let i=0;i<3;i++)b.plate(silver,.714,heights.mayak+4.62+i*.071,.922,.33,.021);
      return;
    }
    legs(c,false);
    volume(patina,[[3.18,0,0,.785,.497],[3.57,0,0,.736,.488],
      [4.39,0,0,.642,.465],[5.49,0,0,.817,.505],[5.927,0,0,.929,.479],
      [6.067,.01,.024,.802,.417],[6.22,.052,.04,.32,.334]]);
    relief(rim,[[-.323,6.11,.377],[0,5.163,.535],[.404,6.11,.39]]);
    relief(deep,[[-.078,6.04,.446],[-.128,5.45,.544],[0,5.067,.554],[.08,5.468,.544],[.079,6.04,.446]]);
    for(const s of [-1,1]){
      relief(metal,[[s*.064,5.03,.54],[s*.669,5.764,.341],[s*.343,6.143,.357]]);
      relief(rim,[[s*.048,5.011,.542],[s*.48,5.97,.429],[s*.345,6.148,.368]]);
      relief(deep,[[s*.234,3.988,.463],[s*.648,4.033,.239],[s*.647,4.15,.246],[s*.233,4.09,.472]]);
    }
    volume(metal,[[3.273,-.971,.3,.168,.192],[3.584,-.99,.245,.224,.219],
      [4.624,-1.02,.079,.257,.244],[4.897,-1.02,.091,.231,.271],
      [5.721,-.877,.21,.302,.329],[6.031,-.747,.089,.202,.193]]);
    volume(rim,[[2.749,-.951,.398,.126,.112],[2.857,-.967,.365,.197,.193],
      [3.106,-.953,.339,.195,.211],[3.346,-.967,.296,.147,.152]],8);
    bead(rim,-.818,3.06,.484,.107,.173,.088);
    volume(metal,[[4.287,1.016,-.016,.179,.172],[4.503,1.029,-.063,.268,.261],
      [5.39,.917,-.176,.252,.289],[5.901,.806,-.188,.272,.261],[6.021,.76,-.065,.169,.2]]);
    sculpture(b,1.018,heights.mayak, 0,-PI/2,10)(patina,
      [[-.104,4.493,.19],[.094,4.501,.247],[.587,4.707,.178]]);
    b.trim(deep,.716,heights.mayak+4.814,.803,.486,.749,.218,.048);
    b.trim(rim,.715,heights.mayak+5.159,.805,.4,.043,.19);
    bead(rim,.912,4.723,.724,.179,.194,.23);
    bead(rim,.825,4.831,.919,.152,.073,.064);
  }

  function lantern(b,x,z){
    drum(b,x,z,8,[[.28,.289],[.453,.289,black],[.634,.213,granite],
      [1.046,.172,black],[1.132,.188,edge],[1.281,.122,black],[3.469,.083,black],
      [3.58,.155,edge],[3.69,.13,black],[3.86,.267,black]]);
    for(let i=0;i<6;i++){
      const point=(k,y,r)=>[x+r*cos(k*PI/3),y,z+r*sin(k*PI/3)];
      b.panel('light',[point(i,3.83,.24),point(i+1,3.83,.24),
        point(i+1,4.52,.371),point(i,4.52,.371)],
        [cos((i+.5)*PI/3),0,sin((i+.5)*PI/3)],0xffde96);
    }
    drum(b,x,z,8,[[4.49,.433],[4.57,.433,black],[4.83,.129,black,edge],
      [4.966,.09,bronze],[5.071,.021,gilding]]);
  }

  function garden(b){
    drum(b,0,0,24,[[0,4.3],[.164,4.3,slate],[.29,4.191,ash]]);
    for(const x of [-2.84,2.84])for(const z of [-2.48,2.48])lantern(b,x,z);
    for(const [low,high,w,col] of [[.28,.51,5.18,granite],[.51,.74,4.69,ash],
      [.74,.98,4.19,silver],[.98,1.34,3.81,granite],[1.34,1.56,3.63,slate],
      [1.56,1.71,3.78,ash],[1.71,1.89,3.54,silver]]){
      b.trim(col,0,(low+high)/2,0,w,high-low,w,.18);
    }
    b.shell(granite,[[1.89,1.7,-1.7,1.7,.12],[2.12,1.502,-1.502,1.502,.1],
      [5.14,1.502,-1.502,1.502,.1],[5.39,1.69,-1.69,1.69,.12]]);
    b.trim(ash,0,5.477,0,3.59,.18,3.59,.12);
    b.trim(silver,0,5.667,0,3.73,.201,3.73,.19);
    b.trim(granite,0,5.865,0,3.33,.205,3.33,.16);
    drum(b,0,0,12,[[5.96,1.58],[heights.pushkin,1.522,coat]]);
    const f=facade(b,0,1.505);
    f.strip(slate,0,2.37,2.617,2.502,.024);
    f.strip(granite,0,2.45,2.46,2.339,.047);
    lettering(b,'ПУШКИН',0,1.556,0,3.78,.322,0xf4c26c,coat,true);
    pushkin(b);
  }

  function gardenDetail(b){
    pushkin(b,true);
    for(const s of [-1,1]){
      const sweep=sculpture(b,0,1.22,s*2.48,0,6);
      // The front steps stay open. Only side and rear spans carry chains.
      const chain=Array.from({length:13},(_,i)=>[(i-6)*.47,.014*(i-6)**2-.48,.039]);
      if(s===-1)sweep(black,chain);
      sculpture(b,s*2.84,1.22,0,PI/2,6)(black,chain.map(([u,y,r])=>[u*.87,y,r]));
      for(let j=0;j<7;j++){
        const a=j*.21,x=s*.822*sin(a),y=2.78+.58*(1-cos(a));
        b.face(gilding,1.574,[[x,y],[x+s*.083,y+.188],[x+s*.16,y+.214],[x+s*.114,y+.062]]);
      }
    }
  }

  function square(b){
    for(let i=0;i<4;i++){
      const w=6.48-i*.584;
      b.trim(i%2?granite:slate,0,.138+i*.276,0,w,.276,w-.58,.12);
    }
    b.trim(black,0,1.248,0,4.38,.29,3.89,.113);
    b.shell(0x65525a,[[1.393,2.095,-1.823,1.823,.08],[6.24,1.811,-1.655,1.655,.07]]);
    b.trim(slate,0,6.31,0,3.728,.151,3.46,.079);
    b.trim(deep,0,6.447,0,3.47,.126,3.213,.08);
    lettering(b,'МАЯКОВСКИЙ',0,1.741,0,4.28,.287,0xe3caa5,black,true);
    lettering(b,'ВЛАДИМИР',0,1.725,0,4.82,.224,0xe3caa5,black,true);
    mayakovsky(b);
  }

  LM.pushkin=monument(garden,gardenDetail);
  LM.mayak=monument(square,b=>{
    mayakovsky(b,true);
    for(const s of [-1,1]){
      const f=facade(b,s*PI/2,1.817);
      for(let i=0;i<12;i++){
        const v=1.498+i*.387;
        f.strip(0x4c3f49,0,v,3.37-i*.021,.021,.28-i*.0225);
      }
    }
  });
})();
