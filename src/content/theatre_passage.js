// The north side of Theatre Passage. The two entrances to Lubyanka
// and the historic department store face the approaching player.
(() => {
  const {PI,sin,cos}=Math;
  const {monument,facade,drum,archway,lettering}=SquareArchitecture;
  const cream=0xf6e3c2,stone=0xd6c6ae,ash=0x9b928a,granite=0x80504a,
    rust=0x583339,slate=0x334052,iron=0x202c3b,glass=0x274159,sky=0x678eaa,
    gold=0xe7b258,bronze=0x965728,ruby=0xd3172b,ivory=0xfff0cf;

  function metro(b){
    // All the way through the masonry, up to the recessed doors and fans.
    b.trim(cream,0,4.2,-1.16,17.4,8.4,5.36);
    b.trim(rust,0,4.16,1.58,17.4,8.32,.12);
    for(const side of [-1,1]){
      const x=side*4.12;
      archway(b,0,x,2.52,0,6.12,7.63,1.76,granite,ash,rust);
      b.trim(granite,side*7.94,3.815,2.52,1.52,7.63,1.76);
      b.trim(rust,side*7.94,.39,2.56,1.58,.78,1.93);
      b.trim(stone,x,.14,2.56,6.12,.28,1.84);
      b.trim(ash,x,.07,3.72,6.24,.14,.56);
      const f=facade(b,0,1.65,x);
      f.arch(iron,0,.28,6.1,7.06,.02);
      f.arch(sky,0,3.57,5.78,3.63,.045);
      f.strip(bronze,0,3.34,6.08,.23,.112);
      for(let j=-2;j<=2;j++){
        const u=j*1.17;
        f.strip(bronze,u,.31,1.1,3.02,.08);
        f.strip(glass,u,.63,.89,2.53,.1);
        f.strip(0x496884,u,2.38,.88,.78,.12);
      }
      f.strip(iron,0,4.25,5.95,.13,.115);
      // The pair of red M's remains visible with the relief switched off.
      for(const k of [-1,1])b.trim(bronze,x+k*.66,7.26,2.08,.071,.79,.07);
      b.trim(cream,x,6.09,2.08,2.1,1.87,.17,.1);
      lettering(b,'М',0,2.17,x,6.11,1.36,ruby,rust,true);
    }
    b.trim(granite,0,3.815,2.52,2.12,7.63,1.76);
    b.trim(rust,0,.39,2.56,2.15,.78,1.94);
    b.trim(granite,0,8.19,2.51,17.4,1.12,1.78);
    b.trim(stone,0,8.33,-.19,17.72,.24,7.7);
    b.trim(granite,0,8.96,-.19,17.47,1.12,7.33);
    b.trim(cream,0,9.54,-.19,17.89,.2,7.74);
    b.trim(slate,0,9.73,-.19,17.98,.2,7.86);
    b.trim(iron,0,8.99,3.54,8.06,1.08,.26);
    lettering(b,'ЛУБЯНКА',0,3.68,0,9,.78,ivory,bronze,true);
    // A continuous stone apron ties the steps to the separate marker.
    b.trim(ash,-1,.026,3.72,19.93,.052,2.3,.27);
    b.trim(stone,-1,.06,4.76,19.52,.04,.14);
    for(const x of [-8.35,-1,1,8.35]){
      drum(b,x,4.46,8,[[.05,.17],[.17,.17,iron],[.23,.118,bronze],
        [.76,.118,iron],[.84,.119,gold],[.91,.115,slate],[.96,.053,iron]]);
    }
    // Standalone double-sided marker on the approach.
    const x=-10,z=2.44;
    drum(b,x,z,12,[[0,.44],[.17,.44,iron],[.27,.33,bronze],[1.08,.24,iron],
      [1.18,.27,gold],[1.24,.15,slate],[6.62,.15,iron],[6.77,.25,bronze]]);
    for(const sign of [-1,1]){
      const a=sign*PI/2,u=-sign*z;
      const f=facade(b,a,sign*x);
      for(const [color,r,d] of [[iron,1.49,.14],[gold,1.41,.17],[ruby,1.32,.202]]){
        f.face(color,Array.from({length:32},(_,i)=>[u+r*cos(i*PI/16),8+r*sin(i*PI/16)]),d);
      }
      lettering(b,'М',a,sign*x+.21,u,8,1.52,ivory,rust,true);
    }
    for(let i=0;i<32;i++){
      const p=i*PI/16,q=(i+1)*PI/16;
      const point=(d,t)=>[x+d,8+1.49*sin(t),z+1.49*cos(t)];
      b.panel(iron,[point(-.14,p),point(.14,p),point(.14,q),point(-.14,q)],[0,sin(p),cos(p)]);
    }
    // Glazing on the side walls reads at the start of the approach.
    for(const sign of [-1,1]){
      const f=facade(b,sign*PI/2,8.7,0,-1.15);
      f.strip(granite,0,0,5.34,.83,.03);
      for(const u of [-1.57,0,1.57]){
        f.strip(iron,u,1.31,1.28,5.69,.035);
        f.strip(glass,u,1.48,1.06,5.36,.055);
        f.strip(sky,u,5.23,1.06,1.61,.072);
        for(let i=1;i<=3;i++)f.strip(bronze,u,1.42+1.32*i,1.08,.085,.085);
      }
    }
  }

  LM.metro=monument(metro,b=>{
    for(const side of [-1,1]){
      const x=side*4.12,f=facade(b,0,3.4,x),doors=facade(b,0,1.65,x);
      for(let i=0;i<16;i++){
        const p=PI*i/16,q=PI*(i+1)/16;
        const arc=(t,r)=>[r*cos(t),4.32+r*sin(t)];
        f.face(i%2?0xa16854:0x915c50,[arc(p,3.05),arc(p,3.39),arc(q,3.39),arc(q,3.05)],.034);
        doors.face(bronze,[arc(p,.42),arc(p,2.85),arc(p+.029,2.85),arc(p+.029,.42)],.128);
        doors.face(gold,[arc(p,2.62),arc(p,2.68),arc(q,2.68),arc(q,2.62)],.14);
      }
      for(const sign of [-1,1]){
        f.strip(0x986252,sign*3.22,.81,.32,3.51,.035);
        f.strip(cream,sign*3.28,4.15,.43,.14,.08);
      }
      for(let k=-2;k<=2;k++){
        doors.strip(gold,k*1.17+.28,1.32,.052,.75,.146);
        doors.strip(bronze,k*1.17,2.32,1.02,.09,.151);
        doors.strip(iron,k*1.17,3.58,.075,.68,.125);
      }
      for(let i=0;i<7;i++){
        const u=side*(1.55+i*1.03);
        b.plate(cream,u,7.99,3.41,.84,.042);
      }
      for(let i=0;i<4;i++){
        const u=side*(4.68+i*1.03);
        b.plate(rust,u,8.96,3.511,.88,.83);
        b.face(cream,3.53,[[u-.34,8.96],[u,8.61],[u+.34,8.96],[u,9.31]]);
      }
    }
    b.trim(bronze,0,3.31,3.6,.33,2.29,.34);
    b.trim('light',0,3.46,3.77,.26,1.77,.18);
    for(const y of [2.51,4.41])b.trim(iron,0,y,3.72,.53,.13,.5);
  });

  // Vertical window groups, separated by piers rising into stone pinnacles.
  const pitch=3.44,limestone=0xc4b9a5,shade=0x81796f,roof=0x33444f;
  function bay(f,u,detail,entrance){
    if(detail){
      for(const s of [-1,1]){
        f.strip(cream,u+s*1.38,.43,.09,13.56,.108);
        f.strip(0x9d8e74,u+s*.44,3.54,.065,10.36,.15);
      }
    }else{
      f.strip(iron,u,.33,2.96,15.46,.014);
      f.strip(entrance?bronze:glass,u,.46,2.61,2.73,.039);
    }
    for(let i=-1;i<=1;i++){
      const x=u+i*.85;
      if(!detail){
        f.strip(entrance?0x302929:0x35526a,x,.52,.78,2.47,.054);
        f.strip(entrance?0x5c4941:sky,x,2.42,.78,.56,.07);
        f.arch(cream,x,13.75,.85,1.98,.081,true);
        f.arch(glass,x,13.89,.66,1.69,.097,true);
      }else{
        f.strip(iron,x,14.01,.053,1.22,.13);
        if(entrance)f.strip(gold,x+.27,1.18,.047,.61,.09);
        else{
          f.strip(0xd0a76c,x,.53,.74,.28,.098);
          f.strip(i?0x9c5e40:0xd9b78c,x,1.06,.53,.57,.11);
          f.strip(bronze,x,.81,.062,.27,.12);
        }
      }
    }
    for(let j=0;j<5;j++){
      const y=3.57+j*2.06;
      if(!detail){
        f.strip((j+Math.round(u/pitch))%3?glass:0x3e5365,u,y,2.57,1.72,.035);
        f.strip(j%2?0x657c91:0x556e86,u,y+1.23,2.57,.49,.055);
        f.strip(ash,u,y-.22,2.71,.19,.075);
        f.strip(stone,u,y-.12,2.76,.089,.088);
      }else{
        f.strip(iron,u,y+1.16,2.57,.073,.12);
        f.strip(shade,u,y-.215,2.35,.055,.124);
        for(let i=-1;i<=1;i++)f.strip(cream,u+i*.82,y-.12,.17,.1,.134);
      }
    }
  }

  function spire(b,x,z,y,h,r){
    drum(b,x,z,4,[[y,r],[y+.21*h,r,shade],[y+.24*h,r*1.15,cream],
      [y+.33*h,r*.87,stone],[y+.38*h,r,cream],[y+.88*h,.07,roof],
      [y+.93*h,.091,gold],[y+h,.009,bronze]]);
  }

  // Gables with double stone coping, lancets and a quatrefoil in the apex.
  function gable(b,f,u,y,w,h){
    const peak=f.point(u,y+h,.04),back=f.point(u,y+h,-1.62);
    for(const s of [-1,1]){
      const x=u+s*w;
      b.panel(roof,[f.point(x,y,.04),peak,back,f.point(x,y,-1.62)],[0,1,0]);
    }
    const a=f.point(u-w,y,-1.62),c=f.point(u+w,y,-1.62);
    b.panel(shade,[a,back,c],[c[2]-a[2],0,a[0]-c[0]]);
    const triangle=(c,k,d)=>f.face(c,[[u-w*k,y],[u+w*k,y],[u,y+h*k]],d);
    triangle(shade,1,.04);
    triangle(cream,.94,.06);
    triangle(limestone,.85,.08);
    for(let i=-2;i<=2;i++){
      const x=u+i*w*.25;
      f.arch(shade,x,y,w*.18,h*(.42-.086*Math.abs(i)),.106,true);
      f.arch(glass,x,y+.035,w*.12,h*(.37-.086*Math.abs(i)),.118,true);
    }
    const center=y+h*.55;
    for(let i=0;i<4;i++){
      const a=i*PI/2;
      for(const [r,d,c] of [[.11,.14,cream],[.072,.152,slate]]){
        f.face(c,Array.from({length:8},(_,k)=>[u+w*(.088*cos(a)+r*cos(PI*k/4)),
          center+w*(.088*sin(a)+r*sin(PI*k/4))]),d);
      }
    }
  }

  function department(b){
    b.trim(limestone,0,7.99,0,30.96,15.98,11.44);
    b.trim(shade,0,.19,0,31.38,.38,11.83);
    b.shell(roof,[[15.94,15.52,-5.78,5.78,.13],[17.31,14.36,-4.59,4.59,.12]]);
    for(const [y,h,lip,color] of [[3.23,.23,.27,shade],[3.43,.13,.32,stone],
      [13.77,.16,.28,cream],[15.89,.2,.39,stone],[16.07,.15,.44,ash]]){
      b.trim(color,0,y,0,30.96+2*lip,h,11.44+2*lip);
    }
    const front=facade(b,0,5.72);
    for(let j=-4;j<=4;j++)bay(front,j*pitch,false,j===0);
    for(const sign of [-1,1]){
      const f=facade(b,sign*PI/2,15.48);
      for(let j=-1;j<=1;j++)bay(f,j*pitch,false,j===0);
      for(let j=-1.5;j<=1.5;j++){
        b.trim(stone,sign*15.65,8.06,j*pitch,.57,15.97,.48);
        b.trim(cream,sign*15.68,15.96,j*pitch,.76,.35,.64);
        spire(b,sign*15.65,j*pitch,16.12,2.4,.39);
      }
      gable(b,facade(b,sign*PI/2,15.98),0,16.11,4.69,4.42);
      b.trim(iron,sign*15.83,3.57,0,.77,.94,5.41);
      lettering(b,'ЦУМ',sign*PI/2,16.22,0,3.58,.71,gold,bronze,true);
      b.trim(roof,sign*15.99,2.98,0,1.62,.2,5.62);
      b.trim(gold,sign*16.76,3.03,0,.11,.075,5.68);
    }
    for(let i=-4.5;i<=4.5;i++){
      const x=i*pitch,large=Math.abs(i)===1.5||Math.abs(i)===4.5;
      const w=large?.72:.51,d=large?.96:.63;
      b.trim(stone,x,8,5.72+d/2,w,16,d);
      b.trim(cream,x,9.73,5.72+d,.21,12.61,.14);
      b.trim(shade,x,1.62,5.72+d*.56,w+.12,3.24,d+.12);
      for(const y of [3.38,13.8,15.99])b.trim(cream,x,y,5.72+d*.55,w+.21,.25,d+.22);
      spire(b,x,5.72+d*.54,16.11,large?4.65:2.97,large?.64:.43);
    }
    for(const sign of [-1,1]){
      const x=sign*3*pitch;
      gable(b,facade(b,0,6.11),x,16.09,4.66,3.8);
      spire(b,x,6.12,19.34,1.07,.17);
    }
    gable(b,facade(b,0,6.22),0,16.09,4.96,5.04);
    spire(b,0,6.24,20.61,1.54,.19);
    // Central marquise, lettering and fanlights.
    b.trim(iron,0,3.73,6.34,8.69,1.32,1.21);
    lettering(b,'ЦУМ',0,6.95,0,3.81,1.04,ivory,bronze,true);
    b.trim(roof,0,3.04,6.97,9.28,.19,2.69);
    b.trim(gold,0,3.08,8.29,9.31,.1,.085);
    for(const s of [-1,1]){
      b.trim(bronze,4.32*s,1.49,7.93,.11,2.98,.11);
      b.trim(shade,4.32*s,.29,7.93,.24,.58,.24);
    }
    for(let j=0;j<3;j++)b.trim(ash,0,.08+.16*j,6.6-j*.13,7.92-.18*j,.16,1.81-.26*j);
  }

  LM.tsum=monument(department,b=>{
    for(const angle of [0,PI/2,-PI/2]){
      const n=angle?1:4,f=facade(b,angle,angle?15.48:5.72);
      for(let i=-n;i<=n;i++)bay(f,i*pitch,true,i===0);
    }
    for(let i=-4.5;i<=4.5;i++){
      const x=pitch*i,d=[1.5,4.5].includes(Math.abs(i))?.96:.63;
      for(const s of [-1,1])b.plate(shade,x+s*.16,9.32,5.74+d,.044,11.62);
      for(let j=0;j<6;j++)b.plate(ash,x,4.12+j*1.96,5.81+d,.22,.21);
      for(const y of [3.81,13.42]){
        b.face(cream,5.87+d,[[x-.23,y],[x,y-.35],[x+.23,y],[x,y+.35]]);
        b.face(bronze,5.89+d,[[x-.12,y],[x,y-.19],[x+.12,y],[x,y+.19]]);
      }
    }
    for(let i=-12;i<=12;i++)b.plate('light',i*.351,3.008,8.343,.09,.062,0,ivory);
    for(let j=-2;j<=2;j++){
      const x=j*1.62;
      b.trim(bronze,x,2.91,7.02,.079,.12,2.44);
      b.face(roof,7.86,[[x-.64,2.93],[x+.64,2.93],[x,2.65]]);
    }
  });
})();
