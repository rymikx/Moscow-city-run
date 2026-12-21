// High-rises on Tverskaya, Arbat and the river share their facade details.
// Street-facing details lie on +Z, while the two ends face opposite approaches.
(() => {
  const {PI,cos,sin}=Math;
  const {monument,facade,drum,flag,star}=SquareArchitecture;
  const red=0x9d2827,vermilion=0xbe3c32,oxblood=0x69232a,
    chalk=0xfff0d7,ivory=0xead6b9,sand=0xc3a17e,granite=0x845d52,
    slate=0x48576a,shadow=0x323340,ink=0x1d2b40,sky=0x6389a4,
    bronze=0xb47431,gold=0xfbc44c,patina=0x3e746c,teal=0x265655;

  function roundel(f,u,y,r,d,paint,motif){
    for(const [size,color] of [[1,ivory],[.88,paint],[.72,shadow]]){
      const pts=Array.from({length:16},(_,i)=>[u+cos(i*PI/8)*r*size,y+sin(i*PI/8)*r*size]);
      f.face(color,pts,d);
      d+=.019;
    }
    if(motif==='window'){
      f.strip(sky,u,y-.045,r*1.41,.09,d);
      f.strip(sky,u,y-.7*r,.09,r*1.4,d+.012);
      return;
    }
    if(motif==='globe'){
      // An original globe in place of the historical state emblem.
      for(let i=-1;i<=1;i++){
        const span=i?1.19:1.41;
        f.strip(gold,u,y+r*.35*i-.044,r*span,.088,d);
      }
      for(const s of [-1,1])for(let i=0;i<10;i++){
        const point=(k,w)=>[u+s*r*w*sin(k*PI/10),y+r*.71*cos(k*PI/10)];
        const pts=[point(i,.35),point(i,.42),point(i+1,.42),point(i+1,.35)];
        if(i===0)pts.shift();
        if(i===9)pts.pop();
        f.face(gold,pts,d+.017);
      }
      return;
    }
    for(let i=0;i<8;i++){
      const point=(k,length)=>[u+cos(k*PI/4)*r*length,y+sin(k*PI/4)*r*length];
      f.face(i%2?ivory:gold,[point(i,0),point(i-.5,.29),point(i,.66),point(i+.5,.29)],d);
    }
  }

  function entrance(f,x,y,w,h,detail){
    if(detail){
      f.strip(bronze,x,y,.07,h,.17);
      f.strip(gold,x,y+h*.71,w,.066,.171);
      for(const s of [-1,1])f.strip(gold,x+s*.16,y+.55,.064,.48,.19);
    }else{
      f.strip(granite,x,y-.09,w+.35,h+.21,.03);
      f.strip(ink,x,y,w,h,.066);
      f.strip(slate,x,y+.14,w-.28,h-.34,.088);
      f.strip(sky,x,y+h*.74,w-.28,h*.18,.109);
    }
  }

  function steps(b,w,z){
    for(let i=0;i<5;i++){
      const d=1.86-i*.31;
      b.trim(i===4?ivory:sand,0,.08+i*.16,z+d/2,w-i*.21,.16,d);
    }
  }

  function councilWindows(b,detail){
    for(let side=0;side<4;side++){
      const end=side%2,n=end?2:8;
      const f=facade(b,side*PI/2,end?16.1:5.25);
      for(let j=-n;j<=n;j++){
        const x=j*1.86;
        for(let k=0;k<5;k++){
          if(!side&&k===0&&Math.abs(j)<3)continue;
          const y=[1.05,4.76,7.63,10.43,13.43][k],h=[2.09,2.1,1.96,1.86,1.59][k];
          if(detail){
            f.strip(ivory,x,y,.055,h,.107);
            f.strip(ivory,x,y+.69*h,1.02,.054,.108);
            if(k===1||k===3)f.strip(chalk,x,y+h+.28,1.43,.14,.133);
          }else{
            f.strip(k?ivory:oxblood,x,y-.11,1.27,h+.24,.025);
            f.strip(ink,x,y,1.01,h,.049);
            f.strip(sky,x,y+h*.69,1.01,h*.31,.076);
            f.strip(chalk,x,y-.17,1.45,.14,.119);
          }
        }
      }
      if(!detail)for(const s of [-1,1]){
        for(let j=0;j<7;j++)f.strip(ivory,s*(end?4.8:15.76),.63+j*.49,.59,.43,.105);
        for(let j=0;j<2;j++)f.strip(chalk,s*((end?4.91:15.86)-j*.47),4.12,.28,11.38,.13);
      }
    }
    const lobby=facade(b,0,6.96);
    for(let i=-1;i<=1;i++)entrance(lobby,i*2.88,.8,2.07,2.57,detail);
  }

  function council(b){
    b.trim(red,0,7.97,0,32.2,15.94,10.5);
    for(const [y,h,out,color] of [[.28,.56,.52,granite],[.61,.14,.65,ivory],
      [3.91,.39,.61,ivory],[4.18,.18,.84,chalk],[10.02,.14,.34,sand],
      [12.93,.29,.49,ivory],[15.65,.32,.54,ivory],[15.96,.21,.94,chalk]]){
      b.trim(color,0,y,0,32.2+out,h,10.5+out);
    }
    b.shell(slate,[[16.06,16.46,-5.61,5.61,.11],[16.91,15.29,-4.13,4.13,.14]]);
    b.trim(vermilion,0,2.01,6.09,15.74,4.02,1.74);
    steps(b,9.43,6.95);
    for(const s of [-1,1]){
      const f=facade(b,0,6.96);
      for(const x of [5.1,6.73]){
        f.arch(oxblood,x*s,.81,1.26,2.57,.04);
        f.arch(ink,x*s,.89,.98,2.28,.069);
        f.strip(ivory,x*s,.72,1.42,.16,.09);
      }
    }
    b.trim(chalk,0,4.03,6.17,16.31,.48,2.19);
    for(let i=0;i<8;i++){
      const x=(i-3.5)*2.09;
      drum(b,x,6.54,10,[[4.21,.57],[4.51,.57,sand],[4.68,.49,chalk],
        [14.82,.38,chalk],[14.93,.47,sand],[15.19,.57,ivory],[15.41,.57,chalk]]);
    }
    for(const [y,h,w,c] of [[15.46,.24,16.13,ivory],[15.98,.83,15.81,vermilion],
      [16.43,.15,16.41,sand],[16.64,.27,16.76,chalk]]){
      b.trim(c,0,y,6.01,w,h,2.69);
    }
    // Raised, closed pediment with a recessed field behind the rim.
    b.panel(chalk,[[-8.41,16.76,7.39],[0,19.74,7.39],[0,19.74,1.4],[-8.41,16.76,1.4]],[-1,3,0]);
    b.panel(chalk,[[8.41,16.76,7.39],[0,19.74,7.39],[0,19.74,1.4],[8.41,16.76,1.4]],[1,3,0]);
    for(const dir of [0,PI]){
      const f=facade(b,dir,dir?-1.4:7.39);
      f.face(chalk,[[-8.41,16.76],[8.41,16.76],[0,19.74]],0);
      f.face(red,[[-7.02,16.96],[7.02,16.96],[0,19.35]],.025);
      roundel(f,0,17.92,.93,.062,bronze,'rosette');
    }
    drum(b,0,3.8,8,[[18.88,.092],[22.56,.092,bronze],[22.74,.06,gold]]);
    flag(b,22.49,3.8,.92);
    councilWindows(b,false);
  }

  LM.mossovet=monument(council,b=>{
    councilWindows(b,true);
    const f=facade(b,0,7.36);
    for(let i=-13;i<=13;i++)f.strip(ivory,i*.56,15.89,.18,.46,.014);
    for(const s of [-1,1])for(let i=0;i<6;i++){
      const x=s*(1.27+i*.54),y=17.33+.3*sin(i*.68);
      f.face(gold,[[x-.29*s,y],[x,y+.19],[x+.44*s,y+.14],[x,y-.095]],.124);
    }
  });

  // Vertical window ribbons stay visible at distance. Individual mullions
  // and balcony rails are merged into the near relief batch.
  function tier(b,x,z,y,w,d,h,bays,floors,paint,detail,balconies=false){
    if(!detail){
      b.trim(paint,x,y+h/2,z,w,h,d);
      b.trim(sand,x,y+h-.42,z,w+.23,.21,d+.23);
      b.trim(chalk,x,y+h-.15,z,w+.54,.31,d+.54);
    }
    const dy=(h-1.08)/floors;
    for(let i=0;i<4;i++){
      const side=i%2,span=side?d:w,n=side?Math.max(2,Math.round(d/1.53)):bays;
      const f=facade(b,i*PI/2,(side?w:d)/2,x,z);
      const pitch=(span-.93)/n;
      for(let j=0;j<n;j++){
        const u=(j-(n-1)*.5)*pitch;
        const balcony=balconies&&!side&&(j===0||j===n-1);
        if(!detail){
          f.strip(sand,u,y+.21,pitch*.78,h-.77,.021);
          f.strip(ivory,u-pitch*.434,y+.16,pitch*.139,h-.55,.061);
        }
        for(let k=0;k<floors;k++){
          const v=y+.42+k*dy,width=pitch*.61,height=dy*.75;
          if(detail){
            f.strip(ivory,u,v,width*.071,height,.106);
            if(balcony){
              f.strip(ivory,u,v-.04,pitch*.96,.13,.33);
              f.strip(bronze,u,v+.42,pitch*.96,.07,.33);
              for(let a=-2;a<=2;a++)f.strip(slate,u+.17*a*pitch,v,.053,.44,.342);
            }
          }else{
            f.strip((k+j)%5?ink:0x594948,u,v,width,height,.047);
            f.strip(sky,u,v+height*.68,width,height*.32,.074);
            if(balcony)f.strip(granite,u,v-.06,pitch*.94,.25,.19);
          }
        }
      }
      if(!detail)for(const s of [-1,1]){
        f.strip(ivory,s*(span*.5-.19),y,.34,h-.34,.088);
        f.strip(chalk,s*(span*.5-.19),y+h-.92,.47,.35,.103);
      }
    }
  }

  function plinth(b,office,detail){
    if(!detail){
      b.trim(office?granite:0x9a7053,0,2.1,0,32.64,4.2,10.36);
      b.trim(shadow,0,.24,0,32.94,.48,10.62);
      b.trim(ivory,0,4.17,0,33.16,.33,10.92);
      b.trim(office?sand:ivory,0,2.41,5.69,10.79,4.82,1.42);
      b.trim(chalk,0,4.88,5.73,11.38,.29,1.76);
      steps(b,10.82,6.39);
    }
    for(let i=0;i<4;i++){
      const end=i%2,f=facade(b,i*PI/2,end?16.32:5.18,0,0,6);
      const count=end?2:7;
      for(let j=-count;j<=count;j++){
        if(i===0&&Math.abs(j)<3)continue;
        const u=2.04*j;
        if(detail){
          f.strip(bronze,u,.68,.069,2.37,.11);
          f.strip(bronze,u,2.47,1.39,.082,.113);
        }else{
          if(office){
            f.strip(sand,u,.59,1.71,2.99,.031);
            f.strip(ink,u,.68,1.39,2.78,.057);
          }else{
            f.arch(ivory,u,.59,1.76,3.05,.031);
            f.arch(ink,u,.68,1.39,2.72,.057);
          }
          f.strip(slate,u,.79,1.18,1.63,.081);
        }
      }
    }
    const entry=facade(b,0,6.4);
    for(let i=-1;i<=1;i++)entrance(entry,i*2.85,.78,2.02,2.99,detail);
    if(!detail)for(const x of [-4.47,-1.43,1.43,4.47]){
      b.trim(chalk,x,2.67,6.53,.39,3.81,.39);
      b.trim(office?slate:bronze,x,4.29,6.54,.56,.27,.54);
    }
  }

  function pinnacle(b,x,z,y,r,h,roof){
    drum(b,x,z,4,[[y,r],[y+.21,r,ivory],[y+.39,r*.83,sand],
      [y+h*.69,r*.28,roof,ivory],[y+h,.058,bronze]]);
  }

  // Residential tower with a pair of roof lanterns and a fluted green crown.
  function residential(b,detail=false){
    const warm=0xe6bc83;
    plinth(b,false,detail);
    tier(b,0,0,4.28,13.21,10.22,15.92,9,8,warm,detail,true);
    tier(b,0,0,20.2,10.39,8.38,6.51,7,3,ivory,detail);
    tier(b,0,0,26.71,6.92,6.31,4.28,5,2,warm,detail);
    for(const s of [-1,1]){
      const x=s*11.37;
      tier(b,x,0,4.28,9.47,9.53,11.46,6,6,warm,detail,true);
      tier(b,x,0,15.74,7.18,7.03,4.29,4,2,ivory,detail);
      if(detail)continue;
      b.trim(warm,x,21,0,4.89,2.05,4.89);
      for(let i=0;i<4;i++)roundel(facade(b,i*PI/2,2.45,x),0,21,.95,.03,patina,'window');
      pinnacle(b,x,0,21.99,3.97,5.09,patina);
      for(const a of [-1,1])for(const c of [-1,1]){
        pinnacle(b,x+a*2.95,c*2.95,20.03,.69,2.32,patina);
      }
    }
    if(detail)return;
    for(const x of [-4.74,4.74])for(const z of [-3.77,3.77])
      pinnacle(b,x,z,26.71,.63,2.21,patina);
    drum(b,0,0,8,[[30.99,3.75],[31.27,3.86,ivory],[31.51,3.52,bronze],
      [34.72,.96,teal,patina],[35.21,.96,bronze],[35.51,.64,gold],[37.25,.12,patina]]);
    star(b,38.67);
  }

  // Recessed side wings, a full-height ribbed centre and a bare metal
  // spire distinguish the ministry from the residential tower.
  function ministry(b,detail=false){
    const stone=0xcebba8,ash=0xb3a391;
    plinth(b,true,detail);
    tier(b,0,0,4.29,13.82,10.82,20.46,9,11,stone,detail);
    tier(b,0,0,24.75,10.8,8.83,4.46,7,2,ivory,detail);
    for(const s of [-1,1]){
      tier(b,s*10.08,0,4.29,6.3,9.32,13.98,4,7,ash,detail);
      tier(b,s*14.64,.35,4.29,2.88,9.81,5.71,2,3,stone,detail);
      if(detail)continue;
      for(const z of [-4.63,4.63]){
        for(const [x,y] of [[6.51,26.69],[12.72,20.07],[7.54,20.07]]){
          const u=s*x,v=x===6.51?z*1.16:z;
          b.trim(ivory,u,(y+4.34)/2,v,.67,y-4.34,.73);
          pinnacle(b,u,v,y,.68,2.6,slate);
        }
      }
      for(const x of [3.89,5.53]){
        b.trim(ivory,s*x,14.55,5.56,.33,20.43,.57);
        pinnacle(b,s*x,5.56,24.76,.49,2.46,slate);
      }
      for(const x of [9.16,10.99])pinnacle(b,s*x,4.16,18.27,.53,1.96,slate);
    }
    if(detail)return;
    const emblem=facade(b,0,5.54);
    emblem.face(sand,[[-2.65,24.29],[-2.65,21.46],[0,20.51],[2.65,21.46],[2.65,24.29]],.022);
    roundel(emblem,0,22.64,1.56,.081,bronze,'globe');
    b.trim(ash,0,30.29,0,7.85,2.16,6.62);
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,i%2?3.925:3.31);
      for(let j=-3;j<=3;j++)f.strip(slate,j*.86,29.42,.42,1.6,.039);
    }
    for(const x of [-3.61,3.61])for(const z of [-3.03,3.03])pinnacle(b,x,z,29.21,.81,4.16,slate);
    drum(b,0,0,8,[[31.37,3.63],[31.79,3.71,ivory],[32.18,2.93,ash],
      [33.92,2.49,slate,ivory],[34.13,2.56,sand],[37.12,.66,slate,ash],
      [37.41,.63,ivory],[37.88,.34,bronze],[40.6,.048,slate]]);
  }
  // The river silhouette is inspired by the house on Kotelnicheskaya.
  // Recess each pair of wings and leave the upper arcades open to the sky.
  function riverTower(b,detail=false){
    const biscuit=0xe1ae73,stone=0xe8c599;
    tier(b,0,0,3.38,12.23,10.4,17.83,9,11,stone,detail,true);
    tier(b,0,0,21.21,9.32,8.18,6.97,7,4,biscuit,detail);
    for(const s of [-1,1]){
      tier(b,s*8.35,-.92,3.38,4.44,7.74,11.19,3,7,ivory,detail,true);
      tier(b,s*13.47,-2.17,3.38,5.87,7.06,8.6,4,5,stone,detail);
    }
    if(detail){
      for(const x of [-3.14,0,3.14])entrance(facade(b,0,6.09),x,.79,2.13,2.19,true);
      return;
    }
    b.trim(granite,0,1.67,-.92,32.86,3.34,10.25,.39);
    b.trim(sand,0,.22,-.92,33.4,.44,10.69,.28);
    b.trim(ivory,0,3.25,-.92,33.14,.34,10.48);
    b.trim(biscuit,0,1.68,4.61,12.34,3.36,2.96);
    b.trim(chalk,0,3.32,4.64,12.83,.37,3.4);
    steps(b,11.8,6.06);
    for(const x of [-3.14,0,3.14])entrance(facade(b,0,6.09),x,.79,2.13,2.19,false);
    for(const s of [-1,1]){
      const f=facade(b,0,4.205);
      for(let i=0;i<5;i++){
        const u=s*(7.42+1.93*i);
        f.arch(sand,u,.53,1.72,2.39,.027);
        f.arch(ink,u,.62,1.4,2.19,.058);
      }
      for(const x of [1.63,4.83])b.trim(ivory,x*s,1.83,6.17,.36,2.72,.42);
      for(const x of [5.97,4.61]){
        const top=x>5?21.21:28.18;
        const base=x>5?3.51:21.21;
        for(const t of [-1,1]){
          const z=t*(x>5?5.14:4.03);
          b.trim(chalk,s*x,(top+base)/2,z,.48,top-base,.56);
          pinnacle(b,s*x,z,top,.686,2.13,patina);
        }
      }
      for(const [x,z,y] of [[8.35,-.92,14.57],[13.47,-2.17,11.98]]){
        b.trim(sand,s*x,y+.51,z,3.61,1.02,3.63);
        for(const u of [-1.42,0,1.42])for(const v of [-1.42,0,1.42]){
          if(u||v)b.trim(ivory,s*x+u,y+2.07,z+v,.38,2.12,.38);
        }
        b.trim(chalk,s*x,y+3.17,z,3.74,.31,3.74);
        drum(b,s*x,z,4,[[y+3.31,2.48],[y+3.86,1.22,patina],[y+4.02,1.2,teal]]);
      }
    }
    // Pierced lantern with four corner turrets and a faceted, gilded finial.
    for(let k=0;k<4;k++){
      const a=k*PI/2;
      for(let i=-2;i<=2;i++){
        const u=i*1.33;
        b.trim(ivory,u*cos(a)+3.32*sin(a),29.66,3.32*cos(a)-u*sin(a),.54,2.96,.54);
      }
      const x=3.53*(cos(a)+sin(a)),z=3.53*(cos(a)-sin(a));
      drum(b,x,z,6,[[28.18,.97],[30.91,.86,stone,ivory],[31.25,1.02,ivory],
        [32.87,.18,patina],[33.43,.06,gold]]);
    }
    b.trim(chalk,0,31.21,0,7.77,.46,7.77);
    drum(b,0,0,6,[[28.18,2.34],[31.42,2.35,shadow],[31.42,4.34,patina],
      [33.14,2.71,teal,patina],[33.44,2.86,gold],[35.1,2.45,stone,ivory],
      [35.37,2.74,ivory],[37.17,1.1,patina,teal],[37.46,1.14,bronze],
      [37.83,.73,gold],[41.89,.156,bronze],[42.13,.24,gold]]);
    star(b,43.24,0xe08a1c,0xffdc56);
  }
  LM.stalinK=monument(riverTower,b=>riverTower(b,true));
  LM.stalin=monument(residential,b=>residential(b,true));
  LM.mfa=monument(ministry,b=>ministry(b,true));
})();
