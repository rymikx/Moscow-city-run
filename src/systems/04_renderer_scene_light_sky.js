/* ================= RENDERER / SCENE / LIGHT / SKY ================= */
const mobile=matchMedia('(pointer:coarse)').matches,maxPr=Math.min(devicePixelRatio||1,2);let pr=mobile?Math.min(maxPr,1.5):maxPr;
// WebView may decline MSAA on some GPUs. Keep a resolution floor even then.
const renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
const autoResolutionLimit=Platform.android?Math.min(maxPr,1.75):maxPr;
const autoResolutionFloor=Platform.android?Math.min(maxPr,1.25):.75;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(62,1,.1,260);scene.fog=new THREE.Fog(0xffb070,45,200);
function applyGraphics() {
  const economical = Save.d.quality === 'low' ||
    (Platform.android && Save.d.quality === 'auto');
  renderer.shadowMap.enabled = !economical;
  sun.castShadow = !economical;
  if(Save.d.quality==='low')pr=Math.min(1,maxPr);
  else if(Platform.android&&Save.d.quality==='high')pr=maxPr;
  else pr=mobile||Platform.android?Math.min(1.5,maxPr):maxPr;
  fa = fn = 0;
  resize();
}

function resize(){
  renderer.setPixelRatio(pr);
  renderer.setSize(innerWidth,innerHeight,false);
  cam.aspect=innerWidth/innerHeight;
  cam.updateProjectionMatrix();
  WorldGenerator.resizeRiver();
}
const hemi=new THREE.HemisphereLight(0xffc0a0,0x40305a,.8);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffd9a8,1.15);sun.position.set(-14,24,4);sun.target.position.set(0,0,-6);scene.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:80});sun.shadow.bias=-.0006;
const skyU={clouds:{value:null},daylight:{value:1},cTop:{value:new THREE.Color()},cMid:{value:new THREE.Color()},cBot:{value:new THREE.Color()},sunC:{value:new THREE.Color(1,.85,.55)}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(240,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
 vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
   varying vec3 p;
   uniform vec3 cTop,cMid,cBot,sunC;
   uniform sampler2D clouds;
   uniform float daylight;
   void main(){
     vec3 dir=normalize(p);
     float h=dir.y;
     vec3 c=mix(cBot,cMid,smoothstep(-.02,.23,h));
     c=mix(c,cTop,smoothstep(.15,.64,h));
     float s=max(dot(dir,normalize(vec3(-.31,.15,-1.))),0.);
     vec2 uv=vec2(atan(dir.x,-dir.z)*.15915494+.5,(h-.025)*2.1);
     float coverage=texture2D(clouds,uv).a*smoothstep(.02,.16,h);
     c=mix(c,mix(cMid,vec3(1.,.959,.91),.88),coverage*daylight*.82);
     c+=sunC*(pow(s,1400.)*1.6+pow(s,26.)*.37);
     gl_FragColor=vec4(c,1.);
   }`}));
sky.renderOrder=-1;scene.add(sky);
