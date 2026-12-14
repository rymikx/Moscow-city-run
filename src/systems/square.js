// Shared by the seven recycled road segments. Art variation must not advance
// the obstacle generator's random stream or change on each lap.
const Square = (() => {
  let seed = 391;
  function noise() {
    seed = (Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }

  const granite = ctex(1024,1024,(ctx,w,h) => {
    ctx.fillStyle='#48404a';
    ctx.fillRect(0,0,w,h);
    const colors=['#817e88','#888693','#86808b','#736f7c','#7e7984','#89868c','#8c8790'];
    for(let j=0;j<40;j++) {
      const row = h/40;
      for(let i=-1;i<24;i++) {
        const col=w/24, x=col*(i+(j%2)*.5), y=j*row;
        ctx.fillStyle=colors[Math.floor(noise()*colors.length)];
        ctx.fillRect(x+1,y+1,col-1.6,row-1.7);
        ctx.fillStyle='rgba(255,230,190,.28)';
        ctx.fillRect(x+2,y+1,col-4,2);
        ctx.fillRect(x+1,y+3,1.8,row-6);
        ctx.fillStyle='rgba(25,21,36,.26)';
        ctx.fillRect(x+2,y+row-3,col-3,2);
        for(let k=0;k<8;k++) ctx.fillRect(x+noise()*col,y+noise()*row,1,1);
      }
    }
    const edge=ctx.createLinearGradient(0,0,w,0);
    for(const [u,c] of [[0,.5],[.12,.08],[.5,0],[.88,.08],[1,.5]])
      edge.addColorStop(u,'rgba(24,18,40,'+c+')');
    ctx.fillStyle=edge;
    ctx.fillRect(0,0,w,h);
    for(const sign of [-1,1]) {
      const lane=w*(.5+sign*LANE/2/8.8);
      for(const [x,span] of [[lane,11],[w*(.5+sign*.397),26],[w*(.5+sign*.436),9]]) {
        ctx.fillStyle='#544d59';
        ctx.fillRect(x-span*.5-2,0,span+4,h);
        for(let i=0;i<20;i++) {
          ctx.fillStyle=i%2 ? '#c4b5aa' : '#dbccbc';
          ctx.fillRect(x-span*.5,i*h/20+1,span,h/20-2);
        }
      }
    }
  });
  granite.wrapT=THREE.RepeatWrapping;
  granite.repeat.set(1,4);
  const road = M(0xfafaff,{map:granite,roughness:.88});

  const masonry = ctex(1024,512,(ctx,w,h) => {
    ctx.fillStyle='#823832';
    ctx.fillRect(0,0,w,h);
    for(let row=0;row<32;row++) {
      for(let i=-1;i<32;i++) {
        const x=i*32+(row%2)*16, y=row*16;
        const tint=Math.floor(noise()*22);
        ctx.fillStyle='rgb('+(177+tint)+','+(55+tint)+','+(39+tint)+')';
        ctx.fillRect(x,y,31,15);
        ctx.fillStyle='rgba(255,176,112,.26)';
        ctx.fillRect(x,y,31,1.3);
      }
    }
    const shade=ctx.createLinearGradient(0,0,0,h);
    shade.addColorStop(0,'rgba(61,23,36,.5)');
    shade.addColorStop(.21,'rgba(105,29,25,0)');
    shade.addColorStop(.65,'rgba(68,18,40,.12)');
    shade.addColorStop(1,'rgba(43,15,37,.58)');
    ctx.fillStyle=shade;
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<8;i++) {
      const x=64+128*i;
      ctx.fillStyle='rgba(64,14,34,.5)';
      ctx.beginPath();
      ctx.arc(x,102,47,Math.PI,2*Math.PI);
      ctx.lineTo(x+47,420);ctx.lineTo(x-47,420);ctx.closePath();
      ctx.fill();
      ctx.fillStyle='rgba(230,96,55,.54)';
      ctx.beginPath();
      ctx.arc(x+4,112,43,Math.PI,2*Math.PI);
      ctx.lineTo(x+47,420);ctx.lineTo(x-39,420);ctx.closePath();
      ctx.fill();
    }
    for(const [y,height,c] of [[0,12,'#8a3026'],[12,6,'#eb8861'],[18,12,'#932e21'],
      [30,5,'#c85742'],[35,6,'#783132'],[420,6,'#de7650'],[426,9,'#752b29'],
      [435,12,'#ae493b'],[447,65,'#853532'],[489,23,'#602738']]) {
      ctx.fillStyle=c;ctx.fillRect(0,y,w,height);
    }
  });
  masonry.wrapS=THREE.RepeatWrapping;
  masonry.repeat.set(2.5,1);
  const wall = M(0xffffff,{map:masonry,roughness:.94});
  const tooth = new THREE.Shape();
  tooth.moveTo(-.62,0);
  for (const [x,y] of [[.62,0],[.62,1.25],[.72,1.47],[.42,1.46],[0,1.02],
    [-.42,1.46],[-.72,1.47],[-.62,1.25],[-.62,0]]) tooth.lineTo(x,y);
  const merlon=new THREE.ExtrudeGeometry(tooth,{depth:.88,bevelThickness:.035,bevelSize:.032,bevelSegments:1});
  merlon.translate(0,0,-.44);
  merlon.rotateY(Math.PI/2);
  const brick=M(0xb44531,{roughness:.96});
  const cap=M(0xac4632);
  function fortification() {
    const group=new THREE.Group();
    group.position.x=13;
    mesh(boxG,wall,group,0,3.5,0,1.8,7,40,false);
    mesh(boxG,cap,group,0,7,0,2.04,.18,40,false);
    const rim=new THREE.InstancedMesh(merlon,brick,20);
    const transform=new THREE.Matrix4();
    for(let i=0;i<20;i++) rim.setMatrixAt(i,transform.makeTranslation(-.32,7.08,-19+2*i));
    group.add(rim);
    return group;
  }

  // Revolved profiles, bundled in one indexed buffer per street segment.
  const iron=0x202838, trim=0xb88144, glass=0xffdb94, dark=0x141d2e;
  const vertices=[], colors=[], indices=[];
  function turn(x,z,rows,sides=12) {
    for(let j=0;j<rows.length;j++) {
      const [y,r,c]=rows[j], col=new THREE.Color(c);
      const start=vertices.length/3;
      for(let k=0;k<sides;k++) {
        const angle=2*Math.PI*k/sides;
        vertices.push(x+Math.sin(angle)*r,y,z+Math.cos(angle)*r);
        colors.push(col.r,col.g,col.b);
        const l=start+k, next=start+(k+1)%sides;
        if(j) indices.push(l-sides,next-sides,l,l,next-sides,next);
      }
    }
  }
  for(const s of [-1,1]) {
    const x=s*5.73, z=s*10;
    turn(x,z,[[-.06,.33,dark],[.14,.33,dark],[.2,.27,iron],[.28,.27,trim],
      [.32,.23,iron],[.91,.175,iron],[1,.22,iron],[1.08,.22,trim],[1.14,.14,iron],
      [1.24,.105,iron],[3.89,.072,iron],[3.95,.145,trim],[4.02,.15,dark],
      [4.1,.105,iron],[4.23,.245,dark],[4.29,.27,trim],[4.32,.237,glass],
      [4.94,.343,glass],[4.96,.415,iron],[5.06,.39,iron],[5.12,.305,trim],
      [5.26,.15,iron],[5.33,.069,iron],[5.38,.092,trim],[5.52,.004,iron]],8);
    for(let k=0;k<8;k++) {
      const dx=Math.cos(k*Math.PI/4), dz=Math.sin(k*Math.PI/4);
      const start=vertices.length/3;
      turn(x+dx*.24,z+dz*.24,[[4.3,.019,dark],[4.96,.022,dark]],5);
      for(let i=start+5;i<start+10;i++) {
        vertices[i*3]+=dx*.105;
        vertices[i*3+2]+=dz*.105;
      }
    }
    for(let k=0;k<10;k++) {
      turn(s*5.1,-18+4*k,[[-.06,.115,iron],[.07,.115,dark],[.12,.087,iron],
        [.57,.066,iron],[.62,.092,trim],[.67,.092,trim],[.71,.074,dark],[.76,.006,iron]],8);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const metal=M(0xffffff,{vertexColors:true,roughness:.53,metalness:.18});
  function lights() {
    const street=new THREE.Mesh(geo,metal);
    street.castShadow=true;
    return street;
  }

  // Tile one architectural bay instead of stretching low-resolution windows
  // across the museum's entire facade. Corner blocks get their own proportions.
  const bay = ctex(256,512,(c,w,h) => {
    c.fillStyle='#aa392e';c.fillRect(0,0,w,h);
    for(let j=0;j<64;j++) for(let i=-1;i<13;i++) {
      const n=Math.floor(noise()*19);
      c.fillStyle='rgb('+(163+n)+','+(49+n)+','+(38+n)+')';
      c.fillRect(i*20+10*(j%2),j*8,19.5,7.5);
    }
    const relief=(x,y,w,h,top,face,bottom) => {
      c.fillStyle=bottom;c.fillRect(x+2,y+5,w,h);
      c.fillStyle=face;c.fillRect(x,y,w,h);
      c.fillStyle=top;c.fillRect(x,y,w,2);
    };
    const cornice=(x,y,w,h)=>relief(x,y,w,h,'#ffb586','#d75b3a','#6b261f');
    const stone=(x,y,w,h)=>relief(x,y,w,h,'#fff4c9','#fcd6af','#612526');
    const opening=(x,y,r,h,fill) => {
      c.fillStyle=fill;c.beginPath();c.arc(x,y,r,Math.PI,2*Math.PI);
      c.lineTo(x+r,y+h);c.lineTo(x-r,y+h);c.fill();
    };
    for(let j=0;j<2;j++) {
      const y=j*256;
      cornice(0,y,256,11);stone(0,y+12,256,5);
      for(let x=0;x<w;x+=16) cornice(x,y+21,10,9);
      for(const x of [0,233]) {
        cornice(x,y+32,23,190);cornice(x,y+44,23,9);
        cornice(x,y+192,23,15);stone(x,y+206,23,6);
      }
      for(const x of [74,182]) {
        opening(x,y+115,48,93,'#752524');
        opening(x,y+112,46,87,'#d05a3b');
        opening(x,y+112,40,87,'#992c27');
        opening(x,y+115,35,84,'#e18961');
        const pane=c.createLinearGradient(0,y+83,0,y+195);
        pane.addColorStop(0,'#1c1e39');pane.addColorStop(.52,'#4e5265');
        pane.addColorStop(.54,'#2c2d45');pane.addColorStop(1,'#192637');
        opening(x,y+115,30,82,pane);
        for(const x0 of [-14,0,14]) {
          c.fillStyle='#ac8064';c.fillRect(x+x0-1.5,y+115,3,83);
        }
        for(const h of [115,144,172]) {
          c.fillStyle='#b78461';c.fillRect(x-30,y+h,60,3);
        }
        for(let i=0;i<10;i++) {
          const a=Math.PI*(1+i/9);
          cornice(x+46*Math.cos(a)-3,y+108+46*Math.sin(a),6,7);
        }
        cornice(x-41,y+199,82,9);stone(x-47,y+211,94,5);
        cornice(x-8,y+50,16,14);
      }
      cornice(0,y+232,256,8);
      stone(0,y+246,256,5);
    }
  });
  const museumMaterials=new Map();
  function museum(width,height) {
    const key=width+'x'+height;
    if(!museumMaterials.has(key)) {
      const map=bay.clone();
      map.wrapS=map.wrapT=THREE.RepeatWrapping;
      map.repeat.set(Math.max(1,Math.round(width/5)),Math.round(height/8));
      map.needsUpdate=true;
      museumMaterials.set(key,M(0xffffff,{map,roughness:.88}));
    }
    return museumMaterials.get(key);
  }

  // A single, seamless sky texture. No translucent geometry or per-frame noise.
  const clouds=ctex(2048,256,(c,w,h)=>{
    for(let i=0;i<34;i++){
      const origin=noise()*w, y=57+noise()*163, span=54+noise()*126;
      for(let j=0;j<20;j++){
        const f=noise()-.5, x=origin+span*f;
        const radius=(8+noise()*21)*(1-Math.abs(f));
        const top=y-radius*.83+noise()*8;
        for(const offset of [-w,0,w]){
          const u=x+offset;
          if(u+radius*2<0 || u-radius*2>w)continue;
          c.save();
          c.translate(u,top);
          c.scale(1.95,1);
          const glow=c.createRadialGradient(0,0,0,0,0,radius);
          glow.addColorStop(0,'rgba(255,244,221,.34)');
          glow.addColorStop(.64,'rgba(251,240,229,.23)');
          glow.addColorStop(1,'rgba(255,255,255,0)');
          c.fillStyle=glow;
          c.fillRect(-radius,-radius,2*radius,2*radius);
          c.restore();
        }
      }
    }
  });
  clouds.wrapS=THREE.RepeatWrapping;
  skyU.clouds.value=clouds;
  return {road,fortification,lights,museum};
})();
