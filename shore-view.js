'use strict';
// A six-tray cycle in model space. Occlusion, perspective and rotation are
// handled by the normal portrait renderer. No network or simulated data feed.
function advanceTrays(faces,travel,axis=[0,-.12,1]){
 const shifts=Array.from({length:6},(_,i)=>4*i-((i*4+travel)%24));
 return faces.map(f=>{
  if(f.tray===undefined)return f;
  const dz=shifts[f.tray];
  return {...f,p:f.p.map(([x,y,z])=>[x+axis[0]*dz,y+axis[1]*dz,z+axis[2]*dz])}
 })
}
const beltAnimation=(()=>{
 let running=false,travel=0,stamp=0,raf;
 function frame(now){
  if(!running||!$('architecture').open)return;
  if(now-stamp>=60){
   if(!$('album').open&&!document.hidden)travel=(travel+Math.min(135,now-stamp)*.0042)%24;
   stamp=now;
   if(!$('album').open)repaintPortrait()
  }
  raf=requestAnimationFrame(frame)
 }
 function play(value){
  cancelAnimationFrame(raf);running=value;
  $('beltPlay').textContent=running?'Остановить':'Запустить';
  $('beltPlay').setAttribute('aria-label',running?'Остановить конвейер':'Запустить конвейер');
  if(value){stamp=performance.now();raf=requestAnimationFrame(frame)}
 }
 function select(active){
  $('beltPlay').hidden=!active;$('turnHint').textContent=active?'Конвейер':'Вращайте модель';
  travel=0;play(active&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
  $('beltPlay').onclick=()=>play(!running)
 }
 return {select,draw:faces=>advanceTrays(faces,travel)}
})();

const shoreStops=[
 ...limanChapters(),
 ...fishChapters(),
 {id:'yard',name:'Судоверфь',period:'1937–1983',sheet:8,camera:[1736,2844,523],
  title:'От пилорамы до эллинга',
  note:'В 1939 году первый локомобиль дал ток пилораме и бревнотаске. Год спустя на верфи заложили деревянный катер «Димитров».',
  map:'Лист показывает город и изгиб Амура. На нём нельзя различить цехи. В более позднем реестре за заводом числится участок на Советской, 126.',
  archive:'План Николаевска 1945 года в масштабе 1∶10 000 описан в «Амурском лимане». В поиске заводских планов поможет фонд Р-548. Состав дел ещё нужно сверить с описью.',
  sources:[byId.get('shipyard-tower').evidence[0],coastSources.plan,coastSources.lunch,coastSources.mills,coastSources.archive],
  keys:['firsthall','yardmill','yardpower','mess','drydock','bays','stocks','engineers','newhall'],main:'mess'},
 {id:'koshka',name:'Мыс Кошка',period:'1941',sheet:8,camera:[1706,2859,314],
  title:'Свет в бараке № 1',
  note:'В марте «Красный маяк» сообщил, что в бараке № 1 даже днём горят лампы. Весной на мысе размещали портовиков, в июне открылся магазин для судовых команд.',
  map:'На листе ищите подпись Mys Kuegda у входа в гавань. Связь названий Куэгда и Кошка даёт лоция. Планировки поселения на этом листе нет.',
  archive:'Барак № 1, барак № 5 и дом № 7 упомянуты по отдельности. Порядок домов на мысе неизвестен. Для уточнения нужны планы жилья порта и мастерских.',
  sources:[coastSources.lamps,yardYear(1941,1159),yardYear(1941,1169),byId.get('cape-koshka-crew-store').evidence.find(x=>x[0].includes('Лоция'))],
  keys:['lamp','barrack','loaders','seastore','koshka'],main:'lamp'},
 {id:'pronge',name:'Нижнее Пронге',period:'1931–1943',sheet:11,camera:[2583,612,605],
  title:'С лодки в консервный цех',
  note:'В сентябре 1942 года «Комсомольская правда» рассказала о переменах в Нижнем Пронге. От лодок в цех шёл конвейер. Откройте модель, чтобы увидеть его в движении.',
  map:'Слева подписано Верхнее Пронге. Справа видны маяк, мыс Пронге и зимники. Подпись Kolkhoz Imeni Mikoyana не определяет, где находился рыбокомбинат.',
  archive:'Конвейер показан у современного берега лимана. Жилые дома расставлены условно. В Николаевском архиве есть фонды Р-638 рыбокомбината и Р-620 сельсовета. Наличие планов нужно проверить.',
  sources:[coastSources.homes,coastSources.belt,coastSources.archive],
  keys:['cannery','fishpier','pronge','pronge24','cottages','postframe','smokery','fishshops'],main:'cannery'}
];
const coastBook=(()=>{
 let stop,cx,cy,span,drag=null;
 const modal=()=>$('shoreBook'),img=()=>$('shoreScan'),frame=()=>$('shoreFrame');
 function position(){
  const view=frame(),pic=img();
  if(!modal().open||!view.clientWidth||!pic.complete||!pic.naturalWidth)return;
  const w=view.clientWidth,h=view.clientHeight,k=Math.max(w/span,Math.min(w/pic.naturalWidth,h/pic.naturalHeight));
  span=w/k;
  const bound=(x,xMax,a)=>a*2>=xMax?xMax/2:clamp(x,a,xMax-a);
  cx=bound(cx,pic.naturalWidth,w/(2*k));cy=bound(cy,pic.naturalHeight,h/(2*k));
  pic.style.width=pic.naturalWidth*k+'px';pic.style.transform='translate3d('+(w/2-cx*k)+'px,'+(h/2-cy*k)+'px,0)';
  for(const [i,ring] of [...$('shoreZones').children].entries()){
   const [x,y,a,b]=stop.zones[i];
   ring.style.cssText='left:'+(w/2+(x-cx)*k)+'px;top:'+(h/2+(y-cy)*k)+'px;width:'+a*k+'px;height:'+b*k+'px'+(stop.documentBox?';border-radius:4px':'')
  }
  return k
 }
 function zoom(mult,ux=0,uy=0){
  const k=position();if(!k)return;
  span=clamp(span*mult,135,Math.max(5000,frame().clientWidth/frame().clientHeight*img().naturalHeight));
  const dk=1/k-span/frame().clientWidth;cx+=ux*dk;cy+=uy*dk;position()
 }
 function home(){[cx,cy,span]=stop.camera;position()}
 function displaySheet(chart){
  drag=null;stop=chart;
  const detail=chart.sheet===103,local=chart.sheet===28,src=chart.scan?.[0]||(chart.sheet===27?'n-54-27.jpg':chart.sheet===101?'n-54-101.gif':detail?'n-54-103.gif':local?'n-54-28.jpg':'ams-54-'+chart.sheet+'.jpg');
  $('shoreZones').replaceChildren(...(chart.zones||[]).map(()=>document.createElement('i')));
  for(const b of $('shoreMaps').children)b.setAttribute('aria-pressed',String(+b.dataset.sheet===chart.sheet));
  $('shoreCredit').textContent=detail?'Генштаб · изд. 1994 · 1∶100 000':local?'Генштаб · 1986 · 1∶200 000':'U.S. Army Map Service · 1950 · 1∶250 000';
  $('shoreSheet').textContent=detail?'N-54-103  /  на 1991 год':local?'N-54-XXVIII  /  1973–1977':'NN 54-'+chart.sheet+'   /   '+(chart.sheet===8?'Николаевск-на-Амуре':'Погиби');
  img().alt=detail?'Озерпах на листе N-54-103. Состояние местности на 1991 год.':local?'Советский топографический лист N-54-XXVIII. Состояние местности на 1973–1977 годы.':(chart.sheet===8?beaconMap:capeMap)[0]+'. Американская топографическая карта 1950 года.';
  if(chart.sheet===27||chart.sheet===101){
   const late=chart.sheet===101;
   $('shoreCredit').textContent=late?'Генштаб · изд. 1994 · 1∶100 000':'Генштаб · изд. 1986 · 1∶200 000';
   $('shoreSheet').textContent=late?'N-54-101  /  1991':'N-54-XXVII  /  1977–1982';
   img().alt='Гырман и Маго. '+$('shoreSheet').textContent
  }
  if(chart.scan){
   $('shoreCredit').textContent=chart.scan[2];$('shoreSheet').textContent=chart.scan[1];
   img().alt=chart.description+'. '+chart.scan[1]
  }
  if(img().getAttribute('src')!==src)img().src=src;
  home()
 }
 // Reuse the full-resolution scan, zoom controls and keyboard navigation.
 // Pixel coordinates on the 5000 × 3802 copy. Marks are settlement symbols.
 function bookMode(road){
  $('shoreTabs').hidden=road;
  $('shoreTitle').textContent=road?'Дороги вдоль Амура':'Рабочие берега';
  modal().querySelector('.logKicker').textContent=road?'Лист NN 54-8  /  1950':'Нижний Амур  /  1924–1989';
  $('shoreClose').setAttribute('aria-label',road?'Закрыть карту дорог':'Закрыть карты берегов');
 }
 function roads(start='all'){
  pause();stopRide();endPair();clearTimeout(saveTimer);
  if(move){Object.assign(cam,move.to);move=null;dirty=true}
  bookMode(true);
  if(!modal().open)modal().showModal();
  $('shoreMaps').hidden=true;$('shoreMaps').replaceChildren();
  const west=[1639,2809,31,31],east=[2051,2904,32,32];
  const frames=[
   ['all','Общий вид',[1832,2853,720],[west,east],'Слева от города найдите подпись Sergeyevskoye. Справа дорога огибает берег и ведёт к Krasnoye. Кружки отмечают условные знаки поселений.'],
   ['west','Сергеевка',[1664,2816,340],[west],'Западнее городской застройки, возле реки Личи, подписано Sergeyevskoye. Это ориентир для направления из летописи. Где заканчивались шесть километров, неизвестно.'],
   ['east','Красное',[1983,2853,394],[east],'Между городом и Красным стоит подпись Ogorodnyy. Совпадение этого пункта с Половинкой не установлено. Лист не показывает остановки автобуса.'],
   ['date','Дата листа',[1107,3384,351],[],'В левом нижнем углу напечатано «Compiled in 1950». Составители использовали более ранние материалы и предупредили о неточности классификации дорог. В карточке Wikimedia указано 1947.']
  ];
  const story=$('shoreStory');
  story.innerHTML='<div class="logKicker">Карта и летопись</div><h3>Два пути из города</h3><div id="roadFrames" role="group" aria-label="Фрагменты листа"></div><p id="roadComment" aria-live="polite"></p><div id="shoreEnter"></div><h4>Как читать расстояния</h4><p>В описании района за 1935–1939 годы до Сергеевки указано 6 км, до Красного — 9,2 км. Дороги названы грунтовыми. Карта составлена позднее и даёт лишь ориентир для схемы.</p>';
  const buttons=$('roadFrames');
  function select(frame){
   const [key,,camera,zones,caption]=frame;
   displaySheet({sheet:8,camera,zones});
   for(const [i,b] of [...buttons.children].entries())b.setAttribute('aria-pressed',String(frames[i]===frame));
   $('roadComment').textContent=caption;
   history.replaceState(null,'','#roads/map'+(key==='all'?'':'/'+key))
  }
  for(const frame of frames)btn(buttons,frame[1],()=>select(frame),'choice');
  btn($('shoreEnter'),'К схеме дорог',()=>{modal().close();localTour.open()},'shoreOpen');
  btn($('shoreEnter'),'Автобус в Красное',()=>{modal().close();localTour.visit('bus')},'shoreLocate');
  for(const [label,url] of [outskirts.scan,['Летопись · № 1056',yearURL(1939,1056)],['Летопись · № 347',yearURL(1956,347)]]){
   const a=document.createElement('a');a.textContent=label+' ↗';a.href=url;a.target='_blank';a.rel='noopener';story.append(a)
  }
  story.scrollTop=0;$('shoreLayout').scrollTop=0;
  select(frames.find(f=>f[0]===start)||frames[0])
 }
 // Each view targets the same locality on independent scans. A symbol on a
 // small-scale sheet never identifies the lot of a school or a home.
 function magoSheets(start='gyrman',edition='1991'){
  pause();stopRide();endPair();clearTimeout(saveTimer);
  if(move){Object.assign(cam,move.to);move=null;dirty=true}
  bookMode(true);
  $('shoreTitle').textContent='Маго и Гырман';
  $('shoreClose').setAttribute('aria-label','Закрыть карты Маго');
  if(!modal().open)modal().showModal();
  const dates=['1950','1977–82','1991'],ids=['1950','1977','1991'],sheets=[8,27,101];
  const frames=[
   ['all','Весь участок',[[703,2423,452],[476,346,615],[813,624,1000]],'На северо-западе расположен Гырман, ниже по течению — Маго. Участок между ними застраивался постепенно.'],
   ['gyrman','Гырман',[[601,2368,273],[366,259,254],[593,444,270]],'В 1950 году здесь появились медпункт и школа. Берег протоки указан только для школы. Даже на самом подробном листе нет подписи, позволяющей выбрать здание.','school'],
   ['pole','Овсяное Поле',[[703,2423,452],[411,289,276],[693,469,332]],'Между Гырманом и Рейдом лежали поля. В 1972 году сюда приехал стройотряд. На позднем листе видна застройка к востоку от Гырмана. Подписей отдельных улиц нет.','street'],
   ['reid','Рейд',[[703,2423,452],[484,368,288],[858,653,340]],'Работу рейда летопись относит к 1956 году. Сравните застройку на северном берегу протоки. По карте нельзя установить положение каждого цеха.','raft'],
   ['port','Порт и остров',[[803,2480,277],[563,423,294],[1031,789,438]],'На острове к югу от жилой застройки различимы ряды строений. В истории Маго здесь упомянуты комбинат, клуб и библиотека. Назначение отдельных корпусов карта не уточняет.','pier']
  ];
  const datesInfo=[
   'Подписи Gyrman и Mago. Лист составлен в 1950 году по более ранним материалам. Дата составления напечатана внизу слева.',
   'Лист издан в 1986 году. На верхнем поле указан период съёмки и обновления местности с 1977 по 1982 год.',
   'Показано состояние местности на 1991 год. Лист издан в 1994 году. На этой карте один сантиметр соответствует километру.'
  ];
  const picker=$('shoreMaps'),story=$('shoreStory');picker.hidden=false;picker.replaceChildren();
  story.innerHTML='<div class="logKicker">Нижний Амур · три карты</div><h3>От Гырмана до порта</h3><div id="roadFrames" class="magoFrames" aria-label="Участки карт" role="group"></div><p id="roadComment" aria-live="polite"></p><div id="shoreEnter"></div><h4>Как датирован лист</h4><p id="magoEdition"></p>';
  const buttons=$('roadFrames'),enter=$('shoreEnter');
  let chosen=frames.find(r=>r[0]===start)||frames[0],period=ids.includes(edition)?ids.indexOf(edition):2;
  function refreshSheet(){
   const [key,,views,caption,entry]=chosen;
   const [x,y,w]=views[period];
   // Reserve space for the year buttons when the panel is narrow.
   const compact=frame().clientHeight<310&&key==='all';
   displaySheet({sheet:sheets[period],camera:[x,y+(compact?w*.046:0),compact?w*1.26:w]});
   modal().querySelector('.logKicker').textContent=['NN 54-8  /  1950','N-54-XXVII  /  1977–1982','N-54-101  /  1991'][period];
   for(const [i,b] of [...buttons.children].entries())b.setAttribute('aria-pressed',String(frames[i]===chosen));
   $('roadComment').textContent=period===0&&['pole','reid'].includes(key)?'На листе 1950 года показаны Гырман и Маго. Отдельных подписей для Овсяного Поля и Рейда здесь нет. Выберите более позднюю карту.':caption;
   $('magoEdition').textContent=datesInfo[period];
   enter.replaceChildren();
   if(entry)btn(enter,'К модели · '+mago.keys.get(entry).label,()=>{modal().close();magoView.visit(entry)},'shoreOpen');
   const route=mago.routes.find(r=>r.map===key)||mago.routes[0];
   btn(enter,'Все остановки · '+route.title,()=>{modal().close();magoView.open(route)},'shoreLocate');
   history.replaceState(null,'','#mago/map/'+key+'/'+ids[period])
  }
  for(const [i,label] of dates.entries()){
   const b=btn(picker,label,()=>{period=i;refreshSheet()},'shoreYear');b.dataset.sheet=sheets[i]
  }
  for(const frame of frames)btn(buttons,frame[1],()=>{chosen=frame;refreshSheet()},'choice');
  for(const [label,url] of [...mago.charts,mago.history]){
   const a=document.createElement('a');a.textContent=label+' ↗';a.href=url;a.target='_blank';a.rel='noopener';story.append(a)
  }
  story.scrollTop=0;$('shoreLayout').scrollTop=0;
  refreshSheet()
 }
 function straitSheets(first,frames,sheets,sources,routeFor,book){
  const tour=book?.data||strait,viewer=book?.viewer||straitView;
  pause();stopRide();endPair();clearTimeout(saveTimer);
  if(move){Object.assign(cam,move.to);move=null;dirty=true}
  bookMode(true);$('shoreTitle').textContent=book?.title||'Лазарев, Нигирь и Виданово';
  $('shoreClose').setAttribute('aria-label',book?'Закрыть карты и газеты':'Закрыть карты трёх поселений');
  if(!modal().open)modal().showModal();
  const picker=$('shoreMaps'),story=$('shoreStory');picker.hidden=true;picker.replaceChildren();
  story.innerHTML='<div class="logKicker">'+(book?.heading||'Три карты и генеральный план')+'</div><h3 id="sheetSubject"></h3><div id="roadFrames" role="group" aria-label="Участки карт"></div><p id="roadComment" aria-live="polite"></p><div id="shoreEnter"></div><div id="sheetRef"></div>';
  const buttons=$('roadFrames'),enter=$('shoreEnter');
  function select(frameInfo){
   const [key,title,n,[x,y,w],ring,caption,entry]=frameInfo;
   const aspect=frame().clientWidth/Math.max(1,frame().clientHeight);
   displaySheet({sheet:200+n,documentBox:tour===liman&&n>=3||tour===banks&&n>=3,scan:sheets[n],description:title,camera:[x,y,w*Math.max(1,aspect*.48)],zones:ring?(Array.isArray(ring[0])?ring:[ring]):[]});
   $('sheetSubject').textContent=title;
   modal().querySelector('.logKicker').textContent=sheets[n][1];
   if(menu)menu.value=key;
   else for(const [i,b] of [...buttons.children].entries())b.setAttribute('aria-pressed',String(frames[i]===frameInfo));
   $('roadComment').textContent=caption;
   enter.replaceChildren();
   btn(enter,'К остановке · '+tour.keys.get(entry).label,()=>{modal().close();viewer.visit(entry)},'shoreOpen');
   const route=routeFor(key);
   btn(enter,'Все остановки · '+route.title,()=>{modal().close();viewer.open(route)},'shoreLocate');
   const a=document.createElement('a');a.textContent=sources[n][0]+' ↗';a.href=sources[n][1];a.target='_blank';a.rel='noopener';$('sheetRef').replaceChildren(a);
   story.scrollTop=0;$('shoreLayout').scrollTop=0;
   history.replaceState(null,'','#'+tour.routes[0].id+'/map/'+key)
  }
  let menu=null;
  if(book?.compact){
   buttons.classList.add('compactFrames');buttons.setAttribute('aria-label','Выбор карты или статьи');
   menu=document.createElement('select');menu.setAttribute('aria-label','Карты и газетные полосы');
   for(const [i,item] of frames.entries())menu.add(new Option((i+1)+' / '+frames.length+' · '+item[1],item[0]));
   const step=delta=>select(frames[(menu.selectedIndex+delta+frames.length)%frames.length]);
   btn(buttons,'‹',()=>step(-1),'choice').setAttribute('aria-label','Предыдущий фрагмент');
   buttons.append(menu);menu.onchange=()=>step(0);
   btn(buttons,'›',()=>step(1),'choice').setAttribute('aria-label','Следующий фрагмент')
  }else for(const item of frames)btn(buttons,item[1],()=>select(item),'choice');
  select(first)
 }
 function choose(dest){
  bookMode(false);
  const years=$('shoreMaps');years.hidden=!dest.other;years.replaceChildren();
  if(dest.other){
   for(const chart of [dest.other,dest.middleSheet,dest].filter(Boolean)){
    const b=btn(years,chart.sheet===103?'1991':chart.sheet===28?'1986':'1950',()=>displaySheet(chart),'shoreYear');
    b.dataset.sheet=chart.sheet
   }
  }
  displaySheet(dest);

  for(const [i,b] of [...$('shoreTabs').children].entries())b.setAttribute('aria-pressed',String(shoreStops[i]===dest));
  const source=dest.sheet===103?ozEvidence.sheet:dest.sheet===8?beaconMap:dest.sheet===28?limanSources.topo:capeMap;
  const ref=key=>yardAlbum.find(d=>d.key===key),main=ref(dest.main),date=dest.date||(dest.main==='cannery'?1942:main.year);
  const story=$('shoreStory');
  story.innerHTML='<div class="logKicker">'+dest.period+' &nbsp; / &nbsp; '+dest.name+'</div><h3>'+dest.title+'</h3><p>'+dest.note+'</p><div id="shoreEnter"></div><h4>По карте и документам</h4><p>'+dest.map+'</p><p>'+dest.archive+'</p><details><summary>Источники и лист целиком</summary>'+[source,dest.other&&beaconMap,...dest.sources].filter(Boolean).map(([label,url])=>'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(label)+' ↗</a>').join('')+'</details><h4>Показать на карте</h4>';
  const act=(d,y)=>{modal().close();goPlace(yardEntry(d,y),y)};
  btn($('shoreEnter'),dest.action||(dest.id==='pronge'?'Конвейер в 3D':'Модель в 3D'),()=>{modal().close();openArchitecture(cityAlbum.indexOf(main),true,date)},'shoreOpen');
  if(dest.id==='ozerpakh'){
   btn($('shoreEnter'),'Весь берег',()=>{modal().close();openOzCoast(1945)},'shoreLocate');
   btn($('shoreEnter'),'Путина 1945',()=>{modal().close();openArchitecture(cityAlbum.indexOf(ref('ozcans')),true,1945)},'shoreLocate')
  }else btn($('shoreEnter'),'На карте · '+date,()=>act(main,date),'shoreLocate');
  for(const key of dest.keys){
   const d=ref(key),year=d===main?date:d.year;
   const prefix=dest.id==='islands'?(d.key==='uddrail'?'Удд · ':'Байдукова · '):'';
   btn(story,d.title,()=>act(d,year),'shoreItem','<img alt="" src="'+yardImage(d,year)+'"><span><em>'+prefix+esc(d.listDates||d.periodLabel||byId.get(d.id).attestedYears?.join(' / ')||(d.stages?d.stages.map(a=>a[0]).join(' / '):d.year))+'</em>'+esc(d.title)+'</span><b>›</b>')
  }
  story.scrollTop=0;$('shoreLayout').scrollTop=0;home();
  history.replaceState(null,'','#shores/'+dest.id)
 }
 function open(id){
  pause();stopRide();endPair();move=null;clearTimeout(saveTimer);
  if($('architecture').open)$('architecture').close();
  if(!modal().open)modal().showModal();
  choose(shoreStops.find(p=>p.id===id)||shoreStops[0])
 }
 function install(){
  for(const s of shoreStops)btn($('shoreTabs'),s.name,()=>choose(s),'shoreTab');
  $('shoreClose').onclick=()=>modal().close();
  modal().onclose=()=>{if(location.hash.startsWith('#shores')||location.hash.startsWith('#roads/map')||location.hash.startsWith('#mago/map')||location.hash.startsWith('#strait/map')||location.hash.startsWith('#chlya/map')||location.hash.startsWith('#inno/map')||location.hash.startsWith('#liman/map')||location.hash.startsWith('#banks/map')||location.hash.startsWith('#ski/map'))saveSoon()};
  $('shorePlus').onclick=()=>zoom(.71);$('shoreMinus').onclick=()=>zoom(1.41);
  $('shoreReset').onclick=home;$('shoreAll').onclick=()=>{cx=img().naturalWidth/2;cy=img().naturalHeight/2;span=9999;position()};
  img().onload=position;addEventListener('resize',position);
  const el=frame();el.onwheel=e=>{
   e.preventDefault();const b=el.getBoundingClientRect();
   zoom(e.deltaY>0?1.18:.85,e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)
  };
  el.onpointerdown=e=>{
   if(drag||e.button!==0||e.target.closest('button'))return;
   el.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,e.clientY,cx,cy,position()]
  };
  el.onpointermove=e=>{if(!drag||drag[0]!==e.pointerId||!drag[5])return;
   cx=drag[3]-(e.clientX-drag[1])/drag[5];cy=drag[4]-(e.clientY-drag[2])/drag[5];position()
  };
  el.onpointercancel=el.onlostpointercapture=()=>drag=null;
  el.onkeydown=e=>{
   const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(d){e.preventDefault();cx+=d[0]*span*.14;cy+=d[1]*span*.14;position()}
   if(e.key==='Home')home();
   if(['+','=','-'].includes(e.key))zoom(e.key==='-'?1.28:.78)
  }
 }
 return {open,install,roads,magoSheets,straitSheets}
})();

function beltOnMap(){
 return typeof matchMedia==='function'&&selected?.id==='pronge-belt-1942'&&opts.traffic&&opts.buildings&&cam.d<14&&!pairYear&&!matchMedia('(prefers-reduced-motion: reduce)').matches
}

// In the 1945 cutaway, focus on the equipment linked to a reported stoppage.
const shiftScene=(()=>{
 const days=[
  ['28 авг.','energy','Весь день без тока','28 августа завод простоял всю смену. В очерке описаны перебои с подачей электричества и неисправность генератора.'],
  ['29 авг.','fish','С 10:30 до 19:00 без рыбы','Улов на плоту был. До заводского бункера рыба вовремя не дошла. До конца смены оставалось восемь с половиной часов.'],
  ['5 сент.','tins','Задержалась тара','Из Нижнего Пронге нерегулярно поступали банки. Завод потерял половину ночной смены и весь день 5 сентября.']
 ];
 const route=[
  ['Чаны','brine','Из засольных чанов','Рыбу уже посолили. Каждый день из чанов на плот доставляли сотни центнеров.'],
  ['Мойка','rinse','На плоту рыбу моют','Первый этап на плоту — мойка. Голубая ванна обозначает место работы мойщиц. Устройство мойки в газете не описано.'],
  ['Сортировка','sort','Партии разделяют','Вымытую рыбу сортировали здесь же. По каким признакам её отбирали, корреспондент не уточнил.'],
  ['Тара','pack','Подготовка партии','Рыбу укладывали в тару и собирали партии для отправки. На заводе работали бондари. На схеме для примера показаны бочки.'],
  ['Погрузка','load','С плота на судно','К моменту репортажа уже отправили 1 250 тонн продукции. На плоту оставалась партия, которую автор оценил в 11 вагонов. Вывозили рыбу по воде.']
 ];
 let focus=null,timer=0,current=-1;
 function halt(){
  clearTimeout(timer);timer=0;
  if($('flowPlay'))$('flowPlay').textContent=current===route.length-1?'Сначала':'▶︎ Пройти путь'
 }
 function select(i,journey=false){
  current=i;
  const step=(journey?route:days)[i];focus=step?.[1]||null;
  const title=journey?'Как рыба попадала на судно?':'Из-за чего стоял завод?';
  const hint=journey?'Выберите операцию или запустите показ. Оранжевый цвет отмечает место работы.':'Выберите дату. Оранжевым выделится участок цеха, с которым газета связывала простой.';
  for(const [n,b] of [...$('shiftDays').children].entries())b.setAttribute('aria-pressed',String(n===i+1));
  $('shiftReason').textContent=step?(journey?(i+1)+' / '+route.length+' · ':'')+step[2]:title;
  $('shiftDetail').textContent=step?.[3]||hint;
  repaintPortrait()
 }
 function play(){
  if(!$('architecture').open||document.hidden){halt();return}
  select((current+1)%route.length,true);
  if(current===route.length-1){halt();return}
  $('flowPlay').textContent='Ⅱ Пауза';
  timer=setTimeout(play,5800)
 }
 function show(on,journey=false){
  halt();
  const box=$('shiftLog');box.hidden=!(on||journey);
  focus=null;current=-1;
  if(box.hidden)return;
  box.classList.toggle('isJourney',journey);
  box.setAttribute('aria-label',journey?'Путь рыбы':'Дневник смены');
  box.innerHTML='<div class="shiftTop"><div class="shiftHeading">'+(journey?'Путь рыбы · 1948':'Дневник смены · 1945')+'</div></div><div id="shiftDays" role="group" aria-label="'+(journey?'Этап работы':'День путины')+'"></div><div aria-live="polite"><h3 id="shiftReason"></h3><p id="shiftDetail"></p></div>';
  if(journey)btn(box.firstElementChild,'▶︎ Пройти путь',()=>timer?halt():play(),'flowPlay').id='flowPlay';
  const labels=[journey?'Весь плот':'Весь цех',...(journey?route:days).map(q=>q[0])];
  for(const [n,name] of labels.entries())btn($('shiftDays'),name,()=>{select(n-1,journey);halt()},'shiftDay');
  $('reference').scrollTop=0;select(-1,journey)
 }

 function tint(faces,target){
  return faces.map(f=>f.station===target?{...f,color:f.color==='#72bcc2'?'#ffcd79':f.color==='#afbec1'?'#7b371e':f.s>.94?'#f99931':'#d56928'}:f)
 }
 return {show,paint:faces=>focus?tint(faces,focus):faces,tint,days,route}
})();
