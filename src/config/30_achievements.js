/* ================= ACHIEVEMENTS v2 ================= */
const LV=()=>['play','dead','revive','pause'].includes(Game.state),pc2=n=>{let c=0;while(n){c+=n&1;n>>=1}return c};
const AV={runs:()=>Save.d.runs,dist:()=>Math.max(Save.d.best,LV()?Game.dist:0),coin:()=>Save.d.tc+(LV()?Game.coins:0),jump:()=>Save.d.st.jumps+Game.run.jumps,dodge:()=>Save.d.st.dodged+Game.run.dodged,slide:()=>Save.d.st.slides+Game.run.slides,bon:()=>Save.d.tb,
 land:()=>Save.d.st.lands+Game.run.lands,landr:()=>Math.max(Save.d.st.b.lands,Game.run.lands),chain:()=>Math.max(Save.d.st.b.chain,Game.run.maxChain),roofr:()=>Math.max(Save.d.st.b.roof,Game.run.roof),zones:()=>pc2(Save.d.st.zn|Game.run.zn),
 nohit:()=>Math.max(Save.d.st.b.nohit,LV()&&!Game.hit1?Game.dist:0),streak:()=>Save.d.st.rs,gems:()=>Save.d.gems,own:()=>Save.d.owned.length,done:()=>AC2.filter(a=>a.id!='plat'&&Save.d.ach[a.id]).length};
const DT={runs:['Finish {n} run(s)','Завершите забегов: {n}','{n} koşu tamamla'],dist:['Run {n} m in one run','Пробегите {n} м за один забег','Tek koşuda {n} m koş'],coin:['Collect {n} coins in total','Соберите {n} монет всего','Toplam {n} madeni para topla'],
 jump:['Jump {n} times','Прыгните {n} раз','{n} kez zıpla'],dodge:['Dodge {n} obstacles','Уклонитесь от {n} препятствий','{n} engelden kaç'],slide:['Slide {n} times','Проскользите {n} раз','{n} kez kay'],bon:['Pick up {n} bonuses','Подберите {n} бонусов','{n} bonus topla'],
 land:['Land on top of obstacles {n} time(s)','Приземлитесь на препятствия: {n} раз','Engellerin üstüne {n} kez in'],landr:['Land on {n} obstacles in one run','Приземлитесь на {n} препятствий за забег','Tek koşuda {n} engele in'],
 chain:['Land on {n} obstacles in a row without touching the ground','Приземлитесь на {n} препятствий подряд, не касаясь земли','Yere değmeden art arda {n} engele in'],roofr:['Run {n} seconds on train roofs in one run','Пробегите {n} с по крышам поездов за забег','Tek koşuda tren çatılarında {n} sn koş'],
 zones:['Visit {n} Moscow districts','Посетите районов Москвы: {n}','{n} Moskova bölgesini ziyaret et'],streak:['Finish {n} runs in a row of 800+ m','Завершите {n} забега подряд по 800+ м','Art arda {n} koşu 800+ m'],nohit:['Run {n} m without a hit','Пробегите {n} м без столкновений','Çarpmadan {n} m koş'],
 gems:['Hold {n} NEON GEMS','Накопите {n} NEON GEMS','{n} NEON GEMS biriktir'],own:['Own {n} skins','Владейте {n} скинами','{n} kostüme sahip ol'],done:['Complete all other achievements','Выполните все остальные достижения','Diğer tüm başarımları tamamla']};
const RAN={c:['COMMON','ОБЫЧНОЕ','SIRADAN'],r:['RARE','РЕДКОЕ','NADIR'],e:['EPIC','ЭПИЧЕСКОЕ','EPİK'],l:['LEGENDARY','ЛЕГЕНДАРНОЕ','EFSANEVİ']};
const FXN={gd:['Gold trail','Золотой след','Altın iz'],ic:['Ice trail','Лёдяной след','Buz izi'],rb:['Rainbow trail','Радужный след','Gökkuşağı izi']};
const A=(id,r,t,m,n,rw)=>({id,r,t,m,n,rw});
const AC2=[
 A('first','c',['First Run','Первый забег','İlk Koşu'],'runs',1,{c:50}),
 A('j50','c',['Light Feet','Лёгкие ноги','Hafif Adımlar'],'jump',50,{c:100}),
 A('d05','c',['Warm-up','Разминка','İsınma'],'dist',500,{c:100}),
 A('dg25','c',['Dodger','Уклонист','Kaçınan'],'dodge',25,{c:100}),
 A('sl20','c',['Slide Rookie','Новичок скольжения','Kayma Çaylagı'],'slide',20,{c:80}),
 A('cc','c',['Coin Collector','Коллекционер монет','Para Koleksiyoncusu'],'coin',500,{c:150}),
 A('bn10','c',['Power Up','Усиление','Güçlen'],'bon',10,{c:120}),
 A('ld1','c',['Rooftop Debut','Дебют на крыше','Çatı Çıkışı'],'land',1,{g:3}),
 A('z2','c',['Tourist','Турист','Turist'],'zones',2,{c:120}),
 A('k1','r',['First 1000 Meters','Первые 1000 метров','İlk 1000 Metre'],'dist',1000,{c:200,g:5}),
 A('nm','r',['Neon Master','Мастер неона','Neon Ustası'],'bon',30,{c:200,g:10}),
 A('j300','r',['Spring Legs','Пружинные ноги','Yaylı Bacaklar'],'jump',300,{g:8}),
 A('dg200','r',['Slippery','Неуловимый','Kaygan'],'dodge',200,{g:8}),
 A('roof5','r',['Roof Runner','Бегун по крышам','Çatı Koşucusu'],'roofr',5,{g:10}),
 A('ld5','r',['Parkour Rookie','Новичок паркура','Parkur Çaylagı'],'landr',5,{g:10}),
 A('z4','r',['City Walker','Городской бегун','Şehir Yürüyüşçüsü'],'zones',4,{c:200,g:5}),
 A('st3','r',['On a Roll','В ударе','Seri'],'streak',3,{g:12}),
 A('nc','r',['No Collision','Без столкновений','Çarpışmasız'],'nohit',800,{c:300,g:10}),
 A('gm50','r',['Gem Holder','Хранитель гемов','Elmas Sahibi'],'gems',50,{c:200}),
 A('sc','r',['Skin Collector','Коллекционер скинов','Kostüm Koleksiyoncusu'],'own',8,{c:500,g:20}),
 A('d3k','e',['Long Haul','Дальний рейс','Uzun Yol'],'dist',3000,{g:25}),
 A('lr','e',['Legendary Runner','Легендарный бегун','Efsanevi Koşucu'],'dist',5000,{c:1000,g:30}),
 A('ch3','e',['Chain Jumper','Прыгун по цепочке','Zincir Zıplayıcı'],'chain',3,{g:30,fx:'gd'}),
 A('roof20','e',['Train Surfer','Сёрфер по поездам','Tren Sörfçüsü'],'roofr',20,{g:30,fx:'ic'}),
 A('z7','e',['Moscow Tour','Тур по Москве','Moskova Turu'],'zones',7,{g:40,fx:'rb'}),
 A('dg1k','e',['Untouchable','Неприкасаемый','Dokunulmaz'],'dodge',1000,{g:35}),
 A('st5','e',['Marathon Week','Марафонская неделя','Maraton Haftası'],'streak',5,{g:40}),
 A('c20k','e',['Rich Courier','Богатый курьер','Zengin Kurye'],'coin',20000,{c:2000,g:25}),
 A('d15k','l',['Red Square Legend','Легенда Красной площади','Kızıl Meydan Efsanesi'],'dist',15000,{g:80,skin:20}),
 A('roof60','l',['Roof Surfer','Король крыш','Çatı Kralı'],'roofr',60,{g:60,skin:21}),
 A('ch6','l',['Parkour Master','Мастер паркура','Parkur Ustası'],'chain',6,{g:60,skin:22}),
 A('mi','l',['Millionaire','Миллионер','Milyoner'],'coin',CFG.millionaire,{c:5000,g:50}),
 A('plat','l',['Platinum Courier','Платиновый курьер','Platin Kurye'],'done',32,{g:100,skin:23})];
const rwText=(a,li)=>{const r=a.rw,p=[];if(r.c)p.push('🪙 '+r.c);if(r.g)p.push('💎 '+r.g);if(r.skin!=null)p.push('🎁 '+SKINS[r.skin].n);if(r.fx)p.push('✨ '+FXN[r.fx][li]);return p.join('  ')};

