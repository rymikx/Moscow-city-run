/* ================= YANDEX GAMES SDK ================= */
const CFG={reviveCosts:[20,40,80,160],reviveMax:160,packs:{neon_small:50,neon_medium:150,neon_large:400,neon_mega:1000},millionaire:100000};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const YA={sdk:null,player:null,pay:null,auth:false,catalog:[],
 init(){return new Promise(res=>{let done=false;const fin=()=>{if(!done){done=true;res()}};const s=document.createElement('script');s.src='/sdk.js';s.onerror=fin;setTimeout(fin,3500);
  s.onload=()=>{if(!window.YaGames)return fin();YaGames.init().then(async y=>{this.sdk=y;try{if(!Save.d.lang){const l=y.environment.i18n.lang;setLang(l=='ru'||l=='tr'?l:'en')}}catch(e){}try{y.features.LoadingAPI.ready()}catch(e){}
   try{this.player=await y.getPlayer({scopes:false});this.auth=this.player.getMode()!=='lite';const c=await this.player.getData(['save']);if(c&&c.save&&(c.save.runs||0)>Save.d.runs){const tk=Save.d.tok;const remote=normalizeProgress(c.save);
    if(remote && !(c.save.v > 2) && !Save.readOnly){
      remote.tok=[...new Set([...remote.tok,...tk])];
      Save.d=remote;
      Save.persist();
      if(remote.lang) setLang(remote.lang);
      Game.daily();
    }}
    this.cloudReady = !(c?.save?.v > 2);
    if (this.cloudReady) await this.cloud();
   } catch { this.cloudReady = false; }
   try{this.pay=await y.getPayments({signed:true});this.catalog=await this.pay.getCatalog();await this.recover()}catch(e){}
   fin()}).catch(fin)};document.head.appendChild(s)})},
 async cloud(){
   if (!this.cloudReady || !this.player || Save.readOnly) return;
   try { await this.player.setData({save: Save.d}); }
   catch { UI.toast('Cloud save unavailable'); }
  },
 rewarded(){return new Promise(res=>{if(!this.sdk)return res(false);let ok=false;try{this.sdk.adv.showRewardedVideo({callbacks:{onOpen:()=>{AudioManager.ctx&&AudioManager.ctx.suspend()},onRewarded:()=>{ok=true},onClose:()=>{AudioManager.ctx&&AudioManager.ctx.resume();res(ok)},onError:()=>res(false)}})}catch(e){res(false)}})},
 async submit(d,c){if(!this.sdk||!this.auth)return;try{await this.sdk.leaderboards.setScore('distance',Math.floor(d),String(c))}catch(e){}},
 async buy(id){if(!this.pay || !this.catalog.some(item => item.id === id)) return;
  try{const p=await this.pay.purchase({id,developerPayload:'ndcr'});if(await this.grant(p))UI.toast('+'+(CFG.packs[id]||0)+' 💎')}catch(e){UI.toast('Purchase cancelled or failed')}},
 async grant(p){const t=p.purchaseToken,D=Save.d;if(!Object.hasOwn(CFG.packs,p.productID) || !t) return;const fresh=!D.tok.includes(t);if(fresh){D.gems+=CFG.packs[p.productID];D.tok.push(t);if(!Save.save()){D.tok.pop();D.gems-=CFG.packs[p.productID];throw Error('Storage unavailable')}}
  try{await this.pay.consumePurchase(t)}catch(e){}Game.gp=1;UI.refresh();return fresh},
 async recover(){const l=await this.pay.getPurchases();for(const p of l)await this.grant(p)},
 async board(mode){const b=$('lbBox');$('lbTop').classList.toggle('on',mode=='top');$('lbMe').classList.toggle('on',mode=='me');
  if(!this.sdk){b.innerHTML='<p>The global leaderboard is available when the game runs on Yandex Games.</p>';return}
  if(!this.auth){b.innerHTML='<p>Sign in with Yandex to see the ranking and submit your score.</p><button class="btn s" id="lbAuth">SIGN IN</button>';$('lbAuth').onclick=async()=>{try{await this.sdk.auth.openAuthDialog();this.player=await this.sdk.getPlayer({scopes:false});this.auth=this.player.getMode()!=='lite'}catch(e){}this.board(mode)};return}
  b.textContent='Loading…';
  try{const r=await this.sdk.leaderboards.getEntries('distance',{quantityTop:mode=='me'?1:20,includeUser:true,quantityAround:mode=='me'?5:0}),me=this.player.getUniqueID();
   b.innerHTML=(r.entries||[]).map(e=>`<div class="lr${e.player.uniqueID==me?' me':''}"><span>#${e.rank}</span><img src="${esc(e.player.getAvatarSrc('small'))}" alt=""><span class="nm">${esc(e.player.publicName||'Player')}</span><b>${e.score} m</b><small>🪙${esc(e.extensionData||'-')}</small></div>`).join('')||'<p>No scores yet — finish a run!</p>'}
  catch(e){b.innerHTML='<p>The leaderboard is temporarily unavailable.</p>'}}};

