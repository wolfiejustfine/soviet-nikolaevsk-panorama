'use strict';
// Local road and cinema stories share the district camera and normal place cards.
const localTour=(()=>{
 const {red,half,bird,groups,title,prefix,byKey,byPlace}=outskirts;
 const journalLinks=new Map([[1056,['west','east']],[278,['mill','bread']],[346,['screen','show']],[347,['bus']],[348,['school']]]);
 let current='road',active=null;
 const shortcut=(parent=out,chapter='road')=>btn(parent,chapter==='road'?title+' · '+stopCount(byKey.size):chapter==='cinema'?'Кинопередвижка № 487 · два села':'Половинка · колхозы и птицеферма',()=>open(chapter),'tripEntry');
 function open(chapter='road',focus){
  pause();stopRide();close();deselect();changeArea('district');
  current=Object.hasOwn(groups,chapter)?chapter:'road';active=null;
  const group=groups[current];
  setYear(group.year,false);showPanel('roads',title);
  const tabs=document.createElement('div');tabs.className='tripTabs roadTabs';out.append(tabs);
  for(const [name,section] of Object.entries(groups)){
   const tab=btn(tabs,section.title,()=>open(name),'choice');
   tab.setAttribute('aria-pressed',String(name===current))
  }
  add('<p class="tripIntro">'+group.lead+'</p>');
  if(current==='road')btn(out,'Открыть карту 1950 года',()=>coastBook.roads(),'tripStart');
  let chosen;
  for(const s of group.stops){
   if(s.key==='sovkhoz')add('<h3>История совхоза · связь с фермой не доказана</h3>');
   const row=btn(out,s.label,()=>visit(s.key),'row tripStop localStop','<b>'+s.date+'</b><span>'+s.label+'<small>'+s.sub+'</small></span>');
   if(s.key===focus){row.setAttribute('aria-current','step');chosen=row}
  }
  if(current==='road')add('<small>Половинка показана для ориентира. Остановка автобуса здесь в 1950-е годы не подтверждена.</small>');
  if(current==='cinema')add('<small>В летописи рассказ помещён под 1956 годом. Пунктир связывает сёла, где показывали кино. Здания и путь между ними неизвестны.</small>');
  if(current==='polovinka')btn(out,'1967 · Геологи на Половинке',()=>fieldTrip.visit('all','office'),'archAccess');
  btn(out,'Скопировать ссылку',copyView,'action');
  btn(out,'Весь район',district,'action');
  if(chosen&&W>700&&chosen.offsetTop>panel.clientHeight-70)panel.scrollTop=chosen.offsetTop-panel.clientHeight*.5;
  fit();saveSoon()
 }
 function visit(key){
  const s=byKey.get(key);
  if(!s){open();return}
  current=s.chapter;
  const e=byId.get(s.id);
  goPlace(e,e.year,{road:key})
 }
 function restore(hash){
  if(hash!==prefix&&!hash.startsWith(prefix+'/'))return false;
  const [,key]=hash.split('/');
  if(key==='map'){open();coastBook.roads(hash.split('/')[2])}
  else if(byKey.has(key)){visit(key);if(move){Object.assign(cam,move.to);move=null}}
  else open(key);
  return true
 }
 function hash(){
  if(mode==='roads')return prefix+(current==='road'?'':'/'+current);
  if(mode==='record'&&active&&active.id===selected?.id&&(!selected.year||selected.year===opts.year))return prefix+'/'+active.key;
  return ''
 }
 // Compare documented endpoints without implying intermediate stops.
 function busLines(chosen){
  const grid=document.createElement('div');grid.className='busLines';out.append(grid);
  const city=chosen!=='bus';
  const lines=[
   ['1950 · по городу','Мельзавод','Хлебокомбинат',chosen==='mill'?'bread':'mill',city],
   ['Начало 1950-х · за город','Николаевск','Красное','bus',!city]
  ];
  for(const [date,from,to,key,focus] of lines){
   const b=btn(grid,'',()=>visit(key),'busLine','<small>'+date+'</small><span>'+from+'</span><i aria-hidden="true"></i><span>'+to+'</span>');
   b.setAttribute('aria-pressed',String(focus));
   b.setAttribute('aria-label',date+'. '+from+' — '+to+'. Перейти к остановке «'+byKey.get(key).label+'»');
   if(focus&&!city)b.disabled=true
  }
 }
 function nav(e,trip){
  const s=byPlace.get(e.id);
  active=s&&trip?.road===s.key?s:null;
  if(!s)return false;
  current=s.chapter;
  const group=groups[current],steps=group.stops,pos=s.index;
  const bar=document.createElement('div');bar.className='quayNav villageNav tripNav';out.append(bar);
  const up=()=>open(current,s.key);
  const arrow=(next,sign)=>{
   const b=btn(bar,sign,next?()=>visit(next.key):up,'quayArrow');
   b.title=next?next.label:'К карте маршрута';b.setAttribute('aria-label',b.title)
  };
  arrow(steps[pos-1],'‹');
  btn(bar,group.title+' · '+(pos+1)+' / '+steps.length,up,'quayList').title='Карта и остановки';
  arrow(steps[pos+1],'›');
  if(['mill','bread','bus'].includes(s.key))busLines(s.key);
  const film=e.id===red||e.id===half;
  if(film||e.id===bird){
   const b=buildings.find(b=>b.e===e);
   const flag=film?'projecting':'cutaway';
   const label=()=>film?(b[flag]?'Выключить проектор':'Включить проектор'):(b[flag]?'Вернуть крыши':'Заглянуть в птичники');
   const button=btn(out,label(),()=>{
    b[flag]=!b[flag];button.textContent=label();button.setAttribute('aria-pressed',String(b[flag]));dirty=true;
    const a=b.yaw+(b[flag]?(film?-7:12):0),p=b[flag]?(film?24:48):32;
    const d=Math.max(2.2,b.detailSize*(W<=700?4.9:3.5),b.h*6.6)*(W<=700?1:Math.max(1,1.05*H/(W-388)));
    jump({x:b.x+Math.cos(a*rad)*d*villageOffset(),z:b.z+Math.sin(a*rad)*d*villageOffset(),p,a,d},380)
   },'tripStart');
   button.setAttribute('aria-pressed',String(!!b[flag]));
   add('<small>'+(film?'Макет кинопоказа. Зал и кадр на экране придуманы для иллюстрации.':'Год на шкале относится к фону. Число, вид и устройство птичников условны.')+'</small>')
  }
  return true
 }
 function more(e){
  const s=byPlace.get(e.id);
  if(!s){
   if(e.id==='airport-1941')btn(out,'До аэродрома · дорога в Сергеевку',()=>visit('west'),'archAccess');
   if(e.id==='red-library-sawmill')shortcut(out,'cinema');
   if(e.sheet==='polovinka'&&fieldTrip.targets.has(e.id))shortcut(out,'polovinka');
   return
  }
  if(s.key==='west'||s.key==='east')btn(out,'Сверить с картой 1950 года',()=>coastBook.roads(s.key),'archAccess');
  if(s.key==='west')btn(out,'1941 · Аэродром в Сергеевке',()=>goPlace(byId.get('airport-1941'),1941));
  if(['screen','show','school','bus'].includes(s.key))add('<small>1956 — год раздела летописи. Точная дата начала работы неизвестна.</small>');
  if(s.key==='bus')shortcut(out,'cinema');
  if(s.key==='mill')btn(out,'Порт и заводы · все остановки',()=>quayMenu(),'archAccess');
  if(s.key==='show')shortcut(out,'polovinka');
  if(s.key==='farm')add('<small>В фонде Р-683-Н есть приказы директора совхоза и производственные планы. В описании фонда Половинка не названа.</small>');
  if(s.key==='name')btn(out,'Стройки 1973–1983 годов',()=>goPlace(byId.get('locality-city-611'),1983));
  if(e.sketch){
   let wide=false;
   const control=btn(out,'Показать район поиска',()=>{
    if(wide){visit(s.key);return}
    wide=true;jump(villageArea(e));control.textContent='К модели'
   },'action')
  }
  const next=groups[s.chapter].stops[s.index+1];
  if(next)btn(out,next.label,()=>visit(next.key),'tripNext','<b>'+next.date+'</b><span>'+next.label+'</span><span>→</span>');
  else{
   const chapter={road:'cinema',cinema:'polovinka',polovinka:'road'}[current];
   btn(out,'К разделу «'+groups[chapter].title+'»',()=>open(chapter),'tripNext')
  }
 }
 function journalRow(row){
  const keys=journalLinks.get(row.id);
  if(!keys)return false;
  const year=docIndex.get(row.id).y;
  pause();showPanel('story','Летопись · '+year);
  add('<div class="kicker">Запись № '+row.id+'</div><p>'+esc(row.text)+'</p>');
  for(const k of keys)btn(out,byId.get(byKey.get(k).id).name,()=>visit(k),'archAccess');
  if(row.id===348)btn(out,'Красносельская школа · 1954',()=>goPlace(byId.get('red-school-1954'),1954));
  shortcut(out,byKey.get(keys[0]).chapter);
  link('Источник · запись № '+row.id,yearURL(year,row.id));btn(out,'Все записи года',()=>{setYear(year);journal()},'action');
  return true
 }
 function search(parent,test){
  if(test('кинопередвижка 487 кино Красное Половинка Грачков Соколкин киномеханик 1956 клуб'))shortcut(parent,'cinema');
  else if(test('Половинка Половинки птицеферма птичник хозяйства колхоз совхоз птицесовхоз'))shortcut(parent,'polovinka');
  else if(test('Дороги вдоль Амура 1935 1939 грунтовая дорога карта 1950 автобус Красное Сергеевка Николаевск Мельзавод Хлебокомбинат'))shortcut(parent)
 }
 // The 1950 AMS sheet has a settlement labelled Sergeyevskoye west of town.
 // Align bends to the simplified district shoreline. This is not a GPS track.
 const town=id=>{const t=riverPlaces.find(t=>t.id===id);return regionPoint(t.lon,t.lat)};
 const west=regionPoint(140.648,53.148),city=town('city'),east=town('krasnoe'),mid=town('polovinka');
 const westRoad=[west,[12.78,-16.39],[13.97,-16.11],[15.3,-16.04],city];
 const eastRoad=[city,[17.7,-15.71],[18.54,-15.79],[19.65,-16.1],[20.41,-16.06],[21.21,-15.9],[22.08,-15.69],[23.25,-15.54],[24.05,-15.16],[24.66,-14.53],[25.16,-13.68],[25.58,-13.17],east];
 function fit(){
  if(mode!=='roads')return;
  const mobile=W<=700,top=mobile?130:100,limit=mobile?W:W-405,bottom=mobile?panel.getBoundingClientRect().top-9:H-95;
  const f=Math.max(H*1.02,Math.min(H*1.52,W*1.55));
  const k=Math.max(7,Math.min((limit-76)/15,Math.max(120,bottom-top-100)/4.3));
  Object.assign(cam,{x:(west[0]+east[0])/2+(W-limit)/2/k,z:-14.75+(H-top-bottom)/2/k,d:f/k,a:0,p:86});
  move=null;dirty=true
 }
 function draw(){
  const limit=W<=700?W:W-399,compact=limit<530,road=current==='road',film=current==='cinema';
  c.save();c.lineJoin=c.lineCap='round';c.textAlign='center';c.textBaseline='middle';
  const ink='#142b36',gold='#ffdb95',mint='#a5efe0';
  function stroke(path,tint){
   c.setLineDash([]);line(ground(path),ink,5.4);
   c.setLineDash([6,5]);line(ground(path),tint,2.95);c.setLineDash([])
  }
  if(road){stroke(westRoad,gold);stroke(eastRoad,gold)}
  if(film)stroke([mid,...eastRoad.slice(8)],mint);
  const used=[];
  function marker(p,name,key,dy,on,dx=0){
   const [x,y]=project(...p);
   if(x<0||x>limit||y<0||y>H)return;
   c.font='600 '+(compact?12:14)+'px system-ui';
   const w=Math.ceil(c.measureText(name).width)+22,u=clamp(x+dx,8+w/2,limit-8-w/2);
   let v=y+dy;
   for(const [a,b,size] of used)if(Math.abs(a-u)<(size+w)/2+4&&Math.abs(v-b)<35)v=b+Math.sign(dy)*37;
   used.push([u,v,w]);
   const tint=on?(road?gold:mint):'#e2e8de';
   line([[x,y],[x,y+dy*.43],[u,v]],ink,1.9);
   ellipse(c,x,y,8,8,ink);ellipse(c,x,y,4.7,4.7,tint);
   c.fillStyle=on?ink:'#324850f2';c.beginPath();c.roundRect(u-w/2,v-16,w,32,8);c.fill();
   c.fillStyle=tint;c.fillText(name,u,v+.25);
   const e={roadKey:key};hit.push({x:u,y:v,w,e},{x,y,w:20,e})
  }
  marker(west,'Сергеевка','west',44,road);
  marker(city,compact?'Николаевск':'Николаевск-на-Амуре','mill',-51,road);
  marker(mid,'Половинка',film?'show':'farm',-47,!road,compact?14:0);
  marker(east,'Красное',road?'east':'screen',39,road||film);
  if(road){
   for(const [p,label] of [[[14.43,-16.09],'6 км'],[[20.27,-16.03],'9,2 км']]){
    const [x,y]=project(...p);c.font='bold 12px system-ui';
    c.fillStyle=ink;c.beginPath();c.roundRect(x-27,y-11,54,22,6);c.fill();
    c.fillStyle=gold;c.fillText(label,x,y)
   }
  }
  c.restore()
 }
 return {open,fit,draw,shortcut,visit,nav,more,search,journalRow,restore,hash,byPlace,groups}
})();
