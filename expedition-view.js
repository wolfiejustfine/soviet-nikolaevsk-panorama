'use strict';
// Each itinerary uses existing place IDs. Shared stops keep their local navigation
// when entered from the Mnogovershinny tour instead of the cross-district trail.
const fieldTrip=(()=>{
 const {tracks,keyToId:keys,many,S,P,R,M}=expedition;
 const title='По следам геологов',prefix='#geologists';
 const towns=[S,P,R,M].map(k=>riverPlaces.find(t=>t.id===(k===R?'krasnoe':k)));
 const coords=towns.map(t=>regionPoint(t.lon,t.lat));
 const targets=new Set(Object.values(keys));
 const segment={
  base:'Сусанино · первая база',order:'Из Сусанино в Красное',control:'Красное · строительство',
  chief:'В Многовершинный',reunion:'После раздела · Красное'
 };
 let current='all',active=null;
 const list=tr=>tracks[tr][1];
 const at=(tr,id)=>list(tr).findIndex(s=>s.id===id);
 const trackFor=e=>mode==='expedition'&&at(current,e.id)>=0?current:undefined;
 const hash=()=>mode==='expedition'?prefix+(current==='all'?'':'/'+current)+(area==='district'?'':'/map'):
  mode==='record'&&active?.id===selected?.id&&active?.year===opts.year?prefix+'/'+current+'/'+active.key:'';
 function fit(){
  if(mode!=='expedition')return;
  const small=W<=700,top=small?157:115,bottom=small?panel.getBoundingClientRect().top-26:H-116;
  const right=small?W:W-404;
  const f=Math.max(H*1.02,Math.min(H*1.52,W*1.55));
  if(area==='district'){
   const k=Math.max(.56,Math.min((bottom-top)/146,(right-56)/103));
   Object.assign(cam,{x:-5+(W-right)/2/k,z:-40+(H-top-bottom)/2/k,d:f/k,a:0,p:86})
  }else{
   const [x,z]=current==='base'?[.6,-.2]:[-.5,.25];
   const scale=Math.min(right/(current==='base'?12:15),Math.max(120,bottom-top)/11);
   const d=f/scale;
   Object.assign(cam,{x:x+d*villageOffset(),z:z+(H-top-bottom)/2/scale,d,a:0,p:66})
  }
  move=null;dirty=true
 }
 function open(tr='all',focus='',local=false){
  current=Object.hasOwn(tracks,tr)?tr:'all';
  const stops=list(current),r=stops.find(s=>s.key===focus);
  pause();stopRide();close();deselect();changeArea(local?stops[0].sheet:'district');
  opts.labels=true;
  if(local){
   opts.approx=opts.buildings=true;
   if(!contextChoice)opts.context=false
  }
  setYear(local&&current==='base'?1959:r?.year||stops[0].year,false);
  showPanel('expedition',title);
  const tabs=document.createElement('div');tabs.className='tripTabs';out.append(tabs);
  for(const [key,[name]] of Object.entries(tracks)){
   const tab=btn(tabs,name,()=>open(key,'',key==='base'||key==='yard'),'choice');
   tab.setAttribute('aria-pressed',String(key===current))
  }
  add('<div class="tripSub">'+stops[0].year+(stops.at(-1).year===stops[0].year?'':'–'+stops.at(-1).year)+' · '+stopCount(stops.length)+'</div>');
  const intro={
   all:'Как переезжала Нижне-Амурская экспедиция. Пунктир связывает места событий. Выбери село или начни с первой конторы.',
   labs:'Две лаборатории у Половинки, казарма на Флотской и перевод на Вершинку. Новая лаборатория 1985 года показана отдельно.',
   base:'База в Ульчском районе. В 1958 году здесь заработали мастерские, к весне 1959-го стояли 30 жилых домов.',
   yard:'В 1972–1974 годах в Красном строили гаражи и цеха. Пунктиром отмечены условные места построек.'
  };
  add('<p class="tripIntro">'+intro[current]+'</p>');
  const start=r||stops[0];
  btn(out,(r?'Продолжить':'Начать')+' · '+start.title,()=>visit(current,start.key),'tripStart');
  if(local)btn(out,'К карте переездов',()=>open(),'archAccess');
  else if(['base','yard'].includes(current))btn(out,'Показать все постройки рядом',()=>wide(current),'archAccess');
  let chosen=null;
  for(const s of stops){
   const heading=current==='all'?segment[s.key]:current==='labs'&&s.key==='newlab'?'Отдельное здание · Красное':null;
   if(heading)add('<h3>'+heading+'</h3>');
   const label=current==='base'||current==='yard'?'':'<small>'+s.town+'</small>';
   const row=btn(out,s.title,()=>visit(current,s.key),'row tripStop','<b>'+s.year+'</b><span>'+s.title+label+'</span>');
   if(s===r){row.setAttribute('aria-current','step');chosen=row}
  }
  add('<small>На общей карте линии связывают места событий. Точный путь переезда и трасса полётов неизвестны.</small>');
  link('1957 · создание экспедиции',yearURL(1957,1007));
  btn(out,'Скопировать ссылку',copyView,'action');
  btn(out,'Весь район',district,'action');
  fit();
  if(chosen&&W>700&&chosen.offsetTop>panel.clientHeight-64)panel.scrollTop=chosen.offsetTop-panel.clientHeight*.46;
  saveSoon()
 }
 function wide(tr){
  open(tr,'',true)
 }
 function visit(tr,key){
  const s=list(tr).find(s=>s.key===key);
  if(!s){open(tr);return}
  current=tr;opts.labels=true;
  goPlace(byId.get(s.id),s.year,tr)
 }
 function restore(hash){
  if(hash!==prefix&&!hash.startsWith(prefix+'/'))return false;
  const [,tr,key]=hash.split('/');
  if(key==='map'&&(tr==='base'||tr==='yard'))wide(tr);
  else if(key&&Object.hasOwn(tracks,tr)){visit(tr,key);if(move){Object.assign(cam,move.to);move=null}}
  else open(tr);
  return true
 }
 function shortcut(parent=out,tr='all'){
  const label=tr==='all'?title+' · 1958–1986':tracks[tr][0]+' · '+stopCount(list(tr).length);
  btn(parent,label,()=>open(tr,'',tr==='base'||tr==='yard'),'tripEntry')
 }
 function cutaway(){
  const b=buildings.find(b=>b.e===selected);
  if(!b)return;
  const label=()=>b.cutaway?'Вернуть фасад':'Посмотреть оба этажа в разрезе';
  const button=btn(out,label(),()=>{
   b.cutaway=!b.cutaway;button.textContent=label();button.setAttribute('aria-pressed',String(b.cutaway));
   const a=b.yaw+(b.cutaway?12:0);
   const d=b.detailSize*(W<=700?4.65:3.14)*Math.max(1,W>700?1.05*H/(W-388):1);
   jump({x:b.x+Math.cos(a*rad)*d*villageOffset(),z:b.z+Math.sin(a*rad)*d*villageOffset(),p:b.cutaway?23:32,a,d},425);
   caption.hidden=!b.cutaway
  },'archAccess');
  button.setAttribute('aria-pressed',String(!!b.cutaway));
  const caption=document.createElement('div');caption.className='tripSection';caption.hidden=!b.cutaway;
  caption.innerHTML='<b>2 этаж</b><span>Спектральная лаборатория</span><b>1 этаж</b><span>Дробильный цех и место для будущей пробирной лаборатории</span><small>Планировка и оборудование условны.</small>';out.append(caption)
 }
 function nav(e,tr){
  active=null;
  if(!targets.has(e.id))return false;
  if(!tr&&vershinka.stops.has(e.id))return false;
  const chosen=tr||Object.keys(tracks).find(k=>at(k,e.id)>=0);
  if(!chosen){current='all';shortcut();return true}
  current=chosen;
  const steps=list(chosen),i=at(chosen,e.id);
  if(i<0)return false;
  const s=steps[i],prev=steps[i-1],next=steps[i+1];
  if(tr)active=s;
  const bar=document.createElement('div');bar.className='quayNav villageNav tripNav';out.append(bar);
  const arrow=(element,caption,sign)=>{
   const button=btn(bar,sign,()=>element?visit(chosen,element.key):open(chosen,s.key),'quayArrow');
   button.title=element?[caption,element.town,element.title,element.year].join(' · '):'К карте маршрута';
   button.setAttribute('aria-label',button.title)
  };
  arrow(prev,'Назад','‹');
  const label=chosen==='all'?title:tracks[chosen][0];
  btn(bar,label+' · '+(i+1)+' / '+steps.length,()=>open(chosen,s.key),'quayList').title='Карта и остановки';
  arrow(next,'Далее','›');
  if(s.key==='newlab')cutaway();
  if(next){
   const destination=s.sheet===next.sheet?next.title:next.town+' · '+next.title;
   btn(out,next.title,()=>visit(chosen,next.key),'tripNext','<b>'+next.year+'</b><span>'+destination+'</span><i>→</i>')
  }else btn(out,chosen==='all'?'Завершить · к карте маршрута':'Все переезды экспедиции',()=>open(),'tripStart');
  return true
 }
 function more(e){
  if(!targets.has(e.id))return;
  if(vershinka.stops.has(e.id)){
   if(!active)btn(out,title+' · продолжить отсюда',()=>visit('all',list('all')[at('all',e.id)].key),'tripEntry');
   else btn(out,'Многовершинный · маршрут «Геологи»',()=>villageOverview(vershinka.routes[0]),'archAccess')
  }
  if(e.sheet===S)add('<small>Схема базы в пределах Сусанино. Показ заканчивается с переездом последних сотрудников в 1970 году. Судьба построек неизвестна.</small>');
  if(e.sheet===P)add('<small>Показаны три службы. Число зданий и границы объекта № 94 неизвестны.</small>');
  if([keys.control,keys.survey,keys.fleet,keys.repair,keys.wood,keys.stores,keys.heat].includes(e.id))add('<small>Год сдачи неизвестен. Модель показана с 1974 года до раздела экспедиции в 1977-м.</small>');
  if(e.id===keys.newlab)add('<small>Расположение служб по этажам дано по записи № 631. Вид оборудования и размеры условны.</small>');
  for(const tr of ['base','labs','yard']){
   if(at(tr,e.id)<0)continue;
   if(current!==tr&&tr==='labs')shortcut(out,tr);
   if(tr!=='labs')btn(out,tr==='base'?'Вся база · 1959':'База в Красном · 1974',()=>wide(tr),'archAccess')
  }
  if(current!=='all'&&!vershinka.stops.has(e.id))shortcut();
  if(!['red',M].includes(e.sheet))for(const [title,id] of e.relatedPlaces||[])btn(out,title,()=>goPlace(byId.get(id),byId.get(id).year))
 }
 // Place labels have leaders because the two eastern villages are only a few
 // kilometres apart. Each dot is projected from the same coordinates as the atlas.
 function draw(){
  const path=coords.map(([x,z])=>project(x,z)),stops=list(current);
  const relevant=towns.map((_,i)=>stops.find(s=>s.sheet===[S,P,R,M][i]));
  const small=W<=700,limit=small?W:W-399,compact=limit<430;
  c.save();
  c.lineCap='round';c.lineJoin='round';
  for(let i=1;i<path.length;i++){
   const pair=[path[i-1],path[i]];
   c.setLineDash([]);line(pair,'#222e31bd',4);
   c.setLineDash([6,5]);line(pair,relevant[i-1]&&relevant[i]?'#ffdf95':'#ddd6bbad',2.2)
  }
  c.setLineDash([]);
  const groups=[[0,path[0][1]-path[2][1]<60?-1:1],[1,-1],[2,1],[3,1]];
  c.font='600 '+(compact?12:14)+'px system-ui';c.textBaseline='middle';c.textAlign='left';
  const used=[];
  for(const [i,side] of groups){
   const [x,y]=path[i],t=towns[i],s=relevant[i]||list('all').find(r=>r.sheet===[S,P,R,M][i]);
   const w=Math.ceil(c.measureText(t.name).width)+22;
   let u=clamp(x+(side>0?17:-17-w),8,limit-w-8),v=y+(i===1?-20:i===2?20:0);
   for(const [a,b,width] of used)if(u<a+width+4&&u+w+4>a&&Math.abs(v-b)<33)v=b+(i===3?-34:34);
   used.push([u,v,w]);
   const fill=relevant[i]?'#ffe0a2':'#d7e5df',bg=relevant[i]?'#172936ee':'#354645e8';
   c.strokeStyle=bg;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(clamp(x,u,u+w),v);c.stroke();
   c.fillStyle=bg;c.beginPath();c.roundRect(u,v-14,w,28,8);c.fill();
   c.fillStyle=fill;c.fillText(t.name,u+11,v+.25);
   ellipse(c,x,y,6,6,bg);ellipse(c,x,y,3.8,3.8,fill);
   const e={tripStop:s.key,tripTrack:relevant[i]?current:'all'};
   hit.push({x:u+w/2,y:v,w,e},{x,y,w:13,e})
  }
  c.restore()
 }
 function journalTitle(id){
  if(!many.has(id))return '';
  return id===453?'Половинка и Красное':id===1008||id===1009?'Сусанино':'Красное'
 }
 return {open,nav,more,visit,restore,fit,draw,hash,shortcut,targets,trackFor,journalTitle}
})();
