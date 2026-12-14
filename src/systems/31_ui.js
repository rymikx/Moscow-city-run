/* ================= UI ================= */
const UI={cur:'menu',toastT:0,
 show(n){
  if (n !== this.cur) {
    this.from = this.cur;
    $('toast').style.display = 'none';
    clearTimeout(this.toastT);
  }
  this.cur=n;document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id==n))},
 refresh(){$('mc').textContent=Save.d.coins;$('mb').textContent=Save.d.best;$('sc').textContent=Save.d.coins;document.querySelectorAll('.gv').forEach(e=>e.textContent=Save.d.gems)},
 toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(this.toastT);this.toastT=setTimeout(()=>e.style.display='none',2600)},
 hud(){const d=Math.floor(Game.dist);if(d!==this._d){this._d=d;$('hd').textContent=d}
  const c=Game.coins+(BonusManager.t.dbl>0?'  ×2':'');if(c!==this._c){this._c=c;$('hc').textContent=c}
  const B=BonusManager,v=BONUS.map(b=>B.t[b.key]/Progression.duration(b));
  v.forEach((x,i)=>{const e=$('b'+i);e.classList.toggle('on',x>0);e.firstElementChild&&0;e.querySelector('u').style.transform=`scaleX(${x})`;e.dataset.t=x>0?Math.ceil(B.t[BONUS[i].key]):'';e.classList.toggle('low',x>0&&x<.25)})},
 prem(){const el=$('packList');el.innerHTML='';this.refresh();Game.gp=.6;Object.entries(CFG.packs).forEach(([id,g])=>{const pr=Platform.catalog.find(p=>p.id==id),d=document.createElement('div');d.className='card';
   d.innerHTML=`<div class="gem"></div><b>💎 ${g}</b><small>${esc(PN[id]||'')}</small><button class="btn s" ${Platform.payments&&pr?'':'disabled'}>${esc(pr?pr.price:'—')}</button>`;d.querySelector('button').onclick=()=>Platform.buy(id);el.appendChild(d)});
  $('pnote').textContent=Platform.payments?'Payments are processed by Yandex Games.':'Purchases are available when the game runs on Yandex Games.'},
 unlock(S){const e=$('unlock');e.style.display='flex';e.innerHTML=`<div style="color:${RC[S.r]}">✦ ${RN[S.r]} ✦</div><b>${S.n}</b><div style="font-size:18px">UNLOCKED!</div>`;FX.emit(0,1,0,S.tr,50,6);clearTimeout(this._u);this._u=setTimeout(()=>e.style.display='none',2000)},
 shop(){const el=$('shopList'),tb=$('tabs');this.refresh();if(this.prev==null)this.prev=Save.d.sel;this.tab=this.tab||'all';
  tb.innerHTML=['all','c','r','e','l','p','own'].map(t=>`<button class="tab${this.tab==t?' on':''}" data-t="${t}">${t=='all'?'All Skins':t=='own'?'Owned':RN[t][0]+RN[t].slice(1).toLowerCase()}</button>`).join('');
  tb.querySelectorAll('button').forEach(b=>b.onclick=()=>{this.tab=b.dataset.t;this.shop()});el.innerHTML='';
  SKINS.forEach((S,i)=>{const own=Save.d.owned.includes(i);if(this.tab=='own'?!own:(this.tab!='all'&&S.r!=this.tab))return;const eq=Save.d.sel==i,d=document.createElement('div');d.className='card'+(eq?' sel':'')+(this.prev==i?' pv':'');d.style.setProperty('--rc',RC[S.r]);
   d.innerHTML=`<div class="rr" style="background:${RC[S.r]}">${RN[S.r]}</div><b>${S.n}</b><div class="sw">${[S.jk,S.sh,S.pt,S.gl].map(x=>`<i style="background:#${hex(x)}"></i>`).join('')}</div><small class="tag">${eq?'EQUIPPED':own?'OWNED':S.p[0]=='a'?'\ud83c\udfc6':(S.p[0]=='g'?'\ud83d\udc8e ':'\ud83e\ude99 ')+S.p[1]}</small>`;
   d.onclick=()=>{this.prev=i;PlayerController.apply(i);this.shop()};el.appendChild(d)});
  const S=SKINS[this.prev],own=Save.d.owned.includes(this.prev),eq=Save.d.sel==this.prev,bt=$('sbuy');$('sn').textContent=S.n;$('sr').textContent=RN[S.r];$('sr').style.background=RC[S.r];$('sd').textContent=S.d;
  bt.textContent=eq?'EQUIPPED':own?'EQUIP':S.p[0]=='a'?'\ud83c\udfc6 ACHIEVEMENT':'BUY '+(S.p[0]=='g'?'\ud83d\udc8e ':'\ud83e\ude99 ')+S.p[1];bt.disabled=eq||(!own&&S.p[0]=='a');bt.onclick=()=>Game.buySkin(this.prev)},
 achs(){const li=LI(),ord={c:0,r:1,e:2,l:3},L=[...AC2].sort((a,b)=>(!!Save.d.ach[a.id]-!!Save.d.ach[b.id])||ord[a.r]-ord[b.r]);
  $('achBox').innerHTML=L.map(a=>{const d=!!Save.d.ach[a.id],cur=Math.min(a.n,Math.floor(AV[a.m]())),pc=Math.round(cur/a.n*100);
   return `<div class="ac${d?' d':''}" style="border-left:4px solid ${RC[a.r]}"><div class="ah"><b>${a.t[li]}</b><em style="background:${RC[a.r]}">${RAN[a.r][li]}</em></div><small>${DT[a.m][li].replace('{n}',a.n)}</small><div class="pb"><i style="width:${d?100:pc}%"></i></div><div class="pr"><span>${d?(li==1?'✔ ПОЛУЧЕНО':li==2?'✔ ALINDI':'✔ CLAIMED'):cur+' / '+a.n}</span><span>${rwText(a,li)}</span></div></div>`}).join('')},
 sets(){$('quality').value=Save.d.quality;$('sM').value=Save.d.mv;$('sS').value=Save.d.sv;$('sMute').checked=Save.d.mute;const li=LI(),f=$('sFx');f.innerHTML='<option value="">'+tr('Default')+'</option>'+Save.d.fx.map(k=>`<option value="${k}">${FXN[k][li]}</option>`).join('');f.value=Save.d.fx.includes(Save.d.fxSel)?Save.d.fxSel:''},
 achPop(a){(this.aq=this.aq||[]).push(a);if(!this.ab)this.achNext()},
 achNext(){const a=(this.aq||[]).shift(),e=$('atoast');if(!a){this.ab=false;e.style.display='none';return}this.ab=true;const li=LI();e.style.setProperty('--c',RC[a.r]);
  e.innerHTML=`<div style="color:${RC[a.r]};font-size:12px">🏆 ${RAN[a.r][li]}</div><b>${a.t[li]}</b><small>${rwText(a,li)}</small>`;e.style.display='block';AudioManager.sfx('bonus');setTimeout(()=>this.achNext(),2800)},
 loc(n){const e=$('loc');e.textContent=n;e.classList.remove('sh');void e.offsetWidth;e.classList.add('sh')},
 init(){const on=(id,f)=>$(id).onclick=f;
  on('bPlay',()=>Game.start());on('bRetry',()=>Game.start());on('bShop',()=>{this.prev=Save.d.sel;this.shop();this.show('shop')});on('bSet',()=>{this.sets();this.show('settings')});
  on('bHome',()=>Game.home());on('bPHome',()=>Game.home());on('bResume',()=>Game.togglePause());on('bPause',()=>Game.togglePause());
  document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{Save.save();this.refresh();PlayerController.apply(Save.d.sel);PlayerController.g.rotation.y=0;if(Game.state=='revive')Game.showRevive();else this.show(this.from&&this.from!=this.cur?this.from:'menu')});
  $('quality').onchange = event => {
    Save.d.quality = event.target.value;
    applyGraphics();
    Save.save();
  };
  $('sM').oninput=e=>{Save.d.mv=+e.target.value;AudioManager.vol()};$('sS').oninput=e=>{Save.d.sv=+e.target.value;AudioManager.vol()};$('sMute').onchange=e=>{Save.d.mute=e.target.checked;AudioManager.vol();Save.save()};
  on('bRev',()=>Game.revive());on('bEnd',()=>Game.endRun());on('bShopG',()=>{this.prem();this.show('premium')});on('bGems',()=>{this.prem();this.show('premium')});on('bRank',()=>{this.show('board');Platform.board('top')});on('bAch',()=>{this.achs();this.show('ach')});on('lbTop',()=>Platform.board('top'));on('lbMe',()=>Platform.board('me'));
  let lx=null;addEventListener('pointerdown',e=>lx=e.clientX);addEventListener('pointermove',e=>{if(lx!=null&&e.buttons&&this.cur=='shop'&&!e.target.closest('.panel,.sbody'))PlayerController.g.rotation.y+=(e.clientX-lx)*.012;lx=e.clientX});addEventListener('pointerup',()=>lx=null);
  document.addEventListener('click',e=>{if(Game.state!=='pause'&&e.target.closest('button')){AudioManager.init();AudioManager.sfx('ui')}});this.refresh()}};

