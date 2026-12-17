'use strict';
// Local snow belongs to the episode, never change the visitor's weather setting.
function skiWinter(){
 return opts.year===1941&&(area==='ice1941'||['stop','concert','hut'].includes(ski.stops.get(selected?.id)?.key))
}
function skiGround(area){
 const patches=survey.sheets[area].landAreas;
 if(area==='aleevka')return [[[[-260,-260],[260,-260],[260,-170],[41,-1],[22,21],[14,34],[-113,260],[-260,260]]]];
 return patches
}
function limanIce(){
 const deep=twilight||night;
 c.fillStyle=gradient(c,0,H,...(night?['#33475d','#1b3042']:twilight?['#849ab2','#57718b']:['#bbd2d9','#82a5bf']));
 c.fillRect(0,0,W,H);
 if(area!=='ice1941')return;
 const rnd=rng(411);
 for(let i=0;i<1480;i++){
  const x=rnd()*26-13,z=rnd()*19-10,r=.026+rnd()**5*.72;
  if(!visible(x,z,r))continue;
  poly(ground([[x-r,z+r*.36],[x-r*.24,z-r*.04],[x+r,z-r*.36],[x+r*.17,z+r*.05]]),deep?'#bdd0e535':i%4?'#f8fffe70':'#5d7d9833')
 }
 for(let i=0;i<24;i++){
  const a=i*2.39,x=Math.cos(a)*3.1,z=Math.sin(a)*1.77;
  let ps=[[x,z]];
  for(let j=1;j<10;j++)ps.push([x*(1+j*.21)+rnd()*.47,z*(1+j*.27)+rnd()*.36]);
  line(ground(ps),deep?'#d8e5ee47':'#557a973b',clamp(px*.009,.45,2))
 }
 if(opts.year!==1941||!opts.approx)return;
 for(const z of [.96,1.17])for(const v of [-.024,.024]){
  const path=ground([[.63,z+v],[2.25,z+v+.14],[4,z+v+.71],[6,z+v+1.43],[12,z+v+2.55]]);
  line(path,'#55779088',clamp(px*.013,.5,3));line(path,'#ecffff99',clamp(px*.006,.33,1.5))
 }
}
const skiView=(()=>{
 const title='По льду к «Кингисеппу»';
 const {charts,papers,routes}=ski;
 const frames=[
  ['news','11 лыжников у парохода',5,[925,1100,697],[735,848,363,526],'В третьей колонке названы 11 учащихся, переход на 75 км к пароходу и два села, где прошли выступления. В летописи 140 км относятся ко всему походу с возвращением в город.','steamer'],
  ['bank','От Николаевска до Астрахановки',0,[1947,2944,1104],[[1702,2798,129,61],[2142,3138,141,55]],'Проследите Амур от города до Astrakhanovka. Пунктир с подписью Winter Road обозначает зимнюю дорогу на карте. Совпадение её с лыжнёй 1941 года не установлено.','stop'],
  ['cape','Между двумя мысами',2,[2560,3100,803],[2480,3078,200,94],'От мыса Вассэ к мысу Гиляк вдоль берега читается «Астрахановка (нежил.)». На противоположном берегу расположен Чныррах.','empty'],
  ['weights','Объявление о поверке',6,[1942,2511,584],[1786,2282,360,447],'В нижней части объявления перечислены сёла и срок поверки. Приамурская, 9 — адрес управления мер и весов в Николаевске.','scale'],
  ['repair','Судоремонт и сельсовет',7,[1815,740,623],[1616,660,426,182],'Под номерами 43 и 44 напечатаны должности начальника судоремонта Алеевской МРС и секретаря Астрахановского сельсовета. Сравните с фондом Р-606.','repair'],
  ['ilyich','Пронгабе и Ильич',1,[2290,461,657],[2166,382,238,106],'На листе NN 54-11 подпись Il’ich расположена между Prongobi и Nevel’skoye. Подпись даёт ориентир на берегу. Расположение колхозной конторы остаётся неизвестным.','ilyich'],
  ['tract','Урочище Рождественское',3,[293,802,588],[97,730,271,69],'На левом краю листа у мыса Нале сохранилось название Рождественского. Село исключили из учёта в 1969 году.','tract'],
  ['show','Два вечера в сёлах',5,[921,1284,541],[737,1224,359,148],'В последнем абзаце заметки указаны Алеевка и Рождественское. Названий клубов и адресов домов здесь нет.','concert'],
  ['cape-route','За мысом Пронге',3,[1197,1282,964],[1291,1225,165,73],'Мыс выдаётся в лиман к востоку от Нижнего Пронге. В примечании летописи о зимовке говорится «за мысом Пронге». Без направления на берег расстояние в 800 метров не даёт точки стоянки.','skiers'],
  ['villages','Алеевка и Алексеевка',3,[1184,1414,839],[[1084,1503,119,50],[1290,1299,135,49]],'Алеевка подписана ниже по листу на юго-западном участке берега. Ближе к самому мысу находится Алексеевка. К северо-западу от них видно Нижнее Пронге.','two'],
  ['kolkhoz','Артель у мыса Пронге',1,[2699,654,704],[2636,610,252,67],'У мыса Пронге на раннем листе встречается название колхоза имени Микояна. Сравните его с названиями сёл на соседнем фрагменте.','mikoyan'],
  ['badge','Награда Пелагеи Барской',8,[2026,2791,614],[1856,2680,369,217],'Под заголовком «Наркомовская награда» напечатаны инициалы П. И. Барской и название значка. В следующем абзаце названы её имя и отчество.','badge'],
  ['loan','Сено для Нижнего Пронге',9,[209,1520,613],[20,1469,364,118],'В левой колонке газета сообщает о сене, переданном из Алеевки в Нижнее Пронге. Указанное количество относится сразу к двум получателям.','hay'],
  ['keta','Улов 26 августа 1948 года',10,[1988,1101,593],[1803,975,368,254],'Под датой «Алеевка, 26» рядом стоят две цифры. До конца года собирались добыть ещё 1 371 центнер. В день сообщения рыбаки сдали восемь.','catch'],
  ['mak50','Макаровка у залива',0,[2980,2619,654],[2927,2566,141,66],'На карте между заливом Счастья и Пуиром видна Макаровка. Она лежит в стороне от маршрута к мысу Пронге.','cape'],
  ['point','Макаровка · вдоль берега',4,[2294,1096,713],[2201,1024,176,132],'На карте 1991 года видны мыс, линия застройки, дорога и остров Белякова. Точные положения школы и конторы не установлены.','point'],
  ['school','Начальная школа Макаровки',11,[1297,2551,638],[1090,2501,373,134],'В обзоре школ указана фамилия учительницы начальной школы Макаровки. Ниже идёт речь об учительнице другого села.','class'],
  ['poll','Макаровский участок № 8',12,[626,2070,920],[401,1684,408,780],'В списке комиссии встречаются рыбаки колхоза «Красный маяк», а также секретарь Ефросинья Яковлевна Щербакова. Сравните фамилию с заметкой о школе.','poll']
 ];
 const sheets=[
  ['ams-54-8.jpg','NN 54-8 · 1950','U.S. Army Map Service · 1∶250 000'],
  ['ams-54-11.jpg','NN 54-11 · Погиби','U.S. Army Map Service · 1∶250 000'],
  ...[102,115,103].map(n=>['n-54-'+n+'.gif','N-54-'+n+' · 1991','Издание 1994 года · 1∶100 000']),
  ...papers.map(([y,n,p])=>['mayak-'+y+'-'+n+'.jpg','«Красный маяк» · '+y+', № '+Number(n),'Библиотека ТГУ · страница '+p])
 ];
 const frameFor=k=>frames.find(f=>f[0]===k)||frames[0],routeForMap=k=>ski.keys.get(frameFor(k)[6]).route;
 function maps(k){
  coastBook.straitSheets(frameFor(k),frames,sheets,charts,routeForMap,{title,heading:'Пять карт и восемь газетных полос',data:ski,viewer:skiView,compact:true})
 }
 function chapters(visit,k){
  const nav=document.createElement('div');nav.className='skiChapters';out.append(nav);
  for(const [key,name] of [['stop','Астрахановка'],['concert','Рождественское'],['hut','Алеевка'],['steamer','«Кингисепп»']]){
   const b=btn(nav,name,()=>visit(key),'choice');b.setAttribute('aria-pressed',String(key===k))
  }
  add('<small>Места из дневника. Порядок выступлений неизвестен.</small>')
 }
 function controls(e,s,{visit,chart,detail}){
  const k=s.key;
  if(k==='steamer'){
   detail(e,s,'Заглянуть в каюту','Судно и интерьер показаны условно. Точное место зимовки неизвестно.');
   const b=out.querySelector('[data-inside]');
   const label=()=>b.textContent=b.getAttribute('aria-pressed')==='true'?'Вернуть верхнюю палубу':'Заглянуть в каюту';
   b.addEventListener('click',label);label()
  }
  if(k==='concert')detail(e,s,'Открыть зал','Сцена и скамьи иллюстрируют один из возможных залов.');
  if(k==='hut')detail(e,s,'Заглянуть в избу','Пример сельского интерьера. Село и дом в источнике не указаны.');
  if(k==='class')detail(e,s,'Заглянуть в класс','Обстановка и расположение школы условны.');
  if(k==='skiers')chart('Два расстояния · км',[['К пароходу',75],['Весь поход',140]],140);
  if(k==='catch')add('<small>8 центнеров = 800 кг. Ящики показывают массу улова условно. Форма плота и место приёмки неизвестны.</small>');
  if(['branch','north'].includes(k))btn(out,'Пять отделений · 1990',()=>read(docIndex.get(681)),'archAccess');
  const doc=({steamer:'news',skiers:'news',station:'repair',board:'repair',repair:'repair',scale:'weights',concert:'show',hut:'show',badge:'badge',hay:'loan',catch:'keta',class:'school',poll:'poll'})[k];
  if(doc)btn(out,'Прочитать в газете · № '+Number(papers[frameFor(doc)[2]-5][1]),()=>maps(doc),'archAccess');
  if(['steamer','stop','concert','hut'].includes(k))chapters(visit,k)
 }
 function more(e,s,{visit}){
  const k=s.key;
  const map=({steamer:'cape-route',skiers:'cape-route',stop:'bank',right:'bank',center:'ilyich',ilyich:'ilyich',mikoyan:'kolkhoz',cape:'mak50'})[k]||s.route.map;
  btn(out,'Посмотреть на карте',()=>maps(map),'archAccess');
  const dest={station:'mikoyan',mikoyan:'station',poll:'class',badge:'catch',north:'branch',branch:'north',repair:'station'};
  if(dest[k]){
   const d=ski.keys.get(dest[k]);btn(out,d.route.title+' · '+d.label,()=>visit(d.key),'archAccess')
  }
  if(e.sheet==='ice1941')btn(out,'Дневник похода · запись № 1152',()=>read(docIndex.get(1152)),'archAccess');
 }
 function journal(row){
  add('<small>'+(row.id===1152?'В записи приведено 140 км за весь поход. В «Красном маяке» указаны 75 км до места зимовки. Расшифровка «Н-Проги» как Нижнего Пронге предположительна.':'Оремиф, Алеевка и Макаровка вошли в колхоз имени Блюхера. Иннокентьевка и Сахаровка остались в «Ленинце».')+'</small>')
 }
 function search(test){
  return routes.find(r=>test([r.title,r.subtitle,...r.stops.map(([id,label])=>label+' '+(byId.get(id).keywords||''))].join(' ')))
 }
 const plots={ice1941:[],astrakhanovka:[[0,0,26,26,1300]],rozhd:[[0,0,26,26,1300]],aleevka:[[0,0,28,28,980]],makarovka:[[0,0,27,27,1300]]};
 // Same projected coastline as the district map. No estimated position for the ship.
 function districtInset(visit){
  const inset=document.createElement('div'),paper=document.createElement('canvas');
  inset.className='skiInset';inset.setAttribute('role','group');inset.setAttribute('aria-label','Схема похода и сёл района');
  paper.width=984;paper.height=666;paper.setAttribute('aria-hidden','true');
  inset.append(paper);out.append(inset);
  const ctx=paper.getContext('2d'),project=([x,z])=>[30+x*3.94,125+z*3.94];
  ctx.scale(3,3);ctx.fillStyle='#284a5a';ctx.fillRect(0,0,328,222);
  function paint(polys,color,border){
   for(const face of polys){
    ctx.beginPath();
    for(const loop of face){
     for(let i=0;i<loop.length;i++)ctx[i?'lineTo':'moveTo'](...project(loop[i]));
     ctx.closePath()
    }
    ctx.fillStyle=color;ctx.fill('evenodd');
    if(border){ctx.lineWidth=.85;ctx.strokeStyle=border;ctx.stroke()}
   }
  }
  paint(amurDistrict.land,'#536957');
  ctx.beginPath();ctx.setLineDash([3.4,3.5]);
  ski1941.points.forEach((p,i)=>ctx[i?'lineTo':'moveTo'](...project(regionPoint(...p))));
  ctx.lineWidth=1.77;ctx.strokeStyle='#ffda91';ctx.stroke();ctx.setLineDash([]);
  ctx.font='italic 12px Georgia, serif';ctx.fillStyle='#d5eff6c7';ctx.fillText('Амурский',231,113);ctx.fillText('лиман',245,127);
  ctx.strokeStyle='#e2e9db';ctx.lineWidth=1.2;ctx.strokeRect(17,197,39.4,3);
  ctx.fillStyle='#f2efde';ctx.font='11px system-ui';ctx.fillText('10 км',19,190);
  for(const [id,key,label,side,dy] of [['city',null,'Николаевск',-1,-14],['astrakhanovka','stop','Астрахановка',-1,-5],['rozhd','concert','Рождественское',-1,-4],['aleevka','hut','Алеевка',1,5],['makarovka','cape','Макаровка',-1,-4]]){
   const t=riverPlaces.find(p=>p.id===id),[x,y]=project(regionPoint(t.lon,t.lat));
   ctx.fillStyle=id==='makarovka'?'#dcebe1':'#ffdc97';
   ctx.strokeStyle='#20343e';ctx.lineWidth=1.6;
   ctx.beginPath();ctx.arc(x,y,4.3,0,Math.PI*2);ctx.fill();ctx.stroke();
   const b=key?btn(inset,label,()=>visit(key),'skiPin'):document.createElement('span');
   if(!key){b.className='skiPin';b.textContent=label;inset.append(b)}
   b.style[side===1?'left':'right']=(side===1?x+7:335-x)/3.28+'%';b.style.top=(y+dy)/2.22+'%';
  }
  add('<small>Пунктир соединяет места из дневника. Точный путь неизвестен. Макаровка показана отдельно.</small>')
 }
 function intro(route,visit){
  if(route!==routes[0])return;
  btn(out,'На борт «Кингисеппа»',()=>visit('steamer'),'tripStart');
  districtInset(visit);
 }
 return settlementView(ski,{title,intro,mapLabel:'Карты и газеты · 18 фрагментов',controls,more,search,journal,plots,maps,routeForMap})
})();
