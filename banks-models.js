'use strict';
// Measured quantities and scene geometry are deliberately separate. Each ice
// course represents 20 x 10 x 1 m. The pattern of cuts is for legibility.
function buildBanks(type,{surfaces,polygon,wall,strip,roof,plane,windowAt,porch,stack,ivory,stone,trim,dark,wood,grey}){
 const oak='#815333',honey='#c58a51',pine='#e3b571',tile='#964632',green='#27685e',snow='#e5edf6';
 const tag=(i,attrs)=>{for(;i<surfaces.length;i++)Object.assign(surfaces[i],attrs)};
 function boards(x,z,w,d,y,col){
  const n=Math.ceil(w/.6);
  for(let i=0;i<n;i++)strip(x-w/2+(i+.5)*w/n,z,w/n-.018,d,y,.12,i%3?col:honey)
 }
 function box(x,z,w,d,h,y){
  strip(x,z,w,d,y,h,honey);
  for(const s of [-1,1])strip(x+s*w*.39,z,w*.09,d+.06,y,h+.03,oak);
  for(let i=1;i<4;i++)strip(x,z,w+.02,d+.02,y+h*i/4,.022,wood)
 }
 if(type==='ice'||type==='empty'){
  const cold=type==='ice',w=22.3,d=12.4,y=.64;
  wall(0,0,w+.55,d+.6,0,y,stone);
  boards(0,0,w+.2,d+.2,y-.12,pine);
  for(let i=0;i<14;i++){
   const height=y+i*.4,col=i%2?'#b17641':'#ca8a53';
   strip(0,-6,w+.24,.58,height,.397,col,0);
   strip(-10.9,0,.54,d+.33,height,.397,col,0);
   for(const s of [-1,1])strip(-10.9,s*6.37,.46,.03,height+.02,.34,pine)
  }
  for(const x of [-10.49,-5.27,0,5.27,10.49])strip(x,-5.49,.33,.41,y,5.67,oak);
  strip(-10.88,0,.87,d+.69,y+5.61,.3,oak);
  strip(0,-6,w+.7,.96,y+5.61,.3,oak);
  if(cold){
   strip(0,-6,w+.69,.88,y+5.92,.17,snow);
   strip(-10.88,0,.85,d+.66,y+5.92,.17,snow)
  }
  // Painted level marks along the cut edge.
  strip(-10.65,5.97,.92,.78,y,5.4,'#295b63');
  for(let i=0;i<=16;i++)strip(-10.65,6.38,i%4?.32:.74,.04,y+i/4,.056,ivory);
  if(cold)for(let k=0;k<4;k++){
   const b=surfaces.length;
   for(let j=0;j<5;j++)for(let i=0;i<10;i++){
    const x=-9+2*i,z=-4+2*j,h=y+k;
    const clr=['#73bfd2','#93d5e0','#64afcc','#81c9dd'][(j*5+i*3+k*3)%4];
    wall(x,z,1.982,1.982,h,h+.987,clr);
    const top=h+.99;
    polygon([[x-.98,top,z+.98],[x+.98,top,z+.98],[x+.93,top,z+.88],[x-.94,top,z+.88]],'#dcf7fe');
    polygon([[x-.98,top,z-.98],[x-.88,top,z-.89],[x-.88,top,z+.9],[x-.98,top,z+.97]],'#d3f3ff');
    if((i+j+k)%3===1)polygon([[x-.63,top,z+.52],[x+.42,top,z-.67],[x+.8,top,z-.67],[x-.26,top,z+.52]],'#b7e9f1',1,2);
    if(j===4)plane(x,z+.993,1.94,h+.862,.103,0,'#aee7f7');
   }
   tag(b,{ice:k+1})
  }
  // A low timber sledge and a stack of spare boards beside the building.
  for(const sign of [-1,1]){
   const z=8.08+.68*sign;
   strip(4.1,z,6.3,.14,.08,.19,oak);
   polygon([[.95,.08,z],[.26,.55,z],[.43,.68,z],[1.22,.27,z]],wood);
   for(const x of [1.73,3.8,6.3])strip(x,z,.2,.17,.22,.33,honey);
   strip(4.1,z,5.96,.21,.53,.2,oak)
  }
  boards(4.14,8.05,5.34,1.99,.74,pine);
  box(-7.07,8.25,2.1,1.55,1.3,.06);
  box(-4.99,8.18,1.64,1.52,1.18,.06);
  box(-6.07,8.27,1.59,1.41,.84,1.37);
  const cover=surfaces.length;
  for(let j=0;j<14;j++){
   const col=j%2?'#b77d48':'#a66c3a';
   strip(0,6,w+.25,.56,y+.4*j,.398,col,0);strip(10.9,0,.54,d+.26,y+.4*j,.399,col,0)
  }
  for(const x of [-10.92,-4.74,4.74,10.92])strip(x,6.31,.41,.25,y,5.73,oak);
  for(const s of [-1,1]){
   strip(s*1.67,6.46,3.27,.14,y,4.57,green);
   for(const h of [1.13,4.64])strip(s*1.67,6.55,3.3,.13,h,.18,trim);
   strip(s*3.47,6.55,.24,.13,y,4.78,pine);
   strip(s*.43,6.61,.11,.08,2.39,.6,dark)
  }
  strip(0,6.55,7.26,.21,5.39,.27,pine);
  roof(0,0,23.89,13.89,6.62,3.26,cold?snow:'#6a7975',.13);
  for(const x of [-6.6,6.6]){wall(x,-.4,1.42,1.24,8.45,10.95,wood);roof(x,-.4,1.88,1.79,11,.48,cold?snow:green,.08)}
  tag(cover,{cover:true});return
 }
 if(type==='room'){
  wall(0,0,13.35,9.43,0,.43,stone);boards(0,0,13.15,9.3,.43,'#cb955c');
  for(const sign of [-1,1]){
   wall(sign*6.57,0,.28,9.3,.46,4.12,'#e1c69b');
   strip(sign*6.4,0,.09,9.3,.52,1.09,'#52958c');
   for(const z of [-2.84,.12,3.04]){
    windowAt(sign*6.41,z,1.26,1.8,2.23,-sign*PI/2);windowAt(sign*6.73,z,1.26,1.8,2.23,sign*PI/2)
   }
  }
  wall(0,-4.58,13.33,.23,.47,4.13,'#edd5af');
  wall(0,-4.39,5.2,.17,1.38,3.7,oak);
  plane(0,-4.28,4.94,1.53,2.02,0,'#1f5351');
  for(let n=0;n<3;n++)for(let j=0;j<4;j++)plane(-1.89+1.08*j,-4.25,.78,3.12-.54*n,.044,0,ivory);
  for(let i=0;i<4;i++){
   const z=-2.08+1.72*i;
   for(const x of [-2.1,1.85]){
    wall(x,z,2.68,.78,.56,1.4,wood);strip(x,z,2.93,1.01,1.41,.1,pine);
    strip(x-.6,z,.74,.58,1.53,.03,ivory);strip(x+.55,z,.7,.54,1.53,.032,i%2?green:tile);
    wall(x,z+.84,2.66,.35,.55,1.09,oak)
   }
  }
  wall(-4.78,-3.85,2.14,.91,.58,3.43,wood);
  for(let j=0;j<3;j++)for(let n=0;n<8;n++)strip(-5.64+n*.24,-3.35,.2,.36,.78+j*.84,.52+n%3*.065,[green,honey,tile,trim][(n+j)%4]);
  wall(4.94,-3.46,1.73,1.63,.56,3.48,ivory);plane(4.94,-2.62,1.03,1.11,.81,0,dark);
  const cover=surfaces.length;
  wall(0,4.6,13.38,.25,.46,4.12,honey);
  for(const x of [-5,-2.44,2.44,5])windowAt(x,4.76,1.41,1.42,1.97,0);
  plane(0,4.78,1.54,.56,2.78,0,green);porch(0,4.74,2.62,.55);
  roof(0,0,14.18,10.19,4.21,2.42,snow,.1);stack(4.94,-2.03,5.79);
  tag(cover,{cover:true});return
 }
 if(type==='vats'){
  boards(0,0,15,8.4,.08,honey);
  for(const x of [-4.7,0,4.7])for(const z of [-2,2]){
   const pt=(i,r,h)=>[x+Math.cos(i*PI/8)*r,h,z+Math.sin(i*PI/8)*r];
   for(let i=0;i<16;i++){
    const band=(r,h1,h2,col)=>polygon([pt(i,r,h1),pt(i+1,r,h1),pt(i+1,r,h2),pt(i,r,h2)],col,.87+.14*Math.sin(i*PI/8));
    band(1.81,.18,2.62,i%2?pine:honey);band(1.68,1.39,2.64,oak);
    for(const h of [.59,1.86,2.29])band(1.83,h,h+.12,grey);
    polygon([pt(i,1.81,2.64),pt(i+1,1.81,2.64),pt(i+1,1.68,2.64),pt(i,1.68,2.64)],trim);
    polygon([pt(i,1.68,1.4),pt(i+1,1.68,1.4),[x,1.4,z]],'#658a7f')
   }
  }
  return
 }
 if(type==='catch'){
  boards(0,0,15.46,7.87,.08,pine);
  for(let i=0;i<5;i++){
   const x=(i-2)*3;
   box(x,0,2.76,6.88,.75,.22);
   strip(x,0,2.56,6.7,1,.04,'#573e2f');
   for(const s of [-1,1]){
    strip(x+s*1.31,0,.14,6.9,.94,.33,honey);strip(x,s*3.39,2.73,.14,.94,.33,honey)
   }
   for(let j=0;j<10;j++){
    const start=surfaces.length,z=(j-4.5)*.64,h=1.09;
    const poly=(ps,col)=>polygon(ps.map(([a,b,c])=>[x+a,h+c,z+b]),col);
    poly([[-1.12,0,0],[-.65,-.235,.06],[.77,-.085,.03],[-.21,0,.19]],'#38616d');
    poly([[-1.12,0,0],[-.21,0,.19],[.77,.085,.03],[-.65,.23,.04]],'#e7e5cd');
    poly([[-.21,0,.19],[.77,-.085,.03],[.77,.085,.03]],'#9bbbbe');
    poly([[-.66,-.11,.16],[-.25,-.11,.21],[.64,-.03,.08],[-.23,.02,.21]],'#df916d');
    poly([[.66,.03,.11],[1.13,.216,.13],[1.04,-.01,.14]],'#598586');
    poly([[.57,-.04,.04],[1.11,-.23,.02],[1.03,0,.09],[1.11,.23,.02]],'#507176');
    poly([[-.76,-.07,.15],[-.68,-.08,.15],[-.69,.01,.15],[-.77,.01,.15]],'#183543');
    tag(start,{fishIndex:i*10+j})
   }
  }
 }
}
