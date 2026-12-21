const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
const fs=require('node:fs');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    for(const viewport of [{width:1080,height:608},{width:390,height:844}]){
      const errors=[];
      const page=await browser.newPage({offline:true,viewport});
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200));});
      await page.addInitScript(()=>{
        let seed=8735;
        Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      });
      await page.goto(pathToFileURL(path.resolve(__dirname,'../dist/moscow-city-run.html')).href);
      const result=await page.evaluate(shots=>{
        window.requestAnimationFrame=()=>{};
        Game.start();
        // Check the first discovery before any other route sample passes the museum.
        const stats=[],locations=[['hist',0,0],['mauso',0,1],
          ['tower2',0,0],['tower',0,1],['gum',0,2],
          ['kazan',0,0],['basil',0,1],['senate',0,0],['ivan',0,1],
          ['tower3',1,0],['kutafya',1,1],
          ['duma',1,0],['hotel',1,1],
          ['obelisk',1,0],['flame',1,1],['grotto',1,0],['manege',1,1],
          ['fount',1,0],['lubyanka',2,0],['detmir',2,1],
          ['metro',2,0],['tsum',2,1],
          ['metropol',2,0],['bolshoi',2,1],
          ['kgwall',2,0],['church',2,1],['church2',2,2],
          ['mossovet',3,0],['stalin',3,1],
          ['mfa',4,2],['pushkin',3,0],['mayak',3,1],
          ['station',3,0],['arch',3,1],['tsoi',4,0],['turandot',4,1],['matry',4,2],
          ['stalinK',5,0],['cathedral',5,1],['peter',5,2]];
        const remaining=new Set();
        ZONES.forEach((zone,i)=>{
          for(const [segment,key] of zone.lm)if(['hotel','duma','lubyanka','detmir','tsum','metropol','bolshoi','kgwall','church','church2','mossovet','stalin','mfa','station','arch'].includes(key))
            remaining.add([i,segment,key].join('/'));
        });
        const portrait=innerWidth<innerHeight;
        function canvas(width,height){
          const c=document.createElement('canvas');
          c.width=width;c.height=height;
          return c.getContext('2d');
        }
        const w=portrait?190:420,h=portrait?411:236;
        const route=canvas(w*3,h*3),churches=canvas(w*4,h*3);
        const studio=canvas(1440,540),cathedrals=canvas(1440,540);
        const civic=canvas(1440,540),square=canvas(w*3,h*2);
        const kremlin=canvas(1440,540),skyline=canvas(w*4,h*2);
        const towers=canvas(1440,540),garden=canvas(w*4,h*2);
        const offices=canvas(1440,540),blocks=canvas(w*4,h*2);
        const memorials=canvas(1440,540),park=canvas(w*4,h*2);
        const manezhnaya=canvas(1440,340),walk=canvas(w*4,h*2);
        const fountain=canvas(1440,540),spray=canvas(w*4,h);
        const lubyanka=canvas(1440,540),avenue=canvas(w*4,h*2);
        const panorama=canvas(2160,540),riverView=canvas(w*4,h*3);
        const souvenir=canvas(920,540),promenade=canvas(w*4,h);
        const arbatArt=canvas(1440,540),alley=canvas(w*4,h*2);
        const gates=canvas(1440,540),departure=canvas(w*4,h*2);
        const poets=canvas(1440,540),verse=canvas(w*4,h*2);
        const tver=canvas(2160,540),boulevard=canvas(w*4,h*3);
        const kitay=canvas(2160,540),lanes=canvas(w*4,h*3);
        const passage=canvas(1440,540),theatre=canvas(w*4,h*2);
        const opera=canvas(1440,540),plaza=canvas(w*4,h*2);
        const display=new THREE.Scene();
        display.background=new THREE.Color(0xc3deed);
        display.add(new THREE.HemisphereLight(0xfffaf5,0xeccbcc,.83));
        const sun=new THREE.DirectionalLight(0xfff1de,1.05);
        sun.position.set(-5,7,5);
        display.add(sun);
        function checkStreet(seg,bounds,id){
          const point=new THREE.Vector3();
          for(const group of [seg.street,seg.poles]){
            group.traverseVisible(mesh=>{
              if(!mesh.isMesh)return;
              const vertices=mesh.geometry.attributes.position;
              for(let j=0;j<vertices.count;j++){
                point.fromBufferAttribute(vertices,j).applyMatrix4(mesh.matrixWorld);
                if(bounds.containsPoint(point))throw Error('Street furniture inside '+id);
              }
            });
          }
        }
        function checkAnimation(active,other,name){
          const mesh=active.getObjectByName(name);
          const water=name==='water-jets';
          const small=active.userData.placeId==='turandot',count=small?12:16;
          const geom=mesh.geometry,positions=geom.attributes.position;
          const control=other.getObjectByName(name).geometry.attributes.position;
          if(positions===control||(!water&&!active.getObjectByName('flame-glow').visible))
            throw Error('Missing independent animation '+name);
          const version=control.version;
          const original=positions.array.slice();
          active.userData.anim(.12);
          if(!positions.array.some((p,i)=>Math.abs(p-original[i])>.015)||version!==control.version)
            throw Error('Static or shared dynamic mesh '+name);
          const frozen=positions.version;
          Game.togglePause();
          Game.update(5);
          if(Game.state!=='pause'||positions.version!==frozen)throw Error('Animation advanced while paused '+name);
          Game.togglePause();
          if(Game.state!=='play'||positions.version!==frozen)throw Error('Jump on resume');
          Game.update(1/60);
          if(positions.version<=frozen)throw Error('Animation did not resume '+name);
          const point=new THREE.Vector3();
          for(let frame=0;frame<180;frame++){
            active.userData.anim(1/30);
            if(geom.attributes.position!==positions)throw Error('Animation buffer replaced '+name);
            const impacts=new Set();
            for(let i=0;i<positions.count;i++){
              point.fromBufferAttribute(positions,i);
              if(!Number.isFinite(point.lengthSq())||!geom.boundingBox.containsPoint(point))
                throw Error('Animation outside its bounds '+name);
              if(water){
                const radius=Math.hypot(point.x,point.z);
                if(radius<=(small?2.45:4.26)||radius>=(small?4.7:6.84))throw Error('Water outside the basin');
                if(point.y<=(small?1.04:.84)&&radius<(small?3.11:5)){
                  const sector=Math.round(Math.atan2(point.x,point.z)*count/(2*Math.PI));
                  impacts.add((sector+count)%count);
                }
              }
            }
            if(water&&impacts.size!==count)throw Error('Jets stop above the water');
          }
        }
        const riverShots={};
        let gumView,wallView;
        for(const [id,zone,row] of locations){
          const temple=id==='cathedral',island=id==='peter',river=temple||island||id==='stalinK';
          const isFountain=id==='fount',hall=id==='manege',grotto=id==='grotto';
          const wallArt=id==='tsoi',princess=id==='turandot',dolls=id==='matry',arbat=wallArt||princess||dolls;
          const rail=id==='station',arch=id==='arch',exitBlock=rail||arch;
          const metro=id==='metro',shop=id==='tsum';
          const inn=id==='metropol',stage=id==='bolshoi';
          const rampart=id==='kgwall',sanctuary=id==='church'||id==='church2',oldTown=rampart||sanctuary;
          const tower=id==='stalin'||id==='mfa',cityHall=id==='mossovet',tverskaya=tower||cityHall;
          const angled=exitBlock||tverskaya||oldTown||inn||stage||id==='lubyanka'||id==='detmir'||shop||metro;
          const wide=(angled&&!metro)||id==='duma'||id==='hotel';
          const poet=id==='pushkin'||id==='mayak';
          const memorial=id==='obelisk'||id==='flame';
          const isGarden=id==='tower3'||id==='kutafya';
          const isCivic=id==='hist'||id==='mauso';
          const isChurch=id==='basil'||id==='kazan';
          const behindWall=id==='senate'||id==='ivan';
          const [segment,,side]=ZONES[zone].lm.find(([,key])=>key===id);
          const model=LM[id]();
          const box=new THREE.Box3().setFromObject(model);
          const size=box.getSize(new THREE.Vector3());
          let meshes=0,dials=0,triangles=0;
          model.traverse(o=>{
            if(!o.isMesh)return;
            meshes++;
            if(o.material===CLK)dials++;
            triangles+=(o.geometry.index||o.geometry.attributes.position).count/3;
          });
          if(!size.toArray().every(n=>Number.isFinite(n)&&n>0)||Math.abs(box.min.y)>.01)
            throw Error('Invalid bounds or floating base '+id);
          // Keep the entire footprint inside a 40 m segment with up to 3 m jitter.
          if(Math.max(-box.min.x,box.max.x)+3>20)throw Error('Crosses segment '+id);
          if(meshes>8||triangles>12000)throw Error('Geometry budget exceeded '+id);
          if(dials!==(id==='tower'?4:(rail||id==='lubyanka')?1:0))throw Error('Wrong dial count '+id);
          stats.push({id,zone,meshes,triangles,dials,size:size.toArray().map(n=>n.toFixed(1))});
          if(!portrait && shots && (tverskaya||oldTown?row<3:river||arbat||poet||!zone||metro||isFountain||isGarden||memorial||hall||grotto||(wide&&row<2))){
            display.add(model);
            const [target,left,width,elevation]=
              river?[panorama,row*720,720,.21]:
              isFountain?[fountain,row*720,720,row?.87:.34]:
              hall||grotto?[manezhnaya,row*620,row?820:620,row?.33:.19]:
              memorial?[memorials,row*480,row?960:480,row?.64:.19]:
              dolls?[souvenir,0,920,.08]:
              arbat?[arbatArt,row*720,720,wallArt?.11:.21]:
              exitBlock?[gates,row*720,720,.21]:
              poet?[poets,row*720,720,.09]:
              tverskaya?[tver,row*720,720,.21]:
              oldTown?[kitay,row*720,720,.21]:
              inn||stage?[opera,row*720,720,.215]:
              metro||shop?[passage,row*640,row?800:640,.19]:
              angled?[lubyanka,row*720,720,.21]:
              wide?[offices,row*720,720,.21]:
              isGarden?[towers,row*580,row===0?580:860,.22]:
              behindWall?[kremlin,row*810,row===0?810:630,.21]:
              isCivic||isChurch?[isCivic?civic:cathedrals,row*720,720,.19]:
              [studio,row*330,id==='gum'?780:330,id==='gum'?.26:.12];
            const height=target.canvas.height;
            const extent=Math.max(size.y+size.z*elevation,(size.x+size.z*.3)*height/width)*.55;
            const span=extent*Math.max(innerWidth/innerHeight,width/height);
            const camera=new THREE.OrthographicCamera(-span,span,
              span*innerHeight/innerWidth,-span*innerHeight/innerWidth,.1,250);
            const center=box.getCenter(new THREE.Vector3());
            camera.position.copy(center).add(new THREE.Vector3(river?48:isFountain?(row?-25:-100):dolls?8:arbat?(wallArt?-18:-32):metro||shop||poet||exitBlock?-36:36,elevation*100,100));
            camera.lookAt(center);
            renderer.render(display,camera);
            const el=renderer.domElement,sh=Math.min(el.height,el.width*height/width),sw=sh*width/height;
            target.drawImage(el,(el.width-sw)/2,(el.height-sh)/2,sw,sh,left,0,width,height);
            display.remove(model);
          }
          const distances=island?[148,125,94,65]:river?(portrait?[158,140,125,108]:[158,138,114,92]):
            dolls?(portrait?[76,58,43,29]:[58,38,25,14]):arbat?(portrait?[80,62,47,30]:[65,45,30,17]):poet?[62,46,34,21]:tower?[154,112,73,36]:metro?[78,55,36,22]:isFountain?[58,40,26,16]:id==='hist'?[80,56,35]:id==='mauso'?[54,35,18]:
            id==='obelisk'?[82,62,41,23]:id==='flame'?[46,32,22,14]:
            grotto?[65,44,31,18]:wide||hall?[110,80,54,30]:id==='tower3'?[116,81,48,23]:id==='kutafya'?[52,36,23,14]:
            behindWall?[112,88,64,40]:isChurch?[112,72,44,25]:[72,44,25];
          const approach=Math.max(80,Math.ceil(distances[0]/40)*40);
          Game.dist=ZSEG.slice(0,zone).reduce((a,b)=>a+b,0)+segment*40-approach;
          Game.clearAll();
          Game.speed=19;
          Env.update(Game.dist);
          for(let k=0;k<36;k++)Game.cam(.016);
          const s=WorldGenerator.segs.find(s=>s.lm.some(o=>o.userData.placeId===id));
          if(!s)throw Error('Missing landmark '+id+' in zone '+zone);
          if(wide&&(!remaining.delete([zone,segment,id].join('/'))||s.g.position.z!==-approach))
            throw Error('Wrong or repeated view of '+id);
          const active=s.lm.find(o=>o.userData.placeId===id);
          scene.updateMatrixWorld(true);
          const worldBox=new THREE.Box3().setFromObject(active);
          if(side>0?worldBox.min.x<4.8:worldBox.max.x> -4.8)throw Error('Road overlap '+id);
          if(river){
            if(!s.wt.visible||meshes>(temple?2:3))throw Error('Unexpected river batches '+id);
            if(s.g.position.z!==-approach)throw Error('Wrong bank segment '+id);
            for(const seg of WorldGenerator.segs){
              const offset=seg.g.position.z-s.g.position.z;
              if(offset>=0&&offset<=160&&seg.br.visible)throw Error('Bridge blocks '+id);
            }
            if(temple){
              LandmarkView.show(id);
              const preview=LandmarkView.model;
              if(preview===active||preview.children[0].geometry!==active.children[0].geometry||
                 preview.scale.x!==1||preview.rotation.y!==0)
                throw Error('Cathedral preview inherited the river transform');
              // Check the five separate crosses and the pointed central arch.
              const body=model.children[0],origin=new THREE.Vector3();
              for(const [x,z] of [[0,0],[-8,-8],[-8,8],[8,-8],[8,8]]){
                origin.set(x,40,z);
                const hit=new THREE.Raycaster(origin,new THREE.Vector3(0,-1,0)).intersectObject(body)[0];
                if(!hit||hit.point.y<(x?22.5:33.9))throw Error('Missing cathedral crown '+x+'/'+z);
              }
              for(const z of [-1,1]){
                const probe=new THREE.Raycaster(origin.set(0,16.24,z*14),new THREE.Vector3(0,0,-z),0,2);
                if(!probe.intersectObject(body).length)throw Error('Missing central arch on '+z);
              }
            }else if(island){
              if(meshes!==2||size.y<44||size.x<19)throw Error('Incomplete fleet monument');
              const body=model.children[0];
              for(const [x,y] of [[-4,41],[4,38],[9,42],[0,15]]){
                const ray=new THREE.Raycaster(new THREE.Vector3(x,y,12),new THREE.Vector3(0,0,-1));
                if(!ray.intersectObject(body).length)throw Error('Missing mast, figure, scroll or column '+x);
              }
            }else if(!active.getObjectByName('light')||worldBox.max.y<(portrait?34:59)){
              throw Error('River spire or star lost');
            }
          }
          const approachPlot=ZONES[zone].walk?.[segment-1];
          if(approachPlot&&['parterre','grove','avenue'].includes(approachPlot[0])){
            const previous=WorldGenerator.segs.find(seg=>seg.g.position.z===s.g.position.z+40);
            const garden=previous.walk.children.find(o=>o.visible);
            if(!garden||garden.name!==approachPlot[0])throw Error('Missing garden before '+id);
            const gap=new THREE.Box3().setFromObject(garden).min.z-worldBox.max.z;
            // Reserve clearance even if the next run moves the facade towards us.
            if(gap-(3-active.position.z)<1)throw Error('Garden too close to '+id);
          }
          const wallBounds=behindWall?new THREE.Box3().setFromObject(s.wall):null;
          if(behindWall&&(!s.wall.visible||wallBounds.isEmpty()||worldBox.min.x<=wallBounds.max.x))
            throw Error('Building must clear the Kremlin wall '+id);
          // Use projected world depth for buildings turned towards the runner.
          const reach=(angled||river)?Math.max(active.position.z+s.g.position.z-worldBox.min.z,
            worldBox.max.z-active.position.z-s.g.position.z)+3:Math.max(-box.min.x,box.max.x)*active.scale.x+3;
          if(angled){
            const normal=new THREE.Vector3(0,0,1).transformDirection(active.matrixWorld);
            if(normal.z<.15||normal.x*side>=0)throw Error('Incorrect facing '+id);
            if(cityHall){
              // Sample both the columns and the clear gaps under the pediment.
              for(let i=0;i<15;i++){
                const start=active.localToWorld(new THREE.Vector3((i-7)*1.045,9,8));
                const ray=new THREE.Raycaster(start,normal.clone().negate(),0,2.09*active.scale.z);
                const hit=ray.intersectObject(active,true).length>0;
                if(hit!==(i%2===0))throw Error('Council portico damaged at '+i);
              }
            }
            if(tower){
              const hasStar=!!active.getObjectByName('light');
              if(hasStar!==(id==='stalin'))throw Error('Unexpected star on '+id);
            }
            if(exitBlock){
              // A bridge put on either preceding segment hides the clock or horses.
              for(const offset of [0,40,80]){
                const segment=WorldGenerator.segs.find(item=>item.g.position.z===s.g.position.z+offset);
                if(segment.br.visible)throw Error('Bridge blocks '+id+' at '+offset);
              }
              const trace=(x,y,z)=>new THREE.Raycaster(
                active.localToWorld(new THREE.Vector3(x,y,z)),normal.clone().negate()
              ).intersectObject(active,true)[0];
              if(rail){
                if(LS.parent!==active||LS.distance!==25||LS.intensity<=0)
                  throw Error('Station facade light missing');
                if(worldBox.max.x> -7)throw Error('Station platform enters pavement');
                const dial=active.children.find(o=>o.material===CLK);
                if(dial.geometry!==model.children.find(o=>o.material===CLK).geometry)
                  throw Error('Station clock not shared');
                for(const [x,y] of [[0,0],[1.37,0],[-1.37,0],[0,1.37],[0,-1.37]]){
                  if(trace(x,19.41+y,9)?.object!==dial)throw Error('Clock obscured');
                }
                for(const x of [-14,-11,-7]){
                  const hit=trace(x,2.4,9);
                  const depth=hit&&active.worldToLocal(hit.point).z;
                  if(!hit||depth<7.3||depth>7.55)throw Error('Coach missing or turned towards road');
                }
              }else{
                for(const x of [-4,0,4])for(const y of [.35,4,7.1])
                  if(trace(x,y,5))throw Error('Blocked victory arch '+x+' / '+y);
                if(trace(0,11.31,5)||!trace(0,11.74,5))throw Error('Invalid arch crown');
                for(const sign of [-1,1])for(const x of [5.43,9.23]){
                  const hit=trace(sign*x,6.85,5);
                  if(!hit||active.worldToLocal(hit.point).z<3.2)throw Error('Missing gate shaft');
                }
              }
            }
            if(rampart){
              for(const x of [-2.32,0,2,4,6.32]){
                const start=active.localToWorld(new THREE.Vector3(x,2,4));
                const ray=new THREE.Raycaster(start,normal.clone().negate());
                if(!!ray.intersectObject(active,true).length!==(Math.abs(x-2)>2))
                  throw Error('Gate opening or piers damaged at '+x);
              }
            }
            if(inn){
              const art=active.getObjectByName('ceramic-panel');
              const other=model.getObjectByName('ceramic-panel');
              if(!art.visible||art.geometry!==other.geometry||art.material!==other.material)
                throw Error('Missing or uncached ceramic panel');
              const ctx=art.material.map.image.getContext('2d');
              const colors=new Set(),pixels=ctx.getImageData(0,0,768,256).data;
              for(let y=16;y<256;y+=16)for(let x=16;x<768;x+=16){
                const k=4*(y*768+x);
                colors.add(pixels[k]*65536+pixels[k+1]*256+pixels[k+2]);
              }
              if(colors.size<15)throw Error('Empty ceramic panel');
              for(const x of [-6.6,0,6.6])for(const y of [13.13,15.28,17.42]){
                const start=active.localToWorld(new THREE.Vector3(x,y,9));
                const ray=new THREE.Raycaster(start,normal.clone().negate());
                if(ray.intersectObject(active,true)[0]?.object!==art)
                  throw Error('Ceramic frame hides artwork');
              }
            }
            if(stage){
              if(LS.parent!==active||LS.getWorldPosition(new THREE.Vector3()).y<=worldBox.max.y)
                throw Error('Theatre fill light below the pediment');
              // Check all eight shafts and all seven gaps independently.
              for(let k=-7;k<=7;k++){
                const start=active.localToWorld(new THREE.Vector3(k*1.255,6.8,9));
                const ray=new THREE.Raycaster(start,normal.clone().negate());
                const hit=ray.intersectObject(active,true)[0];
                if(!hit||(k%2?hit.distance>2.6:hit.distance<7))
                  throw Error('Theatre colonnade blocked or incomplete at '+k);
              }
            }
            if(metro){
              for(const x of [-4.12,4.12]){
                const start=active.localToWorld(new THREE.Vector3(x,1.8,3.54));
                const ray=new THREE.Raycaster(start,normal.clone().negate());
                const hits=ray.intersectObject(active,true);
                if(!hits.length||hits[0].distance<2.1||hits[0].distance>2.42)
                  throw Error('Metro entrance obstructed '+x);
              }
            }
            if(id==='detmir'){
              // All three doorways must be recessed behind the arch piers.
              for(const x of [-4.29,0,4.29]){
                const start=active.localToWorld(new THREE.Vector3(x,1.94,7.01));
                const ray=new THREE.Raycaster(start,normal.clone().negate());
                const hits=ray.intersectObject(active,true);
                if(!hits.length||hits[0].distance<2.85||hits[0].distance>3.5)
                  throw Error('Store entrance depth '+x);
              }
            }
          }
          if(id==='gum'||wide||hall||metro||river){
            // Allow up to 14 m of each neighbour for GUM and Manege,
            // 12 m for the angled buildings and 10 m for Okhotny Ryad. Cover the entire ±3 m offset range.
            const width=worldBox.max.z-worldBox.min.z;
            if(river){
              // Both banks continue through the neighbouring segments.
              if(island?reach>17||width<(portrait?11:19):reach>34||width<(portrait?23:39))
                throw Error('Unexpected riverside footprint '+id+' '+JSON.stringify({reach,width}));
            }else if(metro){
              if(reach>20||width<23||worldBox.max.y<11)throw Error('Incorrect pavilion scale');
            }else if(tower){
              if(width<48||reach>32||worldBox.max.y<54||worldBox.max.y>61)
                throw Error('Unexpected tower scale '+id);
            }else if(arch){
              if(reach>25||width<33||worldBox.max.y<30||worldBox.max.y>36)
                throw Error('Unexpected gate scale');
            }else if(sanctuary){
              if(width<28||reach>26||worldBox.max.y<28||worldBox.max.y>36)
                throw Error('Unexpected church proportions '+id);
            }else if(wide){
              if(width<50||reach>(angled?32:30)||worldBox.max.y<28||worldBox.max.y>36)
                throw Error('Unexpected scale '+id);
            }else if(hall){
              if(width<60||reach>34||worldBox.max.y<12||width/(size.z*active.scale.x)<2.8)
                throw Error('Unexpected Manege proportions');
            }else if(width<56||worldBox.max.y<28||reach>34)throw Error('Unexpected GUM scale');
            const plot=worldBox.clone();
            plot.min.z=s.g.position.z-reach;
            plot.max.z=s.g.position.z+reach;
            const neighbours=WorldGenerator.segs.filter(seg=>Math.abs(seg.g.position.z-s.g.position.z)<=40);
            if(neighbours.length!==3)throw Error('Incomplete block '+id);
            for(const seg of neighbours){
              if(river&&(!seg.wt.visible||seg.lm.some(o=>o!==active&&o.position.x<0)))
                throw Error('Missing river or occupied bank next to '+id);
              for(const item of [...seg.b,...seg.rf,...seg.lm,...seg.bb]){
                if(item===active||!item.visible)continue;
                const bounds=new THREE.Box3().setFromObject(item);
                if(bounds.intersectsBox(plot))throw Error('Overlap '+id+JSON.stringify({zone,segment,plot,bounds}));
                if(hall&&bounds.max.x<0&&bounds.max.y>worldBox.max.y*.8)
                  throw Error('Neighbour hides Manege roofline');
                if(id==='gum'&&bounds.max.x<0&&bounds.max.y>worldBox.max.y*.56)
                  throw Error('Neighbour hides GUM roofline');
                if(wide&&bounds.min.x*side>0&&bounds.max.y>worldBox.max.y*.78)
                  throw Error('Neighbour hides roofline '+JSON.stringify({id,zone,segment,bounds}));
              }
              if(wide||hall||metro){
                const m=new THREE.Matrix4();
                for(let i=0;i<seg.trees.count;i++){
                  seg.trees.getMatrixAt(i,m);
                  if(m.elements[12]*side>0)throw Error('Tree in reserved plot '+id);
                }
              }
              checkStreet(seg,plot,id);
            }
          }else if(reach>20)throw Error('Scaled model crosses segment '+id);
          if(isCivic){
            const plot=worldBox.clone();
            plot.min.z=s.g.position.z-reach;
            plot.max.z=s.g.position.z+reach;
            checkStreet(s,plot,id);
            for(const item of [s.wall,...s.b,...s.rf]){
              if(item.visible&&plot.intersectsBox(new THREE.Box3().setFromObject(item)))
                throw Error('Monument intersects scenery '+id);
            }
            if(id==='hist'&&(Game.dist!==0||worldBox.max.y<26))
              throw Error('Museum should be visible from the starting line');
            if(id==='mauso'&&size.x/size.y<2.5)throw Error('Mausoleum proportions');
          }
          if(exitBlock||tverskaya||oldTown||hall||grotto||id==='detmir'||shop||inn||stage){
            const distance=grotto?40:80;
            const before=WorldGenerator.segs.find(seg=>seg.g.position.z===s.g.position.z+distance);
            const matrix=new THREE.Matrix4();
            for(let i=0;i<before.trees.count;i++){
              before.trees.getMatrixAt(i,matrix);
              if(matrix.elements[12]*side>0)throw Error('Tree blocks the approach '+id);
            }
          }
          if(poet){
            const normal=new THREE.Vector3(0,0,1).transformDirection(active.matrixWorld);
            if(normal.z<.75||worldBox.max.y<15||worldBox.max.y>18)
              throw Error('Monument scale or orientation '+id);
            if(LS.parent!==active||LS.distance!==15||LS.intensity<=0)
              throw Error('Missing local bronze lighting '+id);
            const plot=worldBox.clone();
            plot.min.z=s.g.position.z-reach;
            plot.max.z=s.g.position.z+reach;
            checkStreet(s,plot,id);
            // Probe the base from the front, then the contact of each
            // sole with the casting platform. A bounding box can hide gaps.
            const foot=id==='pushkin'?.35:.51,base=id==='pushkin'?6.14:6.51;
            function solid(x,y){
              const start=active.localToWorld(new THREE.Vector3(x,y,6));
              const ray=new THREE.Raycaster(start,normal.clone().negate());
              if(!ray.intersectObject(active.children[0]).length)
                throw Error('Gap below '+id+' at '+x+', '+y);
            }
            for(let k=0;k<60;k++)solid(0,(k+.5)*base/60);
            for(const x of [-foot,foot])for(const dy of [-.01,.01,.16])solid(x,base+dy);
          }
          if(arbat){
            if(side>0?worldBox.min.x<6.55:worldBox.max.x> -6.55)throw Error('Insufficient pavement '+id);
            const plot=worldBox.clone();
            plot.min.z-=3;
            plot.max.z+=3;
            checkStreet(s,plot,id);
            for(const obj of [...s.b,...s.rf]){
              if(obj.visible&&plot.intersectsBox(new THREE.Box3().setFromObject(obj)))
                throw Error('Building inside '+id);
            }
            if(princess&&(LS.parent!==active||LS.distance!==13||LS.intensity<=0))
              throw Error('Missing canopy lighting');
            if(dolls){
              const backdrop=s.b.slice(12).filter(o=>o.visible&&o.position.x>0);
              if(backdrop.length!==2||backdrop.some(o=>o.scale.z<19.9||o.scale.y>21))
                throw Error('Missing Arbat backdrop');
              const set=[0,1,2].map(i=>active.getObjectByName('matryoshka-'+i));
              if(new Set(set.map(o=>o.geometry)).size!==1||new Set(set.map(o=>o.material.map)).size!==3)
                throw Error('Dolls must share a profile but have different artwork');
              for(const doll of set){
                const twin=model.getObjectByName(doll.name);
                const normal=new THREE.Vector3(0,0,1).transformDirection(doll.matrixWorld);
                if(!doll.castShadow||twin.material!==doll.material||normal.z<.78||normal.x>=0)
                  throw Error('Doll turned away or repainted on reuse');
                if(Math.abs(doll.position.y-.74)>.001)throw Error('Doll off stand');
              }
            }
            if(wallArt){
              const art=active.getObjectByName('arbat-mural'),copy=model.getObjectByName('arbat-mural');
              const image=art.material.map.image;
              if(copy.material!==art.material||copy.geometry!==art.geometry||image.width!==1536||image.height!==576)
                throw Error('Mural must reuse one canvas and plane');
              const pixels=image.getContext('2d').getImageData(0,0,image.width,image.height).data;
              let light=0,dark=0;
              for(let i=0;i<pixels.length;i+=256){
                if(pixels[i]>225&&pixels[i+1]>200)light++;
                if(pixels[i]<60&&pixels[i+1]<60)dark++;
              }
              if(light<500||dark<2000)throw Error('Mural missing lettering or ink');
              const face=document.getElementById('tsoiPortrait');
              if(!face.complete||!face.naturalWidth)throw Error('Portrait failed to decode');
              const sample=document.createElement('canvas').getContext('2d');
              sample.drawImage(face,-245,-160,550,550);
              const cheek=sample.getImageData(0,0,100,100).data;
              let matches=0;
              for(let y=0;y<100;y++)for(let x=0;x<100;x++){
                const a=4*(y*100+x),b=4*((186+y)*image.width+460+x);
                if(cheek[a+3]>=250&&Math.abs(cheek[a]-pixels[b])<15&&
                  Math.abs(cheek[a+1]-pixels[b+1])<15&&Math.abs(cheek[a+2]-pixels[b+2])<15)matches++;
              }
              if(matches<7000)throw Error('Portrait missing from mural: '+matches);
              wallView=shots&&!portrait&&image.toDataURL();
            }
          }
          if(poet||arbat){
            const m=new THREE.Matrix4();
            for(const offset of [0,40,80]){
              const seg=WorldGenerator.segs.find(item=>item.g.position.z===s.g.position.z+offset);
              if(seg.bb[side>0?1:0].visible)throw Error('Billboard blocks '+id);
              for(let i=0;i<seg.trees.count;i++){
                seg.trees.getMatrixAt(i,m);
                if(m.elements[12]*side>0)throw Error('Tree on approach to '+id);
              }
            }
          }
          const lampSide=memorial||grotto||dolls?-1:1;
          if(s.poles.scale.z!==lampSide||s.pools.scale.y!==lampSide)
            throw Error('Wrong street furniture or light pool direction '+id);
          if(isGarden||memorial||grotto){
            // The first tower straddles the wall, the second is a detached barbican.
            const wall=new THREE.Box3().setFromObject(s.wall);
            if(!s.wall.visible||!s.poles.visible)throw Error('Missing garden scenery');
            if(id==='tower3'){
              if(worldBox.min.x>=wall.min.x||worldBox.max.x<=wall.max.x||size.y<40)
                throw Error('Trinity tower must span the wall and rise above the other gate towers');
            }else{
              if(worldBox.max.x>=wall.min.x)throw Error('Intersects wall '+id);
              if(id==='kutafya'&&size.y>=size.x)throw Error('Kutafya must be low');
            }
            const plot=worldBox.clone();
            plot.min.z=s.g.position.z-reach;
            plot.max.z=s.g.position.z+reach;
            checkStreet(s,plot,id);
          }
          if(grotto){
            // A genuine recess behind the four columns, with an unobstructed
            // central opening when measured from the front edge of the steps.
            const origin=active.localToWorld(new THREE.Vector3(0,2,2.6));
            const ray=new THREE.Raycaster(origin,new THREE.Vector3(1,0,0));
            const hits=ray.intersectObject(active,true);
            if(!hits.length||hits[0].distance<4)throw Error('Grotto recess is closed');
          }
          if(zone===5){
            const approachSegments=WorldGenerator.segs.filter(seg=>
              seg.g.position.z>=s.g.position.z && seg.g.position.z<=s.g.position.z+80);
            if(approachSegments.length!==3||approachSegments.some(seg=>seg.br.visible))
              throw Error('Bridge blocks the domes on the embankment');
            const wall=new THREE.Box3().setFromObject(s.wall);
            if(s.wall.visible!==(id==='basil')||(s.wall.visible&&worldBox.intersectsBox(wall)))
              throw Error('Kremlin wall conflict '+id);
          }
          if(id==='basil'||isGarden||memorial||grotto||isFountain){
            if(id==='basil'&&(LS.parent!==active||LS.intensity<=0||LS.intensity>1))throw Error('Check basil fill light');
            const local=new THREE.Matrix4();
            for(let i=0;i<s.trees.count;i++){
              s.trees.getMatrixAt(i,local);
              if(local.elements[12]*side>0)throw Error('Trees in landmark approach '+id);
            }
          }
          if(!isGarden&&!memorial&&!grotto)checkStreet(s,worldBox,id);
          const point=new THREE.Vector3();
          if(model===active||model.children[0].geometry!==active.children[0].geometry)
            throw Error('Geometry should be shared between distinct instances '+id);
          const relief=active.getObjectByName('relief');
          const start=s.g.position.z;
          for(const [quality,z,visible] of [['high',-120,false],['high',-45,true],
            ['low',-45,false],['high',-45,true]]){
            Save.d.quality=quality;
            s.g.position.z=z;
            const fire=active.getObjectByName('eternal-flame');
            const jets=active.getObjectByName('water-jets'),foam=active.getObjectByName('water-ripples');
            const previous=(fire||jets)?.geometry.attributes.position.version;
            const drops=active.getObjectByName('water-drops');
            const foamVersion=foam?.geometry.attributes.position.version;
            const dropVersion=drops?.geometry.attributes.position.version;
            WorldGenerator.animate(.016);
            if(inn&&!active.getObjectByName('ceramic-panel').visible)
              throw Error('Ceramic panel lost on '+quality);
            if(exitBlock||metro||shop||inn||poet){
              const letters=active.children.find(part=>part.name==='light');
              if(!letters?.visible||!letters.geometry.attributes.color)
                throw Error('Missing lit lettering on '+id+' at '+quality);
            }
            if(id==='flame'){
              const glow=active.getObjectByName('flame-glow');
              if(!fire.visible||glow.visible!==visible||
                (fire.geometry.attributes.position.version!==previous)!==(z===-45))
                throw Error('Unexpected fire or glow visibility at '+z+' on '+quality);
            }
            if(wallArt&&!active.getObjectByName('arbat-mural').visible)
              throw Error('Mural lost on '+quality);
            if(isFountain||princess){
              if(!jets.visible||foam.visible!==visible||drops.visible!==visible||
                (drops.geometry.attributes.position.version!==dropVersion)!==visible||
                (jets.geometry.attributes.position.version!==previous)!==(z===-45)||
                (foam.geometry.attributes.position.version!==foamVersion)!==visible)
                throw Error('Wrong water animation at '+z+' on '+quality);
            }
            if(relief.visible!==visible||!model.getObjectByName('relief').visible)
              throw Error('Unexpected relief visibility '+id);
          }
          s.g.position.z=start;
          let inFrame=false,crownVisible=false,wholeTower=false;
          const endDistance=Math.min(16,distances[distances.length-1]);
          for(let k=0;k<=approach-endDistance;k++){
            if(k){WorldGenerator.update(1);Game.dist++;}
            WorldGenerator.animate(1/19);
            const column=distances.indexOf(approach-k);
            if(column<0)continue;
            PlayerController.animate(.016,false);
            Game.cam(.016);
            sky.position.copy(cam.position);
            renderer.render(scene,cam);
            const center=new THREE.Box3().setFromObject(active).getCenter(point).project(cam);
            if(Math.abs(center.x)<.95&&Math.abs(center.y)<.95&&Math.abs(center.z)<1)inFrame=true;
            if(river&&column<2){
              // Probe the actual spire and roof from the running camera.
              const top=active.localToWorld(new THREE.Vector3(island?-4:0,box.max.y,0));
              if(!temple&&!island){
                const closest=top.clone();
                closest.z+=-1.5-active.position.z;
                if(closest.project(cam).y>=1)throw Error('River star clipped at closest placement');
              }
              const ray=top.clone().sub(cam.position);
              const sight=new THREE.Raycaster(cam.position,ray.clone().normalize(),0,ray.length());
              top.project(cam);
              if(Math.abs(top.x)>=1||Math.abs(top.y)>=1||Math.abs(center.x)>=1||Math.abs(center.y)>=1)
                throw Error('River skyline clipped '+id+' at '+distances[column]+' '+JSON.stringify(top));
              for(const seg of WorldGenerator.segs){
                const poles=seg.poles.children.find(o=>o.visible);
                for(const object of [poles,seg.br,seg.trees,...seg.lm])
                  if(object?.visible&&object!==active&&sight.intersectObject(object,true).length)
                    throw Error('Blocked river skyline '+id+' at '+distances[column]);
              }
            }
            if(shots&&river&&column===1&&!portrait)riverShots[id]=renderer.domElement.toDataURL();
            if(angled&&column===0){
              if(id==='detmir')for(const [x,z] of [[-9.68,7.03],[9.68,7.03],[16.23,.43],[16.23,3.87]]){
                const edge=active.localToWorld(new THREE.Vector3(x,16.38,z)).project(cam);
                if(Math.abs(edge.x)>=1||Math.abs(edge.y)>=1)throw Error('Lettering clipped '+JSON.stringify(edge));
              }
              if(tower){
                const tip=active.localToWorld(new THREE.Vector3(0,box.max.y,0));
                const view=tip.clone().sub(cam.position);
                const sight=new THREE.Raycaster(cam.position,view.clone().normalize(),0,view.length());
                for(const seg of WorldGenerator.segs){
                  for(const obj of [...seg.b,...seg.rf,...seg.lm,...seg.bb]){
                    if(obj!==active&&obj.visible&&sight.intersectObject(obj,true).length)
                      throw Error('Spire blocked on approach '+id);
                  }
                }
                tip.project(cam);
                if(Math.max(Math.abs(tip.x),Math.abs(tip.y),Math.abs(tip.z))>=1)
                  throw Error('Spire clipped on approach '+id+JSON.stringify(tip));
              }
              const aim=active.localToWorld(rail?new THREE.Vector3(0,19.41,5.346):
                arch?new THREE.Vector3(0,14.81,3.75):cityHall?new THREE.Vector3(0,17.92,7.61):
                tower?new THREE.Vector3(0,15,5.75):rampart?new THREE.Vector3(2,9.3,1.84):
                sanctuary?new THREE.Vector3(id==='church'?-2:1.67,4.2,6):
                inn?new THREE.Vector3(0,15.28,6.45):
                stage?new THREE.Vector3(0,15.08,8.85):metro?new THREE.Vector3(0,9,3.81):
                shop?new THREE.Vector3(0,3.81,7.08):id==='lubyanka'?
                new THREE.Vector3(0,17.55,6.735):new THREE.Vector3(16.23,16.38,2.15));
              const dir=aim.clone().sub(cam.position);
              const ray=new THREE.Raycaster(cam.position,dir.clone().normalize(),0,dir.length()-.05);
              const ndc=aim.project(cam);
              if(Math.max(Math.abs(ndc.x),Math.abs(ndc.y),Math.abs(ndc.z))>=1)
                throw Error('Landmark detail outside frame '+id+JSON.stringify(ndc));
              for(const seg of WorldGenerator.segs){
                const display=seg.walk.visible&&seg.walk.children.find(o=>o.visible);
                if(display&&ray.intersectObject(display,true).length)
                  throw Error('Pavement display blocks '+id);
                for(const obj of [...seg.b,...seg.lm]){
                  if(obj.visible&&ray.intersectObject(obj,true).length)
                    throw Error('Landmark detail blocked '+id+' by '+(obj.userData.placeId||'house'));
                }
              }
            }
            if(((poet||arbat)&&column<2)||(dolls&&!portrait)){
              // Aim at the painted portrait, the throne or the full poet and inscription.
              const samples=dolls?[0,1,2].map(i=>{
                const doll=active.getObjectByName('matryoshka-'+i);
                return new THREE.Vector3(0,4.36,1.3).applyMatrix4(doll.matrix).toArray();
              }):wallArt?[[-3.6,4.15,.62]]:princess?[[.13,7.45,.54]]:
                [0,4,10,box.max.y].map(y=>[0,y,0]);
              for(const [x,y,z] of samples){
                const target=active.localToWorld(new THREE.Vector3(x,y,z));
                const dir=target.clone().sub(cam.position);
                const ray=new THREE.Raycaster(cam.position,dir.clone().normalize(),0,dir.length());
                target.project(cam);
                if(Math.max(Math.abs(target.x),Math.abs(target.y),Math.abs(target.z))>=1)
                  throw Error('Monument outside frame '+id+' at '+distances[column]);
                for(const seg of WorldGenerator.segs){
                  const poles=seg.poles.children.find(group=>group.visible);
                  const display=seg.walk.visible&&seg.walk.children.find(group=>group.visible);
                  for(const obj of [...seg.bb,...seg.b,...seg.lm,poles,display]){
                    if(obj?.visible&&obj!==active&&ray.intersectObject(obj,true).length)
                      throw Error('Monument obscured '+id+' at '+distances[column]+' / '+y);
                  }
                }
              }
            }
            if(id==='tower3'&&column===0){
              const tip=active.localToWorld(new THREE.Vector3(0,box.max.y,0));
              for(const offset of [-3,3]){
                const edge=tip.clone();
                edge.z+=offset-active.position.z;
                edge.project(cam);
                if(Math.abs(edge.y)>=1)throw Error('Trinity star clipped at '+offset);
                // Check the entire footprint at both ends of the random offset.
                const frame=new THREE.Box3().setFromObject(active);
                frame.translate(new THREE.Vector3(0,0,offset-active.position.z));
                frame.applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix);
                if(frame.max.y>=1||frame.min.y<=-1||frame.min.x<=-1||frame.max.x>=1)
                  throw Error('Trinity tower bounds clipped at '+offset);
              }
            }
            if(isGarden){
              const bounds=new THREE.Box3().setFromObject(active).applyMatrix4(cam.matrixWorldInverse)
                .applyMatrix4(cam.projectionMatrix);
              if(bounds.min.x>-1&&bounds.max.x<1&&bounds.min.y>-1&&bounds.max.y<1)wholeTower=true;
            }
            if(isFountain||id==='flame'||(hall&&[80,54].includes(distances[column]))){
              const target=isFountain?active.localToWorld(new THREE.Vector3(0,3.8,0)):
                hall?active.localToWorld(new THREE.Vector3(-15.84,2,0)):
                active.getObjectByName('eternal-flame').localToWorld(new THREE.Vector3(0,1,0));
              const dir=target.clone().sub(cam.position);
              const ray=new THREE.Raycaster(cam.position,dir.clone().normalize(),0,dir.length());
              for(const seg of WorldGenerator.segs){
                if(!seg.poles.visible)continue;
                const furniture=seg.poles.children.find(group=>group.visible);
                if(ray.intersectObject(furniture,true).length)
                  throw Error('Lamp blocks '+id+' from '+distances[column]+' at z='+seg.g.position.z);
              }
            }
            if(behindWall){
              // Check sightlines to the dome, including the wall's raised battlements.
              const crown=active.localToWorld(id==='senate'?
                new THREE.Vector3(0,23,2.22):new THREE.Vector3(-9.44,39,2.84));
              const t=(wallBounds.min.x-cam.position.x)/(crown.x-cam.position.x);
              const height=cam.position.y+(crown.y-cam.position.y)*t;
              crown.project(cam);
              if(height>Math.max(8.56,wallBounds.max.y)&&Math.abs(crown.x)<.98&&
                Math.abs(crown.y)<.98&&Math.abs(crown.z)<1)crownVisible=true;
            }
            if(shots&&id==='gum'&&column===0)gumView=renderer.domElement.toDataURL();
            if(shots){
              const strip=river?riverView:dolls?promenade:arbat?alley:exitBlock?departure:poet?verse:tverskaya?boulevard:oldTown?lanes:inn||stage?plaza:metro||shop?theatre:angled?avenue:isFountain?spray:hall||grotto?walk:memorial?park:wide?blocks:isGarden?garden:behindWall?skyline:isCivic?square:isChurch?churches:route;
              strip.drawImage(renderer.domElement,column*w,dolls?0:row*h,w,h);
            }
          }
          if(isGarden&&!wholeTower)throw Error('Tower never fits entirely on screen '+id);
          if(behindWall&&!crownVisible)throw Error('Dome hidden on approach '+id);
          if(id==='flame')checkAnimation(active,model,'eternal-flame');
          if(princess){
            LandmarkView.show(id);
            const preview=LandmarkView.model;
            if(preview===active||preview.children[0].geometry!==active.children[0].geometry)
              throw Error('Collection must share only static geometry');
            checkAnimation(active,preview,'water-jets');
          }
          if(isFountain)checkAnimation(active,model,'water-jets');
          if(!inFrame)throw Error("Outside camera view "+id);
          if(id==='hist'||hall||stage||princess||temple){
            // Advance over the true offset of each collectible landmark.
            for(let step=0;step<40;step++){
              WorldGenerator.update(.5);
              Game.dist+=.5;
              const crossed=s.g.position.z+active.position.z>=0;
              if(Save.d.places.includes(id)!==crossed ||
                 Explore.found.filter(key=>key===id).length!==Number(crossed))
                throw Error('Discovery at the wrong distance '+id);
            }
            if(!Save.d.places.includes(id))throw Error('Discovery missing '+id);
          }
        }
        if(remaining.size)throw Error('Missing route views '+[...remaining].join(', '));
        // The theatre borrows the same light. Visiting the cathedral or a poet must not
        // change its original range or the brightness on the next visit.
        const theatreZone=ZONES.findIndex(zone=>zone.lm.some(([,id])=>id==='bolshoi'));
        const [slot]=ZONES[theatreZone].lm.find(([,id])=>id==='bolshoi');
        Game.dist=ZSEG.slice(0,theatreZone).reduce((a,b)=>a+b,0)+slot*40-80;
        Game.clearAll();
        if(LS.parent.userData.placeId!=='bolshoi'||LS.distance!==70||LS.intensity!==2.4)
          throw Error('Theatre light settings did not reset');
        return {stats,gumView,kremlin:shots&&!portrait&&kremlin.canvas.toDataURL(),skyline:shots&&skyline.canvas.toDataURL(),
          panorama:shots&&!portrait&&panorama.canvas.toDataURL(),riverView:shots&&riverView.canvas.toDataURL(),...riverShots,
          souvenir:shots&&!portrait&&souvenir.canvas.toDataURL(),promenade:shots&&promenade.canvas.toDataURL(),
          arbatArt:shots&&!portrait&&arbatArt.canvas.toDataURL(),alley:shots&&alley.canvas.toDataURL(),wallView,
          gates:shots&&!portrait&&gates.canvas.toDataURL(),departure:shots&&departure.canvas.toDataURL(),
          poets:shots&&!portrait&&poets.canvas.toDataURL(),verse:shots&&verse.canvas.toDataURL(),
          tver:shots&&!portrait&&tver.canvas.toDataURL(),boulevard:shots&&boulevard.canvas.toDataURL(),
          kitay:shots&&!portrait&&kitay.canvas.toDataURL(),lanes:shots&&lanes.canvas.toDataURL(),
          opera:shots&&!portrait&&opera.canvas.toDataURL(),plaza:shots&&plaza.canvas.toDataURL(),
          passage:shots&&!portrait&&passage.canvas.toDataURL(),theatre:shots&&theatre.canvas.toDataURL(),
          lubyanka:shots&&!portrait&&lubyanka.canvas.toDataURL(),avenue:shots&&avenue.canvas.toDataURL(),
          fountain:shots&&!portrait&&fountain.canvas.toDataURL(),spray:shots&&spray.canvas.toDataURL(),
          manezhnaya:shots&&!portrait&&manezhnaya.canvas.toDataURL(),walk:shots&&walk.canvas.toDataURL(),
          memorials:shots&&!portrait&&memorials.canvas.toDataURL(),park:shots&&park.canvas.toDataURL(),
          offices:shots&&!portrait&&offices.canvas.toDataURL(),blocks:shots&&blocks.canvas.toDataURL(),
          towers:shots&&!portrait&&towers.canvas.toDataURL(),garden:shots&&garden.canvas.toDataURL(),
          civic:shots&&!portrait&&civic.canvas.toDataURL(),square:shots&&square.canvas.toDataURL(),
          churches:shots&&churches.canvas.toDataURL(),
          cathedrals:shots&&!portrait&&cathedrals.canvas.toDataURL(),route:shots&&route.canvas.toDataURL(),studio:shots&&!portrait&&studio.canvas.toDataURL()};
      },!!process.env.SHOTS);
      if(viewport.width>500)console.table(result.stats);
      for(const key of ['studio','route','churches','cathedrals','gumView','civic','square','kremlin','skyline','towers','garden','offices','blocks','memorials','park','manezhnaya','walk','fountain','spray','lubyanka','avenue','passage','theatre','opera','plaza','kitay','lanes','tver','boulevard','poets','verse','gates','departure','arbatArt','alley','wallView','souvenir','promenade','panorama','riverView','stalinK','cathedral','peter'])if(result[key]){
        const filename=(process.env.VIEW||'landmarks')+'-'+key+viewport.width+'.png';
        fs.writeFileSync(path.join(process.env.SHOTS,filename),Buffer.from(result[key].split(',')[1],'base64'));
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
