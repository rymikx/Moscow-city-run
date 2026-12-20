// The two memorials share the narrow strip between benches and the Kremlin wall.
// Local +Z faces the street, +X faces the approaching camera.
(() => {
  const {monument,facade,drum}=SquareArchitecture;
  const {sin,cos,PI}=Math;
  const gold=0xe6a43b,shine=0xffdb79,ochre=0xa66423,bronze=0x87532e,
    deep=0x392c2b,slate=0x555361,granite=0x948e8b,edge=0xcfc2ad,ash=0xb3ada5;

  // A diagonal relief so both the silhouette and feather ridges read in profile.
  function eagle(b){
    const a=PI*.24,c=cos(a),s=sin(a);
    const p=(u,v,d)=>[c*u+s*d,17.42+v,-s*u+c*d];
    function relief(poly,hue,depth=.085,offset=0){
      const front=poly.map(([x,y])=>p(x,y,offset+depth));
      const back=poly.map(([x,y])=>p(x,y,offset-depth));
      b.panel(hue,front,[s,0,c]);
      b.panel(gold,back,[-s,0,-c]);
      const mid=poly.reduce((q,[x,y])=>[q[0]+x/poly.length,q[1]+y/poly.length],[0,0]);
      for(let i=0;i<poly.length;i++){
        const j=(i+1)%poly.length,u=(poly[i][0]+poly[j][0])/2-mid[0];
        b.panel(ochre,[front[i],front[j],back[j],back[i]],
          [u*c,(poly[i][1]+poly[j][1])/2-mid[1],-u*s]);
      }
    }
    const crown=(x,y,r)=>{
      relief([[x-r,y+r],[x-.66*r,y],[x+.66*r,y],[x+r,y+r]],gold);
      relief([[x-.72*r,y+.94*r],[x,y+1.6*r],[x+.72*r,y+.94*r]],shine);
    };
    for(const sign of [-1,1]){
      const half=(poly,hue,d,z)=>relief(poly.map(([u,v])=>[u*sign,v]),hue,d,z);
      half([[.14,.59],[.28,1.26],[1.04,1.94],[1.49,1.82],[1.06,.87]],ochre);
      for(let i=0;i<7;i++){
        const t=i/6,x=1.94-.69*t,y=2.27-1.68*t;
        half([[.37+.22*t,1.23-.43*t],[x-.06,y-.22],[x,y],
          [1.12-.33*t,1.79-.81*t]],i%2?gold:shine,.052,.095);
      }
      half([[.06,1.06],[.28,1.72],[.48,1.82],[.43,1.19],[.24,.95]],gold,.13);
      half([[.21,1.64],[.25,1.94],[.51,1.99],[.71,1.79],[.54,1.62]],shine,.14);
      half([[.57,1.87],[.88,1.77],[.76,1.62],[.53,1.69]],gold,.105);
      half([[.41,1.84],[.5,1.86],[.48,1.78]],deep,.02,.15);
      half([[.22,.55],[.29,.74],[.85,.44],[.81,.33]],gold);
      half([[.04,2.38],[.39,2.18],[.36,2.1],[.03,2.26]],gold,.038);
      crown(sign*.36,2,.17);
      for(let i=0;i<3;i++){
        const x=sign*(i+.33)*.24;
        relief([[0,.72],[x-.14,.13+i*.08],[x+.14,.12+i*.08]],gold);
      }
    }
    crown(0,2.25,.25);
    relief([[-.43,1.23],[0,1.46],[.43,1.23],[.34,.66],[0,.38],[-.34,.66]],shine,.2);
    relief([[-.25,1.11],[.25,1.11],[.21,.78],[0,.61],[-.21,.78]],0x94372c,.025,.21);
    relief([[-.095,.92],[0,1.06],[.095,.92],[0,.75]],shine,.025,.25);
  }

  function shield(f,u,y,r,d){
    for(const [scale,color,depth] of [[1,ochre,d],[.86,shine,d+.016],[.68,slate,d+.03]]){
      const w=r*scale;
      f.face(color,[[u-w,y+w],[u+w,y+w],[u+w,y-.38*w],[u,y-1.22*w],[u-w,y-.38*w]],depth);
    }
    f.face(gold,[[u-r*.46,y],[u,y+r*.59],[u+r*.46,y],[u,y-r*.56]],d+.046);
  }

  function obelisk(b){
    for(const [y,h,w,color] of [[0,.22,5.22,granite],[.22,.21,4.76,edge],
      [.43,.22,4.32,ash],[.65,.24,3.91,slate],[.89,.12,3.78,edge],
      [1.01,.31,3.57,granite],[1.32,2.27,3.19,ash],[3.59,.18,3.39,slate],
      [3.77,.16,3.68,edge],[3.93,.32,3.33,granite],[4.25,.18,2.82,edge]]){
      b.trim(color,0,y+h/2,0,w,h,w,.055);
    }
    // A continuous taper with small joints between individual courses.
    const width=y=>1.23-.047*(y-4.43);
    for(let i=0;i<6;i++){
      const lo=4.43+i*2,hi=lo+2,a=width(lo),c=width(hi);
      b.shell(i%2?0xa9a5a2:0xb0aaa2,[[lo,a,-a,a,.092],[hi,c,-c,c,.086]],0,1);
      b.trim(slate,0,hi,0,2*c+.01,.026,2*c+.01,.082);
    }
    b.shell(ash,[[16.43,.68,-.68,.68,.08],[17.04,.28,-.28,.28,.05]],0,1);
    drum(b,0,0,12,[[17,.36],[17.2,.36,ochre],[17.28,.26,shine],
      [17.36,.27,gold],[17.52,.38,bronze],[17.61,.38,gold]]);
    eagle(b);
    for(let i=0;i<4;i++){
      const f=facade(b,i*PI/2,1.595);
      f.strip(granite,0,1.39,2.91,2.1,.017);
      f.strip(ash,0,1.47,2.76,1.95,.038);
      f.arch(slate,0,1.76,1.43,1.56,.055);
      shield(f,0,2.56,.51,.079);
      for(const s of [-1,1])shield(f,s*1.03,2.51,.24,.079);
    }
  }

  function stonework(b){
    for(let i=0;i<4;i++){
      const a=i*PI/2,f=facade(b,a,1.6);
      for(const sign of [-1,1]){
        for(let k=0;k<8;k++){
          const t=k*.162,u=sign*(.16+.77*sin(t)),y=1.7+.61*(1-cos(t));
          f.face(gold,[[u,y],[u+sign*.16,y+.03],[u+sign*.2,y+.2],[u+sign*.04,y+.15]],.093);
        }
      }
      for(let k=-3;k<=3;k++)shield(f,k*.42,4.08,.129,.074);
      // Sloped engraving follows the shaft instead of floating above it.
      const point=(u,y,offset)=>{
        const d=1.23-.047*(y-4.43)+offset;
        return [u*cos(a)+d*sin(a),y,d*cos(a)-u*sin(a)];
      };
      const mark=(color,pts,d)=>b.panel(color,pts.map(([u,y])=>point(u,y,d)),[sin(a),0,cos(a)]);
      for(const side of [-1,1]){
        const x=y=>side*(1.04-.047*(y-4.43));
        mark(granite,[[x(4.65),4.65],[x(4.65)+.035,4.65],[x(16.2)+.035,16.2],[x(16.2),16.2]],.012);
      }
      if(i===0){
        for(const [r,color,d] of [[.57,ochre,.03],[.5,gold,.045],[.41,slate,.06]])
          mark(color,[[-r,15.77],[r,15.77],[.87*r,14.95],[0,14.58],[-.87*r,14.95]],d);
        // Stylised griffin in the upper shield.
        mark(gold,[[-.19,15.1],[-.06,15.41],[.24,15.23],[.19,15.04]],.083);
        for(let j=0;j<3;j++){
          const v=15.48-.08*j;
          mark(shine,[[-.05,15.24],[.24,v],[.32,v+.16]],.088);
        }
        mark(shine,[[-.32,15.4],[-.11,15.56],[.02,15.32],[-.13,15.25]],.094);
        mark(gold,[[-.21,15.18],[.03,15.19],[-.15,14.89]],.09);
        mark(shine,[[.09,15.21],[.24,15.15],[.19,14.95]],.1);
        for(let k=0;k<18;k++){
          const y=5.1+k*.48,w=(.65-.014*k)*(k%3===0?.73:1);
          // The engraving is reduced to broken incisions at street scale.
          for(let j=-5;j<=5;j++){
            const x=j*w/5.6,h=.089+.04*cos(3*j+k);
            mark(slate,[[x-.032,y],[x+.033,y],[x+.033,y+h],[x-.032,y+h]],.019);
          }
        }
      }
    }
  }
  LM.obelisk=monument(obelisk,stonework);

  const porphyry=0x6d343b,red=0x77383a,cut=0x4d2732,polish=0x382630,
    metal=0x79502e,copper=0xb17a3e,patina=0x433d32;
  const fireZ=.68,fireY=.98;

  function burner(b){
    // Ten triangular facets leave the centre open for a recessed burner.
    const point=(i,r,y)=>[sin(i*PI/5)*r,y,fireZ+cos(i*PI/5)*r];
    for(let i=0;i<10;i++){
      const rim=k=>point(k,k%2?.72:1.6,.59);
      const l=rim(i),r=rim(i+1),a=point(i,.45,.95),c=point(i+1,.45,.95);
      b.panel(i%2?0x94613a:0xdfa457,[l,r,a],[0,1,0]);
      b.panel(i%2?0xc27d36:0xe69738,[a,c,r],[0,1,0]);
      b.panel(bronze,[l,r,[r[0],.49,r[2]],[l[0],.49,l[2]]],
        [sin((i+.5)*PI/5),0,cos((i+.5)*PI/5)]);
    }
    drum(b,0,fireZ,20,[[.54,.46],[.95,.46,metal],[.99,.43,shine],
      [1,.37,bronze],[1.005,.34,deep]]);
  }

  function banner(b){
    // A bronze cloth folds over the front edge of the tomb. Each fold has
    // a sunlit ridge and a darker return. No image or external material.
    const path=[[-2.08,1.34],[-1.69,1.45],[-1.18,1.47],[-.62,1.43],
      [-.46,1.32],[-.42,1.1],[-.37,.91],[-.39,.62]];
    const p=(j,k)=>{
      const [z,y]=path[j],t=k/30;
      const fold=.078*sin(28*t+j*.36)+.039*sin(51*t-j*.24);
      return [-2.75+t*4.05+.125*j,y+(j<=4?fold:0)+(j===7?.24*t:0),z+(j>3?fold:0)];
    };
    for(let j=0;j<path.length-1;j++){
      for(let k=0;k<30;k++){
        const color=k===29?copper:k%7<3?0x816340:0x644d34;
        b.panel(color,[p(j,k),p(j,k+1),p(j+1,k+1),p(j+1,k)],[0,j<=3?1:0,j>=3?1:0]);
        if(j===6){
          const a=p(7,k),c=p(7,k+1);
          const hem=([x,y,z])=>[x,y-.048,z+.004];
          b.panel(copper,[a,c,hem(c),hem(a)],[0,0,1]);
        }
      }
      for(const k of [0,30]){
        const v=p(j,k),w=p(j+1,k);
        const inside=([x,y,z])=>[x,y-.12,z-.082];
        b.panel(patina,[v,w,inside(w),inside(v)],[k?1:-1,0,0]);
      }
    }
    // Rolled rim, visor and rounded crown of the helmet.
    const x=-1.09,z=-1.37;
    drum(b,x,z,24,[[1.42,.66],[1.53,.71,deep],[1.59,.69,copper],
      [1.65,.58,metal],[1.89,.541,patina],[2.05,.44,0x645638],
      [2.16,.27,0x77633a],[2.2,.09,0x8e7947]]);
    b.shell(metal,[[1.5,.57,z-.13,z+.72,.24],[1.57,.52,z-.08,z+.63,.2]],x,4);
  }

  function memorial(b){
    b.trim(granite,0,.094,0,19.8,.188,5.23);
    b.trim(ash,0,.233,-.06,19.42,.09,5.08);
    b.trim(cut,0,.336,-.04,18.96,.122,4.76);
    b.trim(red,0,.424,-.04,18.96,.054,4.76);
    b.trim(polish,0,.474,fireZ,5.33,.046,3.32);
    b.trim(porphyry,0,.824,-1.47,6.52,.74,1.68);
    b.trim(cut,0,1.201,-1.47,6.64,.075,1.77);
    b.trim(red,0,1.262,-1.47,6.67,.047,1.78);
    banner(b);
    burner(b);
    // Offset the tall side wall away from the sightline to the fire.
    b.trim(cut,-6.29,1.64,-1.7,5.55,2.38,1.04);
    b.trim(porphyry,-6.29,1.67,-1.61,5.52,2.32,1.08);
    b.trim(red,-6.29,2.85,-1.61,5.58,.081,1.13);
    for(let i=0;i<4;i++){
      const x=4.21+i*1.41;
      b.trim(cut,x,.876,-1.46,1.32,.85,1.56);
      b.trim(red,x,1.321,-1.46,1.35,.055,1.59);
      const f=facade(b,0,.68,x,-1.36);
      for(let k=0;k<10;k++){
        const pt=(j,r)=>[sin(j*PI/5)*r,.95+cos(j*PI/5)*r];
        f.face(k%2?gold:shine,[[0,.95],pt(k,k%2?.085:.202),
          pt(k+1,k%2?.202:.085)],.023);
      }
    }
  }

  function branch(b,point,normal,hue,light){
    // Each leaf is folded down its midrib.
    const panel=(c,pts)=>b.panel(c,pts.map(([x,y,d])=>point(x,y,d)),normal);
    for(let i=0;i<12;i++){
      const x=i*.158,y=x*x*.082,v=x+.17;
      panel(metal,[[x,y,0],[v,.082*v*v,0],[v,.082*v*v+.036,0],[x,y+.036,0]]);
      for(const s of [-1,1]){
        const t=x*.16,base=[x,y,.02],end=[x+.29-s*t*.19,y+s*.17+t*.29,.064];
        const mid=[x+.14,y+s*.089+t*.14,.095];
        panel(light,[base,mid,end,[x+.065,y+s*.15+t*.13,.066]]);
        panel(hue,[base,[x+.21,y+s*.045+t*.13,.054],end,mid]);
      }
    }
  }

  function memorialDetails(b){
    branch(b,(u,v,d)=>[-.52+u,1.59+d-.03*u,-1.03-v],[0,1,0],metal,gold);
    for(const s of [-1,1]){
      branch(b,(u,v,d)=>[-6.29+s*(u*.96-v*.37),1.02+u*.36+v*.93,-1.044+d],
        [0,0,1],copper,shine);
      for(let i=0;i<4;i++){
        const x=s*(3.25+1.67*i);
        b.trim(polish,x,.46,.74,.023,.013,3.17);
      }
      // Clusters of red carnations on either side of the central slab.
      for(let i=0;i<8;i++){
        const x=s*(3.45+i*.44),z=.42+.39*sin(2.93*i);
        b.panel(0x30513c,[[x,.48,z],[x+.038,.48,z],[x+s*.78,.48,z+.78],
          [x+s*.73,.48,z+.81]],[0,1,0]);
        drum(b,x,z,7,[[.472,.075],[.58,.154,0x821225],[.65,.134,0xde0e22],
          [.68,.081,0xf33124]]);
        for(let j=0;j<5;j++){
          const a=j*2*PI/5;
          drum(b,x+.106*sin(a),z+.106*cos(a),5,[[.537,.066],[.636,.083,0xc41224],
            [.673,.061,j%2?0xe4172c:0xec3624]]);
        }
      }
    }
  }

  // One small dynamic mesh per pooled instance. Rings bend progressively
  // with height. Nothing is allocated or re-triangulated during animation.
  const flamePaint=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
  const fireGlow=new THREE.SpriteMaterial({map:haloTex,color:0xff7c18,opacity:.43,
    blending:THREE.AdditiveBlending,transparent:true,depthWrite:false});
  function addFire(g){
    const geometry=new THREE.BufferGeometry(),sides=9,levels=10;
    const lobes=[
      // azimuth, reach, width, height, phase
      [0,0,.273,2.24,0],[.35,.27,.15,1.31,2.1],
      [1.71,.31,.16,1.49,4.7],[3,.27,.16,1.09,1.4],
      [4.1,.29,.145,1.67,3.8],[5.3,.28,.14,1.3,5.6]
    ];
    const positions=new THREE.BufferAttribute(new Float32Array(lobes.length*sides*levels*3),3);
    positions.setUsage(THREE.DynamicDrawUsage);
    const indices=[],colors=[];
    const ramp=[0xff9924,0xffdc57,0xfff6b0,0xffe15a,0xffb124,
      0xff8515,0xff6210,0xff4207,0xf53005,0xfe6503].map(c=>new THREE.Color(c));
    const dx=[],dz=[];
    for(let i=0;i<sides;i++){
      dx.push(cos(i*2*PI/sides));
      dz.push(sin(i*2*PI/sides));
    }
    for(let l=0;l<lobes.length;l++)for(let j=0;j<levels;j++){
      const row=(l*levels+j)*sides;
      const tint=ramp[j];
      for(let i=0;i<sides;i++){
        colors.push(tint.r,tint.g,tint.b);
        if(!j)continue;
        const a=row+i,c=row+(i+1)%sides;
        indices.push(a-sides,a,c,c,c-sides,a-sides);
      }
    }
    geometry.setAttribute('position',positions);
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geometry.setIndex(indices);
    const flame=new THREE.Mesh(geometry,flamePaint);
    flame.position.set(0,fireY,fireZ);
    flame.name='eternal-flame';
    const glow=new THREE.Sprite(fireGlow);
    glow.name='flame-glow';
    glow.position.set(0,fireY+.86,fireZ);
    g.add(flame,glow);
    const profile=[.84,1,1.05,.95,.78,.62,.48,.36,.19,.003];
    let time=0;
    function deform(){
      const extent=2.83+.24*sin(time*8)+.12*sin(time*13);
      glow.scale.set(extent,extent,1);
      let index=0;
      for(let l=0;l<lobes.length;l++){
        const [angle,reach,width,height,phase]=lobes[l];
        const h=height*(1+.127*sin(8*time+phase)+.069*sin(13*time-phase));
        const lean=.19*sin(time*4+phase);
        for(let j=0;j<levels;j++){
          const v=j/(levels-1),pulse=sin(time*10-6*v+phase);
          const r=width*profile[j]*(1+.17*v*pulse);
          const spread=reach*(.54+v+.35*pulse*v);
          const x=cos(angle)*spread+v*(lean+.16*pulse+.26*v);
          const z=sin(angle)*spread+v*.144*cos(9*time-6*v+phase);
          for(let i=0;i<sides;i++){
            positions.setXYZ(index++,x+r*dx[i],h*v,z+r*dz[i]);
          }
        }
      }
      positions.needsUpdate=true;
    }
    deform();
    // Conservative bounds cover every bend without rescanning the mesh.
    geometry.boundingBox=new THREE.Box3(new THREE.Vector3(-1.3,0,-1),new THREE.Vector3(1.3,2.72,1));
    geometry.boundingSphere=geometry.boundingBox.getBoundingSphere(new THREE.Sphere());
    return (dt,z)=>{
      glow.visible=Save.d.quality!=='low'&&z>=-86&&z<=16;
      if(z< -86||z>16||!(dt>0))return;
      time+=dt;
      deform();
    };
  }
  LM.flame=monument(memorial,memorialDetails,addFire);
})();
