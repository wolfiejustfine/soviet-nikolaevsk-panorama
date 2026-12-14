// Map-space printing plate shared by the horizontal relief faces and Canvas2D.
const runwaySymbolWidth=2.56;
function makeAirfieldInk(T){
 const {gardens,cemetery,runway}=airfieldData;
 const points=[...gardens.flat(),...cemetery,...runway];
 const left=Math.floor(Math.min(...points.map(p=>p[0])))-3;
 const right=Math.ceil(Math.max(...points.map(p=>p[0])))+3;
 const top=Math.floor(Math.min(...points.map(p=>p[1])))-3;
 const bottom=Math.ceil(Math.max(...points.map(p=>p[1])))+3;
 const scale=Math.min(10,2048/(right-left),2048/(bottom-top));
 const tile=document.createElement('canvas');
 tile.width=Math.ceil((right-left)*scale);tile.height=Math.ceil((bottom-top)*scale);
 const dx=tile.width/(right-left),dz=tile.height/(bottom-top);
 const c=tile.getContext('2d');c.setTransform(dx,0,0,dz,-left*dx,-top*dz);
 function shape(points){
  const path=new Path2D();points.forEach(([x,z],i)=>i?path.lineTo(x,z):path.moveTo(x,z));path.closePath();return path;
 }
 function patternedPlot(ring,kind){
  const area=shape(ring),garden=kind==='garden';
  c.save();c.clip(area);c.fillStyle=garden?'#b7b780':'#b8b2aa';c.fill(area);
  const x0=Math.min(...ring.map(p=>p[0])),x1=Math.max(...ring.map(p=>p[0]));
  const z0=Math.min(...ring.map(p=>p[1])),z1=Math.max(...ring.map(p=>p[1]));
  c.beginPath();
  if(garden){
   c.strokeStyle='#808545';c.lineWidth=.48;
   for(let x=x0-(z1-z0);x<x1+3;x+=2.1){c.moveTo(x,z0);c.lineTo(x+(z1-z0)*.46,z1)}
   c.stroke();c.beginPath();c.strokeStyle='#ebe0af';c.lineWidth=.65;
   for(let z=z0+4;z<z1+9;z+=8.2){c.moveTo(x0,z);c.lineTo(x1,z-(x1-x0)*.12)}
  }else{
   c.strokeStyle='#5e6060';c.lineWidth=.48;
   for(let z=z0+1.6;z<z1+2;z+=4.3)for(let x=x0+1.5;x<x1+2;x+=4){
    c.moveTo(x,z-1.1);c.lineTo(x,z+1.05);c.moveTo(x-.74,z-.36);c.lineTo(x+.74,z-.36);
   }
  }
  c.stroke();c.restore();c.lineWidth=garden?.38:.66;c.strokeStyle=garden?'#858251':'#777071';c.stroke(area);
 }
 for(const plot of gardens)patternedPlot(plot,'garden');
 patternedPlot(cemetery,'cemetery');
 // Symbolic width keeps the centreline legible at landscape scale.
 const [x0,z0]=runway[0],[x1,z1]=runway.at(-1),length=Math.hypot(x1-x0,z1-z0);
 c.save();c.translate(x0,z0);c.rotate(Math.atan2(z1-z0,x1-x0));
 c.fillStyle='#414949';c.fillRect(0,-runwaySymbolWidth/2,length,runwaySymbolWidth);
 c.strokeStyle='#efe8d6';c.lineWidth=.18;c.strokeRect(.14,-1.08,length-.28,2.16);
 c.beginPath();c.setLineDash([1.7,1.35]);c.lineWidth=.23;c.moveTo(3.2,0);c.lineTo(length-3.2,0);c.stroke();
 c.fillStyle='#eee8db';
 for(const x of [1.1,length-2.2])for(const z of [-.78,-.31,.16,.63])c.fillRect(x,z,1.1,.18);
 c.restore();
 const patterns=new WeakMap();
 function pattern(context){
  if(!patterns.has(context)){
   const ink=context.createPattern(tile,'no-repeat');
   ink.setTransform(new DOMMatrix().translate(left,top).scale(1/dx,1/dz));patterns.set(context,ink);
  }
  return patterns.get(context);
 }
 const texture=new T.CanvasTexture(tile);texture.colorSpace=T.SRGBColorSpace;
 return {texture,pattern,bounds:new T.Vector4(left,bottom,right-left,bottom-top)};
}
