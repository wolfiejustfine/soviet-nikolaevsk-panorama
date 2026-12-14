'use strict';
// An original image remains in its <img>. The inspection controls only change
// the viewport. The 3D focus follows a separate point on the matching mesh.
const stationReader=(()=>{
 let mode='photos',index=0,detail=0,yaw=0,pitch=0,zoom=1,slide=50,frame=0,last=null;
 const get=()=>terminalViews[index];
 const dialog=()=>$('station');
 const hash=()=> '#terminal/'+(mode==='photos'?get().id:mode)+(detail?'/'+detail:'');
 const save=()=>history.replaceState(null,'',hash());
 const pressed=(el,on)=>el.setAttribute('aria-pressed',String(!!on));
 const render=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)};
 const currentDetail=()=>mode==='photos'&&detail?get().details[detail-1]:null;
 const anchor=()=>currentDetail()?.slice(4)||get().focus;
 function positionPhoto(){
  if(mode!=='photos')return;
  const pic=$('stPhoto'),box=$('stPhotoBox'),w=box.clientWidth,h=box.clientHeight;
  if(!pic.naturalWidth||!w||!h)return;
  const [_,x,y,k]=currentDetail()||[null,.5,.5,1];
  const scale=Math.min(w/pic.naturalWidth,h/pic.naturalHeight)*k;
  const width=pic.naturalWidth*scale,height=pic.naturalHeight*scale;
  const align=(size,total,center)=>size<=total?(total-size)/2:clamp(total/2-size*center,total-size,0);
  Object.assign(pic.style,{width:width+'px',height:height+'px',left:align(width,w,x)+'px',top:align(height,h,y)+'px'})
 }
 function draw(){
  if(!dialog().open)return;
  positionPhoto();
  const el=$('stCanvas'),w=el.clientWidth,h=el.clientHeight;
  if(!w||!h)return;
  const ratio=Math.min(2,Math.max(1,devicePixelRatio||1)),q=el.getContext('2d');
  el.width=Math.round(w*ratio);el.height=Math.round(h*ratio);q.scale(ratio,ratio);
  const a=Math.cos(yaw*rad),b=Math.sin(yaw*rad),s=Math.sin(pitch*rad),t=Math.cos(pitch*rad);
  const wrap=mode==='hall',pair=mode==='compare';
  const base=wrap?makeMiniature('canteen'):pair?makeMiniature('terminal'):photoModel(index);
  const faces=wrap?base.surfaces:pair?null:photoSurfaces(index);
  // One camera for both halves of a comparison, including the ground level.
  const transform=([x,y,z])=>[a*x+b*z,s*(a*z-b*x)-t*y,t*(a*z-b*x)+s*y];
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  for(const f of pair?base.surfaces:faces)for(const p of f.p){
   const [u,v]=transform(p);left=Math.min(u,left);right=Math.max(u,right);
   top=Math.min(top,v);bottom=Math.max(bottom,v)
  }
  const target=mode==='photos'?anchor():null;
  const [u0,v0]=target?transform(target):[(left+right)*.5,(top+bottom)*.5];
  const fit=Math.min(w*.90/(right-left),h*(pair?.74:wrap?.79:.73)/(bottom-top));
  // Match framing even in portrait layouts. The source image is never warped.
  const pic=$('stPhoto'),frameWidth=pic.naturalHeight?Math.min(w,h*pic.naturalWidth/pic.naturalHeight):w;
  const k=zoom*(!target?fit:!detail?frameWidth/target[3]:Math.min(fit*target[3],w*.86/2.1,h*.72/1.53));
  const projectPoint=p=>{const [u,v,d]=transform(p);return [w*.5+(u-u0)*k,h*(pair?.53:.494)+(v-v0)*k,d]};
  const paint=(list,x,width)=>{
   if(!width)return;
   q.save();q.beginPath();q.rect(x,0,width,h);q.clip();
   // Single silhouette avoids dark patches where columns overlap the roof.
   q.beginPath();
   for(const f of list)if(!f.detail){
    const p=f.p.map(([x,y,z])=>projectPoint([x+y*.52,0,z+y*.29]));
    const dir=p.reduce((sum,[u,v],j)=>sum+u*p[(j+1)%p.length][1]-v*p[(j+1)%p.length][0],0);
    path(q,dir<0?p.reverse():p)
   }
   q.fillStyle='#59442a28';q.fill();
   paintMiniature(q,list,projectPoint,w,h,2,0,false,Math.min(2.2,Math.sqrt(2950000/(w*h))));
   q.restore()
  };
  if(pair){
   const split=w*slide/100;
   paint(yardFaces(base.surfaces,1952),0,split);paint(yardFaces(base.surfaces,1991),split,w-split)
  }else paint(faces,0,w)
 }
 function reset(){
  const view=get();
  if(mode==='hall')[yaw,pitch]=[[21,44],[0,88],[-22,25]][detail];
  else if(mode==='compare')[yaw,pitch]=[[0,5],[-29,17],[29,17]][detail];
  else {yaw=view.yaw;pitch=view.pitch}
  zoom=1;render()
 }
 function choose(n){
  detail=n;
  [...$('stDetails').children].forEach((el,i)=>pressed(el,i===n));
  if(mode==='compare')$('stCaption').textContent='Передвиньте разделитель. В 1952 году над входом виден балкон. Для 1991 года вход восстановлен по июльскому снимку, верхний этаж — по недатированному общему виду. Масштаб для сравнения условный.';
  else if(mode==='hall')$('stCaption').textContent=[
   'В 1957 году в новом здании аэровокзала открылась столовая на 40 мест. Так указано в записи № 355. Точный план зала неизвестен.',
   'Десять столов по четыре стула дают 40 мест. Это один из возможных вариантов расстановки. Размеры зала, этаж и положение окон неизвестны.',
   'Стойка, посуда, цвета и отделка показаны условно. В летописи подтверждены открытие столовой в 1957 году и её вместимость. Год ввода самого здания не указан.'
  ][n];
  else $('stCaption').textContent=n?get().captions[n-1]:get().note;
  save();reset()
 }
 function update(n=0){
  dialog().dataset.mode=mode;
  const view=get(),photos=mode==='photos',pair=mode==='compare',hall=mode==='hall';
  pressed($('stViews'),photos);pressed($('stCompare'),pair);pressed($('stHall'),hall);
  $('stationTitle').textContent=photos?'Аэровокзал':pair?'Фасады 1952 и 1991 годов':'Столовая на 40 мест';
  $('stPhotoBox').hidden=!photos;
  $('stVeil').hidden=!pair;$('stCanvas').tabIndex=pair?-1:0;
  $('stModelLabel').textContent=hall?'Условный разрез зала':'Модель по снимку';
  if(photos){
   const [file,caption]=terminalStudy.photos[index];
   $('stPhoto').src=file;$('stPhoto').alt=caption;$('stDate').textContent=view.date+' · '+view.name;
   [...$('stStrip').children].forEach((el,i)=>pressed(el,i===index));
  }
  const bar=$('stDetails');bar.replaceChildren();
  const labels=photos?['Весь кадр',...view.details.map(d=>d[0])]:pair?['Прямо','Справа','Слева']:['Общий вид','Расстановка мест','Раздача'];
  labels.forEach((v,i)=>btn(bar,v,()=>choose(i),'stDet'));
  const anchor=$('stSource'),action=$('stMap'),year=terminalStudy.photoYears[index];
  anchor.textContent=hall?'Запись № 355':pair?'История аэропорта':'Оригинал снимка';
  anchor.href=hall?canteenRecord.source[1]:pair?airHistory[1]:terminalStudy.photoLinks[index][1];
  action.textContent=hall?'На карте · 1957':pair?'Сравнить на карте':year?'На карте · '+year:'К сравнению фасадов';
  action.onclick=()=>{
   if(photos&&!year){mode='compare';update();return}
   dialog().close();
   if(pair)compareYard(terminalStudy);
   else goPlace(byId.get(hall?canteenRecord.id:year===1952?terminalStudy.id:terminalStudy.also[0]),hall?1957:year)
  };
  last=null;choose(n>=0&&n<labels.length&&Number.isInteger(n)?n:0)
 }
 function open(id='front',n=0){
  const wasOpen=dialog().open;
  if(!wasOpen){
   pause();stopRide();endPair();move=null;clearTimeout(saveTimer);
   if($('architecture').open)$('architecture').close();
   dialog().showModal()
  }
  if(id==='compare'||id==='hall')mode=id;
  else{mode='photos';index=Math.max(0,terminalViews.findIndex(v=>v.id===id))}
  slide=50;$('stScrub').value=50;$('stLine').style.left='50%';
  dialog().scrollTop=0;update(n)
 }
 function install(){
  const el=$('stCanvas'),d=dialog();
  $('stExit').onclick=()=>d.close();
  d.onclose=()=>{if(location.hash.startsWith('#terminal'))saveSoon()};
  $('stViews').onclick=()=>open(get().id);
  $('stHall').onclick=()=>open('hall');$('stCompare').onclick=()=>open('compare');
  $('stScrub').oninput=e=>{slide=+e.target.value;$('stLine').style.left=slide+'%';render()};
  $('stPhoto').onload=render;
  terminalViews.forEach((view,i)=>{
   const label=view.name+' · '+view.date;
   const el=btn($('stStrip'),label,()=>open(view.id),'stThumb','<img alt="" src="'+terminalStudy.photos[i][0]+'"><span>'+view.name+'<small>'+view.date+'</small></span>');
   el.title=label;el.setAttribute('aria-label',label)
  });
  const scale=step=>{zoom=clamp(zoom*step,.53,2.4);render()};
  $('stLess').onclick=()=>scale(.8);$('stMore').onclick=()=>scale(1.25);
  $('stReset').onclick=reset;
  el.onwheel=e=>{if(mode==='compare')return;e.preventDefault();scale(e.deltaY>0?.90:1.11)};
  el.onpointerdown=e=>{if(mode==='compare')return;last=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)};
  el.onlostpointercapture=()=>last=null;
  el.onpointermove=e=>{
   if(!last||!el.hasPointerCapture(e.pointerId))return;
   yaw+=(e.clientX-last[0])*.39;pitch=clamp(pitch+(e.clientY-last[1])*.33,2,89);
   last=[e.clientX,e.clientY];render()
  };
  el.onkeydown=e=>{
   const delta={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowDown:[0,-5],ArrowUp:[0,5]}[e.key];
   if(!delta)return;
   e.preventDefault();yaw+=delta[0];pitch=clamp(pitch+delta[1],2,89);render()
  };
  addEventListener('resize',()=>{if(d.open)render()})
 }
 return {open,install}
})();
