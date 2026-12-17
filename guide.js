'use strict';
// Указатель читает тот же набор объектов, что и трёхмерная панорама.
const gazetteer=(()=>{
 const aliases={
  podgornoe:'Горбаза № 1 · Первый Номер',mnogovershinny:'Вершинка · Многовершинное',
  chardbakh:'Чарбах · река Чадбах',anninskie:'Анненские Воды',ozerpakh:'Озёрпах',
  'mago-port':'Рейд · Овсяное Поле','udd-east':'Остров Чкалова · Удд',
  samotsvety:'Посёлок геологов в Красном'
 };
 const sections={
  'mago-reid':'mago-port','mago-pole':'mago-port','mago-sovetskaya':'mago-port',
  'mnog-works':'mnogovershinny','mnog-upper':'mnogovershinny','mnogovershinny-grid':'mnogovershinny',
  'lazarev-popova':'lazarev',annenskie:'anninskie','sausage-stop':'city',skiNorth:'city'
 };
 const themes=[
  ['school','Образование',/школ|училищ|интернат|ясл|детсад|детск\S* сад|техникум|учеб|учебн|образован|педагог|дошкольн|арифметик|семилетк/],
  ['fish','Рыбный промысел',/рыб|путин[ауые]|горбуш|кеты|кету|кет[аы](?: |$)|засол|невод|улов|консерв|икр[аыу]|обработк[иа] кет|жиротоп|ледник/],
  ['geology','Геология и добыча',/геолог|экспедиц|самоцвет|рудник|золот|месторожден|шахт|старател|прииск|горняк|драг[аиу]|камнерез|обогатител/],
  ['forest','Лесное хозяйство',/леснич|лесхоз|леспром|лесозаг|лесопил|лесокомб|лесобаз|сплав|лесопункт|лесоучаст|лесоперев|лесоперераб|деревообраб/],
  ['transport','Транспорт',/(?:^| )порт(?!ив)|причал|пристан|теплоход|переправ|транспорт|авиа|аэро|самолет|полет|летчик|пароход|катер|рейд|дорог|путь|мост(?: |$)|автобус|гараж|вокзал|паром|маяк|навигац|суд[ао]|автобаз|взлет|посадк|лыжник|ледокол/],
  ['health','Здоровье и спорт',/бол[ье]ниц|медиц|здрав|медпункт|поликлин|аптек|фельдшер|роддом|амбулатор|диспансер|санатор|курорт|спорт|бассейн|стадион|лыжн|лечебн|лагер/],
  ['culture','Культура и память',/музе|клуб|библиотек|культур|театр|кин[оа]|памят|мемориал|обелиск|газет|читальн|сцен[аеы]|искусст|храм|церков|часовн|архив|праздник/],
  ['farm','Сельское хозяйство',/колхоз|совхоз|подсобн|птиц|молоч|ферм|теплиц|овощ|земледел|огород|скотовод/],
  ['shops','Торговля и быт',/магазин|лавка|столов|торгов|ресторан|кафе|рынок|гостиниц|(?:^| )бан[ияю](?: |$)|прачеч|ателье|павильон|универмаг|киоск|хлеб|пекар/],
  ['industry','Производство и сети',/комбинат|завод|фабрик|котельн|станци|электр|энерг|нефт|цех|склад|мастерск|водопровод|теплотрасс|канализац|радио|связ[ьи]|телефон|почт|телеграф/],
  ['council','Управление и история',/исполком|совет(?: |$|а |ов|ы |у )|администрац|правлени|райком|горком|милици|сельсовет|переимен|председател|документ|объединени|называл|названи|семья/],
  ['home','Жильё и застройка',/жил[ыоип]|жиль|жилищ|квартир|общежит|застрой|строительств|(^| )дом( |$|а )/],
  ['other','Прочее',null]
 ];
 const grades={outline:'Контур здания',zone:'Участок или линия',approx:'Примерное место',point:'Только ориентир',sketch:'Условная модель'};
 const clean=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
 const dateOK=y=>Number.isInteger(y)&&y>=1918&&y<=1991;
 const order=(a,b)=>a.name.localeCompare(b.name,'ru');
 function indexPlaces(){
  const groups=new Map();
  function group(v,extra=false){
   const g={...v,extra,alias:aliases[v.id]||'',entries:[],routes:new Set(),pos:extra?null:regionPoint(v.lon,v.lat)};
   g.text=clean([g.name,g.alias].join(' '));groups.set(v.id,g);return g
  }
  riverPlaces.forEach(v=>group(v));
  for(const e of allPlaces){
   const route=villageGuide.stops.get(e.id)?.route;
   let key=sections[e.sheet]||e.sheet||'city';
   if(key==='red')key=route?.id==='samotsvety'||/самоцвет/i.test(e.name)?'samotsvety':'krasnoe';
   const g=groups.get(key)||group({id:key,name:survey.sheets[key].name},true);
   if(route)g.routes.add(route);
   // Не заполняем промежутки между упоминаниями, не используем год фона.
   const years=[...new Set(e.attestedYears||[e.year,e.recordYear,...(e.years||[]),
    ...Object.keys(e.namesByYear||{}).map(Number),...(e.also||[]).map(id=>docIndex.get(id)?.y)])]
    .filter(y=>dateOK(y)&&valid(e,y)).sort((a,b)=>a-b);
   const name=clean([e.name,e.mapLabel,...Object.values(e.namesByYear||{})].join(' '));
   const tag={
    'banks-ice':'fish','banks-vats':'fish','banks-lists':'fish','banks-gap':'fish','banks-circle':'school',
    'banks-chair':'farm','banks-move':'council','banks-names':'council','banks-separate':'council',
    'banks-list':'council','banks-papers':'farm','banks-chart':'council','expedition-assay':'geology',
    'expedition-spectrum':'geology','mnogovershinny-power-station':'industry'
   }[e.id];
   const topics=themes.filter(([,label,re])=>re?.test(name)).map(([id])=>id);
   if(tag&&!topics.includes(tag))topics.push(tag);
   if(e.registryAddress&&!topics.includes('home')&&!/универмаг|магазин|больниц|школ|клуб/.test(name))topics.push('home');
   if(!topics.length)topics.push('other');
   const grade=e.p?'outline':e.landmarkBoundary||e.landmarkLine||e.landmarkLines?'zone':'approx';
   const text=clean([g.text,name,e.keywords,e.registryAddress,e.dateLabel,years.join(' '),villageGuide.stops.get(e.id)?.label].join(' '));
   g.entries.push({e,years,grade,topics,text});
  }
  for(const g of groups.values())g.entries.sort((a,b)=>(a.years[0]||9999)-(b.years[0]||9999)||order(a.e,b.e));
  return [...groups.values()].sort((a,b)=>a.extra-b.extra||order(a,b))
 }
 let dialog,places,view,rows=[],current=null,returning=false,previous=0,detailY=0;
 const el=id=>dialog.querySelector('#gz'+id);
 const inputs=['q','year','topic','accuracy'];
 function install(){
  places=indexPlaces();dialog=document.createElement('dialog');dialog.id='gazetteer';
  dialog.setAttribute('aria-labelledby','gzTitle');
  dialog.innerHTML=`
  <div class="gzBar">
   <div class="gzBrand"><svg width="30" height="27" viewBox="0 0 30 27" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 5l9-3 8 3 9-3v20l-9 3-8-3-9 3zM11 2v20M19 5v20M2 16q5-6 10-3t9-1 7-5"/></svg><span>Советский Николаевск</span></div>
   <span class="gzEra">1918 — 1991</span>
   <button id="gzToggle" type="button">Карта</button><button id="gzExit" aria-label="Закрыть указатель"><span>К панораме</span> ×</button>
  </div>
  <div class="gzCol">
   <div class="gzHead">
    <h2 id="gzTitle">Поселения района</h2>
    <div class="gzFind">${icon('search')}<input id="gzq" aria-label="Найти место или объект" placeholder="Поселение, улица или объект" type="search" autocomplete="off" maxlength="120"></div>
    <div class="gzFilters">
     <label>Год записи<select id="gzyear" title="Только годы, указанные в карточках. Промежутки между датами не заполняются."><option value="">Все</option><option value="none">Без года</option></select></label>
     <label>Тема<select id="gztopic"><option value="">Все темы</option></select></label>
     <label>Привязка<select id="gzaccuracy"><option value="">Любая</option></select></label>
    </div>
    <div class="gzMeta"><span id="gzCount" role="status"></span><button id="gzReset">Сбросить</button></div>
   </div>
   <div id="gzList" tabindex="0" aria-label="Результаты поиска"></div>
  </div>
  <div class="gzMap">
   <canvas id="gzCanvas" aria-label="Карта Нижнего Амура. Все места доступны в списке."></canvas>
   <div class="gzNorth" aria-hidden="true">С<svg width="34" height="39" viewBox="0 0 34 39"><path d="M17 1L4 36l13-8 13 8Z" fill="#fffae8" stroke="#304842" stroke-width="1.5"/><path d="M17 1v27l13 8Z" fill="#304842"/></svg></div>
   <div class="gzZoom"><button id="gzIn" aria-label="Приблизить">+</button><button id="gzOut" aria-label="Отдалить">−</button><button id="gzFit" aria-label="Весь район" title="Весь район">⛶</button></div>
   <div id="gzLegend"><span>С карточками</span><span>Ориентир</span></div>
   <div id="gzScale"></div><div class="gzCredit">Основа © OpenStreetMap · Граница современная</div>
  </div>`;
  document.body.append(dialog);
  for(let y=1918;y<=1991;y++)el('year').add(new Option(y,y));
  for(const [k,v] of themes)el('topic').add(new Option(v,k));
  for(const [k,v] of Object.entries(grades))el('accuracy').add(new Option(v,k));
  view=makeMap(el('Canvas'));
  for(const key of inputs)el(key).addEventListener(key==='q'?'input':'change',()=>{
   if(key==='q')current=null;
   previous=detailY=0;update();if(!current)view.fit()
  });
  el('q').onkeydown=ev=>{if(ev.key==='Enter'&&!ev.isComposing&&rows.length)choose(rows[0].g)};
  el('Reset').onclick=()=>open('#guide');
  el('Exit').onclick=()=>leave();
  el('Toggle').onclick=()=>mobile(!dialog.classList.contains('gzShowMap'));
  dialog.oncancel=ev=>{ev.preventDefault();if(dialog.classList.contains('gzShowMap'))mobile(false);else if(current)back();else leave()};
  dialog.onclick=ev=>{if(ev.target===dialog)leave()};
 }
 function mobile(flag){dialog.classList.toggle('gzShowMap',flag);el('Toggle').textContent=flag?'Список':'Карта';view.draw()}
 function open(hash){
  if(!dialog)install();
  pause();stopRide();returning=false;
  if(!dialog.open)dialog.showModal();
  mobile(false);
  if(hash){
   const params=new URLSearchParams(hash.split('?')[1]||'');
   for(const k of inputs){const f=el(k);f.value=(params.get(k)||'').slice(0,120);if(f.selectedIndex===-1)f.selectedIndex=0}
   current=places.find(g=>g.id===params.get('town'));previous=detailY=0;view.fit()
  }
  update();if(current)view.center(current);
  el('Exit').focus({preventScroll:true});
 }
 function sync(){
  const ps=new URLSearchParams();if(current)ps.set('town',current.id);
  for(const k of inputs)if(el(k).value)ps.set(k,el(k).value);
  history.replaceState(null,'','#guide'+(ps.size?'?'+ps:''))
 }
 function leave(action){
  dialog.close();returning=!!action;
  if(action){endPair();action()}
  history.replaceState(null,'',hashView());dirty=true;
 }
 function choose(g){
  if(!current)previous=el('List').scrollTop;
  current=g;detailY=0;mobile(false);update();view.center(g);el('List').focus({preventScroll:true})
 }
 function back(){current=null;view.fit();update();el('List').focus({preventScroll:true})}
 function update(){
  const y=el('year').value,topic=el('topic').value,accuracy=el('accuracy').value;
  const tokens=clean(el('q').value).split(' '),matches=text=>tokens.every(t=>text.includes(t));
  rows=[];
  for(const g of places){
   const items=g.entries.filter(r=>(!y||(y==='none'?!r.years.length:r.years.includes(+y)))&&
     (!topic||r.topics.includes(topic))&&(!accuracy||r.grade===accuracy||accuracy==='sketch'&&r.e.sketch)&&matches(r.text));
   if(items.length||(!g.entries.length&&!topic&&!y&&(!accuracy||accuracy==='point')&&matches(g.text)))rows.push({g,items})
  }
  el('Legend').hidden=!rows.some(r=>r.g.pos);
  const picked=rows.find(r=>r.g===current);if(!picked)current=null;
  const list=el('List');list.replaceChildren();
  const total=rows.reduce((n,r)=>n+r.items.length,0),n=rows.filter(r=>!r.g.extra).length,m=rows.length-n;
  el('Count').textContent=picked?'Карточек в подборке · '+picked.items.length:'Мест · '+n+(m?'   + '+m+' вне поселений':'')+'    /    Карточек · '+total.toLocaleString('ru');
  el('Reset').disabled=!current&&!inputs.some(k=>el(k).value);
  if(picked)detail(list,picked,y);
  else{
   let extra=false;
   for(const {g,items} of rows){
    if(g.extra&&!extra){extra=true;list.insertAdjacentHTML('beforeend','<div class="gzOther">Вне поселений · отдельные планы</div>')}
    const astr=items.length?'<b>'+items.length+'</b>':'<em>Ориентир</em>';
    const link=btn(list,g.name,()=>choose(g),'gzRow','<span>'+esc(g.name)+(g.alias?'<small>'+esc(g.alias)+'</small>':'')+'</span>'+astr+'<i aria-hidden="true">›</i>');
    link.dataset.town=g.id;
    link.onmouseenter=link.onfocus=()=>view.highlight(g);
    link.onmouseleave=link.onblur=()=>view.highlight(null);
   }
   if(!rows.length){
    list.innerHTML='<div class="gzEmpty">Совпадений нет. Попробуйте другое название или снимите один из фильтров.</div>';
    btn(list,'Показать все места',()=>open('#guide'),'gzLink')
   }
  }
  list.scrollTop=current?detailY:previous;
  sync();view.highlight(null);view.draw()
 }
 function detail(list,{g,items},y){
  btn(list,'←  Все результаты',back,'gzBack');
  const top=document.createElement('div');top.className='gzDetail';
  top.innerHTML='<h3>'+esc(g.name)+'</h3>'+(g.alias?'<small>'+esc(g.alias)+'</small>':'')+
    (g.note?'<p>'+esc(g.note)+'</p>':'')+(g.extra?'<p>Отдельный план. На обзорной карте места нет.</p>':'');
  list.append(top);
  const visit=fn=>{detailY=list.scrollTop;leave(fn)};
  if(!items.length)top.insertAdjacentHTML('beforeend','<p>На карте есть только ориентир. Датированных карточек пока нет.</p>');
  if(!g.extra)btn(top,'Открыть в панораме ↗︎',()=>visit(()=>{town(g);if(g.id==='city')showPanel('town',g.name)}),'gzLink');
  for(const route of g.routes)btn(top,'Маршрут · '+route.title,()=>visit(()=>restore('#'+route.id)),'gzLink');
  if(g.source&&/^https?:/.test(g.source))top.insertAdjacentHTML('beforeend','<a class="gzLink" target="_blank" rel="noopener" href="'+esc(g.source)+'">Источник ↗︎</a>');
  for(const {e,grade,years} of items){
   const year=+y||years[0],name=e.namesByYear?.[year]||e.name;
   const title=name.startsWith(g.name+' · ')?name.slice(g.name.length+3):name;
   const label=years.length?years.join(' · '):e.dateLabel||'Без года';
   const b=btn(list,title,()=>visit(()=>goPlace(e,year||e.visibleFrom||opts.year)),'gzRow gzRecord',
    '<span><strong>'+esc(label)+'</strong>'+esc(title)+'<small>'+grades[grade]+(e.sketch?' · условная модель':'')+'</small></span><i aria-hidden="true">›</i>');
   b.dataset.entry=e.id
  }
 }
 function makeMap(canvas){
  const c=canvas.getContext('2d'),base=document.createElement('canvas'),b=base.getContext('2d');
  let w=0,h=0,ratio=1,cx=12,cz=4,k=1,scale=1,hover=null,areas=[],drag,cache='',raf=0;
  const path=(faces)=>{
   const p=new Path2D();
   for(const face of faces)for(const ring of face){
    if(!ring.length)continue;p.moveTo(...ring[0]);for(const pt of ring)p.lineTo(...pt);p.closePath()
   }
   return p
  };
  const land=path(amurDistrict.land),wood=path(amurDistrict.wood),border=new Path2D();
  for(const line of amurDistrict.border){border.moveTo(...line[0]);for(const v of line)border.lineTo(...v)}
  const loc=([x,z])=>[w/2+(x-cx)*scale,h/2+(z-cz)*scale];
  function background(){
   const key=[w,h,ratio,cx,cz,k].join('/');
   if(cache===key)return;cache=key;
   base.width=canvas.width;base.height=canvas.height;b.scale(ratio,ratio);
   const ocean=b.createLinearGradient(0,0,w,h);ocean.addColorStop(0,'#76a5a9');ocean.addColorStop(1,'#477c8b');
   b.fillStyle=ocean;b.fillRect(0,0,w,h);
   b.save();b.translate(w/2-cx*scale,h/2-cz*scale);b.scale(scale,scale);b.lineJoin='round';
   for(const [width,col] of [[11,'#ffffff14'],[5,'#c6e8df60'],[2,'#345e60']]){
    b.lineWidth=width/scale;b.strokeStyle=col;b.stroke(land)
   }
   b.fillStyle='#e1ddc2';b.fill(land,'evenodd');
   b.save();b.clip(land,'evenodd');b.fillStyle='#afc4a0';b.fill(wood,'evenodd');b.restore();
   b.strokeStyle='#405d4da3';b.lineWidth=1.35/scale;b.setLineDash([6/scale,4/scale]);b.stroke(border);b.restore();
   b.strokeStyle='#294e5326';b.lineWidth=.8;b.beginPath();
   const step=k>5?0.1:k>2?.25:.5;
   for(let i=-36;i<=36;i++){
    const [x,y]=loc(regionPoint(140+i*step,53+i*step));
    b.moveTo(x,0);b.lineTo(x,h);b.moveTo(0,y);b.lineTo(w,y)
   }b.stroke();
   if(k<1.6){
    const [x,y]=loc([78,33]);b.save();b.translate(x,y);b.rotate(-1.22);b.fillStyle='#e1f6eecc';b.font='italic 17px Georgia,serif';b.textAlign='center';b.fillText('Амурский лиман',0,0);b.restore()
   }
   const km=[100,50,25,10,5,2,1,.5,.2].find(n=>n*scale<110)||.2;
   el('Scale').style.width=Math.round(km*scale)+'px';el('Scale').textContent=km>=1?km+' км':km*1000+' м'
  }
  function paint(){
   raf=0;if(!dialog.open)return;
   w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;
   ratio=Math.min(2,devicePixelRatio);scale=Math.min((w-70)/114,(h-100)/217)*k;scale=Math.max(.6,scale);
   if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
   }
   background();c.setTransform(1,0,0,1,0,0);c.drawImage(base,0,0);c.scale(ratio,ratio);
   const active=new Set(rows.map(r=>r.g)),focus=hover||current;
   const rank=g=>g===focus?5000:g.id==='city'?2000:g.entries.length;
   const dots=places.filter(g=>g.pos).map(g=>({g,p:loc(g.pos)})).filter(({p:[x,y]})=>x>0&&x<w&&y>0&&y<h).sort((a,b)=>rank(b.g)-rank(a.g));
   const busy=[[0,0,73,93],[w-76,8,w,172],[0,h-82,270,h],[w-150,h-75,w,h]];
   areas=[];
   const hit=(r,s)=>r[0]<s[2]&&r[2]>s[0]&&r[1]<s[3]&&r[3]>s[1];
   for(const {g,p:[x,y]} of dots)if(active.has(g))busy.push([x-6,y-6,x+6,y+6]);
   for(const {g,p:[x,y]} of dots){
    if(!active.has(g))continue;
    const sel=g===focus,big=g.id==='city'||sel;
    c.font=big?'bold 16px Georgia,serif':'600 12px system-ui, sans-serif';c.textBaseline='middle';
    const name=g.name,breadth=c.measureText(name).width;
    let placedLabel=false;
    for(const [dx,dy] of [[10,0],[-10-breadth,0],[-breadth/2,-18],[-breadth/2,18],[10,-15],[-10-breadth,15],[10,15],[-10-breadth,-15]]){
     const u=x+dx,v=y+dy,r=[u-3,v-10,u+breadth+3,v+10];
     if(r[0]<3||r[2]>w-3||r[1]<4||r[3]>h-4||busy.some(s=>hit(r,s)))continue;
     busy.push(r);areas.push({r,g});
     c.strokeStyle='#fff9e6';c.lineJoin='round';c.lineWidth=3.5;c.strokeText(name,u,v);
     c.fillStyle=sel?'#993412':'#1f3934';c.fillText(name,u,v);placedLabel=true;break
    }
    if(big&&!placedLabel){
     const u=Math.max(9,Math.min(w-breadth-9,x-breadth-20));
     for(const dy of [-34,34,-53,53,-72,72]){
      const v=y+dy,r=[u-3,v-10,u+breadth+3,v+10];
      if(r[1]<4||r[3]>h-4||busy.some(s=>hit(r,s)))continue;
      busy.push(r);areas.push({r,g});
      c.beginPath();c.moveTo(x,y);c.lineTo(u+breadth/2,v);c.lineWidth=2.8;c.strokeStyle='#fff9e6';c.stroke();c.lineWidth=1;c.strokeStyle='#34594d';c.stroke();
      c.strokeStyle='#fff9e6';c.lineJoin='round';c.lineWidth=3.5;c.strokeText(name,u,v);
      c.fillStyle=sel?'#993412':'#1f3934';c.fillText(name,u,v);break
     }
    }
   }
   for(const {g,p:[x,y]} of dots.reverse()){
    const on=active.has(g),sel=focus===g;
    if(sel){c.beginPath();c.arc(x,y,13,0,Math.PI*2);c.fillStyle='#cb482839';c.fill();c.strokeStyle='#b64122';c.lineWidth=1.6;c.stroke()}
    c.beginPath();c.arc(x,y,!on?2:sel?6.5:g.id==='city'?6:4,0,Math.PI*2);
    c.fillStyle=!on?'#43584b77':sel||g.id==='city'?'#bd4626':g.entries.length?'#164941':'#fff9e7';c.fill();
    if(on){c.lineWidth=2;c.strokeStyle=g.entries.length?'#fff9e7':'#214a41';c.stroke();areas.unshift({g,x,y})}
   }
  }
  function draw(){if(!raf)raf=requestAnimationFrame(paint)}
  function fit(){cx=12;cz=4;k=1;draw()}
  function center(g){if(!g.pos){fit();return} [cx,cz]=g.pos;k=Math.max(k,4);draw()}
  function zoom(f,x=w/2,y=h/2){
   const next=Math.max(1,Math.min(32,k*f));
   if(next===1){fit();return}
   cx+=(x-w/2)*(1-k/next)/scale;cz+=(y-h/2)*(1-k/next)/scale;k=next;draw()
  }
  function find(x,y){
   let best,d=12;
   for(const a of areas){
    if(a.r){if(!best&&x>=a.r[0]&&x<=a.r[2]&&y>=a.r[1]&&y<=a.r[3])best=a.g;continue}
    const m=Math.hypot(x-a.x,y-a.y);if(m<d){best=a.g;d=m}
   }return best
  }
  el('In').onclick=()=>zoom(1.7);el('Out').onclick=()=>zoom(1/1.7);el('Fit').onclick=fit;
  canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-Math.sign(e.deltaY)*.27),e.offsetX,e.offsetY)};
  canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,cx,cz,moved:false}};
  canvas.onpointermove=e=>{
   if(!e.isPrimary)return;
   if(!drag){const g=find(e.offsetX,e.offsetY);canvas.style.cursor=g?'pointer':'grab';canvas.title=g?.name||'';return}
   const x=e.clientX-drag.x,y=e.clientY-drag.y;
   if(drag.moved||Math.hypot(x,y)>4){
    drag.moved=true;cx=Math.max(-65,Math.min(90,drag.cx-x/scale));cz=Math.max(-120,Math.min(125,drag.cz-y/scale));draw()
   }
  };
  canvas.onpointerup=e=>{
   if(!drag||!e.isPrimary)return;
   const g=!drag.moved&&find(e.offsetX,e.offsetY);drag=null;if(g)choose(g)
  };
  canvas.onpointercancel=()=>{drag=null};
  new ResizeObserver(draw).observe(canvas);
  return {draw,fit,center,highlight:g=>{hover=g;draw()}}
 }
 return {open,active:()=>!!dialog?.open,hide:()=>{if(dialog?.open)dialog.close();returning=false},
  shortcut:parent=>btn(parent,'Поселения района · указатель и карта',()=>open('#guide'),'stationAccess'),
  backButton:parent=>{if(returning)btn(parent,'← Вернуться в указатель',()=>open(),'stationAccess')}
 }
})();
