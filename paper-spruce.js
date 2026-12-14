/* Each whorl is folded along alternating ridges and valleys. Use the same
   triangles for the WebGL mesh and the small Canvas2D tree impressions. */
const spruceInks=['#566b60','#64776b','#465f55','#758478'];
function cutSpruce(T,simple=false){
 const position=[],color=[];
 function facet(a,b,c,tint){position.push(...a,...b,...c);for(let n=0;n<3;n++)color.push(tint,tint,tint)}
 const sides=simple?8:12;
 const whorls=simple?[[.12,.84,.40],[.48,1.14,.30],[.84,1.46,.19]]:[[.12,.71,.40],[.36,.91,.34],[.58,1.08,.27],[.78,1.25,.20],[.98,1.46,.13]];
 for(const [tier,[bottom,tip,radius]] of whorls.entries()){
  const rim=[];
  for(let i=0;i<sides;i++){
   const angle=i*Math.PI*2/sides+tier*.43,outer=i%2===0;
   const reach=radius*(outer?1:.48)*(1+.065*Math.sin(i*8+tier*2));
   rim.push([Math.cos(angle)*reach,bottom+(outer?.01:.13),Math.sin(angle)*reach]);
  }
  for(let i=0;i<sides;i++){
   const a=rim[i],b=rim[(i+1)%sides];
   facet([.015*tier/4,tip,-.01],b,a,i%2?.83:1);
   if(!simple)facet([0,bottom+.03,0],a,b,.59);
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(position,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(color,3));geo.computeVertexNormals();
 return geo;
}
function makeSpruceStamps(T){
 const geometry=cutSpruce(T),pos=geometry.attributes.position,tints=geometry.attributes.color;
 let frame='';const cache=new Map();
 return (yaw,pitch,variant,ink)=>{
  const heading=Math.round(yaw*8/Math.PI),tilt=Math.round(pitch*10);
  if(frame!==heading+','+tilt){frame=heading+','+tilt;cache.clear()}
  const key=variant+':'+ink;if(cache.has(key))return cache.get(key);
  const a=heading*Math.PI/8,ph=tilt*.1,angle=variant*1.57;
  const stamp=document.createElement('canvas');stamp.width=64;stamp.height=108;const c=stamp.getContext('2d');
  const faces=[],base=new T.Color(spruceInks[ink]),sun=new T.Vector3(-.65,.76,-.09),up=new T.Vector3(0,1,0);
  for(let i=0;i<pos.count;i+=3){
   const verts=[0,1,2].map(n=>new T.Vector3().fromBufferAttribute(pos,i+n).applyAxisAngle(up,angle));
   const normal=verts[1].clone().sub(verts[0]).cross(verts[2].clone().sub(verts[0])).normalize();
   let depth=0;
   const pts=verts.map(({x,y,z})=>{
    const toward=x*Math.sin(a)+z*Math.cos(a);
    depth+=toward*Math.cos(ph)+y*Math.sin(ph);
    return [32+56*(x*Math.cos(a)-z*Math.sin(a)),86-56*(y*Math.cos(ph)-toward*Math.sin(ph))];
   });
   faces.push({depth,pts,fill:base.clone().multiplyScalar((.69+.66*Math.max(0,normal.dot(sun)))*tints.getX(i)).getStyle()});
  }
  faces.sort((a,b)=>a.depth-b.depth);
  for(const {pts,fill} of faces){c.beginPath();c.moveTo(...pts[0]);c.lineTo(...pts[1]);c.lineTo(...pts[2]);c.closePath();c.fillStyle=c.strokeStyle=fill;c.lineWidth=.4;c.fill();c.stroke()}
  cache.set(key,stamp);return stamp;
 };
}
