/* ================= MAIN LOOP (адаптивное разрешение) ================= */
let last=performance.now(),fa=0,fn=0;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.033,(t-last)/1000);last=t;
 Game.update(dt);renderer.render(scene,cam);
 fa+=dt;fn++;if(fa>1.5){const avg=fa/fn;if(avg>.026&&pr>.8){pr=Math.max(.75,pr-.25);resize()}else if(avg<.0185&&pr<maxPr){pr=Math.min(maxPr,pr+.25);resize()}fa=fn=0}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Game.state=='play')Game.togglePause()});
addEventListener('resize',resize);resize();initGemCss();initLang();Game.init();requestAnimationFrame(loop);YA.init().then(()=>{PlayerController.apply(Save.d.sel);UI.refresh()});
