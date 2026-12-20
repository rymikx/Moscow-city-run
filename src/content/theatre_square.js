// Theatre Square. The hotel repeats on both sides of two other routes.
(() => {
  const {monument,facade,drum,lettering,horse,sculpture}=SquareArchitecture;
  const {PI,cos,sin}=Math;
  const stone=0xcebba5,pearl=0xffeed3,cream=0xeed6aa,ash=0x9d8a76,
    ochre=0xc89155,red=0x7b3934,slate=0x3e4959,iron=0x24283a,glass=0x334964,
    sky=0x6786a2,brass=0xc99343,gold=0xffd379,jade=0x266966,patina=0x458880;

  // Original ceramic seascape. Draw once, with deterministic glaze variation
  // so artwork never consumes the random sequence of the runner.
  function seascape(c,w,h){
    const ink='#193854',ivory='#fff1be',amber='#f1bd61',redTile='#ba543e';
    function shape(color,points,line=ink,width=3){
      c.beginPath();
      for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
      c.closePath();
      c.fillStyle=color;c.fill();
      if(width){c.strokeStyle=line;c.lineWidth=width;c.stroke();}
    }
    function disk(x,y,r,color){
      c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill();
    }
    c.fillStyle=ink;c.fillRect(0,0,w,h);
    for(let i=0;i<32;i++){
      const a=i*PI/16,b=a+PI/16;
      shape(['#387e92','#488b99','#479ca0','#56a6a7'][i%4],
        [412,133,412+530*cos(a),133+530*sin(a),412+530*cos(b),133+530*sin(b)],ink,0);
    }
    for(const [r,color] of [[115,ink],[111,amber],[103,'#b56341'],[99,ivory]])disk(412,133,r,color);
    for(const sign of [-1,1]){
      c.save();
      if(sign===1){c.translate(w,0);c.scale(-1,1);}
      shape('#639da5',[0,65,58,87,95,58,212,125,236,107,333,178,0,189]);
      for(let k=0;k<6;k++){
        const x=42+k*35,y=67+9*k+sign*18+15*sin(k*2);
        shape(k%2?amber:'#de9959',[x-19,180,x-19,y,x+19,y,x+19,180]);
        shape(k%2?redTile:'#304364',[x-25,y,x,y-37,x+25,y]);
        disk(x,y-38,4,amber);
        c.fillStyle=ink;
        for(let j=0;j<2;j++)c.fillRect(x-11+15*j,y+9,7,17);
      }
      for(let i=0;i<8;i++){
        const x=126+i*22,y=34+11*sin(i*1.3);
        shape(ivory,[x-5,y,x,y-6,x+5,y,x,y+6],ink,0);
      }
      c.restore();
    }
    shape('#9a483e',[222,146,304,171,493,164,571,131,522,199,283,198]);
    shape(amber,[222,146,377,173,571,131,545,153,366,187,255,164]);
    c.fillStyle=ink;c.fillRect(380,26,8,152);
    shape(ivory,[378,40,345,134,236,114,293,98]);
    shape('#f6cf84',[379,44,327,142,250,124,319,105]);
    shape('#fcf2ce',[389,36,526,140,423,155,404,103]);
    shape(redTile,[389,36,489,116,436,118]);
    shape(amber,[384,23,318,21,341,31,310,45,384,37]);
    for(let row=0;row<5;row++){
      const y=178+row*16;
      c.beginPath();c.moveTo(-50,y);
      for(let x=-50;x<w;x+=62)c.bezierCurveTo(x+14,y+16,x+45,y-18,x+62,y);
      c.lineTo(w+40,h);c.lineTo(-50,h);c.closePath();
      c.fillStyle=['#327e8e','#235571','#46a39e','#1a4466','#287385'][row];c.fill();
      c.lineWidth=3;c.strokeStyle=row%2?amber:ivory;c.stroke();
    }
    for(let y=0;y<h;y+=9)for(let x=0;x<w;x+=10){
      c.fillStyle=sin(x*15+y*6)>0?'rgba(246,236,176,.11)':'rgba(18,34,72,.12)';
      c.fillRect(x+(y%2)*4,y,9,8);
    }
    c.strokeStyle=amber;c.lineWidth=9;c.strokeRect(4,4,w-8,h-8);
  }
  const picture=new THREE.PlaneGeometry(13.44,4.48);
  let glaze;
  function hangPanel(g){
    if(!glaze)glaze=new THREE.MeshBasicMaterial({map:ctex(768,256,seascape)});
    const art=new THREE.Mesh(picture,glaze);
    art.name='ceramic-panel';
    art.position.set(0,15.28,6.45);
    g.add(art);
  }

  function stairs(b,width,z,steps){
    for(let i=0;i<steps;i++){
      const run=.34*(steps-i);
      b.trim(i===steps-1?stone:ash,0,.065+.13*i,z+run/2,width-.18*i,.13,run);
    }
  }

  function sash(f,x,y,w,h,detail,arched=false){
    if(detail){
      f.strip(stone,x,y,.048,h,.092);
      f.strip(stone,x,y+h*.68,w,.057,.094);
      return;
    }
    if(arched){
      f.arch(pearl,x,y-.08,w+.24,h+.22,.026);
      f.arch(glass,x,y,w,h,.051);
    }else{
      f.strip(cream,x,y-.09,w+.21,h+.22,.021);
      f.strip(glass,x,y,w,h,.052);
      f.strip(sky,x,y+h*.7,w,h*.3,.071);
    }
    f.strip(stone,x,y-.12,w+.31,.11,.08);
  }

  function hotelWindows(b,detail){
    function row(f,n,pitch,end){
      for(let i=-n;i<=n;i++){
        const x=i*pitch;
        if(end||Math.abs(i)>2)sash(f,x,.51,1.58,2.38,detail,true);
        for(let j=0;j<4;j++)sash(f,x,3.8+j*2.15,1.15,1.52,detail,j===3);
        if(end||Math.abs(i)>3)sash(f,x,12.76,1.15,1.84,detail,true);
        if(detail){
          f.face(jade,[[x-.64,11.98],[x,11.61],[x+.64,11.98],[x,12.35]],.085);
          f.face(gold,[[x-.22,11.98],[x,11.78],[x+.22,11.98],[x,12.18]],.11);
        }
      }
    }
    row(facade(b,0,5.6),7,2.08,false);
    for(const s of [-1,1])row(facade(b,s*PI/2,15.69),2,2.13,true);
    const lobby=facade(b,0,5.6);
    for(let i=-2;i<=2;i++){
      const x=i*1.9;
      if(detail){
        for(const k of [-1,1])lobby.strip(gold,x+k*.14,1.2,.051,.63,.123);
        lobby.strip(brass,x,.53,.049,2.15,.12);
      }else{
        lobby.strip(iron,x,.52,1.84,2.48,.036);
        lobby.strip(0x794435,x,.55,1.58,2.14,.056);
        lobby.strip(glass,x,.81,1.34,1.71,.075);
      }
    }
  }

  function metropol(b){
    b.trim(ash,0,1.64,0,31.38,3.28,11.2);
    b.trim(0xdbc899,0,9.21,0,31.38,11.86,11.2);
    for(const [y,h,lip,color] of [[.18,.36,.15,slate],[3.29,.21,.23,pearl],
      [3.47,.12,.17,jade],[11.54,.12,.18,stone],[12.41,.12,.14,jade],
      [14.96,.21,.24,cream],[15.18,.21,.32,patina]]){
      b.trim(color,0,y,0,31.38+2*lip,h,11.2+2*lip);
    }
    b.shell(slate,[[15.24,15.78,-5.62,5.62,.08],[16.36,14.31,-4.21,4.21,.13]]);
    hotelWindows(b,false);
    // The picture is mounted in front of the frame, below an undulating cornice.
    b.trim(jade,0,15.29,5.78,14.34,5.15,1.18);
    b.trim(brass,0,15.28,6.37,13.78,4.77,.095);
    const crest=facade(b,0,6.42);
    for(let i=0;i<13;i++){
      const a=i*PI/13,t=a+.14;
      const at=(u,r)=>[r*cos(u)*1.48,17.92+r*sin(u)];
      crest.face(i%2?jade:brass,[at(a,.34),at(a,1.22),at(t,1.22),at(t,.34)],.072);
    }
    crest.face(brass,Array.from({length:16},(_,i)=>[.36*cos(i*PI/8),17.99+.36*sin(i*PI/8)]),.081);
    const curve=x=>18.12+1.33*Math.exp(-x*x/11)+.54*cos(x*.85);
    const frame=facade(b,0,6.41);
    for(let i=0;i<32;i++){
      const a=(i-16)*.45,z=a+.45,y=curve(a),h=curve(z);
      frame.face(cream,[[a,17.7],[z,17.7],[z,h],[a,y]],0);
      frame.face(jade,[[a,y-.19],[z,h-.19],[z,h],[a,y]],.038);
      b.panel(patina,[[a,y,5.06],[z,h,5.06],[z,h,6.48],[a,y,6.48]],[0,1,0]);
    }
    for(const side of [-1,1]){
      for(const x of [side*7.28,side*15.22]){
        b.trim(cream,x,9.36,5.84,.77,12.15,.72);
        b.trim(jade,x,9.63,6.23,.22,10.82,.095);
        drum(b,x,5.88,8,[[15.35,.67],[15.64,.72,brass],[16.92,.55,stone],
          [17.02,.65,brass],[17.71,.47,patina],[18.06,.08,jade],[18.36,.063,gold]]);
      }
      // Two projecting oriels face the street with shallow copper caps.
      const x=side*10.4;
      b.shell(cream,[[3.48,1,5.39,5.87,.17],[4.13,1.23,5.39,6.52,.36],
        [14.86,1.23,5.39,6.52,.36]],x);
      const f=facade(b,0,6.52,x);
      for(let j=0;j<5;j++)sash(f,0,4.34+j*2.09,1.32,1.55,false,j===4);
      drum(b,x,5.88,12,[[14.8,1.31],[15.12,1.49,brass],[15.6,1.28,jade],
        [16.17,1.03,patina],[16.71,.51,jade],[16.9,.12,gold]]);
      for(let j=0;j<2;j++){
        const u=side*4.15,y=5.75+j*4.29;
        b.trim(stone,u,y,6.1,5.89,.16,1.18);
        b.trim(iron,u,y+.72,6.68,5.91,.094,.084);
        for(const k of [-1,1]){
          b.trim(iron,u+k*2.9,y+.39,6.68,.083,.69,.083);
          b.trim(iron,u+k*2.9,y+.72,6.14,.083,.094,1.12);
        }
      }
    }
    stairs(b,10.46,5.63,4);
    for(const x of [-4.97,-3.13,3.13,4.97]){
      b.trim(iron,x,1.51,6.79,.098,2.78,.11);
      b.trim(brass,x,2.75,6.79,.28,.22,.28);
    }
    b.trim(iron,0,2.92,6.73,10.96,.18,2.37);
    b.trim(jade,0,3.36,7.77,10.77,.84,.29);
    lettering(b,'МЕТРОПОЛЬ',0,7.93,0,3.38,.66,gold,iron,true);
  }
  LM.metropol=monument(metropol,b=>{
    hotelWindows(b,true);
    for(const side of [-1,1]){
      const f=facade(b,0,6.52,side*10.4);
      for(let j=0;j<5;j++)sash(f,0,4.34+j*2.09,1.32,1.55,true);
      for(const y of [5.75,10.04]){
        for(let k=-9;k<=9;k++){
          const x=side*4.15+k*.31;
          b.plate(iron,x,y+.38,6.705,.055,.67);
          if(k%2===0)b.plate(brass,x,y+.42,6.738,.144,.144,.051);
        }
      }
    }
  },hangPanel);

  const copper=0x346460,deep=0x203c43,verdigris=0x679184;
  function chariot(b){
    const deck=17.64;
    b.trim(ash,0,16.98,7.01,5.82,.88,3.54);
    b.trim(ash,0,17.33,7.01,6.65,.42,3.54);
    b.trim(stone,0,17.56,7.05,6.86,.16,3.76);
    for(const side of [-1,1]){
      for(let j=0;j<2;j++){
        const sweep=sculpture(b,side*(1.06+j*1.23),deck,7.26-j*.35,-PI/2+side*(.21+j*.31),6);
        horse(sweep,copper,deep,verdigris,iron);
      }
      const wheel=facade(b,side*PI/2,.83,0,6.16);
      for(const [r,d,c] of [[.61,0,deep],[.51,.03,verdigris],[.38,.051,copper],[.11,.062,brass]])
        wheel.face(c,Array.from({length:16},(_,i)=>[r*cos(i*PI/8),deck+.62+r*sin(i*PI/8)]),d);
    }
    b.trim(copper,0,18.43,6.16,1.66,.47,1.54,.21);
    b.trim(verdigris,0,18.81,6.62,1.61,.48,.56,.14);
    const sweep=sculpture(b,0,18.59,6.12,0);
    // Draped charioteer, raised arm and the reins fanning out to the team.
    sweep(copper,[[0,0,.52,.33],[.02,.52,.38,.26],[0,1.14,.27,.21],[0,1.62,.45,.28],[0,1.82,.15]]);
    sweep(verdigris,[[0,1.78,.11],[0,2.01,.22],[0,2.21,.19],[0,2.29,.022]]);
    sweep(copper,[[-.32,1.63,.19],[-.65,1.79,.138],[-.88,2.29,.094],[-.92,2.46,.06]]);
    sweep(copper,[[.27,1.63,.18],[.72,1.33,.121],[1.13,1.45,.086]]);
    for(const s of [-1,1]){
      sweep(verdigris,[[.93,1.39,.031],[s*.86,.92,.034],[s*2.39,.65,.023]],.66);
      sweep(copper,[[s*.18,2.1,.12],[s*.28,2.28,.072],[s*.31,2.43,.007]]);
    }
  }

  function theatreWindows(b,detail){
    const front=facade(b,0,3.6);
    for(let i=-3;i<=3;i++){
      const x=i*2.51;
      if(!detail){
        front.arch(ash,x,1.03,2.18,4.27,.026);
        front.arch(iron,x,1.04,1.89,4.07,.062);
        front.strip(red,x,1.04,1.76,3.16,.082);
        front.strip(brass,x,4.09,1.84,.099,.098);
      }else{
        for(const s of [-1,1]){
          front.strip(0x542a2a,x+s*.43,1.36,.63,2.38,.11);
          front.strip(gold,x+s*.14,2.12,.061,.55,.13);
        }
      }
      sash(front,x,6.48,1.51,3.31,detail,true);
      if(!detail)front.strip(cream,x,10.48,1.54,.64,.04);
    }
    for(const side of [-1,1]){
      const wing=facade(b,0,4.17,side*12.69),end=facade(b,side*PI/2,16.09,0,-1.37);
      for(const [f,n] of [[wing,1],[end,2]]){
        for(let i=-n;i<=n;i++){
          const x=i*2.09;
          sash(f,x,.91,1.22,2.58,detail,true);
          sash(f,x,4.92,1.19,2.29,detail);
          sash(f,x,8.36,1.27,2.69,detail,true);
          if(!detail){
            f.strip(ash,x,12.05,1.13,.77,.028);
            f.strip(glass,x,12.13,.92,.55,.048);
            f.strip(stone,x,7.39,1.56,.127,.106);
          }else{
            f.strip(cream,x,12.14,.04,.54,.064);
            for(const s of [-1,1])f.strip(stone,x+s*.72,4.83,.078,2.48,.088);
          }
        }
        if(detail)for(let k=0;k<8;k++)f.strip(ash,0,.63+k*.44,2.09*(n*2+1),.033,.015);
      }
    }
  }

  function bolshoi(b){
    b.trim(0xb78f63,0,6.18,-1.58,19.5,12.36,10.36);
    b.trim(cream,0,5.72,3.63,18.76,.32,.7);
    b.trim(ash,0,11.67,3.64,19.04,.42,.71);
    for(const s of [-1,1]){
      const x=s*12.69;
      b.trim(0xdeb67d,x,6.67,-1.8,6.8,13.34,11.94);
      for(const [y,h,lip,color] of [[.24,.48,.11,ash],[4.12,.25,.17,stone],
        [4.33,.21,.23,pearl],[11.68,.22,.21,cream],[13.17,.23,.27,stone],[13.41,.26,.38,pearl]]){
        b.trim(color,x,y,-1.8,6.8+lip*2,h,11.94+lip*2);
      }
      b.shell(slate,[[13.51,3.52,-7.96,4.38,.07],[14.46,2.48,-6.76,3.16,.07]],x);
      for(const k of [-1,1]){
        b.trim(cream,x+k*3.12,8.73,4.22,.31,8.61,.28);
        b.trim(stone,x+k*3.12,2.16,4.19,.47,3.82,.29);
      }
    }
    b.trim(ochre,0,13.12,-2.17,17.97,1.62,10.74);
    b.shell(slate,[[13.88,9.29,-7.72,3.28,.14],[15.24,7.45,-6.14,1.88,.18]]);
    theatreWindows(b,false);

    // Eight freestanding columns and a real open portico, including side views.
    b.trim(stone,0,.52,5.86,19.66,1.04,4.54);
    stairs(b,20.36,8.13,8);
    for(let i=0;i<8;i++){
      const x=(i-3.5)*2.51;
      b.trim(ash,x,1.24,7.12,1.48,.4,1.48);
      drum(b,x,7.12,14,[[1.42,.77],[1.57,.79,stone],[1.73,.69,pearl],
        [1.85,.62,stone],[10.98,.49,pearl],[11.12,.58,stone],
        [11.39,.7,cream],[11.58,.75,pearl]]);
      b.trim(stone,x,11.7,7.12,1.57,.26,1.57);
    }
    for(const [y,h,w,d,color] of [[11.93,.27,19.56,4.85,pearl],[12.52,.98,19.22,4.51,cream],
      [13.08,.22,19.69,4.81,stone],[13.31,.2,20.06,5.02,pearl]]){
      b.trim(color,0,y,5.93,w,h,d);
    }
    const f=facade(b,0,8.45);
    f.face(cream,[[-10.03,13.4],[10.03,13.4],[0,17.49]],0);
    f.face(ochre,[[-8.23,13.71],[8.23,13.71],[0,16.99]],.04);
    for(const s of [-1,1]){
      b.panel(slate,[[0,17.49,8.45],[s*10.03,13.4,8.45],[s*10.03,13.4,2.89],[0,17.49,2.89]],[0,1,0]);
      f.face(stone,[[0,17.49],[s*10.03,13.4],[s*10.03,13.7],[0,17.79]],.083);
      f.face(pearl,[[0,17.79],[s*10.03,13.7],[s*10.14,13.82],[0,17.96]],.1);
    }
    chariot(b);
  }

  LM.bolshoi=monument(bolshoi,b=>{
    theatreWindows(b,true);
    const f=facade(b,0,8.6);
    // Winged relief above the portico.
    for(const s of [-1,1]){
      for(let j=0;j<6;j++){
        const x=s*(1.41+j*.73),y=15.99-j*.31;
        f.face(cream,[[s*.31,14.18],[x,y],[x+s*.55,y-.24],[s*.65,14.04]],.01*j);
      }
      f.face(pearl,[[0,15.14],[s*.41,15.93],[s*1.01,16],[s*.61,15.41]],.13);
      for(let i=0;i<8;i++){
        const x=(i-3.5)*2.51+s*.54;
        b.plate(cream,x,11.34,7.83,.37,.31,.093);
      }
    }
    f.face(stone,[[-.67,15.18],[.67,15.18],[.58,14.27],[0,13.92],[-.58,14.27]],.16);
    for(let i=-3;i<=3;i++){
      const x=i*2.51;
      f.face(brass,[[x-.27,12.49],[x,12.24],[x+.27,12.49],[x,12.74]],-.39);
      f.face(pearl,[[x-.15,12.49],[x,12.34],[x+.15,12.49],[x,12.64]],-.366);
    }
    for(let i=-25;i<=25;i++)b.plate(pearl,i*.38,12.94,8.29,.18,.19);
    for(let i=-3;i<=3;i++){
      b.trim(iron,i*2.51,10.48,5.85,.04,2.77,.04);
      drum(b,i*2.51,5.85,8,[[8.61,.06],[8.83,.29,brass],[9.36,.31,pearl],[9.57,.081,brass]]);
    }
  });
})();
