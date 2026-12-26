/* ================= MAIN LOOP (адаптивное разрешение) ================= */
let last=performance.now(),fa=0,fn=0;
function loop(t){requestAnimationFrame(loop);const dt=clamp((t-last)/1000,0,.033);last=t;
 if (UI.cur === "menu" || UI.cur === "pause" || UI.cur === "guide" || UI.cur === "rewards") return;
 Game.update(dt);renderer.render(scene,cam);
 if (Save.d.quality !== 'auto') return;
 const limit = Platform.android ? Math.min(maxPr, 1.5) : maxPr;
 fa+=dt;fn++;if(fa>1.5){const avg=fa/fn;if(avg>.026&&pr>.8){pr=Math.max(.75,pr-.25);resize()}else if(avg<.0185&&pr<limit){pr=Math.min(limit,pr+.25);resize()}fa=fn=0}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Game.state=='play')Game.togglePause()});
addEventListener('resize',resize);initGemCss();Save.load();applyGraphics();initLang();Game.init();Guide.init();RewardsUI.init();requestAnimationFrame(loop);if (Platform.yandex) Platform.init().then(() => {
  applyGraphics();
  AudioManager.vol();
  PlayerController.apply(Save.d.sel);
  UI.refresh();
});
