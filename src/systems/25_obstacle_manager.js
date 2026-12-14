const ObstacleManager={act:[],pool:{},nextZ:-45,
 init(){Rails.init();for(const k in OBSTACLES){const o=OBSTACLES[k];this.pool[k]=[];for(let i=0;i<o.n;i++){const g=o.b();g.visible=false;scene.add(g);this.pool[k].push(g)}}},
 spawn(k,x,z,mv){const g=this.pool[k].pop();if(!g)return;const u=g.userData;if(u.paint){const c=u.cols[RI(0,u.cols.length-1)];u.paint[0].color.setHex(c)}
  if(k==='train'){
    Rails.lay(x,z,mv);
    u.signal.part.geometry=mv?u.signal.moving:u.signal.normal;
    if(mv)u.paint[0].color.setHex(0xf45524);
  }
  g.position.set(x,0,z);g.visible=true;this.act.push({g,k,x,z,mv,d:OB[k]})},
 release(i){const o=this.act[i];o.g.visible=false;this.pool[o.k].push(o.g);this.act.splice(i,1)},
 kill(o){const i=this.act.indexOf(o);if(i>=0)this.release(i)},
 reset(){Rails.reset();while(this.act.length)this.release(this.act.length-1);this.nextZ=-45},
 row(){const d=Game.dist,f=this.nextZ,q=zoneAt(Math.max(0,d-f)),sh=[-1,0,1].sort(()=>Math.random()-.5),used=new Set(),
   c={f,sh,sp:14+Game.speed*.5,
    speed:Game.speed,
    put:(k,l,zf,mv)=>{const L=OB[k].len;this.spawn(k,k=='gate'?0:l*LANE,zf-L/2,mv);if(k=='gate')[-1,0,1].forEach(x=>used.add(x));else used.add(l);return zf-L},
    coin:(l,y,z,n,st)=>{for(let i=0;i<n;i++)CoinManager.spawn(l*LANE,y,z-i*st)},
    top:(l,t,z,n,st,force)=>{if(force||Math.random()<.55)for(let i=0;i<n;i++)CoinManager.spawn(l*LANE,t+.9,z+(i-(n-1)/2)*st)},
    arc:(l,z)=>{for(let i=0;i<7;i++)CoinManager.spawn(l*LANE,.7+1.7*Math.sin(Math.PI*i/6),z+(i-3)*1.3)}},
   cand=PATTERNS.filter(p=>d>=p.min&&(!p.z||p.z.includes(q.zi))),tw=cand.reduce((a,p)=>a+p.w,0);let r=Math.random()*tw,p=cand[0];for(const x of cand){r-=x.w;if(r<=0){p=x;break}}
  const len=p.make(c)||p.len,clr=16+Game.speed*.45+(p.mv?12:0);this.nextZ=f-len-clr;const free=[-1,0,1].filter(l=>!used.has(l));
  if(p.nx!==undefined?false:free.length){if(Math.random()<.15)BonusManager.spawn(RI(0,3),free[free.length-1]*LANE,f-len-clr*.5);else if(Math.random()<.65)c.coin(free[0],.9,f-len-5,5,2)}},
 floor(x,z,py,ny,vy){let best=null;for(const o of this.act){const d=o.d;if(!d.solid)continue;const pz=o.pz===undefined?o.z:o.pz;if(Math.abs(o.x-x)>=d.hw+.1||(Math.abs(o.z-z)>=d.len/2+.1&&Math.abs(pz-z)>=d.len/2+.1))continue;const t=d.y1;if(py>=t-.5&&ny<=t+.0001&&vy<=4&&(!best||t>best.top))best={top:t,o}}return best},
 update(dt,mv){this.nextZ+=mv;if(Game.state=='play')while(this.nextZ>-170)this.row();
  Rails.update(mv);
  for(let i=this.act.length-1;i>=0;i--){const o=this.act[i];o.pz=o.z;o.z+=mv;o.mvOn=!!(o.mv&&o.z>-75&&Game.state=='play');if(o.mvOn)o.z+=9*dt;if(!o.pass&&o.z-o.d.len/2>1.5&&Game.state=='play'){o.pass=1;Bus.emit('dodge',o)}o.g.position.z=o.z;
   if(o.g.userData.blink)o.g.userData.blink.visible=Math.sin(performance.now()/120)>0;if(o.z>14)this.release(i)}}};

