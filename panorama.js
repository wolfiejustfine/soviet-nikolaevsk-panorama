'use strict';
// Local coordinates in 27 m units, regional coordinates in kilometres.
const view=$('world'),c=view.getContext('2d',{alpha:false}),fx=$('motion'),g=fx.getContext('2d');
const PI=Math.PI,rad=PI/180,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),dist=Math.hypot;
const home={x:-20,z:25,d:58,a:48,p:30},cam={...home};
const opts={year:1984,light:1,weather:0,water:true,trees:true,context:true,traffic:true,labels:true,plan:false,approx:true,buildings:true,feed:true};
const palette=[
 ['#518fa7','#387992','#b8ba94','#799561','#a7a48f','#737879','#dee8ed','#fff1ce','#8794a2'],
 ['#6b9ca1','#336771','#b5aa83','#798858','#ae967b','#7b7571','#ffe5c5','#ffe1b3','#827c80'],
 ['#433f62','#243955','#7b6f74','#45565a','#806b68','#535567','#e59c89','#fab38b','#61586d'],
 ['#13213c','#07162b','#263047','#182b38','#31394a','#252c39','#596480','#635c59','#292b43']
];
let W,H,F,A,B,S,C,midY,px,ratio,colors,night,winter,twilight,area='city',data=city,selected=null,hit=[],rides=[],dirty=true,fast=false;
const planPicture=new Image();planPicture.onload=()=>dirty=true;planPicture.src='centre-1900.png';
const valid=(e,y=opts.year)=>(!e.year||e.year<=y)&&(!e.last||e.last>=y)&&(!e.attestedYears||e.attestedYears.includes(y));
const here=e=>(e.sheet||'city')===area;
const allPlaces=[...byId.values()];
const candidates=new Map(),placed=new Map();
for(const e of allPlaces){
 if(!e.xy)continue;
 const key=[e.sheet||'city',...e.xy].join('/');
 if(!candidates.has(key))candidates.set(key,[]);
 candidates.get(key).push(e);
}
for(const group of candidates.values())group.forEach((e,i)=>{
 const r=e.p||e===port?0:Math.min(1.48,(e.radius||5)*.81/Math.sqrt(group.length))*Math.sqrt(i);
 placed.set(e,[e.xy[0]+r*Math.cos(i*2.39996),e.xy[1]+r*Math.sin(i*2.39996)]);
});
function rng(seed){let n=seed>>>0;return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
function bounds(p){
 let x=0,z=0,u=1e6,v=1e6,X=-1e6,Z=-1e6;
 for(const [a,b] of p){x+=a;z+=b;u=Math.min(u,a);v=Math.min(v,b);X=Math.max(X,a);Z=Math.max(Z,b)}
 return [(u+X)/2,(Z+v)/2,dist(X-u,Z-v)];
}
function box(x,z,w,d,a=0){
 const ca=Math.cos(a),sa=Math.sin(a);
 return [[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+(u*ca-v*sa)/2,z+(u*sa+v*ca)/2]);
}
function model(outline,id,e){
 const p=outline.slice();
 if(p.length>3&&dist(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.001)p.pop();
 const [x,z,r]=bounds(p),rand=rng(id*1793+314);
 let len=0,angle=0;
 for(let i=0;i<p.length;i++){
  const [a,b]=p[i],[u,v]=p[(i+1)%p.length],d=dist(a-u,b-v);
  if(d>len){len=d;angle=Math.atan2(v-b,u-a)}
 }
 const levels=e?.levels||((r>1.3&&r<3.6&&rand()>.64)?2:1);
 const h=e?.heightMetres?e.heightMetres/27:(levels*.136+.063+rand()*.04);
 const tone=rand(),type=levels>=3||p.length!==4||len>2.3?'flat':'gable';
 return {x,z,r,h,p,id,e,type,levels,tone,angle,len,approx:e&&!e.p};
}
// Keep illustrative land uses ashore. Positions in the source records are immutable.
const coastMask=new Path2D();
for(const shape of amurGeography.near.land)for(const ring of shape)path(coastMask,ring);
const coastTest=document.createElement('canvas').getContext('2d');
const dry=(x,z)=>coastTest.isPointInPath(coastMask,x,z,'evenodd');
for(const [e,p] of placed){
 if(e.sheet||e.p||e===port||/плавбаза|плавучий|причал/i.test(e.name))continue;
 const clear=(x,z)=>box(x,z,1.05,.6).every(a=>dry(...a));
 if(clear(...p))continue;
 outer:for(let r=.45;r<6;r+=.36)for(let i=0;i<16;i++){
  const q=[p[0]+Math.cos(i*2.4)*r,p[1]+Math.sin(i*2.4)*r];
  if(clear(...q)){placed.set(e,q);break outer}
 }
}
let buildings=[],green=[],streets=[],land=[],forests=[],piers=[],lamps=[],trafficRoads=[];
function prepare(){
 const random=rng(174),district=area==='district';
 data=district?amurDistrict:area==='city'?city:survey.sheets[area];
 buildings=[];green=[];streets=[];lamps=[];trafficRoads=[];
 const pack=seq=>seq.filter(p=>p?.[0]?.length).map(p=>[p,...bounds(p[0])]);
 land=pack(district?data.land:area==='city'?amurGeography.near.land:[...(data.land||[]).map(r=>[r]),...data.landAreas||[]]);
 forests=pack(district?data.wood:area==='city'?[...amurGeography.near.wood,...airfieldData.wood]:[]);
 if(villageTiles[area]){
  land=pack(villageTiles[area].land);
  forests=pack(villageTiles[area].wood);
  green=villageTiles[area].trees.map(([x,z,h,k],i)=>({x,z,h,k,i,tree:true,r:h}));
 }
 piers=data.piers||[];
 if(district)return;
 const known=new Set(),key=(x,z)=>Math.round(x*6)+':'+Math.round(z*6);
 let num=0;
 for(const e of allPlaces.filter(here)){
  let p=e.p;
  if(e.id==='port'||e.id.startsWith('port-19'))continue;
  if(!p){
   const [x,z]=placed.get(e),factory=/цех|рыбобаз|завод|фабрик|склад|гараж/i.test(e.name);
   p=box(x,z,factory?1.13:.76,factory?.49:.38,.04);
  }
  const b=model(p,++num,e);
  if(e.p)known.add(key(b.x,b.z));
  buildings.push(b);
 }
 for(const p of data.footprints||[]){
  if(p.length<3)continue;
  const b=model(p,++num);
  if(!known.has(key(b.x,b.z))&&b.r>.105&&b.r<13)buildings.push(b);
 }
 for(const [kind,name,p] of data.roads||[]){
  const [x,z,r]=bounds(p),w=({tertiary:.49,residential:.34,unclassified:.31,service:.17,track:.14})[kind]||.085;
  streets.push({p,w,x,z,r,kind,name});
  if(w<.28)continue;
  for(let j=1;j<p.length;j++){
   const [u,v]=p[j-1],[a,b]=p[j],l=dist(u-a,v-b);
   if(l>2.4)trafficRoads.push([u,v,a,b,random(),l]);
   for(let q=.38;q<l;q+=1.46)lamps.push([u+(a-u)*q/l+(b-v)*.2/l,v+(b-v)*q/l-(a-u)*.2/l]);
  }
 }
 if(area==='city')green=canopy.map(([x,z,h,k],i)=>({x,z,h,k,i,tree:true,r:h}));
 else for(const {p,w} of streets)if(w>.25)for(const [x,z] of p)if(random()<.7)green.push({x:x-.34,z:z+.27,h:.25+random()*.2,k:1,i:num++,tree:true,r:.35});
}
function resize(){
 W=innerWidth;H=innerHeight;ratio=Math.min(devicePixelRatio||1,1.7,2400/W);
 for(const canvas of [view,fx]){canvas.width=W*ratio;canvas.height=H*ratio;canvas.getContext('2d').setTransform(ratio,0,0,ratio,0,0)}
 dirty=true;
}
function setup(){
 midY=H*(W<=700&&selected&&!$('panel').hidden&&$('panel').dataset.mode==='record'?.382:.5);
 A=Math.cos(cam.a*rad);B=Math.sin(cam.a*rad);S=Math.sin(cam.p*rad);C=Math.cos(cam.p*rad);
 F=Math.max(H*1.02,Math.min(H*1.52,W*1.55));px=F/cam.d;
 night=opts.light===3;twilight=opts.light>=2;winter=opts.weather===2;colors=palette[opts.light];
}
function project(x,z,y=0){
 const u=x-cam.x,v=z-cam.z,near=-B*u+A*v,k=F/Math.max(cam.d*.07,cam.d-C*near-S*y);
 return [W*.5+k*(A*u+B*v),midY+k*(S*near-C*y),k];
}
function unproject(x,y){
 const q=(y-midY)/F,near=cam.d*q/Math.max(.09,S+C*q),side=(x-W*.5)*(cam.d-C*near)/F;
 return [cam.x+A*side-B*near,cam.z+B*side+A*near];
}
function visible(x,z,r){
 const a=project(x,z),pad=a[2]*r+4;
 return a[0]>-pad&&a[0]<W+pad&&a[1]>-pad&&a[1]<H+pad;
}
function path(ctx,p,close=true){
 ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);if(close)ctx.closePath();
}
function poly(p,fill,edge,width=.6,ctx=c){
 ctx.beginPath();path(ctx,p);if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()}
}
function line(p,color,width=1,ctx=c){
 if(!p.length)return;
 ctx.beginPath();path(ctx,p,false);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function ground(p,h=0){return p.map(([x,z])=>project(x,z,h))}
function ellipse(ctx,x,y,r,s,color){
 ctx.beginPath();ctx.ellipse(x,y,r,s,0,0,PI*2);ctx.fillStyle=color;ctx.fill()
}
function areas(items,fill,edge,stroke,h=0){
 for(const [p,x,z,r] of items){
  if(dist(x-cam.x,z-cam.z)>r*.6+cam.d*4)continue;
  c.beginPath();for(const ring of p)if(ring.length>2)path(c,ground(ring,h));
  if(edge){c.lineWidth=stroke;c.strokeStyle=edge;c.stroke()}
  c.fillStyle=fill;c.fill('evenodd');
 }
}
function gradient(ctx,y,h,...colors){
 const grad=ctx.createLinearGradient(0,y,0,y+h);colors.forEach((col,i)=>grad.addColorStop(i/(colors.length-1),col));return grad
}
const textures=new Map();
function pattern(name){
 if(!textures.has(name)){
  const canvas=document.createElement('canvas'),size=canvas.width=canvas.height=384;
  const q=canvas.getContext('2d'),rand=rng(3663);
  if(name==='grain'){
   const raw=q.createImageData(size,size);
   for(let i=0;i<raw.data.length;i+=4){raw.data[i]=raw.data[i+1]=raw.data[i+2]=rand()>.53?235:21;raw.data[i+3]=rand()*13}
   q.putImageData(raw,0,0);
  }else{
   for(let i=0;i<4900;i++){
    const x=rand()*size,y=rand()*size,w=2+rand()*18;
    line([[x,y],[x+w*.48,y+rand()-.5],[x+w,y-1.6]],rand()<.48?'rgba(246,247,224,'+rand()*.26+')':'rgba(8,41,60,'+rand()*.22+')',.28+rand()*.8,q);
   }
  }
  textures.set(name,c.createPattern(canvas,'repeat'));
 }
 return textures.get(name)
}
const contourLayers=paperTerrain.layers.map(seq=>seq.map(p=>[p,...bounds(p[0])]));
function base(){
 const regional=area==='district';
 if(regional){
  const [x,z,u,v]=amurDistrict.bounds;
  c.fillStyle=night?'#111723':'#4c5859';c.fillRect(0,0,W,H);c.save();c.beginPath();path(c,ground([[x,z],[u,z],[u,v],[x,v]]));c.clip()
 }
 c.fillStyle=gradient(c,0,H,colors[0],colors[1]);c.fillRect(0,0,W,H);
 c.globalAlpha=night?.27:.84;c.fillStyle=pattern('wave');c.fillRect(0,0,W,H);c.globalAlpha=1;
 const landColor=winter?(night?'#53637a':'#d7dce0'):colors[2];
 if(!land.length){c.fillStyle=landColor;c.fillRect(0,0,W,H)}
 areas(land,landColor,twilight?'#333e50':'#cab38a',clamp(px*.23,1.5,9));
 if(area==='city'&&cam.d>85){
  for(let i=0;i<contourLayers.length;i+=2)areas(contourLayers[i],'rgba(91,106,82,.12)','rgba(65,75,60,.13)',1.5,i*.28);
 }
 areas(forests,winter?(night?'#29354b':'#9aaea8'):colors[3]);
 if(area==='district'){
  for(const p of amurDistrict.border)line(ground(p),'#fff4d679',1.3);
  for(const p of districtRoutes.road)line(ground(p),'#ffe3bd9e',1);
  c.setLineDash([6,5]);
  for(const r of historicalRoutes)if(r.kind==='water')line(ground(r.points.map(p=>regionPoint(...p))),'#b5ecfe',1.3);
  c.setLineDash([]);c.restore();return;
 }
 if(area==='city'&&cam.x<-50){
  for(const p of airfieldData.gardens)poly(ground(p),twilight?'#37444a':'#9b955c');
  poly(ground(airfieldData.cemetery),twilight?'#263c40':'#708560');
  line(ground(airfieldData.runway),colors[5],px*1.55);
  c.setLineDash([8,6]);line(ground(airfieldData.runway),'#ffffffb0',1.5);c.setLineDash([]);
 }
 for(const p of data.streams||[])line(ground(p),colors[0],px*.12);
 if((area==='city'&&opts.year>=1923)||area!=='city')for(const p of piers)poly(ground(p),colors[4],colors[5],1.2);
 for(const s of streets)s.q=visible(s.x,s.z,s.r)?ground(s.p):null;
 c.lineJoin=c.lineCap='round';
 for(let pass=0;pass<2;pass++)for(const {q,w,kind} of streets){
  if(!q||fast&&w<.12)continue;
  const scale=clamp(q[q.length>>1][2],.4,px*3);
  if(!pass)line(q,twilight?'#605869':winter?'#edece8':'#d8c6a9',Math.max(.55,(w+.126)*scale));
  else{
   line(q,w<.24?colors[4]:winter&&!twilight?'#9fa7ad':colors[5],Math.max(.42,w*scale));
   if(kind==='tertiary'&&scale>10){c.setLineDash([.15*scale,.24*scale]);line(q,'#f3e5b678',.028*scale);c.setLineDash([])}
  }
 }
 if(opts.plan&&area==='city'&&planPicture.naturalWidth)planFloor();
 if(twilight)for(const [x,z] of lamps)if(visible(x,z,.5)){
  const [i,j,k]=project(x,z);glow(c,i,j,Math.min(32,k*.75),'#ffb5635e');
  ellipse(c,i,j,1,.8,'#ffe9b8');
 }
}
function planFloor(){
 const {west,east,north,south}=historicalPlanBounds,[x,z]=cityPoint(west,north),[xx,zz]=cityPoint(east,south);
 const N=fast?6:20,w=planPicture.width/N,h=planPicture.height/N;
 c.globalAlpha=.78;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++){
  const u=x+(xx-x)*a/N,v=z+(zz-z)*b/N,t=project(u,v),r=project(u+(xx-x)/N,v),d=project(u,v+(zz-z)/N);
  c.save();c.transform((r[0]-t[0])/w,(r[1]-t[1])/w,(d[0]-t[0])/h,(d[1]-t[1])/h,t[0],t[1]);
  c.drawImage(planPicture,a*w,b*h,w,h,0,0,w*1.018,h*1.018);c.restore();
 }
 c.globalAlpha=1;
}
function glow(ctx,x,y,r,tint){
 if(r<.1)return;
 const fill=ctx.createRadialGradient(x,y,0,x,y,r);fill.addColorStop(0,tint);fill.addColorStop(1,'#ffb35700');
 ctx.fillStyle=fill;ctx.fillRect(x-r,y-r,2*r,2*r)
}
const roofs=['#a36d50','#bd7860','#976e5e','#bea48c','#978780','#916b59','#7e8485','#918479','#b58968'];
function shadow(b){
 const {x,z,h,tree}=b,k=project(x,z)[2],m=opts.light===0?1.06:2.55;
 if(tree){
  const [u,v]=project(x+h*m*.25,z+h*m*.055);
  ellipse(c,u,v,k*h*.63,k*h*S*.46,'#17203245');return;
 }
 const foot=ground(b.p),end=b.p.map(([x,z])=>project(x+h*m,z+h*m*.22));
 // The convex envelope of the two projections avoids cancellation for opposite wall windings.
 const pts=foot.concat(end).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const half=seq=>{
  const hull=[];
  for(const p of seq){
   while(hull.length>1){
    const a=hull[hull.length-2],b=hull[hull.length-1];
    if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;
    hull.pop()
   }
   hull.push(p)
  }
  hull.pop();return hull
 };
 poly(half(pts).concat(half(pts.reverse())),opts.weather?'#18273735':'#19223c66');
 line([...foot,foot[0]],'#17223742',clamp(k*.145,1,7));
}
function building(b){
 const {x,z,r,h,p,id,levels,tone,e}=b;
 const roof=ground(p,h),floor=ground(p),mid=project(x,z,h),k=mid[2],size=k*r;
 const detail=(!fast||size>32||twilight)&&size>8,lit=e&&selected===e;
 let wallLight=night?'#33374b':twilight?'#ad8075':opts.light===0?'#ead9be':['#e6b38b','#f2ca99','#ffe1b7','#ecbf9a'][id%4],
 wallDark=night?'#202737':twilight?'#504966':['#827477','#927f77','#908787','#92817c'][id%4];
 if(lit){wallLight='#f9cc77';wallDark='#b8733d'}
 const cap=lit?'#ffcd70':winter?(night?'#7286a5':'#f6f7ee'):night?'#293147':twilight?'#725a63':b.type==='flat'&&levels>=3?'#c5b5a3':roofs[id%roofs.length];
 let sign=0;
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length;sign+=p[i][0]*p[j][1]-p[j][0]*p[i][1]
 }
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length,[u,v]=p[i],[l,t]=p[j],dx=l-u,dz=t-v;
  const [ax,ay]=floor[i],[bx,by]=floor[j],[cx,cy]=roof[i],[ex,ey]=roof[j];
  if(((bx-ax)*(cy-ay)-(by-ay)*(cx-ax))*sign<0)continue;
  const warm=(-dz+dx*.22)*sign>0;
  poly([floor[i],floor[j],roof[j],roof[i]],warm?wallLight:wallDark,'#2426303d',.5);
  const width=dist(ax-bx,ay-by);
  if(!detail||width<4||h*k<3)continue;
  const count=clamp(Math.round(dist(dx,dz)/.137),1,55),rows=Math.min(12,levels);
  const step=Math.max(1,Math.ceil(count*1.65/width));
  for(let f=0;f<rows;f++){
   const h1=(f+.28)/rows,h2=(f+.68)/rows;
   const point=(m,n)=>[(ax+(bx-ax)*m)*(1-n)+(cx+(ex-cx)*m)*n,(ay+(by-ay)*m)*(1-n)+(cy+(ey-cy)*m)*n];
   if(width>30&&rows>=2)line([point(0,(f+1)/rows),point(1,(f+1)/rows)],'#29263a39',.7);
   for(let q=0;q<count;q+=step){
    const t=(q+.5)/count,w=.23/count;
    const on=twilight&&Math.sin(7*q+id*9+f*113+i*6)>.01;
    const fill=on?(q%3?'#ffcb78':'#fff4cf'):night?'#131a29':warm?'#6c6862':'#464755';
    if(width/count<4)line([point(t-w,(h1+h2)/2),point(t+w,(h1+h2)/2)],fill,clamp(k*.052,.75,2));
    else poly([point(t-w,h1),point(t+w,h1),point(t+w,h2),point(t-w,h2)],fill,'#f8e6d542',.45);
   }
  }
 }
 poly(roof,cap,lit?'#ffedb5':'#372a334b',lit?1.8:.65);
 if(b.type==='gable'&&size>5){
  const [a,d,u,v]=p,ac=dist(a[0]-d[0],a[1]-d[1])<dist(u[0]-d[0],u[1]-d[1])?0:1;
  const pt=i=>p[(i+ac)%4],q=i=>roof[(i+ac)%4];
  const ridge=i=>project((pt(i)[0]+pt(i+1)[0])/2,(pt(i)[1]+pt(i+1)[1])/2,h+Math.min(.147,dist(pt(i)[0]-pt(i+1)[0],pt(i)[1]-pt(i+1)[1])*.36));
  const l=ridge(0),j=ridge(2);
  poly([q(0),l,j,q(3)],(pt(0)[0]-pt(1)[0])-(pt(0)[1]-pt(1)[1])*.69>0?'#21243851':'#ffdcac32');
  poly([q(1),l,j,q(2)],(pt(0)[0]-pt(1)[0])-(pt(0)[1]-pt(1)[1])*.69>0?'#ffdcac32':'#21243851');
  line([l,j],'#fff4dd65',.75)
 }else if(detail){
  line([...roof,roof[0]],'#fbe5c767',1);
  if(size>24&&b.p.length<7){
   const h1=h+.012;
   for(const d of [-.25,.25]){
    const u=x+d*b.len*Math.cos(b.angle),v=z+d*b.len*Math.sin(b.angle);
    poly(ground(box(u,v,.16,.12,b.angle),h1),twilight?'#252339':'#7f7974','#ffedd694',.65)
   }
  }
 }
 if(lit||e&&e.year===opts.year&&opts.mark)line([...roof,roof[0]],'#ffe098',2);
 hit.push({x:mid[0],y:mid[1],b,p:roof,f:floor});
}
const sprites=new Map();
function tree(b){
 const [x,y,k]=project(b.x,b.z),h=b.h*k*(.93+.3*C),w=h*(b.k>2?.58:.76);
 if(h<1.6)return;
 const key=[b.k,b.i%5,opts.light,winter].join();
 if(!sprites.has(key)){
  const s=document.createElement('canvas');s.width=60;s.height=86;
  const q=s.getContext('2d'),rand=rng(b.i+18);
  const dark=night?'#111e29':twilight?'#283442':winter?'#60737a':'#324936';
  const base=night?'#253440':twilight?'#474847':winter?'#bdc9cd':['#6e803c','#848c49','#576b44','#627345','#697734'][b.i%5];
  const top=night?'#344150':twilight?'#946c4c':winter?'#f8f6ec':['#b3b870','#c2bc70','#8f9c57','#7e9354','#acb259'][b.i%5];
  q.fillStyle='#594739';q.fillRect(28,48,4,36);
  if(b.k>2){
   for(let i=0;i<4;i++){const y=71-i*12,r=28-i*5;poly([[30,y-34],[30+r,y-4],[30,y],[30-r,y-5]],dark,null,0,q);poly([[30,y-34],[30-r,y-5],[31,y-2],[24,y-12]],i<2?base:top,null,0,q)}
  }else{
   ellipse(q,30,40,23,32,dark);
   for(let i=0;i<22;i++){
    const a=rand()*6.28,r=rand()**.5;
    const u=27+Math.cos(a)*r*18,v=36+Math.sin(a)*r*24;
    ellipse(q,u,v,8+rand()*4,10+rand()*5,u+v*.45>46?dark:base)
   }
   for(let i=0;i<7;i++)ellipse(q,14+rand()*17,14+rand()*20,4+rand()*4,7,top);
  }
  sprites.set(key,s);
 }
 c.drawImage(sprites.get(key),x-w*.5,y-h,w,h)
}
function cranes(){
 if(area!=='city'||opts.year<1923||!opts.buildings)return;
 for(const [x,z,dx,dz] of [[-23.8,37,-1.45,.84],[-20,43,-1.65,.3],[-37.8,32.6,-.6,1.52],[-49.7,33.6,.27,1.48]]){
  if(!visible(x,z,4))continue;
  poly(ground(box(x,z,.97,.85)),colors[5],colors[4],1);
  const t=(a,h,r=0)=>project(x+a*dx+dz*r,z+a*dz-dx*r,h),k=t(0,0)[2],ink=night?'#161c2e':'#56484a',orange=night?'#ac7556':'#ce773a';
  const rod=(a,b,color,width)=>line([a,b],color,Math.max(.7,k*width));
  for(const s of [-1,1]){
   rod(t(-.19,0,.13*s),t(0,.68,.08*s),ink,.09);
   rod(t(.19,0,.13*s),t(0,.68,.08*s),ink,.09);
   rod(t(-.19,0,.13*s),t(.19,0,.13*s),ink,.085);
  }
  rod(t(-.18,.74),t(.22,.74),orange,.21);
  rod(t(0,.7),t(0,1.64),ink,.11);rod(t(0,1.64),t(1,1.36),ink,.018);
  rod(t(-.33,.86),t(0,1.64),ink,.026);
  rod(t(-.33,.86),t(.08,.86),ink,.14);
  for(let i=0;i<=10;i++)rod(t(i/10,.86+i*.05),t((i+1)/10,.82+(i+1)*.05-.08),orange,.026);
  rod(t(0,.86),t(1,1.36),orange,.044);rod(t(0,.74),t(1,1.24),ink,.032);
  rod(t(1,1.32),t(1,.43),ink,.012);rod(t(.98,.43),t(1.02,.43),ink,.064);
  if(twilight){const [u,v]=t(0,1.67);glow(c,u,v,6,'#ff4400');ellipse(c,u,v,1.4,1.4,'#ff8761')}
 }
}
function tagAt(x,y,name,main=false){
 c.font=(main?'600 13':'12')+'px system-ui';c.textAlign='center';c.lineJoin='round';
 c.strokeStyle='#151a23a3';c.lineWidth=3.1;c.strokeText(name,x,y);c.fillStyle=main?'#ffe9b8':'#fff';c.fillText(name,x,y);
}
function signage(){
 const rects=[];
 function place(x,z,h,name,e,focus=false){
  const [u,v]=project(x,z,h),y=v-12,w=name.length*6.7+12;
  if(u<w/2||u>W-w/2||y<20||y>H-30||!focus&&(u<350&&y<(W<701?146:116)||y<78&&u>W-380||y>H-250&&u<300||rects.some(([x0,y0,r])=>Math.abs(u-x0)<(r+w)*.5&&Math.abs(y0-y)<29)))return;
  rects.push([u,y,w]);tagAt(u,y,name,focus);
  ellipse(c,u,v,focus?4:2.6,focus?4:2.6,focus?'#ffbe72':'#fff');
  hit.push({x:u,y,w,e});
 }
 if(selected&&here(selected)){
  const [x,z]=placed.get(selected);
  if(!selected.p){
   const e=selected,polyline=e.landmarkBoundary||e.landmarkLine||(e===coal?coalArea:null);
   c.setLineDash([6,5]);
   if(polyline)line(ground(polyline),'#ffdf97',2.4);
   else{
    const r=e.radius||1.4;
    line(Array.from({length:81},(_,i)=>project(e.xy[0]+Math.cos(i*PI/40)*r,e.xy[1]+Math.sin(i*PI/40)*r)),'#ffe3a2',2);
   }
   c.setLineDash([]);
  }
  place(x,z,.35+(selected.levels||1)*.15,(selected.mapLabel||selected.name).split(' · ')[0].slice(0,40),selected,true)
 }
 if(area==='district'){
  for(const t of [...riverPlaces].sort((a,b)=>Number(b.id==='city')-Number(a.id==='city'))){
   const [x,z]=regionPoint(t.lon,t.lat);
   const [u,v]=project(x,z);
   ellipse(c,u,v,2.4,2.4,'#ffecbb');hit.push({x:u,y:v,w:13,e:t});
   if(opts.labels||t.id==='city')place(x,z,0,t.name,t,t.id==='city')
  }
 }else if(opts.labels){
  if(area==='city'&&opts.year>=1923&&selected!==port)place(...city.pier,1.6,'Морской порт',port);
  for(const b of buildings){
   if(!opts.buildings||!b.e||b.e===selected||!b.e.year||!valid(b.e)||b.e.registryAddress&&!b.e.archive||!b.e.p&&!b.e.archive||b.e.id.startsWith('port'))continue;
   if(!opts.approx&&b.approx)continue;
   const name=b.e===mobil?'Завод «Мобиль»':b.e.name.split(' · ')[0].split(' (')[0];if(name.length<32&&!/Николаевск-на-Амуре|портовиков|Переезд|будущий|^Мыс/.test(name)&&!/улица|, \d|номер|советская/i.test(name))place(b.x,b.z,b.h+.22,name,b.e);
  }
 }
}
function render(low=false){
 setup();fast=low;hit=[];base();
 let draw=[];
 if(opts.buildings)for(const b of buildings){
  if(b.e?(!valid(b.e)&&selected!==b.e||b.approx&&!opts.approx&&selected!==b.e||b.approx&&!b.e.year&&selected!==b.e):!opts.context)continue;
  if(visible(b.x,b.z,b.r+b.h))draw.push(b)
 }
 if(opts.trees)for(const b of green)if((!low||b.i%3===0)&&visible(b.x,b.z,b.h))draw.push(b);
 if(!night&&area!=='district')for(const b of draw)if(!low||!b.tree)shadow(b);
 draw.sort((a,b)=>A*(a.z-b.z)-B*(a.x-b.x));
 for(const b of draw)if(b.tree)tree(b);else building(b);
 cranes();
 c.fillStyle=gradient(c,0,H*.69,night?'#36476367':opts.weather===1?'#adb6bfaa':winter?'#f5f6f8c7':opts.light===1?'#ffdbb65a':opts.light===0?'#dfedf580':'#a290ab78','#ebd9ce00');
 c.fillRect(0,0,W,H);
 if(!low){c.fillStyle=pattern('grain');c.fillRect(0,0,W,H)}
 if(opts.weather===1){c.fillStyle='#36495e40';c.fillRect(0,0,W,H)}
 signage();
 $('north').firstElementChild.style.transform='rotate('+(-cam.a)+'deg)';
 $('total').textContent=area==='district'?'Николаевский район':'В кадре · '+draw.filter(b=>b.e).length+' из летописи и реестров';
 dirty=false;
}
// Simulated motion only. Routes use historical references in the atlas.
function route(name,since,points,speed,offset,kind){
 const lengths=[0];
 for(let i=1;i<points.length;i++)lengths.push(lengths.at(-1)+dist(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
 const len=lengths.at(-1);
 return {name,since,kind,at(t){
  const u=(t*speed+offset*len)%(len*2),back=u>len,d=back?2*len-u:u;
  let i=1;while(lengths[i]<d&&i<lengths.length-1)i++;
  const [x,z]=points[i-1],[a,b]=points[i],q=(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
  return [x+(a-x)*q,z+(b-z)*q,Math.atan2(b-z,a-x)+(back?PI:0)];
 }};
}
const crossRoute=historicalRoutes.find(r=>r.kind==='water'&&r.towns.includes('podgornoe'));
const fleet=[
 route('ОМ-5 · Николаевск — Подгорное',1982,crossRoute.points.map(p=>cityPoint(...p)),.47,.012,'om'),
 route('Пароход на Амуре',1928,[[-99,61],[-86,66],[-39,70],[1,67],[48,56],[88,42],[143,35]],.71,.32,'steam'),
 route('«Метеор» · линия на Хабаровск',1967,[[-121,78],[-90,79],[-40,81],[8,77],[48,69],[90,56],[138,52]],1.82,1.48,'fast'),
 route('Самолёт · воздушная линия',1930,[[-120,42],[-63,17],[9,-1],[78,-19],[140,-39]],3.8,.15,'air'),
 route('Самолёт · на Многовершинный',1981,[[-120,-70],[-44,5],[42,85]],3.1,1.1,'air')
];
function vessel(r,t){
 const [x,z,a]=r.at(t),ca=Math.cos(a),sa=Math.sin(a),air=r.kind==='air',height=air?5.3:0;
 const [u,v,k]=project(x,z,height);
 if(u<-120||v<-120||u>W+120||v>H+120)return;
 const scale=(air?1.85:r.kind==='steam'?1.76:1.18)*clamp(23/k,1,1.8);
 const pt=(f,s,y=0)=>project(x+(f*ca-s*sa)*scale,z+(f*sa+s*ca)*scale,height+y*scale);
 const part=(points,fill,edge)=>poly(points.map(p=>pt(...p)),fill,edge,.62,g);
 const white=night?'#aab9cf':'#f9f4d9',dark=night?'#090e1b':'#354658';
 if(air){
  const airframe=[[1.04,0],[.77,-.105],[.2,-.12],[-.19,-1.13],[-.34,-1.1],[-.18,-.1],[-.83,-.06],[-1,-.38],[-1.09,-.36],[-1,.0],[-1.09,.36],[-1,.38],[-.83,.06],[-.18,.1],[-.34,1.1],[-.19,1.13],[.2,.12],[.77,.105]];
  part(airframe.map(([x,z])=>[x,z,-height/scale]),'#202b392d');
  part(airframe,white,dark);part([[-1,0],[-1,0,.32],[-.88,0,.28],[-.6,0]],'#ad4833',dark);
  for(const s of [-1,1])line([pt(.3,s*.54),pt(-.23,s*.54)],dark,k*.1,g);
 }else{
  const rear=r.kind==='fast'?4.5:2.38;
  for(let i=0;i<6;i++)for(const side of [-1,1]){
   const ripple=.05*Math.sin(t*5+i);
   line([pt(.68,.08*side),pt(-.68,side*(.21+i*.02)),pt(-rear+i*.12,(.35+i*.066+ripple)*side)],'#f4ffff48',.98,g);
  }
  part([[-.85,-.16],[.52,-.17],[.96,0],[.52,.17],[-.85,.16]],dark,dark);
  part([[-.81,-.165,.09],[.54,-.17,.09],[.95,0,.11],[.54,.17,.09],[-.81,.165,.09]],white,dark);
  for(const side of [-1,1])part([[-.61,.12*side,.09],[.48,.12*side,.09],[.44,.12*side,.25],[-.61,.12*side,.25]],dark);
  part([[-.61,-.13,.26],[.43,-.13,.26],[.5,.13,.26],[-.61,.13,.26]],white);
  part([[.16,-.1,.37],[.39,-.1,.37],[.39,.1,.37],[.16,.1,.37]],white,dark);
  line([pt(-.27,0,.26),pt(-.27,0,.49)],'#ba4934',Math.max(1.6,k*.11),g);
  line([pt(.29,0,.35),pt(.29,0,.64)],dark,.9,g);
 }
 rides.push({x:u,y:v,r});
 if(twilight){glow(g,u,v,10,'#ffc460cc');ellipse(g,u,v,1.7,1,'#ffecb3')}
}
const drops=Array.from({length:630},(_,i)=>[Math.random(),Math.random(),Math.random()]);
function animate(t){
 g.clearRect(0,0,W,H);rides=[];
 if(area==='city'){
  if(twilight&&opts.water&&opts.year>=1923){
   for(const [x,z] of [[-23.8,37],[-20,43],[-37.8,32.6],[-49.7,33.6],[-31,31.8],[-44,32]]){
    const [u,v,k]=project(x,z,.1);
    glow(g,u,v,k*.53,'#ffb45595');
    for(let i=0;i<75;i++){
     const [a,b,r]=drops[i],y=v+b*k*2.35,w=(.05+.28*r)*k;
     if(!dry(...unproject(u,y))){
      g.fillStyle='rgba(255,201,125,'+((1-b)*(.13+.24*Math.sin(t*2.2+i)**2))+')';
      g.fillRect(u+(a-.5)*k*.34-w/2,y,w,.9)
     }
    }
   }
  }
  if(opts.water)for(let i=0;i<340;i++){
   const [q,p,r]=drops[i],x=-62+q*80,z=34+p*27;
   if(z<39&&x>-32||z<52&&x>-21||x>-19||z>47&&x<-30||dry(x,z))continue;
   const [u,v,k]=project(x,z+.04*Math.sin(t*1.6+i));
   if(u<0||u>W||v<0||v>H)continue;
   const a=.48*(.5+.5*Math.sin(i+3*t))**2;
   g.fillStyle='rgba('+(twilight?'255,187,94':'247,254,233')+','+a+')';g.fillRect(u,v,clamp(k*r*.32,.5,13),.8)
  }
  if(opts.traffic)for(const r of fleet)if(opts.year>=r.since)vessel(r,t);
 }
 if(opts.traffic&&area!=='district'&&opts.year>=1926&&px>4){
  for(const [x,z,a,b,q,len] of trafficRoads){
   if(q>.38||!visible(x,z,len))continue;
   let pos=(t*.33/len+q*8)%2;
   const rev=pos>1;if(rev)pos=2-pos;
   const [u,v,k]=project(x+(a-x)*pos,z+(b-z)*pos,.04),[l,m]=project(x+(a-x)*(pos+.16/len),z+(b-z)*(pos+.16/len),.04);
   line([[u,v],[l,m]],twilight?'#ffe9b9':q<.12?'#e7d8b8':q<.22?'#a64732':'#434854',clamp(k*.075,1,6),g);
   if(twilight)glow(g,rev?u:l,rev?v:m,k*.23,'#ffe9b983');
  }
 }
 if(opts.weather){
  const snow=opts.weather===2;g.fillStyle='#fff9';g.strokeStyle='#c9d8e56b';g.lineWidth=.85;g.beginPath();
  for(const [u,v,r] of drops){
   const x=((u+t*.021*(r+.3))%1)*W+(snow?Math.sin(r*87+t)*7:0),y=((v+t*(snow?.075:.68)*(.46+r))%1)*H;
   if(snow)g.fillRect(x,y,1+r*1.7,1+r*1.7);else{g.moveTo(x,y);g.lineTo(x-3,y+8+r*10)}
  }
  if(!snow)g.stroke();
 }
}
