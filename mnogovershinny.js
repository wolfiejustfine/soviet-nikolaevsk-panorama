'use strict';
// A separate schematic sheet prevents the former camp and the industrial works
// from being drawn over modern housing. Only the main sheet uses surveyed streets.
const vershinka=(()=>{
 const main='mnogovershinny',upper='mnog-upper',works='mnog-works';
 const sheets=new Set([main,upper,works]);
 const old='chronicle-mnogovershinny-old-camp-1964',party='chronicle-mnogovershinny-geological-party';
 const local=n=>'locality-mnogovershinny-'+n,priority=n=>'priority-'+n+'-mnogovershinny';
 const school=y=>'mnogovershinny-school-'+y;
 const fire=local(1015),hq='mnog-expedition-headquarters-1977',power='mnogovershinny-power-station';
 const build=local(1024),mill='mnog-mill-1990',gold=priority(693),pit='mnog-mine-1980';
 const periodical='https://todaykhv.ru/upload/iblock/565/j18u106490l2vyzxdbske7tfcew078le/ans_mag_block_24_1_uzhatyy.pdf#page=';
 const photo=['Школьный музей · фотография посёлка 1970-х',periodical+17];
 const origins=['«Ассамблея народов Хабаровского края» · март 2024, с. 19',periodical+19];
 const village=['Очерк о Многовершинном · март 2024, с. 20',periodical+20];
 const schoolRef=['Воспоминания учителя Н. М. Кияницыной','https://mnogovershinnyi.khbschool.ru/?section_id=190'];
 const official=['Совет муниципальных образований края · история посёлка','https://cmokhv.ru/municipalities/127/'];
 const launch=['«Тихоокеанская звезда» · 18 октября 2002 года','https://toz.su/press_center/2002_10_18_3_priroda_zoloto_upryatala_nadezhno/'];
 const firstGold=['«Дальневосточный капитал» · октябрь 2005 года','https://dvkapital.ru/regionnow/rf_01.10.2005_3285_quotzolotojquot-kurs-quotmnogovershinnogoquot.html'];
 const arch=['Архивный перечень · годы документов','https://wolfiejustfine.github.io/nikolaevsk-sovet/orgs.html#arch'];
 const event=(y,id)=>['Летопись · '+y+' · № '+id,'https://wolfiejustfine.github.io/nikolaevsk-sovet/'+y+'.html#e'+id];
 const entries=new Map(batch.entries.map(e=>[e.id,e]));
 const stops=new Map(),models=new Map(),many=new Map();
 const get=id=>entries.get(id);
 function amend(id,values,...sources){
  const e=get(id);
  Object.assign(e,values);
  e.evidence=[...sources,...e.evidence||[]].filter((s,i,a)=>a.findIndex(v=>s[1]===v[1])===i);
  return e
 }
 function add(id,name,year,record,note,sheet=main,extra={},...sources){
  const e={id,name:'Многовершинный · '+name,year,record,note,sheet,xy:[0,0],radius:7,mapSize:22,searchOnSelection:true,...extra};
  entries.set(id,e);batch.entries.push(e);amend(id,{},...sources);return id
 }
 function story(year,id,text,[sourceLabel,url],...targets){
  chronicle.years[year].push({id,text,sourceLabel,url,placeLinks:targets});
  if(targets.length>1)many.set(id,targets)
 }
 function connect(y,id,...targets){
  const row=chronicle.years[y].find(r=>r.id===id);
  row.placeLinks=[...new Set(targets)];
  if(row.placeLinks.length>1)many.set(id,row.placeLinks)
 }
 function link(id,...items){(get(id).relatedPlaces??=[]).push(...items)}
 function sheet(name,roads,streams=[]){
  return {name,w:44,d:34,land:[[[-54,-54],[54,-54],[54,54],[-54,54],[-54,-54]]],
   roads:roads.map(p=>['track','',p]),streams,piers:[],footprints:[],baseLabel:'Схема · точные координаты неизвестны'}
 }
 batch.sheets[upper]=sheet('Верхний посёлок · схема',[[[-9,.78],[-2,.55],[3,.57],[8,1.15]]],
  [[[-17,4],[-10,1.32],[-7,1.16],[-4,1.85],[-2,1.6],[.6,1.81],[3,1.28],[5,1.58],[10,2.88],[18,1.9]]]);
 batch.sheets[works]=sheet('Рудник и фабрика · схема',[
  [[-12,6],[-4.8,2],[-1.45,1.1],[.94,1.67],[4.3,1.65],[8,3]],
  [[-1.45,1.1],[-1.24,-1.07],[-2.5,-2.17]],[[.94,1.67],[.52,-1.68],[2,-2.75]]
 ]);
 const positions={"elementary": [-11.44, -7.67, 0.74, 0.46, 48], "pioneer": [-16.0, -1.7, 1.3, 0.55, 48], "forest": [-18.62, -0.29, 1.94, 0.97, 48], "classroom": [-13.2, -6.8, 0.59, 0.39, 48], "new": [-13.47, -8.66, 2.1, 1.2, 48], "radio": [-12.5, -5.7, 0.76, 0.49, 48], "ships": [-15.9, -4.53, 2.1, 1.74, 47], "dorms": [-8.69, -3.49, 2.24, 1.82, 47], "council": [-12.8, -1.3, 0.93, 0.56, 48], "med": [-14.11, -3.67, 0.71, 0.46, 48], "dining": [-14.69, -3.01, 1.04, 0.63, 48], "library": [-15.1, -2.0, 0.75, 0.47, 48], "garden": [-12.16, -0.28, 0.84, 0.59, 48], "club": [-14.76, -5.5, 0.9, 0.57, 48], "bungalows": [-18.12, -4.26, 1.62, 1.04, 48], "hospital": [-12.05, -6.94, 1.49, 0.78, 48], "shop": [-12.01, -3.95, 0.99, 0.6, 48], "vegetables": [-10.88, 0.47, 1.1, 0.69, 48], "pumps": [-11.56, 1.31, 0.9, 0.64, 48], "heat": [-7.22, -1.98, 1.2, 0.77, 48], "board": [-10.04, -7.08, 1.16, 0.65, 48], "hall": [-7.8, -6.83, 1.49, 0.89, 48], "garden77": [-10.22, -1.59, 0.89, 0.54, 48], "temp": [-8.56, 0.56, 0.76, 0.51, 48], "bath": [-14.92, 0.49, 0.87, 0.61, 48], "trailers": [-15.9, -10.26, 1.44, 0.9, 48], "pmk": [-5.57, -4.79, 1.55, 1.18, 48], "lab": [-6.79, -7.42, 1.3, 0.67, 48], "phone": [-6.55, -3.56, 0.67, 0.48, 48], "diesel": [-16.99, -11.76, 1.47, 0.96, 48], "sub": [-7.86, -9.03, 1.92, 1.35, 48]};
 const aliases='Многовершинный Многовершинное Вершинка ';
 // The route list uses a null date for undated evidence. No station is
 // inserted in the historical layer or attached to the date of the grid.
 function route(id,title,subtitle,sheet,center,base,year,scale,angle,extra={}){
  return {id,title,subtitle,sheet,center,base,year,scale,angle,stops:[],group:'mnog',...extra}
 }
 const geo=route(main,'Геологи','От палаток на Улчёнке до базы экспедиции',main,[-12.6,-5.15],1967,1977,1.42,19);
 const life=route('mnog-village','Посёлок','Дома, мастерские и повседневная жизнь',main,[-12.48,-3.3],1974,1985,1.26,23);
 const pupils=route('mnog-schools','Школы','От двух учениц до школы на Черкашина',main,[13.8,4.36],1986,1987,1.25,8);
 const industry=route('mnog-gold','Рудник','От первых поисков до первого золота',works,[.04,-.34],1979,1991,.96,-13);
 const routes=[geo,life,pupils,industry];
 function stop(route,id,label,year,kind,pos,angle=-26,short=label){
  const e=get(id);
  stops.set(id,{route,label,year,i:route.stops.length});
  route.stops.push([id,label,year]);
  if(e){
   e.keywords=aliases+label+' '+(e.keywords||'');
   e.mapLabel=short;
   if(e.sheet===main&&!e.p&&!e.landmarkLine){e.xy=[-12.6,-4.83];e.radius=10.4}
   if(e.sheet===upper||e.sheet===works){e.xy=[0,0];e.radius=e.sheet===upper?4.6:6.35}
  }
  if(!kind)return;
  const [x,z,w,d,a]=typeof pos==='string'?positions[pos]:pos;
  if(e&&!e.p)e.sketch=[x,z];
  models.set(id,{id,key:'village-'+kind,site:[w,d,a],angle,short,village:true,known:!!e?.p})
 }
 function dates(id,years){get(id).years=years}
 const camp=add('mnog-field-1962','сезонный лагерь',1962,1010,
  'В июне 1962 года начались полевые поиски. До строительства постоянного жилья геологи жили в палатках. На схеме показан лагерь у ручья. Место и число палаток неизвестны.',upper,{last:1963,years:[1962,1963],also:[409]},event(1962,1010),event(1964,1014),schoolRef);
 amend(old,{sheet:upper,last:1967,attestedYears:[1964,1965,1967],dateLabel:'1964 · восстановление к концу 1967 года',constructionEvent:true,
  note:'В 1964 году у ручья Улчёнок появилась одна улица постоянных домов. Очерк датирует пожар концом июня 1966 года, школьные воспоминания — 1967-м. По летописи посёлок восстановили к концу 1967-го. На схеме один ряд домов показан до пожара и после восстановления. Дальнейшая судьба построек неизвестна.',keywords:'Улчонок Улчёнок верхний старый поселок'},origins,schoolRef,event(1966,1015));
 amend(local(418),{sheet:upper,last:1967,noStructure:true,name:'Верховья Улчёнка · посёлок геологов',note:'Верховья ручья — ориентир из записи № 418. Точные координаты улицы и конторы неизвестны. Восстановление на схеме условное.'},event(1964,418),origins);
 amend(party,{sheet:upper,last:1967,dateLabel:'Конец 1964 года · февраль 1965 года',note:'Решение создать партию относят к концу 1964 года. В другом изложении названа дата 10 февраля 1965 года. Показан условный рабочий дом геологов. Размещение конторы и сроки её работы здесь не установлены.'},event(1964,1013),event(1965,431));
 amend(fire,{sheet:upper,last:1966,name:'Верхний посёлок · пожар',note:'В конце июня 1966 года огонь с Кварцевой сопки уничтожил почти весь посёлок. В школьных воспоминаниях указан 1967 год. На шкале выбран 1966-й по летописи и очерку. Сохранившиеся основания домов на схеме условны.'},event(1966,1015),origins,schoolRef);
 const lower=add('mnog-lower','первые дома нижнего посёлка',1967,449,
  'После пожара новое место выбрали ниже по течению Улчёнка. Краевой очерк относит начало стройки к 1966 году, первые дома — к 1967-му. Летопись упоминает основание в 1967 году и стройку с 1968-го. Показан район улиц геологов. Точные участки первых домов неизвестны.',main,
  {years:[1967,1968,1973,1974],also:[1106,1021],constructionEvent:true,keywords:'нижний посёлок Вершинка Улчонок Улчёнок'},origins,official,schoolRef,event(1967,449),event(1966,1015),event(1973,1106),event(1974,1021));
 story(1967,'mnog-recovery','К концу года восстановлен верхний посёлок. На новой площадке появились первые дома.',origins,old,lower);
 story(1968,'mnog-build','В записи о пожаре 1966 года начало строительства нового посёлка датировано 1968 годом.',event(1966,1015),lower);
 amend(local(1020),{dateLabel:'1973–1974',years:[1973,1974],constructionEvent:true,note:'Три общежития геологов на 60–80 мест каждое называли «крейсерами». Летопись относит их ввод к 1973–1974 годам. Три корпуса обозначают весь этап. Год сдачи каждого дома неизвестен.'},event(1973,1020),photo);
 amend('archive-mnogovershinny-council',{dateLabel:'Документы за 1974–1991 годы',note:'29 декабря 1973 года посёлку экспедиции дали название Многовершинный. В летописи датой административной самостоятельности указано 17 июня 1974 года, в истории школы приведено 24 января. Документы поссовета сохранились с 1974 года. Адрес конторы не найден.'},arch,event(1973,1106),event(1974,1021),schoolRef);
 amend(hq,{dateLabel:'Апрель–май 1977 года',note:'Весной 1977 года руководство Нижнеамурской экспедиции перевели из Красного в Многовершинный. К этому времени у геологов уже был свой посёлок. Лаборатория переехала отдельно, в 1981 году. Точное здание управления не установлено.'},event(1977,1023));
 amend(local(1025),{note:'В 1975 году лаборатория работала на Флотской улице в Красном, в бывшей казарме. В 1981 году лабораторный комплекс перевели в Многовершинный. Сведения о новой лаборатории в Красном в 1985 году требуют отдельной проверки.'},event(1975,533),event(1981,1025),event(1985,631));
 amend('archive-mnogovershinny-pmk',{dateLabel:'Документы с 1977 года',note:'В архивном перечне документы передвижной механизированной колонны охватывают 1977–1994 годы. Техника и мастерская обозначают строительную площадку. Место базы ПМК и год её открытия пока неизвестны.'},arch);
 const grids=local(628);
 amend(grids,{name:'Многовершинный · подстанция 110 кВ',dateLabel:'Январь 1985 года · по данным ДГК',years:[1985,1986,1988,1989],also:[1062,650],
  note:'В 1982 году летопись упоминает линию через Члю. ДГК датирует включение линии длиной 136 км январём 1985 года. Показ подстанции привязан к этой дате. В других записях фигурируют 1986 и 1988 годы, в отчёте ДРСК — 1989-й. Неясно, какие работы принимались в каждый год. Дату пуска дизельной станции это не устанавливает.'},event(1982,600),event(1985,628),event(1988,650));
 stop(geo,camp,'Палаточный лагерь',1962,'tents',[-.7,-.36,2.91,1.32,0]);
 stop(geo,old,'Улица у ручья Улчёнок',1964,'taiga',[-.55,-.34,6.52,1.19,0],-12,'Верхний посёлок');
 stop(geo,party,'Геологоразведочная партия',1965,'geology',[3.66,-.28,1.22,.72,7],-26,'Контора партии');
 stop(geo,fire,'После пожара',1966,'burnt',[-.55,-.34,6.52,1.19,0],-12);
 stop(geo,lower,'Нижний посёлок',1967,'cottages','new');
 stop(geo,local(1020),'Общежития «крейсеры»',1973,'cruisers','ships',-23,'«Крейсеры»');
 stop(geo,'archive-mnogovershinny-council','Поселковый совет',1974,'soviet','council');
 stop(geo,hq,'Управление экспедиции',1977,'office','board');
 stop(geo,'archive-mnogovershinny-pmk','Механизированная колонна',1977,'depot','pmk',-26,'База ПМК');
 stop(geo,local(1025),'Лаборатория из Красного',1981,'lab','lab',-26,'Лаборатория');
 stop(geo,grids,'Подстанция 110 кВ',1985,'grid','sub');
 stop(geo,power,'Дизельная электростанция',null,'diesel','diesel',-22,'Дизельная станция');
 link(old,['Пожар · 1966',fire],['Нижний посёлок · 1967',lower],['Дизельная станция · без даты',power]);
 link(local(418),['Улица верхнего посёлка',old]);link(fire,['До пожара',old],['Первые дома на новом месте',lower]);
 link(lower,['К старому посёлку',old],['Документы поселкового совета','archive-mnogovershinny-council']);
 link(hq,['Лаборатория · 1981',local(1025)]);link(local(1025),['Красное · Флотская улица, 1975','flotskaya-lab'],['Управление экспедиции · 1977',hq]);
 link(grids,['Линия через Члю · 1982','locality-chlya-600'],['Трасса ЛЭП на карте','grid-nikolaevsk-mnogovershinny-1985'],['Дизельная станция · без даты',power]);
 connect(1964,418,old,local(418));
 connect(1974,1021,lower,'archive-mnogovershinny-council');
 function station(e){
  Object.assign(e,{name:'Многовершинный · дизельная станция',dateLabel:'Год пуска неизвестен',keywords:aliases+' ДЭС ДГС-300 Кодзаев Классен энергетики',
   xy:[-12.6,-4.83],radius:10.4,sketch:positions.diesel.slice(0,2),mapLabel:'Дизельная станция',
   note:'Прежняя дизельная станция уже не справлялась с нагрузкой. По воспоминаниям участников экспедиции, для новой возвели здание на бутобетонном фундаменте и доставили две ДГС-300. Во вводе участвовали старшие энергетики Т. И. Кодзаев и В. И. Классен. Участие Т. И. Кодзаева в строительстве подтверждает и семейное свидетельство. Год и место не установлены.',
   relatedPlaces:[['Верхний посёлок',old],['Подстанция 110 кВ · 1985',grids]]});
  e.evidence.unshift([e.sourceLabel,e.sourceURL])
 }

 // Publications describe facilities already operating in 1974. The construction
 // programme of 1977 is a distinct source and may include replacements.
 const everyday=[
  ['med','Медпункт','medicine','К 1974 году в посёлке оказывали медицинскую помощь. В следующем году построили больницу. Судьба помещения медпункта неизвестна.'],
  ['library','Библиотека','reading','В перечне учреждений 1974 года есть библиотека. Год открытия, адрес и наличие отдельного помещения пока неизвестны.'],
  ['dining','Столовая','canteen','Столовая названа среди работавших в посёлке в 1974 году учреждений. Адрес и вместимость в очерке не указаны.'],
  ['garden','Детский сад','nursery','К 1974 году в посёлке уже был детсад. Летопись сообщает о строительстве детсада к концу 1977 года. Могло появиться новое здание.'],
  ['club','Первый клуб в источниках','oldschool','О клубе говорится в описании посёлка за 1974 год. Вместимость и связь с позднейшим залом на 300 мест пока неизвестны.'],
  ['shop','Торговый центр','store','В списке построек 1975 года отдельно назван торговый центр. Состав магазинов и местоположение неизвестны.'],
  ['vegetables','Овощехранилище','rootcellar','В 1975 году для снабжения посёлка построили овощехранилище. Размер здания и устройство склада на схеме условны.'],
  ['pumps','Насосная станция','pump','В очерке за 1975 год названа водонасосная станция. В 1977 году летопись упоминает временную станцию. Связь между ними пока не установлена.'],
  ['heat','Вторая котельная','heat','В 1975 году в посёлке построили вторую котельную. Первая к тому времени уже существовала. Топливо, схема теплосети и расположение котельных неизвестны.'],
  ['bath','Баня','bath','В описании посёлка к 1977 году наряду с жилыми домами упоминается баня. Дата открытия неизвестна.'],
  ['trailers','Жилые вагончики','trailers','К 1977 году в посёлке насчитывалось 140 жилых домов, включая 24 передвижных. На схеме показана небольшая группа таких вагончиков.']
 ];
 const small=[];
 for(const [i,[key,label,kind,note]] of everyday.entries()){
  const y=i<5?1974:i<9?1975:1977;
  const id=add('mnog-'+key,label,y,'mnog-life-'+y,note,main,{dateLabel:y===1975?'Постройка · 1975':'Упоминание · '+y,constructionEvent:y===1975,last:key==='club'||key==='garden'?1976:undefined},village,photo);
  small.push([id,label,y,kind,key,-26,key==='club'?'Клуб':label])
 }
 dates(priority(1022),[1975,1976]);
 amend(priority(1022),{dateLabel:'1975–1976',constructionEvent:true,
  note:'В посёлке появились первые двухэтажные щитовые дома. Одновременно строили брусовые дома на одну или две семьи. Краевой очерк сообщает о семи двухквартирных домах за 1975 год. На схеме показаны примеры обоих типов.'},event(1975,1022),village);
 amend(priority(620),{year:1975,recordYear:1985,last:1991,dateLabel:'1975 · 1985',years:[1975,1985],constructionEvent:true,
  note:'Краевой очерк называет больницу среди построек 1975 года. В 1985 году районная больница Многовершинного упомянута вместе с больницами Маго и Лазарева. Приведённые в летописи 175 коек — общая цифра для трёх больниц. Неизвестно, в каком корпусе она тогда работала.'},village,event(1985,620));
 amend(priority(1019),{note:'К Новому году жители получили первое отделение почты. В летописи это событие приведено под 1971 годом. Дом, где принимали письма и посылки, пока не найден.'},event(1971,1019));
 amend(local(1023),{name:'Многовершинный · четыре общежития',dateLabel:'К концу 1977 года',constructionEvent:true,
  note:'По записи № 1023 к концу 1977 года построили четыре общежития по 60 мест. В краевом очерке к 1977 году указано шесть общежитий всего. Разные сводки могут учитывать одни и те же корпуса. Складывать их число нельзя.'},event(1977,1023),village);
 const hall=add('mnog-hall','клуб на 300 мест',1977,1023,'К концу 1977 года строители сдали клуб со зрительным залом на 300 мест. Он упомянут вместе с общежитиями и детсадом. Адрес неизвестен. Современное здание на Светлой, 5 построено позже.',main,{constructionEvent:true},event(1977,1023));
 const garden=add('mnog-nursery','детский сад экспедиции',1977,1023,'В перечне новостроек к концу 1977 года назван детский сад. Более раннее учреждение известно по очерку за 1974 год. Было ли это переселение в новое здание, ещё предстоит выяснить.',main,{constructionEvent:true},event(1977,1023),village);
 const pump=add('mnog-temp','временная насосная станция',1977,1023,'К концу 1977 года работала временная водонасосная станция. Ни срок её работы, ни точка водозабора не установлены. На карте она видна только в год свидетельства.',main,{last:1977,constructionEvent:true},event(1977,1023),village);
 amend(priority(625),{note:'Кабельная линия связи между Николаевском и Многовершинным заработала в 1985 году. Здесь показан условный узел связи. Кабельная трасса и его адрес не установлены.'},event(1985,625));
 for(const id of [local(593),'liga-bridge-1989'])amend(id,{noStructure:true,xy:[-12.6,-4.83],radius:11});
 stop(life,priority(1019),'Почтовое отделение',1971,'posthut','radio');
 for(const args of small.slice(0,5))stop(life,...args);
 stop(life,priority(1022),'Щитовые и брусовые дома',1975,'mixed','bungalows',-25,'Первые двухэтажки');
 stop(life,priority(620),'Районная больница',1975,'ward','hospital');
 for(const args of small.slice(5))stop(life,...args);
 stop(life,local(1023),'Четыре общежития',1977,'four','dorms');
 stop(life,hall,'Клуб на 300 мест',1977,'hall','hall');
 stop(life,garden,'Детсад экспедиции',1977,'nursery','garden77');
 stop(life,pump,'Временная насосная',1977,'pump','temp');
 stop(life,priority(625),'Кабельная связь',1985,'radiohub','phone');
 stop(life,'mnogovershinny-club-1989','Здание ДК · Светлая, 5',1989,'cultural',[0,0,1.27,1.24,16],-27,'Светлая, 5');
 story(1974,'mnog-life-1974','В посёлке насчитывали 1200 жителей, среди них 200 детей. Восемь улиц получили названия, у домов появились номера. Очерк перечисляет пять действующих учреждений.',village,...small.slice(0,5).map(a=>a[0]));
 story(1975,'mnog-life-1975','Строители закончили больницу, торговый центр, овощехранилище, насосную станцию и вторую котельную. В посёлке выросли и новые жилые дома.',village,priority(620),priority(1022),...small.slice(5,9).map(a=>a[0]));
 story(1977,'mnog-life-1977','Среди 140 жилых домов Многовершинного насчитывалось 24 вагончика. В очерке также упомянуты общежития и баня.',village,'mnog-trailers','mnog-bath',local(1023));
 link('mnog-med',['Больница · 1975',priority(620)]);link('mnog-club',['Зал на 300 мест',hall]);
 link('mnog-garden',['Детский сад · 1977',garden]);link('mnog-pumps',['Временная станция · 1977',pump]);
 link(local(1020),['Общежития в 1977 году',local(1023)]);
 link(local(1023),['Ранние «крейсеры»',local(1020)],['Клуб',hall],['Детский сад',garden],['Насосная станция',pump]);
 link(hall,['Ранний клуб · 1974','mnog-club'],['Здание на Светлой · 1989','mnogovershinny-club-1989']);
 link('mnogovershinny-club-1989',['Клуб на 300 мест · 1977',hall]);
 link(priority(625),['Городской конец линии','priority-625-city']);
 const home=priority(1018);
 amend(home,{name:'Многовершинный · уроки дома',note:'Г. А. Журавлёва учила двух девочек у себя дома. В летописи первые занятия отнесены к 1968 году, в воспоминаниях учителя — к 1969/70 учебному году. Адрес квартиры неизвестен.'},event(1968,1018),schoolRef);
 amend(school(1969),{note:'Летопись относит открытие начальной школы к июлю 1969 года. В жилом доме на улице Геологов одну комнату отвели под класс, другую — под игры. Ученики занимались в две смены. Номер дома неизвестен.'},event(1968,1018));
 amend(school(1973),{years:[1973,1975],note:'Школу из Орель-Чля разобрали, перевезли и снова собрали на Пионерской. Летопись называет её восьмилетней, учитель Н. М. Кияницына — семилетней. В 1975 году она стала средней. Место на улице условно.'},event(1975,532));
 const base=add('mnog-school-foundation','фундамент средней школы',1977,1023,'К концу 1977 года заложили фундамент средней школы. Летопись не уточняет участок и проект. Преемственность со зданием на Лесной пока не доказана.',main,{last:1978,constructionEvent:true},event(1977,1023));
 dates(school(1979),[1979,1980]);
 amend(school(1979),{dateLabel:'1979 по летописи · 1980 по воспоминаниям'});
 amend(school(1987),{dateLabel:'1 сентября 1987 года',also:['mnog-school-move'],constructionEvent:true});
 story(1987,'mnog-school-move','1 сентября школьники перешли в новый корпус на улице Черкашина, 37. Запись № 641 помещена в летописи под 1986 годом, а сама дата указана в тексте.',schoolRef,school(1987));
 stop(pupils,home,'Две ученицы у Журавлёвой',1968,'tiny','classroom',-20,'Первые уроки');
 stop(pupils,school(1969),'Геологов · две комнаты',1969,'earlyclass','elementary',-26,'Улица Геологов');
 stop(pupils,school(1973),'Пионерская · сруб из Орель-Чля',1973,'oldschool','pioneer',-26,'Пионерская');
 stop(pupils,base,'Фундамент средней школы',1977,'footing',[-17.4,3.36,1.52,.83,48],-23,'Фундамент школы');
 stop(pupils,school(1979),'Лесная · школа на 127 мест',1979,'lesnaya','forest',-26,'Школа на Лесной');
 stop(pupils,school(1987),'Черкашина, 37',1987,'cherkashina',[0,0,3.53,1.22,-90],-21);
 link(school(1973),['Школа до переезда · Орель-Чля','orel-chlya-eight-year-school']);
 link('orel-chlya-eight-year-school',['Перевезённый сруб · Пионерская',school(1973)]);
 link(school(1987),['Дом культуры на Светлой','mnogovershinny-club-1989']);
 connect(1977,1023,hq,local(1023),hall,garden,pump,base);
 connect(1973,503,school(1973),'orel-chlya-eight-year-school');
 connect(1985,625,priority(625),'priority-625-city');
 connect(1985,620,...batch.entries.filter(e=>e.record===620).map(e=>e.id));
 const outcrop=add('mnog-quartz','Кварцевая сопка',1954,1004,'В сезоне 1953–1954 годов здесь искали пьезокварц. В канаве вскрыли часть будущей Главной рудной зоны, но значения находки тогда не распознали. Рельеф и положение выработки на схеме условны.',works,{last:1958,dateLabel:'1953–1954'},event(1954,1004));
 const field=add('mnog-discovery','золоторудное месторождение',1959,371,'В 1959 году геолог В. Р. Поликанов установил золотую минерализацию. В 1962 году на участке «Верхнее» нашли руду с промышленным содержанием золота. В 1964 году увидели золото в канаве № 124 на теле «Центральное». Здесь показан район разведки до начала промышленной разработки.',works,{last:1979,years:[1959,1962,1964,1973],also:[1010,1013,1020]},event(1959,371),event(1962,1010),event(1964,1013),event(1973,1020),firstGold);
 amend('rural-mine-directorate',{sheet:works,dateLabel:'Документы за 1979–1985 годы'},arch);
 amend(build,{sheet:works,last:1984,years:[1979,1980],constructionEvent:true,note:'31 августа 1979 года открыли рабочее движение по 130-километровой дороге из Николаевска. В тот же день в основание здания золотоизвлекательной фабрики заложили первый кирпич. На схеме условно показано начало стройки.'},event(1979,1024),village);
 add(pit,'рудник и карьеры',1980,587,'Летопись датирует начало промышленного освоения месторождения 1980 годом. В 1985 году в составе ГОКа названы рудник и карьеры. Схема показывает открытый способ добычи. Форма уступов, масштаб и расположение относительно фабрики условны.',works,{years:[1980,1985,1991],also:[627]},event(1980,587),event(1985,627),firstGold);
 const middle=priority(627);
 amend(middle,{sheet:works,last:1989,name:'Нижнеамурский ГОК · строительство фабрики',dateLabel:'1985 · комплекс ГОКа',note:'В 1985 году летопись перечисляет рудник, карьеры и фабрику в составе ГОКа. В записи о подстанции говорится о строящемся руднике. В этой части схемы показан условный этап возведения корпуса фабрики. О пуске сообщается отдельно.'},event(1985,627),event(1985,628),launch);
 add(mill,'пуск фабрики',1990,'mnog-launch','Газета «Тихоокеанская звезда» указывает день запуска золотоизвлекательной фабрики — 29 декабря 1990 года. Первое золото относится уже к следующему году.',works,{last:1990,dateLabel:'29 декабря 1990 года',constructionEvent:true},launch,event(1991,693));
 story(1990,'mnog-launch','29 декабря запустили золотоизвлекательную фабрику в Многовершинном.',launch,mill);
 amend(gold,{sheet:works,note:'В 1991 году фабрика дала первое золото. Эту дату подтверждает и «Дальневосточный капитал». На схеме остаётся тот же корпус, который запустили в декабре 1990 года. Место и облик исторического здания требуют заводского плана.'},event(1991,693),firstGold,launch);
 const factory=[2.92,-.42,3.92,2.24,0];
 stop(industry,outcrop,'Кварцевая сопка',1954,'trench',[-3.13,-.41,3.35,2.72,-9]);
 stop(industry,field,'Золото в руде',1959,'survey',[-3.13,-.41,3.35,2.72,-9]);
 stop(industry,'rural-mine-directorate','Дирекция рудника',1979,'office',[.08,2.68,1.28,.72,18]);
 stop(industry,build,'Первый кирпич фабрики',1979,'footing',factory,-24,'Закладка фабрики');
 stop(industry,pit,'Рудник и карьеры',1980,'quarry',[-3.13,-.41,3.35,2.72,-9],-20,'Карьер');
 stop(industry,middle,'Строительство ГОКа',1985,'iron',factory);
 stop(industry,mill,'Пуск фабрики',1990,'goldmill',factory);
 stop(industry,gold,'Первое золото',1991,'goldmill',factory);
 link(field,['К лагерю геологов',camp]);link(build,['Летняя дорога от Чли · 1967','chronicle-chlya-geologists-road-1967'],['Мост через Лигу · 1989','liga-bridge-1989']);
 link('chronicle-chlya-geologists-road-1967',['Открытие дороги и закладка фабрики · 1979',build]);
 link('liga-bridge-1989',['Открытие рабочего движения · 1979',build]);
 link('priority-518-red',['К месту назначения · Многовершинный',lower]);
 link(lower,['Вертолётная площадка в Красном · 1974','priority-518-red'],['Регулярные авиарейсы · 1981',local(593)]);
 link(local(593),['Воздушный мост из Красного · 1974','priority-518-red']);
 link(hq,['Лаборатория на Флотской · 1975','flotskaya-lab']);
 link(pit,['На золотоизвлекательную фабрику',mill]);link(gold,['История рудника',pit]);
 // Remove old settlement-wide fallbacks that would jump into the wrong year.
 connect(1962,1010,camp,field);connect(1963,1012,camp,field);
 connect(1964,1013,field,old);connect(1966,1015,fire);connect(1967,449,lower);
 connect(1973,1020,local(1020),field);connect(1980,587,pit,build);connect(1985,627,middle,pit);
 connect(1986,1062,grids,'grid-nikolaevsk-mnogovershinny-1985');
 const stages=[[old,fire],[build,middle,mill,gold],[outcrop,field,pit],[home,school(1969),school(1973),school(1979),school(1987)]];
 for(const list of stages.slice(1))for(const id of list)get(id).mnogStages=list;
 for(const route of routes)for(const [id] of route.stops){
  if(id===power)continue;
  const e=get(id);
  if(!e.p&&!e.landmarkLine)e.mapAction='Показать примерное место · '+e.mapLabel;
 }
 for(const r of routes)villageGuide.routes.push(r);
 for(const [src,dest] of [[stops,villageGuide.stops],[models,villageGuide.models],[many,villageGuide.many]])
  for(const [id,v] of src)dest.set(id,v);
 return {main,upper,works,sheets,routes,stops,models,many,station,power,old,fire,stages,lower,hq,pupils,industry,local}
})();
