// Lubyanka Square, on opposite sides of the Theatre Square route.
// Each building also needs a finished end wall for the approach from 100 m.
(() => {
  const {PI,sin,cos}=Math;
  const {monument,facade,archway}=SquareArchitecture;
  const ochre=0xd49d54,honey=0xe6b46a,cream=0xffe6bc,sand=0xc59665,
    base=0x913e35,brick=0xad5443,wine=0x632f30,slate=0x414758,brass=0xc99443,
    glass=0x233349,sky=0x547291,iron=0x202c3a,pearl=0xffefd7;

  function stairs(b,z,width){
    for(let i=0;i<5;i++){
      const run=1.86-i*.31;
      b.trim(i===4?cream:sand,0,.065+i*.13,z+run/2,width-.14*i,.13,run);
    }
  }

  function offices(b,detail){
    function row(f,n,corner=false,center=false){
      const step=corner&&n===1?1.29:1.62;
      for(let i=-n;i<=n;i++){
        const u=step*i;
        // Deep red stone below the belt course, light surrounds above it.
        for(let j=0;j<7;j++){
          if(center&&j<2)continue;
          const y=[.68,2.77,5.25,7.26,9.24,11.22,13.4][j];
          const w=corner?.97:.84,h=j===6?1.06:j===2?1.48:1.28;
          if(detail){
            f.strip(j<2?brick:cream,u,y+.69*h,w,.055,.092);
            f.strip(j<2?brick:cream,u,y,.045,h,.091);
            if(j===2||j===5)f.strip(sand,u,y+h+.12,w+.32,.1,.093);
          }else{
            f.strip(j<2?wine:j===6?sand:cream,u,y-.09,w+.21,h+.21,.019);
            f.strip((i+2*j)%5===0?0x405169:glass,u,y,w,h,.043);
            f.strip(sky,u,y+h*.72,w,h*.28,.061);
            if(j>=2)f.strip(cream,u,y-.14,w+.33,.1,.074);
          }
        }
      }
      if(detail){
        for(let j=0;j<10;j++)f.strip(wine,0,.33+.424*j,(2*n+1)*step,.035,.01);
        for(let j=0;j<23;j++)f.strip(0xbb8144,0,4.91+.43*j,(2*n+1)*step,.029,.009);
      }
    }
    for(const s of [-1,1]){
      row(facade(b,s*PI/2,16.2,0,0),3,true);
      row(facade(b,0,6.08,s*14.175),1,true);
      row(facade(b,0,5.57,s*8.1),2);
    }
    row(facade(b,0,6.24),2,false,true);
    const doors=facade(b,0,6.24);
    for(let k=-1;k<=1;k++){
      const u=k*2.12;
      if(!detail){
        doors.arch(brick,u,.65,1.98,3.54,.06);
        doors.arch(wine,u,.65,1.79,3.4,.09);
        doors.arch(iron,u,.65,1.53,3.24,.104);
        doors.strip(0x643529,u,.65,1.43,2.31,.13);
        b.trim(wine,u,3.04,6.46,1.65,.17,.5);
      }else{
        for(const s of [-1,1]){
          doors.strip(0xa5603d,u+s*.35,.87,.51,1.83,.15);
          doors.strip(brass,u+s*.12,1.44,.045,.45,.16);
        }
        doors.strip(brass,u,3.1,.044,.76,.14);
        doors.strip(brass,u,3.46,1.35,.04,.14);
      }
    }
  }

  function lubyanka(b){
    // Recessed connecting wings, projecting end bays and a central risalit.
    for(const [x,w,front] of [[0,8.1,6.24],[-8.1,8.1,5.57],[8.1,8.1,5.57],
      [-14.175,4.05,6.08],[14.175,4.05,6.08]]){
      const z=(front-6)/2,d=front+6;
      b.trim(base,x,2.34,z,w,4.68,d);
      b.trim(x===0?honey:ochre,x,9.89,z,w,10.42,d);
      for(const [y,h,lip,color] of [[.22,.44,.12,wine],[4.49,.18,.16,brick],
        [4.73,.26,.23,cream],[12.98,.14,.12,sand],[14.93,.19,.19,cream],
        [15.16,.24,.31,sand],[15.38,.22,.38,cream]]){
        b.trim(color,x,y,z,w,h,d+2*lip);
      }
    }
    b.trim(slate,0,15.57,-.2,32.72,.22,12.46);
    b.trim(sand,0,16.23,-.33,30.96,1.2,10.18);
    b.trim(cream,0,16.87,-.33,31.25,.18,10.41);
    b.shell(slate,[[16.96,15.55,-5.43,4.76,.14],[17.71,14.31,-4.21,3.51,.13]]);
    for(let i=-10;i<=10;i++)b.plate(glass,i*1.41,16.25,4.79,.79,.64);
    for(const s of [-1,1]){
      for(let i=-3;i<=3;i++)b.side(glass,s*15.51,16.25,i*1.28-.3,.78,.64);
      for(const x of [4,12.14,16.07]){
        const z=x===4?6.28:6.11;
        b.trim(sand,s*x,9.76,z,.27,9.74,.22);
        b.trim(brick,s*x,2.46,z,.32,4,.21);
      }
      for(const y of [4.71,15.34])b.trim(cream,s*16.27,y,0,.32,.24,12.56);
    }
    stairs(b,6.29,8.32);
    b.trim(wine,0,4.33,6.4,7.61,.23,.91);
    // Stepped attic and a single axial dial, using the existing clock material.
    b.trim(ochre,0,16.31,5.21,9.06,1.73,2.01);
    b.trim(cream,0,17.26,5.28,9.4,.2,2.15);
    b.trim(honey,0,17.53,5.41,4.59,4.08,2.39);
    b.trim(sand,0,19.5,5.42,4.85,.21,2.55);
    b.trim(cream,0,19.72,5.42,5.07,.23,2.74);
    for(const [r,z,c] of [[1.79,6.64,sand],[1.66,6.67,cream],[1.52,6.7,slate]]){
      b.face(c,z,Array.from({length:40},(_,i)=>[r*cos(i*PI/20),17.55+r*sin(i*PI/20)]));
    }
    offices(b,false);
  }
  const clockDisk=new THREE.CircleGeometry(1.43,40);
  LM.lubyanka=monument(lubyanka,b=>{
    offices(b,true);
    for(let i=-38;i<=38;i++)b.plate(sand,.418*i,15.04,Math.abs(i)<10?6.49:Math.abs(i)<30?5.83:6.34,.19,.22);
    for(const s of [-1,1]){
      for(let i=0;i<3;i++)b.plate(wine,s*(2.76+i*.55),16.33,6.24,.32,.85);
      for(let i=0;i<23;i++)b.plate(cream,s*3.96,5.06+i*.42,6.41,.4,.32);
    }
  },g=>{
    const dial=new THREE.Mesh(clockDisk,CLK);
    dial.position.set(0,17.55,6.735);
    g.add(dial);
  });

  // Hand-drawn Cyrillic strokes. Solid returns keep the letters visible
  // from the street, even when the facade is nearly edge-on.
  function lettering(b,angle,distance,scale){
    const paths={
      Ц:[[0,1,0,0,.81,0,.81,1],[.81,0,1,0,1,-.2]],
      Д:[[0,-.2,0,0,1,0,1,-.2],[.09,0,.26,1,.84,1,.84,0]],
      Е:[[.82,1,0,1,0,0,.82,0],[0,.5,.69,.5]],
      Т:[[0,1,.94,1],[.47,1,.47,0]],
      С:[[.87,.81,.72,1,.17,1,0,.79,0,.2,.17,0,.72,0,.87,.19]],
      К:[[0,0,0,1],[0,.44,.84,1],[.27,.62,.86,0]],
      И:[[0,1,0,0,.86,1,.86,0]],
      Й:[[0,1,0,0,.86,1,.86,0],[.22,1.3,.41,1.18,.64,1.3]],
      М:[[0,0,0,1,.47,.39,.94,1,.94,0]],
      Р:[[0,0,0,1,.7,1,.86,.86,.86,.6,.7,.46,0,.46]]
    };
    const f=facade(b,angle,distance);
    const label=angle?'ЦДМ':'ДЕТСКИЙ МИР';
    for(const [j,glyph] of [...label].entries()){
      if(glyph===' ')continue;
      for(const path of paths[glyph])for(let i=2;i<path.length;i+=2){
        const x=path[i-2],y=path[i-1],dx=path[i]-x,dy=path[i+1]-y;
        const length=Math.hypot(dx,dy),c=dx/length,s=dy/length;
        const point=(u,v)=>[-2.15*sin(angle)+scale*((j-(label.length-1)/2)*1.24-.45+x+u*c-v*s),16.38+scale*(y-.52+u*s+v*c)];
        const pts=[point(-.061,-.099),point(length+.061,-.099),point(length+.061,.099),point(-.061,.099)];
        const xyz=([u,y],d)=>[cos(angle)*u+sin(angle)*(distance+d),y,
          -sin(angle)*u+cos(angle)*(distance+d)];
        for(let k=0;k<4;k++){
          const a=pts[k],t=pts[(k+1)%4],du=t[0]-a[0],dy=t[1]-a[1];
          b.panel(0x892428,[xyz(a,0),xyz(t,0),xyz(t,.13),xyz(a,.13)],
            [dy*cos(angle),-du,-dy*sin(angle)]);
        }
        f.face(0xc5202a,pts,.13);
      }
    }
  }

  function storeFront(b,detail,angle,n){
    const end=angle!==0,c=cos(angle),s=sin(angle);
    const depth=end?16.1:6.9,pitch=end?4.05:4.29;
    const f=facade(b,angle,depth);
    for(let i=-n;i<=n;i++){
      const u=i*pitch,entry=!end&&Math.abs(i)<=1;
      const inset=entry?1.96:.48,r=1.68;
      const window=facade(b,angle,depth-inset);
      const x=u*c+s*(depth-inset/2),z=-u*s+c*(depth-inset/2);
      if(!detail){
        archway(b,angle,x,z,0,3.54,12.76,inset,cream,sand,0xa57453);
        window.arch(iron,u,3.45,r*2+.12,9.23,.019);
        window.arch(i%3?0x47728a:0x37536c,u,3.56,r*2,9,.042);
        for(let l=-2;l<=2;l++){
          window.strip(l%2?0x35526b:0x587e97,u+l*.65,3.6,.59,7.23,.061);
          window.strip(brass,u+l*.65,10.84,.045,1.45-Math.abs(l)*.34,.075);
        }
        // Three recessed entrance bays and shop windows below the transoms.
        window.strip(entry?wine:iron,u,.54,3.51,2.88,.028);
        for(let k=-1;k<=1;k++){
          window.strip(entry?brass:0x53778b,u+k*1.08,.65,1.03,2.51,.049);
          window.strip(entry?0x443938:glass,u+k*1.08,.73,.89,2.21,.067);
        }
        if(!entry)window.strip(0x9b6247,u,0,3.54,.66,.033);
        window.strip(brass,u,3.4,3.47,.16,.085);
        for(let j=1;j<=3;j++)window.strip(iron,u,3.54+j*1.84,3.37,.13,.09);
        f.strip(0xc9946c,u,12.87,pitch-.34,.98,.021);
        for(let l=-1;l<=1;l++)f.strip(glass,u+l*1.13,13.01,.86,.7,.052);
        // Framed piers separate the openings along both street fronts.
        for(const sign of [-1,1]){
          const a=u+sign*(1.77+pitch/2)/2,w=pitch/2-1.77;
          const cx=a*c+s*(depth-inset/2),cz=-a*s+c*(depth-inset/2);
          b.trim(cream,cx,6.38,cz,end?inset:w,12.76,end?w:inset);
          f.strip(0xa3674c,a,0,w,.66,.025);
          f.strip(sand,a,10.61,w,.28,.037);
        }
      }else{
        for(let k=-2;k<=2;k++)window.strip(brass,u+k*.65,3.52,.045,7.37,.116);
        for(let j=0;j<4;j++)window.strip(brass,u,4.4+j*1.84,3.34,.052,.11);
        for(let j=0;j<10;j++){
          const a=j*PI/10,t=a+PI/10;
          const at=(p,h)=>[u+h*cos(p),10.74+h*sin(p)];
          f.face(j%2?sand:0xd9af81,[at(a,1.78),at(t,1.78),at(t,1.94),at(a,1.94)],.045);
        }
        for(const sign of [-1,1]){
          f.strip(pearl,u+1.86*sign,.74,.1,9.94,.062);
          window.strip(brass,u+sign*.53,.65,.065,2.63,.085);
        }
        for(let k=-1;k<=1;k++){
          if(entry)window.strip(brass,u+1.08*k+.24,1.36,.06,.49,.103);
          else{
            const v=u+1.08*k;
            window.strip([0xd15039,0xe3ab4a,0x269da5][k+1],v,.82,.67,.67,.086);
            window.strip(cream,v,.82,.09,.67,.094);
            window.strip(cream,v,1.25,.67,.094,.1);
          }
        }
        f.strip(sand,u,12.76,pitch-.24,.066,.055);
      }
    }
    if(!detail){
      lettering(b,angle,depth,end?.94:1.44);
      // A compact side inscription faces the approach on narrow screens.
      if(end)for(let j=0;j<4;j++){
        const u=sin(angle)*(.97+j*1.26),r=.52-j*.073;
        f.face([0xb73d31,brass,0x337984,brass][j],[[u-r,16.33],[u,16.33-r],
          [u+r,16.33],[u,16.33+r]],.044);
      }
    }
  }

  function arcade(b){
    // Leave space behind each arch, including a walk-in three-bay loggia.
    b.trim(0x71443a,0,6.38,-.75,31.24,12.76,11.38);
    for(const sign of [-1,1]){
      b.trim(honey,sign*11.03,6.38,5.67,9.18,12.76,1.5);
      b.trim(sand,sign*6.43,6.38,5.67,.42,12.76,1.5);
      b.trim(cream,sign*15.54,6.38,6.23,1.12,12.76,1.34);
      b.trim(cream,sign*15.86,6.38,-6.27,.48,12.76,.49);
    }
    stairs(b,6.89,14.4);
    // A continuous canopy marks the loggia from a low camera angle.
    b.trim(iron,0,3.54,6.72,13.39,.18,2.52);
    b.trim(brass,0,3.7,6.77,13.46,.17,2.55);
    b.trim(0x42545b,0,3.83,6.77,13.28,.1,2.41);
    for(let i=-16;i<=16;i++)b.plate(pearl,.39*i,3.54,8.01,.108,.103);
    b.trim(sand,0,.32,5.94,12.86,.64,1.96);
    b.trim(cream,0,15.3,.2,32.2,5.08,13.4);
    for(const [y,h,lip,color] of [[12.8,.12,.12,pearl],[13.97,.2,.21,sand],
      [14.2,.27,.39,pearl],[14.43,.17,.48,brass],[15.18,.14,.12,sand],
      [17.56,.16,.19,sand],[17.78,.23,.35,cream],[17.97,.19,.4,slate]]){
      b.trim(color,0,y,.2,32.2+lip*2,h,13.4+lip*2);
    }
    b.trim(0x53727d,0,18.48,-.32,28.69,.9,10.54);
    b.trim(slate,0,18.98,-.32,28.94,.16,10.82);
    for(let i=-12;i<=12;i++)b.plate(iron,1.13*i,18.47,4.98,1.02,.66);
    for(const angle of [0,PI/2,-PI/2])storeFront(b,false,angle,angle?1:3);
  }
  LM.detmir=monument(arcade,b=>{
    for(const angle of [0,PI/2,-PI/2]){
      storeFront(b,true,angle,angle?1:3);
      const f=facade(b,angle,angle?16.1:6.9);
      const n=angle?10:25;
      for(let k=-n;k<=n;k++){
        const u=.62*k;
        f.face(k%2?brass:0xa65037,[[u-.25,14.81],[u,14.57],[u+.25,14.81],[u,15.05]],.024);
      }
    }
  });
})();
