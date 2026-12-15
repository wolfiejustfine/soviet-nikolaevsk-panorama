'use strict';
// Visual vocabulary for local routes. Façades are illustrative.
function buildKrasnoe(key,{wall,strip,roof,plane,windowAt,body,porch,stack,ivory,stone,trim,dark,wood,grey}){
 if(!key.startsWith('village-'))return;
 const type=key.slice(8);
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
  case 'school':case 'office':case 'dorm':{
   const office=type==='office',school=type==='school';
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
