// Moving paper miniatures. The map supplies the current projection, while traffic
// repaints its own transparent layer without rendering the terrain a second time.
function createAtlasTraffic(stage,control){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.className='atlas-traffic';canvas.setAttribute('aria-hidden','true');stage.append(canvas);
 const sprites={};
 function part(shape,color,edge){
  const path=new Path2D(shape);ctx.fillStyle=color;ctx.fill(path);
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=.85;ctx.stroke(path)}
 }
 function miniature(type){
  // Paint once at double resolution; in the illustrations the bow/nose faces right.
  canvas.width=120;canvas.height=80;ctx.setTransform(2,0,0,2,62,40);
  if(type==='plane'){
   part('M-16 -2 L-20 -9 L-16 -9 L-10 -3 L-1 -3 L-7 -16 L-2 -15 L8 -3 Q18 -3 20 0 Q19 3 8 3 L-2 15 L-7 16 L-1 3 L-10 3 L-16 9 L-20 9 L-16 2Z','#ede1bd','#534b40');
   part('M-14 0 L18 0 Q17 2 7 2 L-13 2Z','#ae5140');
   part('M-5 -14 L-2 -13 L0 -10 L-3 -10Z M-5 14 L-2 13 L0 10 L-3 10Z','#9a4a39');
   part('M11 -2L15 -1L15 0L11 0Z','#516471');
  }else if(type==='om5'){
   part('M-21 -4 L10 -4 Q16 -3 21 0 Q16 6 8 7 L-18 7Z','#474e49','#494036');
   part('M-19 -5 L8 -5 L16 -1 L8 3 L-18 3Z','#ede2c6','#746755');
   part('M-16 -8 L4 -8 L10 -4 L-16 -2Z','#faf1d8','#837766');
   part('M2 -9 L8 -9 L13 -5 L6 -5Z','#b99a70','#705b46');
   part('M-6 -9 L-6 -13 L-3 -13 L-3 -9Z','#99523b');
   for(let x=-15;x<5;x+=4)ctx.fillRect(x,-1,2.4,1.8);
   part('M-20 4 L12 4 L8 6 L-19 6Z','#a85a40');
  }else if(type==='meteor'){
   part('M-18 -3 Q-8 -7 7 -5 Q16 -4 22 0 Q13 5 5 5 L-17 4Z','#e7daba','#544e40');
   part('M-18 2 Q5 5 21 0 Q13 6 1 6 L-17 4Z','#9d5238');
   part('M-12 -3 Q1 -6 11 -3 L15 0 L-12 1Z','#536c70');
   part('M-11 -3 L5 -4 L9 -3 L-11 -1Z','#e9dfc3');
   part('M-12 5 L-10 8 L-7 8 L-9 5Z M9 4 L11 7 L14 6 L12 3Z','#594e43');
  }else{
   part('M-18 -5 L8 -5 Q16 -4 21 0 Q13 7 4 7 L-17 6Z','#8a5843','#49483d');
   part('M-16 -4 L8 -4 L17 0 L6 3 L-16 3Z','#dbcaaa');
   part('M-12 -5 L6 -5 L9 -1 L-12 1Z','#f4e7cd','#736757');
   part('M-11 0 L8 -2 L8 0 L-11 2Z','#586c6a');
   part('M-3 -5 L-3 -10 L0 -10 L1 -5Z','#8a4433');
  }
  const stamp=document.createElement('canvas');stamp.width=120;stamp.height=80;
  stamp.getContext('2d').drawImage(canvas,0,0);sprites[type]=stamp;
  ctx.resetTransform();ctx.clearRect(0,0,120,80);
 }
 ['ship','om5','meteor','plane'].forEach(miniature);
 function track(points){
  let total=0;const marks=[0];
  for(let i=1;i<points.length;i++){total+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);marks.push(total)}
  return function sample(f){
   const d=Math.min(1,Math.max(0,f))*total;let i=1;
   while(i<marks.length-1&&marks[i]<d)i++;
   const a=points[i-1],b=points[i],k=(d-marks[i-1])/(marks[i]-marks[i-1]);
   return [a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])];
  };
 }
 const regionalTrack=points=>track(points.map(p=>regionPoint(...p)));
 const main=historicalRoutes.find(r=>r.kind==='water'&&r.towns.includes('mago-port'));
 const cross=historicalRoutes.find(r=>r.kind==='water'&&r.towns.includes('podgornoe'));
 const river=regionalTrack(main.points),ferry=regionalTrack(cross.points);
 const near=track([[-140,61],[-86,66],[-39,70],[1,67],[48,56],[88,42],[143,35]]);
 const fast=track([[-135,76],[-90,79],[-40,81],[8,77],[48,69],[90,56],[138,52]]);
 const sky=track([[-156,43],[-63,17],[9,-1],[78,-19],[156,-45]]);
 const coast=regionalTrack([[139.6,52.46],[140.11,52.86],[140.65,53.15],[141.31,53.38],[141.82,53.49]]);
 const mining=regionalTrack([[140.65,53.15],[140.46,53.40],[140.19,53.68],[139.93,53.93]]);
 const fleet=[
  ['ship',1928,near,river,42,7,.55,false],
  ['ship',1928,near,river,50,12,.17,true],
  ['plane',1930,sky,coast,17,14,.32,false],
  ['meteor',1967,fast,river,23,9,.62,true],
  ['plane',1981,sky,mining,18,16,.68,true],
  ['om5',1982,track(cross.points.map(p=>cityPoint(...p))),ferry,39,5,.86,false]
 ];
 let view=null,time=0,last=null,frame=0,enabled=true;
 let selected=-1,targets=[];
 const card=document.getElementById('trafficCard');
 function close(){selected=-1;card.hidden=true}
 document.getElementById('trafficClose').onclick=()=>{close();sync()};
 const chronology='https://wolfiejustfine.github.io/nikolaevsk-sovet/';
 function details(id,year){
  const type=fleet[id][0];
  if(type==='om5')return ['Теплоход «ОМ-5»','Николаевск — Подгорное','5 км · 30 минут. Ежедневно в навигацию по расписанию 1982–1983 годов.','https://djvu.online/file/IBgbPJQai2TSD'];
  if(type==='meteor')return year>=1984
   ? ['«Метеор-178»','Хабаровск — Николаевск-на-Амуре','В летописи за 1984 год указаны 28 часов пути и 120 пассажиров.',chronology+'1984.html#e617']
   : ['Теплоход «Метеор»','Хабаровск — Николаевск-на-Амуре','В 1967 году с открытием скоростной линии время в пути сократилось вдвое.',chronology+'1967.html#e446'];
  if(type==='plane')return fleet[id][1]===1981
   ? ['Местный авиарейс','Николаевск — Многовершинный','Регулярные пассажирские рейсы открылись в 1981 году.',chronology+'1981.html#e593']
   : ['Гражданская авиация','Хабаровск — Николаевск — Оха','Регулярная воздушная линия открылась в 1930 году.',chronology+'1930.html#e74'];
  return ['Судоходство на Амуре','Николаевск и порт Маго','В путеводителе 1928 года описаны заходы морских пароходов в Маго для вывоза леса.',chronology+'1928.html#e1051'];
 }
 function pick(event){
  if(!view||!enabled)return false;
  const rect=canvas.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;
  let nearest=null,distance=event.pointerType==='touch'?27:20;
  for(const item of targets){
   const d=Math.hypot(item.x-x,item.y-y);
   if(d<=distance){nearest=item;distance=d}
  }
  if(!nearest){if(selected>=0){close();sync()}return false}
  selected=nearest.id;
  const [title,line,note,url]=details(selected,view.year);
  document.getElementById('trafficTitle').textContent=title;
  document.getElementById('trafficLine').textContent=line;
  document.getElementById('trafficDetails').textContent=note;
  document.getElementById('trafficSource').href=url;
  card.hidden=false;sync();return true;
 }
 function paint(){
  const {screen,regional,wide,w,h,year}=view;
  const ratio=Math.min(2,devicePixelRatio||1);
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
  const origin=cityPoint(140.47,53);
  function project(p){
   if(regional||!wide)return screen(p[0],0,p[1]);
   return screen(origin[0]+p[0]*1000/27,0,origin[1]+p[1]*1000/27);
  }
  targets=[];
  if(selected>=0){
   const path=fleet[selected][wide?3:2];
   ctx.save();ctx.beginPath();
   for(let j=0;j<=96;j++){
    const [x,y]=project(path(j/96));if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y);
   }
   ctx.setLineDash([6,4]);ctx.strokeStyle='#ffedbd';ctx.lineWidth=4;ctx.stroke();
   ctx.strokeStyle='#9a4933';ctx.lineWidth=2;ctx.stroke();ctx.restore();
  }
  for(const [id,item] of fleet.entries()){
   const [type,start,local,far,duration,rest,offset,startsInReverse]=item;
   if(year<start)continue;
   const shuttle=type==='om5',legLength=duration+rest,elapsed=time+offset*duration;
   const reverse=shuttle?Math.floor(elapsed/legLength)%2===1:startsInReverse;
   const f=(elapsed%legLength)/duration;
   if(f>=1&&!shuttle&&selected!==id)continue;
   const fraction=Math.min(1,f);
   const progress=shuttle?(1-Math.cos(Math.PI*fraction))/2:fraction;
   const sample=wide?far:local,t=reverse?1-progress:progress;
   const [x,y]=project(sample(t)),a=project(sample(t-.006)),b=project(sample(t+.006));
   if(x< -45||x>w+45||y< -45||y>h+45)continue;
   const flying=type==='plane',size=wide?.68:.94;
   const opacity=shuttle||selected===id?1:Math.min(1,f*18,(1-f)*18);
   if(opacity>.15)targets.push({x,y:flying?y-12*size:y,id});
   ctx.save();ctx.globalAlpha=opacity;
   ctx.translate(x,y);
   if(flying){ctx.fillStyle='#504b413b';ctx.beginPath();ctx.ellipse(4,4,8*size,2.5*size,0,0,2*Math.PI);ctx.fill();ctx.translate(0,-12*size)}
   const dx=reverse?a[0]-b[0]:b[0]-a[0],dy=reverse?a[1]-b[1]:b[1]-a[1];
   const heading=Math.atan2(dy,dx);
   ctx.scale(size,size);
   if(!flying){
    const wake=type==='meteor'?28:17;
    ctx.save();ctx.rotate(heading);
    ctx.strokeStyle='#f8efd5aa';ctx.lineWidth=1.1;ctx.beginPath();
    for(const sign of [-1,1]){ctx.moveTo(-14,sign*2);ctx.quadraticCurveTo(-20,sign*4,-14-wake,sign*7)}
    if(f<1)ctx.stroke();
    ctx.restore();
    // Ships are side elevations. Mirror the bow independently of the wheelhouse's vertical axis.
    const facing=dx<0?-1:1;
    ctx.scale(facing,1);
    ctx.rotate(Math.max(-Math.PI/5,Math.min(Math.PI/5,Math.atan2(dy,Math.abs(dx)))));
   }else ctx.rotate(heading);
   if(selected===id){
    ctx.beginPath();ctx.ellipse(0,0,24,17,0,0,Math.PI*2);ctx.strokeStyle='#913e2a';ctx.lineWidth=1.6;ctx.stroke();
   }
   ctx.drawImage(sprites[type],-31,-20,60,40);ctx.restore();
  }
 }
 function animate(now){
  frame=0;if(!view||!enabled||document.hidden||view.reduced){last=null;return}
  if(last===null||now-last>=40){if(last!==null)time+=Math.min(.2,(now-last)/1000);last=now;paint()}
  frame=requestAnimationFrame(animate);
 }
 function sync(){
  canvas.style.display=view&&enabled?'block':'none';
  const running=view&&enabled&&!document.hidden&&!view.reduced&&view.year>=1928;
  if(!running){
   cancelAnimationFrame(frame);frame=0;last=null;
  }
  if(view&&enabled&&!document.hidden)paint();
  if(running&&!frame)frame=requestAnimationFrame(animate);
 }
 control.onclick=()=>{enabled=!enabled;if(!enabled)close();control.setAttribute('aria-pressed',String(enabled));sync()};
 document.addEventListener('visibilitychange',sync);
 function update(active,regional,wide,screen,w,h,year,reducedMotion){
  if(!active||view?.year!==year)close();
  control.hidden=!active;view=active?{regional,wide,screen,w,h,year,reduced:reducedMotion}:null;sync();
 }
 return {update,pick};
}
