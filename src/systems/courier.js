// Input is the tightly packed, single-primitive GLB generated in tools/courier.
// No runtime fetch, GLTFLoader dependency or external texture requests.
function createCourier() {
  const [doc, encoded] = /*@courier*/null;
  const bytes = atob(encoded);
  const buffer = new ArrayBuffer(bytes.length);
  const raw = new Uint8Array(buffer);
  for (let i=0; i<bytes.length; i++) raw[i] = bytes.charCodeAt(i);
  const types = {5121:Uint8Array, 5123:Uint16Array, 5126:Float32Array};
  function array(id) {
    const acc = doc.accessors[id], view = doc.bufferViews[acc.bufferView];
    const Type = types[acc.componentType];
    return new Type(buffer, view.byteOffset, view.byteLength / Type.BYTES_PER_ELEMENT);
  }
  const geo = new THREE.BufferGeometry();
  const primitive = doc.meshes[0].primitives[0];
  const attr = primitive.attributes;
  const set = (key, values, n) => geo.setAttribute(key, new THREE.BufferAttribute(values,n));
  set('position',array(attr.POSITION),3);
  set('normal',array(attr.NORMAL),3);
  set('skinIndex',array(attr.JOINTS_0),4);
  set('skinWeight',array(attr.WEIGHTS_0),4);
  geo.setIndex(new THREE.BufferAttribute(array(primitive.indices),1));

  // The legacy scene renders directly to screen without an sRGB output pass.
  const source = array(attr.COLOR_0), colors = new Float32Array(source.length*3/4);
  const color = new THREE.Color();
  for (let i=0; i<source.length; i+=4) {
    color.setRGB(source[i]/65535,source[i+1]/65535,source[i+2]/65535)
      .convertLinearToSRGB().toArray(colors,i*3/4);
  }
  set('color',colors,3);
  const material = new THREE.MeshStandardMaterial({vertexColors:true, skinning:true, roughness:.74});
  const mesh = new THREE.SkinnedMesh(geo,material);
  mesh.name = 'Courier';
  mesh.castShadow = true;
  mesh.frustumCulled = false;
  const skin = doc.skins[0], inverse = array(skin.inverseBindMatrices);
  const bones = skin.joints.map(i => {
    const b = new THREE.Bone();
    b.name = doc.nodes[i].name;
    b.position.fromArray(doc.nodes[i].translation);
    return b;
  });
  for (const i of skin.joints) {
    for (const child of doc.nodes[i].children || []) bones[i].add(bones[child]);
  }
  const hip = bones[skin.skeleton];
  mesh.add(hip);
  mesh.bind(new THREE.Skeleton(bones,bones.map((_,i) => new THREE.Matrix4().fromArray(inverse,i*16))),
            new THREE.Matrix4());
  const clips = {};
  for (const clip of doc.animations) {
    const tracks = [];
    for (const channel of clip.channels) {
      // Vertical displacement is resolved against the live road or roof.
      if (channel.target.path !== 'rotation') continue;
      const sampler = clip.samplers[channel.sampler];
      const times = array(sampler.input), values = array(sampler.output);
      tracks[channel.target.node] = new THREE.QuaternionLinearInterpolant(times,values,4);
    }
    clips[clip.name] = tracks;
  }
  return courierMotion(mesh,bones,clips);
}

function courierMotion(mesh,bones,clips) {
  const bone = name => bones.find(b => b.name === name);
  const hip = bone('Hips'), chest = bone('Chest');
  // Sparse contact points in bone-local coordinates. Only sample extremities
  // needed by a pose, without skinning the entire mesh on the CPU.
  const shoes = [], contacts = [];
  for (const side of ['Right','Left']) {
    const foot = bone(side+'Foot'), arm = bone(side+'Forearm');
    for (const x of [-.052,.052]) {
      for (const z of [-.16,.045]) shoes.push([foot,x,-.103,z]);
    }
    shoes.push([foot,0,-.044,-.208],[foot,0,-.064,.086]);
    const sign = side==='Left'?1:-1;
    contacts.push([arm,.055*sign,-.411,-.06],[arm,sign*.08,-.025,.075],[arm,sign*.118,-.246,.03],
      [bone(side+'Shin'),0,0,-.094],[bone(side+'Arm'),sign*.089,0,0]);
  }
  contacts.push([bone('Satchel'),-.141,.014,.096],
    [bone('Satchel'),-.14,-.207,.083],[bone('Satchel'),-.015,-.207,.083],
    [bone('Head'),0,.22,-.167],[bone('Head'),0,.26,.211],
    [hip,0,-.12,0],[chest,0,.24,.188]);
  const scratch = new THREE.Quaternion(), sole = new THREE.Vector3();
  const restHeight = hip.position.y;
  const neutral = new THREE.Quaternion();
  let time = 0;
  function pose(name,t,weight=1) {
    if (weight <= 0) return;
    const tracks = clips[name];
    for (let i=0; i<bones.length; i++) {
      if (name==='Impact' && bones[i]===hip) continue;
      const value = tracks[i].evaluate(t);
      if (weight>=1) bones[i].quaternion.fromArray(value);
      else bones[i].quaternion.slerp(scratch.fromArray(value),weight);
    }
  }

  // Local sole contact independent of camera, lane and moving roof transforms.
  function support(points) {
    let bottom = Infinity;
    for (const point of points) {
      sole.set(point[1],point[2],point[3]);
      for (let b=point[0]; b!==mesh; b=b.parent) sole.applyQuaternion(b.quaternion).add(b.position);
      bottom = Math.min(bottom,sole.y);
    }
    return -bottom;
  }

  function update(p,dt,preview) {
    time += dt;
    hip.position.y = restHeight;
    if (preview) {
      pose('Idle',time%3);
      mesh.position.y = support(shoes);
      return;
    }
    const slide = Math.min(1,p.sT*1.35), air = p.aT, crash = p.crash;
    const fall = crash*crash*(3-2*crash);
    const lane = clamp(p.vx*.019,-.37,.37)*(1-crash);
    pose('Run',.45*((p.ph/(2*Math.PI))%1));
    pose('Jump',clamp((15.5-p.vy)/46,0,.675),air);
    pose('Slide',.375,slide);
    if (p.pulse>0 && !crash) {
      const weight = Math.sin(Math.PI*p.pulse/.6)*(1-air)*(1-slide);
      for (const i of [7,8,12,13]) {
        bones[i].quaternion.slerp(scratch.fromArray(clips.Cheer[i].evaluate(.6-p.pulse)),weight);
      }
    }
    pose('Impact',.45,fall);
    // The exported fall is backwards. In game, select the direction at contact.
    hip.quaternion.slerp(neutral,fall);
    hip.rotateZ(-lane);
    chest.rotateY(-lane*.7);
    if (p.ct==='side') hip.rotateZ(p.cd*fall*1.52);
    else hip.rotateX((p.ct ? 1 : -1)*fall*1.51);
    if (p.ct==='tumble') hip.rotateY(p.cd*fall*.8);
    const bounce = Math.sin(Math.PI*crash)*(p.ct==='tumble' ? .85 : .21);
    const planted = support(shoes);
    const running = Math.max(-.075,planted)*(1-air);
    const offset = lerp(lerp(running,.174-restHeight,slide),.23-restHeight,fall)+bounce;
    mesh.position.y = slide>.001 || crash>0
      ? Math.max(offset,planted,support(contacts)) : offset;
  }
  return {mesh,update};
}
