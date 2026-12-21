// Red Square. Distances are compressed for the runner's street-level camera.
// The same builders serve the route and the free-standing collection models.
const SquareArchitecture = (() => {
  const brick=0xb34130,red=0x932d25,shadow=0x622128,stone=0xf5dfbc,
    white=0xfff0d7,sand=0xcfac87,glass=0x22283c,bronze=0xeaa83d,
    tile=0x147464,ridge=0x44a581,slate=0x35485c;
  const {sin,cos,PI}=Math;

  // Separate fine relief so distance/quality changes only toggle a batch.
  function monument(body,relief,extras) {
    const build=StreetMesh(body),detail=StreetMesh(relief);
    return ()=>{
      const g=build(),ornament=detail();
      ornament.name='relief';
      g.add(ornament);
      const animate=extras?.(g);
      g.traverse(o=>{o.castShadow=false;});
      g.userData.anim=dt=>{
        const z=g.position.z+(g.parent?g.parent.position.z:0);
        ornament.visible=Save.d.quality!=='low' && z>-85 && z<32;
        if(animate)animate(dt,z);
      };
      return g;
    };
  }

  // Local facade coordinates: u along the wall, v up, d out from the wall.
  function facade(b,angle,distance,x=0,z=0,steps=10) {
    const c=cos(angle),s=sin(angle);
    const point=(u,v,d)=>[x+c*u+s*(distance+d),v,z-s*u+c*(distance+d)];
    function face(color,points,d,tint){
      b.panel(color,points.map(([u,v])=>point(u,v,d)),[s,0,c],tint);
    }
    function strip(color,u,y,w,h,d){
      face(color,[[u-w/2,y],[u+w/2,y],[u+w/2,y+h],[u-w/2,y+h]],d);
    }
    function arch(color,u,y,w,h,d,pointed=false){
      const r=w/2, spring=y+h-(pointed?1.55:1)*r;
      const pts=[[u-r,y],[u+r,y]];
      for(let i=0;i<=steps;i++){
        const a=i*PI/steps;
        pts.push([u+r*cos(a),spring+r*(sin(a)+(pointed?.55*(1-Math.abs(cos(a))):0))]);
      }
      face(color,pts,d);
    }
    return {face,strip,arch,point};
  }

  // Hand-drawn Cyrillic strokes. Solid returns keep the letters visible
  // from the street, even when the facade is nearly edge-on.
  function lettering(b,label,angle,distance,u0,y0,scale,front,edge,lit=false){
    const paths={
      О:[[.19,0,0,.2,0,.8,.19,1,.69,1,.89,.8,.89,.2,.69,0,.19,0]],
      П:[[0,0,0,1,.86,1,.86,0]],
      З:[[0,.83,.16,1,.68,1,.84,.83,.84,.63,.67,.51,.31,.51],[.67,.51,.86,.37,.86,.14,.7,0,.15,0,0,.16]],
      Ш:[[0,1,0,0,.9,0,.9,1],[.45,0,.45,1]],
      В:[[0,0,0,1,.69,1,.84,.86,.84,.64,.68,.51,0,.51],[.68,.51,.86,.38,.86,.13,.69,0,0,0]],
      Ь:[[0,1,0,0,.7,0,.86,.12,.86,.42,.7,.54,0,.54]],
      Л:[[0,0,.15,.13,.26,1,.84,1,.84,0]],
      У:[[0,1,.43,.43],[.91,1,.26,0,.04,0]],
      Б:[[.8,1,0,1,0,0,.7,0,.86,.12,.86,.42,.7,.54,0,.54]],
      Я:[[.86,.47,.16,.47,0,.6,0,.86,.16,1,.86,1,.86,0],[.44,.47,0,0]],
      Н:[[0,0,0,1],[0,.52,.86,.52],[.86,0,.86,1]],
      А:[[0,0,.39,1,.5,1,.91,0],[.14,.32,.76,.32]],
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
    for(const [j,glyph] of [...label].entries()){
      if(glyph===' ')continue;
      for(const path of paths[glyph])for(let i=2;i<path.length;i+=2){
        const x=path[i-2],y=path[i-1],dx=path[i]-x,dy=path[i+1]-y;
        const length=Math.hypot(dx,dy),c=dx/length,s=dy/length;
        const point=(u,v)=>[u0+scale*((j-(label.length-1)/2)*1.24-.45+x+u*c-v*s),y0+scale*(y-.52+u*s+v*c)];
        const pts=[point(-.061,-.099),point(length+.061,-.099),point(length+.061,.099),point(-.061,.099)];
        const xyz=([u,y],d)=>f.point(u,y,d);
        for(let k=0;k<4;k++){
          const a=pts[k],t=pts[(k+1)%4],du=t[0]-a[0],dy=t[1]-a[1];
          b.panel(edge,[xyz(a,0),xyz(t,0),xyz(t,.13),xyz(a,.13)],
            [dy*cos(angle),-du,-dy*sin(angle)]);
        }
        f.face(lit?'light':front,pts,.13,front);
      }
    }
  }

  // Rounded sections along a profile in the plane facing the approach.
  // Each knot is [forward, height, radius, optional half-depth].
  function sculpture(b,x0,y0,z0,yaw,sides=8){
    const c=cos(yaw),s=sin(yaw),step=2*PI/sides;
    return function sweep(color,path,depth=0){
      let last;
      for(let j=0;j<path.length;j++){
        const [u,y,r,w=r]=path[j],a=path[j-1]||path[j],d=path[j+1]||path[j];
        const angle=Math.atan2(d[1]-a[1],d[0]-a[0]);
        const ring=[];
        for(let i=0;i<sides;i++){
          const t=i*step,x=u-sin(angle)*r*cos(t),z=depth+w*sin(t);
          ring.push([x0+c*x+s*z,y0+y+cos(angle)*r*cos(t),z0+c*z-s*x]);
        }
        if(last)for(let i=0;i<sides;i++){
          const k=(i+1)%sides,t=(i+.5)*step,dx=-sin(angle)*cos(t);
          b.panel(color,[last[i],last[k],ring[k],ring[i]],
            [c*dx+s*sin(t),cos(angle)*cos(t),c*sin(t)-s*dx]);
        }
        last=ring;
      }
    };
  }

  function horse(sweep,gold,bronze,gleam,ink){
    sweep(bronze,[[-.78,1.04,.04],[-1.12,1,.14],[-1.38,.54,.11],[-1.66,.47,.006]]);
    for(const side of [-1,1]){
      const x=side*.16;
      sweep(gold,[[-.58,.95,.21],[-.56+x,.63,.13],[-.79+x,.4,.075],
        [-.72+x,.13,.06],[-.62+x,.06,.09],[-.56+x,.035,.01]],x);
      sweep(gold,[[.5,1.29,.17],[.66+x,1.08,.12],[1+x,1.08+x,.085],
        [.98+x,.8+x,.055],[.9+x,.72+x,.083],[.85+x,.68+x,.01]],x);
    }
    sweep(gold,[[-1,.91,.01],[-.86,1,.26],[-.59,1.04,.36],[-.18,1.03,.31],
      [.32,1.15,.37],[.61,1.32,.32],[.7,1.67,.25],[.93,1.88,.18],[1,1.9,.01]]);
    sweep(bronze,[[.2,1.33,.01],[.4,1.75,.13],[.7,1.99,.1],[.96,2,.01]]);
    sweep(gold,[[.72,1.9,.01],[.94,1.89,.2],[1.14,1.71,.135],[1.27,1.6,.096],[1.33,1.57,.01]]);
    for(const side of [-1,1]){
      sweep(ink,[[1.01,1.88,.006],[1.045,1.88,.031],[1.08,1.88,.004]],side*.17);
      sweep(bronze,[[.38,1.82,.017],[.76,1.56,.018],[1.19,1.65,.018]],side*.211);
    }
    sweep(gleam,[[.87,1.95,.07],[.86,2.2,.005]]);
  }

  // Horizontal sections of a polygonal drum or tent. Radius measured to
  // a corner, with one flat side facing the runner.
  function drum(b,x,z,n,rows) {
    let last;
    for(const [y,r,color,seam] of rows){
      const ring=Array.from({length:n},(_,i)=>{
        const a=(2*i-1)*PI/n;
        return [x+r*sin(a),y,z+r*cos(a)];
      });
      if(last)for(let i=0;i<n;i++){
        const j=(i+1)%n, normal=[sin(2*i*PI/n),0,cos(2*i*PI/n)];
        b.panel(color,[last[i],last[j],ring[j],ring[i]],normal);
        if(seam){
          const edge=(a,c)=>a.map((v,k)=>v+(c[k]-v)*.075+normal[k]*.012);
          b.panel(seam,[edge(last[i],last[i]),edge(last[i],last[j]),
            edge(ring[i],ring[j]),edge(ring[i],ring[i])],normal);
        }
      }
      last=ring;
    }
    b.panel(rows[rows.length-1][2],last,[0,1,0]);
  }

  // A real opening between piers. Build both edges of the arch, the
  // underside and the lintel so that sky is visible through the upper tiers.
  function archway(b,angle,x,z,y,width,height,depth,front,back,soffit){
    const c=cos(angle),s=sin(angle),r=width/2;
    const point=(u,v,d)=>[x+u*c+d*s,y+v,z-u*s+d*c];
    const spring=height-r-.25;
    for(let i=0;i<8;i++){
      const a=i*PI/8,t=(i+1)*PI/8;
      const u=r*cos(a),v=spring+r*sin(a),w=r*cos(t),h=spring+r*sin(t);
      for(const sign of [-1,1]){
        const d=sign*depth/2;
        b.panel(sign===1?front:back,[point(u,v,d),point(w,h,d),
          point(w,height,d),point(u,height,d)],[sign*s,0,sign*c]);
      }
      b.panel(soffit,[point(u,v,-depth/2),point(w,h,-depth/2),
        point(w,h,depth/2),point(u,v,depth/2)],[-cos(a)*c,-sin(a),cos(a)*s]);
    }
  }

  function spire(b,x,z,y,r,h,roof,base) {
    drum(b,x,z,4,[[y,r],[y+h*.35,r,base],[y+h*.4,r*1.14,stone],
      [y+h*.45,r,base],[y+h*.9,r*.11,roof],[y+h,r*.05,bronze]]);
  }

  function flag(b,top,z,scale=1){
    // A folded edge stays readable when viewed nearly parallel to the street.
    const point=(t,y)=>[-3.73*t*scale,top+scale*(-y+.19*sin(7*t)-.19*t),
      z+scale*(2.42*t+.38*sin(7*t))];
    for(const [row,color] of [0xfffaff,0x1956b4,0xc52737].entries()){
      const y=row*.84;
      for(let i=0;i<12;i++){
        const a=i/12,c=(i+1)/12;
        const cloth=[point(a,y),point(c,y),point(c,y+.84),point(a,y+.84)];
        for(const sign of [-1,1])b.panel(color,cloth,[0,0,sign]);
      }
    }
  }

  function star(b,y,dark=0xc40930,light=0xff2944) {
    drum(b,0,0,8,[[y-1.6,.105],[y-.15,.085,bronze]]);
    const points=Array.from({length:10},(_,i)=>{
      const r=i%2?.52:1.26;
      return [r*sin(i*PI/5),y+r*cos(i*PI/5),0];
    });
    for(const side of [-1,1])for(let i=0;i<10;i++){
      const a=points[i],c=points[(i+1)%10];
      b.panel('light',[a,c,[0,y,.38*side]],[0,0,side],i%2?dark:light);
    }
  }

  function shaft(b,gothic) {
    const w=9;
    b.trim(brick,0,6.65,0,w,13.3,w,.08);
    for(const [y,h,width,color] of [[.28,.56,9.42,sand],[.7,.28,9.26,stone],
      [8.98,.25,9.16,red],[11.68,.34,9.3,red],[12.15,.22,9.54,stone],
      [12.42,.3,9.64,brick],[13.17,.26,9.8,gothic?white:stone]]){
      b.trim(color,0,y,0,width,h,width);
    }
    // Projecting gatehouse, visible in profile above the pavement.
    b.trim(red,0,4.14,5.55,6.3,8.28,2.4);
    b.trim(brick,0,3.98,5.69,6.08,7.96,2.24);
    b.trim(stone,0,8.23,5.56,6.54,.21,2.7);
    for(const side of [-1,1]){
      const flank=facade(b,side*PI/2,3.16,0,5.55);
      flank.arch(shadow,0,.7,1.66,6.72,.01,gothic);
      flank.arch(brick,0,.72,1.38,6.43,.04,gothic);
      flank.strip(glass,0,4.28,.18,1.3,.07);
      b.trim(brick,side*2.7,4.04,6.83,.56,8.08,.38);
      b.trim(stone,side*2.7,.43,6.83,.8,.86,.54);
      for(const z of [-4.3,4.3]){
        b.trim(red,side*4.3,5.95,z,.56,11.9,.56);
        spire(b,side*4.28,z,13.2,.69,gothic?4.7:3.4,gothic?white:tile,white);
      }
    }
    for(const dir of [0,PI]){
      const f=facade(b,dir,dir===0?6.81:4.5);
      f.arch(stone,0,0,4.48,5.77,.035,gothic);
      f.arch(shadow,0,0,4.02,5.52,.07,gothic);
      f.arch(glass,0,0,3.52,5.26,.105,gothic);
      f.arch(0x53332d,0,0,3.06,4.9,.14,gothic);
      f.strip(bronze,0,0,.06,4.8,.17);
      f.arch(stone,0,5.77,1.54,2.04,.08,gothic);
      f.arch(0x503136,0,5.89,1.24,1.78,.11,gothic);
      f.arch(bronze,0,6.23,.66,.97,.14);
    }
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,4.5);
      for(let k=-2;k<=2;k++){
        const x=k*1.57;
        f.arch(red,x,9.18,1.36,2.37,.035,gothic);
        f.arch(shadow,x,9.3,.95,2.08,.065,gothic);
        f.arch(glass,x,9.54,.52,1.55,.085,gothic);
        if(i%2){
          f.arch(red,x,.88,1.47,7.71,.025);
          f.arch(0xca5037,x,.97,1.22,7.32,.05);
          f.strip(shadow,x,5.5,.32,1.4,.08);
        }
      }
    }
  }

  // Raised lozenges between the sloping ribs of the main tent.
  function tiles(b,y,r,top,end) {
    for(let i=0;i<8;i++){
      const a=i*PI/4,c=cos(a),s=sin(a);
      function p(u,t){
        const radius=r+(end-r)*t;
        const x=u*radius*sin(PI/8),z=radius*cos(PI/8)+.026;
        return [s*z+c*x,y+(top-y)*t,c*z-s*x];
      }
      for(let j=0;j<8;j++){
        const t=.065+j*.105;
        for(const x of (j%2?[0]:[-.42,.42])){
          b.panel(j%2?0x218274:0x2a9678,[p(x,t-.05),p(x+.36,t),p(x,t+.05),p(x-.36,t)],[s,0,c]);
        }
      }
    }
  }
  function towerRelief(b,gothic){
    if(gothic)tiles(b,26.45,3.07,35.32,.19);
    else tiles(b,28.51,3.16,35.91,.32);
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,4.5);
      for(let k=-5;k<=5;k++){
        f.strip(shadow,k*.8,11.85,.56,.18,.18);
        f.strip(gothic?stone:shadow,k*.8,12.58,.44,.44,.34);
        f.strip(brick,k*.8,12.65,.27,.3,.36);
      }
      for(let k=-2;k<=2;k++)f.strip(stone,k*1.57,9.17,1.1,.12,.1);
      const gate=facade(b,i*PI/2,i===0?6.81:4.5);
      if(i%2===0)for(let k=-4;k<=4;k++){
        gate.strip(0x291e28,k*.31,0,.036,4.42,.18);
        if(i===0)b.trim(brick,k*.71,8.66,6.59,.48,.68,.44);
      }
    }
  }

  function spasskaya(b) {
    shaft(b,false);
    b.trim(red,0,17.87,0,7.36,9.24,7.36);
    for(const [y,h,w,color] of [[13.54,.46,8.85,shadow],[13.93,.32,8.52,stone],
      [15.67,.22,7.95,stone],[16.02,.37,7.8,brick],[22.08,.4,7.76,stone],
      [22.42,.34,8.05,red],[22.7,.25,8.3,white]]){
      b.trim(color,0,y,0,w,h,w);
    }
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,3.68);
      // Recessed rim and gilt bezel.
      for(const [color,r,d] of [[shadow,2.88,.07],[bronze,2.74,.1]]){
        f.face(color,Array.from({length:48},(_,k)=>[r*cos(k*PI/24),19.05+r*sin(k*PI/24)]),d);
      }
      for(let k=-3;k<=3;k++){
        f.arch(stone,k,14.12,.93,1.46,.04,true);
        f.arch(shadow,k,14.14,.66,1.21,.06,true);
      }
      for(const sign of [-1,1]){
        f.strip(brick,sign*3.23,16.22,.72,5.63,.02);
        f.strip(stone,sign*3.23,16.27,.23,5.56,.04);
        for(const y of [16.36,21.08]){
          const x=sign*2.52;
          f.face(white,[[x-.35,y+.35],[x,y],[x+.35,y+.35],[x,y+.7]],.06);
        }
      }
      const x=i<2?3.56:-3.56,z=i===0||i===3?3.56:-3.56;
      spire(b,x,z,22.77,.68,4.2,tile,stone);
      b.trim(brick,x,19,z,.55,5.8,.55);
    }
    drum(b,0,0,8,[[22.76,3.55],[23.36,3.55,brick],[23.53,3.68,white],
      [26.73,3.49,stone],[27.04,3.69,white],[27.29,3.75,red],
      [27.64,3.92,tile],[28.51,3.16,tile,ridge],[35.91,.32,tile,ridge],
      [36.42,.18,bronze]]);
    for(let i=0;i<8;i++){
      const a=i*PI/4,f=facade(b,a,3.36);
      f.arch(red,0,23.54,2.18,3.14,.06,true);
      f.arch(glass,0,23.62,1.79,2.74,.08);
      f.face(bronze,[[-.68,24.14],[-.31,25.24],[.31,25.24],[.68,24.14]],.11);
      f.strip(bronze,0,25.19,.14,.97,.12);
      f.strip(bronze,0,24.07,1.52,.17,.14);
      spire(b,3.45*sin(a+PI/8),3.45*cos(a+PI/8),26.91,.34,2.12,tile,white);
    }
    star(b,37.57);
  }

  function nikolskaya(b){
    shaft(b,true);
    b.trim(red,0,14.06,0,8.77,1.55,8.77);
    b.trim(white,0,14.92,0,9.15,.28,9.15);
    drum(b,0,0,8,[[15,4.46],[15.4,4.66,stone],[15.63,4.66,white],
      [15.95,4.18,sand],[21.12,4.18,brick],[21.22,4.51,white],
      [21.54,4.52,stone],[21.78,4.65,white],[22.16,3.08,stone],
      [24.9,3.08,white],[25.16,3.29,sand],[25.41,3.36,white],
      [25.72,3.46,ridge],[26.45,3.07,tile,ridge],[35.32,.19,tile,ridge],
      [35.71,.14,bronze]]);
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,4.39);
      for(let k=-4;k<=4;k++){
        f.arch(white,k*.92,13.34,.9,1.42,.02,true);
        f.arch(red,k*.92,13.36,.63,1.17,.06,true);
      }
    }
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      const f=facade(b,a,3.87);
      f.arch(white,0,15.92,2.98,5.14,.04,true);
      f.arch(red,0,15.98,2.34,4.59,.07,true);
      f.arch(stone,0,16.06,1.93,4.08,.1,true);
      f.arch(glass,0,16.14,1.53,3.68,.14,true);
      f.strip(white,0,16.13,.14,2.73,.17);
      const upper=facade(b,a,2.85);
      upper.arch(sand,0,22.12,1.85,2.76,.04,true);
      upper.arch(glass,0,22.24,1.32,2.43,.08,true);
      const x=sin(a+PI/8),z=cos(a+PI/8);
      drum(b,x*4.08,z*4.08,4,[[15.8,.43],[20.86,.34,white],[21.28,.45,sand]]);
      spire(b,x*4.19,z*4.19,21.23,.51,4.35,white,stone);
      spire(b,x*3.18,z*3.18,25.14,.23,1.72,white,white);
    }
    star(b,36.78);
  }

  // Four faces share the game's Roman dial texture and one circle buffer.
  const dial=new THREE.CircleGeometry(2.62,48);
  function chimes(g){
    for(let i=0;i<4;i++){
      const a=i*PI/2;
      const clock=mesh(dial,CLK,g,sin(a)*3.83,19.05,cos(a)*3.83,1,1,1,false);
      clock.rotation.y=a;
    }
  }

  LM.tower=monument(spasskaya,b=>{
    towerRelief(b,false);
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,4.04);
      for(let k=-5;k<=5;k++){
        f.strip(stone,k*.65,22.81,.16,.68,.01);
        f.strip(bronze,k*.65,22.96,.6,.08,.04);
      }
      f.strip(stone,0,23.39,7.25,.1,.06);
    }
  },chimes);

  LM.tower2=monument(nikolskaya,b=>{
    towerRelief(b,true);
    for(let i=0;i<8;i++){
      const f=facade(b,i*PI/4,3.87);
      f.strip(white,0,18.42,1.68,.14,.18);
      for(const x of [-.35,.35])f.strip(stone,x,16.14,.07,2.4,.19);
      for(let k=-2;k<=2;k++)f.strip(red,k*.59,21.29,.29,.2,.34);
    }
  });

  const limestone=0xe0bb91,honey=0xb68862,windowBlue=0x35485d;
  function bay(f,x) {
    for(const [y,w,h] of [[.33,1.93,2.77],[3.57,1.89,2.49],[6.56,1.6,1.67]]){
      f.arch(honey,x,y,w+.22,h+.11,.022);
      f.arch(stone,x,y,w,h,.051);
      f.arch(glass,x,y,w-.32,h-.17,.078);
      f.arch(windowBlue,x,y+.1,w-.59,h-.43,.102);
      f.strip(sand,x,y,.095,h-.18,.13);
      f.strip(sand,x,y+h*.54,w-.28,.082,.14);
      f.strip(0x56748c,x-.31,y+.13,.34,h*.54-.2,.15);
      if(y<1)f.strip(bronze,x,y+.31,w-.38,.07,.17);
    }
  }

  function pavilion(b,x,z,base,w,h) {
    const radius=w/Math.SQRT2;
    drum(b,x,z,4,[[base,radius],[base+.3,radius*1.07,stone],
      [base+.52,radius*1.07,honey],[base+.64,radius*1.1,white],
      [base+.94,radius*.92,slate],[base+h-.67,.28,slate,0x829193],
      [base+h-.47,.29,bronze],[base+h-.33,.09,slate],[base+h+.35,.05,bronze]]);
    for(const sx of [-1,1])for(const sz of [-1,1])
      spire(b,x+sx*w*.48,z+sz*w*.48,base+.43,.23,1.47,stone,sand);
  }

  function gallery(b){
    b.trim(0x86a8b7,0,8.52,0,31.7,.45,9.3);
    for(const dir of [0,PI,PI/2,-PI/2]){
      const side=Math.abs(dir)===PI/2;
      const half=side?16:4.7;
      const f=facade(b,dir,half);
      const width=side?9.4:32;
      if(dir===0)for(const [y,h,d,color] of [[4.25,8.5,0,limestone],[.21,.42,.21,honey],
        [3.19,.25,.16,sand],[3.43,.14,.29,white],[6.27,.25,.19,honey],
        [6.43,.14,.29,stone],[8.46,.27,.25,honey],[8.72,.24,.41,stone]]){
        b.trim(color,0,y,0,32+2*d,h,9.4+2*d);
      }
      const count=side?4:12;
      for(let i=0;i<count;i++){
        const x=((i+.5)/count-.5)*width;
        if(!side&&Math.abs(x)<4.4)continue;
        bay(f,x);
      }
      for(let i=1;i<count;i++){
        const x=(i/count-.5)*width;
        if(!side&&Math.abs(x)<5.2)continue;
        if(side)b.trim(stone,Math.sign(dir)*16.22,4.29,x,.3,8.01,.22);
        else b.trim(stone,dir?-x:x,4.29,dir?-4.93:4.93,.27,8.01,.33);
      }
    }

    // Ribbed glass vaults running the length of the trading halls.
    for(const z of [-2.84,0,2.84]){
      for(let i=0;i<8;i++){
        const a=i*PI/8,c=(i+1)*PI/8;
        const p=(x,t)=>[x,8.71+sin(t)*1.13,z+cos(t)*1.4];
        b.panel(i%2?0x789bac:0x96bac3,[p(-15.65,a),p(15.65,a),p(15.65,c),p(-15.65,c)],[0,1,0]);
      }
    }

    for(const side of [-1,1]){
      const front=facade(b,side===1?0:PI,5.62);
      b.trim(limestone,0,5.08,side*4.86,9.3,10.16,1.52);
      b.trim(stone,0,10.2,side*4.86,9.56,.31,1.9);
      front.arch(honey,0,0,5.12,9.45,.05);
      front.arch(white,0,0,4.76,9.19,.09);
      front.arch(sand,0,0,4.22,8.86,.13);
      front.arch(glass,0,0,3.8,8.57,.17);
      front.arch(windowBlue,0,0,3.42,8.15,.21);
      for(let k=-2;k<=2;k++)front.strip(sand,k*.65,0,.115,7.77-Math.abs(k)*.22,.24);
      for(const y of [2.78,4.13,5.42,6.64])front.strip(stone,0,y,3.8,.12,.27);
      for(let i=-2;i<=2;i++){
        const a=i*PI/6;
        front.face(stone,[[-.055,6.65],[.055,6.65],[1.68*sin(a)+.045,6.65+1.68*cos(a)],
          [1.68*sin(a)-.045,6.65+1.68*cos(a)]],.29);
      }
      b.trim(slate,0,2.83,6.04*side,4.55,.24,1.15);
      b.trim(bronze,0,2.73,6.62*side,4.48,.08,.08);
      for(const sign of [-1,1]){
        const x=sign*3.86;
        b.trim(sand,x,5.65,4.32*side,2.81,11.3,3.36);
        const tower=facade(b,side===1?0:PI,6);
        bay(tower,x);
        for(const y of [3.29,6.32,8.54,10.95])
          b.trim(stone,x,y,side*4.4,3.01,.22,3.65);
        for(const s of [-1,1]){
          b.trim(white,x+s*1.26,5.63,6.04*side,.22,11.26,.24);
          tower.arch(stone,x+s*.53,8.9,.95,1.68,.04);
          tower.arch(glass,x+s*.53,9,.65,1.38,.08);
        }
        pavilion(b,x,side*4.42,11.16,3.14,5.01);
        pavilion(b,sign*14.64,side*3.42,8.81,2.94,3.94);
      }
    }
  }
  LM.gum=monument(gallery,b=>{
    for(const sign of [-1,1]){
      const f=facade(b,sign===1?0:PI,4.87);
      for(let k=-23;k<=23;k++){
        if(Math.abs(k)<8)continue;
        f.strip(white,k*.67,8.08,.29,.29,.01);
        f.strip(honey,k*.67,8.92,.17,.48,.015);
      }
      for(const x of [-14.66,-12,-9.33,-6.66,6.66,9.33,12,14.66]){
        const z=sign*5.31;
        b.shell(0x8b3830,[[2.15,1,-.44+z,z+.44,.03],[2.64,.98,z-.11,z+.11,.03]],x,1);
        b.trim(0xf3cb86,x,2.14,z,2.04,.086,.92);
        for(let k=-2;k<=2;k++){
          const left=x+k*.38-.057,right=left+.114;
          b.panel(stone,[[left,2.16,z+sign*.45],[right,2.16,z+sign*.45],
            [right,2.65,z+sign*.12],[left,2.65,z+sign*.12]],[0,1,sign]);
        }
      }
      const f2=facade(b,sign===1?0:PI,5.85);
      for(let k=-2;k<=2;k++)f2.arch(stone,k*.87,9.22,.74,.77,.05);
    }
    for(const z of [-2.84,0,2.84])for(let i=-6;i<=6;i++){
      const p=(x,t)=>[x,8.74+sin(t)*1.13,z+cos(t)*1.4];
      for(let j=0;j<8;j++){
        const a=j*PI/8,c=(j+1)*PI/8,x=i*2.36;
        b.panel(slate,[p(x,a),p(x+.085,a),p(x+.085,c),p(x,c)],[0,1,0]);
      }
    }
  });

  return {monument,facade,drum,archway,star,tiles,flag,lettering,sculpture,horse,dial};
})();
