// Okhotny Ryad. The long front is +Z. Both ends are finished because the
// same hotel appears on opposite sides of the street in different zones.
(() => {
  const {monument,facade,drum,flag}=SquareArchitecture;
  const {PI}=Math;
  const ash=0xbcb2a2,stone=0xe1d6c3,pearl=0xffeed2,limestone=0xe7be88,
    ochre=0xc48e59,shadow=0x76504a,granite=0x613f40,iron=0x283345,
    pane=0x334962,sky=0x56718a,brass=0xc99445,gilt=0xffcc66,green=0x275953;

  // Separate the frame and glazing from the close-range glazing bars.
  function windowBay(f,u,y,w,h,tone,detail,depth=0){
    if(detail){
      f.strip(stone,u,y,.047,h,depth+.079);
      f.strip(stone,u,y+h*.68,w,.049,depth+.08);
    }else{
      f.strip(tone,u,y-.09,w+.18,h+.2,depth+.024);
      // Slight variation in the reflections without consuming route randomness.
      const k=Math.round(u*11+y*17);
      const glass=k%7===0?0x907b66:k%3===0?0x293d53:pane;
      f.strip(glass,u,y,w,h,depth+.045);
      f.strip(sky,u,y+h*.7,w,h*.3,depth+.058);
    }
  }

  function lobby(f,span,count,y,h,detail){
    const step=span/count;
    for(let i=0;i<count;i++){
      const u=(i-(count-1)*.5)*step;
      if(detail){
        f.strip(brass,u,y,.054,h,.108);
        f.strip(brass,u,y+h*.73,step-.25,.054,.11);
        for(const s of [-1,1])f.strip(gilt,u+.14*s,y+.65,.054,.42,.12);
      }else{
        f.strip(iron,u,y,step-.11,h,.027);
        f.strip(pane,u,y+.08,step-.28,h-.18,.051);
        f.strip(sky,u,y+.75*h,step-.28,.21*h,.065);
      }
    }
  }

  function steps(b,width,z,depth){
    for(let i=0;i<5;i++){
      const run=depth-i*.32;
      b.trim(i===4?stone:ash,0,.074+i*.148,z+run/2,width-.21*i,.148,run);
    }
  }

  function dumaFacade(b,detail){
    for(const dir of [0,PI]){
      const f=facade(b,dir,5.25);
      for(let i=-8;i<=8;i++){
        const u=i*1.82;
        for(let j=0;j<5;j++)windowBay(f,u,3.54+j*1.68,1.08,1.2,ash,detail);
        windowBay(f,u,12.41,1.01,.92,stone,detail);
        if(Math.abs(i)>3)windowBay(f,u,.74,1.05,1.74,shadow,detail,.15);
      }
      if(dir===0){
        lobby(facade(b,0,5.82),10.57,5,.74,1.92,detail);
        if(!detail)for(let k=-8;k<=8;k++){
          f.strip(shadow,k*1.82,3.29,1.21,.1,.132);
          f.strip(stone,k*1.82,11.64,1.27,.13,.13);
        }
      }
    }
    for(const side of [-1,1]){
      const f=facade(b,side*PI/2,16.28);
      for(let k=-2;k<=2;k++){
        const u=k*1.84;
        windowBay(f,u,.75,1.03,1.65,shadow,detail,.11);
        for(let j=0;j<5;j++)windowBay(f,u,3.54+j*1.68,1.05,1.2,ash,detail);
        windowBay(f,u,12.41,1,.92,stone,detail);
      }
    }
  }

  function duma(b){
    b.trim(granite,0,1.55,0,32.74,3.1,10.76);
    b.trim(0x9b958d,0,8.48,0,32.56,10.86,10.5);
    for(const [y,h,w,d,c] of [[.18,.36,33.02,10.92,shadow],[3.14,.24,32.94,11.14,stone],
      [11.99,.29,32.99,11.28,stone],[12.24,.15,32.81,10.91,ash],
      [13.71,.36,33.14,11.37,pearl],[13.97,.18,33.34,11.48,ash]]){
      b.trim(c,0,y,0,w,h,d);
    }
    // Continuous limestone piers alternate with recessed vertical bands.
    for(let i=-9;i<9;i++){
      const x=(i+.5)*1.82;
      const heavy=[2.5,7.5,8.5].includes(Math.abs(i+.5));
      const d=heavy?.64:.42;
      b.trim(stone,x,7.55,5.2+d*.5,heavy?.69:.36,8.68,d);
      b.trim(ash,x,3.51,5.2+d*.5,heavy?.78:.45,.47,d+.13);
      if(heavy)b.trim(ash,x,7.85,5.23+d,.29,7.94,.09);
    }
    for(const s of [-1,1]){
      for(let i=-3;i<3;i++)b.trim(stone,s*16.27,7.51,(i+.5)*1.84,.32,8.62,.35);
      b.trim(ash,s*11.83,14.57,-.63,6.37,1.13,8.11);
      b.trim(stone,s*11.83,15.2,-.63,6.6,.19,8.32);
      for(let k=-2;k<=2;k++)b.plate(iron,s*11.83+k*1.09,14.64,3.46,.82,.59);
    }
    for(let i=-4;i<=4;i++)b.plate(pane,i*1.28,14.75,2.81,.89,.73);
    b.trim(ash,0,14.7,-.8,12.41,1.48,7.15);
    b.trim(stone,0,15.46,-.8,12.69,.2,7.51);
    // Flat central entrance and deep stone canopy above the granite base.
    steps(b,13.3,5.64,2.38);
    b.trim(granite,0,1.77,5.47,12.34,2.15,.7);
    for(let k=-3;k<=3;k++)if(k!==0){
      const x=(k-Math.sign(k)*.5)*2.114;
      b.trim(shadow,x,1.71,6.06,.29,2.09,.72);
    }
    b.trim(iron,0,2.77,5.99,12.84,.19,2.08);
    b.trim(granite,0,3.08,6.01,12.89,.52,2.13);
    b.trim(brass,0,3.39,6.01,12.94,.084,2.17);
    b.trim(stone,0,13.08,5.38,4.35,2.14,.75);
    drum(b,0,0,8,[[15.5,.105],[19.71,.073,ash],[19.87,.058,gilt]]);
    flag(b,19.55,0,.83);
    dumaFacade(b,false);
  }

  function dumaDetails(b){
    dumaFacade(b,true);
    const f=facade(b,0,5.77);
    // Small gilded relief on the attic. No heraldic artwork or textures.
    for(const s of [-1,1]){
      for(let i=0;i<4;i++){
        const x=s*(.25+.23*i);
        f.face(brass,[[x,13.29],[x+s*.21,13.59],[x+s*.19,12.63+.08*i],[x,12.48+.08*i]],.04);
      }
      f.strip(brass,s*.19,13.13,.14,.53,.06);
      f.strip(brass,s*.31,13.56,.36,.15,.06);
    }
    f.face(gilt,[[-.27,13.31],[.27,13.31],[.19,12.78],[0,12.58],[-.19,12.78]],.07);
    for(const s of [-1,1]){
      const end=facade(b,s*PI/2,16.28);
      for(let i=1;i<7;i++)end.strip(shadow,0,.39+i*.37,10.74,.026,.102);
      for(let i=-2;i<=2;i++)end.strip(stone,i*1.84,11.64,1.41,.12,.08);
    }
    for(let j=1;j<=6;j++){
      const y=.32+j*.39;
      for(const sign of [-1,1])b.plate(shadow,sign*11.33,y,5.398,9.96,.033);
    }
    for(const sign of [-1,1]){
      const x=sign*5.77;
      b.plate(brass,x,1.94,5.862,.64,.79);
      for(let j=0;j<4;j++)b.plate(shadow,x,2.1-.094*j,5.884,.43,.042);
      for(let i=-3;i<=3;i++)b.side(iron,sign*15.05,14.61,-.58+i*1.03,.72,.69);
    }
    for(let i=-5;i<=5;i++)b.plate(gilt,i*1.09,2.71,7.045,.64,.051);
  }
  LM.duma=monument(duma,dumaDetails);

  // The top floors of the two ends deliberately differ in both height and
  // window rhythm. Recessed centre with an eight-column terrace in front.
  function hotelFaces(b,detail){
    const f=facade(b,0,4.35);
    lobby(f,12.48,7,.74,2.52,detail);
    for(let i=-5;i<=5;i++){
      const u=i*1.72;
      if(Math.abs(i)>3)windowBay(f,u,.92,1.08,2.07,ochre,detail);
      for(let j=0;j<6;j++){
        const y=4.21+j*1.78;
        windowBay(f,u,y,1,1.28,pearl,detail);
      }
      if(!detail){
        f.arch(pearl,u,14.95,1.58,2.61,.043);
        f.arch(shadow,u,15.01,1.27,2.29,.061);
        f.arch(pane,u,15.08,1.05,2.07,.08);
      }else f.strip(stone,u,15.08,.06,2.04,.105);
    }
    if(!detail){
      const back=facade(b,PI,5.25);
      for(let i=-8;i<=8;i++)for(let j=0;j<8;j++)back.strip(pane,i*1.8,1.13+j*2,1.08,1.27,.05);
    }
    for(const s of [-1,1]){
      const x=s*12.98;
      const front=facade(b,0,5.81,x);
      const side=facade(b,s*PI/2,16.3);
      for(const [wall,cols] of [[front,3],[side,5]]){
        for(let i=0;i<cols;i++){
          const u=(i-(cols-1)/2)*2.12;
          if(!detail){
            wall.arch(stone,u,.44,1.86,3.01,.04);
            wall.arch(iron,u,.49,1.59,2.79,.069);
            wall.arch(sky,u,.57,1.32,2.46,.092);
            wall.strip(brass,u,.49,.068,2.42,.106);
          }
          for(let j=0;j<7;j++){
            const y=4.21+j*1.78;
            if(s<0&&j>=5){
              if(!detail){
                wall.arch(pearl,u,y-.07,1.79,1.69,.06);
                wall.arch(shadow,u,y,1.53,1.53,.08);
                wall.strip(pane,u,y,1.08,1.12,.103);
              }
            }else windowBay(wall,u,y,1.22,1.28,stone,detail);
          }
        }
      }
      if(s>0){
        for(let j=0;j<2;j++)for(let i=-1;i<=1;i++)
          windowBay(front,i*2.12,16.74+j*1.74,1.16,1.27,pearl,detail);
        for(let j=0;j<2;j++)for(let i=-2;i<=2;i++)
          windowBay(side,i*2.12,16.74+j*1.74,1.16,1.27,pearl,detail);
      }
    }
  }

  function balcony(b,x,z,y,w){
    b.trim(pearl,x,y,z,w,.135,.78);
    b.trim(iron,x,y+.51,z+.33,w,.064,.076);
    const f=facade(b,0,z+.34,x);
    const n=Math.ceil(w/.31);
    for(let i=0;i<=n;i++)f.strip(iron,w*(i/n-.5),y+.056,.044,.46,.014);
    for(const sign of [-1,1]){
      const edge=facade(b,sign*PI/2,w/2,x,z);
      edge.strip(iron,0,y+.474,.73,.067,0);
      edge.strip(iron,-.29,y,.054,.51,0);
    }
  }

  function hotel(b){
    b.trim(limestone,0,9.05,-.45,32.6,18.1,9.6);
    b.trim(ochre,0,1.82,-.43,32.58,3.64,9.53);
    for(const [y,h,w,d,c] of [[.18,.36,32.89,10.03,shadow],[3.79,.32,32.93,10.27,stone],
      [14.68,.22,32.87,10.26,pearl],[17.71,.19,32.8,10.06,ochre],
      [18.02,.29,33.08,10.37,pearl],[18.27,.17,33.14,10.48,green]]){
      b.trim(c,0,y,-.44,w,h,d);
    }
    for(const s of [-1,1]){
      const x=12.98*s,top=s>0?20.17:18.44;
      b.trim(limestone,x,top/2,.32,6.64,top,10.98);
      for(const y of [3.83,12.73,16.41,top]){
        b.trim(pearl,x,y,.32,6.93,.19,11.31);
        b.trim(ochre,x,y-.17,.32,6.8,.12,11.18);
      }
      for(const dx of [-3.02,3.02])b.trim(stone,x+dx,8.29,5.86,.29,8.73,.19);
      b.trim(green,x,top+.18,.32,7.16,.16,11.47);
      if(s<0){
        // Recessed rooftop loggia on the left wing.
        b.trim(ochre,x,top+1.23,-.27,5.44,2.06,7.74);
        b.trim(pearl,x,top+2.28,-.27,5.85,.22,8.18);
        for(let k=-1;k<=1;k++)b.plate(pane,x+k*1.58,top+1.22,3.63,1.15,1.49);
      }else{
        b.trim(ochre,x,top+.74,-1.54,4.19,1.15,4.51);
        b.trim(stone,x,top+1.33,-1.54,4.53,.15,4.77);
      }
      for(let i=0;i<4;i++)balcony(b,s*8.46,4.72,5.84+i*1.78,2.22);
      for(let i=0;i<3;i++)balcony(b,x,6.15,5.84+i*3.56,s>0?5.93:2.08);
    }

    // Deep portico and paired doors are visible at the oblique running angle.
    steps(b,14.19,4.33,3.83);
    b.plate(ochre,0,6.89,4.369,13.37,6.84);
    b.trim(shadow,0,3.43,5.01,12.68,.24,1.57);
    b.trim(brass,0,3.58,5.06,12.84,.076,1.62);
    for(let i=0;i<8;i++){
      const x=(i-3.5)*1.8;
      drum(b,x,6.35,10,[[.72,.47],[1.13,.47,stone],[1.24,.39,pearl],
        [1.32,.34,ash],[9.74,.292,stone],[9.87,.42,pearl],[10.09,.45,ash]]);
    }
    b.trim(stone,0,10.24,5.65,14.14,.42,2.98);
    b.trim(ochre,0,10.58,5.69,14.41,.27,3.02);
    b.trim(pearl,0,10.82,5.68,14.72,.23,3.29);
    b.trim(green,0,10.99,5.68,14.79,.12,3.31);
    for(const s of [-1,1]){
      // Low stone parapets along the returns of the terrace.
      b.trim(pearl,7.23*s,11.38,5.81,.16,.68,2.73);
      b.trim(stone,7.23*s,11.76,5.81,.23,.12,2.82);
      b.trim(ochre,s*9.71,10.05,4.14,.42,16.02,1.27);
      for(let i=0;i<3;i++){
        const y=5.84+i*3.56;
        b.trim(pearl,s*16.52,y,0,.54,.146,10.36);
        b.trim(iron,s*16.71,y+.47,0,.073,.064,10.33);
      }
    }
    for(let i=0;i<=24;i++)b.plate(stone,(i-12)*.58,11.38,7.19,.15,.69);
    b.trim(pearl,0,11.75,7.14,14.62,.12,.17);
    hotelFaces(b,false);
  }

  function hotelDetails(b){
    hotelFaces(b,true);
    for(const s of [-1,1]){
      const side=facade(b,s*PI/2,16.3);
      for(let k=-2;k<=2;k++)for(let i=0;i<3;i++){
        const y=5.84+i*3.56;
        side.strip(ochre,k*2.12,y-.18,1.74,.11,.07);
        for(let j=-2;j<=2;j++)side.strip(iron,k*2.12+j*.38,y,.049,.46,.41);
      }
    }
    // Ground-floor glazing and metal fanlights wrap the corners.
    for(const s of [-1,1]){
      const side=facade(b,s*PI/2,16.3),end=facade(b,0,5.81,s*12.98);
      for(const [f,n] of [[side,2],[end,1]]){
        for(let i=-n;i<=n;i++){
          f.strip(brass,i*2.12,2.31,1.49,.064,.125);
          f.strip(iron,i*2.12,.51,1.49,.18,.13);
          for(const k of [-1,1])f.strip(iron,i*2.12+k*.43,.56,.052,1.72,.13);
        }
      }
      for(let k=-2;k<=2;k++)b.side(shadow,s*16.33,3.57,k*2.12,2.01,.14);
    }
    for(let i=-19;i<=19;i++)b.plate(stone,i*.37,10.58,7.22,.16,.17);
    for(let i=-5;i<=5;i++){
      const x=i*1.72;
      b.plate(stone,x,15.31,4.47,1.4,.11);
      for(let k=-2;k<=2;k++)b.plate(stone,x+.27*k,15.17,4.47,.085,.29);
    }
  }

  LM.hotel=monument(hotel,hotelDetails);
})();
