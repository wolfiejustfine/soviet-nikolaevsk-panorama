'use strict';
// Run after places.js in both editions. Keep survey anchors separate from
// illustrative 3D sites and chronology dates separate from the display text.
const outskirts=(()=>{
 const local='https://wolfiejustfine.github.io/nikolaevsk-sovet/';
 const cite=(year,n)=>['Летопись · '+year+' · № '+n,yearURL(year,n)];
 const history=['История Красносельского поселения', 'https://cmokhv.ru/municipalities/130/'];
 const farm=['ГАХК · фонд Р-683-Н, опись 1','https://guides.rusarchives.ru/funds/74/gosudarstvennoe-selskohozyaystvennoe-predpriyatie-pticesovhoz-nikolaevskiy-1938-2004-gg'];
 const orgs=['Перечень организаций и архивных документов',local+'orgs.html'];
 const scan=['Лист NN 54-8 · 1950','https://commons.wikimedia.org/wiki/File:USSR_map_NN_54-8_Nikolayevsk-na-Amure.jpg'];
 const collectives=['ГАХК · колхозы Николаевского района','https://guides.rusarchives.ru/terms/74/11965/selskoe-hozyaystvo'];
 const red='priority-346-red',half='priority-346-polovinka',club='locality-red-377';
 const agri='priority-140-city',bird=polovinkaPoultry.id;
 const newRecords=[],get=id=>byId.get(id);
 function point(id,year,record,name,note,props){
  const e={id,name,year,last:year,record,note,xy:[0,0],radius:11,mapSize:28,searchOnSelection:true,
   noStructure:true,mapLabel:name.split(' · ').at(-1),mapAction:'Показать район поиска',...props};
  byId.set(id,e);survey.entries.push(e);newRecords.push(e)
 }
 const note='Грунтовая дорога упомянута в хозяйственном описании района за 1935–1939 годы. В летописи указан конец этого периода. Место отсчёта километров и год постройки дороги неизвестны.';
 point('road-sergeevka',1939,1056,'Николаевск — Сергеевка · 6 км',
  note+' Ориентир на западном береговом участке взят по подписи Sergeyevskoye на более позднем листе. До окончания строительства полосы оставалось два года.',
  {xy:cityPoint(140.648,53.148),radius:24,mapLabel:'К Сергеевке · ориентир',keywords:'грунтовая дорога Сергеевка 1935 1939',evidence:[scan,cite(1941,190)]});
 point('road-krasnoe',1939,1056,'Николаевск — Красное · 9,2 км',
  note+' На листе 1950 года дорогу можно проследить вдоль левого берега Амура. Её изгибы в 1930-е могли быть другими.',
  {sheet:'red',radius:19,mapLabel:'К Красному · ориентир',keywords:'грунтовая дорога Красное 1935 1939',evidence:[scan]});
 point('bus-krasnoe',1956,347,'Автобус из Николаевска в Красное',
  'Регулярные рейсы между городом и селом начались в начале 1950-х. Летопись поместила рассказ под 1956 годом. Где садились пассажиры и останавливался ли тогда автобус на Половинке, пока неизвестно. Цена в 25 копеек относится к городскому маршруту.',
  {sheet:'red',radius:19,dateLabel:'Начало 1950-х',mapLabel:'Красное · место остановки неизвестно',keywords:'автобус Красное Половинка пригородный рейс Николаевск 1956',evidence:[cite(1950,278)]});
 point('red-school-cinema',1956,348,'Красное · «Юный киномеханик»',
  'К концу 1950-х в Красносельской школе можно было научиться показывать узкоплёночные фильмы. Кружковцы получали удостоверения. Участие школьников в работе передвижки № 487 в летописи не упомянуто.',
  {sheet:'red',radius:18,dateLabel:'Конец 1950-х',mapLabel:'Красносельская школа · кружок',keywords:'кино кинопередвижка школьный кружок кинопроектор',relatedPlaces:[['Школа в 1954 году','red-school-1954']]});
 const renamed='nikolaevsk-poultry-1965';
 chronicle.years[1965].push({id:renamed,text:'В декабре Николаевский-на-Амуре овощеводческий совхоз получил название птицеводческого. Место птичников в описании фонда не указано.',sourceLabel:farm[0],url:farm[1],placeLinks:[renamed]});
 point(renamed,1965,renamed,'Николаевский птицеводческий совхоз',
  'В декабре 1965 года совхоз, созданный в 1938-м, переименовали в птицеводческий. В архивной описи стоит искать документы на отдельные участки. Связь совхоза с фермой на Половинке пока не установлена.',
  {xy:[...get(agri).xy],radius:33,mapLabel:'Николаевск · ориентир по городу',dateLabel:'Декабрь 1965',keywords:'птицесовхоз Николаевский переименование овощесовхоз Р-683-Н',evidence:[orgs,cite(1938,140),cite(1975,530),cite(1985,645)]});
 events.push(...newRecords);events.sort((a,b)=>a.year-b.year);
 const link=(y,n,...ids)=>{
  const row=chronicle.years[y].find(r=>r.id===n);
  row.placeLinks=[...new Set([...ids,...row.placeLinks||[]])]
 };
 link(1939,1056,'road-sergeevka','road-krasnoe');
 link(1950,278,flourEnd.id,breadEnd.id);
 link(1956,346,red,half);
 link(1956,347,'bus-krasnoe');
 link(1956,348,'red-school-cinema');
 Object.assign(get(red),{name:'Красное · Кинопередвижка № 487',
  note:'В 1950–1960-е годы кино в два села привозили киномеханик Геннадий Макарович Грачков и моторист Василий Васильевич Соколкин. В 1959 году они заняли первое место в социалистическом соревновании. Точный адрес сеансов в Красном неизвестен.'});
 Object.assign(get(half),{name:'Половинка · Кинопередвижка № 487',
  note:'Жители Половинки смотрели фильмы той же передвижки, которая обслуживала Красное. В источниках не названы помещение, расписание и способ перевозки аппарата. На двух схемах показана одна и та же передвижка.'});
 for(const id of [red,half])Object.assign(get(id),{
  dateLabel:'1950–1960-е',keywords:'кино киноустановка показ кинопроектор Грачков Геннадий Макарович Соколкин Василий Васильевич 1956 1959 487',evidence:[history,cite(1956,346)],
  relatedPlaces:[id===red?['Та же передвижка в Половинке',half]:['Та же передвижка в Красном',red],['Кружок при школе','red-school-cinema']]});
 Object.assign(get(club),{last:1981,
  note:'В 1959 году сельскую библиотеку разместили в новом клубе с печным отоплением. До этого читатели приходили в красный уголок лесозавода. Подтверждения, что здесь шли сеансы № 487, пока нет. С 1982 года показан новый Дом культуры. Судьба старого здания неизвестна.',
  evidence:[history,cite(1959,377),cite(1982,602)],relatedPlaces:[['1953 · Библиотека при лесозаводе','red-library-sawmill'],['1979 · Советская, 45','red-library-1979'],['1982 · Новый Дом культуры','red-club']]});
 Object.assign(polovinkaPoultry,{keywords:'Половинки птицеферма птичник птицесовхоз Наталья Сорокина',
  note:'Наталья Сорокина вспоминает большую птицеферму в Половинке, между городом и Красным. Годы работы, участок и владелец неизвестны. В летописи упомянут птичник среди строек 1973–1983 годов, но его адреса там нет.',
  evidence:[[polovinkaPoultry.sourceLabel,polovinkaPoultry.sourceURL],farm,cite(1983,611),cite(1991,695)],
  relatedPlaces:[['1965 · Переименование совхоза',renamed],['1985 · Плавучий кормозавод','orgs-feed-vessel']]});
 for(const id of ['polovinka-krasny-pogranichnik-1932','polovinka-krasny-partizan-1934']){
  const e=get(id),first=id.endsWith('1932');
  Object.assign(e,{dateLabel:first?'Документы 1932–1954':'Документы 1934–1935',last:first?1954:1935,
   evidence:[collectives],note:'В путеводителе по архиву края по этому колхозу '+(first?'указаны три дела за 1932–1954 годы':'указано одно дело за 1934–1935 годы')+'. На шкале отмечен период документов. Когда колхоз основали и где стояли его постройки, пока неизвестно.'})
 }
 // Reuse the registered IDs. These sites are miniature illustrations only.
 function model(id,kind,label,x,z,w,d,bearing,angle=-26){
  const e=get(id);e.sketch=[x,z];e.mapLabel=label;
  e.radius=Math.max(e.radius,Math.ceil(Math.hypot(x-e.xy[0],z-e.xy[1])+Math.hypot(w,d)*.5));
  villageGuide.models.set(id,{id,key:'village-'+kind,site:[w,d,bearing],angle,short:label,village:true})
 }
 model(red,'cinema','Передвижка № 487',-2,-3.45,.64,.65,23,-31);
 model(half,'cinema','Передвижка № 487',-1.85,-1.35,.64,.65,24,-31);
 model(club,'villagehall','Клуб и библиотека',-2.17,-2.05,1.08,.64,22);
 model(bird,'poultry','Птичник · без даты',1.84,.32,2.1,1.21,24);
 model('polovinka-krasny-pogranichnik-1932','homestead','Красный пограничник',-2.4,.15,1.14,.77,24);
 model('polovinka-krasny-partizan-1934','barn','Красный партизан',1.35,1.9,1.18,.66,24);
 const groups={
  road:{title:'Дороги',year:1939,lead:'В 1935–1939 годах из города вели две грунтовые дороги. До Сергеевки считали 6 км, до Красного — 9,2 км. Пунктир показывает направления по более поздней карте.',stops:[
   ['west','road-sergeevka','К Сергеевке','6 км на запад','1939'],
   ['east','road-krasnoe','В Красное','9,2 км вдоль Амура','1939'],
   ['mill',flourEnd.id,'От Мельзавода','Первый городской маршрут','1950'],
   ['bread',breadEnd.id,'До Хлебокомбината','Проезд стоил 25 копеек','1950'],
   ['bus','bus-krasnoe','Автобус в Красное','Пригородное сообщение','Начало 1950-х']
  ]},
  cinema:{title:'Кино № 487',year:1956,lead:'Геннадий Грачков показывал фильмы, Василий Соколкин отвечал за мотор. Они обслуживали два села. Откройте любую из первых двух сцен и включите проектор.',stops:[
   ['screen',red,'Кино в Красном','Киномеханик и моторист','1950–1960-е'],
   ['show',half,'Кино на Половинке','Та же передвижка в другом селе','1950–1960-е'],
   ['school','red-school-cinema','«Юный киномеханик»','Кружок при школе','Конец 1950-х'],
   ['club',club,'Клуб с печным отоплением','Переезд библиотеки','1959']
  ]},
  polovinka:{title:'Половинка',year:1934,lead:'В архиве сохранились дела двух колхозов. Годы у их названий показывают, за какой период есть документы. Птицеферму помнят жители, но дата её открытия неизвестна.',stops:[
   ['border','polovinka-krasny-pogranichnik-1932','«Красный пограничник»','Документы колхоза','1932–1954'],
   ['partisan','polovinka-krasny-partizan-1934','«Красный партизан»','Документы колхоза','1934–1935'],
   ['farm',bird,'Птицеферма','Воспоминания жительницы','Без даты'],
   ['sovkhoz',agri,'Пригородный совхоз','История хозяйства у города','1938'],
   ['name',renamed,'Птицеводческий совхоз','Новое название','1965'],
   ['feed','orgs-feed-vessel','Плавучий кормозавод','Витаминная мука для совхоза','1985']
  ]}
 };
 const title='Дороги вдоль Амура',prefix='#roads',byKey=new Map(),byPlace=new Map();
 for(const [chapter,section] of Object.entries(groups)){
  section.stops=section.stops.map(([key,id,label,sub,date],index)=>{
   const stop={key,id,label,sub,date,index,chapter};
   byKey.set(key,stop);byPlace.set(id,stop);return stop
  })
 }
 return {red,half,bird,scan,groups,title,prefix,byKey,byPlace}
})();
