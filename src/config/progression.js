const BOOST_PRICES = [100, 350, 800];
const BOOST_INFO = {
  mag: ['Coin magnet', 'Магнит для монет', 'Para mıknatısı'],
  boost: ['Speed boost', 'Ускоритель', 'Hız artışı'],
  shield: ['One-hit shield', 'Щит от одного удара', 'Tek vuruşluk kalkan'],
  dbl: ['Double coins', 'Удвоение монет', 'Çift para']
};

const MISSIONS = [
  {id:'todayRun', title:['Finish a run','Заверши забег','Bir koşu bitir'], target:1, daily:true, value:d=>d.today.runs, coins:75},
  {id:'todayCoins', title:['Collect coins','Собери монеты','Para topla'], target:40, daily:true, value:d=>d.today.coins, gems:2},
  {id:'todayJump', title:['Jump','Прыгай','Zıpla'], target:15, daily:true, value:d=>d.today.jumps, coins:120},
  {id:'tour', title:['Discover landmarks','Открывай места','Yerleri keşfet'], target:7, value:d=>d.places.length, gems:15},
  {id:'expert', title:['Solve the quizzes','Ответь на вопросы','Soruları yanıtla'], target:7, value:d=>d.solved.length, coins:500},
  {id:'courier', title:['Total distance, m','Общая дистанция, м','Toplam mesafe, m'], target:20000, value:d=>Math.floor(d.st.dist), gems:30}
];

// Each box is earned once, with its exact contents visible before opening.
const GIFTS = [
  {id:'starter', title:['Starter box','Стартовый бокс','Başlangıç kutusu'], target:1, value:d=>d.runs, skin:1, refund:100},
  {id:'visitor', title:['Museum box','Музейный бокс','Müze kutusu'], target:3, value:d=>d.solved.length, skin:5, refund:400},
  {id:'local', title:['City box','Городской бокс','Şehir kutusu'], target:7, value:d=>d.places.length, skin:12, refund:700},
  {id:'marathon', title:['Marathon box','Марафонский бокс','Maraton kutusu'], target:50000, value:d=>Math.floor(d.st.dist), skin:16, refund:1500}
];
