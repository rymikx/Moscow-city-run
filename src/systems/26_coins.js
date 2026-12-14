// Coins and crystals follow the same tracks and use separate reusable meshes.
const CoinManager = {
  pool: [], gems: [], act: [], sequence: 0,
  init() {
    const coin = new THREE.CylinderGeometry(.42,.42,.1,20);
    coin.rotateX(Math.PI/2);
    const gold = M(0xffc21a, {emissive:0xff9a00, emissiveIntensity:.7, metalness:.7, roughness:.25});
    const crystal = gemGeo(.52);
    const blue = new THREE.MeshBasicMaterial({vertexColors:true});
    for (let i=0; i<168; i++) {
      const gem = i >= 160;
      const item = gem ? new THREE.Mesh(crystal,blue) : new THREE.Mesh(coin,gold);
      item.userData.gem = gem;
      item.visible = false;
      scene.add(item);
      this.releasePool(item).push(item);
    }
  },
  releasePool(item) { return item.userData.gem ? this.gems : this.pool; },
  spawn(x,y,z) {
    this.sequence++;
    const gem = this.sequence % 55 === 0;
    const item = (gem && this.gems.pop()) || this.pool.pop();
    if (!item) return;
    item.position.set(x,y,z);
    item.visible = true;
    this.act.push(item);
  },
  rel(index) {
    const item = this.act[index];
    item.visible = false;
    this.releasePool(item).push(item);
    this.act.splice(index,1);
  },
  clear() {
    while (this.act.length) this.rel(this.act.length-1);
    this.sequence = 0;
  },
  update(dt,mv) {
    const player = PlayerController;
    const magnet = BonusManager.t.mag > 0;
    for (let i=this.act.length-1; i>=0; i--) {
      const item = this.act[i];
      const p = item.position;
      const previousZ = p.z;
      p.z += mv;
      item.rotation.y += dt*5;
      if (Game.state === 'play') {
        if (magnet && p.z > -14 && p.z < 3) {
          const k = Math.min(1,dt*9);
          p.x = lerp(p.x,player.x,k);
          p.y = lerp(p.y,player.y+.9,k);
          p.z = lerp(p.z,player.z,k*.5);
        }
        // Include the path travelled this frame, even when both endpoints miss.
        if (Math.min(previousZ,p.z) < player.z+.9 && Math.max(previousZ,p.z) > player.z-.9 &&
            Math.abs(p.x-player.x) < 1.1 && Math.abs(p.y-player.y-.9) < 1.1) {
          if (item.userData.gem) {
            Save.d.gems++;
            Game.runGems++;
            Save.save();
            UI.refresh();
          } else Game.addCoin();
          FX.emit(p.x,p.y,p.z,item.userData.gem ? 0x62ccff : 0xffd23f,8,3);
          const skin = SKINS[Save.d.sel];
          if (RK[skin.r]>1) FX.emit(p.x,p.y,p.z,skin.tr,6,3);
          AudioManager.sfx('coin');
          this.rel(i);
          continue;
        }
      }
      if (p.z>8) this.rel(i);
    }
  }
};
