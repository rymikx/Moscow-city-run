/* ================= CORE: Bus (события) + конфиг бонусов =================
   Системы не вызывают друг друга напрямую: игрок и мир публикуют события (jump/slide/land/ground/dodge/achievement),
   Stats/Achievements/UI на них подписаны в одном месте (см. блок SUBSCRIPTIONS перед MAIN LOOP). */
const Bus={h:{},on(e,f){(this.h[e]||(this.h[e]=[])).push(f)},emit(e,a,b){const l=this.h[e];if(l)for(const f of l)f(a,b)}};
/* Бонусы: добавить новый = запись сюда + форма в mkPick + эффект в BonusManager.give */
/* ЕДИНЫЙ ПРИНЦИП ТАЙМЕРОВ: dur — секунды игрового времени. Таймер BonusManager.t[key] уменьшается на dt каждый кадр только пока state=='play'
   (на паузе/во время смерти стоит). Скорость мира (×2, буст) и FPS не влияют на длительность. Повторный подбор СБРАСЫВАЕТ таймер до dur (не суммирует). */
const BONUS=[{key:'mag',dur:8,color:0xff3d5a},{key:'boost',dur:5,color:0xffd23f},{key:'shield',dur:10,color:0x27e8ff},{key:'dbl',dur:10,color:0xb06bff}];
