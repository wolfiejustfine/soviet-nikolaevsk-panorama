'use strict';
// A year's evidence can be a report, a plan or the dates of a file.
// Only the two reports on the Puír raft share a comparison point.
const limanSources={
 archives:['Государственный архив Хабаровского края · рыбная промышленность','https://guides.rusarchives.ru/terms/74/11960/rybnaya'],
 topo:['Генштаб · N-54-XXVIII, 1986, 1∶200 000 · скан карты','https://maps.vlasenko.net/smtm200/n-54-28.jpg'],
 cape:['Тнейвах на листе N-54-115 · местность на 1991 год','https://satmaps.info/map.php?s=100k&map=n-54-115'],
 pilot:['Лоция · мысы Оремиф, Чадбах и Пуир, издание 1999 года','https://parusa.narod.ru/bib/books/fareast/1402.htm'],
 repair:mayak(1940,175,4,'31 июля'),arrival:mayak(1948,170,1,'27 августа'),
 salt:mayak(1942,77,1,'1 апреля'),vats:mayak(1944,157,2,'9 августа'),
 plan:mayak(1941,109,1,'11 мая'),cargo:mayak(1940,207,1,'6 сентября'),
 raft:mayak(1944,180,3,'10 сентября'),store:mayak(1944,195,3,'1 октября'),
 cooper:mayak(1945,201,1,'12 октября'),timber:mayak(1949,18,2,'28 января'),
 process:mayak(1948,198,1,'5 октября'),ice:mayak(1949,12,2,'18 января'),
 base:mayak(1941,73,2,'28 марта'),report:mayak(1948,205,1,'15 октября'),
 training:mayak(1941,113,4,'16 мая'),
 files:['Список организаций · Оремифская школа ФЗУ, опись № 27','https://wolfiejustfine.github.io/nikolaevsk-sovet/orgs.html']
};
function addLiman(add,entry){
 const s=limanSources,p='puir',t='tneyvakh',o='oremif';
 const p48='puir-keta-1948',p40='puir-raft-1940';
 const unloading='24 и 25 августа 1948 года рыбаки государственного лова сдали на приёмный плот Пуира первые 149 центнеров осенней кеты. Это 14,9 тонны за два дня.';
 const repair='В июле 1940 года на плоту предстояло перестелить пол и заменить 36 ряжей. Установили только четыре. Плот ещё не был готов к приёмке рыбы.';
 const landing=add(p,{key:'puirob',id:p40,short:'Приёмный плот',title:'Приёмный плот Пуира',place:'Пуир · 1940 и 1948',year:1940,point:[7.02,-4.55],site:[2.38,1.58,-146.31],angle:19,pitch:34,
  legend:'Первые поставки осенней кеты',metric:'149 ц',source:s.repair,initial:['Замена ряжей на плоту','4 из 36'],
  snapshots:true,stages:[[1940,'Ремонт'],[1948,'Приём кеты',p48]],stageSources:[s.repair,s.arrival],also:[p48],
  text:repair+' '+unloading,
  basis:'Ряж — деревянный сруб. На первой схеме видны четыре новые опоры. Один ориентир объединяет две газетные заметки. Был ли это всё тот же плот, неизвестно.'},{note:repair,dateLabel:'31 июля 1940 · ремонт'});
 entry({...landing,id:p48,title:'Приём осенней кеты',year:1948,text:unloading,source:s.arrival},p,{dateLabel:'24–25 августа 1948 · приём кеты'});
 extendRecord(p40,{},s.arrival,s.topo);extendRecord(p48,{},s.repair,s.topo);
 extendRecord('puir-fishworks-plan-1941',{attestedYears:[1941,1944],last:1944,dateLabel:'1941 и 1944 · планы',mapLabel:'Планы рыбозавода'});
 add(p,{key:'puirsalt',id:'puir-salt-1942',short:'Засолка',title:'Засольный цех Пуира',place:'Пуир · 1942 и 1944',year:1942,point:[7.19,-.47],site:[1.58,1.03,34],angle:21,pitch:35,
  legend:'Подготовка цеха и чаны с рыбой',metric:'1942 / 1944',source:s.salt,
  text:'Весной 1942 года засольный мастер Жеребятьев готовил к путине свой цех и помогал соседям. В августе 1944 года в газете упомянуты чаны с солёной рыбой на Пуире.',
  basis:'Показана схема засолки. Форма чанов и здание условны. Дата, когда цех заработал, неизвестна.'},{last:1944,attestedYears:[1942,1944]});
 extendRecord('puir-salt-1942',{},s.vats,s.topo);
 add(p,{key:'puirschool',id:'puir-school-1948',short:'Семилетка',title:'Пуирская семилетняя школа',place:'Пуир · август 1948',year:1948,point:[-2.34,1.92],site:[1.73,1.39,-49],angle:24,pitch:28,
  legend:'Школа, пристройка и огород',metric:'1948',source:s.arrival,
  text:'Перед началом учебного года школу ремонтировали родители. Директор Т. Осипова рассказала о пристройке, трёх отремонтированных печах и картофеле на школьном участке. Из колхоза «Коммунар» сюда ходили 20 учеников.',
  basis:'Двадцать человек — только дети из одного колхоза. Адреса и плана в заметке нет. Грядки обозначают школьный участок.'});
 add(p,{key:'puirbooks',id:'priority-337-puir',short:'Библиотека',title:'Библиотека рыбозавода',place:'Пуир · 1955',year:1955,point:[1.05,1.12],site:[1.1,.83,43],angle:15,pitch:31,
  legend:'Читальный зал в разрезе',metric:'1955',source:yardYear(1955,337),
  text:'В 1955 году при рыбозаводе Пуир создали библиотеку. Та же запись называет ещё две новые библиотеки в районе, на лесоучастке Виданово и в торговом порту Лазарева.',
  basis:'Книги и столы показаны условно. Клуб на Красноармейской, 11 построен в 1960 году. Где хранились книги в 1955-м, пока неизвестно.'});
 add(p,{key:'puirnew',id:'puir-interkolkhoz-fish-1989',short:'Межколхозный завод',title:'Межколхозный рыбозавод',place:'Пуир · 1989',year:1989,point:[3.2,-5.17],site:[2.11,1.24,34],angle:28,pitch:25,
  legend:'Новое предприятие в Пуире',metric:'1989',source:yardYear(1989,672),
  text:'Летопись сообщает о создании в 1989 году межколхозного рыбозавода. У более раннего завода своя история. 13 января 1956 года приказом № 16 его включили в «Озерпах». В 1970 году Пуир назван в составе Нижнеамурского рыбокомбината.',
  basis:'Год относится к созданию предприятия. Для него выбран условный корпус. Перешли ли заводу в 1989 году старые здания, установить не удалось.'},{last:1989,dateLabel:'1989 · создание предприятия'});
 extendRecord('puir-interkolkhoz-fish-1989',{},s.archives,coastSources.archive,yardYear(1970,1082));
 // A shared entry should offer both settlements rather than silently
 // jumping to the 1941 plan or a different year's cargo barge.
 const shared=yardYear(1950,272);
 const plantP='puir-factory-1950',plantT='tneyvakh-factory-1950';
 add(p,{key:'pplant',id:plantP,short:'Рыбозавод Пуир',title:'Рыбозавод Пуир',place:'Пуир · 1950, 1956 и 1970',year:1950,point:[3.2,-5.17],site:[2.11,1.24,34],angle:19,pitch:29,
  legend:'Завод у мыса Пуир',metric:'1950',source:shared,
  text:'В 1950 году рыбозаводы Пуир и Тнейвах отметили за высокие показатели вылова. 13 января 1956 года завод Пуир включили в состав «Озерпаха». В 1970-м он вошёл в Нижнеамурский рыбокомбинат.',
  basis:'Карты позволяют выбрать берег у мыса. Расстановка цехов условна. Для сравнения с предприятием 1989 года взят тот же участок. Преемственность корпусов неизвестна.'},{name:'Пуир · рыбозавод у мыса',record:272,attestedYears:[1950,1956,1970],last:1970});
 add(t,{key:'tplant',id:plantT,short:'Рыбозавод Тнейвах',title:'Рыбозавод Тнейвах',place:'Тнейвах · 1950 и 1970',year:1950,point:[3.8,-1.47],site:[2.08,1.15,-29],angle:24,pitch:31,
  legend:'Завод у мыса Чадбах',metric:'1950',source:shared,
  text:'В 1950 году Тнейвах назван среди трёх рыбозаводов с лучшими показателями по вылову. В 1970-м вместе с Пуиром завод вошёл в Нижнеамурский рыбокомбинат. Центральная база находилась в Чныррахе.',
  basis:'Положение подтверждено до посёлка. Крытые цеха с настилом для бочек показаны условно. Даты относятся к предприятию. Годы строительства корпусов неизвестны.'},{name:'Тнейвах · рыбозавод у мыса Чадбах',record:272,attestedYears:[1950,1970],last:1970});
 for(const id of [plantP,plantT])extendRecord(id,{},s.archives,s.topo,coastSources.archive,yardYear(1970,1082));
 for(const [year,id] of [[1950,272],[1970,1082]]){
  const row=chronicle.years[year].find(item=>item.id===id);
  Object.assign(row,{choosePlant:true,placeLinks:[plantP,plantT]})
 }

 chronicle.years[1956].push({id:'puir-merger-1956',placeLinks:[plantP],text:'13 января по приказу Минрыбпрома СССР № 16 рыбозавод Пуир вошёл в состав рыбокомбината «Озерпах».',sourceLabel:s.archives[0],url:s.archives[1]});


 add(t,{key:'tnbarge',id:'tneyvakh-fishworks-1940',short:'Баржа № 137',title:'Баржа № 137 у плота',place:'Тнейвах · сентябрь 1940',year:1940,point:[4.52,1.31],site:[1.97,2.1,-23],angle:22,pitch:32,
  legend:'Баржа ждёт готовую тару',metric:'№ 137',source:s.cargo,
  text:'За рыбой в Тнейвах направили две баржи. Одну загрузили, а № 137 задержалась. К погрузке не успели отремонтировать бочки. В том же году завод выделился из комбината «Озерпах».',
  basis:'Показана одна из двух барж. Её обводы и размеры неизвестны. В сентябре 1944 года газета также описала приём рыбы от колхозников на плоту.'},{last:1940,dateLabel:'Сентябрь 1940 · приём и вывоз'});
 extendRecord('tneyvakh-fishworks-1940',{note:'Из двух барж, направленных за рыбой в Тнейвах, одну загрузили. Баржа № 137 задержалась из-за ремонта бочек. Ещё в одном сентябрьском сообщении завод принял улов от колхозников, которые пытались сдать рыбу в Нижнем Пронге и Озерпахе.'},s.archives,s.raft,s.cape);
 extendRecord('tneyvakh-freezing-1943',{last:1943,dateLabel:'1943 · заморозка рыбы'});
 add(t,{key:'tnshop',id:'tneyvakh-shop-1944',short:'Рыбкооп',title:'Магазин рыбкоопа',place:'Тнейвах · 1944',year:1944,point:[.6,.03],site:[1.19,.88,-34],angle:21,pitch:24,
  legend:'Торговля в рыбацком посёлке',metric:'1944',source:s.store,
  text:'В октябре 1944 года газета упомянула магазин рыбкоопа в Тнейвахе. В тот же сезон рыбаки из колхозов сдавали улов на заводской плот.',
  basis:'Магазин с крыльцом и витринами дан как пример сельской лавки. Где стоял магазин и сколько лет работал, установить не удалось.'});
 extendRecord('tneyvakh-shop-1944',{},s.raft);
 add(t,{key:'tnstaves',id:'tneyvakh-cooper-1945',short:'Бондарный цех',title:'Как делали бочки',place:'Тнейвах · 1945, 1948 и 1949',year:1945,point:[-3.1,2.57],site:[1.61,1.18,-34],angle:16,pitch:33,
  legend:'От клёпки до готовой бочки',metric:'1945',source:s.cooper,
  text:'В 1945 году бондари готовили тару с весны. В январе 1949-го газета подвела итоги работы за декабрь. На лесоучастке заготавливали клёпку — дощечки для бочек. Тару собирали в бондарном цехе.',
  basis:'В разрезе показаны дощечки, сборка бочки и готовая тара. Где именно находился лесоучасток, источник не сообщает.'},{last:1949,attestedYears:[1945,1948,1949]});
 extendRecord('tneyvakh-cooper-1945',{},s.timber);
 add(t,{key:'tnflow',id:'tneyvakh-packing-1948',short:'Путь рыбы',title:'От чана до судна',place:'Тнейвах · 5 октября 1948',year:1948,point:[3.91,1.36],site:[3.43,2.04,-26],angle:11,pitch:37,
  legend:'Сортировка и отгрузка на плоту',metric:'1948',source:s.process,
  text:'К началу октября из Тнейваха отправили 12 500 центнеров продукции. Вечером к обработчикам на плоту присоединялись рабочие мастерской. На отгрузку вышли и служащие заводской конторы.',
  basis:'Последовательность операций описана в репортаже. Их расположение, тип судна и тара условны. Объём партии газета измеряет вагонами. Подтверждения железнодорожной ветки у завода нет.'});
 add(t,{key:'tnworks',id:'tneyvakh-mechanics-1948',short:'Мастерская',title:'Механическая мастерская',place:'Тнейвах · октябрь 1948',year:1948,point:[3.46,-1.47],site:[1.48,1.13,-26],angle:22,pitch:31,
  legend:'Мастерская при рыбозаводе',metric:'1948',source:s.process,
  text:'В репортаже об отгрузке рыбы названы заводская контора и механическая мастерская. После своей смены рабочие мастерской помогали на плоту.',
  basis:'Ни состава оборудования, ни плана цеха в заметке нет. Станок и верстаки показаны для наглядности.'});
 add(t,{key:'tnice',id:'tneyvakh-ice-1949',short:'Ледник',title:'Ледник и соседний склад',place:'Тнейвах · январь 1949',year:1949,point:[.1,-1.5],site:[1.98,1.13,-32],angle:26,pitch:29,
  legend:'Два помещения для хранения',metric:'1949',source:s.ice,
  text:'Из Нижнего Пронге в Тнейвах перевезли свыше 500 бочек икры. По сообщению от 18 января 1949 года их сложили рядом с ледником, в другом помещении. Партия пострадала.',
  basis:'Ледник и соседнее помещение показаны в разрезе. О заморозке в Тнейвахе писали и в 1943 году. Связь того сообщения с этим ледником пока не доказана.'});
 extendRecord('tneyvakh-ice-1949',{},fishSources.cold);
 add(o,{key:'orlearn',id:'locality-oremif-166',short:'Учебный комбинат',title:'Учебный комбинат рыбозавода',place:'Оремиф · обзор за 1939 год',year:1939,point:[-3.26,9.24],site:[1.63,1.18,65],angle:11,pitch:32,
  legend:'Подготовка кадров для промыслов',metric:'1939',source:yardYear(1939,166),
  text:'В обзоре под 1939 годом говорится о создании учебного комбината при рыбозаводе Оремиф. Здесь готовили специалистов для рыбной промышленности.',
  basis:'Место известно до села. Класс с доской и партами — иллюстрация. Год открытия, адрес и связь со школой ФЗУ пока не установлены.'},{last:1939,dateLabel:'1939 · год обзора'});
 extendRecord('locality-oremif-166',{},s.training,s.files,s.topo);
 add(o,{key:'orbase',id:'oremif-fishbase-1941',short:'Рыбобаза',title:'Оремифская рыбобаза',place:'Оремиф · 1941 и 1948',year:1941,point:[-4.81,12.25],site:[1.96,1.4,55],angle:24,pitch:29,
  legend:'База по обработке рыбы',metric:'1941 / 1948',source:s.base,
  text:'В марте 1941 года «Красный маяк» сообщил о 18 договорах с домохозяйками на рыбобазе Оремиф. В октябре 1948-го в газете сообщили, что база отстаёт от плана уборки рыбы.',
  basis:'Склад и деревянный настил условно размещены у берега. Поздняя лоция помогает найти село у мыса Оремиф. Она не устанавливает границы базы в сороковые годы.'},{last:1948,attestedYears:[1941,1948]});
 extendRecord('oremif-fishbase-1941',{},s.report,s.pilot,s.topo);
 add(o,{key:'orfzu',id:'rural-oremif-fzu',short:'Школа ФЗУ',title:'Оремифская школа ФЗУ',place:'Оремиф · документы 1947–1953',year:1947,point:[-.85,4.7],site:[1.92,1.08,-12],angle:24,pitch:26,
  legend:'Школа фабрично-заводского ученичества',metric:'Опись 27',source:s.files,
  text:'В перечне организаций школа фабрично-заводского ученичества названа отдельно. В описи № 27 отмечены документы за 1947–1953 годы.',
  basis:'Эти даты ограничивают период документов. По ним нельзя установить день открытия или закрытия школы. Два учебных объекта разнесены для чтения карты. Число зданий неизвестно.'},{dateLabel:'1947–1953 · документы'});
 extendRecord('rural-oremif-fzu',{},s.training,yardYear(1939,166));
 chronicle.years[1941].push({id:'oremif-fzo-plan',text:'16 мая «Красный маяк» сообщил о плане открыть в Оремифе школу фабрично-заводского обучения (ФЗО). Подтверждения открытия по этому сообщению нет.',sourceLabel:s.training[0],url:s.training[1]});
}


// Pixel coordinates on N-54-XXVIII and AMS NN 54-8. Rings follow the
// printed settlement names, never the positions of individual buildings.
function limanChapters(){
 const s=limanSources;
 return [
 {id:'tneyvakh',name:'Тнейвах',period:'1940–1970',sheet:28,camera:[480,1562,373],zones:[[484,1567,153,60]],
  other:{sheet:8,camera:[2540,3219,323],zones:[[2557,3250,110,43]]},
  title:'Путь рыбы через заводской плот',
  note:'В октябре 1948 года на отгрузку вышли даже служащие конторы. В 3D можно пройти весь путь партии. Выберите этап, чтобы увидеть, где рыбу мыли, сортировали и готовили к отправке.',
  map:'На советском листе Тнейвах подписан восточнее мыса Чадбах. На американской карте у края листа видна зимовка, названия Тнейваха в этом месте нет. На более подробном листе по состоянию на 1991 год видна полоса застройки у воды.',
  archive:'В 1940 году завод выделился из «Озерпаха». Летопись относит возвращение к 1950-м годам. Точная дата не установлена. С 1 января 1970 года Тнейвах входил в Нижнеамурский рыбокомбинат с центральной базой в Чныррахе.',
  sources:[s.process,s.cargo,s.raft,s.store,s.cooper,s.timber,s.ice,fishSources.cold,s.cape,s.archives,yardYear(1950,272),yardYear(1926,58),yardYear(1970,1082),coastSources.archive],
  keys:['tnflow','tnworks','tnbarge','tnshop','tnstaves','tnice','tplant'],main:'tnflow',action:'Путь рыбы в 3D'},
 {id:'puir',name:'Пуир',period:'1940–1989',sheet:28,camera:[1232,808,325],zones:[[1233,806,99,65]],
  other:{sheet:8,camera:[3104,2779,305],zones:[[3105,2774,133,61]]},
  title:'Как Пуир встречал кету',
  note:'В июле 1940 года плот ещё ремонтировали. В августе 1948-го на приёмный плот за два дня сдали почти пятнадцать тонн кеты. Сравните два описания. Сведений о судьбе плота в промежуточные годы нет.',
  map:'На карте 1950 года подписаны село и мыс. На советской карте рядом с берегом есть помета «рыб.». Она помогает выбрать участок берега. Определить место плота или здания по ней нельзя.',
  archive:'Приказ № 16 от 13 января 1956 года включил завод в «Озерпах». Связь подтверждает фонд Р-355. В 1970-м Пуир вошёл в Нижнеамурский рыбокомбинат. В 1989 году в селе создали межколхозный завод.',
  sources:[s.repair,s.arrival,s.plan,s.salt,s.vats,s.archives,coastSources.archive,yardYear(1950,272),yardYear(1955,337),yardYear(1970,1082),yardYear(1989,672)],
  keys:['puirob','puirsalt','puirschool','pplant','puirbooks','puirnew'],main:'puirob',date:1948,action:'Плот в 3D'},
 {id:'oremif',name:'Оремиф',period:'1939–1953',sheet:28,camera:[333,1502,312],zones:[[309,1498,112,62]],
  other:{sheet:8,camera:[2469,3205,293],zones:[[2479,3233,96,46]]},
  title:'Где учились будущие рыбники',
  note:'В обзоре за 1939 год учебный комбинат назван при рыбозаводе Оремиф. В мае 1941-го газета сообщила о планах открыть школу ФЗО. Появилась ли она тогда, пока неизвестно.',
  map:'Оба листа показывают Оремиф у одноимённого мыса на левом берегу Амура. На карте 1986 года различима застройка. Учебные помещения отдельно не подписаны.',
  archive:'В описи № 27 отмечены документы Оремифской школы ФЗУ за 1947–1953 годы. Её связь с учебным комбинатом и проектом школы ФЗО ещё нужно установить. Поэтому на карте два условных учебных объекта в разные годы.',
  sources:[yardYear(1939,166),s.training,s.files,s.base,s.report,s.pilot],
  keys:['orlearn','orbase','orfzu'],main:'orlearn',action:'Класс в 3D'}
 ]
}


// Separate the teaching cutaways from survey footprints. All units in metres.
const limanKeys=new Set(['pplant','tplant','tnbarge','tnflow','puirsalt','puirob','tnstaves','tnice','tnworks','puirnew','puirschool','tnshop','puirbooks','orlearn','orbase','orfzu']);
function buildLiman(key,{polygon,strip,spar,cutaway,drum,platform,partition,rack,hull,hall,house,roof,plane,cylinderX,windowAt,iron,steel,slate,pine,wood,ox,cream,umber,tin,enamel,wheat,brass,glass}){
 const blue='#246680',sea='#72bcc2',paper='#f7edd1',salmon='#c55537';
 const barrel=(x,z,y=1.28,r=1.02)=>drum(x,z,y,r,r*2.33,pine,true);
 function fish(x,z,y,flip=1){
  const pt=(a,b,c)=>[x+a*flip,y+b,z+c],tail=pt(-.82,.16,0),nose=pt(1,.15,0),back=pt(.05,.4,0);
  for(const s of [-1,1]){
   const flank=pt(.04,.11,s*.26);
   polygon([tail,back,nose,flank],s>0?tin:iron,1.08,1);
   polygon([tail,pt(-1.22,.19,.28*s),pt(-1.16,.19,0)],blue,1,1)
  }
 }
 function bin(x,z,w,d,y,h,paint,wet=false){
  strip(x,z,w,d,y,h-.28,paint,0);
  strip(x,z,w-.19,d-.19,y+h-.28,.06,wet?sea:umber,0);
  for(const s of [-1,1]){
   strip(x+s*(w/2-.08),z,.16,d,y+h-.28,.28,paint);
   strip(x,z+s*(d/2-.08),w,.16,y+h-.28,.28,paint)
  }
  for(const s of [-1,1])strip(x,z,w+.06,d+.06,y+h*(.47+s*.28),.117,iron)
 }
 function benches(x,z,y,w,paint){
  strip(x,z,w,3,y+1.6,.24,paint,0);
  for(const s of [-1,1])for(const t of [-1,1])strip(x+s*(w/2-.3),z+t*1.21,.29,.29,y,1.61,umber,0)
 }
 function shed(x,z,w,d,y,col){
  for(const s of [-1,1])for(const v of [-1,1]){
   const u=x+s*(w/2-.4),q=z+v*(d/2-.4);
   strip(u,q,.35,.36,y,6.14,umber,0);spar([u,4.59+y,q],[u-s*1.48,y+6.03,q],.24,pine)
  }
  roof(x,z,w+.58,d+.65,y+6,1.75,col,.17)
 }
 if(key==='tnflow'){
  // Back row on land. The loading vessel is seaward of the floating deck.
  platform(-4.4,-5.7,30,12.4,1.29);
  platform(-4.4,5.3,30,9.28,1.29);
  partition({station:'brine'},()=>{
   for(const z of [-8,-2.62]){
    bin(-14.55,z,6.95,4.76,1.3,2.88,pine,true);
    for(let i=0;i<3;i++)fish(-15.53+i*.93,z-1+i,4,i%2?1:-1)
   }
   for(const x of [-18.45,-10.65])strip(x,-5.44,.32,10.26,1.3,3.04,umber);
   shed(-14.53,-8.42,9.3,6.6,1.3,ox)
  });
  partition({station:'rinse'},()=>{
   bin(-14.1,4.96,7.36,5.26,1.3,1.64,enamel,true);
   for(let j=0;j<4;j++)fish(-15.71+3.4*(j%2),3.7+Math.floor(j/2)*2.36,2.77,j>1?1:-1);
   for(let j=0;j<2;j++)spar([-10.3,3.01,4.05+j*1.74],[-7.43,3.11,4.05+j*1.74],.43,tin)
  });
  partition({station:'sort'},()=>{
   benches(-4.31,4.97,1.3,7.01,cream);
   for(let j=0;j<4;j++)fish(-6.34+j*1.36,4.35+(j%2)*1.24,3.15,-1);
   for(let j=0;j<2;j++)bin(-6.16+j*3.48,8.05,3,2.07,1.3,1.01,ox)
  });
  partition({station:'pack'},()=>{
   for(let j=0;j<3;j++)for(let i=0;i<3;i++)barrel(2.46+i*2.52,2.66+j*2.51,1.3);
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)bin(2.5+4*i,-2.59-3.5*j,3.7,3.16,1.3,2.24,wood);
   shed(4.6,-5.78,10.35,9.9,1.3,blue)
  });
  partition({station:'load'},()=>{
   partition({fishingBoat:true},()=>hull(15.56,6.4,0,8.5,19.5,blue,true,1));
   for(const x of [13.78,16.42])for(const z of [8.44,11.02])barrel(x,z,4.14,.91);
   for(const z of [7.6,9.13])spar([10,1.59,z],[12.68,4.05,z],.41,umber);
   for(let i=0;i<8;i++)strip(10+i*.36,8.37,.41,2,1.63+i*.32,.24,pine)
  });
  for(let i=0;i<4;i++)bin(-7.59+3.52*(i%2),-7.81+4.18*Math.floor(i/2),3.28,3.53,1.3,1.44,'#987353');
  return
 }
 if(key==='tnbarge'){
  platform(-6,-4.32,10,19,1.32);
  for(let i=0;i<5;i++)barrel(-8,-9.6+i*2.75,1.33);
  for(let i=0;i<3;i++)cylinderX(-4,2.34,-8.5+i*2.79,3,1.04,pine,wood);
  partition({fishingBoat:true},()=>{
   hull(5.5,6.8,0,11.12,23.18,blue,false);
   bin(5.5,5.88,8.33,15.98,5.22,.88,ox);
   for(let i=0;i<9;i++)strip(5.5,-.87+1.69*i,8,.12,5.91,.04,pine);
   for(let i=-1;i<=1;i+=2)for(let j=0;j<4;j++)strip(5.5+4.89*i,-1.82+j*5.4,.61,.61,5,1.44,iron)
  });
  for(const z of [-5,5])spar([-1.3,1.74,z],[.86,5.53,z+2.7],.19,cream);
  return
 }
 if(key==='puirob'){
  for(const x of [-11.5,-3.84,3.84,11.5]){
   for(let i=0;i<4;i++)for(const s of [-1,1]){
    if(i%2)strip(x+2.49*s,0,.49,9.63,i*.37,.39,umber,0);
    else strip(x,s*4.05,6.37,.5,i*.37,.39,wood,0)
   }
  }
  for(const z of [-3.6,0,3.6])strip(0,z,31,.49,1.47,.44,pine,0);
  partition({before:1948},()=>{
   for(let i=0;i<15;i++)strip(-15.4+i*.83,0,.75,12.87,1.91,.25,wood,0);
   for(let i=0;i<10;i++)strip(-3.21+i*1.97,-3.4,.73,5.74,1.91,.25,umber,0);
   for(let j=0;j<4;j++)for(let i=0;i<5;i++)strip(-10.44,3.5+j*.64,10.4,.58,2.16+i*.23,.21,pine,1);
   for(let i=0;i<3;i++)spar([-7,2.28,-2.7+i*.52],[5.41,2.06,2.42+i*.52],.45,wheat,0)
  });
  partition({since:1948},()=>{
   platform(0,0,32,14,2.14);
   shed(-8.87,-1,12,10.8,2.16,ox);
   for(let j=0;j<2;j++)for(let i=0;i<3;i++){
    const x=-1.98+5.68*i,z=-3.52+7*j;
    bin(x,z,5.11,5.62,2.17,1.88,i===0?enamel:pine,true);
    for(let n=0;n<4;n++)fish(x-.99+(n%2)*2.01,z-1.6+n*1.06,3.88,n%2?1:-1)
   }
   for(let i=0;i<4;i++)barrel(-12.72+i*2.27,5,2.15);
   for(let i=0;i<2;i++)bin(-10.88+3.6*i,-1,3.29,3.85,2.15,2.14,wood)
  });
  return
 }
 if(key==='puirsalt'||key==='tnice'){
  const cold=key==='tnice';
  cutaway(31,17,7.58);
  if(!cold){
   for(const x of [-10.54,-3.48,3.48,10.54])for(const z of [-3.04,3.77]){
    bin(x,z,6.26,5.83,.5,2.97,pine,true);
    for(let i=0;i<3;i++)fish(x-1+i,z-1.57+i*1.44,3.26,i%2?1:-1)
   }
   for(let i=0;i<3;i++)strip(-7.28+i*7.14,0,.63,16.49,3.44,.22,cream)
  }else{
   strip(-.5,-.15,.88,16.6,.49,6.16,wood,0);
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let n=0;n<3-j;n++)strip(-12.4+i*4.15,-4.65+j*4.39,4.08,4.28,.51+n*1.49,1.45,(i+j+n)%2?'#96c9d6':'#c3edf0',0);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)barrel(2.27+i*3.19,-4.76+j*3.51,.5,1.37)
  }
  return
 }

 if(key==='tnworks'||key==='tnstaves'){
  cutaway(27,16,7.36);
  benches(-6.34,-3.66,.52,11.44,pine);
  if(key==='tnworks'){
   strip(-3.48,2.4,15.77,4.52,.5,1.77,enamel,0);
   strip(-3.48,2.4,16,4.63,2.27,.39,iron,0);
   cylinderX(-4.3,4.26,2.4,12.41,.74,steel,iron);
   for(const x of [-9.66,1.31]){
    strip(x,2.4,2.08,4.45,2.66,3.06,blue,0);
    cylinderX(x,4.64,2.4,2.46,1.38,blue,tin)
   }
   for(let j=0;j<4;j++)cylinderX(-6.67,2.62,-4.79+j*.7,8,.27,iron,tin);
   for(let i=0;i<4;i++)rack(8.42,-3.12+i*2.7,6,2.35,.49)
  }else{
   for(let i=0;i<6;i++)strip(-11.34+i*1.77,-3.66,1.55,3.21,2.36,.33,wood);
   for(let i=0;i<3;i++)rack(-8,1.3+i*1.86,8,1.54,.5);
   for(let j=0;j<12;j++){
    const a=j*PI/6,x=Math.cos(a),z=Math.sin(a);
    spar([1.37*x,.53,3.41+1.37*z],[2.5*x,4.69,3.41+2.5*z],.69,j%2?wheat:pine,0)
   }
   for(let i=0;i<3;i++)for(let j=0;j<4;j++)barrel(4.14+3.33*i,-4.32+j*3.23,.5,1.47)
  }
  return
 }
 if(key==='orlearn'||key==='puirbooks'){
  const books=key==='puirbooks';
  cutaway(26,18,8);
  strip(0,-8.01,12,.69,.49,7.64,wood,0);
  if(books){
   for(const x of [-9.4,0,9.4]){
    strip(x,-6.47,7.51,.49,.5,7.2,umber,0);
    for(let i=0;i<5;i++){
     strip(x,-5.58,7.57,1.62,.49+i*1.35,.2,pine);
     for(let j=0;j<12;j++)strip(x-3.23+.59*j,-5.74,.53,1.18,.69+i*1.35,1.02-(i+j)%3*.091,[enamel,ox,cream,brass,blue,wood][(i*5+j*7)%6])
    }
    for(const s of [-1,1])strip(x+s*3.69,-5.79,.27,1.71,.49,7.23,pine,0)
   }
  }else{
   strip(0,-7.55,11.37,.31,2.84,4.22,'#1e524d',0);
   strip(0,-7.17,11.57,.79,2.65,.24,pine);
   for(let i=0;i<3;i++)strip(-2.51-i*.5,-7.35,4.15-i,.08,6.01-i*.87,.13,cream);
   for(let j=0;j<5;j++)spar([1.23+j*.51,4.19+Math.sin(j*.95),-7.35],[1.74+j*.51,4.19+Math.sin((j+1)*.95),-7.35],.087,cream);
   benches(-7,-5.16,.5,7.94,wood)
  }
  for(const x of books?[-6,6]:[-7.88,0,7.88])for(const z of books?[1.86]:[-.84,4.63]){
   const w=books?8.03:5.7;
   benches(x,z,.51,w,books?wood:pine);
   for(const s of books?[-1,1]:[1]){
    strip(x,z+s*2.09,w,.92,1.4,.28,wood,0);
    for(const dx of [-1,1])strip(x+dx*w*.4,z+s*2.09,.36,.78,.5,1,umber);
    for(const dx of [-1,1])strip(x+dx*w*.2,z+s*.67,1.69,1.07,2.35,.07,paper)
   }
  }
  return
 }
 if(key==='orfzu'||key==='puirschool'){
  const fzu=key==='orfzu';
  house(-5,-1,22,11,1,fzu?cream:pine,fzu?ox:slate,7);
  house(10,fzu?-2:.5,8,9,1,fzu?wood:wheat,fzu?slate:ox,3);
  if(!fzu){
   for(let i=0;i<5;i++){
    const z=8.81+i*.96;
    strip(7.7,z,12.45,.84,.04,.22,umber,0);
    for(let j=0;j<11;j++)strip(2.19+j*1.08,z,.74,.66,.28,.29,(i+j)%2?'#699155':'#4c764c')
   }
   for(const z of [8.52,13.16])strip(7.7,z,13,.22,.33,.23,wood);
   for(const x of [1.32,7.65,14.01])for(const z of [8.52,13.16])strip(x,z,.22,.23,.04,.91,pine)
  }else{
   for(let i=0;i<3;i++)strip(0,8.48+i*.46,31,.27,0,.28,pine);
   strip(-12,7,.14,.14,.1,8.34,iron);strip(-10.52,7,3,.18,6.41,1.87,salmon,0)
  }
  return
 }
 if(key==='tnshop'){
  house(0,0,18,10,1,wheat,ox,5);
  strip(0,5.48,10,.53,3.09,.86,enamel,0);
  for(const x of [-5.64,5.64]){
   windowAt(x,5.24,.94,4.57,1.84,0,cream);
   strip(x,5.72,5.17,1.68,2.91,.26,blue,0)
  }
  return
 }
 if(key==='pplant'||key==='tplant'){
  if(key==='pplant'){
   hall(-9,-2.6,18,14.4,6.58,wood,true,true);
   hall(8,-.4,16,10.06,5.48,pine,false);
   platform(-1,6.54,34,4.52,.88);
   shed(8.76,6.72,12,4.29,.89,slate);
   for(let i=0;i<6;i++)barrel(-15.53+2.86*i,6.6,.89,1.17);
   for(let i=0;i<3;i++)bin(4.89+3.99*i,6.44,3.55,3.21,.89,1.94,enamel)
  }else{
   for(let i=0;i<3;i++)hall(-12+i*12,-2.69,11.38,14.06,i===1?8.21:6.14,i===1?cream:ox,true,false);
   platform(0,7,36,5.11,1.05);
   for(const s of [-1,1])for(let i=0;i<5;i++)barrel(s*(6.38+2.41*i),7,1.06,1.12);
   for(let i=0;i<6;i++)strip(0,9.85+i*.45,6.84,.48,0,1.06-.165*i,pine,0)
  }
  return
 }

 if(key==='puirnew'){
  hall(-6,-1.7,22,18,8.01,cream,true,true);
  hall(11,1.3,12,12,5.4,ox,true,false);
  for(const x of [-12,0])strip(x,-1,1.34,1.41,9.32,3.61,steel,0);
  platform(-6,9,21,3.46,.86);
  for(let i=0;i<4;i++)bin(-14+3.24*i,9,3.01,2.46,.87,2.15,enamel);
  return
 }
 if(key==='orbase'){
  hall(-5,-4,20,13,6.93,wood,true,true);
  platform(-1,6.42,30,7.82,.85);
  shed(8.52,5.52,10,7.16,.88,blue);
  for(let j=0;j<2;j++)for(let i=0;i<5;i++)barrel(-13+i*3,4.9+j*3,.86,1.21);
  for(let i=0;i<2;i++)bin(6.11+i*4.28,5.68,3.96,4.33,.87,2.05,enamel)
 }
}

