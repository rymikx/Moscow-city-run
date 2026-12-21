const Env={
  tmp:new THREE.Color(),
  update(d){
    const q=zoneAt(d), i=q.zi, j=(i+1)%ZONES.length;
    const f=clamp((q.local/(q.Z.len*40)-.88)/.12,0,1);
    const mix=f*f*(3-2*f), from=TH(i), to=TH(j);
    for(const [key,uniform] of [['t','cTop'],['m','cMid'],['b','cBot']]){
      skyU[uniform].value.setHex(from[key]).lerp(this.tmp.setHex(to[key]),mix);
    }
    scene.fog.color.copy(skyU.cBot.value);
    scene.fog.near=lerp(from.fogStart??45,to.fogStart??45,mix);
    scene.fog.far=lerp(from.fd,to.fd,mix);
    sun.color.setHex(from.l).lerp(this.tmp.setHex(to.l),mix);
    sun.intensity=lerp(from.s,to.s,mix);
    hemi.color.copy(skyU.cMid.value).lerp(this.tmp.setHex(0xffffff),.4);
    hemi.intensity=lerp(from.h,to.h,mix);
    this.night=lerp(from.n,to.n,mix);
    Streets.illumination(this.night);
    hemi.groundColor.setHex(0x40305a).lerp(this.tmp.setHex(0xc38d85),this.night*.55);
    skyU.daylight.value=1-this.night;
    skyU.sunC.value.setRGB(1,.85,.55).multiplyScalar(1-this.night*.85);
    for(const material of FACM){
      material.emissiveIntensity=(.06+this.night*.91)*(material.userData.paneBrightness||1);
    }
  }
};
