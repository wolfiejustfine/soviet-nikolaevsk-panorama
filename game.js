'use strict';
const T=THREE;
const stage=$('stage'),slider=$('year'),menu=$('entries'),tag=$('tag');
const paperPins=['school-one','shipyard','school-three-1959','library-priamurskaya','tec'].flatMap(id=>{
 const place=byId.get(id);
 if(!place)return [];
 const button=document.createElement('button');
 button.type='button';button.className='paper-pin';button.hidden=true;
 button.title=place.name;button.setAttribute('aria-label',place.name);
 button.onclick=()=>{stop();entry=place;overview=false;show()};
 $('paperPins').append(button);
 return [{place,button}];
});
let year=min,entry=events.find(e=>e.year===min)||null,playing=false,playTimer,frameId=0,lastTime=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let yaw=-.51,pitch=.30,overview=false;
const centre={x:city.pier[0],z:city.pier[1],size:12},goal={...centre};
let sheet=city,chapter=false,riverView='';
let playbackShot=null,litModels=[];
let orbiting=false;
const orbitPitch=.82,orbitSpeed=Math.PI/90;
const planImage=new Image();
function redrawMap(){inkMap();texture.needsUpdate=true;schedule()}
planImage.onload=redrawMap;
planImage.src=T.DefaultLoadingManager.resolveURL('centre-1900.png');
function onDate(e,y){return e.year<=y&&(!e.last||y<=e.last)&&(!e.attestedYears||e.attestedYears.includes(y))}
function placeTitle(place,year){
 if(place.renamed && year>=place.renamed.year)return place.renamed.year+' · '+place.renamed.name;
 if(!place.year)return place.name;
 return (place.dateLabel||(place.attestedYears?year:place.year))+' · '+(place.namesByYear?.[year]||place.name);
}
function onSheet(e){return (survey.sheets[e.sheet]||city)===sheet}
const map=document.createElement('canvas'),unit=24;
map.width=Math.min(8192,city.w*unit);map.height=city.d*unit;
const paperImages={};
for(const name of ['rag-paper','river-paper','amur-water','amur-bank-shading']){
 const image=new Image();
 image.onload=()=>{paperImages[name]=image;if(name.startsWith('amur-'))schedule();else redrawMap()};
 image.src=T.DefaultLoadingManager.resolveURL(name+'.webp');
}
function paperFill(context,name,fallback,size){
 const image=paperImages[name];
 if(!image)return fallback;
 const pattern=context.createPattern(image,'repeat');
 pattern.setTransform(new DOMMatrix().scale(size/image.width));
 return pattern;
}
function inkMap(){
 const left=(sheet.centerX||0)-sheet.w/2;
 const c=map.getContext('2d');c.setTransform(map.width/sheet.w,0,0,map.height/sheet.d,-left*map.width/sheet.w,map.height/2);
 c.clearRect(left,-sheet.d/2,sheet.w,sheet.d);
 if(sheet===lowerAmurSheet||sheet===districtSheet){
  const district=sheet===districtSheet;
  paintRiverMap(c,district?amurDistrict:amurGeography.far,{paper:paperFill(c,'rag-paper','#ecdec1',3),water:paperFill(c,'river-paper','#627f85',2.4),wood:'#9eaf89'});
  c.save();c.lineJoin='round';c.lineWidth=district?.64:.2;c.strokeStyle='#9b4e38';
  for(const border of amurDistrict.border){c.beginPath();border.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.stroke()}
  c.restore();return;
 }
 function path(p){c.beginPath();for(let i=0;i<p.length;i++){if(i)c.lineTo(...p[i]);else c.moveTo(...p[i])}}
 if(sheet.diagramPoints){
  c.fillStyle='#ead9b9';c.fillRect(left,-sheet.d/2,sheet.w,sheet.d);
  c.strokeStyle='#c9bb9e';c.lineWidth=.11;
  for(let x=Math.ceil(left/10)*10;x<left+sheet.w;x+=10){path([[x,-sheet.d/2],[x,sheet.d/2]]);c.stroke()}
  for(let z=Math.ceil(-sheet.d/20)*10;z<sheet.d/2;z+=10){path([[left,z],[left+sheet.w,z]]);c.stroke()}
  c.font='3px Georgia, serif';c.textBaseline='middle';
  for(const {name,xy:[x,z]} of sheet.diagramPoints){
   c.beginPath();c.arc(x,z,.7,0,Math.PI*2);c.fillStyle='#3d5147';c.fill();
   c.textAlign=x>sheet.w/6?'right':'left';
   const labelX=x+(x>sheet.w/6?-1.5:1.5);
   c.lineWidth=.35;c.strokeStyle='#faf5e8';c.strokeText(name,labelX,z-1.6);
   c.fillText(name,labelX,z-1.6);
  }
  return;
 }
 const paper=paperFill(c,'rag-paper','#ecdec1',13);
 const water=paperFill(c,'river-paper','#657e85',12);
 if(sheet!==city){c.fillStyle=water;c.fillRect(left,-sheet.d/2,sheet.w,sheet.d)}
 for(const p of sheet===city?[]:sheet.land){
  c.save();
  c.translate(.1,.2);path(p);c.closePath();c.strokeStyle='#4b6264';c.lineWidth=.47;c.stroke();c.restore();
  path(p);c.closePath();c.strokeStyle='#a18c6b';c.lineWidth=.38;c.stroke();
  c.fillStyle=paper;c.fill();c.strokeStyle='#ebdabe';c.lineWidth=.12;c.stroke();
 }
 for(const rings of sheet.landAreas||[]){
  c.beginPath();
  for(const ring of rings){ring.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.closePath()}
  c.fillStyle=paper;c.fill('evenodd');c.strokeStyle='#9e9377';c.lineWidth=.055;c.stroke();
 }
 c.lineJoin='round';c.lineCap='round';
 for(const area of sheet.parks||[]){path(area);c.fillStyle='#ced0aa';c.fill()}
 for(const stream of sheet.streams||[]){path(stream);c.strokeStyle='#89a8a4';c.lineWidth=.14;c.stroke()}
 for(const strip of sheet.airstrips||[]){path(strip);c.strokeStyle='#c2b9a2';c.lineWidth=.48;c.stroke()}
 for(const [kind,,p] of sheet.roads){
  const narrow=['footway','path','steps','track'].includes(kind),w=narrow?.07:kind==='service'?.14:.29;
  path(p);c.lineWidth=w+.055;c.strokeStyle='#b29f83';c.stroke();c.lineWidth=w*.78;c.strokeStyle=narrow?'#deccb0':'#e6d6ba';c.stroke();
 }
 for(const p of sheet.footprints){path(p);c.fillStyle='#d3c3a9';c.fill();c.strokeStyle='#b6a58b';c.lineWidth=.022;c.stroke()}
 for(const p of sheet.piers){path(p);c.strokeStyle='#806e50';c.lineWidth=.19;c.stroke()}
 function label(x,z,s,angle,size){c.save();c.translate(x,z);c.rotate(angle);c.font='italic '+size+'px Georgia';c.textAlign='center';c.strokeStyle='#f7eed9';c.lineWidth=.085;c.strokeText(s,0,0);c.fillStyle='#685f4a';c.fillText(s,0,0);c.restore()}
 const positions=[];
 for(const [,name,p] of sheet.roads){
  if(!name)continue;let longest=0,from,to;
  for(let i=1;i<p.length;i++){const len=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(len>longest){longest=len;from=p[i-1];to=p[i]}}
  if(longest<2.1)continue;
  const x=(from[0]+to[0])/2,z=(from[1]+to[1])/2;
  if(positions.some(a=>Math.hypot(x-a.x,z-a.z)<(a.name===name?9:2.5)))continue;
  let angle=Math.atan2(to[1]-from[1],to[0]-from[0]);if(Math.abs(angle)>Math.PI/2)angle+=Math.PI;
  label(x,z-.07,name.replace('улица ','ул. '),angle,.34);positions.push({x,z,name});
 }
 for(const [index,stop] of (sheet.stops||[]).entries()){
  const [x,z]=stop.xy;
  c.beginPath();c.arc(x,z,.11,0,Math.PI*2);c.fillStyle='#49625a';c.fill();
  if(index===0)label(x,z+.6,'Ост. «'+stop.name+'»',0,.49);
 }
 if(sheet!==city)return;
 if(chapter && planImage.naturalWidth){
  const {west,east,north,south}=historicalPlanBounds;
  c.save();c.globalAlpha=Number($('planOpacity').value)/100;
  c.drawImage(planImage,(west-140.727)*66800/27,(53.1435-north)*111320/27,(east-west)*66800/27,(north-south)*111320/27);c.restore();
 }
 label(city.pier[0],city.pier[1]+1,'Пристань «Морской порт»',0,.38);

}
inkMap();
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,500);
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{}
const canvas=renderer?renderer.domElement:document.createElement('canvas');
stage.append(canvas);
const drawDistrictRoads=createDistrictRoads(stage);
const traffic=createAtlasTraffic(stage,$('trafficToggle'));
const positionRipples=makeAmurRipples(stage,amurGeography.near,city);
const drawConstructionLight=createConstructionLight(stage);
const texture=new T.CanvasTexture(map);texture.colorSpace=T.SRGBColorSpace;
if(renderer){renderer.setPixelRatio(Math.min(2,devicePixelRatio));texture.anisotropy=renderer.capabilities.getMaxAnisotropy()}
const board=new T.Mesh(new T.PlaneGeometry(city.w,city.d),new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.03,depthWrite:false}));
board.position.x=city.centerX||0;board.rotation.x=-Math.PI/2;scene.add(board);board.renderOrder=1;
const districtLandscape=makeDistrictLandscape(T,scene,cityPoint,renderer);
const forestFloor=makeForestFloor(T,amurGeography.near);
const riverBase=renderer?makeRiverBase(T,scene,schedule,forestFloor):null;
scene.add(new T.HemisphereLight(0xfff8ee,0xc0ad92,1.48));
const sun=new T.DirectionalLight(0xfff2dd,1.82);
sun.position.set(-57,71,7);sun.target.position.set(-22,0,30);scene.add(sun,sun.target);
if(renderer){
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-77,right:77,top:60,bottom:-60,near:.5,far:180});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.018;sun.shadow.bias=-.00015;
}
const contact=new T.Mesh(board.geometry,new T.ShadowMaterial({opacity:.27,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
contact.receiveShadow=true;contact.rotation.copy(board.rotation);contact.position.set(board.position.x,.002,0);scene.add(contact);
const portMiniature=makePortMiniature(T,city.pier);scene.add(portMiniature);
const material=color=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:1});
function roofStock(base){
 const tile=document.createElement('canvas');tile.width=384;tile.height=96;
 const c=tile.getContext('2d');c.fillStyle=base;c.fillRect(0,0,tile.width,tile.height);
 let state=93;
 const rand=()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296};
 for(let i=0;i<6000;i++){
  const x=rand()*384,y=rand()*96;c.fillStyle=i%2?'#fff5dc29':'#69583c17';c.fillRect(x,y,rand()*3+.4,.65);
 }
 for(let x=34;x<tile.width;x+=38){
  c.fillStyle='#816c522a';c.fillRect(x,0,1.3,96);c.fillStyle='#fff4d548';c.fillRect(x+1.3,0,1,96);
 }
 c.fillStyle='#fff4da70';c.fillRect(0,0,384,2);c.fillStyle='#75665250';c.fillRect(0,93,384,3);
 const map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:1});
}
const wall=material(0xc8ae85),roof=roofStock('#dfd1b7'),fresh=roofStock('#b3826a');
const relief=new T.Group();
const layerStep=.29;
// Small deterministic deviations in the cut are shared by the mesh and the print renderer.
for(const layer of paperTerrain.layers)for(const polygon of layer)for(const ring of polygon){
 for(const point of ring){
  const [x,z]=point;
  point[0]+=.058*Math.sin(x*2.7+z*1.1);point[1]+=.048*Math.sin(z*1.7-x*2.1);
 }
}
if(renderer){
 const grain=document.createElement('canvas');
 grain.width=grain.height=128;
 const context=grain.getContext('2d');
 context.fillStyle='#808080';context.fillRect(0,0,128,128);
 for(let i=0;i<1800;i++){
  const x=i*7.731%128,y=i*13.187%128;
  context.fillStyle=i%2?'#40404024':'#cccccc38';
  context.fillRect(x,y,1+i%4,.65+i%3*.25);
 }
 const paperBump=new T.CanvasTexture(grain);
 paperBump.wrapS=paperBump.wrapT=T.RepeatWrapping;
 paperBump.repeat.set(.48,.48);
 const fibers=new T.TextureLoader().load('rag-paper.webp',schedule);
 fibers.wrapS=fibers.wrapT=T.RepeatWrapping;fibers.repeat.set(.17,.17);fibers.colorSpace=T.SRGBColorSpace;
 const paperMaterial=color=>new T.MeshStandardMaterial({color,map:fibers,bumpMap:paperBump,bumpScale:.06,roughness:1});
 const edge=paperMaterial(0xd0bda1);
 for(const [level,polygons] of paperTerrain.layers.entries()){
  const tone=forestFloor.tint(paperMaterial(level%2===0?0xfff8ec:0xfffdf5));
  for(const [outer,...holes] of polygons){
   const shape=new T.Shape(outer.map(([x,z])=>new T.Vector2(x,-z)));
   shape.holes=holes.map(ring=>new T.Path(ring.map(([x,z])=>new T.Vector2(x,-z))));
   const geometry=new T.ExtrudeGeometry(shape,{depth:layerStep-.028,bevelEnabled:true,bevelThickness:.014,bevelSize:.034,bevelSegments:1});
   const layer=new T.Mesh(geometry,[tone,edge]);
   layer.rotation.x=-Math.PI/2;
   layer.position.y=level*layerStep+.014;layer.receiveShadow=layer.castShadow=true;
   relief.add(layer);
  }
 }
 const transform=new T.Object3D();
 const spruceMaterial=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1});
 const canopyStart=plantingCount;
 for(const [start,end] of [[0,canopyStart],[canopyStart,woodland.length]]){
  const canopy=start===canopyStart;
  const mesh=new T.InstancedMesh(cutSpruce(T,canopy),spruceMaterial,end-start);
  for(let i=start;i<end;i++){
   const [x,z,level,height,color]=woodland[i];
   transform.rotation.y=i*2.39996;transform.scale.setScalar(height);
   transform.position.set(x,level*layerStep,z);transform.updateMatrix();
   mesh.setMatrixAt(i-start,transform.matrix);mesh.setColorAt(i-start,new T.Color(spruceInks[color]));
  }
  mesh.castShadow=!canopy;mesh.receiveShadow=true;relief.add(mesh);
 }
 scene.add(relief);
}
const facadeCache=new Map();
function facade(span,levels,door){
 const bays=Math.max(2,Math.min(16,Math.round(span/.21)));
 const floors=Math.max(1,Math.min(9,Math.round(levels)||1));
 const key=[bays,floors,door].join('-');
 if(facadeCache.has(key))return facadeCache.get(key);
 const tile=document.createElement('canvas');tile.width=bays*24;tile.height=floors*27+6;
 const c=tile.getContext('2d');c.fillStyle='#ddc9aa';c.fillRect(0,0,tile.width,tile.height);
 for(let y=1;y<tile.height;y+=4){c.fillStyle='#907e691f';c.fillRect(0,y,tile.width,1)}
 for(let i=0;i<bays;i++)for(let j=0;j<floors;j++){
  const x=i*24+8,y=j*27+8,d=door&&i===Math.floor(bays/2)&&j===floors-1;
  c.fillStyle='#b49c7a';c.fillRect(x-2,y-2,12,d?25:15);
  c.fillStyle='#726b59';c.fillRect(x,y,8,d?24:11);
  c.fillStyle='#554f43';c.fillRect(x,y,8,2);
  if(!d){c.fillStyle='#eee1c8';c.fillRect(x-2,y+11,12,2)}
  if(!d){c.fillStyle='#c2b49b';c.fillRect(x+3,y,1,11);c.fillRect(x,y+4,8,1)}
 }
 c.fillStyle='#9f8c72';c.fillRect(0,0,tile.width,2);
 c.fillStyle='#efe1c7';c.fillRect(0,2,tile.width,2);
 c.fillStyle='#a8977d';c.fillRect(0,tile.height-3,tile.width,3);
 const map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;
 const mat=new T.MeshStandardMaterial({map,roughness:1});facadeCache.set(key,mat);return mat;
}
function addBuilding(e,p=e.p){
 let longest=0,angle=0;
 for(let i=1;i<p.length;i++){
  const dx=p[i][0]-p[i-1][0],dz=p[i][1]-p[i-1][1],len=Math.hypot(dx,dz);
  if(len>longest){longest=len;angle=Math.atan2(dz,dx)}
 }
 const co=Math.cos(angle),si=Math.sin(angle),us=p.map(([x,z])=>x*co+z*si),vs=p.map(([x,z])=>z*co-x*si);
 const [l,r,n,f]=[Math.min(...us),Math.max(...us),Math.min(...vs),Math.max(...vs)];
 const u=(l+r)/2,v=(n+f)/2,g=new T.Group();
 g.position.set(u*co-v*si,.012,u*si+v*co);g.rotation.y=-angle;
 let width=r-l,depth=f-n;if(width<depth){[width,depth]=[depth,width];g.rotation.y+=Math.PI/2}
 const h=e.heightMetres ? e.heightMetres/27 : .16+Math.min(e.levels||1,12)*.14;
 const body=new T.Mesh(new T.BoxGeometry(width,h,depth),e.wallColor ? material(e.wallColor) : [facade(depth,e.levels,false),facade(depth,e.levels,false),wall,wall,facade(width,e.levels,true),facade(width,e.levels,false)]);body.position.y=h/2;
 if(e.unfinished){
  body.geometry.dispose();
  const brick=material(0xb78060),thickness=Math.min(.06,depth*.15);
  for(const [w,d,px,pz] of [[width,thickness,0,(depth-thickness)/2],[width,thickness,0,-(depth-thickness)/2],[thickness,depth-thickness*2,(width-thickness)/2,0],[thickness,depth-thickness*2,-(width-thickness)/2,0]]){
   const side=new T.Mesh(new T.BoxGeometry(w,h,d),brick);side.position.set(px,h/2,pz);g.add(side);
  }
 }else g.add(body);
 const x=width/2+.065,z=depth/2+.065,ridge=Math.min(.40,z*.82);
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute([-x,0,-z,x,0,-z,-x,0,z,x,0,z,-x,ridge,0,x,ridge,0],3));
 geom.setIndex([0,4,5,0,5,1,2,3,5,2,5,4,0,2,4,1,5,3]);const flat=geom.toNonIndexed();flat.computeVertexNormals();geom.dispose();
 const uv=[],pos=flat.attributes.position;
 for(let i=0;i<pos.count;i++)uv.push((pos.getX(i)+x)/(2*x),Math.min(1,Math.max(0,pos.getY(i)/ridge)));
 flat.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const cap=new T.Mesh(flat,roof);cap.userData.slope={x,z,ridge};cap.position.y=h;if(!e.unfinished)g.add(cap);scene.add(g);
 for(const mesh of g.children){mesh.userData.id=e.id;mesh.castShadow=mesh.receiveShadow=true}
 g.scale.x=g.scale.z=e.roofSections ? 1 : 1.46;
 return {e,g,cap,h,width,depth,amount:0,top:e.unfinished?h:h+ridge};
}
const backgroundBuildings=new Map();
let baseBuildings=null;
const models=events.filter(e=>e.p&&!e.sharedModel)
 .flatMap(e=>(e.roofSections||[e.p]).map(section=>addBuilding(e,section)));
// The short return along Lenina meets the Shkolnaya wing at the corner.
const hospitalReturn=[[-24.2347,7.6085],[-23.733,7.6315],[-23.687,6.628],[-24.1887,6.605],[-24.2347,7.6085]];
const hospitalModels=[models.find(m=>m.e===tradeSchool),addBuilding(tradeSchool,hospitalReturn)];
models.push(hospitalModels[1]);
const rings=[...[...survey.entries,...bakeryEvents,nauticalCollege,nauticalSchool,...undatedRings].filter(e=>e.radius&&!e.overviewOnly).map(e=>({e,r:e.radius})),{e:port,r:1.2},{e:mobil,r:100/27},{e:clinic,r:.6}].map(({e,r})=>{
 const points=[];for(let i=0;i<=100;i++){const a=i*Math.PI/50;points.push(new T.Vector3(e.xy[0]+r*Math.cos(a),.035,e.xy[1]+r*Math.sin(a)))}
 const line=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineDashedMaterial({color:0x9b5936,dashSize:.2,gapSize:.13}));line.computeLineDistances();scene.add(line);return {e,r,line};
});
const temp=new T.Vector3();
function searchOutline(event, polygon, closed=true, solid=false){
 const path=closed?[...polygon,polygon[0]]:polygon;
 const points=path.map(([x,z])=>new T.Vector3(x,.045,z));
 const stroke=solid?new T.LineBasicMaterial({color:0x354c40}):new T.LineDashedMaterial({
  color:0x813e24,dashSize:.28*(event.dashScale||1),gapSize:.16*(event.dashScale||1)
 });
 const line=new T.Line(new T.BufferGeometry().setFromPoints(points),stroke);
 line.computeLineDistances();scene.add(line);return {event,polygon,points,line,closed};
}
const landmarkOutlines=survey.entries.filter(e=>e.landmarkBoundary).map(e=>searchOutline(e,e.landmarkBoundary));
const shorelineOutlines=survey.entries.filter(e=>e.landmarkLine).flatMap(event=>
 [
  ...(event.landmarkLines || [event.landmarkLine]).map(line=>searchOutline(event,line,false)),
  ...(event.solidLandmarkLines || []).map(line=>searchOutline(event,line,false,true))
 ]
);
const outlines=[...landmarkOutlines,...shorelineOutlines,searchOutline(coal,coalArea),searchOutline(kanteraDorm,kanteraArea),...chitaStrips.map(p=>searchOutline(chitaDorm,p)),searchOutline(shippingHouse,kanteraRoute,false),
 ...[museumRepair,museumGorky].flatMap(e=>gorkyRoutes.map(route=>searchOutline(e,route,false)))];
const approximateModels=makeApproximateModels(T,[
 ...rings.map(r=>r.e),...outlines.map(o=>o.event)
],addBuilding,scene);
models.push(...approximateModels.values());
// A village pin supplies an overview anchor. Actual survey geometry stays on its local sheet.
const townAnchors=new Map();
for(const town of riverPlaces){
 const reference=byId.get(town.place);
 if(!reference?.sheet||townAnchors.has(reference.sheet))continue;
 const [x,z]=cityPoint(town.lon,town.lat);
 townAnchors.set(reference.sheet,[x-reference.xy[0],z-reference.xy[1]]);
}
for(const m of approximateModels.values()){
 m.localX=m.g.position.x;m.localZ=m.g.position.z;
 m.regionOffset=townAnchors.get(m.e.sheet);
}
function positionOnSheet(m){
 if(!m.approximate)return onSheet(m.e);
 let dx=0,dz=0;
 if(!onSheet(m.e)){
  if(sheet!==city||chapter||centre.size>145||!m.regionOffset)return false;
  [dx,dz]=m.regionOffset;
  if(Math.abs(m.localX+dx-centre.x)>centre.size*(stage.clientWidth/stage.clientHeight+3)||
     Math.abs(m.localZ+dz-centre.z)>centre.size*5)return false;
 }
 m.g.position.x=m.localX+dx;m.g.position.z=m.localZ+dz;
 return true;
}
function modelInYear(m){
 if(m.e.siteFrom&&year<m.e.siteFrom)return false;
 if(!m.approximate)return onDate(m.e,year);
 if(chapter&&!centreKeys.has(m.e.id))return false;
 if(m.e===port&&year===1960&&entry===port)return false;
 return m.e.year==null ? entry===m.e : onDate(m.e,year);
}
function screen(x,y,z){temp.set(x,y,z).project(camera);return [(temp.x+1)*stage.clientWidth/2,(1-temp.y)*stage.clientHeight/2]}
const canvasScenery=renderer?null:createCanvasScenery(T,paperTerrain,portMiniature);
function drawFallback(){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 c.clearRect(0,0,w,h);const left=(sheet.centerX||0)-sheet.w/2;
 if(sheet===city){
  if(!chapter)districtLandscape.background(c,screen);
  const o=screen(0,0,0),x=screen(1,0,0),z=screen(0,0,1);
  c.save();c.setTransform(x[0]-o[0],x[1]-o[1],z[0]-o[0],z[1]-o[1],...o);
  paintRiverMap(c,amurGeography.near,{water:paperFill(c,'amur-water','#607984',84),shore:paperImages['amur-bank-shading'],paper:paperFill(c,'rag-paper','#ecdec1',6.3),forestFloor});c.restore();
  if(!chapter)canvasScenery.ground(c,screen,layerStep);
 }
 const A=screen(left,0,-sheet.d/2),B=screen(left+sheet.w,0,-sheet.d/2),D=screen(left,0,sheet.d/2);
 c.save();c.setTransform((B[0]-A[0])/map.width,(B[1]-A[1])/map.width,(D[0]-A[0])/map.height,(D[1]-A[1])/map.height,...A);c.drawImage(map,0,0);c.restore();
 if(!chapter)canvasScenery.shadows(c,screen,models,w,h);
 if(sheet===city&&!chapter)canvasScenery.forest(c,screen,layerStep,w,h,camera.right/stage.clientWidth*2,yaw,pitch);
 if(!chapter)canvasScenery.houses(c,screen,baseBuildings,w,h);
 if(!chapter&&sheet===city)districtLandscape.villages(c,screen);
 for(const {e,r,line} of rings){if(!line.visible)continue;c.beginPath();for(let i=0;i<=80;i++){const a=i*Math.PI/40,pt=screen(e.xy[0]+r*Math.cos(a),.035,e.xy[1]+r*Math.sin(a));if(!i)c.moveTo(...pt);else c.lineTo(...pt)}c.setLineDash([6,4]);c.strokeStyle='#945736';c.lineWidth=2;c.stroke();c.setLineDash([])}
 for(const {points,line} of outlines){
  if(!line.visible)continue;
  c.save();c.beginPath();
  points.forEach(({x,y,z},i)=>{const pt=screen(x,y,z);if(i)c.lineTo(...pt);else c.moveTo(...pt)});
  c.strokeStyle='#'+line.material.color.getHexString();c.lineWidth=2;c.setLineDash(line.material.isLineDashedMaterial?[8,5]:[]);c.stroke();c.restore();
 }
 const faces=[];
 if(portMiniature.visible)canvasScenery.harbor(faces,camera);
 for(const {g,cap,e} of models){if(!g.visible)continue;
  const [mx,my]=screen(g.position.x,0,g.position.z);if(mx < -120||mx>w+120||my < -120||my>h+120)continue;
  for(const mesh of g.children){
   if(!mesh.visible)continue;
   if(mesh.userData.foldPanel){drawFoldPanel(faces,mesh,camera);continue}
   const geo=mesh.geometry,pos=geo.attributes.position,idx=geo.index;
   if(mesh===cap)canvasScenery.roof(faces,cap,camera);
   if(Array.isArray(mesh.material)&&geo.type==='BoxGeometry'){
    canvasScenery.facades(faces,mesh,camera);continue;
   }
   for(let j=mesh===cap?12:0;j<(idx?idx.count:pos.count);j+=3){
    const verts=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(pos,idx?idx.getX(j+k):j+k).applyMatrix4(mesh.matrixWorld));
    const normal=verts[1].clone().sub(verts[0]).cross(verts[2].clone().sub(verts[0])).normalize();
    if(normal.dot(camera.position.clone().sub(verts[0]))<=0)continue;
    if(mesh.userData.symbolInk==null&&!e.unfinished&&mesh!==cap&&!mesh.userData.construction&&normal.y>.99)continue;
    const pts=verts.map(v=>v.project(camera)),brightness=.75+.27*Math.abs(normal.dot(sun.position.clone().normalize()));
    const tone=mesh.userData.construction?mesh.material.color.getHex():mesh===cap?(entry===e?0xc18a6c:0xe8dbc4):(mesh.userData.symbolInk??(e.wallColor|| (e.unfinished?0xb78060:0xc3aa86)));
    const color=new T.Color(tone).multiplyScalar(brightness).getStyle();
    faces.push({pts,color,depth:pts.reduce((a,v)=>a+v.z,0)});
   }
  }
 }
 faces.sort((a,b)=>b.depth-a.depth);
 for(const face of faces){
  if(face.tile){canvasScenery.drawWall(c,face,w,h);continue}
  c.beginPath();face.pts.forEach((v,i)=>{const x=(v.x+1)*w/2,y=(1-v.y)*h/2;if(i)c.lineTo(x,y);else c.moveTo(x,y)});
  c.closePath();c.fillStyle=c.strokeStyle=face.color;c.lineWidth=.4;c.fill();c.stroke();
 }
}
const viewedCentre={x:centre.x,z:centre.z};
let dims='';
function framePlaybackMap(){
 const cityBlocks=sheet===city&&riverView!=='wide';
 const x=sheet.centerX||0;
 let bounds=[x-sheet.w/2,-sheet.d/2,x+sheet.w/2,sheet.d/2];
 if(cityBlocks){
  // Frame the built-up centre from its mapped landmarks, including the waterfront.
  const points=chapter?[postOffice.xy,fireTower.xy,nebel.xy]:[city.pier,...city.events.map(e=>e.xy)];
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]),margin=chapter?4:5;
  bounds=[Math.min(...xs)-margin,Math.min(...zs)-margin,Math.max(...xs)+margin,Math.max(...zs)+margin];
 }else if(sheet===city)bounds=districtLandscape.bounds;
 const [west,north,east,south]=bounds;
 const aspect=Math.max(1,stage.clientWidth)/Math.max(1,stage.clientHeight);
 // The diagonal is the largest projected span at any azimuth. Use one scale for the entire orbit.
 const radius=Math.hypot(east-west,south-north)/2;
 // On a narrow display keep the central blocks legible even when the outskirts leave the frame.
 const fitAspect=cityBlocks?Math.max(1,aspect):aspect;
 const half=radius*1.12*Math.max(1/fitAspect,Math.sin(orbitPitch));
 Object.assign(goal,{x:(west+east)/2,z:(north+south)/2,size:half/Math.max(1,.82/aspect)});
}
function releaseOrbit(){
 if(!orbiting)return;
 orbiting=false;Object.assign(goal,centre);
}
function render(now){
 frameId=0;const dt=Math.min(.3,(now-lastTime)/1000||.016);lastTime=now;
 const k=reduced.matches?1:1-Math.exp(-7*dt);let moving=false;
 const cameraBlend=orbiting&&!reduced.matches?1-Math.exp(-2.6*dt):k;
 if(orbiting){
  pitch+=(orbitPitch-pitch)*cameraBlend;
  if(!reduced.matches)yaw+=dt*orbitSpeed;
 }
 for(const key of ['x','z','size']){
  const delta=goal[key]-centre[key];if(Math.abs(delta)<.012)centre[key]=goal[key];else{centre[key]+=delta*cameraBlend;moving=true}
 }
 for(const m of models){
  if(!positionOnSheet(m)){
   m.g.visible=false;m.amount=0;
   if(m.fold&&playbackShot?.models.includes(m)&&!reduced.matches){
    m.g.scale.y=2.14;if(poseHouseFold(m,now))moving=true;
   }else finishHouseFold(m);
   continue;
  }
  const target=Number(modelInYear(m));
  if(m.fold&&(!target||reduced.matches))finishHouseFold(m);
  if(m.fold){m.amount=1;if(poseHouseFold(m,now))moving=true}
  const delta=target-m.amount;
  m.amount=Math.abs(delta)<.012?target:m.amount+delta*k;
  moving||=m.amount!==target;m.g.visible=m.amount>0;m.g.scale.y=2.14*(m.elevationScale||1)*Math.max(.001,m.amount);if(m.cap)m.cap.material=m.e===entry||m.e.id===entry?.sharedModel||litModels.includes(m)?fresh:roof;
 }
 if(playbackShot?.phase==='build'&&playbackShot.models.every(m=>!m.fold)){
  playbackShot.phase='caption';
  if(playing)playTimer=setTimeout(advance,1100);
 }
 const shownRings=new Map();
 for(const ring of rings){
  ring.line.visible=false;
  if(!onSheet(ring.e)||(ring.e.year!=null&&!onDate(ring.e,year)))continue;
  if(ring.e.searchOnSelection&&entry!==ring.e)continue;
  const site=ring.e.xy.join(',');
  const previous=shownRings.get(site);
  if(!previous||ring.e===entry||(previous.e!==entry&&ring.e.year>previous.e.year))shownRings.set(site,ring);
 }
 for(const ring of shownRings.values())ring.line.visible=true;
 const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h;
 if(dims!==w+'x'+h){if(renderer)renderer.setSize(w,h,false);else{canvas.width=w;canvas.height=h}dims=w+'x'+h}
 let half=centre.size*Math.max(1,.82/aspect),aimX=centre.x,aimZ=centre.z;
 if(sheet===city){
  const [west,north,east,south]=districtLandscape.bounds;
  aimX=Math.max(west,Math.min(east,aimX));aimZ=Math.max(north,Math.min(south,aimZ));
 }
 districtLandscape.update(sheet===city&&!chapter,2*half/h);
 // Orthographic framing is independent of distance. Keep all four corners
 // of the visible ground plane between the depth planes, even at grazing angles.
 const cameraDistance=Math.max(100,half/Math.tan(pitch)+64);
 camera.far=cameraDistance*2+128;
 camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();
 viewedCentre.x=aimX;viewedCentre.z=aimZ;
 camera.position.set(aimX+cameraDistance*Math.sin(yaw)*Math.cos(pitch),cameraDistance*Math.sin(pitch),aimZ+cameraDistance*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(aimX,0,aimZ);camera.updateMatrixWorld();scene.updateMatrixWorld(true);
 for(const {event,line} of outlines){
  line.visible=onSheet(event)&&!chapter&&(event===coal||event.landmarkBoundary||event.landmarkLine?entry===event:onDate(event,year));
 }
 relief.visible=sheet===city&&!chapter;
 portMiniature.visible=sheet===city&&!chapter&&year===1960&&entry===port;
 if(baseBuildings)baseBuildings.visible=!chapter;
 if(riverBase)riverBase.visible=sheet===city;
 if(renderer)renderer.render(scene,camera);else drawFallback();
 positionRipples(sheet===city&&!chapter&&!reduced.matches,screen,w,h,half);
 drawConstructionLight(litModels.filter(m=>onSheet(m.e)),screen,w,h);
 const regionalRoads=sheet===districtSheet||sheet===lowerAmurSheet;
 drawDistrictRoads(!chapter&&(regionalRoads||sheet===city&&(riverView||half>100)),regionalRoads,screen,w,h);
 traffic.update(!chapter&&(sheet===city||regionalRoads),regionalRoads,regionalRoads||half>280,screen,w,h,year,reduced.matches);
 positionRiverLabels(w,h);
 renderYearSpread();
 for(const {place,button} of paperPins){
  const [x,y]=screen(place.xy[0],.25,place.xy[1]);
  button.hidden=Boolean(riverView)||chapter||sheet!==city||place===entry||!onDate(place,year)||x<15||x>w-15||y<55||y>h-15;
  if(!button.hidden){button.style.left=x+'px';button.style.top=y+'px'}
 }
 const caption=playbackShot?.phase==='caption';
 tag.classList.toggle('house-caption',caption||(!overview&&!playing&&(outskirts.byPlace.has(entry?.id)||mago.stops.has(entry?.id)||strait.stops.has(entry?.id)||chlya.stops.has(entry?.id)||inno.stops.has(entry?.id)||liman.stops.has(entry?.id)||banks.stops.has(entry?.id)||ski.stops.has(entry?.id))));
 if(caption)tag.textContent=entry?.registryAddress?.split(' · ').at(-1)||entry?.mapLabel||entry?.name||'';
 if(yearSpreadState||riverView||(playbackShot&&!caption)||!entry||entry.overviewOnly||!onSheet(entry)){tag.hidden=true}
 else if(chapter&&!caption){tag.hidden=true}
 else if(entry){const m=models.find(m=>m.e===entry||m.e.id===entry.sharedModel),[x,y]=screen(m?.g.position.x??entry.xy[0],m?m.top*m.g.scale.y:.14,m?.g.position.z??entry.xy[1]);tag.style.left=x+'px';tag.style.top=y+'px';tag.hidden=x<12||x>w-12||y<30||y>h}
 else tag.hidden=true;
 if(chapter)positionPins(w,h);
 if(moving||(orbiting&&!reduced.matches))schedule();
}
function schedule(){if(!frameId)frameId=requestAnimationFrame(render)}
function focus(){
 if(playing){schedule();return}
 const nextSheet=riverView==='district'?districtSheet:riverView==='region'?lowerAmurSheet:riverView==='banks'||riverView==='wide'||chapter?city:(survey.sheets[entry?.sheet]||city);
 const changed=sheet!==nextSheet;
 if(!baseBuildings||changed){
  if(baseBuildings)baseBuildings.visible=false;
  if(!backgroundBuildings.has(nextSheet)){
   const known=events.filter(e=>e.p&&(survey.sheets[e.sheet]||city)===nextSheet);
   const miniature=makeBackgroundBuildings(T,nextSheet,known);
   backgroundBuildings.set(nextSheet,miniature);scene.add(miniature);
  }
  baseBuildings=backgroundBuildings.get(nextSheet);
 }
 if(changed){
  sheet=nextSheet;inkMap();texture.needsUpdate=true;
  board.position.x=sheet.centerX||0;
  board.scale.set(sheet.w/city.w,sheet.d/city.d,1);
  contact.position.x=board.position.x;contact.scale.copy(board.scale);
 }
 $('map-place').textContent=riverView==='wide'?'Николаевский район · 3D':sheet.name||'Николаевск-на-Амуре';
 if(riverView){
  const phones=stage.clientWidth/stage.clientHeight<.85;
  if(riverView==='banks'&&['#airfield-landscape','#airfield-runway'].includes(location.hash))Object.assign(goal,{x:-174,z:-112,size:Math.max(92,144*stage.clientHeight/stage.clientWidth)});
  else if(riverView==='banks'&&location.hash==='#amur-floodplain')Object.assign(goal,{x:-212,z:34,size:161});
  else Object.assign(goal,riverView==='wide'?wideFraming():riverView==='banks'?(phones?{x:48,z:136,size:143}:{x:55,z:136,size:134}):riverView==='district'?{x:-22,z:-2,size:152}:(phones?{x:0,z:3,size:28}:{x:0,z:4,size:29}));
 }else if(chapter){Object.assign(goal,{x:(fireTower.xy[0]+postOffice.xy[0])/2,z:(fireTower.xy[1]+postOffice.xy[1])/2,size:Math.max(4.4,9.3*Math.min(1.22,stage.clientHeight/stage.clientWidth))})}
 else if(overview){Object.assign(goal,{x:sheet.centerX||0,z:0,size:Math.max(sheet.d*.44,sheet.w*.53*stage.clientHeight/stage.clientWidth)});}
 else if(entry===port&&year===1960)Object.assign(goal,{x:12,z:18,size:stage.clientWidth<640?87:65});
 else if(approximateModels.has(entry)){
  const m=approximateModels.get(entry);
  Object.assign(goal,{x:m.localX,z:m.localZ,size:Math.min(12,Math.max(4.5,(entry.radius||4)*1.25))});
 }
 else if(!entry)Object.assign(goal,{x:city.pier[0],z:city.pier[1]-3,size:13});
 else Object.assign(goal,{x:entry.xy[0],z:entry.xy[1],size:entry.p?centre.size:entry.mapSize ? entry.mapSize*Math.max(1,stage.clientHeight/stage.clientWidth) :entry.archive==='museumGorkyArchive'?Math.max(14,gorkyWidth*.55*Math.min(1,stage.clientHeight/stage.clientWidth)) :entry===shippingHouse?16:entry===coal?6.8:entry===mobil?8.6:Math.max(entry.p?10:4.15,(entry.radius||0)*2)});
 if(changed)Object.assign(centre,goal);
 schedule();
}
function stop(keepCard=false){
 releaseOrbit();
 playing=false;clearTimeout(playTimer);
 if(!keepCard){litModels=[];clearYearSpread();schedule()}
 if(playbackShot){
  for(const m of playbackShot.models)finishHouseFold(m);
  playbackShot=null;schedule();
 }
 $('play').textContent='Воспроизвести';$('play').setAttribute('aria-pressed','false')}
const musicRecords=new Set([295,296,305,321]);
function openMusicHistory(){
 stop();
 if(!$('musicHistory').open)$('musicHistory').showModal();
}
$('musicNote').onclick=openMusicHistory;
const unlocated={
 325:'Летопись называет два отделения ДЮСШ. Адрес первого зала и место лыжных занятий пока неизвестны. Открытие городской базы «Старт» относится к 1977 году.',
 324:'В летописи открытие отнесено к 1954 году. По календарю «Амурского лимана», 30 мая 1950 года принято решение о строительстве, а 1 апреля 1955 года больницу официально образовали. Когда первый корпус принял пациентов, пока неизвестно.',
 323:'В 1954 году в школе медицинских сестёр открыли фельдшерское отделение. Адрес занятий в тот год пока неизвестен. Учебный корпус на Свободной, 33 отмечен в ведомости училища за 1961 год.',
 307:'Городская библиотека открылась 30 июля 1953 года. Архивная публикация приводит дату и шифр дела, но не указывает адрес. Связь этой записи со зданием областной библиотеки на Приамурской пока не подтверждена.',
 275:'Пивоваренный завод вступил в строй в мае 1950 года. Улица и участок пока не установлены.',
 254:'Рыбопромысловая школа юнг образована в 1947 году. В ноябре 1948 года газета перечисляет её учеников и курсантов мореходного училища отдельно. Адрес учебного корпуса школы юнг ещё не установлен.',
 1:'В 1918 году школа открылась в селе Красное. Место первого здания пока неизвестно. В 1941 году школа уже переезжала.',
 6:'Первая библиотека работала во времянке. Исторический адрес пока не установлен.',
 79:'На дореволюционном плане отмечена молельня. Какая из городских синагог стала яслями, установить пока не удалось.',
 274:'Известна территория нынешнего аэропорта. Положение первого помещения внутри неё не установлено.',
 388:'В летописи указан дом на Кирова, 6. Положение исторического корпуса требует уточнения.',
 398:'Номер и улица 64-квартирного дома в записи отсутствуют.'
};
let selectedRecord=null;
const recordIndex=new Map(Object.entries(chronicle.years).flatMap(([date,records])=>
 records.map(row=>[String(row.id),{row,date:Number(date)}])
));
for (const item of housingRecords) recordIndex.set(item.row.id,item);
const placesByRecord=new Map();
for(const place of events){
 for(const id of [place.record,...place.also||[]]){
  if(id==null)continue;
  if(!placesByRecord.has(id))placesByRecord.set(id,[]);
  placesByRecord.get(id).push(place);
 }
}
function placesForRecord(row){
 return [...new Set([...(placesByRecord.get(row.id)||[]),...(row.placeLinks||[]).map(id=>byId.get(id)).filter(Boolean)])];
}
function appendSchoolPhotos(container,row){
 if(row.id!==412&&row.id!=='ship-technical-address-1986')return;
 const button=document.createElement('button');button.textContent='Два снимка училища и схема квартала';
 button.onclick=()=>{$('ru12Archive').showModal();$('ru12Archive').scrollTop=0};
 container.append(button);
}
function noteForRecord(row){
 return batch.review[row.id]||(!placesForRecord(row).length&&unlocated[row.id])||'';
}
function visitRecord(place,row,sourceYear){
 if(chapter)setChapter(false,false);
 entry=place;if(place.year!=null)year=onDate(place,sourceYear)?sourceYear:place.year;
 selectedRecord=row.id;overview=false;
 history.replaceState(null,'','#'+place.id+(place.year==null?'':'@'+year+'~'+encodeURIComponent(row.id)));show();
}
function showChronicle(){
 const records=chronicle.years[year],era=chronicle.eras.find(e=>e.from<=year&&e.to>=year);
 const requested=recordIndex.get(String(selectedRecord)),primary=recordIndex.get(String(entry?.record));
 const related=records.find(r=>r.id===entry?.record||entry?.also?.includes(r.id)||r.placeLinks?.includes(entry?.id));
 const source=requested&&placesForRecord(requested.row).includes(entry)?requested:
  related?{row:related,date:year}:entry?.year===year&&primary?primary:{row:records[0],date:year};
 const prefix=source.date===year?'':'Из записи за '+source.date+' год. ';
 $('era').textContent=era.name+' · '+era.from+'–'+era.to;
 $('leadText').textContent=prefix+source.row.text;
 $('musicNote').hidden=year<1951||year>1954;
 $('readYear').textContent='Все записи за '+year+' год ('+records.length+')';
 $('yearLink').href=yearURL(year);
}
$('readYear').onclick=()=>{
 stop();$('journalTitle').textContent=year+' · Летопись';const rows=$('records');rows.replaceChildren();
 for(const r of chronicle.years[year]){
  const article=document.createElement('article'),p=document.createElement('p'),a=document.createElement('a');
  p.textContent=r.text;a.textContent=r.sourceLabel||'Оригинал записи';a.href=r.url||yearURL(year,r.id);a.target='_blank';a.rel='noopener';
  article.append(p,a);
  const mapped=placesForRecord(r);
  for(const item of mapped){
   const b=document.createElement('button');b.textContent=(banks.stops.has(item.id)||liman.stops.has(item.id))&&mapped.length>1?item.name:item.mapAction||(item.searchOnSelection?'Показать ориентир для поиска':mapped.length===1?'На карте':item.name);
   b.onclick=()=>{$('journal').close();visitRecord(item,r,year)};article.append(b);
  }
  appendSchoolPhotos(article,r);
  if(musicRecords.has(r.id)){
   const button=document.createElement('button');button.textContent='Музыкальная школа · дата и место';button.onclick=openMusicHistory;article.append(button);
  }
  if(noteForRecord(r)){const n=document.createElement('p');n.className='precision';n.textContent=noteForRecord(r);article.append(n)}
  if(r.id===325){
   article.append($('basketballPhoto').content.cloneNode(true));
  }
  if(r.id===307){
   const source=document.createElement('a');source.textContent='Архивная хронология · 30 июля';source.href='https://sites.google.com/view/gahk85khabkrai/glavstr/5059god/53god';source.target='_blank';source.rel='noopener';article.append(source);
  }
  rows.append(article);
 }
 $('journal').showModal();$('journal').scrollTop=0;
};
function show(keepRiver=false,holdView=false){
 if(!playbackShot)litModels=[];
 if(!keepRiver)riverView='';
 syncRiverControls();
 for(const part of hospitalModels)part.e=year<redHospital.year?tradeSchool:redHospital;
 updateChapter();
 showChronicle();
 for(const tick of $('ticks').children)tick.classList.toggle('current',Number(tick.textContent)===year);
 const magoStop=mago.stops.get(entry?.id),straitStop=strait.stops.get(entry?.id),chlyaStop=chlya.stops.get(entry?.id),innoStop=inno.stops.get(entry?.id),skiStop=ski.stops.get(entry?.id),limanStop=liman.stops.get(entry?.id),banksStop=banks.stops.get(entry?.id),stopInfo=banksStop||limanStop||skiStop||innoStop||chlyaStop||magoStop||straitStop||outskirts.byPlace.get(entry?.id),undatedFarm=entry?.id===outskirts.bird;
 $('backToPanorama').href='index.html'+(stopInfo?(banksStop?'#banks':limanStop?'#liman':skiStop?'#ski':innoStop?'#inno':chlyaStop?'#chlya':magoStop?'#mago':straitStop?'#strait':outskirts.prefix)+'/'+stopInfo.key+((limanStop||banksStop)&&year!==stopInfo.year?'@'+year:''):'');
 $('backToPanorama').textContent=stopInfo?'К экскурсии':'Панорама города';
 $('yearMeaning').textContent=undatedFarm?'Год фона':'Год на карте';
 slider.value=year;$('yearLabel').textContent=year;slider.setAttribute('aria-valuetext',(undatedFarm?'Фон, ':'')+year+' год');
 resourcePanel.update(year);
 menu.replaceChildren();
 const available=events.filter(e=>onDate(e,year)&&(!chapter||onSheet(e))).reverse();
 if(!entry)menu.add(new Option('Николаевск-на-Амуре',''));
 for(const e of available){
  if(e===port&&portEventForYear(year)!==port)continue;
  menu.add(new Option(placeTitle(e,year),e.id));
 }
 menu.add(new Option('Без даты · Дом у пристани',pier.id));if(!chapter)menu.add(new Option('Без даты · Угольный причал',coal.id));if(!chapter)for(const place of undatedRings)menu.add(new Option((place.dateLabel||'Без даты')+' · '+place.name,place.id));menu.value=entry?.id||'';
 $('eventTitle').textContent=entry?placeTitle(entry,year):'Нижний Амур';
 $('eventText').textContent=entry?(entry.note||('Год постройки — '+entry.year+'.')):'События этого года доступны в летописи. Точная привязка объектов к карте пока не установлена.';
 if(entry?.siteFrom>year)$('eventText').textContent+=' На этот год известны документы фонда. Здание пока не показано.';
 else if(approximateModels.has(entry))$('eventText').textContent+=' Форма модели и её положение внутри района поиска условны.';
 if(entry?.registryDetail) $('eventText').textContent += ' '+entry.registryDetail;
 const sourceLink=$('source');
 sourceLink.hidden=!entry||entry===coal;
 if(entry&&entry!==coal){
  const row=recordIndex.get(String(entry.record))?.row;
  sourceLink.href=row?.url||(entry.record?yearURL(entry.recordYear||entry.year,entry.record):(entry.sourceURL||links[entry.source]));
  sourceLink.textContent=row?.sourceLabel||(entry.record?'Запись в летописи':entry.sourceLabel||(entry===pier?'Контур на карте':entry===tradeSchool?'История училища':'Справочник домов'));
 }
 if(entry?.attestedYears){
  const row=chronicle.years[year].find(r=>r.id===selectedRecord&&placesForRecord(r).includes(entry))
   ||chronicle.years[year].find(r=>entry.record===r.id||entry.also?.includes(r.id))
   ||chronicle.years[year].find(r=>r.placeLinks?.includes(entry.id));
  if(row){
   sourceLink.href=row.url||yearURL(year,row.id);
   sourceLink.textContent=row.sourceLabel||'Запись в летописи';
  }
 }
 const severnayaPlan=$('severnayaPlan');
 severnayaPlan.hidden=!['red-severnaya-sports-1986','red-severnaya-8'].includes(entry?.id);
 if(severnayaPlan.hidden)severnayaPlan.open=false;
 $('map-base-label').textContent=survey.sheets[entry?.sheet]?.baseLabel||(
  entry?.sheet==='mnogovershinny-grid'?'сплошная — тополист 1991 г., пунктир — современный ориентир':entry?.sheet?'современный план':'современный план · условный рельеф');
 const proof=$('proof');proof.replaceChildren();
 for(const [label,url] of entry?.evidence||[]){if(entry.attestedYears&&url===sourceLink.href)continue;const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener';proof.append(a)}
 const relatedPlaces=entry?.relatedPlaces||(entry?.relatedPlace?[entry.relatedPlace]:[]);
 for(const [label,id] of relatedPlaces){
  const link=document.createElement('a');
  link.textContent=label;link.href='#'+id;proof.append(link);
 }
 if(entry?.id==='library-priamurskaya'||entry?.id==='library-sibirskaya'){
  const earlier=entry.id==='library-priamurskaya',a=document.createElement('a');
  a.textContent=earlier?'Октябрь 1977 · переезд на Сибирскую':'1948 · здание на Приамурской';
  a.href=earlier?'#library-sibirskaya':'#library-priamurskaya';proof.append(a);
 }
 if(entry?.archive==='portArchive'){
  $('portStoryTitle').textContent=entry.year+' · '+entry.name.replace('Морской порт · ','');
  $('portStoryText').textContent=entry.note;
  $('portStorySource').href=yearURL(entry.year,entry.record);
  for(const button of $('portDates').children)button.setAttribute('aria-pressed',String(button.dataset.portId===entry.id));
 }
 updateYearSpread(playbackShot,year,sheet);
 constructionNotice.update(undatedFarm?null:year,chapter);
 $('archive').hidden=!entry?.archive;tag.textContent=entry?.mapLabel||entry?.name||'';
 tag.setAttribute('aria-label',entry?.mapLabel||entry?.name||'Место на карте');
 tag.title=entry?.archive?'Открыть архив':entry?.mapAction||((entry?.landmarkLine||entry?.searchOnSelection)?'Приблизить район поиска':'Приблизить здание');
 $('overview').textContent=overview?'Приблизить':'Весь лист';
 if(overview)$('overview').setAttribute('aria-pressed','true');else $('overview').setAttribute('aria-pressed','false');
 if(holdView)schedule();else focus();
 if(riverView)$('map-base-label').textContent=riverView==='wide'?'домики — условные обозначения поселений':riverView==='banks'?'современные берега и населённые пункты':'красная линия — современная граница по OSM';
}

function selectYear(value,scrub=false){
 if(scrub)Object.assign(goal,centre);
 selectedRecord=null;
 for(const m of models)finishHouseFold(m);
 const before=year;year=Math.max(min,Math.min(max,value));
 const eligible=events.filter(e=>onDate(e,year)),latest=eligible.at(-1)?.year;
 if(chapter)entry=year===1920?nebel:year<1924?postShell:postOffice;
 else if(!(entry?.registryAddress && onDate(entry,year)) && (!entry||entry.year!==latest||before===year&&entry===pier)){
  const recent=eligible.filter(e=>e.year===latest);
  entry=recent.find(e=>!String(e.record).startsWith('housing-record-'))||recent[0]||null;
 }
 const arrivals=(playing||scrub)?models.filter(m=>!m.approximate&&!m.e.documentedUse&&m.e.year===year&&onDate(m.e,year)):[];
 const local=arrivals.filter(m=>onSheet(m.e));
 const yearModels=chapter?local:arrivals;
 const subject=yearModels.find(m=>m.e===entry&&onSheet(m.e))||local[0]||yearModels[0];
 if(subject&&!chapter)entry=subject.e;
 litModels=yearModels;
 playbackShot=subject?{subject,phase:playing?'build':'caption',models:yearModels,places:[...new Set(yearModels.map(m=>m.e))]}:null;
 show(playing||scrub,playing||scrub);
 if(playbackShot){
  if(playing&&!reduced.matches){
   const start=performance.now();
   yearModels.forEach((m,index)=>{
    m.cap.material=fresh;startHouseFold(m,start+35*(index%4));
   });
  }
  schedule();
 }else if(playing)playTimer=setTimeout(advance,2300);
}
function advance(){
 if(!playing)return;
 if(year===(chapter?1932:max)){stop();return}
 selectYear(year+1);
}
slider.min=min;slider.max=max;
for(const y of years)$('eventYears').append(new Option(String(y),String(y)));
for(const y of [1920,1940,1960,1980,max]){const n=document.createElement('span');n.textContent=y;n.style.left=100*(y-min)/(max-min)+'%';$('ticks').append(n)}
slider.oninput=()=>{stop();selectYear(Number(slider.value),true)};
$('play').onclick=()=>{
 if(playing){stop(true);return}
 playing=true;orbiting=true;lastTime=performance.now();framePlaybackMap();
 $('play').textContent='Пауза';$('play').setAttribute('aria-pressed','true');
 selectYear(year===(chapter?1932:max)?min:year+1);
};
menu.onchange=()=>{stop();entry=byId.get(menu.value)||null;if(chapter&&(!entry||!centreKeys.has(entry.id)))setChapter(false);overview=false;show()};
$('overview').onclick=()=>{if(playing)stop(true);if(chapter){setChapter(false);overview=true}else overview=!overview;show()};
$('north').onclick=()=>{releaseOrbit();yaw=0;pitch=.76;if(playing)schedule();else focus()};
$('portPeriods').addEventListener('change',event=>{
 for(const figure of $('portArchive').querySelectorAll('figure'))figure.hidden=figure.id!==event.target.value;
});
for(const event of portEvents){
 const button=document.createElement('button');button.type='button';button.textContent=String(event.year);button.dataset.portId=event.id;
 button.onclick=()=>{
  stop();if(chapter)setChapter(false,false);entry=event;year=event.year;overview=false;
  history.replaceState(null,'','#'+event.id);show();
 };
 $('portDates').append(button);
}
for(const button of $('breadArchive').querySelectorAll('[data-bus-end]')){
 button.onclick=()=>{
  $('breadArchive').close();stop();entry=byId.get(button.dataset.busEnd);year=entry.year;overview=false;
  history.replaceState(null,'','#'+entry.id);show();
 };
}
function openArchive(){if(entry?.archive){stop();const dialog=$(entry.archive);dialog.showModal();dialog.scrollTop=0}}
$('findCoal').onclick=()=>{
 $('portArchive').close();stop();entry=coal;overview=false;
 if(chapter)setChapter(false,false);
 history.replaceState(null,'','#coal');show();
};
$('archive').onclick=openArchive;tag.onclick=()=>{if(entry?.archive)openArchive();else{overview=false;show()}};
const ray=new T.Raycaster();
const panButton=$('panMode');
panButton.onclick=()=>panButton.setAttribute('aria-pressed',String(panButton.getAttribute('aria-pressed')!=='true'));
function inLanduseRing(p,ring){
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [x,z]=ring[i],[a,b]=ring[j];
  if((z>p.z)!==(b>p.z)&&p.x<(a-x)*(p.z-z)/(b-z)+x)inside=!inside;
 }
 return inside;
}
installMapGestures(canvas,{
 panMode:()=>panButton.getAttribute('aria-pressed')==='true',
 rotate(dx,dy){releaseOrbit();yaw-=dx*.008;pitch=Math.max(.25,Math.min(1.48,pitch+dy*.006));schedule()},
 zoom(factor,instant){
  releaseOrbit();
  goal.size=Math.max(2.5,Math.min(sheet===city&&!chapter?11000:riverView==='district'?480:220,goal.size*factor));
  if(instant)centre.size=goal.size;
  schedule();
 },
 pan(dx,dy){
  releaseOrbit();
  const units=2*camera.top/stage.clientHeight,along=dy/Math.sin(pitch);
  const bounds=sheet===city?districtLandscape.bounds:
   [(sheet.centerX||0)-sheet.w/2,-sheet.d/2,(sheet.centerX||0)+sheet.w/2,sheet.d/2];
  goal.x=centre.x=viewedCentre.x=Math.max(bounds[0],Math.min(bounds[2],viewedCentre.x-units*(dx*Math.cos(yaw)+along*Math.sin(yaw))));
  goal.z=centre.z=viewedCentre.z=Math.max(bounds[1],Math.min(bounds[3],viewedCentre.z+units*(dx*Math.sin(yaw)-along*Math.cos(yaw))));
  schedule();
 },
 pick(e){
 if(traffic.pick(e))return;
 const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),camera);
 if(sheet===city&&!chapter&&centre.size<=185){
  const p=new T.Vector3(),plane=new T.Plane(new T.Vector3(0,1,0),0);
  ray.ray.intersectPlane(plane,p);
  if(p.x>-380&&p.x<-55&&p.z>-210&&p.z<-23){
   // Walk down through the paper levels to the first land visible along this ray.
   for(let i=paperTerrain.layers.length;i>=0;i--){
    plane.constant=-i*layerStep;
    if(!ray.ray.intersectPlane(plane,p))continue;
    if(i&&!paperTerrain.layers[i-1].some(([outer,...holes])=>inLanduseRing(p,outer)&&!holes.some(h=>inLanduseRing(p,h))))continue;
    const site=landuseHistory.sites.find(s=>inLanduseRing(p,s.ring));
    if(site){landuseHistory.open(site);return}
    break;
   }
  }
 }
 if(riverView&&sheet!==city)return;
 const hit=ray.intersectObjects(models.filter(m=>m.g.visible&&modelInYear(m)&&(m.approximate||onSheet(m.e))).flatMap(m=>m.g.children))[0];let candidate=hit&&byId.get(hit.object.userData.id);
 if(riverView&&!candidate)return;
 if(!candidate){const pt=ray.intersectObject(board)[0]?.point;candidate=pt&&rings.filter(({line})=>line.visible).sort((a,b)=>a.r-b.r).find(({e,r})=>Math.hypot(pt.x-e.xy[0],pt.z-e.xy[1])<=r)?.e}
 if(!candidate){
  const pt=ray.intersectObject(board)[0]?.point;
  if(pt)candidate=outlines.find(({line,polygon,closed})=>{
   if(!line.visible)return false;
   if(!closed){
    const touch=new T.Vector3(),segment=new T.Line3();
    return polygon.slice(1).some(([x,z],i)=>{
     segment.start.set(polygon[i][0],pt.y,polygon[i][1]);segment.end.set(x,pt.y,z);
     segment.closestPointToPoint(pt,true,touch);return touch.distanceTo(pt)<.35;
    });
   }
   let inside=false;
   for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const [x,z]=polygon[i],[otherX,otherZ]=polygon[j];
    if((z>pt.z)!==(otherZ>pt.z)&&pt.x<(otherX-x)*(pt.z-z)/(otherZ-z)+x)inside=!inside;
   }
   return inside;
  })?.event;
 }
 if(candidate===tradeSchool)candidate=hospitalModels[0].e;
 if(candidate===port)candidate=portEventForYear(year);
 if(candidate){stop();if(chapter&&!centreKeys.has(candidate.id))setChapter(false);entry=candidate;overview=false;show();if(candidate.archive)openArchive()}
 }
});
const pins=new Map();
for(const e of [postShell,postOffice,nebel,fireTower]){
 const button=document.createElement('button');button.className='centre-pin';button.hidden=true;
 button.onclick=()=>{stop();entry=e;show();openArchive()};$('centrePins').append(button);pins.set(e,button);
}
function positionPins(w,h){
 for(const [e,button] of pins){
  if(!onDate(e,year)){button.hidden=true;continue}
  const [x,y]=screen(e.xy[0],e.p ? .55 : .12,e.xy[1]);
  button.hidden=x<0||x>w||y<28||y>h;
  button.style.left=x+'px';button.style.top=y+'px';
 }
}
function updateChapter(){
 $('chapter').hidden=!chapter;$('centrePins').hidden=!chapter;
 $('centreToggle').setAttribute('aria-pressed',String(chapter));
 if(!chapter)return;
 $('chapterText').textContent=chapterText(year);
 for(const b of document.querySelectorAll('[data-year]')){
  if(Number(b.dataset.year)===year)b.setAttribute('aria-current','date');else b.removeAttribute('aria-current');
 }
 for(const [e,button] of pins){
  const lost=year===1920&&(e===nebel||e===fireTower);
  button.classList.toggle('loss',lost);button.classList.toggle('active',e===entry);
  button.textContent=e===fireTower?(lost?'Каланча · пожар':'Каланча'):e===nebel?'Штаб · пожар':e===postShell?'Стены почтамта':'Почтамт';
  button.title='Открыть архив · '+e.name;
 }
}
function setChapter(active,writeHash=true){
 stop();chapter=active;overview=false;slider.max=active?1932:max;
 const ticks=active?[1918,1920,1924,1928,1932]:[1920,1940,1960,1980,max];
 $('ticks').replaceChildren();
 for(const y of ticks){const n=document.createElement('span');n.textContent=y;n.style.left=100*(y-min)/(Number(slider.max)-min)+'%';$('ticks').append(n)}
 if(writeHash)history.replaceState(null,'',active?'#centre':location.pathname+location.search);
 redrawMap();
}
$('centreToggle').onclick=()=>{
 if(chapter){setChapter(false);show()}else{setChapter(true);selectYear(1918)}
};
for(const b of document.querySelectorAll('[data-year]'))b.onclick=()=>{stop();selectYear(Number(b.dataset.year))};
$('planOpacity').oninput=()=>{$('opacityValue').textContent=$('planOpacity').value+'%';redrawMap()};
$('planInfo').onclick=()=>{stop();$('planDialog').showModal()};
const resourcePanel=createResourcePanel({
 byId,
 canVisit:onDate,
 selectYear(date){stop();selectYear(date)},
 visit(place,date){
  const record=chronicle.years[date].find(row=>row.id===place.record||place.also?.includes(row.id))
   ||recordIndex.get(String(place.record)).row;
  visitRecord(place,record,date);
 }
});
const constructionNotice=createConstructionNotice(events,housingRecords,place=>{
 stop();
 if(chapter && !onSheet(place))setChapter(false,false);
 selectedRecord=null;entry=place;overview=false;
 history.replaceState(null,'','#'+place.id+'@'+year);
 show();
 if(!approximateModels.has(place))Object.assign(goal,{x:place.xy[0],z:place.xy[1],size:place.p?9:place.mapSize||14});
 schedule();
});
const catalog=createCatalogue();
const townPicker=$('townPicker');
for(const place of [...riverPlaces].sort((a,b)=>a.name.localeCompare(b.name,'ru'))){
 townPicker.add(new Option(place.name,place.id));
}
townPicker.onchange=()=>{
 const item=riverButtons.find(({place})=>place.id===townPicker.value);
 if(!item)return;
 const regional=['district','region'].includes(riverView);
 if(!regional&&(sheet!==city||chapter))showWide3D();
 const [x,z]=(regional?regionPoint:cityPoint)(item.place.lon,item.place.lat);
 Object.assign(goal,{x,z,size:regional?12:135});schedule();item.button.click();
};
const riverButtons=riverPlaces.map(place=>{
 const button=document.createElement('button');button.type='button';button.className='river-town';
 const label=document.createElement('span');label.textContent=place.name;button.append(label);button.title=place.name;button.setAttribute('aria-label',place.name);button.hidden=true;
 button.onclick=()=>{
  townPicker.value=place.id;
  if(place.port){returnToPort();return}
  $('riverPlace').hidden=false;$('riverTitle').textContent=place.name;
  $('riverNote').textContent=place.note||'Ориентир на карте Нижнего Амура.';
  const routeNote=$('townRoute');
  const historicRoad=['chlya','mnogovershinny'].includes(place.id);
  if(historicRoad){
   routeNote.textContent='Дорога Чля — Многовершинный · 1967';
   routeNote.href=yearURL(1967,1016);
  }else if(place.id==='podgornoe'){
   routeNote.textContent='Зимой через Амур действует сезонная ледовая переправа';
   routeNote.href='https://todaykhv.ru/news/in-areas-of-the-province/89743/';
  }
  routeNote.hidden=!historicRoad&&place.id!=='podgornoe';
  const evidence=$('routeEvidence');evidence.replaceChildren();
  const shownSources=new Set();
  for(const route of historicalRoutes.filter(r=>r.towns.includes(place.id))){
   $('riverNote').textContent+=' '+route.note;
   if(route.kind==='ski'){
    const tour=document.createElement('a');tour.href='index.html#ski';tour.textContent='По льду к «Кингисеппу»';
    evidence.append(tour,document.createTextNode(' '))
   }
   const sources=[[route.label,route.source],...route.sheets.map(n=>['Лист N-54-'+n,'https://satmaps.info/map.php?s=100k&map=n-54-'+n])];
   for(const [label,url] of sources){
    if(shownSources.has(url))continue;
    shownSources.add(url);
    const link=document.createElement('a');link.textContent=label;link.href=url;link.target='_blank';link.rel='noopener';
    evidence.append(link,document.createTextNode(' '));
   }
  }
  $('riverLink').href='https://www.openstreetmap.org/?mlat='+place.lat+'&mlon='+place.lon+'#map=14/'+place.lat+'/'+place.lon;
  $('townSource').hidden=!place.source;
  if(place.source)$('townSource').href=place.source;
  const campLink=$('townCamp');
  campLink.hidden=!place.camp;
  if(place.camp)campLink.href='#'+place.camp;else campLink.removeAttribute('href');
  $('townStation').hidden=place.id!=='mnogovershinny';
  const partyLink=$('townParty');
  partyLink.hidden=!place.party;
  if(place.party)partyLink.href='#'+place.party;else partyLink.removeAttribute('href');
  const record=byId.get(place.place);
  $('riverVisit').hidden=!record;
  $('riverVisit').onclick=()=>{if(!record)return;if(record.year!=null)year=record.year;entry=record;overview=false;history.replaceState(null,'','#'+record.id);show()};
 };
 $('riverPins').append(button);return {place,button};
});
const priorityTowns=['mnogovershinny','lazarev','mago-port','chlya','krasnoe','samotsvety','city'];
const rank=id=>priorityTowns.includes(id)?priorityTowns.indexOf(id):priorityTowns.length;
const orderedRiverButtons=[...riverButtons].sort((a,b)=>rank(a.place.id)-rank(b.place.id));
function wideFraming(){
 const [x,z]=cityPoint(140.65,53.05);return {x,z,size:Math.max(4400,3300*stage.clientHeight/stage.clientWidth)};
}
function showWide3D(){
 stop();if(chapter)setChapter(false,false);
 riverView='wide';overview=false;yaw=-.16;pitch=.92;show(true);
 history.replaceState(null,'','#district-3d');schedule();
}
$('wide3d').onclick=showWide3D;
function returnToPort(){
 stop();riverView='';chapter=false;overview=false;year=1960;entry=port;yaw=-.51;pitch=.30;
 history.replaceState(null,'',location.pathname+location.search);show();
}
function openRiver(mode,writeHash=true){
 stop();if(chapter)setChapter(false,false);riverView=mode;overview=false;
 $('townPicker').value='';$('riverPlace').hidden=true;yaw=0;pitch=mode==='banks'?.98:1.42;
 if(writeHash)history.replaceState(null,'',mode==='banks'?'#amur':mode==='district'?'#district':'#lower-amur');
 show(true);
}
function syncRiverControls(){
 $('townPicker').hidden=false;
 $('riverToggle').textContent=riverView?'К порту':'Карта района';$('riverScale').hidden=!riverView;
 $('riverScale').textContent=riverView==='banks'?'Нижний Амур':'Оба берега';
 $('districtToggle').hidden=!riverView;$('districtSource').hidden=!riverView;
 $('districtToggle').textContent=riverView==='district'?'Нижний Амур':'Граница района';
 $('overview').hidden=$('centreToggle').hidden=Boolean(riverView);
 if(!riverView){
  $('riverPlace').hidden=true;
  if(['#amur','#lower-amur','#district'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search);
 }
}
$('riverToggle').onclick=()=>riverView?returnToPort():openRiver('district');
$('riverScale').onclick=()=>openRiver(riverView==='banks'?'region':'banks');
$('districtToggle').onclick=()=>openRiver(riverView==='district'?'region':'district');
$('riverClose').onclick=()=>{$('riverPlace').hidden=true};
const landuseHistory=createLanduseHistory(airfieldData);
const landuseLabels=[
 ['ВПП 11/29',140.6508,53.15425,landuseHistory.runway],['Кладбище',140.6624,53.1651,landuseHistory.cemetery],
 ['Огороды',140.6181,53.1778,landuseHistory.plots[0]],['Огороды',140.6837,53.1725,landuseHistory.plots[3]],
 ['Дачи 6 км',140.6163,53.1711,landuseHistory.plots[1]],['Огороды',140.6543,53.1682,landuseHistory.plots[2]]
].map(([label,lon,lat,site])=>{
 const el=document.createElement(site?'button':'span');el.textContent=label;el.hidden=true;
 if(site){el.type='button';el.setAttribute('aria-label',site.title+' · источники');el.onclick=()=>landuseHistory.open(site)}
 $('landuseLabels').append(el);
 return {el,xy:cityPoint(lon,lat)};
});
function positionRiverLabels(w,h){
 const regional=riverView==='region'||riverView==='district',accepted=[];
 const nearName=sheet===city&&!chapter&&(Boolean(riverView)||(centre.size>=14&&centre.size<120));
 const river=$('riverName');river.hidden=!nearName;
 if(nearName){
  const anchor=riverView?[51,108]:[-18,68],pt=screen(anchor[0],0,anchor[1]);
  river.hidden=pt[0]<32||pt[0]>w-32||pt[1]<40||pt[1]>h-24;
  if(!river.hidden){river.style.left=pt[0]+'px';river.style.top=pt[1]+'px'}
 }
 for(const {place,button} of orderedRiverButtons){
  button.hidden=true;
  if(chapter||(!regional&&sheet!==city)||(!riverView&&place.port&&centre.size<110))continue;

  const xy=(regional?regionPoint:cityPoint)(place.lon,place.lat),[x,y]=screen(xy[0],0,xy[1]);
  if(x<4||x>w-4||y<28||y>h-22)continue;
  button.hidden=false;
  button.classList.remove('town-dot');
  const labelBox=button.firstElementChild;const bw=labelBox.offsetWidth,bh=labelBox.offsetHeight;
  const positions=[[8,-bh-8],[8,-bh/2],[-bw-8,-bh/2],[8,-bh-5],[-bw-8,5],[8,5],[-bw-8,-bh-5]];
  const label=positions.map(([dx,dy])=>[x+dx,y+dy]).find(([l,t])=>
   l>=2&&l+bw<w-2&&t>=2&&t+bh<h-2&&!accepted.some(([a,b,c,d])=>l<a+c+2&&l+bw+2>a&&t<b+d+2&&t+bh+2>b));
  button.style.left=x+'px';button.style.top=y+'px';
  if(label){
   button.style.setProperty('--dx',(label[0]-x)+'px');button.style.setProperty('--dy',(label[1]-y)+'px');
   accepted.push([...label,bw,bh]);
  }else button.classList.add('town-dot');
 }
 for(const {el,xy} of landuseLabels){
  el.hidden=true;
  if(sheet!==city||chapter||centre.size>185)continue;
  const [x,y]=screen(xy[0],0,xy[1]);el.hidden=false;
  const bw=el.offsetWidth,bh=el.offsetHeight,left=x-bw/2,top=y-bh-4;
  if(left<3||left+bw>w-3||top<3||top+bh>h-3||accepted.some(([a,b,c,d])=>left<a+c+3&&left+bw+3>a&&top<b+d+3&&top+bh+3>b)){
   el.hidden=true;continue;
  }
  el.style.left=x+'px';el.style.top=(y-4)+'px';accepted.push([left,top,bw,bh]);
 }
}
$('allPlaces').onclick=()=>catalog.open('all');
$('housingPlaces').onclick=()=>catalog.open('housing');
$('healthPlaces').onclick=()=>catalog.open('health');
function fromHash(){
 if(['#airfield-landscape','#airfield-runway'].includes(location.hash)){
  openRiver('banks',false);yaw=.78;pitch=.88;schedule();
  if(location.hash==='#airfield-runway'&&!$('landuseHistory').open)landuseHistory.open(landuseHistory.runway);
  return;
 }
 if(location.hash==='#amur-floodplain'){
  openRiver('banks',false);yaw=1.48;pitch=.75;schedule();return;
 }
 if(location.hash==='#traffic-1984'){year=1984;entry=portEventForYear(year);openRiver('banks',false);return}
 if(location.hash==='#district-3d'){showWide3D();return}
 if(['#housing','#housing-update','#housing-248','#housing-unplaced'].includes(location.hash)){catalog.open(location.hash.slice(1));return}
 if(['#catalog','#new-places'].includes(location.hash)){catalog.open(location.hash==='#catalog'?'all':'new');return}
 if(location.hash==='#health'){catalog.open('health');return}
 if($('catalog').open)$('catalog').close();
 selectedRecord=null;
 if(['#amur','#lower-amur','#district'].includes(location.hash)){openRiver(location.hash==='#amur'?'banks':location.hash==='#district'?'district':'region',false);return}
 if(location.hash==='#centre'){setChapter(true,false);selectYear(1918);return}
 if(chapter)setChapter(false,false);
 if(location.hash==='#music-school'){selectYear(1953);openMusicHistory();return}
 const photoPlaces={'#ru12-photos':'ru12-1953','#red-boarding-photo':'red-boarding','#red-library-history':'red-library-1979'};
 const photoPlace=photoPlaces[location.hash];
 for(const archive of ['ru12Archive','redBoardingArchive','redLibraryArchive']){
  if($(archive).open&&archive!==byId.get(photoPlace)?.archive)$(archive).close();
 }
 const [place,position]=(photoPlace||location.hash.slice(1)).split('@'),[atYear,id]=(position||'').split('~');
 const target=byId.get(place);if(!target)return;
 stop();entry=target;year=target.id===outskirts.bird?1984:target===coal?1975:(target.year||(undatedRings.includes(target)?year:max));overview=false;
 if(Number(atYear)>=min&&Number(atYear)<=max&&(target.id===outskirts.bird||onDate(target,Number(atYear))))year=Number(atYear);
 selectedRecord=recordIndex.get(id)?.row.id;
 if(photoPlace&&!$(target.archive).open)openArchive();
}
$('redLibraryArchive').addEventListener('close',()=>{if(location.hash==='#red-library-history')history.replaceState(null,'','#red-library-1979')});
$('redBoardingArchive').addEventListener('close',()=>{if(location.hash==='#red-boarding-photo')history.replaceState(null,'','#red-boarding')});
$('ru12Archive').addEventListener('close',()=>{if(location.hash==='#ru12-photos')history.replaceState(null,'','#ru12-1953')});
$('landuseHistory').addEventListener('close',()=>{if(location.hash==='#airfield-runway')history.replaceState(null,'','#airfield-landscape')});
window.addEventListener('hashchange',()=>{if(location.hash!=='#airfield-runway'&&$('landuseHistory').open)$('landuseHistory').close();fromHash();if(location.hash==='#district-3d')return;show(['#amur','#amur-floodplain','#airfield-landscape','#airfield-runway','#lower-amur','#district','#traffic-1984'].includes(location.hash))});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
reduced.addEventListener('change',schedule);
new ResizeObserver(()=>{if(orbiting)framePlaybackMap();else if(overview||chapter||riverView)focus();schedule()}).observe(stage);
if(!location.hash||['#amur','#amur-floodplain','#airfield-landscape','#airfield-runway','#lower-amur','#district'].includes(location.hash)){year=1960;entry=port}
fromHash();if(location.hash!=='#district-3d')show(Boolean(riverView));Object.assign(centre,goal);
// Return from the panorama at the year or archive the visitor selected.
{
 const params=new URLSearchParams(location.search);
 const requestedYear=Number(params.get('year'));
 if(!location.hash&&requestedYear>=min&&requestedYear<=max)selectYear(requestedYear);
 if(params.get('archive')==='1'&&entry?.archive&&!$(entry.archive).open)openArchive();
}
