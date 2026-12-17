'use strict';
// Local survey coordinates stay on their original sheets. A sketch is an
// illustration within the search area, never a new address or a GPS point.
const mago=(()=>{
 const G='gyrman',R='mago-reid',O='mago-pole',P='mago-port',sheets=new Set([G,R,O,P]);
 const get=id=>byId.get(id);
 const history=['История Маго и его микрорайонов','https://cmokhv.ru/municipalities/126/'];
 const forestry=['Архив Хабаровского края · «Дальлеспром», фонд 1124','https://centrhd.ru/afond/index.php?act=fund&fund=1137'];
 const charts=[outskirts.scan,['N-54-XXVII · 1977–1982','https://maps.vlasenko.net/smtm200/n-54-27.jpg'],['N-54-101 · 1991','https://satmaps.info/map.php?s=100k&map=n-54-101']];
 const cite=(year,n)=>['Летопись · '+year+' · № '+n,yearURL(year,n)];
 const added=[],journal=new Map(),stops=new Map(),keys=new Map();
 function addPlace(id,year,sheet,xy,radius,name,note,evidence=[],extra={}){
  const record='source-'+id;
  const e={id,record,sheet,year,last:year,xy,radius,mapSize:14,searchOnSelection:true,
   name,note,mapLabel:name,evidence:[history,...evidence],...extra};
  chronicle.years[year].push({id:record,text:note,placeLinks:[id],url:history[1],sourceLabel:history[0]});
  byId.set(id,e);survey.entries.push(e);added.push(e);return e
 }
 function update(id,note,attrs={}){
  const e=get(id);
  Object.assign(e,{note,evidence:[...e.evidence||[],history]},attrs);return e
 }
 const bank=get('gyrman-school-1950'),port=get('mago-port-1942'),school=get('mago-school3-1985');
 const early=addPlace('gyrman-1938',1938,G,[1,1],8,'Гырман · Переселение с Белой Горы',
  'В 1938 году в Гырман приехали семьи с Белой Горы. Сначала они поселились в оставшихся корейских фанзах. Весной распахали землю под овёс, картофель и овощи. Места первых дворов неизвестны.',[charts[0]],{keywords:'Гирман Гырман Girman переселенцы фанза корейцы Белая Гора'});
 update('priority-155-gyrman','В 1939 году в Гырмане начали создавать колхоз «Третья пятилетка». К концу года в селе жили 40 семей. Председатель Николай Григорьевич Галин привёз саженцы из Хабаровска. В числе культур названы груши и сливы.',{keywords:'сад Галин колхоз Третья пятилетка Гырман'});
 update(bank.id,'В 1950 году школу построили на берегу Гырманской протоки. Откройте «Где искать на карте», чтобы увидеть современную береговую линию. Точный участок на исторических картах различить нельзя.',
  {keywords:'Гырман Гирман Girman берег школа парта класс',last:1950,evidence:[...bank.evidence,...charts]});
 update('gyrman-medpost-1950','В год постройки школы в Гырмане открылся медпункт. Для него известно только село. Указание на берег протоки в летописи относится к школе.',{keywords:'Гырман Гирман фельдшер медпункт медицинский пункт'});
 update('chronicle-gyrman-farm-houses','В Гырмане для работников подсобного хозяйства строили дома на две квартиры. Рассказ о развитии хозяйства помещён под 1957 годом. Годы сдачи домов и их количество неизвестны. Садовая и Гаражная упомянуты в описании села без номеров домов.',{dateLabel:'Рассказ за 1957 год',keywords:'Гырман Гирман Садовая Гаражная подхоз рейд квартиры'});
 // The village history explicitly places the subsidiary farm in Gyrman.
 update('orgs-raft-farm','В 1957 году хозяйство в Гырмане стало подхозом Нижнеамурского рейда. У него было 83 головы крупного рогатого скота, 36 лошадей и 68 свиней. В 1972 году его снова упомянули в летописи. Точное расположение усадьбы неизвестно.',
  {sheet:G,xy:[.5,.4],radius:7,keywords:'Гырман подхоз подсобное хозяйство овес картофель 28 га сенокос'});
 update('mago-reid-school-1954','4 сентября 1954 года в доме на Рейдовой начали учиться 19 детей. Заведующей была Вера Фёдоровна Сидорова. Помещение для занятий не было приспособлено. Номер дома неизвестен.',{dateLabel:'4 сентября 1954',keywords:'Маго Рейд школа Рейдовая Сидорова 19 учеников'});
 const doc=addPlace('mago-doctorskaya-1955',1955,R,[0,0],10,'Маго · Школа у Докторской протоки',
  'К лету 1955 года на берегу Докторской протоки построили деревянную одноэтажную школу. Позднее появилась двухэтажная. Дата её постройки неизвестна. Для первой школы на схеме выбран ориентир у воды на листе Рейда.',[cite(1954,328)],{dateLabel:'К лету 1955 года',keywords:'Маго Рейд школа Докторская протока'});
 update('locality-mago-reid-344','Строительство рейда началось в 1954 году. В 1955-м организовали новое предприятие, в 1956-м оно приступило к работе. В описании названы 960 работников. Древесину для Японии сначала собирали в крупные связки, которые называли «сигарами».',
  {radius:12,keywords:'Маго лес сигара сигары лесосплав плот рейд сплотка',evidence:[history,forestry,cite(1969,465),cite(1989,669)]});
 const bundles={id:'mago-rafts-1956',sheet:R,year:1956,last:1966,record:344,xy:[.66,.59],radius:12,mapSize:26,searchOnSelection:true,
  name:'Маго · Лесные «сигары»',keywords:'рейд сплотка лес плоты связки сигары баржи',
  note:'Брёвна связывали в длинные плоты для морской буксировки. При шторме связки иногда разбивало. Этот способ на рейде использовали до перехода на баржи в 1967 году. Устройство плота и место на воде показаны условно.',evidence:[history,cite(1956,344)]};
 byId.set(bundles.id,bundles);survey.entries.push(bundles);added.push(bundles);
 const barge=addPlace('mago-barges-1967',1967,R,[0,0],12,'Маго · От связок леса к баржам',
  'В 1967 году рейд перестал отправлять лес в «сигарах». Во время шторма связки могло разбить. Для перевозки стали использовать специальные баржи. Их точная конструкция и место погрузки пока неизвестны.',[cite(1956,344)],{keywords:'Маго Рейд баржи морская сплотка сигары лес'});
 const office=addPlace('mago-office-1980',1980,R,[.66,.59],6,'Маго · Новоселье управления рейда',
  'В 1980 году управление Нижнеамурского рейда переехало. Сохранившееся описание не называет улицу. Год относится к новоселью. В 1989 году на базе рейда создали Нижнеамурское комплексное предприятие.',[forestry,cite(1989,669)],{keywords:'Рейд Маго лес управление контора'});
 const sum='По сводке за 1970 год в Маго и Лазареве вместе сдали 59 зданий на 390 квартир. В источнике нет разбивки по посёлкам. Отдельно упомянуты 96 строившихся объектов жилищно-гражданского назначения. Данные об их вводе нужно искать в других документах.';
 for(const id of ['locality-mago-port-479','locality-lazarev-479']){
  const e=get(id);Object.assign(e,{note:sum,noStructure:true,constructionEvent:false,last:1970,mapLabel:'Жилищное строительство · два посёлка',keywords:'жильё 59 зданий Маго Лазарев 390 квартир 228 благоустроенных'});
 }
 update('mago-studencheskaya-1972','На бывших овсяных полях между Гырманом и Рейдом в 1972 году начали строить жильё. В честь студенческого отряда первую улицу назвали Студенческой. Какой именно дом строили студенты, пока неизвестно. В общем виде отмечена современная улица.',
  {name:'Овсяное Поле · Студенческая улица',last:1972,keywords:'Маго Овсянка студенты стройотряд стройка'});
 update('mago-pole-library-1978','В 1978 году у жителей Овсяного Поля появилась библиотека. С 1979 года филиалом заведовала Рита Анатольевна Кини. В 2003-м библиотека переехала. Участок первой библиотеки пока неизвестен.',{keywords:'Маго Рита Кини библиотека'});
 update('mago-pole-club-1982','В 1982 году на Овсяном Поле открылся новый клуб. В 2007 году Дом культуры сменил помещение. По нынешнему адресу на Мира, 4 установить место клуба 1982 года нельзя.',{keywords:'Маго ДК Дом культуры Овсянка клуб'});
 update(school.id,'По летописи кирпичное здание на 320 мест сдали в 1985 году. В истории Маго открытие школы для детей отнесено к 1986 году. Сначала она носила № 3, позднее получила № 5. На карте использован современный контур корпуса на Мира, 2.',
  {keywords:'Маго Овсяное поле школа 3 5 Мира 2 1985 1986',evidence:[...school.evidence,charts[2]]});
 const opening='mago-classes-1986';
 chronicle.years[1986].push({id:opening,text:'По истории Маго, в 1986 году на Овсяном Поле учеников приняла школа № 3. Сдача здания отмечена в летописи за 1985 год.',url:history[1],placeLinks:[school.id],sourceLabel:history[0]});
 school.also=[...school.also||[],opening];
 const duplex=addPlace('mago-duplex-1987',1987,O,[-.9911,-1.548],null,'Овсяное Поле · Дом на две семьи',
  'Местная история относит сдачу первых благоустроенных деревянных домов на две квартиры к 1987 году. Улица не названа. Эти дома нельзя уверенно связать с работой студенческого отряда в 1972 году. Соседи называли части жилмассива «деревянной» и «каменной» Овсянкой.',[cite(1972,493)],
  {last:1991,landmarkBoundary:get('mago-pole-library-1978').landmarkBoundary,keywords:'Маго деревянная каменная Овсянка Овсяное поле две квартиры двухквартирный дом'});
 const piles=addPlace('mago-pier-1941',1941,P,[...port.xy],null,'Маго · Сваи на берегу протоки',
  'Алексей Осипович Романтеев вспоминал, как летом 1941 года на правом берегу Пальвинской протоки началось строительство порта для морских судов. Сваи забивали вручную. Паровая пилорама помогла заготовить доски для настила.',[cite(1942,208),charts[2]],{landmarkLine:port.landmarkLine,keywords:'Маго стройка причал порт Пальвинская протока Романтеев'});
 update(port.id,'Летопись датирует ввод морского порта 1942 годом. Ещё в 1920-е годы из Маго отправляли лес. Здесь показан этап строительства нового причала на острове. Берег менялся, в 1943 году землечерпалка углубила бухту и намыла грунт.',{evidence:[...port.evidence,history,cite(1924,32),cite(1943,227),charts[2]]});
 update('locality-mago-port-226','В 1943 году в порту заработала электростанция «Колхозница» мощностью 60 кВт. Появилась возможность механизировать часть работ. Для домов электричество стало доступно в конце 1946 года, когда в Маго уже привезли дизель на 300 кВт.',{evidence:[history,cite(1946,252)]});
 update('rural-mago-timber','В марте 1948 года на острове начал работать комбинат. Он выпускал бочковую тару для Нижнего Амура и Охотского побережья. В 1977 году комбинат объединили с портом. На схеме цех остаётся на прежней условной площадке.',{evidence:[...get('rural-mago-timber').evidence||[],history,cite(1948,262),cite(1977,555)]});
 update('locality-mago-port-262','На острове напротив комбината в 1948 году построили клуб и библиотеку. Это отдельная история от библиотеки Овсяного Поля, открывшейся через тридцать лет. Расположение на схеме передаёт только соседство.');
 update('locality-mago-port-306','В 1952 году из Тахты в Маго прибыл пароход с книгами для библиотеки. В том же рассказе говорится о новой пристани. Точное место причаливания не указано.',{last:1952});
 update('priority-555-mago','В 1977 году порт и лесотарный комбинат объединили в составе Магинского морского рыбного порта. Реконструкция лесотарного цеха позволяла выпускать до 400 тысяч бочкокомплектов. Был ли перестроен прежний корпус, пока неизвестно.',{last:1977,evidence:[history,cite(1948,262)]});
 update('locality-mago-port-480','В 1970 году порт обработал 212 тысяч тонн грузов. В описании упомянуты новые причалы и мощные краны. Марки «Форель» и «Ганс» названы в рассказе о механизации порта. Год установки каждого крана неизвестен.',{last:1970,evidence:[history,cite(1977,555)]});
 const peak=addPlace('mago-harbour-1982',1982,P,[...port.xy],9,'Маго · Грузооборот порта',
  'В истории Маго для 1982 года указана наибольшая за этот период переработка грузов, 239 тысяч тонн. После этого объём снизился. В числе причин названа меньшая отгрузка леса в Японию.',[cite(1970,480)],{noStructure:true,keywords:'Маго порт лес Япония статистика грузы 239 тысяч тонн'});
 events.push(...added);events.sort((a,b)=>a.year-b.year);
 // No individual structure can be inferred from these collective records.
 for(const id of ['locality-mago-port-252','chronicle-mago-timber-port-1928','chronicle-mago-power-line-1970','chronicle-mago-road-1975','mago-reid-energy-1956'])get(id).noStructure=true;
 const routes=[
  {id:'mago',title:'Гырман',sheet:G,year:1950,base:1939,center:[.4,2.4],angle:4,scale:.76,
   subtitle:'Школа у протоки и подхоз',lead:'Школу искали у воды. Для медпункта известен только Гырман. Выберите здание или откройте три карты, чтобы проследить, как менялся берег.',map:'gyrman',
   stops:[
    [early.id,'С Белой Горы в Гырман','families'],
    ['priority-155-gyrman','Колхоз «Третья пятилетка»','garden'],
    [bank.id,'Школа на берегу','school'],
    ['gyrman-medpost-1950','Медпункт','clinic'],
    ['orgs-raft-farm','Что сеяли на 28 гектарах','crops'],
    ['chronicle-gyrman-farm-houses','Дома работников подхоза','homes']
   ]},
  {id:'mago/reid',title:'Рейд',sheet:R,year:1967,base:1954,center:[-4.3,4.2],angle:0,scale:1.04,
   subtitle:'Школы и сплав леса',lead:'В 1954 году на Рейдовой учились 19 детей. Через год для них построили школу у протоки. На рейде вязали плоты и отправляли лес морем.',map:'reid',
   stops:[
    ['mago-reid-school-1954','Начальная школа на Рейдовой','reid-school'],
    [doc.id,'Новая школа у протоки','channel'],
    ['locality-mago-reid-344','Нижнеамурский рейд','yard'],
    [bundles.id,'Лесные «сигары»','raft'],
    [barge.id,'Перевозка леса на баржах','barge'],
    ['address-mago-reid-ul-lesnaya-8-1970','Лесная, 8 · по реестру','forest'],
    ['locality-mago-port-479','Жильё в Маго и Лазареве','housing'],
    [office.id,'Переезд управления','office']
   ]},
  {id:'mago/pole',title:'Овсяное Поле',sheet:O,year:1991,base:1972,center:[-2.6,-3.3],angle:3,scale:1.13,
   subtitle:'От стройотряда до нового жилмассива',lead:'На бывшем овсяном поле появилась Студенческая. Через тринадцать лет здесь сдали школу на 320 мест. Сравните застройку двух лет.',map:'pole',
   stops:[
    ['mago-studencheskaya-1972','Студенческая · начало стройки','street'],
    ['mago-pole-library-1978','Библиотека жилмассива','books'],
    ['mago-pole-club-1982','Новый клуб','club'],
    [school.id,'Школа № 3 · Мира, 2','mira'],
    [duplex.id,'Дом на две семьи','duplex'],
    ['address-mago-pole-ul-60-let-oktyabrya-4-1989','60 лет Октября, 4','october4'],
    ['address-mago-pole-ul-60-let-oktyabrya-3-1991','60 лет Октября, 3','october3']
   ]},
  {id:'mago/port',title:'Порт',sheet:P,year:1970,base:1941,center:[12.65,7.42],angle:10,scale:.86,
   subtitle:'Пальвинская протока',lead:'В 1941 году сваи забивали вручную. На месте стройки вырос морской порт. В 1948 году напротив лесотарного комбината открылись клуб и библиотека.',map:'port',
   stops:[
    [piles.id,'Сваи на острове','piles'],[port.id,'Ввод морского порта','pier'],
    ['locality-mago-port-226','Электростанция «Колхозница»','power'],
    ['rural-mago-timber','Бочковая тара для рыбаков','barrels'],
    ['locality-mago-port-262','Клуб и библиотека на острове','island'],
    ['locality-mago-port-306','Пароход с книгами','boat'],
    ['locality-mago-port-480','Причалы и краны','cranes'],
    ['priority-555-mago','Реконструкция цеха','workshop'],
    [peak.id,'Грузооборот порта','freight']
   ]}
 ];
 for(const route of routes){
  route.group='mago';
  route.stops=route.stops.map(([id,label,key],i)=>{
   const e=get(id),stop={id,route,key,label,year:e.year,i};
   stops.set(id,stop);keys.set(key,stop);villageGuide.stops.set(id,stop);
   return [id,label,e.year]
  });
  villageGuide.routes.push(route)
 }
 function bind(y,n,...ids){
  const row=chronicle.years[y].find(r=>r.id===n);
  row.placeLinks=[...new Set([...ids,...row.placeLinks||[]])];
  journal.set(n,row.placeLinks)
 }
 bind(1950,279,bank.id,'gyrman-medpost-1950');
 bind(1954,328,'mago-reid-school-1954',doc.id);
 bind(1956,344,'locality-mago-reid-344',bundles.id,'mago-reid-energy-1956');
 bind(1957,356,'orgs-raft-farm','chronicle-gyrman-farm-houses');
 bind(1970,479,'locality-mago-port-479','locality-lazarev-479');
 bind(1948,262,'rural-mago-timber','locality-mago-port-262');
 bind(1977,555,'priority-555-mago','mago-chilled-store');
 bind(1978,563,'mago-pole-library-1978','mago-pole-club-1982');
 function model(key,kind,x,z,w,d,bearing,angle=-26,short){
  const stop=keys.get(key),e=get(stop.id),label=short||stop.label;
  const ref={id:e.id,key:'village-'+kind,site:[w,d,bearing],angle,short:label,village:true};
  if(e.p){ref.known=true;ref.anchor=e.p[0]}
  else{
   e.sketch=[x,z];
   if(e.radius)e.radius=Math.max(e.radius,Math.ceil(Math.hypot(x-e.xy[0],z-e.xy[1])+Math.hypot(w,d)*.5))
  }
  e.mapLabel=label;villageGuide.models.set(e.id,ref)
 }
 model('families','homestead',-1.42,.51,1.08,.7,4,22,'Первые дворы');
 model('garden','orchard',-.4,-1.23,1.65,.96,2,-23,'«Третья пятилетка»');
 model('school','riverclass',.32,3.55,.87,.61,34,-26,'Школа у протоки');
 model('clinic','medicine',2.95,1.04,.79,.53,5,24,'Медпункт');
 model('crops','farm',-.6,-1.46,1.83,1.11,4,23,'Подхоз рейда');
 model('homes','duplex',2.75,.12,.92,.59,8,-30,'Дом работников');
 model('reid-school','earlyclass',1.8,-.4,.74,.46,-61,24,'Школа на Рейдовой');
 model('channel','oldschool',-5.67,5.88,.98,.53,22,-24,'Школа у протоки');
 model('yard','timber',-3.54,6.23,1.52,1.01,23,26,'Сплотка леса');
 model('raft','rafts',-9.14,2.9,1.79,.72,52,-23,'Лесные «сигары»');
 model('barge','woodbarge',-4.39,8.91,2.14,.56,47,23,'Лес на барже');
 model('forest','tiny',-2.67,-4.32,.68,.44,-62,21,'Лесная, 8');
 model('office','timberoffice',2.66,-1.37,1.1,.62,-61,28,'Управление рейда');
 model('street','student',1.03,-2.81,1.29,.87,-47,27,'Студенческая · стройка');
 model('books','reading',.18,-1.36,.74,.48,-46,24,'Библиотека');
 model('club','cultural',2.57,-1.63,1.61,.91,133,-25,'Клуб');
 model('mira','miraschool',0,0,2.38,1.65,-44.68,27,'Школа № 3 · Мира, 2');
 model('duplex','duplex',-.29,-4.49,.95,.6,-45,25,'Две квартиры');
 model('october4','flats',-5.08,-3.04,1.36,.69,45,29,'60 лет Октября, 4');
 model('october3','flats',-7.68,-4.14,1.36,.69,-135,-28,'60 лет Октября, 3');
 model('piles','piles',12.23,6.37,1.96,.79,34,25,'Установка свай');
 model('pier','wharf',12.23,6.37,1.96,.79,34,25,'Морской порт');
 model('power','electro',11.35,7.36,1.1,.69,34,-27,'«Колхозница»');
 model('barrels','cooperage',13.37,8.76,1.55,1.02,34,-27,'Лесотарный комбинат');
 model('island','villagehall',12.24,10.03,1.14,.6,214,24,'Клуб и библиотека');
 model('boat','landing',9.4,4.52,1.47,.82,35,-24,'Пристань');
 model('cranes','magoCrane',15.14,8.39,1.58,.85,35,27,'Грузовой причал');
 model('workshop','cooperage',13.37,8.76,1.55,1.02,34,-27,'Лесотарный цех');
 // Keep other undated sites clear of the port models and off the water.
 for(const [id,x,z] of [['locality-mago-port-32',6.73,2.9],['mago-krasny-orlik-1932',5,4.44],['palva-amurets-1934',3.3,4],['mago-chkalov-kolkhoz-1941',7,5.09],['locality-mago-port-287',14.15,10.19],['locality-mago-port-391',13.3,11.67],['archive-mago-trade',15.5,10.23],['archive-mago-construction',14.89,11.8],['locality-mago-port-1103',11.31,9.24],['priority-505-mago',16.43,11.4],['locality-mago-port-541',16.94,12.41],['locality-mago-port-553',14.85,13.07],['mago-chilled-store',16.71,10.19],['priority-620-mago',15.92,12.41]]){
  const e=get(id);e.sketch=[x,z];
  e.radius=Math.max(e.radius||1,Math.ceil(Math.hypot(x-e.xy[0],z-e.xy[1])+.7))
 }
 return {routes,stops,keys,charts,history,journal,sheets,added,opening}
})();
