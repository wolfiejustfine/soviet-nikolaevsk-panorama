'use strict';
// This supplement is shared by the panorama and the classic atlas.
// xy is a search anchor. Only sketch controls the position of an illustration.
const krasnoe = (()=>{
 const index=new Map([...survey.entries,...batch.entries].filter(e=>e.sheet==='red').map(e=>[e.id,e]));
 const get=id=>index.get(id);
 const source=(y,id,label)=>[label||('Летопись · '+y+' · № '+id),'https://wolfiejustfine.github.io/nikolaevsk-sovet/'+y+'.html#e'+id];
 const paper48=['«Красный маяк» · 1948, № 255, с. 2, п. 33','https://sun.tsu.ru/mminfo/2021/000471289/1948/1948_255.pdf#page=2'];
 const paper49=['«Красный маяк» · 4 марта 1949, № 43, с. 3','https://sun.tsu.ru/mminfo/2021/000471289/1949/1949_043.pdf#page=3'];
 const memoir=['Александр Терзиев · воспоминания камнереза','https://skurlov.blogspot.com/2011/09/blog-post_9957.html?m=0'];
 const village=['Совет муниципальных образований края · история Красного','https://cmokhv.ru/municipalities/130/'];
 const museum=['Музей имени В. Е. Розова · Сурен Дарбинян','https://nik-mkm.ru/publications/public.php?id=73'];
 const millRef=source(1958,367),gemRef=source(1986,643);
 const stop=['Остановка «Лесозавод» · современный ориентир','https://yandex.com/maps/143357/krasnoye/stops/4651770463/'];
 const oldMill=get('red-sawmill-medpoint-1958'),camp=get('red-samotsvety-base');
 function register(id,anchor,name,year,record,note,evidence,extra={}){
  const row={id,sheet:'red',name,year,record,note,evidence,xy:[...anchor.xy],radius:anchor.radius,
   mapSize:anchor.mapSize,searchOnSelection:true,...extra};
  batch.entries.push(row);index.set(id,row);return row
 }
 function story(year,id,text,[sourceLabel,url],placeLinks){
  chronicle.years[year].push({id,text,url,sourceLabel,placeLinks})
 }
 function addEvidence(id,...rows){
  const item=get(id),seen=new Set();
  item.evidence=[...rows,...item.evidence||[]].filter(([,url])=>!seen.has(url)&&seen.add(url))
 }
 const plant=register('red-sawmill',oldMill,'Красносельский лесозавод',1948,'red-mill-1948',
  'В декабре 1948 года «Красный маяк» назвал Петра Колмагорова рабочим лесозавода села Красного. В марте 1949-го газета показала за работой рамщика Михаила Панова. Завод поставлял пиломатериалы рыбным предприятиям Нижнего Амура. Год основания неизвестен.',
  [paper48,paper49,source(1953,314),millRef,stop],{dateLabel:'1948 · 1949 · 1953 · 1958',also:['red-mill-1949'],keywords:'Красное лесозавод лесопильный завод древесина'});
 story(1948,plant.record,'В списке кандидатов в народные заседатели упомянут рабочий лесозавода села Красного Пётр Колмагоров.',paper48,[plant.id]);
 story(1949,'red-mill-1949','Красносельский лесозавод снабжал пиломатериалами рыбные предприятия Нижнего Амура. На газетном снимке — рамщик Михаил Панов.',paper49,[plant.id]);
 const millSites=[
  ['saw','Пилорама','Летопись упоминает пилораму при описании района остановки «Лесозавод». В 1949 году газета уже писала о работе рамщика. Как была устроена пилорама и в каком корпусе стояла рама, неизвестно.'],
  ['barracks','Бараки у лесозавода','У лесозавода в 1958 году описан посёлок из бараков. Здесь же находились детсад, медпункт и магазин. Число бараков и план посёлка неизвестны.'],
  ['nursery','Детский сад у лесозавода','В 1958 году детский сад упомянут рядом с бараками. В перечне 1953 года у сельсовета два ясли-сада, но их адреса не названы. Какой из них находился у завода, неизвестно.'],
  ['store','Магазин у лесозавода','В описании посёлка за 1958 год назван магазин. Адрес, ассортимент и торговая организация не указаны. Ориентиром служит район остановки «Лесозавод».']
 ];
 for(const [suffix,label,note] of millSites)register('red-mill-'+suffix,oldMill,'Красное · '+label,1958,367,note,
  [millRef,stop,...(suffix==='saw'?[paper49]:suffix==='nursery'?[source(1953,315),village]:[])],{keywords:'Красное лесозавод '+label});
 const depot=get('red-oil-depot');
 Object.assign(depot,{last:1948,attestedYears:[1930,1948],also:['red-depot-1948'],
  note:'В 1930 году в Красном организовали нефтебазу. В декабре 1948-го «Красный маяк» упомянул её рабочего Николая Конюхова. Ориентиром служит современная остановка «Нефтебаза». Расположение резервуаров неизвестно.'});
 const depotRef=['«Красный маяк» · 1948, № 255, с. 2, п. 32',paper48[1]];
 addEvidence(depot.id,depotRef,source(1930,83));
 story(1948,'red-depot-1948','В декабре газета упоминает рабочего нефтебазы села Красного Николая Конюхова.',depotRef,[depot.id]);
 addEvidence('red-library-sawmill',village);
 get('red-library-sawmill').note='В июле 1953 года библиотеке отвели комнату площадью 20 м² в красном уголке лесозавода. Модель условно обозначает помещение. Данных об отдельном здании нет. В 1959 году библиотека переехала в новый сельский клуб.';
 get('red-library-sawmill').relatedPlaces=[['1959 · Библиотека при клубе','locality-red-377'],['1979 · Советская, 45','red-library-1979']];
 addEvidence('red-boarding',village,source(1967,452));
 get('red-boarding').note='Интернат при школе упоминается в 1950 и 1953 годах. В 1963-м он мог принять 100 детей. В 1967-м в воспоминаниях о переезде школы снова названы его воспитанники. Здание на фотографии не удалось привязать к конкретному году и участку.';
 const post=get('red-feldsher-1953');
 Object.assign(post,{year:1948,recordYear:1953,dateLabel:'1948 · 1953',also:['red-medical-1948'],
  note:'По истории поселения с 1948 года у сельсовета был фельдшерский пункт. Он есть и в перечне 1953 года. Связь с медпунктом у лесозавода в 1958 году и с современным адресом на Хохлова, 2А не установлена.'});
 addEvidence(post.id,village,source(1953,315));
 story(1948,'red-medical-1948','С 1948 года в ведении Красносельского сельсовета состоял фельдшерский пункт.',village,[post.id]);
 oldMill.relatedPlaces=[['Фельдшерский пункт сельсовета',post.id]];
 post.relatedPlaces=[['Медпункт у лесозавода · 1958',oldMill.id]];
 const workshop=get('red-samotsvety-buildings');
 // Keep the published link to the former combined pin.
 Object.assign(workshop,{name:'Самоцветы · Камнерезный цех',year:1983,record:'red-lapidary-1983',also:[643],
  dateLabel:'1983 · 1986',keywords:'Красное камень Далькварцсамоцветы резьба Терзиев',
  note:'Александр Терзиев вспоминал, что в 1983 году приехал в цех «Далькварцсамоцветов» в Красном. Здесь делали вазы, шкатулки и мозаики. Цех упомянут и в описании микрорайона за 1986 год. Дата открытия неизвестна. В записи № 607 названа Каменка. Связь двух производств не установлена.'});
 addEvidence(workshop.id,memoir,gemRef,source(1983,607,'Каменка · отдельная запись № 607'));
 story(1983,workshop.record,'Александр Терзиев приехал в Красное работать в камнерезном цехе экспедиции «Далькварцсамоцветы».',memoir,[workshop.id]);
 const gemSites=[
  ['garage','Гараж экспедиции','Капитальный гараж «Далькварцсамоцветов» перечислен среди построек микрорайона в 1986 году. Гаражное хозяйство Нижнеамурской экспедиции в центре Красного описано отдельно.',[['Гараж Нижнеамурской экспедиции','red-expedition-motor-pool']]],
  ['stores','Склады','В записи 1986 года склады упомянуты рядом с гаражом и жильём. Число корпусов, их назначение и план двора неизвестны.',[]],
  ['dorm','Общежитие','В описании «Самоцветов» за 1986 год упоминается общежитие экспедиции. В том же году в Красном выделили землю под общежитие на 57 мест. Установить, связаны ли эти два сообщения, пока не удалось.',[['Участок на 57 мест · Красное','locality-red-642']]],
  ['pool','Бассейн с сауной','В описании «Самоцветов» есть бассейн с сауной и спортивными снарядами. В 1988 году в Красном построили водно-оздоровительный комплекс. Адресов в записях нет, поэтому пока неизвестно, идёт ли речь об одном здании.',[['Комплекс в Красном · 1988','locality-red-656']]]
 ];
 for(const [suffix,label,note,relatedPlaces] of gemSites){
  const extra=suffix==='pool'?[source(1967,454),source(1988,656)]:suffix==='dorm'?[source(1986,642)]:[];
  register('red-samotsvety-'+suffix,camp,'Самоцветы · '+label,1986,643,note,[gemRef,...extra,museum],
   {relatedPlaces,keywords:'Красное Самоцветы Далькварцсамоцветы '+label})
 }
 get('locality-red-656').relatedPlaces=[['Бассейн в Самоцветах','red-samotsvety-pool']];
 const allotment=get('locality-red-642');
 allotment.relatedPlaces=[['Общежитие экспедиции','red-samotsvety-dorm']];
 allotment.note='В 1986 году в Красном выделили землю под общежитие на 57 мест. В записи № 643 сообщается о сдаче общежития в самом селе. Номер участка и вместимость сданного здания не указаны. Совпадение этих объектов пока не подтверждено.';
 addEvidence(allotment.id,source(1986,642),gemRef);
 addEvidence(camp.id,museum,source(1979,566),['История Корфовского · другая датировка','https://korfovskiy.1c-umi.ru/biblioteka/istoriya_posyolka_korfovskij/']);
 camp.note='Летопись и музей имени В. Е. Розова относят создание экспедиции под руководством Сурена Дарбиняна к 1979 году. История Корфовского называет 1981-й. Центральная база находилась на востоке Красного. Точные границы территории неизвестны.';
 const overview=get('locality-red-454');
 Object.assign(overview,{xy:[...camp.xy],radius:camp.radius,mapSize:camp.mapSize,name:'Самоцветы · Обзор строительства',dateLabel:'Запись под 1967 годом',
  note:'В этом рассказе собраны события разных лет. Музей датирует создание экспедиции 1979 годом. Описание посёлка повторяется в записи 1986 года. По году записи нельзя определить даты постройки отдельных зданий.'});
 addEvidence(overview.id,source(1967,454),museum,gemRef);
 for(const id of ['locality-red-454',camp.id,'locality-red-642','locality-red-510','locality-red-557','locality-red-683','locality-red-98'])get(id).noStructure=true;
 // A shared site can have several records. Use the record's own date when
 // opening the local journal and offer every associated stop, in route order.
 const routes=[
  {id:'krasnoe',title:'Красное',subtitle:'Школа и лесозавод',year:1958,center:[20.85,25.85],stops:[
   ['red-school-1941','Школа на берегу Амура',1941],['red-sawmill','Лесозавод',1948],
   ['red-boarding','Пришкольный интернат',1950],['red-library-sawmill','Библиотека при заводе',1953],
   ['red-mill-saw','Пилорама',1958],['red-mill-barracks','Барачный посёлок',1958],
   ['red-mill-nursery','Детский сад',1958],['red-sawmill-medpoint-1958','Медпункт',1958],['red-mill-store','Магазин',1958],
   ['red-school-patkha-1967','Школа у Нижней Патхи',1967]
  ]},
  {id:'samotsvety',title:'Самоцветы',subtitle:'Посёлок геологов',year:1986,center:[42.2,32.45],stops:[
   [camp.id,'База экспедиции',1979],[workshop.id,'Камнерезный цех',1983],
   ['red-samotsvety-museum','Контора и музей',1986],['red-samotsvety-canteen','Столовая',1986],
   ['red-samotsvety-dorm','Общежитие',1986],['red-samotsvety-pool','Бассейн с сауной',1986],
   ['red-samotsvety-garage','Гараж',1986],['red-samotsvety-stores','Склады',1986],
   ['red-samotsvety-heating','Котельная',1986],['red-patkha-crossing','Мост через Нижнюю Патху',1986]
  ]}
 ];
 const stops=new Map();
 for(const route of routes)route.stops.forEach(([id,label,year],i)=>{
  const e=get(id);
  e.keywords=[e.keywords||'','Красное',route.title,label].join(' ');
  stops.set(id,{route,label,year,i});
  const links=e.relatedPlaces??(e.relatedPlace?[e.relatedPlace]:[]);
  if(['red-school-1941','red-boarding','red-school-patkha-1967'].includes(id)){
   const school=[['1918 · Первая школа','locality-red-1'],['1924 · Школа при гарнизоне','red-garrison-school'],['1941 · Берег Амура','red-school-1941'],['1950 · Интернат','red-boarding'],['1967 · Нижняя Патха','red-school-patkha-1967']];
   e.schoolLinks=school.filter(([,key])=>key!==id);
   links.push(...e.schoolLinks);
  }
  for(const n of [i-1,i+1]){
   const next=route.stops[n];
   if(next&&!links.some(pair=>pair[1]===next[0]))links.push([next[2]+' · '+next[1],next[0]])
  }
  e.relatedPlaces=links
 });
 const many=new Map();
 for(const [y,id] of [[1953,314],[1953,315],[1958,367],[1967,452],[1986,643]]){
  const row=chronicle.years[y].find(r=>r.id===id);
  const ids=[...index.values()].filter(e=>e.record===id||e.also?.includes(id)).map(e=>e.id);
  if(id===314||id===367)ids.unshift(plant.id);
  if(id===643)ids.push(allotment.id);
  if(id===315)ids.push('red-library-sawmill');
  row.placeLinks=[...new Set([...ids,...row.placeLinks||[]])].sort((a,b)=>(stops.get(a)?.i??100)-(stops.get(b)?.i??100));
  many.set(id,row.placeLinks)
 }
 // Schematic layout in 27 m units. Keep the survey anchors and radii intact.
 const models=new Map();
 function model(id,kind,x,z,w,d,bearing,angle=-26){
  const e=get(id),label=stops.get(id).label;
  e.sketch=[x,z];e.mapLabel=label;
  models.set(id,{id,key:'village-'+kind,site:[w,d,bearing],angle,short:label,village:true})
 }
 model('red-school-1941','oldschool',17.42,22.26,.94,.52,68,31);
 model('red-sawmill','mill',19.12,25.52,1.52,.88,-8);
 model('red-library-sawmill','reading',20.91,24.94,.76,.44,48,25);
 model('red-mill-saw','frame',18.54,27.38,1.26,.76,-7);
 model('red-mill-barracks','barracks',20.32,27.49,1.45,1.04,-7,31);
 model('red-mill-nursery','nursery',21.94,27.83,1.04,.82,-10);
 model('red-sawmill-medpoint-1958','medicine',22.68,26.8,.74,.5,52);
 model('red-mill-store','store',24.24,26.43,.78,.49,48);
 model('red-school-patkha-1967','school',9.28,6.65,1.25,.58,14,30);
 model('red-samotsvety-buildings','gems',42.02,26.52,1.19,.67,-5);
 model('red-samotsvety-museum','office',41.89,32.66,1.26,.67,17);
 model('red-samotsvety-canteen','canteen',40.25,32.14,1.08,.59,17,26);
 model('red-samotsvety-dorm','dorm',39.32,33.48,1.18,.54,17);
 model('red-samotsvety-pool','pool',41.01,33.87,1.24,.81,16);
 model('red-samotsvety-garage','garage',43.73,26.27,1.46,.74,3,23);
 model('red-samotsvety-stores','stores',45.8,26.46,1.58,.9,6);
 model('red-samotsvety-heating','heat',39.9,28.27,1.17,.71,6);
 model('red-patkha-crossing','bridge',6.73,7.89,1.36,.45,32,-31);
 return {routes,stops,many,models}
})();
