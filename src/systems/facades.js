// Shared material indices are also used by landmark builders. Keep the
// existing palette order. Draw the colour and the lit panes in the same pass.
const FACM=[];
function fac(base,frame,glass,o){
  const highRise=!!o.mt;
  const rows=o.floors??(highRise?22:o.r>=14?8:o.r>=12?6:5);
  const cols=highRise?9:o.c>5?4:3;
  const width=256,height=512;
  const index=FACM.length;
  const bay=width/cols, floor=height/rows;
  const awning=['#224c51','#8c3535','#265775','#a8472a','#356960','#ad482e','#304c77'][index%7];
  const emission=ctex(width,height,(c,w,h)=>{
    c.fillStyle='#000';c.fillRect(0,0,w,h);
  });
  const e=emission.image.getContext('2d');
  // Local pattern stays stable across the entire route.
  const hash=(i,j)=>(i*31+j*19+i*j*11+index*17)%47;
  const map=ctex(width,height,(c,w,h)=>{
    const rect=(color,x,y,a,b)=>{c.fillStyle=color;c.fillRect(x,y,a,b);};
    const line=(y,t,color)=>rect(color,0,y,w,t);
    function pane(ctx,x,y,a,b,r,color){
      ctx.fillStyle=color;
      if(!r){ctx.fillRect(x,y,a,b);return;}
      ctx.beginPath();
      ctx.moveTo(x,y+b);ctx.lineTo(x,y+r);
      ctx.quadraticCurveTo(x,y,x+r,y);ctx.lineTo(x+a-r,y);
      ctx.quadraticCurveTo(x+a,y,x+a,y+r);
      ctx.lineTo(x+a,y+b);ctx.closePath();ctx.fill();
    }
    const reflect=c.createLinearGradient(0,h,w,0);
    reflect.addColorStop(0,'#1b243d');
    reflect.addColorStop(.31,glass);
    reflect.addColorStop(.57,highRise?'#326291':'#58627a');
    reflect.addColorStop(.58,highRise?'#5798b5':'#3e4c64');
    reflect.addColorStop(1,'#93b7d3');
    rect(base,0,0,w,h);
    for(let j=0;j<rows;j++){
      const ground=j===rows-1, row=j*floor;
      line(row,highRise?2:3,'rgba(40,26,38,.22)');
      if(!highRise){
        for(let k=1;k<7;k++)line(row+floor*k/7,1,'rgba(56,34,32,.095)');
        if(ground){
          line(row,floor,'rgba(38,23,26,.21)');
          line(row,6,frame);
          line(row+6,5,'rgba(46,27,42,.35)');
        }
      }
      for(let i=0;i<cols;i++){
        const key=hash(i,j), shop=ground&&!highRise;
        const a=bay*(highRise?.91:shop?.79:.53);
        const b=floor*(highRise?.82:shop?.76:.59);
        const x=i*bay+(bay-a)/2,y=row+floor*(highRise?.1:shop?.17:.19);
        const arch=!highRise&&(shop||j===rows-2||index%3===0);
        const r=arch?Math.min(a*.5,b*.43):0;
        if(!highRise){
          pane(c,x-4,y-4,a+8,b+12,r+3,'rgba(47,22,32,.33)');
          pane(c,x-4,y-6,a+8,b+9,r+3,frame);
        }
        pane(c,x,y,a,b,r,reflect);
        const lit=key<(highRise?15:22)||shop;
        if(lit){
          const warm=['#ffe19a','#ffbb77','#ffeac1'],cool=['#5eafff','#6ed5ed','#aeabff'];
          const lamp=(highRise&&key%3?cool:warm)[(i+j)%3];
          pane(e,x,y,a,b,r,lamp);
          e.fillStyle='rgba(12,21,47,.32)';
          e.fillRect(x+a*.54,y+b*.14,a*.46,b*.86);
        }
        if(highRise){
          rect('#163453',i*bay,row,1.8,floor);
          if(i%3===0)rect('#86a9be',i*bay+1,row,1.5,floor);
          if(j%6===0){
            e.fillStyle='#3294e0';e.fillRect(i*bay,row,bay,1.5);
          }
          continue;
        }
        for(const ctx of [c,e]){
          ctx.fillStyle=ctx===e?'#181c2b':'#354053';
          ctx.fillRect(x+a*.5-1.25,y,2.5,b);
          ctx.fillRect(x,y+b*.38,a,2);
          if(shop)ctx.fillRect(x,y+b*.77,a,2);
        }
        rect(frame,x-6,y+b+1,a+12,4);
        rect('rgba(70,48,53,.28)',x-5,y+b+5,a+13,3);
        if(shop){
          rect(awning,x-4,y-3,a+8,12);
          for(let k=0;k<6;k++)rect('rgba(255,230,174,.62)',x-4+k*(a+8)/6,y+6,(a+8)/12,3);
          rect('#ffdda3',x+2,y,a-4,2);
        }else if(!arch&&(j+i+index)%3===1){
          rect('#473741',x-6,y+b-11,a+12,2);
          for(let k=0;k<8;k++)rect('#473741',x-6+k*(a+10)/7,y+b-10,1.6,12);
        }
      }
    }
    if(!highRise){
      for(const x of [0,w-7]){
        rect(frame,x,0,7,h);
        for(let y=0;y<h;y+=17)rect('rgba(43,27,37,.32)',x,y,7,2);
      }
      line(0,9,frame);line(9,8,'rgba(38,22,32,.35)');
      for(let i=0;i<w;i+=12)rect(frame,i,10,7,5);
      line(h-9,9,'#736563');
    }
  });
  emission.needsUpdate=true;
  const m=M(0xffffff,{map,emissiveMap:emission,emissive:0xffffff,
    emissiveIntensity:.1,roughness:o.rg||.75,metalness:o.mt||0});
  m.userData.paneBrightness=highRise?.63:.71;
  m.userData.floors=rows;
  FACM.push(m);
  return m;
}

// The facade follows the outline all the way around a building. The ledges
// share the wall material, so a detailed building is still a single draw.
const streetEnvelope=(()=>{
  const cache=new Map();
  return function envelope(material){
    const floors=material.userData.floors;
    if(cache.has(floors))return cache.get(floors);
    const ledge=1/floors;
    const profile=floors===22?
      [[0,.5],[.09,.5],[.093,.47],[.67,.47],[.672,.443],[.93,.443],[.935,.4],[1,.4]]:
      [[0,.505],[.02,.505],[.022,.484],[ledge-.014,.484],[ledge-.012,.521],
       [ledge,.522],[ledge+.006,.49],[.963,.49],[.972,.516],[.99,.53],[1,.527]];
    const pos=[],uv=[],indices=[];
    const bevel=floors===22?.105:.041;
    for(let i=1;i<profile.length;i++){
      const corners=([y,r])=>[
        [-r+bevel,y,r],[r-bevel,y,r],[r,y,r-bevel],[r,y,-r+bevel],
        [r-bevel,y,-r],[-r+bevel,y,-r],[-r,y,-r+bevel],[-r,y,r-bevel]
      ];
      const lower=corners(profile[i-1]),upper=corners(profile[i]);
      for(let j=0;j<8;j++){
        const k=(j+1)%8,offset=pos.length/3,stop=j%2?bevel:1;
        const [a,b]=[lower[j][1],upper[j][1]];
        pos.push(...lower[j],...lower[k],...upper[k],...upper[j]);
        uv.push(0,a,stop,a,stop,b,0,b);
        indices.push(offset,offset+1,offset+2,offset,offset+2,offset+3);
      }
      if(i===profile.length-1){
        const offset=pos.length/3;
        for(const p of upper){pos.push(...p);uv.push(.01,.998);}
        for(let k=1;k<7;k++)indices.push(offset,offset+k,offset+k+1);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);geo.computeVertexNormals();
    cache.set(floors,geo);
    return geo;
  };
})();
