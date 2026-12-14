// The map can stay idle while the browser animates these small ink strokes.
function makeAmurRipples(stage, geography, city) {
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg'), plane=document.createElementNS(ns,'g');
 svg.setAttribute('class','amur-ripples');
 svg.setAttribute('aria-hidden','true');
 svg.append(plane);
 stage.append(svg);

 const [left,top,right,bottom]=geography.bounds;
 const mask=document.createElement('canvas'), scale=2;
 mask.width=Math.ceil((right-left)*scale);
 mask.height=Math.ceil((bottom-top)*scale);
 const ctx=mask.getContext('2d',{willReadFrequently:true});
 ctx.setTransform(scale,0,0,scale,-left*scale,-top*scale);
 function exclude(rings) {
  ctx.beginPath();
  for(const ring of rings){
   ring.forEach(([x,z],i)=>i?ctx.lineTo(x,z):ctx.moveTo(x,z));
   ctx.closePath();
  }
  ctx.fill('evenodd');ctx.stroke();
 }
 ctx.lineWidth=2;
 geography.land.forEach(exclude);
 for(const pier of city.piers)exclude([pier]);
 // Allow clearance for vessels, cranes and their shadows in the port miniature.
 ctx.beginPath();ctx.arc(city.pier[0],city.pier[1],13,0,Math.PI*2);ctx.fill();
 const pixels=ctx.getImageData(0,0,mask.width,mask.height).data;
 function openWater(x,z){
  if(x<=left||x>=right||z<=top||z>=bottom)return false;
  return pixels[4*(Math.floor((z-top)*scale)*mask.width+Math.floor((x-left)*scale))+3]===0;
 }
 function noise(x,z,seed){
  const n=Math.sin(x*127.1+z*311.7+seed*79.3)*43758.5453;
  return n-Math.floor(n);
 }
 const strokes=new Map();
 let previous='';
 return function position(enabled,project,width,height,half){
  svg.style.display=enabled?'':'none';
  if(!enabled)return;
  const [ox,oy]=project(0,-.54,0),[xx,xy]=project(1,-.54,0),[zx,zy]=project(0,-.54,1);
  const a=xx-ox,b=xy-oy,c=zx-ox,d=zy-oy,det=a*d-b*c;
  if(!det||!width||!height)return;
  plane.setAttribute('transform',`matrix(${a} ${b} ${c} ${d} ${ox} ${oy})`);
  const corners=[[0,0],[width,0],[0,height],[width,height]].map(([x,y])=>[
   (d*(x-ox)-c*(y-oy))/det,(a*(y-oy)-b*(x-ox))/det
  ]);
  const step=Math.max(1.5,2**Math.round(Math.log2(half/3)));
  const xs=corners.map(v=>v[0]),zs=corners.map(v=>v[1]);
  const x0=Math.floor(Math.max(left,Math.min(...xs))/step)-1,x1=Math.ceil(Math.min(right,Math.max(...xs))/step);
  const z0=Math.floor(Math.max(top,Math.min(...zs))/step)-1,z1=Math.ceil(Math.min(bottom,Math.max(...zs))/step);
  const range=[step,x0,x1,z0,z1].join('/');
  if(previous===range)return;
  previous=range;
  const visible=new Set();
  for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){
   if(noise(i,j,0)>.54)continue;
   const x=(i+.18+.64*noise(i,j,1))*step,z=(j+.18+.64*noise(i,j,2))*step;
   const len=step*(.13+.14*noise(i,j,3));
   if(![-1,0,1,2].every(k=>openWater(x+k*len,z+k*len*.18)))continue;
   const key=step+'/'+i+'/'+j;
   visible.add(key);
   if(strokes.has(key))continue;
   const anchor=document.createElementNS(ns,'g'),wave=document.createElementNS(ns,'path');
   anchor.setAttribute('transform',`translate(${x} ${z}) rotate(10) scale(${len})`);
   wave.setAttribute('d',noise(i,j,4)>.42?'M-.8 0 Q-.35 .11 .22 0 M-.22 .16 Q.03 .2 .34 .13':'M-.72 0 Q-.2 .1 .45 -.02');
   wave.setAttribute('vector-effect','non-scaling-stroke');
   const duration=5+4*noise(i,j,5);
   wave.style.animationDuration=duration+'s';
   wave.style.animationDelay=(-duration*noise(i,j,6))+'s';
   anchor.append(wave);plane.append(anchor);strokes.set(key,anchor);
  }
  for(const [key,element] of strokes)if(!visible.has(key)){element.remove();strokes.delete(key)}
 };
}
