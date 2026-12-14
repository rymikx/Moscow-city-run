// Bake each design once. Every pool entry shares its geometry, including the
// small trim pieces. Only the paint and signal visibility vary per instance.
const StreetMesh = (() => {
  const materials={
    trim:M(0xffffff,{vertexColors:true,metalness:.08,roughness:.57}),
    light:new THREE.MeshBasicMaterial({vertexColors:true}),
    flash:new THREE.MeshBasicMaterial({color:0xff4728,vertexColors:true})
  };
  class Builder {
    constructor() {
      this.layers=new Map();
    }
    layer(color) {
      const key=typeof color==='number'?'trim':color;
      if(!this.layers.has(key))this.layers.set(key,{positions:[],colors:[],indices:[]});
      return this.layers.get(key);
    }
    // A convex panel. Winding is chosen explicitly, including mirrored sides.
    panel(color,pts,normal,tint) {
      const layer=this.layer(color), start=layer.positions.length/3;
      const rgb=new THREE.Color(tint??(typeof color==='number'?color:0xffffff));
      for(const p of pts) {
        layer.positions.push(...p);
        layer.colors.push(rgb.r,rgb.g,rgb.b);
      }
      const a=new THREE.Vector3(...pts[0]);
      const b=new THREE.Vector3(...pts[1]).sub(a),c=new THREE.Vector3(...pts[2]).sub(a);
      const reverse=b.cross(c).dot(new THREE.Vector3(...normal))<0;
      for(let i=1;i<pts.length-1;i++){
        layer.indices.push(start,start+i+(reverse?1:0),start+i+(reverse?0:1));
      }
    }
    face(color,z,points,tint) {
      this.panel(color,points.map(([x,y])=>[x,y,z]),[0,0,1],tint);
    }
    plate(color,x,y,z,w,h,r=0,tint) {
      const l=x-w/2,b=y-h/2,t=y+h/2,u=x+w/2;
      const shape=r?[[l+r,b],[u-r,b],[u,b+r],[u,t-r],[u-r,t],[l+r,t],[l,t-r],[l,b+r]]:
        [[l,b],[u,b],[u,t],[l,t]];
      this.face(color,z,shape,tint);
    }
    side(color,x,y,z,w,h,r=0) {
      const l=z-w/2,u=z+w/2,b=y-h/2,t=y+h/2;
      const pts=r?[[l+r,b],[u-r,b],[u,b+r],[u,t-r],[u-r,t],[l+r,t],[l,t-r],[l,b+r]]:
        [[l,b],[u,b],[u,t],[l,t]];
      this.panel(color,pts.map(([z0,y0])=>[x,y0,z0]),[Math.sign(x),0,0]);
    }
    // Horizontal contours [height, half width, rear, front, corner radius].
    // Matching loops form roof fillets, wheel skirts and sloping windscreens.
    shell(color,rows,x=0,steps=3) {
      let last;
      for(const [y,w,rear,front,r] of rows){
        const ring=[];
        for(let i=0;i<4;i++) {
          const cx=x+(i<2?w-r:r-w), cz=i===0||i===3?front-r:rear+r;
          for(let j=0;j<=steps;j++){
            const angle=(i+j/steps)*Math.PI/2;
            ring.push([cx+r*Math.sin(angle),y,cz+r*Math.cos(angle)]);
          }
        }
        if(!last)this.panel(color,ring,[0,-1,0]);
        else for(let j=0;j<ring.length;j++){
          const k=(j+1)%ring.length;
          // The ring runs from +Z to +X, counterclockwise as seen from above.
          const a=last[j],b=last[k];
          this.panel(color,[a,b,ring[k],ring[j]],[a[2]-b[2],0,b[0]-a[0]]);
        }
        last=ring;
      }
      this.panel(color,last,[0,1,0]);
    }
    trim(color,x,y,z,w,h,d,r=.02) {
      const corner=Math.min(r,w*.4,d*.4);
      this.shell(color,[[y-h/2,w/2,z-d/2,z+d/2,corner],
        [y+h/2,w/2,z-d/2,z+d/2,corner]],x,1);
    }
    wheels(z,r,width) {
      for(const sign of [-1,1]) {
        let last;
        // Stepped cross-section from inner tyre through sidewall to hub.
        for(const [depth,scale,color] of [[-.19,.9,0x15192a],[-.15,1,0x1b2030],
          [-.055,1,0x171d2c],[-.025,.91,0x22273b],[-.02,.68,0x161b2b],
          [-.014,.6,0x8e9ba8],[-.013,.44,0xd1d7de],[-.009,.35,0x3e4c61],
          [0,.205,0xb7c4cc]]){
          const ring=Array.from({length:16},(_,i)=>{
            const a=i*Math.PI/8;
            return [sign*(width+depth),r+r*scale*Math.cos(a),z+r*scale*Math.sin(a)];
          });
          if(last)for(let i=0;i<16;i++){
            const j=(i+1)%16;
            this.panel(color,[last[i],ring[i],ring[j],last[j]],
              [sign,Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)]);
          }
          last=ring;
        }
        this.panel(0x75889e,last,[sign,0,0]);
      }
    }
    geometry(layer) {
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(layer.positions,3));
      geo.setAttribute('color',new THREE.Float32BufferAttribute(layer.colors,3));
      geo.setIndex(layer.indices);
      geo.computeVertexNormals();
      geo.computeBoundingBox();
      return geo;
    }
    finish() {
      const parts=[];
      for(const [key,layer] of this.layers) {
        if(key==='approach')continue;
        const part={geo:this.geometry(layer),key};
        // A moving train swaps only the small LED panel buffer. Both
        // versions are cached and keep all lights in a single draw.
        if(key==='light' && this.layers.has('approach')){
          const signal=this.layers.get('approach'),offset=layer.positions.length/3;
          part.moving=this.geometry({
            positions:layer.positions.concat(signal.positions),
            colors:layer.colors.concat(signal.colors),
            indices:layer.indices.concat(signal.indices.map(i=>i+offset))
          });
        }
        parts.push(part);
      }
      return parts;
    }
  }

  return function factory(design,colors) {
    // A gate and a single-lane arch use the same design with different spans.
    let parts;
    return function buildObstacle() {
      if(!parts) {
        const builder=new Builder();
        design(builder,this);
        parts=builder.finish();
      }
      const g=new THREE.Group();
      for(const {geo,key,moving} of parts){
        let material=materials[key];
        if(key==='paint'){
          material=M(colors[0],{roughness:.39,metalness:.17});
          g.userData.paint=[material];
          g.userData.cols=colors;
        }
        const part=new THREE.Mesh(geo,material);
        part.name=key;
        part.castShadow=key==='paint'||key==='trim';
        if(key==='flash')g.userData.blink=part;
        if(moving)g.userData.signal={part,normal:geo,moving};
        g.add(part);
      }
      return g;
    };
  };
})();
