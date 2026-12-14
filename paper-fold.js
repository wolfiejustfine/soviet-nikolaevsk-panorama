// Each panel rotates about its paper crease. The same vertices feed both renderers.
const foldingMaterials=new WeakMap();
function foldingStock(material){
 if(!foldingMaterials.has(material)){
  const copy=material.clone();copy.side=T.DoubleSide;foldingMaterials.set(material,copy);
 }
 return foldingMaterials.get(material);
}
const constructionDuration=2750;
// Shared stock for temporary foundation courses, uprights and top rails.
const constructionBeam=new THREE.BoxGeometry(1,1,1);
const constructionInks=['#aa9580','#ac8965','#d6ba8d'].map(color=>new THREE.MeshStandardMaterial({color,roughness:1}));
function makeConstructionFrame(model){
 const {width,depth,h,g,e}=model,beams=[];
 const gauge=Math.min(.09,Math.min(width,depth,h)*.15);
 const x=Math.max(gauge,(width-gauge*2)/2),z=Math.max(gauge,(depth-gauge*2)/2);
 const sill=Math.min(h*.10,gauge*.9),top=h-sill;
 function beam(a,b,thickness,ink,begin,end){
  const from=new T.Vector3(...a),direction=new T.Vector3(...b).sub(from),length=direction.length();
  direction.normalize();
  const mesh=new T.Mesh(constructionBeam,constructionInks[ink]);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction);
  mesh.userData.id=e.id;mesh.userData.construction=true;
  mesh.castShadow=mesh.receiveShadow=true;mesh.visible=false;
  g.add(mesh);beams.push({mesh,from,direction,length,thickness,begin,end});
 }
 const corners=[[-x,-z],[x,-z],[x,z],[-x,z]];
 corners.forEach(([u,v],i)=>{
  const [nextU,nextV]=corners[(i+1)%4];
  beam([u,sill/2,v],[nextU,sill/2,nextV],sill,0,i*.035,.105+i*.035);
  beam([u,sill,v],[u,top,v],gauge,1,.17+i*.016,.32+i*.016);
  beam([u,top,v],[nextU,top,nextV],gauge,2,.33+i*.016,.42+i*.016);
 });
 // An extra bay gives the long sheds and apartment blocks a legible silhouette.
 if(width>depth*1.6){
  for(const v of [-z,z])beam([0,sill,v],[0,top,v],gauge,1,.23,.37);
  beam([0,top,-z],[0,top,z],gauge,2,.39,.47);
 }
 return beams;
}
function poseConstruction(beams,stage){
 for(const {mesh,from,direction,length,thickness,begin,end} of beams){
  const extent=length*foldProgress(stage,begin,end);
  mesh.visible=extent>.0001&&stage<.87;
  if(!mesh.visible)continue;
  mesh.scale.set(thickness,extent,thickness);
  mesh.position.copy(from).addScaledVector(direction,extent/2);
 }
}
function startHouseFold(model,start){
 finishHouseFold(model);
 const {g,cap,e}=model,body=g.children[0],stock=body.material;
 const panels=[];
 function panel(material,triangle=false){
  const geom=new T.BufferGeometry(),n=triangle?3:6;
  geom.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(3*n),3));
  geom.setAttribute('uv',new T.Float32BufferAttribute(triangle?[.5,1,0,0,1,0]:[0,1,1,1,0,.5,1,.5,0,0,1,0],2));
  geom.setIndex(triangle?[0,1,2]:[0,2,1,1,2,3,2,4,3,3,4,5]);
  const mesh=new T.Mesh(geom,foldingStock(material));
  mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.userData.id=e.id;mesh.userData.foldPanel=true;g.add(mesh);panels.push(mesh);
 }
 const sides=[4,5,0,1];
 for(const side of sides)panel(Array.isArray(stock)?stock[side]:stock);
 if(!e.unfinished){panel(cap.material);panel(cap.material);panel(cap.material,true);panel(cap.material,true)}
 for(const mesh of g.children)mesh.visible=!!mesh.userData.foldPanel;
 model.fold={panels,start,beams:makeConstructionFrame(model)};
}
function finishHouseFold(model){
 if(!model.fold)return;
 for(const {mesh} of model.fold.beams)model.g.remove(mesh);
 for(const mesh of model.fold.panels){model.g.remove(mesh);mesh.geometry.dispose()}
 for(const mesh of model.g.children)mesh.visible=true;
 model.fold=null;
}
// A stiff card bends slightly between its crease and its free edge.
// The two half-strips keep their individual lengths even at maximum flex.
function foldProgress(phase,begin,end){
 const t=Math.max(0,Math.min(1,(phase-begin)/(end-begin)));
 return t*t*(3-2*t);
}
function poseHouseFold(model,now){
 const {fold,h,width,depth,cap}=model,stage=(now-fold.start)/constructionDuration;
 if(stage>=1){finishHouseFold(model);return false}
 poseConstruction(fold.beams,stage);
 const phase=(stage-.44)/.56;
 for(const panel of fold.panels)panel.visible=phase>=0;
 if(phase<0)return true;
 function write(i,vertices){
  const geo=fold.panels[i].geometry,pos=geo.attributes.position;
  vertices.forEach((v,j)=>pos.setXYZ(j,...v));pos.needsUpdate=true;geo.computeVertexNormals();
 }
 const {x,z,ridge}=cap.userData.slope;
 const starts=[0,.13,.075,.19],wallTops=[];
 for(let i=0;i<4;i++){
  const front=i<2,sign=i%2===0?1:-1,start=starts[i];
  const progress=foldProgress(phase,start,start+.38);
  const lag=foldProgress(phase,start+.055,start+.435);
  const angle=progress*Math.PI/2;
  const tipAngle=angle-(progress-lag)*.92;
  const strip=h*.5*foldProgress(phase,-.012+start*.35,.105+start*.35);
  const midOut=strip*Math.cos(angle),midY=strip*Math.sin(angle);
  const out=midOut+strip*Math.cos(tipAngle),y=midY+strip*Math.sin(tipAngle);
  const edge=(u,v)=>front?
   [[-sign*width/2,v,sign*(depth/2+u)],[sign*width/2,v,sign*(depth/2+u)]]:
   [[sign*(width/2+u),v,sign*depth/2],[sign*(width/2+u),v,-sign*depth/2]];
  write(i,[...edge(out,y),...edge(midOut,midY),...edge(0,0)]);
  wallTops.push({out,y});
 }
 if(model.e.unfinished)return true;
 const slopeLength=Math.hypot(z,ridge),closedAngle=Math.PI-Math.atan2(ridge,z);
 for(let i=0;i<2;i++){
  const side=i===0?1:-1,{out,y}=wallTops[i];
  const delay=i*.065;
  const turn=foldProgress(phase,.37+delay,.78+delay);
  const lag=foldProgress(phase,.415+delay,.825+delay);
  // After first contact the free edge lifts once and settles onto the gable.
  const settle=foldProgress(phase,.825+delay,.93+delay);
  const recoil=.075*Math.sin(Math.PI*settle)**2;
  const inner=closedAngle*turn-recoil*.5,outer=inner-(turn-lag)*1.12-recoil*.5;
  const eave=z+out,half=slopeLength*.5*foldProgress(phase,.17+delay,.37+delay);
  fold.panels[i+4].visible=half>.0001;
  fold.panels[i+6].visible=phase>.49+delay;
  const middle=eave+half*Math.cos(inner),midY=y+half*Math.sin(inner);
  const tip=middle+half*Math.cos(outer),tipY=midY+half*Math.sin(outer);
  const row=(v,height)=>[[-x,height,side*v],[x,height,side*v]];
  write(i+4,[...row(tip,tipY),...row(middle,midY),...row(eave,y)]);
  const end=wallTops[i+2],gable=foldProgress(phase,.49+delay,.74+delay);
  write(i+6,[[side*(x+end.out),end.y+ridge*gable,0],[side*(x+end.out),end.y,-z],[side*(x+end.out),end.y,z]]);
 }
 return true;
}
function drawFoldPanel(faces,mesh,camera){
 const pos=mesh.geometry.attributes.position,world=[];
 for(let i=0;i<pos.count;i++)world.push(new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld));
 const pts=world.map(v=>v.clone().project(camera));
 if(pts.length===3){
  faces.push({pts,color:'#baa383',depth:pts.reduce((a,v)=>a+v.z,0)});return;
 }
 for(let band=0;band<2;band++){
  const off=band*2,quad=pts.slice(off,off+4),tile=mesh.material.map?.image;
  const normal=world[off+1].clone().sub(world[off]).cross(world[off+2].clone().sub(world[off])).normalize();
  const light=Math.abs(normal.dot(foldLight)),shade=.05+.22*(1-light);
  const depth=quad.reduce((a,v)=>a+v.z,0)*.75;
  if(tile)faces.push({tile,pts:quad,depth,shade,band});
  else faces.push({pts:[quad[0],quad[1],quad[3],quad[2]],color:mesh.material.color.clone().multiplyScalar(1-shade).getStyle(),depth});
 }
}
const foldLight=new THREE.Vector3(-.6,.8,.15).normalize();
