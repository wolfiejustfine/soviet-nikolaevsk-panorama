'use strict';
// Models use metres in local coordinates. The two terminal fronts follow the
// photographs. The rear elevations and colours are illustrative.
function aviationDetails(polygon,plane){
 function spar(a,b,t,color,detail=1){
  const [dx,dy,dz]=b.map((v,i)=>v-a[i]),l=Math.hypot(dx,dy,dz),r=Math.hypot(dx,dz);
  if(!l)return;
  const u=r?[dz/r,0,-dx/r]:[1,0,0],v=r?[-dx*dy/r/l,r/l,-dz*dy/r/l]:[0,0,1];
  const ring=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>p.map((x,k)=>x+(u[k]*i+v[k]*j)*t/2));
  const low=ring(a),hi=ring(b);
  for(let i=0;i<4;i++){const j=(i+1)%4;polygon([low[i],hi[i],hi[j],low[j]],color,[.75,.9,1.08,.97][i],detail)}
 }
 function mark(text,z,y,w,h,color){
  // Stroke paths on a 4 by 6 grid. Horizontal, vertical and diagonal
  // strokes use one quad each, so Cyrillic letters stay legible in close-up.
  const glyphs={
   'А':'0602214246 0444','В':'06003041423303 3344453606','Г':'060040',
   'Д':'0605152030354546 1545','Е':'40000646 0333','И':'00064046',
   'К':'0006 400346','Л':'0615204046','М':'0600234046','Н':'0006 0343 4046',
   'О':'103041453616050110','П':'06004046','Р':'06003041423303',
   'С':'4130100105163645','Т':'0040 2026','У':'002440 2406',
   'Ч':'0002134340 4346','Щ':'000515354540 2025 4546',
   'Э':'0110304145361605 1343','Я':'0633 43401001021343 4346',
   '!':'2024 2526',',':'2516',' ':''
  };
  const cell=w/(text.length*6-1);
  [...text].forEach((ch,i)=>{
   for(const path of glyphs[ch].split(' ')){
    const pos=j=>[-w/2+cell*(i*6+.5+Number(path[j])),y+h*(6.5-Number(path[j+1]))/7];
    for(let j=2;j<path.length;j+=2){
     const [a,b]=pos(j-2),[c,d]=pos(j),dx=c-a,dy=d-b;
     const r=Math.min(cell,h/7)*.49/Math.hypot(dx,dy),u=dx*r,v=dy*r;
     polygon([[a-u-v,b-v+u,z],[a-u+v,b-v-u,z],[c+u+v,d+v-u,z],[c+u-v,d+v+u,z]],color,1,2)
    }
   }
  })
 }
 return {spar,mark}
}
function buildAirport(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,gable,ivory,stone,trim,grey,dark,wood}){
 const ref=airAlbum.find(d=>d.key===key);
 if(!ref)return;
 const metal='#526477',slate='#495864',glaze='#355763',clay='#ad684c',pine='#bb905e',aqua='#658e8a',cream='#ecdbb7',milk='#f1e9d7';
 const {spar,mark}=aviationDetails(polygon,plane);
 function dormer(x,z,y,w,h){
  wall(x,z,w,.83,y,y+h,cream,1);windowAt(x,z+.416,y+.15,w*.68,h-.26,0,ivory);
  gable(x,z+.48,w,y+h,.65,wood)
 }
 function band(x,z,y,w,n=5){
  plane(x,z,w,y,1.7,0,glaze);
  for(let i=0;i<=n;i++)strip(x-w/2+w*i/n,z+.036,.12,.08,y,1.7,cream,1);
  strip(x,z+.04,w,.08,y+.43,.08,ivory,2)
 }
 function chimney(x,z,y){
  strip(x,z,.56,.67,y,1.55,clay);strip(x,z,.76,.83,y+1.49,.18,dark,2)
 }
 if(key==='watch'){
  const h=body(0,0,11.6,9.5,2,wood,4,{logs:true,win:1.46,step:3.55,skip:(i,j)=>!j&&i===1});
  porch(-1.45,4.77,2.65,.67);
  railing(0,0,13.28,11.57,h);wall(0,0,9.6,7.9,h+.19,h+3.46,pine);
  for(const s of [-1,1]){
   for(let i=-2;i<3;i++)windowAt(i*1.82,s*3.96,h+1,1.5,1.91,s<0?Math.PI:0);
   for(let i=-1.5;i<2;i++)windowAt(4.81*s,i*1.84,h+1,1.52,1.91,s*Math.PI/2)
  }
  roof(0,0,10.9,9.1,h+3.47,1.22,metal,.36);
  strip(-2.2,0,.12,.12,h+4.39,3.05,dark)
 }
 if(key==='radiohouse'||key==='airhut'){
  const radio=key==='radiohouse',h=body(0,0,15.3,8.2,1,radio?wood:aqua,5,{logs:true,skip:i=>i===2,step:3.48});
  porch(0,4.12,2.69,.67);roof(0,0,16.36,9.1,h,2.06,radio?slate:'#885646',.13);chimney(3.37,-.81,h+1.28);
  if(radio){
   for(const s of [-1,1]){
    strip(5.42*s,0,.26,.26,h+1.55,8.85,wood,0);
    for(const z of [-3.6,3.6])spar([5.42*s,h+9.9,0],[6.02*s,h+.53,z],.05,dark)
   }
   spar([-5.42,h+9.9,0],[0,h+9.51,0],.06,dark);spar([5.42,h+9.9,0],[0,h+9.51,0],.06,dark)
  }
 }
 if(key==='tent'){
  const cloth='#a99a6b';
  for(const s of [-1,1]){
   polygon([[s*4,0,-3],[s*4,0,3],[s*4,1.8,3],[s*4,1.8,-3]],cloth,.76);
   polygon([[-4.3,1.83,s*3.11],[4.3,1.83,s*3.11],[4.3,0,s*3.11],[-4.3,0,s*3.11]],cloth,.96);
   polygon([[-4.3,1.83,s*3.11],[4.3,1.83,s*3.11],[0,3.94,s*3.11]],cloth);
   polygon([[s*4.34,1.81,-3.22],[s*4.34,1.81,3.22],[0,3.98,3.22],[0,3.98,-3.22]],cloth,s>0?.96:1.12);
   for(const z of [-2.94,0,2.94]){
    spar([4.3*s,1.8,z],[5.53*s,.1,z],.058,trim);
    strip(5.53*s,z,.12,.12,0,.43,wood)
   }
   spar([.89*s,.06,3.2],[0,2.62,3.2],.1,ivory);
   polygon([[s*.97,.02,3.17],[0,.02,3.17],[0,2.61,3.17]],'#393634');
   for(let i=0;i<2;i++)plane(s*(2.5+i*.62),3.13,.53,.74,.57,0,glaze);
   strip(3.11*s,3.97,2.18,.41,.42,.15,wood);
   for(const k of [-1,1])strip(3.11*s+k*.91,3.97,.14,.39,0,.43,dark)
  }
 }
 if(key==='startdesk'){
  wall(0,0,12.4,7.2,0,1.18,stone);
  wall(0,0,12,7,1.18,4.52,'#d7ba88');porch(-4,3.52,2.47,1.2,false);
  band(1.69,3.54,2.29,7.79,5);
  for(const s of [-1,1])for(let i=-1;i<2;i++)windowAt(6.01*s,i*2,2.3,1.62,1.72,s*Math.PI/2);
  strip(0,0,13.34,8.17,4.43,.42,slate,0);
  strip(3.8,0,.13,.13,4.8,2.8,grey)
 }
 if(key==='aircentre'){
  const h=body(0,0,36,13,3,clay,12,{step:3.55,wh:1.81,win:2.09,skip:(i,j)=>i===4||i===5});
  wall(-3,6.61,6.1,.9,.42,h+.25,cream);porch(-3,7.14,5.6,.74);
  for(let i=1;i<=2;i++)band(-3,7.13,3.53*i+.88,4.8,4);
  strip(0,0,36.73,13.85,h,.34,slate,0);
  strip(-2,0,5.8,4.01,h+.34,1.91,stone);strip(7,.5,.12,.12,h+.34,2.64,dark,1)
 }
 if(ref.number){
  const small=ref.levels===1,n=ref.doors,w=small?(ref.number==='5'?13:14):ref.known?55.5:n===2?37:59,d=small?7:ref.known?11.2:10.7;
  const color=ref.known?'#b27a5f':({1:'#b48b63',3:'#ac794c',5:'#967551',6:'#698780'})[ref.number];
  const cols=small?6:n*(n===2?7:5);
  const h=body(0,0,w,d,ref.levels,color,cols,{wh:1.49,win:small?1.12:1.52,step:3.17,base:.66,logs:!ref.known,skip:(i,j)=>!j&&i%(cols/n)===Math.floor(cols/n/2)});
  for(let i=0;i<n;i++){
   const x=w*((i+.5)/n-.5);
   if(!small)wall(x,d/2+.24,2.85,.61,.18,3.47,ref.known?cream:color,1);
   porch(x,d/2+(small?.03:.57),small?2.16:2.83,.66);
   if(!ref.known)chimney(x+1.45,-1.2,h+1.29)
  }
  roof(0,0,w+.94,d+.97,h,small?1.74:2.38,ref.number==='6'?'#93573f':metal,small?.14:.064)
 }
 if(key==='jet40'||key==='heli')aircraft(key,{spar,wall,plane,strip,polygon})
}
// Display models of the civil fleet. Profiles run from nose (-x) to tail.
function aircraft(key,{spar,wall,plane,strip,polygon}){
 const red='#b34732',blue='#345e82',white='#eeeada',belly='#a0b0b3',glass='#334857',tyre='#32333a',alloy='#697f86',jet=key==='jet40';
 function lathe(profile,z,paint,n=16){
  const ring=([x,y,r,d])=>Array.from({length:n},(_,i)=>[x,y+Math.cos(i*2*Math.PI/n)*r,z+Math.sin(i*2*Math.PI/n)*(d??r)]);
  for(let i=1;i<profile.length;i++){
   const a=ring(profile[i-1]),b=ring(profile[i]);
   for(let j=0;j<n;j++){
    const k=(j+1)%n,shade=.91+.16*Math.cos((j+.5)*2*Math.PI/n);
    polygon([a[j],b[j],b[k],a[k]],typeof paint==='string'?paint:paint(i,j),shade)
   }
  }
 }
 function wheel(x,z,r){
  const pt=(i,d)=>[x+Math.sin(i*Math.PI/6)*r,r+Math.cos(i*Math.PI/6)*r,z+d];
  for(let i=0;i<12;i++){
   polygon([pt(i,-.13),pt(i,.13),pt(i+1,.13),pt(i+1,-.13)],tyre);
   for(const s of [-1,1])polygon([[x,r,z+.13*s],pt(i,s*.13),pt(i+1,s*.13)],tyre)
  }
  strip(x,z,r*.7,.28,r*.66,r*.68,alloy)
 }
 function foil(a,b,c,d,color){
  polygon([a,b,c,d],color);const e=[a,b,c,d].map(([x,y,z])=>[x,y-.105,z]);
  polygon(e,color,.7);for(let i=0;i<4;i++){const j=(i+1)%4;polygon([[a,b,c,d][i],[a,b,c,d][j],e[j],e[i]],color,.74)}
 }
 if(jet){
  lathe([[-10.15,1.98,.02],[-9.65,2.1,.64],[-8.75,2.27,1.01],[-7.55,2.44,1.25],[-6.3,2.46,1.38],[4.42,2.46,1.38],[7.38,2.71,1.06],[9.4,2.89,.54],[10.23,2.9,.05]],0,
   (i,j)=>i===3&&[2,3,12,13].includes(j)?glass:[3,12].includes(j)?blue:j>=5&&j<=10?belly:white);
  for(const s of [-1,1]){
   for(let i=0;i<10;i++){
    const u=-6.3+i*.98;
    plane(u,1.39*s,.48,2.48,.5,s<0?Math.PI:0,white,1);
    plane(u,1.42*s,.35,2.55,.36,s<0?Math.PI:0,'#172a35',1)
   }
   foil([-3.5,1.72,s],[1.37,1.72,s],[1.48,2.41,12.41*s],[-.23,2.41,12.41*s],belly);
   foil([-.25,2.42,12.08*s],[1.49,2.42,12.08*s],[1.49,2.44,12.55*s],[-.16,2.44,12.55*s],red);
   foil([6.88,6.2,s*.06],[9.72,6.2,s*.06],[10.02,6.39,s*4.8],[8.49,6.39,s*4.8],white);
   foil([5,2.75,1*s],[7.34,2.73,1*s],[7.34,2.89,2.24*s],[5,2.89,2.24*s],alloy);
   lathe([[4.33,2.9,0],[4.34,2.9,.58],[4.61,2.9,.63],[7.75,2.9,.61],[8.27,2.9,.43],[8.29,2.9,0]],s*2.15,(i,j)=>i===1||i===5?glass:i===2?alloy:white,12);
   spar([.66,1.67,s*2.12],[.72,.38,s*2.23],.16,alloy);wheel(.72,2.23*s,.4);
   polygon([[5.94,3.54,.095*s],[9.11,2.9,.095*s],[9.65,6.55,.095*s],[7.88,6.55,.095*s]],white);
   polygon([[7.37,5.67,.11*s],[9.54,5.67,.11*s],[9.65,6.55,.11*s],[7.88,6.55,.11*s]],red)
  }
  lathe([[5.75,4.2,0],[5.76,4.2,.56],[7.81,4.2,.57],[9.42,3.26,.48],[9.44,3.26,0]],0,(i)=>i===1||i===4?glass:white);
  spar([-7,1.54,0],[-7.01,.31,0],.14,alloy);wheel(-7.01,0,.33)
 }else{
  lathe([[-6,2.34,.04],[-5.66,2.34,.95],[-4.57,2.48,1.31,1.27],[-3.4,2.96,1.92,1.48],[-2.25,2.88,1.97,1.49],[1.29,2.82,1.85,1.5],[3.3,3.49,.96],[4.1,3.62,.52]],0,
   (i,j)=>i===1?alloy:(i===3||i===4)&&(j<=2||j>=13)?glass:j===4||j===11?red:j>4&&j<11?belly:white);
  lathe([[2.24,3.62,.68],[4.34,3.77,.5],[9.59,4.72,.26],[10.35,5.61,.14]],0,white);
  for(const s of [-1,1]){
   for(let i=0;i<4;i++)plane(-2.44+i*.96,s*1.52,.5,2.73,.63,s<0?Math.PI:0,glass,1);
   for(const x of [-4.25,1.35]){
    const z=(x<0?1.18:2.06)*s;spar([x,2.25,s*.84],[x,.38,z],.17,alloy);wheel(x,z,x<0?.29:.41);
    spar([x-.63,1.4,.51*s],[x,.41,z],.1,alloy)
   }
   foil([6.97,4.22,0],[7.9,4.33,0],[7.94,4.27,2.21*s],[7.12,4.16,2.21*s],red)
  }
  strip(-1.22,0,.21,.21,4.38,1.4,alloy,0);
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2+.24,pt=(r,w)=>[-1.22+Math.cos(a)*r-Math.sin(a)*w,5.78-r*.035,Math.sin(a)*r+Math.cos(a)*w];
   foil(pt(.04,-.2),pt(.04,.2),pt(10.21,.26),pt(10.21,-.26),alloy);
   foil(pt(10.21,-.26),pt(10.21,.26),pt(10.52,.26),pt(10.52,-.26),red)
  }
  for(let i=0;i<3;i++){const a=i*2*Math.PI/3;spar([10.3,5.58,.3],[10.3+1.53*Math.cos(a),5.58+1.53*Math.sin(a),.3],.15,red,0)}
 }
}

// A diagram of the Soviet airfield. The surveyed post-1991 axis is a separate,
// optional comparison overlay. Both have independent ground hit areas.
const pavedAirportRoads=new Set(airportRoads.map(r=>r[2]));
const fieldBearing=Math.atan2(stripEnds[1][1]-stripEnds[0][1],stripEnds[1][0]-stripEnds[0][0]);
const fieldAxis=x=>stripEnds[0][1]+(x-stripEnds[0][0])*Math.tan(fieldBearing);
function airfieldSurface(){
 if(!visible(-188,-39,40))return;
 c.save();
 if(opts.approx&&opts.year>=1941){
  const corners=box(-188.5,-41.04,50.07,1.53,fieldBearing);
  const chalk=night?'#9ca8a9':'#f6edd1';
  const base=winter?'#abb5ba':twilight?'#56585e':'#ac9877';
  poly(ground(corners),base);
  c.setLineDash([6,5]);line(ground([...corners,corners[0]]),chalk,1.15);c.setLineDash([]);
  for(const s of [-1,1]){
   const lane=stripEnds.map(([x,z])=>[x,z+s*.24]);
   line(ground(lane),'#5143332b',clamp(px*.14,.25,18));
   for(const [x,z] of stripEnds)poly(ground(box(x,z+s*.62,.36,.19,fieldBearing)),chalk)
  }
  if(opts.year>=1948){
   poly(ground(box(-180.07,-33.5,12.7,3.54,fieldBearing)),winter?'#c3cdd1':twilight?'#57545a':'#b6a58c');
   poly(ground([[-185.8,-33.8],[-184.6,-33.68],[-189.8,fieldAxis(-189.8)+.78],[-191,fieldAxis(-191)+.78]]),base);
   for(let i=0;i<5;i++){
    const x=-185.48+2.53*i,z=-33.49+(x+180.07)*.083;
    line(ground([[x,z-.96],[x-.12,z+.71]]),'#f8eaca76',clamp(px*.04,.7,6))
   }
  }
 }
 if(opts.modernAxis){
  c.setLineDash([9,5]);line(ground(airfieldData.runway),night?'#65e7e8':'#185f72',2.45);c.setLineDash([]);
  const [x,y]=project(...airfieldData.runway[2]);
  tagAt(x,y-8,'11/29 · современная ось')
 }
 c.restore()
}
function airportHit(x,z,y){
 if(area!=='city')return false;
 if(opts.modernAxis&&x>=airfieldData.runway[0][0]&&x<=airfieldData.runway.at(-1)[0]&&Math.abs(z-airfieldData.runway[0][1]-(x-airfieldData.runway[0][0])*Math.tan(fieldBearing))<.7)return true;
 return opts.approx&&y>=1941&&x>=stripEnds[0][0]&&x<=stripEnds[1][0]&&Math.abs(z-fieldAxis(x))<.79
}
// A small civil biplane follows the illustrated strip, with a timed roll-out,
// acceleration and climb. No live feed or historical timetable is implied.
function flightSample(t){
 const phase=((t%68)+68)%68,back=phase>=34,u=phase%34;
 const sigmoid=v=>v*v*(3-2*v);
 const roll=clamp((u-5)/16,0,1);
 const d=u<=5?0:u<=21?34*roll*roll:34+4.25*(u-21);
 const x=back?-166-d:-211+d;
 const lift=Math.max(0,d-17);
 return {x,z:fieldAxis(x),h:.054+.17*lift*clamp(lift/8,0,1),a:fieldBearing+(back?Math.PI:0),
  opacity:sigmoid(clamp(u/2,0,1))*sigmoid(clamp((34-u)/3,0,1))}
}
function airfieldFlight(t){
 const {x,z,h,a,opacity}=flightSample(t);
 if(!visible(x,z,2+h))return;
 const [u,v,k]=project(x,z,h);
 if(u< -k||v< -k||u>W+k||v>H+k)return;
 const cs=Math.cos(a),sn=Math.sin(a),s=clamp(1.7/k,.042,.12);
 const pt=(i,j,y=0)=>project(x+s*(i*cs-j*sn),z+s*(j*cs+i*sn),h+y*s);
 const wing=[[-2,-6.8],[.23,-6.92],[1.14,-6.44],[1.14,6.44],[.23,6.92],[-2,6.8]];
 const hull=[[-5,-.17],[-1.3,-.74],[3,-.71],[3.58,-.38],[3.58,.38],[3,.71],[-1.3,.74],[-5,.17]];
 const paint=night?'#c5974b':'#e7b554',deep=night?'#2a3544':'#67462e';
 const layer=(path,y,color)=>poly(path.map(([i,j])=>pt(i,j,y)),color,deep,.55,g);
 g.save();g.globalAlpha=opacity;
 for(const p of [hull,wing])poly(p.map(([i,j])=>pt(i,j,-h/s)),'#31293345',null,0,g);
 layer(wing,-.54,paint);layer(hull,0,night?'#a1aeb5':'#ece9d7');
 layer([[-5.34,-2.36],[-3.63,-1.87],[-3.63,1.87],[-5.34,2.36]],0,paint);
 poly([pt(-5.13,0),pt(-5.06,0,1.91),pt(-4.3,0,1.88),pt(-3.16,0)],'#ad4d3e',deep,.6,g);
 for(const side of [-1,1]){
  line([pt(-.85,side*4.75,-.54),pt(-.85,side*4.75,1.08)],deep,1,g);
  line([pt(.52,side*4.75,-.54),pt(.52,side*4.75,1.08)],deep,1,g)
 }
 layer(wing,1.08,paint);layer([[1.2,-.57],[2.12,-.42],[2.12,.42],[1.2,.57]],.6,'#304955');
 const r=t*31;line([pt(3.64,-1.41*Math.cos(r),-1.41*Math.sin(r)),pt(3.64,1.41*Math.cos(r),1.41*Math.sin(r))],deep,1.2,g);
 g.restore()
}
