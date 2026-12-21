// Three original painted souvenirs on a stepped wooden display.
(() => {
  const {PI}=Math;
  const {monument,drum,facade}=SquareArchitecture;
  const gold=0xf7bb58,red=0x9e2933,wood=0x753736,teal=0x155465;
  const dolls=[
    [0,-.54,1,0,'#ce1a38','#851337','#562638','#ae4b21'],
    [-3.61,.36,.72,.16,'#195cae','#172c66','#3a1e2d','#783322'],
    [3.36,.64,.56,-.17,'#07867e','#074655','#8b3818','#e99127']
  ];
  const profile=[[.001,0],[1.34,0],[1.4,.065],[1.4,.17],[1.6,.39],
    [1.79,.73],[1.91,1.12],[1.96,1.52],[1.94,1.9],[1.87,2.24],
    [1.85,2.31],[1.805,2.329],[1.839,2.355],[1.73,2.67],[1.54,3.01],
    [1.29,3.37],[1.18,3.59],[1.17,3.72],[1.263,4.04],[1.299,4.41],
    [1.27,4.76],[1.17,5.11],[1.01,5.4],[.79,5.63],[.52,5.81],[.26,5.91],[.001,5.941]];
  // Place the texture seam at the back. Map by height rather than ring
  // number so a narrow groove in the wood doesn't stretch the illustration.
  const shape=new THREE.LatheGeometry(V2(profile),44,-PI);
  const {uv,position}=shape.attributes;
  for(let i=0;i<uv.count;i++)uv.setY(i,position.getY(i)/5.941);

  function paint(c,index){
    const [,,,,scarf,deep,hair,lock]=dolls[index];
    const ink='#361831',ivory='#fff0cc',yellow='#ffc34b',ruby='#dc2345',petal='#ff7860';
    function oval(color,x,y,rx,ry=rx,angle=0){
      c.fillStyle=color;
      c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*PI);c.fill();
    }
    function stroke(color,width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
    function fill(color){c.fillStyle=color;c.fill();}
    function pair(fn){
      for(const s of [1,-1]){c.save();c.scale(s,1);fn();c.restore();}
    }
    function flower(x,y,r,a,b){
      c.save();c.translate(x,y);c.scale(r/30,r/30);
      for(let i=0;i<8;i++){
        c.rotate(PI/4);
        oval(a,0,-17,9,14);oval(b,0,-14,5,10);
        oval(ivory,0,-23,1.8);
      }
      oval(ink,0,0,9);oval(yellow,0,0,6);
      c.restore();
    }
    c.lineJoin=c.lineCap='round';
    c.fillStyle=scarf;c.fillRect(0,0,1024,768);
    c.translate(512,0);
    // Border and scattered gold sprigs on the back of the kerchief.
    for(let i=-8;i<8;i++){
      const x=i*64+32;
      oval(yellow,x,33,4);
      for(let j=0;j<5;j++){
        const y=85+j*63,u=x+(j%2?22:0);
        if(Math.abs(u)<180)continue;
        oval(deep,u,y,12,17,.61);
        oval(yellow,u,y,4,9,.61);oval(ivory,u+9,y+12,3);
      }
    }
    c.fillStyle=deep;c.fillRect(-512,362,1024,406);
    for(let i=-8;i<8;i++){
      const x=i*64+32;
      oval(yellow,x,362,32,24);oval(scarf,x,358,32,22);
      oval(ivory,x,365,5);
      for(const y of [422,551,678])flower(x,y,22,scarf,yellow);
      for(const y of [487,614])oval(yellow,x,y,5,15,.55);
    }
    // Apron, paired branches and the rosette on the front.
    c.beginPath();c.moveTo(0,316);
    c.bezierCurveTo(135,316,192,508,202,704);
    c.quadraticCurveTo(0,756,-202,704);
    c.bezierCurveTo(-192,508,-135,316,0,316);c.closePath();
    fill(ivory);stroke(yellow,13);stroke(ink,3);
    pair(()=>{
      c.beginPath();c.moveTo(0,676);
      c.quadraticCurveTo(143,585,96,455);stroke('#104e52',7);
      for(const [x,y,t] of [[49,614,-.23],[96,623,.88],[132,578,.76],[75,481,-.71],[114,502,.27],[45,465,-.12]]){
        oval('#096054',x,y,14,36,t);
        oval('#4aa56d',x+2,y-5,7,23,t);
      }
      flower(108,544,31,'#147895','#69c5b5');
      flower(73,667,25,scarf,yellow);
      for(let k=0;k<8;k++)oval(deep,146+4*k,533+k*22,3.8);
    });
    flower(0,548,76,index===0?ruby:scarf,index===0?petal:'#5fc5bd');
    flower(0,548,41,deep,yellow);
    flower(0,655,28,ruby,petal);
    for(const [y,h,a] of [[464,4,deep],[715,6,yellow],[726,6,ivory],[742,16,scarf],[758,10,ink]]){
      c.fillStyle=a;c.fillRect(-512,y,1024,h);
    }
    // A folded bow below the chin.
    pair(()=>{
      c.beginPath();c.moveTo(0,335);
      c.quadraticCurveTo(36,317,120,353);c.lineTo(91,375);c.lineTo(102,407);
      c.quadraticCurveTo(41,403,0,353);c.closePath();
      fill(scarf);stroke(deep,7);stroke(yellow,3);
      c.beginPath();c.moveTo(19,350);
      c.quadraticCurveTo(48,350,76,372);stroke(yellow,5);
    });
    oval(deep,0,347,32,27);oval(yellow,0,344,22,21);oval(ruby,0,343,14,14);
    // The face occupies the front third of the turned head.
    oval(deep,0,193,180,139);
    oval(yellow,0,188,172,137);
    oval(ivory,0,189,161,129);
    oval(hair,0,189,151,122);
    oval('#ffd4a4',0,207,142,104);
    pair(()=>{
      c.beginPath();c.moveTo(-3,85);
      c.quadraticCurveTo(34,63,94,105);
      c.quadraticCurveTo(151,125,141,208);
      c.quadraticCurveTo(115,165,75,156);
      c.quadraticCurveTo(33,148,0,121);c.closePath();fill(hair);
      c.beginPath();c.moveTo(9,103);
      c.quadraticCurveTo(61,151,101,144);stroke(lock,11);
      c.beginPath();c.moveTo(27,96);
      c.quadraticCurveTo(55,113,83,117);stroke(yellow,4);
      c.beginPath();c.moveTo(34,175);
      c.quadraticCurveTo(58,158,86,172);stroke(hair,7);
      oval('#ff9875',94,241,31,19,-.2);oval('#fc7159',95,241,23,13,-.2);
      c.beginPath();c.moveTo(38,206);
      c.quadraticCurveTo(59,182,84,203);c.lineTo(94,195);stroke(ink,6);
      c.beginPath();c.moveTo(77,198);c.lineTo(84,186);stroke(ink,4);
      if(index!==2){
        oval(ink,61,208,16,20);oval('#974124',61,214,9,10);
        oval(ink,61,206,10,13);oval('white',55,199,5);oval(ivory,67,214,2.5);
      }
      for(let i=0;i<3;i++)oval(ivory,83+10*i,238-i*2,2.5);
    });
    c.beginPath();c.moveTo(-6,224);
    c.quadraticCurveTo(-14,235,5,234);stroke('#e58959',4);
    c.beginPath();c.moveTo(-28,255);
    c.quadraticCurveTo(-10,249,0,255);
    c.quadraticCurveTo(9,249,28,255);
    c.quadraticCurveTo(0,285,-28,255);c.closePath();fill('#bb1434');
    c.beginPath();c.moveTo(-8,264);c.lineTo(6,264);stroke('#ec7373',4);
    flower(0,44,17,ivory,yellow);
  }

  let paints;
  function assemble(group){
    if(!paints)paints=dolls.map((_,i)=>{
      const ratio=i===0?1:.5;
      const map=ctex(1024*ratio,768*ratio,c=>{
        c.scale(ratio,ratio);
        paint(c,i);
      });
      return M(0xffffff,{map,roughness:.43,metalness:0,emissiveMap:map,emissive:0x383838});
    });
    dolls.forEach(([x,z,k,angle],i)=>{
      const doll=mesh(shape,paints[i],group,x,.74,z,k,k,k,false);
      doll.name='matryoshka-'+i;
      doll.rotation.y=angle;
    });
  }
  function stand(b){
    for(const [x,z,k] of dolls){
      const r=2.04*k;
      drum(b,x,z,32,[[0,r],[.12,r,wood],[.19,r*.98,gold],[.25,r*.89,teal],
        [.53,r*.89,teal],[.59,r*.97,gold],[.68,r*.97,red],[.74,r*.93,gold]]);
    }
  }
  function trim(b){
    for(const [x,z,k] of dolls)for(let i=0;i<32;i++){
      const f=facade(b,i*PI/16,1.81*k,x,z);
      f.face(gold,[[0,.27],[.11*k,.392],[0,.51],[-.11*k,.392]],.005);
    }
  }
  LM.matry=monument(stand,trim,assemble);
})();
