// Alexander Garden and the exhibition hall opposite it. Local +Z faces the street.
(() => {
  const {monument,facade,drum}=SquareArchitecture;
  const {PI,cos,sin,sqrt}=Math;
  const ivory=0xfff0d7,stone=0xe6d4b8,sand=0xc4a279,ochre=0xe4ae5e,
    iron=0x323640,slate=0x575560,brick=0xb4553b,shade=0x653931,
    granite=0x82766c,mortar=0x756558,cream=0xf6e6c6;

  function column(b,x,z,y,h,r,n=10){
    drum(b,x,z,n,[[y,r*1.28],[y+.06*h,r*1.28,sand],[y+.08*h,r*1.08,ivory],
      [y+.12*h,r,stone],[y+.91*h,r*.83,cream],[y+.93*h,r*.92,sand],
      [y+.97*h,r*1.23,ivory],[y+h,r*1.24,stone]]);
  }

  // The lion is carved from a set of low-poly volumes. The outer paws
  // follow the parapet and the faces turn towards the viewer.
  function lion(b,sign){
    const base=7.88;
    function mass(color,x,y,z,rx,ry,rz){
      const p=(u,v)=>[sign*(4.41+1.12*(x+rx*cos(u)*cos(v))),base+1.18*(y+ry*sin(v)),.23+z+rz*sin(u)*cos(v)];
      for(let j=0;j<4;j++)for(let i=0;i<8;i++){
        const a=i*PI/4,v=j*PI/4-PI/2,c=a+PI/4,w=v+PI/4;
        const pts=j===0?[p(a,v),p(c,w),p(a,w)]:j===3?[p(a,v),p(c,v),p(c,w)]:
          [p(a,v),p(c,v),p(c,w),p(a,w)];
        b.panel(color===cream?0xd4c0a3:color,pts,[sign*cos(a+PI/8),sin(v+PI/8),sin(a+PI/8)]);
      }
    }
    b.trim(granite,sign*4.41,base-.17,.22,3.89,.34,1.51);
    b.trim(stone,sign*4.41,base+.04,.22,3.84,.1,1.44);
    mass(stone,-.21,.57,0,1.16,.5,.5);
    mass(cream,-.92,.49,.08,.56,.45,.51);
    mass(sand,.65,.99,.04,.57,.81,.56);
    mass(cream,.73,1.16,.1,.51,.63,.53);
    for(const s of [-1,1]){
      mass(cream,1.04,.27,s*.29,.61,.19,.19);
      mass(ivory,1.49,.22,s*.29,.22,.14,.18);
      mass(stone,.82+.28*s,1.59,.23,.14,.17,.13);
      mass(iron,.92+.15*s,1.3,.57,.052,.044,.036);
      mass(stone,.76+.31*s,.92,.4,.19,.36,.19);
    }
    for(let i=0;i<5;i++){
      const a=i*PI/4;
      mass(stone,.66+.44*cos(a),1.24+.38*sin(a),.3,.159,.219,.156);
    }
    mass(ivory,.99,1.13,.58,.23,.18,.16);
    mass(granite,1.02,1.21,.71,.096,.06,.042);
    mass(stone,-.69,.2,.48,.66,.11,.11);
  }

  const radius=5.58,spring=.68,crown=7.56;
  function vault(b){
    const p=(a,r,z)=>[cos(a)*r,spring+r*sin(a),z];
    // Separate bands of wedge stones enclose a real vault. The dark return
    // leads to the back wall, behind the free-standing portico.
    for(let i=0;i<36;i++){
      const a=i*PI/36,c=(i+1)*PI/36,mid=(a+c)*.5;
      const left=p(a,radius,1.37),right=p(c,radius,1.37);
      b.panel(mortar,[left,right,[right[0],crown,1.37],[left[0],crown,1.37]],[0,0,1]);
      b.panel(i%2?0x69342f:0x743c32,[left,right,p(c,radius,-2.16),p(a,radius,-2.16)],
        [-cos(mid),-sin(mid),0]);
      for(const [r,w,d,tint] of [[radius,.27,1.56,i%2?iron:slate],
        [radius+.3,.51,1.48,i%3?brick:0x99422d],[radius+.83,.24,1.52,i%3?granite:sand]]){
        const t=a+.002,u=c-.002;
        b.panel(tint,[p(t,r,d),p(u,r,d),p(u,r+w,d),p(t,r+w,d)],[0,0,1]);
        b.panel(shade,[p(t,r,d),p(u,r,d),p(u,r,1.36),p(t,r,1.36)],[-cos(mid),-sin(mid),0]);
        b.panel(granite,[p(t,r+w,d),p(u,r+w,d),p(u,r+w,1.36),p(t,r+w,1.36)],[cos(mid),sin(mid),0]);
      }
    }
    b.trim(0x482f2e,0,3.92,-2.26,14.18,7.28,.21);
    for(const s of [-1,1])b.trim(granite,s*6.37,.346,.13,1.66,.692,2.81);
    for(let k=0;k<4;k++){
      const depth=4.88-k*.31;
      b.trim(k%2?stone:granite,0,.085+k*.17,-2.32+depth/2,13.69-k*.6,.17,depth);
    }
    for(const x of [-3.88,-1.295,1.295,3.88])column(b,x,.99,.68,2.95,.32,14);
    b.trim(cream,0,3.68,.74,8.75,.21,1.29);
    b.trim(0xaa8e70,0,3.96,.68,8.61,.39,1.07);
    b.trim(ivory,0,4.21,.74,8.49,.14,1.42);
    for(const x of [-2.59,0,2.59]){
      const f=facade(b,0,-2.14,x);
      f.arch(shade,0,.68,2.45,3.91,.067);
      f.arch(0x211c23,0,.68,2.22,3.73,.11);
      for(let i=-3;i<=3;i++)f.strip(0x624137,i*.27,.73,.053,3.05,.15);
    }
    b.trim(granite,0,7.5,-.4,14.61,.21,3.71);
    b.trim(0x637939,0,7.637,-.61,14.54,.096,3.18);
  }

  // Cut back the shoulders so the columns are visible from the running lane.
  // Uneven masonry follows the arch, with a second layer of brick and rubble.
  const setback=x=>1.37-Math.max(0,Math.abs(x)-5.58)*.287;
  function masonry(b){
    const stones=[0xb49980,0xcdb494,0x94877c,0xa68772,0xc8bfa9,0x948079];
    const inside=y=>sqrt(Math.max(0,6.65**2-Math.max(0,y-spring)**2));
    for(const s of [-1,1]){
      for(let i=0;i<14;i++){
        const y=.54*i,h=.54,x=13.87-i*.476;
        const l=inside(y),u=inside(y+h);
        const point=(v,t,d=0)=>[s*v,t,setback(v)+d];
        b.panel(mortar,[point(l,y),point(x,y),point(x,y+h),point(u,y+h)],[s*.28,0,1]);
        const end=-2.38;
        b.panel(granite,[point(x,y),point(x,y+h),[s*x,y+h,end],[s*x,y,end]],[s,0,0]);
        b.panel(i%2?granite:stone,[point(x,y+h),point(x-.49,y+h),
          [s*(x-.49),y+h,end],[s*x,y+h,end]],[0,1,0]);
        let start=l+.031;
        for(let k=0;start<x-.18;k++){
          const t=i*13+k*7+s,stop=Math.min(x-.011,start+.82+.41*(1+sin(t*3)));
          const d=.105+.058*sin(t);
          const bevel=Math.min(.105+.073*sin(2*t),(stop-start)*.24);
          const a=point(start,y+.027,d),c=point(stop,y+.039,d);
          const p=point(stop-bevel,y+.51,d+.045),q=point(start+bevel,y+.48+.023*cos(t),d+.04);
          if(i%4===2||t%9===0){
            for(let j=0;j<3;j++){
              const v=y+.18*j,split=start+(stop-start)*(j%2?.655:.34);
              for(const [x0,x1] of [[start,split-.023],[split,stop]]){
                b.panel(j===1?0x9c4635:brick,[point(x0,v+.016,d),point(x1,v+.016,d),
                  point(x1,v+.166,d+.023),point(x0,v+.166,d+.023)],[s*.27,0,1]);
              }
            }
          }else{
            const m=point((start+stop)/2,y+.253+.085*sin(t),d+.067);
            const tint=stones[Math.abs(t)%stones.length];
            b.panel(tint,[a,c,m],[s*.27,0,1]);
            b.panel(tint,[c,p,m],[s*.27,0,1]);
            b.panel(tint,[p,q,m],[s*.27,0,1]);
            b.panel(tint,[q,a,m],[s*.27,0,1]);
          }
          b.panel(granite,[p,q,point(start,y+.46,-.02),point(stop,y+.48,-.02)],[0,1,0]);
          b.panel(mortar,[c,p,point(stop,y+.5,-.02),point(stop,y+.045,-.02)],[s,0,0]);
          start=stop+.036;
        }
      }
      lion(b,s);
    }
  }

  function grottoRelief(b){
    // Narrow flutes and the darker brick courses inside the recess.
    for(const x of [-3.88,-1.295,1.295,3.88])for(let i=-3;i<=3;i++){
      const a=i*PI/7;
      const p=(u,y,r)=>[x+r*sin(a+u),y,.99+r*cos(a+u)];
      b.panel(0xdbc2a2,[p(-.066,1.08,.32),p(.066,1.08,.32),
        p(.066,3.31,.27),p(-.066,3.31,.27)],[sin(a),0,cos(a)]);
    }
    const f=facade(b,0,1.22);
    for(let i=-6;i<=6;i++){
      const x=i*.646;
      if(i%2===0){
        f.strip(cream,x,3.79,.272,.348,.03);
        for(const u of [-.08,0,.08])f.strip(sand,x+u,3.82,.036,.3,.053);
      }else{
        f.face(cream,[[x-.21,4.08],[x+.21,4.08],[x+.17,3.9],[x,3.8],[x-.17,3.9]],.046);
      }
    }
    const crest=facade(b,0,1.57);
    crest.face(stone,[[-.55,7.44],[.55,7.44],[.31,6.12],[-.31,6.12]],.04);
    crest.face(sand,[[-.32,7.1],[.32,7.1],[.23,6.6],[0,6.45],[-.23,6.6]],.07);
    for(const s of [-1,1]){
      crest.strip(iron,s*.147,6.88,.076,.065,.09);
      for(let j=0;j<3;j++)
        b.trim(stone,s*(6.21+j*.04),.115+j*.21,1.61,.91,.17,.13);
    }
    // A continuous low iron railing along the upper platform and stairways.
    for(const y of [7.95,8.35])b.trim(iron,0,y,1.31,14.64,.064,.069);
    for(let i=-19;i<=19;i++){
      const x=i*.38;
      f.strip(iron,x,7.57,i%4?.047:.079,.82,.127);
      if(i%4===0)f.strip(sand,x,8.35,.098,.115,.129);
    }
    for(const s of [-1,1]){
      // Reused circular stone fragments interspersed with the courses.
      for(const [x,y,r] of (s>0?[[7.61,1.81,.49],[8.79,4.76,.39],[5.23,6.21,.28]]:
        [[6.37,4.22,.42],[10.88,1.02,.37],[8.95,2.4,.29]])){
        const face=facade(b,s*.28,0,s*x,setback(x)+.247);
        const disk=(rad,tint,d)=>face.face(tint,Array.from({length:10},(_,i)=>
          [rad*cos(i*PI/5),y+rad*sin(i*PI/5)]),d);
        disk(r,granite,.06);
        disk(.85*r,0xc0ad98,.102);
        disk(.56*r,mortar,.121);
        disk(.32*r,granite,.124);
      }
      for(let k=0;k<14;k++){
        const x=13.87-k*.476,z=setback(x),y=(k+1)*.54;
        b.trim(iron,s*(x-.3),y+.403,z-.23,.074,.83,.082);
        const a=[s*(x+.03),y+.47,z-.31],c=[s*(x-.46),y+1.025,z-.17];
        b.panel(iron,[a,c,[c[0],c[1]+.103,c[2]],[a[0],a[1]+.103,a[2]]],[s*.28,0,1]);
      }
    }
  }
  LM.grotto=monument(b=>{vault(b);masonry(b);},grottoRelief);

  // The long sides face ±Z. Runners see the short gabled end first.
  const roof=0x506969,seam=0x72908a,glass=0x273b4d,wood=0x614033;
  const halfLength=15.73,halfDepth=4.96;

  function fanlight(f,x,y,r,details){
    const p=(a,d)=>[x+cos(a)*d,y+sin(a)*d];
    if(!details){
      const cover=Array.from({length:13},(_,i)=>p(i*PI/12,r));
      f.face(glass,cover,.081);
      for(let i=0;i<12;i++){
        const a=i*PI/12,c=a+PI/12;
        f.face(cream,[p(a,r),p(c,r),p(c,r+.098),p(a,r+.098)],.094);
      }
      f.strip(stone,x,y-.083,2*r+.33,.09,.091);
      return;
    }
    for(let i=0;i<12;i++){
      const a=i*PI/12,c=a+PI/12;
      f.face(wood,[p(a,r*.51),p(c,r*.51),p(c,r*.56),p(a,r*.56)],.103);
      if(i%2!==0)continue;
      f.face(sand,[p(a-.105,.15),p(a+.105,.15),p(a+.025,r),p(a-.025,r)],.111);
    }
    f.strip(ivory,x,y+r-.044,.132,.179,.124);
    f.strip(wood,x,y,2*r,.052,.11);
  }

  function entrance(f,x,y,w,details){
    if(!details){
      f.strip(stone,x,.32,w+.19,y-.32,.024);
      f.strip(wood,x,.32,w,y-.32,.052);
      for(const s of [-1,1])f.strip(0x263346,x+s*w*.235,.48,w*.405,y-.63,.078);
    }else{
      f.strip(sand,x,y-.48,w,.043,.115);
      for(const s of [-1,1]){
        f.strip(wood,x+s*w*.24,.44,.048,y-.93,.092);
        f.strip(0xe4b95b,x+s*.068,.99,.043,.27,.112);
      }
    }
  }

  function facades(b,detail){
    for(let i=0;i<4;i++){
      const end=i%2!==0,dir=PI*i/2,along=end?halfLength:halfDepth;
      const f=facade(b,dir,along),count=end?3:7,step=end?1.31:2.045;
      for(let j=-count;j<=count;j++){
        const x=j*step,door=Math.abs(j)<=1;
        const r=end?.507:.763,y=end?3.5:3.26;
        fanlight(f,x,y,r,detail);
        if(door){
          entrance(f,x,y,r*1.84,detail);
          if(detail){
            const v=y+r+.16;
            for(const sign of [-1,1]){
              const u=x+sign*.22;
              f.face(cream,[[x,v],[u,v+.25],[u+sign*.22,v+.3],[u,v+.03]],.129);
            }
            f.face(stone,[[x-.12,v+.21],[x+.12,v+.21],[x+.09,v+.055],[x,v-.016],[x-.09,v+.055]],.144);
          }
        }else if(!detail){
          f.strip(0xc49357,x,1.15,r*1.82,y-1.42,.022);
          f.strip(0xf0c678,x,1.21,r*1.69,y-1.56,.04);
          f.strip(stone,x,1.07,r*1.91,.107,.079);
          f.strip(slate,x,.55,r*1.15,.22,.07);
        }else{
          for(const k of [-1,0,1])f.strip(iron,x+k*.166,.54,.04,.235,.093);
          f.strip(sand,x,.77,r*1.43,.052,.096);
          for(const s of [-1,1]){
            f.strip(stone,x+s*r*.82,1.22,.056,y-1.6,.062);
            f.strip(0xd19b56,x+s*r*.72,1.29,.041,y-1.73,.062);
          }
          f.strip(stone,x,y-.415,1.69*r,.046,.069);
          f.strip(0xd19b56,x,1.29,1.48*r,.057,.058);
        }
      }
      if(detail){
        // A shaded return below the cornice and paired bands on each shaft.
        f.strip(0x98603f,0,4.49,end?9.88:31.46,.138,.022);
        if(i!==2)for(let j=-count-1;j<=count;j++){
          const x=(j+.5)*step;
          for(const dx of [-.066,.066])f.strip(0xc9ae8c,x,1.03,.026,3.21,end?.265:.316);
        }
        const n=end?14:44;
        for(let j=-n;j<=n;j++)f.strip(ivory,j*.351,5.047,.149,.113,.265);
        continue;
      }
      for(let j=-count-1;j<=count;j++){
        const u=(j+.5)*step;
        if(i===2){
          f.strip(cream,u,.47,.29,4.32,.081);
          continue;
        }
        const x=end?sin(dir)*(along+.153):u;
        const z=end?-sin(dir)*u:along+.16;
        column(b,x,z,.49,4.17,end?.155:.214,8);
      }
      f.strip(cream,0,4.66,end?9.88:31.58,.135,.337);
      f.strip(sand,0,4.81,end?9.98:31.64,.073,.279);
      f.strip(stone,0,4.91,end?10.04:31.73,.131,.295);
    }
  }

  function roofline(b){
    const span=16.29,d=5.45,base=5.37,top=7.49;
    for(const s of [-1,1]){
      const e=s*d;
      b.panel(roof,[[-span,base,e],[span,base,e],[span,top,0],[-span,top,0]],[0,1,s]);
      for(let j=-18;j<=18;j++){
        const x=j*.886;
        b.panel(seam,[[x,base+.014,e],[x+.041,base+.014,e],[x+.041,top+.015,0],
          [x,top+.015,0]],[0,1,s]);
      }
      const f=facade(b,s*PI/2,span-.065);
      f.face(ochre,[[-d,base],[d,base],[0,top]],.012);
      for(const side of [-1,1]){
        const end=side*d;
        f.face(ivory,[[0,top-.162],[end,base-.17],[end,base],[0,top]],.082);
        f.face(sand,[[0,top-.219],[end,base-.22],[end,base-.164],[0,top-.162]],.09);
      }
      // A recessed circular opening set in the centre of the pediment.
      for(const [r,color,offset] of [[.422,stone,.043],[.337,ivory,.062],[.273,slate,.084]]){
        f.face(color,Array.from({length:18},(_,k)=>[cos(k*PI/9)*r,6.21+sin(k*PI/9)*r]),offset);
      }
      for(let k=-2;k<=2;k++)f.strip(sand,0,6.192+k*.081,.48,.026,.097);
      // Mouldings and garlands pick out the entrance in the long view.
      for(const wing of [-1,1]){
        for(let i=0;i<9;i++){
          const x=.66+i*.304,dy=.157*sin(i*PI/8);
          f.face(cream,[[wing*x,6.12-dy],[wing*(x+.146),6.2-dy],
            [wing*(x+.293),6.12-dy],[wing*(x+.146),6.036-dy]],.103);
        }
      }
      for(let j=-3;j<=3;j++){
        const x=j*4.09;
        const port=facade(b,s===1?0:PI,3.8,x);
        port.face(cream,[[-.56,6],[.56,6],[.56,6.43],[0,6.73],[-.56,6.43]],.014);
        port.strip(slate,0,6.081,.68,.306,.042);
        port.strip(stone,0,6.08,.054,.32,.052);
        for(const slope of [-1,1])port.face(seam,[[0,6.7],[slope*.62,6.38],
          [slope*.62,6.47],[0,6.79]],.074);
        for(const k of [-1,1]){
          const a=[x+.56*k,6.01,3.8*s],c=[x+.56*k,6.46,3.8*s],p=[x+.56*k,6.46,2.61*s];
          b.panel(sand,[a,c,p],[k,0,0]);
          b.panel(roof,[c,p,[x,6.756,1.84*s],[x,6.756,3.8*s]],[k,1,0]);
        }
      }
    }
    b.trim(seam,0,top,0,32.66,.102,.136);
  }

  function manege(b){
    b.trim(ochre,0,2.7,0,2*halfLength,5.04,2*halfDepth);
    for(const [y,h,w,d,color] of [[.083,.166,33.42,11.44,granite],
      [.246,.163,33.12,11.18,0xb6aba0],[.382,.109,32.71,10.96,stone],
      [.468,.071,32.41,10.82,sand],[5.18,.122,32.47,10.72,stone],
      [5.291,.121,32.63,10.85,ivory],[5.365,.044,32.74,10.96,roof]]){
      b.trim(color,0,y,0,w,h,d);
    }
    facades(b,false);
    roofline(b);
  }
  LM.manege=monument(manege,b=>facades(b,true));
})();
