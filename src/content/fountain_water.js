// Radial jets share a material. Each fountain instance owns its clock
// and vertex buffers so the collection and the street never share motion.
const FountainWater=(()=>{
  const {sin,cos}=Math,turn=2*Math.PI;
  const waterPaint=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
  return ({count,source,landing,waterY,high,low})=>function addWater(g){
    const limit=source+.19;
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
      geo.boundingBox=new THREE.Box3(new THREE.Vector3(-limit,waterY-.14,-limit),new THREE.Vector3(limit,waterY+high+.9,limit));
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
        const height=(i%2?low:high)+.32*sin(time*2.7+phase);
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
  };
})();
