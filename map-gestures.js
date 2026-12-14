// Translate screen motion onto the ground plane of the orthographic map.
function installMapGestures(canvas,{pan,rotate,zoom,pick,panMode}){
 const pointers=new Map();
 let multi=false;
 const point=e=>({x:e.clientX,y:e.clientY});
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('pointerdown',e=>{
  if(e.button>2||pointers.has(e.pointerId))return;
  e.preventDefault();canvas.setPointerCapture(e.pointerId);
  const pos=point(e);
  pointers.set(e.pointerId,{start:pos,pos,drag:false,pan:e.button!==0||e.shiftKey||panMode(),canPick:e.button===0&&!e.shiftKey});
  if(pointers.size>1)multi=true;
 });
 canvas.addEventListener('pointermove',e=>{
  const p=pointers.get(e.pointerId);if(!p)return;
  const next=point(e),old=p.pos;
  if(pointers.size===2){
   const other=[...pointers.values()].find(item=>item!==p).pos;
   const before=distance(old,other),after=distance(next,other);
   if(before>8&&after>8)zoom(before/after,true);
   pan((next.x-old.x)/2,(next.y-old.y)/2);
  }else if(pointers.size===1&&!multi){
   if(!p.drag&&distance(p.start,next)<4)return;
   p.drag=true;
   if(p.pan)pan(next.x-old.x,next.y-old.y);else rotate(next.x-old.x,next.y-old.y);
  }
  p.pos=next;
 });
 function release(e){
  const p=pointers.get(e.pointerId);if(!p)return;
  const tap=e.type==='pointerup'&&p.canPick&&!multi&&!p.drag&&distance(p.start,point(e))<4;
  pointers.delete(e.pointerId);if(!pointers.size)multi=false;
  if(tap)pick(e);
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,release);
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();
  zoom(Math.exp(Math.sign(e.deltaY)*.12),false);
 },{passive:false});
}
