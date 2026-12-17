'use strict';
// Each settlement retains its local survey origin. Illustrative positions are
// separate from chart pixels, registry addresses and measured footprints.
const strait=(()=>{
 const L='lazarev',N='nigir',V='vidanovo',sheets=new Set([L,N,V]);
 const get=id=>byId.get(id);
 const village=['История рабочего посёлка Лазарев','https://cmokhv.ru/municipalities/125/'];
 const history=['История Нигирского поселения','https://xn--c1ajbrs6e.xn--p1ai/poselenie/istoriya-poseleniya/'];
 const archive=['Архив Хабаровского края · фонд Р-293-Н','https://guides.rusarchives.ru/node/18586'];
 const books=['Николаевская районная библиотека · юбилей в 2015 году','https://www.niklibrary.ru/news/60-letnij-yubilej-lazarevskoj-biblioteki'];
 const plan=['Генплан Нигирского поселения · экспликация','https://www.xn--c1ajbrs6e.xn--p1ai/upload/iblock/799/7993da8c021000d03e81616eec8eae5f.jpg'];
 const cite=(year,n)=>['Летопись · '+year+' · № '+n,yearURL(year,n)];
 const chart=(key,year)=>[key.toUpperCase()+' · '+year,'https://satmaps.info/map.php?s=100k&map='+key];
 const charts=[chart('n-54-140','1990–1999'),chart('n-54-139','1990'),chart('m-54-007','1987'),plan];
 const added=[],journal=new Map(),stops=new Map(),keys=new Map();
 function revise(id,note,evidence=[],attrs={}){
  const e=get(id);
  Object.assign(e,{note,evidence:[...evidence,...e.evidence||[]]},attrs);
  return e
 }
 function add(id,year,sheet,xy,name,note,evidence,attrs={}){
  const record='source-'+id;
  const e={id,record,sheet,year,last:year,xy,radius:5,mapSize:13,searchOnSelection:true,
    name,note,mapLabel:name,evidence,...attrs};
  chronicle.years[year].push({id:record,text:note,placeLinks:[id],url:evidence[0][1],sourceLabel:evidence[0][0]});
  byId.set(id,e);survey.entries.push(e);added.push(e);return e
 }
 function moment(e,year,key,text,source){
  const id='source-'+key;
  chronicle.years[year].push({id,text,placeLinks:[e.id],url:source[1],sourceLabel:source[0]});
  (e.also??=[]).push(id)
 }
 const pierWork=add('lazarev-pier-works',1951,L,[...get('lazarev-port-1953').xy],'Мыс Лазарева · строительство причалов','В 1951 году начали строить тоннель под проливом Невельского. Во время этих работ на берегу возводили причалы. При создании порта ему передали сооружения стройки. Год начала работ именно на этом участке и конструкция первого настила неизвестны.',[village,archive],{last:1952,dateLabel:'Стройка 1951–1953 годов',landmarkLine:get('lazarev-port-1953').landmarkLine});
 const port=revise('lazarev-port-1953','Приказ от 21 июня 1953 года № 9-п создал морской порт на базе сооружений строительства № 6. По летописи порт вступил в строй в 1953 году. В истории посёлка началом работы назван 1954 год. В гавани перегружали главным образом круглый лес. Берег показан по современной съёмке, длина и оснащение первого причала неизвестны.',
  [archive,cite(1953,316),village,cite(1980,1120),charts[0]],{keywords:'мыс Лазарева лесоэкспортная база порт Стесенко 1954 1969 1979 1983 круглый лес гавань'});
 moment(port,1954,'lazarev-trade','В истории посёлка начало работы торгового порта отнесено к 1954 году. В летописи указан 1953 год.',village);
 moment(port,1969,'lazarev-inventor','Старшего инженера Лазаревского порта А. Стесенко наградили на ВДНХ за разработку торцевального станка.',village);
 moment(port,1983,'lazarev-base','В марте и апреле порт переименовали в Лазаревскую лесоэкспортную базу. Приказом от 28 декабря № 343 её объединили с Лазаревским леспромхозом.',archive);
 port.also.push(1120);
 const barge=add('lazarev-barge-1979',1979,L,[...port.xy],'Лазарев · плашкоуты портового флота','В итогах за 1979 год упомянуты А. И. Шилов, В. А. Высоцкий и А. И. Цветенко. Они предложили новый способ постановки плашкоутов на зимовку. Расходы на обслуживание сократились втрое. На схеме показан условный плашкоут у причала. Место зимовки и внешний вид судов неизвестны.',[cite(1980,1120),archive],{dateLabel:'Итоги 1979 года · запись 1980 года',landmarkLine:port.landmarkLine,keywords:'плашкоут Лазарев отгрузка леса портовый флот Шилов Высоцкий Цветенко'});

 revise('priority-337-lazarev','В 1955 году открылась библиотека при торговом порту на мысе Лазарева. Районная библиотека ведёт историю Лазаревского филиала с того же года. По истории посёлка, поселковая библиотека открылась в 1956-м. Где выдавали книги и шла ли речь об одном учреждении, предстоит установить.',[books,village],{last:1956,keywords:'Лазарев порт книги читальня библиотека 1955 1956'});
 moment(get('priority-337-lazarev'),1956,'lazarev-reading','История Лазарева сообщает об открытии поселковой библиотеки. В летописи за 1955 год упомянута портовая библиотека.',village);
 revise('locality-lazarev-691','В 1991 году в посёлке Лазарев открыли детскую музыкальную школу. В летописи нет адреса или описания помещения. Музыкальный класс с пианино показывает, как мог выглядеть урок. Состав инструментов неизвестен.',[cite(1991,691)],{keywords:'Лазарев класс пианино ноты музыкальная школа ДМШ'});
 revise('priority-620-lazarev','В 1985 году три районные больницы в Лазареве, Маго и Многовершинном вместе располагали 175 койками. Число мест именно в Лазареве в сводке не указано. История посёлка относит строительство больничного комплекса к 1970-м годам.',[cite(1985,620),village],{last:1985});
 const arts=add('lazarev-sailors-club',1979,L,[8.3,46.3],'Лазарев · Дом культуры моряков','В 1970-е годы в Лазареве построили Дом культуры моряков. Здесь работал тренер по боксу Г. Я. Старовойтов. На шкале выбран конец десятилетия. Дата открытия и точное место пока неизвестны. В Николаевске был свой Дом культуры моряков, связанный со стройкой тоннеля.',[village,cite(1957,351)],{dateLabel:'1970-е годы',keywords:'Лазарев Дом культуры моряков бокс Старовойтов'});
 const early=revise('priority-301-nigir','В 1951 году организовали Нигирский леспромхоз. По истории поселения, первые 18 человек приехали по направлению треста «Комсомольсклес». Люди жили в палатках, затем поставили склад, укрытия для ремонта машин и бараки для семей. Точное место первых построек неизвестно.',[history,charts[1]],{keywords:'Нигирь Комсомольсклес 18 человек первые палатки леспромхоз'});
 const foundation=revise('nigir-construction-by-1952-map','К началу 1952 года в леспромхозе было 400 рабочих. В Нигире заложили школу, библиотеку, клуб на 200 мест, больницу, детские учреждения, гараж, магазин и столовую. Источник прямо сообщает о вводе ретранслятора. Для остальных построек даты ввода неизвестны.',[history],{last:1952,dateLabel:'К началу 1952 года'});
 const homes=add('nigir-duplex-1952',1952,N,[-.6,1.3],'Нигирь · жильё первых лесозаготовителей','К началу 1952 года в посёлке заложили дома на две квартиры. Семейных рабочих до этого селили в бараках. Адреса и год заселения домов неизвестны.',[history],{dateLabel:'К началу 1952 года'});
 const council=revise('archive-nigir-council','29 декабря 1956 года решением № 494 образован сельсовет с центром в Малом Нигире. Документы в архивной описи начинаются в 1957 году. Решением № 392 от 26 июля 1969 года Большой и Малый Нигирь объединили. К 1 января 1974 года в сельсовет входили Нигирь и Виданово. Место конторы неизвестно.',[history],{year:1956,recordYear:1957,dateLabel:'Сельсовет с 1956 года',keywords:'Малый Нигирь Большой Нигирь Решающий Переправа Виданово Третий городок Склады Невельского 1969'});
 moment(council,1956,'nigir-formation','Образован Нигирский сельсовет. Его центром стал Малый Нигирь.',history);
 moment(council,1969,'nigir-union','26 июля Большой и Малый Нигирь объединили в одно село Нигирь.',history);
 const wood=add('nigir-brigade-1966',1966,N,[-.6,1.3],'Нигирь · бригада Г. А. Шпилевого','Бригада Г. А. Шпилевого осваивала разработку делян узкими лентами. За декабрь 1966 года лесозаготовители дали на 311 кубометров больше плана. Штабеля на схеме иллюстрируют работу бригады. Место деляны неизвестно.',[history],{keywords:'Нигирь Шпилевой узкие ленты лесозаготовки 936 1247'});
 const store=add('nigir-wood-1990',1990,N,[-34,-7],'Нигирь · склад леса на карте','К северо-западу от жилой застройки, возле дороги, стоит подпись «скл. леса». На листе показана местность в 1990 году. По нему нельзя установить, стояли ли здесь первые мастерские и контора леспромхоза в 1951-м. В панораме видны обе части села. Положение склада отмечено только на самом листе.',[charts[1],plan,history],{noStructure:true,overviewOnly:true,searchOnSelection:false,mapSize:101,radius:39,keywords:'Нигирь склад леса база леспромхоз 1990'});
 revise('locality-nigir-554','В 1977 году библиотеку Нигиря ещё строили. В Виданове здание к этому времени уже было готово. Паспорт клуба на Центральной, 15 указывает 1978 год. Документ, связывающий эту стройку с нынешним зданием, пока не найден.',[cite(1977,554),plan],{last:1977});
 const club=get('nigir-club-1978');
 revise(club.id,'На Центральной, 15 находятся клуб и библиотека. В паспорте клуба указан 1978 год постройки. В экспликации генплана клуб и библиотека обозначены общим номером 6. Год переезда библиотеки в это здание неизвестен.',[plan]);
 const two=add('vidanovo-council-1974',1974,V,[0,0],'Виданово и Нигирь · два села','К 1 января 1974 года сельсовет объединял Нигирь и Виданово. В истории поселения упомянуты два участка Лазаревского леспромхоза. В Виданове перечислены восьмилетняя школа, библиотека, клуб, детский сад и фельдшерско-акушерский пункт. Даты их открытия в этом перечне не указаны.',[history,plan],{noStructure:true,keywords:'Виданово Нигирь сельсовет восьмилетняя школа ФАП клуб детский сад лесоучасток'});
 revise('priority-337-vidanovo','В 1955 году при лесоучастке Виданово создали библиотеку. Та же запись называет ещё две библиотеки, при рыбозаводе Пуир и при торговом порту Лазарева. Где именно в Виданове выдавали книги в 1955 году, неизвестно.',[cite(1955,337),history],{last:1955});
 revise('locality-vidanovo-554','Летопись за 1977 год сообщает о готовом здании библиотеки в Виданове. Библиотека при лесоучастке упомянута ещё в 1955 году. Связь между двумя помещениями не прослежена. На генплане номер 6 относится к Нигирю. По этому плану адрес библиотеки в Виданове установить нельзя.',[cite(1977,554),cite(1955,337),plan],{keywords:'Виданово лесоучасток библиотека читальный зал 1977'});
 events.push(...added);events.sort((a,b)=>a.year-b.year);
 const routes=[
  {id:'strait',title:'Порт',sheet:L,year:1979,base:1951,center:[-3.85,-1.47],angle:87,scale:.51,map:'harbour',
   subtitle:'Мыс Лазарева',lead:'Здесь собирались проложить тоннель на Сахалин. После остановки стройки причалы достались морскому порту. У причала можно проследить его историю до 1983 года.',
   stops:[
    ['lazarev-tunnel-directorate','Управление стройки № 6','tunnel'],
    [pierWork.id,'Первые причалы','piles'],[port.id,'Морской порт мыса Лазарева','pier'],
    ['priority-337-lazarev','Книги для портовиков','port-books'],
    ['orgs-forest-lazarev','Лазаревский леспромхоз','logging'],
    ['archive-lazarev-workers-supply','Отдел рабочего снабжения','supplies'],
    [barge.id,'Плашкоуты портового флота','barge'],['orgs-lazarev-rafting','Рейд морской сплотки','rafting']
   ]},
  {id:'strait/town',title:'Лазарев',sheet:L,year:1991,base:1973,center:[14.2,44.9],angle:2,scale:1.55,map:'cape',
   subtitle:'От Пограничной до Лесной',lead:'Начните со школы на Пограничной. К северо-востоку от неё проходит Лесная, где строили жильё для работников леспромхоза. Последняя остановка — музыкальный класс.',
   stops:[
    ['locality-lazarev-479','Жильё в двух посёлках','housing'],
    ['lazarev-leskhoz-1970','Контора лесхоза','forestry'],
    ['lazarev-school-1973','Школа на Пограничной, 12','school'],
    ['address-lazarev-ul-lesnaya-5-1977','Лесная, 5','les5'],
    ['lazarev-forest-nursery','Сад для детей лесозаготовителей','nursery'],
    [arts.id,'Дом культуры моряков','hall'],
    ['address-lazarev-ul-lesnaya-1-1980','Лесная, 1','les1'],
    ['address-lazarev-ul-lesnaya-2-1981','Лесная, 2','les2'],
    ['address-lazarev-ul-lesnaya-6-1982','Лесная, 6','les6'],
    ['priority-620-lazarev','Районная больница','hospital'],
    ['locality-lazarev-691','Детская музыкальная школа','music']
   ]},
  {id:'strait/nigir',title:'Нигирь',sheet:N,year:1978,base:1952,center:[-.5,1.1],angle:0,scale:.88,map:'wood',
   subtitle:'Посёлок лесозаготовителей',lead:'Вначале в Нигире стояли палатки. К началу 1952 года в леспромхозе работали уже 400 человек. На карте 1990 года можно найти склад леса.',
   stops:[
    [early.id,'Первые восемнадцать','camp'],[foundation.id,'Стройки леспромхоза','foundation'],
    [homes.id,'Дом на две квартиры','duplex'],['archive-nigir-workers-supply','Снабжение рабочих','workers'],
    [council.id,'Большой и Малый Нигирь','council'],[wood.id,'Бригада Шпилевого','brigade'],
    ['locality-nigir-554','Строительство библиотеки','building'],[club.id,'Клуб на Центральной, 15','club'],
    [store.id,'Где был склад леса','warehouse']
   ]},
  {id:'strait/vidanovo',title:'Виданово',sheet:V,year:1981,base:1967,center:[-5,.6],angle:0,scale:1.56,map:'village',
   subtitle:'Три улицы и две записи о книгах',lead:'Виданово находится в 16 километрах южнее Нигиря. Выберите улицу, чтобы увидеть дома по реестру. У библиотеки две даты — создание при лесоучастке и строительство здания.',
   stops:[
    ['priority-337-vidanovo','Библиотека лесоучастка','books'],
    ['address-vidanovo-ul-nevel-skogo-1-1967','Невельского, 1','nev1'],
    ['address-vidanovo-ul-tsentral-naya-2-1967','Центральная, 2','central2'],
    ['address-vidanovo-ul-shkol-naya-5-1967','Школьная, 5','school5'],
    ['address-vidanovo-ul-shkol-naya-4-1968','Школьная, 4','school4'],
    ['address-vidanovo-ul-nevel-skogo-8-1969','Невельского, 8','nev8'],
    ['address-vidanovo-ul-nevel-skogo-3-1970','Невельского, 3','nev3'],
    [two.id,'Два села одного сельсовета','villages'],
    ['locality-vidanovo-554','Новое здание библиотеки','library'],
    ['address-vidanovo-ul-tsentral-naya-1-1981','Центральная, 1','central1']
   ]}
 ];
 for(const route of routes){
  route.group='strait';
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
 bind(1955,337,'priority-337-lazarev','priority-337-vidanovo','priority-337-puir');
 bind(1977,554,'locality-vidanovo-554','locality-nigir-554','oremif-library-1977');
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
 model('tunnel','directorate',8.55,43.89,1.34,.86,-2,23,'Строительство № 6');
 model('piles','piles',-3.6,-1.62,2.38,.83,63,29,'Причалы стройки');
 model('pier','forestquay',-3.6,-1.62,2.38,.83,63,29,'Лесной причал');
 model('barge','woodbarge',-4.39,-1.62,2.1,.45,63,29,'Плашкоут');
 model('port-books','bookroom',-1.6,1.79,.93,.58,-20,22,'Портовая библиотека');
 model('logging','timberoffice',10.18,44.9,1.19,.67,-2,27,'Леспромхоз');
 model('supplies','store',9.81,47.96,.74,.56,-66,-30,'Снабжение');
 model('rafting','rafts',-5.67,-1.15,1.56,.63,62,-21,'Сплотка леса');
 model('forestry','office',9.05,43.78,1.12,.62,-2,22,'Лесхоз');
 model('school','capeclass',0,0,2.99,1.51,-1.454716,23,'Пограничная, 12');
 model('les5','flats',19.33,41.86,1.05,.51,-32,23,'Лесная, 5');
 model('nursery','nursery',23.69,39.91,1.04,.67,-15,21,'Детский сад');
 model('hall','cultural',7.29,44.86,1.54,.8,-1,27,'Дом культуры моряков');
 model('les1','flats',17.46,39.48,1.06,.54,-32,24,'Лесная, 1');
 model('les2','flats',21.24,40.54,1.13,.53,-32,-22,'Лесная, 2');
 model('les6','flats',20.23,39.55,1.06,.53,-32,25,'Лесная, 6');
 model('hospital','ward',10.62,49.19,1.69,.75,-15,26,'Больница');
 model('music','pianoroom',6.85,47.57,.94,.59,-2,23,'Музыкальная школа');
 model('camp','tents',-2.67,.66,1.37,.79,37,-25,'Первые палатки');
 model('foundation','frame',-1.68,-.08,1.5,.87,38,-23,'Первые стройки');
 model('duplex','duplex',.2,1.11,.98,.54,37,-23,'Две квартиры');
 model('workers','store',-2.35,1.38,.87,.56,36,-26,'Снабжение');
 model('council','soviet',.69,2.71,1,.6,37,-22,'Сельсовет');
 model('brigade','timber',2.62,-.51,1.6,.89,36,-22,'Лесозаготовки');
 model('building','frame',-1.9,.35,1.33,.79,38,-25,'Стройка библиотеки');
 model('club','nigirhall',0,0,.99,.47,38.060538,-26,'Центральная, 15');
 model('books','reading',.64,-1.25,.84,.51,5,21,'Библиотека при лесоучастке');
 model('nev1','tiny',-13.31,-.42,.84,.47,-75,23,'Невельского, 1');
 model('central2','tiny',-9.17,2.28,.75,.51,-69,25,'Центральная, 2');
 model('school5','tiny',-5.85,1.21,.75,.49,-70,24,'Школьная, 5');
 model('school4','tiny',-6.53,3.8,.77,.48,-72,23,'Школьная, 4');
 model('nev8','tiny',-14.54,-1.69,.77,.47,-75,27,'Невельского, 8');
 model('nev3','tiny',-12.77,-1.66,.74,.48,-75,25,'Невельского, 3');
 model('library','bookroom',.23,.7,.98,.66,7,23,'Библиотека');
 model('central1','tiny',-10.69,1.27,.77,.48,-69,23,'Центральная, 1');
 // Keep the remaining registry sketches alongside their own street, not at
 // its common search anchor. A house number never determines a lot.
 for(const [id,x,z] of [
  ['address-vidanovo-ul-nevel-skogo-2-1967',-14.98,.12],['address-vidanovo-ul-nevel-skogo-5-1967',-13.56,.78],
  ['address-vidanovo-ul-nevel-skogo-10-1967',-13.71,2.07],['address-vidanovo-ul-nevel-skogo-6-1969',-15.29,1.53],
  ['address-vidanovo-ul-nevel-skogo-4-1970',-15.28,2.93],['address-vidanovo-ul-shkol-naya-2-1968',-7.92,2.65],
  ['address-vidanovo-ul-shkol-naya-6-1968',-5.17,-1.57],['archive-lazarev-council',5.49,47.27],
  ['orgs-lazarev-pmk',5.58,44.88],['lazarev-fish-central-1941',7.38,43.05],['lazarev-fish-salting-1943',6.04,43.65],
  ['lazarev-southern-fish-base-1941',10.28,43.51]
 ])get(id).sketch=[x,z];
 for(const id of ['locality-lazarev-1107','lazarev-fish-reorganization-1956','chronicle-lazarev-oil-pipeline-1942'])get(id).noStructure=true;
 return {routes,stops,keys,charts,history,journal,sheets,added}
})();
