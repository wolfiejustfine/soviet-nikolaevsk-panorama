'use strict';
// The shoreline is generalised beyond the mapped road network. The pond on
// the Kolchan diagram is illustrative, not a reconstruction of river meanders.
function chlyaGround(area){
 const full=[[-300,-300],[300,-300],[300,300],[-300,300]];
 if(area==='chlya')return [[[[-300,-300],[300,-300],[300,90],[36,25],[18,26],[8,28],[-1,27],[-7,28],[-19,27],[-31,22],[-54,28],[-300,18]]]];
 if(area==='orel-chlya')return [[[[-14,-300],[300,-300],[300,9],[26,-4],[16,-3],[8,.3],[3,3.8],[-1,4.76],[-3,5.17],[-7,6],[-8.75,5.71],[-10,1.9],[-9,-5]]]];
 if(area==='kolchan')return [[full,[[-5,1.71],[-3.4,1.12],[-1.85,.94],[-.65,.53],[1.23,.41],[2.67,.66],[4.36,.41],[4.86,.94],[3.3,1.63],[2.32,2.4],[.57,2.73],[-.44,2.49],[-2.85,3.19],[-4.82,2.88]]]];
 return [[full]]
}
function millRunning(){
 return mode==='record'&&!pairYear&&selected?.id==='belaya-gora-ore-mill'&&opts.buildings&&
  !$('shoreBook').open&&buildings.some(b=>b.e===selected&&b.running&&b.cutaway)
}
function millFaces(b){
 const angle=b.turn||0;
 const a=Math.cos(angle),s=Math.sin(angle);
 b.batches??=new Map();
 if(!b.batches.has(b.bowls))b.batches.set(b.bowls,b.parts.filter(f=>!f.cover&&(!f.bowls||f.bowls===b.bowls)));
 return b.batches.get(b.bowls).map(f=>{
  if(!f.axis)return f;
  const [u,,v]=f.axis;
  return {...f,p:f.p.map(([x,y,z])=>[u+(x-u)*a-(z-v)*s,y,v+(x-u)*s+(z-v)*a])}
 })
}
const chlyaView=(()=>{
 const {routes,charts}=chlya,title='Чля и золотые прииски';
 const frames=[
  ['lake','Чля',0,[1118,1185,455],[1128,1222,116,43],'Под застройкой у северного берега озера читается «прист.». В 1971 году в Чле появилась лётная площадка. Её точное положение по этому фрагменту не определяется.','plane'],
  ['hill','Белая Гора',0,[1947,850,495],[2019,935,139,70],'Восточнее долины Колчанки подписана нежилая Белая Гора. Севернее видно урочище Сретенск. Привязка фабрики к слиянию ручьёв известна по рассказу о стройке, но её корпуса на этом листе не подписаны.','mill'],
  ['alex','Александровский',1,[1131,1386,429],[1189,1371,197,36],'На американской карте обозначены прииски Александровский и Сретенский. Ниже по долине расположен Павловский. По воспоминаниям, у Александровского было второе название — Колчан.','alexandrovsky'],
  ['tract','Колчан',0,[2022,460,439],[2060,498,127,45],'Вдоль реки на карте 1991 года читается «ур. Колчан». Сравните с названием Александровского прииска на более раннем листе. Место работы драги со временем менялось.','dredge'],
  ['orel','Орель-Чля · 1966',2,[2214,2862,366],[2199,2874,130,67],'У берега возле входа в протоку Лабинскую стоят якорь и сокращённые подписи. Без плана предприятия по ним нельзя выбрать здание консервного цеха.','channel'],
  ['shore','Орель-Чля · 1990',3,[1805,2770,394],[1766,2791,166,61],'Село находится у узкой протоки. При сопоставлении листов обратите внимание на разницу масштабов. Здесь здания показаны подробнее, чем на листе 1966 года.','shore'],
  ['works','Срубы · 1941',4,[1809,2878,688],[1814,2865,439,180],'В правой колонке заметки сообщается о готовых срубах завода и склада. 11 тысяч банок за смену — расчётная производительность строящегося предприятия.','frame'],
  ['food','Совхоз · 1942',5,[650,2667,890],[705,2689,344,77],'В отчёте А. Кабанова сказано, что за 1941 год совхоз продал 495 поросят. Ниже названы новые постройки. В соседних колонках описана работа других подразделений.','supply'],
  ['barns','Новые постройки',5,[667,3050,698],[681,3110,377,148],'Внизу колонки перечислены коптильный цех, четыре свинарника и ветлечебница. Их адреса в статье не приведены.','farm'],
  ['factory','Консервы · 1943',6,[327,952,864],[298,951,470,151],'В левой колонке сказано, что консервщики Орель-Чли вскоре приступят к выпуску в счёт третьего годового плана. Это свидетельство работы завода.','cans'],
  ['fishing','Путина · 1946',7,[437,364,960],[243,304,419,163],'Заметка «Коммунисты на путине» сообщает итог добычи рыбы к 15 июля. Статья опубликована 3 августа.','catch']
 ];
 const sheets=[
  ['n-54-089.gif','N-54-89 · 1991','Издание 1994 года · 1∶100 000'],
  ['ams-54-8.jpg','NN 54-8 · 1950','U.S. Army Map Service · 1∶250 000'],
  ['n-54-20.jpg','N-54-XX · 1966','Издание 1986 года · 1∶200 000'],
  ['n-54-088.gif','N-54-88 · 1990','Издание 1994 года · 1∶100 000'],
  ...[[1941,'109',1],[1942,'015',2],[1943,'182',3],[1946,'153',2]].map(([y,n,p])=>['mayak-'+y+'-'+n+'.jpg','«Красный маяк» · '+y+' · № '+Number(n),'Библиотека ТГУ · страница '+p])
 ];
 const frameFor=k=>frames.find(f=>f[0]===k)||frames[0],routeForMap=k=>chlya.keys.get(frameFor(k)[6]).route;
 function maps(k){
  coastBook.straitSheets(frameFor(k),frames,sheets,charts,routeForMap,{title,heading:'Четыре карты и четыре газетные полосы',data:chlya,viewer:chlyaView})
 }
 function machine(e,s,detail){
  const b=buildings.find(b=>b.e===e);
  if(!b)return;
  detail(e,s,'Заглянуть на фабрику','Компоновка цеха и скорость движения условны.');
  const roof=out.querySelector('[data-inside]'),panel=document.createElement('div');
  panel.className='millPanel';out.append(panel);
  const buttons=document.createElement('div');buttons.className='group';panel.append(buttons);
  const reset=()=>{
   panel.hidden=!b.cutaway;
   note.textContent=b.bowls===4?'Четыре чаши показаны для сравнения. Год их установки неизвестен. В 1932 году работала одна чаша.':'Два тяжёлых катка движутся по кругу и измельчают руду на дне чаши.';
   for(const el of buttons.children){const on=+el.dataset.count===b.bowls;el.classList.toggle('active',on);el.setAttribute('aria-pressed',String(on))}
   play.textContent=b.running?'Остановить бегуны':'Запустить бегуны';
   play.setAttribute('aria-pressed',String(!!b.running));dirty=true
  };
  for(const n of [1,4]){
   const el=btn(buttons,n===1?'1932 · одна чаша':'Позднее · четыре',()=>{b.bowls=n;reset()},'choice');
   el.dataset.count=n
  }
  const play=btn(panel,'Запустить бегуны',()=>{b.running=!b.running;reset()},'archAccess');
  const note=document.createElement('small');panel.append(note);
  roof.addEventListener('click',()=>{if(!b.cutaway)b.running=false;reset()});reset()
 }
 function controls(e,s,{visit,chart,detail}){
  const k=s.key;
  if(k==='mill')machine(e,s,detail);
  if(k==='classroom'||k==='school')detail(e,s,'Заглянуть в класс','Обстановка школьного класса условна.');
  if(k==='books')detail(e,s,'Открыть библиотеку','Планировка и мебель показаны условно.');
  if(k==='lesnaya')detail(e,s,'Открыть дом','Обе квартиры показаны условно. План дома переселенцев неизвестен.');
  if(k==='farm')chart('По воспоминаниям о совхозе · голов',[['Лошади',70],['Коровы',35],['Свиноматки',100]],100);
  if(k==='census')chart('Перепись 1926 года · 211 жителей',[['Мужчины',153],['Женщины',58]],153);
  if(k==='village')chart('Белая Гора · число жителей',[['1934 год',51],['1935 год',173]],173);
  if(k==='mine')add('<div class="magoGraph"><strong>910,577 кг золота</strong><br>Добыча за 1932–1941 годы по летописи. Оценка запасов в 1939 году приведена в той же записи отдельно.</div>');
  if(k==='hall')add('<figure class="chlyaPhoto"><img src="chlya-club.jpg" alt="Одноэтажный Дом культуры в Чле со стороны входа"><figcaption>Фото районного Дома культуры. Дата съёмки неизвестна.</figcaption></figure>');
  if(k==='road'){
   const years=[1967,1970,1976,1977,1979];group(years,years.indexOf(opts.year),i=>visit(k,years[i]));
   const h=['Летняя дорога от Чли до Многовершинного.','Начали строить дорогу от Маго до Чли.','Трасса прошла в четырёх километрах от Чли.','По позднейшей сводке, до Чли уже можно было проехать.','31 августа открыто рабочее движение до Многовершинного.'];
   if(years.includes(opts.year))add('<p class="tripIntro">'+h[years.indexOf(opts.year)]+'</p>')
  }
  if(['frame','cans'].includes(k))group(['1941 · Срубы','1943 · Выпуск'],k==='frame'?0:1,i=>visit(i?'cans':'frame'));
  if(['supply','catch','frame','cans'].includes(k))btn(out,'Прочитать заметку в газете',()=>maps(({supply:'food',catch:'fishing',frame:'works',cans:'factory'})[k]),'tripStart');
  if(['channel','shore','empty'].includes(k))btn(out,'Найти на карте',()=>maps(k==='empty'?'hill':k==='channel'?'orel':'shore'),'tripStart');
  if(k==='star')btn(out,'Где отливали буквы',()=>visit('metal'),'archAccess')
 }
 function more(e,s,{visit}){
  const k=s.key;
  const dest=({farm:'barns',cans:'factory',supply:'food',catch:'fishing',frame:'works',dredge:'tract',departure:'tract',shore:'shore'})[k]||s.route.map;
  if(!['channel','empty','shore','frame','supply','cans','catch'].includes(k))btn(out,k==='farm'?'Сверить со статьёй Кабанова':'Сверить с картой',()=>maps(dest),'archAccess');
  if(k==='school')btn(out,'Дальше · школа на Пионерской',()=>goPlace(byId.get('mnogovershinny-school-1973'),1973),'archAccess');
  if(k==='road')btn(out,'Открытие дороги в 1979 году',()=>goPlace(byId.get('locality-mnogovershinny-1024'),1979),'archAccess');
  if(k==='grid')btn(out,'Трасса линии в 1985 году',()=>goPlace(byId.get('grid-nikolaevsk-mnogovershinny-1985'),1985),'archAccess');
  const links={dredge:['Куда переехали жители','lesnaya'],departure:['На Лесную в Члю','lesnaya'],lesnaya:['Обратно на Колчан','departure'],metal:['К обелиску в Чле','star'],office:['Прежняя контора','alexandrovsky'],farm:['Отчёт за 1941 год','supply'],alexandrovsky:['Новая контора в Чле','office'],boarding:['Начальная школа в Чле','classroom'],classroom:['Интернат на Белой Горе','boarding'],mine:['Как измельчали руду','mill'],empty:['Вернуться к руднику','mine']};
  const item=links[k];if(item)btn(out,item[0],()=>visit(item[1]),'archAccess');
  if(['mill','prospect','alexandrovsky','mine'].includes(k))add('<small>В каталоге музея Розова есть карта Б. П. Блинова 1939 года. В эту сборку вошла ссылка на её описание. Положение построек по ней пока не проверено.</small>');
  if(['belaya-gora','kolchan'].includes(e.sheet))add('<small>Объекты собраны на условной схеме. Расстояния между ними не передают реальный масштаб.</small>')
 }
 function journal(row){
  add('<small>'+({111:'Запись объединяет разные годы. У школы, рудника и фабрики есть отдельные датировки.',1101:'В Чле стоит обелиск, в мастерских Колчана изготовили часть деталей.',1078:'Статья относится к системе снабжения приисков. В Чле подтверждено хозяйство, но не расположение каждого двора.'})[row.id]+'</small>')
 }
 function search(test){
  return routes.find((r,i)=>test([r.title,r.subtitle,['Чля село Резиденция Ан-2 аэроплощадка Лесная обелиск школа Пионерская совхоз Золотопродснаб Кабанов','Белая Гора Кличман Блинов бегуны фабрика рудник Понсен','Колчан Колчанка Александровский американка драга','Орель Чля Орель-Чля рыбозавод консервы консервный завод Орель-Члянская восьмилетка Красный маяк'][i]].join(' ')))
 }
 const plots={chlya:[[0,9,38,46,2300]],'belaya-gora':[[4,-1,22,18,1620]],kolchan:[[0,0,20,20,1290]],'orel-chlya':[[0,0,29,25,940]]};
 return settlementView(chlya,{title,mapLabel:'Карты и газетные полосы · 1941–1991',controls,more,search,journal,plots,maps,routeForMap})
})();
