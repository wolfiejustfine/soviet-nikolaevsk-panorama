// Orthographic projection maps each route on the ground with one affine transform.
// Keep lines legible at district scale while sharing paths between WebGL and Canvas.
function createDistrictRoads(stage) {
 const canvas=document.createElement('canvas');
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 canvas.setAttribute('aria-hidden','true');
 stage.append(canvas);
 const ctx=canvas.getContext('2d');
 const paths=Object.fromEntries(Object.entries(districtRoutes).map(([kind,lines])=>{
  const path=new Path2D();
  for(const [first,...rest] of lines){
   path.moveTo(...first);
   for(const p of rest)path.lineTo(...p);
  }
  return [kind,path];
 }));
 for(const route of historicalRoutes){
  const key='history-'+route.kind;
  const path=paths[key]||(paths[key]=new Path2D());
  route.points.forEach(([lon,lat],i)=>{
   const point=regionPoint(lon,lat);
   if(i===0)path.moveTo(...point);else path.lineTo(...point);
  });
 }
 let previous='';
 return function draw(active,regional,screen,w,h){
  canvas.style.display=active?'block':'none';
  document.getElementById('roadKey').hidden=!active;
  if(!active)return;
  const scale=regional?1:1000/27;
  const [x,z]=regional?[0,0]:cityPoint(140.47,53);
  const a=screen(x,0,z),b=screen(x+scale,0,z),d=screen(x,0,z+scale);
  const ratio=Math.min(2,window.devicePixelRatio||1);
  const state=[...a,...b,...d,w,h,ratio].join(',');
  if(state===previous)return;
  previous=state;
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  }
  ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
  const xx=b[0]-a[0],xy=b[1]-a[1],zx=d[0]-a[0],zy=d[1]-a[1];
  ctx.setTransform(xx*ratio,xy*ratio,zx*ratio,zy*ratio,a[0]*ratio,a[1]*ratio);
  const unit=1/Math.max(.001,Math.hypot(xx,xy,zx,zy)/Math.SQRT2);
  ctx.lineJoin=ctx.lineCap='round';
  function stroke(kind,color,width,dash=[]){
   if(!paths[kind])return;
   ctx.strokeStyle=color;ctx.lineWidth=width*unit;ctx.setLineDash(dash.map(n=>n*unit));ctx.stroke(paths[kind]);
  }
  stroke('minor','#987657',1);
  stroke('road','#efe1bc',3.3);
  stroke('road','#975d39',1.65);
  stroke('ferry','#d7eff1',2.4);
  stroke('ferry','#386674',1.7,[5,4]);
  for(const [kind,color] of [['water','#154d80'],['land','#95500e'],['ski','#704579']]){
   stroke('history-'+kind,'#f5e8cf',3.3,[5,4]);
   stroke('history-'+kind,color,2,[5,4]);
  }
 };
}
