'use strict';
const icons={
 search:['Поиск','<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>'],
 compare:['Сравнить годы','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 2v20M6 8h3M6 12h3M6 16h3"/>'],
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
const matching=r=>r.choosePlant?null:toPlace.get(r.id)||byId.get(r.placeLinks?.[0]);
const display=e=>e.namesByYear?.[opts.year]||e.name;
const localName=()=>area==='city'?'Николаевск-на-Амуре':area==='district'?'Николаевский район':
 area===rightBank.P&&opts.year>=1936&&opts.year<1961?'Горбаза № 1':data.name;
let contextChoice=false,mode='',timer,toastTimer,move=null,follow=null,orbit=false,tour=0,tourAt=0,t=0,lastPaint=0,busyUntil=0,saveTimer;
const clockNames=['День','Золотой час','Сумерки','Ночь'],weatherNames=['Ясно','Дождь','Снег'];
const cameraViews=[
 ['Порт и центр города',home],['Гавань и мыс Кошка',{x:-25,z:39,d:37,p:26,a:22}],
 ['Советская улица',{x:-15,z:24,d:23,p:34,a:66}],['Площадь у почтамта',{x:-44,z:24,d:18,p:38,a:-33}],
 ['Панорама города',{x:-5,z:5,d:142,p:49,a:24}],['Аэродром в Сергеевке',{x:-186,z:-36.6,d:73,p:53,a:6}]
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
 leaveInnoLight();
 if(mode==='expedition'||mode==='roads'){dirty=true;saveSoon()}
 mode=k;panel.dataset.mode=k;panel.hidden=false;panel.querySelector('h2').textContent=title;out.replaceChildren();panel.scrollTop=0;gazetteer.backButton(out);
 for(const el of $('tools').children)el.classList.toggle('active',el.dataset.key===k);
}
function close(){leaveInnoLight();if(mode==='expedition'||mode==='roads'){dirty=true;saveSoon()}mode='';panel.dataset.mode='';panel.hidden=true;for(const el of $('tools').children)el.classList.remove('active')}
function deselect(){
 if(selected===mnogStation||selected===polovinkaPoultry)$('heading').textContent=' · '+opts.year+' г.';
 selected=null;dirty=true;saveSoon()
}
$('close').onclick=()=>{close();deselect()};
function refresh(){
 $('locale').textContent=localName();$('climate').textContent=pairYear?'Сравнение · только объекты с датами':clockNames[opts.light]+' · '+(banksWinter()?'февраль 1941':skiWinter()?'январь 1941':weatherNames[opts.weather].toLowerCase())+(opts.context&&area!=='district'?' · Фон без дат':'');
 $('heading').textContent=((selected===mnogStation||selected===polovinkaPoultry)?' · фон ':' · ')+opts.year+' г.';$('year').value=opts.year;$('date').textContent=opts.year;
 $('year').style.setProperty('--pos',(opts.year-1918)/73*100+'%');
 const rows=chronicle.years[opts.year];$('newsTitle').textContent='События '+opts.year+' года  ›';
 $('items').replaceChildren();$('feed').hidden=!opts.feed;
 const local=(['red','susanino','polovinka',rightBank.K,rightBank.P].includes(area)||vershinka.sheets.has(area)||mago.sheets.has(area)||strait.sheets.has(area)||chlya.sheets.has(area)||inno.sheets.has(area)||liman.sheets.has(area)||banks.sheets.has(area)||ski.sheets.has(area))?rows.filter(r=>matching(r)?.sheet===area||banks.journal.get(r.id)?.some(id=>byId.get(id)?.sheet===area)||liman.journal.get(r.id)?.some(id=>byId.get(id)?.sheet===area)||ski.journal.get(r.id)?.some(id=>byId.get(id)?.sheet===area)||inno.journal.get(r.id)?.some(id=>byId.get(id)?.sheet===area)||chlya.journal.get(r.id)?.some(id=>byId.get(id)?.sheet===area)||strait.journal.get(r.id)?.some(id=>byId.get(id)?.sheet===area)||mago.journal.get(r.id)?.some(id=>byId.get(id)?.sheet===area)||villageGuide.many.get(r.id)?.some(id=>byId.get(id)?.sheet===area)):[];
 if(local.length)$('newsTitle').textContent=localName()+' · '+opts.year+' г.  ›';
 for(const row of (local.length?local:rows).slice(0,5)){
  const e=matching(row);
  const title=row.id===116?'Санитарный рейс И. Ф. Черемушникова':row.id===74?'Рейс Водопьянова на Сахалин':row.text.replace(/^\(требует уточнения\)\s*–?\s*/,'').split('. ')[0];
  btn($('items'),title,()=>read(row),'item','<b>'+(e?'<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor"><path d="M3 13 13 3M5 3h8v8"/></svg>':'·')+'</b><span>'+esc(title)+'</span>').title=row.text;
 }
 dirty=true;
}
function setYear(n,reset=true){
 if(follow?.crossing)stopRide();
 if(reset&&(selected===mnogStation||selected===polovinkaPoultry)){deselect();if(mode==='record')close()}
 if(reset&&(mode==='coast'||mode==='village'||mode==='expedition'||mode==='roads'))close();
 opts.year=clamp(Math.round(+n)||1984,1918,1991);
 if(!contextChoice&&reset)opts.context=!timer&&!vershinka.sheets.has(area)&&!mago.sheets.has(area)&&!strait.sheets.has(area)&&!chlya.sheets.has(area)&&!inno.sheets.has(area)&&!liman.sheets.has(area)&&!banks.sheets.has(area)&&!ski.sheets.has(area)&&opts.year>=1970&&!villageGuide.stops.has(selected?.id);
 if(reset&&selected&&!valid(selected)){
  const stages=vershinka.stages.find(list=>list.includes(selected.id));
  const next=stages?.map(id=>byId.get(id)).find(e=>valid(e));
  if(next){goPlace(next,opts.year);return}
  if([rightBank.yard,rightBank.repair].includes(selected.id)&&opts.year>=1949)
   selected=byId.get(opts.year<1959?rightBank.yard:rightBank.repair);
  const ref=albumById.get(selected.id);
  if(ref?.stages&&valid(yardEntry(ref,opts.year)))selected=yardEntry(ref,opts.year)
 }
 if(reset&&selected&&!valid(selected)){selected=null;if(mode==='record')close()}
 if(follow&&(opts.year<follow.since||follow.hydro&&(opts.year!==follow.since||!riverActive())))stopRide();
 refresh();if(mode==='journal')journal();else if(mode==='record'&&selected)record(selected);
 saveSoon()
}
function pause(){
 clearInterval(timer);timer=0;$('playback').innerHTML=icon('play');$('playback').title='Воспроизвести летопись'
}
let buildAt=0;
function announceBuild(){
 const dated=studies.filter(d=>!d.transport&&(!d.airport||d!==terminalStudy&&d.key!=='tent')).flatMap(d=>[d.id,...d.also||[]]).map(id=>byId.get(id)).filter(e=>e.year===opts.year&&!['cape-koshka-dorm-five','cape-koshka-workshops','cape-koshka-dorm-one','locality-koshka-1158','yard-mess-1940','pronge-workshops-1941'].includes(e.id));
 const news=[...new Set([...dated,...events.filter(e=>e.year===opts.year&&e.constructionEvent),...housingRecords.filter(h=>h.date===opts.year).map(h=>matching(h.row))].filter(Boolean))];
 if(!news.length)return;
 const localNews=(vershinka.sheets.has(area)||strait.sheets.has(area)||chlya.sheets.has(area)||inno.sheets.has(area)||liman.sheets.has(area)||banks.sheets.has(area)||ski.sheets.has(area)||mago.sheets.has(area)||Object.hasOwn(expedition.names,area))?news.filter(here):[];
 const e=localNews.length?localNews[buildAt++%localNews.length]:news[buildAt++%news.length];
 $('toast').hidden=false;$('toast').textContent=opts.year+' · '+display(e)+(news.length>1?'  ·  ещё '+(news.length-1):'');
 $('toast').onclick=()=>{$('toast').hidden=true;journal();pause()};
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2110);
}
function play(){
 endPair();
 if(timer){pause();return}
 stopRide();close();deselect();if(opts.year===1991)setYear(1918);
 if(!contextChoice){opts.context=false;refresh()}
 $('playback').innerHTML=icon('pause');$('playback').title='Пауза';
 timer=setInterval(()=>{setYear(opts.year+1);announceBuild();if(opts.year===1991)pause()},2350)
}
function changeArea(id){
 endPair();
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
function compareYard(d){
 const first=d.stages[0],last=d.stages.at(-1);
 goPlace(yardEntry(d,last[0]),last[0]);
 // Both dates share the exact same camera, even when the first structure is smaller.
 const target=move.to;Object.assign(cam,target,{x:d.point[0],z:d.point[1]});
 if(d.photoYears){cam.a=5;cam.p=23;cam.d=W<700?3.9:3.74}
 startPair(first[0],50)
}
function visitQuay(i,album=portAlbum){
 const d=album[(i+album.length)%album.length];
 goPlace(byId.get(d.id),d.year);
 if(move&&move.duration>1){
  const distance=dist(move.from.x-move.to.x,move.from.z-move.to.z);
  if(distance>9&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   move.lift=distance*.57;move.duration=1800
  }else if(distance>9)move.duration=1
 }
}
function riverMenu(){
 showPanel('quay','Гидроаэропорт на Амуре');
 add('<p>На западе Николаевска, у устья Каморы, самолёты садились прямо на воду. Зимой аэродромом служил лёд Амура.</p>');
 btn(out,'Хроника полётов · 1930–1948',()=>flightLog.open(1930),'stationAccess');
 for(const d of riverStops.filter(d=>d.transport))btn(out,d.year+' · Полёт '+(d.key==='f13'?'СССР-127':d.short),()=>riverRide(d.year),'archAccess');
 add('<small>Полёты показаны по условному кругу. Ни место посадки 1930 года, ни название залива для зимы 1948-го установить не удалось.</small>');
 btn(out,'1931 · Почему разошлись даты',()=>goPlace(earlyRiver,1931));
 for(const [i,d] of riverStops.entries()){
  btn(out,d.title,()=>visitQuay(i,riverStops),'quayRow','<img src="'+d.photos[0][0]+'" alt=""><span><b>'+d.year+'</b>'+esc(d.title)+'</span>')
 }
 btn(out,'Весь берег у Каморы',riverOverview);
 btn(out,'Дальше к аэропорту в Сергеевке',airMenu);
 add('<h3>Из летописи</h3>');
 add('<p>В 1930 году Михаил Водопьянов провёл транспортный рейс из Хабаровска в Оху через Николаевск. Гидроаэропорт появился позднее.</p>');
 link(...yardYear(1930,74));
 add('<p>В 1935 году лётчик И. Ф. Черемушников доставил врача в отдалённое село Нижнего Амура. Название села в записи отсутствует.</p>');
 btn(out,'Сравнить с заметкой «Правды»',()=>flightLog.open(1935),'stationAccess');link(...yardYear(1935,116))
}
function riverOverview(){
 opts.weather=0;opts.traffic=true;opts.water=true;
 goPlace(byId.get('priority-93-harbor'),1934);
 jump({x:-128.40,z:W<700?.5:.91,d:W<700?5.15:4.05,a:103,p:37},1)
}
function riverChoices(d){
 const row=document.createElement('div');row.className='riverChoices';out.append(row);
 for(const q of riverStops.filter(r=>r.transport)){
  const el=btn(row,q.year+' · '+(q.key==='f13'?'F 13':q.short),()=>visitQuay(riverStops.indexOf(q),riverStops),'riverSeason');
  el.setAttribute('aria-pressed',String(d===q))
 }
 if(d)btn(out,d.transport?'Следовать за самолётом':'Полёт над Амуром · 1934',()=>riverRide(d.transport?d.year:1934),'riverStart');
 btn(out,'Хроника полётов и источники',()=>flightLog.open(d?.year||1932),'stationAccess')
}
function skyPlay(hold){
 if(!follow?.hydro)return;
 follow.hold=hold;
 const b=$('skyPause');
 b.innerHTML=icon(hold?'play':'pause');
 b.title=hold?'Продолжить полёт':'Приостановить полёт';
 b.setAttribute('aria-label',b.title);dirty=true
}
function riverRide(year,reset=true){
 const d=flightAt(year);if(!d)return;
 pause();stopRide();close();deselect();endPair();changeArea('city');move=null;
 Object.assign(opts,{weather:d.season==='winter'?2:0,traffic:true,approx:true,water:true,buildings:true});
 setYear(year);if(reset)riverEpoch=t;
 follow={hydro:true,since:year,name:d.short,view:0};
 $('ride').classList.add('inFlight');
 skyPlay(matchMedia('(prefers-reduced-motion: reduce)').matches);
 riverCamera(0,true);
}
function riverCamera(dt,snap=false){
 const elapsed=t-riverEpoch,f=riverSample(elapsed);
 const phase=opts.year===1934&&f.phase==='Пробег'?'Глиссирование':f.phase;
 if(follow.phase!==phase){
  follow.phase=phase;
  rideStatus(follow.name+' · '+phase)
 }
 const view=follow.view;
 $('skyPhase').value=Math.floor(((elapsed%riverPeriod)+riverPeriod)%riverPeriod/riverPeriod*1000);
 $('skyPhase').setAttribute('aria-valuetext',phase);
 if(snap)$('skyCam').textContent=['Сбоку','Сзади','Сверху'][view];
 riverFocus=f.h+.055;
 const size=opts.year===1930?1.19:1;
 cam.d=((W<700?1.97:1.55)*size+f.h*.43)*[1,1.14,1.93][view];
 cam.p=[28+f.h*6,20+f.h*3,76][view];
 cam.x=f.x;cam.z=f.z;
 const target=f.angle/rad+[34,90,0][view];
 cam.a+=(((target-cam.a)%360+540)%360-180)*(snap?1:Math.min(1,dt*4));
 dirty=true
}
$('skyPause').onclick=()=>skyPlay(!follow.hold);
$('skyPhase').oninput=e=>{if(follow?.hydro){skyPlay(true);riverEpoch=t-Number(e.target.value)*riverPeriod/1000;riverCamera(0,true)}};
$('skyCam').onclick=()=>{if(follow?.hydro){follow.view=(follow.view+1)%3;riverCamera(0,true)}};
$('skyNote').onclick=()=>flightLog.open(opts.year);

function airOverview(houses=false){
 pause();stopRide();close();deselect();changeArea('city');
 opts.buildings=true;opts.approx=true;opts.labels=true;
 setYear(1991);
 jump(houses?{x:-144.66,z:-17.1,d:W<700?40:27,p:63,a:W<700?-49:-8}:{x:-180.25,z:-32.55,d:W<700?28:18,p:44,a:8},1)
}
function airMenu(){
 showPanel('quay','Аэропорт и Аэродромная');
 add('<p>От деревянной вышки до аэровокзала 1991 года. Нажмите на остановку, чтобы осмотреть её на карте.</p>');
 btn(out,'К гидроаэропорту у Каморы',riverMenu);
 btn(out,'Аэровокзал · фотографии и 3D',()=>stationReader.open(),'stationAccess');
 btn(out,'Столовая на 40 мест · 1957',()=>stationReader.open('hall'));
 btn(out,'Сравнить детали фасадов',()=>stationReader.open('compare'));
 btn(out,'Сравнить фасады 1952 и 1991 годов',()=>compareYard(terminalStudy),'archAccess');
 btn(out,'Стоянка и службы аэропорта',()=>airOverview());
 btn(out,'Улица Аэродромная · пять домов',()=>airOverview(true));
 btn(out,'Полоса и взлёт самолёта',()=>goPlace(byId.get('airport-1941'),1984));
 add('<small>Самолёт движется по условной полосе. В слое «Современная ось 11/29» можно сверить её с нынешней картой. Срок показа моделей не определяет дату сноса.</small>');
 for(const [i,d] of airStops.entries()){
  const label=d===terminalStudy?'Аэровокзал с балконом':d.title;
  btn(out,label,()=>visitQuay(i,airStops),'quayRow','<img src="'+yardImage(d,d.year)+'" alt=""><span><b>'+d.year+'</b>'+esc(label)+'</span>')
 }
 add('<h3>Другие свидетельства</h3>');
 for(const id of ['aviation-144','aviation-nikolaevsk']){
  const e=byId.get(id);btn(out,e.year+' · '+e.name,()=>goPlace(e,e.year))
 }
}
function stopCount(n){
 const forms={one:'остановка',few:'остановки',many:'остановок'};
 return n+' '+(forms[new Intl.PluralRules('ru').select(n)]||'остановок')
}
function quayMenu(album=portAlbum){
 if(album===riverAlbum||album===riverStops){riverMenu();return}
 if(album===airStops){airMenu();return}
 const yard=album===yardAlbum;
 showPanel('quay',yard?'Верфь и промыслы':'Порт и заводы');
 if(yard)btn(out,'Рабочие берега · три карты',()=>coastBook.open('ozerpakh'),'stationAccess');
 add(yard?'<p>Верфь, промыслы и жизнь рабочих посёлков. Для сравнения двух лет доступны '+yardAlbum.filter(d=>d.stages).length+' моделей.</p>':'<p>Пять остановок от здания портового управления до завода «Мобиль». Выберите место, чтобы увидеть его на карте.</p>');
 album.forEach((d,i)=>{
  const e=byId.get(d.id);
  btn(out,d.title,()=>visitQuay(i,album),'quayRow','<img src="'+yardImage(d,d.year)+'" alt=""><span><b>'+esc(d.stages?d.stages[0][0]+(d.snapshots?' / ':'–')+d.stages.at(-1)[0]:e.dateLabel||d.year)+'</b>'+esc(d.title)+'</span>')
 })
}
function quayControls(d,showNav=true){
 const album=d.hydro?riverStops:d.airport?airStops:d.yard?yardAlbum:portAlbum,i=d.airport?airPosition(d,opts.year):album.indexOf(d),bar=document.createElement('div');
 bar.className='quayNav';if(showNav)out.append(bar);
 const arrow=(delta,glyph)=>{
  const b=btn(bar,glyph,()=>visitQuay(i+delta,album),'quayArrow');
  b.title=album[(i+delta+album.length)%album.length].title;
  b.setAttribute('aria-label',(delta<0?'Назад · ':'Далее · ')+b.title)
 };
 arrow(-1,'‹');
 btn(bar,(d.hydro?'На Амуре · ':d.airport?'Аэропорт · ':d.yard?'Верфь и промыслы · ':'Порт и заводы · ')+(i+1)+' / '+album.length,()=>quayMenu(album),'quayList').title='Все остановки';
 arrow(1,'›');
 if(d.hydro)riverChoices(d);
 if(d===terminalStudy||d===canteenRecord){
  const hall=d===canteenRecord;
  btn(out,hall?'Осмотреть зал в разрезе':'Сопоставить фото и 3D',()=>stationReader.open(hall?'hall':opts.year===1991?'july':'front'),'stationAccess')
 }
 const page=shoreStops.find(p=>p.keys.includes(d.key));
 if(page)btn(out,page.name+' · историческая карта',()=>coastBook.open(page.id),'archAccess');
 const label=d.key==='ozcrane'?'Катер и кран · три ракурса':d.key==='tnflow'?'Путь рыбы в 3D':d.key==='ozcans'&&opts.year===1945?'Дневник смены в 3D':d.key==='cannery'&&opts.year>=1942?'Конвейер в движении':d.legend?'Схема и модель в 3D':d.key==='pronge'?'Газета и модель в 3D':'Фото и модель в 3D';
 btn(out,label,()=>openArchitecture(cityAlbum.indexOf(d),true,opts.year),'quayPhoto','<img src="'+yardImage(d,opts.year)+'" alt=""><span>'+label+'</span><span aria-hidden="true">›</span>');
 if(d.stages){
  const a=d.stages[0],b=d.stages.at(-1);
  const row=document.createElement('div');row.className='yardActions';out.append(row);
  for(const [date,title] of d.stages){
   const el=btn(row,''+date,()=>goPlace(yardEntry(d,date),date),'yardChip');
   el.title=title;el.setAttribute('aria-pressed',String(yardStage(d,opts.year)[0]===date))
  }
  btn(row,'Сравнить',()=>compareYard(d),'yardCompare').title='Сравнить '+a[0]+' и '+b[0]+' годы'
 }
}
function record(e,trip){
 showPanel('record',display(e));const r=docIndex.get(e.record);
 if(e===mnogStation||e===polovinkaPoultry)$('heading').textContent=' · фон '+opts.year+' г.';
 const y=e.record===93?'Открытие · 1932':e.namesByYear?.[opts.year]?opts.year:e.dateLabel||(e.attestedYears?e.attestedYears.join(' · '):e.year||'Без даты');
 add('<div class="kicker">'+esc(y)+' · '+esc(localName())+'</div>');
 const modelRef=albumById.get(e.id)||buildings.find(b=>b.e===e)?.ref;
 const roadStop=localTour.nav(e,trip);
 if(!roadStop&&!fieldTrip.nav(e,trip))villageNav(e);
 magoView.controls(e);straitView.controls(e);chlyaView.controls(e);innoView.controls(e);banksView.controls(e);limanView.controls(e);skiView.controls(e);
 if(vershinka.stops.has(e.id))mountainControls(e,vershinka.stops.get(e.id));
 if(modelRef?.site&&!modelRef.village)quayControls(modelRef,!roadStop&&!liman.stops.has(e.id));
 if(e===earlyRiver){btn(out,'Все остановки у Каморы',riverMenu,'archAccess');riverChoices()}
 if(e.areaOnly&&!e.hydro){
  btn(out,'Аэропорт · все остановки',airMenu,'archAccess');
  if(e.id==='airport-1941'){
   toggle('modernAxis','Современная ось 11/29');
   toggle('traffic','Движение транспорта');
   add('<small>Взлёт показан с 1948 года. Движение самолёта, размеры и направление полосы условны.</small>');
   link('История нынешней полосы','atlas.html#airfield-runway')
  }
 }
 add('<p>'+esc(e.note||r?.text||e.registryDetail||'Запись из городского реестра.')+'</p>');
 if(e.registryDetail&&e.registryDetail!==e.note)add('<p>'+esc(e.registryDetail)+'</p>');
 if(e.siteFrom>opts.year){
  add('<small>В этом году показан район поиска по архивной записи. Центр сельсовета отмечен с '+e.siteFrom+' года.</small>');
 }else if(modelRef?.village&&modelRef.known){
  add('<small>За основу взят современный контур здания. Цвет, фасад и детали реконструированы условно.</small>')
 }else if(modelRef?.village&&(e.sheet===vershinka.upper||e.sheet===vershinka.works||e===mnogStation)){
  if(e===mnogStation)add('<small>Пунктир обозначает примерное место в посёлке.</small>')
 }else if(roadStop&&(e===polovinkaPoultry||e.record===346)){
  add('<small>Пунктир отмечает условное место в пределах поселения.</small>')
 }else if(e.sheet==='ice1941'){
  add('<small>Реконструкция на отдельной схеме. Форма судна и расположение фигур условны.</small>')
 }else if(modelRef?.village){
  add('<small>Условная модель. Пунктир показывает примерное место. Год свидетельства может отличаться от года постройки.</small>')
 }else if(modelRef?.industry){
  add('<small>Типовая модель производства. По летописи известен вид предприятия. Положение, размеры и облик цехов условны.</small>')
 }else if(modelRef?.site){
  add('<small>'+esc(modelRef.basis)+(modelRef.known?'':' Пунктиром отмечено примерное место.')+'</small>')
 }else if(modelRef){
  btn(out,modelRef.typical?'Типовой дом и фотографии':'Модель и фотографии',()=>openArchitecture(cityAlbum.indexOf(modelRef)),'archAccess');
  if(!['rdk','hospital'].includes(modelRef.key))add('<small>'+esc(modelRef.typical?'Типовой облик. Материал и детали этого дома не подтверждены снимком.':modelRef.basis)+(e.p?'':' Пунктир показывает район поиска.')+'</small>')
 }
 if(modelRef?.hydro){
  if(e.record===93)btn(out,'1931 · Первая запись в летописи',()=>goPlace(earlyRiver,1931));
  if(e.id==='ice-po2')btn(out,'257-й отряд в Сергеевке',()=>{opts.weather=0;goPlace(byId.get('aviation-257'),1948)});
  else btn(out,'Общий вид устья',riverOverview)
 }
 if(modelRef===canteenRecord){
  add('<h3>Где искать план здания</h3><small>Путеводитель по архиву края перечисляет документы горисполкома и авиаотряда. Наличие планов в этих фондах пока не подтверждено.</small>');
  for(const entry of airRegister)link(...entry)
 }
 if(e.id==='aviation-257')btn(out,'Зимой на льду · По-2',()=>visitQuay(3,riverAlbum),'archAccess');
 if(modelRef?.airport||e.areaOnly&&!e.hydro){
  if(e.id==='airport-1957')btn(out,'Сравнить фасады по снимкам',()=>stationReader.open('compare'),'archAccess');
  if(modelRef?.number)btn(out,'Вся Аэродромная',()=>airOverview(true));
  else if(e.id!=='airport-1941')btn(out,'Полоса и взлёт самолёта',()=>goPlace(byId.get('airport-1941'),Math.max(1948,opts.year)));
  if(modelRef===terminalStudy)btn(out,'Что известно о 1957 годе',()=>goPlace(byId.get('airport-1957'),1957));
  if(e.id==='airport-1941')btn(out,'К стоянке и аэровокзалу',()=>airOverview());
 }
 if(e.sheet===vershinka.upper||e.sheet===vershinka.works)add('<small>Отдельная схема. Взаимное положение объектов и расстояния условны.</small>');
 if(roadStop&&e.noStructure)add('<small>Пунктир показывает район поиска.</small>');
 else if(e.overviewOnly&&(banks.stops.has(e.id)||chlya.stops.has(e.id)||inno.stops.has(e.id)||ski.stops.has(e.id)))add('<small>Откройте скан, чтобы увидеть подпись на исходном листе.</small>');
 else if(e.overviewOnly)add('<small>На генплане можно также найти две пилорамы. Их связь с лесным складом не установлена.</small>');
 else if(e.noStructure)add('<small>Пунктир показывает район поиска. Отдельное здание по этой записи не установлено.</small>');
 else if(!modelRef&&!e.areaOnly&&!e.localOnly&&e.archive!=='portArchive')add('<small>'+(!e.p?'Пунктир обозначает район поиска. Место и форма модели условны.':'Контур на картографической основе. Облик здания реконструирован условно.')+'</small>');
 magoView.more(e);straitView.more(e);chlyaView.more(e);innoView.more(e);banksView.more(e);limanView.more(e);skiView.more(e);
 localTour.more(e);
 fieldTrip.more(e);
 villageLinks(e);
 if(e.archive==='upperProngeArchive')add('<img src="upper-pronge-ams.jpg" alt="Верхнее Пронге на листе NN 54-11">');
 if(e.archive==='portArchive')portGallery();
 if(e.attestedYears?.length>1)group(e.attestedYears,e.attestedYears.indexOf(opts.year),i=>setYear(e.attestedYears[i]));
 if(!e.localOnly)link(e.archive?'Полная карточка в атласе':'Открыть в атласе','atlas.html#'+e.id+(e.year||e.id===outskirts.bird?'@'+(e.id==='airport-1941'?1941:e.id==='aviation-257'?1948:e.hydro?e.year:opts.year):''));
 if(e.archive)btn(out,'Показать архив',()=>location.href='atlas.html?archive=1#'+e.id+'@'+opts.year,'action');
 add('<h3>Источники</h3>');
 const seen=new Set();
 const source=(l,u)=>{if(u&&!seen.has(u)){seen.add(u);link(l,u)}};
 for(const [label,url] of e.evidence||[])source(label,url);
 source(r?.sourceLabel||'Городская летопись',r?.url||(typeof e.record==='number'?yearURL(r?.y||e.year,e.record):e.sourceURL||links[e.source]));
 btn(out,'Скопировать ссылку',copyView,'action')
}
function goPlace(e,y,trip){
 if(!e)return;pause();stopRide();
 const swap=area!==(e.sheet||'city');changeArea(e.sheet||'city');
 selected=e;opts.buildings=true;
 if(e.season){opts.weather=e.season==='winter'?2:0;opts.traffic=true;opts.water=true;riverEpoch=t}
 if(!e.p)opts.approx=true;
 const date=y&&valid(e,y)?y:valid(e)?opts.year:e.siteFrom||e.year||e.visibleFrom||opts.year;
 const guided=villageGuide.stops.has(e.id)||fieldTrip.targets.has(e.id)||localTour.byPlace.has(e.id);
 if(e.id===rightBank.pier){opts.traffic=true;opts.water=true;if(opts.weather===2)opts.weather=0}
 if(!contextChoice)opts.context=date>=1970&&!guided&&!vershinka.sheets.has(area);
 setYear(date,false);
 const [x,z]=placed.get(e);let d=e.p?15:clamp((e.mapSize||17)*1.24,15,99);
 if(W<700&&e.radius)d=Math.max(d,5.4* Math.min(e.radius,12));
 if(e.archive==='portArchive')d=31;
 if(e.id==='airport-1941'){
  const offset=W>800?10:0;
  jump({x:x+offset,z:z+2,d:W<700?128:77,p:53,a:5},swap?1:900);record(e);return
 }
 const model=buildings.find(b=>b.e===e&&b.parts&&!(e.siteFrom>opts.year));
 if(model){
  const yaw=model.yaw;
  const a=model.ref.key==='ped'?10:model.ref.key==='post'?25:yaw;
  const offset=guided?villageOffset():W>800?model.ref.hydro?Math.min(.145,184/Math.max(H*1.02,Math.min(H*1.52,W*1.55))):.145:0;
  d=Math.max(4.05,model.detailSize*(W<700?4.7:3.35));
  if(model.ref.village)d=Math.max(2.2,model.detailSize*(W<=700?4.9:3.5),model.h*6.6);
  if(model.ref.key==='village-wintership')d*=W<=700?.83:.79;
  if(model.bulbs)d*=.69;
  const catchView=model.ref.key==='village-banks-catch';
  if(catchView)d=model.detailSize*(W<=700?Math.max(1.95,1.27*H/W):2.11);
  if(guided&&W>700)d*=Math.max(1,1.05*H/(W-388));
  if(model.ref.yard)d=Math.max(2.15,model.detailSize*(W<700?4.45:3.14),model.h*(W<700?7.4:5.75));
  if(model.ref.airport||model.ref.hydro){
   d=Math.max(1.7,model.detailSize*(W<700?4.44:3.14),model.h*(W<700?6.1:4.65))
  }
  jump({x:x+Math.cos(a*rad)*d*offset,z:z+Math.sin(a*rad)*d*offset,d,p:catchView?64:model.ref.key==='mess'?52:model.ref===canteenRecord?45:model.ref.hydro&&model.ref.transport?26:model.ref.key==='heli'?36:32,a},swap?1:900);
 }else if(e.noStructure||e.siteFrom>opts.year)jump(villageArea(e),swap?1:900);
 else jump({x,z,d,p:39,a:swap?24:cam.a},swap?1:900);
 if(guided&&!swap)move.lift=Math.max(0,dist(x-cam.x,z-cam.z)*.65-4);
 record(e,trip)
}
function read(row){
 if(banksView.read(row)||limanView.read(row)||skiView.read(row)||innoView.read(row)||chlyaView.read(row)||straitView.read(row)||magoView.read(row)||localTour.journalRow(row)||villageJournal(row))return;
 const e=matching(row);
 if(e){goPlace(e,row.y||opts.year);if(row.text!==e.note&&row.text!==e.registryDetail)add('<h3>Из летописи</h3><p>'+esc(row.text)+'</p>');return}
 pause();showPanel('story','Летопись · '+(row.y||opts.year));add('<p>'+esc(row.text)+'</p>');link(row.sourceLabel||'Перейти к источнику',row.url||yearURL(row.y||opts.year,row.id));
 if(row.choosePlant){
  const date=row.y||opts.year;
  for(const id of row.placeLinks){
   const plant=byId.get(id);
   btn(out,plant.mapLabel+' · '+date,()=>goPlace(plant,date),'stationAccess')
  }
  if(date===1970)link(...limanSources.archives)
 }
 if(row.id==='oremif-fzo-plan')btn(out,'Учебные заведения Оремифа',()=>coastBook.open('oremif'),'stationAccess');
 if(row.id===116)btn(out,'Сопоставить со статьёй 1937 года',()=>flightLog.open(1935),'stationAccess');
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
 showPanel('years',pairYear?'Год справа':'Год панорамы');
 if(!pairYear)btn(out,'Сравнить два года',()=>startPair(),'action');
 add('<input type="number" id="yearNumber" min="1918" max="1991" aria-label="Год" value="'+opts.year+'">');
 const enter=()=>{setYear($('yearNumber').value);close()};
 $('yearNumber').onkeydown=e=>{if(e.key==='Enter')enter()};btn(out,'Показать',enter,'action');
 add('<h3>Быстрый переход</h3>');const dates=[1918,1923,1931,1941,1945,1953,1960,1967,1975,1984,1991];
 group(dates,dates.indexOf(opts.year),i=>{setYear(dates[i]);close()});
 add('<p>На шкале указаны годы строительства или упоминания в источниках. Точные даты доступны в карточках.</p>');if(!pairYear)toggle('context','Фон без подтверждённых дат',refresh)
}
function query(){
 showPanel('search','Найти на карте');gazetteer.shortcut(out);
 add('<input id="find" type="search" autocomplete="off" placeholder="Улица, место, год или событие" aria-label="Поиск"><div id="results"></div>');
 const input=$('find'),results=$('results'),normal=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
 function filter(){
  results.replaceChildren();
  const q=normal(input.value),test=s=>q.split(' ').every(a=>normal(s).includes(a));
  if(q){banksView.search(results,test);limanView.search(results,test);skiView.search(results,test);innoView.search(results,test);chlyaView.search(results,test);straitView.search(results,test);magoView.search(results,test);localTour.search(results,test)}
  if(q&&test('По следам геологов Нижне-Амурская Нижнеамурская геологоразведочная экспедиция Сусанино Красное Половинка Многовершинный лаборатория Вершинка'))fieldTrip.shortcut(results);
  if(q)for(const route of villageGuide.routes)if(!['strait','mago','chlya','inno','ski','liman','banks'].includes(route.group)&&test([route.title,route.subtitle,route.id===rightBank.P?'Горбаза № 1 Первый номер':route.group==='mnog'?'Многовершинный Многовершинное Вершинка':''].join(' ')))btn(results,(route.group==='mnog'?'Многовершинный · ':'')+route.title+' · '+route.subtitle,()=>villageOverview(route),'archAccess');
  const matches=q?allPlaces.filter(e=>test([e.name,e.dateLabel||e.year,e.mapLabel,e.keywords,albumById.get(e.id)?.place,e.namesByYear&&Object.values(e.namesByYear)].join(' '))).sort((a,b)=>Number(normal(b.name).startsWith(q))-Number(normal(a.name).startsWith(q))):[port,postOffice,clinic,mobil,byId.get('upper-pronge-fishery'),byId.get('chardbakh-school')];
  for(const e of matches.slice(0,65))btn(results,e.name,()=>goPlace(e,e.siteFrom||e.year||e.visibleFrom),'row','<b>'+esc(e.dateLabel||e.year||'—')+'</b><span>'+esc(e.name)+'</span>');
  if(q){
   if(test('Санитарная авиация Черемушников врач Троицкое 1935 1937 воздушная скорая помощь'))btn(results,'1935 · Санитарное задание и заметка 1937 года',()=>flightLog.open(1935));
   for(const a of riverPlaces.filter(a=>test(a.name)))btn(results,a.name,()=>town(a));
   let i=0;for(const r of docIndex.values())if(test(r.y+' '+r.text)&&!matches.includes(matching(r))&&i++<25)btn(results,r.text,()=>{setYear(r.y);read(r)});
  }
  if(!results.children.length)results.textContent='Совпадений нет. Попробуй часть названия.';
 }
 input.oninput=filter;input.onkeydown=e=>{if(e.key==='Enter')results.firstElementChild?.click()};filter();input.focus()
}
function layers(){
 showPanel('layers','Слои карты');
 if(pairYear){
  add('<p>На обеих сторонах видны только объекты с датами из летописи и реестров. Берег и улицы показаны по современной карте. Состав записей неполный.</p>');
  toggle('approx','Условные модели');toggle('trees','Деревья');
  btn(out,'Закрыть сравнение',()=>{endPair();layers()},'action');return
 }
 toggle('modernAxis','Современная ось 11/29');
 toggle('buildings','Здания и учреждения');toggle('approx','Условные модели');
 toggle('context','Фоновая застройка',refresh);add('<small>Современные контуры без советской датировки. При ручном выборе года этот фон включается с 1970 года. Во время воспроизведения и сравнения он по умолчанию скрыт. Отключи фон, чтобы видеть только объекты летописи и реестров.</small>');
 toggle('trees','Деревья');toggle('traffic','Движение транспорта',on=>{if(!on)stopRide()});toggle('water','Блики на воде');toggle('labels','Названия мест');toggle('mark','Подсветка объектов года');
 toggle('feed','События года',refresh);toggle('plan','План центра 1900 года',on=>{if(on){goView(3);jump({x:-39,z:22,a:0,p:66,d:39})}});
 link('Район, транспорт и архивные слои','atlas.html#district');
}
function town(a){
 if(banks.sheets.has(a.id)){banksView.open(banks.routes.find(r=>r.sheet===a.id));return}
 if(liman.sheets.has(a.id)){limanView.open(liman.routes.find(r=>r.sheet===a.id));return}
 if(ski.sheets.has(a.id)){skiView.open(ski.routes.find(r=>r.sheet===a.id));return}
 if(inno.sheets.has(a.id)){innoView.open(inno.routes.find(r=>r.sheet===a.id));return}
 if(chlya.sheets.has(a.id)){chlyaView.open(chlya.routes.find(r=>r.sheet===a.id));return}
 if(strait.sheets.has(a.id)){straitView.open(strait.routes.find(r=>r.sheet===a.id));return}
 if(a.id==='mago-port'||a.id==='gyrman'){magoView.open(mago.routes[a.id==='gyrman'?0:3]);return}
 if(a.roadKey){localTour.visit(a.roadKey);return}
 if(a.tripStop){fieldTrip.visit(a.tripTrack,a.tripStop);return}
 if(a.id==='susanino'){fieldTrip.open('base','',true);return}
 if(a.id==='city'){goView(0);return}
 const route=villageGuide.routes.find(r=>r.id===a.id);
 if(route){villageOverview(route);return}
 const e=byId.get(a.place);
 if(e){goPlace(e);return}
 district();const [x,z]=regionPoint(a.lon,a.lat);jump({x,z,p:66,a:0,d:35},1);
 showPanel('town',a.name);add('<p>'+esc(a.note||'Ориентир населённого пункта.')+'</p>');link('Источник',a.source);
}
function placesPanel(){
 showPanel('places','Город и район');
 gazetteer.shortcut(out);banksView.shortcut();limanView.shortcut();skiView.shortcut();
 innoView.shortcut();
 chlyaView.shortcut();
 straitView.shortcut();
 magoView.shortcut();
 localTour.shortcut();
 fieldTrip.shortcut();
 btn(out,'Многовершинный · '+stopCount(vershinka.stops.size),()=>villageOverview(vershinka.routes[0]),'stationAccess');
 btn(out,'Константиновка и Подгорное · 16 остановок',()=>villageOverview(rightBank.routes[0]),'stationAccess');
 btn(out,'Красное и Самоцветы · 20 остановок',()=>villageOverview(krasnoe.routes[0]),'stationAccess');
 btn(out,'Архитектура · '+cityAlbum.length+' моделей',()=>openArchitecture(),'archAccess');
 btn(out,'Полёты над Амуром · 1930–1948',()=>flightLog.open(1930),'stationAccess');
 btn(out,'Гидроаэропорт у Каморы',riverMenu,'archAccess');
 btn(out,'Аэровокзал · фото и реконструкция',()=>stationReader.open(),'stationAccess');
 btn(out,'Аэропорт и Аэродромная · '+stopCount(airStops.length),airMenu,'archAccess');
 btn(out,'Рабочие берега · '+shoreStops.length+' глав',()=>coastBook.open('ozerpakh'),'stationAccess');
 btn(out,'Верфь и промыслы · '+stopCount(yardAlbum.length),()=>quayMenu(yardAlbum),'archAccess');
 btn(out,'Порт и заводы · 5 остановок',()=>quayMenu(),'archAccess');
 btn(out,'Весь Николаевский район',district,'action');
 btn(out,'У причалов · крупный план',harborView);
 btn(out,'Обком партии · 1934–1956',()=>goPlace(regionalParty,1934));
 btn(out,'Деревянная Советская · 1955',()=>scenicView('wood'));
 btn(out,'Пятиэтажки на Советской · 1984',()=>scenicView('housing'));
 btn(out,'Кварталы вблизи',()=>scenicView('blocks'));
 btn(out,'Сопки и тайга',()=>scenicView('forest'));
 btn(out,'Вид с Амура',()=>scenicView('amur'));
 btn(out,'Архив порта · 3 снимка',()=>goPlace(portEventForYear(opts.year)));
 for(let i=0;i<cameraViews.length;i++)btn(out,cameraViews[i][0],()=>goView(i));
 add('<h3>Населённые пункты</h3>');
 for(const a of [...riverPlaces].sort((a,b)=>a.name.localeCompare(b.name,'ru')))btn(out,a.name,()=>town(a))
}
function lightPanel(){
 showPanel('light','Свет и погода');
 add('<h3>Время суток</h3>');group(clockNames,opts.light,i=>{opts.light=i;dirty=true;refresh();lightPanel();saveSoon()});
 add('<h3>Погода</h3>');group(weatherNames,opts.weather,i=>{opts.weather=i;
  if(!riverSeasonMatches(selected))deselect();
  if(follow&&(follow.hydro?!riverActive():i===2&&!follow.road&&follow.kind!=='air'))stopRide();
  dirty=true;refresh();lightPanel();saveSoon()});
 add('<p>Освещение и осадки можно выбрать для любого года. При снегопаде в городе Амур покрывается льдом, и судоходство останавливается. Это художественная реконструкция.</p>')
}
function stopRide(){
 if(orbit||tour||follow)saveSoon();
 if(follow?.hydro){riverFocus=null;$('ride').classList.remove('inFlight');dirty=true}
 orbit=false;tour=0;follow=null;$('ride').hidden=true
}
function rideStatus(msg){$('ride').hidden=false;$('ride').querySelector('span').textContent=msg}
function followRide(r){
 if(r.landing||r.crossing){goPlace(byId.get(rightBank.pier),opts.year);return}
 if(r.hydro){riverRide(opts.year,false);return}
 if(!r.road&&r.kind!=='air'&&opts.weather===2){opts.weather=0;refresh()}
 pause();stopRide();close();deselect();changeArea('city');opts.traffic=true;
 if(opts.year<r.since)setYear(r.since);follow=r;move=null;cam.d=r.road?8:24;cam.p=r.road?31:34;cam.a=(r.road?122:90)+r.at(t)[2]/rad;
 rideStatus(r.name+' · модель движения');dirty=true
}
function tourStop(){
 const i=(tour-1)%cameraViews.length;rideStatus(cameraViews[i][0]+' · '+(i+1)+' / '+cameraViews.length);
 jump(cameraViews[i][1],2000);tourAt=performance.now()+8000;
}
function cinema(){
 showPanel('cinema','Экскурсии');
 gazetteer.shortcut(out);banksView.shortcut();limanView.shortcut();skiView.shortcut();
 innoView.shortcut();
 chlyaView.shortcut();
 straitView.shortcut();
 magoView.shortcut();
 localTour.shortcut();
 fieldTrip.shortcut();
 btn(out,'Многовершинный · '+stopCount(vershinka.stops.size),()=>villageOverview(vershinka.routes[0]),'stationAccess');
 btn(out,'Константиновка и Подгорное · 16 остановок',()=>villageOverview(rightBank.routes[0]),'stationAccess');
 btn(out,'Красное и Самоцветы · 20 остановок',()=>villageOverview(krasnoe.routes[0]),'stationAccess');
 btn(out,'Архитектура · модели, фото и схемы',()=>openArchitecture(),'archAccess');
 btn(out,'Полёты над Амуром · 1930–1948',()=>flightLog.open(1930),'stationAccess');
 btn(out,'Гидроаэропорт у Каморы',riverMenu,'archAccess');
 btn(out,'Аэровокзал · фото и реконструкция',()=>stationReader.open(),'stationAccess');
 btn(out,'Аэропорт и Аэродромная · '+stopCount(airStops.length),airMenu,'archAccess');
 btn(out,'Рабочие берега · '+shoreStops.length+' глав',()=>coastBook.open('ozerpakh'),'stationAccess');
 btn(out,'Верфь и промыслы · '+stopCount(yardAlbum.length),()=>quayMenu(yardAlbum),'archAccess');
 btn(out,'Порт и заводы · 5 остановок',()=>quayMenu(),'archAccess');
 btn(out,'По городу на автобусе',roadTrip,'action');
 add('<small>Машины едут по современной сети улиц. Типы машин, годы появления в сцене и остановки условны.</small>');
 btn(out,'Озерпах с воды · шесть остановок',()=>openOzCoast(1945),'stationAccess');
 btn(out,'Облёт города · шесть остановок',()=>{goView(0);tour=1;tourStop()});
 btn(out,'Медленное вращение камеры',()=>{endPair();close();stopRide();orbit=true;rideStatus('Обзор панорамы')});
 add('<h3>Следовать за транспортом</h3>');
 for(const r of fleet)btn(out,r.name+' · с '+r.since,()=>followRide(r));
 add('<p>Маршруты, скорость и расписание в панораме условны. При выборе раннего года карта перейдёт к первому доступному году маршрута.</p>');
 link('Транспортная карта и источники','atlas.html#traffic-1984')
}
function hashView(){
 const itinerary=banksView.hash()||limanView.hash()||skiView.hash()||innoView.hash()||chlyaView.hash()||straitView.hash()||magoView.hash()||localTour.hash()||fieldTrip.hash();if(itinerary)return itinerary;
 if(mode==='village')return '#'+villageRoute.id;
 if(mode==='coast')return '#coast/'+opts.year;
 if(follow?.crossing)return '#om5/'+opts.year;
 if(follow?.hydro)return '#flight-'+flightAt(follow.since).key;
 return '#view/'+[opts.year,area,...['x','z','d','a','p'].map(k=>+cam[k].toFixed(2)),opts.light,opts.weather,selected?.id||'',...['context','trees','labels','traffic','plan','buildings','approx','mark','feed','water'].map(k=>Number(!!opts[k])),...(pairYear||opts.modernAxis?[pairYear,split,Number(!!opts.modernAxis)]:[])].join('/')
}
function saveSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{if(!gazetteer.active()&&!move&&!$('architecture').open&&!$('station').open&&!$('airLog').open&&!$('shoreBook').open)history.replaceState(null,'',hashView())},320)}
async function copyView(){
 history.replaceState(null,'',hashView());
 try{await navigator.clipboard.writeText(location.href);notice('Ссылка на этот ракурс скопирована')}
 catch{const input=document.createElement('input');input.type='search';input.value=location.href;out.prepend(input);input.select();notice('Скопируй выделенную ссылку')}
}
function settings(){
 showPanel('settings','Камера');
 sceneControls();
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
 add('<p>Николаевск-на-Амуре и район с 1918 по 1991 год. Выбирай год, открывай здания и сверяй записи с источниками.</p><p>Фасады и типы домов показаны условно по назначению, этажности и форме контура. Пунктир у выбранного объекта показывает район поиска. Цвет фасадов, крыши, краны, деревья и движение транспорта условны. Берега и улицы показаны по современной основе.</p><p>Контуры без советской даты можно скрыть в слоях. В небольших поселениях полнота застройки зависит от имеющихся планов.</p>');
 link('Классический атлас и архивы','atlas.html?year='+opts.year);link('Каталог объектов','atlas.html#catalog');link('Летопись города',yearURL(opts.year));
 link('План развития проекта','./ROADMAP.md');
 link('Визуальный ориентир · Living Boston','https://github.com/RealMithrandir/living-boston');
 link('Геоданные © OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright');
 link('Рельеф · Terrarium','https://registry.opendata.aws/terrain-tiles/');link('ESA WorldCover 2021 · CC BY 4.0','https://esa-worldcover.org/')
}
const panels={search:query,layers,compare:()=>pairYear?endPair():startPair(),places:placesPanel,light:lightPanel,cinema,settings,info};
for(const [k,fn] of Object.entries(panels)){
 const el=btn($('tools'),icons[k][0],()=>mode===k?close():fn(),'tool',icon(k));el.dataset.key=k;el.title=icons[k][0];el.setAttribute('aria-label',el.title);
}
function pick(x,y){
 if(document.body.classList.contains('clean')){document.body.classList.remove('clean');return}
 for(const s of rides)if(dist(x-s.x,y-s.y)<(s.r.road?9:25)){followRide(s.r);return}
 const left=pairYear&&x<W*split/100,targets=left?leftHits:hit;
 const inspect=e=>{
  const trip=fieldTrip.trackFor(e);
  goPlace(e,trip?e.year:left?pairYear:opts.year,trip)
 };
 for(let i=targets.length-1;i>=0;i--){
  const item=targets[i];
  if(item.e&&Math.abs(x-item.x)<item.w*.5&&Math.abs(y-item.y)<16){
   if(area==='district')town(item.e);else inspect(item.e);return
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
  if(b.e)inspect(b.e);
  else{
   showPanel('context','Фоновое здание');
   add('<p>Современный контур OpenStreetMap. Советская дата постройки и назначение пока неизвестны. Высота и облик показаны условно.</p>');
   btn(out,'Скрыть фоновую застройку',()=>{contextChoice=true;opts.context=false;refresh();close();saveSoon()},'action')
  }
  return
 }
 if(airportHit(...unproject(x,y),left?pairYear:opts.year)){inspect(byId.get('airport-1941'));return}
 close();deselect()
}
function manual(){
 stopRide();move=null;cam.d=clamp(cam.d,vershinka.sheets.has(area)||mago.sheets.has(area)||strait.sheets.has(area)||chlya.sheets.has(area)||inno.sheets.has(area)||liman.sheets.has(area)||banks.sheets.has(area)||ski.sheets.has(area)||fieldTrip.targets.has(selected?.id)||localTour.byPlace.has(selected?.id)?1.6:area==='city'&&cam.x< -123?1.7:5,area==='district'?950:480);cam.p=clamp(cam.p,23,86);
 const limit=area==='district'?212:area==='city'?355:Math.max(data.w,data.d,85);
 cam.x=clamp(cam.x,-limit,limit);cam.z=clamp(cam.z,-limit,limit);
 busyUntil=performance.now()+150;dirty=true;saveSoon();
}
function zoomBy(f,x=W/2,y=H/2){
 setup();const p=unproject(x,y);cam.d=clamp(cam.d*f,vershinka.sheets.has(area)||mago.sheets.has(area)||strait.sheets.has(area)||chlya.sheets.has(area)||inno.sheets.has(area)||liman.sheets.has(area)||banks.sheets.has(area)||ski.sheets.has(area)||fieldTrip.targets.has(selected?.id)||localTour.byPlace.has(selected?.id)?1.6:area==='city'&&cam.x< -123?1.7:5,area==='district'?950:480);setup();const q=unproject(x,y);cam.x+=p[0]-q[0];cam.z+=p[1]-q[1];manual();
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
$('exitRide').onclick=()=>follow?.crossing?goPlace(byId.get(rightBank.pier),opts.year):follow?.hydro?visitQuay(riverStops.indexOf(flightAt(follow.since)),riverStops):stopRide();$('closer').onclick=()=>zoomBy(.72);$('farther').onclick=()=>zoomBy(1.38);$('north').onclick=()=>{stopRide();jump({a:0,p:64})};
$('year').oninput=e=>{pause();setYear(e.target.value);busyUntil=performance.now()+140};
addEventListener('keydown',e=>{
 if(gazetteer.active())return;
 if($('album').open||$('architecture').open||$('station').open||$('airLog').open||$('shoreBook').open)return;
 if(e.key==='Escape'){if(panel.hidden)endPair();stopRide();pause();close();deselect();document.body.classList.remove('clean');return}
 if(e.target.matches('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;
 const key=e.key.toLowerCase();
 if(key==='h'||key==='р')document.body.classList.toggle('clean');
 if(key==='m'||key==='ь'){endPair();if(orbit)stopRide();else{stopRide();orbit=true;rideStatus('Обзор панорамы')}}
 if(key==='/'){e.preventDefault();query()}
 if(key==='+'||key==='=')zoomBy(.8);
 if(key==='-')zoomBy(1.25);
 if(key.startsWith('arrow')){
  e.preventDefault();if(key==='arrowleft')cam.a-=6;if(key==='arrowright')cam.a+=6;if(key==='arrowup')cam.p+=4;if(key==='arrowdown')cam.p-=4;manual()
 }
});
function restore(hash){
 if(gazetteer.active())gazetteer.hide();
 endPair();
 stopRide();pause();move=null;close();selected=null;
 if(hash==='#shores'||hash.startsWith('#shores/')){coastBook.open(hash.split('/')[1]);return}
 if($('shoreBook').open)$('shoreBook').close();
 if(hash==='#flights'||hash.startsWith('#flights/')){flightLog.open(Number(hash.split('/')[1]));return}
 if($('airLog').open)$('airLog').close();
 if(hash==='#terminal'||hash.startsWith('#terminal/')){
  const [,id,n]=hash.split('/');stationReader.open(id,Number(n)||0);return
 }
 if($('station').open)$('station').close();
 if(hash==='#architecture'||hash.startsWith('#architecture/')){
  const [key,date]=hash.split('/')[1]?.split('@')||[];
  openArchitecture(Math.max(0,cityAlbum.findIndex(d=>d.key===key)),false,Number(date));
  if(key==='terminal'&&terminalViews.some(d=>d.id===date))selectPhoto(terminalViews.findIndex(d=>d.id===date));
  return
 }
 if($('architecture').open)$('architecture').close();
 if(hash==='#guide'||hash.startsWith('#guide?')){gazetteer.open(hash);return}
 if(hash==='#coast'||hash.startsWith('#coast/')){openOzCoast(Number(hash.split('/')[1]));return}
 if(hash.startsWith('#view/')){
  const [y,id,x,z,d,a,p,l,w,e,...flags]=hash.slice(6).split('/');
  if([y,x,z,d,a,p,l,w].every(k=>Number.isFinite(+k))&&['city','district',...Object.keys(survey.sheets)].includes(id)){
   if(id==='airport'&&byId.has(e)){goPlace(byId.get(e),+y);Object.assign(cam,move.to);move=null;return}
   const [cx,cz]=id==='airport'?airWorld([+x,+z]):[+x,+z];
   changeArea(id==='airport'?'city':id);Object.assign(cam,{x:cx,z:cz,d:+d,a:+a,p:+p});manual();
   opts.light=clamp(Math.round(+l),0,3);opts.weather=clamp(Math.round(+w),0,2);
   ['context','trees','labels','traffic','plan','buildings','approx','mark','feed','water'].forEach((k,i)=>{if(flags[i]!=null)opts[k]=flags[i]==='1'});
   opts.modernAxis=flags[12]==='1';contextChoice=true;setYear(y);selected=byId.get(e)||null;if(selected&&here(selected)&&valid(selected)&&riverSeasonMatches(selected))record(selected);else selected=null;
   if(+flags[10]>=1918&&+flags[10]<=1991)startPair(+flags[10],+flags[11]||50);
   return
  }
 }
 if(hash==='#bus'){roadTrip();return}
 if(['#forest','#amur','#blocks','#housing','#wood'].includes(hash)){scenicView(hash.slice(1));return}
 if(hash==='#compare'){changeArea('city');Object.assign(cam,{x:-25,z:18,d:48,p:42,a:31});setYear(1984);startPair(1941);return}
 if(hash==='#hydro-tour'){riverOverview();Object.assign(cam,move.to);move=null;return}
 if(hash==='#hydro-summer'||hash==='#hydro-winter'){
  visitQuay(hash==='#hydro-summer'?2:3,riverAlbum);Object.assign(cam,move.to);move=null;return
 }
 const flight=riverStops.find(d=>d.transport&&hash==='#flight-'+d.key);
 if(flight){riverRide(flight.year);return}
 if(hash==='#airport-tour'){visitQuay(0,airStops);Object.assign(cam,move.to);move=null;return}
 if(hash==='#airport-compare'){compareYard(terminalStudy);return}
 if(hash==='#airport'||hash==='#air-houses'){airOverview(hash==='#air-houses');Object.assign(cam,move.to);move=null;return}
 if(hash==='#yard-tour'){visitQuay(0,yardAlbum);Object.assign(cam,move.to);move=null;return}
 if(hash.startsWith('#yard-compare/')){
  const d=yardAlbum.find(d=>d.key===hash.split('/')[1]&&d.stages);
  if(d){compareYard(d);return}
 }
 if(hash==='#port-tour'){visitQuay(0);Object.assign(cam,move.to);move=null;return}
 if(hash==='#harbor'){harborView();Object.assign(cam,move.to);move=null;return}
 if(banksView.restore(hash)||limanView.restore(hash)||skiView.restore(hash)||innoView.restore(hash)||chlyaView.restore(hash)||straitView.restore(hash)||magoView.restore(hash)||localTour.restore(hash)||fieldTrip.restore(hash))return;
 if(hash==='#district'){district();return}
 if(/^#om5(\/198[23])?$/.test(hash)){sailToLanding(Number(hash.split('/')[1])||1982);return}
 const village=villageGuide.routes.find(route=>hash==='#'+route.id);
 if(village){villageOverview(village);Object.assign(cam,move.to);move=null;return}
 if(hash==='#night'){opts.light=3;refresh();return}
 if(hash==='#tour'){goView(0);tour=1;tourStop();return}
 if(hash){
  const [id,yr]=hash.slice(1).split('@'),e=byId.get(id);
  if(e){goPlace(e,Number(yr?.split('~')[0])||e.siteFrom||e.year||e.visibleFrom);Object.assign(cam,move.to);move=null;return}
  location.replace('atlas.html'+hash);return
 }
 changeArea('city');Object.assign(cam,home);refresh();
}
addEventListener('hashchange',()=>restore(location.hash));
addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else dirty=true});
let lastTick=0,polish=false;
let beltStamp=0;
function frame(now){
 if(gazetteer.active()||$('architecture').open||$('station').open||$('airLog').open||$('shoreBook').open){lastTick=now;requestAnimationFrame(frame);return}
 const dt=Math.min(.18,(now-lastTick)*.001);lastTick=now;if(!follow?.hold)t+=dt;
 if(tour&&now>tourAt){if(++tour>cameraViews.length)stopRide();else tourStop()}
 if(move){
  const progress=clamp((now-move.began)/move.duration,0,1),k=progress*progress*(3-2*progress);
  for(const key of ['x','z','a','d','p'])cam[key]=move.from[key]*(1-k)+move.to[key]*k;
  if(move.lift)cam.d+=Math.sin(Math.PI*progress)**2*move.lift;
  if(progress===1){move=null;saveSoon()}dirty=true;
 }
 if(orbit||tour&&!move){cam.a+=dt*(orbit?3.5:1.55);dirty=true}
 if(follow?.crossing){
  crossingCamera(t,dt);
 }else if(follow?.hydro){
  if(!riverActive()||opts.year!==follow.since)stopRide();else if(!follow.hold||dirty)riverCamera(dt)
 }else if(follow){
  const [x,z,a]=follow.at(t);cam.x=x;cam.z=z;cam.a+=((((follow.road?122:90)+a/rad-cam.a)%360+540)%360-180)*Math.min(1,dt*3);
  if(follow.kind==='air'){cam.p=47;cam.d=clamp(cam.d,29,60)}dirty=true
 }
 const low=!!(move||orbit||tour||follow&&!follow.hold||now<busyUntil);
 if(!low&&polish)dirty=true;
 if(!low&&now-beltStamp>74&&(beltOnMap()||millRunning())){
  if(millRunning()){const b=buildings.find(b=>b.e===selected);b.turn=(b.turn||0)+Math.min(.13,(now-beltStamp)*.00115)}
  beltStamp=now;dirty=true
 }
 const refreshFlight=dirty;
 if(dirty){if(pairYear)drawPair(low);else render(low);polish=low}
 if(!pairYear&&(follow?.hold?refreshFlight:now-lastPaint>(opt.mode==='high'?15:32)||low)){animate(t);lastPaint=now}
 requestAnimationFrame(frame)
}
coastBook.install();flightLog.install();stationReader.install();installArchitecture();prepare();resize();restore(location.hash);refresh();pause();if(pairYear)drawPair(false);else render();$('load').hidden=true;requestAnimationFrame(frame);
