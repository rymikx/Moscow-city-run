const signT=(t,bg)=>ctex(256,64,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 34px Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+2)});
const shopTex=[['КАФЕ','#8a3b2a'],['СУВЕНИРЫ','#2a5a8a'],['КНИГИ','#3a6a3a'],['ЧАЙ','#7a4a1a'],['МУЗЫКА','#5a2a7a']].map(([t,c])=>signT(t,c));
