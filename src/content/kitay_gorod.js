// A compressed section of the fortifications and two distinct church
// silhouettes. These are scenery, not extra discoveries in the guide.
(() => {
  const {PI,sin,cos}=Math;
  const {monument,facade,drum,archway}=SquareArchitecture;
  const {cupola,crest}=CathedralArchitecture;
  const brick=0xab392b,clay=0xc25036,rust=0x822b23,shade=0x622930,
    ash=0xaa8569,stone=0xe1c6a2,white=0xffeed3,ink=0x262739,
    fir=0x155950,copper=0x338574,jade=0x4baf84,brass=0xc48425,gold=0xffc64a,
    cobalt=0x1b468b,blue=0x3075bb,slate=0x385c79,sky=0x7dbad3;

  function slit(f,u,y,w,h){
    f.strip(shade,u,y-.09,w+.24,h+.17,.03);
    f.strip(ink,u,y,w,h,.051);
    f.strip(stone,u,y-.12,w+.31,.08,.063);
  }

  // The two wall runs stop at the gate piers. Keep the centre clear all
  // the way through the model, including the foundations and mouldings.
  function curtain(b,l,r,detail){
    const x=(l+r)/2,w=r-l,n=Math.round(w/1.82),step=w/n;
    const f=facade(b,0,1.19,x);
    if(detail){
      for(let j=0;j<20;j++){
        const y=.93+.26*j;
        f.strip(0x91352a,0,y,w,.029,.008);
        for(let k=0;k<Math.floor(w/1.24);k++){
          const u=-w*.5+(k+(j%2?.28:.78))*1.24;
          f.strip(0x91352a,u,y,.024,.26,.011);
          if((k*3+j)%7===0)f.strip(0xb64531,u+.27,y+.035,.48,.19,.014);
        }
      }
      return;
    }
    b.trim(brick,x,3.54,0,w,7.08,2.38);
    for(const [y,h,d,c] of [[.23,.46,2.79,ash],[.62,.32,2.6,stone],
      [6.32,.17,2.54,rust],[6.79,.4,2.92,clay],[7.12,.29,3.04,rust]]){
      b.trim(c,x,y,0,w,h,d);
    }
    for(let i=0;i<n;i++){
      const u=(i+.5)*step-w/2;
      if(i%2===0)slit(f,u,3.42,.24,1.19);
      b.trim(brick,u+x,7.99,.92,step*.78,1.52,1.17);
      b.trim(clay,u+x,8.77,.92,step*.83,.18,1.29);
      b.plate(ink,u+x,7.99,1.53,.145,.74);
      for(const s of [-1,1]){
        const v=u+s*step*.25;
        f.arch(shade,v,5.75,step*.44,.87,.084);
        b.trim(clay,v+x,6.12,1.32,.19,.75,.32);
      }
    }
  }

  function cornerTower(b){
    const x=-12.05,n=16;
    drum(b,x,0,n,[[0,3.93],[.44,3.93,ash],[.84,3.78,stone],[1.08,3.61,clay],
      [8.76,3.45,brick],[8.93,3.58,rust],[9.63,3.88,clay],[9.89,3.95,brick],
      [10.04,3.96,stone],[11.68,3.86,brick],[11.86,4.04,clay],[12.02,4.19,rust],
      [12.26,4.46,fir],[12.55,3.99,copper],[16.77,.24,fir,copper],
      [17.02,.16,brass],[17.86,.057,gold]]);
    for(let i=0;i<n;i++){
      const a=i*PI/8;
      if(i%2===0)slit(facade(b,a,3.51,x),0,4.68,.29,1.21);
      const f=facade(b,a,3.86,x);
      f.arch(shade,0,10.32,.69,1.11,.02);
      f.strip(ink,0,10.34,.32,.82,.039);
      f.strip(stone,0,10.27,.77,.1,.049);
      const corbel=facade(b,a,3.51,x);
      for(const s of [-1,1]){
        const u=.42*s;
        corbel.face(rust,[[u-.09,8.4],[u+.09,8.4],[u+.22,9.24],[u-.22,9.24]],.12);
      }
    }
  }

  function gate(b){
    curtain(b,-16.31,-3.84,false);
    curtain(b,7.84,16.31,false);
    cornerTower(b);
    const x=2;
    archway(b,0,x,0,0,5.6,7.94,3.2,brick,brick,shade);
    for(const s of [-1,1]){
      const u=x+s*4.32;
      b.trim(brick,u,5.41,0,3.04,10.82,3.2);
      for(const [y,h,d,c] of [[.32,.64,3.58,ash],[.77,.26,3.45,stone],
        [4.96,.28,3.53,stone],[8.15,.21,3.44,rust],[10.61,.37,3.71,stone]]){
        b.trim(c,u,y,0,3.04,h,d);
      }
      for(const k of [-1,1]){
        b.trim(clay,u+k*1.23,5.73,1.73,.39,9.47,.38);
        b.trim(stone,u+k*1.23,5.01,1.82,.52,.33,.41);
      }
      const face=facade(b,0,1.62,u);
      slit(face,0,2.29,.34,1.47);
      face.arch(stone,0,6.12,1.58,2.01,.04);
      face.arch(shade,0,6.15,1.18,1.77,.081);
      face.arch(ink,0,6.19,.67,1.39,.12);
      const end=facade(b,s*PI/2,s*u+1.52);
      for(let j=-1;j<=1;j++){
        slit(end,.95*j,2.17,.23,1.38);
        slit(end,.95*j,6.19,.32,1.62);
      }
      drum(b,u,0,8,[[10.75,1.89],[11.06,1.91,rust],[12.78,1.61,brick],
        [12.95,1.77,stone],[13.17,1.99,copper],[16.31,.16,fir,jade],
        [16.56,.19,brass],[17.24,.043,gold]]);
      for(let j=0;j<8;j++)slit(facade(b,j*PI/4,1.71,u),0,11.44,.22,.93);
    }
    b.trim(brick,x,9.55,0,5.61,3.23,3.2);
    b.trim(stone,x,11.04,0,6.12,.49,4.14);
    b.trim(clay,x,11.68,0,5.86,.89,4.73);
    b.trim(rust,x,12.15,0,6.25,.25,5.51);
    drum(b,x,0,4,[[12.23,4.59],[12.52,4.73,copper],[13.02,3.63,fir],
      [18.26,.19,fir,jade],[18.54,.21,brass],[19.71,.045,gold]]);
    for(const angle of [0,PI]){
      const f=facade(b,angle,1.61,x);
      for(let i=0;i<8;i++){
        const point=(k,r)=>[r*cos(k*PI/8),4.89+r*sin(k*PI/8)];
        f.face(i%2?stone:white,[point(i,2.8),point(i,3.19),
          point(i+1,3.19),point(i+1,2.8)],.068);
      }
      for(const s of [-1,1])f.strip(stone,2.99*s,.77,.38,4.13,.061);
      for(let i=-1;i<=1;i++){
        const u=i*1.76;
        f.arch(stone,u,8.49,1.46,2.18,.032);
        f.arch(shade,u,8.55,1.16,1.92,.058);
        f.arch(ink,u,8.58,.74,1.66,.08);
        f.strip(clay,u,8.58,.11,1.26,.101);
      }
    }
  }
  LM.kgwall=monument(gate,b=>{
    curtain(b,-16.31,-3.84,true);
    curtain(b,7.84,16.31,true);
    for(let i=0;i<16;i++){
      const f=facade(b,i*PI/8,0,-12.05);
      for(let j=0;j<26;j++){
        const y=1.19+j*.285,r=(3.61-.16*(y-1.08)/7.68)*cos(PI/16);
        f.strip(0x953226,0,y,r*.396,.026,r+.007);
        f.strip(0x953226,j%2?.31:-.31,y,.028,.285,r+.009);
      }
    }
    for(let j=-5;j<=5;j++){
      const x=2+j*.48;
      b.face(stone,2.39,[[x-.19,11.74],[x,11.49],[x+.19,11.74],[x,11.99]]);
    }
    for(const s of [-1,1]){
      for(let j=0;j<6;j++){
        const y=1.28+j*.61;
        b.trim(rust,2+s*2.8,y,0,.07,.07,3.17);
      }
    }
  });

  // Both churches use the same masonry vocabulary. Keep the principal
  // openings and rooflines in the silhouette mesh even on low quality.
  function windowBay(f,u,y,w,h,red,detail){
    const edge=red?white:stone,accent=red?copper:blue;
    if(detail){
      f.strip(sky,u,y+.21,w*.065,h*.69,.144);
      f.strip(sky,u,y+h*.54,w*.55,.077,.148);
      f.face(gold,[[u-.13,y+h+.22],[u,y+h+.09],[u+.13,y+h+.22],[u,y+h+.35]],.153);
      return;
    }
    f.arch(edge,u,y,w,h,.031,true);
    f.arch(red?rust:slate,u,y+.11,w*.74,h-.37,.07);
    f.arch(ink,u,y+.18,w*.53,h-.61,.107);
    crest(f,u,y+h-.23,w*1.17,.77,.111,edge,accent);
    f.strip(edge,u,y-.12,w*1.14,.21,.128);
  }

  function hall(b,x,z,w,d,h,red,detail){
    const paint=red?brick:white,edge=red?white:stone,roof=red?fir:cobalt;
    if(!detail){
      b.trim(paint,x,h/2,z,w,h,d);
      for(const [y,height,out,color] of [[.33,.66,.54,ash],[.78,.23,.61,stone],
        [3.6,.35,.46,edge],[3.92,.17,.57,roof],[h-.53,.19,.41,edge],
        [h-.19,.28,.66,edge],[h+.07,.25,.78,roof]]){
        b.trim(color,x,y,z,w+out,height,d+out);
      }
    }
    for(let i=0;i<4;i++){
      const side=i%2,span=side?d:w,count=side?3:5;
      const f=facade(b,i*PI/2,(side?w:d)/2,x,z,6);
      const pitch=(span-1.6)/count;
      for(let j=0;j<count;j++){
        const u=(j-(count-1)/2)*pitch;
        windowBay(f,u,5.21,1.43,3.18,red,detail);
        if(detail){
          f.strip(red?stone:blue,u,h-1.23,pitch*.88,.37,.056);
          f.strip(red?copper:white,u,h-1.17,pitch*.66,.23,.087);
        }else{
          f.arch(red?rust:stone,u,1.18,pitch*.84,2.1,.035);
          f.arch(paint,u,1.22,pitch*.66,1.89,.051);
          f.arch(ink,u,1.64,.69,1.06,.07);
          crest(f,u,h-.04,pitch*1.04,1.52,.41,edge,red?clay:white);
        }
      }
      if(!detail)for(const s of [-1,1]){
        for(const v of [.26,.68]){
          const u=s*(span/2-v);
          f.strip(edge,u,.9,.29,h-1.4,.15);
          f.strip(white,u,4.36,.41,.32,.172);
          f.strip(white,u,h-1.41,.4,.37,.172);
        }
      }
    }
  }

  function porch(b,x,z,red,detail){
    const color=red?brick:white,edge=red?white:stone;
    const f=facade(b,0,1.29,x,z,8);
    if(detail){
      for(const s of [-1,1])for(let i=0;i<4;i++){
        f.strip(0x743f28,s*.47,1.31+i*.66,.75,.53,.14);
        f.strip(gold,s*1.7,1.57+i*.77,.29,.21,.19);
      }
      f.strip(brass,0,1.18,.081,2.94,.18);
      return;
    }
    b.trim(color,x,2.69,z,4.29,5.38,2.58);
    for(let i=0;i<4;i++)b.trim(i%2?stone:ash,x,.14+.28*i,z+1.86-i*.31,4.6-.24*i,.28,1.05);
    f.arch(edge,0,1.06,3.03,4.02,.051,true);
    f.arch(ink,0,1.1,2.55,3.57,.087);
    f.arch(0x502e29,0,1.12,2.1,3.25,.12);
    for(const s of [-1,1])b.trim(edge,x+s*1.7,2.76,z+1.31,.41,3.43,.25);
    b.trim(edge,x,5.17,z,4.66,.35,2.9);
    drum(b,x,z,4,[[5.32,3.37],[5.53,3.43,red?copper:blue],[7.38,.26,red?fir:cobalt,brass]]);
    crest(f,0,5.28,3.86,1.86,1.18,edge,red?brick:white);
    crest(f,0,5.31,2.55,1.31,1.25,red?white:stone,red?copper:blue);
  }

  function tent(b,x,z,y,r,h,red){
    const roof=red?fir:cobalt;
    drum(b,x,z,8,[[y,r],[y+.21,r*1.04,red?copper:blue],
      [y+h-.74,.54,roof,red?jade:sky],[y+h-.49,.47,brass],
      [y+h,.47,white],[y+h+.12,.55,gold]]);
    cupola(b,x,z,y+h+.08,.71,1.39,[brass,gold],.41);
  }

  function belfry(b,x,z,h,red){
    const paint=red?brick:white,edge=red?white:stone;
    b.trim(paint,x,h/2,z,4,h,4);
    for(const y of [.24,.76,4.02,h-.62,h-.16,h+4.05]){
      b.trim(y<.4?ash:edge,x,y,z,4.4,.38,4.4);
    }
    for(let i=0;i<4;i++){
      const a=i*PI/2,f=facade(b,a,2,x,z,6);
      windowBay(f,0,red?4.04:h-4.92,1.49,red?2.54:3.01,red,false);
      f.arch(red?rust:stone,0,.98,2.48,2.68,.041);
      f.arch(ink,0,1.01,1.71,2.31,.07);
      for(const s of [-1,1])f.strip(edge,s*1.64,.93,.34,h-1.6,.098);
      archway(b,a,x+sin(a)*1.69,z+cos(a)*1.69,h,2.76,3.96,.62,paint,edge,ash);
      b.trim(edge,x+sin(a+PI/4)*2.39,h+1.98,z+cos(a+PI/4)*2.39,.62,3.96,.62);
    }
    drum(b,x,z,12,[[h+.71,.13],[h+.99,.18,brass],[h+1.04,1.04,ink],
      [h+1.22,1.04,gold],[h+1.38,.84,brass],[h+2.52,.53,0x985818,brass],
      [h+2.74,.23,brass],[h+4,.12,ink]]);
    tent(b,x,z,h+4.21,2.67,4.89,red);
  }

  function putinki(b,detail=false){
    hall(b,-2,-1,13.2,8.48,10.36,false,detail);
    porch(b,-2,4.24,false,detail);
    if(detail)return;
    b.trim(white,5.12,2.21,-.71,2,4.42,3.6);
    b.trim(cobalt,5.12,4.56,-.71,2.13,.28,4.08);
    belfry(b,7.77,-.71,10.04,false);
    for(let i=-1;i<=1;i++){
      const x=-2+4.34*i,z=-.94;
      drum(b,x,z,8,[[10.49,2.34],[11.17,2.34,white],[11.52,2.13,stone],
        [13.52,2.07,white],[13.74,2.26,stone]]);
      for(let j=0;j<8;j++){
        const f=facade(b,j*PI/4,1.98,x,z,5);
        f.arch(stone,0,11.67,.88,1.67,.024);
        f.arch(slate,0,11.72,.49,1.39,.068);
        crest(f,0,13.34,1.68,1.11,.25,white,blue);
      }
      tent(b,x,z,13.72,2.15,i?5.06:5.86,false);
    }
  }

  function nikitniki(b,detail=false){
    hall(b,1.67,-1,12.41,8.81,10.27,true,detail);
    porch(b,1.67,4.38,true,detail);
    if(detail)return;
    belfry(b,-7.46,.42,8.21,true);
    b.trim(brick,-4.82,2.1,.42,1.8,4.2,3.31);
    b.trim(fir,-4.82,4.25,.42,2,.25,3.55);
    for(let k=0;k<2;k++){
      const y=10.4+k*1.05,w=10.71-2.1*k,d=7.31-1.8*k;
      b.trim(k?rust:brick,1.67,y+.57,-1,w,1.17,d);
      b.trim(copper,1.67,y+1.12,-1,w+.23,.19,d+.25);
      for(let j=0;j<4;j++){
        const f=facade(b,j*PI/2,(j%2?w:d)/2,1.67,-1);
        const count=(j%2?3:5)-k,pitch=(j%2?d:w)/count;
        for(let l=0;l<count;l++)crest(f,(l-(count-1)/2)*pitch,y+.79,pitch,1.51,.19,white,brick);
      }
    }
    for(const [dx,dz] of [[0,0],[-3.72,-2.36],[3.72,-2.36],[-3.72,2.36],[3.72,2.36]]){
      const x=1.67+dx,z=dz-1,main=dx===0,r=main?1.99:1.36,top=main?17.15:14.94;
      drum(b,x,z,12,[[11.55,r],[top-.47,r,white],[top-.31,r*1.09,stone],
        [top-.12,r*1.08,copper],[top,r*.97,gold]]);
      for(let j=0;j<12;j++){
        const f=facade(b,j*PI/6,r*.967,x,z,5);
        f.arch(stone,0,top-2.47,r*.48,1.89,.025);
        f.arch(ink,0,top-2.41,r*.29,1.64,.056);
      }
      cupola(b,x,z,top-.04,main?2.54:1.71,main?4.02:2.99,main?[brass,gold,0xffdb71]:[fir,copper,jade],.64);
    }
  }
  LM.church=monument(putinki,b=>putinki(b,true));
  LM.church2=monument(nikitniki,b=>nikitniki(b,true));
})();
