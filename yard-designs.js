'use strict';
// Time gates apply to face groups, not to the underlying catalogue records.
// This keeps map, comparison and rotating study on a common geometry.
function yardFaces(faces,year){
 return faces.filter(f=>(f.since===undefined||year>=f.since)&&(f.before===undefined||year<f.before))
}
function buildYard(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,ivory,stone,trim,grey,dark,wood}){
 const iron='#3d5059',slate='#56666d',steel='#8e9da0',glass='#476674',ox='#964a39',rust='#a45b3e',cream='#efdfbd',pine='#b78755',umber='#674835',brass='#dc9b37';
 const partition=(time,fn)=>{
  const start=surfaces.length;fn();
  for(let n=start;n<surfaces.length;n++)Object.assign(surfaces[n],time)
 };
 // Rectangular spar between arbitrary points. Flat shading on the four sides.
 function spar(a,b,t,c,detail=1){
  const [dx,dy,dz]=a.map((v,i)=>b[i]-v),d=dist(dx,dy,dz),r=dist(dx,dz);
  if(!d)return;
  const u=r?[dz/r,0,-dx/r]:[1,0,0],v=r?[-dx*dy/r/d,r/d,-dz*dy/r/d]:[0,0,1];
  const ring=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>p.map((x,k)=>x+(u[k]*i+v[k]*j)*t/2));
  const l=ring(a),h=ring(b);
  for(let i=0;i<4;i++){const j=(i+1)%4;polygon([l[i],h[i],h[j],l[j]],c,[.77,.93,1.08,.82][i],detail)}
 }
 function beamRoof(x,z,w,d,y,r,c,front){
  const a=z+d/2,b=z-d/2;
  for(const s of [-1,1]){
   const u=x+s*w/2,q=z+s*d/2;
   polygon([[u,y,a],[u,y,b],[x,y+r,b],[x,y+r,a]],c,s>0?.81:1.04);
   polygon([[x-w/2,y,q],[x+w/2,y,q],[x,y+r,q]],front,.92);
   spar([u,y,a],[x,y+r,a],w*.018,cream);
   strip(u,z,w*.015,d,y-.15,.18,steel);
   for(let j=1;j<9;j++){
    const zz=b+j*d/9;
    polygon([[u,y+.03,zz],[x,y+r+.03,zz],[x,y+r+.03,zz+.1],[u,y+.03,zz+.1]],iron,.88,2)
   }
  }
  strip(x,z,.27,d+.29,y+r-.06,.16,steel)
 }
 function stack(x,z,h,w=1.6){
  const p=(j,y,r)=>[x+Math.cos(j*PI/6)*r,y,z+Math.sin(j*PI/6)*r];
  for(let j=0;j<12;j++){
   const k=j+1,shade=.88+.16*Math.cos(j*.53-1.6);
   polygon([p(j,0,w*.71),p(k,0,w*.71),p(k,h,w*.41),p(j,h,w*.41)],rust,shade);
   for(const [u,v] of [[.62,.635],[.84,.858],[.968,1]])polygon([p(j,h*u,w*(.735-.29*u)),p(k,h*u,w*(.735-.29*u)),p(k,h*v,w*(.735-.29*v)),p(j,h*v,w*(.735-.29*v))],dark,shade,1);
   polygon([p(j,h,w*.45),p(k,h,w*.45),[x,h,z]],dark)
  }
 }
 function rack(x,z,w,d,y){
  for(let i=0;i<5;i++)strip(x,z,w-i*.31,d,y+.28*i,.263,i%2?pine:wood,i?1:0);
  for(const s of [-1,1])strip(x+s*w*.31,z,.14,d+.1,y,1.42,umber)
 }
 function hall(x,z,w,d,h,col,doors=true,top=false){
  wall(x,z,w,d,0,h,col);
  strip(x,z,w+.14,d+.16,0,.49,stone);beamRoof(x,z,w+.76,d+.86,h,h*.23,slate,col);
  const a=z+d/2,k=Math.max(2,Math.floor(d/5.6));
  for(const s of [-1,1]){
   const u=x+s*w/2;
   for(let j=0;j<k;j++){
    const v=z-d/2+(j+.5)*d/k;
    windowAt(u,v,h*.54,d/k*.76,h*.29,s*PI/2,cream);
    strip(u,v-d/k*.5,w*.021,.36,.25,h-.22,trim)
   }
   strip(u,a,.4,.42,.3,h-.31,cream)
  }
  if(doors){
   plane(x,a+.055,w*.74,.07,h*.84,0,iron,0);
   for(const s of [-1,1]){
    const u=x+s*w*.18;
    plane(u,a+.1,w*.35,.12,h*.8,0,'#677f7c');
    for(let i=0;i<5;i++)plane(u,a+.13,w*.34,(i+.2)*h*.15,.1,0,iron,2);
    windowAt(u,a+.16,h*.59,w*.26,h*.13,0,steel);
    plane(x+s*w*.383,a+.13,.34,.1,h*.83,0,cream)
   }
   strip(x,a+.28,w*.82,.78,h*.86,.31,cream);
  }else for(let i=-1;i<=1;i++)windowAt(x+i*w*.29,a,h*.32,w*.2,h*.45);
  if(top){
   wall(x,z,w*.37,d*.79,h*1.14,h*1.34,glass);
   for(let j=0;j<k;j++)strip(x,z+d*.78*(j/(k-1)-.5),w*.38,.24,h*1.15,h*.21,cream);
   beamRoof(x,z,w*.41,d*.81,h*1.34,h*.071,grey,cream)
  }
 }
 // Coastal studies use the same metre scale as the rest of the album.
 function house(x,z,w,d,n,col,roofColor,cols,lit=false){
  const step=3.12,h=body(x,z,w,d,n,col,cols,{base:.54,step,logs:true,sideCols:2,wh:1.41,win:1.1,skip:(i,j)=>j===0&&i===Math.floor(cols/2)});
  roof(x,z,w+1,d+.96,h,2.1,roofColor,.1);
  porch(x,z+d/2,2.64,.54);
  for(const s of [-1,1])strip(x+s*w*.31,z-.27,.59,.65,h+1.57,1.58,ox);
  if(lit)for(let i=0;i<cols;i++)if(i!==Math.floor(cols/2)){
   const u=x+((i+.5)/cols-.5)*w;
   plane(u,z+d*.5+.068,1.09,1.22,1.39,0,'#ffd072',0);
   plane(u,z+d*.5+.087,1.08,1.97,.64,0,'#ffec9b',1)
  }
  return h
 }
 function frame(x,z,w,d,r){
  strip(x,z,w+.14,d+.16,0,.4,stone,0);
  for(const s of [-1,1]){
   const u=x+s*w/2,v=z+s*d/2;
   for(let j=0;j<r;j++){
    strip(u,z,.32,d+.42,.42+j*.31,.282,pine);
    strip(x,v,w+.62,.32,.42+j*.31,.282,wood)
   }
   for(let j=0;j<=4;j++){
    const a=x+w*(j/4-.5);
    strip(a,v,.3,.3,.4,3.8,umber,0);
    if(j<4)spar([a,.52,v],[a+w*.25,4.2,v],.17,pine)
   }
   strip(x,v,w+.28,.34,4.15,.42,wood,0);
   for(let j=0;j<3;j++){
    const p=x+w*(j/2-.5);
    spar([p,4.32,v],[p,6.43,z],.33,pine,0)
   }
  }
  strip(x,z,w+.38,.35,6.32,.37,umber)
 }
 function platform(x,z,w,d,h=1.27){
  strip(x,z,w,d,h-.31,.31,'#af8056',0);
  for(let i=0;i<=Math.floor(d/.77);i++)strip(x,z-d/2+i*.77,w,.06,h,.04,umber,2);
  for(const s of [-1,1])for(let i=0;i<=4;i++)strip(x+s*(w/2-.33),z+.4+(d-.8)*(i*.25-.5),.59,.66,0,h+.5,umber,0)
 }
 function cylinderX(x,y,z,length,r,c,cap){
  const p=(s,i)=>[x+s*length/2,y+Math.sin(i*PI/6)*r,z+Math.cos(i*PI/6)*r];
  for(let j=0;j<12;j++){
   polygon([p(-1,j),p(-1,j+1),p(1,j+1),p(1,j)],c,.89+Math.sin(j*.52)*.16,1);
   for(const s of [-1,1])polygon([[x+s*length/2,y,z],p(s,j),p(s,j+1)],cap,.92,1)
  }
 }
 // Working models for the three chapters on fisheries.
 const liman=limanKeys.has(key);
 if(ozKeys.has(key)||liman||['bakerytwo','boatshop','iceplant','ozcans','ozcrane','smokeframe','twins','kungas','cooper','uddrail','basepower','chwork','plots','factorydepot'].includes(key)){
  const enamel='#3c827f',wheat='#f1c170',tin='#afbec1',rustRed='#a14d38';
  function drum(x,z,y,r,h,paint,barrel=false){
   const ring=(j,H,R)=>[x+R*Math.cos(j*PI/6),y+H,z+R*Math.sin(j*PI/6)];
   const side=(a,b,u,v,c,l)=>{
    for(let i=0;i<12;i++)polygon([ring(i,a,u),ring(i+1,a,u),ring(i+1,b,v),ring(i,b,v)],c,.86+.18*Math.sin(i*.524+.8),l)
   };
   if(barrel){
    side(0,h*.5,r*.86,r,paint,0);side(h*.5,h,r,r*.86,paint,0);
    for(const t of [.12,.76])side(h*t,h*(t+.11),r*.959,r*.959,iron,1)
   }else side(0,h,r,r,paint,0);
   for(let i=0;i<12;i++)polygon([ring(i,h,r*(barrel?.86:1)),ring(i+1,h,r*(barrel?.86:1)),[x,y+h,z]],barrel?pine:tin,1.08)
  }
  function engine(x,z,y,paint){
   strip(x,z,10.8,5.75,y,.72,slate,0);
   cylinderX(x-.3,y+2.48,z,8.94,1.7,paint,iron);
   for(const dx of [-4.3,1.3,3.8])cylinderX(x+dx,y+2.48,z,.37,1.8,steel,steel);
   for(const dx of [-3,-1,1])drum(x+dx,z,y+3.89,.77,1.32,paint);
   const p=(j,r)=>[x+2.45+r*Math.sin(PI*j/9),y+2.69+r*Math.cos(PI*j/9),z+2.28];
   for(let i=0;i<18;i++){
    spar(p(i,2.4),p(i+1,2.4),.33,ox,0);
    if(!(i%3))spar(p(0,0),p(i,2.25),.21,ox)
   }
   strip(x+2.45,z+1.17,.54,2.54,y+2.4,.58,brass)
  }
  function cutaway(w,d,h){
   strip(0,0,w,d,0,.49,stone,0);
   strip(0,-d*.5,w,.46,.49,h,ox,0);
   for(const s of [-1,1]){
    strip(s*w*.5,0,.41,d,.48,1.12,ox,0);
    strip(s*w*.5,-d*.5+2,.45,4,.48,h,ox,0);
    spar([s*w*.49,h-.2,-d*.5+2],[s*w*.49,1.61,d*.25],.28,iron)
   }
   strip(0,-d*.5+1.84,w+1,4.87,h+.48,.39,slate,0);
   for(let i=-2;i<=2;i++)windowAt(w*i*.187,-d*.5+.26,h*.39,w*.131,h*.45,0,cream)
  }
  if(key==='basepower'||key==='twins'){
   const twin=key==='twins';
   cutaway(twin?32:22,16,7.44);
   if(twin){for(const x of [-7,7])engine(x,1,.49,enamel)}
   else{
    engine(-3.55,.55,.49,iron);
    strip(6,-2,4,2.25,.49,4.25,'#4e736a',0);
    for(let i=-1;i<=1;i++)strip(6+i,-.83,.69,.07,3,.82,ivory);
    for(let i=-1;i<=1;i++)strip(6+i,-.73,.19,.28,1.72,.59,brass);
    spar([-5,5.46,.55],[-5,7.28,.55],.54,grey);
    spar([-5,7.28,.55],[-5,7.28,-7],.54,grey)
   }
  }
  if(key==='chwork'){
   cutaway(31,18,8);
   for(const x of [-8,7]){
    strip(x,0,10,3.7,.49,1.45,enamel,0);
    strip(x,0,11,4.06,1.94,.34,steel);
    for(const a of [-1,1])strip(x+4*a,0,1.81,3.02,2.28,2.95,iron,0);
    cylinderX(x,4.23,0,7,1.01,brass,grey);
    for(let j=0;j<4;j++)cylinderX(x+j*.72-1.6,4.23,0,.36,1.29,iron,tin);
    rack(x,5.86,8,2.27,.51)
   }
  }
  if(key==='factorydepot'||key==='cooper'){
   const cooper=key==='cooper';
   hall(-3.5,-4,19,15,7.4,cooper?pine:'#ae6844',true,cooper);
   platform(-3,6.1,22,5.05,.74);
   for(let i=0;i<6;i++)drum(i*2.7-12,6,.76,1.18,2.77,i%2?pine:wood,true);
   if(cooper){
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)drum(8+i*2.48,-7+j*2.54,0,1.18,2.68,j%2?pine:wood,true);
    for(let i=0;i<2;i++)rack(11,3.58+2*i,4.62,1.61,0)
   }else for(let i=0;i<4;i++){
    const z=-8+i*3.42;
    strip(10,z,5.17,3.25,0,2.45,pine,0);
    for(const x of [8.52,11.48])strip(x,z,.24,3.31,0,2.56,umber)
   }
  }
  if(ozKeys.has(key)){
   const green='#718c54',ink='#244e5e',rowan='#cd6038';
   function table(x,z,w,d,y=2.16,col=pine){
    for(const a of [-1,1])for(const b of [-1,1])strip(x+a*(w*.5-.34),z+b*(d*.5-.3),.31,.31,.48,y-.48,umber);
    strip(x,z,w,d,y,.28,col,0)
   }
   function crate(x,z,y,col=wood){
    strip(x,z,3.55,2.38,y,1.56,col,0);
    for(const a of [-1,1])strip(x+a*1.35,z,.22,2.47,y,1.58,umber)
   }
   function basin(x,z,y,w,d,col){
    strip(x,z,w,d,y,1.26,steel,0);strip(x,z,w-.46,d-.46,y+1.26,.05,col);
    for(const a of [-1,1])strip(x,z+a*d*.46,w,.27,y+1.26,.24,tin)
   }
   if(key==='ozworks'){
    hall(-5,-1,15,12,6.42,wood);house(9,-2,10,9,1,cream,ox,3);
    platform(-4,7,18,3.1,.94);
    for(let i=0;i<5;i++)drum(-10+2.55*i,7,.96,.96,2.19,pine,true);
    for(let i=0;i<3;i++)crate(6+3.99*i,6,0)
   }
   if(key==='ozfleet'){
    for(const [x,w,l,c] of [[-8,7.53,23,ink],[1,5.63,18,wood]]){
     for(const z of [-5,0,5]){
      strip(x,z,w+2,1.51,.02,1.27,umber,0);
      for(const a of [-1,1])spar([x+a*(w/2+1),.2,z],[x+a*w*.38,3.39,z],.41,pine,0)
     }
     hull(x,0,1.26,w,l,c,x<0)
    }
    engine(12,5,0,enamel);rack(12,-5,9,3,.04);
    for(const x of [6.8,17.2])strip(x,4,.63,.74,0,10.51,wood,0);
    strip(12,4,12.6,.96,10.26,.7,iron,0);
    spar([12,10.3,4],[12,6.4,4],.16,iron);drum(12,4,5.8,.59,.79,brass)
   }
   if(key==='ozcask'){
    cutaway(26,16,7);rack(-8,-3.3,7,4,.51);
    for(let j=0;j<2;j++)for(let i=0;i<3;i++)drum(4.2+i*3.23,j*3.49-1.2,.51,1.45,3.59,pine,true);
    for(let i=0;i<13;i++){
     const a=i*PI/8,b=(r,y)=>[-5+Math.sin(a)*r,y,3.3+Math.cos(a)*r];
     spar(b(2.23,.56),b(2.79,5.86),.84,i%2?pine:wood,0);
     spar(b(2.68,1.76),[-5+Math.sin(a+PI/8)*2.68,1.76,3.3+Math.cos(a+PI/8)*2.68],.27,iron)
    }
   }
   if(key==='ozwash'||key==='ozroe'){
    const roe=key==='ozroe';cutaway(29,17,7.93);
    for(let i=-1;i<=1;i++){
     const u=i*8.6;
     if(roe){
      table(u,-1,7.34,4.36,2.43,cream);
      for(const x of [u-1.68,u+1.68]){
       drum(x,-1,2.71,1.38,.75,iron);
       strip(x,-1,1.91,1.91,3.47,.07,rowan);
       for(let j=-2;j<3;j++)strip(x+.38*j,-1,.056,1.86,3.55,.085,wheat)
      }
      for(const z of [4,6.47])for(let n=0;n<3;n++)drum(u-2.17+n*2.15,z,.49,.87,1.73,n%2?enamel:slate)
     }else{
      basin(u,-2.14,.49,7.6,4.3,'#6f9fa8');
      strip(u,-4.41,.4,.4,.53,3.43,iron);strip(u,-3.54,.4,2.03,3.74,.34,steel);
      table(u,3.47,7.57,3.27);
      for(let j=-2;j<=2;j++)spar([u+j*1.34-.36,2.68,2.6],[u+j*1.34+.31,2.68,4.33],.41,j%2?ink:steel)
     }
    }
   }
   if(key==='oztrap'){
    const knot=(x,z)=>[x,3.71,z];
    const fence=(x,z,u,v,n)=>{
     for(let i=0;i<n;i++){
      const a=x+(u-x)*i/n,b=z+(v-z)*i/n;
      strip(a,b,.38,.38,.02,3.92+(i%3)*.17,wood,0);
      for(const j of [1,2,3])strip(a+(u-x)*j/n/4,b+(v-z)*j/n/4,.17,.17,0,3.18,pine)
     }
     for(const y of [.93,3.28])spar([x,y,z],[u,y,v],.24,umber,0)
    };
    fence(-31,-12,11,3,14);fence(11,3,6,12,4);fence(6,12,25,12,6);
    fence(25,12,25,-1,5);fence(25,-1,9,-1,6);fence(9,-1,14,4,3);
    platform(17,-6,16,8,2.88);strip(17,-7,7.43,5.33,2.88,4.57,pine,0);
    beamRoof(17,-7,8.5,6.26,7.45,2,slate,pine);windowAt(17,-4.28,4.78,3.21,1.72);
    spar(knot(14,4),knot(17,-2),.23,wood)
   }
   if(key==='ozraft'){
    platform(-5,.82,21,17,1.39);platform(-5,-10,8,6,1.42);
    for(const a of [-1,1])for(const z of [-5.62,6.63])strip(-5+a*9.22,z,.57,.57,1.39,4.13,wood,0);
    for(let i=0;i<4;i++)drum(-12.72,-3.55+i*3.37,1.43,1.24,2.84,pine,true);
    for(const a of [-1,1]){
     spar([-7,4.41,1+a*1.69],[5,2.38,1+a*1.69],.52,iron,0);
     for(const x of [-7,3])strip(x,1+a*1.69,.49,.49,1.39,x===3?1.29:2.99,steel)
    }
    for(let i=0;i<12;i++){
     const x=-6.66+i,y=4.34-i*.169;
     strip(x,1,.98,3.09,y,.24,enamel,0);
     strip(x,1,.14,3.15,y+.24,.21,cream);
     if(i%2)spar([x+.32,y+.57,-.09],[x+.48,y+.57,1.86],.32,tin)
    }
    for(let i=0;i<3;i++)crate(-6+i*4,6,1.41);
    partition({fishingBoat:true},()=>hull(10.47,6.8,.02,6.2,17.6,ink,true,-1))
   }
   if(key==='ozbench'){
    cutaway(30,18,8);engine(-8.1,-.38,.5,enamel);
    table(6,.48,12.4,4.8,2.28,steel);
    for(const x of [1.73,10.47])strip(x,.44,2.2,3.36,2.55,2.93,iron,0);
    cylinderX(6,4.34,.53,10.92,.55,brass,steel);
    cylinderX(3.41,4.34,.53,.73,1.36,slate,iron);
    rack(6,6.33,11,2.21,.51)
   }
   if(key==='ozdine'){
    cutaway(36,23,9.3);
    for(const a of [-1,0,1])for(const b of [-1,1]){
     const x=a*8.62-4,z=b*4.52;
     table(x,z,6.77,3.24,2.18,cream);
     for(const t of [-1,1]){
      table(x,z+t*2.72,6.45,.99,1.18);
      for(const i of [-1,0,1])drum(x+i*1.92,z+t*.73,2.46,.57,.14,enamel)
     }
    }
    strip(13.71,.12,4.34,17,.51,2.1,wood,0);
    for(let j=0;j<4;j++)drum(13.71,-5.7+j*3.66,2.61,1.32,1.86,steel)
   }
   if(key==='ozdesk'){
    house(0,-1.7,18,10,1,cream,slate,5);
    for(const x of [4.34,8.56])strip(x,6,.22,.29,.03,3.57,wood,0);
    strip(6.45,6,4.83,.24,1.6,2.19,enamel,0);
    for(const x of [5.4,7.48])plane(x,6.14,1.51,2.07,1.34,0,cream)
   }
   if(key==='ozbase'){
    hall(-8,-2,18,14,7.53,cream);hall(9,-3,13,12,6.43,wood,false);
    platform(-8,7.72,17.33,4.32,.82);
    for(let i=0;i<4;i++)crate(-14+i*4.01,7.71,.86);
    for(let i=0;i<4;i++)for(let j=0;j<2;j++)drum(4.05+3.16*i,4.96+j*3,0,1.31,3.54,pine,true);
    for(const z of [-3,.6])cylinderX(9,8.35,z,9.3,.97,steel,iron)
   }
   if(key==='ozforest'){
    house(-14,-6,13,8,1,pine,slate,3);
    for(const [x,z,r] of [[-11,6.45,3],[11.52,-6,4],[11.52,6.45,2]]){
     for(const a of [-1,1])strip(x+6*a,z,.78,10,.04,.56,umber,0);
     for(let i=0;i<r;i++)for(let j=0;j<6-i;j++)cylinderX(x,1.33+i*1.35,z+(j-2.5+i*.5)*1.62,18.48+(j%2),.78,(i+j)%2?wood:umber,wheat)
    }
   }
   if(key==='ozblock'){
    for(const x of [-14.14,14.14])for(const z of [-10.45,9.36])house(x,z,24.51,9.31,2,z>0?pine:cream,slate,9);
    drum(0,.35,.04,1.46,1.24,stone);strip(0,.35,.51,.51,1.2,2.52,iron);
    spar([-.41,3.54,.35],[2.12,2.8,.35],.26,enamel);
    for(const x of [-24,-21,-18,-15,15,18,21,24])for(const s of [-1,1]){
     strip(x+s*.36,0,1.66,1.45,.21,1.71,green,0);strip(x,.28,.31,.29,0,2.03,wood)
    }
   }
   if(key==='ozreading'){
    cutaway(24,15,7.2);
    for(const x of [-8,0,8]){
     strip(x,-4.68,6.94,1.34,.5,5.71,umber,0);
     for(let j=0;j<4;j++){
      strip(x,-3.93,6.99,1.19,.67+j*1.33,.16,pine);
      for(let i=0;i<12;i++)strip(x-2.93+i*.53,-3.72,.47,.68,.85+j*1.33,.83+.27*(i%3)/2,[ox,cream,enamel,brass,ink][(i+j)%5])
     }
    }
    for(const x of [-5.62,5.62]){
     table(x,2,8.9,3.26);table(x,5,8.55,1.13,1.26);
     for(let j=-1;j<2;j++)strip(x+2.55*j,2.43,1.83,1.14,2.45,.23,j?cream:ox)
    }
   }
   if(key==='ozclub'){
    cutaway(30,21,9.32);strip(0,-6.54,28,6,.5,2.04,pine,0);
    strip(0,-8,24,.47,2.54,6.67,cream,0);
    for(const s of [-1,1])for(let i=0;i<4;i++)strip(s*(9.76+i*1.18),-6.57+i%2*.38,1.24,.68,2.54,6.42,i%2?ox:rust,0);
    strip(0,-6.47,28,.76,8.12,1.46,ox,0);
    for(let j=0;j<4;j++)for(const x of [-7,7]){
     table(x,-.78+j*3.04,10.76,1.22,1.41);
     strip(x,-.19+j*3.04,10.76,.32,1.65,1.53,wood,0)
    }
   }
   if(key==='ozfarm'){
    house(-12,-7,11,7,1,wood,slate,3);
    for(let i=0;i<9;i++){
     const x=-16.18+4.14*i,d=i<3?11:21,z=i<3?5:0;
     strip(x,z,3.12,d,.04,.48,umber,0);
     for(let j=0;j<d/2;j++)for(const a of [-1,1])strip(x+.71*a,z+j*2-d/2+.63,.96,1.26,.51,.72,(j+i)%2?green:'#899f5a',0)
    }
   }
   return
  }
  if(liman)return buildLiman(key,{polygon,strip,spar,cutaway,drum,platform,partition,rack,hull,hall,house,roof,plane,cylinderX,windowAt,iron,steel,slate,pine,wood,ox,cream,umber,tin,enamel,wheat,brass,glass});
  if(key==='bakerytwo'){
   house(-4,-2,18.3,12.2,1,'#b27852',slate,5);
   hall(9.8,-1.23,9.16,12.3,5.63,ox,true);
   stack(11.9,-4.58,12.1,1.31);
   platform(9.68,6.17,10.43,2.77,.68);
   for(let j=0;j<3;j++){
    const x=6.48+j*2.35;
    strip(x,6.34,2,1.69,.69,1.14,wood,0);
    for(let k=0;k<3;k++)cylinderX(x,1.94,5.8+k*.49,1.77,.238,wheat,pine)
   }
  }
  if(key==='boatshop'){
   hall(-9,-5,14,13,7.61,'#926040',true,true);
   hall(4.5,-5,12.37,12.7,6.21,'#c69c65',false);
   for(let j=0;j<4;j++)rack(15.7,-10+j*3,8.35,2.52,0);
   const start=surfaces.length;
   hull(0,0,.98,5.74,24.8,'#28636a',false,1);
   for(const f of surfaces.slice(start))f.p=f.p.map(([x,y,z])=>[z,y,7.3-x]);
   for(const x of [-9,-3,3,8]){
    strip(x,7.3,.96,8.92,.1,.79,umber,0);
    for(const s of [-1,1])spar([x,.32,7.3+4*s],[x,2.84,7.3+2.36*s],.46,pine,0)
   }
  }
  if(key==='plots'){
   house(-16,-8,17,10,1,'#b67e50',slate,5);
   for(let i=0;i<10;i++){
    const x=-25+5.52*i,a=i<4?2:-15;
    strip(x,(a+14)/2,4.65,14-a,.01,.23,i%2?'#966e4c':'#af8554',0);
    for(const s of [-1,1])strip(x+1.19*s,(a+14)/2,1.53,13-a,.24,.42,i%3?'#798246':'#46735b',0);
    for(let j=a+1;j<14;j+=2.1)strip(x,j,4.46,.25,.24,.48,'#745539',2)
   }
   for(let i=0;i<16;i++){
    strip(-27+i*3.55,15,.36,.33,0,1.9,wood,0);
    if(i<11)for(const y of [.53,1.24])strip(-25.22+i*3.55,15,3.62,.21,y,.24,pine)
   }
  }
  if(key==='smokeframe'){
   hall(-7,0,10,17,7.47,rustRed);stack(-7,-6,16.3,2.04);
   partition({before:1945},()=>frame(6,0,12,17,5));
   partition({since:1945},()=>hall(6,0,12,17,7.9,cream));stack(6,-6,12.38,1.9);
   rack(3.21,11,12.57,2.31,.1)
  }
  if(key==='iceplant'){
   partition({before:1936},()=>{
    frame(-7,-.6,22,19,4);frame(10,0,10,14,2);
    for(let j=0;j<3;j++)rack(-11+12*j,12,11,3,.11);
    for(let i=0;i<5;i++)cylinderX(11,.38,-9-i*.9,10,.37,wood,wheat)
   });
   partition({since:1936},()=>{
    hall(-7,-1,22,24,10.2,'#d7c19a',true,true);
    hall(11.4,-3,13.8,17.92,7.76,rustRed,false);
    stack(15,-9,19.86,2.62);platform(-7,12.1,22,2.15,1);
    for(let i=0;i<5;i++)strip(-15+4*i,12.27,3,1.77,1.04,1.5,i%2?pine:wood);
    for(let j=0;j<2;j++)cylinderX(11,1.52,8.86+3.38*j,10.27,1.36,grey,tin);
    for(const x of [-16,2])strip(x,11.21,.65,.38,1.13,7.79,cream)
   })
  }
  if(key==='ozcans'){
   cutaway(46,21,9.25);
   partition({before:1944},()=>{
    engine(-15,-2,.52,enamel);
    strip(6,-2,28,4,.5,1.52,iron,0);strip(6,-2,28,3.8,2.02,.16,steel,0);
    for(let i=0;i<12;i++)drum(-6+i*2.2,-2,2.18,.74,1.55,i%3?slate:brass);
    for(let i=0;i<10;i++)partition({trialBox:i+1},()=>{
     const x=-14.4+i%5*7.2,z=i<5?3.29:7.6;
     strip(x,z,5.84,3.39,.51,2.24,pine,0);
     for(const a of [-1,1])strip(x+a*2.26,z,.29,3.47,.5,2.35,umber);
     strip(x,z+1.73,2.09,.075,1.22,.93,cream)
    })
   });
   partition({since:1944,before:1945},()=>{
    for(let i=-2;i<3;i++){
     strip(i*9.6,-1,.37,.45,.52,8.47,wood,0);
     spar([i*9.6,8.59,-1],[i*9.6,9.45,-10],.37,pine);
     rack(i*9.6,4,8.6,2.6,.59)
    }
    strip(0,-1,39,.33,8.83,.32,umber,0)
   });
   partition({since:1945},()=>{
    partition({station:'energy'},()=>{
     engine(-14.57,3,.5,enamel);
     cylinderX(-14.09,3.49,-4.23,12.05,2.74,slate,steel);
     strip(-19.1,-4,1.34,1.35,6.2,6.22,iron,0);
     strip(-19.1,-4,1.62,1.62,11.95,.52,ox)
    });
    partition({station:'fish'},()=>{
     for(const a of [-1,1])for(const b of [-1,1])strip(a*3.7,b*2.6,.5,.5,.49,5.93,iron,0);
     const corners=(r,h)=>[[-r,h,-.75*r],[r,h,-.75*r],[r,h,.75*r],[-r,h,.75*r]];
     const low=corners(1.45,2.64),high=corners(4.83,6.38);
     for(let i=0;i<4;i++){
      const n=(i+1)%4;polygon([low[i],low[n],high[n],high[i]],steel,.77+.11*i);
      spar(high[i],high[n],.3,brass)
     }
     strip(0,0,2.91,2.19,2.34,.4,iron,0);
     strip(0,5.88,6.13,3.34,.54,1.45,wood,0)
    });
    partition({station:'tins'},()=>{
     strip(14.55,1.6,13.2,4.55,.49,1.59,enamel,0);
     strip(14.55,1.6,13.7,4.95,2.08,.32,steel,0);
     strip(11,.08,3.2,1.54,2.4,4.48,iron,0);
     strip(11,1.71,3.44,4.98,6.53,.81,enamel,0);
     drum(11,2.47,4.34,1.25,2.27,iron);
     for(let i=0;i<5;i++)for(let j=0;j<2;j++)drum(13.46+i*1.52,.62+j*1.88,2.4,.68,1.66,steel);
     for(let j=0;j<4;j++)strip(8.8+3.73*j,-5.39,3.54,3.77,.5,2.73,pine,0)
    })
   })
  }
  if(key==='ozcrane'||key==='kungas'){
   const hoist=key==='ozcrane';
   platform(-5,-6,9,21,1.28);platform(-5,5,14,9,1.23);
   for(let i=0;i<4;i++)drum(-10+i*2.46,7,1.25,1.01,2.36,pine,true);
   if(hoist)crane(-6,2,15,1,brass);
   const start=surfaces.length;
   if(hoist){
    hull(6.39,4.23,0,4.77,13.41,'#22576a',true,-1);
    for(let i=0;i<2;i++){
     hull(6.39,17.85+i*10.51,.02,3.31,9.18,wood,false,-1);
     spar([6.39,1.45,i?22.39:10.85],[6.39,1.45,13.46+i*10.51],.086,umber)
    }
   }else{
    hull(6.44,9.64,.02,6.53,18.3,'#2d6264',false,-1);
    for(let i=0;i<5;i++)strip(6.44,4+i*2.75,4.31,2.18,2.76,.39,tin)
   }
   for(const f of surfaces.slice(start))f.fishingBoat=true
  }
  if(key==='uddrail'){
   strip(0,0,39,5.14,0,.19,'#9b8b74',0);
   for(let i=0;i<27;i++)strip(-18.85+1.45*i,0,.52,3.55,.19,.29,umber,0);
   for(const s of [-1,1]){
    strip(0,1.13*s,39,.21,.48,.33,iron,0);strip(0,1.13*s,39,.32,.78,.08,tin);
    for(let i=0;i<14;i++)strip(-18.85+i*2.9,1.13*s,.37,.58,.47,.12,grey)
   }
   for(let i=0;i<6;i++)cylinderX(-10,.49,3.69+i*.77,10.88,.36,wood,wheat);
   for(const x of [10,14,18])strip(x,-4,.52,.52,0,2.5,wood,0)
  }
  return
 }
 if(key==='yardmill'){
  strip(0,0,45,29,0,.09,'#b49575',0);
  hall(-8,-3.3,18.3,19.5,7.1,wood,true,true);
  for(const z of [-10.2,-6.8,-3.5])rack(11,z,15.2,2.29,.1);
  for(let j=0;j<6;j++)for(let n=0;n<3;n++)cylinderX(11+(j%2)*.45,.52+n*.83,2.4+j*.88,13,.44,umber,'#e1ab64');
  partition({since:1939},()=>{
   for(const s of [-1,1]){
    spar([-8+s*1.65,.71,6.7],[-8+s*1.65,2.8,14],.37,iron,0);
    strip(-8+s*1.65,13.7,.24,.31,0,2.8,steel)
   }
   for(let j=0;j<5;j++)cylinderX(-8,1.45+j*.39,7.18+j*1.4,6.7,.37,wood,'#e8c38f');
   for(const x of [3,20]){
    strip(x,-9,.45,.45,0,10,umber,0);
    strip(x,-9,.29,3.1,9.11,.25,umber)
   }
   for(const s of [-1,1])for(let j=0;j<2;j++)spar([3+8.5*j,9.35-j*.8,-9+s],[11.5+8.5*j,8.55+j*.8,-9+s],.085,iron)
  })
 }
 if(key==='yardpower'){
  strip(0,0,33,21,0,.4,stone,0);
  hall(-8.8,-1,12,16,8.31,ox,false,true);stack(-13,-6.3,18,1.9);
  wall(6,-8,17,1,.4,7.4,ox);
  for(const x of [-1,6,13])windowAt(x,-7.46,2,3.2,4,0,cream);
  for(const s of [-1,1]){
   strip(6,s*7.7,17,1,.42,.7,ox);
   strip(14,s*7.7,.73,.68,0,7.39,ox,0);
   spar([14,7.21,s*7.7],[14,9.45,0],.47,iron);
   strip(6,s*7.7,17,.51,7.11,.36,iron)
  }
  strip(6,0,17,.49,9.22,.38,iron);
  strip(5,0,13,5.5,.4,.92,slate);
  cylinderX(5,3.07,0,11,1.72,'#3f5055',iron);
  for(const x of [0,4,9])cylinderX(x,3.07,0,.38,1.82,steel,steel);
  strip(10,0,.67,.67,4.6,3.5,iron);
  for(let i=0;i<14;i++){
   const p=(j,r)=>[3+r*Math.sin(PI*j/7),3.7+r*Math.cos(PI*j/7),2.64];
   spar(p(i,2.26),p(i+1,2.26),.32,ox);
   if(i%2===0)spar(p(0,0),p(i,2.19),.17,ox)
  }
 }
 if(key==='mess'){
  // Cutaway at window-sill level. The source gives an upper bound, not a plan.
  strip(0,0,22,14,0,.56,wood,0);
  for(let j=0;j<22;j++)strip(0,-6.9+j*.63,22,.036,.56,.02,umber,2);
  for(const s of [-1,1]){
   strip(11*s,0,.32,14,.5,2.64,pine,0);
   strip(11*s,0,.5,14,.34,.47,stone);
   for(const z of [-3.1,.4,3.9])windowAt(11.16*s,z,1.1,1.39,1.62,s*PI/2);
   strip(s*6.37,6.87,9.36,.3,.52,.73,pine,0)
  }
  strip(0,-6.93,22,.35,.51,3.82,wood,0);strip(0,-5.27,22.69,4.5,4.21,.34,grey,0);
  for(const x of [-6.6,0,6.6])windowAt(x,-6.73,1.31,4.89,1.98);
  strip(0,-4.91,18.55,1.1,.58,1.27,cream,0);
  strip(0,-4.91,18.79,1.39,1.85,.13,steel);
  strip(0,6.87,3.54,.32,.54,2.83,wood,0);
  porch(0,7,2.41,.56,false);
  strip(0,6.9,3.77,.67,3.36,.18,cream);
  for(const x of [-8,-4.53,0,4.53,8])for(const z of [-1.4,3.42]){
   strip(x,z,2.7,.94,.56,.93,umber);
   strip(x,z,2.99,1.3,1.48,.13,'#e4bc81',0);
   for(const u of [-.9,0,.9])strip(x+u,z+.16,.39,.39,1.61,.07,ivory);
   for(const s of [-1,1])for(const dx of [-.75,.75]){
    strip(x+dx,z+s*1.18,.44,.44,.59,.57,umber);
    strip(x+dx,z+s*1.18,.58,.58,1.16,.11,wood)
   }
  }
 }
 if(key==='lamp'||key==='loaders'){
  const one=key==='lamp';
  house(0,0,one?27:33,9,1,one?'#a16c48':'#856247',one?'#475965':'#7b695a',one?9:11,one);
  if(one){
   strip(11,7,.32,.32,0,6.2,umber);strip(11,7,2,.29,5.78,.26,wood);
   spar([11,5.99,7],[8,4.57,4.38],.052,iron)
  }else{
   wall(-10,5.58,4.1,2.8,0,3.4,wood);
   roof(-10,5.67,4.95,3.34,3.4,1.2,slate,0);
   porch(-10,7,2.42,.51,false)
  }
 }
 if(key==='seastore'){
  const h=body(0,0,16.3,9.4,1,'#b88250',5,{skip:i=>i===2,step:3.72,win:2.43,wh:2.26});
  roof(0,0,17.42,10.56,h,2.46,slate,.21);porch(0,4.71,2.39,.67,false);
  strip(0,5.79,17.37,2.85,3.93,.26,'#617c75',0);
  for(const x of [-7.87,-2,2,7.87])strip(x,6.99,.23,.22,0,3.93,cream);
  for(const a of [-1,1])strip(a*4.85,5.08,5.75,.74,1.12,.1,pine);
  for(const x of [-10,10])for(const z of [1,3.2,5.4])for(let j=0;j<(z===1?2:1);j++){
   strip(x,z,2,1.8,j*1.4,1.39,wood,0);
   for(const s of [-1,1])strip(x+s*.69,z,.13,1.92,j*1.4,1.4,cream)
  }
 }
 if(key==='fishpier'){
  house(-14.6,-18,25,9,1,wood,slate,7);
  frame(14,-18,24,9,8);rack(14,-6,9,2,0);
  platform(0,4.2,8.5,23.2);
  for(const s of [-1,1]){
   for(const z of [18.5,23.5,28.5])strip(3.84*s,z,.77,.77,0,2.1,umber,0);
   spar([s*3.85,1.3,15.7],[s*3.85,1.3,23.7],.52,wood);
   spar([s*3.83,.3,18.55],[s*3.83,1.25,23.48],.32,pine)
  }
  for(const z of [18.5,23.5])strip(0,z,9.12,.42,1.48,.24,wood);
  for(let i=0;i<5;i++)cylinderX(-14,.48,-6+i,12.5,.47,umber,pine)
 }
 if(key==='cannery'){
  strip(0,-14,62,20,0,.4,'#a79378',0);
  hall(4,-15.34,22,18.75,10,ox,true,true);hall(-14.74,-14.5,13,16,6.32,'#b58255',false);
  stack(-20,-20,17.92);stack(13,-22.11,14,1.36);
  wall(21,-15.8,11,15,0,4.2,cream);roof(21,-15.8,12,16,4.2,1.86,slate);
  platform(0,-3.32,61.1,5.75,1.18);platform(3,12.25,10,28,1.21);
  for(let i=0;i<6;i++)strip(-23+i*3,-3,2.61,2.33,1.21,1.37,pine);
  const boatStart=surfaces.length;
  hull(12.1,15.4,.03,6.61,23.78,'#305365',false,-1);
  for(const f of surfaces.slice(boatStart))f.cargoBoat=true;
  for(let j=0;j<3;j++)strip(12.1,11+j*3,4,2.68,2.87,.67,'#a5bab4');
  partition({before:1942},()=>{
   for(let j=0;j<5;j++){
    const z=4+j*4;
    strip(5,z,2.6,2.08,1.26,1.28,wood,0);
    for(const s of [-1,1])strip(5+s,z,.13,2.14,1.26,1.38,cream);
    strip(5,z,2.46,1.98,2.54,.21,steel)
   }
  });
  partition({since:1942},()=>{
   // Raised hatch at the receiving end of the belt.
   plane(4,-5.58,4.95,4.74,2.76,0,iron,0);
   plane(4,-5.52,4.54,4.91,2.38,0,'#1a2c2d',0);
   strip(4,-5.2,5.23,1.49,7.44,.22,cream,0);
   // z runs from the loading hopper to the open doors. Trays move up the incline.
   for(const s of [-1,1]){
    for(let i=0;i<7;i++){
     const z=-5+i*4.4,h=5.1-.12*z;
     strip(4+s*1.52,z,.29,.29,1.1,h-1.11,iron,0);
     if(i<6)spar([4+s*1.52,1.22,z],[4+s*1.52,h-.52,z+4.4],.24,steel);
    }
    spar([4+s*1.75,5.97,-6],[4+s*1.75,2.61,22],.34,brass,0)
   }
   polygon([[2.24,5.82,-6],[5.76,5.82,-6],[5.76,2.46,22],[2.24,2.46,22]],iron);
   for(let i=0;i<24;i++){
    const z=-5.8+i*1.17;
    strip(4,z,3.54,.17,5.12-z*.12,.07,slate)
   }
   strip(5.2,22,6.45,3.7,2.39,.31,grey);
   for(const z of [20.19,23.8])strip(5.15,z,6.59,.18,2.49,.81,steel);
   // Each load is generated in its own local frame and animated with the same depth buffer as the building.
   for(let i=0;i<6;i++){
    const start=surfaces.length,z=19-i*4;
    strip(4,z,2.72,1.63,5.34-z*.12,.23,brass,0);
    for(let j=0;j<3;j++)cylinderX(4,5.77-z*.12,z+(j-1)*.43,2.22,.19,'#b9d1c9',grey);
    for(const f of surfaces.slice(start))f.tray=i
   }
  })
 }
 if(key==='pronge24'){
  const h=body(0,0,41,11,2,'#ac8156',15,{step:3.26,logs:true,skip:(i,j)=>!j&&i%5===2,paint:'#e3d3a9',wh:1.55});
  roof(0,0,42.6,12.5,h,2.85,'#5e716b',.09);
  for(const x of [-13.66,0,13.66]){
   porch(x,5.54,3.24,.67);
   for(const s of [-1,1])strip(x+s*3.94,-1,.71,.89,h+1.79,2.02,ox)
  }
 }
 if(key==='cottages'){
  for(let i=0;i<7;i++){
   const x=i<4?-24+i*16:-17+(i-4)*16,z=i<4?-12:9;
   strip(x,z,15.1,18.8,0,.05,['#969354','#92955e','#ad995c'][i%3],0);
   house(x,z,10.22,7.37,1,[wood,'#af8756','#936544','#9a7957'][i%4],[slate,'#6c5049','#677970'][i%3],3);
   for(const s of [-1,1]){
    strip(x+7.61*s,z,.19,18.5,.11,1.14,wood);
    strip(x+4.52*s,z+9,6.3,.19,.12,1,wood);
    for(let j=0;j<4;j++)strip(x+7.61*s,z-9+j*6,.28,.3,0,1.55,cream)
   }
   for(let j=0;j<3;j++)strip(x-3+j*2.7,z-6.24,2.14,2.54,.08,.25,'#835f3a')
  }
 }
 if(key==='postframe'){
  frame(-10.68,-2,14.4,8.22,8);frame(8.67,.6,19.5,11.38,3);
  rack(-10,6.7,13,2.79,0);rack(9,-7.72,15.2,2.86,0)
 }
 if(key==='fishshops'){
  hall(-8.14,-2,18.21,18.51,7.66,wood,true,true);
  hall(8.88,-1,14.9,17.6,6.42,'#96684b',true);stack(15,-7,11,1.41);
  for(let j=0;j<3;j++)rack(-15.27,8.93+2*j,8.51,1.75,0);
  for(const z of [-8,-5,-2,1,4,7])strip(21,z,8,2.22,0,.74,z%2?pine:wood);
  rack(12.9,11.29,12,2.72,0)
 }
 if(key==='smokery'){
  for(const x of [-11,0,11]){
   hall(x,-1,10.5,18.9,7.23,ox,true);
   stack(x,-7,14,1.76);
   for(const s of [-1,1])strip(x+s*3,10.72,.24,5.38,.04,.18,iron)
  }
  for(const x of [-7,7])rack(x,11.2,5.64,2.64,.12)
 }
 if(key==='portshops'||key==='koshka'){
  const forge=key==='koshka';
  hall(-8.8,-1,14,18,8.1,forge?'#aa6848':'#927150',true,true);
  hall(4.65,-2.5,11.8,15,6.12,'#ba8657',false);
  if(forge){
   hall(16,-.5,9.3,17.4,6.83,'#a3573e',true);stack(12.4,-7.2,15);stack(-13,-6.8,18.3,2.1);
   for(let i=0;i<4;i++)strip(1.67,8+i*.8,7.14,.66,0,.68,iron)
  }else{
   stack(-12.2,-6.29,13.2);
   wall(14.55,-4.53,6.52,10.48,0,3.8,wood);roof(14.55,-4.53,7.38,11,3.9,1.13,grey,0);
   for(let i=0;i<4;i++)rack(14,3.1+i*2.35,6.9,1.65,0);
  }
  rack(3.21,11.37,8.2,2.14,0);rack(-11.43,11.34,6.29,2.32,0);
  strip(0,0,43.2,27.7,0,.095,'#998671',0)
 }
 if(key==='barrack'||key==='pronge'){
  const village=key==='pronge',w=village?46:32,col=village?'#a8825c':'#8c6244',n=village?15:11;
  const h=body(0,0,w,9.25,1,col,n,{logs:true,base:.52,step:3.26,sideCols:2,paint:'#e3cda7',wh:1.58,win:1.25,skip:i=>village?i===3||i===11:i===5});
  roof(0,0,w+1.23,10.46,h+.02,2.28,village?'#646b6b':'#6d635b',0);
  for(const s of [-1,1]){
   const x=s*(w/2+.18);
   polygon([[x,h,5.13],[x,h,-5.13],[x,h+2.25,0]],wood);
   windowAt(x,0,h+.25,.79,.87,s*PI/2,trim);
   for(let j=0;j<3;j++)strip(0,4.7*s,w,.13,.09+j*.14,.12,'#77614b',2);
  }
  for(const x of village?[-12.25,12.25]:[0]){
   wall(x,5.68,3.9,2.59,.05,3.08,village?'#826044':'#b38659');
   beamRoof(x,5.88,4.59,3.32,3.09,1,slate,pine);
   porch(x,6.99,2.85,.56,false);
   plane(x,7.25,1.28,.6,2.11,0,umber);
   for(let i=-2;i<=2;i++)plane(x+i*.21,7.27,.032,.62,2.01,0,wood,2);
   for(const s of [-1,1])windowAt(x+s*1.95,5.79,1.52,1,1,s*PI/2,trim)
  }
  for(const x of village?[-17,-6,6,17]:[-10,-3.3,3.3,10]){
   strip(x,-.57,.82,.83,h+1.61,1.88,'#9b5035',0);strip(x,-.57,1.06,1.09,h+3.45,.21,umber);
   strip(x,-.57,.89,.93,h+3.66,.08,iron,2)
  }
 }
 if(key==='piers'){
  // Two piled decks at left. Three shorter decks rest on timber cribs.
  const planks='#bf9462';
  strip(0,-15,85,5.1,1.57,1.45,wood,0);
  for(let i=0;i<17;i++)strip(-40+5*i,-14.5,.87,.86,0,1.7,umber,0);
  for(let i=0;i<5;i++){
   const x=[-33,-15,3,19,35][i],seaward=i<2,d=seaward?39:25,w=seaward?11.7:10.1,z=-13+d/2,y=seaward?3.42:2.79;
   if(seaward){
    for(let j=0;j<=7;j++){
     const v=-12+(d-2)*j/7;
     for(const side of [-1,1]){
      const u=x+side*(w/2-.6);
      strip(u,v,.75,.75,0,y+.42,umber,0);
      if(j<7)spar([u,.35,v],[u,2.98,v+(d-2)/7],.32,wood)
     }
     strip(x,v,w+.16,.5,y-.64,.51,wood)
    }
   }else{
    for(let j=0;j<3;j++){
     const v=-9.33+j*8.46;
     wall(x,v,w-1.38,6.71,.03,y-.52,'#604633');
     for(let l=0;l<5;l++)strip(x,v,w-(l%2?.66:1.14),l%2?6.86:7.39,l*.46,.34,l%2?'#8a5939':'#ac7548',1)
    }
   }
   strip(x,z,w,d,y-.48,.48,planks,0);
   for(let j=0;j<d/.91;j++){
    const a=z-d/2+j*.91;
    polygon([[x-w/2,y+.04,a],[x+w/2,y+.04,a],[x+w/2,y+.04,a+.046],[x-w/2,y+.04,a+.046]],umber,1,2)
   }
   for(const side of [-1,1]){
    strip(x+side*(w/2-.16),z,.34,d,y,.21,wood);
    for(let j=0;j<4;j++){
     const u=x+side*(w/2-.98),v=z-d/2+2+j*(d-4)/3;
     strip(u,v,.64,.65,y,.85,iron);strip(u,v,1.12,.84,y+.73,.27,iron)
    }
   }
   if(i%2===0){rack(x,z-5,w*.69,3.02,y);rack(x,z-.98,w*.61,3.03,y)}
  }
 }
 // Hull made from cross sections along the keel, with raised ends and sheer.
 function hull(x,z,base,w,l,c,complete=true,stern=1){
  const sections=[[-.5,.62,.94],[-.43,.97,.94],[-.24,1,.95],[.18,1,.97],[.35,.86,1.01],[.46,.46,1.1],[.5,.04,1.16]];
  const pt=(i,s,v)=>{
   const [q,r,h]=sections[i];return [x+s*r*w*.5*[.22,.81,1][v],base+w*h*[.03,.22,.46][v],z+l*q*stern]
  };
  for(let i=0;i<sections.length-1;i++){
   for(const s of [-1,1])for(let v=0;v<2;v++)polygon([pt(i,s,v),pt(i+1,s,v),pt(i+1,s,v+1),pt(i,s,v+1)],v?c:ox,s===1?.83:1);
   polygon([pt(i,-1,2),pt(i,1,2),pt(i+1,1,2),pt(i+1,-1,2)],complete?'#9f9180':rust);
  }
  for(const i of [0,6])for(let j=0;j<2;j++)polygon([pt(i,-1,j),pt(i,1,j),pt(i,1,j+1),pt(i,-1,j+1)],j?c:ox);
  const y=base+.43*w;
  if(!complete){
   for(let j=1;j<6;j++)spar(pt(j,-1,2),pt(j,1,2),.38,pine);
   return
  }
  const v=z-l*.21*stern;
  strip(x,v,w*.81,l*.31,y,w*.27,ivory,0);strip(x,v,w*.89,l*.35,y+w*.27,w*.04,trim);
  strip(x,v,w*.65,l*.18,y+w*.31,w*.23,ivory,0);
  for(const s of [-1,1])for(let i=-2;i<=2;i++){
   plane(x+i*w*.11,v+s*(l*.09+.06),w*.075,y+w*.384,w*.085,0,iron);
   plane(x+i*w*.141,v+s*(l*.155+.05),w*.075,y+w*.12,w*.08,0,glass)
  }
  strip(x,v,w*.73,l*.2,y+w*.534,w*.04,grey);
  strip(x,v-l*.13*stern,w*.19,w*.18,y+w*.33,w*.52,ox);
  strip(x,v-l*.13*stern,w*.19,w*.18,y+w*.79,w*.079,iron);
  for(const [offset,height] of [[.21,1.05],[-.22,1.32]]){
   const q=z+l*offset*stern;
   strip(x,q,w*.025,w*.025,y,w*height,iron,0);
   strip(x,q,w*.46,.16,y+w*height*.88,.13,iron);
   for(const s of [-1,1])spar([x,y+w*height*.81,q],[x+w*s*.414,y+.1,q],.076,iron,2)
  }
  for(let j=0;j<2;j++)strip(x,z+(.04+j*.111)*l*stern,.61*w,l*.081,y+.21,.35,slate)
 }
 function crane(x,z,h,s,paint){
  const u=h*.109;
  wall(x,z,u*1.56,u*1.4,0,h*.09,iron);
  for(const a of [-1,1])for(const b of [-1,1]){
   const t=x+a*u/2,v=z+b*u/2;
   strip(t,v,.39,.39,h*.09,h*.82,paint,0);
   for(let j=1;j<=6;j++){
    const y=h*(.09+j*.13);
    if(b===1)spar([t,y-.13*h,v],[x-a*u/2,y,v],.23,paint);
    if(a===1)spar([t,y-.13*h,v],[t,y,z-b*u/2],.23,paint);
   }
  }
  strip(x,z,u*1.64,u*1.43,h*.88,h*.043,iron,0);
  wall(x+s*u*.36,z,u*1.21,u*1.13,h*.914,h*1.026,paint);
  plane(x+s*u*.36,z+u*.58,u*.97,h*.945,.053*h,0,glass);
  const a=[x,h*1.03,z],b=[x+s*h*.72,h*1.31,z+.1*h],m=[x-s*u,h*1.21,z],p=[x-s*h*.22,h*1.01,z];
  spar(a,b,.58,paint,0);spar(a,p,.91,paint,0);spar(a,m,.53,iron);spar(m,p,.28,iron);
  spar(m,b,.122,iron);strip(p[0],z,u*1.17,u*1.25,h*.89,.14*h,steel);
  const step=(i,y)=>a.map((v,k)=>v+(b[k]-v)*i/10+(k===1?y:0));
  spar(step(0,1.32),step(10,1.32),.34,paint);
  for(let i=0;i<10;i++)spar(step(i,(i%2)*1.32),step(i+1,((i+1)%2)*1.32),.21,paint,2);
  strip(b[0],b[2],.089,.09,.58*h,.73*h,iron);strip(b[0],b[2],.54,.56,.58*h,1.01,brass)
 }
 if(key==='firsthall'){
  strip(0,0,27,40,0,.24,'#ad987e',0);
  for(let j=0;j<7;j++){
   const v=j*4.2-15;
   for(const s of [-1,1]){
    strip(s*9.1,v,.57,.53,0,9.52,wood,0);
    spar([s*9.1,9.47,v],[0,13.43,v],.51,wood,0);
    spar([s*9.1,6.6,v],[s*6,9.23,v],.32,wood)
   }
   strip(0,v,18.3,.46,9.13,.37,wood)
  }
  for(const s of [-1,1]){
   strip(s*9.1,-2.36,.63,26.12,9.13,.57,wood,0);
   strip(s*2.7,.3,.38,38.04,.24,.18,steel);
  }
  partition({before:1940},()=>{
   for(let j=0;j<3;j++)rack(-3,12.41+j*2.4,10.43,1.98,.25);
   rack(3.2,-4.33,9,3.8,.26)
  });
  partition({since:1940},()=>{
   for(const s of [-1,1]){
    wall(s*9.31,-2.39,.34,25.9,.26,9.62,'#966640');
    for(let i=0;i<6;i++)windowAt(s*9.51,-12.9+i*4.2,4.81,2.77,3.22,s*PI/2,trim);
    wall(s*7.7,10.34,3.62,.46,.24,9.77,wood);
   }
   wall(0,-15.27,18.8,.32,.24,9.58,wood);
   beamRoof(0,-2.44,20.23,27.28,9.65,4.25,'#63594f',pine);
   for(let j=-4;j<=4;j++)strip(0,6+j*2.4,7.44,.45,.28,.59,umber);
   hull(0,6,.86,7.09,21.8,wood,false)
  })
 }
 if(key==='drydock'){
  strip(0,0,86,57,0,.33,'#777670',0);
  for(const x of [-40.76,40.76])strip(x,0,4.48,57,.29,3.42,'#9b9281',0);
  strip(0,-27.45,86,2.13,.21,3.47,stone,0);
  for(const s of [-1,1]){
   for(let j=0;j<4;j++)strip(s*(38.77-j*.41),0,.64,56.9,.28,2.93-j*.58,stone);
   for(let i=0;i<13;i++)strip(39.2*s,-24+i*4,1.31,1.21,3.7,.54,iron)
  }
  for(const x of [-12.7,12.7]){
   strip(x,0,3.11,53.27,.32,.62,'#afa28f',0);
   for(const s of [-1,1])strip(x+s*1.35,0,.22,53.31,.91,.15,iron)
  }
  for(const [x,z,w,l,c] of [[-25,0,15,46,'#30434c'],[0,2,16.3,50,'#3f5055'],[25,-3,14,43,'#505856']]){
   for(let j=-5;j<=5;j++)strip(x,z+j*3.5,w*.81,1.14,.33,1.62,umber);
   hull(x,z,1.73,w,l,c)
  }
  partition({since:1957},()=>{
   crane(-40.44,-17,24.07,1,'#c18642');crane(40.44,5,26.65,-1,'#c18642')
  })
 }
 if(key==='bays'){
  const bay=x=>{
   hall(x,-2,27,42,16.1,'#bb997a',true,true);
   for(const s of [-1,1])strip(x+s*6,22,.31,12,.06,.12,iron)
  };
  bay(-14);partition({since:1967},()=>bay(14));
 }
 if(key==='stocks'){
  strip(0,0,76,45,0,.47,'#9c978a',0);
  for(const s of [-1,1]){
   const u=15.57*s;
   for(let i=-1;i<=1;i++)strip(u+i*5.25,0,.36,44.5,.46,.23,iron);
   for(let i=0;i<11;i++)strip(u,4*i-20,15.92,.74,.7,1.12,umber);
   hull(u,s===1?4:-2,1.82,14.2,s===1?28:38,s>0?'#874638':iron,false);
   for(let i=0;i<4;i++)strip(s*29.57,1.52*i,6.3,1.26,.48,2.26,slate);
   strip(s*34.7,0,.24,44,.48,.12,iron)
  }
  partition({since:1978},()=>{
   crane(-33.52,11.38,29,1,brass);crane(33.52,-13.8,29,-1,brass)
  })
 }
 if(key==='engineers'){
  const h=body(0,0,32.4,13.82,9,'#c9b9a2',9,{sideCols:4,win:2.68,wh:1.75,step:3.3,skip:(i,j)=>i===4||!j&&i>2&&i<6});
  strip(0,0,33.13,14.42,h,.65,trim,0);
  wall(0,-1.23,7.64,6.49,h+.62,h+3.06,stone);
  strip(0,-1.23,8.13,6.96,h+3.01,.26,grey);
  wall(0,7.38,4.02,1.05,.57,h+.37,iron);
  for(let j=1;j<9;j++)windowAt(0,7.94,.52+j*3.3,3.43,2.87,0,steel);
  wall(0,8.62,10.36,3.53,.61,3.91,glass);
  for(const s of [-1,1])windowAt(s*3.51,10.46,.92,2.61,2.44);
  porch(0,10.48,5.82,.74,false);
  strip(0,9.39,11.29,5.88,3.87,.42,ivory,0)
 }
 if(key==='newhall'){
  for(const x of [-31,0,31]){
   hall(x,0,30.77,130,26.2,'#ac8c75',true,true);
   for(const s of [-1,1])strip(x+6*s,67.1,.38,9,0,.18,iron)
  }
  body(54.8,-8,16,104,3,'#c0ab8c',4,{step:3.6,win:2.52,sideCols:22});
  strip(54.8,-8,16.93,104.81,11.45,.54,slate,0);
  for(let j=0;j<6;j++)strip(54.8,-44+14*j,6.85,4.36,11.93,1.49,grey)
 }
}
