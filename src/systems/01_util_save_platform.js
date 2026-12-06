/* ================= UTIL / SAVE / PLATFORM ================= */
const $=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hex=n=>n.toString(16).padStart(6,'0');
const LANE=2.2;
const CHARS=[
 {n:'MAX',p:0,cap:0xe02424,jk:0x1f5fd6,sh:0xffffff,pt:0x23283a,sk:0xf2b48c},
 {n:'NOVA',p:150,cap:0xff4fa3,jk:0x7a3cff,sh:0xffffff,pt:0x1a1a2e,sk:0xffdbb5},
 {n:'BLAZE',p:300,cap:0xffa500,jk:0xd9381e,sh:0xffe9a8,pt:0x2b2b2b,sk:0xc68642},
 {n:'FROST',p:500,cap:0x27e8ff,jk:0xeef6ff,sh:0x4a6cff,pt:0x33415c,sk:0xf2b48c},
 {n:'SHADOW',p:800,cap:0x222222,jk:0x111827,sh:0x39ff14,pt:0x0b0b0b,sk:0x8d5524}];
const Save={d:{st:{dist:0,jumps:0,dodged:0,lands:0,roof:0,slides:0,zn:0,rs:0,b:{roof:0,lands:0,chain:0,coins:0,nohit:0}},fx:[],fxSel:'',lang:'',coins:0,gems:0,best:0,owned:[0],sel:0,ach:{},tc:0,tb:0,runs:0,mv:.5,sv:.8,mute:false,tok:[],v:2,daily:'',streak:0},
 spend(k,n){if(!(n>=0)||this.d[k]<n)return false;this.d[k]-=n;this.save();return true},
 load(){try{const o=JSON.parse(localStorage.getItem('ndcr')||'{}');Object.assign(this.d,o);if(!o.v&&o.owned){const old=[0,150,300,500,800];o.owned.forEach(i=>{this.d.coins+=old[i]||0});this.d.owned=[0];this.d.sel=0;this.d.v=2}}catch(e){}},
 save(){try{localStorage.setItem('ndcr',JSON.stringify(this.d))}catch(e){}clearTimeout(this._t);this._t=setTimeout(()=>YA.cloud(),1500)}};
/* Хуки для Яндекс Игр: подключите ysdk (YaGames.init) и вызовите LoadingAPI.ready / GameplayAPI.start/stop / adv здесь */
const Platform={ready(){},gameStart(){try{YA.sdk&&YA.sdk.features.GameplayAPI.start()}catch(e){}},gameStop(){try{YA.sdk&&YA.sdk.features.GameplayAPI.stop()}catch(e){}}};
Save.load();

