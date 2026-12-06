function dress(P,S){const mt=P.mt,A=P.acc,Bk=P.bkg,an=P.anim=[],PI=Math.PI;[A,Bk].forEach(g=>{while(g.children.length)g.remove(g.children[0])});
 [mt.jk,mt.sh,mt.pt,mt.sk].forEach(m=>{m.metalness=S.mt?.8:.05;m.roughness=S.mt?.3:.55;m.transparent=!!S.gh;m.opacity=S.gh?.75:1;m.emissive.setHex(S.gh?S.gl:0);m.emissiveIntensity=S.gh?.5:0;m.needsUpdate=true});
 mt.jk.color.setHex(S.jk);mt.sh.color.setHex(S.sh);mt.pt.color.setHex(S.pt);mt.sk.color.setHex(S.sk);mt.cap.color.setHex(S.hr);mt.shoe.color.setHex(S.sn);mt.gl.color.setHex(S.gl);mt.gl.emissive.setHex(S.gl);mt.mt.color.setHex(S.mc||0xaab4c8);
 P.m.scale.set(S.w||1,S.h||1,S.w||1);P.lean=S.ln||0;
 const hc=mt.cap,gl=mt.gl,ms=mt.mt,cone=new THREE.ConeGeometry(1,1,6),tor=new THREE.TorusGeometry(1,.12,8,24);
 const ring=(g,x,y,z,r,rx)=>{const o=mesh(tor,gl,g,x,y,z,r,r,r,false);o.rotation.x=rx;return o};
 const hd={
  hair(){for(let i=0;i<5;i++){const s=mesh(cone,hc,A,(i-2)*.1,.68,0,.1,.3,.1);s.rotation.z=(2-i)*.28}mesh(sphG,hc,A,0,.43,.05,.31,.2,.3);[-1,1].forEach(s=>mesh(cylG,gl,A,s*.11,.43,-.315,.075,.03,.075).rotation.x=PI/2)},
  beanie(){mesh(domeG,hc,A,0,.38,0,.34,.32,.34);mesh(cylG,gl,A,0,.4,0,.345,.06,.345);mesh(sphG,hc,A,0,.7,0,.08,.08,.08)},
  ponytail(){mesh(sphG,hc,A,0,.43,.05,.31,.2,.31);mesh(sphG,hc,A,0,.45,.3,.13,.13,.13);const t=mesh(cone,hc,A,0,.3,.42,.1,.5,.1);t.rotation.x=-2.4;an.push(ph=>{t.rotation.z=Math.sin(ph*2)*.3});ring(A,0,.45,.2,.11,0)},
  visor(){mesh(sphG,hc,A,0,.43,.04,.31,.2,.3);mesh(boxG,gl,A,0,.46,-.29,.5,.1,.05,false)},
  band(){mesh(sphG,hc,A,0,.45,.05,.31,.18,.3);mesh(cylG,gl,A,0,.43,0,.31,.07,.3)},
  antenna(){mesh(sphG,ms,A,0,.5,0,.32,.22,.31);mesh(cylG,ms,A,.12,.78,0,.02,.3,.02);const b=mesh(sphG,gl,A,.12,.96,0,.06,.06,.06,false);an.push(()=>{b.scale.setScalar(.05+.03*Math.sin(performance.now()/150))})},
  ninja(){mesh(sphG,mt.jk,A,0,.4,.03,.32,.26,.31);mesh(boxG,mt.jk,A,0,.17,-.2,.4,.2,.18);mesh(boxG,gl,A,0,.46,-.295,.5,.05,.03,false);const s=mesh(cone,gl,A,0,.42,.32,.07,.5,.07);s.rotation.x=-1.9;an.push(ph=>{s.rotation.z=Math.sin(ph*2.2)*.35})},
  helmet(){const g=new THREE.Mesh(sphG,new THREE.MeshStandardMaterial({color:0x9fd8ff,transparent:true,opacity:.28,roughness:.1,metalness:.4}));g.position.y=.33;g.scale.setScalar(.4);A.add(g);ring(A,0,.02,0,.37,PI/2)},
  hood(){mesh(sphG,mt.jk,A,0,.36,.1,.37,.37,.3);ring(A,0,.5,-.2,.2,0)},
  crown(){for(let i=0;i<6;i++){const a=i/6*PI*2,s=mesh(cone,hc,A,Math.sin(a)*.22,.7,Math.cos(a)*.22,.07,.26+(i%2)*.1,.07);s.rotation.z=-Math.sin(a)*.25;s.rotation.x=Math.cos(a)*.25}mesh(cylG,gl,A,0,.62,0,.27,.05,.27)},
  kabuto(){mesh(domeG,ms,A,0,.36,0,.36,.34,.36);mesh(boxG,ms,A,0,.42,-.3,.5,.08,.08);[-1,1].forEach(s=>{const h=mesh(cone,gl,A,s*.2,.74,-.05,.04,.4,.04);h.rotation.z=-s*.5});mesh(sphG,gl,A,0,.5,-.31,.05,.05,.03,false)},
  horns(){[-1,1].forEach(s=>{const h=mesh(cone,hc,A,s*.17,.68,0,.07,.34,.07);h.rotation.z=-s*.45});mesh(sphG,hc,A,0,.45,.05,.31,.2,.3)},
  halo(){const r=ring(A,0,.92,0,.28,PI/2);an.push((ph,dt)=>{r.rotation.z+=dt*2;r.position.y=.92+Math.sin(ph)*.03});mesh(sphG,hc,A,0,.43,.05,.31,.2,.3)}};
 const bk={
  pack(){mesh(boxG,mt.jk,Bk,0,.28,.27,.38,.44,.2);mesh(boxG,gl,Bk,0,.28,.38,.26,.05,.02,false);mesh(boxG,ms,Bk,0,.52,.27,.3,.05,.18)},
  board(){const b=mesh(boxG,hc,Bk,0,.3,.3,.3,.9,.05);b.rotation.z=.25;[-.35,.35].forEach(y=>mesh(sphG,gl,Bk,.07,.23+y,.34,.05,.05,.05,false))},
  jet(){[-1,1].forEach(s=>{mesh(cylG,ms,Bk,s*.11,.3,.3,.07,.4,.07);mesh(sphG,gl,Bk,s*.11,.08,.3,.06,.06,.06,false)});mesh(boxG,mt.jk,Bk,0,.4,.24,.3,.25,.1)},
  sword(){const s=new THREE.Group();s.position.set(0,.3,.3);s.rotation.z=.9;Bk.add(s);mesh(boxG,mt.jk,Bk,0,.28,.25,.34,.4,.12);mesh(boxG,gl,s,0,.1,0,.07,.95,.03,false);mesh(boxG,ms,s,0,-.4,0,.06,.25,.06);mesh(boxG,ms,s,0,-.28,0,.22,.04,.06);an.push(()=>{gl.emissiveIntensity=1.4+Math.sin(performance.now()/200)*.4})},
  cape(){const g=new THREE.Group();g.position.set(0,.5,.22);Bk.add(g);mesh(boxG,mt.jk,g,0,-.4,0,.5,.8,.03);mesh(boxG,gl,g,0,-.78,0,.5,.04,.035,false);an.push(ph=>{g.rotation.x=.25+Game.sp*.01+Math.sin(ph*2)*.1})},
  orb(){const o=mesh(sphG,S.vd?M(0x000000):gl,Bk,0,.5,0,.1,.1,.1,false);an.push(ph=>{o.position.set(Math.cos(ph)*.7,.55+Math.sin(ph*1.3)*.15,Math.sin(ph)*.7)})},
  wings(){const ws=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.12,.45,.25);Bk.add(g);for(let i=0;i<3;i++){const f=mesh(boxG,i?gl:mt.sh,g,s*(.28+i*.18),.2-i*.05,0,.5-i*.08,.05,.025,false);f.rotation.z=s*(.5+i*.2)}return g});an.push(ph=>ws.forEach((g,i)=>g.rotation.y=(i?-1:1)*(.4+Math.sin(ph*1.2)*.3)))}};
 hd[S.hg]&&hd[S.hg]();bk[S.bk]&&bk[S.bk]();
 if(S.vd){const r=ring(Bk,0,.9,0,1,PI/2);an.push(ph=>{const s=.7+.15*Math.sin(ph*2);r.scale.set(s,s,s)})}
 if(S.q)an.push(()=>{P.m.position.x=Math.random()<.05?R(-.15,.15):0})}

