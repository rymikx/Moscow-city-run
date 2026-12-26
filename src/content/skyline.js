// Street-level arcades along the approach to the towers.
const cityArcades=[
  fac('#415577','#c5d5ee','#31618c',{c:6,floors:2}),
  fac('#995e40','#ffe5b5','#385574',{c:5,floors:2})
];

// Moscow City at night. Floor outlines are local, ordered from the front left.
(() => {
  const {PI,cos,sin}=Math;
  const {drum,sculpture}=SquareArchitecture;
  const steel=0xb7cee2,slate=0x263952,stone=0x657b93;
  const ice=0xa5ecff,amber=0xffc276;
  const blue=[0x163456,0x245886,0x3585ae,0x5badd0];
  const bronze=[0x783b36,0xa85b3b,0xdd8848,0xf2b862];

  function outline(w,d,cut=.55){
    return [[-w+cut,d],[w-cut,d],[w,d-cut],[w,-d+cut],
      [w-cut,-d],[-w+cut,-d],[-w,-d+cut],[-w,d-cut]];
  }
  function floor(shape,y,x=0,z=0,angle=0,slope=0){
    return shape.map(([u,v])=>[x+cos(angle)*u+sin(angle)*v,y+u*slope,z+cos(angle)*v-sin(angle)*u]);
  }

  // Two matched contours form one storey. Inset panes follow the twist of
  // both edges, including the inclined roof of each of the two OKO towers.
  function facade(b,rows,palette=blue,edge=ice,rails=[]){
    for(let level=1;level<rows.length;level++){
      const bottom=rows[level-1],top=rows[level];
      for(let i=0;i<top.length;i++){
        const j=(i+1)%top.length;
        const a=bottom[i],c=bottom[j],u=top[i],v=top[j];
        const width=Math.hypot(c[0]-a[0],c[2]-a[2]);
        const normal=[(a[2]-c[2])/width,0,(c[0]-a[0])/width];
        const point=(s,t)=>a.map((p,k)=>(p+(c[k]-p)*s)*(1-t)+(u[k]+(v[k]-u[k])*s)*t+normal[k]*.025);
        const band=(color,l,r,y,h)=>b.panel('light',
          [point(l,y),point(r,y),point(r,h),point(l,h)],normal,color);
        const glint=sin(level*.086+i*1.7+normal[0]*2);
        b.panel('light',[a,c,v,u],normal,palette[glint>.83?3:glint>.3?2:glint>-.65?1:0]);
        if(rails.includes(i)){
          band(edge,0,1,0,1);
          continue;
        }
        band(0x152945,0,1,0,.15);
        const bays=Math.max(1,Math.round(width/1.4));
        for(let k=0;k<bays;k++){
          const light=(level*37+k*23+i*13+level*k)%29;
          if(light<9)band(light<3?0xffd7a0:0x88c8e5,(k+.1)/bays,(k+.91)/bays,.24,.76);
          else if(width>3)band(0x203c59,k/bays,(k+.07)/bays,.15,1);
        }
        if(level===rows.length-1)band(edge,0,1,.9,1);
      }
    }
    b.panel(steel,rows[rows.length-1],[0,1,0]);
  }

  function lobby(b,w,d,color){
    b.trim(stone,0,.2,0,w+.8,.4,d+.8);
    b.trim(slate,0,2.1,0,w,3.5,d);
    b.trim(steel,0,4,0,w+.2,.35,d+.2);
    for(const angle of [0,-PI/2,PI/2,PI]){
      const front=angle===0||angle===PI;
      const size=front?w:d;
      const wall=SquareArchitecture.facade(b,angle,(front?d:w)/2);
      for(let x=-size/2+1;x<size/2;x+=1.6){
        wall.face('light',[[x-.63,.55],[x+.63,.55],[x+.63,3.45],[x-.63,3.45]],.04,
          Math.abs(x)<3?0xffd99c:0x427697);
      }
    }
    b.trim(steel,0,3.3,d/2+1,8,.22,2.4);
    b.plate('light',0,3.32,d/2+2.22,8,.13,0,color);
    for(const x of [-3.7,3.7])b.trim(stone,x,1.8,d/2+1.9,.2,3,.2);
  }

  LM.fed=StreetMesh(b=>{
    lobby(b,26,15,ice);
    // Convex triangular sails with curved shoulders and unequal crowns.
    for(const side of [-1,1]){
      const n=side<0?51:34;
      const shape=Array.from({length:15},(_,i)=>{
        const t=i*2*PI/15,r=6.25+.74*cos(3*t);
        return [r*sin(t),r*cos(t)];
      });
      const rows=[];
      for(let i=0;i<=n;i++){
        const t=i/n,scale=1-.3*t*t-.2*t**12;
        const ring=shape.map(([x,z])=>[x*scale,z*scale]);
        rows.push(floor(ring,4+i*1.35,side*(6.4-.7*t),side*1.2,side*.32,side*.58*t**8));
      }
      facade(b,rows,blue,ice,[2,7,12]);
    }
  });

  LM.evo=StreetMesh(b=>{
    lobby(b,20,18,ice);
    const rows=[];
    for(let i=0;i<=43;i++){
      const t=i/43;
      rows.push(floor(outline(7.1-.6*t,7.1-.6*t,.9),4+1.24*i,0,0,2.6*t-.33));
    }
    facade(b,rows,blue,0xe5f9ff,[1,3,5,7]);
  });

  LM.merc=StreetMesh(b=>{
    lobby(b,21,16,amber);
    // Successive setbacks keep a common vertical spine at the west edge.
    for(const [base,n,w,shift] of [[4,30,8,0],[44.5,10,6.4,-1.6],[58,8,4.8,-3.2]]){
      const rows=[];
      for(let i=0;i<=n;i++){
        const slope=base===58?-.67*(i/n)**3:0;
        rows.push(floor(outline(w,6.6,1.5),base+i*1.35,shift,0,0,slope));
      }
      facade(b,rows,bronze,amber,[1,5]);
    }
  });

  LM.oko=StreetMesh(b=>{
    lobby(b,29,16,0x8dbcff);
    for(const side of [-1,1]){
      const n=side>0?49:31;
      const rows=[];
      for(let i=0;i<=n;i++){
        rows.push(floor(outline(5.9,6.2,1.1),4+1.33*i,side*7.45,0,side*.12,side*.72*(i/n)**9));
      }
      facade(b,rows,[0x233552,0x38597b,0x607d9f,0x719fc8],0xa6bbff,[1,5]);
    }
  });

  LM.imperia=StreetMesh(b=>{
    lobby(b,22,16,ice);
    const rows=Array.from({length:41},(_,i)=>floor(outline(9,6,1.6),4+1.3*i));
    facade(b,rows,[0x143c50,0x136477,0x23869c,0x4fb0cc],ice,[1,7]);
    // Project the great oval slightly in front of the curtain wall.
    for(const side of [-1,1]){
      const arc=(i,r)=>[7.1*r*cos(i*PI/32),30+24*r*sin(i*PI/32),side*6.14];
      for(let i=0;i<64;i++){
        b.panel('light',[arc(i,1),arc(i+1,1),arc(i+1,.92),arc(i,.92)],[0,0,side],0xe2ecff);
      }
    }
  });

  LM.ostankino=StreetMesh(b=>{
    const concrete=0xddd4bf;
    drum(b,0,0,24,[[0,10],[.7,10,stone],[1,9,steel],[1.1,3,stone],[18,2,concrete]]);
    for(let i=0;i<10;i++){
      const strut=sculpture(b,0,0,0,i*PI/5,6);
      strut(concrete,[[8.4,1,1.02],[6,6,.88],[3.35,13,.67]]);
    }
    drum(b,0,0,20,[[10,4.9],[14,3.75,concrete,stone],[24,2.1,concrete,stone],
      [46,1.2,concrete],[47,3.8,steel],[48,4.45,slate],[48.4,4.5,steel],
      [50,4.1,0x4688b4,steel],[50.6,4.4,steel],[52,3.7,slate,steel],
      [52.4,3.8,concrete],[53,1.4,stone],[61,.84,concrete]]);
    for(const y of [21,35,48.35,50.6,52.4,58,61]){
      const radius=y<40?3.1:y<55?4.5:1.95;
      drum(b,0,0,20,[[y,radius],[y+.22,radius,steel]]);
      for(let j=0;j<12;j++){
        const f=SquareArchitecture.facade(b,j*PI/6,radius);
        f.face('light',[[-.39,y],[.39,y],[.39,y+.25],[-.39,y+.25]],.02,y<55?amber:0xff4444);
      }
    }
    const mast=[[61,.75]];
    for(let i=1;i<=12;i++)mast.push([61+i*1.9,.75-i*.05,i%2?0xdf413b:steel]);
    drum(b,0,0,10,mast);
    b.plate('light',0,84,.18,.64,.65,.13,0xff352e);
  });
})();

// The truss rotates in its own plane. Each cabin translates around the hub
// while its floor remains level. Share the two cabin batches across all seats.
(() => {
  const {PI,sin,cos}=Math;
  const steel=0xe4ebfc,blue=0x264462,coral=0xd85441;
  const radius=18.7,hub=23,count=24;
  const {sculpture}=SquareArchitecture;
  const station=StreetMesh(b=>{
    b.trim(0x8897aa,0,.4,0,27,.8,12);
    for(const sign of [-1,1]){
      const brace=sculpture(b,0,0,sign*3.2,0,8);
      for(const side of [-1,1]){
        brace(steel,[[side*9,.8,.7],[side*4,13,.5],[0,hub,.36]]);
        b.trim(blue,side*9,1.26,sign*3.2,2.6,1,2);
      }
      brace(blue,[[-7.3,5,.24],[7.3,5,.24]]);
    }
    b.trim(blue,0,1.6,5,14,1.6,2.2);
    for(let i=-4;i<=4;i++)b.plate('light',i*1.44,1.7,6.13,1.25,1,0,0xffdfa5);
    b.trim(coral,0,2.6,5,15,.33,2.8);
    for(let i=0;i<4;i++)b.trim(steel,0,.1+.2*i,7-.3*i,7,.2,.4);
  });
  const rotor=StreetMesh(b=>{
    const point=(i,r,z)=>[cos(i*PI/count)*r,sin(i*PI/count)*r,z];
    for(const side of [-1,1]){
      const depth=side*1.3;
      for(let i=0;i<count*2;i++){
        for(const r of [radius,radius-1.25,2.25]){
          b.panel(steel,[point(i,r,depth),point(i+1,r,depth),
            point(i+1,r-.25,depth),point(i,r-.25,depth)],[0,0,side]);
        }
        const rail=i%2?radius:radius-1.25;
        const opposite=i%2?radius-1.25:radius;
        b.panel('light',[point(i,rail,depth),point(i+1,opposite,depth),
          point(i+1,opposite-.14,depth),point(i,rail-.14,depth)],[0,0,side],0xffcb83);
        if(i%2===0){
          const spoke=sculpture(b,0,0,depth,0,5);
          const [x,y]=point(i,radius,depth);
          spoke(steel,[[0,0,.13],[x,y,.068]]);
        }
      }
    }
    for(const [r,z,tint] of [[2.2,3.32,0xffb762],[1.7,3.37,0xde4a3f],[.68,3.41,0xffedd6]]){
      for(const sign of [-1,1])b.panel('light',Array.from({length:24},(_,i)=>point(2*i,r,sign*z)),[0,0,sign],tint);
    }
    b.trim(blue,0,0,0,2,2,6.6);
    for(let i=0;i<count;i++){
      const [x,y]=point(2*i,radius,0);
      b.trim(blue,x,y,0,.17,.17,3);
    }
  });
  const cabin=StreetMesh(b=>{
    b.shell(coral,[[-2.42,.79,-.9,.9,.25],[-2.05,1.15,-1.08,1.08,.32],[-1.76,1.16,-1.08,1.08,.32]]);
    b.trim(blue,0,-1.21,0,2.28,1.16,2.01,.3);
    for(const x of [-.48,.48])b.plate('light',x,-1.16,1.02,.78,.84,.13,0xffe6b4);
    b.trim(steel,0,-.57,0,2.34,.24,2.2,.19);
    b.trim(blue,0,-.25,0,.32,.6,.32);
  });
  LM.ferris=()=>{
    const base=station(),wheel=rotor(),matrix=new THREE.Matrix4();
    wheel.position.y=hub;
    base.add(wheel);
    const seats=cabin().children.map(part=>{
      const batch=new THREE.InstancedMesh(part.geometry,part.material,count);
      batch.frustumCulled=false;
      batch.name='cabins';
      base.add(batch);
      return batch;
    });
    base.userData.anim=dt=>{
      wheel.rotation.z=(wheel.rotation.z+dt*.086)%(2*PI);
      for(let i=0;i<count;i++){
        const a=wheel.rotation.z+2*i*PI/count;
        matrix.makeTranslation(radius*cos(a),hub+radius*sin(a),0);
        for(const batch of seats)batch.setMatrixAt(i,matrix);
      }
      for(const batch of seats)batch.instanceMatrix.needsUpdate=true;
    };
    base.userData.anim(0);
    return base;
  };
})();
