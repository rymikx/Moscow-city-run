const OBSTACLES={
 crate:{b:StreetProps.crate,n:6,len:3,y0:0,y1:1.15,hw:.95,solid:1},
 train:{b:Fleet.train,n:9,len:14,y0:0,y1:3.2,hw:.95,solid:1},cont:{b:StreetProps.cont,n:11,len:4.6,y0:0,y1:2.27,hw:.95,solid:1},garage:{b:StreetProps.garage,n:10,len:6,y0:0,y1:2.4,hw:.95,solid:1},
 bus:{b:Fleet.bus,n:6,len:10,y0:0,y1:3,hw:1,solid:1},taxi:{b:Fleet.taxi,n:8,len:4.2,y0:0,y1:1.55,hw:.95,solid:1},stall:{b:StreetProps.stall,n:10,len:2.6,y0:0,y1:1.7,hw:.95,solid:1},truck:{b:Fleet.truck,n:6,len:12,y0:0,y1:2.5,hw:1,solid:1},
 barr:{b:StreetProps.barr,n:14,len:1.2,y0:0,y1:.95,hw:.95},gate:{b:StreetProps.gate,n:4,len:1.2,y0:1.35,y1:3.4,hw:3.7},duck:{b:StreetProps.duck,n:10,len:1.2,y0:1.35,y1:3.4,hw:1}};
const OB=OBSTACLES;

/* ===== \u0420\u0415\u0415\u0421\u0422\u0420 \u041f\u0410\u0422\u0422\u0415\u0420\u041d\u041e\u0412/\u0421\u041e\u0411\u042b\u0422\u0418\u0419: {id,w(\u0432\u0435\u0441),min(\u0441 \u043a\u0430\u043a\u043e\u0439 \u0434\u0438\u0441\u0442\u0430\u043d\u0446\u0438\u0438),z([\u0438\u043d\u0434\u0435\u043a\u0441\u044b \u0440\u0430\u0439\u043e\u043d\u043e\u0432]|null),len,make(c)}.
   c: f(\u043f\u0435\u0440\u0435\u0434\u043d\u044f\u044f \u043a\u0440\u043e\u043c\u043a\u0430 z), sh(\u043f\u0435\u0440\u0435\u043c\u0435\u0448\u0430\u043d\u043d\u044b\u0435 \u043f\u043e\u043b\u043e\u0441\u044b), sp(\u043c\u0438\u043d. \u0438\u043d\u0442\u0435\u0440\u0432\u0430\u043b \u043f\u043e\u0434 \u043f\u0440\u044b\u0436\u043e\u043a), put(k,\u043f\u043e\u043b\u043e\u0441\u0430,z_front,mv)->z_back, coin, top, arc. make \u043c\u043e\u0436\u0435\u0442 \u0432\u0435\u0440\u043d\u0443\u0442\u044c \u0444\u0430\u043a\u0442\u0438\u0447\u0435\u0441\u043a\u0443\u044e \u0434\u043b\u0438\u043d\u0443. ===== */
const PATTERNS=[];const defPat=p=>PATTERNS.push(Object.assign({w:1,min:0,z:null},p));
defPat({id:'barr',w:3,len:1.2,make(c){c.sh.slice(0,RI(1,2)).forEach(l=>c.put('barr',l,c.f));c.arc(c.sh[0],c.f-.6)}});
defPat({id:'barr3',w:2,min:120,len:1.2,make(c){[-1,0,1].forEach(l=>c.put('barr',l,c.f));c.arc(c.sh[0],c.f-.6)}});
defPat({id:'duck',w:2,len:1.2,make(c){c.put('duck',c.sh[0],c.f)}});
defPat({id:'duck2',w:1.5,min:120,len:1.2,make(c){c.put('duck',c.sh[0],c.f);c.put('duck',c.sh[1],c.f)}});
defPat({id:'cont',w:2,len:4.6,make(c){c.put('cont',c.sh[0],c.f);c.top(c.sh[0],2.27,c.f-2.3,3,1.5)}});
defPat({id:'cont2',w:1.5,min:120,len:4.6,make(c){[0,1].forEach(i=>{c.put('cont',c.sh[i],c.f);c.top(c.sh[i],2.27,c.f-2.3,3,1.5)})}});
defPat({id:'train',w:2,len:14,make(c){c.put('train',c.sh[0],c.f);c.top(c.sh[0],3.2,c.f-7,6,1.6)}});
defPat({id:'train2',w:1.5,min:120,len:14,make(c){[0,1].forEach(i=>c.put('train',c.sh[i],c.f))}});
defPat({id:'gate',w:1.2,min:120,len:1.2,make(c){c.put('gate',0,c.f)}});
defPat({id:'mtrain',w:1,min:150,len:14,mv:1,make(c){c.put('train',c.sh[0],c.f,1)}});
defPat({id:'garage',w:2,len:6,make(c){c.put('garage',c.sh[0],c.f);c.top(c.sh[0],2.4,c.f-3,3,1.5)}});
defPat({id:'garage2',w:1,min:120,len:6,make(c){[0,1].forEach(i=>c.put('garage',c.sh[i],c.f))}});
defPat({id:'combo',w:2.2,min:120,len:30,make(c){const l=c.sh[0],g=2.6;let z=c.f;c.top(l,2.27,z-2.3,1,0,1);z=c.put('cont',l,z)-g;c.top(l,2.4,z-3,1,0,1);z=c.put('garage',l,z)-g;c.put('train',l,z);c.coin(l,4.1,z-3,6,1.6)}});
defPat({id:'slalom',w:1.2,min:200,len:40,make(c){let z=c.f;[0,1,-1,0].forEach(l=>{c.put('barr',l,z);c.coin(l,.9,z-3,3,1.6);z-=10})}});
defPat({id:'goldrush',w:.35,min:300,len:18,nx:1,make(c){[-1,0,1].forEach(l=>c.coin(l,.9,c.f,10,1.7))}});
/* --- \u0443\u043d\u0438\u043a\u0430\u043b\u044c\u043d\u044b\u0435 \u0441\u0438\u0442\u0443\u0430\u0446\u0438\u0438 \u043f\u043e \u043b\u043e\u043a\u0430\u0446\u0438\u044f\u043c (z = \u0438\u043d\u0434\u0435\u043a\u0441 \u0440\u0430\u0439\u043e\u043d\u0430) --- */
defPat({id:'tourbus',w:2.6,z:[0],len:16,make(c){c.put('bus',-1,c.f);c.top(-1,3,c.f-5,5,1.6,1);c.put('bus',1,c.f-6);c.top(1,3,c.f-11,5,1.6,1)}});          /* \u041a\u0440\u0430\u0441\u043d\u0430\u044f \u043f\u043b.: \u043a\u043e\u043b\u043e\u043d\u043d\u0430 \u044d\u043a\u0441\u043a\u0443\u0440\u0441\u0438\u043e\u043d\u043d\u044b\u0445 \u0430\u0432\u0442\u043e\u0431\u0443\u0441\u043e\u0432 */
defPat({id:'guard',w:2,z:[0],min:80,len:36,make(c){let z=c.f;for(let i=0;i<3;i++){[-1,0,1].forEach(l=>c.put('barr',l,z));c.arc(c.sh[0],z-.6);z-=Math.max(15,c.sp)}return 36}});   /* \u041f\u043e\u0447\u0451\u0442\u043d\u044b\u0439 \u043a\u0430\u0440\u0430\u0443\u043b: \u0446\u0435\u043f\u043e\u0447\u043a\u0430 \u043f\u0440\u044b\u0436\u043a\u043e\u0432 */
defPat({id:'wave',w:2.4,z:[1,4],len:26,nx:0,make(c){for(let i=0;i<14;i++)CoinManager.spawn(Math.sin(i*.55)*2.2,.9,c.f-i*1.8)}});   /* \u0441\u0430\u0434/\u0410\u0440\u0431\u0430\u0442: \u0432\u043e\u043b\u043d\u0430 \u043c\u043e\u043d\u0435\u0442 \u043f\u043e\u043f\u0435\u0440\u0451\u043a \u0434\u043e\u0440\u043e\u0433\u0438 */
defPat({id:'taxis',w:2.6,z:[2],len:22,make(c){[-1,0,1].forEach((l,i)=>{c.put('taxi',l,c.f-i*9);c.top(l,1.55,c.f-i*9-2.1,2,1.4,1)})}});   /* \u0422\u0435\u0430\u0442\u0440\u0430\u043b\u044c\u043d\u0430\u044f: \u043f\u043e\u0442\u043e\u043a \u0442\u0430\u043a\u0441\u0438 */
defPat({id:'trolley',w:2.6,z:[3],len:25,make(c){const l=c.sh[0];c.put('bus',l,c.f);c.top(l,3,c.f-5,4,1.6,1);c.put('gate',0,c.f-10-c.sp*.6)}});   /* \u0422\u0432\u0435\u0440\u0441\u043a\u0430\u044f: \u0442\u0440\u043e\u043b\u043b\u0435\u0439\u0431\u0443\u0441 + \u043f\u0440\u043e\u0432\u0430 */
defPat({id:'market',w:3,z:[4],len:22,make(c){[[-1,0],[1,6],[0,12],[-1,18]].forEach(([l,d])=>{c.put('stall',l,c.f-d);c.top(l,1.7,c.f-d-1.3,2,1.2,1)})}});   /* \u0410\u0440\u0431\u0430\u0442: \u0443\u043b\u0438\u0447\u043d\u044b\u0439 \u0440\u044b\u043d\u043e\u043a */
defPat({id:'truckchain',w:2.6,z:[5],len:34,make(c){const l=c.sh[0];let z=c.put('truck',l,c.f)-2.6;c.top(l,2.5,c.f-6,3,1.6,1);z=c.put('cont',l,z)-2.6;c.put('truck',l,z);c.coin(l,3.4,z-6,3,1.6)}});   /* \u041d\u0430\u0431\u0435\u0440\u0435\u0436\u043d\u0430\u044f: \u0446\u0435\u043f\u043e\u0447\u043a\u0430 \u0433\u0440\u0443\u0437\u043e\u0432\u0438\u043a\u043e\u0432 */
defPat({id:'tunnel',w:2,z:[5],min:100,len:44,make(c){let z=c.f;for(let i=0;i<3;i++){c.put('gate',0,z);z-=Math.max(16,c.sp*.9)}return 40}});   /* \u043d\u0438\u0437\u043a\u0438\u0435 \u0430\u0440\u043a\u0438 \u043c\u043e\u0441\u0442\u043e\u0432 */
defPat({id:'skybridge',w:2.8,z:[6],len:31,make(c){const l=c.sh[0];let z=c.put('garage',l,c.f)-2.6;z=c.put('train',l,z)-2.6;c.put('garage',l,z);c.coin(l,4.1,c.f-9,6,1.6)}});   /* \u0421\u0438\u0442\u0438: \u0432\u044b\u0441\u043e\u0442\u043d\u044b\u0439 \u043f\u0430\u0440\u043a\u0443\u0440 */
defPat({id:'cranes',w:2,z:[6],min:100,len:30,make(c){c.put('duck',-1,c.f);c.put('duck',1,c.f-c.sp*.7);c.put('gate',0,c.f-c.sp*1.4);return c.sp*1.4+2}});   /* \u0421\u0438\u0442\u0438: \u0441\u0442\u0440\u043e\u0439\u043a\u0430, \u043a\u0440\u0430\u043d\u044b */
defPat({id:'secretroof',w:.5,min:250,len:30,nx:1,make(c){const l=c.sh[0];let z=c.f;z=c.put('cont',l,z)-2.6;z=c.put('garage',l,z)-2.6;c.put('train',l,z);for(let i=0;i<3;i++)c.coin(l,4.1+i*.9,z-2,8,1.5)}});   /* \u0440\u0435\u0434\u043a\u0438\u0439 \u0441\u0435\u043a\u0440\u0435\u0442\u043d\u044b\u0439 \u043c\u0430\u0440\u0448\u0440\u0443\u0442 \u043f\u043e \u043a\u0440\u044b\u0448\u0430\u043c */

// Optional lane. Centring landings on the next roof leaves both side lanes clear.
// Use normal speed since boosts can expire mid-row.
defPat({id:'freight',w:1.65,min:90,len:34,make(c){
  const lane=c.sh[0], speed=c.speed;
  const centre=c.f-OB.crate.len/2;
  const garage=centre-speed*.56;
  const train=garage-Math.max(speed*.61,OB.garage.len/2+OB.train.len/2+1);
  c.put('crate',lane,c.f);
  c.put('garage',lane,garage+OB.garage.len/2);
  const end=c.put('train',lane,train+OB.train.len/2);
  c.top(lane,OB.crate.y1,centre,1,1,1);
  c.top(lane,OB.garage.y1,garage,3,1.35,1);
  c.top(lane,OB.train.y1,train,6,1.67,1);
  return c.f-end;
}});
