const Env={tmp:new THREE.Color(),
 update(d){const q=zoneAt(d),i=q.zi,j=(i+1)%ZONES.length,f=clamp((q.local/(q.Z.len*40)-.88)/.12,0,1),e=f*f*(3-2*f);
  [['t','cTop'],['m','cMid'],['b','cBot']].forEach(([k,n])=>skyU[n].value.setHex(TH(i)[k]).lerp(this.tmp.setHex(TH(j)[k]),e));
  scene.fog.color.copy(skyU.cBot.value);sun.color.setHex(TH(i).l).lerp(this.tmp.setHex(TH(j).l),e);hemi.color.copy(skyU.cMid.value).lerp(this.tmp.setHex(0xffffff),.4);const A=TH(i),Z=TH(j);sun.intensity=lerp(A.s,Z.s,e);hemi.intensity=lerp(A.h,Z.h,e);scene.fog.far=lerp(A.fd,Z.fd,e);Env.night=lerp(A.n,Z.n,e);skyU.daylight.value=1-Env.night;skyU.sunC.value.setRGB(1,.85,.55).multiplyScalar(1-Env.night*.85);FACM.forEach(m=>m.emissiveIntensity=.1+Env.night*.9)}};

