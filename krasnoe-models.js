'use strict';
// Visual vocabulary for local routes. Façades are illustrative.
function buildKrasnoe(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,stack,ivory,stone,trim,dark,wood,grey}){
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
