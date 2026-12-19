// The palace and the belfry share the skyline above the Kremlin wall.
// Local +Z points towards the road, +X towards the approaching runner.
(() => {
  const {monument,facade,drum}=SquareArchitecture;
  const {cupola}=CathedralArchitecture;
  const {PI,cos,sin}=Math;
  const stone=0xefdabb,ivory=0xfff0d7,shade=0xbb9673,ochre=0xe6ac59,
    butter=0xf5c777,glass=0x26374d,pane=0x50687b,slate=0x36485b,
    green=0x166458,patina=0x32886e,rib=0x64ab87,gilt=0xe49e24,shine=0xffdc62;
  const rotundaZ=2.22,creamTrim=0xffe6b9,sandstone=0xc19d6b;

  // Horizontal slices of the chamfered wings taper to the ridge of the roof.
  function wings(b){
    const plan=[[-15.83,-8.4],[15.83,-8.4],[15.83,-2.2],[5.3,4],[-5.3,4],[-15.83,-2.2]];
    let last;
    for(const [y,scale,color] of [[0,1.035],[.75,1.035,shade],[.94,1.017,stone],
      [4.27,1.017,ochre],[4.43,1.03,ivory],[4.62,1,stone],[12.68,1,butter],
      [12.93,1.02,shade],[13.17,1.044,ivory],[13.49,1.035,stone],
      [13.66,1.046,green],[15.51,.79,patina]]){
      const ring=plan.map(([x,z])=>[x*scale,y,(z+4)*scale-4]);
      if(last)for(let i=0;i<plan.length;i++){
        const j=(i+1)%plan.length,a=last[i],c=last[j];
        b.panel(color,[a,c,ring[j],ring[i]],[c[2]-a[2],0,a[0]-c[0]]);
      }
      last=ring;
    }
    b.panel(green,last,[0,1,0]);
  }

  function palaceBay(f,x){
    f.arch(stone,x,1.06,1.48,2.96,.29);
    f.arch(glass,x,1.17,1.12,2.56,.32);
    f.strip(ochre,x,1.21,.06,2.45,.35);
    for(const [y,h] of [[5.09,3.54],[9.46,2.4]]){
      f.strip(shade,x,y,1.49,h,.038);
      f.strip(ivory,x,y+.08,1.43,h,.065);
      f.strip(glass,x,y+.22,1.12,h-.31,.09);
      f.strip(pane,x,y+h*.63,1.07,h*.37-.13,.11);
      f.strip(stone,x,y+.21,.071,h-.28,.14);
      f.strip(stone,x,y+h*.62,1.1,.09,.16);
      f.strip(ivory,x,y-.03,1.72,.14,.19);
    }
    f.face(creamTrim,[[x-.96,8.75],[x+.96,8.75],[x,9.23]],.09);
  }
  function wingFaces(b,detail){
    for(const side of [-1,1]){
      const angle=Math.atan2(6.2,10.53)*side;
      const front=facade(b,angle,0,10.565*side,.9,6);
      const end=facade(b,side*PI/2,15.83,0,-5.3,6);
      for(const [f,n,pitch] of [[front,5,2.4],[end,3,2.02]]){
        for(let i=0;i<n;i++){
          const x=(i-(n-1)/2)*pitch;
          if(!detail)palaceBay(f,x);
          else{
            f.strip(sandstone,x,9.22,1.76,.11,.08);
            for(const y of [5.96,6.85,10.47])f.strip(stone,x,y,1.1,.057,.14);
          }
        }
        for(let i=0;i<=n;i++){
          const x=(i-n/2)*pitch;
          if(!detail){
            f.strip(stone,x,4.6,.24,7.99,.09);
            f.strip(ivory,x,12.21,.46,.34,.14);
          }else{
            for(let k=0;k<4;k++)f.strip(ivory,x+.46*k-.67,12.68,.22,.21,.39);
          }
        }
      }
    }
    if(!detail){
      const rear=facade(b,PI,8.4,0,0,6);
      for(let k=-6;k<=6;k++)palaceBay(rear,k*2.37);
    }
  }

  function tricolour(b){
    drum(b,0,rotundaZ,8,[[25.78,.53],[26.28,.53,green],[26.47,.24,gilt],
      [26.54,.095,stone],[31.02,.08,ivory],[31.21,.048,gilt]]);
    // A folded edge stays readable when viewed nearly parallel to the street.
    const point=(t,y)=>[-3.73*t,30.86-y+.19*sin(7*t)-.19*t,
      rotundaZ+2.42*t+.38*sin(7*t)];
    for(const [row,color] of [0xfffaff,0x1956b4,0xc52737].entries()){
      const y=row*.84;
      for(let i=0;i<12;i++){
        const a=i/12,c=(i+1)/12;
        const cloth=[point(a,y),point(c,y),point(c,y+.84),point(a,y+.84)];
        for(const sign of [-1,1])b.panel(color,cloth,[0,0,sign]);
      }
    }
  }

  function senate(b){
    wings(b);
    wingFaces(b,false);
    // The rotunda has a projecting ground floor and a continuous colonnade.
    drum(b,0,rotundaZ,40,[[0,7.69],[.64,7.69,shade],[.88,7.48,ivory],
      [5.2,7.48,ochre],[5.52,7.71,stone],[5.76,7.81,ivory],
      [6.16,7.35,shade],[6.42,7.26,stone],[6.68,6.36,ochre],
      [17.71,6.36,butter],[17.95,7.68,stone],[18.26,7.73,ivory],
      [18.78,7.61,ochre],[19.1,7.91,stone],[19.32,7.95,ivory],
      [19.63,7.78,green],[19.94,7.67,patina]]);
    for(let i=0;i<20;i++){
      const a=i*PI/10;
      const f=facade(b,a,6.36,0,rotundaZ,8);
      f.arch(shade,0,7.32,1.78,5.61,.024);
      f.arch(ivory,0,7.46,1.58,5.3,.05);
      f.arch(glass,0,7.64,1.3,4.87,.08);
      f.strip(stone,0,7.66,.08,4.79,.11);
      for(const y of [9.42,11.38])f.strip(stone,0,y,1.31,.1,.14);
      f.strip(ivory,0,13.89,1.57,2.65,.04);
      f.strip(glass,0,14.06,1.21,2.26,.08);
      f.strip(stone,0,15.39,1.24,.091,.11);
      const x=7.03*sin(a+PI/20),z=rotundaZ+7.03*cos(a+PI/20);
      drum(b,x,z,8,[[6.15,.42],[6.85,.42,stone],[7.09,.5,ivory],[7.26,.34,stone],
        [17.08,.29,ivory],[17.28,.46,stone],[17.53,.47,ivory],[17.94,.39,shade]]);
    }
    for(let k=-4;k<=4;k++){
      const f=facade(b,k*PI/10,7.47,0,rotundaZ,8);
      f.arch(creamTrim,0,.94,2.03,3.96,.023);
      f.arch(glass,0,.98,1.63,3.63,.068);
      if(!k)f.strip(0x5b3830,0,.99,1.53,2.74,.105);
      f.strip(gilt,0,1,.071,3.49,.12);
    }
    for(let i=0;i<5;i++)b.trim(i%2?stone:sandstone,0,i*.19+.095,10.75-i*.23,4.82-.24*i,.19,.32);
    // Concentric rings trace the cap. The ribs stay on its curved surface.
    const cap=[[19.86,7.67]];
    for(let i=1;i<=12;i++){
      const a=i*1.52/12;
      cap.push([19.86+6.04*sin(a),7.67*cos(a),i%2?0x257764:0x287e68,rib]);
    }
    drum(b,0,rotundaZ,40,cap);
    tricolour(b);
  }

  function senateDetails(b){
    wingFaces(b,true);
    // Standing seams on the two pitched wings follow the same inset as the roof.
    for(const sign of [-1,1]){
      const slope=(t,s)=>[sign*(6.2+t*9.41)*s,13.69+(1.046-s)*7.23,
        (7.47-t*5.54)*s-4];
      for(let j=0;j<12;j++){
        const a=j/12;
        b.panel(rib,[slope(a,1.046),slope(a+.009,1.046),
          slope(a+.009,.79),slope(a,.79)],[0,1,0]);
      }
    }
    for(let i=0;i<20;i++){
      const a=i*PI/10;
      const f=facade(b,a,6.36,0,rotundaZ);
      for(const y of [8.52,10.42])f.strip(stone,0,y,1.28,.067,.16);
      f.strip(stone,0,14.04,.073,2.3,.18);
      const cornice=facade(b,a,7.64,0,rotundaZ);
      for(let j=-2;j<=2;j++)cornice.strip(creamTrim,j*.45,18.42,.19,.24,.055);
    }
  }
  LM.senate=monument(senate,senateDetails);

  const milk=0xf5ebd6,plaster=0xe6d7bd,shadow=0xb99b7c,bronze=0x9b622f;
  const towerX=-9.44,towerZ=2.84;

  function bell(b,x,z,y,r){
    drum(b,x,z,r<1?6:8,[[y-.21*r,.13*r],[y+.1*r,.13*r,bronze],
      [y+.12*r,r,slate],[y+.28*r,r,gilt],[y+.47*r,.79*r,bronze],
      [y+1.33*r,.58*r,0xc08642],[y+1.48*r,.26*r,gilt]]);
  }

  // A real opening between piers. Build both edges of the arch, the
  // underside and the lintel so that sky is visible through the upper tiers.
  function archway(b,angle,x,z,y,width,height,depth){
    const c=cos(angle),s=sin(angle),r=width/2;
    const point=(u,v,d)=>[x+u*c+d*s,y+v,z-u*s+d*c];
    const spring=height-r-.25;
    for(let i=0;i<8;i++){
      const a=i*PI/8,t=(i+1)*PI/8;
      const u=r*cos(a),v=spring+r*sin(a),w=r*cos(t),h=spring+r*sin(t);
      for(const sign of [-1,1]){
        const d=sign*depth/2;
        b.panel(sign===1?milk:plaster,[point(u,v,d),point(w,h,d),
          point(w,height,d),point(u,height,d)],[sign*s,0,sign*c]);
      }
      b.panel(shadow,[point(u,v,-depth/2),point(w,h,-depth/2),
        point(w,h,depth/2),point(u,v,depth/2)],[-cos(a)*c,-sin(a),cos(a)*s]);
    }
  }

  function ringingTier(b,y,r,h,scale){
    const half=PI/8,depth=r*.192,face=r*cos(half),pitch=r*sin(half);
    const span=1.48*pitch;
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      const px=towerX+r*sin(a+half),pz=towerZ+r*cos(a+half);
      drum(b,px,pz,6,[[y-.08,.155*r],[y+h-.31,.155*r,milk],[y+h,.186*r,plaster]]);
      const x=towerX+face*sin(a),z=towerZ+face*cos(a);
      archway(b,a,x,z,y,span,h,depth);
      const bx=towerX+(face-.27)*sin(a),bz=towerZ+(face-.27)*cos(a);
      const radius=scale*(i%2?.84:1);
      const base=y+h*.24;
      bell(b,bx,bz,base,radius);
      const top=base+1.46*radius;
      drum(b,bx,bz,4,[[top,.071],[y+h,.071,slate]]);
    }
  }

  function pillar(b){
    const x=towerX,z=towerZ;
    drum(b,x,z,8,[[0,4.96],[.67,4.96,shadow],[1.18,4.78,plaster],
      [1.32,4.58,ivory],[10.23,4.58,milk],[10.61,4.82,plaster],
      [10.84,4.96,ivory],[11.03,4.8,shadow]]);
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      const f=facade(b,a,4.24,x,z);
      f.arch(plaster,0,1.31,2.77,7.94,.04);
      f.arch(0xfff8e6,0,1.34,2.46,7.64,.07);
      f.arch(shadow,0,5.75,1.06,2.41,.1);
      f.arch(glass,0,5.94,.73,1.98,.14);
      if(i%2===0){
        f.arch(creamTrim,0,1.31,2.03,3.54,.09);
        f.arch(slate,0,1.32,1.68,3.17,.13);
      }
    }
    ringingTier(b,11.02,4.03,4.96,.97);
    drum(b,x,z,8,[[15.89,4.64],[16.18,4.84,ivory],[16.49,4.91,plaster],
      [16.69,4.72,slate],[17.31,3.65,green],[21.21,3.65,milk],
      [21.54,3.93,plaster],[21.8,4.02,ivory]]);
    ringingTier(b,21.79,3.31,4.24,.82);
    drum(b,x,z,8,[[25.98,3.78],[26.24,4.08,plaster],[26.51,4.16,ivory],
      [26.68,3.98,slate],[27.29,3.01,green],[27.57,3.1,milk]]);
    ringingTier(b,27.54,2.67,3.62,.65);
    drum(b,x,z,8,[[31.1,3.12],[31.36,3.41,stone],[31.66,3.42,milk],[32.12,2.72,plaster]]);
    // A slim round cylinder above the three octagonal ringing stages.
    drum(b,x,z,24,[[32,2.51],[32.43,2.66,ivory],[35.57,2.55,milk],
      [35.81,2.68,gilt],[36.94,2.68,0x203254],[37.13,2.76,gilt],
      [37.42,2.85,plaster],[37.66,2.93,ivory],[38.11,2.36,gilt]]);
    cupola(b,x,z,38.04,3.05,4.34,[gilt,shine]);
  }

  function belfry(b){
    // Uspenskaya belfry, broad arched openings carrying the large bells.
    const x=1.32,z=-1.24;
    b.trim(milk,x,6.17,z,12.41,12.34,10.05,.14);
    for(const [y,h,w,d,color] of [[.33,.66,12.94,10.54,shadow],[.87,.42,12.74,10.41,plaster],
      [6.87,.32,12.75,10.41,plaster],[11.89,.52,12.89,10.48,ivory],
      [12.26,.29,13.07,10.64,shadow],[18.44,.45,13.21,10.78,plaster],
      [18.83,.34,13.57,10.98,milk]]){
      b.trim(color,x,y,z,w,h,d);
    }
    for(const sign of [-1,1]){
      const f=facade(b,sign>0?0:PI,5.03,x,z,8);
      for(const u of [-4.7,-2.35,0,2.35,4.7]){
        f.arch(plaster,u,1.09,2.02,4.87,.04);
        f.arch(shade,u,1.12,1.52,4.24,.07);
        f.arch(glass,u,1.15,1.18,3.94,.1);
        f.arch(plaster,u,7.47,1.52,3.84,.04);
        f.arch(glass,u,7.71,1.07,3.19,.08);
      }
      for(const u of [-6,-2,2,6]){
        b.trim(milk,x+u,15.28,z+sign*4.44,.96,6.12,1.16);
      }
      for(const u of [-4,0,4]){
        const frontZ=z+sign*4.44;
        archway(b,sign>0?0:PI,x+u,frontZ,12.37,3.08,5.96,1.13);
        const r=u?1.12:1.45;
        bell(b,x+u,frontZ-sign*.71,13.34,r);
        b.trim(slate,x+u,16.76,frontZ-sign*.71,.16,3.1,.18);
      }
      // A transverse pair of openings also reads from the approaching side.
      b.trim(milk,x+sign*6,15.28,z,.96,6.12,1.05);
      for(const shift of [-2.2,2.2]){
        archway(b,sign*PI/2,x+sign*6,z+shift,12.37,3.5,5.96,.97);
      }
      for(const u of [-3.02,0,3.02]){
        const s=facade(b,sign*PI/2,6.21,x,z);
        s.arch(plaster,u,1.1,2.64,9.82,.05,true);
        s.arch(glass,u,7.35,1.06,2.37,.09);
        s.arch(glass,u,2.08,1.14,3.22,.09);
      }
    }
    b.shell(green,[[18.94,6.94,z-5.62,z+5.62,.21],[21.56,4.58,z-3.59,z+3.59,.48]],x,1);
    drum(b,x,z,12,[[21.42,3.08],[21.88,3.37,ivory],[24.91,3.11,plaster],
      [25.22,3.46,milk],[25.49,3.47,green],[25.77,2.46,gilt]]);
    for(let i=0;i<12;i++){
      const f=facade(b,i*PI/6,3.22,x,z,6);
      f.arch(milk,0,21.97,1.46,2.88,.06);
      f.arch(glass,0,22.17,.88,2.36,.1);
    }
    cupola(b,x,z,25.64,3.54,4.86,[shine,gilt]);
  }

  function annex(b){
    const x=11.4,z=-3.48;
    b.trim(plaster,x,8.48,z,7.83,16.96,8.04,.21);
    for(const [y,h,w,color] of [[.33,.66,8.3,shadow],[6.62,.35,8.11,stone],
      [11.81,.39,8.24,milk],[16.77,.56,8.39,ivory],[17.31,.53,8.54,green]]){
      b.trim(color,x,y,z,w,h,w);
    }
    for(let i=0;i<4;i++){
      const a=i*PI/2,f=facade(b,a,4.03,x,z,6);
      if(i!==3)for(const u of [-2.7,0,2.7]){
        f.arch(milk,u,.74,2.22,5.63,.02,true);
        f.arch(shadow,u,.81,1.56,4.96,.07,true);
        f.arch(glass,u,.84,1.17,4.42,.12,true);
        f.arch(milk,u,7.03,1.81,4.36,.05,true);
        f.arch(glass,u,7.26,1.13,3.54,.09,true);
      }
      f.arch(milk,0,12.05,4.37,4.36,.06);
      f.arch(slate,0,12.15,3.63,3.89,.12);
      if(i!==3){
        const bx=x+3.89*sin(a),bz=z+3.89*cos(a);
        bell(b,bx,bz,12.91,1.16);
        f.strip(bronze,0,14.56,.16,1.39,.19);
        for(const u of [-3.59,3.59])f.strip(milk,u,6.77,.38,9.55,.09);
      }
      const px=x+(i<2?3.5:-3.5),pz=z+(i%3===0?3.5:-3.5);
      drum(b,px,pz,4,[[16.98,.86],[19.63,.72,milk],[19.99,.86,plaster],
        [22.52,.1,green,patina],[22.87,.07,gilt]]);
    }
    drum(b,x,z,8,[[17.36,4.22],[17.78,4.36,stone],[18.3,4.2,green],
      [18.93,3.71,patina,rib],[26.24,.39,green,rib],[26.64,.42,gilt]]);
    cupola(b,x,z,26.58,.74,1.26,[gilt,shine]);
  }

  function details(b){
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      const f=facade(b,a,3.38,towerX,towerZ,6);
      f.arch(plaster,0,17.74,2.19,3.19,.043,true);
      f.arch(milk,0,17.86,1.86,2.87,.073,true);
      f.strip(shadow,0,18.19,.44,1.63,.124);
      for(const [y,r] of [[10.49,4.47],[16.12,4.49],[21.5,3.7],[26.17,3.79],[31.29,3.14]]){
        const edge=facade(b,a,r,towerX,towerZ);
        for(let j=-3;j<=3;j++)edge.strip(shadow,j*r*.104,y,.14,.19,.04);
      }
    }
    // A patterned band evokes the gilded inscription at gameplay scale.
    for(let i=0;i<32;i++){
      const f=facade(b,i*PI/16,2.69,towerX,towerZ);
      for(const y of [35.98,36.46]){
        f.strip(shine,-.071,y,.071,.32,.021);
        f.strip(shine,.067,y,.049,.21,.023);
        f.strip(gilt,0,y+.23,.23,.054,.027);
      }
    }
    for(const side of [-1,1]){
      const f=facade(b,side>0?0:PI,5.03,1.32,-1.24);
      for(const u of [-4.7,-2.35,0,2.35,4.7]){
        f.strip(creamTrim,u,1.25,.093,3.66,.14);
        f.strip(creamTrim,u,3.78,1.17,.085,.16);
        f.strip(creamTrim,u,8.95,1.04,.086,.14);
      }
      for(let k=-9;k<=9;k++)f.strip(shadow,k*.66,18.38,.29,.27,.39);
    }
  }

  LM.ivan=monument(b=>{
    pillar(b);
    belfry(b);
    annex(b);
  },details);
})();
