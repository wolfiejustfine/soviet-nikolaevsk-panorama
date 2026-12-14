'use strict';
// Research and viewing modes are separate. No extra event is added for a press
// report that gives neither a local departure nor a local destination.
const amurEpisodes=[
 {year:1930,period:'1930',label:'Первый рейс',title:'Николаевск с воздуха',key:'f13',stamp:'Январь 1930',
  intro:'По пути из Хабаровска на Сахалин Михаил Водопьянов задержался в Николаевске. Он взял на борт местных жителей, а перед вылетом в Оху облетел Амур от Маго до устья.',
  events:[
   ['10 января','По сообщению «Советского Сахалина», самолёт СССР-127 отправился из Хабаровска на лыжах. Вылет перенесли с 9 января из-за мороза.'],
   ['11 января','Корреспондент Волынский насчитал за день 50 пассажиров на круговых полётах. Сам Водопьянов вспоминал о 75 пассажирах за всю остановку.'],
   ['12 января','В записках корреспондента в этот день экипаж вылетел в Оху. Справка ДВГНБ относит к 12 января первую посадку в Николаевске.']],
  note:'День прибытия и место посадки остаются спорными. Круг у Каморы в панораме выбран для демонстрации.',
  credit:'СССР-127  /  Юнкерс F 13',sources:[amurSources.flight,amurSources.crew,amurSources.pilot,amurSources.district,amurSources.photo,yardYear(1930,74)]},
 {year:1932,period:'1931–33',label:'Гидроаэропорт',title:'Когда открыли гидроаэропорт?',key:'landing',stamp:'Устье Каморы',map:true,
  intro:'На западе города самолёты принимала акватория Амура. Летом садились на воду, зимой — на лёд.',
  events:[
   ['1931','В записи № 88 городская летопись сообщает о создании гидроаэропорта и упоминает зимние посадки.'],
   ['1932','В записи № 93 говорится об открытии. Этот год также указывают местный центр ОВД и справка ДВГНБ.'],
   ['1933','В летописи появляется регулярное сообщение с Хабаровском. Справочник RussianPlanes относит к этому году и само открытие гидроаэропорта.']],
  note:'Были ли создание и открытие отдельными событиями, пока неизвестно. Для поиска протоколов за 1930–1932 годы архив указывает на фонд Нижнеамурского райкома.',
  credit:'Настил  /  условная модель',sources:[yardYear(1931,88),yardYear(1932,93),yardYear(1933,100),airHistory,amurSources.district,amurSources.alternative,amurSources.record]},
 {year:1934,period:'1934',label:'Три амфибии',title:'Авиазвено у Каморы',key:'sh2',stamp:'8 августа 1934',
  intro:'У воды появилось небольшое деревянное здание аэропорта. В нём работали шесть человек. История службы движения сохранила фамилию начальника рации — Киргов.',
  events:[
   ['Приказ № 98','В августе организовали звено под руководством И. В. Черненко. В его распоряжении было три самолёта Ш-2.'],
   ['У воды','Нос амфибии похож на лодку. Маленькие поплавки по бокам поддерживают крылья на воде. У самолёта на стоянке колёса подняты.']],
  note:'Известен район устья. Форму настила, внешний вид здания и расположение стоянки мы выбрали для реконструкции.',
  credit:'Ш-2  /  амфибия',sources:[airHistory,yardYear(1934,105),riverAlbum[2].refs[1]]},
 {year:1935,period:'1935–37',label:'Помощь с воздуха',title:'Врач для села на Амуре',stamp:'Санитарная авиация',
  intro:'В двух рассказах о полётах на Дальнем Востоке встречается фамилия Черемушников. У каждого задания своя история.',
  events:[
   ['1935 · летопись','В записи № 116 лётчик И. Ф. Черемушников доставляет врача в отдалённое село Нижнего Амура. Село, пункт вылета и модель самолёта не названы.'],
   ['1937 · газета','В газете описан другой случай. Пилоту Черемушникову поручили доставить кровь в больницу села Троицкого Нанайского района. Сесть не удалось, и лётчик сбросил посылку на парашюте.']],
  note:'14 апреля 1937 года — дата публикации. Инициалов пилота в заметке нет. Привязать рейс 1935 года к Троицкому по ней нельзя.',
  sources:[yardYear(1935,116),amurSources.news,amurSources.funds]},
 {year:1948,period:'1948',label:'Лёд залива',title:'Зимой на лыжах',key:'po2',stamp:'257-й авиаотряд',
  intro:'В 1948 году в Николаевске организовали 257-й авиаотряд. Летопись перечисляет три По-2 и две амфибии Ш-2.',
  events:[
   ['Зима','По-2 взлетали со льда залива. В краевом реестре указано, что Камора впадает в Константиновский залив. Название залива, с которого летали, в летописи отсутствует.'],
   ['Лето','Полёты выполняли с сухопутного аэродрома у Сергеевки. В первые годы для пассажиров поставили брезентовую палатку.']],
  note:'Устье Каморы служит ориентиром для зимней сцены. Границы ледовой площадки и направление взлёта пока неизвестны.',
  credit:'По-2  /  лыжное шасси',sources:[yardYear(1948,260),airHistory,amurSources.bay,amurSources.funds]}
];
const flightLog=(()=>{
 let active,kind,yaw,pitch,frame=0,last=null;
 const modal=()=>$('airLog');
 const urls=items=>items.map(([label,href])=>'<a target="_blank" rel="noopener" href="'+esc(href)+'">'+esc(label)+' ↗</a>').join('');
 const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)};
 function draw(){
  const board=$('logCanvas');
  if(!modal().open||!board||!board.clientWidth||!board.clientHeight)return;
  if(kind==='map'){chart(board,active.year===1930);return}
  const m=makeMiniature(active.key);
  paintPortrait(board,m,m.surfaces,yaw,pitch,1.02)
 }
 // Coastlines come from the panorama, not a tracing of an archival chart.
 function chart(board,regional){
  const w=board.clientWidth,h=board.clientHeight,r=Math.min(devicePixelRatio||1,2);
  board.width=w*r;board.height=h*r;
  const q=board.getContext('2d');q.scale(r,r);
  const a=regional?[6.7,-19.2]:[-127.56,.74],k=regional?Math.min(w/75,h/44):Math.min(w/13,h/9);
  const pt=([x,z])=>[w*.5+(x-a[0])*k,h*.5+(z-a[1])*k];
  const land=regional?amurDistrict.land:amurGeography.near.land;
  q.fillStyle='#317a89';q.fillRect(0,0,w,h);
  q.lineJoin='round';
  for(const rings of land){
   q.beginPath();
   for(const ring of rings)if(ring.length>2)path(q,ring.map(pt));
   q.fillStyle='#d5dec8';q.fill('evenodd');q.strokeStyle='#f9ebce';q.lineWidth=1.6;q.stroke()
  }
  if(!regional){
   q.lineCap='round';q.lineJoin='round';
   for(const p of city.streams)if(p.length>1)line(p.map(pt),'#317a89',Math.max(2,k*.12),q);
   for(const [kind,,p] of city.roads)if(['residential','service','track','tertiary'].includes(kind)&&p.some(([x,z])=>Math.abs(x-a[0])<17&&Math.abs(z-a[1])<12))line(p.map(pt),'#866b4d60',Math.max(1,k*.044),q);
  }
  q.strokeStyle='#162b3b19';q.lineWidth=.85;
  for(let x=w/2%42;x<w;x+=42){q.beginPath();q.moveTo(x,0);q.lineTo(x,h);q.stroke()}
  for(let y=h/2%42;y<h;y+=42){q.beginPath();q.moveTo(0,y);q.lineTo(w,y);q.stroke()}
  const disk=(p,r,fill)=>{q.beginPath();q.arc(...p,r,0,2*PI);q.fillStyle=fill;q.fill()};
  function label(p,name,dx,dy,water=false){
   const [x,y]=p;q.font=(water?'italic ':'600 ')+(w<500?13:16)+'px '+(water?'Georgia':'system-ui');
   const sz=q.measureText(name).width+18,u=clamp(x+dx-sz/2,4,w-sz-4),v=y+dy;
   q.beginPath();q.roundRect(u,v-14,sz,28,5);q.fillStyle=water?'#275e6ccf':'#152b36f2';q.fill();
   q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff9ed';q.fillText(name,u+sz*.5,v)
  }
  function mark(p){disk(p,7,'#fff9ed');disk(p,4.7,'#bc4e32')}
  if(regional){
   const town=id=>{const t=riverPlaces.find(d=>d.id===id);return pt(regionPoint(t.lon,t.lat))};
   const m=town('mago-port'),n=town('city');
   // Simplified bends of the river, not an asserted historical GPS track.
   const bends=[[-16.6,-27.1],[-13,-26.5],[-8,-22.5],[-3.5,-16.8],[0,-13.6],[6.5,-11.9],[10,-12],[13,-12.8],[16.5,-14.8]];
   const linePts=[m,...bends.map(pt),pt([20,-14.5]),pt([24,-12.4]),pt([27,-9]),pt([31,-6.8]),pt([35,-4.5])];
   q.beginPath();path(q,linePts,false);q.strokeStyle='#fff7e69c';q.lineWidth=4.4;q.stroke();
   q.setLineDash([6,6]);q.lineWidth=2.2;q.strokeStyle='#ad4a2d';q.stroke();q.setLineDash([]);
   mark(m);mark(n);label(m,'Маго',0,-24);label(n,'Николаевск',0,-27);
   label(pt([28,-10]),'К устью →',12,-28,true)
  }else{
   const p=pt(riverAlbum[0].point);
   q.beginPath();q.arc(...p,1.52*k,0,2*PI);
   q.fillStyle='#ffcb6e33';q.fill();q.setLineDash([5,4]);q.strokeStyle='#bc502f';q.lineWidth=2.25;q.stroke();q.setLineDash([]);
   label(p,'Устье Каморы',-13,Math.max(-1.55*k-20,54-p[1]));
   label(p,'Амур',-3.68*k,1.62*k,true);
   label(p,'К городу →',3.65*k,-.06*k)
  }
 }
 function locator(el){
  // Location diagram, not a facsimile. Highlight follows the printed page 4.
  const strokes=Array.from({length:6},(_,i)=>'<path d="M'+(16+45*i)+' 47v307" stroke="#95866e" stroke-width=".7"/>').join('');
  el.innerHTML='<a class="newsLink" href="'+amurSources.news[1]+'" rel="noopener" target="_blank"><svg viewBox="0 0 300 396" role="img" aria-label="Схема страницы 4. Заметка расположена под фотографией в центральных колонках."><defs><pattern id="newsLines" width="45" height="4.3" patternUnits="userSpaceOnUse" x="17"><rect width="41" height="1.5" fill="#948b79"/></pattern></defs><rect width="300" height="396" fill="#f3e7d0"/><text x="17" y="23" font-size="12">4</text><text x="150" y="26" text-anchor="middle" font-size="18" letter-spacing="3">ПРАВДА</text><path d="M14 34H286" stroke="#514738" stroke-width="2"/><path d="M14 38H286" stroke="#514738"/><rect x="17" y="49" width="270" height="304" fill="url(#newsLines)"/>'+strokes+'<path d="M105 46h90v78h-90z" fill="#aa9e89"/><path d="M105 113l34-36 19 18 12-10 25 28" fill="#e2d6c0"/><circle cx="163" cy="68" r="8" fill="#e2d6c0"/><rect x="104" y="127" width="92" height="77" rx="2" fill="#f9ca80" stroke="#ad4426" stroke-width="2.4"/><text x="150" y="146" text-anchor="middle" font-size="9" font-weight="bold">ВОЗДУШНЫЙ</text><text x="150" y="157" text-anchor="middle" font-size="9" font-weight="bold">САНИТАРНЫЙ</text><text x="150" y="168" text-anchor="middle" font-size="9" font-weight="bold">ОТРЯД</text><rect x="110" y="175" width="80" height="22" fill="url(#newsLines)"/><text x="150" y="378" font-size="12" text-anchor="middle">14 апреля 1937  ·  № 103</text></svg><span>Читать оригинал ↗</span></a><small>Схема страницы 4. Заметка под фотографией, в центре.</small>'
 }
 function art(view){
  const el=$('logArt');el.replaceChildren();kind=view;last=null;
  el.dataset.view=kind;
  if(kind==='press'){locator(el);return}
  const map=view==='map',wide=active.year===1930;
  const caption=map?(wide?'Маго и Николаевск · облёт показан схематично':'Пунктир · примерный район гидроаэропорта'):active.credit;
  const c=document.createElement('canvas');c.id='logCanvas';el.append(c);
  c.setAttribute('aria-label',caption+(map?'':'. Поверните модель мышью или стрелками.'));
  const foot=document.createElement('div');foot.className='logFoot';el.append(foot);
  const info=document.createElement('span');info.textContent=caption;foot.append(info);
  btn(foot,map?'К модели':'Карта',()=>art(map?'model':'map'),'logSwitch');
  if(map){
   const tag=document.createElement('small');tag.className='mapTag';tag.textContent='Современный берег · © OpenStreetMap';el.append(tag)
  }else{
   const d=riverAlbum.find(b=>b.key===active.key);yaw=d.angle;pitch=d.pitch||26;c.tabIndex=0;
   const move=(dx,dy)=>{yaw+=dx;pitch=clamp(pitch+dy,1,87);schedule()};
   c.onpointerdown=e=>{last=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
   c.onpointermove=e=>{if(last&&c.hasPointerCapture(e.pointerId)){move((e.clientX-last[0])*.43,(e.clientY-last[1])*.36);last=[e.clientX,e.clientY]}};
   c.onlostpointercapture=()=>last=null;
   c.onkeydown=e=>{
    const dir={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,7],ArrowDown:[0,-7]}[e.key];if(!dir)return;
    e.preventDefault();move(...dir)
   };
   const bar=document.createElement('div');bar.className='logAngles';el.append(bar);
   for(const [name,y,p] of [['Объём',d.angle,d.pitch||26],['Профиль',0,5],['Сверху',0,86]]){
    btn(bar,name,()=>{yaw=y;pitch=p;schedule()},'angle')
   }
  }
  schedule()
 }
 function choose(year){
  active=amurEpisodes.find(e=>e.year===year)||amurEpisodes[0];
  const entry=active,story=$('logStory');
  [...$('logYears').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(amurEpisodes[i]===entry)));
  story.innerHTML='<div class="logKicker">'+entry.stamp+'</div><h3>'+entry.title+'</h3><p>'+entry.intro+'</p><div class="logGo"></div><dl>'+entry.events.map(([title,text])=>'<dt>'+title+'</dt><dd>'+text+'</dd>').join('')+'</dl><aside>'+entry.note+'</aside><details><summary>Источники · '+entry.sources.length+'</summary>'+urls(entry.sources)+'</details>';
  const actions=story.querySelector('.logGo');
  const go=(name,fn)=>btn(actions,name,()=>{modal().close();fn()},'logAction');
  const d=flightAt(entry.year);
  if(d){
   go('В полёт · '+d.short,()=>riverRide(d.year));
   go('На стоянку',()=>goPlace(byId.get(d.id),d.year));
   if(d.year===1948)go('Летом в Сергеевке',()=>{opts.weather=0;goPlace(byId.get('aviation-257'),1948)});
   if(d.year===1934)go('Здание аэропорта',()=>goPlace(byId.get('kamora-office'),1934))
  }else if(entry.year===1932){
   go('К гидроаэропорту',()=>{opts.weather=0;opts.water=true;goPlace(byId.get('priority-93-harbor'),entry.year)});
   go('К записи 1931 года',()=>goPlace(earlyRiver,1931))
  }else{
   go('Летопись 1935 года',()=>{stopRide();close();deselect();setYear(1935);read(docIndex.get(116))});
   actions.insertAdjacentHTML('beforeend',urls([['Газета в PDF',amurSources.news[1]]]))
  }
  art(!entry.key?'press':entry.map?'map':'model');
  story.scrollTop=0;modal().scrollTop=0;
  history.replaceState(null,'','#flights/'+entry.year)
 }
 function open(year=1930){
  pause();if(!follow?.hydro)stopRide();endPair();move=null;clearTimeout(saveTimer);
  if($('architecture').open)$('architecture').close();
  if($('station').open)$('station').close();
  if(!modal().open)modal().showModal();
  choose(year)
 }
 function install(){
  for(const e of amurEpisodes){
   const el=btn($('logYears'),e.period,()=>choose(e.year),'logYear','<strong>'+e.period+'</strong><span>'+e.label+'</span>');
   el.setAttribute('aria-label',e.period+' · '+e.label)
  }
  $('logClose').onclick=()=>modal().close();
  modal().onclose=()=>{if(location.hash.startsWith('#flights'))saveSoon()};
  addEventListener('resize',()=>{if(modal().open)schedule()})
 }
 return {open,install}
})();
