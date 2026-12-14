/* Scenic port vignette. Dimensions are illustrative and use the city sheet's units. */
function makePortMiniature(T, pier) {
 const port = new T.Group();
 port.position.set(pier[0], .025, pier[1]);
 port.rotation.y = -.4;
 port.scale.set(1.37,1.52,1.37);
 const batches = new Map();
 function add(color, geometry, x=0, y=0, z=0, angle=0) {
  geometry.rotateY(angle);
  geometry.translate(x,y,z);
  if (!batches.has(color)) batches.set(color,[]);
  const flat=geometry.index ? geometry.toNonIndexed() : geometry;
  batches.get(color).push(...flat.attributes.position.array);
  flat.dispose();
  if (flat!==geometry) geometry.dispose();
 }
 function box(color,x,y,z,w,h,d) { add(color,new T.BoxGeometry(w,h,d),x,y,z); }
 function rod(color,a,b,r) {
  const from=new T.Vector3(...a),to=new T.Vector3(...b),delta=to.clone().sub(from);
  const geo=new T.CylinderGeometry(r,r,delta.length(),5);
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()));
  const middle=from.lerp(to,.5);
  add(color,geo,middle.x,middle.y,middle.z);
 }
 function shed(x,z,w,d,h,roofColor,bays) {
  const pitch=d*.25, side=z+d*.51;
  box('#c1ac89',x,h/2,z,w,h,d);
  const outline=new T.Shape();
  outline.moveTo(-d*.57,-.04);outline.lineTo(0,pitch);outline.lineTo(d*.57,-.04);outline.closePath();
  const roof=new T.ExtrudeGeometry(outline,{depth:w+.13,bevelEnabled:false});
  roof.translate(0,0,-(w+.13)/2);
  add(roofColor,roof,x,h,z,Math.PI/2);
  box('#998a72',x,.08,side+.07,w+.08,.14,.23);
  for(let bay=0;bay<bays;bay++){
   const center=x+w*((bay+.5)/bays-.5);
   box('#756b59',center,h*.5+.04,side,.37,h*.74,.035);
   box('#aa997d',center,h*.5+.04,side+.02,.027,h*.74,.02);
   box('#897e68',center+w/bays*.31,h*.68,side,.16,h*.24,.035);
  }
 }
 function deck(x,z,w,d) {
  box('#a9987a',x,.13,z,w,.16,d);
  for(let i=-w/2+.12;i<w/2;i+=.3) {
   for(const side of [-1,1]) box('#756b59',x+i,.09,z+side*d*.46,.055,.18,.07);
   box('#cebd9c',x+i,.217,z,.018,.012,d);
  }
 }
 function crane(x,z,orientation) {
  function pt(a,b,c){return [x+orientation*a,b,z+c]}
  const steel='#685e4a';
  for(const s of [-1,1])for(const t of [-1,1]){
   rod(steel,pt(s*.43,.18,t*.32),pt(s*.19,1.18,t*.18),.065);
  }
  box('#897b62',x,1.18,z,.74,.15,.55);
  box('#b3a68e',x-orientation*.13,1.45,z,.65,.42,.49);
  box('#635f52',x+orientation*.10,1.50,z+.25,.13,.14,.02);
  // A pair of tapering lattice faces keeps the boom readable in silhouette.
  function boom(step,upper,side){
   return pt(.06+1.53*step-(upper ? .14 : 0)*(1-step),
    1.53+1.48*step+(upper ? .25 : 0)*(1-step),side*(.14-.09*step));
  }
  for(const side of [-1,1]){
   for(const upper of [false,true])rod(steel,boom(0,upper,side),boom(1,upper,side),.032);
   for(let i=0;i<4;i++)rod(steel,boom(i/4,i%2===0,side),boom((i+1)/4,i%2!==0,side),.018);
  }
  const pulley=pt(-.23,2.24,0),tip=boom(1,false,0);
  rod(steel,pt(-.37,1.6,0),pulley,.034);
  rod(steel,pulley,tip,.017);
  rod(steel,tip,pt(1.59,1.34,0),.014);
  box('#716856',x+orientation*1.59,1.32,z,.10,.10,.10);
 }
 function ship(x,z,length) {
  const scale=length/4.5;
  const sections=[[-2.25,.04],[-1.85,.34],[-1.32,.42],[1.27,.42],[1.85,.29],[2.25,.02]];
  const shape=new T.Shape();
  sections.forEach(([u,v],i)=>i?shape.lineTo(u*scale,v*scale):shape.moveTo(u*scale,v*scale));
  for(const [u,v] of sections.slice().reverse())shape.lineTo(u*scale,-v*scale);
  shape.closePath();
  const hull=new T.ExtrudeGeometry(shape,{depth:.23*scale,bevelEnabled:true,bevelSegments:1,bevelSize:.038*scale,bevelThickness:.045*scale});
  hull.rotateX(-Math.PI/2);
  add('#716e5f',hull,x,.075*scale,z);
  for(let i=1;i<sections.length;i++){
   const [u0,v0]=sections[i-1],[u1,v1]=sections[i];
   for(const side of [-1,1]){
    const edge=(u,v,h)=>[x+u*scale,h*scale,z+side*(v+.028)*scale];
    rod('#514f48',edge(u0,v0,.115),edge(u1,v1,.115),.022*scale);
    rod('#e0d1b3',edge(u0,v0,.294),edge(u1,v1,.294),.020*scale);
   }
  }
  const top=new T.ShapeGeometry(shape);top.rotateX(-Math.PI/2);
  add('#d5c6a9',top,x,.368*scale,z);
  const pt=(u,v,w)=>[x+u*scale,v*scale,z+w*scale];
  const cabin=(color,u,v,w,l,h,d)=>box(color,...pt(u,v,w),l*scale,h*scale,d*scale);
  cabin('#d8cbb1',-.52,.51,0,1.02,.29,.57);
  cabin('#eee0c7',-.52,.68,0,1.12,.06,.66);
  cabin('#c5b598',-.35,.77,0,.49,.17,.42);
  cabin('#716c5c',-.67,.88,0,.13,.37,.14);
  for(let u=-.91;u<-.14;u+=.16)for(const side of [-1,1])cabin('#665f52',u,.53,side*.29,.09,.105,.01);
  for(const u of [-1.51,1.22]){
   rod('#8c8069',pt(u,.34,0),pt(u,1.63,0),.025*scale);
   rod('#7f7663',pt(u,1.5,0),pt(u>0?2.12:-2.06,.36,0),.009*scale);
   rod('#85785f',pt(u,1.27,0),pt(u*.38,.44,0),.01*scale);
  }
  for(const u of [.39,.87])cabin('#ad9b7c',u,.395,0,.34,.075,.49);
 }
 deck(.05,-.28,2.1,.66);
 deck(-2.95,-1.95,.58,2.1);
 shed(.15,-3.45,4.1,.95,.55,'#d6c6a9',4);
 shed(4.55,-4.18,3.2,1.03,.61,'#c6b79c',3);
 shed(-7.23,-5.75,2.47,.85,.48,'#dbceb5',2);
 crane(.55,-.51,1);
 crane(-7.15,-3.89,-1);
 ship(-.1,.78,3.95);
 ship(-7.15,-2.62,2.9);
 for(let i=0;i<7;i++)box('#b6a180',1.8+(i%4)*.26,.15,-2.43+Math.floor(i/4)*.27,.22,.28,.24);
 for(const [color,positions] of batches){
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.computeVertexNormals();
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:1}));
  mesh.castShadow=mesh.receiveShadow=true;
  port.add(mesh);
 }
 return port;
}
