// Track tiles are anchored to travelled road distance. An approaching train
// moves faster than the road and may leave the scene before the last tile.
const Rails = (() => {
  const size=10;
  // At most three lanes across the 280 m of recycled street plus edge tiles.
  const capacity=3*(Math.ceil(280/size)+2);
  const piece=StreetMesh(m=>{
    for(const s of [-1,1]){
      const x=s*.712;
      m.trim(0x2a3040,x,.011,0,.139,.022,size,.001);
      m.trim(0x9097a6,x,.028,0,.091,.022,size,.001);
      m.trim(0xe4e9f4,x,.041,0,.046,.006,size,.001);
    }
    for(let i=0;i<10;i++){
      const z=-size/2+i+.5;
      m.trim(0x563e39,0,.008,z,1.76,.016,.233);
      for(const s of [-1,1]) m.trim(0x2c3242,s*.712,.017,z,.27,.012,.144);
    }
  })().children[0];
  const tiles=new THREE.InstancedMesh(piece.geometry,piece.material,capacity);
  tiles.frustumCulled=false;
  tiles.receiveShadow=true;
  const transform=new THREE.Matrix4();
  const active=new Map();
  let travelled=0;
  function reset(){
    active.clear();
    travelled=0;
    tiles.visible=false;
    tiles.count=0;
  }
  function lay(x,z,moving){
    const centre=travelled-z;
    // At 16 m/s a train starting its approach 75 m out can advance
    // about 32 m relative to the road before it passes the camera.
    const start=Math.floor((centre-(moving?48:18))/size);
    const end=Math.ceil((centre+12)/size);
    for(let i=start;i<end;i++){
      active.set(x+':'+i,{x,distance:(i+.5)*size});
    }
    if(active.size>capacity)throw Error('Rail tiles outside active street window');
  }
  function update(mv){
    travelled+=mv;
    let count=0;
    for(const [key,tile] of active){
      const z=travelled-tile.distance;
      if(z>20){active.delete(key);continue;}
      tiles.setMatrixAt(count++,transform.makeTranslation(tile.x,0,z));
    }
    tiles.visible=count>0;
    tiles.count=count;
    if(count)tiles.instanceMatrix.needsUpdate=true;
  }
  return {init(){reset();scene.add(tiles);},reset,lay,update,tiles};
})();
