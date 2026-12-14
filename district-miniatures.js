// The local board uses 27 metres per unit. Regional cartography uses kilometres.
function makeDistrictLandscape(T,scene,cityPoint,renderer){
 const units=1000/27,origin=cityPoint(140.47,53);
 const [l,t,r,b]=amurDistrict.bounds;
 const bounds=[origin[0]+l*units,origin[1]+t*units,origin[0]+r*units,origin[1]+b*units];
 const atlas=document.createElement('canvas');atlas.width=2048;atlas.height=2048;
 const ctx=atlas.getContext('2d');
 ctx.setTransform(atlas.width/(r-l),0,0,atlas.height/(b-t),-l*atlas.width/(r-l),-t*atlas.height/(b-t));
 // At district scale print the canopy into the map once instead of placing
 // thousands of additional meshes under the settlement miniatures.
 const tile=document.createElement('canvas');tile.width=tile.height=96;
 const ink=tile.getContext('2d');ink.fillStyle='#9eaf89';ink.fillRect(0,0,96,96);
 for(let i=0;i<64;i++){
  const row=Math.floor(i/8),col=i%8;
  const x=4+12*col+(row%2)*5+Math.sin(i*3),z=9+12*row+Math.cos(i*5),h=6+i%3;
  ink.fillStyle=['#7e9079','#84977f','#94a28a'][i%3];
  ink.beginPath();ink.moveTo(x,z-h);ink.lineTo(x+h*.35,z);ink.lineTo(x-h*.35,z);ink.fill();
 }
 const forest=ctx.createPattern(tile,'repeat');forest.setTransform(new DOMMatrix().scale(.15));
 paintRiverMap(ctx,amurDistrict,{paper:'#e8d8b8',water:'#667f85',wood:forest});
 const root=new T.Group();scene.add(root);
 const tex=new T.CanvasTexture(atlas);tex.colorSpace=T.SRGBColorSpace;
 const ground=new T.Mesh(new T.PlaneGeometry(bounds[2]-bounds[0],bounds[3]-bounds[1]),new T.MeshBasicMaterial({map:tex}));
 ground.rotation.x=-Math.PI/2;ground.position.set((bounds[0]+bounds[2])/2,-2,(bounds[1]+bounds[3])/2);root.add(ground);
 const vertices=[[-1,0,-.7],[1,0,-.7],[1,0,.7],[-1,0,.7],[-1,1,-.7],[1,1,-.7],[1,1,.7],[-1,1,.7],[-1,1.65,0],[1,1.65,0]];
 const faces=[[0,1,5,4],[1,2,6,9,5],[2,3,7,6],[3,0,4,8,7],[4,5,9,8],[8,9,6,7]];
 const colors=['#c5ad86','#cbb893','#e2cda8','#d4bd96','#806447','#aa8965'];
 const geom=new T.BufferGeometry(),pos=[],col=[];
 for(let i=0;i<faces.length;i++){
  const f=faces[i],color=new T.Color(colors[i]);
  for(let j=1;j<f.length-1;j++)for(const ix of [f[0],f[j],f[j+1]]){pos.push(...vertices[ix]);col.push(color.r,color.g,color.b)}
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const offsets=[[-2,-1],[1.7,-1.7],[0,1.2]],towns=riverPlaces.filter(p=>!p.port&&!p.localOnly).map(p=>cityPoint(p.lon,p.lat));
 const houses=new T.InstancedMesh(geom,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),towns.length*offsets.length);
 houses.frustumCulled=false;root.add(houses);
 const dummy=new T.Object3D();let scale=0;
 function update(active,pixel){
  root.visible=active;if(!active)return;
  const next=Math.max(1.4,pixel*4.5);
  if(next===scale)return;scale=next;
  if(renderer){let i=0;for(const [x,z] of towns)for(const [dx,dz] of offsets){
   dummy.position.set(x+dx*scale,.06,z+dz*scale);dummy.scale.setScalar(scale);dummy.updateMatrix();houses.setMatrixAt(i++,dummy.matrix);
  }houses.instanceMatrix.needsUpdate=true}
 }
 function background(c,screen){
  const A=screen(bounds[0],-2,bounds[1]),B=screen(bounds[2],-2,bounds[1]),D=screen(bounds[0],-2,bounds[3]);
  c.save();c.setTransform((B[0]-A[0])/atlas.width,(B[1]-A[1])/atlas.width,(D[0]-A[0])/atlas.height,(D[1]-A[1])/atlas.height,...A);c.drawImage(atlas,0,0);c.restore();
 }
 function villages(c,screen){
  const polys=[];
  for(const [x,z] of towns){
   const [px,py]=screen(x,0,z);if(px< -30||py< -30||px>c.canvas.width+30||py>c.canvas.height+30)continue;
   for(const [dx,dz] of offsets){
    const points=vertices.map(([vx,vy,vz])=>screen(x+(dx+vx)*scale,.06+vy*scale,z+(dz+vz)*scale));
    faces.forEach((face,i)=>{const pts=face.map(k=>points[k]);polys.push({pts,color:colors[i],depth:face.reduce((v,k)=>v+screen(x+(dx+vertices[k][0])*scale,0,z+(dz+vertices[k][2])*scale)[1],0)/face.length,roof:i>=4})});
   }
  }
  polys.sort((a,b)=>a.depth-b.depth||Number(a.roof)-Number(b.roof));for(const {pts,color} of polys){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
 }
 return {bounds,update,background,villages};
}
