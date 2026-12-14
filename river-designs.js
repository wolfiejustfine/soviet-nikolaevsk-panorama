'use strict';
// Local dimensions are in metres. The same geometry drives the gallery,
// docked aircraft, printed diagrams and the moving flight demonstration.
function buildRiver(key,{surfaces,polygon,wall,strip,roof,plane,body,porch,gable,ivory,trim,grey,dark,wood}){
 if(!riverAlbum.some(d=>d.key===key))return;
 const {spar,mark}=aviationDetails(polygon,plane);
 const ochre='#cb9256',plank='#bf9368',teal='#305d62',rust='#c74c34',cream='#f2e7cb',charcoal='#353943',steel='#808d92';
 if(key==='f13')return buildJunkers({polygon,wall,strip,surfaces,spar});
 if(key==='kamora'){
  const h=body(0,0,15,7.8,1,'#b0794e',5,{step:3.58,base:.62,logs:true,skip:i=>i===2,paint:cream,win:1.4,wh:1.72});
  roof(0,0,15.95,8.76,h,2.4,teal,.155);
  porch(0,3.91,3.2,.62,false);
  for(const s of [-1,1]){
   strip(s*1.72,5.55,.18,.2,.1,3.38,cream);
   spar([s*1.72,2.8,5.55],[s*1.08,3.45,5.55],.13,cream);
   strip(s*1.74,4.93,.11,1.3,1.15,.12,cream)
  }
  strip(0,4.98,4.6,2.47,3.45,.17,teal);
  gable(0,6.21,4.45,3.65,1.18,ochre);
  for(const s of [-1,1])polygon([[0,4.89,6.33],[s*2.39,3.6,6.33],[s*2.39,3.6,3],[0,4.89,3]],teal,s<0?1.2:.88);
  strip(0,6.28,4.87,.15,3.13,.77,teal,0);mark('АЭРОПОРТ',6.365,3.26,4.43,.5,ivory);
  strip(4.14,.28,.7,.76,4.42,3.3,'#9b5039');strip(4.14,.28,.88,.94,7.58,.22,dark);
  strip(-5.3,-1.15,.13,.14,4.75,4.5,wood);
  spar([-5.3,9.15,-1.15],[5.3,6.24,-1.15],.032,charcoal,2);
  return
 }
 if(key==='landing'){
  function deck(z,w,len,h){
   wall(0,z,w,len,.06,h-.12,wood);
   const n=Math.ceil(len/.31),d=len/n;
   for(let i=0;i<n;i++)strip(0,z-len/2+d*(i+.5),w+.08,d-.014,h-.125,.13,[plank,'#c7a177','#b98f68'][i%3]);
   for(const s of [-1,1]){
    for(const t of [-1,1]){
     const x=s*(w/2-.14),v=z+t*(len/2-.34);
     wall(x,v,.26,.26,0,h+.5,dark);strip(x,v,.3,.3,h+.45,.07,cream)
    }
    strip(s*(w/2+.03),z,.17,len,h-.32,.17,dark)
   }
  }
  deck(-3.2,2.65,15.6,.72);deck(7.85,11.6,6.5,.72);
  for(const s of [-1,1]){
   for(let j=0;j<=7;j++)strip(1.2*s,-10+j*2,.115,.115,.7,1.16,wood);
   strip(s*1.2,-3,.125,14.4,1.8,.12,cream);
   strip(s*1.2,-3,.082,14.4,1.23,.08,wood);
   for(let j=0;j<2;j++)wall(s*(3.46+j*.94),5.87,.9,1.18,.74,1.57,ochre);
   for(let i=0;i<2;i++)spar([s*3.1,.78+i*.66,6.49],[s*3.87,1.47-i*.66,6.49],.076,wood);
   for(const x of [s*2.55,s*4.77]){
    strip(x,10.48,.24,.28,.71,.44,charcoal);strip(x,10.48,.55,.31,1.1,.1,charcoal)
   }
  }
  wall(-5.2,6.86,.13,.14,.71,5.14,grey);
  for(let i=0;i<5;i++){
   const p=(j,s)=>[-5.2+j*.4,4.81+s*(.32-.042*j)-.054*j,6.86+.024*j*j];
   polygon([p(i,1),p(i,-1),p(i+1,-1),p(i+1,1)],i%2?ivory:rust,1.06,1)
  }
  return
 }
 const boat=key==='sh2',fabric=boat?'#e8c07a':'#d6e5e3',paint=boat?'#c94931':'#bc3a2a';
 // Swept ring sections form the boat hull, floats and tapered fuselage.
 function loft(stations,col,z0=0){
  const ring=([x,y,w,h])=>[[0,-1],[.81,-.55],[1,.23],[.68,.88],[0,1],[-.68,.88],[-1,.23],[-.81,-.55]].map(([u,v])=>[x,y+h*v,z0+w*u]);
  let prev=ring(stations[0]);
  for(let i=1;i<stations.length;i++){
   const cur=ring(stations[i]);
   for(let j=0;j<8;j++){
    const n=(j+1)%8;
    polygon([prev[j],prev[n],cur[n],cur[j]],typeof col==='string'?col:col(i,j),[.55,.85,1.04,1.1,1,.85,.67,.5][j])
   }
   prev=cur
  }
 }
 // The nose points along positive x. Taper and dihedral follow the span.
 function foil(x,y,span,chord,color,tips,lift=.22){
  for(const s of [-1,1]){
   let last=null;
   for(const [u,w] of [[0,1],[.69,.99],[.86,.96],[.94,.85],[.985,.55],[1,.1]]){
    const c=chord*w,fy=y+u*lift,tx=x-u*.11;
    const ring=[[-.53,0],[.19,.075],[.45,.043],[.47,-.009],[.2,-.038],[-.53,-.01]].map(([a,b])=>[tx+a*c,fy+b*c,span*u*s/2]);
    if(last)for(let j=0;j<5;j++)polygon([last[j],last[j+1],ring[j+1],ring[j]],u>.94&&tips?paint:color,[1.09,1,.86,.75,.66][j]);
    last=ring
   }
   if(chord>1.3){
    const pt=(q,n)=>[x-.11*q+n*chord,y+lift*q+.022*chord,q*span*s/2];
    spar(pt(.52,-.375),pt(.89,-.375),.022,steel,2)
   }
  }
 }
 const tail=boat?1.21:1.07;
 foil(-3.21,tail,3.65,1.05,fabric,true,.05);
 for(const s of [-1,1]){
  const z=s*.036;
  const fin=[[-3.97,tail,z],[-3.79,tail+1.01,z],[-3.44,tail+1.3,z],[-3.04,tail+1.22,z],[-2.35,tail,z]];
  polygon([fin[0],fin[1],fin[2],fin[4]],paint);polygon(fin.slice(2),paint);
  spar([-3.7,tail+.2,z],[-3.52,tail+1.16,z],.05,cream,1)
 }
 if(boat){
  loft([[-4.12,1.13,.015,.05],[-3.48,1.08,.14,.17],[-1.42,.82,.39,.39],[.21,.6,.62,.56],[1.5,.59,.65,.59],[2.65,.66,.55,.55],[3.62,.83,.31,.39],[4.08,1.06,.02,.17]],(i,j)=>j===0||j===7?teal:j===1||j===6?paint:cream);
  foil(.34,2.69,13,1.94,fabric,true,.29);foil(.44,.67,5.16,1.18,fabric,false,.08);
  for(const s of [-1,1]){
   loft([[-.74,.34,.02,.04],[.01,.26,.19,.19],[.94,.22,.21,.21],[1.58,.38,.01,.04]],paint,2.45*s);
   for(const x of [-.29,1.02]){
    spar([x,.72,2.45*s],[x,2.8,3.72*s],.074,teal,0);
    spar([x,.66,2.45*s],[x,.29,2.45*s],.069,teal);
    spar([x,1.01,.47*s],[x,2.7,.74*s],.082,teal,0)
   }
   spar([-.29,.72,2.45*s],[1.02,2.8,3.72*s],.021,steel,2);
   spar([.29,1.03,.51*s],[.25,2.81,3.68*s],.031,steel,1);
   // Wheels are folded up on the amphibian while afloat.
   for(let i=0;i<12;i++){
    const a=PI*i/6,b=a+PI/6;
    spar([.23+.28*Math.cos(a),1.09+.28*Math.sin(a),s*.684],[.23+.28*Math.cos(b),1.09+.28*Math.sin(b),s*.684],.11,charcoal)
   }
   strip(.23,s*.693,.39,.041,.88,.42,steel);
   spar([.23,1.09,.7*s],[1.01,.61,.58*s],.072,grey)
  }
  strip(.62,0,1.69,.5,2.61,.64,paint,0);
 }else{
  loft([[-4.05,1,.02,.04],[-3.38,1.02,.12,.17],[-1.37,1.12,.32,.32],[.55,1.32,.49,.5],[1.71,1.36,.52,.56],[2.78,1.38,.46,.49],[3.31,1.4,.28,.39]],(i,j)=>i>=5?paint:j===1||j===6?paint:cream);
  foil(.84,2.61,11.4,1.68,fabric,true,.21);foil(.37,.88,10.58,1.59,fabric,true,.29);
  for(const s of [-1,1]){
   for(const side of [-1,1]){
    spar([.49+side*.58,1.08,3.58*s],[.92+side*.58,2.74,3.76*s],.083,paint,0);
    spar([1+side*.58,1.64,.34*s],[.92+side*.58,2.61,.81*s],.076,grey);
    spar([.49+side*.58,1.08,3.58*s],[.92-side*.58,2.74,3.76*s],.018,grey,1);
    spar([1.37+side*.8,1.12,.37*s],[1.52,.17,.94*s],.104,grey,0)
   }
   spar([.92,2.65,.81*s],[.44,1.08,3.53*s],.019,grey);
   spar([.48,.96,.6*s],[.91,2.75,3.73*s],.019,grey);
   wall(1.23,.94*s,2.31,.37,0,.094,wood);
   for(const h of [-.12,.12])spar([2.31,.05,.94*s+h],[2.73,.26,.94*s+h],.15,wood);
   spar([1.48,.19,.96*s],[2.7,.26,.96*s],.036,grey);
   spar([1.12,.12,.94*s],[1.86,.12,.94*s],.14,wood)
  }
  spar([-3.05,.95,0],[-3.71,.085,0],.09,dark,0);wall(-3.65,0,.82,.18,.004,.094,wood)
 }
 for(const x of boat?[1,1.86]:[-.34,1.09]){
  const y=boat?1.15:x<0?1.57:1.82;
  wall(x,0,.67,.61,y-.1,y+.062,charcoal,1);
  strip(x-.27,0,.11,.44,y,.2,wood);
  polygon([[x+.35,y,-.34],[x+.35,y,.34],[x+.24,y+.3,.23],[x+.24,y+.3,-.23]],'#71969b',1.22,1);
  spar([x+.24,y+.3,-.23],[x+.24,y+.3,.23],.031,ivory)
 }
 const x=boat?1.42:3.28,y=boat?2.99:1.43;
 for(let i=0;i<5;i++){
  const a=i*PI*.4;
  spar([x,y,0],[x,y+.5*Math.cos(a),.5*Math.sin(a)],.204,charcoal,0);
  spar([x,y+.45*Math.cos(a),.45*Math.sin(a)],[x,y+.53*Math.cos(a),.53*Math.sin(a)],.22,steel)
 }
 strip(x+.16,0,.39,.32,y-.16,.32,ochre,0);
 const start=surfaces.length;
 for(const s of [-1,1]){
  const pt=(r,w)=>[x+.36,y+s*r,s*(r*.39+w)];
  polygon([pt(.06,-.035),pt(.84,-.084),pt(1.07,-.04),pt(1.08,.056)],wood,1.12);
  polygon([pt(.06,-.035),pt(1.08,.056),pt(.84,.094),pt(.05,.037)],wood,.83);
  polygon([pt(.93,-.068),pt(1.07,-.04),pt(1.08,.056),pt(.93,.083)],cream,1,1)
 }
 for(const f of surfaces.slice(start))f.propeller=true;
}

// A tangent-continuous circuit. The inner turn is a slow taxi, the outer
// turn is flown above the river. Horizontal and vertical speed are continuous.
const riverLeg=14,riverNear=.29,riverFar=3.7,riverRun=17;
const riverSlow=.25,riverFast=2*riverRun/riverLeg-riverSlow;
const riverOuter=PI*riverFar/riverFast,riverInner=PI*riverNear/riverSlow;
const riverPeriod=riverLeg*2+riverOuter+riverInner;
let riverEpoch=0,riverFocus=null;
function riverPosition(s,v){
 return amurApron(s,v,opts.year)
}
function riverSample(time){
 const t=((time%riverPeriod)+riverPeriod)%riverPeriod;
 let s,v,angle,h=0,bank=0,nose=0,speed,phase;
 const outer=t>=riverLeg&&t<riverLeg+riverOuter;
 if(outer||t>=2*riverLeg+riverOuter){
  const u=(outer?(t-riverLeg)/riverOuter:(t-2*riverLeg-riverOuter)/riverInner)*PI;
  const r=outer?riverFar:-riverNear;
  s=(outer?18:1)+r*Math.sin(u);v=-r*Math.cos(u);angle=outer?u:PI+u;
  h=outer?1.55:0;bank=outer?.32*Math.sin(u):0;speed=outer?riverFast:riverSlow;
  phase=outer?'Разворот над Амуром':'Разворот у берега'
 }else{
  const back=t>=riverLeg;
  const u=(back?2*riverLeg+riverOuter-t:t)/riverLeg;
  speed=riverSlow+(riverFast-riverSlow)*u;
  s=1+riverLeg*u*(riverSlow+(speed-riverSlow)*.5);
  const a=clamp((s-7)/11,0,1),p=a*a*(3-2*a);
  v=(back?1:-1)*(riverNear+(riverFar-riverNear)*p);
  const slope=6*a*(1-a)/11;
  angle=(back?PI:0)+(back?1:-1)*Math.atan(slope*(riverFar-riverNear));
  h=p*1.55;nose=(back?-1:1)*Math.atan(slope*1.55);
  phase=back?(h?'Снижение':'Пробег'):(h?'Набор высоты':'Разбег')
 }
 const [x,z]=riverPosition(s,v);
 return {x,z,h,angle:Math.atan2(1,-.85)+angle,nose,bank,speed,phase}
}
function riverActive(){
 return area==='city'&&opts.traffic&&opts.approx&&flightAt(opts.year)?.season===(opts.weather===2?'winter':'summer')
}
function riverIce(){
 const darkIce=night||twilight;
 c.fillStyle=gradient(c,0,H,...(night?['#33475d','#1b3042']:twilight?['#99a9c1','#57728b']:['#c8dfe3','#8badc5']));
 c.fillRect(0,0,W,H);
 // Fixed flecks of windblown snow in world space, beneath the coastline.
 const rnd=rng(314127);
 if(cam.d<50&&cam.x< -85)for(let i=0;i<2250;i++){
  const x=-149+rnd()*24,z=-3+rnd()*26,r=.025+rnd()**4*.32;
  if(!visible(x,z,r))continue;
  const points=[[x-r,z+r*.42],[x-r*.44,z+r*.14],[x+r,z-r*.24],[x+r*.25,z+r*.02]];
  poly(ground(points),darkIce?'#ccdfeb18':i%4?'#ffffff49':'#6a8eab26')
 }
 if(![1930,1948].includes(opts.year)||!opts.approx||cam.x> -75)return;
 const track=(v,from,len)=>{
  const path=ground([riverPosition(from,v),riverPosition(from+len,v)]);
  line(path,darkIce?'#3d586f99':'#7398b784',clamp(px*.014,.5,6));
  line(path,'#f2feff7c',clamp(px*.005,.4,2.1))
 };
 for(const v of [-riverNear,riverNear])for(const w of [-.035,.035])track(v+w,1,6.1);
 for(const side of [-1,1]){
  const p=flightAt(opts.year).point;
  const a=flightAt(opts.year).site[2]*rad;
  const q=d=>[p[0]+Math.cos(a)*d+Math.sin(a)*.037*side,p[1]+Math.sin(a)*d-Math.cos(a)*.037*side];
  line(ground([q(-.97),q(.05)]),'#7292ac77',clamp(px*.009,.5,4))
 }
}
function riverMotion(time){
 if(!riverActive()||cam.x> -82&&cam.d<25)return;
 const winterFlight=opts.weather===2,junkers=opts.year===1930;
 // There was only one СССР-127. The parked model yields to the moving one.
 if(junkers&&riverFocus===null)return;
 const f=riverSample(time-riverEpoch);
 const [u,v,k]=project(f.x,f.z,f.h+.05);
 if(k<4||u<-.4*k||u>W+.4*k||v<-.4*k||v>H+.4*k)return;
 const m=makeMiniature(flightAt(opts.year).key);
 const ca=Math.cos(f.angle),sa=Math.sin(f.angle),cp=Math.cos(f.nose),sp=Math.sin(f.nose),cr=Math.cos(f.bank),sr=Math.sin(f.bank);
 const base=(x,z,h=0)=>project(f.x+ca*x-sa*z,f.z+sa*x+ca*z,h);
 const level=junkers?-skiPitch*clamp(f.h/.18,0,1):0;
 const pos=p=>{
  const [x,y,z]=level?f13Tilt(p,level):p;
  const h=(y-1)*cr-z*sr+1;
  return base((x*cp-h*sp)/27,(z*cr+(y-1)*sr)/27,f.h+(x*sp+h*cp)/27)
 };
 g.save();
 if(!night){
  g.globalAlpha=.21/(1+f.h*2);
  if(junkers){
   const outline=[[.161,0],[.083,.021],[.068,.064],[.032,.294],[.013,.33],[-.018,.33],[-.045,.085],[-.047,.021],[-.13,.01],[-.15,.084],[-.19,.069],[-.198,0]];
   poly([...outline,...outline.slice(1,-1).reverse().map(([x,z])=>[x,-z])].map(([x,z])=>base(x-f.h*.22,z+f.h*.14)),'#0e2937',null,0,g)
  }else poly([[.142,0],[.051,.023],[.043,.214],[-.016,.226],[-.024,.018],[-.109,.007],[-.12,.069],[-.154,.031],[-.154,-.031],[-.12,-.069],[-.109,-.007],[-.024,-.018],[-.016,-.226],[.043,-.214],[.051,-.023]].map(([x,z])=>base(x-f.h*.22,z+f.h*.14)),'#0e2937',null,0,g);
  g.globalAlpha=1
 }
 if(f.h<.035&&opts.water){
  for(const s of [-1,1])for(let i=0;i<6;i++){
   const j=(time*1.93+i/6)%1,d=.04+j*(.09+.18*f.speed),w=.028+j*.076;
   g.globalAlpha=(1-j)*(1-f.h/.035)*.72;
   line([base(-d,s*w),base(-d-.071,s*(w+.025),winterFlight?.018*j:0)],'#fffdf1',clamp(k*.006,.65,3),g)
  }
  g.globalAlpha=1
 }
 const rot=(time-riverEpoch)*(winterFlight?27:23),a=Math.cos(rot),b=Math.sin(rot),hub=winterFlight?1.43:2.99;
 const rotate=p=>{
  const [x,y,z]=junkers?f13Tilt(p,-skiPitch):p,h=junkers?f13Hub[1]:hub;
  const q=[x,h+(y-h)*a-z*b,(y-h)*b+z*a];
  return junkers?f13Tilt(q,skiPitch):q
 };
 const parts=m.surfaces.map(face=>face.propeller?{...face,p:face.p.map(rotate)}:face);
 paintMiniature(g,parts,pos,W,H,k>220?2:k>60?1:0,opts.light,false,1);
 g.restore();
 rides.push({x:u,y:v,r:{hydro:true}})
}

// Decorative ripples and patches of reeds follow the actual contour in the
// city data. Keep clear of the stream, the pontoon and the office entrance.
let bankDecor,bankGlints;
function kamoraBank(){
 if(cam.d>22||cam.x< -149||cam.x> -117||cam.z< -9||cam.z>14)return;
 if(!bankDecor){
  bankDecor=[];
  const rand=rng(98126),bank=amurGeography.near.land.flatMap(q=>q).find(r=>r.some(([x,z])=>Math.abs(x+127.705)<.001&&Math.abs(z-1.162)<.001));
  for(let i=1;i<(bank?.length||0);i++){
   const [x0,z0]=bank[i-1],[x1,z1]=bank[i],len=dist(x1-x0,z1-z0);
   if(Math.min(dist(x0+128,z0),dist(x1+128,z1))>5||!len)continue;
   const a=(x1-x0)/len,b=(z1-z0)/len;
   for(let j=0;j<len;j+=.029+rand()*.028){
    const x=x0+j*a,z=z0+j*b;
    if(dist(x+128.389,z+.503)<.14||nearStudy(riverAlbum[0],x,z,.02))continue;
    const r=rand(),off=rand()*.075;
    bankDecor.push([x+b*off,z-a*off,.019+r*.028,a,b,rand()])
   }
  }
 }
 for(const [x,z,r,a,b,m] of bankDecor){
  if(!visible(x,z,.14))continue;
  const p=(u,v,h=0)=>project(x+r*(u*a+v*b),z+r*(u*b-v*a),h*r);
  const col=night?'#3b4548':winter?'#dce4e1':twilight?'#66645c':m>.49?'#94905b':'#b89f73';
  poly([p(-1.32,-.4),p(-.02,-.75),p(1.58,-.2),p(1.1,.64),p(-.93,.89)],col);
  if(r<.03||fast&&cam.d>7)continue;
  if(m>.42&&!winter){
   for(const k of [-1,0,1]){
    poly([p(.36*k-.19,0),p(.81*k,.36,1.3+m+.71*k),p(.32*k+.15,.25)],night?'#38423a':twilight?'#676650':k===0?'#69704b':k<0?'#908844':'#b5a15c')
   }
  }else{
   poly([p(-.7,0),p(.25,-.65),p(.86,.06),p(-.16,.71)],night?'#54565a':winter?'#768c93':'#817662');
   poly([p(-.7,0),p(.86,.06),p(.33,.31,.48),p(-.27,.26,.54)],night?'#62616a':winter?'#efeee7':'#b7aa91')
  }
 }
}
function kamoraLight(t){
 if(!opts.water||cam.d>17||cam.x< -152||cam.x> -120||cam.z< -8||cam.z>24)return;
 if(!bankGlints){
  bankGlints=[];
  const rand=rng(17617);
  for(let i=0;i<2400;i++){
   const s=rand()**2*23-1.67,v=(rand()-.5)*(s>6?11:3.85);
   const [x,z]=riverPosition(s,v);
   if(!dry(x,z)&&!dry(x+.055,z+.02)&&!dry(x-.055,z-.02))bankGlints.push([x,z,rand(),rand()*6.28])
  }
 }
 g.save();
 g.strokeStyle=night?'#a1bbd9':twilight?'#ffc68a':'#feefc6';
 for(const [x,z,r,a] of bankGlints){
  const u=x+.017*Math.cos(a+t),v=z+.013*Math.sin(t*.92+a);
  if(!visible(u,v,.07))continue;
  const k=.009+.039*r;
  const [sx,sy,scale]=project(u,v);
  const alpha=(1+Math.cos(a+t*(.85+r)))*.5;
  g.globalAlpha=(night?.17:.32)*alpha**3;
  g.lineWidth=clamp(scale*.003,.63,2.4);
  g.beginPath();g.moveTo(sx-k*scale,sy);g.lineTo(sx,sy-.002*scale);g.lineTo(sx+k*scale,sy);g.stroke()
 }
 g.restore()
}
