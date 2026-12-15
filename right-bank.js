'use strict';
// Right bank of the Amur. Shared evidence for the panorama and the atlas.
// A sketch is an illustration, independent of the source location (xy or p).
const rightBank=(()=>{
 const K='konstantinovka',P='podgornoe',school='konst-school-1984',old='konst-first-school';
 const yard='priority-267-podgornoe',repair='podgornoe-shipyard',pier='podgornoe-om5';
 const council='archive-konstantinovka-council',village='archive-podgornoe-council';
 const logging='konst-logging',electric='konstantinovka-industries-1990',music='locality-konstantinovka-682';
 const joinery='konst-wood',roads='konst-roads',first='podgornoe-first-number';
 const get=id=>[...survey.entries,...batch.entries].find(e=>e.id===id);
 const event=(year,id)=>['Летопись · '+year+' · № '+id,'https://wolfiejustfine.github.io/nikolaevsk-sovet/'+year+'.html#e'+id];
 const org=['Архивный перечень предприятий и учреждений','https://wolfiejustfine.github.io/nikolaevsk-sovet/orgs.html#arch'];
 const history=['Историческая справка администрации поселения','https://konstantinofka.ru/vizitnaya-kartochka/istoricheskaya-spravka.html'];
 const district=['Совет муниципальных образований края · история поселения','https://cmokhv.ru/municipalities/129/'];
 const plan=['Современный план двух сёл · ориентир','https://konstantinofka.ru/content/vagno/pzz/%D0%9A%D0%B0%D1%80%D1%82%D0%B0%20%D0%B3%D1%80%D0%B0%D0%B4%D0%BE%D1%81%D1%82%D1%80%D0%BE%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%B7%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F%20%D0%9A%D0%BE%D0%BD%D1%81%D1%82%D0%B0%D0%BD.%D0%A1%D0%9F.pdf#page=1'];
 const schoolRef=['Школьная летопись · с 1929 года','https://konstantinovka.khbschool.ru/?section_id=8'];
 const archive=['Архив в Николаевске · фонд Р-5, леспромхоз','https://kazaknikol.ru/fondy-kollekcii'];
 const calendar=['Краевая хроника · 17 декабря 1970 года','https://www.fessl.ru/docs-downloads/2021/04_21/AKCH.pdf#page=17'];
 const register=['Архивный путеводитель · П-1885, 1952–1983','https://guides.rusarchives.ru/terms/75/12074/vodnogo'];
 const schedule=['Расписание на 1982–1983 годы · лист 102','https://djvu.online/file/IBgbPJQai2TSD'];
 const essay=['История города · филиалы музыкальной школы','https://fessl.ru/docs-downloads/kraeved/NNA165/Hisspr.pdf#page=26'];
 const ferry=['История города · паромная переправа 1999 года','https://www.kulturanaukadv.ru/docs-downloads/kraeved/NNA165/Hisspr.pdf#page=29'];
 const kl=[-1.95,-.54],pl=[0,0];
 function add(id,sheet,name,year,record,note,evidence,extra={}){
  const e={id,sheet,name,year,record,note,evidence,xy:sheet===K?[...kl]:[...pl],radius:8,mapSize:26,searchOnSelection:true,...extra};
  batch.entries.push(e);return e
 }
 function story(year,id,text,[sourceLabel,url],...placeLinks){
  chronicle.years[year].push({id,text,sourceLabel,url,placeLinks})
 }
 function link(id,...items){
  const e=get(id);
  (e.relatedPlaces??=[]).push(...items)
 }
 const many=new Map();
 function connect(y,id,targets){
  const row=chronicle.years[y].find(r=>r.id===id);
  row.placeLinks=[...new Set([...targets,...row.placeLinks||[]])];
  many.set(id,row.placeLinks)
 }
 // In both applications the historical right-bank sheet used to be a solid square.
 // Clip the OSM shoreline in amur-geography.js to the landing, register it against
 // the local road sketch, and stop the two access tracks at the water's edge.
 const sheet=batch.sheets[P]||survey.sheets[P];
 sheet.landAreas=[[[[35.245, 55.76], [35.669, 53.954], [35.138, 53.529], [34.82, 52.572], [33.333, 50.341], [31.953, 44.709], [31.21, 40.14], [29.936, 36.846], [28.98, 32.808], [28.343, 31.533], [25.476, 27.283], [20.486, 21.652], [13.266, 12.621], [6.79, 6.034], [5.515, 3.06], [5.197, 0.722], [5.303, -0.127], [6.471, -1.19], [6.577, -1.615], [5.622, -2.677], [3.923, -3.633], [2.967, -4.589], [3.073, -5.333], [1.375, -5.227], [-0.43, -6.289], [-1.174, -6.289], [-1.917, -5.439], [-2.448, -5.439], [-2.66, -6.076], [-4.465, -6.501], [-5.421, -5.97], [-6.058, -6.076], [-6.589, -6.82], [-6.482, -7.457], [-4.677, -9.37], [-4.359, -9.157], [-3.828, -9.582], [-3.934, -10.326], [-4.253, -10.326], [-7.332, -7.351], [-9.137, -7.139], [-11.367, -7.67], [-12.959, -9.263], [-14.764, -9.794], [-18.693, -12.238], [-27.718, -15.956], [-31.434, -16.699], [-33.451, -18.505], [-37.698, -19.992], [-45.024, -23.179], [-50.97, -24.984], [-59.1, -26.541], [-59.1, 57.64], [35.479, 57.64], [35.245, 55.76]]]];
 sheet.roads[0][2]=[sheet.roads[0][2][0],[-13.795,-9.352]];
 sheet.roads[5][2]=[sheet.roads[5][2][0],[-6.638,-7.438]];
 sheet.baseLabel='Современный берег Амура · привязка условная';

 add(old,K,'Константиновка · первая школа',1929,'konst-school-start',
 'Начальную школу открыли 1 октября 1929 года. В 1956/57 учебном году она стала семилетней, в 1961/62 — восьмилетней. Тогда в ней учились 75 детей. Где в эти годы проходили занятия и сколько раз менялось здание, неизвестно. Один условный дом обозначает раннюю историю школы.',
 [schoolRef,event(1984,618)],{last:1983,dateLabel:'1929 · 1956/57 · 1961/62',also:['konst-school-seven','konst-school-eight'],years:[1929,1956,1961]});
 story(1929,'konst-school-start','1 октября в Константиновке открыли начальную школу. Её первым директором был М. М. Елистратов.',schoolRef,old);
 story(1956,'konst-school-seven','В 1956/57 учебном году школа Константиновки стала семилетней.',schoolRef,old);
 story(1961,'konst-school-eight','Восьмилетняя школа Константиновки в 1961/62 учебном году насчитывала 75 учеников.',schoolRef,old);
 const modern=get(school);
 Object.assign(modern,{years:[1984,1985],dateLabel:'1984 · 1985',also:[...modern.also||[],'konst-school-secondary'],
  note:'В 1984 году Николаевский леспромхоз сдал новый корпус на 320 мест. С 1 сентября 1985 года школа стала средней по решению горисполкома № 433. Контур на Строительной, 3а соответствует современному зданию. Точный облик фасада 1984 года неизвестен.'});
 modern.evidence.push(event(1984,618));
 story(1985,'konst-school-secondary','С 1 сентября школа Константиновки стала средней. Новый корпус был сдан годом раньше.',schoolRef,school);
 link(old,['Новый корпус · 1984',school]);link(school,['История школы с 1929 года',old],['Николаевский леспромхоз',logging]);
 get(music).evidence.push(essay);
 get(music).note='В 1990 году в Константиновке открыли филиал Николаевской-на-Амуре музыкальной школы. Это подтверждает и очерк об истории города. Где проходили занятия, не установлено. Условная модель обозначает филиал, отдельное здание не подтверждено.';
 get('konstantinovka-krasny-oktyabr-1951').dateLabel='Документы за 1951–1954 годы';
 const homes=housingRegistry.houses.filter(h=>h.sheet===K&&h.year===1977&&h.basis==='Постройка')
  .sort((a,b)=>a.address.localeCompare(b.address,'ru',{numeric:true})).map(h=>'house-'+h.way);
 const home='house-293696086';
 connect(1977,1034,[home,...homes]);

 const industries=[event(1990,686),event(1990,682)];
 add(logging,K,'Константиновка · Николаевский леспромхоз',1984,'konst-timber-1984',
  'Архив называет Константиновку в заголовке фонда Р-5. В 1984 году леспромхоз сдал здесь школу. Это первая датированная связь с селом в этой карточке. Летопись относит организацию предприятия к 1969 году, краевая хроника — к 17 декабря 1970-го. В 1970 году управление находилось в бывшей гостинице в городе. Место производственной базы в селе неизвестно.',
  [archive,schoolRef,calendar,event(1969,460),event(1970,477),...industries],
  {keywords:'Нижнеамурсклес Дальлеспром заготовка леса экспорт древесина',dateLabel:'1984 · обзор начала 1990-х',years:[1984,1990],also:[682,686]});
 story(1984,'konst-timber-1984','Николаевский леспромхоз сдал здание школы в Константиновке. В архиве название села указано в заголовке фонда предприятия.',schoolRef,logging,school);
 link(logging,['1969 · организация по летописи','chronicle-nikolaevsk-forestry'],['1970 · управление в городе','locality-city-477'],['1984 · школьный корпус',school]);
 for(const id of ['locality-city-477','chronicle-nikolaevsk-forestry']){
  const e=get(id);e.evidence.push(calendar,archive);
  if(id==='chronicle-nikolaevsk-forestry')e.note='По записи № 460 леспромхоз организовали в 1969 году. Краевая хроника датирует образование предприятия 17 декабря 1970 года. Уточнить расхождение поможет приказ о создании. В городе показан общий ориентир.';
 }
 const overview='Обзор начала 1990-х';
 const works=get(electric);
 Object.assign(works,{name:'Константиновка · электротехнический цех',dateLabel:overview,also:[682],
  keywords:'ремонт трансформаторов двигатели генераторы филиал судостроительный номерной завод НСЗ',
  note:'Филиал Николаевского-на-Амуре судостроительного завода выпускал и ремонтировал трансформаторы, электродвигатели и генераторные установки. В фонде Р-637-Н № 3 относится к городскому заводу, объединённому с судоверфью в 1959 году. Номер сельского цеха, его адрес и дата пуска остаются неизвестными. На шкале указан год обзора.'});
 works.evidence.push(event(1990,682));
 add(joinery,K,'Константиновка · переработка древесины',1990,686,
  'В начале 1990-х в селе было несколько предприятий по переработке леса. На карте их обозначает один условный двор. Названия, число предприятий и расположение корпусов требуют проверки.',industries,{dateLabel:overview,also:[682],keywords:'лесопереработка пилорама лесопильный деревообработка'});
 add(roads,K,'Константиновка · дорожное управление',1990,686,
  'В обзоре хозяйства села названо дорожное строительно-ремонтное управление. Гараж и двор иллюстрируют его работу. Номер управления, место базы и год ввода корпусов в источнике не указаны.',industries,{dateLabel:overview,also:[682],keywords:'ДРСУ дорожники строительство ремонт дорог'});
 const branches=[logging,joinery,electric,roads];
 connect(1990,682,[music,...branches]);connect(1990,686,branches);
 for(const id of branches)link(id,...branches.filter(x=>x!==id).map(x=>[get(x).name.split(' · ')[1],x]));

 const aliases='Горбаза № 1 Горбаза 1 Горбаза №1 Первый номер Первом Номере Подгорное';
 add(first,P,'Горбаза № 1 · Первый Номер',1936,'podgornoe-name-1936',
  'В справке поселения Первый Номер упомянут среди населённых пунктов Астрахановского сельсовета. Указом от 2 февраля 1961 года Горбазу № 1 переименовали в Подгорное. Пунктир показывает местность. Дата основания посёлка и границы его ранней застройки требуют уточнения.',
  [history,district,plan],{noStructure:true,keywords:aliases,years:[1936,1961],dateLabel:'1936 · 2 февраля 1961',also:['podgornoe-name-1961'],namesByYear:{1961:'Горбаза № 1 получает название Подгорное'}});
 story(1936,'podgornoe-name-1936','В истории Астрахановского сельсовета упоминается Первый Номер, он же Горбаза № 1. Сейчас это Подгорное.',history,first);
 story(1961,'podgornoe-name-1961','2 февраля Горбаза № 1 получила название Подгорное.',history,first);
 const mech=get(yard);
 Object.assign(mech,{name:'Первый Номер · механический завод',last:1958,keywords:aliases+' мехмастерская ТСК',dateLabel:'1949 · до преобразования в 1959',
  note:'В 1949 году на Первом Номере на базе мехмастерской ТСК организовали механический завод. В архивном перечне 1959 год разделяет два названия предприятия. На карте показана одна условная площадка. План цехов и место выхода к Амуру пока не найдены.',
  evidence:[event(1949,267),org,register,history,plan]});
 add(repair,P,'Подгорное · судоремонтный завод',1959,'podgornoe-repair',
  'С 1959 года завод в перечне проходит как судоремонтный. Фонд П-1885 содержит документы партийной организации завода «Дальремлестехники» за 1952–1983 годы. Эти даты относятся к делам фонда. Корпуса и спуск к воде показаны условно. Это предприятие правого берега, городской завод № 3 описан отдельно.',
  [org,register,event(1949,267),plan],{xy:[...mech.xy],radius:9,dateLabel:'С 1959 года · до конца шкалы',keywords:aliases+' Дальремлестехника судоремзавод судоремонт мастерская Дальлеспром',years:[1959,1982,1991]});
 link(yard,['Судоремонтный завод с 1959 года',repair]);
 link(repair,['Мехмастерская ТСК · 1949',yard],['Завод № 3 в Николаевске','locality-city-212']);
 story(1959,'podgornoe-repair','В перечне архивных дел механический завод на Первом Номере с 1959 года назван судоремонтным.',org,repair);
 const former=get(village),next=get(council);
 chronicle.years[1957].find(row=>row.id===village).text='Подгорненский сельсовет. В архивном перечне под этим названием собраны документы за 1957–1976 годы. Горбаза № 1 стала центром сельсовета 30 декабря 1960 года, а в 1961 году получила название Подгорное.';
 chronicle.years[1977].find(row=>row.id===council).text='Константиновский сельсовет. В архивном перечне под этим названием собраны документы за 1977–1991 годы. Центр сельсовета перенесли из Подгорного в Константиновку 13 июня 1985 года.';
 Object.assign(former,{last:1985,siteFrom:1960,years:[1957,1960,1961,1985],keywords:aliases+' сельсовет исполком',namesByYear:{1960:'Горбаза № 1 · центр сельсовета'},
  dateLabel:'Фонд с 1957 · центр в 1960–1985',also:['podgornoe-council-1960','konst-transfer-1985'],
  note:'Архивный перечень начинается в 1957 году. Решение № 90 от 30 декабря 1960 года называет центром нового сельсовета Горбазу № 1. В 1961-м её переименовали в Подгорное. Здесь центр оставался до 13 июня 1985 года. Адрес здания неизвестен.',evidence:[history,district,org]});
 Object.assign(next,{siteFrom:1985,years:[1977,1985,1991],keywords:'Перенос сельсовета исполком Подгорное',
  dateLabel:'Перечень с 1977 · перенос в 1985',also:['konst-transfer-1985'],
  note:'13 июня 1985 года центр перенесли из Подгорного в Константиновку. Тогда же сельсовет переименовали в Константиновский. В перечне документов под этим названием указан период с 1977 года. Адрес конторы не установлен.',evidence:[history,district,org]});
 link(village,['Переезд в Константиновку · 1985',council]);link(council,['Прежний центр · Подгорное',village]);
 story(1960,'podgornoe-council-1960','30 декабря центром нового сельсовета стала Горбаза № 1. В его состав вошла и Константиновка.',history,village);
 story(1985,'konst-transfer-1985','13 июня центр сельсовета перенесли из Подгорного в Константиновку. Подгорненский сельсовет стал Константиновским.',history,village,council);
 connect(1985,'konst-transfer-1985',[village,council]);
 add(pier,P,'Подгорное · пристань ОМ-5',1982,'podgornoe-timetable',
  'Летнее расписание 1982–1983 годов связывает Николаевск и Подгорное. Теплоход проходил 5 км за полчаса. Известны пункты маршрута. Точное место высадки, форма причала и путь по воде условны. Современная паромная переправа описана отдельно и относится к 1999 году.',
  [schedule,ferry,plan],{xy:[1.55,-4.73],radius:5,attestedYears:[1982,1983],dateLabel:'Навигация 1982–1983',also:['podgornoe-timetable-83'],keywords:aliases+' ОМ5 ОМ-5 теплоход пристань причал пассажирская линия переправа расписание'});
 for(const y of [1982,1983])story(y,y===1982?'podgornoe-timetable':'podgornoe-timetable-83','В навигацию ОМ-5 ходит из Николаевска в Подгорное. По расписанию утренний рейс отправляется в 10:00, прибытие в 10:30.',schedule,pier);

 const routes=[
  {id:K,sheet:K,title:'Константиновка',subtitle:'Школа, лесники и заводской цех',center:[-1.15,1.3],year:1990,base:1977,angle:-12,scale:1.55,stops:[
   [old,'Первая школа',1929],['konstantinovka-krasny-oktyabr-1951','Колхоз «Красный Октябрь»',1951],
   [home,'Жилые дома · Строительная, 2',1977],['konst-club-1980','Здание Дома культуры',1980],
   [school,'Школа на 320 мест',1984],[logging,'Леспромхоз',1984],[council,'Сельсовет',1985],
   [music,'Филиал музыкальной школы',1990],[joinery,'Переработка древесины',1990],[electric,'Электротехнический цех',1990],[roads,'Дорожное управление',1990]
  ]},
  {id:P,sheet:P,title:'Подгорное',subtitle:'От Первого Номера до пристани',center:[-.45,-2.62],year:1982,base:1949,angle:-13,scale:.82,stops:[
   [first,'Горбаза № 1',1936],[yard,'Механический завод',1949],[repair,'Судоремонтный завод',1959],[village,'Подгорненский сельсовет',1960],[pier,'Пристань ОМ-5',1982]
  ]}
 ];
 const stops=new Map(),models=new Map();
 for(const route of routes)route.stops.forEach(([id,label,year],i)=>{
  stops.set(id,{route,label,year,i});
  if(id===home)return;
  const e=get(id);
  e.keywords=[route.title,label,e.keywords||''].join(' ');
 });
 function model(id,kind,x,z,w,d,bearing,angle=-26){
  const e=get(id),label=stops.get(id).label;
  if(e&&!e.p)e.sketch=[x,z];
  if(e)e.mapLabel=label;
  models.set(id,{id,key:'village-'+kind,site:[w,d,bearing],angle,short:label,village:true,known:!e||!!e.p})
 }
 model(old,'earlyclass',-4.1,-3.3,.96,.58,38);
 model('konstantinovka-krasny-oktyabr-1951','farm',-3.67,2.29,1.26,.78,38);
 model(home,'flats',0,0,1.12,.46,-52,26);
 model('konst-club-1980','club',0,0,1.39,.63,38);
 model(school,'campus',0,0,2.44,1.49,-54,23);
 model(logging,'timber',-6.46,-2.92,1.7,1.13,38);
 model(council,'soviet',-.13,2.03,.98,.56,38);
 model(music,'music',1.55,3.8,.76,.49,38);
 model(joinery,'lumber',-7.68,2.36,1.56,1,39);
 model(electric,'electro',-4,-.17,1.4,.95,37);
 model(roads,'depot',-3,5.04,1.4,.86,37);
 model(yard,'mechanic',-.7,-4.37,2.39,1.22,10,26);
 model(repair,'slip',-.7,-4.37,2.39,1.22,10,23);
 model(village,'office',1.58,-.14,1.1,.64,15);
 model(pier,'landing',1.91,-5.43,1.72,.94,-4,23);
 return {routes,stops,models,many,homes,home,pier,first,K,P,repair,yard}
})();
const villageGuide={
 routes:[...krasnoe.routes,...rightBank.routes],
 stops:new Map([...krasnoe.stops,...rightBank.stops]),
 many:new Map([...krasnoe.many,...rightBank.many]),
 models:new Map([...krasnoe.models,...rightBank.models])
};
