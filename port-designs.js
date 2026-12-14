'use strict';
// All roofs and façades use the same local metres and level of detail as the
// central buildings. The gallery and both map renderers share these faces.
function makeHarborModel(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,arch,ivory,stone,trim,grey,dark,wood}){
 const white='#ede8d9',chestnut='#6b3f36',glass='#47606a',iron='#575d60',rust='#865744';
 // A gable with its ridge perpendicular to the main elevation.
 function cross(x,z,w,d,y,r,metal,face,edge=white){
  const front=z+d/2,back=z-d/2;
  for(const s of [-1,1]){
   const u=x+s*w/2,v=z+s*d/2;
   polygon([[u,y,front],[u,y,back],[x,y+r,back],[x,y+r,front]],metal,s===1?.79:1.04);
   polygon([[x-w/2,y,v],[x+w/2,y,v],[x,y+r,v]],face,s===1?.96:.81);
   polygon([[u,y-.18,front+.02],[u,y+.1,front+.02],[x,y+r+.1,front+.02],[x,y+r-.18,front+.02]],edge);
   strip(u,z,.18,d+.24,y-.17,.18,edge);
  }
  strip(x,z,.17,d+.3,y+r-.03,.13,metal)
 }
 function door(x,z,y,w,h,col){
  plane(x,z+.055,w+.38,y,h+.2,0,ivory);
  plane(x,z+.08,w,y,h,0,col);
  for(const s of [-1,1]){
   plane(x+s*w*.25,z+.1,w*.38,y+h*.38,h*.52,0,dark,2);
   plane(x+s*w*.25,z+.1,w*.38,y+h*.05,h*.26,0,dark,2)
  }
  plane(x,z+.13,.07,y,h,0,trim,2)
 }
 function balusters(x,z,w,y){
  for(const j of [0,.9])strip(x,z,w,.16,y+j,.13,chestnut);
  for(let i=0;i<=Math.ceil(w/.28);i++){
   const u=x-w/2+i*w/Math.ceil(w/.28);
   strip(u,z,.095,.105,y+.1,.82,chestnut,2);
   if(i%2===0)strip(u,z,.155,.14,y+.32,.37,chestnut,2);
  }
 }
 function pole(x,z,y,flag){
  strip(x,z,.085,.085,y,3.55,dark);
  if(flag)for(let i=0;i<5;i++){
   const q=(j,t)=>[x-.48*j,y+3.46+t+.14*Math.sin(1.6*j)-j*.13,z+.16*Math.sin(j*1.25)];
   polygon([q(i,0),q(i+1,0),q(i+1,-1.03),q(i,-1.03)],'#b43a2e',i%2?.83:1);
  }
 }
 if(key==='office'){
  const ochre='#b3865e',copper='#875d48';
  const h=body(0,0,25.8,11,2,'#945b3a',11,{step:3.72,base:.46,logs:true,skip:(i,j)=>!j&&i===5,paint:ochre,win:1.19,wh:2.08,sideCols:4});
  strip(0,0,26.06,11.31,3.9,.26,copper);
  for(const side of [-1,1]){
   for(const u of [-8.19,-3.52,3.52,8.19])strip(u,5.51*side,.18,.17,.48,h-.51,chestnut);
   for(let j=0;j<2;j++)for(let i=0;i<11;i++){
    const u=(i-5)*25.8/11;
    if(i===5&&!j)continue;
    plane(u,side*5.61,1.71,3.43+j*3.72,.13,0,'#714733',2);
    plane(u,side*5.63,1.49,3.56+j*3.72,.09,0,ochre,2)
   }
  }
  roof(0,0,26.62,11.87,h,2.19,copper,.21);
  for(let i=-11;i<12;i++){
   const x=i*.89;
   if(Math.abs(x)<4||Math.abs(x)>7.55)continue;
   polygon([[x,h+.01,5.94],[x+.045,h+.01,5.94],[x+.045,h+2.2,0],[x,h+2.2,0]],dark,1,2)
  }
  porch(0,5.54,3.75,.48,false);
  for(const s of [-1,1])strip(s*1.78,7.14,.28,.28,.13,2.67,wood);
  cross(0,6.53,4.52,2.74,2.82,.9,'#694d43',wood,ochre);
  strip(0,6.96,4.12,1.92,2.65,.21,chestnut);
  // Raised centre of the roof and the small lookout above it.
  wall(0,0,7.1,5.2,h+.39,h+2.93,copper);
  for(const s of [-1,1]){
   polygon([[-4.8,h,5.96*s],[4.8,h,5.96*s],[3.57,h+3,2.62*s],[-3.57,h+3,2.62*s]],copper,1.08);
   polygon([[4.8*s,h,5.96],[4.8*s,h,-5.96],[3.57*s,h+3,-2.62],[3.57*s,h+3,2.62]],copper,.76);
  }
  arch(0,5.63,h+.18,.93,.12,dark,'#c09265');
  for(let i=-3;i<=3;i++)plane(.23*i,5.67,.047,h+.18,Math.sqrt(.93**2-(.23*i)**2),0,wood,2);
  railing(0,0,7.24,5.35,h+2.94);
  wall(0,0,3.9,3.03,h+3.12,h+4.68,wood);
  windowAt(0,1.52,h+3.45,2.92,.93,0,ochre);
  for(const s of [-1,1])windowAt(s*1.95,0,h+3.45,1.88,.93,s*PI/2,ochre);
  roof(0,0,4.5,3.71,h+4.74,.94,grey,.47);
  pole(0,0,h+5.64,false)
 }
 if(key==='dorm'){
  const green='#47725b';
  const h=body(0,0,33.6,10.6,2,green,13,{step:3.55,base:.6,skip:i=>i===6,sideCols:4,win:1.37,wh:1.95,paint:white});
  plane(0,5.317,8.52,.62,h-.65,0,'#b4b1a3');
  for(const s of [-1,1]){
   for(let i=0;i<13;i++)if(i!==6){
    const u=(i-6)*33.6/13;
    plane(u,s*5.45,1.95,3.48,.13,0,white,2);
    plane(u,s*5.45,1.95,7.02,.13,0,white,2)
   }
  }
  roof(0,0,34.38,11.44,h,2.41,grey,.15);
  strip(0,0,33.97,10.85,h-.63,.61,white);
  cross(0,3.69,9.15,8.38,h,2.92,'#656462','#cdc9bf');
  arch(0,7.93,h+.14,1.15,.135,white,'#31424c');
  for(let i=1;i<8;i++){
   const a=i*PI/8;
   polygon([[0,h+.14,7.95],[1.14*Math.cos(a),h+.14+1.14*Math.sin(a),7.95],[1.14*Math.cos(a+.047),h+.14+1.14*Math.sin(a+.047),7.95]],white,1,2)
  }
  porch(0,5.57,3.35,.61,false);door(0,5.91,.62,1.99,2.55,'#ac7644');
  windowAt(0,5.42,4.48,2.17,2.39);
  for(const u of [-4,-2.07,2.07,4]){
   strip(u,7.23,.38,.42,.12,7.56,white,0);
   for(const y of [.12,3.71,7.29])strip(u,7.23,.57,.6,y,.29,white)
  }
  strip(0,6.48,8.57,2.56,3.82,.31,white,0);balusters(0,7.71,8.45,4.14);
  strip(0,7.55,8.74,.64,h-.14,.28,white)
 }
 if(key==='sailors'){
  const cream='#ebd6b1',sand='#c6ab86';
  const h=body(0,-2.05,19.1,15.1,2,cream,7,{base:1.23,step:4.15,wh:2.58,win:1.51,sideCols:5,skip:(i,j)=>!j&&i>=2&&i<=4});
  // Lower transverse rear wing behind the front hall.
  const wing=body(0,-11.55,26.4,8.8,2,'#d7bd99',10,{base:.82,step:3.56,wh:1.97,win:1.54,sideCols:3});
  roof(0,-11.55,27.34,9.57,wing,2.57,grey,.2);
  for(const s of [-1,1]){
   cross(s*11.08,-7.76,1.54,1.63,wing+.14,.71,grey,cream);
   windowAt(s*11.08,-6.94,wing+.15,.68,.49)
  }
  wall(0,7.33,19.58,4.33,0,1.23,stone);
  for(let j=0;j<8;j++)wall(0,9.42+(8-j)*.173,11.8+.23*(8-j),.58+(8-j)*.345,0,(j+1)*1.23/8,j%2?'#c9b396':'#b2a08b',1);
  for(const x of [-2.57,0,2.57])door(x,5.51,1.24,1.73,2.88,chestnut);
  strip(0,7.22,18.9,3.49,5.13,.3,trim,0);
  for(const s of [-1,1])balusters(4.79*s,8.79,8.7,5.43);
  for(const u of [-8.87,-6.17,-3.47,3.47,6.17,8.87]){
   strip(u,8.81,.78,.85,1.22,h-1.22,ivory,0);
   for(const [y,w,d] of [[1.23,1.13,.39],[1.62,.94,.18],[h-.66,.94,.19],[h-.47,1.19,.25]])strip(u,8.81,w,w,y,d,white)
  }
  strip(0,9.05,19.79,1.01,h-.26,.41,ivory,0);
  cross(0,-.17,20.23,19.53,h+.15,3.76,'#766961',sand,ivory);
  polygon([[-8.3,h+.46,9.64],[8.3,h+.46,9.64],[0,h+3.55,9.64]],ivory);
  polygon([[-7.38,h+.57,9.66],[7.38,h+.57,9.66],[0,h+3.32,9.66]],'#d6bd99');
  const pin=(j,r,z)=>[Math.sin(j*PI/5)*r,h+1.84+Math.cos(j*PI/5)*r,z];
  for(let i=0;i<10;i++){
   polygon([pin(i,1,9.69),pin(i+1,1,9.69),pin(i+1,.78,9.69),pin(i,.78,9.69)],'#ae7937');
   polygon([pin(i,i%2?.31:.74,9.71),pin(i+1,i%2?.74:.31,9.71),pin(0,0,9.71)],'#aa4830')
  }
  pole(0,9.12,h+3.91,true)
 }
 if(key==='mill'){
  const boards='#839085',metal='#845c4a';
  const h=body(-3,0,15.2,9.3,3,boards,5,{base:.54,step:3.47,wh:1.88,win:1.59,sideCols:3,skip:(i,j)=>!j&&i===4,paint:'#d3c7ac'});
  roof(-3,0,15.87,10.05,h,3.55,metal,0);
  for(const s of [-1,1]){
   const u=-3+s*7.64;
   polygon([[u,h,4.99],[u,h,-4.99],[u,h+3.46,0]],boards);
   windowAt(u,0,h+.66,1.56,1.39,s*PI/2);
   for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const x=-3+(i-2)*3.04;
    plane(x,s*4.83,1.99,3.27+j*3.47,.15,0,'#e1d6c3',2)
   }
  }
  for(let i=0;i<34;i++)plane(-3,4.674,15.2,.7+i*.3,.043,0,'#555f57',2);
  wall(-3.3,2.77,2.13,2.57,h+.67,h+2.94,boards);
  windowAt(-3.3,4.07,h+1.23,1.08,1.32);
  roof(-3.3,2.81,2.53,3.1,h+3.05,.34,metal,.09);
  body(7.21,-.19,7.44,15.6,3,'#79867a',2,{base:.54,step:3.47,sideCols:4,win:1.52,wh:2.08,skip:i=>i===0});
  cross(7.21,-.19,8.04,16.31,h,1.87,metal,boards);
  for(const u of [6.82,7.8]){
   strip(u,7.98,.092,.13,.48,h+.79,iron);
   for(const y of [2,6,9,11])strip(u,7.77,.12,.48,y,.08,dark,2)
  }
  for(let j=0;j<33;j++)strip(7.31,7.99,.99,.1,.76+j*.34,.068,iron,2);
  body(-12.72,-.5,4.52,8.4,2,'#9b9d8a',1,{base:.19,step:2.89,wh:1.4,win:1.55,sideCols:1});
  roof(-12.72,-.5,5.02,8.98,5.97,1.58,metal,0);
  wall(.73,6.12,5.72,3.26,0,3.39,'#79847a');
  polygon([[-2.42,4.31,7.99],[3.92,4.31,7.99],[3.92,4.31,4.36],[-2.42,4.31,4.36]].map(([x,y,z])=>[x,y-(z-4.36)*.24,z]),metal);
  for(const u of [-2.13,3.59])polygon([[u,3.38,4.6],[u,3.38,7.76],[u,4.27,4.6]],boards);
  door(-.82,7.77,.03,1.22,2.22,wood);windowAt(1.94,7.76,1.18,1.06,1.13)
 }
 // Clerestories and gantries are used for illustrative factory buildings only.
 function shed(x,z,w,d,h,col,top){
  wall(x,z,w,d,0,h,col);strip(x,z,w+.14,d+.12,0,.53,stone);
  roof(x,z,w+.73,d+.69,h,.95,iron,0);
  const n=Math.floor(w/4.5);
  for(const s of [-1,1]){
   const u=x+s*(w/2+.03);
   polygon([[u,h,z+d/2],[u,h,z-d/2],[u,h+.98,z]],col);
   if(s===1)door(u-w/2,z+d/2+.1,.1,3.46,h*.56,iron);
   for(let j=0;j<n;j++){
    const v=x+((j+.5)/n-.5)*w;
    windowAt(v,z+s*d/2,h*.61,w/n-.73,h*.27,s===1?0:PI,'#dcd3bd');
    strip(v-w/(2*n),z+s*d/2,.27,.25,0,h-.09,trim,1)
   }
   for(let j=0;j<3;j++)windowAt(u,z+(j-1)*d/3,h*.51,d/3-.91,h*.34,s*PI/2,trim)
  }
  if(top){
   wall(x,z,w*.84,d*.38,h+.52,h+2.53,glass);
   for(let i=0;i<=n;i++)strip(x+w*.84*(i/n-.5),z,.17,d*.39,h+.69,1.85,trim,1);
   roof(x,z,w*.87,d*.42,h+2.56,.52,'#70797b',0)
  }
 }
 if(key==='mobil'){
  shed(12.5,-8,46,18,11,'#bbaa94',true);
  shed(14,9,45,14,9,'#cebfa9',false);
  for(let j=0;j<4;j++){
   const x=-28.3+j*4.77,z=-1.52,h=21.5;
   const p=(i,y)=>[x+Math.cos(i*PI/8)*2.34,y,z+Math.sin(i*PI/8)*2.34];
   for(let i=0;i<16;i++){
    const s=.84+.16*Math.cos((i-5)*PI/8);
    polygon([p(i,1.89),p(i+1,1.89),p(i+1,h),p(i,h)],'#e5d7c2',s);
    polygon([p(i,h),p(i+1,h),[x,h+.91,z]],iron);
    for(const y of [2.4,11.8,20.44])polygon([p(i,y),p(i+1,y),p(i+1,y+.14),p(i,y+.14)],'#998679',s,2)
   }
   wall(x,z,3.88,3.72,0,2.27,iron);wall(x,z,1.35,1.35,h,h+2.41,iron);
   for(const s of [-1,1])wall(x,z+s*1.41,.4,.4,h,h+2.41,iron,1)
  }
  railing(-21.16,-1.52,19.84,3.68,23.71);
  for(const s of [-1,1])strip(-21.16,-1.52+1.6*s,19.74,.23,22.94,.76,rust);
  wall(19,5.4,5.4,6.9,0,21.5,'#c7ab8e');
  roof(19,5.4,6.12,7.43,21.5,.9,grey,.18);
  for(let j=0;j<4;j++)windowAt(19,8.88,3.45+4.41*j,3.33,2.51);
  // Inclined enclosed conveyor. All four faces share the same end sections.
  const railPoint=(t,h,s)=>[-34+53*t,3.5+14.69*t+h,20.65-12.14*t+1.68*s];
  for(const s of [-1,1]){
   polygon([railPoint(0,0,s),railPoint(1,0,s),railPoint(1,2.37,s),railPoint(0,2.37,s)],'#b9a284',.94);
   for(let i=1;i<13;i++)polygon([railPoint(i/13,0,s*1.012),railPoint(i/13,2.37,s*1.012),railPoint(i/13+.004,2.37,s*1.012),railPoint(i/13+.004,0,s*1.012)],iron,1,1)
  }
  for(const j of [0,2.37])polygon([railPoint(0,j,-1),railPoint(1,j,-1),railPoint(1,j,1),railPoint(0,j,1)],j?'#e7d6ba':dark);
  for(let i=1;i<5;i++){
   const [x,y,z]=railPoint(i*.185,0,0);
   strip(x,z,.66,3.96,y-.37,.46,iron);
   for(const s of [-1,1])strip(x,z+1.54*s,.5,.5,0,y,iron,0)
  }
  shed(-30,19.5,14,8.7,6.2,'#93745b',false);
  for(let i=0;i<4;i++)strip(-32,5.5+i*2.75,9.54,2.12,0,.62+i*.32,stone)
 }
 if(key==='workshop')shed(0,0,33,13,7.64,'#ac7652',true);
 if(key==='sawmill'){
  shed(-4,-1,22,10,5.82,'#977355',false);shed(10,-2,7,8,7.93,'#927254',false);
  for(let j=0;j<3;j++)for(let i=0;i<6;i++)strip(-9+j*9,6.16,7.91-i*.12,2.76,.05+i*.38,.35,i%2?wood:'#d0a063')
 }
 if(key==='warehouse'){
  shed(0,0,32,12.5,6.75,'#ad9b7c',false);
  wall(0,7.44,31,2.42,0,.96,stone);
  for(const x of [-10.12,0,10.12]){
   door(x,6.51,.96,5.22,3.13,grey);
   strip(x,7.68,6.38,3.46,4.52,.23,iron,0)
  }
 }
}
