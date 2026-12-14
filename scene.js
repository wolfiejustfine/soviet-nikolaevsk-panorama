'use strict';
// Coordinates are in the same 27 m units as the city. Both renderers use
// exactly the same field, building records, visibility rules and camera pose.
const landscape=(()=>{
 const {size:n,step}=reliefData;
 const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
 const field=bytes(reliefData.height),cover=bytes(reliefData.cover),pines=new Uint16Array(bytes(reliefData.pines).buffer);
 // City roads and houses share a zero-height drawing surface. Extend that
 // surface across the former airport sheet, tapering into the surrounding hills.
 for(let j=0;j<n;j++){
  const z=j*step-336;if(z< -70||z>27)continue;
  for(let i=0;i<n;i++){
   const x=i*step-448;
   const shore=clamp(Math.max(-148-x,x+123,-4-z,z-22)/5,0,1);
   const band=Math.min(shore,clamp(Math.max(-224-x,x+127,-50-z,z+10)/18,0,1));
   if(band<1)field[j*n+i]=Math.round(field[j*n+i]*band*band*(3-2*band))
  }
 }
 const height=(x,z)=>{
  const u=(x+448)/step,v=(z+336)/step,i=Math.floor(u),j=Math.floor(v),k=j*n+i;
  if(i<0||j<0||i>=n-1||j>=n-1)return 0;
  const f=u-i,g=v-j;
  return ((field[k]*(1-f)+field[k+1]*f)*(1-g)+(field[k+n]*(1-f)+field[k+n+1]*f)*g)*.037;
 };
 const grove=[],rand=rng(8751);
 for(let i=0;i<pines.length;i+=2){
  const x=pines[i]/40-448,z=pines[i+1]/40-336,h=(.52+.58*rand())*(Math.abs(x)>115||Math.abs(z)>97?1.54:1);
  grove.push({x,z,h,k:rand()>.12?4:2,i:i/2+27013,tree:true,r:h,y:height(x,z),forest:true});
 }
 // Tile the field for view culling. Omit level ground so the street grid and shoreline remain crisp.
 const patches=new Map();
 function tiles(stride){
  if(patches.has(stride))return patches.get(stride);
  const out=[];
  for(let j=0;j<n-1;j+=16)for(let i=0;i<n-1;i+=16){
   const faces=[];
   for(let b=j;b<j+16;b+=stride)for(let a=i;a<i+16;a+=stride){
    const k=b*n+a,indices=[k,k+stride,k+stride*n+stride,k+stride*n];
    if(!indices.some(q=>field[q]))continue;
    const points=indices.map(q=>[(q%n)*step-448,field[q]*.037,Math.floor(q/n)*step-336]);
    // Central differences soften the terraces at the original 14 m height intervals.
    const delta=indices.reduce((v,k)=>v+field[Math.min(field.length-1,k+2)]-field[Math.max(0,k-2)],0);
    const light=clamp(.5+delta*.0015,0,1);
    faces.push({points,tone:Math.round(light*12),wood:Math.round(indices.reduce((v,q)=>v+cover[q],0)/100)})
   }
   if(faces.length)out.push({x:(i+8)*step-448,z:(j+8)*step-336,faces})
  }
  patches.set(stride,out);return out
 }
 function hillColor(f){
  const base=night?[28,42,60]:winter?[212,222,226]:twilight?[76,77,80]:[181-f.wood*7.1,170-f.wood*3.4,131-f.wood*4.3];
  const l=.855+.024*f.tone;
  return 'rgb('+base.map(k=>clamp(Math.round(k*l),0,255)).join(',')+')'
 }
 function fallback(low){
  if(area!=='city'||!opt.relief)return;
  const stride=cam.d>190||low&&cam.d>90?4:cam.d>94||low?2:1;
  const order=(a,b)=>A*(a.z-b.z)-B*(a.x-b.x);
  const shades=new Map();
  for(const tile of tiles(stride).filter(m=>visible(m.x,m.z,30)).sort(order)){
   for(const f of tile.faces){
    const key=f.tone+20*f.wood;
    if(!shades.has(key))shades.set(key,hillColor(f));
    const col=shades.get(key);
    const p=f.points.map(([x,h,z])=>project(x,z,h));
    if(p.every(t=>t[1]<-1)||p.every(t=>t[1]>H+1)||p.every(t=>t[0]<-1)||p.every(t=>t[0]>W+1))continue;
    poly(p,col,col,.74);
   }
  }
 }
 return {grove,height,tiles,hillColor,fallback}
})();
const opt={mode:'auto',relief:true};
try{const v=localStorage.getItem('nik-quality');if(['auto','canvas','high'].includes(v))opt.mode=v}catch{}
function styleOf(b){
 const name=b.e?.name||'';
 if(/производств|цех|склад|гараж|котельн|завод|фабрик|ангар|мастерск/i.test(name)||b.levels<3&&b.len>2.65)return 'mill';
 if(/училищ|школ|больниц|поликлиник|администрац|почтамт|совет депутат/i.test(name))return 'public';
 return b.levels>=5?'panel':b.levels>=3?'brick':b.type==='gable'?'timber':'low'
}
const houseColors={
 timber:['#ca9963','#8aa394','#a59377','#c38363','#a5a579'],
 panel:['#d4cbbd','#d5c2a8','#d2ccb9','#d1c6b7'],
 public:['#e4b98b','#e9d8b8','#d6b088'],brick:['#c98f71','#d9af91','#ba8169'],
 mill:['#b97d63','#a4907e','#b09781'],low:['#d7c6a9','#d6a77c','#c89f87']
};
function houseColor(b){const set=houseColors[b.style];return set[b.id%set.length]}
// Three illustrative facade layouts. The registry supplies the site and storey count.
function housing(b){
 if(b.parts||!['brick','panel'].includes(b.style)||b.len<.85)return;
 const {p,id,h,levels}=b;
 const sign=Math.sign(p.reduce((a,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return a+x*v-z*u},0));
 if(!sign)return;
 const variant=b.style==='brick'?0:id%2+1;
 const trim=['#f5d5a5','#f1e7d2','#ede8d3'][variant],rail=['#905844','#658380','#95806c'][variant];
 const storey=h/levels;
 b.fronts=[];
 for(let i=0;i<p.length;i++){
  const [x,z]=p[i],[u,v]=p[(i+1)%p.length],length=dist(u-x,v-z);
  if(length<.82)continue;
  const dx=(u-x)/length,dz=(v-z)/length,nx=sign*dz,nz=-sign*dx;
  const cols=Math.round(length/.137),cell=length/cols,parts=b.fronts[i]=[];
  function ledge(t,width,y,height,depth,color,off=.001){
   const ring=Y=>[[t-width/2,off],[t+width/2,off],[t+width/2,depth],[t-width/2,depth]].map(([r,d])=>[x+dx*r+nx*d,Y,z+dz*r+nz*d]);
   const a=ring(y),f=ring(y+height);
   for(let j=1;j<=3;j++){
    const k=(j+1)%4;parts.push({p:[a[j],a[k],f[k],f[j]],color,s:j===2?.94:.71})
   }
   parts.push({p:f,color,s:1.07});
  }
  for(let col=2;col<cols;col+=variant===2?6:5){
   const t=(col+.5)*cell;
   ledge(t,.081,0,storey*.75,.009,'#49474b');
   ledge(t,.13,storey*.75,.012,.066,trim);
   ledge(t,.12,0,.01,.051,'#958777');
   const pos=col+2<cols?col+2:col-2;
   for(let floor=1;floor<levels;floor++){
    const centre=(pos+.5+(variant===2?.5:0))*cell;
    const span=cell*(variant===2?1.77:.84),y=storey*(floor+.04),out=variant===0?.046:.052;
    ledge(centre,span,y,.009,out,trim);
    ledge(centre,span-.005,y+.009,.032,out-.002,rail,out-.009);
    ledge(centre,span,y+.041,.004,out,trim,out-.012);
    for(const a of [-1,1])ledge(centre+a*(span/2-.005),.007,y+.009,variant===2?storey-.009:.035,out-.005,variant===2?trim:rail);
   }
  }
  ledge(length/2,length,h-.012,.012,.009,trim)
 }
 b.variant=variant
}
function detailedFacade(b,i,width,rows,count,point){
 if(width<27||fast&&width<70)return;
 const kind=b.style,white=night?'#555365':'#fff0d4',deep=night?'#101724':'#554c49';
 const rect=(u,v,r,t,col)=>poly([point(u,v),point(r,v),point(r,t),point(u,t)],col);
 if(kind==='timber'){
  for(let k=1;k<rows*7;k++)line([point(0,k/(rows*7)),point(1,k/(rows*7))],'#44291346',.52);
  for(const u of [.012,.987])line([point(u,0),point(u,1)],white,.9)
 }
 if(kind==='panel')for(let k=2;k<count;k+=2)line([point(k/count,0),point(k/count,1)],'#65564977',.6);
 if(kind==='public')rect(.01,.9,.99,.965,white);
 if(width<38||count<3||b.fronts)return;
 for(let q=1;q<count-1;q+=kind==='mill'?6:5){
  const u=(q+.5)/count,d=(kind==='mill'?.75:.32)/count;
  rect(u-d,0,u+d,.76/rows,deep);
  rect(u-d*1.4,.74/rows,u+d*1.4,.84/rows,white);
  if(kind==='brick'||kind==='panel')for(let j=1;j<rows;j++){
   rect(u-d*1.21,(j+.09)/rows,u+d*1.21,(j+.39)/rows,night?'#484557':q%2?'#a56e54':'#868b89');
   line([point(u-d*1.2,(j+.4)/rows),point(u+d*1.2,(j+.4)/rows)],white,.86)
  }
 }
}
function ridgeChimney(b){
 if(b.style!=='timber'&&b.style!=='mill')return;
 const [x,z]=[b.x+Math.cos(b.angle)*b.len*.21,b.z+Math.sin(b.angle)*b.len*.21];
 const p=project(x,z,b.h+.03),q=project(x,z,b.h+(b.style==='mill'?.36:.197));
 const w=Math.max(.9,q[2]*.045);
 line([p,q],night?'#20283a':'#834e39',w);line([[q[0]-w*.72,q[1]],[q[0]+w*.72,q[1]]],'#48434a',Math.max(1,w*.32))
}
function newTownEngine(T){
 let renderer=null,broken=false,key='',treesKey='',landKey='',structures,landMesh,woodMesh;
 if(!T)return {paint:()=>false,ready:()=>false};
 const world3=new T.Scene(),eye=new T.PerspectiveCamera();
 function deactivate(){
  broken=true;dirty=true;
  if(renderer)renderer.dispose();
  renderer=null
 }
 function ready(){
  if(broken||opt.mode==='canvas')return false;
  if(!renderer){
   try{
    const canvas=document.createElement('canvas'),config={antialias:true,alpha:true,premultipliedAlpha:true};
    const context=canvas.getContext('webgl2',config)||canvas.getContext('webgl',config);
    if(!context||(!context.createVertexArray&&!context.getExtension('ANGLE_instanced_arrays'))){broken=true;return false}
    renderer=new T.WebGLRenderer({canvas,context,...config});
    renderer.setClearColor(0,0);
    renderer.debug.onShaderError=()=>{broken=true;dirty=true};
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();deactivate()});
   }catch(e){console.warn('Canvas fallback',e);deactivate();return false}
  }
  return true
 }
 function dispose(group){
  if(!group)return;
  world3.remove(group);group.traverse(m=>{if(m.isInstancedMesh)m.dispose();m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose()})
 }
 function mesh(verts,colors,uv,texture){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  if(uv)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,map:texture||null});
  return new T.Mesh(geo,mat)
 }
 function terrain(stride){
  const v=[],colors=[],tones=new Map();
  for(const tile of landscape.tiles(stride))for(const f of tile.faces){
   const id=f.tone+f.wood*20;
   if(!tones.has(id))tones.set(id,new T.Color(landscape.hillColor(f)));
   const tone=tones.get(id);
   for(const i of [0,2,1,0,3,2]){v.push(...f.points[i]);colors.push(tone.r,tone.g,tone.b)}
  }
  return mesh(v,colors)
 }
 function trees(grove,low){
  const group=new T.Group(),matrix=new T.Matrix4(),col=new T.Color();
  // One instanced draw per species/tier. Use a single crown for distant firs.
  for(const fir of [false,true]){
   const arr=grove.filter(b=>(b.k>2)===fir);
   if(!arr.length)continue;
   for(let j=0;j<(fir&&!low?2:1);j++){
    const geo=fir?new T.ConeGeometry(.34,1,low?4:6,1,true):new T.IcosahedronGeometry(.425,0);
    const mat=new T.MeshLambertMaterial({flatShading:true,side:T.DoubleSide});
    const m=new T.InstancedMesh(geo,mat,arr.length);
    arr.forEach((b,i)=>{
     const h=b.h,k=low?.94:j?.65:.77;
     matrix.makeScale(h*(j?.71:.97),h*(fir?k:1.04),h*(j?.71:.97));
     matrix.setPosition(b.x,(opt.relief?b.y||0:0)+h*(fir?(low?.49:j?.69:.425):.49),b.z);
     m.setMatrixAt(i,matrix);
     col.set(night?'#203948':winter?'#c3d1c7':twilight?'#485a60':fir?['#3e634d','#4b7458','#3f6554'][b.i%3]:['#7c904e','#78934e','#9b9d51','#698357'][b.i%4]);
     m.setColorAt(i,col.multiplyScalar(.84+.07*(b.i%6)+(j?.16:0)))
    });
    m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;group.add(m)
   }
  }
  return group
 }
 // Repeating facade cells share a texture per building family; mipmaps remove distant window shimmer.
 function facade(style){
  const board=document.createElement('canvas');board.width=512;board.height=256;
  const d=board.getContext('2d');d.fillStyle='#ffffff';d.fillRect(0,0,512,256);
  const rect=(x,y,w,h,t)=>{d.fillStyle=t;d.fillRect(x,y,w,h)};
  for(let y=0;y<256;y+=64){
   if(style==='timber')for(let j=0;j<64;j+=8)rect(0,y+j,512,1,'#a49a87');
   else rect(0,y,512,2,'#bdb8ae');
   for(let i=0;i<8;i++){
    const x=i*64;
    if(style==='panel'&&i%2===0)rect(x,y,2,64,'#b1afb0');
    if(style==='public')rect(x,y+3,64,5,'#c7c1af');
    const on=twilight&&(i*13+y/64*3)%7>2,frame=style==='mill'?5:15;
    rect(x+frame-3,y+10,70-2*frame,39,'#ebe6dc');
    rect(x+frame,y+13,64-2*frame,32,on?'#ffc169':'#4b5966');
    rect(x+31,y+12,2,34,'#c4c0af');
    if(style==='mill')rect(x+4,y+29,56,2,'#cabfb7');
    if(i===2&&y===192&&style!=='brick'&&style!=='panel'){rect(x+14,y+16,36,48,'#484544');rect(x+7,y+12,50,6,'#beb6a9')}
   }
  }
  const map=new T.CanvasTexture(board);map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;return map
 }
 function architecture(houses){
  const group=new T.Group(),bins={},color=new T.Color();
  const face=(style,p,col,lum=1,uv=null)=>{
   const bin=bins[style]??={verts:[],colors:[],uv:[]};
   color.set(col).multiplyScalar(lum);
   for(const i of p.length===4?[0,1,2,0,2,3]:[0,1,2]){
    bin.verts.push(...p[i]);bin.colors.push(color.r,color.g,color.b);if(uv)bin.uv.push(...uv[i])
   }
  };
  for(const b of houses){
   if(b.parts){
    for(const f of activeParts(b))face('solid',f.p,materialTone(f,opts.light,b.e===selected||!!opts.mark&&b.e.year===opts.year).hex);
    continue
   }
   const {p,h,levels,style,id}=b,lit=b.e&&(b.e===selected||opts.mark&&b.e.year===opts.year);
   const wall=lit?'#ffc873':night?'#777894':twilight?'#ac8681':houseColor(b);
   const cap=lit?'#ffcd70':winter?(night?'#7286a5':'#f6f7ee'):night?'#293147':twilight?'#725a63':style==='panel'?'#c5b5a3':roofs[id%roofs.length];
   if(b.fronts)for(const parts of b.fronts)if(parts)for(const f of parts)
    face('solid',f.p,materialTone(f,opts.light,lit).hex);
   const floor=p.map(([x,z])=>[x,0,z]),roof=p.map(([x,z])=>[x,h,z]);
   const path2=p.map(([x,z])=>new T.Vector2(x,z)),sign=Math.sign(T.ShapeUtils.area(path2));
   for(let i=0;i<p.length;i++){
    const j=(i+1)%p.length,dx=p[j][0]-p[i][0],dz=p[j][1]-p[i][1];
    const len=Math.hypot(dx,dz)||.01,lum=.73+.26*sign*(dx*.21-dz)/len;
    const s=Math.max(1,Math.round(len/(style==='mill'?.21:.137)))/8,t=levels/4;
    face(style,[floor[i],floor[j],roof[j],roof[i]],wall,lum,[[0,0],[s,0],[s,t],[0,t]])
   }
   if(b.type==='gable'){
    const a=path2[0].distanceTo(path2[1])<path2[1].distanceTo(path2[2])?0:1;
    const q=i=>roof[(a+i)%4],rise=Math.min(.147,path2[a].distanceTo(path2[a+1])*.36);
    const ridge=i=>[(q(i)[0]+q(i+1)[0])*.5,h+rise,(q(i)[2]+q(i+1)[2])*.5];
    const l=ridge(0),r=ridge(2);
    face('solid',[q(0),q(1),l],wall,.8);face('solid',[q(2),q(3),r],wall,.8);
    face('solid',[q(0),l,r,q(3)],cap,1.14);face('solid',[q(1),l,r,q(2)],cap,.69);
   }else{
    for(const tri of T.ShapeUtils.triangulateShape(path2,[]))face('solid',tri.map(i=>roof[i]),cap)
   }
   if((style==='mill'||style==='timber')&&b.r>.3){
    const top=h+(style==='mill'?.34:.198),points=box(b.x+Math.cos(b.angle)*b.len*.2,b.z+Math.sin(b.angle)*b.len*.2,.05,.05,b.angle);
    const a=points.map(([x,z])=>[x,h,z]),t=points.map(([x,z])=>[x,top,z]);
    for(let i=0;i<4;i++){const j=(i+1)%4;face('solid',[a[i],t[i],t[j],a[j]],'#744934',i%2?.83:1)}
    face('solid',t,'#4c4542')
   }
  }
  for(const [name,b] of Object.entries(bins))group.add(mesh(b.verts,b.colors,b.uv.length?b.uv:null,name==='solid'?null:facade(name)));
  return group
 }
 const light=new T.DirectionalLight(0xffeed9,1.72);light.position.set(-5,7,-3);
 world3.add(new T.HemisphereLight(0xfff9f1,0x8999a3,1.93),light);
 function configureCamera(){
  eye.aspect=W/H;eye.fov=2*Math.atan(H*.5/F)/rad;eye.near=.04;eye.far=2400;
  eye.position.set(cam.x-B*C*cam.d,cam.d*S+focusHeight,cam.z+A*C*cam.d);
  eye.lookAt(cam.x,focusHeight,cam.z);eye.updateProjectionMatrix();eye.projectionMatrix.elements[9]=midY*2/H-1;
  eye.updateMatrixWorld()
 }
 function sync(){
  configureCamera();
  const low=cam.d>130||opt.mode!=='high'&&W<720;
  const next=[area,opts.light,winter,opts.year,opts.context,opts.buildings,opts.approx,opts.mark,selected?.id].join('/');
  if(next!==key){
   dispose(structures);structures=architecture(opts.buildings?buildings.filter(visibleRecord):[]);
   world3.add(structures);key=next
  }
  const cell=low?110:38,ix=Math.round(cam.x/cell),iz=Math.round(cam.z/cell);
  const reach=cam.d<26?2:cam.d<65?4:cam.d<130?7:13;
  const forest=[opts.light,winter,opts.trees,low,opt.relief,ix,iz,reach].join('/');
  if(forest!==treesKey){
   dispose(woodMesh);
   const nearby=opts.trees?green.filter(b=>{
    const distance=Math.max(Math.abs(ix-b.x/cell),Math.abs(iz-b.z/cell));
    return distance<reach&&(!low||b.i%3===0)
   }):[];
   woodMesh=trees(nearby,low);
   world3.add(woodMesh);treesKey=forest
  }
  const landId=[opts.light,winter,opt.relief,low].join('/');
  if(landId!==landKey){
   dispose(landMesh);landMesh=opt.relief?terrain(low?2:1):null;if(landMesh)world3.add(landMesh);landKey=landId
  }
  world3.fog=new T.Fog(night?0x344256:twilight?0x9d8e94:0xe9ddc9,cam.d*1.28,cam.d*3.1)
 }
 function paint(){
  if(area!=='city'||pairYear||!ready())return false;
  try{
   sync();
   const scale=opt.mode==='high'?ratio:Math.min(ratio,1.3);
   const w=Math.round(W*scale),h=Math.round(H*scale);
   if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false);
   renderer.render(world3,eye);
   if(broken)return false;
   c.drawImage(renderer.domElement,0,0,W,H);return true
  }catch(error){console.warn('Canvas fallback',error);deactivate();return false}
 }
 return {paint,ready,sync,eye,world3}
}
const townEngine=newTownEngine(typeof THREE==='undefined'?null:THREE);

// Illustrative circuits on the mapped street graph. No inference of historical bus lines.
function makeCircuit(points,i,phase=0){
 const path=points.slice(0,-1),n=path.length,length=[0];
 for(let j=0;j<n;j++){
  const [x,z]=path[j],[u,v]=path[(j+1)%n];length.push(length.at(-1)+dist(u-x,v-z))
 }
 const total=length[n],coach=!phase&&(i%8===0||i===156||i===98||i===50),truck=!coach&&(i+phase)%3===0;
 const kind=coach?'bus':truck?'lorry':'auto',speed=coach?.27:truck?.31:.37+(i%7)*.018;
 const halt=coach?4:0,period=total/speed+halt;
 const point=s=>{
  const d=(s+total)%total;
  let j=0;while(j<n-1&&length[j+1]<d)j++;
  const [x,z]=path[j],[u,v]=path[(j+1)%n],q=(d-length[j])/(length[j+1]-length[j]||1);
  return [x+(u-x)*q,z+(v-z)*q]
 };
 function sample(t){
  const time=(t+(i===156&&!phase?2:period*((i*.618034+phase*.246)%1)))%period;
  const d=Math.min(time*speed,total);
  const [x,z]=point(d),[a,b]=point(d-.139),[u,v]=point(d+.139);
  return [(a+2*x+u)*.25,(b+2*z+v)*.25,Math.atan2(v-b,u-a),time>=period-halt]
 }
 return {id:i,kind,road:true,at:sample,since:coach?1950:1926,name:coach?'Автобус по городу':truck?'Грузовик':'Легковая машина'}
}
// Index the footprints once, including undated and approximate models.
// Discard entire circuits that would cross a building in any year.
const streetFleet=[];
function checkCircuits(){
 if(streetFleet.length)return;
 const grid=new Map();
 for(const b of buildings){
  const key=Math.floor(b.x/5)*1000+Math.floor(b.z/5),step=Math.ceil((b.r+.2)/5);
  for(let i=-step;i<=step;i++)for(let j=-step;j<=step;j++){
   const k=key+i*1000+j;
   if(!grid.has(k))grid.set(k,[]);
   grid.get(k).push(b)
  }
 }
 function clear(x,z){
  for(const b of grid.get(Math.floor(x/5)*1000+Math.floor(z/5))||[]){
   if(Math.abs(x-b.x)>b.r*.5+.15||Math.abs(z-b.z)>b.r*.5+.15)continue;
   let inside=false;
   for(let j=0;j<b.p.length;j++){
    const [u,v]=b.p[j],[a,d]=b.p[(j+1)%b.p.length],dx=a-u,dz=d-v;
    if((v>z)!==(d>z)&&x<u+dx*(z-v)/dz)inside=!inside;
    const q=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1),0,1);
    if((x-u-q*dx)**2+(z-v-q*dz)**2<.12**2)return false
   }
   if(inside)return false
  }
  return true
 }
 for(const [id,p] of reliefData.loops.entries()){
  let ok=true;
  for(let j=1;j<p.length&&ok;j++){
   const [u,v]=p[j-1],[x,z]=p[j],steps=Math.ceil(dist(u-x,v-z)/.08);
   for(let m=0;m<=steps;m++)if(!clear(u+(x-u)*m/steps,v+(z-v)*m/steps)){ok=false;break}
  }
  if(ok)for(let q=0;q<4;q++)streetFleet.push(makeCircuit(p,id,q))
 }
}
function hiddenByRoof(u,v){
 const bin=streetMasks.get(Math.floor(u/64)*1000+Math.floor(v/64));
 if(!bin)return false;
 return bin.some(p=>{
  let inside=false;
  for(let i=0;i<p.length;i++){
   const [x,y]=p[i],[a,b]=p[(i+1)%p.length];
   if((y>v)!==(b>v)&&u<x+(a-x)*(v-y)/(b-y))inside=!inside
  }
  return inside
 })
}
const streetMasks=new Map();
function indexRoofs(){
 streetMasks.clear();
 if(area!=='city'||pairYear)return;
 for(const {p,b} of hit){
  if(!b)continue;
  const xs=p.map(q=>q[0]/64),ys=p.map(q=>q[1]/64);
  const x1=Math.max(0,Math.floor(Math.min(...xs))),x2=Math.min(W/64,Math.max(...xs));
  const y1=Math.max(0,Math.floor(Math.min(...ys))),y2=Math.min(H/64,Math.max(...ys));
  for(let i=x1;i<=x2;i++)for(let j=y1;j<=y2;j++){
   const key=i*1000+j;if(!streetMasks.has(key))streetMasks.set(key,[]);
   streetMasks.get(key).push(p)
  }
 }
}
function motor(r,t){
 const [x,z,a,waiting]=r.at(t);
 if(!visible(x,z,.5))return;
 const [u,v,k]=project(x,z,.05);
 if(hiddenByRoof(u,v))return;
 const bus=r.kind==='bus',truck=r.kind==='lorry',scale=(bus?.39:truck?.287:.194)*clamp(23/k,1,1.56);
 const width=scale*(bus?.139:truck?.173:.204),co=Math.cos(a),si=Math.sin(a);
 const pt=(f,s,h)=>project(x+co*f*scale-si*s*width,z+si*f*scale+co*s*width,h*scale);
 const tint=twilight?'#525a6d':bus?'#eec984':truck?'#527678':['#944a3a','#ced3be','#7c9fa0','#e4bc75','#ebe0c3','#42647a'][r.id%6];
 const black=night?'#101824':'#333543',glass=twilight&&bus?'#ffcd76':'#32485a';
 const curve=(q,color,w)=>line(q.map(p=>pt(...p)),color,Math.max(.5,w*k*scale),g);
 function block(l,h,d,b,y,wall,cap){
  const p=[[l,-d],[h,-d],[h,d],[l,d]];
  const f=p.map(s=>pt(...s,b)),roof=p.map(s=>pt(...s,y));
  for(let i=0;i<4;i++){
   const j=(i+1)%4,[x,z]=roof[i],[a,b]=roof[j];
   if((a-x)*(f[i][1]-z)-(b-z)*(f[i][0]-x)<0)poly([f[i],f[j],roof[j],roof[i]],wall,null,0,g)
  }
  poly(roof,cap,'#111a2750',.46,g)
 }
 const detail=k*scale>6,h=bus?.17:truck?.21:.185;
 if(detail){
  poly([pt(-.51,-1,0),pt(.46,-1,0),pt(.54,1.35,0),pt(-.5,1.35,0)],'#0c182950',null,0,g);
  for(const f of [-.32,.32])for(const s of [-1,1]){
   const [m,n]=pt(f,s,.066);ellipse(g,m,n,k*scale*.063,k*scale*.074,black)
  }
 }
 block(-.5,.5,1,.057,h,tint,tint);
 const start=bus?-.47:truck?.11:-.29,end=bus?.47:truck?.42:.26,top=bus?.312:truck?.348:.308;
 block(start,end,.92,h,top,glass,bus?'#fbecd3':tint);
 if(truck)block(-.49,.045,1.02,.16,.31,'#835641','#9e815c');
 if(detail&&bus){
  for(const f of [-.26,.24])block(f-.059,f+.059,.44,top,top+.015,'#9b8c76','#d6c6ab');
  for(const s of [-1,1]){
   if((B*si+A*co)*s>0)curve([[-.485,s,h-.044],[.485,s,h-.044]],'#af533b',.033);
   const [u,v]=pt(-.502,.73*s,h*.72);ellipse(g,u,v,k*scale*.017,k*scale*.012,'#b53825')
  }
 }
 if(detail&&bus)for(let i=1;i<8;i++)for(const s of [-1,1]){
  const m=-.47+i*.117;
  if((B*si+A*co)*s>0)curve([[m,s*.931,h],[m,s*.931,top]],tint,.021)
 }
 if(twilight||detail)for(const s of [-.69,.69]){
  const [a,b]=pt(.504,s,h*.7);ellipse(g,a,b,Math.max(.48,k*.007),Math.max(.45,k*.005),'#fff4c9');
  if(twilight){glow(g,a,b,k*.105,'#ffd8918a');const [l,m]=pt(-.51,s,h*.76);ellipse(g,l,m,waiting?1.55:1,.82,'#ff553b')}
 }
 if(k*scale>11)rides.push({x:u,y:v,r})
}
function streetMotion(t){
 if(area!=='city'||!opts.traffic||px<3.4)return;
 for(const r of streetFleet)if(opts.year>=r.since)motor(r,t)
}
// Ripples are anchored to world coordinates, so panning doesn't drag them across the shore.
const ripples=(()=>{
 const random=rng(913);return Array.from({length:4700},()=>[random(),random(),random(),random()])
})();
const riverPixels=(()=>{
 try{
  const bits=Uint8Array.from(atob(reliefData.water||''),c=>c.charCodeAt(0));
  return bits.length===960*448/8?bits:null
 }catch{return null}
})();
function riverAt(x,z){
 if(!riverPixels)return !dry(x,z);
 const i=Math.round((x+120)*4),j=Math.round((z-20)*4);
 if(i<0||i>=960||j<0||j>=448)return false;
 const k=j*960+i;
 return !!(riverPixels[k>>3]&(128>>(k%8)))
}
function amurLight(t){
 if(!opts.water||area!=='city'||cam.z<-2*cam.d||cam.z>143+cam.d)return;
 const length=clamp(cam.d*1.52,17,220),x0=Math.floor(cam.x/length)*length,z0=Math.floor(cam.z/length)*length;
 const color=twilight?'255,187,115':opts.light===1?'255,232,175':'221,248,255';
 
 const count=opt.mode==='high'?2050:1440;
 for(let j=0;j<4;j++){
  const shiftX=x0+(j%2?0:cam.x-x0>length*.5?length:-length),shiftZ=z0+(j<2?0:cam.z-z0>length*.5?length:-length);
  for(let i=0;i<count;i++){
   const [q,p,r,s]=ripples[i+j*877];
   const x=shiftX+(q*length+t*.097)%length,z=shiftZ+p*length+.035*Math.sin(t*1.6+i);
   if(z<22||z>130)continue;
   const [u,v,k]=project(x,z);
   if(u<0||u>W||v<0||v>H||!riverAt(x,z))continue;
   const pos=(u-W*.42)/W;
   const edge=Math.exp(-pos*pos*68),phase=(.5+.5*Math.sin(i+t*(1+s*2)))**2;
   const opacity=(.13+.73*edge)*phase*(night?.39:1);
   const w=clamp(k*(.1+r*.51),.6,32);
   g.fillStyle='rgba('+color+','+opacity+')';g.fillRect(u-w*.5,v,w,clamp(k*.012,.6,1.6));
   if(edge>.44&&phase>.53)g.fillRect(u-w*.13,v+2,w*.4,.66)
  }
 }
}
function sceneControls(){
 add('<h3>Графика</h3>');
 const modes=['auto','high','canvas'];
 group(['Авто','Высокая','Лёгкая'],modes.indexOf(opt.mode),i=>{
  opt.mode=modes[i];try{localStorage.setItem('nik-quality',opt.mode)}catch{}
  dirty=true;settings()
 });
 const status=area!=='city'||pairYear?'Canvas · район, поселения и сравнение':opt.mode==='canvas'?'Canvas · лёгкий режим':townEngine.ready()?'Three.js · WebGL':'Canvas · WebGL недоступен';
 add('<small>'+status+'</small>');
 const label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=opt.relief;
 check.onchange=()=>{opt.relief=check.checked;dirty=true};label.append('Объёмный рельеф',check);out.append(label)
}
function roadTrip(){
 endPair();changeArea('city');
 const bus=streetFleet.find(r=>r.id===156&&r.kind==='bus')||streetFleet.find(r=>r.kind==='bus');
 if(!bus){notice('Нет свободного маршрута');return}
 followRide(bus);cam.d=7.6;cam.p=36;
 rideStatus('Автобус · условный маршрут по уличной сети')
}
function scenicView(id){
 endPair();pause();stopRide();close();deselect();changeArea('city');
 if(opts.year<1950)setYear(1984);
 if(id==='housing')setYear(1984);
 if(id==='wood')setYear(1955);
 const views={wood:{x:-42.26,z:25.52,d:W<700?10:6.7,a:203,p:26},housing:{x:10.36,z:24.63,d:W<700?10:6.7,a:27,p:28},forest:{x:39,z:-57,d:87,a:-19,p:30},amur:{x:-31,z:49,d:42,a:19,p:26},blocks:{x:-42,z:18.3,d:13,a:33,p:33}};
 Object.assign(cam,views[id]);move=null;opts.trees=opts.buildings=opts.context=opts.water=opts.traffic=true;opt.relief=true;refresh();saveSoon()
}
