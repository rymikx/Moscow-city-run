// The first building is seen end-on at the start and broadside in the guide.
// Reuse the museum's existing window texture for the five masonry volumes.
(() => {
  const {monument,facade,drum}=SquareArchitecture;
  const {PI}=Math;
  const red=0xb03727,scarlet=0xcf4935,clay=0x932e27,shade=0x6a2023,
    sand=0xe0b68a,cream=0xffe6c0,glass=0x232339,slate=0x627788,
    zinc=0x9cadb2,lead=0x40546a,gilt=0xffbf4f;

  function tent(b,x,z,y,r,h,major){
    drum(b,x,z,4,[[y,r],[y+.1*h,r,lead],[y+.17*h,r*1.07,zinc],
      [y+.26*h,r*.82,slate,zinc],[y+.93*h,r*.096,slate,zinc],
      [y+.96*h,r*.125,lead],[y+h,r*.06,gilt]]);
    if(!major)return;
    for(let i=0;i<4;i++){
      const a=i*PI/2,dx=Math.sin(a),dz=Math.cos(a);
      const base=y+h*.33;
      const front=facade(b,a,2.13,x,z);
      b.trim(lead,x+dx*1.72,base+.32,z+dz*1.72,1.03,.72,1.03);
      const u=x+dx*1.72,v=z+dz*1.72;
      b.shell(zinc,[[base+.66,.62,v-.62,v+.62,.06],[base+1.27,.09,v-.09,v+.09,.03]],u,1);
      front.arch(zinc,0,base,.82,.89,.13,true);
      front.arch(glass,0,base+.04,.52,.62,.16,true);
      front.strip(zinc,0,base-.03,1.16,.11,.14);
    }
    const top=y+h;
    drum(b,x,z,6,[[top-.1,.08],[top+.72,.075,gilt]]);
    // Folded wing silhouettes on the finials, visible from both axes.
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,.01,x,z);
      for(const sign of [-1,1]){
        f.face(gilt,[[0,.49],[.42,.34],[.93,1.08],[.57,.96],[0,.67]]
          .map(([u,v])=>[u*sign,top+v]),.015);
        for(let j=0;j<3;j++){
          const u=.41+.13*j;
          f.face(gilt,[[u,.62+j*.1],[u+.18,.69+j*.1],[u+.25,.13+j*.095]]
            .map(([v,h])=>[v*sign,top+h]),.025);
        }
        f.strip(gilt,sign*.15,top+.51,.15,.57,.03);
        f.strip(gilt,sign*.22,top+.99,.3,.11,.05);
      }
    }
  }

  function masonry(g){
    const block=(x,z,w,h,d)=>mesh(boxG,Square.museum(w,h),g,x,h/2,z,w,h,d,false);
    block(0,0,29.4,13.8,16.4);
    for(const x of [-12.55,12.55])for(const z of [-6.25,6.25])
      block(x,z,6.24,15.8,6.24);
  }

  function cornerTower(b,x,z){
    for(const [y,h,w,color] of [[.32,.64,6.59,clay],[.69,.13,6.78,sand],
      [7.89,.26,6.56,clay],[8.07,.15,6.69,scarlet],[15.51,.39,6.58,clay],
      [15.82,.22,6.88,scarlet],[16.02,.16,6.94,sand],[16.33,.46,6.53,red],
      [17.71,2.38,4.86,red],[18.91,.22,5.19,clay],[19.1,.18,5.46,cream]]){
      b.trim(color,x,y,z,w,h,w);
    }
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,2.43,x,z);
      for(const u of [-1.46,0,1.46]){
        f.arch(scarlet,u,16.62,1.37,2.1,.04,true);
        f.arch(shade,u,16.7,1.07,1.85,.075,true);
        f.arch(glass,u,16.89,.64,1.39,.11);
      }
    }
    tent(b,x,z,19.17,3.98,7.92,true);
    for(const dx of [-2.64,2.64])for(const dz of [-2.64,2.64]){
      const u=x+dx,v=z+dz;
      drum(b,u,v,4,[[16.52,.78],[17.71,.78,scarlet],[17.85,.87,sand]]);
      tent(b,u,v,17.81,.94,2.71,false);
    }
  }

  function entrance(b,dir,depth,width,apex){
    const f=facade(b,dir,depth);
    const across=dir===0||dir===PI;
    function frame(color,u,y,d,w,h,t){
      b.trim(color,Math.cos(dir)*u+Math.sin(dir)*(depth+d),y,
        Math.cos(dir)*(depth+d)-Math.sin(dir)*u,across?w:t,h,across?t:w);
    }
    // Projected vestibule, recessed paired doors and a stepped gable.
    frame(clay,0,3.01,.31,width,6.02,1.14);
    frame(scarlet,0,5.84,.5,width+.39,.34,1.36);
    frame(sand,0,6.08,.5,width+.51,.14,1.51);
    for(const sign of [-1,1]){
      const u=sign*width*.215;
      f.arch(red,u,.53,width*.421,4.76,.92);
      f.arch(sand,u,.55,width*.382,4.41,.97);
      f.arch(shade,u,.55,width*.34,4.23,1.02);
      f.arch(glass,u,.57,width*.29,3.96,1.07);
      f.strip(0x71412e,u,.59,width*.267,2.87,1.09);
      f.strip(gilt,u,.61,.043,2.87,1.13);
      f.strip(sand,u,3.44,width*.28,.103,1.13);
      for(const v of [-1,1]){
        f.strip(0x4c2827,u+v*width*.069,.86,width*.101,2.4,1.145);
        f.strip(gilt,u+v*.106,1.77,.062,.36,1.17);
      }
      frame(scarlet,sign*width*.47,3.03,1,width*.09,5.41,.53);
    }
    for(let i=0;i<3;i++)
      frame(i===2?sand:0xbba089,0,.1+.2*i,1.97-i*.37,width+.3-i*.11,.21,.46);
    const half=width*.67;
    f.face(clay,[[-half,13.63],[half,13.63],[0,apex]],.17);
    f.face(scarlet,[[-half*.88,13.71],[half*.88,13.71],[0,apex-.53]],.22);
    for(let k=-3;k<=3;k++){
      const top=apex-.34-Math.abs(k)*(apex-13.72)/4;
      frame(red,k*half/4,(top+13.6)/2,.01,half*.239,top-13.6,.64);
      frame(cream,k*half/4,top,.06,half*.257,.14,.8);
      f.arch(shade,k*half/4,13.86,half*.143,Math.max(.7,top-14.14),.36,true);
    }
  }

  function museumBody(b){
    for(const [y,w,h,d,c] of [[.26,29.8,.52,16.85,clay],[.59,30,.14,17,sand],
      [6.9,29.68,.22,16.72,red],[13.46,30,.34,16.95,clay],[13.72,30.26,.17,17.13,scarlet]]){
      b.trim(c,0,y,0,w,h,d);
    }
    b.shell(slate,[[13.77,14.73,-8.51,8.51,.08],[17.53,11.26,-.43,.43,.08]],0,1);
    b.trim(lead,0,17.61,0,22.94,.22,1.02);
    for(const x of [-12.55,12.55])for(const z of [-6.25,6.25])cornerTower(b,x,z);
    for(const sign of [-1,1]){
      entrance(b,sign===1?0:PI,8.2,7.18,18.42);
      entrance(b,sign*PI/2,14.7,5.59,17.86);
      for(const x of [-7.17,7.17]){
        const z=sign*7.56;
        b.trim(red,x,14.82,z,2.33,2.23,2.5);
        b.trim(sand,x,15.98,z,2.49,.18,2.61);
        tent(b,x,z,16.02,1.96,4.42,false);
        const f=facade(b,sign===1?0:PI,1.25,x,z);
        f.arch(shade,0,13.91,1.51,1.92,.025,true);
        f.arch(glass,0,14.08,.95,1.41,.053);
      }
    }
  }

  function museumRelief(b){
    for(const sx of [-1,1])for(const sz of [-1,1]){
      const x=sx*12.55,z=sz*6.25;
      for(const a of [sx*PI/2,sz>0?0:PI]){
        const f=facade(b,a,3.12,x,z);
        for(const u of [-2.94,2.94]){
          f.strip(clay,u,1.13,.37,14.23,.038);
          f.strip(scarlet,u,1.13,.21,14.23,.066);
        }
        for(let i=-5;i<=5;i++){
          f.strip(shade,i*.53,16.15,.29,.26,.18);
          f.strip(sand,i*.53,15.24,.23,.29,.03);
        }
        for(const u of [-1.32,1.32]){
          f.strip(sand,u,.91,1.97,.11,.08);
          f.strip(cream,u,4.87,1.97,.11,.08);
        }
      }
    }
    for(const side of [-1,1]){
      const f=facade(b,side>0?0:PI,8.2);
      for(let i=-12;i<=12;i++)f.strip(sand,i*.72,13.11,.29,.26,.07);
      for(const x of [-4.62,4.62]){
        b.trim(clay,x,7.14,8.36*side,.36,12.21,.38);
        for(let i=0;i<4;i++)b.trim(scarlet,x,1.34+i*3.48,side*8.46,.53,.31,.41);
      }
    }
  }
  LM.hist=monument(museumBody,museumRelief,masonry);

  const black=0x171622,polished=0x292433,granite=0x843634,oxide=0x632429,
    brown=0x54252b,edge=0xb36a56;
  // [width, depth, lower edge, height, centre along the depth axis]
  const tiers=[[16.2,4.14,3.54,.66,-.41],[14.72,3.84,4.2,.62,-.54],
    [13.22,3.46,4.82,.58,-.68],[11.68,3.08,5.4,.53,-.76],
    [10.26,2.77,5.93,.48,-.83]];

  function inscription(b){
    // Letter strokes on the continuous dark lintel. No font files or decals.
    const f=facade(b,0,2.288);
    const ink=0xe1a18b;
    for(let i=0;i<5;i++){
      const x=(i-2)*.79;
      const stem=u=>f.strip(ink,x+u,2.64,.119,.66,.01);
      if(i!==0)stem(-.229);
      if(i!==1)stem(.229);
      if(i===0){
        f.strip(ink,x+.049,3.19,.47,.11,.01);
        f.face(ink,[[x-.31,2.64],[x-.17,2.64],[x-.046,3.3],[x-.18,3.3]],.01);
      }else if(i===1){
        for(const y of [2.64,2.916,3.19])f.strip(ink,x,y,.54,.11,.01);
      }else if(i===3){
        f.face(ink,[[x-.21,2.64],[x-.081,2.64],[x+.22,3.3],[x+.09,3.3]],.01);
      }else f.strip(ink,x,2.91,.54,.12,.01);
    }
  }

  function mausoleum(b){
    b.trim(black,0,.14,-.1,25.32,.28,4.92);
    b.trim(granite,0,.62,-.21,24.88,.96,4.63);
    b.trim(polished,0,1.14,-.21,25.02,.16,4.71);
    b.trim(polished,0,1.47,-.32,17.04,.51,4.52);
    b.trim(oxide,0,2.27,-.32,16.91,2.36,4.39);
    b.trim(black,0,3.48,-.35,17.33,.18,4.51);
    // Outer stands and the flights leading up to the platform.
    for(const sign of [-1,1]){
      b.trim(brown,sign*10.54,1.68,-1.27,4.23,1.05,2.51);
      b.trim(polished,sign*10.54,2.28,-1.27,4.36,.15,2.59);
      for(let i=0;i<10;i++){
        const x=sign*(12.14-i*.397),h=(i+1)*.233;
        b.trim(i%2?granite:oxide,x,1.22+h/2,.84,.398,h,1.59);
        b.trim(edge,x,1.22+h,.84,.406,.047,1.66);
      }
      b.trim(black,sign*7.42,3.85,.94,2.43,.56,1.83);
      b.trim(granite,sign*7.42,4.17,.94,2.58,.12,1.97);
    }

    for(const [w,d,y,h,z] of tiers){
      b.trim(granite,0,y+h/2,z,w,h,d);
      b.trim(black,0,y+.054,z,w+.042,.108,d+.043);
      b.trim(edge,0,y+h-.036,z,w+.07,.072,d+.07);
    }
    b.trim(black,0,6.53,-.79,10.48,.24,2.92);
    b.trim(oxide,0,6.79,-.79,10.23,.29,2.86);
    for(const z of [.32,-1.92])for(let i=-4;i<=4;i++){
      b.trim(i%2?oxide:granite,i*1.14,7.63,z,.46,1.46,.46);
    }
    b.trim(black,0,7.63,-.82,9.33,1.46,.36);
    b.trim(black,0,8.48,-.79,10.45,.31,2.93);
    b.trim(0x532c32,0,8.67,-.79,10.59,.08,3.03);

    // Recessed entrance framed by two piers. The stairs descend towards +Z.
    b.trim(black,0,1.49,2.04,5.91,2.98,.44);
    b.trim(polished,0,2.96,2.075,7.08,1.09,.42);
    b.trim(black,0,3.59,2.11,7.36,.17,.48);
    for(const sign of [-1,1]){
      b.trim(granite,sign*2.39,1.33,2.21,1.05,2.21,.34);
      b.trim(0x181724,sign*.77,1.34,2.28,1.46,2.05,.05);
      b.trim(0x482931,sign*.77,1.34,2.317,1.35,1.94,.04);
    }
    for(let i=0;i<3;i++)b.trim(i===2?granite:brown,0,.078+i*.15,2.72-i*.142,4.13-i*.19,.156,.23);
    inscription(b);
  }

  function stonework(b){
    // Slab joints follow the diminishing treads. Only the near model needs them.
    const shades=[0x963c32,0x823033,0x8e3834,0x792e2f];
    for(const [row,[w,d,y,h,z]] of tiers.entries()){
      const n=11-row*2;
      for(let i=0;i<n;i++){
        const x=w*((i+.5)/n-.5);
        b.plate(shades[(i+row)%4],x,y+h*.52,z+d/2+.016,w/n-.036,h-.17);
      }
      for(const sign of [-1,1])for(let i=-1;i<=1;i++)
        b.side(shades[i+1],sign*(w/2+.015),y+h*.52,z+i*d/3,d/3-.054,h-.17);
    }
    for(const sign of [-1,1]){
      for(let i=0;i<6;i++)b.plate(shades[i%4],sign*(3.52+i*.89),2.57,1.892,.86,1.6);
      for(let i=0;i<4;i++)b.side(shades[i],sign*8.478,2.57,-1.97+i*1.09,1.05,1.6);
      for(let i=0;i<7;i++)b.side(shades[i%4],sign*12.46,.67,-2.16+i*.65,.62,.75);
      for(let i=0;i<3;i++)b.trim(black,sign*(6.38+i*.98),4.51,1.66,.055,.7,.055);
      b.trim(polished,sign*7.35,4.88,1.66,2.09,.061,.061);
      b.trim(edge,sign*.15,1.38,2.35,.043,.31,.043);
    }
  }
  LM.mauso=monument(mausoleum,stonework);
})();
