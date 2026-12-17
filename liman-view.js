'use strict';
const limanView=(()=>{
 const title='Школы и промыслы лимана', {charts,papers,routes}=liman;
 const frames=[
 ['exam','Нижнее Пронге · работа по арифметике',3,[1626,929,643],[1408,841,341,183],'Под заголовком «Хроника испытаний» слева напечатаны результаты четвёртого класса. Справа продолжается заметка о других классах.','math'],
 ['history','Озерпах · наглядные пособия',4,[1281,2335,598],[1104,2228,356,211],'Найдите фамилию Богдановой и оценку успеваемости по истории в старших классах.','history'],
 ['primary','Пуир · начальная школа',4,[1286,2649,572],[1104,2640,359,73],'Внизу колонки газета называет учительницу начальной школы Пуира Вавилову. Выше идёт рассказ об учительнице из Макаровки.','primary'],
 ['school','Пуир · рассказ директора семилетки',7,[1456,2491,961],[1104,2211,699,522],'Т. Осипова рассказывает о ремонте школы. Двадцать учеников приходят из одного колхоза «Коммунар». Общая численность школьников здесь не указана.','puSchool'],
 ['plan','Путина · сколько женщин хотели привлечь',5,[565,976,657],[385,880,360,154],'Озерпах, Нижнее Пронге, Де-Кастри и Пуир. В этой части статьи напечатан план набора. Де-Кастри находится за пределами экскурсии.','ozWork'],
 ['contracts','Путина · сколько договоров заключили',5,[570,1263,659],[385,1139,360,231],'Сначала указаны 32 договора на комбинате имени Чкалова, затем столько же на заводе Тнейвах и 18 на базе Оремиф.','tnWork'],
 ['fzo','Оремиф · сообщение КрайТАСС',6,[380,324,911],[34,129,700,386],'Посёлок назван в правой колонке. Там же указаны предполагаемые сроки начала занятий в школах ФЗО края.','fzo'],
 ['cargo','Тнейвах · отгрузка с плота',8,[1266,1469,691],[1083,1305,356,334],'Рыбу моют, сортируют, укладывают в тару и грузят на суда. Газета различает уже отправленные 12 500 центнеров и оставшиеся на плоту 11 вагонов рыбы.','cargo'],
 ['barrels','От Нижнего Пронге до Тнейваха',9,[1190,1106,647],[1020,926,337,354],'Более 500 бочек привезли на хранение. 112 центнеров — масса икры, сданной после переработки как нестандартная. Сопоставлять бочки и центнеры без веса содержимого нельзя.','ice'],
 ['power','Чныррах · база без света',10,[1608,1638,638],[1431,1502,347,274],'Статья описывает базу № 1 около города. На базе есть электростанция, но задерживается обработка рыбы. Причина отсутствия света не указана.','power'],
 ['base','Оремиф · отставание от плана',11,[1577,929,683],[1415,839,341,106],'Во второй половине абзаца упоминается база Оремиф. В заметке обсуждают выполнение плана по уборке рыбы.','orBase'],
 ['prMap','Нижнее Пронге и берег лимана',2,[1108,1342,844],[987,1276,273,143],'Село тянется вдоль берега к мысу Пронге. На этом листе нельзя установить, где в 1940 году стояла школа.','brick'],
 ['chMap','Чныррах ниже Красного',0,[2252,2443,805],[2244,2480,163,108],'Ниже Красного на берегу Амура видны застройка и подпись Чнырраха. Точки промысла 1920-х годов по этому листу не определяются.','chPlant'],
 ['ozMap','Озерпах и Свободное',1,[1355,2706,791],[[1265,2630,158,105],[1216,2767,176,49]],'Южнее Озерпаха отмечено Свободное. По летописи здесь работал один из двух филиалов озерпахской библиотеки.','books'],
 ['tnMap','Тнейвах у края листа',2,[884,209,729],[839,116,118,66],'Рядом с северной рамкой листа ищите Тнейвах. Над рамкой указаны направления на Оремиф и Озерпах.','tnPlant'],
 ['puMap','Пуир и одноимённый мыс',1,[2389,1551,749],[2339,1514,167,90],'У подножия сопки видны посёлок и мыс Пуир. Адрес заводской библиотеки 1955 года на карте не указан.','puPlant'],
 ['orMap','Оремиф на берегу лимана',1,[598,2944,727],[569,2923,120,85],'Под застройкой у южной рамки отмечено направление к Тнейваху. Откройте соседний лист, чтобы найти его на берегу.','study']
 ];
 // Source crops are top-left rectangles. The shared viewer places zones by centre.
 for(const item of frames){
  const boxes=Array.isArray(item[4][0])?item[4]:[item[4]];
  item[4]=boxes.map(([x,y,w,h])=>[x+w/2,y+h/2,w+8,h+8])
 }
 const sheets=[
 ...[102,103,115].map(n=>['n-54-'+n+'.gif','N-54-'+n+' · 1991','Издание 1994 года · 1∶100 000']),
 ...papers.map(([y,n,p])=>['mayak-'+y+'-'+n+'.jpg','«Красный маяк» · '+y+', № '+Number(n),'Библиотека ТГУ · страница '+p])
 ];
 const frameFor=k=>frames.find(f=>f[0]===k)||frames[0],routeForMap=k=>liman.keys.get(frameFor(k)[6]).route;
 function maps(k){
  coastBook.straitSheets(frameFor(k),frames,sheets,charts,routeForMap,{title,heading:'Три карты и девять газетных полос',data:liman,viewer:limanView,compact:true})
 }
 function classroom(e,s,detail){
  const b=buildings.find(b=>b.e===e);
  if(!b?.parts)return;
  const widget=document.createElement('div');widget.className='mathPanel';out.append(widget);
  widget.innerHTML='<div class="mathTitle">Арифметика · 4-й класс</div><div class="mathMarks" role="group" aria-label="Выбрать оценку"></div>';
  const list=widget.lastElementChild;
  const reset=btn(widget,'Показать все',()=>choose(null),'mathReset');
  const buttons=liman.grades.map(({label,count,color},i)=>{
   const el=btn(list,label,()=>choose(i),'mathGrade','<i></i><span>'+label+'</span><b>'+count+'</b>');
   el.style.setProperty('--ink',color);return el
  });
  const stat=document.createElement('span');stat.setAttribute('aria-live','polite');reset.append(stat);
  function paint(){
   buttons.forEach((v,i)=>v.setAttribute('aria-pressed',String(i===b.grade)));
   stat.textContent=b.grade==null?'33 работы':liman.grades[b.grade].count+' из 33';
   reset.setAttribute('aria-pressed',String(b.grade==null));dirty=true
  }
  function choose(i){
   b.grade=i===b.grade?null:i;
   if(!b.cutaway)out.querySelector('[data-inside]').click();
   paint()
  }
  b.grade=null;paint();
  detail(e,s,'Заглянуть в класс','Выберите оценку, чтобы увидеть работы на партах. Цвета, рассадка и облик класса условны.');
  out.querySelector('[data-inside]').addEventListener('click',()=>{if(!b.cutaway){b.grade=null;paint()}saveSoon()})
 }
 const plants=['chPlant','prPlant','ozPlant','tnPlant','puPlant'];
 const jobs=liman.jobs.map(j=>j[0]+'Work');
 function controls(e,s,{visit,chart,detail}){
  const k=s.key;
  if(k==='math')classroom(e,s,detail);
  if(['chSchool','history','primary'].includes(k))detail(e,s,'Заглянуть в класс','Место школы, обстановка и число парт показаны условно.');
  const doc=({math:'exam',primary:'primary',history:'history',puSchool:'school',fzo:'fzo',power:'power',ice:'barrels',roe:'barrels',cargo:'cargo',repair:'cargo',orBase:'base'})[k]||(jobs.includes(k)?jobs.indexOf(k)<3?'plan':'contracts':null);
  if(doc)btn(out,'Открыть газету · № '+Number(papers[frameFor(doc)[2]-3][1]),()=>maps(doc),'archAccess');
  if(jobs.includes(k)){
   const data=liman.jobs.map(j=>j.slice(2));
   chart('План набора · женщин',data.slice(0,3),120);
   chart('Заключено договоров',data.slice(3),32);
   add('<small>«Красный маяк», 28 марта 1941 года. В плане указано число женщин, во второй таблице учтены договоры.</small>');
   const nav=document.createElement('div');nav.className='skiChapters';out.append(nav);
   jobs.forEach((key,i)=>btn(nav,data[i][0],()=>visit(key),'choice').setAttribute('aria-pressed',String(k===key)))
  }
  if(k==='works')add('<small>Баржа показана в сентябре 1940 года. На карте 1991 года можно найти берег посёлка.</small>');
  if(k==='books')add('<p>На дому у жителей действовали 15 библиотек-передвижек. Два филиала работали в Свободном и Новой Покровке. Летопись не уточняет, когда заработала вся сеть.</p>');
  if(k==='puSchool')add('<small>20 детей из «Коммунара» — часть учеников семилетки.</small>');
  if(['study','fzo','fzu'].includes(k)){
   const nav=document.createElement('div');nav.className='trainingTabs';out.append(nav);
   for(const [key,text] of [['study','1939 · Учебный комбинат'],['fzo','1941 · План школы ФЗО'],['fzu','1947–1953 · Опись ФЗУ']])btn(nav,text,()=>visit(key),'choice').setAttribute('aria-pressed',String(key===k))
  }
  if(plants.includes(k))btn(out,'1970 · Пять предприятий на карте',()=>read(docIndex.get(1082)),'archAccess');
  if(k==='puPlant'||k==='tnPlant')btn(out,'1950 · Сводка о вылове',()=>read(docIndex.get(272)),'archAccess');
  const dest={math:'brick',brick:'math',primary:'puSchool',puSchool:'primary',history:'primary',roe:'ice',ice:'roe',books:'poetry',poetry:'books',puBooks:'puClub',puClub:'puBooks',prClub:'hall',hall:'prClub',chSchool:'chClub',chClub:'chSchool',branch:'blucher',blucher:'branch',tins:'cold',cold:'study'}[k];
  if(dest){
   const t=liman.keys.get(dest);
   btn(out,t.year+' · '+t.label,()=>visit(dest),'archAccess')
  }
 }
 const mapKeys=['prMap','chMap','ozMap','tnMap','puMap','orMap'];
 function more(e,s,{visit}){
  btn(out,'Карта 1991 года · '+s.route.title,()=>maps(mapKeys[routes.indexOf(s.route)]),'archAccess');
  if(s.key==='math')btn(out,'1941 · Лыжники у мыса Пронге',()=>skiView.visit('steamer'),'archAccess');
  if(['cold','study','tins'].includes(s.key))btn(out,'1939 · Предприятия в летописи',()=>read(docIndex.get(166)),'archAccess');
  if(s.key==='branch')btn(out,'1990 · Пять отделений',()=>read(docIndex.get(681)),'archAccess');
  if(s.key==='fzo')btn(out,'Учебные заведения Оремифа',()=>coastBook.open('oremif'),'archAccess');
  if(s.key==='orBooks')btn(out,'1977 · Библиотеки трёх сёл',()=>read(docIndex.get(554)),'archAccess');
  if(s.key==='puBooks')btn(out,'1955 · Три библиотеки',()=>read(docIndex.get(337)),'archAccess');
  if(s.key==='ward')btn(out,'1985 · Участковая больница Чли',()=>chlyaView.visit('ward'),'archAccess');
  if(s.key==='history')btn(out,'1941 · Школа Макаровки',()=>skiView.visit('class'),'archAccess');
  if(s.key==='chClub')add('<small>По паспорту в 1988 году здание капитально отремонтировали. Современный адрес библиотечного пункта не определяет дату его появления.</small>');
  if(s.key==='puClub')add('<small>Заводская библиотека упоминается за пять лет до постройки клуба. Где она помещалась в 1955 году, неизвестно.</small>');
  btn(out,'Все шесть поселений',()=>limanView.open(),'action')
 }
 function recordDate(row,e){return row.id===1082?1970:row.id===272?1950:e.year}
 function journal(row){
  if(row.id===1082){districtInset(limanView.visit,true);link(...limanSources.archives)}
  if(row.id===272)add('<small>В той же сводке упомянут завод Коль. Места в рейтинге заводов не указаны.</small>');
  if(row.id===166)add('<small>1939 год относится к сводке. Отдельные предприятия могли начать работу раньше.</small>')
 }
 function search(test){return routes.find(r=>test([r.title,r.subtitle,r.sheet==='ozerpakh'?'Озёрпах':'',r.sheet==='nizhnee-pronge'?title+' арифметика 33 работы':''].join(' ')))}
 const plots={'nizhnee-pronge':[[0,-.8,25,30,1220]],chnyrrakh:[[-6,0,29,25,1370]],ozerpakh:[[4,2,34,32,1750]],tneyvakh:[[0,0,28,25,1590]],puir:[[0,0,25,25,1190]],oremif:[[0,4,25,29,1210]]};
 function districtInset(visit,combined=false){
  const inset=document.createElement('div'),paper=document.createElement('canvas');
  inset.className='skiInset';inset.setAttribute('role','group');inset.setAttribute('aria-label','Поселения на Амурском лимане');
  paper.width=984;paper.height=666;paper.setAttribute('aria-hidden','true');
  inset.append(paper);out.append(inset);
  const ctx=paper.getContext('2d'),project=([x,z])=>[-29+x*4.45,118+z*4.45];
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
  ctx.font='italic 12px Georgia, serif';ctx.fillStyle='#d5eff6c7';ctx.fillText('Амурский',235,164);ctx.fillText('лиман',246,178);
  ctx.strokeStyle='#e2e9db';ctx.lineWidth=1.2;ctx.strokeRect(17,197,44.5,3);
  ctx.fillStyle='#f2efde';ctx.font='11px system-ui';ctx.fillText('10 км',19,190);
  for(const [i,key,side,dy] of [[0,'prPlant',-1,0],[1,'chPlant',-1,-9],[2,'ozPlant',1,-11],[3,'tnPlant',1,12],[4,'puPlant',-1,0],[5,'study',-1,12]]){
   if(combined&&i===5)continue;
   const r=routes[i],t=riverPlaces.find(p=>p.id===r.sheet),[x,y]=project(regionPoint(t.lon,t.lat));
   ctx.fillStyle='#ffdc97';ctx.strokeStyle='#20343e';ctx.lineWidth=1.6;
   ctx.beginPath();ctx.arc(x,y,4.3,0,Math.PI*2);ctx.fill();ctx.stroke();
   const b=btn(inset,r.title,()=>combined?visit(key,1970):limanView.open(r),'skiPin');
   b.style[side===1?'left':'right']=(side===1?x+7:335-x)/3.28+'%';b.style.top=(y+dy)/2.22+'%';
  }
  add('<small>'+(combined?'Выберите предприятие на 1970 год. Завод имени Чкалова в эту подборку не входит. Метки указывают на поселения.':'Выберите название на карте, чтобы открыть маршрут по поселению.')+'</small>')
 }
 function intro(route,visit){
  if(route===routes[0]){
   btn(out,'Войти в класс · 33 работы',()=>{visit('math');const b=out.querySelector('[data-inside]');if(b.getAttribute('aria-pressed')!=='true')b.click()},'tripStart');
   districtInset(visit)
  }
  btn(out,'1970 · Как объединили предприятия',()=>read(docIndex.get(1082)),'archAccess')
 }
 return settlementView(liman,{title,intro,mapLabel:'Карты и газеты · '+frames.length+' фрагментов',controls,more,search,journal,recordDate,plots,maps,routeForMap})
})();
