/* ================= GAME MANAGER ================= */
const Game={run:{jumps:0,dodged:0,lands:0,chain:0,maxChain:0,roof:0,slides:0,zn:0},cc:0,state:'menu',menuT:1,speed:16,sp:0,dist:0,coins:0,runT:0,shake:0,grace:0,deadT:0,achT:0,prevBoost:0,
 _mp:new THREE.Vector3(),_ml:new THREE.Vector3(),_pp:new THREE.Vector3(),_pl:new THREE.Vector3(),_l:new THREE.Vector3(),
 init(){PlayerController.build();PlayerController.apply(Save.d.sel);WorldGenerator.init();ObstacleManager.init();CoinManager.init();BonusManager.init();FX.init();Ambient.init();UI.init();Input.init();this.daily()},
 clearAll(){this.zi=-1;WorldGenerator.segs.forEach((s, i) => {
    s.g.position.z = 40 - i * 40;
    WorldGenerator.reroll(s);
  });ObstacleManager.reset();CoinManager.clear();BonusManager.reset();PlayerController.reset()},
 start(){
  this.menuT = 0;
  Explore.found = [];
  this.runGems = 0;
  this.sp = 0;
  this.shake = 0;
  $('toast').style.display = 'none';
  AudioManager.init();this.dist=0;this.clearAll();this.run={jumps:0,dodged:0,lands:0,chain:0,maxChain:0,roof:0,slides:0,zn:0};this.cc=0;this.rv=0;this.prevBoost=0;this.hit1=false;this.cf=false;Input.q.length=0;this.dist=0;this.coins=0;this.speed=16;this.runT=0;this.grace=0;this.achT=0;this.state='play';UI._d=UI._c=null;UI.show('hud');UI.hud();Platform.gameStart()},
 home(){this.dist=0;this.clearAll();this.state='menu';UI.refresh();UI.show('menu');Platform.gameStop()},
 daily(){const D=Save.d,t=new Date(),k=t.toDateString(),y=new Date(t-864e5).toDateString();if(D.daily==k)return;D.streak=D.daily==y?D.streak%7+1:1;D.daily=k;const c=100*D.streak,g=D.streak==7?5:0;D.coins+=c;D.gems+=g;Save.save();setTimeout(()=>{if (UI.cur==='menu') UI.toast(`Daily reward day ${D.streak}: +${c} 🪙${g?' +'+g+' 💎':''}`)},800);UI.refresh()},
 buySkin(i){if(!Number.isInteger(i)||!SKINS[i])return;const S=SKINS[i],D=Save.d;if(D.owned.includes(i)){D.sel=i;PlayerController.apply(i);Save.save();UI.shop();return}
  if(S.p[0]=='a'){UI.toast('Unlock this skin via achievement');return}const k=S.p[0]=='g'?'gems':'coins';if(D[k] < S.p[1]){UI.toast(k=='gems'?(Platform.android?'Not enough NEON GEMS':'Not enough NEON GEMS — open the GEMS shop'):'Not enough coins');return}
  if (!Save.spend(k, S.p[1], i)) {
    UI.toast('Progress could not be saved on this device.');
    return;
  }
  PlayerController.apply(i);this.checkAch();UI.unlock(S);UI.shop();UI.refresh()},
 showRevive(){const n=this.rv,cost=n?Math.min(CFG.reviveMax,CFG.reviveCosts[Math.min(n-1,CFG.reviveCosts.length-1)]):0,can=n==0?Platform.canRevive:Save.d.gems>=cost;this.rcost=cost;this.cf=false;
  $('rd').textContent=Math.floor(this.dist)+' m';$('rcn').textContent='🪙 '+this.coins;UI.refresh();const b=$('bRev');
  b.textContent=n==0?'▶ REVIVE — watch ad (free)':`💎 REVIVE — ${cost} NEON GEMS`;b.disabled=!can;
  $('rnote').textContent=n==0?(can?'Watch a short video to continue this run.':'Video ads are unavailable right now.'):(can?'Gems are spent only after you confirm.':'Not enough NEON GEMS.');
  $('bShopG').style.display=(n>0&&!can)?'':'none';UI.show('revive')},
 async revive(){if(this.busy||this.state!='revive')return;this.busy=true;
  try{if(this.rv==0){if(await Platform.rewarded() && this.state==='revive')this.doRevive();else UI.toast('Ad not completed — no revive')}
  else if(!this.cf){this.cf=true;$('bRev').textContent=`CONFIRM: spend ${this.rcost} 💎`}
  else if(Save.spend('gems',this.rcost))this.doRevive();else UI.toast('Not enough NEON GEMS')}finally{this.busy=false}},
 doRevive(){this.rv++;this.cf=false;ObstacleManager.act.slice().forEach(o=>{if(o.z>-60)ObstacleManager.kill(o)});const P=PlayerController;P.lane=0;P.x=0;P.y=0;P.vy=0;P.sl=0;P.crash=0;P.z=0;P.ct=null;P.dx=0;P.sT=0;P.aT=0;P.st='RUN';P.vx=0;P.ride=null;P.grounded=true;P.jb=0;P.cy=0;this.grace=2.5;this.sp=this.speed*.6;Input.q.length=0;this.state='play';UI.show('hud');UI.refresh();FX.emit(0,1,0,0x27e8ff,30,5);Platform.gameStart()},
 endRun(){if(this.busy||this.state!=='revive')return;this.state='over';this.over()},
 gemUpdate(dt){
  const on = UI.cur === 'premium';
  if (!this.gem && !on) return;
  if (!this.gem) {
    this.gem = makeGem();
    scene.add(this.gem);
  }
  const G = this.gem;
  G.visible=on;if(!on)return;PlayerController.g.visible=false;this._gp=this._gp||new THREE.Vector3();this.gt=(this.gt||0)+dt;
  G.position.copy(cam.localToWorld(this._gp.set(0,.85,-3.4)));G.position.y+=Math.sin(this.gt*2)*.08;G.rotation.y+=dt*1.1;this.gp=Math.max(0,(this.gp||0)-dt*1.5);G.scale.setScalar(.95+this.gp*.45);G.userData.core.rotation.y-=dt*1.8;
  if(Math.random()<dt*14)FX.emit(G.position.x+R(-.8,.8),G.position.y+R(-.8,.9),G.position.z+R(-.2,.4),Math.random()<.5?0x66f0ff:0xb08cff,2,.8)},
 togglePause(){const P=PlayerController;
  if(this.state=='play'){this.snap={x:P.x,y:P.y,vy:P.vy,lane:P.lane,sl:P.sl,dist:this.dist,sp:this.sp,speed:this.speed,runT:this.runT,nz:ObstacleManager.nextZ,bt:Object.assign({},BonusManager.t),sz:WorldGenerator.segs.map(s=>s.g.position.z)};this.state='pause';try{AudioManager.ctx&&AudioManager.ctx.suspend()}catch(e){}UI.show('pause');Platform.gameStop()}
  else if(this.state=='pause'){const S=this.snap;if(S){P.x=S.x;P.y=S.y;P.vy=S.vy;P.lane=S.lane;P.sl=S.sl;this.dist=S.dist;this.sp=S.sp;this.speed=S.speed;this.runT=S.runT;ObstacleManager.nextZ=S.nz;Object.assign(BonusManager.t,S.bt);WorldGenerator.segs.forEach((s,i)=>s.g.position.z=S.sz[i])}
   this.state='play';Input.q.length=0;last=performance.now();try{AudioManager.ctx&&AudioManager.ctx.resume()}catch(e){}UI.show('hud');Platform.gameStart()}},
 addCoin(){this.coins+=BonusManager.t.dbl>0?2:1},
 hit(o){if(this.grace>0||this.state!='play')return;this.hit1=true;const P=PlayerController;AudioManager.sfx('hit');this.shake=.5;
  if(BonusManager.shield){BonusManager.shield=false;this.grace=1.3;FX.emit(P.x,1,0,0x27e8ff,30,6);ObstacleManager.kill(o);return}
  this.state='dead';this.deadT=0;P.st='DYING';P.sl=0;P.vy=0;P.ct=null;P.z=0;P.cd=1;P.dx=0;
  if(o.d.solid){const d=o.d,dx=P.x-o.x,pxp=d.hw+.22-Math.abs(dx),pzp=d.len/2+.3-Math.abs(o.z);this.sp=0;this.shake=.9;
   if(pxp<pzp&&Math.abs(dx)>.35){P.ct='side';P.cd=dx>0?-1:1;P.x=o.x+(dx>0?1:-1)*(d.hw+.3)}
   else{P.ct=o.k=='train'?'tumble':'back';P.cd=P.x>o.x?1:-1;P.z=o.z+d.len/2+.1}}
  FX.emit(P.x,1,P.z,0xff5a3a,30,6);Platform.gameStop()},
 /* CCD (continuous collision detection): \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442\u0441\u044f \u0442\u0440\u0430\u0435\u043a\u0442\u043e\u0440\u0438\u044f \u0437\u0430 \u0432\u0435\u0441\u044c \u043a\u0430\u0434\u0440 (\u043f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u044f \u0438\u0433\u0440\u043e\u043a\u0430 \u0438 \u043f\u0440\u0435\u043f\u044f\u0442\u0441\u0442\u0432\u0438\u044f \u0434\u043e/\u043f\u043e\u0441\u043b\u0435), \u0430 \u043d\u0435 \u0442\u043e\u043b\u044c\u043a\u043e \u043a\u043e\u043d\u0435\u0447\u043d\u0430\u044f \u0442\u043e\u0447\u043a\u0430.
    \u0428\u0430\u0433 \u0432\u044b\u0431\u043e\u0440\u043a\u0438 \u2264 0.3 \u0435\u0434. \u043f\u043e z, 0.15 \u043f\u043e y, 0.25 \u043f\u043e x \u2014 \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043d\u0438 \u0441\u043a\u043e\u0440\u043e\u0441\u0442\u044c, \u043d\u0438 FPS \u043d\u0435 \u043f\u043e\u0437\u0432\u043e\u043b\u044f\u044e\u0442 \u00ab\u043f\u0440\u043e\u0441\u043a\u043e\u0447\u0438\u0442\u044c\u00bb \u0442\u043e\u043d\u043a\u0438\u0439 \u043e\u0431\u044a\u0435\u043a\u0442 \u0438\u043b\u0438 \u043f\u0440\u043e\u043b\u0435\u0442\u0435\u0442\u044c \u043c\u0438\u043c\u043e \u0442\u043e\u0440\u0446\u0430 \u043f\u043e\u0435\u0437\u0434\u0430. */
 sweep(o){const P=PlayerController,d=o.d,h=P.h,pz=o.pz===undefined?o.z:o.pz,y0=P.y0===undefined?P.y:P.y0,x0=P.x0===undefined?P.x:P.x0,q0=P.z0===undefined?(P.z||0):P.z0,q1=P.z||0,t=[0,1];
  /* exact solution: every overlap condition is a linear inequality in t (fraction of the frame, 0..1) -> intersect the intervals; non-empty intersection = collision */
  const iv=(v0,v1,lo,hi)=>{const dv=v1-v0;if(Math.abs(dv)<1e-9)return v0>lo&&v0<hi;let a=(lo-v0)/dv,b=(hi-v0)/dv;if(a>b){const c=a;a=b;b=c}t[0]=Math.max(t[0],a);t[1]=Math.min(t[1],b);return t[0]<=t[1]};
  const R=d.len/2+.3;if(!iv(pz-q0,o.z-q1,-R,R))return false;if(!iv(x0,P.x,o.x-d.hw-.22,o.x+d.hw+.22))return false;
  return d.solid?iv(y0,P.y,-Infinity,d.y1-.5):iv(y0,P.y,-Infinity,d.y1-.06)&&iv(y0+h,P.y+h,d.y0+.06,Infinity)},
 /* \u0411\u0443\u0441\u0442 \u00ab\u0443\u0441\u043a\u043e\u0440\u0435\u043d\u0438\u0435\u00bb \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u043e\u0442\u043a\u043b\u044e\u0447\u0430\u0435\u0442 \u043a\u043e\u043b\u043b\u0438\u0437\u0438\u0438: \u043d\u0438\u0437\u043a\u0438\u0435 \u043f\u0440\u0435\u043f\u044f\u0442\u0441\u0442\u0432\u0438\u044f (\u0431\u0430\u0440\u044c\u0435\u0440\u044b, \u0440\u0430\u043c\u043a\u0438) \u0441\u043d\u043e\u0441\u044f\u0442\u0441\u044f, \u043f\u043e\u0435\u0437\u0434\u0430/\u043a\u043e\u0440\u043e\u0431\u043a\u0438/\u0433\u0430\u0440\u0430\u0436\u0438 \u043f\u043e-\u043f\u0440\u0435\u0436\u043d\u0435\u043c\u0443 \u0441\u043c\u0435\u0440\u0442\u0435\u043b\u044c\u043d\u044b \u0441\u043e \u0432\u0441\u0435\u0445 \u0441\u0442\u043e\u0440\u043e\u043d, \u043d\u0430 \u043a\u0440\u044b\u0448\u0443 \u0441\u0442\u0430\u0432\u0430\u0442\u044c \u043c\u043e\u0436\u043d\u043e. */
 collide(){const boost=BonusManager.t.boost>0;for(const o of ObstacleManager.act.slice()){if(!this.sweep(o))continue;
   if(boost&&!o.d.solid){ObstacleManager.kill(o);FX.emit(PlayerController.x,1,0,0xffd23f,22,6);AudioManager.sfx('hit');this.shake=Math.max(this.shake,.22);continue}
   this.hit(o);return}},
 over(){const S=Save.d,nb=Math.floor(this.dist)>S.best;S.coins+=this.coins;S.tc+=this.coins;S.runs++;Progression.recordRun(this.run,this.coins);if(nb)S.best=Math.floor(this.dist);this.fold();this.checkAch();Save.save();Platform.submit(this.dist,this.coins);
  $('runGems').textContent=this.runGems;$('od').textContent=Math.floor(this.dist)+' m';$('oc').textContent='🪙 '+this.coins;$('ob').textContent=S.best+' m';$('onew').textContent=nb?'★ NEW RECORD! ★':'';UI.refresh();$('bFound').hidden = !Explore.found.length;UI.show('over')},
 shopRad(){const r=$('stage').getBoundingClientRect();return r.height>20?clamp(2.15*innerHeight/r.height,3.8,13):3.8},
 noteJump(){this.run.jumps++},noteSlide(){this.run.slides++},noteDodge(){this.run.dodged++},
 noteLand(o){this.run.lands++;this.cc++;this.run.chain=this.cc;this.run.maxChain=Math.max(this.run.maxChain,this.cc);FX.emit(PlayerController.x,PlayerController.y+.1,PlayerController.z||0,0xffffff,5,2)},
 noteGround(){this.cc=0;this.run.chain=0},
 fold(){const st=Save.d.st,r=this.run;st.dist+=this.dist;st.jumps+=r.jumps;st.dodged+=r.dodged;st.lands+=r.lands;st.slides+=r.slides;st.roof+=r.roof;st.zn|=r.zn;const b=st.b;b.roof=Math.max(b.roof,r.roof);b.lands=Math.max(b.lands,r.lands);b.chain=Math.max(b.chain,r.maxChain);b.coins=Math.max(b.coins,this.coins);b.nohit=Math.max(b.nohit,this.hit1?0:this.dist);st.rs=this.dist>=800?st.rs+1:0;
  this.run={jumps:0,dodged:0,lands:0,chain:0,maxChain:0,roof:0,slides:0,zn:0};this.cc=0},
 giveAch(a){const D=Save.d,w=a.rw;if(D.ach[a.id])return;D.ach[a.id]=1;D.coins+=w.c||0;D.gems+=w.g||0;if(w.skin!=null&&!D.owned.includes(w.skin))D.owned.push(w.skin);if(w.fx&&!D.fx.includes(w.fx))D.fx.push(w.fx);Bus.emit('achievement',a);Save.save()},
 checkAch(){AC2.forEach(a=>{if(!Save.d.ach[a.id]&&AV[a.m]()>=a.n)this.giveAch(a)})},
 update(dt){const P=PlayerController,s=this.state,play=s=='play',B=BonusManager;if(s=='pause')return;
  this.menuT=clamp(this.menuT+((s=='menu')?1:-1)*dt*1.5,0,1);
  const boost=B.t.boost>0;if(this.prevBoost&&!boost)this.grace=1.2;this.prevBoost=boost;
  const tg=play?this.speed*(boost?1.6:1):s=='dead'||s=='revive'?0:7;this.sp=lerp(this.sp,tg,Math.min(1,dt*(s=='dead'?5:3)));const mv=this.sp*dt;
  WorldGenerator.update(mv);WorldGenerator.animate(dt);ObstacleManager.update(dt,mv);CoinManager.update(dt,mv);B.update(dt,mv);FX.update(dt,mv);Ambient.update(dt,mv,zoneAt(this.dist).zi);
  if(play){this.runT+=dt;this.speed=16+Math.min(16,this.runT*.2);this.dist+=mv;this.grace=Math.max(0,this.grace-dt);P.step(dt);this.collide();
   this.achT-=dt;if(this.achT<0){this.achT=.5;this.checkAch()}UI.hud()}
  else if(s=='dead'){this.deadT+=dt;if(this.deadT>1){this.state='revive';PlayerController.st='DEAD';
    if (Platform.android) this.endRun();
    else this.showRevive()}}
  if(s!='pause')P.animate(dt,s=='dead'||s=='over'||s=='revive');
  const showBody = s!=='play'||this.grace<=0||Math.sin(performance.now()/50)>-.3;
  P.g.visible=showBody;
  Env.update(this.dist+110);if(play){const zi=zoneAt(this.dist).zi;if(zi!==this.zi){this.zi=zi;this.run.zn|=1<<zi;Save.d.st.zn|=1<<zi;UI.loc(zoneName(zi))}}sky.position.copy(cam.position);this.cam(dt);this.gemUpdate(dt)},
 cam(dt){const P=PlayerController,e=this.menuT,k=e*e*(3-2*e),sh=UI.cur=='shop',a=sh?.3:Math.sin(performance.now()/2500)*.8;
  const asp=cam.aspect,pk=clamp((1-asp)/.55,0,1),rad=sh?this.shopRad():3.8,mp=this._mp.set(Math.sin(a)*rad,1.5+(rad-3.8)*.1,-Math.cos(a)*rad),ml=this._ml.set(0,.95,0),pp=this._pp.set(P.x*.6,3.85+pk*.82+P.y*.45,6.65+pk*2.7),pl=this._pl.set(P.x*.4,1.5+P.y*.5,-9);
  cam.position.lerpVectors(pp,mp,k);const lk=this._l.lerpVectors(pl,ml,k);
  if(this.shake>0){this.shake-=dt;cam.position.x+=R(-1,1)*this.shake*.5;cam.position.y+=R(-1,1)*this.shake*.4}
  cam.lookAt(lk);if(sh){const r=$('stage').getBoundingClientRect();if(r.height>20)cam.setViewOffset(innerWidth,innerHeight,innerWidth/2-(r.left+r.width/2),innerHeight/2-(r.top+r.height/2),innerWidth,innerHeight)}else if(cam.view&&cam.view.enabled)cam.clearViewOffset();cam.fov=lerp(cam.fov,62+pk*12+(this.sp-8)*.35+(BonusManager.t.boost>0?9:0),Math.min(1,dt*4));cam.updateProjectionMatrix()}};


