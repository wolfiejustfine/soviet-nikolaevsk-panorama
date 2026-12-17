'use strict';
// Each chapter uses a surveyed village sheet. The historical scans provide
// the common geographical context without stitching unrelated local origins.
function settlementView(data,custom){
 const prefix='#'+data.routes[0].id;
 const maps=custom?.maps||((zone,edition)=>coastBook.magoSheets(zone,edition));
 const {routes,stops,keys,journal:multi}=data;
 const plots=custom?.plots||{gyrman:[[0,.5,20,16,910]],'mago-reid':[[0,-2,21,21,530]],'mago-pole':[[0,-3,27,23,1260]],'mago-port':[[10,7,23,19,355]]};
 const visit=(key,y)=>{const s=keys.get(key);goPlace(byId.get(s.id),y||s.year)};
 const title=custom?.title||'Маго и Гырман';
 const shortcut=(parent=out,route=routes[0])=>btn(parent,title+' · '+(route===routes[0]?stopCount(stops.size):route.title),()=>open(route),'tripEntry');
 function fit(route,full=false){
  const [x,z]=route.center,small=W<=700,angle=route.angle;
  const focal=Math.max(H*1.02,Math.min(H*1.52,W*1.55));
  const size=route.scale*(small?Math.max(focal*11.4/W,17):Math.max(14.5,15*focal/(W-(full?0:388))));
  const offset=full?0:size*villageOffset();
  Object.assign(cam,{x:x+offset*Math.cos(angle*rad),z:z+offset*Math.sin(angle*rad),a:angle,p:51,d:size});
  dirty=true;move=null
 }
 function open(route=routes[0],compare=false){
  pause();stopRide();endPair();close();deselect();changeArea(route.sheet);
  villageRoute=route;opts.buildings=opts.labels=opts.approx=true;
  if(!contextChoice)opts.context=false;
  setYear(route.year,false);fit(route,compare);
  if(compare){startPair(route.base);return}
  showPanel('village',title);
  const tabs=document.createElement('div');tabs.className='tripTabs magoTabs '+data.routes[0].group+'TabsGroup';out.append(tabs);
  for(const other of routes){
   const b=btn(tabs,other.title,()=>open(other),'choice');
   b.setAttribute('aria-pressed',String(other===route))
  }
  add('<p class="tripIntro">'+route.lead+'</p>');
  if(custom?.intro)custom.intro(route,visit);
  btn(out,custom?.mapLabel||'Три карты · 1950, 1977–1982 и 1991',()=>maps(route.map),'tripStart');
  if(route.base!==route.year)btn(out,'Сравнить '+route.base+' и '+route.year+' годы',()=>open(route,true),'archAccess');
  for(const [id,label,year] of route.stops){
   const e=byId.get(id);
   btn(out,label,()=>goPlace(e,year),'row tripStop magoStop','<b>'+year+'</b><span>'+label+'</span>')
  }
  if(route.sheet!=='ice1941')add('<small>На карте виден выбранный год. В списке собраны разные годы. Пунктиром отмечены приблизительные места.</small>');
  btn(out,'Следующий раздел · '+routes[(routes.indexOf(route)+1)%routes.length].title,()=>open(routes[(routes.indexOf(route)+1)%routes.length]),'tripNext');
  btn(out,'Скопировать ссылку',copyView,'action');
  btn(out,'Весь район',district,'action');saveSoon()
 }
 function read(row){
  const ids=multi.get(row.id);if(!ids)return false;
  const year=docIndex.get(row.id).y;
  pause();showPanel('story',title+' · '+year);
  add('<div class="kicker">Запись № '+row.id+'</div><p>'+esc(row.text)+'</p>');
  for(const id of ids){
   const e=byId.get(id);
   const at=custom?.recordDate?.(row,e)??e.year;
   btn(out,at+' · '+e.name,()=>goPlace(e,at),'archAccess')
  }
  if(custom)custom.journal(row);
  if(row.id===479)add('<small>В обеих карточках приведена одна общая сводка. Складывать данные из них нельзя.</small>');
  link('Открыть в летописи',yearURL(year,row.id));
  btn(out,'Все записи за '+year+' год',()=>{setYear(year);journal()},'action');
  return true
 }
 function chart(caption,rows,scale){
  const el=document.createElement('figure');el.className='magoGraph';
  el.innerHTML='<figcaption>'+caption+'</figcaption>'+rows.map(([key,n])=>'<div><span>'+key+'</span><i><em style="width:'+n/scale*100+'%"></em></i><b>'+String(n).replace('.',',')+'</b></div>').join('');
  out.append(el)
 }
 function detail(e,s,label,hint){
  const b=buildings.find(b=>b.e===e);
  if(!b?.parts)return;
  const text=()=>b.cutaway?'Вернуть крышу':label;
  const button=btn(out,text(),()=>{
   b.cutaway=!b.cutaway;button.textContent=text();button.setAttribute('aria-pressed',String(b.cutaway));
   const a=b.yaw+(b.cutaway?(b.yaw>0?-14:15):0),p=b.cutaway?(s.pitch??(s.key==='math'?59:s.key==='school'?46:54)):32;
   const d=Math.max(2.2,b.detailSize*(W<=700?4.9:3.5),b.h*6.6)*(W<=700?1:Math.max(1,1.05*H/(W-388)));
   const zoom=b.cutaway?d*(s.zoom?.(W,H)??(s.key==='math'?(W<=700?Math.max(.56,Math.min(.83,W/H*.99)):.67):W<=700?.89:.81)):d;
   jump({x:b.x+Math.cos(a*rad)*zoom*villageOffset(),z:b.z+Math.sin(a*rad)*zoom*villageOffset(),p,a,d:zoom},425)
  },'tripStart');
  button.dataset.inside='';button.setAttribute('aria-pressed',String(!!b.cutaway));
  add('<small>'+(hint||(s.key==='school'?'Обстановка класса придумана для иллюстрации.':'Обе половины дома показаны в разрезе. Планировка условна.'))+'</small>')
 }
 function controls(e){
  const s=stops.get(e.id);
  if(custom){if(s)custom.controls(e,s,{visit,chart,detail});return}
  if(e.record===479){
   chart('Маго и Лазарев вместе · 59 зданий',[['Всего квартир',390],['Благоустроено',228]],390);
   const other=e.sheet==='lazarev'?'locality-mago-port-479':'locality-lazarev-479';
   btn(out,e.sheet==='lazarev'?'Показать Маго':'Показать Лазарев',()=>goPlace(byId.get(other),1970),'archAccess')
  }
  if(!s)return;
  if(s.key==='school')detail(e,s,'Заглянуть в класс');
  if(['duplex','homes'].includes(s.key))detail(e,s,'Посмотреть обе квартиры');
  if(s.key==='crops'){
   chart('Посевы в 1957 году · 28 га',[['Картофель',13],['Овёс',8.5],['Турнепс',2.5],['Кукуруза',2],['Овощи',2]],13);
   add('<small>Ещё 2,25 га занимали ягодники. Их площадь в сводке приведена отдельно.</small>')
  }
  if(['cranes','freight'].includes(s.key))chart('Переработка грузов · тыс. тонн',[['1941',56.2],['1970',212],['1982',239]],239);
  const pair=[
   ['piles','pier','1941 · Сваи','1942 · Причал'],
   ['raft','barge','1956 · Связки','1967 · Баржа'],
   ['street','duplex','1972 · Стройка','1987 · Жильё'],
   ['school','clinic','Школа','Медпункт'],
   ['reid-school','channel','Рейдовая','У протоки'],
   ['mira','mira','1985 · Сдача','1986 · Учёба']
  ].find(p=>p.slice(0,2).includes(s.key));
  if(pair){
   const years=s.key==='mira'?[1985,1986]:null;
   group(pair.slice(2),years?years.indexOf(opts.year):pair.indexOf(s.key),i=>visit(pair[i],years?.[i]));
   if(years)add('<small>'+(opts.year===1985?'Летопись сообщает о вводе корпуса.':'История посёлка относит начало занятий к 1986 году.')+'</small>')
  }
 }
 function more(e){
  const s=stops.get(e.id);
  if(!s){
   const r=routes.find(r=>r.sheet===e.sheet);
   if(r)shortcut(out,r);
   return
  }
  if(e.sketch&&e.sheet!=='ice1941'){
   let wide=false;
   const button=btn(out,e.landmarkLine?'Где искать на карте':'Показать район поиска',()=>{
    if(wide){goPlace(e,opts.year);return}
    const path=e.landmarkLine||e.landmarkBoundary;
    const [x,z,span]=path?bounds(path):[...e.xy,e.radius*2];
    const f=Math.max(H*1.02,Math.min(H*1.52,W*1.55));
    const d=Math.max(16,span*1.17*f/Math.max(216,Math.min(W<=700?W:W-405,H*(W<=700?.44:.75))));
    wide=true;button.textContent='К модели';
    jump({x:x+d*villageOffset(),z,d,p:78,a:0})
   },'action')
  }
  if(custom)custom.more(e,s,{visit,maps});
  else {
  btn(out,'Сверить с тремя картами',()=>maps(s.route.map),'archAccess');
  if(s.key==='housing')btn(out,'Дом 1970 года на Лесной',()=>visit('forest'));
  if(s.key==='books'||s.key==='island')btn(out,s.key==='books'?'1948 · Библиотека на острове':'1978 · Библиотека Овсяного Поля',()=>visit(s.key==='books'?'island':'books'));
  if(s.key==='channel')btn(out,'1950 · Школа Гырмана',()=>visit('school'));
  if(s.key==='crops')btn(out,'1972 · Студенческая улица',()=>visit('street'));
  if(s.key==='yard')add('<small>В истории Маго решение о реконструкции датировано 14 марта 1964 года, в летописи — тем же днём 1969 года. Для проверки нужен текст постановления.</small>');
  if(s.key==='forest'||s.key.startsWith('october'))add('<small>По реестру известны адрес и год. На схеме отмечена улица, положение отдельного дома условно.</small>');
  }
  const next=s.route.stops[s.i+1],after=routes[(routes.indexOf(s.route)+1)%routes.length];
  if(next)btn(out,next[1],()=>goPlace(byId.get(next[0]),next[2]),'tripNext','<b>'+next[2]+'</b><span>'+next[1]+'</span><span>→</span>');
  else btn(out,'Дальше · '+after.title,()=>open(after),'tripNext')
 }
 function search(parent,test){
  if(custom){const r=custom.search(test);if(r)shortcut(parent,r);return}
  const r=routes.find(route=>test([title,route.title,route.subtitle,route===routes[0]?'Гирман Girman подхоз протока':route===routes[2]?'Студенческая стройотряд библиотека Мира 2 Овсянка':route===routes[1]?'Лазарев 59 зданий 390 квартир сигары 19 учеников': 'краны лесотарный комбинат причал'].join(' ')));
  if(r)shortcut(parent,r)
 }
 function hash(){
  if(mode==='record'&&!pairYear){
   const s=stops.get(selected?.id);
   if(s)return prefix+'/'+s.key+(opts.year===s.year?'':'@'+opts.year)+(out.querySelector('[data-inside][aria-pressed=true]')?'/inside'+(custom?.variant?.(s)||''):'')
  }
  return ''
 }
 function restore(hash){
  if(hash!==prefix&&!hash.startsWith(prefix+'/'))return false;
  const [,dest,zone,edition]=hash.split('/');
  if(dest==='map'){
   const route=custom?.routeForMap(zone)||routes.find(r=>r.map===zone)||routes[0];open(route);maps(zone,edition)
  }else if(dest&&keys.has(dest.split('@')[0])){
   const [key,y]=dest.split('@');visit(key,+y);
   const detail=out.querySelector('[data-inside]');
   if(detail&&(detail.getAttribute('aria-pressed')==='true')!==(zone==='inside'))detail.click();
   if(zone==='inside')custom?.applyVariant?.(key,edition);
   if(move){Object.assign(cam,move.to);move=null}
  }else open(routes.find(r=>'#'+r.id===hash)||routes[0]);
  return true
 }
 return {open,fit,controls,more,search,read,hash,restore,visit,shortcut,plots}
}
const magoView=settlementView(mago);
