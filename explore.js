'use strict';
const icons={
 search:['Поиск','<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>'],
 layers:['Слои карты','<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>'],
 places:['Места и район','<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>'],
 light:['Свет и погода','<path d="M20.5 14.6A9 9 0 0 1 9.4 3.5a9.1 9.1 0 1 0 11.1 11.1Z"/>'],
 cinema:['Экскурсии и транспорт','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4M17 15h4M7 12h10"/>'],
 settings:['Камера и сохранённые виды','<path d="M3 7h8M15 7h6M3 17h3M10 17h11"/><circle cx="13" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'],
 info:['О панораме','<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.1"/>'],
 play:['Воспроизвести','<path d="M7 4l12 8-12 8Z" fill="currentColor"/>'],
 pause:['Пауза','<path d="M8 5v14M16 5v14" stroke-width="4"/>']
};
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55">'+icons[k][1]+'</svg>';
const panel=$('panel'),out=$('content'),esc=s=>String(s??'').replace(/[<>&"']/g,t=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[t]));
const docIndex=new Map(Object.entries(chronicle.years).flatMap(([y,rows])=>rows.map(r=>[r.id,{...r,y:+y}])));
for(const {date,row} of housingRecords)docIndex.set(row.id,{...row,y:date});
const toPlace=new Map();
for(const e of allPlaces)for(const id of [e.record,...e.also||[]])if(id!=null&&!toPlace.has(id))toPlace.set(id,e);
const matching=r=>toPlace.get(r.id)||byId.get(r.placeLinks?.[0]);
const display=e=>e.namesByYear?.[opts.year]||e.name;
const localName=()=>area==='city'?'Николаевск-на-Амуре':area==='district'?'Николаевский район':data.name;
let contextChoice=false,mode='',timer,toastTimer,move=null,follow=null,orbit=false,tour=0,tourAt=0,t=0,lastPaint=0,busyUntil=0,saveTimer;
const clockNames=['День','Золотой час','Сумерки','Ночь'],weatherNames=['Ясно','Дождь','Снег'];
const cameraViews=[
 ['Порт и центр города',home],['Гавань и мыс Кошка',{x:-25,z:39,d:37,p:26,a:22}],
 ['Советская улица',{x:-15,z:24,d:23,p:34,a:66}],['Площадь у почтамта',{x:-44,z:24,d:18,p:38,a:-33}],
 ['Панорама города',{x:-5,z:5,d:142,p:49,a:24}],['Аэродром в Сергеевке',{x:-202,z:-45,d:103,p:45,a:14}]
];
function notice(s){$('toast').onclick=null;$('toast').hidden=false;$('toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2700)}
function btn(parent,title,fn,cls='row',html=''){
 const el=document.createElement('button');el.className=cls;el.type='button';el.textContent=title;
 if(html)el.innerHTML=html;el.onclick=fn;parent.append(el);return el
}
function add(markup){out.insertAdjacentHTML('beforeend',markup)}
function link(label,url){
 if(!url||!(/^(https?:\/\/|atlas\.html|\.\/)/.test(url)))return;
 add('<a '+(url.startsWith('http')?'target="_blank" rel="noopener" ':'')+'href="'+esc(url)+'">'+esc(label)+'</a>')
}
function group(entries,which,fn){
 const d=document.createElement('div');d.className='group';out.append(d);
 entries.forEach((v,i)=>btn(d,v,()=>fn(i),'choice'+(which===i?' active':'')))
}
function toggle(k,title,fn){
 const label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=opts[k];
 check.onchange=()=>{if(k==='context')contextChoice=true;opts[k]=check.checked;if(fn)fn(check.checked);dirty=true;saveSoon()};label.append(title,check);out.append(label)
}
function showPanel(k,title){
 mode=k;panel.dataset.mode=k;panel.hidden=false;panel.querySelector('h2').textContent=title;out.replaceChildren();panel.scrollTop=0;
 for(const el of $('tools').children)el.classList.toggle('active',el.dataset.key===k);
}
function close(){mode='';panel.dataset.mode='';panel.hidden=true;for(const el of $('tools').children)el.classList.remove('active')}
function deselect(){selected=null;dirty=true;saveSoon()}
$('close').onclick=()=>{close();deselect()};
function refresh(){
 $('locale').textContent=localName();$('climate').textContent=clockNames[opts.light]+' · '+weatherNames[opts.weather].toLowerCase()+(opts.context&&area!=='district'?' · Фон без дат':'');
 $('heading').textContent=' · '+opts.year+' г.';$('year').value=opts.year;$('date').textContent=opts.year;
 $('year').style.setProperty('--pos',(opts.year-1918)/73*100+'%');
 const rows=chronicle.years[opts.year];$('newsTitle').textContent='События '+opts.year+' года  ›';
 $('items').replaceChildren();$('feed').hidden=!opts.feed;
 for(const row of rows.slice(0,5)){
  const e=matching(row);
  const title=row.text.replace(/^\(требует уточнения\)\s*–?\s*/,'').split('. ')[0];
  btn($('items'),title,()=>read(row),'item','<b>'+(e?'<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor"><path d="M3 13 13 3M5 3h8v8"/></svg>':'·')+'</b><span>'+esc(title)+'</span>').title=row.text;
 }
 dirty=true;
}
function setYear(n,reset=true){
 opts.year=clamp(Math.round(+n)||1984,1918,1991);
 if(!contextChoice&&reset)opts.context=opts.year>=1970;
 if(reset&&selected&&!valid(selected)){selected=null;if(mode==='record')close()}
 if(follow&&opts.year<follow.since)stopRide();
 refresh();if(mode==='journal')journal();else if(mode==='record'&&selected)record(selected);
 saveSoon()
}
function pause(){
 clearInterval(timer);timer=0;$('playback').innerHTML=icon('play');$('playback').title='Воспроизвести летопись'
}
let buildAt=0;
function announceBuild(){
 const news=[...events.filter(e=>e.year===opts.year&&e.constructionEvent),...housingRecords.filter(h=>h.date===opts.year).map(h=>matching(h.row))].filter(Boolean);
 if(!news.length)return;
 const e=news[buildAt++%news.length];
 $('toast').hidden=false;$('toast').textContent=opts.year+' · '+display(e)+(news.length>1?'  ·  ещё '+(news.length-1):'');
 $('toast').onclick=()=>{$('toast').hidden=true;journal();pause()};
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2110);
}
function play(){
 if(timer){pause();return}
 stopRide();close();deselect();if(opts.year===1991)setYear(1918);
 $('playback').innerHTML=icon('pause');$('playback').title='Пауза';
 timer=setInterval(()=>{setYear(opts.year+1);announceBuild();if(opts.year===1991)pause()},2350)
}
function changeArea(id){
 if(area===id)return;
 area=id;prepare();selected=null;refresh();
}
function jump(target,duration=950){
 const next={...cam,...target};
 next.a=cam.a+((next.a-cam.a)%360+540)%360-180;
 move={from:{...cam},to:next,began:performance.now(),duration};dirty=true;
}
function goView(i){
 pause();stopRide();close();deselect();const swap=area!=='city';changeArea('city');jump(cameraViews[i][1],swap?1:980)
}
function district(){
 stopRide();close();deselect();changeArea('district');jump({x:0,z:0,a:0,p:82,d:Math.max(544,H/W*330)},1)
}
function record(e){
 showPanel('record',display(e));const r=docIndex.get(e.record);
 const y=e.dateLabel||(e.attestedYears?e.attestedYears.join(' · '):e.year||'Без даты');
 add('<div class="kicker">'+esc(y)+' · '+esc(localName())+'</div>');
 add('<p>'+esc(e.note||r?.text||e.registryDetail||'Запись из городского реестра.')+'</p>');
 if(e.registryDetail&&e.registryDetail!==e.note)add('<p>'+esc(e.registryDetail)+'</p>');
 add('<small>'+(!e.p?'Пунктир обозначает район поиска. Место и форма модели условны.':'Контур на картографической основе. Облик здания реконструирован условно.')+'</small>');
 if(e.archive==='upperProngeArchive')add('<img src="upper-pronge-ams.jpg" alt="Верхнее Пронге на листе NN 54-11">');
 if(e.archive==='portArchive')add('<img src="port-1975.jpg" alt="Архивный снимок порта, 1975 год">');
 if(e.attestedYears?.length>1)group(e.attestedYears,e.attestedYears.indexOf(opts.year),i=>setYear(e.attestedYears[i]));
 link(e.archive?'Полная карточка в атласе':'Открыть в атласе','atlas.html#'+e.id+(e.year?'@'+opts.year:''));
 if(e.archive)btn(out,'Показать архив',()=>location.href='atlas.html?archive=1#'+e.id+'@'+opts.year,'action');
 add('<h3>Источники</h3>');
 const seen=new Set();
 const source=(l,u)=>{if(u&&!seen.has(u)){seen.add(u);link(l,u)}};
 for(const [label,url] of e.evidence||[])source(label,url);
 source(r?.sourceLabel||'Городская летопись',r?.url||(typeof e.record==='number'?yearURL(r?.y||e.year,e.record):e.sourceURL||links[e.source]));
 btn(out,'Скопировать ссылку',copyView,'action')
}
function goPlace(e,y){
 if(!e)return;pause();stopRide();
 const swap=area!==(e.sheet||'city');changeArea(e.sheet||'city');
 selected=e;opts.buildings=true;
 if(!e.p)opts.approx=true;
 const date=y&&valid(e,y)?y:valid(e)?opts.year:e.year||opts.year;
 if(!contextChoice)opts.context=date>=1970;
 setYear(date,false);
 const [x,z]=placed.get(e);let d=e.p?15:clamp((e.mapSize||17)*1.24,15,99);
 if(W<700&&e.radius)d=Math.max(d,5.4* Math.min(e.radius,12));
 if(e===port)d=31;
 jump({x,z,d,p:39,a:swap?24:cam.a},swap?1:900);record(e)
}
function read(row){
 const e=matching(row);
 if(e){goPlace(e,row.y||opts.year);if(row.text!==e.note&&row.text!==e.registryDetail)add('<h3>Из летописи</h3><p>'+esc(row.text)+'</p>');return}
 pause();showPanel('story','Летопись · '+(row.y||opts.year));add('<p>'+esc(row.text)+'</p>');link(row.sourceLabel||'Перейти к источнику',row.url||yearURL(row.y||opts.year,row.id));
 btn(out,'Все записи года',journal,'action')
}
function journal(){
 showPanel('journal','Летопись · '+opts.year);
 const records=chronicle.years[opts.year],houses=housingRecords.filter(h=>h.date===opts.year);
 add('<small>События и стройки этого года</small>');
 for(const r of records)btn(out,r.text,()=>read(r));
 if(houses.length)add('<h3>Жилые дома</h3>');
 for(const {row} of houses)btn(out,row.text,()=>read(row));
 link('Вся летопись за год',yearURL(opts.year));link('Ресурсы, стройки и реестры','atlas.html?year='+opts.year)
}
function yearsPanel(){
 showPanel('years','Год панорамы');
 add('<input type="number" id="yearNumber" min="1918" max="1991" aria-label="Год" value="'+opts.year+'">');
 const enter=()=>{setYear($('yearNumber').value);close()};
 $('yearNumber').onkeydown=e=>{if(e.key==='Enter')enter()};btn(out,'Показать',enter,'action');
 add('<h3>Быстрый переход</h3>');const dates=[1918,1923,1931,1941,1945,1953,1960,1967,1975,1984,1991];
 group(dates,dates.indexOf(opts.year),i=>{setYear(dates[i]);close()});
 add('<p>На шкале указаны годы строительства или упоминания в источниках. Точные даты доступны в карточках.</p>');toggle('context','Фон без подтверждённых дат',refresh)
}
function query(){
 showPanel('search','Найти на карте');
 add('<input id="find" type="search" autocomplete="off" placeholder="Улица, место, год или событие" aria-label="Поиск"><div id="results"></div>');
 const input=$('find'),results=$('results'),normal=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
 function filter(){
  results.replaceChildren();
  const q=normal(input.value),test=s=>q.split(' ').every(a=>normal(s).includes(a));
  const matches=q?allPlaces.filter(e=>test([e.name,e.year,e.mapLabel,e.namesByYear&&Object.values(e.namesByYear)].join(' '))).sort((a,b)=>Number(normal(b.name).startsWith(q))-Number(normal(a.name).startsWith(q))):[port,postOffice,clinic,mobil,byId.get('upper-pronge-fishery'),byId.get('chardbakh-school')];
  for(const e of matches.slice(0,65))btn(results,e.name,()=>goPlace(e,e.year),'row','<b>'+esc(e.year||'—')+'</b><span>'+esc(e.name)+'</span>');
  if(q){
   for(const a of riverPlaces.filter(a=>test(a.name)))btn(results,a.name,()=>town(a));
   let i=0;for(const r of docIndex.values())if(test(r.y+' '+r.text)&&!matches.includes(matching(r))&&i++<25)btn(results,r.text,()=>{setYear(r.y);read(r)});
  }
  if(!results.children.length)results.textContent='Совпадений нет. Попробуй часть названия.';
 }
 input.oninput=filter;input.onkeydown=e=>{if(e.key==='Enter')results.firstElementChild?.click()};filter();input.focus()
}
function layers(){
 showPanel('layers','Слои карты');
 toggle('buildings','Здания и учреждения');toggle('approx','Условные модели');
 toggle('context','Фоновая застройка',refresh);add('<small>Современные контуры без советской датировки. По умолчанию этот фон включён с 1970 года для наглядности. Отключи фон, чтобы видеть только объекты летописи и реестров.</small>');
 toggle('trees','Деревья');toggle('traffic','Движение транспорта',on=>{if(!on)stopRide()});toggle('water','Блики на воде');toggle('labels','Названия мест');toggle('mark','Подсветка объектов года');
 toggle('feed','События года',refresh);toggle('plan','План центра 1900 года',on=>{if(on){goView(3);jump({x:-39,z:22,a:0,p:66,d:39})}});
 link('Район, транспорт и архивные слои','atlas.html#district');
}
function town(a){
 if(a.id==='city'){goView(0);return}
 const e=byId.get(a.place);
 if(e){goPlace(e);return}
 district();const [x,z]=regionPoint(a.lon,a.lat);jump({x,z,p:66,a:0,d:35},1);
 showPanel('town',a.name);add('<p>'+esc(a.note||'Ориентир населённого пункта.')+'</p>');link('Источник',a.source);
}
function placesPanel(){
 showPanel('places','Город и район');
 btn(out,'Весь Николаевский район',district,'action');
 for(let i=0;i<cameraViews.length;i++)btn(out,cameraViews[i][0],()=>goView(i));
 add('<h3>Населённые пункты</h3>');
 for(const a of [...riverPlaces].sort((a,b)=>a.name.localeCompare(b.name,'ru')))btn(out,a.name,()=>town(a))
}
function lightPanel(){
 showPanel('light','Свет и погода');
 add('<h3>Время суток</h3>');group(clockNames,opts.light,i=>{opts.light=i;dirty=true;refresh();lightPanel();saveSoon()});
 add('<h3>Погода</h3>');group(weatherNames,opts.weather,i=>{opts.weather=i;dirty=true;refresh();lightPanel();saveSoon()});
 add('<p>Освещение и осадки можно выбрать для любого года. Это художественная реконструкция.</p>')
}
function stopRide(){
 if(orbit||tour||follow)saveSoon();
 orbit=false;tour=0;follow=null;$('ride').hidden=true
}
function rideStatus(msg){$('ride').hidden=false;$('ride').querySelector('span').textContent=msg}
function followRide(r){
 pause();stopRide();close();deselect();changeArea('city');opts.traffic=true;
 if(opts.year<r.since)setYear(r.since);follow=r;move=null;cam.d=24;cam.p=34;cam.a=90+r.at(t)[2]/rad;
 rideStatus(r.name+' · модель движения');dirty=true
}
function tourStop(){
 const i=(tour-1)%cameraViews.length;rideStatus(cameraViews[i][0]+' · '+(i+1)+' / '+cameraViews.length);
 jump(cameraViews[i][1],2000);tourAt=performance.now()+8000;
}
function cinema(){
 showPanel('cinema','Экскурсии');
 btn(out,'Облёт города · шесть остановок',()=>{goView(0);tour=1;tourStop()});
 btn(out,'Медленное вращение камеры',()=>{close();stopRide();orbit=true;rideStatus('Обзор панорамы')});
 add('<h3>Следовать за транспортом</h3>');
 for(const r of fleet)btn(out,r.name+' · с '+r.since,()=>followRide(r));
 add('<p>Маршруты, скорость и расписание в панораме условны. При выборе раннего года карта перейдёт к первому доступному году маршрута.</p>');
 link('Транспортная карта и источники','atlas.html#traffic-1984')
}
function hashView(){
 return '#view/'+[opts.year,area,...['x','z','d','a','p'].map(k=>+cam[k].toFixed(2)),opts.light,opts.weather,selected?.id||'',...['context','trees','labels','traffic','plan','buildings','approx','mark','feed','water'].map(k=>Number(!!opts[k]))].join('/')
}
function saveSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{if(!move)history.replaceState(null,'',hashView())},320)}
async function copyView(){
 history.replaceState(null,'',hashView());
 try{await navigator.clipboard.writeText(location.href);notice('Ссылка на этот ракурс скопирована')}
 catch{const input=document.createElement('input');input.type='search';input.value=location.href;out.prepend(input);input.select();notice('Скопируй выделенную ссылку')}
}
function settings(){
 showPanel('settings','Камера');
 btn(out,'Вернуть вид на порт',()=>goView(0));btn(out,'Скопировать ссылку на вид',copyView);
 btn(out,'Сохранить ракурс',()=>{try{localStorage.setItem('nikView',hashView());notice('Ракурс сохранён на устройстве');settings()}catch{notice('Сохранение недоступно')}});
 try{const saved=localStorage.getItem('nikView');if(saved)btn(out,'Вернуться к сохранённому виду',()=>{close();restore(saved)})}catch{}
 btn(out,'Скрыть интерфейс · H',()=>{close();document.body.classList.add('clean');notice('Нажми H или коснись карты для возврата')});
 add('<h3>Наклон камеры</h3><input type="range" min="23" max="86" aria-label="Наклон камеры" id="pitch" style="width:100%" value="'+cam.p+'">');
 $('pitch').oninput=()=>{cam.p=+$('pitch').value;manual()};
 add('<p>Перетаскивание перемещает карту. Правая кнопка мыши или Shift поворачивает и наклоняет её. Колесо меняет масштаб. На сенсорном экране используй два пальца.</p>');
 link('Открыть классическую карту','atlas.html?year='+opts.year)
}
function info(){
 showPanel('info','Советский Николаевск');
 add('<p>Николаевск-на-Амуре и район с 1918 по 1991 год. Выбирай год, открывай здания и сверяй записи с источниками.</p><p>Пунктир у выбранного объекта показывает район поиска. Цвет фасадов, крыши, краны, деревья и движение транспорта условны. Берега и улицы показаны по современной основе.</p><p>Контуры без советской даты можно скрыть в слоях. В небольших поселениях полнота застройки зависит от имеющихся планов.</p>');
 link('Классический атлас и архивы','atlas.html?year='+opts.year);link('Каталог объектов','atlas.html#catalog');link('Летопись города',yearURL(opts.year));
 link('Визуальный ориентир · Living Boston','https://github.com/RealMithrandir/living-boston');
 link('Геоданные © OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright');
 link('Рельеф · Terrarium','https://registry.opendata.aws/terrain-tiles/');link('ESA WorldCover 2021 · CC BY 4.0','https://esa-worldcover.org/')
}
const panels={search:query,layers,places:placesPanel,light:lightPanel,cinema,settings,info};
for(const [k,fn] of Object.entries(panels)){
 const el=btn($('tools'),icons[k][0],()=>mode===k?close():fn(),'tool',icon(k));el.dataset.key=k;el.title=icons[k][0];el.setAttribute('aria-label',el.title);
}
function pick(x,y){
 if(document.body.classList.contains('clean')){document.body.classList.remove('clean');return}
 for(const s of rides)if(dist(x-s.x,y-s.y)<25){followRide(s.r);return}
 for(let i=hit.length-1;i>=0;i--){
  const item=hit[i];
  if(item.e&&Math.abs(x-item.x)<item.w*.5&&Math.abs(y-item.y)<16){
   if(area==='district')town(item.e);else goPlace(item.e);return
  }
  if(!item.b)continue;
  const {b,p,f}=item;
  c.beginPath();path(c,p);
  let picked=c.isPointInPath(x*ratio,y*ratio);
  if(!picked)for(let j=0;j<p.length;j++){
   const h=(j+1)%p.length;c.beginPath();path(c,[p[j],p[h],f[h],f[j]]);
   if(c.isPointInPath(x*ratio,y*ratio)){picked=true;break}
  }
  if(!picked)continue;
  if(b.e)goPlace(b.e);
  else{
   showPanel('context','Фоновое здание');
   add('<p>Современный контур OpenStreetMap. Советская дата постройки и назначение пока неизвестны. Высота и облик показаны условно.</p>');
   btn(out,'Скрыть фоновую застройку',()=>{contextChoice=true;opts.context=false;refresh();close();saveSoon()},'action')
  }
  return
 }
 close();deselect()
}
function manual(){
 stopRide();move=null;cam.d=clamp(cam.d,5,area==='district'?950:480);cam.p=clamp(cam.p,23,86);
 const limit=area==='district'?212:area==='city'?355:Math.max(data.w,data.d,85);
 cam.x=clamp(cam.x,-limit,limit);cam.z=clamp(cam.z,-limit,limit);
 busyUntil=performance.now()+150;dirty=true;saveSoon();
}
function zoomBy(f,x=W/2,y=H/2){
 setup();const p=unproject(x,y);cam.d=clamp(cam.d*f,5,area==='district'?950:480);setup();const q=unproject(x,y);cam.x+=p[0]-q[0];cam.z+=p[1]-q[1];manual();
}
const fingers=new Map();let moved=false,startX,startY;
function pair(){
 const [[x,y],[a,b]]=[...fingers.values()];return [dist(x-a,y-b),Math.atan2(y-b,x-a),(x+a)/2,(y+b)/2]
}
view.oncontextmenu=e=>e.preventDefault();
view.onwheel=e=>{e.preventDefault();zoomBy(Math.exp(clamp(e.deltaY,-150,150)*.00165),e.clientX,e.clientY)};
view.onpointerdown=e=>{
 if(!fingers.size){moved=false;startX=e.clientX;startY=e.clientY}
 fingers.set(e.pointerId,[e.clientX,e.clientY]);view.setPointerCapture(e.pointerId);
};
view.onpointermove=e=>{
 const prev=fingers.get(e.pointerId);if(!prev)return;
 const x=e.clientX,y=e.clientY;
 if(fingers.size>1){
  const [len,a,u,v]=pair();fingers.set(e.pointerId,[x,y]);
  const [l,b,i,j]=pair();cam.a-=(b-a)/rad;cam.p+=(j-v)*.18;zoomBy(len/Math.max(1,l),i,j);moved=true;return
 }
 if(!moved&&dist(x-startX,y-startY)<4)return;moved=true;
 if(e.shiftKey||e.buttons&2||e.altKey){cam.a+=(x-prev[0])*.31;cam.p+=(y-prev[1])*.21}
 else{setup();const a=unproject(...prev),b=unproject(x,y);cam.x+=a[0]-b[0];cam.z+=a[1]-b[1]}
 manual();fingers.set(e.pointerId,[x,y]);
};
view.onpointerup=e=>{
 if(fingers.has(e.pointerId)&&!moved&&e.button===0)pick(e.clientX,e.clientY);
 fingers.delete(e.pointerId)
};
view.onpointercancel=view.onlostpointercapture=e=>fingers.delete(e.pointerId);
$('playback').onclick=play;$('newsTitle').onclick=journal;$('date').onclick=yearsPanel;$('today').onclick=journal;$('about').onclick=info;
$('exitRide').onclick=stopRide;$('closer').onclick=()=>zoomBy(.72);$('farther').onclick=()=>zoomBy(1.38);$('north').onclick=()=>{stopRide();jump({a:0,p:64})};
$('year').oninput=e=>{pause();setYear(e.target.value);busyUntil=performance.now()+140};
addEventListener('keydown',e=>{
 if(e.key==='Escape'){stopRide();pause();close();deselect();document.body.classList.remove('clean');return}
 if(e.target.matches('input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;
 const key=e.key.toLowerCase();
 if(key==='h'||key==='р')document.body.classList.toggle('clean');
 if(key==='m'||key==='ь'){if(orbit)stopRide();else{stopRide();orbit=true;rideStatus('Обзор панорамы')}}
 if(key==='/'){e.preventDefault();query()}
 if(key==='+'||key==='=')zoomBy(.8);
 if(key==='-')zoomBy(1.25);
 if(key.startsWith('arrow')){
  e.preventDefault();if(key==='arrowleft')cam.a-=6;if(key==='arrowright')cam.a+=6;if(key==='arrowup')cam.p+=4;if(key==='arrowdown')cam.p-=4;manual()
 }
});
function restore(hash){
 stopRide();pause();move=null;close();selected=null;
 if(hash.startsWith('#view/')){
  const [y,id,x,z,d,a,p,l,w,e,...flags]=hash.slice(6).split('/');
  if([y,x,z,d,a,p,l,w].every(k=>Number.isFinite(+k))&&['city','district',...Object.keys(survey.sheets)].includes(id)){
   changeArea(id);Object.assign(cam,{x:+x,z:+z,d:+d,a:+a,p:+p});manual();
   opts.light=clamp(Math.round(+l),0,3);opts.weather=clamp(Math.round(+w),0,2);
   ['context','trees','labels','traffic','plan','buildings','approx','mark','feed','water'].forEach((k,i)=>{if(flags[i]!=null)opts[k]=flags[i]==='1'});
   contextChoice=true;setYear(y);selected=byId.get(e)||null;if(selected&&here(selected)&&valid(selected))record(selected);else selected=null;
   return
  }
 }
 if(hash==='#district'){district();return}
 if(hash==='#night'){opts.light=3;refresh();return}
 if(hash==='#tour'){goView(0);tour=1;tourStop();return}
 if(hash){
  const [id,yr]=hash.slice(1).split('@'),e=byId.get(id);
  if(e){goPlace(e,Number(yr?.split('~')[0])||e.year);Object.assign(cam,move.to);move=null;return}
  location.replace('atlas.html'+hash);return
 }
 changeArea('city');Object.assign(cam,home);refresh();
}
addEventListener('hashchange',()=>restore(location.hash));
addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else dirty=true});
let lastTick=0,polish=false;
function frame(now){
 const dt=Math.min(.18,(now-lastTick)*.001);lastTick=now;t+=dt;
 if(tour&&now>tourAt){if(++tour>cameraViews.length)stopRide();else tourStop()}
 if(move){
  const progress=clamp((now-move.began)/move.duration,0,1),k=progress*progress*(3-2*progress);
  for(const key of ['x','z','a','d','p'])cam[key]=move.from[key]*(1-k)+move.to[key]*k;
  if(progress===1){move=null;saveSoon()}dirty=true;
 }
 if(orbit||tour&&!move){cam.a+=dt*(orbit?3.5:1.55);dirty=true}
 if(follow){
  const [x,z,a]=follow.at(t);cam.x=x;cam.z=z;cam.a+=(((90+a/rad-cam.a)%360+540)%360-180)*Math.min(1,dt*3);
  if(follow.kind==='air'){cam.p=47;cam.d=clamp(cam.d,29,60)}dirty=true
 }
 const low=!!(move||orbit||tour||follow||now<busyUntil);
 if(!low&&polish)dirty=true;
 if(dirty){render(low);polish=low}
 if(now-lastPaint>32||low){animate(t);lastPaint=now}
 requestAnimationFrame(frame)
}
prepare();resize();restore(location.hash);refresh();pause();render();$('load').hidden=true;requestAnimationFrame(frame);
