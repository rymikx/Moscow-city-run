/* ================= RENDERER / SCENE / LIGHT / SKY ================= */
const mobile=matchMedia('(pointer:coarse)').matches,maxPr=Math.min(devicePixelRatio||1,2);let pr=mobile?Math.min(maxPr,1.5):maxPr;
const renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(62,1,.1,260);scene.fog=new THREE.Fog(0xffb070,45,200);
function applyGraphics() {
  const economical = Save.d.quality === 'low';
  renderer.shadowMap.enabled = !economical;
  sun.castShadow = !economical;
  pr = economical ? Math.min(1, maxPr) : mobile ? Math.min(1.5, maxPr) : maxPr;
  fa = fn = 0;
  resize();
}

function resize(){renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
const hemi=new THREE.HemisphereLight(0xffc0a0,0x40305a,.8);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffd9a8,1.15);sun.position.set(-14,24,4);sun.target.position.set(0,0,-6);scene.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:80});sun.shadow.bias=-.0006;
const skyU={cTop:{value:new THREE.Color()},cMid:{value:new THREE.Color()},cBot:{value:new THREE.Color()},sunC:{value:new THREE.Color(1,.85,.55)}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(240,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
 vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 p;uniform vec3 cTop,cMid,cBot,sunC;void main(){float h=p.y;vec3 c=mix(cBot,cMid,smoothstep(-.1,.12,h));c=mix(c,cTop,smoothstep(.1,.7,h));float s=max(dot(p,normalize(vec3(-.35,.14,-1.))),0.);c+=sunC*(pow(s,700.)*3.+pow(s,16.)*.45);gl_FragColor=vec4(c,1.);}'}));
sky.renderOrder=-1;scene.add(sky);
