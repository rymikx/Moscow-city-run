const ZONES=[
{n:'\u041a\u0440\u0430\u0441\u043d\u0430\u044f \u043f\u043b\u043e\u0449\u0430\u0434\u044c',len:36,rd:0,gr:0x7d776b,fm:[0],bh:[10,18],nb:3,sd:[1,0],rf:0,tr:0,far:1,ff:0,fh:[24,40],wall:1,wt:0,bill:0,bridge:0,
 secs:[{to:8,fm:[2,0],bh:[12,20],nb:4},{to:26,fm:[0,11],bh:[10,14],nb:2},{to:36,fm:[2,11],bh:[10,18],nb:3,tr:2}],
 lm:[[2,'hist',-18.7],[3,'tower2',13],[6,'kazan',-17],[9,'mauso',9.27],[12,'gum',-19.5,1.82],[14,'tower',13],[17,'senate',25.5],[20,'ivan',23],[24,'tower4',13],[28,'church',-22,1.49,.31],[32,'basil',-22,1.12]]},
{n:'\u041c\u0430\u043d\u0435\u0436\u043d\u0430\u044f \u043f\u043b\u043e\u0449\u0430\u0434\u044c',len:32,rd:0,gr:0x6d7a5a,fm:[1,2],bh:[12,20],nb:3,sd:[1,0],rf:0,tr:3,far:1,ff:1,fh:[26,44],wall:1,wt:0,bill:0,bridge:0,
 secs:[{to:8,fm:[1,8,9],bh:[16,28],nb:4,rd:1,gr:0x66665e},{to:22,fm:[2,11],bh:[10,16],nb:2,rd:3,tr:6,gr:0x5f8a4e,grass:1},{to:32,fm:[2,1,11],bh:[12,20],nb:3,rd:0,tr:3}],
 lm:[[1,'duma',-21,1.56],[4,'hotel',-24,1.56],[8,'obelisk',9.15],[11,'flame',9.15],[14,'tower3',13,.99],[15,'kutafya',9.15],[17,'grotto',9.15],[21,'tower4',13],[25,'manege',-19.5,1.84],[28,'fount',-14.8],[30,'hotel',-24,1.56]]},
{n:'\u0422\u0435\u0430\u0442\u0440\u0430\u043b\u044c\u043d\u0430\u044f \u043f\u043b\u043e\u0449\u0430\u0434\u044c',len:32,rd:1,gr:0x6a665c,fm:[1,2,8],bh:[14,24],nb:4,sd:[1,1],rf:0,tr:2,far:1,ff:1,fh:[26,46],wall:0,wt:0,bill:0,bridge:0,
 secs:[{to:9,fm:[11,1,3],bh:[16,26],nb:5},{to:21,fm:[2,8,3],bh:[14,22],nb:4,tr:3},{to:32,fm:[0,12,2],bh:[10,18],nb:5,rf:1,rd:0}],
 lm:[[1,'lubyanka',-24.8,1.61,.19],[3,'detmir',24.25,1.54,.16],[6,'metro',-18.2,1.27,.41],[9,'tsum',-24.8,1.59,.195],[12,'metropol',24.8,1.57,.21],[15,'bolshoi',-28.2,1.55,.18],[18,'fount',-14.8],[21,'kgwall',-23.45,1.58,.395],[24,'church',22,1.49,.31],[27,'church2',-22,1.47,.29],[30,'kgwall',23.45,1.58,.395]]},
{n:'\u0422\u0432\u0435\u0440\u0441\u043a\u0430\u044f \u0443\u043b\u0438\u0446\u0430',len:40,rd:1,gr:0x5d5a58,fm:[1,2,8],bh:[18,34],nb:5,sd:[1,1],rf:0,tr:1,far:1,ff:1,fh:[30,55],wall:0,wt:0,bill:1,bridge:0,
 secs:[{to:12,fm:[1,8,2],bh:[18,32],nb:5},{to:26,fm:[1,9,11],bh:[16,28],nb:5,tr:2},{to:34,fm:[9,1,2],bh:[18,30],nb:5},{to:40,fm:[1,9,13],bh:[14,22],nb:3,bridge:.45}],
 lm:[[2,'mossovet',-25.2,1.56,.235],[5,'stalin',25,1.44,.263],[8,'metropol',-24.8,1.57,.21],[13,'pushkin',-14.65,1.18,.97],[15,'hotel',23,1.56],[19,'stalin',-25,1.44,.263],[22,'mfa',25,1.44,.26],[27,'mayak',-12.5,1.17,.92],[29,'duma',-22,1.56],[34,'station',-26.8,1.52,.265],[37,'arch',-23.8,1.51,.64]]},
{n:'\u0410\u0440\u0431\u0430\u0442',len:32,rd:2,gr:0xc0aaa1,fm:[3,4,5,6],bh:[10,16],nb:5,sd:[1,1],rf:1,tr:4,far:1,ff:1,fh:[24,40],wall:0,wt:0,bill:0,bridge:0,signs:1,
 // Segment to display and pavement side. Keep the main sightlines open.
 walk:{3:['terrace',1],5:['gallery',1],7:['terrace',-1],9:['gallery',-1],
   11:['terrace',1],13:['gallery',-1],15:['terrace',-1],16:['gallery',1],
   19:['terrace',-1],22:['gallery',-1]},
 secs:[{to:8,fm:[1,3,11],bh:[14,22],nb:5,rf:0},{to:24,fm:[3,4,5,6,10],bh:[9,15],nb:6,rf:1},{to:32,fm:[1,3,13],bh:[14,20],nb:5,rf:0,rd:1,gr:0x7a7a6e}],
 lm:[[2,'metropol',-24.8,1.57,.21],[5,'tsoi',-16.3,1.29,.6],[9,'church',22,1.49,.31],[12,'turandot',-16.5,1.23,.99],[15,'matry',14.65,1.45,1.14],[18,'church2',-22,1.47,.29],[21,'metropol',24.8,1.57,.21],[26,'mfa',-25,1.44,.26],[30,'stalin',25,1.44,.263]]},
{n:'\u041a\u0440\u0435\u043c\u043b\u0451\u0432\u0441\u043a\u0430\u044f \u043d\u0430\u0431\u0435\u0440\u0435\u0436\u043d\u0430\u044f',len:36,rd:4,gr:0x6a7a5c,fm:[0],bh:[10,16],nb:0,sd:[0,0],rf:0,tr:3,far:0,ff:1,fh:[20,30],wall:1,wt:1,bill:0,bridge:.3,grass:1,
 secs:[{to:12,wall:1,tr:3},{to:22,wall:0,tr:5,gr:0x58894a,grass:1,sd:[0,1],nb:3,fm:[2,3],bh:[10,16],rd:3,rf:1,far:1},{to:36,wall:0,tr:2,grass:0,sd:[0,1],nb:4,fm:[1,2,8],bh:[16,26],rd:4,far:1,bridge:.2}],
 lm:[[2,'tower5',13],[6,'tower4',13],[10,'basil',30,1.12],[14,'cathedral',-82,1.41,.94],[18,'peter',-36,1,1.27],[22,'ferris',-66],[26,'stalinK',-79,1.35,1.035],[31,'church2',22,1.47,.29]]},
{n:'\u041c\u043e\u0441\u043a\u0432\u0430-\u0421\u0438\u0442\u0438',len:40,rd:1,gr:0x4a4a55,fm:[7],bh:[28,60],nb:4,sd:[1,1],rf:0,tr:0,far:1,ff:7,fh:[80,150],wall:0,wt:0,bill:1,bridge:.25,
 secs:[{to:10,fm:[7,9],bh:[20,40],nb:3,tr:3},{to:30,fm:[7],bh:[30,70],nb:4,bridge:0},{to:40,fm:[7,9,11],bh:[20,40],nb:3,tr:2}],
 lm:[[1,'fed',-30],[3,'evo',30],[5,'merc',-28],[7,'oko',30],[10,'imperia',-30],[13,'fed',30],[16,'merc',30],[19,'evo',-30],[22,'oko',-30],[25,'imperia',30],[28,'ostankino',-96],[31,'fed',-30],[34,'evo',30],[37,'oko',-28]]}];
const TH=i=>ZONES[i].theme||THEMES[i],zoneName=zi=>{const Z=ZONES[zi];return (Z.names&&Z.names[LANG])||(ZN[LANG]||[])[zi]||Z.n};
const ZSEG=ZONES.map(z=>z.len*40),ZTOT=ZSEG.reduce((a,b)=>a+b,0);
function zoneAt(d){d=((d%ZTOT)+ZTOT)%ZTOT;let i=0;while(d>=ZSEG[i]){d-=ZSEG[i];i++}return{zi:i,Z:ZONES[i],local:d}}
