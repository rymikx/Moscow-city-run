// Pavement displays, cafes and planted approaches to landmarks.
// Geometry is baked once per design. Positive X is the right pavement.
const StreetWalk=(()=>{
  const {drum,facade}=SquareArchitecture;
  const {sin,cos,PI}=Math;
  const wood=0x814321,oak=0xcd8345,cream=0xffedcb,brass=0xefae49,ink=0x24283c;
  const teal=0x107579,berry=0xd23240;

  function flowers(b,x,z){
    drum(b,x,z,10,[[0,.32],[.48,.46,wood],[.51,.49,brass],[.6,.48,oak],[.62,.4,wood]]);
    for(let i=0;i<8;i++){
      const a=i*PI/4,u=x+.288*cos(a),v=z+.288*sin(a);
      const y=.76+.124*sin(5*i);
      drum(b,u,v,5,[[.57,.13],[.7,.198,0x396439],[y+.13,.03,0x74a139]]);
      drum(b,u,v,6,[[y,.05],[y+.12,.125,i%2?berry:0xff9229],[y+.2,.073,i%2?0xff7e85:brass]]);
    }
  }

  function terrace(b){
    for(const s of [-1,1]){
      const x=9.1,z=s*2.72,color=s===1?berry:teal;
      drum(b,x,z,12,[[0,.35],[.08,.36,ink],[.19,.09,ink],[.88,.065,wood],
        [.88,.74,oak],[.96,.74,cream],[.96,.05,oak],[3.74,.05,wood],[3.83,.021,brass]]);
      for(const side of [-1,1]){
        const v=z+side*1.09;
        for(const i of [-1,1])for(const j of [-1,1]){
          const back=j===side;
          b.trim(ink,x+i*.255,back?.59:.26,v+j*.249,.053,back?1.18:.52,.053);
        }
        b.trim(oak,x,.524,v,.67,.088,.684,.071);
        for(const y of [.927,1.1])b.trim(color,x,y,v+side*.249,.628,.14,.064);
      }
      // Alternating sewn panels, a scalloped skirt and matching undersides.
      for(let i=0;i<16;i++){
        const a=i*PI/8,t=(i+1)*PI/8,m=(a+t)/2,cloth=i%2?color:cream;
        const edge=u=>[x+2.07*cos(u),3.03,z+2.07*sin(u)];
        const l=edge(a),r=edge(t),peak=[x,3.74,z];
        b.panel(cloth,[l,r,peak],[0,1,0]);
        b.panel(cloth,[l,r,peak],[0,-1,0]);
        const down=p=>[p[0],2.824,p[2]];
        b.panel(cloth,[l,r,down(r),[x+2.03*cos(m),2.701,z+2.03*sin(m)],down(l)],[cos(m),0,sin(m)]);
      }
    }
    flowers(b,7.6,0);
    flowers(b,10.44,4.81);
  }

  function gallery(b){
    // Three original city studies. The coloured cutouts share a single
    // unlit batch so that the paintings stay legible in the shade.
    for(const s of [-1,0,1]){
      const x=9.02+1.13*s,z=s*4.1,a=-.89+.13*s;
      const f=facade(b,a,0,x,z);
      const y=s===0?1.23:.92;
      function timber(u,v,d,U,V,D,w,h){
        const point=(i,j,k)=>f.point((i?U:u)+j*w/2,i?V:v,(i?D:d)+k*h/2);
        for(const sign of [-1,1]){
          const n=[sign*sin(a),0,sign*cos(a)];
          b.panel(oak,[point(0,-1,sign),point(0,1,sign),point(1,1,sign),point(1,-1,sign)],n);
          b.panel(wood,[point(0,sign,-1),point(0,sign,1),point(1,sign,1),point(1,sign,-1)],[n[2],0,-n[0]]);
        }
      }
      for(const k of [-1,1])timber(k*.91,0,-.12,k*.27,y+1.85,-.12,.152,.176);
      timber(0,0,-1.03,0,y+1.66,-.21,.143,.118);
      timber(0,y+1.31,-.1,0,y+2.46,-.1,.154,.116);
      timber(0,y-.196,0,0,y+2.188,0,2.82,.146);
      f.strip(wood,0,y-.196,2.82,2.384,.076);
      f.strip(brass,0,y-.119,2.687,2.246,.09);
      f.strip(cream,0,y-.065,2.573,2.128,.102);
      f.strip(oak,0,y-.25,3.04,.108,.13);
      const panel=(color,points,d)=>f.face('light',points.map(([u,v])=>[u,y+v]),d,color);
      const rect=(color,u,v,w,h,d)=>panel(color,[[u,v],[u+w,v],[u+w,v+h],[u,v+h]],d);
      const disk=(color,u,v,r,d)=>panel(color,Array.from({length:16},(_,i)=>
        [u+r*cos(i*PI/8),v+r*sin(i*PI/8)]),d);
      rect([0x82cada,0xff9066,0x464581][s+1],-1.2,0,2.4,2,.115);
      disk(0xffec9d,.608,1.46,.326,.124);
      rect(s===0?0xffc687:0x64bac5,-1.2,0,2.4,.52,.135);
      for(let k=-3;k<=3;k++){
        const u=k*.32,h=.38+.182*cos(k*7.51+s*1.64);
        rect(k%2?0x435276:0x273451,u-.16,.513,.322,h,.141);
        rect(cream,u-.074,.639,.081,.131,.147);
      }
      if(s===-1){
        for(const k of [-1,0,1]){
          const u=.49*k-.12,h=1.4-.289*Math.abs(k);
          rect(cream,u-.194,.48,.389,h-.48,.155);
          disk(k===0?brass:teal,u,h,.22,.17);
          panel(k===0?brass:teal,[[u-.203,h+.057],[u+.203,h+.057],[u,h+.398]],.177);
          rect(ink,u-.04,h-.37,.08,.225,.183);
        }
      }else if(s===0){
        rect(berry,-.56,.5,.62,.669,.156);
        panel(teal,[[-.638,1.15],[.13,1.15],[-.255,1.856]],.166);
        disk(ink,-.25,.93,.192,.169);
        disk(cream,-.25,.93,.136,.175);
        rect(berry,-.3,1.794,.096,.131,.177);
      }else{
        for(const [u,h] of [[-.89,1.51],[-.39,1.86],[.056,1.25]]){
          panel(ink,[[u,.48],[u+.36,.48],[u+.36,h],[u,h-.275]],.157);
          rect(0x69c6da,u+.255,.53,.048,h-.69,.161);
        }
      }
      for(let k=0;k<4;k++)rect(k%2?cream:teal,.54*sin(k*4),.09+k*.103,.421,.031,.182);
    }
    flowers(b,7.35,2.23);
    flowers(b,9.95,-2.64);
  }

  // A stone curb, recessed soil and a clipped hedge share a rounded outline.
  function planter(b,x,z,w,l,modern){
    const half=l/2,base=modern?0x354051:0xa28c7c,lip=modern?0x8899a9:0xedcfac;
    const contour=(y,inset)=>[y,w/2-inset,z-half+inset,z+half-inset,.42-inset];
    b.shell(base,[contour(0,.09),contour(.34,0)],x,2);
    b.shell(lip,[contour(.34,-.03),contour(.43,-.03)],x,2);
    b.shell(0x365333,[contour(.43,.12),contour(.49,.13)],x,2);
  }

  function shrub(b,x,y,z,r,h){
    drum(b,x,z,8,[[y,.6*r],[y+.31*h,r,0x204637],[y+.7*h,.87*r,0x397543],
      [y+.94*h,.48*r,0x689b46],[y+h,.18*r,0x94b950]]);
  }

  function seat(b,x,z){
    for(const s of [-1,1])b.trim(ink,x,.22,z+s*1.09,.59,.49,.15);
    for(let j=0;j<5;j++)b.trim(j%2?wood:oak,x+(j-2)*.153,.507,z,.143,.095,2.78);
  }

  // Inlaid stone compass at the crossing of the paths. Keep the paving
  // flush with the pavement, which lies just below road level.
  function mosaic(b,x,z){
    const point=(a,r)=>[x+r*cos(a),-.018,z+r*sin(a)];
    for(let i=0;i<16;i++){
      const a=i*PI/8,t=a+PI/8,mid=(a+t)/2;
      const p=point(a,1.64),q=point(t,1.64),tip=point(mid,i%2?.74:1.14);
      b.panel(i%2?0xb89874:cream,[p,q,point(t,1.82),point(a,1.82)],[0,1,0]);
      b.panel(0x786b65,[p,q,tip],[0,1,0]);
      const center=point(0,0);
      b.panel(i%2?0xc69768:cream,[center,p,tip],[0,1,0]);
      b.panel(i%2?0x95654a:0xd6af85,[center,tip,q],[0,1,0]);
    }
  }

  function parterre(b){
    // A pair of annual beds, a walking aisle and a row of pyramidal yews.
    for(const z of [-.66,10.66]){
      planter(b,9.51,z,3.61,7.68,false);
      for(let i=-3;i<=3;i++)for(const s of [-1,1]){
        const x=9.51+s*1.04,v=z+i*.97;
        shrub(b,x,.46,v,.51,.42);
        for(let j=-1;j<=1;j++){
          const u=x+.24*sin(i*7+j*2),t=v+.29*j;
          drum(b,u,t,5,[[.72,.07],[.89,.21,i%2?berry:0xff9426],
            [.97,.14,i%2?0xff7272:0xffda65]]);
        }
      }
      for(const j of [-1,0,1])shrub(b,9.51,.47,z+j*2.4,.7,j?1.03:1.54);
      planter(b,15.45,z,2.23,7.68,false);
      for(const j of [-1,0,1])shrub(b,15.45,.46,z+j*2.53,.92,2.34);
    }
    mosaic(b,12.8,5);
    for(const x of [7.3,11.7,13.96,16.88])
      b.trim(0xb5a292,x,.003,5,.153,.021,20);
  }

  function grove(b,modern){
    const x=modern?9.85:10.69;
    for(const z of [-1,5,11]){
      planter(b,x,z,2.65,4.67,modern);
      for(const s of [-1,1])shrub(b,x,.48,z+s*1.51,.71,.61);
      // A clear trunk below a two-tone crown lets the facade show through.
      drum(b,x,z,8,[[.46,.18],[1.97,.092,wood]]);
      const lean=.26*sin(z),height=modern?1.28:1.66+.15*cos(z*2);
      shrub(b,x+lean,1.65,z,1.06,height);
      for(const sign of [-1,1]){
        const u=x+sign*.55,v=z+sign*.69;
        SquareArchitecture.sculpture(b,x,0,z,0,5)(wood,
          [[0,1.18,.095],[sign*.49,2.06,.055]]);
        shrub(b,u,1.65+lean*sign,v,.73,1.13);
      }
      seat(b,x-1.8,z);
      if(!modern){
        flowers(b,x-1.8,z+1.99);
        planter(b,15.86,z,2.77,4.67,false);
        for(const s of [-1,0,1])shrub(b,15.86,.46,z+s*1.35,.81,s?.89:1.21);
      }
    }
  }

  const makers={
    gallery:StreetMesh(gallery),terrace:StreetMesh(terrace),
    parterre:StreetMesh(parterre),grove:StreetMesh(b=>grove(b,false)),avenue:StreetMesh(b=>grove(b,true))
  };
  function place(segment,plot){
    const group=segment.walk;
    group.visible=!!plot;
    if(!plot)return;
    const [kind,side]=plot;
    let selected=group.getObjectByName(kind);
    if(!selected){
      selected=makers[kind]();
      selected.name=kind;
      if(kind!=='gallery'&&kind!=='terrace')
        for(const child of selected.children)child.castShadow=false;
      group.add(selected);
    }
    for(const child of group.children)child.visible=child===selected;
    group.scale.x=side;
  }
  return {place};
})();
