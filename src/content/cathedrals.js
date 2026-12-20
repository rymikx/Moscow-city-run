// The same relief switch and facade coordinate system as the Kremlin towers.
// All dimensions are game units. +Z faces the street, -X faces the approach.
const CathedralArchitecture = (() => {
  const {monument,facade,drum}=SquareArchitecture;
  const {PI,sin,cos}=Math;
  const red=0xb43929,coral=0xd85a43,ochre=0xa63826,shadow=0x6a282a,
    chalk=0xfff1d8,cream=0xeed4b0,sand=0xc99c77,ink=0x252739,
    fir=0x126356,jade=0x21916b,mint=0x53b783,blue=0x2067ae,
    gold=0xf5af26,lemon=0xffdc55,ruby=0xd32f25;

  // Outlines of the bulbs. The intermediate rings turn with the ribs so the
  // coloured bands follow the surface continuously, even across the seam.
  const profile=[[0,.61],[.06,.78],[.18,.95],[.34,1],[.5,.87],
    [.65,.58],[.79,.29],[.93,.105],[1,.066]];
  function cupola(b,x,z,y,r,h,colors,twist=0,pattern='stripe'){
    const n=r<1.6?12:r<2?16:24;
    let last;
    for(const [row,[t,width]] of profile.entries()){
      const ring=Array.from({length:n},(_,i)=>{
        const a=i*2*PI/n+t*twist;
        const flute=i%2?1:.92;
        return [x+sin(a)*width*r*flute,y+t*h,z+cos(a)*width*r*flute];
      });
      if(last)for(let i=0;i<n;i++){
        const j=(i+1)%n,a=(i+.5)*2*PI/n+twist*t;
        const normal=[sin(a),0,cos(a)];
        const quad=[last[i],last[j],ring[j],ring[i]];
        if(pattern==='diamond'&&row>1&&row<7){
          const center=quad[0].map((_,k)=>quad.reduce((v,p)=>v+p[k],0)/4+normal[k]*r*.105);
          for(let k=0;k<4;k++)b.panel(colors[(i+row+(k%2))%colors.length],
            [quad[k],quad[(k+1)%4],center],normal);
        }else{
          const stripe=pattern==='scale'?Math.floor((i+row%2)/2)+row:Math.floor(i/2);
          b.panel(colors[stripe%colors.length],quad,normal);
        }
      }
      last=ring;
    }
    const top=y+h,s=Math.max(.56,Math.min(1.25,r*.55));
    drum(b,x,z,6,[[top-.1,.14*s],[top+.16*s,.14*s,gold],[top+.25*s,.07*s,lemon],
      [top+1.18*s,.055*s,gold]]);
    // Cross arms remain legible both along and across the road.
    for(const dir of [0,PI/2]){
      for(const sign of [-1,1]){
        const face=facade(b,dir+(sign<0?PI:0),.045*s,x,z);
        face.strip(gold,0,top+.73*s,.76*s,.113*s,0);
        face.strip(gold,0,top+.99*s,.4*s,.085*s,0);
      }
    }
  }

  // A low pointed scallop, with a second smaller recessed outline.
  function crest(f,x,y,w,h,d,outer,inner){
    function leaf(col,width,height,depth){
      const shape=[[-1,0],[1,0],[.94,.37],[.76,.58],[.45,.74],[0,1],
        [-.45,.74],[-.76,.58],[-.94,.37]];
      f.face(col,shape.map(([u,v])=>[x+u*width/2,y+v*height]),depth);
    }
    leaf(outer,w,h,d);
    leaf(inner,w*.77,h*.76,d+.028);
  }

  function arcade(b,x,z,angle,distance,width,count,y,height,paint){
    const f=facade(b,angle,distance,x,z,6),pitch=width/count;
    for(let i=0;i<count;i++){
      const u=(i+.5)*pitch-width/2;
      f.arch(chalk,u,y,pitch*.98,height,.035);
      f.arch(shadow,u,y,pitch*.8,height-.22,.067);
      f.arch(ink,u,y,pitch*.68,height-.42,.09);
      f.strip(paint,u,y,pitch*.68,.29,.12);
      f.strip(0x58403a,u,y+.43,pitch*.61,height*.27,.128);
      f.strip(sand,u,y+.4+height*.27,pitch*.66,.075,.15);
      for(const post of [-1,0,1])f.strip(cream,u+post*pitch*.2,y+.37,.075,height*.27+.05,.16);
      f.strip(cream,u,y+.29,pitch*.77,.12,.15);
    }
  }

  function belfry(b,x,z,y,r,roofHeight,kazan){
    const base=y+3.45;
    drum(b,x,z,8,[[y-.21,r*1.1],[y+.1,r*1.1,chalk],[y+.26,r,sand],
      [base-.44,r,kazan?coral:red],[base-.28,r*1.09,chalk],
      [base,r*1.14,kazan?coral:cream],[base+.25,r*1.19,jade],
      [base+.76,r,fir,mint],[base+roofHeight,.23,fir,mint]]);
    for(let i=0;i<8;i++){
      const f=facade(b,i*PI/4,r*cos(PI/8),x,z);
      f.arch(chalk,0,y+.28,r*.76,2.7,.04,true);
      f.arch(ink,0,y+.36,r*.58,2.37,.07,true);
      f.strip(gold,0,y+1.55,.085,.84,.098);
      f.face(gold,[[-.38,1.05],[.38,1.05],[.2,1.71],[-.2,1.71]].map(([u,v])=>[u,y+v]),.12);
      f.strip(cream,0,y+.97,.88,.12,.15);
      // The roof openings sit on the sloping facets, above the bells.
      const a=i*PI/4;
      for(const t of [.18,.47,.71]){
        const v=base+.76+t*(roofHeight-.76);
        const d=(r+(.23-r)*t)*cos(PI/8);
        const opening=facade(b,a,d,x,z,6);
        const w=(1-t)*.67;
        opening.arch(cream,0,v,w,w*1.35,.04);
        opening.arch(fir,0,v,w*.65,w,.08);
      }
    }
    cupola(b,x,z,base+roofHeight-.08,.49,1.04,kazan?[gold,lemon]:[fir,mint]);
  }

  const rose=0xd76050;
  function kazanBody(b){
    // Offset the bell tower so that the gilded dome is visible from the street.
    const x=1.1,z=-1;
    b.trim(sand,0,.24,0,17,.48,14.4,.36);
    b.trim(cream,0,.6,0,16.75,.28,14.16,.22);
    b.trim(rose,x,5.67,z,10.6,10,10.6,.1);
    for(const [y,h,w,color] of [[5.63,.37,11,cream],[9.94,.26,10.96,chalk],
      [10.26,.36,11.06,red],[10.61,.34,11.36,chalk]]){
      b.trim(color,x,y,z,w,h,w);
    }
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,5.3,x,z);
      for(const u of [-3.45,0,3.45]){
        f.arch(red,u,5.86,3.05,3.95,.025);
        f.arch(coral,u,5.96,2.77,3.68,.06);
        f.arch(chalk,u,6.21,1.58,2.85,.092,true);
        f.arch(ink,u,6.5,.89,2.13,.14);
        f.strip(cream,u,6.12,1.88,.18,.17);
      }
      for(const u of [-5.06,-1.7,1.7,5.06])f.strip(chalk,u,5.77,.28,4.14,.135);
    }

    // Successively narrower tiers put the upper points over the lower valleys.
    for(const [level,count,rise,y] of [[5.37,5,1.86,10.77],[4.32,4,1.79,11.92],
      [3.18,3,1.75,13.07],[2.12,2,1.48,14.08]]){
      drum(b,x,z,4,[[y-.12,level*Math.SQRT2],[y+.66,level*Math.SQRT2,rose],
        [y+1.24,level*1.04,fir]]);
      for(let i=0;i<4;i++){
        const f=facade(b,i*PI/2,level,x,z);
        for(let j=0;j<count;j++){
          const u=level*((2*j+1)/count-1);
          crest(f,u,y,2*level/count,rise,.04,chalk,red);
          f.arch(cream,u,y+.04,.93,.92,.097,true);
        }
      }
    }
    drum(b,x,z,12,[[15.06,2.04],[15.48,2.12,chalk],[15.75,1.83,sand],
      [18.34,1.83,chalk],[18.54,2.05,red],[18.84,2.14,chalk],
      [19.08,2.18,jade],[19.42,1.6,fir]]);
    for(let i=0;i<12;i++){
      const f=facade(b,i*PI/6,1.77,x,z);
      f.arch(red,0,15.94,.7,2.21,.037);
      f.arch(ink,0,16.09,.45,1.83,.08);
    }
    cupola(b,x,z,19.34,2.65,4.09,[gold,lemon],.08);

    // Low covered walks and a projecting entrance porch.
    b.trim(rose,0,2.41,0,16.1,3.44,13.7);
    for(const [angle,d,w,count] of [[0,6.85,15.9,6],[PI/2,8.05,13.5,5],
      [-PI/2,8.05,13.5,5],[PI,6.85,15.9,6]]){
      arcade(b,0,0,angle,d,w,count,.76,3.19,rose);
    }
    b.trim(chalk,0,4.16,0,16.56,.29,14.1);
    b.shell(fir,[[4.28,8.53,-7.33,7.33,.22],[5.53,5.25,-5.62,4.21,.16]],.28,1);
    b.trim(cream,x,2.34,7.33,4.54,4.58,2.94);
    const porch=facade(b,0,8.8,x);
    porch.arch(red,0,.62,3.99,3.84,.045);
    porch.arch(ink,0,.62,3.48,3.54,.087);
    porch.arch(0x653630,0,.62,2.37,2.99,.124);
    porch.strip(gold,0,.62,.063,2.93,.16);
    for(const side of [-1,1]){
      const flank=facade(b,side*PI/2,2.27,x,7.74);
      flank.arch(red,0,.78,1.78,3.38,.05,true);
      flank.arch(ink,0,.99,1.32,2.68,.09);
      b.trim(rose,x+side*1.9,2.54,8.8,.34,4.03,.46);
      for(const y of [.58,1.23,3.23,4.4])
        b.trim(chalk,x+side*1.9,y,8.8,.54,.24,.63);
    }
    for(let i=0;i<4;i++)b.trim(cream,x,.095+i*.18,9.82-i*.28,4.27-i*.11,.19,.56);
    b.shell(jade,[[4.56,2.49,5.52,9.14,.08],[5.96,.29,5.66,9,.08]],x,1);
    b.trim(rose,-6.06,5.14,4.64,4.61,10.28,4.61,.15);
    for(const [y,c] of [[.66,cream],[4.34,chalk],[4.68,red],[9.57,chalk],[10.15,cream]]){
      b.trim(c,-6.06,y,4.64,4.92,.26,4.92);
    }
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,2.31,-6.06,4.64);
      f.arch(chalk,0,.82,3.92,3.29,.04);
      f.arch(shadow,0,.87,3.44,2.97,.08);
      f.arch(ink,0,.89,2.97,2.73,.11);
      f.arch(chalk,0,5.08,3.59,4.17,.04,true);
      f.arch(red,0,5.28,2.95,3.56,.07,true);
      f.arch(ink,0,5.76,1.02,2.52,.11);
      for(const u of [-2,2])f.strip(cream,u,4.81,.32,4.67,.08);
    }
    belfry(b,-6.06,4.64,10.37,2.21,6.62,true);
  }

  function kazanRelief(b){
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,5.3,1.1,-1);
      for(const u of [-3.45,0,3.45]){
        f.strip(sand,u,6.55,.085,1.99,.165);
        f.strip(sand,u,7.69,.92,.085,.175);
        for(const v of [-1,1])f.strip(cream,u+v*.78,6.36,.18,2.22,.16);
      }
      for(let k=-8;k<=8;k++)f.strip(chalk,k*.61,10.12,.29,.26,.26);
      const tower=facade(b,i*PI/2,2.31,-6.06,4.64);
      for(const u of [-.97,.97])tower.strip(cream,u,5.59,.18,2.25,.13);
      tower.strip(cream,0,5.4,2.28,.19,.18);
    }
    for(const side of [-1,1]){
      for(const z of [-4.05,-1.35,1.35,4.05]){
        const x=side*8.15;
        drum(b,x,z,8,[[.68,.28],[1.14,.28,cream],[1.3,.16,sand],
            [2.91,.16,chalk],[3.16,.26,cream],[3.34,.26,chalk]]);
      }
    }
  }

  LM.kazan=monument(kazanBody,kazanRelief);

  // Four larger churches on the axes and four smaller ones on the diagonals.
  // Position, base of bulb, radius, height, colours, twist and pattern.
  const churches=[
    [-7.36,0,14.61,2.77,4.94,[ruby,chalk],1.22,'stripe'],
    [0,7.36,15.25,2.73,5.25,[jade,lemon],0,'diamond'],
    [7.36,0,14.86,2.77,4.95,[jade,chalk],-1.12,'stripe'],
    [0,-7.36,14.72,2.72,4.85,[red,lemon],0,'scale'],
    [-5.59,5.59,11.06,1.96,3.98,[blue,chalk],-.36,'stripe'],
    [5.59,5.59,11.59,1.96,3.71,[ruby,lemon],.92,'stripe'],
    [5.59,-5.59,11.29,1.94,3.93,[blue,chalk],.8,'stripe'],
    [-5.59,-5.59,11.37,1.95,3.78,[jade,gold],0,'scale']
  ];

  function sideChurch(b,[x,z,y,r,h,colors,twist,pattern],index){
    const small=index>=4,base=r*.91,neck=base*.71;
    const paint=index%3?red:coral;
    const band=y-(small?2.54:3.82);
    drum(b,x,z,8,[[4.41,base],[band-.46,base,paint],[band-.27,base*1.1,chalk],
      [band,base*1.1,cream],[band+.77,neck,fir],[y-.64,neck,index%2?chalk:red],
      [y-.43,neck*1.17,chalk],[y-.24,neck*1.17,ruby],[y,neck*1.19,cream]]);
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      const f=facade(b,a,neck*cos(PI/8),x,z,4);
      f.arch(index%2?ochre:cream,0,band+.76,neck*.61,y-band-1.44,.038);
      f.arch(ink,0,band+.88,neck*.36,y-band-1.72,.083);
      const wall=facade(b,a,base*cos(PI/8),x,z,4);
      if(!small){
        wall.arch(cream,0,5.83,base*.57,band-6.64,.04,true);
        wall.arch(ochre,0,6.17,base*.44,band-7.25,.072,true);
        wall.arch(ink,0,6.52,.62,band-8.12,.11);
      }else wall.strip(chalk,0,5.77,.25,band-6.27,.05);
    }
    cupola(b,x,z,y,r,h,colors,twist,pattern);
  }

  function centralTent(b){
    drum(b,0,0,8,[[4,3.86],[14.5,3.86,red],[14.8,4.11,cream],
      [15.15,4.14,chalk],[16.27,3.45,red],[16.54,3.7,chalk],
      [17.36,3.23,ochre],[17.71,3.62,chalk],[18.24,3.49,red],
      [25.39,.74,ruby,cream],[25.61,.91,lemon],[26.37,.68,ochre],[26.54,.8,gold]]);
    for(let i=0;i<8;i++){
      const f=facade(b,i*PI/4,3.57);
      f.strip(chalk,0,9.21,1.06,5.02,.04);
      f.arch(ink,0,9.42,.68,4.66,.08);
      crest(f,0,15.08,2.94,2.3,.16,cream,red);
      const g=facade(b,(i+.5)*PI/4,3.49);
      crest(g,0,16.51,2.24,1.76,.04,chalk,red);
    }
    cupola(b,0,0,26.49,1.05,1.94,[gold,lemon]);
  }

  function basilBody(b){
    // Splayed corners of the gallery leave room for the porch roofs.
    b.shell(sand,[[0,10.43,-10.43,10.43,4.15],[.61,10.43,-10.43,10.43,4.15]],0,1);
    b.shell(chalk,[[.61,10.22,-10.22,10.22,4.12],[3.07,10.22,-10.22,10.22,4.12]],0,1);
    b.shell(red,[[3.07,10.34,-10.34,10.34,4.14],[5.29,10.34,-10.34,10.34,4.14]],0,1);
    b.shell(fir,[[5.29,10.56,-10.56,10.56,4.17],[6.36,8.48,-8.48,8.48,3.46]],0,1);
    for(let i=0;i<8;i++){
      const angle=i*PI/4,diag=i%2;
      const distance=diag?(20.44-4.12)/Math.SQRT2:10.22;
      const width=diag?5.68:12.08;
      const wall=facade(b,angle,distance,0,0,6);
      for(let j=0;j<(diag?2:4);j++){
        const u=(j-(diag?.5:1.5))*2.91;
        wall.arch(sand,u,.64,2.54,2.19,.04);
        wall.arch(cream,u,.64,2.18,1.99,.08);
        wall.arch(shadow,u,.79,.78,1.29,.12);
      }
      arcade(b,0,0,angle,distance+(diag?.16:.12),width,diag?2:5,3.11,2.05,coral);
    }

    centralTent(b);
    churches.forEach((church,index)=>sideChurch(b,church,index));

    // Later chapel, raised porch roofs and the belfry have their own silhouettes.
    drum(b,-8.53,7.94,8,[[0,2.14],[.42,2.28,sand],[4.4,2.1,red],
      [4.67,2.25,chalk],[5.63,1.16,jade],[7.06,1.16,cream],[7.34,1.35,red]]);
    cupola(b,-8.53,7.94,7.24,1.58,2.96,[jade,ruby,lemon],0,'scale');
    drum(b,8.66,-8.47,8,[[0,2.23],[.57,2.29,cream],[8.93,2.1,red],[9.32,2.27,chalk]]);
    belfry(b,8.66,-8.47,9.38,1.96,5.2,false);
    for(const x of [-4.02,4.02]){
      b.trim(cream,x,2.39,10.68,3.79,4.78,2.92);
      const f=facade(b,0,12.14,x);
      f.arch(red,0,1.11,3.43,3.54,.03,true);
      f.arch(ink,0,1.18,2.84,3.08,.06,true);
      f.arch(0x613a31,0,1.18,2.1,2.71,.095);
      f.strip(sand,0,1.18,.06,2.65,.12);
      for(const side of [-1,1]){
        b.trim(red,x+side*1.71,2.57,12.16,.41,4.12,.42);
        for(const y of [.64,1.13,3.54,4.41])
          b.trim(chalk,x+side*1.71,y,12.16,.58,.21,.56);
      }
      for(let i=0;i<5;i++){
        b.trim(i%2?cream:sand,x,.12+i*.225,13.07-i*.21,3.7-.18*i,.24,.46);
      }
      drum(b,x,10.49,4,[[4.74,2.94],[4.99,3.04,chalk],[5.19,3.08,jade],
        [8.52,.2,fir,mint],[9,.08,lemon]]);
    }
  }

  function basilRelief(b){
    for(let i=0;i<8;i++){
      const a=i*PI/4,c=cos(a),s=sin(a);
      // Tile inlays follow the sloping facets of the main tent.
      function point(u,t){
        const r=3.49-2.75*t;
        const x=u*r*sin(PI/8),z=r*cos(PI/8)+.035;
        return [s*z+c*x,18.24+7.15*t,c*z-s*x];
      }
      for(let j=0;j<7;j++){
        const t=.1+.127*j;
        b.panel(j%2?mint:lemon,[point(0,t-.061),point(.58,t),point(0,t+.061),point(-.58,t)],[s,0,c]);
      }
      for(const [x,z,y,r] of churches){
        const f=facade(b,a,r*.85,x,z),small=r<2;
        const band=y-(small?2.54:3.82);
        crest(f,0,band-.08,r*.69,small?.79:1.15,.095,chalk,ruby);
        if(!small){
          f.strip(chalk,r*.293,6.06,.14,band-6.59,.05);
          f.strip(sand,0,6.51,.79,.11,.14);
          f.strip(cream,0,7.53,.61,.09,.14);
        }
      }
      for(const [x,z,r,h] of [[-8.53,7.94,2.11,4.15],[8.66,-8.47,2.21,8.34]]){
        const f=facade(b,a,r*.93,x,z,6);
        f.arch(chalk,0,.81,1.25,h-.84,.068,true);
        f.arch(shadow,0,.98,.85,h-1.34,.097,true);
      }
    }
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,10.52);
      for(let j=-5;j<=5;j++){
        const x=j*1.1;
        f.face(cream,[[x-.41,3.03],[x,2.8],[x+.41,3.03],[x,3.26]],.04);
        f.strip(ruby,x,2.95,.16,.16,.065);
      }
    }
  }

  LM.basil=monument(basilBody,basilRelief);

  return {cupola,crest};
})();
