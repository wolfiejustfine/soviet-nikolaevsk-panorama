/* Folded silhouettes for undated footprints on the cartographic base. */
function makeBackgroundBuildings(T, sheet, knownPlaces) {
 const positions=[],colors=[],footprints=sheet.footprints||[];
 function face(points,color) {
  const tint=new T.Color(color);
  for(let i=1;i<points.length-1;i++){
   for(const p of [points[0],points[i],points[i+1]]){positions.push(...p);colors.push(tint.r,tint.g,tint.b);}
  }
 }
 const l=-.5,r=.5,f=.5,b=-.5,e=.55;
 face([[l,0,f],[r,0,f],[r,e,f],[l,e,f]],'#a99b84');
 face([[r,0,b],[l,0,b],[l,e,b],[r,e,b]],'#b7a990');
 face([[r,0,f],[r,0,b],[r,e,b],[r,1,0],[r,e,f]],'#b4a58c');
 face([[l,0,b],[l,0,f],[l,e,f],[l,1,0],[l,e,b]],'#bbad95');
 face([[l,e,f],[r,e,f],[r,1,0],[l,1,0]],'#c5b69d');
 face([[r,e,b],[l,e,b],[l,1,0],[r,1,0]],'#d4c6ad');
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
 const silhouettes=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}),footprints.length);
 const transform=new T.Object3D();
 // Some chronicle outlines are independent surveys of the same physical footprint.
 // Compare centroids locally as well as exact rings so the two symbols never stack.
 const exact=new Set(),nearby=new Map();
 function center(p){
  const ring=p.length>1&&p[0][0]===p.at(-1)[0]&&p[0][1]===p.at(-1)[1]?p.slice(0,-1):p;
  return ring.reduce(([x,z],v)=>[x+v[0]/ring.length,z+v[1]/ring.length],[0,0]);
 }
 for(const place of knownPlaces){
  exact.add(JSON.stringify(place.p));
  const [x,z]=center(place.p);
  const k=Math.floor(x)+','+Math.floor(z);
  if(!nearby.has(k))nearby.set(k,[]);
  nearby.get(k).push([x,z]);
 }
 let count=0;
 for(const p of footprints){
  if(p.length<3||exact.has(JSON.stringify(p)))continue;
  const [x,z]=center(p);
  let duplicate=false;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
   const bucket=nearby.get((Math.floor(x)+a)+','+(Math.floor(z)+b));
   if(bucket?.some(([u,v])=>Math.hypot(u-x,v-z)<.15))duplicate=true;
  }
  if(duplicate)continue;
  let length=0,angle=0;
  for(let i=0;i<p.length;i++){
   const q=p[(i+1)%p.length],dx=q[0]-p[i][0],dz=q[1]-p[i][1],d=Math.hypot(dx,dz);
   if(d>length){length=d;angle=Math.atan2(dz,dx);}
  }
  if(length<.07)continue;
  const depths=p.map(([px,pz])=>-(px-x)*Math.sin(angle)+(pz-z)*Math.cos(angle));
  const width=Math.max(...depths)-Math.min(...depths);
  transform.position.set(x,.018,z);
  transform.rotation.y=-angle;
  transform.scale.set(Math.min(.86,length*.77),Math.min(.24,.065+width*.22),Math.min(.46,width*.74));
  transform.updateMatrix();silhouettes.setMatrixAt(count++,transform.matrix);
 }
 silhouettes.count=count;
 silhouettes.receiveShadow=true;
 return silhouettes;
}
