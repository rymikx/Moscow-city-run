// A bronze ship above a column of prows. Local +X points towards the bow.
(() => {
  const {monument,drum,sculpture}=SquareArchitecture;
  const {PI,sin,cos}=Math;
  const ink=0x263644,bronze=0x836046,copper=0xcb8c50,sea=0x397374,
    jade=0x68aca0,gold=0xffc451,glint=0xffed9e,stone=0x857880;

  // Cross sections are [height, half-length, half-beam, centre, finish].
  // The long tapered bow and broad transom also form the smaller rostra.
  function hull(b,yaw,y,scale,offset){
    const c=cos(yaw),s=sin(yaw);
    let last;
    for(const [h,l,w,mid,color] of [
      [0,4,.64,0],[.95,6.5,2,0,ink],[2.7,8.34,2.83,.1,sea],
      [2.94,8.49,2.94,.15,gold],[4,9.15,3,.39,bronze],[4.27,9.28,3.08,.48,copper]
    ]){
      const ring=[[-1,-.73],[-.65,-1],[.3,-.95],[.82,-.52],[1,0],
        [.82,.52],[.3,.95],[-.65,1],[-1,.73]].map(([u,v])=>{
        const x=offset+(mid+l*u)*scale,z=v*w*scale;
        return [x*c+z*s,y+h*scale,z*c-x*s];
      });
      if(last)ring.forEach((a,i)=>{
        const j=(i+1)%ring.length,d=ring[j];
        b.panel(color,[last[i],last[j],d,a],[d[2]-a[2],-.42*scale,a[0]-d[0]]);
      });
      last=ring;
    }
    b.panel(ink,last,[0,1,0]);
  }

  function island(b){
    drum(b,0,0,24,[[0,8],[.86,8,stone],[1.25,7.65,0xb2aa9e],[1.28,6.8,ink],
      [2.6,5.3,sea],[3.6,4.5,jade],[4,4.5,gold],[4.4,3.18,ink]]);
    drum(b,0,0,16,[[4,3.22],[23.6,2.15,sea],[24.4,3.65,bronze],[25,4,gold]]);
    for(let i=0;i<4;i++){
      const y=4.5+i*4.89,r=3.25-i*.23;
      drum(b,0,0,16,[[y,r],[y+.76,r,ink],[y+1,r,gold]]);
      for(let j=0;j<4;j++)hull(b,(j+i*.5)*PI/2,y+.6,.51-i*.038,r-.46);
    }
    hull(b,0,25,1,0);
    const spar=sculpture(b,0,0,0,0,8);
    spar(ink,[[7.4,28.6,.29],[10.63,31.86,.09]]);
    spar(bronze,[[-4,29,.48],[-4,43,.29],[-4,46,.12]]);
    spar(gold,[[-4,45.36,.06],[-4,46,.43],[-4,46.54,.01]]);
    // Folded canvas at three heights, with a double-sided pennant.
    for(const [y,w] of [[33,5.8],[38.3,5],[42.4,3.87]]){
      spar(copper,[[-4-w,y,.14],[-4+w,y,.14]]);
      spar(jade,[[-4-w*.92,y,.04],[-4-w*.71,y-.55,.58],[-4,y-1,.78],
        [-4+w*.72,y-.55,.58],[-4+w*.92,y,.04]],.39);
    }
    for(const sign of [-1,1]){
      const pts=[[-4,45.6,0],[-6,45.7,.54],[-6,44,.54],[-4,43.7,0]];
      b.panel(gold,pts,[0,0,sign]);
      b.panel(gold,[pts[1],[-9,44.65,0],pts[2]],[0,0,sign]);
    }
    captain(b);
  }

  function captain(b){
    const cast=sculpture(b,4,29.25,0,0,10);
    for(const s of [-1,1]){
      const x=s*1.16;
      cast(ink,[[x+.95,.16,.03],[x,.41,.49],[x,2.8,.61],[.41*s,5.7,.57]],s*.68);
      cast(copper,[[x,2.65,.64],[x,2.97,.71]],s*.68);
    }
    cast(sea,[[-3.94,3,.04],[-2.6,4.5,1.35],[-1.33,6.14,1.44],[-1,9.5,.88]],-.3);
    cast(bronze,[[0,3,.1],[0,3.38,1.99,2.31],[0,6.6,1.26,1.53],
      [.08,8.85,1.56,2.26],[0,9.55,1.23,1.99],[0,10.3,.62]]);
    cast(gold,[[0,6.53,1.32,1.64],[0,6.94,1.39,1.75]]);
    cast(copper,[[.52,9.98,.41],[.4,10.42,.88],[.04,11.68,1.12],[0,12.47,.53],[0,12.6,.02]]);
    cast(ink,[[-1.3,9.42,.03],[-.84,10.6,.84],[-.59,11.82,1.04,1.32],
      [-.15,12.47,1.03,1.18],[.3,12.91,.07]]);
    cast(copper,[[.85,10.91,.11],[1.49,11.01,.13],[.94,11.52,.09]]);
    cast(sea,[[0,9.48,.61],[2.3,9.85,.79],[4.38,12.36,.48]],1.57);
    cast(copper,[[4.15,12.14,.38],[4.87,12.68,.51],[5.35,12.88,.05]],1.57);
    cast(gold,[[4.7,11.28,.34],[5.23,14.42,.39]],1.57);
    cast(glint,[[5.18,14.22,.48],[5.24,14.54,.49],[5.27,14.65,.01]],1.57);
    cast(sea,[[-.1,9.39,.68],[-1.36,7.61,.73],[-2.86,7.09,.46]],-1.5);
    cast(copper,[[-2.7,7.13,.48],[-3.5,6.97,.21]],-1.5);
  }

  function rigging(b){
    const line=sculpture(b,0,0,0,0,5);
    b.trim(copper,-4,43,0,.28,.26,3.1);
    // Coat braid, buttons and a swept lock at the temple.
    for(const s of [-1,1]){
      line(gold,[[3.14,9.38,.14],[4.95,7.24,.13]],s*1.67);
      for(let j=0;j<4;j++){
        const x=5.39+.05*j;
        line(glint,[[x,7.25+j*.49,.13],[x+.08,7.25+j*.49,.05]],s*.49);
      }
      line(ink,[[3.94,41.55,.25],[3.47,40.38,.38],[3.04,39.84,.04]],s*.98);
    }
    for(const s of [-1,1]){
      line(ink,[[-8,29,.086],[-4,43,.069],[1.5,29,.086]],s*1.43);
      for(let j=0;j<7;j++){
        const x=-5.9+j*1.78,z=s*(x<3?2.79:2.39);
        b.trim(ink,x,27.39,z,.86,.67,.29);
        b.trim(gold,x,27.75,z,.98,.14,.33);
      }
      for(let i=0;i<9;i++){
        const x=-8+i*1.04;
        line(ink,[[x,29.22,.072],[x,30.47,.072]],s*2);
      }
      line(gold,[[-8,30.47,.091],[.39,30.47,.091]],s*2);
    }
    for(let i=0;i<18;i++){
      const a=i*PI/9;
      sculpture(b,0,0,0,a,6)(i%2?jade:sea,[[3,3.6,.12],[5.3,3.1,.67],
        [6.46,1.81,.51],[7.34,1.28,.04]]);
    }
  }
  LM.peter=monument(island,rigging);
})();
