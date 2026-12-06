/* ================= AUDIO (синтез WebAudio, без внешних файлов — лицензия не нужна) ================= */
const AudioManager={ctx:null,
 init(){if(this.ctx){this.ctx.state=='suspended'&&this.ctx.resume();return}
  try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();this.mg=this.ctx.createGain();this.sg=this.ctx.createGain();this.mg.connect(this.ctx.destination);this.sg.connect(this.ctx.destination);this.vol();this.music()}catch(e){}},
 vol(){if(!this.ctx)return;const d=Save.d,m=d.mute?0:1;this.mg.gain.value=d.mv*.3*m;this.sg.gain.value=d.sv*m},
 tone(f,t,dur,type,g,dest,f2){const c=this.ctx,o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(v);v.connect(dest);o.start(t);o.stop(t+dur+.02)},
 sfx(k){if(!this.ctx)return;const t=this.ctx.currentTime,s=this.sg;
  if(k=='jump')this.tone(300,t,.18,'square',.14,s,750);
  else if(k=='coin'){this.tone(988,t,.07,'square',.1,s);this.tone(1319,t+.06,.13,'square',.1,s)}
  else if(k=='bonus')[523,659,784,1047].forEach((f,i)=>this.tone(f,t+i*.07,.16,'triangle',.22,s));
  else if(k=='hit'){this.tone(160,t,.45,'sawtooth',.3,s,40);this.tone(90,t,.5,'square',.2,s,30)}
  else if(k=='slide')this.tone(500,t,.2,'sawtooth',.05,s,140);
  else this.tone(660,t,.07,'triangle',.12,s)},
 music(){const bass=[55,55,65.4,49],lead=[440,523,659,587,523,659,784,659],st=60/124/2;let i=0,nt=this.ctx.currentTime+.1;
  setInterval(()=>{while(nt<this.ctx.currentTime+.4){const b=(i>>3)%4;this.tone(bass[b]*(i%2?2:1),nt,st*.9,'sawtooth',.22,this.mg);
   if(i%2==0)this.tone(lead[(i>>1)%8]*(b==2?1.12:1),nt,st*1.6,'square',.07,this.mg);nt+=st;i++}},120)}};

