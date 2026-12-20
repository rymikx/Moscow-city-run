// A street-scale interpretation of the world clock on Manezhnaya Square.
(() => {
  const {monument,facade,drum}=SquareArchitecture;
  const {PI,sin,cos}=Math,turn=2*PI;
  const gold=0xe8a537,bronze=0x9e571a,gleam=0xffdb77,ink=0x172842,
    granite=0x663f46,rim=0xb47c6b,stone=0xe8b998,waterY=.84;
  const count=16,source=6.56,landing=4.66;

  // Rounded sections along a profile in the plane facing the approach.
  // Each knot is [forward, height, radius, optional half-depth].
  function rider(b){
    const c=cos(-.82),s=sin(-.82);
    function sweep(color,path,depth=0){
      let last;
      for(let j=0;j<path.length;j++){
        const [u,y,r,w=r]=path[j],a=path[j-1]||path[j],d=path[j+1]||path[j];
        const angle=Math.atan2(d[1]-a[1],d[0]-a[0]);
        const ring=[];
        for(let i=0;i<8;i++){
          const t=i*turn/8,x=u-sin(angle)*r*cos(t),z=depth+w*sin(t);
          ring.push([c*x+s*z,5.29+y+cos(angle)*r*cos(t),c*z-s*x]);
        }
        if(last)for(let i=0;i<8;i++){
          const k=(i+1)%8,t=(i+.5)*turn/8,dx=-sin(angle)*cos(t);
          b.panel(color,[last[i],last[k],ring[k],ring[i]],
            [c*dx+s*sin(t),cos(angle)*cos(t),c*sin(t)-s*dx]);
        }
        last=ring;
      }
    }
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
    // Cloak, boots, armour and crested helmet.
    sweep(bronze,[[-1.48,1.61,.01],[-1,1.57,.11,.18],[-.59,1.73,.16,.25],[-.1,1.99,.09]]);
    for(const side of [-1,1]){
      sweep(bronze,[[-.15,1.34,.12],[.2,1.17,.102],[.08,.84,.075],[.24,.8,.01]],side*.32);
    }
    sweep(bronze,[[-.18,1.17,.06],[-.13,1.43,.2],[-.2,1.85,.22,.28],[-.15,2.05,.08]]);
    sweep(gleam,[[-.16,1.98,.06],[-.11,2.18,.164],[-.12,2.32,.13],[-.12,2.46,.01]]);
    sweep(bronze,[[-.08,2.32,.04],[-.27,2.44,.073],[-.49,2.34,.005]]);
    sweep(gold,[[-.21,1.91,.1],[.03,1.72,.083],[.39,1.82,.05]],-.2);
    sweep(gleam,[[-.18,1.89,.102],[-.56,1.98,.082],[-.55,2.24,.083]],.28);
    sweep(gold,[[-1.52,2.96,.002],[-1.44,2.9,.033],[1.63,.65,.033],[1.69,.61,.001]],.3);
    sweep(gleam,[[1.54,.72,.01],[1.69,.61,.095],[1.96,.41,.002]],.3);
  }

  function clock(b){
    drum(b,0,0,48,[[0,7.92],[.13,7.92,granite],[.18,7.86,rim],[.18,7.59,stone],
      [.32,7.59,granite],[.36,7.52,rim],[.36,7.29,stone],[.46,7.29,granite],
      [.53,7.21,bronze],[.88,7.21,granite],[.91,7.34,gold],[1.02,7.34,rim],
      [1.08,7.26,stone],[1.08,6.93,rim],[1,6.84,stone],[waterY,6.84,granite],
      [waterY,6.42,0x197996],[waterY,5.25,0x248da8],[waterY,4.62,0x1d7e9f],
      [waterY,4.14,0x135b7a],[.99,4.14,ink],[1.11,4.26,rim],[1.19,4.26,gold],
      [1.24,4.08,bronze],[1.89,4.08,ink],[1.96,4.19,gold],[2.05,4.19,bronze],
      [2.12,4,gleam],[2.12,3.91,ink]]);
    // Faceted glass, with reflected bands of sky between the bronze meridians.
    const blues=[0x17496c,0x16638c,0x1b7a99,0x329bb7,0x52bad0,0x74c9d4,0xa0e3e3];
    for(let i=0;i<24;i++){
      const a=i*turn/24;
      const at=(u,v)=>{
        const t=a+u*turn/24,p=v*PI/16,r=3.92*cos(p);
        return [r*sin(t),2.12+3*sin(p),r*cos(t)];
      };
      for(let j=0;j<7;j++){
        const n=[sin(a),j/5,cos(a)];
        const panel=(col,l,r,y,h)=>b.panel(col,[at(l,y),at(r,y),at(r,h),at(l,h)],n);
        const sheen=(i+3*j)%13;
        panel(sheen<2?blues[Math.min(j+2,6)]:blues[j],-.468,.468,j,j+.94);
        panel(ink,-.468,.468,j+.94,j+1);
        panel(i%3?ink:gold,.468,.532,j,j+1);
      }
    }
    drum(b,0,0,24,[[5.05,.77],[5.12,.84,gold],[5.2,.81,ink],
      [5.21,1.04,bronze],[5.29,1.04,gold]]);
    rider(b);
    for(let i=0;i<count;i++){
      const a=turn*i/count;
      drum(b,source*sin(a),source*cos(a),8,[[waterY,.2],[.94,.18,bronze],[.98,.12,gold]]);
    }
  }

  function details(b){
    // Broken reflections running along the waterline.
    for(let i=0;i<96;i++){
      const a=i*turn/96,r=5.47+.84*sin(i*7.61);
      const point=(u,v)=>[sin(a)*v+cos(a)*u,waterY+.012,cos(a)*v-sin(a)*u];
      const length=.13+.22*(1+sin(i*1.35));
      b.panel(i%3?0x45afbf:0x9bd5df,[point(-length,r),point(-.04,r-.047),
        point(length,r+.03),point(.09,r+.049)],[0,1,0]);
    }
    // Numerals are built from short strokes, without loading a typeface.
    const marks=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abcdfg'];
    const strokes=[['a',0,.39,.2,.04],['b',.09,.19,.04,.22],['c',.09,0,.04,.22],
      ['d',0,0,.2,.04],['e',-.09,0,.04,.22],['f',-.09,.19,.04,.22],['g',0,.195,.2,.04]];
    for(let i=0;i<24;i++){
      const a=i*turn/24,f=facade(b,a,4.09),label=String(i+1);
      for(let j=0;j<label.length;j++){
        const x=(j-(label.length-1)/2)*.31;
        for(const [key,u,y,w,h] of strokes){
          if(marks[label[j]].includes(key))f.strip(gleam,x+u,1.35+y,w,h,0);
        }
      }
      const border=facade(b,a+PI/24,4.086);
      border.face(gold,[[0,1.39],[.071,1.56],[0,1.73],[-.071,1.56]],0);
      const plinth=facade(b,a,7.21);
      plinth.strip(rim,0,.54,.055,.34,.005);
      plinth.face(gold,[[0,.57],[.125,.71],[0,.85],[-.125,.71]],.022);
    }
  }

  const waterPaint=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
  function addWater(g){
    const steps=16,sides=5,segments=12;
    const directions=Array.from({length:count},(_,i)=>[sin(i*turn/count),cos(i*turn/count)]);
    const profile=Array.from({length:sides},(_,i)=>[cos(i*turn/sides),sin(i*turn/sides)]);
    const circle=Array.from({length:segments},(_,i)=>[cos(i*turn/segments),sin(i*turn/segments)]);
    function surface(name,rings,n,colors){
      const geo=new THREE.BufferGeometry(),indices=[],rgb=[];
      const pos=new THREE.BufferAttribute(new Float32Array(count*rings*n*3),3);
      pos.setUsage(THREE.DynamicDrawUsage);
      for(let j=0;j<count*rings;j++)for(let k=0;k<n;k++){
        const a=j*n+k,c=j*n+(k+1)%n;
        if(j%rings)indices.push(a-n,a,c,c,c-n,a-n);
        const color=new THREE.Color(colors[k%colors.length]);
        rgb.push(color.r,color.g,color.b);
      }
      geo.setIndex(indices);
      geo.setAttribute('position',pos);
      geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
      geo.boundingBox=new THREE.Box3(new THREE.Vector3(-6.75,.7,-6.75),new THREE.Vector3(6.75,4.6,6.75));
      geo.boundingSphere=geo.boundingBox.getBoundingSphere(new THREE.Sphere());
      const mesh=new THREE.Mesh(geo,waterPaint);
      mesh.name=name;
      g.add(mesh);
      return mesh;
    }
    const jets=surface('water-jets',steps+1,sides,[0x57b8ed,0xeaffff,0xa0eaff,0x52addb,0xfaffff]);
    const foam=surface('water-ripples',2,segments,[0xf3ffff,0x94ecff,0xc0faff]);
    const drops=surface('water-drops',3,4,[0x81d8ff,0xffffff,0xc0faff,0x65b3df]);
    const beads=drops.geometry.attributes.position;
    const streams=jets.geometry.attributes.position,splashes=foam.geometry.attributes.position;
    let time=0;
    function flow(){
      let v=0,p=0,q=0;
      for(let i=0;i<count;i++){
        const [dx,dz]=directions[i],phase=i*turn/8;
        const height=(i%2?1.44:2.86)+.32*sin(time*2.7+phase);
        // Fixed horizontal velocity and constant gravity on each arc.
        // Adjust the launch speed with pressure, keeping the landing in the pool.
        const span=source-landing,drop=.14,flight=Math.sqrt(8*height/9.81);
        for(let j=0;j<=steps;j++){
          const t=j/steps,r=source-span*t,y=waterY+drop*(1-t)+4*height*t*(1-t);
          const slope=4*height*(1-2*t)-drop,inv=1/Math.sqrt(span*span+slope*slope);
          const pulse=sin(19*(time-t*flight)+phase);
          const width=(.089+.016*pulse)*(1-.24*t+.41*t*t);
          for(let k=0;k<sides;k++){
            const [u,w]=profile[k],radius=r+width*w*slope*inv;
            streams.setXYZ(v++,dx*radius+dz*width*u,y+width*w*span*inv,dz*radius-dx*width*u);
          }
        }
        if(!foam.visible)continue;
        // A bead detaches on the falling half of each jet.
        const t=.52+.48*((time/(flight*.48)+i*.23)%1);
        const r=source-span*t,alt=waterY+drop*(1-t)+4*height*t*(1-t);
        const offset=(i%2?1:-1)*.34*t;
        for(let l=-1;l<=1;l++)for(let k=0;k<4;k++){
          const w=l===0?.057:.003;
          beads.setXYZ(q++,dx*r+dz*offset+w*circle[k*3][0],alt+l*.104,dz*r-dx*offset+w*circle[k*3][1]);
        }
        const age=(time*1.78+i*.37)%1;
        for(let ring=0;ring<2;ring++)for(let k=0;k<segments;k++){
          const [x,z]=circle[k],wave=sin(k*5+phase+time*11);
          const r=.092+.302*age+ring*(.107-.089*age)+.019*wave;
          splashes.setXYZ(p++,dx*landing+r*x,waterY+.025+(1-ring)*(1-age)*(.14+.096*wave),dz*landing+r*z);
        }
      }
      streams.needsUpdate=true;
      if(foam.visible)beads.needsUpdate=splashes.needsUpdate=true;
    }
    flow();
    return (dt,z)=>{
      drops.visible=foam.visible=Save.d.quality!=='low'&&z>-85&&z<32;
      if(z<=-85||z>=32||!(dt>0))return;
      time+=dt;
      flow();
    };
  }
  LM.fount=monument(clock,details,addWater);
})();
