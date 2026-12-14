// One translucent sheet with feathered openings around the projected construction sites.
function createConstructionLight(stage){
 const overlay=document.createElement('canvas'),ctx=overlay.getContext('2d');
 overlay.className='construction-light';overlay.setAttribute('aria-hidden','true');
 overlay.hidden=true;stage.append(overlay);
 return (models,project,width,height)=>{
  const pools=[];
  for(const m of models){
   const {x,z}=m.g.position;
   const footprint=m.e.p.map(([u,v])=>project(x+(u-x)*1.46,0,z+(v-z)*1.46));
   const top=project(x,m.top*2.14,z);
   const xs=footprint.map(p=>p[0]),ys=[top[1],...footprint.map(p=>p[1])];
   const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
   if(r<0||l>width||b<0||t>height)continue;
   pools.push({x:(l+r)/2,y:(t+b)/2,rx:Math.max(14,(r-l)*.82+8),ry:Math.max(11,(b-t)*.85+7),footprint});
  }
  overlay.hidden=!pools.length;
  if(!pools.length)return;
  if(overlay.width!==width||overlay.height!==height){overlay.width=width;overlay.height=height}
  ctx.clearRect(0,0,width,height);
  ctx.fillStyle='rgba(46,39,32,.04)';ctx.fillRect(0,0,width,height);
  ctx.globalCompositeOperation='destination-out';
  for(const p of pools){
   ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.rx,p.ry);
   const wash=ctx.createRadialGradient(0,0,.54,0,0,1.52);
   wash.addColorStop(0,'black');wash.addColorStop(1,'transparent');
   ctx.fillStyle=wash;ctx.fillRect(-1.52,-1.52,3.04,3.04);ctx.restore();
  }
  ctx.globalCompositeOperation='source-over';ctx.lineJoin='round';
  for(const p of pools){
   // A narrow ochre edge remains readable even when the house is only a few pixels wide.
   ctx.beginPath();p.footprint.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
   ctx.strokeStyle='#e7ae65';ctx.lineWidth=1.6;ctx.stroke();
  }
 };
}
