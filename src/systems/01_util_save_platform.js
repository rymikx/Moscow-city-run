/* ================= UTIL / SAVE / PLATFORM ================= */
const $=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hex=n=>n.toString(16).padStart(6,'0');
const LANE=2.2;

const Platform = {
  get android() { return document.body.dataset.platform === 'android'; },
  get yandex() { return document.body.dataset.platform === 'yandex'; },
  get canRevive() { return !!YA.sdk?.adv?.showRewardedVideo; },
  get catalog() { return YA.catalog; },
  get payments() { return !!YA.pay; },
  async init() {
    if (this.yandex) await YA.init();
  },
  gameStart() { this.gameplay("start"); },
  gameStop() { this.gameplay("stop"); },
  gameplay(action) {
    try { YA.sdk?.features?.GameplayAPI?.[action]?.(); }
    catch { console.warn("Gameplay API unavailable"); }
  },
  cloud() { return YA.cloud(); },
  rewarded() { return YA.rewarded(); },
  submit(distance, coins) { return YA.submit(distance, coins); },
  board(mode) { return YA.board(mode); },
  buy(id) { return YA.buy(id); }
};
