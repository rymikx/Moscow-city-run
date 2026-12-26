/* ================= MAIN LOOP (адаптивное разрешение) ================= */
let last=performance.now(),fa=0,fn=0;
function loop(t){requestAnimationFrame(loop);const dt=clamp((t-last)/1000,0,.033);last=t;
 if (UI.cur === "menu" || UI.cur === "pause" || UI.cur === "guide" || UI.cur === "rewards") return;
 Game.update(dt);renderer.render(scene,cam);
 if (Save.d.quality !== 'auto') return;
 fa+=dt;fn++;
 if(fa>1.5){
   const avg=fa/fn;
   const previous=pr;
   if(avg>.026&&pr>autoResolutionFloor)pr=Math.max(autoResolutionFloor,pr-.25);
   else if(avg<.0185&&pr<autoResolutionLimit)pr=Math.min(autoResolutionLimit,pr+.25);
   if(pr!==previous)resize();
   fa=fn=0;
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Game.state=='play')Game.togglePause()});
addEventListener('resize',resize);initGemCss();Save.load();applyGraphics();initLang();Game.init();Guide.init();RewardsUI.init();requestAnimationFrame(loop);if (Platform.yandex) Platform.init().then(() => {
  applyGraphics();
  AudioManager.vol();
  PlayerController.apply(Save.d.sel);
  UI.refresh();
});
