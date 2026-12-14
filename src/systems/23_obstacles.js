// Road furniture uses the same pooled geometry as vehicles. Arrows mark
// intended movement even if the player cannot distinguish warm and cool hues.
const StreetProps=(()=>{
  const ink=0x17233b, graphite=0x394765, silver=0x96a6b6, cream=0xfff0d8;
  const orange=0xff6a12, lemon=0xffc72b, cyan=0x26e2fa, paint='paint';

  function chevron(m,x,y,z,w,h,up) {
    const sign=up?1:-1;
    for(const s of [-1,1]){
      m.face('light',z,[[x,y],[x+w*s,y-h*sign],[x+w*s,y-.4*h*sign],[x,y+.6*h*sign]],0xfffaf1);
    }
  }

  function stripes(m,x,y,z,w,h,color) {
    const count=Math.floor(w/(h*.98));
    for(let i=0;i<count;i++){
      const left=x-w/2+i*w/count,step=w/count;
      m.face('light',z,[[left,y-h/2],[left+step*.51,y-h/2],
        [left+step,y+h/2],[left+step*.49,y+h/2]],color);
    }
  }

  function barrier(m,d) {
    const w=d.hw, z=d.len/2, h=d.y1;
    for(const s of [-1,1]) {
      const x=s*(w-.17);
      m.trim(ink,x,.055,0,.323,.11,d.len,.058);
      m.trim(orange,x,.145,0,.245,.097,d.len-.266,.037);
      m.trim(graphite,x,.448,0,.131,.69,.147);
      m.trim(ink,x,h-.115,0,.219,.078,.217);
      m.trim('flash',x,h-.043,0,.146,.086,.146);
    }
    m.trim(orange,0,.544,0,2*w,.508,.223,.071);
    m.plate(ink,0,.546,.116,1.81,.366,.04);
    stripes(m,0,.546,.12,1.757,.315,lemon);
    m.plate(ink,0,.562,.125,.675,.578,.092);
    chevron(m,0,.595,.135,.258,.204,true);
    for(const s of [-1,1])m.plate('light',s*.777,.126,z-.038,.177,.045,0,0xff6532);
  }

  function portal(m,d) {
    const w=d.hw, bottom=d.y0, top=d.y1;
    const tracks=w>2?[-LANE,0,LANE]:[0];
    for(const s of [-1,1]){
      const x=s*(w-.135);
      m.trim(ink,x,.079,0,.267,.158,d.len);
      m.trim(graphite,x,top*.49,0,.231,top*.98,.645);
      m.plate(ink,x,1.715,.327,.16,2.994);
      for(let i=0;i<4;i++) m.plate('light',x,.349+i*.245,.335,.109,.077,0,cyan);
    }
    m.trim(ink,0,bottom+.184,0,2*w-.076,.368,.59,.071);
    stripes(m,0,bottom+.172,.301,2*w-.381,.228,cyan);
    m.trim(ink,0,top-.517,0,2*w,1.034,.742,.115);
    m.trim(0x146794,0,top-.164,0,2*w,.192,.801,.092);
    m.plate('light',0,bottom+.354,.302,2*w-.27,.045,0,cyan);
    for(const x of tracks) {
      m.plate(0x135779,x,2.536,.384,1.306,1.554,.121);
      m.plate(ink,x,2.548,.393,1.182,1.35,.094);
      for(const y of [2.242,2.683])chevron(m,x,y,.401,.431,.323,false);
    }
    for(const s of [-1,1])m.plate('light',s*(w-.215),2.886,.39,.148,.531,.04,cyan);
  }

  function container(m,d) {
    const w=d.hw,z=d.len/2,h=d.y1;
    m.trim(paint,0,h/2,0,2*w-.112,h-.12,d.len-.156,.052);
    for(const s of [-1,1]){
      for(let i=0;i<12;i++)
        m.trim(paint,s*(w-.061),h/2,-z+.23+i*.375,.112,h-.18,.142,.03);
      for(const end of [-1,1])
        m.trim(ink,s*(w-.054),h/2,end*(z-.062),.108,h,.124);
      m.plate(ink,s*.409,h/2,z-.074,.767,h-.348,.032);
      m.plate(paint,s*.409,h/2,z-.071,.726,h-.395,.029);
      for(const x of [.163,.637]){
        m.trim(silver,s*x,h/2,z-.048,.036,h-.351,.037);
        for(const y of [.34,h-.34])m.plate(graphite,s*x,y,z-.025,.122,.066);
      }
      for(let i=0;i<3;i++)m.plate(silver,s*.789,.402+i*.731,z-.018,.189,.081);
    }
    for(const y of [.064,h-.064])m.trim(graphite,0,y,0,2*w,.128,d.len);
    m.plate(cream,.406,1.78,z-.038,.342,.221,.018);
    stripes(m,-.397,.549,z-.019,.377,.168,lemon);
    for(let i=0;i<3;i++)m.plate(ink,.406,1.732+i*.053,z-.031,.224,.018);
  }

  function crate(m,d) {
    const w=d.hw,z=d.len/2,h=d.y1, walnut=0x66371f, oak=0xc37a3f;
    m.trim(walnut,0,h/2,0,2*w-.068,h-.148,d.len-.085);
    for(let i=0;i<7;i++){
      const x=(i-3)*.249;
      m.plate(i%2?0xb26836:oak,x,h*.5,z-.038,.234,h-.227);
      m.trim(i%2?0xe9a551:0xe79846,x,h-.041,0,.24,.082,d.len-.236);
    }
    m.trim(0xeda653,0,.067,0,2*w,.134,d.len);
    for(const s of [-1,1]){
      m.trim(0xeda653,0,h-.067,s*(z-.058),2*w,.134,.116);
      m.trim(0xa85c2c,s*(w-.036),h-.075,0,.072,.126,d.len-.236);
    }
    for(const s of [-1,1]){
      const x=s*(w-.173);
      m.trim(ink,x,h*.5,0,.089,h-.002,d.len-.005);
      m.plate(silver,x,.34,z,.117,.127,.018);
      m.face(0xffbf6b,z-.029,[[s*.665,.146],[s*.531,.146],[-s*.665,h-.146],[-s*.531,h-.146]]);
      for(let i=0;i<6;i++)m.side(oak,s*(w-.03),h*.5,(i-2.5)*.49,.47,h-.286);
    }
  }

  function garage(m,d) {
    const w=d.hw,z=d.len/2,h=d.y1;
    m.trim(paint,0,h/2,0,2*w-.054,h,d.len-.12,.071);
    m.trim(ink,0,h-.149,0,2*w,.146,d.len);
    m.trim(silver,0,h-.033,0,2*w,.066,d.len,.034);
    m.plate(ink,0,1.046,z-.046,1.693,2.092,.039);
    for(let i=0;i<14;i++){
      const y=.094+i*.137;
      m.plate(i%2?0xa9bbc8:0xbac7d3,0,y,z-.032,1.545,.134);
      m.plate(cream,0,y+.047,z-.029,1.545,.015);
    }
    for(let i=-1;i<=1;i++) {
      m.plate(ink,i*.476,1.569,z-.024,.374,.219,.049);
      m.plate(0x47839e,i*.476,1.573,z-.017,.327,.161,.036);
    }
    m.plate(ink,0,.378,z-.01,.354,.082,.022);
    m.plate('light',0,2.198,z,.652,.053,0,0xffe6ae);
    for(const s of [-1,1]){
      for(let i=0;i<5;i++){
        const sideZ=-z+.734+1.11*i;
        m.side(ink,s*.932,1.52,sideZ,.869,.568,.035);
        m.side(0x346481,s*.936,1.524,sideZ,.759,.47,.031);
        m.side(0x82acc2,s*.939,1.681,sideZ,.745,.123,.027);
      }
    }
  }

  function stall(m,d) {
    const w=d.hw,z=d.len/2,h=d.y1;
    m.trim(0x784132,0,.427,0,1.719,.854,d.len-.16);
    for(let i=-4;i<=4;i++)m.plate(i%2?0xc47138:0xa3552f,i*.184,.395,z-.056,.172,.745);
    for(const y of [.086,.848])m.trim(0xf4b768,0,y,0,1.812,.078,d.len-.067);
    for(const s of [-1,1])for(const end of [-1,1])
      m.trim(0x573736,s*.823,1.148,end*(z-.111),.065,.843,.065);
    for(let i=0;i<9;i++){
      const width=2*w/9, x=-w+(i+.5)*width, c=i%2?cream:0xc52c46;
      m.trim(c,x,h-.059,0,width,.118,d.len,.014);
      m.plate(c,x,h-.173,z,width,.241,.046);
    }
    for(let i=-1;i<=1;i++){
      const x=i*.529;
      m.trim(0xb76735,x,.946,z-.388,.503,.171,.484);
      for(const s of [-1,1]){
        const fruit=[0xe13639,0xffb019,0x78b93e][i+1];
        m.shell(fruit,[[.997,.059,.923,1.029,.041],[1.098,.114,.866,1.088,.105],
          [1.18,.087,.89,1.061,.077],[1.199,.035,.94,1.01,.028]],x+s*.119,2);
      }
    }
  }

  return {
    crate:StreetMesh(crate),barr:StreetMesh(barrier),gate:StreetMesh(portal),duck:StreetMesh(portal),
    cont:StreetMesh(container,[0xed761d,0x2573c9,0x128787,0xc64835]),
    garage:StreetMesh(garage,[0x576a89,0x288180,0xbb6751,0x3c5fa6]),
    stall:StreetMesh(stall)
  };
})();
