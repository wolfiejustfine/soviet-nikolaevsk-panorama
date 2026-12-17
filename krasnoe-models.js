'use strict';
// Visual vocabulary for local routes. Façades are illustrative.
function buildKrasnoe(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,stack,ivory,stone,trim,dark,wood,grey}){
 if(!key.startsWith('village-'))return;
 const type=key.slice(8);
 if(type.startsWith('banks-'))return buildBanks(type.slice(6),arguments[1]);
 const teal='#41847c',slate='#48646d',clay='#a4573c',ochre='#d2a067',pine='#a96c41',plank='#ecc28a',glass='#517988',ink='#38474a';
 function yard(x,z,w,d){wall(x,z,w,d,0,.045,'#c7ae83')}
 function logs(x,z,w,n){
  for(let i=0;i<n;i++){
   strip(x,z,w-i*.14,1.48-i*.08,.05+i*.28,.27,i%2?pine:wood,0);
   strip(x,z+.74-i*.04,w-i*.14,.06,.07+i*.28,.17,plank,1)
  }
  for(const s of [-1,1])strip(x+s*w*.31,z+.81,.15,.13,.01,n*.29,dark)
 }
 function gate(x,z,w,h,color){
  plane(x,z,w+.39,.05,h+.22,0,ink,0);
  for(const s of [-1,1]){
   plane(x+s*w*.25,z+.04,w*.485,.1,h,0,color,0);
   for(const f of [.15,.74])strip(x+s*w*.27,z+.11,w*.36,.08,h*f,.09,grey);
   plane(x+s*w*.24,z+.09,w*.34,h*.68,.55,0,'#acd2cb')
  }
 }
 function cottage(x,z,w,d,n,color,cap,cols,options={}){
  const h=body(x,z,w,d,n,color,cols,{skip:(i,j)=>!j&&i===Math.floor(cols/2),step:3.18,logs:n===1,win:1.24,wh:1.62,sideCols:2,...options});
  roof(x,z,w+.85,d+.85,h,1.9,cap,.11);
  porch(x,z+d/2,2.7,.67);
  return h
 }
 function shed(x,z,w,d,h,col,cap){
  wall(x,z,w+.24,d+.24,0,.44,stone);
  wall(x,z,w,d,.44,h,col);roof(x,z,w+.7,d+.65,h,1.85,cap,.055);
  for(const s of [-1,1])for(let i=0;i<3;i++)windowAt(x+s*w/2,z+(i-1)*d*.3,h-2.67,1.85,1.68,s*PI/2,trim)
 }
 switch(type){
  case 'winterhut':{
   const oak='#7f5135';
   wall(0,0,10.6,7.86,0,.49,stone);
   for(let j=0;j<20;j++)strip(0,-3.62+j*.38,10.45,.367,.49,.11,j%3?ochre:'#c68954');
   for(let k=0;k<13;k++){
    const y=.58+k*.26,col=k%2?pine:wood;
    strip(0,-3.69,10.8,.33,y,.265,col,0);
    for(const s of [-1,1])strip(5.1*s,0,.34,7.82,y,.265,col,0)
   }
   for(const x of [-3.79,-1.62,1.04]){
    windowAt(x,-3.49,1.65,1.27,1.65,0,ivory);
    strip(x,-3.37,1.16,.08,1.7,1.51,'#ffc469');
    strip(x,-3.31,.1,.09,1.7,1.51,ivory);strip(x,-3.3,1.18,.09,2.51,.1,ivory)
   }
   for(const s of [-1,1])for(const z of [-1.6,1.38])windowAt(5.28*s,z,1.52,1.32,1.64,s*Math.PI/2,ivory);
   wall(3.62,-2.14,2.52,2.52,.62,2.24,ivory);wall(3.76,-2.58,2.22,1.67,2.24,3.54,ivory);
   strip(3.62,-.83,1.24,.15,1.08,.88,dark);strip(3.62,-.72,.88,.1,1.26,.39,'#ef8440');
   strip(3.62,-.68,1.62,.65,.94,.13,stone);strip(3.92,-2.49,.73,.75,3.48,.57,ivory);
   for(const z of [-1.56,1.32,2.69]){
    for(const x of [-3.41,1.04])strip(x,z,.19,.51,.6,.51,oak);
    strip(-1.21,z,5.08,.61,1.06,.14,wood)
   }
   for(const x of [-2.91,.54])strip(x,-.11,.42,1.06,.6,.91,oak);
   strip(-1.16,-.11,4.52,1.46,1.51,.17,plank);
   for(const x of [-2.79,-2.01,-.33,.46])strip(x,-.14,.42,.42,1.68,.09,ivory);
   strip(-1.17,0,.47,.47,1.7,.42,ochre);strip(-1.17,0,.25,.25,2.12,.14,stone);
   for(const s of [-1,1])strip(-1.17+s*.29,0,.11,.14,1.84,.22,oak);
   const cover=surfaces.length;
   for(let k=0;k<13;k++)strip(0,3.69,10.81,.34,.58+k*.26,.27,k%2?pine:wood,0);
   for(const x of [-3.72,-1.52,.68])windowAt(x,3.88,1.58,1.32,1.69,0,ivory);
   porch(3.31,3.84,2.27,.52);roof(0,0,11.46,8.51,3.94,1.86,teal,.055);stack(3.92,-2.49,5.06);
   for(const f of surfaces.slice(cover))f.cover=true;
   break
  }
  case 'wintership':{
   // A study of a small steamer in winter quarters. Hull sections run
   // from the rounded stern to the stem. No assumed survey dimensions.
   const snow='#f2f4ec',navy='#25384a',cream='#f3dda9',rust='#a13626',deck='#bd8959',glow='#ffc55c';
   const outline=[[-17.8,0],[-17.1,-2.36],[-15,-3.76],[-10,-4],[8.6,-4],[13.2,-3.24],[16.18,-1.69],[18.8,0],[16.18,1.69],[13.2,3.24],[8.6,4],[-10,4],[-15,3.76],[-17.1,2.36]];
   const loop=(h,r)=>outline.map(([x,z])=>[x*r,h+Math.max(0,x-10)*.071+r*Math.max(-x-14,0)*.087,z*r]);
   function skin(a,b,c){
    for(let i=0;i<a.length;i++){const j=(i+1)%a.length;polygon([a[i],a[j],b[j],b[i]],c,.82+.16*Math.cos((i-10)*.64))}
   }
   const ice=loop(-.48,.91),boot=loop(.32,.954),hull=loop(2.12,1),lip=loop(2.28,1.002);
   skin(ice,boot,rust);skin(boot,hull,navy);skin(hull,lip,cream);
   for(let i=0;i<lip.length;i++){
    const j=(i+1)%lip.length;
    polygon([[0,2.28,0],lip[i],lip[j]],deck)
   }
   skin(loop(2.28,1),loop(2.48,1),navy);
   for(const h of [2.77,3.15])skin(loop(h,1),loop(h+.065,1),ivory);
   for(let i=0;i<lip.length;i++){
    const [x,y,z]=lip[i],[a,b,d]=lip[(i+1)%lip.length],n=Math.ceil(Math.hypot(x-a,z-d)/1.94);
    for(let j=0;j<n;j++)strip(x+(a-x)*j/n,z+(d-z)*j/n,.093,.093,y,.98,cream)
   }
   function cylinder(x,z,y,r,h,paint,steps=12){
    const row=(t,d)=>Array.from({length:steps},(_,i)=>[x+Math.cos(i*Math.PI*2/steps)*d,t,z+Math.sin(i*Math.PI*2/steps)*d]);
    const q=row(y+h,r);skin(row(y,r),q,paint);
    for(let j=0;j<steps;j++)polygon([[x,y+h,z],q[j],q[(j+1)%steps]],paint,1.08)
   }
   const beam=(a,b,w,paint)=>{
    for(const [x,z] of [[w,0],[0,w]])polygon([[a[0]-x,a[1],a[2]-z],[b[0]-x,b[1],b[2]-z],[b[0]+x,b[1],b[2]+z],[a[0]+x,a[1],a[2]+z]],paint,.92)
   };
   for(const z of [-1,1]){
    for(let i=-14;i<=10;i+=2){
     const u=z*(Math.abs(i)>11?3.92:4.01);
     strip(i,u,.46,.072,1.19,.46,ochre);strip(i,u+z*.04,.3,.06,1.27,.3,ink)
    }
    for(const x of [-14,12])cylinder(x,2.25*z,2.46,.29,.45,navy,8)
   }
   for(const [x,w] of [[-12.18,4.04],[11.3,4.84]]){
    wall(x,0,w,4.27,2.27,2.93,clay);strip(x,0,w+.18,4.54,2.93,.16,snow);
    for(const off of [-1.4,0,1.4])strip(x+off,0,.14,4.6,3.09,.075,grey)
   }
   // Saloon, benches, tiled stove, worktable and lamps below the bridge.
   wall(-1,0,16.9,5.75,2.24,2.61,dark);
   for(let j=0;j<18;j++)strip(-1,-2.53+j*.295,16.45,.281,2.61,.05,j%3===0?pine:'#c08959');
   wall(-1,-2.73,16.62,.24,2.6,5.48,cream);
   for(const x of [-9.19,7.19])wall(x,0,.23,5.58,2.6,5.48,cream);
   for(let j=-8;j<=6;j+=2){
    strip(j,-2.56,1.12,.1,3.52,1.11,teal);strip(j,-2.47,.9,.09,3.61,.92,glow);
    strip(j,-2.39,.09,.08,3.61,.93,cream)
   }
   wall(-1,.03,8.74,1.43,2.65,3.47,wood);strip(-1,.03,8.95,1.58,3.47,.1,plank);
   for(const z of [-1.45,1.45]){
    wall(-1,z,9.24,.57,2.67,3.16,teal);
    for(const x of [-4,-2,0,2])cylinder(x,z*.27,3.57,.18,.2,ivory,8)
   }
   for(const x of [-6.9,4.88]){
    cylinder(x,0,2.66,.57,1.42,ink);cylinder(x,0,4,.21,1.53,slate);
    strip(x,.54,.53,.1,3.11,.41,glow)
   }
   const cover=surfaces.length;
   wall(-1,2.69,16.66,.32,2.58,5.47,cream);
   for(const z of [-1,1]){
    for(let k=-8;k<=6;k+=2){
     strip(k,z*2.88,1.21,.06,3.46,1.22,slate);
     strip(k,z*2.93,1,.05,3.6,.95,glow);strip(k,z*2.98,.09,.06,3.6,.95,cream)
    }
    strip(-1,z*2.88,16.6,.11,3.15,.095,clay)
   }
   wall(-1,0,17.74,6.51,5.42,5.69,slate);strip(-1,0,17.78,6.55,5.69,.13,snow);
   wall(4.44,0,4.65,5.79,5.8,8.28,ochre);
   for(const z of [-1,1]){
    for(const x of [2.86,3.91,4.96,6.01])strip(x,z*2.92,.8,.08,6.81,1.07,navy);
    strip(4.45,z*2.95,4.69,.14,6.59,.12,cream)
   }
   for(let i=-2;i<=2;i++)strip(6.78,i*1.08,.12,.87,6.8,1.05,navy);
   wall(4.44,0,5.25,6.26,8.27,8.52,navy);strip(4.44,0,5.25,6.26,8.52,.19,snow);
   cylinder(-2.95,0,5.8,1.1,4.51,navy);cylinder(-2.95,0,7.97,1.118,1.27,rust);
   cylinder(-2.95,0,10.33,1.19,.24,ink);cylinder(-2.95,0,10.57,.95,.04,'#1d2831');
   for(const x of [-5.47,-.27]){
    cylinder(x,0,5.8,.29,1.9,stone);cylinder(x,0,7.4,.48,.56,clay)
   }
   for(const s of [-1,1]){
    wall(-5.84,s*2.36,5.1,1.17,5.82,6.68,clay);
    strip(-5.84,s*2.36,5.22,1.21,6.67,.17,snow);
    for(const x of [-7.47,-4.21])strip(x,s*2.36,.18,1.3,6.8,.12,navy)
   }
   for(const f of surfaces.slice(cover))f.cover=true;
   // Masts and stays are independent of the removable superstructure.
   for(const [x,h] of [[-15.15,10.65],[8.65,12.67]]){
    cylinder(x,0,2.36,.126,h-2.36,pine,8);
    strip(x,0,.14,4.37,h-2.12,.14,wood);
    for(const z of [-2.97,2.97])beam([x,h-.77,0],[x+2.39,2.6,z],.029,slate);
    cylinder(x,0,h-.19,.192,.28,ochre,8)
   }
   beam([-15.15,10.6,0],[-4.5,10.94,0],.025,ink);beam([-4.5,10.94,0],[8.65,12.54,0],.025,ink);
   beam([8.65,11.67,0],[17.56,3,0],.031,slate);
   polygon([[-15.17,10.5,0],[-16.36,10.68,.18],[-16.36,9.38,.18],[-15.17,9.23,0]],'#c53625');
   polygon([[-16.36,10.68,.18],[-17.97,10.21,.04],[-17.97,8.92,.04],[-16.36,9.38,.18]],'#a52c20');
   for(let i=0;i<10;i++)strip(-8,3.96+i*.32,1.39,.34,2.32-i*.249,.135,i%3===0?plank:wood);
   for(const x of [-8.7,-7.3])beam([x,3.43,3.91],[x,.94,7.06],.054,wood);
   break
  }
  case 'skiers':{
   const coats=['#33475d','#895039','#516456','#423c39','#365069'];
   // Eleven figures in staggered tracks. Each pole joins hand to ice.
   function rod(a,b,w,color){
    for(const v of [[w,0],[0,w]]){
     const p=(u,s)=>[u[0]+s*v[0],u[1],u[2]+s*v[1]];
     polygon([p(a,-1),p(a,1),p(b,1),p(b,-1)],color,.92)
    }
   }
   for(let i=0;i<11;i++){
    const x=(i%6-2.5)*2.29+(i>5?1.12:0),z=i<6?-.89:.98,robe=coats[i%5];
    for(const s of [-1,1]){
     const q=s*(i%2?.24:-.24),j=z+s*.145,u=x+q;
     strip(u,j,2.11,.084,.013,.046,wood);strip(u-.98,j,.23,.086,.05,.083,plank);
     strip(u-.06,j,.34,.15,.06,.17,ink);
     rod([x,.94,j],[u,.18,j],.092,ink);
     rod([x-.12,1.34,z+s*.24],[x-.2-q,1.06,z+s*.38],.087,robe);
     rod([x-.2-q,1.06,z+s*.38],[x+.29-q,.031,z+s*.53],.023,wood)
    }
    wall(x-.1,z,.46,.56,.82,1.43,robe);
    strip(x+.16,z,.24,.42,1.01,.42,ochre);strip(x-.18,z,.35,.42,1.43,.09,i%2?clay:plank);
    strip(x-.23,z,.27,.31,1.52,.22,'#cd966f');strip(x-.2,z,.36,.38,1.72,.17,i%3===0?clay:ink)
   }
   break
  }
  case 'concert':{
   wall(0,0,14,9,0,.44,wood);
   for(let i=-6;i<=6;i++)strip(i,0,.98,8.66,.44,.066,i%2?ochre:plank);
   wall(0,-4.25,13.8,.27,.47,5.1,pine);
   for(const s of [-1,1]){
    wall(6.85*s,0,.3,8.61,.49,5.07,ochre);
    for(const z of [-.97,1.44])windowAt(7.03*s,z,1.65,1.51,1.93,s*Math.PI/2);
    wall(s*4.74,-2.92,.33,2.5,1.16,4.63,clay);
    for(let i=0;i<5;i++)strip(s*(4.41-i*.22),-1.72,.24,.43,1.13,3.48,i%2?clay:'#823738')
   }
   wall(0,-2.87,10.12,2.65,.49,1.19,wood);
   strip(0,-2.88,10.23,2.7,1.2,.12,plank);strip(0,-1.77,9.77,.44,4.26,.55,'#86342e');
   for(const x of [-2.75,2.75])for(const z of [.3,1.68,3.06]){
    for(const d of [-1.67,1.67])strip(x+d,z,.18,.49,.5,.5,wood);
    strip(x,z,4.02,.52,.96,.14,teal);strip(x,z+.23,4,.1,1.04,.47,slate)
   }
   for(const x of [-2.3,-1.18,0,1.18,2.3]){
    for(const s of [-1,1])strip(x+s*.128,-2.65,.15,.22,1.32,.68,ink);
    wall(x,-2.65,.58,.36,1.95,2.62,x===0?teal:slate);strip(x,-2.65,.26,.25,2.62,.34,ochre);
    strip(x,-2.66,.31,.29,2.9,.13,dark);strip(x,-2.38,.56,.1,2.26,.24,ivory)
   }
   const cover=surfaces.length;
   wall(0,4.27,13.84,.32,.49,5.08,ochre);
   for(const x of [-5.12,-2.98,2.98,5.12])windowAt(x,4.44,1.47,1.4,2.06,0,ivory);
   gate(0,4.44,2.17,3.25,teal);roof(0,0,14.7,9.66,5.06,2.34,slate,.17);
   strip(0,4.97,4.8,1.64,3.83,.24,teal);strip(0,4.74,5,1.24,.02,.43,wood);
   for(const x of [-2.05,2.05])strip(x,5.32,.23,.23,.32,3.57,ivory);
   for(const f of surfaces.slice(cover))f.cover=true;
   break
  }
  case 'catch':{
   yard(0,0,10,6);
   for(let i=0;i<8;i++){
    const x=(i%4-1.5)*2.26,z=i<4?-1.26:1.26;
    wall(x,z,1.98,1.79,.05,.42,wood);
    for(const s of [-1,1]){
     strip(x+s*.93,z,.12,1.78,.41,.3,plank);strip(x,z+s*.81,1.88,.14,.41,.3,ochre)
    }
    for(let j=-1;j<2;j++){
     const v=z+j*.45,y=.5;
     polygon([[x-.72,y,v],[x-.35,y+.14,v-.18],[x+.6,y+.02,v],[x-.35,y+.14,v+.18]],'#dae5df');
     polygon([[x+.42,y+.03,v],[x+.79,y+.08,v-.18],[x+.79,y+.09,v+.18]],slate)
    }
   }
   break
  }
  case 'powerlane':{
   // A compact teaching model of an electric station and neighbouring houses.
   const start=-25,end=26;
   yard(-15,-4,20,16);
   shed(-15,-4,17.4,11.44,6.45,'#be7556',teal);
   gate(-15,1.8,4.38,4.72,slate);
   for(const x of [-21.2,-18.95,-11.05,-8.8])windowAt(x,1.8,1.63,1.73,2.77,0,ivory);
   for(const x of [-23.45,-6.55])strip(x,1.8,.52,.52,.26,6.24,ivory);
   wall(-20.67,-6,1.12,1.13,.37,11.95,ink);strip(-20.67,-6,1.46,1.45,11.9,.45,slate);
   for(const h of [8.1,10.64])strip(-20.67,-6,1.22,1.23,h,.28,clay);
   wall(-14.97,1.83,6.7,.26,5.25,6.19,ochre);
   for(let j=0;j<7;j++)strip(-17.7+j*.91,1.99,.53,.1,5.43,.55,ivory);
   for(const [x,col,cap] of [[3,'#b38955',slate],[18,'#5b897f',clay]]){
    cottage(x,-4.88,11.95,8.85,1,col,cap,5,{win:1.22,wh:1.91,step:3.64});
    for(const s of [-1,1]){
     wall(x+s*4.05,2.41,6.4,.15,.25,.44,plank,1);
     wall(x+s*4.05,2.41,6.4,.15,1.01,1.2,plank,1);
     for(let j=0;j<11;j++)strip(x+s*(1.12+j*.6),2.49,.23,.17,0,1.48,pine,1)
    }
   }
   wall(0,6.27,54,4.7,0,.055,'#bca47d');wall(0,6.27,53,3.8,.054,.078,'#d7bd93');
   const poles=[start,-5.44,10.41,end];
   for(const x of poles){
    wall(x,3.24,.39,.39,0,8.43,wood);wall(x,3.24,.6,.6,0,1.25,stone);
    wall(x,3.24,.28,2.63,7.88,8.19,dark);
    for(const dz of [-1,0,1])wall(x,3.24+dz,.26,.26,8.16,8.6,ivory);
    wall(x,4.12,.24,1.93,6.24,6.47,grey);
    wall(x,5.07,1.25,1.17,5.98,6.3,slate);wall(x,5.07,.89,.86,5.22,6.02,'#354554')
   }
   for(let j=1;j<poles.length;j++)for(const dz of [-1,0,1]){
    const at=i=>[poles[j-1]+i/8*(poles[j]-poles[j-1]),8.54-1.11*Math.sin(PI*i/8),3.24+dz];
    for(let i=0;i<8;i++){
     const a=at(i),b=at(i+1);polygon([a,b,[b[0],b[1]-.073,b[2]],[a[0],a[1]-.073,a[2]]],dark)
    }
   }
   break
  }
  case 'shorthut':case 'longhut':{
   const w=type==='longhut'?18:11.5;
   cottage(0,-.8,w,9.21,1,w>12?'#8f9174':pine,slate,w>12?7:5,{win:1.17,wh:1.67});
   wall(w*.31,-2.82,.81,.82,4.66,6.63,clay);wall(w*.31,-2.82,1,1,6.6,6.89,stone);break
  }
  case 'innoclub':{
   const h=body(0,-.86,37.42,11.75,1,'#da9f68',13,{step:4.7,wh:2.55,win:1.93,skip:i=>i>4&&i<8});
   roof(0,-.86,38.17,12.41,h,2.05,teal,.062);
   porch(0,5.12,5.42,.66);
   for(const x of [-3.88,-2.53,2.53,3.88])wall(x,5.5,.51,1.05,.2,5.42,ivory);
   wall(0,5.8,8.55,1.89,3.65,5.42,clay);
   for(let j=-1;j<3;j++)strip(-.66+j*1.35,6.82,.8,.14,4.03,1,ivory);
   break
  }
  case 'innoschool':{
   const h=body(0,-.89,49.34,13.3,2,'#c28764',17,{step:3.84,wh:2.2,win:2.03,skip:(i,j)=>!j&&i>=7&&i<=9});
   wall(0,-.89,49.95,13.92,h,h+.31,slate);
   wall(0,-.89,49.42,13.4,h+.3,h+.46,grey);
   for(let i=-1;i<=1;i++)porch(i*2.52,5.83,2.57,.66,false);
   wall(0,6.95,8.41,2.55,3.64,4.17,teal);
   for(const x of [-3.83,3.83])wall(x,7.43,.49,.5,.04,3.7,ivory);
   for(const x of [-23.99,-13.02,-4.31,4.31,13.02,23.99])wall(x,5.85,.55,.46,.64,h,ivory);
   break
  }
  case 'plot':case 'hotbeds':{
   const beds=type==='hotbeds';
   yard(0,0,35,22);
   if(!beds){
    for(let j=-4;j<=4;j++){
     const z=2.24*j;wall(0,z,33.18,1.84,.05,.22,'#946341');
     for(let i=-7;i<=7;i++)wall(i*2.15,z,1.93,1.42,.21,.56+((j+i+14)%4)*.085,(i+j)%2?'#78944f':'#9ba750')
    }
    break
   }
   for(const x of [-8.35,8.35])for(const z of [-6.96,0,6.96]){
    wall(x,z,14.64,4.9,.06,.87,wood);
    wall(x,z,14.28,4.51,.85,.98,'#71513d');
    for(let i=0;i<11;i++)for(let j=-1;j<=1;j++){
     const a=x-6.46+1.29*i,b=z+j*1.47;
     wall(a,b,1.07,.97,.99,1.29,(i+j)%2?'#5c8650':'#88a355');
     strip(a-.26,b+.09,.44,.49,1.28,.19,'#bad477')
    }
    const cut=surfaces.length;
    for(const s of [-1,1]){
     const at=(u,v)=>[x+u,1.04+v*1.12,z+s*(2.45-v*2.45)];
     for(let i=0;i<6;i++){
      const u=-7.26+i*2.42;
      polygon([at(u,0),at(u+2.42,0),at(u+2.42,1),at(u,1)],s<0?'#6a9c9b':'#95b9af',i%2?.94:1);
      const rib=(u,v)=>at(u,v).map((a,j)=>j===1?a+.045:a);
      polygon([rib(u,0),rib(u+.13,0),rib(u+.13,1),rib(u,1)],ivory)
     }
     strip(x,z+s*2.44,14.72,.13,.95,.18,ivory)
    }
    strip(x,z,14.7,.24,2.13,.16,ivory);
    for(const f of surfaces.slice(cut))f.cover=true
   }
   break
  }
  case 'fishtrap':{
   // Two perpendicular fences at the water's edge with a net and a small boat.
   const fence=(x,z,dx,dz,n)=>{
    const at=(i,h)=>[x+dx*i,h,z+dz*i];
    for(let k=0;k<=n;k++)wall(x+k*dx,z+k*dz,.32,.32,-.06,2.85+(k%4)*.22,wood);
    for(const y of [.23,.61,.98,1.4,1.82,2.22])
     polygon([at(0,y),at(n,y),at(n,y+.22),at(0,y+.22)],plank,.95)
   };
   fence(-13,-12.6,0,1.45,18);fence(-13,13.5,1.72,0,17);
   wall(21,13.5,.36,.36,-.09,3.44,pine);
   for(let j=0;j<14;j++){
    const a=16.24+j*.36;
    polygon([[a,.47,13.5],[a+.15,.47,13.5],[18.65,.24,20],[18.49,.24,20]],'#b49f78')
   }
   for(let i=0;i<5;i++){
    const z=13.5+i*1.2;
    wall(18.65,z,4.75-i*.87,.13,.31,.51,plank)
   }
   wall(3.41,8.25,11.7,3.66,0,.7,ink);
   for(const s of [-1,1]){
    wall(3.41,8.25+s*1.74,11.76,.26,.64,1.7,teal);
    polygon([[3.41+s*5.87,0,6.41],[3.41+s*8.01,1.81,8.25],[3.41+s*5.87,0,10.08]],wood);
    wall(3.41+s*5.74,8.25,.27,3.52,.47,1.68,wood)
   }
   for(const x of [-.21,3.41,7.05])wall(x,8.25,.76,3.61,1.27,1.56,plank);
   break
  }
  // Local studies for Chlya, the goldfields and the lake fishery.
  case 'chlyaschool':{
   // Relative to the NW corner of the observed perimeter, at 27 m per unit.
   const wing=(x,z,w,d,n,side)=>{
    const h=body(x,z,w,d,2,'#be7960',n,{step:3.47,wh:1.88,win:1.85,sideCols:side});
    wall(x,z,w+.45,d+.42,h,h+.33,slate);strip(x,z,w+.08,d+.08,h+.33,.09,'#879298')
   };
   wing(35.81,6.96,71.62,13.93,19,3);wing(47,19.65,6.08,11.67,1,3);
   wing(36.28,27.78,15.37,9.89,4,2);porch(12.88,13.97,4.14,.65);porch(36.35,32.78,3.54,.65);
   break
  }
  case 'chlyaclub':{
   wall(0,0,26.8,8.35,0,.54,stone);wall(0,0,26.55,8.22,.54,4.18,'#44887c');
   for(let j=0;j<20;j++)plane(0,4.12,26.55,.61+j*.17,.025,0,'#2a6055',2);
   for(let j=0;j<11;j++)if(j!==1)windowAt(-11.82+j*2.35,4.145,1.14,1.97,2.38,0,ivory);
   roof(0,0,27.51,9.34,4.18,2.35,'#698193',.02);
   porch(-9.46,4.26,3.42,.51);
   for(const s of [-1,1])wall(-9.46+s*1.72,5.51,.18,.18,.35,3.85,teal);
   strip(-9.46,5.17,4.31,2.57,3.76,.21,slate);break
  }
  case 'obelisk':{
   yard(0,0,6.5,6.5);
   for(const s of [-1,1]){
    for(let i=0;i<27;i++){
     if(Math.abs(i-13)>3||s<0)strip((i-13)*.24,s*3.1,.145,.09,.04,.68,teal);
     strip(s*3.18,(i-13)*.24,.09,.145,.04,.68,teal)
    }
    strip(s*3.17,0,.1,6.4,.51,.1,trim);
    for(const side of [-1,1])strip(side*2.04,s*3.1,2.31,.1,.51,.1,trim)
   }
   wall(0,.27,1.28,2.54,.04,.17,stone);wall(0,0,1.08,1.03,.17,.36,grey);
   const v=(i,y,w)=>[w*(i===0||i===3?-1:1),y,w*(i<2?-1:1)];
   for(let i=0;i<4;i++){const j=(i+1)%4;polygon([v(i,.36,.48),v(j,.36,.48),v(j,1.89,.23),v(i,1.89,.23)],ivory,.75+.13*i)}
   wall(0,0,.52,.52,1.87,1.96,stone);wall(0,.42,.55,.09,.58,1.01,ink);
   for(let j=0;j<4;j++)strip(0,.47,.42,.017,.65+j*.082,.025,plank,2);
   for(let i=0;i<10;i++){const t=(i+.5)*Math.PI/10,w=.28*Math.sin(t);
    wall(0,0,w,w,1.96+i*.026,1.96+(i+1)*.026,grey)}
   wall(0,0,.044,.044,2.15,2.48,ink);
   const star=i=>[Math.sin(i*Math.PI/5)*(i%2?.089:.207),2.56+Math.cos(i*Math.PI/5)*(i%2?.089:.207),0];
   for(let i=0;i<10;i++)polygon([[0,2.56,.04],star(i),star(i+1)],'#bd3626',i%2?1:.8);
   break
  }
  case 'dredge':{
   wall(0,0,36,13,0,1.94,'#3b5358');strip(0,0,36.4,13.2,1.94,.35,pine);
   wall(-1,0,23,10,2.29,8.18,ochre);roof(-1,0,23.5,10.8,8.2,1.8,teal,.03);
   for(const s of [-1,1]){
    for(let j=0;j<9;j++)windowAt(-10.6+j*2.42,5.04*s,5.14,1.71,1.91,s===1?0:PI,ivory);
    for(let j=0;j<13;j++)strip(-17+j*2.83,6.44*s,.11,.11,2.31,1.16,ink);
    strip(0,6.44*s,35,.1,3.37,.1,ivory);
    for(const x of [-14,13])wall(x,s*4.73,.45,.48,2.29,x<0?15.3:12.44,ink);
    polygon([[-14,15,4.73*s],[-13.53,15,4.73*s],[-8.26,7.44,4.73*s],[-8.85,7.44,4.73*s]],wood);
    polygon([[13,12.41,4.73*s],[13.31,12.13,4.73*s],[7,7.31,4.73*s],[6.58,7.62,4.73*s]],wood);
    for(const [x,y,u,v] of [[-14,15,-26,1.07],[-14,15,-10,8],[13,12.28,25,5.8],[13,12.28,7,8.1]]){
     const z=4.7*s,q=2*s;polygon([[x,y,z],[x+.13,y,z],[u+.13,v,q],[u,v,q]],ink)
    }
   }
   for(const [x,h] of [[-14,15.3],[13,12.45]])wall(x,0,1.03,10.41,h-.64,h,clay);
   wall(-4.44,0,7.83,5.58,8.45,12.37,ivory);strip(-4.44,0,8.21,6.24,12.37,.46,slate);
   for(let j=0;j<4;j++)windowAt(-7.12+1.79*j,2.83,10.02,1.44,1.65);
   for(const s of [-1,1]){
    const z=2*s;
    polygon([[-26,0,z],[-10,7.6,z],[-10,8.5,z],[-26,.91,z]],slate);
    polygon([[10,6.3,z],[26,5.15,z],[26,6.26,z],[10,7.41,z]],ink);
   }
   for(let j=0;j<10;j++){
    const x=-25+j*1.51,h=1.02+j*.715;
    wall(x,0,1.04,3.88,h,h+.88,grey);
    strip(x-.27,0,.51,3.95,h+.89,.16,ochre)
   }
   for(let j=0;j<12;j++)wall(11.02+j*1.24,0,.76,4.12,6.88-j*.083,7.35-j*.083,pine);
   break
  }
  case 'crusher':{
   wall(0,0,24,15,0,.76,stone);
   for(let i=0;i<22;i++)strip(0,-7.5+(i+.5)*15/22,24,15/22,.76,.063,i%2?plank:ochre);
   wall(0,-7.36,24,.29,.8,6.93,'#c18250');
   for(const s of [-1,1]){
    wall(s*11.87,0,.27,15,.8,6.93,pine);
    for(const z of [-4,0,4])windowAt(s*11.7,z,2.81,2.22,2.56,-s*PI/2,ivory)
   }
   for(let j=0;j<7;j++){
    wall(-11.6+3.86*j,-7.05,.27,.25,.78,6.88,wood);
    if(j<6)windowAt(-9.67+3.86*j,-7.13,3.02,2.14,2.63,0,ivory)
   }
   for(let i=0;i<2;i++)for(let j=0;j<4;j++){
    const x=(i?1:-1)*10.07,z=-4.85+j*2.83;
    wall(x,z,2.29,2.41,.84,1.66,wood);wall(x,z,2.04,2.16,1.66,1.75,grey);
    for(let k=0;k<4;k++)wall(x+(k%2-.5)*.8,z+(k<2?.36:-.36),.79,.72,1.75,2.11+k*.13,k%2?ink:stone)
   }
   function pan(x,z,count){
    const from=surfaces.length;
    const ring=(i,h,r)=>[x+Math.sin(i*PI/12)*r,h,z+Math.cos(i*PI/12)*r];
    for(let i=0;i<24;i++){
     const j=i+1;
     polygon([ring(i,.81,2.88),ring(j,.81,2.88),ring(j,1.91,2.88),ring(i,1.91,2.88)],slate,.85+.14*Math.cos(i*PI/12));
     polygon([ring(i,1.91,2.88),ring(j,1.91,2.88),ring(j,1.91,2.52),ring(i,1.91,2.52)],ochre);
     polygon([ring(i,1.91,2.52),ring(j,1.91,2.52),ring(j,1.53,2.52),ring(i,1.53,2.52)],ink);
     polygon([[x,1.53,z],ring(i,1.53,2.52),ring(j,1.53,2.52)],i%2?'#867367':'#947e6a')
    }
    wall(x,z,.44,.44,1.54,4.17,slate);
    const start=surfaces.length;
    wall(x,z,4.52,.33,2.71,3.09,clay);
    for(const side of [-1,1]){
     const disk=(i,a,r)=>[x+side*(1.55+a),2.89+Math.sin(i*PI/9)*r,z+Math.cos(i*PI/9)*r];
     for(let i=0;i<18;i++){
      const j=i+1;
      polygon([disk(i,-.49,1.34),disk(j,-.49,1.34),disk(j,.49,1.34),disk(i,.49,1.34)],'#43515b',.89+.15*Math.sin(i*PI/9));
      for(const a of [-.49,.49])polygon([disk(i,a,0),disk(i,a,1.34),disk(j,a,1.34)],grey,a<0?.85:1.13)
     }
     wall(x+side*2.13,z,.25,.54,2.61,3.18,ochre)
    }
    for(const f of surfaces.slice(start))f.runner=[x,z];
    for(const f of surfaces.slice(from))f.bowls=count
   }
   pan(0,0,1);for(const x of [-4.18,4.18])for(const z of [-3.34,3.34])pan(x,z,4);
   const cover=surfaces.length;
   wall(0,7.4,24,.23,.74,6.95,pine);
   for(const s of [-1,1]){
    for(let j=0;j<3;j++)windowAt(s*(4.28+2.86*j),7.58,2.36,2.14,2.82,0,ivory);
    strip(s*11.84,7.59,.43,.43,.63,6.36,plank)
   }
   gate(0,7.66,5.3,4.74,teal);
   roof(0,0,25.31,16.18,6.93,3.72,slate,.04);
   for(const f of surfaces.slice(cover))f.cover=true;
   break
  }
  case 'canner':{
   yard(0,0,39,23);
   shed(-6,-4,24,12,6.1,pine,teal);shed(12,-5,9.65,10,4.27,ochre,slate);
   gate(-7,2.08,4.39,4.29,clay);gate(12,.09,4,3.36,teal);
   for(const x of [-16,-13,-2,1,4])windowAt(x,2.09,2.11,1.76,2.24);
   wall(4.44,-6,2.08,2.08,.1,13.16,clay);strip(4.44,-6,2.39,2.39,12.51,.33,stone);
   for(let j=0;j<4;j++)for(let k=0;k<2;k++){
    const x=6+j*2.87,z=4.5+3*k;
    wall(x,z,2.64,2.64,.1,1.3,wood);strip(x,z,2.8,2.8,1.3,.16,plank)
   }
   break
  }
  case 'biplane':{
   const blue='#21647d',red='#c55537',sand='#e9e4ce',rubber='#343735';
   function rod(a,b,w,col){
    const pt=(p,u,v)=>[p[0]+u*w,p[1],p[2]+v*w];
    for(const [u,v] of [[1,0],[0,1]])polygon([pt(a,-u,-v),pt(b,-u,-v),pt(b,u,v),pt(a,u,v)],col)
   }
   // Oval fuselage sections run from the radial engine to the tail.
   const ring=(x,h,r,d)=>Array.from({length:16},(_,i)=>[x,h+Math.sin(i*PI/8)*r,Math.cos(i*PI/8)*d]);
   const rows=[[-5.86,2.39,.06,.06],[-5.68,2.36,.91,.94],[-4.34,2.43,.93,.97],[-3.61,2.52,1.08,1.07],[-2.8,2.61,1.54,1.12],[-1.88,2.61,1.54,1.14],[1.73,2.41,1.26,.98],[5.16,2.07,.59,.48],[6.53,1.94,.25,.08]].map(r=>ring(...r));
   for(let j=1;j<rows.length;j++)for(let i=0;i<16;i++){
    const k=(i+1)%16,a=rows[j-1],b=rows[j];
    polygon([a[i],a[k],b[k],b[i]],j===1?ink:j===2?red:j>3&&j<6&&i>0&&i<7?glass:i===0||i===7?blue:i>=8?'#afc3c0':sand,.89+.18*Math.sin(i*PI/8))
   }
   function foil(x,z,w,d,h,col){
    wall(x,z,w,d,h-.13,h+.04,col);
    strip(x-w*.48,z,.12,d,h+.031,.03,trim)
   }
   for(const s of [-1,1]){
    for(let i=0;i<5;i++){
     const x=-1.38+i*.72,z=s*(1.145-.036*i);
     for(let j=0;j<12;j++){
      const pt=k=>[x+Math.sin(k*PI/6)*.207,2.76+Math.cos(k*PI/6)*.207,z];
      polygon([[x,2.76,z],pt(j),pt(j+1)],'#203b4f')
     }
    }
    foil(-1.85,s*4.26,2.56,8.52,4.54,sand);foil(-1.85,s*8.81,2.48,.61,4.54,red);
    foil(-1.37,s*4.06,2.16,6.12,1.79,sand);foil(-1.37,s*7.52,2.07,.8,1.79,red);
    for(const x of [-2.31,-.6]){
     rod([x,1.79,s*5.49],[x-.4,4.44,s*5.49],.076,blue);
     rod([x,2,s*1.01],[x-.4,4.44,s*5.49],.019,ink);
     rod([x,1.79,s*5.49],[x-.42,4.48,s*1.04],.019,ink);
     rod([x,3.23,s*.88],[x-.4,4.54,s*1.86],.064,blue);
     rod([x,1.73,s*.72],[-2.61,.53,s*1.79],.087,ink)
    }
    foil(5.37,1.54*s,1.58,3.08,2.05,sand);foil(5.43,3.19*s,1.41,.27,2.04,red);
    for(const [x,z,r] of [[-2.61,1.78*s,.49],[5.41,.09*s,.21]]){
     const pt=(i,d)=>[x+Math.cos(i*PI/9)*r,r+.02+Math.sin(i*PI/9)*r,z+d];
     for(let i=0;i<18;i++){
      polygon([pt(i,-.13),pt(i,.13),pt(i+1,.13),pt(i+1,-.13)],rubber);
      polygon([[x,r,z+.13*s],pt(i,s*.13),pt(i+1,s*.13)],rubber)
     }
     wall(x,z,.27,.3,r*.73,r*1.27,grey)
    }
   }
   rod([5.4,.27,0],[5.3,1.73,0],.09,grey);
   polygon([[3.66,2.12,0],[5.38,4.04,0],[6.51,4.06,0],[6.51,1.96,0]],sand);
   polygon([[5.38,4.04,0],[5.68,4.41,0],[6.54,4.43,0],[6.51,4.06,0]],red);
   for(let i=0;i<4;i++){
    const a=PI*i/2+.47,tip=(r,w)=>[-5.89,2.39+Math.cos(a)*r-Math.sin(a)*w,Math.sin(a)*r+Math.cos(a)*w];
    polygon([tip(0,-.08),tip(0,.08),tip(1.81,.135),tip(1.81,-.135)],ink);
    polygon([tip(1.81,-.135),tip(1.81,.135),tip(1.93,.11),tip(1.93,-.11)],ochre)
   }
   wall(-5.96,0,.41,.42,2.19,2.61,grey);break
  }

  // Two contemporary outlines. Dimensions in metres, relative to vertex 0.
  case 'capeclass':{
   const wing=(x,z,w,d,n)=>{
    const h=body(x,z,w,d,1,'#daaf76',n,{step:4.22,sideCols:3,wh:2.22,win:2.18});
    roof(x,z,w+.61,d+.53,h,1.9,teal,.08)
   };
   wing(28.715,-6.48,57.43,12.96,15);wing(49.89,-35.95,61.54,9.64,16);
   body(52.48,-22.02,9.9,18.3,1,ivory,0,{step:4,sideCols:5});
   wall(52.48,-22.02,10.45,18.49,4.52,4.89,teal);
   porch(28.715,.01,5.6,.64);wall(28.715,.21,6,.45,3.54,4.7,ivory);
   for(const side of [-1,1])wall(28.715+side*2.7,.29,.45,.67,0,3.7,ivory);
   break
  }
  case 'nigirhall':{
   const x=-13.345,z=6.315;
   const h=body(x,z,26.69,12.63,1,'#e1c096',9,{skip:i=>i===4,step:4.94,wh:2.51,logs:true});
   roof(x,z,27.37,13.19,h,2.7,slate,.08);
   porch(x,12.66,4.4,.62);wall(x,12.85,5.77,.52,3.45,5.46,teal);
   for(let j=-2;j<=2;j++)strip(x+j*.91,13.14,.49,.09,4.16,.63,ivory);
   for(const side of [-1,1])wall(x+side*2.69,12.99,.43,.58,.02,3.62,ivory);
   break
  }
  case 'bookroom':case 'pianoroom':{
   const music=type==='pianoroom',w=16,d=10,h=4.46;
   const paint=music?'#c8805e':'#679085',cap=music?teal:'#963f2e',oak='#794432',mahogany='#573733';
   const colors=['#ab4b39','#e1b060','#486760','#f2d89d','#55768c','#763531'];
   wall(0,0,w+.34,d+.34,0,.49,stone);
   for(let i=0;i<24;i++)wall(0,-5+(i+.5)*10/24,w,10/24,.49,.58,['#d6975f','#c28553','#ce9157'][i%3]);
   wall(0,-5,16,.21,.56,h,'#f1e0b5');wall(0,-4.88,16,.09,.58,1.83,paint);
   for(const s of [-1,1]){
    wall(s*8,0,.23,10,.56,h,paint);
    for(const z of [-3.47,0,3.47])for(const face of [-1,1])windowAt(s*(8+.125*face),z,1.37,1.73,2.24,s*face*PI/2,ivory)
   }
   function chair(x,z){
    wall(x,z,.94,.88,.59,1.23,oak);strip(x,z,1.02,.92,1.23,.12,teal);
    wall(x,z+.41,1,.12,1.25,2.02,oak);strip(x,z+.41,1.08,.16,1.94,.14,pine)
   }
   function shelf(x,z,w,count){
    wall(x,z,w,.86,.61,3.58,oak);
    for(let i=0;i<4;i++){
     const y=.76+i*.69;
     wall(x,z+.53,w+.05,.32,y-.09,y,plank,1);
     for(let j=0;j<count;j++){
      const m=(j*31+i*7)%17,offset=x-w/2+.18+(j+.5)*(w-.36)/count;
      wall(offset,z+.53,(w-.36)/count*.93,.24,y,y+.36+m*.014,colors[(m+i)%6],1)
     }
    }
    strip(x,z,w+.23,1.35,3.58,.13,plank)
   }
   if(music){
    // Upright with an illustrated keyboard, music stand and open score.
    wall(0,.37,8.48,6.51,.59,.63,clay);wall(0,.37,8.02,6.07,.63,.66,'#e0b65f');
    wall(0,.37,7.77,5.83,.66,.68,'#a34536');
    wall(0,-2.36,6.49,1.53,.61,3.51,mahogany);
    strip(0,-2.36,6.78,1.73,3.51,.2,oak);
    wall(0,-1.23,6.46,1.12,1.94,2.21,mahogany);
    for(const s of [-1,1]){
     wall(s*3.03,-.89,.32,.49,.65,2.31,oak);wall(s*3.03,-1.21,.38,1.21,2.22,2.49,mahogany);
     wall(s*.69,-1.52,1.32,.19,2.53,3.58,ivory);
     for(let n=0;n<6;n++)strip(s*.7,-1.41,1.01,.035,2.69+.128*n,.029,ink,1)
    }
    for(let j=0;j<28;j++){
     const x=-2.7+j*.2;
     wall(x,-1.13,.185,.96,2.21,2.29,ivory,1);
     if(![2,6].includes(j%7))wall(x+.1,-1.36,.117,.59,2.29,2.4,'#1c2633',1)
    }
    for(const s of [-1,0,1])strip(.37*s,-1.23,.16,.53,.85,.11,ochre);
    for(const s of [-1,1])wall(s*1.14,.84,.16,.9,.68,1.42,mahogany);
    strip(0,.84,2.66,1.09,1.42,.22,mahogany);
    shelf(5.41,-4.23,3.41,9);
    for(const x of [-6.25,-4.64,4.64,6.25])for(const z of [.02,2.53])chair(x,z);
    plane(-5.3,-4.71,4.1,1.59,2.24,0,oak);plane(-5.3,-4.67,3.88,1.71,2.01,0,'#2e5651');
    for(let j=0;j<5;j++)strip(-5.3,-4.62,3.43,.04,2.22+j*.21,.025,ivory);
    for(let j=0;j<5;j++){
     const x=-6.66+j*.64,y=2.21+[0,.21,.42,.21,.63][j];
     wall(x,-4.58,.22,.07,y-.06,y+.06,ivory);wall(x+.09,-4.58,.05,.07,y,y+.49,ivory)
    }
   }else{
    for(const x of [-5.06,0,5.06])shelf(x,-4.25,4.81,15);
    for(const x of [-4.26,4.26]){
     for(const z of [-1.12,2.09]){
      for(const s of [-1,1])wall(x+s*1.87,z,.18,1.36,.58,1.55,oak);
      strip(x,z,4.44,1.68,1.55,.14,plank);
      for(const s of [-1,1]){
       chair(x+s*1.05,z+1.15);
       strip(x+s*1.05,z,1.17,.92,1.69,.06,teal);
       for(const side of [-1,1])strip(x+s*1.05+side*.27,z,.51,.82,1.75,.038,ivory)
      }
      wall(x,z-.36,.09,.09,1.69,2.41,mahogany);wall(x,z-.36,.73,.47,2.32,2.56,'#246652')
     }
    }
    wall(0,-.11,.7,3.02,.58,1.17,oak);
    for(let j=0;j<5;j++)strip(0,-1.3+j*.57,.75,.49,1.17,.16,colors[j])
   }
   const cover=surfaces.length;
   wall(0,5,16,.23,.55,h,paint);
   for(let y=.78;y<h;y+=.33)plane(0,5.12,16,y,.036,0,oak,2);
   for(const s of [-1,1]){
    for(const x of [2.41,4.56,6.71])windowAt(x*s,5.15,1.37,1.37,2.17,0,ivory);
    wall(s*8,5,.31,.52,.46,h,ivory)
   }
   porch(0,5.15,3.12,.54);wall(0,5.38,2.88,.21,3.66,4.33,ivory);
   roof(0,0,17,11,h,2.2,cap,.105);stack(5.85,-.37,h+1.48);
   for(const f of surfaces.slice(cover))f.cover=true;
   break
  }
  // River villages. The schoolroom and duplex open from the same world camera.
  case 'duplex':case 'reportroom':case 'riverclass':{
   const report=type==='reportroom',school=report||type==='riverclass',w=school?16:21,d=school?9.4:10,h=4.14;
   wall(0,0,w+.3,d+.3,0,.52,stone);
   for(let j=0;j<20;j++)strip(0,-d*.5+(j+.5)*d/20,w,d/20,.52,.06,j%2?'#dca876':'#d19762');
   const color=school?'#d09a5e':'#ac7046',cap=school?slate:'#9c4735',panel=school?'#efe0b6':'#e5c597';
   wall(0,-d/2,w,.26,.56,h,panel);
   for(const s of [-1,1]){
    wall(s*w/2,0,.22,d,.56,h,color);
    for(const z of [-2.7,.1,2.7]){
     windowAt(s*(w/2+.12),z,1.43,1.31,1.9,s*PI/2);
     windowAt(s*(w/2-.12),z,1.43,1.31,1.9,-s*PI/2)
    }
    if(!school){
     const x=s*5.2;
     wall(x,-.35,5,.19,.53,3.04,'#dec096');
     wall(s*2.7,-2.61,.2,4.7,.54,3.04,'#e9d8b7');
     wall(x,-3.49,3.21,1.95,.58,1.04,s===1?teal:clay);
     strip(x+s,-3.45,.84,1.75,1.04,.18,ivory);
     wall(x,1.75,2.5,1.42,.58,1.52,wood);
     strip(x,1.75,2.65,1.48,1.52,.1,plank);
     for(const i of [-1,1])wall(x+i*1.95,1.75,.71,.85,.58,1.16,teal);
     wall(s*1.41,-3.92,1.65,1.78,.57,3.18,ivory);
     wall(s*1.41,-3.01,.92,.11,1.04,1.81,ink);
     wall(s*9.4,-3.95,1.5,1.6,.57,2.8,wood)
    }
   }
   if(school){
    wall(0,-4.43,6.32,.19,1.28,3.66,wood);
    plane(0,-4.31,6.03,1.4,2.14,0,'#2c554c');
    strip(0,-4.18,6.28,.27,1.29,.1,trim);
    // Chalk lines on the board, drawn as two simple geometric figures.
    function chalk(a,b){
     const u=b[0]-a[0],v=b[1]-a[1],t=.041/Math.hypot(u,v);
     const pt=(p,k)=>[p[0]-k*v*t,p[1]+k*u*t,-4.292];
     polygon([pt(a,-1),pt(a,1),pt(b,1),pt(b,-1)],ivory)
    }
    if(report){
     const segments=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[0,0,1,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5],[.5,.75,.5,.25],[0,.4,1,.4],[0,.6,1,.6]];
     const digits={'2':'01643','0':'012345','9':'501623','3':'01236','+':'67','=':'89'};
     [...'20+9+2+2=33'].forEach((n,i)=>{
      const pt=(u,v)=>[(i-5)*.51+(u-.5)*.32,2.01+v*.93];
      for(const k of digits[n]){
       const [a,b,c,d]=segments[k];chalk(pt(a,b),pt(c,d))
      }
     })
    }else{
    for(const shape of [[[-2.36,1.85],[-2.36,3.06],[-.44,1.85]],[[.46,1.85],[.46,3.06],[2.28,3.06],[2.28,1.85]]])
     shape.forEach((v,i)=>chalk(v,shape[(i+1)%shape.length]));
    chalk([.46,1.85],[2.28,3.06]);
    }
    strip(-5.3,-3.61,2.66,1.24,1.6,.12,pine);
    strip(-5.64,-3.61,.87,.7,1.72,.05,ivory);
    wall(6.7,-2.815,.85,.07,1.1,1.97,dark);
    if(report){
     // One sheet per reported result. Sorting is illustrative, without seating data.
     const palette=liman.grades;
     let number=0;
     for(let row=0;row<3;row++)for(let col=0;col<6;col++){
      const x=(col-2.5)*2.3+(col<2?-.61:col>=4?.61:0),z=-1.73+row*2.18;
      for(const sign of [-1,1]){
       wall(x+sign*.82,z,.11,.86,.58,1.44,wood);
       wall(x+sign*.82,z+.92,.11,.47,.58,1.04,wood)
      }
      wall(x,z-.4,1.7,.11,.82,1.47,wood);
      strip(x,z,2.07,1.13,1.43,.12,'#895433');
      strip(x,z+.94,1.92,.52,1.01,.12,pine);
      strip(x,z+1.15,1.92,.12,1.13,.41,wood);
      for(const sign of [-1,1]){
       if(number>=33)break;
       const cx=x+.489*sign,grade=palette.findIndex(g=>number<g.end),start=surfaces.length;
       strip(cx,z,.79,.91,1.55,.045,palette[grade].color);
       for(let j=0;j<3;j++)strip(cx-.04,z-.17+.14*j,j===2?.32:.48,.042,1.596,.011,'#fff5ce');
       for(const face of surfaces.slice(start)){face.grade=grade;face.work=number}
       number++;
      }
     }
    }else for(const x of [-4.3,0,4.3])for(let j=0;j<3;j++){
     const z=-1.52+1.94*j;
     for(const side of [-1,1])wall(x+side*1.14,z,.18,.81,.58,1.41,wood);
     wall(x,z-.39,2.69,.13,.9,1.41,wood);
     strip(x,z,2.93,1.04,1.41,.12,plank);
     strip(x-.6,z,.74,.56,1.53,.036,ivory);
     strip(x+.61,z,.72,.56,1.53,.035,j===0?'#ab5735':teal);
     for(const side of [-1,1])wall(x+side*1.14,z+.87,.18,.47,.58,1.06,wood);
     strip(x,z+.87,2.64,.52,.99,.1,pine);
     strip(x,z+1.08,2.64,.1,1.09,.47,wood)
    }
    wall(-5.3,-3.61,2.48,1.08,.61,1.59,wood);
    wall(6.7,-3.59,1.62,1.5,.57,3.28,ivory)
   }else wall(0,0,.28,d,.56,3.76,'#ebc48c');
   const cover=surfaces.length;
   wall(0,d/2,w,.23,.55,h,color);
   for(let y=.8;y<h;y+=.32)plane(0,d/2+.12,w,y,.038,0,'#855036',2);
   for(const s of [-1,1]){
    for(const x of (school?[2.36,4.45,6.53]:[1.64,4.12,8.94]))windowAt(s*x,d/2+.14,1.37,1.36,1.89,0,ivory);
    strip(s*w/2,d/2,.32,.41,.53,h-.54,ivory);
    if(!school){porch(6.52*s,d/2+.12,2.6,.55);stack(s*1.59,-1.7,h+1.36)}
   }
   if(school){
    porch(0,d/2+.16,3.15,.56);stack(6.31,-.57,h+1.47);
    wall(0,d/2+.31,2.33,.16,3.44,4.11,teal)
   }
   roof(0,0,w+.94,d+.92,h,2.16,cap,.1);
   for(const f of surfaces.slice(cover))f.cover=true;
   break
  }
  case 'miraschool':{
   // Sections measured along the first exterior edge of the footprint at Mira 2.
   const wing=(x,z,w,d,n,m,front=false)=>{
    const h=body(x,z,w,d,2,'#bb7252',n,{win:2.33,step:3.64,wh:2.08,sideCols:m,skip:(i,j)=>front&&!j&&(i===6||i===7)});
    wall(x,z,w+.59,d+.52,h,h+.44,slate);
    strip(x,z,w-.46,d-.46,h+.44,.11,'#89908a');
    for(let i=0;i<Math.floor(w/11);i++)wall(x+(i-(Math.floor(w/11)-1)/2)*10,z-1.6,1.7,1.05,h+.54,h+1.27,stone);
   };
   wing(49,-15.58,26.8,19.65,6,4);
   wing(42.97,-2.78,11.67,6.25,3,2);
   wing(18.5,8.91,37,17.82,10,4,true);
   wing(49.68,9.96,25.39,15.77,7,3);
   wall(26,18.16,8.79,1.19,.25,8.5,trim);
   for(let i=-1;i<2;i++)windowAt(26+i*2.29,18.78,4.32,2.05,3.12);
   porch(26,18.77,6.15,.68);
   strip(26,20,7.14,3.4,3.42,.36,teal);
   break
  }
  case 'student':{
   yard(0,0,29,18);
   wall(-2,-2.6,20,9.4,.05,.79,stone);
   for(let i=-4;i<=4;i++)strip(-2+i*2.34,-2.6,2.27,9.3,.79,.11,plank,0);
   for(const s of [-1,1]){
    for(let j=0;j<5;j++)strip(-2,-2.6+s*4.55,20,.31,.89+j*.32,.29,j%2?pine:wood,0);
    for(let i=-3;i<=3;i++)wall(-2+i*3.23,-2.6+s*4.55,.24,.23,2.48,4.58,pine);
    strip(-2,-2.6+s*4.55,20,.33,4.58,.26,wood,0);
    for(const x of [-11.7,-8.44,-5.24,-2,1.24,4.44,7.7]){
     const face=(q,y)=>[x+q,4.67+y,-2.6+s*4.84];
     polygon([face(-.16,0),face(.16,0),[x+.16,7.07,-2.6],[x-.16,7.07,-2.6]],plank);
     polygon([face(.16,-.25),face(.16,0),[x+.16,7.07,-2.6],[x+.16,6.82,-2.6]],wood)
    }
   }
   strip(-2,-2.6,20,.27,6.75,.32,pine,0);logs(3,5.9,10,4);
   for(let i=0;i<6;i++)strip(-7,5.72,7.5,2.6,.06+i*.25,.19,i%2?pine:plank);
   wall(11,0,3.9,3.68,.04,2.7,teal);roof(11,0,4.21,4,2.7,.8,slate);
   break
  }
  case 'orchard':{
   yard(0,0,36,19);cottage(-9,-1,13,7,1,wood,clay,5);
   for(let j=0;j<6;j++)strip(7.9,-6.8+2.42*j,15,1.62,.08,.23,j%2?'#879048':'#9a9342',0);
   for(const x of [1,5.5,10,14.5])for(const z of [-7,6]){
    wall(x,z,.51,.51,.12,2,wood);wall(x,z,3.38,3.42,1.49,3.2,'#62845b');wall(x,z,2.47,2.52,3.18,4.2,'#7c9852')
   }
   for(const x of [-14,-9,-4])strip(x,6.8,4,1.6,.1,1.32,plank,0);
   break
  }
  case 'rafts':case 'woodbarge':{
   const boat=type==='woodbarge';
   if(boat){
    wall(0,0,46,9.9,0,1.85,ink);
    wall(0,0,45.68,9.55,1.85,2.04,'#b07553');
    for(const s of [-1,1])wall(0,s*4.77,46,.32,1.8,3.06,slate);
    wall(-20.1,0,4.5,6.4,2.05,4.55,ivory);
    for(let i=-1;i<=1;i++)windowAt(-20.1+i*1.21,3.23,3.27,.85,.81);
    strip(-20.1,0,5.08,6.8,4.55,.27,slate)
   }
   for(const z of boat?[-2.08,2.08]:[-5.6,0,5.6]){
    const y=boat?2.06:.08;
    for(let h=0;h<4;h++){
     const n=8-h,len=boat?36:39-h*2;
     for(let i=0;i<n;i++)strip(boat?1:0,z+(i-(n-1)/2)*.49,len,.46,y+h*.45,.45,(h+i)%2?pine:plank,0);
    }
    for(const x of [-15,-5,5,15]){
     strip(x,z,.36,2.65,y+1.8,.08,dark,0);
     for(const s of [-1,1])strip(x,z+s*1.82,.33,.23,y,1.55,dark,0)
    }
   }
   break
  }
  case 'piles':case 'wharf':case 'magoCrane':case 'forestquay':{
   const timber=type==='forestquay',crane=type==='magoCrane'||timber,early=type==='piles';
   for(let i=-5;i<=5;i++)for(let j=-1;j<2;j++)wall(i*4.32,j*5,.67,.67,0,early&&i>1?2.45:1.55,wood);
   for(let i=-5;i<=(early?1:5);i++)strip(i*4.32,0,.79,13,1.55,.55,pine,0);
   for(let i=-14;i<=(early?-4:14);i++)strip(i*1.55,0,1.51,13,2.1,.29,i%2?plank:ochre,0);
   if(early){
    const start=surfaces.length;logs(-11,.5,8,3);
    for(const f of surfaces.slice(start))for(const p of f.p)p[1]+=2.39
   }else if(crane){
    for(const x of [-4,4])for(const z of [-3,3])wall(x,z,1.12,1.14,2.36,9.95,'#b76b3d');
    wall(0,0,10.6,8.35,9.55,10.91,ochre);wall(0,0,5.02,4,10.91,17.1,clay);
    wall(3.63,.65,3.54,4.14,11.31,15.87,ochre);windowAt(3.56,2.78,13.07,2.63,2.36);
    for(const z of [-1,1]){
     polygon([[-9,15.2,z],[16,23.5,z],[16,25,z],[-9,16.75,z]],'#d59543');
     polygon([[0,17,z],[0,20,z],[16,24.7,z]],'#b7673a')
    }
    strip(15.7,0,.21,.23,8,16.46,dark,0);
    wall(15.7,0,2.9,3.25,5.3,8.07,pine);
    if(timber){
     const first=surfaces.length;
     for(const x of [-15,12])for(const z of [-3.4,-1.23,.94,3.11])logs(x,z,12,8);
     for(const f of surfaces.slice(first))for(const p of f.p)p[1]+=2.39
    }else for(let i=0;i<5;i++)wall(-17+i*2.3,1.4,2.15,3.2,2.4,4.13+i%2*1.3,plank)
   }else{
    for(const x of [-16,-12,-8,3,7,11])for(const z of [-2,1.52])wall(x,z,3.75,3.21,2.39,x>0?4.8:5.54,x>0?pine:wood);
    for(let i=-3;i<=3;i++)wall(i*6.86,-6,.62,.65,2.39,3.55,dark)
   }
   break
  }
  case 'cooperage':{
   yard(0,0,36,23);shed(-3,-4.75,26,10.44,6.17,pine,slate);
   gate(-3,.5,5,4.2,teal);stack(-10,-5,7.37);
   for(const x of [-13,-9,3,7])windowAt(x,.52,1.9,2.21,1.66);
   shed(14,-4,5.72,12,4.41,ochre,clay);
   for(let j=0;j<2;j++)for(let i=0;i<8;i++){
    const x=-13.5+3.68*i,z=4.36+j*3.48;
    const ring=(r,y)=>Array.from({length:8},(_,n)=>[x+r*Math.cos(n*PI/4),y,z+r*Math.sin(n*PI/4)]);
    const top=ring(1.12,2.85),mid=ring(1.27,1.51),base=ring(1.12,.06);
    for(let n=0;n<8;n++){
     const m=(n+1)%8;
     polygon([base[n],base[m],mid[m],mid[n]],pine,.73+.04*n);
     polygon([mid[n],mid[m],top[m],top[n]],ochre,.78+.04*n);
    }
    polygon(top,plank)
   }
   break
  }
  case 'cinema':{
   // A miniature stage, not a reconstruction of a particular venue.
   wall(0,0,10.6,11.7,0,.26,'#95634b');
   for(let j=0;j<20;j++)strip(0,-5.51+j*.57,10.52,.55,.26,.05,j%2?'#d3a66f':'#e0b883');
   for(const x of [-4,4]){
    wall(x,-4.58,.22,.38,.31,5.48,ink);
    wall(x,-4.58,.55,2.1,.31,.52,ink)
   }
   wall(0,-4.52,8.48,.21,.94,5.49,ink);
   plane(0,-4.39,7.96,1.19,4.06,0,'#e1d5bc',0);
   // Original landscape on the lit screen, masked by the blank screen until switched on.
   const start=surfaces.length;
   plane(0,-4.36,7.96,1.19,4.06,0,'#9ccfce',0);
   const screen=(xy,z,col)=>polygon(xy.map(([x,y])=>[x,y,z]),col);
   const fan=(pos,col)=>{
    for(let i=0;i<20;i++)polygon([pos(0,0),pos(1,i*PI/10),pos(1,(i+1)*PI/10)],col)
   };
   const disc=(x,y,r,z,col)=>fan((k,a)=>[x+k*r*Math.cos(a),y+k*r*Math.sin(a),z],col);
   disc(2.42,4.14,.67,-4.34,'#fff0ad');
   for(const [x,y,w] of [[-2.65,3.8,1.33],[-.65,4.38,1.95],[1.68,3.59,2.3],[3.32,3.21,.66]])
    screen([[x-w,2.39],[x,y],[x+w,2.39]],-4.32,'#427e79');
   plane(0,-4.3,7.96,1.19,1.37,0,'#387587',0);
   screen([[-2.8,2.23],[-.28,2.23],[-.6,1.86],[-2.47,1.86]],-4.26,ink);
   plane(-1.48,-4.24,1.32,2.23,.56,0,ivory);
   plane(-1.4,-4.22,1.69,2.77,.093,0,clay);
   for(const x of [-1.88,-1.47,-1.06])plane(x,-4.21,.19,2.43,.2,0,ink);
   for(let i=0;i<5;i++)plane(2.35,-4.23,1.25-i*.18,2.33-i*.24,.08,0,'#f9d99b');
   for(const f of surfaces.slice(start))f.projection=true;
   for(let i=0;i<4;i++)for(const x of [-2.32,2.32]){
    const z=-1.85+1.23*i;
    for(const side of [-1,1])wall(x+side*1.35,z,.16,.47,.3,.79,dark);
    wall(x,z,3.42,.51,.79,.91,wood);wall(x,z+.27,3.42,.12,1.03,1.42,pine);
    for(const s of [-1,1])wall(x+s*1.49,z+.24,.11,.13,.48,1.44,dark)
   }
   wall(0,4,.93,1.25,.31,1.49,teal);wall(0,4,1.31,1.71,1.49,1.62,ink);
   wall(0,4,.97,1.36,1.62,2.38,slate);wall(0,3.16,.52,.52,1.91,2.28,ink);
   for(const z of [3.51,4.6]){
    const wheel=(r,x,col)=>fan((k,a)=>[x,2.73+k*r*Math.cos(a),z+k*r*Math.sin(a)],col);
    for(const s of [-1,1]){wheel(.49,s*.125,ink);wheel(.38,s*.14,stone);wheel(.1,s*.15,ink)}
   }
   for(const x of [-3.6,3.6]){
    wall(x,4,1.75,1.12,.31,1.43,pine);
    for(const s of [-1,1])wall(x+.49*s,4,.09,1.14,.31,1.46,ink)
   }
   break
  }
  case 'poultry':{
   yard(0,0,46,25);
   const coop=(z,col)=>{
    wall(0,z,37,8.5,.04,.47,stone);
    wall(0,z-4.05,36.6,.38,.47,3.25,plank);
    for(const x of [-18,18]){
     wall(x,z,.44,8.35,.47,3.25,ochre);
     plane(x*1.015,z,3.23,.46,2.42,x<0?-PI/2:PI/2,teal,0)
    }
    for(const a of [-2.5,0,2.5]){
     wall(0,z+a,33,.52,.47,.78,'#b67b50');
     for(let i=-4;i<=4;i++)wall(i*3.85,z+a,.42,.8,.78,1.14,ivory,1)
    }
    const start=surfaces.length;
    wall(0,z+4.05,36.6,.38,.47,3.25,plank);
    for(let i=-7;i<=7;i++)windowAt(i*2.33,z+4.25,1.65,1.43,.94);
    roof(0,z,37.7,9,3.25,1.8,col,.035);
    for(const x of [-13,-6.5,0,6.5,13]){
     wall(x,z,.88,.79,4.7,6,grey);wall(x,z,1.25,1.09,6,6.23,ivory)
    }
    for(const f of surfaces.slice(start))f.cover=true
   };
   coop(-6,slate);coop(6,'#a95841');
   strip(-20.2,0,2.9,24,.056,.03,'#a48b6e');
   for(const z of [-8,-3,3,8]){
    wall(21,z,2.32,2.32,.06,5.9,'#94abab');roof(21,z,2.6,2.6,5.9,1,slate,.47);
    strip(21,z,2.47,2.47,3.3,.19,ivory)
   }
   break
  }
  case 'villagehall':{
   yard(0,0,27,15);
   const h=cottage(0,-1.2,22,10,1,'#c8824e',teal,7,{step:4,wh:2.34});
   stack(-7,0,h+1.7);
   wall(0,4.32,6,1.62,0,h+.5,ochre);
   roof(0,4.32,7,3.43,h+.5,1.18,slate,.09);
   porch(0,5.15,3.64,.72);
   for(const x of [-2.41,2.41])plane(x,5.19,.87,1.18,1.63,0,'#87392f');
   for(const x of [-8,8]){wall(x,5,.96,.96,0,1.03,wood);strip(x,5,1.15,1.15,1.03,.22,teal)}
   break
  }
  case 'homestead':case 'barn':{
   const first=type==='homestead';
   yard(0,0,29,17);
   if(first){cottage(-5,-1,15,8,1,pine,slate,5);stack(-9,-1,5.2);logs(7,-3,9,5)}
   else{shed(0,-2,23,9,4.67,wood,clay);for(const x of [-6,6])gate(x,2.56,6,3.84,teal)}
   for(let i=0;i<6;i++)strip(5,3.3+i*.72,12,.51,.05,.22,i%2?teal:'#829452');
   for(const x of [-13.5,13.5])for(let i=0;i<9;i++)strip(x,-7+1.76*i,.17,.17,0,1.35,wood);
   for(const x of [-13.5,13.5])for(const y of [.5,1.11])strip(x,0,.14,14.4,y,.13,plank);
   break
  }

  case 'thirty':{
   // Thirty dwellings in one symbolic block. Keep detail low at district scale.
   for(let j=0;j<5;j++)for(let i=0;i<6;i++){
    const x=(i-2.5)*14.4,z=(j-2)*13.1+(j>=3?2:0);
    const k=(i+j*2)%5;
    wall(x,z,10.5,7.2,0,3.55,[wood,'#bd8653',pine,'#c89461','#bb865b'][k]);
    roof(x,z,11.3,7.95,3.5,2,[slate,clay,teal,'#7c7261',slate][k],.08);
    for(const dx of [-3.23,3.23])windowAt(x+dx,z+3.65,1.1,1.37,1.52);
    wall(x,z+3.82,1.42,.46,.34,2.68,dark,1);
    strip(x,z+4.41,2.3,1.74,0,.39,stone);
    strip(x-3,z-1.42,.67,.67,4.52,1.53,clay)
   }
   break
  }
  case 'generator':case 'bake':case 'bunk':case 'timberoffice':{
   const office=type==='timberoffice',bunk=type==='bunk',station=type==='generator';
   const w=office?34:bunk?31:station?24:17;
   if(station){
    shed(0,0,w,12,5.25,'#b48657',slate);gate(0,6.1,5,4.18,teal);
    for(const x of [-9,-5,5,9])windowAt(x,6.09,2.4,1.64,1.89);
    wall(-9,-2,.68,.68,5.3,11,ink);wall(-9,-2,1.08,1.08,10.8,11.14,grey);
    strip(7,-2,2,2,5.9,1.98,grey)
   }else{
    const h=cottage(0,0,w,10,1,office?'#ba723e':bunk?wood:ochre,office?teal:clay,office?11:bunk?9:5);
    if(office){
     wall(0,5.5,6.5,1.66,0,h+.66,pine);
     roof(0,5.1,7.34,4.21,h+.57,1.43,teal,.045);
     porch(0,6.37,4.94,.72);plane(2.23,6.39,1.36,2.06,1.1,0,'#933d2e')
    }else if(bunk){for(const x of [-10,-3,6,12])stack(x,0,h+1.4)}
    else{wall(-6,-1,1.39,1.34,h,9,clay);wall(-6,-1,1.7,1.7,8.74,9.24,stone);logs(6,7,5,4)}
   }break
  }
  case 'foundation':{
   for(let i=0;i<4;i++)wall((i-1.5)*10,0,.54,11,0,.84,stone);
   for(const z of [-5.27,0,5.27])wall(0,z,30.5,.57,0,.85,grey);
   for(let i=0;i<6;i++)strip(1,8,7.6,1.87,i*.22,.2,wood);
   break
  }
  case 'derricks':{
   for(const [x,z] of [[-11,1],[9,-1]]){
    wall(x,z,8,8,0,.56,wood);
    for(const s of [-1,1])for(const t of [-1,1]){
     const p=(u,v)=>[x+s*(3-u*.98),u*6,z+t*(3-u*.98)+v];
     polygon([p(0,-.28),p(0,.28),p(2.8,.18),p(2.8,-.18)],ink);
     polygon([p(0,0),[x+s*2.52,0,z+t*3],[x-s*.18,16.8,z+t*.26],p(2.8,0)],wood);
    }
    for(let i=0;i<6;i++){
     const w=6.5-i*.96;
     wall(x,z,w,w,i*3,i*3+.26,clay);
     for(const s of [-1,1])if(i<5){
      const a=i%2?1:-1,b=w/2,d=b-.48;
      polygon([[x-a*b,3*i,z+s*b],[x-a*(b-.4),3*i,z+s*b],[x+a*d,3*i+3,z+s*d],[x+a*(d+.4),3*i+3,z+s*d]],wood)
     }
    }
    wall(x,z,.62,.62,.56,16.9,grey);wall(x,z,2.32,2.32,16.77,17.41,teal)
   }
   shed(0,3,10,6,3.21,ochre,slate);gate(0,6.06,2.62,2.5,teal);
   break
  }
  case 'airlift':{
   // Civil cargo helicopter. Cross-sections run from the glazed nose to the tail.
   yard(0,0,36,29);
   const red='#c8572d',blue='#34535e',snow='#f4edd8';
   const circle=(a,r)=>[Math.cos(a)*r,.06,Math.sin(a)*r];
   for(let i=0;i<32;i++){
    const a=PI*i/16,b=PI*(i+1)/16;
    polygon([circle(a,10.32),circle(b,10.32),circle(b,10),circle(a,10)],ivory)
   }
   for(const x of [-2,2])strip(x,0,.46,6,.06,.02,ivory);
   strip(0,0,4,.45,.06,.02,ivory);
   const ring=(x,h,r,d)=>Array.from({length:12},(_,i)=>[x,h+r*Math.sin(i*PI/6),d*Math.cos(i*PI/6)]);
   const sections=[[-7.6,2.32,.32,.5],[-6.93,2.39,1.19,1.44],[-5.65,2.51,1.64,1.71],[-4.7,2.53,1.7,1.79],[.5,2.53,1.7,1.79],[2.5,2.7,1.23,1.32],[4.3,2.97,.71,.72],[11.3,3.48,.29,.29],[12.35,5.61,.26,.23]].map(s=>ring(...s));
   for(let i=1;i<sections.length;i++)for(let j=0;j<12;j++){
    const a=sections[i-1],b=sections[i],k=(j+1)%12;
    const col=i<=3&&j<6?blue:i===8||i===1||i<=6&&(j===0||j===5||j>=7&&j<=10)?red:snow;
    polygon([a[j],a[k],b[k],b[j]],col,.83+.17*Math.sin(j*PI/6))
   }
   for(const s of [-1,1]){
    for(let i=0;i<4;i++)plane(-3.92+i*1.16,s*1.83,.72,2.6,.68,0,blue,0);
    wall(-1.5,s*.66,4.8,1.06,3.87,4.8,stone);
    wall(-1,s*1.73,6,.63,1.39,1.95,red);
    for(const x of [-5.5,1]){
     const z=s*(x===1?2.02:.58);
     wall(x,z,.48,.36,.1,.76,ink);wall(x,z,.16,.17,.43,2.15,grey)
    }
   }
   wall(-1.4,0,.35,.35,4.2,5.94,ink);
   for(let i=0;i<5;i++){
    const a=i*PI*.4+.24,blade=(r,w)=>[-1.4+r*Math.cos(a)-w*Math.sin(a),5.87,r*Math.sin(a)+w*Math.cos(a)];
    for(const [start,end,col] of [[.1,9.66,ink],[9.66,10.15,ochre]])polygon([blade(start,-.2),blade(start,.2),blade(end,.2),blade(end,-.2)],col)
   }
   for(const a of [0,2.094,4.189]){
    const p=(r,w)=>[12.33+Math.cos(a)*r,5.38+Math.sin(a)*r+w,.35];
    polygon([p(0,-.12),p(0,.12),p(1.71,.12),p(1.71,-.12)],ink)
   }
   for(const [x,z] of [[-14,6],[-14,8],[-12,8],[12,8]]){wall(x,z,1.76,1.71,.05,1.54,pine);strip(x,z,.19,1.76,1.54,.06,ivory)}
   break
  }
  case 'twolevels':{
   // Only the two storeys and their functions are documented.
   const wallCol='#d9b477';
   wall(0,0,31,13,0,.53,stone);
   wall(0,-6.2,30,.6,.53,9.73,wallCol);
   for(const s of [-1,1]){
    wall(s*14.77,0,.54,12.5,.53,9.73,wallCol);
    for(const y of [1.71,6.52])for(const z of [-3.6,0,3.6])windowAt(s*15.05,z,y,2,2.22,s*PI/2)
   }
   wall(0,0,30,12.74,5.08,5.47,grey);
   wall(1.2,0,.46,12,.53,5,wallCol);
   for(const x of [-10,-4]){
    wall(x,1,4.22,3.46,.53,1.1,stone);
    wall(x,1,3.68,3,1.1,2.91,teal);
    wall(x,1,2.58,2.5,2.91,3.44,grey);
    wall(x,1,3.7,3.24,3.44,4.16,clay);
   }
   for(const x of [-10,-3,4,11]){
    wall(x,1,5.4,2.33,5.47,6.64,teal);
    wall(x,1,5.84,2.5,6.64,6.87,ivory);
    wall(x,1,2.72,1.57,6.87,8.06,grey);plane(x,1.8,1.77,7.25,.55,0,ink)
   }
   const cut=surfaces.length;
   wall(0,6.14,30,.57,.53,9.73,wallCol);
   for(let i=-4;i<=4;i++)for(const y of [1.72,6.55])if(i||y>6)windowAt(i*3.23,6.46,y,2.09,2.24);
   for(const y of [5.06,9.54])strip(0,6.5,30.18,.27,y,.37,ivory);
   porch(0,6.45,4,.55);wall(0,0,31,13.3,9.73,10.14,slate);
   for(const x of [-11,-7,7,11])wall(x,-3,1.05,1.17,10.14,11.73,grey);
   for(let i=cut;i<surfaces.length;i++)surfaces[i].cover=true;
   break
  }

  case 'tents':case 'survey':case 'trench':{
   if(type!=='tents'){
    for(let i=0;i<4;i++)wall(-8-i*1.71,-4-i*1.4,28-i*4,25-i*4,i*1.16,i*1.16+1.24,['#a18663','#b6956d','#8a806b','#989463'][i]);
    for(let j=0;j<3;j++){
     const x=1.6+j*4;
     strip(x,4,1.8,20,.02,.095,'#947458',0);
     for(const z of [-6.4,12.7]){wall(x,z,.24,.24,0,1.3,wood);wall(x,z,1.24,.14,1.03,1.52,plank)}
    }
   }
   if(type==='trench')break;
   for(const [x,z] of type==='tents'?[[-11,0],[-1,-1.7],[10,.6]]:[[13,-9]]){
    wall(x,z,7.6,6,0,.24,wood);
    wall(x,z,6.6,5.6,.24,1.29,'#9b8a5c');roof(x,z,7.15,6,1.28,2.31,'#b3a073',.012);
    polygon([[x-1.42,1.38,z+2.84],[x+1.42,1.38,z+2.84],[x,1.38,z+.03]],ink);
    wall(x,z+2.86,1.42,.09,.19,1.32,ink);
    wall(x-2,z-.9,.2,.2,1.32,4.81,dark);wall(x+3.16,z+3.46,1.61,.91,0,.76,wood)
   }
   break
  }
  case 'taiga':case 'burnt':case 'cottages':case 'mixed':{
   const row=type==='taiga'||type==='burnt';
   const coords=row?[-40,-24,-8,8,24,40].map(x=>[x,0]):type==='mixed'?[[-9,-4],[11,4]]:[[-14,-3],[0,2],[14,-3]];
   for(const [i,[x,z]] of coords.entries()){
    if(type==='burnt'){
     wall(x,z,12,8,0,.21,'#514c40');
     for(let j=0;j<3;j++)strip(x,z-3+j*2.7,10,.53,.2,.35,dark,0);
     wall(x-3,z,1,1,0,2+i%3,'#76533d');
    }else{
     const tall=type==='mixed'&&!i;
     const h=cottage(x,z,tall?21:11.35,tall?9:7,tall?2:1,tall?plank:i%2?pine:wood,i%2?slate:'#835444',tall?7:3);
     stack(x-3,z,h+1.42);
     if(!tall)logs(x+4,z+5.12,2.7,2)
    }
   }
   break
  }
  case 'tiny':case 'geology':case 'bath':case 'posthut':case 'radiohub':{
   const w=type==='tiny'?11:type==='geology'?21:15;
   const h=cottage(0,0,w,8,1,type==='posthut'?'#6a9c99':pine,slate,w===21?7:5);stack(-3,0,h+1.28);
   if(type==='posthut'){
    wall(-3.23,4.18,1.11,.45,1.46,2.71,'#33618c');plane(-3.23,4.43,.88,2.33,.16,0,ivory);
   }else if(type==='geology'||type==='radiohub'){
    wall(w*.58,2,.29,.29,0,10.43,dark);
    for(let j=0;j<3;j++)wall(w*.58,2,2.8,.22,8+j,.18+8+j,wood);
    for(let j=0;j<4;j++)wall(-w*.54,-3+j*1.4,1.31,1.14,0,.86,plank)
   }else if(type==='bath'){shed(10,0,5,7,3.8,wood,grey);logs(10,5,4,5)}
   break
  }
  case 'cruisers':case 'four':{
   for(const z of [-9,9])for(const x of [-16,16]){
    if(type==='cruisers'&&x>0&&z>0){logs(x,z,8,4);continue}
    const h=cottage(x,z,28,8.5,1,type==='four'?ochre:wood,z>0?clay:slate,9);
    for(const dx of [-8,8])stack(x+dx,z,h+1.48)
   }break
  }
  case 'trailers':{
   for(const z of [-6,3])for(const x of [-10.5,0,10.5]){
    for(const dx of [-2.7,2.7])wall(x+dx,z,.62,3.3,0,.68,ink);
    wall(x,z,8,3.1,.58,3.39,z<0?teal:ochre);
    wall(x,z,8.24,3.34,3.38,3.67,slate);
    windowAt(x+1.83,z+1.58,1.54,1.34,1.21);
    porch(x-2,z+1.57,1.88,.62,false)
   }break
  }
  case 'ward':case 'lab':case 'lesnaya':{
   const ward=type==='ward',lab=type==='lab',w=lab?27:34;
   const h=body(0,0,w,11,lab?1:2,ward?'#d9b891':lab?'#9db9af':'#e0b367',11,{skip:i=>i===5});
   roof(0,0,w+.57,11.58,h,2.2,slate,.08);porch(0,5.6,4,.67);
   if(type==='lesnaya'){shed(-7,-12,21,13,7.2,ochre,grey);shed(10,-10,11,8,4,pine,slate)}
   if(ward){wall(0,5.65,3.71,.26,3.63,h+.18,ivory);for(const [w,d] of [[.85,2.45],[2.45,.85]])strip(0,5.85,w,.13,5.7-d/2,d,teal)}
   if(lab)for(const x of [-9,-3,3,9])strip(x,-1,1.1,1.14,h,.97+2,grey);
   break
  }
  case 'rootcellar':case 'pump':{
   const root=type==='rootcellar',w=root?24:13;
   shed(0,-1,w,11,root?3.5:4.34,root?wood:ochre,root?slate:teal);gate(0,4.56,4.11,3.01,teal);
   if(root)for(const x of [-8,0,8])stack(x,-1,4.65);
   else for(const s of [-1,1]){wall(s*8,0,3.3,.77,.43,1.1,slate);wall(s*9.5,3,.78,6,.43,1.1,slate);wall(s*9.5,6,.78,.8,0,1.15,slate)}
   break
  }
  case 'hall':case 'cultural':case 'cherkashina':{
   const wing=(x,z,w,d,n,c,k,side=3)=>{
    const h=body(x,z,w,d,n,c,k,{step:3.85,win:1.88,wh:2.1,sideCols:side});
    wall(x,z,w+.36,d+.36,h,h+.5,slate);strip(x,z,w-.55,d-.55,h+.48,.1,'#9a9488');return h
   };
   if(type==='cherkashina'){
    wing(0,1.52,94.5,15,2,'#dabb8b',30);
    wing(-10,-13,25.63,13.55,2,'#bc7553',8);
    wing(-10,10.64,29.8,3.36,2,ochre,9,1);
    porch(-10,12.4,6,.83);for(let n=-4;n<=4;n++)wall(n*10,3,1.45,1.43,8.88,9.98,grey);
   }else if(type==='hall'){
    shed(0,-4,30,17,9.71,ochre,slate);wing(0,7.5,32,7,1,'#dfae77',9);porch(0,11,5);
    for(let n=-4;n<5;n++)wall(n*3.2,11.38,.25,.58,0,5,ivory)
   }else{
    wing(0,-1,33,30.5,3,'#d9bf9f',10,8);
    wall(0,14.4,10,1.8,.14,12.87,clay);porch(0,15.37,6,.72);
    for(let j=0;j<2;j++)for(const x of [-3,0,3])windowAt(x,15.36,5.2+j*3.81,2.3,2.51)
   }
   break
  }
  case 'diesel':{
   // One source describes two units. Interior layout, wall colours and shape are illustrative.
   wall(0,0,26,15,0,.87,'#88837b');wall(0,-7.12,25.6,.5,.87,6.85,ochre);
   for(const s of [-1,1]){
    wall(s*12.55,0,.48,14.4,.87,6.85,ochre);
    for(let j=-1;j<=1;j++)windowAt(s*12.82,j*4.05,2.74,2.45,2.42,s*PI/2);
    const x=s*5.87;
    wall(x,-.57,6.45,9,.84,1.28,stone);wall(x,-.57,5,8,1.28,1.65,ink);
    wall(x,-2,3.65,4.92,1.65,3.77,teal);
    for(const dx of [-1,1])for(let i=0;i<6;i++)strip(x+dx,-3.88+i*.73,1.67,.55,3.76,.49,slate);
    wall(x,2,3.92,2.8,1.65,3.65,'#bf6839');
    for(let i=0;i<6;i++)plane(x,3.43,3.1,2.02+i*.22,.12,0,ink);
    wall(x,-4.6,.52,.52,1.7,9,grey);strip(x,-4.6,.83,.83,8.8,.29,ink);
    wall(x,-7.01,2,.35,1.51,3.92,slate)
   }
   const cut=surfaces.length;
   wall(0,7.12,25.6,.5,.87,6.85,ochre);roof(0,0,26.49,15.34,6.85,2.15,slate,.02);
   gate(0,7.42,5.16,4.89,teal);
   for(const x of [-10,-6,6,10])windowAt(x,7.4,2.32,2.42,3.04);
   for(let i=cut;i<surfaces.length;i++)surfaces[i].cover=true;
   break
  }
  case 'grid':{
   yard(0,0,40,25);
   shed(-13,-5,10,9,4.17,ochre,slate);gate(-13,-.39,3,3.1,teal);
   for(const x of [-4,11]){
    wall(x,1,7.61,7.8,0,4.3,'#6a827f');
    for(let i=-3;i<=3;i++)strip(x+i,5,.44,.61,.8,3.49,grey);
    for(let j=-1;j<=1;j++){wall(x+j*2,0,.41,.42,4,6.24,ink);for(let i=0;i<5;i++)strip(x+j*2,0,.77,.76,4.63+i*.28,.14,ivory)}
    for(const dx of [-5,5])wall(x+dx,-6,.43,.45,0,10,slate);
    wall(x,-6,12,.54,9.8,10.5,slate)
   }break
  }
  case 'footing':case 'iron':case 'goldmill':{
   const done=type==='goldmill',frame=type==='iron';
   yard(0,0,66,34);
   for(const z of [-14,3.8])wall(-7,z,40,.98,0,1.08,stone);
   for(const x of [-27,-15,-2,13])wall(x,-5,.93,18,0,1.06,stone);
   if(!done){
    for(let i=0;i<5;i++)wall(-17+6*i,10,3.4,2.1,0,1.25,clay);
    for(let i=0;i<7;i++)wall(20,-12+3.45*i,13,1.17,0,1.03,grey);
    if(frame){
     for(const z of [-14,3.8])for(let x=-27;x<=13;x+=8){
      wall(x,z,.63,.66,.8,11,slate);strip(x,-5,.43,18.3,10.64,.52,clay,0)
     }
     for(const z of [-14,3.8])wall(-7,z,41,.63,9.81,10.53,slate);
     wall(-7,-5,41,.63,11.1,11.62,slate);shed(24,7,13,8,4,wood,teal)
    }else{
     wall(-24,4,6,1,1,1.72,clay);wall(-26.5,2.5,1,3,1,1.72,clay);
     for(const x of [-22,-17,-12])stack(x,-13,1)
    }
   }else{
    shed(-7,-5,40,18,12.6,'#be794d',slate);
    for(const x of [-24,-21,-18,-15,-12,-9,-6,-3,0,3,6,9])windowAt(x,4.07,6.65,2.16,4.12);
    for(const x of [-21,-7,7])gate(x,4.09,5.1,4.8,teal);
    wall(-12,-5,21,6,14,16.75,ochre);roof(-12,-5,21.5,6.55,16.75,1,slate);
    for(let x=-20;x<=-4;x+=3.1)windowAt(x,-1.92,14.73,2,1.13);
    const h=body(21,8,16,10,2,plank,5);wall(21,8,16.43,10.45,h,h+.37,slate);porch(21,13,3);
    for(const x of [18,26]){
     wall(x,-8,6,7,0,8.5,teal);wall(x,-8,6.6,7.36,8.5,9.5,slate);
     for(let i=0;i<3;i++)strip(x,-8,6.23,7.25,2+i*2,.24,ivory)
    }
    wall(17,-7,15,2.41,6.64,8.29,stone);
    for(let j=0;j<3;j++)strip(1,11+j*1.39,13,1.1,.2,.85,grey)
   }
   break
  }
  case 'quarry':{
   // Stepped elliptical benches and a small haul truck, not a surveyed mine plan.
   const N=32;
   function ring(j,h){return Array.from({length:N},(_,i)=>{
    const a=2*PI*i/N,r=1+.09*Math.sin(3*a+.26)+.045*Math.cos(5*a-.11);
    return [r*(29-j*4.5)*Math.cos(a),h,r*(23-j*3.48)*Math.sin(a)]
   })}
   function band(a,b,col){
    for(let i=0;i<N;i++){const j=(i+1)%N;polygon([a[i],a[j],b[j],b[i]],col,.87+.13*Math.cos(i*.32))}
   }
   band(ring(.01,.05),ring(.42,6.1),'#897b5c');
   for(let j=0;j<4;j++){
    const y=6.1-j*1.46;
    band(ring(.42+j,y),ring(1+j,y),j%2?'#c5aa80':'#d7c097');
    band(ring(1+j,y),ring(1.42+j,y-1.46),j%2?'#80654d':'#886f59');
   }
   for(let i=0;i<N;i++)polygon([[0,.24,0],ring(4.42,.26)[i],ring(4.42,.26)[(i+1)%N]],'#90714b');
   for(const x of [-2,1.81])for(const z of [-1.4,1.4])wall(x,z,1.34,.74,.29,1.51,ink);
   wall(0,0,6.1,2.82,1.29,1.65,slate);wall(-1,0,4.5,3.45,1.65,3,'#da9137');
   wall(2.2,0,1.94,2.91,1.65,3.34,'#f3bf58');plane(2.23,1.5,1.36,2.35,.72,0,glass);
   break
  }

  case 'earlyclass':case 'office':case 'soviet':case 'music':{
   const school=type==='earlyclass',music=type==='music',older=type==='office';
   const col=school?pine:music?'#8fbbb2':older?ochre:'#d99a68',w=music?16:older?22:20;
   const h=cottage(0,-1,w,9,1,col,school?slate:older?clay:teal,school?7:5,{logs:older||school});
   if(school||older)stack(-5,-1,h+1.6);
   if(music){wall(-5,3.98,3.35,.17,1.66,2.52,ink);for(let i=0;i<8;i++)strip(-6.47+i*.42,4.1,.35,.1,1.7,.48,ivory)}
   if(!school&&!music){
    wall(0,-1,.12,.12,h,h+5,wood);
    strip(1.13,-1,2.2,.09,h+3.68,1.32,'#ab432e',0);
    plane(2.48,3.55,1.8,1.5,.9,0,'#9b412d')
   }
   break
  }
  case 'campus':{
   // Contemporary school footprint, with its wings aligned to the long street façade.
   const wing=(x,z,w,d,n,cols,color)=>{
    const h=body(x,z,w,d,n,color,cols,{win:1.9,wh:2.05,step:3.64,sideCols:3});
    wall(x,z,w+.32,d+.32,h,h+.55,slate);
    strip(x,z,w-.55,d-.55,h+.53,.13,'#859096');return h
   };
   wing(-5.4,9.1,65.8,13.3,2,20,'#dec191');
   wing(-29.5,-.4,17.4,5.8,2,5,'#c38b63');
   wing(6,-2.61,11.9,10.2,2,4,ochre);
   wing(13.71,-16.2,27.29,17.25,2,8,'#ce996e');
   wall(-3.9,15.87,8.5,1.05,0,7.53,teal);
   for(let j=0;j<2;j++)for(let i=-1;i<=1;i++)windowAt(-3.9+i*2.35,16.42,1+j*3.47,2,2.43);
   porch(-3.9,16.48,5.7,.67);
   for(let i=0;i<5;i++)wall(-28+i*11,7.4,1.46,1.55,8.22,8.97,grey);
   break
  }
  case 'flats':case 'club':{
   const club=type==='club',w=club?36:28,d=club?14:10;
   const h=body(0,-.7,w,d,2,club?'#e4be85':'#b78d65',club?10:9,{step:club?3.9:3.1,win:club?2.12:1.37,skip:(i,j)=>club?i===4||i===5:!j&&i===4});
   if(club){
    wall(0,6.6,8.6,1.5,.12,h+.38,teal);
    for(let i=-1;i<=1;i++)windowAt(i*2.36,7.38,4.5,2.09,2.78);
    porch(0,7.44,6,.68);wall(0,-.7,w+.43,d+.46,h,h+.46,slate);
    strip(0,7.5,8.85,.22,h-.14,.51,ivory);
   }else{roof(0,-.7,w+.62,d+.66,h,2.05,slate,.07);porch(0,4.3,3.3,.67);stack(-7,-.7,h+1.6);stack(7,-.7,h+1.6)}
   break
  }
  case 'farm':case 'timber':case 'lumber':{
   const farm=type==='farm',mill=type==='lumber';
   yard(0,0,38,23);shed(-6,-5,22,10,farm?4.7:5.7,wood,farm?clay:slate);
   gate(-7,.06,4.2,3.7,teal);
   for(const i of [-14,-11,-2,2])windowAt(i,.04,1.86,1.36,1.4);
   if(farm)cottage(11,-4,12,8,1,ochre,teal,3);
   else{shed(11,-4,10.5,10,5.12,pine,clay);gate(11,1.1,5,4,wood)}
   if(mill){
    for(let i=0;i<3;i++)for(let j=0;j<8;j++)strip(-12+i*12,6,9,3.8,.12+j*.29,.22,j%2?'#deb57c':'#bb8551',0);
    for(let s of [-1,1])strip(s*16,6,.19,4,.1,2.44,slate);
    stack(11,-4,6.6)
   }else if(!farm){
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)logs(-12+i*12,5+j*3.5,10,5+i+j);
    for(const x of [-15,-4,8])strip(x,1,1.87,1.36,.1,1.16,grey)
   }else{
    for(let i=-5;i<=5;i++)wall(i*3.1,9,.23,.22,0,1.62,wood);
    for(let j of [.52,1.16])strip(0,9,31,.18,j,.17,plank,0)
   }
   break
  }
  case 'electro':case 'depot':{
   const motor=type==='electro';
   yard(0,0,36,21);shed(0,-4,31,11,motor?7.2:5.63,motor?'#bf8063':ochre,slate);
   if(motor){
    for(let i=-4;i<=4;i++)windowAt(i*3.2,1.56,4.71,2.53,1.75);
    for(let s of [-1,1])gate(s*10,1.65,5,4.14,teal);
    wall(0,2,9,5,0,3.87,ivory);wall(0,2,9.48,5.44,3.87,4.18,teal);
    porch(0,4.55,2.8,.44);
    for(let s of [-1,1])for(let i=0;i<3;i++){
     wall(s*(8+i*2.41),7,1.75,2,.1,1.88,grey);
     for(const j of [-.47,0,.47])strip(s*(8+i*2.41)+j,7,.21,.23,1.87,.58,ivory)
    }
   }else{
    for(let i=-2;i<=2;i++)gate(i*6,1.57,5,4.53,i%2?teal:grey);
    for(const x of [-9,4]){
     wall(x,7,5.8,2.3,.55,1.07,ink);wall(x+1.71,7,1.95,2.19,1,2.84,ochre);
     wall(x+1.71,7,2,2.23,1.83,2.55,glass);wall(x-1.11,7,3.65,2.35,1,2.14,clay);
     for(const i of [-2,1.92])wall(x+i,7,1.01,2.47,.05,1.08,dark)
    }
   }
   break
  }
  case 'mechanic':case 'slip':{
   const ship=type==='slip';
   yard(0,0,56,28);
   shed(-12,1,23,11,6.2,pine,slate);
   for(let i=0;i<5;i++)windowAt(-21+i*3,6.6,2.4,1.54,2.34);
   gate(-4.3,6.6,4.2,4.4,teal);stack(-18,1,7.87);
   shed(-12,-9,16,6,3.6,ochre,clay);
   if(ship){
    shed(13,5,20,13,9.5,'#ad7459',teal);
    gate(13,11.61,11,7,slate);
    for(let i=0;i<5;i++)windowAt(5+4*i,11.64,7.74,2.66,1.26);
    for(let i=0;i<13;i++)strip(13,-3.3-i*1.6,7,.5,.065,.115,wood,0);
    for(let s of [-1,1])strip(13+s*2.3,-12, .36,22,.17,.17,slate,0);
    for(let i=0;i<4;i++)strip(-21+i*5.61,10,3.42,1.9,.05,1.42,grey)
   }else{
    for(let i=0;i<3;i++)logs(-19+i*7,10,5.64,5);
    shed(13,-5,15,9,4.6,wood,clay);gate(13,-.45,5.4,3.8,teal)
   }
   break
  }
  case 'landing':{
   // Floating stage and a short gangway to the shore.
   wall(0,-4,42,8,0,.91,ink);wall(0,-4,42.42,8.27,.91,1.21,plank);
   for(const x of [-19,-14,-8,0,8,14,19])wall(x,-7.91,.54,.52,.9,1.91,dark);
   for(let i=-9;i<=9;i++)strip(i*2.24,-4,.09,7.57,1.21,.04,pine,1);
   wall(0,8.55,4.6,17.7,.83,1.18,wood);
   for(const s of [-1,1]){
    for(let i=0;i<=6;i++)strip(s*2.17,i*2.77,.16,.18,1.16,1.15,ivory);
    strip(s*2.17,8.42,.15,17,2.26,.14,teal,0)
   }
   for(const x of [-16,16]){wall(x,-1,.22,.22,1.2,5.1,teal);wall(x,-1,.6,.62,5.1,5.7,ivory)}
   break
  }
  case 'mill':{
   yard(0,0,40,22);
   shed(-4,-2,25,11,6.6,pine,slate);
   for(let j=0;j<6;j++)windowAt(-14+j*3,3.55,2.38,1.86,2.65);
   gate(5.2,3.55,4,4.4,teal);
   wall(-5,-2,7,5,7,9,ochre);roof(-5,-2,7.6,5.5,9,1,slate,.03);
   for(let i=-1;i<2;i++)windowAt(-5+i*1.93,.55,7.44,1.2,.96);
   shed(12,-2,7,8,4.1,wood,clay);gate(12,2.06,3.8,3.6,wood);
   for(let i=0;i<3;i++)logs(-11+9*i,7,7,5+i);
   logs(14,6,6,5);stack(-13,-3,7.21);break
  }
  case 'frame':{
   yard(0,0,32,18);
   for(const x of [-10,-5,0,5,10])for(const z of [-5,3]){
    wall(x,z,.45,.45,0,5.4,wood);strip(x, -1,.34,8.85,5.15,.33,plank)
   }
   for(const z of [-5,3])wall(0,z,21,.41,4.75,5.42,wood);
   roof(0,-1,22.7,10.45,5.5,2.15,slate,.03);
   for(const z of [-2,0])wall(0,z,29,.28,.4,.79,ink);
   for(let x=-13;x<=13;x+=2)wall(x,-1,.21,2.95,0,.55,wood);
   for(const x of [-.67,.67])wall(x,-1,.45,3.8,0,3.7,teal);
   wall(-6.9,-1,10.85,1.25,.78,1.87,pine);
   logs(-9,6.05,9,6);logs(3,6.05,10,5);break
  }
  case 'barracks':{
   for(const z of [-7,6]){
    cottage(0,z,32,8,1,z<0?wood:pine,z<0?'#766256':grey,11,{paint:plank});
    for(const x of [-11,9])stack(x,z,5.54)
   }break
  }
  case 'oldschool':case 'reading':case 'medicine':case 'store':case 'nursery':{
   const [w,d,color,cap,n]={
    oldschool:[23,9,pine,'#73544a',9],reading:[17,8,wood,slate,5],
    medicine:[15,7,'#e1ccaa',teal,5],store:[16,8,teal,clay,5],nursery:[21,9,ochre,teal,7]
   }[type];
   const h=cottage(0,0,w,d,1,color,cap,n,{win:type==='store'?2.17:1.28});
   stack(-w*.27,0,h+1.48);
   if(type==='medicine'){
    wall(0,d/2+.24,2.05,.14,3.14,4.83,ivory);
    for(const [a,b] of [[.45,1.38],[1.38,.45]])strip(0,d/2+.36,a,.1,3.99-b/2,b,teal)
   }
   if(type==='oldschool'||type==='reading'){
    wall(0,d/2+.025,4.31,2.32,0,h+.24,wood);
    roof(0,d/2,5,3.7,h+.24,1.18,cap);
    porch(0,d/2+1.17,2.45,.65,false)
   }
   if(type==='store'){
    wall(0,5.15,15.8,2.3,0,.56,stone);
    wall(0,5.09,16.76,2.66,3.13,3.37,plank);
    for(const x of [-7,-2,2,7])strip(x,6.15,.15,.15,.56,2.66,ivory)
   }
   if(type==='nursery'){
    for(let i=0;i<39;i++)if(i<17||i>21)strip((i-19)*.65,11,.42,.18,0,1.14,[teal,ivory,clay,plank][i%4]);
    for(const x of [-6.4,6.4])strip(x,11.02,11.1,.14,.53,.2,wood);
    for(const x of [-9,-5])for(const z of [6.8,9.25])strip(x,z,.21,.21,0,2.57,ivory);
    roof(-7,8,5.4,3.8,2.5,1.09,clay)
   }
   break
  }
  case 'school':case 'directorate':case 'dorm':{
   const office=type==='directorate',school=type==='school';
   const w=office?28:31,d=office?12:10;
   const h=cottage(0,0,w,d,2,office?'#e7d4a0':school?'#9b6848':'#c3845b',office?slate:school?grey:clay,office?9:11,
    {logs:school,paint:office?teal:ivory,sideCols:3});
   if(office){
    wall(0,6.28,7.28,1.4,0,h+.74,teal);
    for(const x of [-1.77,0,1.77])windowAt(x,7.04,4.29,1.3,2.22);
    porch(0,7.07,5.4,.75);
    for(const s of [-1,1])for(let j=0;j<3;j++)strip(10*s,6.23,.09,.16,.46+j*.14,6.04-j*.21,ivory,2);
    wall(0,7.9,7.4,2.4,3.4,3.63,ivory);
   }else if(school){
    for(const x of [-11,11])stack(x,0,h+1.46)
   }else for(const s of [-1,1])porch(s*11.2,5,2.3,.67);
   break
  }
  case 'gems':case 'garage':{
   const garage=type==='garage',w=garage?34:27;
   shed(0,0,w,13,6.15,garage?'#a56b51':'#d7c89b',garage?grey:teal);
   if(garage)for(let i=-2;i<=2;i++)gate(i*6.58,6.54,5.24,4.82,i%2?slate:teal);
   else{
    gate(-9.85,6.54,4.9,4.56,slate);
    for(let i=0;i<6;i++)windowAt(-5.3+3.06*i,6.53,1.54,2.33,3.23);
    for(let i=0;i<4;i++)wall(-8+5*i,-1,1.58,2.15,7.47,8.61,grey);
    strip(0,6.6,w+.24,.29,5.42,.25,teal)
   }
   break
  }
  case 'stores':{
   for(const x of [-9.55,9.55]){
    shed(x,0,17.1,15,5.45,x<0?wood:pine,x<0?slate:clay);
    gate(x,7.54,6,4.32,dark);
    wall(x,8.48,17.38,2.3,0,.61,stone);
    wall(x,8.83,17.8,3.4,4.48,4.7,grey)
   }break
  }
  case 'canteen':{
   const h=body(0,0,26,11,1,'#e0be8a',7,{step:4.15,win:2.86,wh:2.64,skip:i=>i<=1});
   porch(-8.5,5.54,4,.68);roof(0,0,26.83,11.78,h,.74,teal);
   // Decorative palette only. The actual mosaic described in the memoir is lost to view.
   for(let i=0;i<5;i++)for(let j=0;j<4;j++)plane(-12.2+i*.55,5.55,.56,1.21+j*.69,.69,0,[teal,clay,plank,slate][(i+j)%4]);
   break
  }
  case 'pool':{
   wall(-4,0,23,16,0,7.72,'#e7d3ae');wall(-4,0,23.72,16.71,7.72,8.2,teal);
   for(let i=0;i<8;i++)windowAt(-13.61+i*2.74,8.03,1.5,2.29,5.18,0,teal);
   for(const s of [-1,1])for(let i=-2;i<=2;i++)windowAt(-4+s*11.53,i*2.93,2.1,2.2,4.66,s*PI/2);
   wall(12,1,9,13,0,4.18,'#c78460');wall(12,1,9.54,13.71,4.18,4.54,slate);
   porch(12,7.54,4.24,.5);strip(-4,8.12,23,.4,.79,.24,teal);
   break
  }
  case 'heat':{
   shed(-3,0,20,12,6.34,'#ac6547',slate);gate(-8,6.53,4.81,4.51,grey);
   for(const x of [-2.7,1,4.7])windowAt(x,6.06,1.61,2.64,3.53);
   wall(10,-1,4.6,4.6,0,1.85,stone);
   for(let j=0;j<12;j++){const d=3.12-j*.13;wall(10,-1,d,d,1.85+j*1.41,3.26+j*1.41,j%3===1?ivory:clay)}
   wall(10,-1,1.93,1.93,18.75,19.1,ink);break
  }
  case 'bridge':{
   for(const x of [-13,-5,5,13])for(const z of [-2.91,2.91])wall(x,z,1.36,1.21,0,1.37,stone);
   wall(0,0,36,9.57,1.27,1.65,grey);
   for(const z of [-4.56,4.56]){
    wall(0,z,36,.37,1.62,1.95,trim);strip(0,z,36,.23,2.84,.21,ivory);
    for(let i=-9;i<=9;i++)strip(i*1.95,z,.17,.18,1.95,.94,ivory)
   }
   for(let i=-4;i<5;i++)strip(i*4,0,1.9,.17,1.65,.03,trim);
   break
  }
 }
}
