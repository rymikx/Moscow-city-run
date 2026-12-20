// The last two landmarks of the compressed Tverskaya route. +Z is the
// street facade, -X is the end that the player sees first.
(() => {
  const {PI,cos,sin}=Math;
  const {monument,facade,drum,lettering,archway,sculpture,horse}=SquareArchitecture;
  const chalk=0xfff0d7,cream=0xe6cfab,sand=0xba9672,stone=0xb69b87,
    mint=0x70b69d,sage=0x478978,green=0x275953,roof=0x28444c,
    iron=0x242931,bronze=0x474440,copper=0x8e7047,brass=0xcd9543,
    gilt=0xffd484,ink=0x1e2c40,glass=0x416680,sky=0x87b8c9;

  function disc(f,u,y,r,d,color,n=20){
    f.face(color,Array.from({length:n},(_,i)=>[u+r*cos(i*2*PI/n),y+r*sin(i*2*PI/n)]),d);
  }

  // Keystone and voussoirs follow the same spring line as the opening.
  function rim(f,x,y,r,w,d,count){
    const p=(j,radius)=>[x+radius*cos(j*PI/count),y+radius*sin(j*PI/count)];
    for(let i=0;i<count;i++){
      const radius=r+((i*2+1===count)?w*1.52:w);
      f.face(i%2?cream:chalk,[p(i,r),p(i,radius),p(i+1,radius),p(i+1,r)],d);
    }
  }

  function windowBay(f,u,y,w,h,detail){
    if(detail){
      f.strip(cream,u,y+.21,.066,h-.61,.142);
      f.strip(cream,u,y+h-.57*w,w-.57,.085,.148);
      f.strip(chalk,u,y-.22,w+.17,.116,.169);
      return;
    }
    f.arch(chalk,u,y-.12,w,h+.16,.033);
    f.arch(ink,u,y,w-.32,h-.16,.065);
    f.arch(glass,u,y+.21,w-.54,h-.55,.094);
    f.strip(sky,u,y+.25,w-.56,.34,.12);
    f.strip(chalk,u,y-.13,w+.22,.15,.143);
  }

  function pavilion(b,s,detail){
    const x=s*13.16;
    for(let j=0;j<4;j++){
      // End elevations are as important as the long facade along the road.
      const end=j%2,f=facade(b,j*PI/2,end?3.12:4.65,x,-.92,7);
      const n=end?4:3;
      for(let k=0;k<n;k++){
        const u=(k-(n-1)/2)*(end?2.03:1.75);
        windowBay(f,u,1.05,1.53,3.54,detail);
        windowBay(f,u,6.21,1.57,5.23,detail);
      }
      if(!detail)for(const h of [-1,1]){
        const u=h*(end?4.39:2.88);
        f.strip(cream,u,.58,.34,11.67,.155);
        f.strip(chalk,u,11.68,.49,.39,.189);
      }
    }
    if(detail)return;
    b.trim(mint,x,6.27,-.92,6.24,12.54,9.3);
    for(const [y,h,out,c] of [[.28,.56,.28,stone],[.65,.18,.38,cream],
      [5.26,.34,.37,chalk],[5.61,.14,.53,cream],[12.32,.39,.41,chalk],
      [12.69,.34,.78,cream],[12.96,.21,.69,green]]){
      b.trim(c,x,y,-.92,6.24+out,h,9.3+out);
    }
    // A ribbed copper cap on a light drum.
    drum(b,x,-.78,16,[[13.01,3.11],[13.31,3.18,chalk],[13.99,3.01,sage],
      [14.11,3.2,cream],[14.29,3.41,roof],[14.75,3.29,green,sage],
      [15.47,2.95,green,sage],[16.18,2.32,green,sage],[16.71,1.49,green,sage],
      [17.02,.52,green,sage],[17.31,.45,brass],[17.57,.22,roof],[18.45,.039,gilt]]);
    for(let i=0;i<16;i++){
      const f=facade(b,i*PI/8,3.07,x,-.78);
      f.strip(cream,0,13.4,.78,.46,.014);
      f.strip(green,0,13.46,.63,.31,.033);
    }
  }

  function gallery(b,detail){
    for(const s of [-1,1]){
      pavilion(b,s,detail);
      for(const a of [0,PI]){
        const f=facade(b,a,4.14,0,-.96,6);
        for(let i=0;i<3;i++){
          const x=s*(5.88+1.65*i);
          windowBay(f,x,1.05,1.36,3.48,detail);
          windowBay(f,x,6.19,1.38,3.56,detail);
        }
      }
      if(!detail){
        b.trim(sage,s*7.5,5.3,-.96,5.1,10.6,8.28);
        for(const y of [.4,5.36,10.57])b.trim(chalk,s*7.5,y,-.96,5.33,.4,8.76);
        b.shell(roof,[[10.75,2.68,-5.51,3.59,.08],[11.68,2.31,-3.3,1.38,.08]],s*7.5);
      }
    }
  }

  // The display coach, platform and rails run along the local X axis.
  // Their entire footprint must stay on the station side of the pavement.
  function platform(b,detail){
    const x=-10.64,z=6.17,w=10.72;
    const f=facade(b,0,1.17,x,z);
    if(detail){
      for(let i=-4;i<=4;i++)f.strip(chalk,i*1.09,1.65,.045,1.19,.127);
      for(let i=-2;i<=2;i++)f.strip(brass,i*2.18,1.29,.29,.096,.128);
      return;
    }
    b.trim(stone,x,.22,z,11.52,.44,4.46);
    for(const s of [-1,1]){
      b.trim(iron,x,.492,z+s*.85,11.42,.11,.14);
      for(const off of [-4.18,-3.16,3.16,4.18]){
        const wheel=facade(b,s<0?PI:0,1.01,x,z);
        disc(wheel,off,.868,.339,.02,iron,10);
        disc(wheel,off,.868,.158,.036,stone,10);
      }
    }
    b.trim(iron,x,1.07,z,w-.19,.28,2.08);
    b.trim(green,x,2.196,z,w,2.19,2.34,.16);
    b.trim(cream,x,1.49,z,w+.02,.13,2.39,.14);
    b.shell(roof,[[3.26,w/2+.06,z-1.22,z+1.22,.21],[3.58,w/2-.05,z-.93,z+.93,.17],
      [3.69,w/2-.26,z-.56,z+.56,.15]],x);
    for(let i=-4;i<=4;i++){
      const u=i*1.09;
      f.strip(cream,u,1.721,.932,1.281,.045);
      f.strip(ink,u,1.809,.783,1.109,.064);
      f.strip(sky,u,2.51,.771,.36,.078);
    }
    const end=facade(b,-PI/2,w/2,x,z);
    for(const side of [-1,1]){
      end.strip(ink,side*.5,1.94,.76,1.06,.044);
      end.strip(glass,side*.5,2.46,.68,.481,.062);
      disc(end,side*.64,1.49,.136,.06,0xe05d3a,10);
      const post=x+5.52*side;
      b.trim(iron,post,2.49,7.99,.16,4.17,.16);
      b.trim(green,post,4.45,6.21,.2,.26,4.36);
    }
    b.trim(roof,x,4.63,z,11.48,.24,4.57);
    for(let i=-5;i<=5;i++)b.trim(sage,x+i*1.06,4.79,z,.12,.12,4.49);
    b.trim(chalk,x,4.68,8.48,11.54,.112,.12);
  }

  // Give the clock a solid housing. Its edge is the first thing visible
  // when the tower enters the frame from the side.
  function clockCase(b){
    const p=(j,z)=>[2.24*cos(j*PI/20),19.41+2.24*sin(j*PI/20),z];
    for(let i=0;i<40;i++){
      const a=(i+.5)*PI/20;
      b.panel(green,[p(i,4.11),p(i+1,4.11),p(i+1,5.25),p(i,5.25)],[cos(a),sin(a),0]);
    }
    disc(facade(b,PI,-4.11),0,19.41,2.24,0,sage,40);
    const clock=facade(b,0,5.26);
    for(const [r,d,c] of [[2.24,0,chalk],[2.01,.028,green],[1.76,.058,brass]])
      disc(clock,0,19.41,r,d,c,40);
  }

  function station(b){
    gallery(b,false);
    platform(b,false);
    b.trim(mint,0,8.01,-.52,10.04,16.02,10.76);
    const f=facade(b,0,4.86);
    f.arch(chalk,0,3.54,8.48,11.86,.075);
    f.arch(green,0,3.63,7.92,11.36,.104);
    f.arch(ink,0,3.76,7.4,10.85,.126);
    f.arch(glass,0,4.18,7.08,10.24,.148);
    rim(f,0,10.91,3.92,.36,.169,15);
    for(let i=-3;i<=3;i++){
      const u=i*.93;
      f.strip(cream,u,4.04,.126,6.74+Math.sqrt(12.54-u*u),.193);
    }
    for(const y of [5.71,8.21,10.91])f.strip(cream,0,y,7.37,.139,.204);
    for(const s of [-1,1]){
      const end=facade(b,s*PI/2,5.02,0,-.52,6);
      for(let j=-2;j<=2;j++)windowBay(end,1.94*j,12.17,1.56,2.91,false);
      end.strip(cream,0,11.86,10.76,.23,.162);
      const x=s*4.54;
      b.trim(chalk,x,7.97,4.98,.61,15.94,.56);
      b.trim(sage,x,12.69,5.29,.34,5.79,.19);
      b.trim(cream,x,15.67,4.99,.94,.46,.89);
    }
    for(let i=0;i<5;i++){
      const d=2.49-i*.39;
      b.trim(i%2?stone:cream,0,.084+i*.168,4.85+d/2,9.36-.19*i,.168,d);
    }
    for(let i=-2;i<=2;i++){
      const u=1.48*i;
      f.strip(cream,u,.84,1.47,3.53,.042);
      f.strip(ink,u,.86,1.26,3.44,.089);
      f.strip(glass,u,1.29,1.14,2.84,.12);
      f.strip(brass,u,.84,.069,3.31,.18);
    }
    b.trim(roof,0,4.48,6.05,8.91,.25,2.62);
    b.trim(cream,0,4.58,7.38,8.97,.167,.172);
    for(const x of [-4.11,4.11])drum(b,x,6.71,8,[[.68,.196],[1.13,.192,green],
      [1.31,.124,cream],[4.07,.116,green],[4.38,.237,brass]]);
    b.trim(chalk,0,16.04,-.52,10.71,.32,11.38);
    b.trim(green,0,16.86,-.52,10.24,1.32,11.21);
    b.trim(chalk,0,17.58,-.52,10.67,.23,11.58);
    lettering(b,'БЕЛОРУССКИЙ',0,5.113,0,16.88,.665,gilt,roof,true);
    b.shell(roof,[[17.69,5.22,-6.14,5.18,.15],[18.77,3.94,-4.76,3.58,.2]]);
    b.trim(sage,0,18.48,3.92,4.96,2.11,2.61);
    clockCase(b);
    for(const x of [-2.26,2.26])b.trim(cream,x,18.52,5.31,.39,1.72,.31);
  }

  LM.station=monument(station,b=>{
    gallery(b,true);
    platform(b,true);
    for(const s of [-1,1]){
      const end=facade(b,s*PI/2,5.02,0,-.52);
      for(let j=-2;j<=2;j++)windowBay(end,1.94*j,12.17,1.56,2.91,true);
    }
    const f=facade(b,0,4.86);
    for(let j=-2;j<=2;j++){
      for(const s of [-1,1])f.strip(gilt,1.48*j+s*.126,1.83,.054,.46,.215);
      f.strip(cream,1.48*j,3.33,1.22,.095,.193);
    }
    for(let j=-4;j<=4;j++){
      const a=PI/2+j*PI/10;
      const p=(r,t)=>[r*cos(a+t),10.91+r*sin(a+t)];
      f.face(chalk,[p(.46,-.064),p(3.5,-.014),p(3.5,.014),p(.46,.064)],.219);
    }
    disc(f,0,10.91,.57,.235,brass);
    disc(f,0,10.91,.39,.249,chalk);
  },g=>{
    const dial=new THREE.Mesh(SquareArchitecture.dial,CLK);
    dial.scale.setScalar(1.622/dial.geometry.parameters.radius);
    dial.position.set(0,19.41,5.346);
    g.add(dial);
  });


  // A pair on each side of the opening, repeated on the reverse, plus
  // two on each short end. Keep the shafts free of the relief behind.
  function column(b,x,z){
    drum(b,x,z,10,[[0,.818],[1.26,.818,stone],[1.49,.847,cream],
      [1.69,.756,bronze],[1.89,.699,iron],[2.04,.618,copper],
      [10.78,.526,iron,bronze],[10.98,.59,copper],[11.17,.732,bronze],
      [11.53,.738,iron],[11.69,.82,copper],[11.91,.833,cream]]);
  }

  function guard(b,x){
    const sweep=sculpture(b,x,1.92,2.38,0,6);
    for(const s of [-1,1]){
      sweep(iron,[[s*.34,.02,.22,.33],[s*.28,.2,.17],[s*.31,1.16,.19],
        [s*.26,1.42,.156],[s*.2,1.97,.25]]);
    }
    sweep(bronze,[[0,1.42,.71,.39],[0,2.13,.436,.326],[0,2.83,.646,.414],
      [0,3.04,.39,.295],[0,3.21,.17]]);
    sweep(copper,[[0,2.03,.473,.348],[0,2.17,.476,.353]]);
    sweep(bronze,[[0,3.06,.143],[0,3.21,.249],[0,3.54,.275],[0,3.72,.143]]);
    sweep(iron,[[0,3.47,.36],[0,3.78,.258],[.06,4.07,.043]]);
    sweep(iron,[[-.497,2.91,.144],[-.657,2.37,.156],[-.854,2.46,.11]]);
    sweep(bronze,[[.5,2.86,.164],[.786,2.56,.141],[.83,2.93,.115]]);
    sweep(copper,[[.84,.076,.046],[.84,4.13,.046],[.84,4.26,.11],[.84,4.54,.009]],.15);
    const shield=facade(b,0,2.874,x);
    for(const [r,d,c] of [[.698,0,copper],[.63,.036,iron],[.398,.062,bronze],[.147,.091,brass]])
      disc(shield,-.551,3.89,r,d,c,12);
  }

  function victory(b){
    const deck=17.36;
    b.trim(cream,0,16.98,0,10.36,.62,5.32);
    b.trim(bronze,0,17.29,0,10.68,.14,5.65);
    const statue=sculpture(b,0,deck+.71,-1.27,0);
    statue(bronze,[[0,0,.79,.51],[0,.66,.55,.39],[.044,1.63,.39,.28],
      [0,2.29,.58,.36],[0,2.56,.178,.189]]);
    statue(copper,[[0,2.46,.136],[0,2.66,.25],[0,2.93,.244],[0,3.08,.054]]);
    statue(bronze,[[-.46,2.29,.17],[-.91,2.54,.142],[-1.28,3.31,.102]]);
    statue(bronze,[[.41,2.28,.183],[.86,1.951,.134],[1.24,2.08,.117]]);
    const wreath=facade(b,0,-1.27);
    for(let i=0;i<14;i++){
      const point=(k,r)=>[-1.32+r*cos(k*PI/7),deck+4.41+r*sin(k*PI/7)];
      const p=[point(i,.326),point(i,.49),point(i+1,.49),point(i+1,.326)];
      wreath.face(i%2?copper:brass,p,.042);
      b.panel(bronze,p.map(([x,y])=>[x,y,-1.312]),[0,0,-1]);
    }
    b.trim(iron,0,deck+.73,-1.17,1.916,.533,1.74,.22);
    b.trim(copper,0,deck+1.11,-.56,1.82,.38,.42,.19);
    for(const s of [-1,1]){
      const wheel=facade(b,s*PI/2,1.021,0,-1.15);
      for(const [r,d,c] of [[.715,0,iron],[.584,.033,copper],[.441,.067,bronze],[.131,.092,brass]])
        disc(wheel,0,deck+.718,r,d,c,14);
      for(let j=0;j<3;j++){
        const x=s*(.76+1.55*j),z=1.28-j*.46;
        const sweep=sculpture(b,x,deck,z,-PI/2+s*(.097+j*.275),6);
        horse(sweep,bronze,iron,copper,iron);
        const tie=(u,y,v)=>[u,deck+y,v];
        const pts=[tie(s*.39,2.12,-1.27),tie(x,1.42,z+.56),
          tie(x,1.48,z+.56),tie(s*.39,2.181,-1.27)];
        for(const sign of [-1,1])b.panel(copper,pts,[sign,0,0]);
      }
    }
  }

  function triumph(b){
    // Spring at 7.15, crown at 11.55. No foundation crosses the passage.
    archway(b,0,0,0,0,8.8,11.8,3.64,cream,cream,sand);
    for(const s of [-1,1]){
      const x=7.29*s;
      b.trim(cream,x,6.661,0,5.78,10.322,3.64);
      b.trim(stone,x,.684,0,5.78,1.368,7.29);
      b.trim(chalk,x,1.443,0,5.83,.15,7.49);
      b.trim(stone,x,1.719,2.31,2.19,.402,1.529);
      guard(b,x);
      for(const k of [-1,1]){
        for(const u of [5.43,9.23])column(b,s*u,k*2.886);
        column(b,s*10.99,k*1.319);
      }
    }
    for(const [y,h,w,d,c] of [[11.987,.367,23.91,7.79,chalk],
      [12.49,.696,23.38,7.31,stone],[12.956,.264,24.07,7.89,cream],
      [13.216,.284,24.254,8.081,chalk],[14.817,2.923,22.94,6.97,cream],
      [16.34,.169,23.28,7.34,stone],[16.558,.298,23.76,7.656,chalk]]){
      b.trim(c,0,y,0,w,h,d);
    }
    for(const a of [0,PI]){
      const f=facade(b,a,1.821);
      rim(f,0,7.15,4.398,.502,.087,16);
      for(const s of [-1,1]){
        f.strip(chalk,s*4.652,1.47,.489,5.73,.064);
        f.strip(stone,s*4.768,7.057,.726,.231,.093);
        f.strip(iron,s*7.32,7.22,2.869,3.773,.059);
        f.strip(bronze,s*7.32,7.356,2.64,3.482,.082);
        disc(f,s*7.32,9.69,.761,.101,copper);
        disc(f,s*7.32,9.69,.624,.136,iron);
      }
      const top=facade(b,a,3.491);
      top.strip(sand,0,13.49,11.93,2.63,.031);
      top.strip(iron,0,13.669,11.55,2.27,.064);
      for(const s of [-1,1]){
        top.strip(stone,s*8.637,13.64,4.14,2.33,.038);
        top.strip(chalk,s*8.637,13.84,3.774,1.93,.084);
        disc(top,s*8.637,14.814,.786,.118,copper);
        disc(top,s*8.637,14.814,.621,.149,bronze);
      }
      lettering(b,'МОСКВА',a,3.58,0,14.801,.993,gilt,bronze,true);
    }
    victory(b);
  }

  LM.arch=monument(triumph,b=>{
    for(const angle of [0,PI]){
      const relief=facade(b,angle,1.96);
      for(const s of [-1,1]){
        for(let i=-2;i<=2;i++){
          const x=s*7.32+i*.446,y=7.57+.23*cos(i*2);
          relief.face(copper,[[x-.168,7.52],[x+.169,7.52],[x+.11,y+.95],[x-.104,y+.95]],.026);
          disc(relief,x,y+1.11,.146,.069,iron,7);
        }
        const attic=facade(b,angle,3.69);
        for(let i=0;i<10;i++){
          const x=s*(3.91+.173*i),y=14.32+.014*i*i;
          attic.face(brass,[[x,y],[x-.086*s,y+.286],[x+.086*s,y+.408],[x+.143*s,y+.127]],.018);
        }
      }
      const frieze=facade(b,angle,3.669);
      for(let j=-20;j<=20;j++)frieze.strip(chalk,j*.557,12.48,.268,.286,.057);
    }
  });
})();
