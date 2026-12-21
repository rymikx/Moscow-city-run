// Cathedral of Christ the Saviour. Dimensions are compressed for a view
// from the opposite bank. The medallions are original geometric rosettes.
(() => {
  const {monument,drum,facade}=SquareArchitecture;
  const {PI,cos,sin}=Math;
  const chalk=0xfff4df,ivory=0xe8ddcb,ash=0xb6a99b,shade=0x837576,
    granite=0x865c52,slate=0x4a5868,ink=0x212d40,glass=0x527795,
    oak=0x472828,bronze=0xa66736,gold=0xdf8c1d,shine=0xffcc4e;

  function dome(b,x,z,y,r,h,main){
    const sides=main?24:12;
    const profile=[[0,.98],[.12,1],[.29,.962],[.49,.851],[.66,.68],
      [.81,.475],[.91,.273],[1,.124]];
    // Golden ribs over a helmet profile. The smaller belfries have no lantern.
    drum(b,x,z,sides,profile.map(([t,w],i)=>[y+h*t,w*r,i<2?bronze:gold,shine]));
    const top=y+h,k=main?1:.52;
    if(main){
      drum(b,x,z,10,[[top-.05,.82],[top+.25,.88,gold],[top+1.01,.65,bronze,shine],
        [top+1.12,.81,gold],[top+1.49,.51,shine],[top+1.77,.17,gold]]);
    }
    const foot=main?top+1.71:top;
    drum(b,x,z,8,[[foot-.06,.33*k],[foot+.31*k,.22*k,shine],[foot+.43*k,.11*k,bronze],
      [foot+3.11*k,.083*k,gold]]);
    for(const a of [0,PI/2,PI,3*PI/2]){
      const f=facade(b,a,.087*k,x,z);
      f.strip(gold,0,foot+2.04*k,1.88*k,.211*k,0);
      f.strip(shine,0,foot+2.69*k,1.04*k,.147*k,0);
      f.face(gold,[[-.59,.922],[.59,1.276],[.59,1.467],[-.59,1.113]].map(([u,v])=>[u*k,foot+v*k]),0);
    }
  }

  function drumWindows(b,x,z,y,r,h,n,main){
    drum(b,x,z,n,[[y,r*1.05],[y+.36,r*1.05,ash],[y+.56,r,ivory],
      [y+h-.55,r,ivory],[y+h-.31,r*1.07,chalk],[y+h,r*1.056,slate]]);
    for(let j=0;j<n;j++){
      const a=j*PI*2/n,w=2*r*sin(PI/n);
      const f=facade(b,a,r*cos(PI/n),x,z,6);
      f.arch(ash,0,y+.51,w*.89,h-1.15,.032);
      f.arch(ink,0,y+.6,w*.665,h-1.42,.066);
      f.strip(main?glass:bronze,0,y+.77,w*.18,h-2.23,.093);
      f.strip(chalk,w*.455,y+.35,w*.17,h-.86,.116);
      if(main){
        f.strip(chalk,0,y+2.95,w*.68,.092,.101);
        f.strip(chalk,0,y+1.33,w*.68,.092,.101);
      }
    }
  }

  function crowns(b){
    drum(b,0,0,8,[[13.91,6.97],[16.52,6.97,ash],[16.91,7.12,ivory],
      [17.56,6.09,slate]]);
    for(let i=0;i<8;i++){
      const f=facade(b,i*PI/4,6.97*cos(PI/8),0,0,6);
      for(const u of [-1.74,0,1.74]){
        f.arch(chalk,u,14.21,1.68,2.23,.041);
        f.arch(shade,u,14.37,1.25,1.91,.079);
        f.arch(ivory,u,14.49,.92,1.59,.106);
      }
    }
    drumWindows(b,0,0,17.49,5.62,5.81,16,true);
    dome(b,0,0,23.3,5.91,5.95,true);
    for(const x of [-8.01,8.01])for(const z of [-8.01,8.01]){
      drum(b,x,z,8,[[13.55,2.6],[14.43,2.59,chalk],[15.03,2.09,slate]]);
      drumWindows(b,x,z,14.96,1.89,3.86,8,false);
      dome(b,x,z,18.82,2.01,2.33,false);
    }
  }

  function roundel(f,x,y,r,d,detail){
    const point=(i,w)=>[x+w*r*sin(i*PI/6),y+w*r*cos(i*PI/6)];
    if(!detail){
      for(const [color,w] of [[shade,1],[ivory,.82],[bronze,.67]]){
        f.face(color,Array.from({length:12},(_,i)=>point(i,w)),d);
        d+=.035;
      }
    }else{
      for(let i=0;i<12;i+=2)
        f.face(gold,[[x,y],point(i-.95,.183),point(i,.613),point(i+.95,.183)],d+.132);
    }
  }

  function front(b,a,detail){
    // Three arches on the projecting arm and one on each adjacent return.
    for(const j of [-2,-1,0,1,2]){
      const center=j===0,end=Math.abs(j)===2,x=end?j*4.106:j*4.63;
      const z=end?10.41:12.04,w=center?5.9:end?4.1:3.27;
      const f=facade(b,a,z,0,0,8),r=center?1.06:.73;
      if(!detail){
        f.arch(slate,x,12.39,w,center?4.96:3.41,.117,true);
        f.arch(chalk,x,12.39,w-.29,center?4.63:3.13,.156,true);
        f.arch(ash,x,12.39,w-.69,center?4.34:2.83,.188,true);
        f.arch(ivory,x,12.39,w-.95,center?4.01:2.58,.224,true);
        f.strip(chalk,x,12.25,w+.032,.27,.268);
      }
      roundel(f,x,center?13.98:13.49,r,.274,detail);
      if(center){
        if(detail){
          for(let i=-2;i<=2;i++)f.strip(bronze,i*.5,1.62,.071,3.48,.331);
          for(let i=0;i<3;i++)f.strip(bronze,0,1.88+i*1.48,2.92,.086,.347);
        }else{
          for(const [i,c] of [ash,chalk,bronze,oak].entries())
            f.arch(c,0,1.49,4.81-i*.54,5.67-i*.4,.045+i*.075);
          f.strip(gold,0,1.49,.085,3.56,.321);
        }
      }else if(!detail){
        f.strip(ash,x,1.62,w*.755,4.92,.043);
        f.strip(chalk,x,1.86,w*.68,4.42,.074);
        f.arch(bronze,x,2.33,1.69,3.49,.11);
        f.arch(ink,x,2.47,1.31,3.08,.14);
        f.strip(glass,x,2.59,.74,2.05,.164);
      }
      const count=center?3:2;
      for(let i=0;i<count;i++){
        const u=x+(i-(count-1)/2)*w*.258;
        if(!detail){
          f.arch(ash,u,7.17,w*.261,center?4.7:4.14,.045);
          f.arch(ink,u,7.42,w*.197,center?4.23:3.69,.081);
          f.strip(glass,u,7.53,w*.145,center?2.81:2.39,.108);
        }else{
          f.strip(ivory,u,7.43,.067,center?3.81:3.29,.143);
          f.strip(ash,u,8.63,w*.198,.074,.161);
        }
      }
      if(!detail){
        f.strip(chalk,x,6.55,w,.28,.14);
        f.strip(shade,x,6.83,w,.12,.14);
        f.strip(ash,x,11.99,w,.23,.135);
      }
    }
    if(detail)return;
    for(const u of [-6.08,-3.03,3.03,6.08]){
      const [x,,z]=facade(b,a,12.082).point(u,0,0);
      drum(b,x,z,6,[[1.47,.343],[2.21,.341,ash],[2.43,.263,chalk],
        [11.67,.235,chalk],[12.017,.359,ivory],[12.29,.366,chalk]]);
    }
  }

  function cathedral(b,detail=false){
    if(!detail){
      // Stepped granite podium beneath the four arms of the cross.
      b.trim(granite,0,.4,0,27.48,.8,27.48,1.11);
      b.trim(ash,0,.991,0,27.29,.391,27.29,1.09);
      b.trim(chalk,0,1.344,0,27.12,.314,27.12,1.04);
      for(let j=0;j<7;j++)
        b.trim(j===6?ivory:ash,0,(j+.5)*.214,16.025-j*.392,10.26-.19*j,.214,.43);
      b.trim(ivory,0,7.56,0,20.82,12.16,20.82);
      for(const [w,d] of [[12.47,24.08],[24.08,12.47]]){
        b.trim(ivory,0,7.11,0,w,11.25,d);
        b.trim(slate,0,12.86,0,w-.06,.26,d-.085);
      }
      b.trim(slate,0,13.785,0,20.76,.31,20.76);
      crowns(b);
    }
    for(let i=0;i<4;i++)front(b,i*PI/2,detail);
  }
  LM.cathedral=monument(cathedral,b=>cathedral(b,true));
})();
