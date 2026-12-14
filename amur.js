/* All local anchors share the city projection. The regional sheet uses kilometres. */
const lowerAmurSheet = {
 name:'Нижний Амур', w:86.84,d:95.7352, land:[],roads:[],piers:[],footprints:[]
};
const districtSheet={...lowerAmurSheet,name:'Николаевский район',w:amurDistrict.bounds[2]-amurDistrict.bounds[0],d:amurDistrict.bounds[3]-amurDistrict.bounds[1]};
// A single map-space wash follows the mapped woodland and the small planted groves
// across flat ground and every raised paper contour.
// Render the same georeferenced floodplain ink on both sides of the local sheet edge.
function makeFloodplainInk(){
 const rings=Object.values(floodplainCover).flat().map(p=>p[0]);
 let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
 for(const ring of rings)for(const [x,z] of ring){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,z);b=Math.max(b,z)}
 const tile=document.createElement('canvas'),scale=2;
 tile.width=Math.ceil((r-l)*scale);tile.height=Math.ceil((b-t)*scale);
 const ctx=tile.getContext('2d');ctx.setTransform(scale,0,0,scale,-l*scale,-t*scale);
 function draw(polys,ink){
  ctx.fillStyle=ink;
  for(const polygon of polys){
   ctx.beginPath();
   for(const ring of polygon){ring.forEach(([x,z],i)=>i?ctx.lineTo(x,z):ctx.moveTo(x,z));ctx.closePath()}
   ctx.fill('evenodd');
  }
 }
 draw(floodplainCover.marsh,'rgba(143,159,115,.58)');
 ctx.globalCompositeOperation='source-atop';
 ctx.strokeStyle='#7d926a';ctx.lineWidth=.55;ctx.beginPath();
 for(let row=0,z=t;z<b;z+=4.5,row++)for(let x=l;x<r;x+=6.4){
  const u=x+(row%2)*3+Math.sin(z+x),v=z+Math.cos(.8*x-z);
  ctx.moveTo(u-.7,v-.7);ctx.lineTo(u,v);ctx.lineTo(u+.5,v-1.1);
 }
 ctx.stroke();ctx.globalCompositeOperation='source-over';draw(floodplainCover.wood,'#77966c');
 return (c)=>c.drawImage(tile,l,t,tile.width/scale,tile.height/scale);
}
const drawFloodplainInk=makeFloodplainInk();
function makeForestFloor(T,near){
 const [west,north,east,south]=near.bounds;
 const mask=document.createElement('canvas');
 mask.width=2048;mask.height=Math.round(mask.width*(south-north)/(east-west));
 const c=mask.getContext('2d');
 c.setTransform(mask.width/(east-west),0,0,mask.height/(south-north),
  -west*mask.width/(east-west),-north*mask.height/(south-north));
 drawFloodplainInk(c);
 c.fillStyle='#77966c';
 for(const polygon of [...near.wood,...airfieldData.wood]){
  c.beginPath();
  for(const ring of polygon){
   ring.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.closePath();
  }
  c.fill('evenodd');
 }
 for(let i=0;i<plantingCount;i++){
  const [x,z,,h]=woodland[i];
  c.beginPath();c.ellipse(x,z,h*1.35,h,i*2.4,0,2*Math.PI);c.fill();
 }
 const patterns=new WeakMap();
 function pattern(context){
  if(!patterns.has(context)){
   const ink=context.createPattern(mask,'no-repeat');
   ink.setTransform(new DOMMatrix().translate(west,north).scale((east-west)/mask.width,(south-north)/mask.height));
   patterns.set(context,ink);
  }
  return patterns.get(context);
 }
 const texture=new T.CanvasTexture(mask);
 const landuse=makeAirfieldInk(T);
 function tint(material){
  material.onBeforeCompile=shader=>{
   shader.uniforms.landuseMap={value:landuse.texture};
   shader.uniforms.landuseBounds={value:landuse.bounds};
   shader.uniforms.forestMask={value:texture};
   shader.uniforms.forestBounds={value:new T.Vector4(west,south,east-west,south-north)};
   shader.vertexShader='varying vec2 landuseUV;\nuniform vec4 landuseBounds;\nvarying vec2 forestUV;\nuniform vec4 forestBounds;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>','#include <begin_vertex>\nlanduseUV=(position.xy+vec2(-landuseBounds.x,landuseBounds.y))/landuseBounds.zw;\nforestUV=(vec2(position.x,position.y)+vec2(-forestBounds.x,forestBounds.y))/forestBounds.zw;');
   shader.fragmentShader='varying vec2 landuseUV;\nuniform sampler2D landuseMap;\nvarying vec2 forestUV;\nuniform sampler2D forestMask;\n'+shader.fragmentShader.replace(
    '#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb *= mix(vec3(1.0),vec3(0.42,0.67,0.36),texture2D(forestMask,forestUV).a*clamp((1.0-texture2D(forestMask,forestUV).r)*1.88,0.0,1.0));\nvec4 landuseColor=texture2D(landuseMap,landuseUV);\ndiffuseColor.rgb=mix(diffuseColor.rgb,landuseColor.rgb,landuseColor.a);');
  };
  return material;
 }
 return {pattern,tint,landuse};
}
function makeRiverBase(T, scene, rerender, forestFloor) {
 const {near}=amurGeography,group=new T.Group();
 const tile=(file,scale)=>{
  const t=new T.TextureLoader().load(file+'.webp',rerender);
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/scale,1/scale);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
 };
 const shape=rings=>{
  const [outside,...inside]=rings;
  const path=r=>r.map(([x,z])=>new T.Vector2(x,-z));
  const s=new T.Shape(path(outside));s.holes=inside.map(r=>new T.Path(path(r)));return s;
 };
 const paper=tile('rag-paper',6.3),blue=tile('amur-water',84);
 const [l,t,r,b]=near.bounds;
 const waterGeometry=new T.PlaneGeometry(r-l,b-t);
 const uv=waterGeometry.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,l+uv.getX(i)*(r-l),-b+uv.getY(i)*(b-t));
 const water=new T.Mesh(waterGeometry,new T.MeshBasicMaterial({map:blue}));
 water.rotation.x=-Math.PI/2;water.position.set((l+r)/2,-.54,(t+b)/2);group.add(water);
 const shadeMap=new T.TextureLoader().load('amur-bank-shading.webp',rerender);
 shadeMap.colorSpace=T.SRGBColorSpace;
 const bankShadow=new T.Mesh(new T.PlaneGeometry(r-l,b-t),new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false}));
 bankShadow.rotation.copy(water.rotation);bankShadow.position.copy(water.position);bankShadow.position.y+=.012;
 group.add(bankShadow);
 const banks=near.land.map(shape);
 const sides=new T.Mesh(new T.ExtrudeGeometry(banks,{depth:.47,bevelEnabled:false}),new T.MeshBasicMaterial({color:0xb8a789}));
 sides.rotation.x=-Math.PI/2;sides.position.y=-.51;group.add(sides);
 const land=new T.Mesh(new T.ShapeGeometry(banks),forestFloor.tint(new T.MeshBasicMaterial({map:paper})));
 land.rotation.x=-Math.PI/2;land.position.y=-.032;group.add(land);
 const edges=[];
 for(const rings of near.land)for(const ring of rings)for(let i=0;i<ring.length;i++){
  const a=ring[i],q=ring[(i+1)%ring.length];edges.push(a[0],-.15,a[1],q[0],-.15,q[1]);
 }
 const lines=new T.BufferGeometry();lines.setAttribute('position',new T.Float32BufferAttribute(edges,3));
 group.add(new T.LineSegments(lines,new T.LineBasicMaterial({color:0x9b896f})));
 scene.add(group);return group;
}
function paintRiverMap(c,geography,material) {
 const [l,t,r,b]=geography.bounds;
 c.fillStyle=material.water;c.fillRect(l,t,r-l,b-t);
 if(material.shore)c.drawImage(material.shore,l,t,r-l,b-t);
 const regional=geography===amurDistrict||geography===amurGeography.far;
 const floodplainClip=regional?new Path2D():null;
 for(const [key,fill] of [['land',material.paper],['wood',material.wood]]){
  if(!fill)continue;
  c.fillStyle=fill;
  for(const polygon of geography[key]){
   c.beginPath();
   for(const ring of polygon){ring.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.closePath()}
   c.fill('evenodd');
   if(key==='land'&&regional){
    for(const ring of polygon){ring.forEach(([x,z],i)=>i?floodplainClip.lineTo(x,z):floodplainClip.moveTo(x,z));floodplainClip.closePath()}
   }
   if(key==='land'&&material.forestFloor){
    c.save();c.fillStyle=material.forestFloor.pattern(c);c.globalAlpha=.66;c.fill('evenodd');c.globalAlpha=1;c.fillStyle=material.forestFloor.landuse.pattern(c);c.fill('evenodd');c.restore();
   }
   if(key==='land'){c.strokeStyle='#a79679';c.lineWidth=(r-l)*.00048;c.stroke()}
  }
 }
 if(regional){
  c.save();c.clip(floodplainClip,'evenodd');
  const [ox,oz]=regionPoint(140.727,53.1435);
  c.translate(ox,oz);c.scale(.027,.027);drawFloodplainInk(c);c.restore();
 }
}
