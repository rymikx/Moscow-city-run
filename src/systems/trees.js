// A street tree and its planting bed are one mesh. Two shared resolutions
// let the far side of the road use fewer branches and leaf clusters.
const Planting=(()=>{
  function tree(detailed){
    const positions=[],colors=[];
    let seed=812;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const stem=new THREE.CylinderGeometry(.57,1,1,detailed?7:4,1,true).toNonIndexed();
    const crown=new THREE.IcosahedronGeometry(1,0);
    const full=new THREE.IcosahedronGeometry(1,detailed?1:0);
    const palette=[0x3c773f,0x52863e,0x49854e,0x609644,0x72a940];
    function append(buffer,shade){
      const p=buffer.attributes.position;
      for(let i=0;i<p.count;i++){
        positions.push(p.getX(i),p.getY(i),p.getZ(i));
        colors.push(shade.r,shade.g,shade.b);
      }
    }
    function limb(start,end,radius){
      const a=new THREE.Vector3(...start), b=new THREE.Vector3(...end);
      const axis=b.clone().sub(a);
      const transform=new THREE.Matrix4().compose(a.lerp(b,.5),
        new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),axis.clone().normalize()),
        new THREE.Vector3(radius,axis.length(),radius));
      append(stem.clone().applyMatrix4(transform),new THREE.Color(0x714931));
    }
    function cluster(x,y,z,r,h,d,color,large=false) {
      const buf=(large?full:crown).clone().rotateY(random()*6.28).scale(r,h,d).translate(x,y,z);
      const p=buf.attributes.position,base=new THREE.Color(color);
      for(let i=0;i<p.count;i++){
        const px=p.getX(i),py=p.getY(i),pz=p.getZ(i);
        const t=(py-y)/h;
        const rough=1+.088*Math.sin(6*px+3*py)*Math.cos(5*pz-2*py);
        positions.push(x+(px-x)*rough,y+(py-y)*rough,z+(pz-z)*rough);
        const shade=base.clone().multiplyScalar(.82+.21*t+.1*Math.sin(px*4-pz*6));
        colors.push(shade.r,shade.g,shade.b);
      }
    }
    limb([0,-.12,0],[.07,1.79,-.08],.21);
    limb([.07,1.78,-.08],[-.18,3.8,.17],.14);
    for(let i=0;i<5;i++){
      const a=i*2.4, x=Math.sin(a),z=Math.cos(a), y=2.61+i*.25;
      limb([.03,1.31+i*.25,0],[x*.96,y,z*.95],.085);
      cluster(x*.8,y+.41,z*.76,1.11,1.12,1.04,palette[i],i%2===0);
      if(detailed){
        cluster(x*1.35,y+.19,z*1.27,.64,.59,.63,palette[(i+2)%5]);
        cluster(x*.69,y+1,z*.64,.75,.66,.82,palette[(i+3)%5]);
      }
    }
    cluster(-.11,4.27,0,1.44,1.24,1.31,0x699f44,true);
    cluster(.04,.053,0,.98,.18,.96,0x385b3d);
    if(detailed){
      for(let i=0;i<9;i++){
        const a=i*2.4,x=.65*Math.cos(a),z=.65*Math.sin(a);
        cluster(x,.209,z,.39,.29,.36,palette[i%5]);
        if(i%2===0)cluster(x,.43,z,.134,.121,.136,i%3?0xffbe53:0xef5971);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    return geo;
  }
  const near=tree(true),far=tree(false);
  const leaf=M(0xffffff,{vertexColors:true,roughness:.96});
  const local=new THREE.Object3D();
  const tints=[0xc4e4cb,0xe5f1cb,0xffe6aa,0xe2edba,0xb9e9d1,0xffdea6,0xc0e8cd];
  function create(){
    const grove=new THREE.InstancedMesh(near,leaf,6);
    grove.frustumCulled=false;
    grove.receiveShadow=true;
    // Keep shader layout identical across rerolls, including empty segments.
    grove.setColorAt(0,new THREE.Color(0xffffff));
    return grove;
  }
  function plant(grove,zone,index,count,hasWater,occupied){
    grove.count=0;
    for(let i=0;i<count;i++){
      const side=i%2?1:-1;
      if(occupied.includes(side))continue;
      const t=(index*13+zone*29+i*7)%23;
      const x=hasWater&&side<0?6.95:7.25+.73*Math.sin(t);
      const scale=.86+.19*Math.cos(t*2.7);
      // Offset the two ranks and keep the street lamps at +/-10 clear.
      const z=([-15,-2.5,12.7][i>>1])+side*1.8+.65*Math.sin(t*5);
      local.position.set(side*x,-.045,z);
      local.rotation.y=t*.93;
      local.scale.set(scale,scale*(1+.18*Math.sin(t)),scale);
      local.updateMatrix();
      grove.setMatrixAt(grove.count,local.matrix);
      grove.setColorAt(grove.count++,new THREE.Color(tints[zone]).multiplyScalar(.95+.05*Math.cos(t)));
    }
    grove.visible=grove.count>0;
    grove.instanceMatrix.needsUpdate=grove.instanceColor.needsUpdate=true;
  }
  // The opposite shore is always distant. These instances use the same
  // low resolution canopy and the bank group's local coordinates.
  function bank(grove,index){
    grove.geometry=far;
    grove.count=5;
    for(let i=0;i<grove.count;i++){
      const phase=index*3.41+i*2.27,k=1.08+.32*Math.cos(phase);
      local.position.set(-4.9+Math.sin(phase),-.045,-16+i*8+Math.sin(phase*2)*1.66);
      local.rotation.y=phase;
      local.scale.set(k,k*.92,k);
      local.updateMatrix();
      grove.setMatrixAt(i,local.matrix);
      grove.setColorAt(i,new THREE.Color(i%3?0xf5c680:0xff9755));
    }
    grove.instanceMatrix.needsUpdate=grove.instanceColor.needsUpdate=true;
  }
  function level(grove,z){
    if(!grove.count)return;
    const detailed=Save.d.quality!=='low' && z>-59 && z<34;
    grove.visible=z<36;
    grove.geometry=detailed?near:far;
    grove.castShadow=detailed;
  }
  return {create,plant,bank,level};
})();
