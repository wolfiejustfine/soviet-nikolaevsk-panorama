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
let focusHeight=0,W,H,F,A,B,S,C,midY,px,ratio,colors,night,winter,twilight,area='city',data=city,selected=null,hit=[],rides=[],dirty=true,fast=false;
const planPicture=new Image();planPicture.onload=()=>dirty=true;planPicture.src='centre-1900.png';
const valid=(e,y=opts.year)=>((e.year??e.visibleFrom??1918)<=y)&&(!e.last||e.last>=y)&&(!e.attestedYears||e.attestedYears.includes(y));
const here=e=>(e.sheet||'city')===area;
const allPlaces=[...new Set(byId.values())];
const candidates=new Map(),placed=new Map();
for(const e of allPlaces){
 if(!e.xy)continue;
 if(e.sketch||e.noStructure){placed.set(e,e.sketch||e.xy);continue}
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
// Keep schematic addresses inside their attested blocks, away from surveyed footprints.
// Only the drawing position can move. Source coordinates and boundaries stay intact.
function spaceBlockModels(){
 const inside=([x,z],p)=>{
  let yes=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [u,v]=p[i],[r,s]=p[j];
   if((v>z)!==(s>z)&&x<(r-u)*(z-v)/(s-v)+u)yes=!yes
  }
  return yes
 };
 const extent=p=>{
  let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
  for(const [x,z] of p){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
  return [l,t,r,b]
 };
 const fixed=city.footprints.map(extent);
 for(const [e,q] of placed)if(!e.sheet&&e.p)fixed.push(extent(e.p));
 for(const [e,q] of placed){
  if(e.sheet||e.p||!e.landmarkBoundary?.length||!e.searchOnSelection)continue;
  const border=e.landmarkBoundary,[left,top,right,bottom]=extent(border);
  const local=fixed.filter(([l,t,r,b])=>l<right&&r>left&&t<bottom&&b>top);
  const clear=([x,z])=>!local.some(([l,t,r,b])=>x+.46>l&&x-.46<r&&z+.27>t&&z-.27<b)
    &&box(x,z,.8,.42,.04).every(a=>inside(a,border)&&dry(...a));
  if(!clear(q)){
   outer:for(let r=.25;r<=4;r+=.25)for(let i=0;i<24;i++){
    const point=[q[0]+Math.cos(i*2.4)*r,q[1]+Math.sin(i*2.4)*r];
    if(clear(point)){placed.set(e,point);break outer}
   }
  }
  fixed.push(extent(box(...placed.get(e),.76,.38,.04)))
 }
 // Keep uncertain markers outside the footprints of the new individual models.
 // Work only within the record's declared search area. Never change its source point.
 for(const [kind,name,p] of city.roads)if(kind==='pedestrian'&&name.includes('площадь'))fixed.push(extent(p));
 const landmarks=['culture-hall','95491679','executive','red-hospital','house-613158160'].map(id=>extent(byId.get(id).p));
 const inWay=([x,z])=>landmarks.some(([l,t,r,b])=>x+.53>l&&x-.53<r&&z+.39>t&&z-.39<b);
 for(const [e,q] of placed){
  if(e.sheet||e.p||!e.radius||e.landmarkBoundary||e.landmarkLine||!inWay(q))continue;
  const near=fixed.filter(([l,t,r,b])=>l<q[0]+5&&r>q[0]-5&&t<q[1]+5&&b>q[1]-5);
  outer:for(let radius=.32;radius<3.8;radius+=.18)for(let i=0;i<24;i++){
   const x=q[0]+Math.cos(i*2.4)*radius,z=q[1]+Math.sin(i*2.4)*radius;
   if(inWay([x,z])||dist(x-e.xy[0],z-e.xy[1])+.45>e.radius)continue;
   if(near.some(([l,t,r,b])=>x+.51>l&&x-.51<r&&z+.32>t&&z-.32<b))continue;
   if(!box(x,z,.94,.52).every(p=>dry(...p)))continue;
   placed.set(e,[x,z]);fixed.push(extent(box(x,z,.8,.42)));break outer
  }
 }
}
spaceBlockModels();
// The club sits inside the block between 61 and 65, facing the street.
// The first bus route is an event at the mill, not a second mill.
placed.set(byId.get('sailors'),[-35.64,24.13]);
placed.set(byId.get('first-bus-mill'),placed.get(byId.get('flour')));
// Consecutive uses of the same building share the same approximate position.
placed.set(byId.get('nautical-school'),placed.get(byId.get('nautical-college')));
// Keep all uses of a study on one site, even when the chronicle has
// separate entries for its construction phases.
for(const d of yardAlbum)for(const id of [d.id,...d.also||[]])placed.set(byId.get(id),d.point);
placed.set(byId.get('locality-city-35'),[-23.11,36.76]);

placed.set(byId.get('shipyard-foundry-1962'),[13.8,35.63]);
placed.set(byId.get('shipyard-tent-workshop'),[8.29,36.73]);
for(const d of airAlbum)for(const id of [d.id,...d.also||[]])placed.set(byId.get(id),d.point);
for(const d of riverAlbum)placed.set(byId.get(d.id),d.point);
placed.set(earlyRiver,earlyRiver.xy);
const studies=[...portAlbum,...yardAlbum,...airAlbum,...riverAlbum];
const airportClear=(x,z,h)=>{
 if(x< -227||x> -130||z< -51||z> -11)return false;
 const s=fieldAxis(x);
 if(x> -216&&x< -161&&Math.abs(z-s)<1.9+h)return true;
 if(x> -187&&x< -170&&z> -36.8&&z< -30.4)return true;
 return airAlbum.some(d=>nearStudy(d,x,z,h*.7+.09))
};
function nearStudy(d,x,z,margin){
 const [cx,cz]=placed.get(byId.get(d.id)),[w,h,a]=d.site;
 const ca=Math.cos(a*rad),sa=Math.sin(a*rad);
 return Math.abs((x-cx)*ca+(z-cz)*sa)<w/2+margin&&Math.abs((z-cz)*ca-(x-cx)*sa)<h/2+margin
}
let buildings=[],green=[],streets=[],land=[],forests=[],piers=[],lamps=[],trafficRoads=[];
function prepare(){
 const random=rng(174),district=area==='district';
 data=district?amurDistrict:area==='city'?city:survey.sheets[area];
 buildings=[];green=[];streets=[];lamps=[];trafficRoads=[];
 const pack=seq=>seq.filter(p=>p?.[0]?.length).map(p=>[p,...bounds(p[0])]);
 land=pack(district?data.land:area==='city'?amurGeography.near.land:[...(data.land||[]).map(r=>[r]),...data.landAreas||[]]);
 forests=pack(district?data.wood:area==='city'?[...amurGeography.near.wood,...airfieldData.wood]:[]);
 // Puír survey stops at the frame. The district coastline here runs
 // SE at slope 2/3. Keep the surveyed streets and footprints inland,
 // allowing for generalisation of the shore at district scale.
 if(area==='puir')land=pack([[[[-9,-8],[.825,-8],[9,-2.55],[9,8],[-9,8],[-9,-8]]]]);
 if(vershinka.sheets.has(area)||['nigir','vidanovo'].includes(area)){
  // Inland sheets have no visible ocean at the boundary of the survey.
  land=pack([[[[-360,-360],[360,-360],[360,360],[-360,360]]]])
 }
 // Generalised shorelines around the local surveys, schematic dredging pond.
 if(chlya.sheets.has(area))land=pack(chlyaGround(area));
 if(inno.sheets.has(area))land=pack(innoGround(area));
 if(area==='aleevka'||area==='makarovka')land=pack(skiGround(area));
 if(banks.sheets.has(area)){
  land=pack(banksGround(area));forests=[];green=[]
 }else if(villageTiles[area]){
  land=pack(villageTiles[area].land);
  forests=pack(villageTiles[area].wood);
  green=villageTiles[area].trees.map(([x,z,h,k],i)=>({x,z,h,k,i,tree:true,r:h}));
 }
 piers=data.piers||[];
 if(district)return;
 const known=new Set(),key=(x,z)=>Math.round(x*6)+':'+Math.round(z*6);
 let num=0;
 for(const e of allPlaces.filter(here)){
  if(e.areaOnly||e.noStructure)continue;
  let p=e.p;
  if(e.id==='port'||e.id.startsWith('port-19')&&!e.id.endsWith('1942'))continue;
  if(!p){
   const [x,z]=placed.get(e),factory=/цех|рыбобаз|завод|фабрик|склад|гараж/i.test(e.name);
   const site=modelForPlace(e.id)?.site;
   p=site?box(x,z,site[0],site[1],site[2]*rad):box(x,z,factory?1.13:.76,factory?.49:.38,.04);
  }
  const b=model(p,e.id==='port-1942'?99142:e===regionalParty?99000:quayRecords.includes(e)?99001+quayRecords.indexOf(e):++num,e);b.style=styleOf(b);attachMiniature(b);housing(b);
  if(e.p)known.add(key(b.x,b.z));
  buildings.push(b);
 }
 const sites=studies.filter(d=>here(byId.get(d.id)));
 for(const ref of villageGuide.models.values())if(here(byId.get(ref.id)))sites.push(ref);
 for(const p of (area==='city'?[...data.footprints,...airportFootprints]:data.footprints||[])){
  if(p.length<3)continue;
  // Suppress the composite modern hospital footprint beneath the protected wings.
  const oldHospital=area==='city'&&p.some(([x,z])=>Math.abs(x+24.258)<.001&&Math.abs(z-8.119)<.001);
  if(oldHospital){num++;continue}
  const b=model(p,++num);b.style=styleOf(b);
  // Keep the modern context off a staged building while the latter is visible.
  for(const d of sites)if((d.yard||d.village)&&nearStudy(d,b.x,b.z,.04)){
   b.coveredBy=[d.id,...d.also||[]].map(id=>byId.get(id));break
  }
  if(area==='city'&&b.x< -130&&b.z< -20&&b.r>3.1)continue;
  if(!known.has(key(b.x,b.z))&&b.r>.105&&b.r<13)buildings.push(b);
 }
 for(const [kind,name,p] of (area==='city'?[...data.roads,...airportRoads]:data.roads||[])){
  const [x,z,r]=bounds(p),w=({tertiary:.49,residential:.34,unclassified:.31,service:.17,track:.14})[kind]||.085;
  streets.push({p,w,x,z,r,kind,name});
  if(w<.28)continue;
  for(let j=1;j<p.length;j++){
   const [u,v]=p[j-1],[a,b]=p[j],l=dist(u-a,v-b);
   if(l>2.4)trafficRoads.push([u,v,a,b,random(),l]);
   for(let q=.38;q<l;q+=1.46)lamps.push([u+(a-u)*q/l+(b-v)*.2/l,v+(b-v)*q/l-(a-u)*.2/l]);
  }
 }
 if(area==='city')checkCircuits();
 const yards=sites.map(d=>{
  const [x,z]=placed.get(byId.get(d.id)),[w,h,a]=d.site;
  const ca=Math.cos(a*rad),sa=Math.sin(a*rad);
  return (u,v,r)=>Math.abs((u-x)*ca+(v-z)*sa)<w/2+r&&Math.abs((v-z)*ca-(u-x)*sa)<h/2+r
 });
 if(area==='city')green=canopy.map(([x,z,h,k],i)=>({x,z,h,k,i,tree:true,r:h,y:landscape.height(x,z)})).filter(({x,z,h})=>{
  if(airportClear(x,z,h)||yards.some(inside=>inside(x,z,h*.65)))return false;
  // The sheltered courtyard of the historic hospital is behind the front wing.
  // Leave a small gap where a crown would penetrate the roof along Lenin Street.
  return !(x>-24.32&&x<-23.57&&z>6.56&&z<7.74)
 }).concat(landscape.grove.filter(b=>!airportClear(b.x,b.z,b.h)));
 else for(const {p,w} of streets)if(w>.25)for(const [x,z] of p)if(random()<.7)green.push({x:x-.34,z:z+.27,h:.25+random()*.2,k:1,i:num++,tree:true,r:.35});
 if(area==='ozerpakh'){
  const [x,z]=placed.get(byId.get('ozerpakh-housing-1965'));
  const a=-56*rad;
  for(const s of [-1,1])for(let n=-2;n<=2;n++){
   const u=n*.67,v=s*1.52;
   const xx=x+u*Math.cos(a)-v*Math.sin(a),zz=z+u*Math.sin(a)+v*Math.cos(a);
   // Keep the symbolic fruit trees within the residential strip.
   if(xx<3.36||xx>5.99)continue;
   green.push({x:xx,z:zz,h:.31+random()*.12,k:1,i:num++,tree:true,r:.35,since:1965})
  }
 }
 if(area!=='city'&&yards.length)green=green.filter(({x,z,h})=>!yards.some(inside=>inside(x,z,h*.65)));
 if(['red','susanino','polovinka',rightBank.K,rightBank.P].includes(area)||vershinka.sheets.has(area)||mago.sheets.has(area)||strait.sheets.has(area)||chlya.sheets.has(area)||inno.sheets.has(area)||liman.sheets.has(area)||ski.sheets.has(area)||banks.sheets.has(area))villageLandscape();
}
function resize(){
 W=innerWidth;H=innerHeight;ratio=Math.min(devicePixelRatio||1,1.7,2400/W);
 for(const canvas of [view,fx]){canvas.width=W*ratio;canvas.height=H*ratio;canvas.getContext('2d').setTransform(ratio,0,0,ratio,0,0)}
 if(mode==='expedition')fieldTrip.fit();
 if(mode==='roads')localTour.fit();
 if(mode==='village'&&['mago','strait','chlya','inno','ski','liman','banks'].includes(villageRoute?.group))magoView.fit(villageRoute);
 dirty=true;
}
function setup(){
 focusHeight=opt.relief&&area==='city'?landscape.height(cam.x,cam.z)*clamp((50-cam.d)/27,0,1):0;
 if(riverFocus!==null)focusHeight=riverFocus;
 midY=H*(W<=700&&!$('panel').hidden&&(selected&&$('panel').dataset.mode==='record'||['coast','village'].includes($('panel').dataset.mode))?.382:.5);
 if(W<=700&&H<=610&&H>=450&&(ski.sheets.has(area)||liman.sheets.has(area)||banks.sheets.has(area))&&midY<H*.5)midY=H*.411;
 A=Math.cos(cam.a*rad);B=Math.sin(cam.a*rad);S=Math.sin(cam.p*rad);C=Math.cos(cam.p*rad);
 F=Math.max(H*1.02,Math.min(H*1.52,W*1.55));px=F/cam.d;
 night=opts.light===3;twilight=opts.light>=2;winter=opts.weather===2||skiWinter()||banksWinter();colors=palette[opts.light];
}
function project(x,z,y=0){
 y-=focusHeight;
 const u=x-cam.x,v=z-cam.z,near=-B*u+A*v,k=F/Math.max(cam.d*.07,cam.d-C*near-S*y);
 return [W*.5+k*(A*u+B*v),midY+k*(S*near-C*y),k];
}
function unproject(x,y){
 const q=(y-midY)/F,h=focusHeight,near=(cam.d*q-h*C+h*S*q)/Math.max(.09,S+C*q),side=(x-W*.5)*(cam.d-C*near+S*h)/F;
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
 if(winter&&area==='city')riverIce();
 if(winter&&(ski.sheets.has(area)||banks.sheets.has(area)))limanIce();
 const landColor=winter?(night?'#53637a':'#d7dce0'):colors[2];
 if(!land.length&&area!=='ice1941'){c.fillStyle=landColor;c.fillRect(0,0,W,H)}
 areas(land,landColor,twilight?'#333e50':'#cab38a',clamp(px*.23,1.5,9));
 areas(forests,winter?(night?'#29354b':'#9aaea8'):colors[3]);
 if(area==='district'){
  for(const p of amurDistrict.border)line(ground(p),'#fff4d679',1.3);
  if(mode!=='roads')for(const p of districtRoutes.road)line(ground(p),'#ffe3bd9e',1);
  c.setLineDash([6,5]);
  if(mode!=='roads')for(const r of historicalRoutes)if(r.kind==='water')line(ground(r.points.map(p=>regionPoint(...p))),'#b5ecfe',1.3);
  c.setLineDash([]);c.restore();return;
 }
 if(vershinka.sheets.has(area)&&opt.relief)mountainContours();
 if(area==='city'&&cam.x<-50){
  for(const p of airfieldData.gardens)poly(ground(p),twilight?'#37444a':'#9b955c');
  poly(ground(airfieldData.cemetery),twilight?'#263c40':'#708560');
  airfieldSurface();
 }
 // The mapped channel continues downstream through the water polygon.
 // Only draw river centre lines where they actually cross dry terrain.
 if(data.streams?.length){
  c.save();
  if(area==='city'){
   c.beginPath();
   for(const [shape,x,z,r] of land)if(dist(x-cam.x,z-cam.z)<=r*.6+cam.d*4)
    for(const ring of shape)if(ring.length>2)path(c,ground(ring));
   c.clip('evenodd')
  }
  for(const p of data.streams)line(ground(p),winter?(night?'#38495d':'#a6becb'):colors[0],px*.12);
  c.restore()
 }
 if(area==='city'){
  // Cover the shoreline stroke at the river mouth, leaving a continuous inlet.
  if(visible(-128.389,-.503,.1)){
   const [x,y,k]=project(-128.389,-.503);
   ellipse(c,x,y,k*.059,k*.059*S,winter?(night?'#38495d':'#a6becb'):colors[0])
  }
  kamoraBank()
 }
 if((area==='city'&&opts.year>=1923)||area!=='city')for(const p of piers){
  if(area==='city'&&opts.year===1942&&opts.approx&&opts.buildings&&dist(p[0][0]+23.14,p[0][1]-37.58)<1.9)continue;
  poly(ground(p),colors[4],colors[5],1.2)
 }
 for(const s of streets)s.q=visible(s.x,s.z,s.r)?ground(s.p):null;
 c.lineJoin=c.lineCap='round';
 for(let pass=0;pass<2;pass++)for(const {q,w,kind,p:streetPath} of streets){
  if(!q||fast&&w<.12||area==='city'&&opts.year<1941&&q.length&&pavedAirportRoads.has(streetPath))continue;
  const scale=clamp(q[q.length>>1][2],.4,px*3);
  if(!pass)line(q,twilight?'#605869':winter?'#edece8':'#d8c6a9',Math.max(.55,(w+.126)*scale));
  else{
   line(q,w<.24?colors[4]:winter&&!twilight?'#9fa7ad':colors[5],Math.max(.42,w*scale));
   if(kind==='tertiary'&&scale>10){c.setLineDash([.15*scale,.24*scale]);line(q,'#f3e5b678',.028*scale);c.setLineDash([])}
  }
 }
 if(opts.plan&&area==='city'&&planPicture.naturalWidth)planFloor();
 if(twilight&&!restoreInnoLight?.lamp.blackout)for(const [x,z] of lamps)if(visible(x,z,.5)){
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
  const [u,v]=project(x+h*m*.25,z+h*m*.055,opt.relief?b.y||0:0);
  ellipse(c,u,v,k*h*.63,k*h*S*.46,'#17203245');return;
 }
 // Project each solid onto the ground. Use a single winding and fill once so
 // the roofs, silo tops and galleries do not cast overlapping black marks.
 if(b.parts&&b.ref?.site&&(cam.d<19||b.ref.airport&&cam.d<50)){
  c.beginPath();
  for(const f of activeParts(b)){
   if(f.detail)continue;
   const pts=f.p.map(([x,y,z])=>project(x+y*m,z+y*m*.22));
   let winding=0;
   for(let i=0;i<pts.length;i++){
    const [u,v]=pts[i],[x,z]=pts[(i+1)%pts.length];winding+=u*z-v*x
   }
   if(winding<0)pts.reverse();
   c.moveTo(pts[0][0],pts[0][1]);
   for(let j=1;j<pts.length;j++)c.lineTo(pts[j][0],pts[j][1]);
   c.closePath()
  }
  c.fillStyle=opts.weather?'#18273730':'#19223c4f';c.fill();return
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
 if(b.parts){mapMiniature(b);return}
 const {x,z,r,h,p,id,levels,tone,e}=b;
 const roof=ground(p,h),floor=ground(p),mid=project(x,z,h),k=mid[2],size=k*r;
 const detail=(!fast||size>32||twilight)&&size>8,lit=e&&selected===e;
 let wallLight=night?'#33374b':twilight?'#ad8075':opts.light===0?'#ead9be':['#e6b38b','#f2ca99','#ffe1b7','#ecbf9a'][id%4],
 wallDark=night?'#202737':twilight?'#504966':['#827477','#927f77','#908787','#92817c'][id%4];
 if(!twilight){wallLight=houseColor(b);wallDark=b.style==='timber'?'#73665b':b.style==='mill'?'#876655':wallDark}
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
   if(f===0)detailedFacade(b,i,width,rows,count,point);
   if(width>30&&rows>=2)line([point(0,(f+1)/rows),point(1,(f+1)/rows)],'#29263a39',.7);
   for(let q=0;q<count;q+=step){
    const t=(q+.5)/count,w=.23/count;
    const on=twilight&&Math.sin(7*q+id*9+f*113+i*6)>.01;
    const fill=on?(q%3?'#ffcb78':'#fff4cf'):night?'#131a29':warm?'#6c6862':'#464755';
    if(width/count<4)line([point(t-w,(h1+h2)/2),point(t+w,(h1+h2)/2)],fill,clamp(k*.052,.75,2));
    else poly([point(t-w,h1),point(t+w,h1),point(t+w,h2),point(t-w,h2)],fill,'#f8e6d542',.45);
   }
  }
  if(b.fronts?.[i]&&width>42&&(!fast||width>106))
   paintMiniature(c,b.fronts[i],([x,h,z])=>project(x,z,h),W,H,1,opts.light,lit,1);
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
 if(detail&&size>23)ridgeChimney(b);
 if(lit||e&&e.year===opts.year&&opts.mark)line([...roof,roof[0]],'#ffe098',2);
 hit.push({x:mid[0],y:mid[1],b,p:roof,f:floor});
}
const sprites=new Map();
function tree(b){
 const [x,y,k]=project(b.x,b.z,opt.relief?b.y||0:0),h=b.h*k*(.93+.3*C),w=h*(b.k>2?.58:.76);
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
 for(const [x,z,dx,dz] of [[-23.8,37,-1.45,.84],[-20,43,-1.65,.3],[-38.15,32.57,-.6,1.52],[-49.7,33.6,.27,1.48]]){
  if(!visible(x,z,4))continue;
  // Do not overlay a generic crane on the five 1942 decks.
  if(x===-23.8&&opts.year===1942&&opts.approx)continue;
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
function drawSearchArea(){
 if(!selected||!here(selected)||selected.p||selected.overviewOnly||area==='ice1941')return;
 const e=selected,[x,z]=placed.get(e),site=e.id==='red-boarding'?[1.02,.52,2.29]:modelForPlace(e.id)?.site;
 const polyline=e.landmarkBoundary||e.landmarkLine||(e===coal?coalArea:null);
 c.setLineDash([6,5]);
 if(site&&!(e.siteFrom>opts.year)&&(cam.d<14||expedition.models.has(e.id)&&cam.d<17||vershinka.models.has(e.id)&&cam.d<(modelForPlace(e.id).site[0]*5.5)||albumById.get(e.id)?.yard&&cam.d<29)){
  const p=box(x,z,site[0]+.09,site[1]+.09,site[2]*rad);
  c.setLineDash([4,5]);line(ground([...p,p[0]]),'#fff2c3',1.65)
 }else if(polyline)line(ground(polyline),'#ffdf97',2.4);
 else{
  const r=e.radius||1.4;
  line(Array.from({length:81},(_,i)=>project(e.xy[0]+Math.cos(i*PI/40)*r,e.xy[1]+Math.sin(i*PI/40)*r)),'#ffe3a2',2);
 }
 c.setLineDash([])
}
function signage(){
 const rects=[];
 function place(x,z,h,name,e,focus=false,ceiling=Infinity){
  const [u,v0]=project(x,z,h),v=Math.min(v0,ceiling),y=v-12,w=name.length*6.7+12;
  if(u<w/2||u>W-w/2||y<20||y>H-30||!focus&&(u<350&&y<(W<701?146:116)||y<78&&u>W-380||y>H-250&&u<300||rects.some(([x0,y0,r])=>Math.abs(u-x0)<(r+w)*.5&&Math.abs(y0-y)<29)))return;
  rects.push([u,y,w]);tagAt(u,y,name,focus);
  ellipse(c,u,v,focus?4:2.6,focus?4:2.6,focus?'#ffbe72':'#fff');
  hit.push({x:u,y,w,e});
 }
 if(riverFocus!==null)return;
 if(pairYear&&area===vershinka.main&&[1986,1987].includes(opts.year)){
  const school=buildings.find(b=>b.e?.id==='mnogovershinny-school-'+(opts.year===1986?1979:1987));
  if(school&&visibleRecord(school))place(school.x,school.z,school.h+.11,opts.year===1986?'Лесная':'Черкашина, 37',school.e,true)
 }
 if(area==='city'&&opts.labels&&opts.approx&&opts.year>=1941&&cam.d>26&&selected?.id!=='airport-1941')
  place(-188.5,-41.04,.04,'Сергеевка · аэродром',byId.get('airport-1941'));
 if(selected&&here(selected)&&!selected.overviewOnly){
  const [x,z]=placed.get(selected);
  const b=buildings.find(b=>b.e===selected&&b.parts&&visibleRecord(b));
  const anchor=b?b.h+.1:.35+(selected.levels||1)*.15;
  if(b?.ref?.site&&(area==='ice1941'||cam.d<14||b.ref.yard&&cam.d<29)){
   // Anchor to the actual high point instead of the centre of a long factory.
   const [u,h,v]=b.highPoint;
   const top=b.phases?.findLast(stage=>stage.year<=opts.year)?.maxHeight||h;
   if(area==='ice1941'||b.ref.yard||b.ref.key==='village-banks-catch'||b.cutaway&&(mago.stops.has(selected.id)||strait.stops.has(selected.id)||chlya.stops.has(selected.id)||inno.stops.has(selected.id)||liman.stops.has(selected.id)||banks.stops.has(selected.id)||ski.stops.has(selected.id))){
    // Use the top of the projected silhouette, including raised crane arms.
    let ceiling=Infinity;
    for(const f of activeParts(b))if(!f.detail)for(const [x,y,z] of f.p)ceiling=Math.min(ceiling,project(x,z,y)[1]-10);
    if(b.ref.key==='landing'){
     const x=b.x-.29,z=b.z+.11;
     place(x,z,.17,'Гидроаэропорт',selected,true)
    }else if(!((b.ref.key==='village-reportroom'||banks.stops.has(selected.id))&&W<=700&&ceiling<158))place(b.x,b.z,0,selected.mapLabel||b.ref.title,selected,true,ceiling)
   }else place(u,v,top+.07,selected.mapLabel||selected.name,selected,true)
  }else place(x,z,anchor,(villageGuide.stops.get(selected.id)?.label||selected.namesByYear?.[opts.year]||selected.mapLabel||selected.name).split(' · ')[0].slice(0,40),selected,true)
 }
 if(area==='district'){
  if(mode==='expedition'){fieldTrip.draw();return}
  if(mode==='roads'){localTour.draw();return}
  for(const t of [...riverPlaces].sort((a,b)=>Number(b.id==='city')-Number(a.id==='city'))){
   const [x,z]=regionPoint(t.lon,t.lat);
   const [u,v]=project(x,z);
   ellipse(c,u,v,2.4,2.4,'#ffecbb');hit.push({x:u,y:v,w:13,e:t});
   if(opts.labels||t.id==='city')place(x,z,0,t.name,t,t.id==='city')
  }
 }else if(opts.labels){
  if(area==='city'&&opts.year>=1923&&selected?.archive!=='portArchive')place(...city.pier,1.6,'Морской порт',portEventForYear(opts.year));
  for(const b of buildings){
   if(mode==='expedition'&&(!b.e||!fieldTrip.trackFor(b.e)))continue;
   if((b.ref?.airport||b.ref?.hydro)&&b.e!==selected&&opts.buildings&&visibleRecord(b)){
    if(cam.d<48||!b.ref.number){
     const compact=W<700&&b.ref.number;
     const rise=compact&&['6','1'].includes(b.ref.number)?1.21:.16;
     place(b.x,b.z,b.h+rise,b.ref.number?'№ '+b.ref.number+(compact?'':' · '+b.ref.year):b.e.mapLabel,b.e)
    }
    continue
   }
   if(!opts.buildings||!b.e||!visibleRecord(b)||b.e===selected||!(b.e.year||b.e.visibleFrom)||!valid(b.e)||b.e.registryAddress&&!b.e.archive&&!b.ref?.village||!b.e.p&&!b.e.archive&&!b.ref?.site||b.e.id.startsWith('port')&&!b.ref?.yard)continue;
   if(!opts.approx&&b.approx)continue;
   if(b.ref?.village){
    if(area==='ice1941'&&(selected||b.e.id==='ski-party-1941'))continue;
    if(cam.d<49)place(b.x,b.z,b.h+.12,b.ref.short,b.e);
    continue
   }
   if(b.ref?.fishery){
    const label=b.ref.short;
    if(label&&cam.d<50)place(b.x,b.z,b.h+.16,label,b.e);
    continue
   }
   const name=b.e===mobil?'Завод «Мобиль»':(b.e.namesByYear?.[opts.year]||b.e.name).split(' · ')[0].split(' (')[0];if(name.length<32&&!/Николаевск-на-Амуре|портовиков|Переезд|будущий|^Мыс/.test(name)&&!/улица|, \d|номер|советская/i.test(name))place(b.x,b.z,b.h+.22,name,b.e);
  }
 }
}
function visibleRecord(b){
 if(b.e?.siteFrom>opts.year)return false;
 if(b.ref?.key==='f13'&&riverFocus!==null)return false;
 if(!riverSeasonMatches(b.e))return false;
 if(!b.e)return opts.context&&!(opts.approx&&b.coveredBy?.some(e=>valid(e)));
 if(b.ref?.key==='mill'&&b.e!==(selected?.id==='first-bus-mill'&&valid(selected)?selected:byId.get('flour')))return false;
 if(b.ref?.key==='rdk')return b.e===(albumById.get(selected?.id)?.key==='rdk'&&valid(selected)?selected:byId.get('culture-hall'))&&valid(b.e);
 if(pairYear&&!b.e.year)return false;
 return b.e===selected||valid(b.e)&&(!b.approx||opts.approx&&!!(b.e.year||b.e.visibleFrom))
}
function render(low=false){
 setup();fast=low;hit=[];base();
 const useGPU=area==='city'&&!pairYear&&townEngine.ready();
 if(!useGPU)landscape.fallback(low);
 const draw=opts.buildings?buildings.filter(b=>visibleRecord(b)&&visible(b.x,b.z,b.r+b.h)):[];
 if(opts.trees&&(!useGPU||(!low||cam.d<22)&&!night))for(const b of green){
  if(b.since&&opts.year<b.since)continue;
  if((low&&cam.d>22||b.forest&&cam.d>150)&&b.i%3)continue;
  if(Math.abs(b.x-cam.x)>cam.d*3.4||Math.abs(b.z-cam.z)>cam.d*3.4)continue;
  if(visible(b.x,b.z,b.h+(opt.relief?b.y||0:0)))draw.push(b)
 }
 if(!night&&area!=='district')for(const b of draw)if(!low||cam.d<22||!b.tree)shadow(b);
 // A dashed footprint marks a provisional location even without a selection.
 if(area!=='city'&&area!=='district'&&area!=='ice1941'&&cam.d<49&&opts.approx){
  c.save();c.setLineDash([4.3,4.6]);
  for(const b of draw)if((b.ref?.fishery||b.ref?.village)&&b.approx&&b.e!==selected){
   const [w,d,a]=b.ref.site;
   const p=box(b.x,b.z,w+.095,d+.095,a*rad);
   const outline=ground([...p,p[0]]);
   line(outline,'#664c30a0',2.24);
   line(outline,'#fff6d8dd',1.12)
  }
  c.restore()
 }
 drawSearchArea();
 draw.sort((a,b)=>A*(a.z-b.z)-B*(a.x-b.x));
 if(useGPU&&townEngine.paint()){
  for(const b of draw)if(!b.tree){
   const mid=project(b.x,b.z,b.h);
   hit.push({x:mid[0],y:mid[1],b,p:ground(b.p,b.h),f:ground(b.p)})
  }
 }else{
  if(useGPU){render(low);return}
  for(const b of draw)if(b.tree)tree(b);else building(b)
 }
 indexRoofs();
 if(!pairYear){
  quayside();
  if(A>0)cranes();
  if(!winter)harborDetails();
  if(A<=0)cranes()
 }
 c.fillStyle=gradient(c,0,H*.69,night?'#36476367':opts.weather===1?'#adb6bfaa':winter?'#f5f6f8c7':opts.light===1?'#ffdbb65a':opts.light===0?'#dfedf580':'#a290ab78','#ebd9ce00');
 c.fillRect(0,0,W,H);
 if(!low){c.fillStyle=pattern('grain');c.fillRect(0,0,W,H)}
 if(opts.weather===1&&!winter){c.fillStyle='#36495e40';c.fillRect(0,0,W,H)}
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
 const sample=d=>{
  let i=1;while(lengths[i]<d&&i<lengths.length-1)i++;
  const [x,z]=points[i-1],[a,b]=points[i],q=(d-lengths[i-1])/(lengths[i]-lengths[i-1]||1);
  return [x+(a-x)*q,z+(b-z)*q];
 };
 const turn=kind==='om'?8:kind==='air'?0:4,leg=len/speed,period=leg+turn;
 return {name,since,kind,at(t){
  const u=(t+offset*period)%(2*period),back=u>=period,local=u%period;
  let d=Math.min(leg,local)*speed;
  if(turn){
   const ramp=Math.min(3,leg*.15),edge=Math.min(local,leg-local);
   if(edge<ramp){
    const q=clamp(edge/ramp,0,1),delta=ramp*speed*q*q*(2-q);
    d=local<leg*.5?delta:len-delta;
   }
  }
  if(back)d=len-d;
  const [x,z]=sample(d),[a,b]=sample(Math.max(0,d-.8)),[f,g]=sample(Math.min(len,d+.8));
  const q=turn?clamp((local-leg)/turn*1.6-.3,0,1):0;
  return [x,z,Math.atan2(g-b,f-a)+(back?PI:0)+PI*q*q*(3-2*q)];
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
 const scale=r.crossing?.79:(air?1.85:r.kind==='steam'?1.76:1.18)*clamp(23/k,1,1.8);
 const pt=(f,s,y=0)=>project(x+(f*ca-s*sa)*scale,z+(f*sa+s*ca)*scale,height+y*scale);
 const part=(points,fill,edge)=>poly(points.map(p=>pt(...p)),fill,edge,.62,g);
 const white=night?'#aab9cf':'#f9f4d9',dark=night?'#090e1b':'#354658';
 if(air){
  const airframe=[[1.04,0],[.77,-.105],[.2,-.12],[-.19,-1.13],[-.34,-1.1],[-.18,-.1],[-.83,-.06],[-1,-.38],[-1.09,-.36],[-1,.0],[-1.09,.36],[-1,.38],[-.83,.06],[-.18,.1],[-.34,1.1],[-.19,1.13],[.2,.12],[.77,.105]];
  part(airframe.map(([x,z])=>[x,z,-height/scale]),'#202b392d');
  part(airframe,white,dark);part([[-1,0],[-1,0,.32],[-.88,0,.28],[-.6,0]],'#ad4833',dark);
  for(const s of [-1,1])line([pt(.3,s*.54),pt(-.23,s*.54)],dark,k*.1,g);
 }else{
  const [lastX,lastZ]=r.at(t+.12);
  drawShip(g,r.kind,x,z,a,scale,t,dist(lastX-x,lastZ-z)<.017)
 }
 rides.push({x:u,y:v,r});
 if(twilight){glow(g,u,v,10,'#ffc460cc');ellipse(g,u,v,1.7,1,'#ffecb3')}
}
const drops=Array.from({length:630},(_,i)=>[Math.random(),Math.random(),Math.random()]);
function animate(t){
 g.clearRect(0,0,W,H);rides=[];
 if(area===rightBank.P&&opts.traffic&&opts.buildings&&opts.approx&&!winter&&valid(byId.get(rightBank.pier))){
  drawShip(g,'om',1.85,-6.14,-4*rad,.79,t,true);
  const [x,y]=project(1.85,-6.14);
  rides.push({x,y,r:{landing:true}})
 }
 if(area==='city'){
  if(!winter&&twilight&&opts.water&&opts.year>=1923){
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
  if(opts.traffic&&opts.approx&&opts.year>=1948&&cam.x< -90)airfieldFlight(t);
  if(!winter){amurLight(t);kamoraLight(t)}
  riverMotion(t);
  streetMotion(t);
  if(opts.traffic)for(const r of fleet)if((!winter||r.kind==='air')&&opts.year>=r.since){
   if(r.kind==='om'&&follow?.crossing)vessel(follow,t);else vessel(r,t)
  }
 }
 if(opts.traffic&&area!==vershinka.upper&&area!==vershinka.works&&area!=='district'&&area!=='city'&&opts.year>=1926&&px>4){
  for(const [x,z,a,b,q,len] of trafficRoads){
   if(q>.38||!visible(x,z,len))continue;
   let pos=(t*.33/len+q*8)%2;
   const rev=pos>1;if(rev)pos=2-pos;
   const [u,v,k]=project(x+(a-x)*pos,z+(b-z)*pos,.04),[l,m]=project(x+(a-x)*(pos+.16/len),z+(b-z)*(pos+.16/len),.04);
   line([[u,v],[l,m]],twilight?'#ffe9b9':q<.12?'#e7d8b8':q<.22?'#a64732':'#434854',clamp(k*.075,1,6),g);
   if(twilight)glow(g,rev?u:l,rev?v:m,k*.23,'#ffe9b983');
  }
 }
 if(opts.weather||winter){
  const snow=winter;g.fillStyle='#fff9';g.strokeStyle='#c9d8e56b';g.lineWidth=.85;g.beginPath();
  for(const [u,v,r] of drops){
   const x=((u+t*.021*(r+.3))%1)*W+(snow?Math.sin(r*87+t)*7:0),y=((v+t*(snow?.075:.68)*(.46+r))%1)*H;
   if(snow)g.fillRect(x,y,1+r*1.7,1+r*1.7);else{g.moveTo(x,y);g.lineTo(x-3,y+8+r*10)}
  }
  if(!snow)g.stroke();
 }
}
