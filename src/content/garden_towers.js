// The garden side of the Kremlin. Local +Z faces the street and +X the runner.
(() => {
  const {monument,facade,drum,archway,star,tiles}=SquareArchitecture;
  const {cos,sin,PI}=Math;
  const brick=0xb83f2b,red=0x9e3024,rust=0x792625,clay=0xd35836,
    ivory=0xf5ebda,stone=0xd6bda1,sand=0xc39372,slate=0x253246,
    dark=0x301f2a,green=0x116c5c,ridge=0x52ad88,gold=0xf5b643;

  // Gate leaves sit behind the archivolt. Vertical bars stop at the arch.
  function gate(f,width,h,frame){
    const r=width/2;
    f.arch(frame,0,0,width+.78,h+.45,.036);
    f.arch(rust,0,0,width+.38,h+.21,.066);
    f.arch(dark,0,0,width,h,.093);
    f.arch(slate,0,0,width-.28,h-.16,.118);
    for(let i=-6;i<=6;i++){
      const u=i*r/7;
      f.strip(dark,u,0,i===0?.12:.061,h-r+Math.sqrt(r*r-u*u)-.07,.136);
    }
    for(const y of [.72,h-r-.22])f.strip(0x161b29,0,y,width,.14,.15);
    // Keyed stone surround, including a wider central keystone.
    const spring=h-r;
    const edge=(a,d)=>[(r+d)*cos(a),spring+(r+d)*sin(a)];
    for(let i=0;i<15;i++){
      const a=i*PI/15+.009,t=(i+1)*PI/15-.009;
      const depth=i===7?.51:.365;
      f.face(i%2?ivory:0xe6d5bd,[edge(a,.19),edge(a,depth),edge(t,depth),edge(t,.19)],.172);
    }
    for(const side of [-1,1]){
      for(let j=0;j<5;j++)f.strip(ivory,side*(r+.295),j*spring/5,.17,spring/5-.045,.16);
      f.strip(stone,side*(r+.26),h-r-.12,.62,.22,.165);
      f.strip(stone,side*(r+.26),0,.57,.53,.17);
    }
  }

  // Wrought-iron diamonds and rivets are only visible in the close batch.
  function lattice(f,r,y){
    for(let i=-3;i<=3;i++){
      const u=i*r*.26;
      for(const row of [-1,1]){
        for(const s of [-1,1]){
          const v=y+row*.48;
          f.face(0x546173,[[u-.039,v],[u+.039,v],[u+s*r*.13+.039,y],[u+s*r*.13-.039,y]],.152);
        }
      }
      f.strip(gold,u,y,.075,.075,.177);
    }
    for(const dy of [-.54,.48])f.strip(0x596378,0,y+dy,1.9*r,.058,.17);
  }

  function pinnacle(b,x,z,y,r,h){
    drum(b,x,z,4,[[y,r],[y+.1*h,1.12*r,stone],[y+.14*h,.94*r,ivory],
      [y+.47*h,.91*r,brick],[y+.5*h,1.1*r,ivory],[y+.55*h,r,stone],
      [y+.91*h,.12*r,green],[y+.94*h,.21*r,gold],[y+h,.025*r,gold]]);
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,r*.65,x,z,5);
      f.arch(ivory,0,y+h*.16,.86*r,.3*h,.02,true);
      f.arch(rust,0,y+h*.18,.45*r,.22*h,.04,true);
    }
  }

  function troitskaya(b){
    // Wide square lower stage straddling the wall, with a projecting gatehouse.
    b.trim(brick,0,8.35,0,10.36,16.7,10.36);
    for(const [y,h,w,c] of [[.33,.66,10.84,sand],[.79,.26,10.55,ivory],
      [11.77,.23,10.59,red],[14.67,.31,10.67,rust],[15.01,.26,10.86,brick],
      [15.33,.21,11.06,stone],[16.65,.32,11.15,ivory]]){
      b.trim(c,0,y,0,w,h,w);
    }
    b.trim(red,0,5.49,5.59,7.44,10.98,1.14);
    b.trim(brick,0,5.22,5.69,7.13,10.44,1.12);
    b.trim(stone,0,10.68,5.62,7.62,.31,1.45);
    b.trim(green,0,11.04,5.66,7.49,.18,1.34);
    for(const side of [-1,1]){
      b.trim(clay,side*3.24,5.17,6.23,.43,10.34,.27);
      b.trim(stone,side*3.24,.49,6.23,.65,.98,.44);
      const f=facade(b,side>0?0:PI,side>0?6.25:5.18);
      gate(f,4.32,6.62,stone);
      f.arch(stone,0,7.34,2.14,2.82,.044,true);
      f.arch(rust,0,7.49,1.77,2.4,.07,true);
      f.arch(dark,0,7.65,1.5,2.05,.11,true);
      f.face(gold,[[-.56,8.51],[0,7.91],[.56,8.51],[0,9.22]],.14);
      for(const x of [-2.41,2.41])f.strip(dark,x,7.48,.29,1.71,.08);
    }

    // Upper square, ledges and paired lancets below the open lookout.
    b.trim(red,0,20.05,0,7.98,6.62,7.98);
    for(const [y,h,w,c] of [[17.27,.49,8.58,brick],[17.61,.21,8.41,stone],
      [22.9,.26,8.26,stone],[23.25,.44,8.58,brick],[23.58,.22,8.82,ivory]]){
      b.trim(c,0,y,0,w,h,w);
    }
    for(let i=0;i<4;i++){
      const a=i*PI/2,f=facade(b,a,5.18),upper=facade(b,a,3.99);
      if(i%2)for(let k=-2;k<=2;k++){
        const u=k*1.86;
        f.arch(red,u,1.04,1.79,10.31,.026);
        f.arch(clay,u,1.06,1.46,9.95,.05);
        for(const y of [2.4,8.12]){
          f.arch(rust,u,y,.65,1.95,.079);
          f.strip(slate,u,y+.21,.34,1.41,.1);
        }
      }
      for(let k=-3;k<=3;k++){
        const u=k*1.37;
        f.arch(rust,u,12,1.21,2.43,.04,true);
        f.arch(clay,u,12.04,.98,2.07,.068,true);
        f.strip(dark,u,12.43,.34,1.09,.1);
      }
      for(const u of [-2.52,0,2.52]){
        upper.arch(ivory,u,17.92,2.26,4.63,.036,true);
        upper.arch(brick,u,18.05,1.93,4.17,.064,true);
        for(const side of [-1,1]){
          upper.arch(stone,u+side*.44,18.2,.78,2.93,.085,true);
          upper.arch(slate,u+side*.44,18.28,.54,2.53,.115,true);
        }
        upper.face(ivory,[[u-.34,21.41],[u,21.05],[u+.34,21.41],[u,21.83]],.11);
      }
      const x=cos(a)*4.85+sin(a)*4.85,z=cos(a)*4.85-sin(a)*4.85;
      pinnacle(b,x,z,16.72,.92,6.69);
      pinnacle(b,x*.78,z*.78,23.61,.64,4.41);
    }
    drum(b,0,0,8,[[23.66,4.23],[24.19,4.07,brick],[24.44,4.22,stone],
      [24.7,4.05,ivory],[25.16,3.98,red],[25.28,4.12,stone]]);
    for(let i=0;i<8;i++){
      const a=i*PI/4,x=3.63*sin(a),z=3.63*cos(a);
      const px=3.93*sin(a+PI/8),pz=3.93*cos(a+PI/8);
      drum(b,px,pz,8,[[25.2,.69],[25.71,.69,stone],[25.86,.55,ivory],
        [29.21,.55,brick],[29.42,.65,ivory],[30.12,.66,red]]);
      archway(b,a,x,z,25.25,2.13,4.87,.78,brick,red,rust);
      const f=facade(b,a,4.02);
      for(const sign of [-1,1])f.strip(stone,1.19*sign,25.63,.19,3.17,.09);
      f.face(ivory,[[-.28,29.88],[0,29.33],[.28,29.88]],.033);
      pinnacle(b,px,pz,30.23,.43,2.93);
    }
    drum(b,0,0,8,[[30.07,4.29],[30.31,4.4,ivory],[30.62,4.11,red],
      [30.88,4.25,stone],[31.31,4.05,green,ridge],[32.12,3.43,green,ridge],
      [43.76,.25,green,ridge],[44.04,.26,gold]]);
    star(b,45.21);
  }

  function towerDetails(b){
    lattice(facade(b,0,6.25),2.16,1.97);
    tiles(b,32.12,3.43,43.76,.25);
    for(let i=0;i<4;i++){
      const a=i*PI/2,f=facade(b,a,5.18),g=facade(b,a,4);
      for(let k=-6;k<=6;k++){
        const u=k*.78;
        f.strip(rust,u,15.46,.57,.97,.027);
        f.strip(stone,u,15.54,.48,.72,.06);
        f.strip(brick,u,15.64,.32,.49,.09);
        f.strip(rust,u,14.22,.44,.28,.08);
      }
      for(let k=-5;k<=5;k++){
        g.strip(stone,k*.68,23.09,.28,.26,.31);
        g.strip(rust,k*.68,17.13,.37,.22,.31);
      }
      for(const u of [-2.52,0,2.52]){
        g.strip(stone,u,17.85,2.37,.19,.156);
        for(const dx of [-.44,.44]){
          g.strip(sand,u+dx,18.3,.049,2.03,.14);
          g.strip(sand,u+dx,19.65,.53,.069,.14);
        }
      }
      if(i%2)for(let k=-2;k<=2;k++)f.strip(stone,k*1.86,8.05,.72,.14,.123);
    }
    const f=facade(b,0,6.25);
    for(let k=-6;k<=6;k++){
      f.strip(rust,k*.48,10.03,.34,.34,.046);
      f.strip(stone,k*.48,10.29,.21,.23,.074);
    }
  }

  LM.tower3=monument(troitskaya,towerDetails);

  // Shortened plan for the strip of garden between benches and the wall.
  // The same perimeter defines the lower walls, parapet and open arcade.
  const outline=[];
  for(const sign of [1,-1]){
    for(let i=0;i<=5;i++)outline.push([(i-2.5)*2.12*sign,2.2*sign]);
    outline.push([7.03*sign,1.42*sign],[7.03*sign,-1.42*sign]);
  }
  const bays=outline.map(([x,z],i)=>{
    const [u,v]=outline[(i+1)%outline.length];
    const a=Math.atan2(z-v,u-x);
    return {x,z,cx:(x+u)/2,cz:(z+v)/2,a,width:Math.hypot(u-x,v-z)};
  });

  function course(b,y,h,scale,c){
    const ring=outline.map(([x,z])=>[x*scale,y+h,z*scale]);
    for(let i=0;i<ring.length;i++){
      const p=ring[i],q=ring[(i+1)%ring.length],a=bays[i].a;
      b.panel(c,[[p[0],y,p[2]],[q[0],y,q[2]],q,p],[sin(a),0,cos(a)]);
    }
    // A fan anchored at the centre avoids collinear vertices on the long sides.
    for(let i=0;i<ring.length;i++)
      b.panel(c,[[0,y+h,0],ring[i],ring[(i+1)%ring.length]],[0,1,0]);
  }

  function kutafya(b){
    course(b,0,6.45,1,0xf0e1cd);
    course(b,0,.54,1.031,sand);
    course(b,.54,.23,1.018,stone);
    course(b,6.45,.31,1.025,stone);
    course(b,6.76,.18,1.044,ivory);
    course(b,6.94,.18,1.055,green);
    course(b,7.12,.95,1.006,red);
    course(b,8.07,.2,1.04,ivory);
    course(b,8.27,.14,1.02,brick);
    for(const dir of [0,PI]){
      const f=facade(b,dir,2.29);
      gate(f,4.76,5.55,stone);
      f.face(ivory,[[-.23,5.27],[.23,5.27],[.4,6.16],[-.4,6.16]],.18);
      for(const s of [-1,1]){
        f.strip(sand,s*3.23,2.74,.22,3.04,.024);
        f.strip(slate,s*3.23,2.9,.13,2.88,.056);
      }
    }
    for(const [i,{x,z,cx,cz,a,width}] of bays.entries()){
      const f=facade(b,a,0,cx,cz,8);
      const side=i%8===6;
      if(side){
        const door=facade(b,a,.245,cx,cz);
        gate(door,1.94,4.64,stone);
        door.strip(sand,0,5.18,2.38,.14,.08);
      }else if(![1,2,3].includes(i%8)){
        f.arch(stone,0,1.12,1.32,3.95,.033);
        f.arch(ivory,0,1.17,1.08,3.65,.065);
        f.strip(sand,0,3.23,.54,1.31,.09);
        f.strip(slate,0,3.34,.31,1.12,.11);
      }
      // A low railing under each large opening, alternating white and red piers.
      const span=width-.52;
      archway(b,a,cx,cz,8.4,span,2.87,.47,brick,red,rust);
      drum(b,x,z,8,[[8.35,.41],[8.73,.41,ivory],[8.88,.35,stone],
        [10.26,.35,brick],[10.38,.41,ivory],[10.56,.36,stone],
        [11.27,.36,brick],[11.39,.42,ivory],[11.52,.32,stone],
        [11.84,.22,brick],[11.99,.28,ivory],[12.32,.08,stone]]);
      for(const s of [-1,1]){
        const face=facade(b,s===1?a:a+PI,.235,cx,cz,7);
        face.strip(ivory,0,8.88,width,.14,.016);
        face.strip(stone,0,11.12,width,.17,.025);
        face.strip(red,0,11.29,width,.2,.01);
        face.strip(ivory,0,11.49,width,.1,.047);
        for(const t of [-1,1])face.strip(ivory,t*(span*.5+.09),9.03,.15,1.21,.06);
        for(let k=-2;k<=2;k++)face.strip(stone,k*span*.17,8.41,.11,.47,.008);
      }
      const dx=width*cos(a)/2,dz=-width*sin(a)/2;
      const roof=(s,t)=>[cx+s*dx+t*.29*sin(a),11.59,cz+s*dz+t*.29*cos(a)];
      b.panel(stone,[roof(-1,-1),roof(1,-1),roof(1,1),roof(-1,1)],[0,1,0]);
      const n=side?5:3;
      for(let j=0;j<n;j++){
        const u=(j-(n-1)/2)*width/n;
        f.arch(ivory,u,7.28,.51,.7,.12);
        f.arch(rust,u,7.29,.34,.54,.152);
      }
    }
  }

  function kutafyaDetails(b){
    for(const dir of [0,PI])lattice(facade(b,dir,2.29),2.38,1.78);
    for(const {a,cx,cz,width} of bays){
      const f=facade(b,a,0,cx,cz);
      // Fine courses in the limestone, behind the recessed niches.
      for(let i=1;i<=9;i++)f.strip(0xdfcdb4,0,.7+i*.56,width,.029,.012);
      // White voussoirs follow the actual underside of each arch.
      const r=(width-.52)/2,spring=11.02-r;
      const p=(angle,radius)=>[cos(angle)*radius,spring+sin(angle)*radius];
      for(let k=0;k<8;k++){
        const start=k*PI/8,end=(k+1)*PI/8;
        f.face(ivory,[p(start,r),p(start,r+.145),p(end,r+.145),p(end,r)],.26);
      }
      f.strip(stone,0,10.87,.24,.31,.29);
      for(let k=-2;k<=2;k++){
        f.strip(sand,k*width*.17,6.11,.21,.34,.12);
        f.strip(ivory,k*width*.17,6.14,.18,.31,.15);
        f.strip(stone,k*width*.17,11.31,.16,.13,.3);
      }
    }
  }

  LM.kutafya=monument(kutafya,kutafyaDetails);

  // Two smaller defensive towers along the same wall. The Senate tower has
  // a square base. The riverside corner tower has a round batter and gallery.
  function watchtower(round){
    return StreetMesh(b=>{
      const sides=round?24:4;
      const radius=round?4.15:4.8;
      const top=round?18:14.5;
      drum(b,0,0,sides,[[0,radius+.37],[.86,radius+.37,stone],
        [1.12,radius+.24,ivory],[top-3,radius,brick],[top-2.78,radius+.13,stone],
        [top-2.5,radius,red],[top-1,radius,brick],[top-.4,radius+.37,clay],
        [top,radius+.42,stone],[top+.4,radius+.42,brick]]);
      for(let i=0;i<sides;i++){
        const angle=i*2*PI/sides;
        const wall=facade(b,angle,radius*cos(PI/sides));
        const slots=round?1:6;
        for(let k=0;k<slots;k++){
          const u=(k-(slots-1)/2)*1.11;
          wall.arch(rust,u,top-2.37,.82,1.24,.042);
          wall.strip(dark,u,top-2.29,.28,.87,.066);
          wall.strip(clay,u,top+.35,.86,.94,.44);
          wall.strip(stone,u,top+1.27,.9,.13,.45);
        }
        if(!round||i%3===0){
          for(const u of round?[0]:[-2,0,2]){
            wall.arch(rust,u,8.2,.92,2.32,.145);
            wall.strip(dark,u,8.6,.32,1.32,.17);
          }
        }
      }
      const n=round?8:4,base=round?2.8:3.25;
      for(let i=0;i<n;i++){
        const a=i*2*PI/n;
        const r=base*cos(PI/n);
        const bays=round?1:2,width=2*base*sin(PI/n)/bays;
        for(let k=0;k<bays;k++){
          const u=(k-(bays-1)/2)*width;
          archway(b,a,r*sin(a)+u*cos(a),r*cos(a)-u*sin(a),top+.4,
            width,3.7,.55,brick,rust,stone);
        }
      }
      const eave=top+4.5,tip=eave+(round?10:8.8);
      drum(b,0,0,n,[[eave-.48,base+.4],[eave-.24,base+.57,stone],
        [eave,base+.57,ivory],[tip,.29,green,ridge],[tip+.32,.39,gold]]);
      if(round)tiles(b,eave,base+.57,tip,.29);
      else{
        drum(b,0,0,4,[[tip,.75],[tip+1.54,.75,brick],[tip+1.72,.9,stone],[tip+4.1,.07,green]]);
      }
      const finial=tip+(round?.31:4);
      drum(b,0,0,8,[[finial,.08],[finial+1.64,.064,gold],[finial+1.82,.2,gold],[finial+2,.01,gold]]);
      for(const sign of [-1,1]){
        b.panel(gold,[[0,finial+.67,0],[1.37,finial+1.12,0],[0,finial+1.51,0]],[0,0,sign]);
      }
    });
  }
  LM.tower4=watchtower(false);
  LM.tower5=watchtower(true);
})();
