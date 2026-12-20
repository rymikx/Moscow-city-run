// Arbat streetscape. The painted wall is an original composition. It
// never samples the route RNG, loads a photo, or needs a downloaded font.
(() => {
  const {monument,facade,drum,sculpture}=SquareArchitecture;
  const {PI,sin,cos}=Math,turn=2*PI;
  const granite=0x754e50,rose=0xad7870,buff=0xd6ac91,cream=0xffe6bd,
    iron=0x292a3c,black=0x201e2e,brass=0xb46a1d,gold=0xf4ad2a,
    bright=0xffdf7c,copper=0x834326,teal=0x23626b,green=0x387c64;

  function mural(c,w,h){
    const ink='#141527',paper='#ffeaca',coral='#f64d36',amber='#ffba36',
      blue='#34649c',aqua='#37d2c0',lilac='#9867c7';
    let seed=4147;
    const random=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
    function path(points){
      c.beginPath();
      for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    }
    function fill(color,...p){path(p);c.closePath();c.fillStyle=color;c.fill();}
    function line(color,width,...p){
      path(p);c.strokeStyle=color;c.lineWidth=width;c.stroke();
    }
    function spot(color,x,y,r){
      c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,turn);c.fill();
    }
    function star(x,y,r,color){
      const p=[];
      for(let i=0;i<10;i++){
        const a=i*PI/5-.17,l=i%2?r*.41:r;
        p.push(x+sin(a)*l,y-cos(a)*l);
      }
      fill(color,...p);
    }
    function spray(x,y,r,color,count){
      for(let i=0;i<count;i++){
        const a=random()*turn,l=random()*r;
        spot(color,x+cos(a)*l,y+sin(a)*l,.4+random()*2.9);
      }
    }

    c.fillStyle=ink;c.fillRect(0,0,w,h);
    for(let i=0;i<44;i++){
      const x=random()*w,y=random()*h;
      const color=['#202943','#34294c','#173952','#3c2945'][i%4];
      fill(color,x-270,y+90,x+260,y-95,x+110,y+8,x-220,y+138);
    }
    for(const [x,y,t] of [[85,184,aqua],[354,437,coral],[739,79,amber],
      [908,441,lilac],[1360,371,aqua],[1510,90,coral]]){
      for(let k=0;k<8;k++){
        const dx=random()*260-130,dy=random()*150-75;
        line(t,random()*14+2,x+dx-85,y+dy+36,x+dx+95,y+dy-44);
        if(k%2===0)line(t,3,x+dx,y+dy,x+dx,y+dy+random()*128);
      }
      spray(x,y,156,t,144);
    }
    // A solid-body guitar leans into the left edge of the painted sun.
    c.save();c.translate(152,381);c.rotate(.53);
    fill(coral,-54,-134,-33,-84,6,-65,56,-97,69,-78,46,-7,91,36,82,103,
      34,126,-35,129,-91,92,-94,44,-56,-16,-72,-74);
    fill(amber,-72,5,-46,42,-55,86,-6,111,-54,108,-82,76);
    fill(paper,-31,-63,-4,-57,37,-72,20,-21,49,11,27,73,-25,59);
    line(amber,34,0,-353,0,-31);
    line(ink,25,0,-353,0,21);
    for(let j=0;j<15;j++)line(paper,2,-13,-315+j*17,13,-315+j*17);
    fill(coral,-16,-314,-28,-390,16,-413,14,-314);
    for(let j=0;j<5;j++)spot(paper,-22,-337-j*12,5);
    for(const y of [-7,19,51])line(ink,13,-26,y,25,y);
    for(let j=-1;j<=1;j++)line(paper,1.3,6*j,-373,6*j,55);
    c.restore();
    spot(amber,495,267,246);spot(coral,495,267,230);
    for(let j=0;j<6;j++)line('#ff8150',6,280,275+23*j,707,275+23*j);
    star(105,96,59,amber);star(319,91,26,paper);star(719,159,43,aqua);

    // High-contrast stencil painted in layers, with a folded jacket collar.
    fill(aqua,142,576,237,480,361,415,385,357,321,389,351,306,321,279,
      309,214,278,250,316,132,364,82,437,59,488,12,522,35,593,39,
      679,134,666,183,711,262,669,242,683,348,639,398,623,451,811,576);
    fill(ink,183,576,241,494,385,415,419,359,375,374,389,324,337,358,
      362,305,328,282,318,209,303,223,337,139,375,112,348,99,445,74,
      483,34,509,65,568,48,607,84,647,97,621,107,667,146,651,171,
      694,237,653,210,678,306,639,282,658,367,605,357,628,414,601,451,776,576);
    fill('#bc6450',423,251,464,187,571,178,613,228,610,276,639,315,
      612,331,595,389,543,432,526,473,432,413,455,347,412,310);
    fill(paper,489,235,518,173,584,197,612,244,603,281,627,313,588,316,
      579,340,603,359,589,384,549,414,499,381,481,328,511,276);
    fill(ink,396,239,421,196,476,124,588,132,629,209,578,186,563,221,
      545,185,532,239,520,219,480,267,461,258,460,326,427,269,399,287);
    fill(ink,491,261,535,246,568,264,537,259,506,270);
    fill(ink,517,276,559,270,542,283,530,283);
    fill(ink,582,257,610,250,602,268,588,273);
    fill(ink,571,268,580,314,604,320,565,327,552,318,570,313);
    fill(ink,533,350,568,342,599,347,574,353,558,351);
    line('#974836',5,552,364,583,361);
    fill(ink,453,302,497,370,532,413,562,412,525,449,463,387,425,351);
    line(paper,7,445,273,428,254,419,275,441,302);
    fill(paper,356,447,401,398,459,469,504,522,408,472,357,511);
    fill(blue,275,524,361,476,305,545,410,514,381,576,221,576);
    fill(coral,547,470,599,439,564,547,696,576,482,576);
    fill(ink,603,479,729,576,568,576);
    line(paper,8,601,486,650,543,604,526,628,576);
    for(const p of [[356,188,403,132,470,109],[405,115,473,83,516,92],
      [391,228,452,169,420,211],[550,80,608,119,632,157],[357,265,388,307,374,319]])
      line(blue,8,...p);

    // Brush lettering. Each stroke has a dry edge, a dark keyline and
    // short paint runs. No lyrics or copied tags are part of the design.
    const strokes=[
      [0,0,-9,151,121,151],[112,-4,105,159],[120,146,116,194],
      [186,4,162,28,149,134,174,157,241,144,272,26,252,2,193,2],
      [328,1,307,154,431,1,414,150],[353,-49,367,-26,401,-28,418,-53],
      [12,242,58,306,-14,392],[85,234,61,392],[161,235,76,308,139,390],
      [203,241,181,390,309,238,286,385],
      [357,389,375,238,460,239,469,270,437,307,368,312],
      [444,307,475,333,451,380,358,389]
    ];
    c.save();c.translate(842,135);c.transform(1.19,-.137,-.074,.96,0,0);
    c.lineJoin='bevel';c.lineCap='square';
    for(const [width,col,dx,dy] of [[54,coral,8,10],[51,ink,0,0],[32,paper,0,0]]){
      c.save();c.translate(dx,dy);
      for(const p of strokes)line(col,width,...p);
      c.restore();
    }
    for(const p of strokes){
      line(amber,3,p[0]-19,p[1],p[2]-14,p[3]);
      line(paper,2,p[0]+20,p[1]+4,p[2]+16,p[3]+3);
    }
    line(coral,14,-21,440,230,426,504,438);
    line(amber,5,111,454,465,442);
    c.restore();
    star(1449,227,42,amber);star(803,317,31,paper);star(1305,536,24,aqua);
    // Brick courses and worn flecks break up the flat ink at close range.
    c.globalAlpha=.19;
    for(let y=0;y<h;y+=32){
      c.fillStyle='#080916';c.fillRect(0,y,w,2);
      for(let x=y%64?0:52;x<w;x+=104)c.fillRect(x,y,2,32);
    }
    for(let i=0;i<14600;i++){
      c.fillStyle=i%3?ink:paper;
      c.fillRect(w*random(),h*random(),random()*5,random()*3);
    }
    c.globalAlpha=1;
  }

  const canvasPlane=new THREE.PlaneGeometry(19.2,7.2);
  let paint;
  function wall(b){
    b.trim(granite,0,4.14,0,20.64,8.28,1.04);
    b.trim(iron,0,4.13,.53,19.52,7.49,.12);
    for(const s of [-1,1]){
      const x=s*10.06;
      b.trim(rose,x,4.13,0,.76,8.26,1.36);
      b.trim(buff,x,8.27,0,1.02,.36,1.69);
      b.trim(iron,x,8.51,0,1.18,.16,1.82);
    }
    b.trim(buff,0,8.09,0,19.67,.31,1.41);
    b.trim(iron,0,8.284,0,19.67,.142,1.53);
    b.trim(granite,0,.142,.25,21.21,.284,2.38);
    b.trim(rose,0,.394,.153,20.94,.229,1.96);
    for(const s of [-1,1]){
      // Low memorial lights on the ledge, below the painted lettering.
      for(let j=0;j<5;j++){
        const x=s*(3.25+j*.46),h=.77+.114*(j%3);
        drum(b,x,.91,8,[[.5,.161],[.57,.161,brass],[h,.136,j%2?0xa82b32:cream]]);
        const flame=facade(b,0,.93,x);
        flame.face('light',[[-.073,h+.1],[0,h-.01],[.074,h+.076],[.037,h+.284]],0,0xffc64a);
      }
    }
  }

  function wallDetails(b){
    for(const s of [-1,1]){
      const x=s*10.06,f=facade(b,0,.682,x);
      for(let i=0;i<19;i++){
        f.strip(granite,0,.675+.4*i,.752,.031,.013);
        f.strip(granite,s*(i%2?.13:-.13),.675+.4*i,.034,.4,.014);
      }
      const flowers=sculpture(b,s*7.32,.514,.9,0,6);
      for(let j=-3;j<=3;j++){
        const v=1.46-.172*Math.abs(j),u=j*.264,z=(j%3)*.06;
        flowers(green,[[0,0,.036],[u*.45,.67,.04],[u,v,.031]],z);
        flowers(j%2?0xc52243:0xee4543,[[u,v-.11,.113],[u,v+.061,.196],[u,v+.19,.148],[u,v+.228,.021]],z);
        flowers(teal,[[u*.48,.6,.046],[u*.49+.11,.86,.097],[u*.63+.28,1.07,.009]],z);
      }
      drum(b,s*7.32,.91,10,[[.505,.24],[.61,.3,iron],[1.09,.194,teal],[1.13,.244,brass]]);
    }
  }
  LM.tsoi=monument(wall,wallDetails,g=>{
    if(!paint)paint=new THREE.MeshBasicMaterial({map:ctex(1536,576,mural)});
    const art=new THREE.Mesh(canvasPlane,paint);
    art.name='arbat-mural';
    art.position.set(0,4.149,.613);
    g.add(art);
  });

  const waterY=1.04,count=12,source=4.37,landing=2.76;
  const enamel=0x982743,velvet=0x571d38;
  function turandot(b){
    // A seated figure in a long, folded robe. Open sides keep the fan
    // and gold silhouette visible from the street and the collection.
    b.trim(copper,0,4.52,-.25,2.52,1.08,1.94,.26);
    b.trim(enamel,0,5.067,-.21,2.67,.26,2.13,.19);
    b.trim(brass,0,6.1,-.988,2.42,3.54,.4,.19);
    b.trim(velvet,0,6.28,-.746,2.09,3.01,.14,.08);
    for(const s of [-1,1]){
      const x=s*1.14;
      drum(b,x,.472,8,[[4.49,.132],[5.52,.124,brass],[5.72,.192,gold],[5.88,.059,bright]]);
      b.trim(brass,x,5.61,-.14,.244,.21,1.68);
      drum(b,x,-.933,8,[[5.43,.124],[7.92,.109,gold],[8.143,.182,bright],[8.41,.03,brass]]);
    }
    const body=sculpture(b,0,4.06,0,0,12);
    body(gold,[[-.31,.064,.911,.41],[-.27,.35,.786,.394],[-.114,1.114,.645,.371],
      [0,1.45,.58,.316]],1.139);
    body(gold,[[0,1.068,.625,.628],[0,1.509,.591,.67],[.051,1.92,.372,.38],
      [.063,2.453,.531,.396],[.094,2.637,.643,.314],[.119,2.771,.283,.264]],.077);
    // Draped knees meet the seated torso.
    const lap=sculpture(b,0,4.06,0,-PI/2,10);
    lap(gold,[[.16,1.306,.328,.6],[.782,1.287,.325,.61],[1.24,1.19,.347,.56]]);
    for(let i=-3;i<=3;i++){
      const x=i*.193;
      body(i%2?brass:bright,[[x*1.39-.31,.078,.084],[x*1.27-.271,.42,.072],
        [x-.114,1.12,.06],[x-.048,1.366,.013]],1.497-x*x*.43);
    }
    body(brass,[[.047,1.834,.409,.428],[.052,2.009,.423,.421]],.077);
    body(bright,[[.086,2.761,.19],[.124,3.153,.161]],.109);
    body(copper,[[.122,2.969,.16],[.134,3.359,.424,.419],
      [.14,3.667,.375,.362],[.144,3.828,.16]],.046);
    body(bright,[[.152,2.989,.091],[.134,3.125,.248,.251],
      [.14,3.39,.327,.321],[.126,3.644,.272,.261]],.21);
    for(const s of [-1,1]){
      const x=.13+s*.346;
      body(brass,[[x,3.43,.058],[x+s*.112,3.699,.196],[x+s*.089,3.86,.112],[x,3.95,.002]],.028);
      body(bright,[[x,3.061,.012],[x,3.181,.061],[x,3.357,.019]],.28);
    }
    drum(b,.143,.05,12,[[7.718,.44],[7.848,.418,gold],[7.945,.341,enamel],
      [8.102,.475,bright],[8.337,.166,brass],[8.544,.039,gold]]);
    body(gold,[[-.393,2.563,.259],[-.756,2.314,.242],[-.931,1.71,.26],
      [-1.167,1.165,.284],[-1.21,.831,.027]],.194);
    body(bright,[[-.91,1.788,.116],[-1.089,1.653,.116],[-1.184,1.492,.071]],.485);
    body(gold,[[.544,2.581,.184],[.794,2.257,.31],[1.09,1.713,.364],[1.241,1.012,.003]],.23);
    body(bright,[[1.024,1.92,.117],[.977,2.229,.128],[.854,2.494,.084]],.56);
    const fan=facade(b,0,.686,.851);
    const point=(i,r)=>[r*cos(.08+i*.165),6.518+r*sin(.08+i*.165)];
    for(let j=0;j<12;j++){
      fan.face(j%2?gold:bright,[[0,6.518],point(j,.916),point(j+1,.916)],.004);
      fan.face(enamel,[point(j,.778),point(j,.844),point(j+1,.844),point(j+1,.778)],.016);
    }
  }

  function canopy(b){
    for(const s of [-1,1]){
      for(const z of [-1.18,1.18]){
        drum(b,1.927*s,z,8,[[3.969,.143],[4.218,.17,brass],[4.396,.105,bright],
          [8.814,.094,gold,copper],[8.977,.169,bright],[9.149,.199,brass]]);
      }
    }
    // Shallow bell with a scalloped edge and a double-sided lining.
    const n=16;
    const point=(a,r,y)=>[sin(a)*r,y,cos(a)*r];
    for(let i=0;i<n;i++){
      const a=i*turn/n,t=(i+1)*turn/n,m=(a+t)/2;
      const normal=[sin(m),0,cos(m)];
      const l=point(a,2.683,9.17),r=point(t,2.683,9.17),tip=point(m,2.581,8.739);
      b.panel(i%2?brass:gold,[l,r,tip],normal);
      b.panel(velvet,[l,r,tip],normal.map(v=>-v));
      b.panel(enamel,[l,r,[0,9.17,0]],[0,-1,0]);
      const [x,,z]=tip;
      drum(b,x,z,6,[[8.398,.034],[8.518,.088,bright],[8.739,.027,gold]]);
    }
    drum(b,0,0,n,[[9.16,2.733],[9.294,2.749,bright],[9.394,2.589,brass],
      [9.56,2.176,enamel,bright],[9.872,1.594,enamel,gold],[10.297,1.021,velvet,gold],
      [10.77,.547,enamel,gold],[10.86,.619,gold],[11.03,.319,bright],
      [11.252,.206,copper],[11.443,.278,gold],[11.666,.126,bright],[12.094,.019,gold]]);
  }

  function fountain(b){
    drum(b,0,0,40,[[0,5.342],[.178,5.342,granite],[.271,5.203,rose],
      [.271,5.027,buff],[.541,4.996,granite],[.763,5.126,rose],
      [1.052,5.123,granite],[1.12,5.163,brass],[1.239,5.176,buff],
      [1.292,5.077,cream],[1.292,4.762,buff],[waterY,4.703,rose],
      [waterY,4.221,0x227e94],[waterY,3.682,0x259eb1],
      [waterY,2.53,0x2ba6b7],[waterY,1.94,0x15657e]]);
    drum(b,0,0,20,[[waterY,2.022],[1.263,2.076,granite],
      [1.467,1.673,rose],[1.581,1.803,buff],[1.767,1.753,brass],
      [2.019,1.279,copper],[2.422,1.177,granite],[3.282,1.443,rose,gold],
      [3.51,1.942,brass],[3.628,2.119,bright],[3.744,2.274,copper],
      [3.921,2.447,granite],[4.045,2.442,gold],[4.067,2.188,brass]]);
    for(let i=0;i<count;i++){
      const a=i*turn/count;
      drum(b,source*sin(a),source*cos(a),8,[[waterY,.152],[1.12,.132,copper],[1.18,.117,gold]]);
    }
    turandot(b);
    canopy(b);
  }

  function embellish(b){
    for(let i=0;i<20;i++){
      const f=facade(b,i*turn/20,5.083);
      f.face(bright,[[0,.61],[.241,.862],[0,1.058],[-.241,.862]],.068);
      f.face(teal,[[0,.72],[.116,.853],[0,.993],[-.116,.853]],.085);
    }
    const face=facade(b,0,.527,.134);
    for(const s of [-1,1])face.strip(copper,.12*s,7.435,.109,.032,.009);
    face.strip(enamel,0,7.27,.102,.034,-.045);
    for(let i=0;i<56;i++){
      const a=i*turn/56,r=3.401+sin(i*1.437)*.83;
      const pt=(x,z)=>[x*cos(a)+z*sin(a),waterY+.011,-x*sin(a)+z*cos(a)];
      b.panel(i%2?0xa9ffff:0x47cbd6,[pt(-.26,r),pt(0,r-.049),pt(.33,r),pt(0,r+.056)],[0,1,0]);
    }
  }

  LM.turandot=monument(fountain,embellish,FountainWater({count,source,landing,waterY,high:2.41,low:1.23}));
})();
