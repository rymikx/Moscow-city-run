/* ================= INPUT ================= */
const Input={q:[],init(){
 const km={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',Space:'U',ArrowDown:'D',KeyS:'D'};
 addEventListener('keydown',e=>{if(Game.state!=='play'&&Game.state!=='pause')return;if(km[e.code]){e.preventDefault();if(Game.state==='play'&&!e.repeat&&this.q.length<4)this.q.push(km[e.code])}else if(!e.repeat&&(e.code=='KeyP'||e.code=='Escape'))Game.togglePause()});
 let sx=0,sy=0,on=false,fired=false;
 addEventListener('touchstart',e=>{if(Game.state!=='pause')AudioManager.init();const t=e.touches[0];sx=t.clientX;sy=t.clientY;fired=false;on=Game.state==='play'&&!e.target.closest('button,.panel')},{passive:true});addEventListener('touchend',()=>{on=false},{passive:true});addEventListener('touchcancel',()=>{on=false},{passive:true});
 addEventListener('touchmove',e=>{if(!on||fired||Game.state!=='play')return;const t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy,th=Math.max(22,Math.min(innerWidth,innerHeight)*.045);if(Math.hypot(dx,dy)<th)return;const ax=Math.abs(dx),ay=Math.abs(dy);if(this.q.length>3)return;if(ax>ay*1.3){this.q.push(dx>0?'R':'L');fired=true}else if(ay>ax*1.3){this.q.push(dy<0?'U':'D');fired=true}},{passive:true})}};

