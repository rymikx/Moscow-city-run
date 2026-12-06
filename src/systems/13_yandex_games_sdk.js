/* ================= YANDEX GAMES SDK ================= */
const CFG={reviveCosts:[20,40,80,160],reviveMax:160,packs:{neon_small:50,neon_medium:150,neon_large:400,neon_mega:1000},millionaire:100000};
const DEV=location.search.includes('dev=1'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const YA={sdk:null,player:null,pay:null,auth:false,catalog:[],
 init(){return new Promise(res=>{let done=false;const fin=()=>{if(!done){done=true;res()}};const s=document.createElement('script');s.src='/sdk.js';s.onerror=fin;setTimeout(fin,3500);
  s.onload=()=>{if(!window.YaGames)return fin();YaGames.init().then(async y=>{this.sdk=y;try{if(!Save.d.lang){const l=y.environment.i18n.lang;setLang(l=='ru'||l=='tr'?l:'en')}}catch(e){}try{y.features.LoadingAPI.ready()}catch(e){}
   try{this.player=await y.getPlayer({scopes:false});this.auth=this.player.getMode()!=='lite';const c=await this.player.getData(['save']);if(c&&c.save&&(c.save.runs||0)>Save.d.runs){const tk=Save.d.tok;Object.assign(Save.d,c.save);Save.d.tok=[...new Set([...(c.save.tok||[]),...tk])]}}catch(e){}
   try{this.pay=await y.getPayments({signed:true});this.catalog=await this.pay.getCatalog();await this.recover()}catch(e){}
   fin()}).catch(fin)};document.head.appendChild(s)})},
 cloud(){try{this.player&&this.player.setData({save:Save.d})}catch(e){}},
 rewarded(){return new Promise(res=>{if(!this.sdk)return res(DEV);let ok=false;try{this.sdk.adv.showRewardedVideo({callbacks:{onOpen:()=>{AudioManager.ctx&&AudioManager.ctx.suspend()},onRewarded:()=>{ok=true},onClose:()=>{AudioManager.ctx&&AudioManager.ctx.resume();res(ok)},onError:()=>res(false)}})}catch(e){res(false)}})},
 async submit(d,c){if(!this.sdk||!this.auth)return;try{await this.sdk.leaderboards.setScore('distance',Math.floor(d),String(c))}catch(e){}},
 async buy(id){if(!this.pay){if(DEV){Save.d.gems+=CFG.packs[id];Save.save();UI.refresh();UI.toast('TEST MODE: +'+CFG.packs[id]+' 💎 (not a real purchase)')}else UI.toast('Purchases are unavailable here');return}
  try{const p=await this.pay.purchase({id,developerPayload:'ndcr'});await this.grant(p);UI.toast('+'+(CFG.packs[id]||0)+' 💎')}catch(e){UI.toast('Purchase cancelled or failed')}},
 async grant(p){const t=p.purchaseToken,D=Save.d;if(!CFG.packs[p.productID])return;if(!D.tok.includes(t)){D.gems+=CFG.packs[p.productID];D.tok.push(t);if(D.tok.length>60)D.tok.shift();Save.save()}
  try{await this.pay.consumePurchase(t)}catch(e){}Game.gp=1;UI.refresh()},
 async recover(){const l=await this.pay.getPurchases();for(const p of l)await this.grant(p)},
 async board(mode){const b=$('lbBox');$('lbTop').classList.toggle('on',mode=='top');$('lbMe').classList.toggle('on',mode=='me');
  if(!this.sdk){b.innerHTML='<p>The global leaderboard is available when the game runs on Yandex Games.</p>';return}
  if(!this.auth){b.innerHTML='<p>Sign in with Yandex to see the ranking and submit your score.</p><button class="btn s" id="lbAuth">SIGN IN</button>';$('lbAuth').onclick=async()=>{try{await this.sdk.auth.openAuthDialog();this.player=await this.sdk.getPlayer({scopes:false});this.auth=this.player.getMode()!=='lite'}catch(e){}this.board(mode)};return}
  b.textContent='Loading…';
  try{const r=await this.sdk.leaderboards.getEntries('distance',{quantityTop:mode=='me'?1:20,includeUser:true,quantityAround:mode=='me'?5:0}),me=this.player.getUniqueID();
   b.innerHTML=(r.entries||[]).map(e=>`<div class="lr${e.player.uniqueID==me?' me':''}"><span>#${e.rank}</span><img src="${esc(e.player.getAvatarSrc('small'))}" alt=""><span class="nm">${esc(e.player.publicName||'Player')}</span><b>${e.score} m</b><small>🪙${esc(e.extensionData||'-')}</small></div>`).join('')||'<p>No scores yet — finish a run!</p>'}
  catch(e){b.innerHTML='<p>The leaderboard is temporarily unavailable.</p>'}}};

