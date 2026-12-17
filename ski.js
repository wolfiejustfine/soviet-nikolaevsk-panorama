'use strict';
// The ice is an illustration, deliberately without a district coordinate.
// Settlement origins, surveyed footprints and illustrative models stay separate.
const ski=(()=>{
 const W='ice1941',A='astrakhanovka',R='rozhd',L='aleevka',M='makarovka',sheets=new Set([W,A,R,L,M]);
 const get=id=>byId.get(id);
 const history=['Совет муниципальных образований края · история поселения','https://cmokhv.ru/municipalities/223/'];
 const guide=['Справочник «Административно-территориальное устройство Хабаровского края. 1938–2009» · Николаевский район','https://ru.djvu.online/file/XLsCQNXDpRBrc'];
 const cite=(y,n)=>['Летопись · '+y+' · № '+n,yearURL(y,n)];
 const press=(y,n,p)=>['«Красный маяк» · '+y+', № '+Number(n)+', с. '+p,'https://sun.tsu.ru/mminfo/2021/000471289/'+y+'/'+y+'_'+n+'.pdf#page='+p];
 const papers=[[1941,'012',2],[1941,'007',4],[1948,'255',2],[1941,'001',3],[1941,'073',2],[1948,'170',1],[1941,'018',3],[1941,'143',2]];
 const charts=[outskirts.scan,['AMS · Погиби, NN 54-11','https://commons.wikimedia.org/wiki/File:USSR_map_NN_54-11_Pogibi.jpg'],
  ...[102,115,103].map(n=>['N-54-'+n+' · местность на 1991 год','https://satmaps.info/map.php?s=100k&map=n-54-'+n]),...papers.map(row=>press(...row))];
 const [ams,cape,west,south,east,report,weights,workers,badge,hay,catchDay,classroom,ballot]=charts;
 const diary=cite(1941,1152),farm=cite(1990,681);
 const scene=(name,land=[])=>({name,w:48,d:48,land,piers:[],roads:[],streams:[],footprints:[]});
 survey.sheets[W]=scene('У мыса Пронге · зимовка на льду');
 survey.sheets[A]=scene('Астрахановка · схема у мыса Гиляк',[[[-220,-210],[-28,-22],[-11,-7],[-5,-4.9],[-1.2,-4.15],[1,-4.4],[2.65,-6.2],[2.05,-2.4],[2.3,.16],[3.22,3.8],[3.61,8.5],[21,230],[-220,230]]]);
 survey.sheets[R]=scene('Рождественское · схема на лимане',[[[-250,44],[-22,.3],[-9,-2.1],[-3,-2.92],[1,-2.6],[3.64,-1.89],[5.3,-2.35],[6.06,-.83],[8,7.36],[71,260],[-250,260]]]);
 const added=[],journal=new Map(),stops=new Map(),keys=new Map();
 function revise(id,note,evidence=[],attrs={}){
  const e=get(id),links=new Map();
  for(const item of [...evidence,...e.evidence||[]])if(!links.has(item[1]))links.set(item[1],item);
  Object.assign(e,{note,evidence:[...links.values()]},attrs);
  // Only synchronise editorial records. Numbered entries reproduce the chronicle.
  if(typeof e.record==='string'&&!e.registryAddress){
   const row=chronicle.years[e.year].find(r=>r.id===e.record);
   if(row){row.text=e.name+'. '+note;if(e.evidence.length){row.url=e.evidence[0][1];row.sourceLabel=e.evidence[0][0]}}
  }
  return e
 }
 function add(id,year,sheet,name,note,evidence,attrs={}){
  const record='source-'+id,xy=[0,0];
  const e={id,record,sheet,year,last:year,xy,radius:5,mapSize:13,searchOnSelection:true,name,note,mapLabel:name,evidence,...attrs};
  chronicle.years[year].push({id:record,text:name+'. '+note,placeLinks:[id],url:evidence[0][1],sourceLabel:evidence[0][0]});
  byId.set(id,e);survey.entries.push(e);added.push(e);return e
 }
 const info={noStructure:true},onMap={...info,overviewOnly:true,searchOnSelection:false};
 const ship=add('kingisepp-ice-1941',1941,W,'«Кингисепп» · 6 января','Учащиеся школы морского ученичества пришли к зимующему пароходу. По летописи, от берега его отделяли 800 метров льда. Команда парохода под началом капитана Василевского поблагодарила ребят за выступление. Где именно стоял пароход и в каком помещении проходил вечер, неизвестно.',[diary,report,south],{dateLabel:'6 января 1941 года',keywords:'кингисепп капитан василевский зимовка пароход за мысом пронге лыжный поход'});
 const group=add('ski-party-1941',1941,W,'Одиннадцать лыжников','В город вернулись одиннадцать учащихся. «Красный маяк» сообщает о переходе на 75 км до места зимовки. В летописи по дневнику участников приведена другая величина — 140 км за весь поход 4–8 января. Точных расстояний между сёлами у нас нет.',[report,diary],{dateLabel:'4–8 января 1941 года',keywords:'лыжи лыжники 75 140 кросс'});
 const firstA=add('astrakhanovka-list-1926',1926,A,'Астрахановка · центр сельсовета','В перечне 1926 года рядом с Астрахановкой встречаются Кукля, Дуйка, Зубаревская Падь и Первый Номер. В списке 1934 года остались Астрахановка и Малый Амурчик. Точная дата образования сельсовета неизвестна.',[guide,ams],{last:1934});
 revise('rural-astrakhanovka','В описи № 2 сохранились документы за 1935–1969 годы. Сам сельсовет упоминается уже в 1926 году. В 1939 году ему передали территорию упразднённого Куклинского сельсовета. Адрес конторы неизвестен.',[guide,workers]);
 revise('astrakhanovka-fishing-station','В перечне фонда Р-606 рядом с названием «Алеевская» указано село Астрахановка. Здесь мы и показываем станцию. В фонде сохранились документы за 1940–1952 годы. Где стояли мастерские, пока неизвестно.',[...get('astrakhanovka-fishing-station').evidence,workers,west],{keywords:'алеевская мрс моторно рыболовная станция'});
 revise('astrakhanka-ski-1941','В пересказе дневника встречается название Астраханка. Летопись отождествляет её с Астрахановкой. На двух картах село лежит на правом берегу Амура между мысами Вассэ и Гиляк. Точку остановки лыжников и место выступления мы не знаем.',[diary,ams,west],{sheet:A,xy:[0,0],radius:5,name:'Астраханка · остановка лыжников',evidence:[diary,ams,west]});
 const measure=add('astrakhanovka-scales-1941',1941,A,'Астрахановка · поверка весов','В газетном объявлении на январь и февраль 1941 года Астрахановка попала в один список с Сергеевкой, Маго и Красным. Проверке подлежали весы, гири и другие меры. В объявлении дан адрес управления в городе. Место поверки в самом селе неизвестно.',[weights],info);
 const repair=add('astrakhanovka-repairs-1948',1948,A,'Судоремонт Алеевской МРС','В пункте 43 газетного списка назван начальник судоремонта Алеевской МРС. Следом, под номером 44, идёт секретарь Астрахановского сельсовета. Газета называет людей и их должности. Место ремонта судов на берегу показано условно.',[workers,...get('astrakhanovka-fishing-station').evidence]);
 const divide=add('astrakhanovka-divide-1960',1960,A,'Как появился Подгорненский сельсовет','30 декабря решением № 690 из Астрахановского сельсовета вывели Куклю, Константиновку, Зубаревскую Падь и Горбазу № 1. На этой территории образовали Подгорненский сельсовет.',[guide],info);
 const union=add('astrakhanovka-union-1970',1970,A,'Астрахановка · объединение сельсоветов','17 сентября 1970 года решением № 559 Астрахановский и Подгорненский сельсоветы объединили под названием Подгорненский. На карте 1991 года Астрахановка подписана как нежилая. Когда уехали последние жители, эти два источника не уточняют.',[guide,west],info);
 const labelA=add('astrakhanovka-map-1991',1991,A,'Астрахановка на карте 1991 года','Мыс Вассэ выступает в Амур севернее села. Если двигаться вдоль берега к югу, за Астрахановкой виден мыс Гиляк. У названия села стоит помета «нежил.».',[west,ams],onMap);
 const firstR=add('rozhd-center-1926',1926,R,'Рождественское · центр сельсовета','В 1926 году сельсовет объединял Невельскую, Пронгабе и Рождественское. В перечне 1934 года указаны два села — Рождественское и Невельское.',[guide,cape],{last:1966});
 revise('rozhd-kolkhoz-1933','За 1933–1968 годы в фонде Р-325-Н есть документы колхоза имени Ильича. На листе NN 54-11 между Пронгабе и Невельским видна подпись Il’ich. Этого недостаточно, чтобы определить участок правления или точное место клуба.',[...get('rozhd-kolkhoz-1933').evidence,cape],{last:1968});
 revise('rozhd-ski-1941','Газета называет Рождественское одним из двух сёл, где участники похода дали вечера самодеятельности. В программе поездки были хор и струнный оркестр. Где именно играли в Рождественском, в клубе или в избе, пока неизвестно.',[report,diary,south],{keywords:'клуб изба колхозника хор струнный оркестр концерт агитбригада'});
 const mergeR=add('rozhd-merge-1966',1966,R,'Рождественское · объединение сельсоветов','8 декабря решением № 684 Рождественский сельсовет объединили с Нижнепронгенским. Центр общего сельсовета находился в Нижнем Пронге. Само село Рождественское ещё числилось в списках.',[guide],info);
 const endR=add('rozhd-register-1969',1969,R,'Рождественское · исключение из учёта','26 июня 1969 года решением № 392 Рождественское исключили из учёта населённых пунктов. На карте 1991 года название сохранилось у мыса Нале. Перед ним стоит сокращение «ур.» — урочище.',[guide,south],info);
 const tract=add('rozhd-tract-1991',1991,R,'Урочище у мыса Нале','К западу от мыса Нале на берегу лимана читается «ур. Рождественское». Масштаб карты позволяет найти берег, но определить положение клуба на нём пока нельзя.',[south],onMap);
 const firstL=add('aleevka-list-1926',1926,L,'Алеевка · два похожих названия','В составе Алексеевского сельсовета в 1926 году отдельно записаны Алеевка и Алексеевское. На более поздней карте по разные стороны мыса Пронге читаются Алеевка и Алексеевка. При чтении газет легко спутать соседние сёла.',[guide,south],{last:1939});
 revise('aleevka-mikoyan-1940','Первые документы колхоза имени Микояна в фонде Р-325-Н относятся к 1940 году, последние — к 1963-му. На листе NN 54-11 у мыса Пронге есть подпись Kolkhoz Imeni Mikoyana. Адрес правления и год основания пока не установлены.',[...get('aleevka-mikoyan-1940').evidence,badge,cape],{last:1963});
 const award=add('aleevka-barskaya-1941',1941,L,'Пелагея Барская · «Рыбак-отличник»','В первом номере газеты за 1941 год напечатана заметка о вручении Пелагее Ивановне Барской значка «Рыбак-отличник». Она работала в рыболовецкой бригаде колхоза имени Микояна в Алеевке. Дата вручения в заметке не указана.',[badge],{...info,keywords:'пелагея ивановна барская значок рыбак отличник награда'});
 revise('aleevka-ski-1941','Алеевка и Рождественское названы в заметке о выступлениях лыжников. В летописи упомянуты сельские клубы и изба колхозника. Неизвестно, в каком селе была эта изба. Здесь показан один из возможных интерьеров.',[report,diary,south],{keywords:'концерт изба колхозника лыжники струнный оркестр'});
 const loan=add('aleevka-hay-1941',1941,L,'Алеевка · сено для Нижнего Пронге','В заметке об артели имени Микояна говорится о двух с половиной тоннах сена. Правление отпустило его взаймы стройке и рыбкоопу соседнего Нижнего Пронге. Место хранения сена в заметке не названо.',[hay,south]);
 const fish=add('aleevka-keta-1948',1948,L,'Алеевка · первые восемь центнеров','26 августа из Алеевки сообщили о начале лова осенней кеты. В тот день артель сдала восемь центнеров лосося на приёмный плот комбината Нижнее Пронге. В той же заметке 1 371 центнер — план дополнительной добычи до конца года.',[catchDay,south],{keywords:'артель кета лосось приёмный плот путина'});
 const twoL=add('aleevka-list-1970',1970,L,'Алеевка и Алексеевка · 1970','Справочник перечисляет Алеевку и Алексеевку по отдельности. Обе вместе с Нижним Пронге и Джаоре входили в Нижнепронгенский сельсовет. На карте мыса можно сверить расположение всех трёх соседних сёл.',[guide,south],info);
 revise('aleevka-blukher-1990','Отделение в Алеевке вошло в восстановленный колхоз имени Блюхера вместе с Макаровкой и Оремифом. Сведений о том, где размещалась контора и когда само отделение начало работу, пока нет.',[history,farm]);
 const firstM=add('makarovka-center-1926',1926,M,'Макаровка · у мыса Тлангет','К 1926 году Макаровка была центром сельсовета. В его составе встречаются Лангр, Макаровка, Пуер и Семафор. В 1934 году справочник указывает Макаровку и промысел Пуир. Сравните очертания мыса на двух картах.',[guide,ams,east],{last:1939});
 revise('makarovka-krasny-mayak-1932','В фонде Р-325-Н сохранились документы колхоза «Красный маяк» за 1932–1954 годы. В газете с таким же названием в 1941 году напечатали фамилии колхозников, вошедших в участковую комиссию. Место двора и год основания колхоза неизвестны.',[...get('makarovka-krasny-mayak-1932').evidence,ballot],{last:1954});
 const endM=add('makarovka-puir-1939',1939,M,'Макаровка · передача территории Пуиру','16 сентября Макаровский сельсовет упразднили. Его территория перешла Пуирскому сельсовету. Через два года в газете появятся сведения о начальной школе и избирательной комиссии Макаровки.',[guide,ballot,classroom],info);
 const school=add('makarovka-school-1941',1941,M,'Макаровка · начальная школа','В обзоре работы школ за первое полугодие упомянута учительница начальной школы села Макаровка по фамилии Щербакова. Статья подтверждает работу школы в это время. Когда её открыли и на каком участке стояло здание, пока неизвестно.',[classroom,east],{keywords:'начальная школа учительница щербакова'});
 const poll=add('makarovka-poll-1941',1941,M,'Макаровка · участок № 8','В состав комиссии вошли представители колхоза «Красный маяк». Среди них Андрей Канавин, Прокопий Воропаев и Евдокия Тарасова. Секретарём указана Ефросинья Щербакова. Совпадение фамилии с учительницей ещё не доказывает, что это один человек.',[ballot,classroom],{...info,keywords:'канавин воропаев тарасова ефросинья щербакова'});
 revise('makarovka-blukher-1990','В 1972 году колхоз имени Блюхера объединили с «Ленинцем». В 1990-м колхоз вновь создали. В него вошли отделения Макаровки, Оремифа и Алеевки. В Иннокентьевке и Сахаровке продолжал работать «Ленинец». Адрес отделения в Макаровке неизвестен.',[history,farm]);
 const capeM=add('makarovka-map-1991',1991,M,'Макаровка · застройка на берегу','На карте 1991 года полоса застройки тянется от мыса на юго-запад вдоль побережья. К северу от мыса лежит остров Белякова. Отдельно опознать школу по знакам застройки нельзя.',[east,ams],onMap);
 events.push(...added);events.sort((a,b)=>a.year-b.year);
 const routes=[
  {id:'ski',title:'Поход',sheet:W,year:1941,base:1941,center:[.06,.1],scale:.48,angle:14,map:'news',
   subtitle:'По льду к «Кингисеппу»',lead:'4–8 января 1941 года. Одиннадцать учащихся идут на лыжах к зимующему пароходу. В сёлах по пути звучат хор и струнный оркестр.',
   stops:[[ship.id,'Пароход «Кингисепп»','steamer'],[group.id,'Переход по льду','skiers']]},
  {id:'ski/astrakhanovka',title:'Астрахановка',sheet:A,year:1948,base:1941,center:[-.1,.36],scale:.78,angle:9,map:'cape',
   subtitle:'Алеевская станция на Амуре',lead:'Почему Алеевская моторно-рыболовная станция отмечена в Астрахановке? Посмотрите перечень фонда Р-606 и откройте газетный список работников за 1948 год.',
   stops:[[firstA.id,'Первый перечень','right'],['rural-astrakhanovka','Сельсовет','board'],['astrakhanovka-fishing-station','Алеевская МРС','station'],['astrakhanka-ski-1941','Астраханка в дневнике','stop'],[measure.id,'Весы и гири','scale'],[repair.id,'Судоремонт','repair'],[divide.id,'Разделение сельсовета','split'],[union.id,'Объединение','join'],[labelA.id,'Помета «нежил.»','empty']]},
  {id:'ski/rozhd',title:'Рождественское',sheet:R,year:1941,base:1933,center:[.25,.25],scale:.77,angle:-11,map:'tract',
   subtitle:'Вечер самодеятельности',lead:'Загляните в сельский клуб и найдите на карте урочище у мыса Нале. Узнайте, почему село и сельсовет исчезли из списков в разные годы.',
   stops:[[firstR.id,'Сельсовет у лимана','center'],['rozhd-kolkhoz-1933','Колхоз имени Ильича','ilyich'],['rozhd-ski-1941','Вечер в селе','concert'],[mergeR.id,'Общий сельсовет','merge'],[endR.id,'Исключение села из учёта','end'],[tract.id,'Урочище на карте','tract']]},
  {id:'ski/aleevka',title:'Алеевка',sheet:L,year:1981,base:1941,center:[.3,.3],scale:.94,angle:-10,map:'villages',
   subtitle:'Артель, награда и дом на Севастопольской',lead:'Прочитайте о рыбачке Пелагее Барской и первом улове осенней кеты. Найдите дом на Севастопольской и сравните названия двух сёл по сторонам мыса.',
   stops:[[firstL.id,'Алеевка в списке','early'],['aleevka-mikoyan-1940','Артель Микояна','mikoyan'],[award.id,'Награда Пелагеи Барской','badge'],['aleevka-ski-1941','Вечер у рыбаков','hut'],[loan.id,'Сено для соседей','hay'],[fish.id,'Восемь центнеров кеты','catch'],[twoL.id,'Два похожих названия','two'],['house-176742604','Севастопольская, 5','five'],['aleevka-blukher-1990','Отделение в Алеевке','branch']]},
  {id:'ski/makarovka',title:'Макаровка',sheet:M,year:1941,base:1934,center:[.3,.1],scale:.87,angle:9,map:'point',
   subtitle:'Школа и «Красный маяк»',lead:'Макаровка лежит севернее. С походом её не связываем. Здесь можно войти в начальную школу, найти в газете членов комиссии и проследить судьбу отделения колхоза имени Блюхера.',
   stops:[[firstM.id,'Центр сельсовета','cape'],['makarovka-krasny-mayak-1932','Колхоз «Красный маяк»','mayak'],[endM.id,'В составе Пуирского','puir'],[school.id,'Класс учительницы Щербаковой','class'],[poll.id,'Участок № 8','poll'],['makarovka-blukher-1990','Отделение в Макаровке','north'],[capeM.id,'Берег на карте','point']]}
 ];
 for(const route of routes){
  route.group='ski';
  route.stops=route.stops.map(([id,label,key],i)=>{
   const e=get(id),stop={id,route,key,label,year:e.year,i};
   stops.set(id,stop);keys.set(key,stop);villageGuide.stops.set(id,stop);return [id,label,e.year]
  });
  villageGuide.routes.push(route)
 }
 function bind(y,n,...items){
  const row=chronicle.years[y].find(r=>r.id===n);
  row.placeLinks=[...new Set([...items.map(k=>keys.get(k).id),...row.placeLinks||[]])];journal.set(n,row.placeLinks)
 }
 bind(1941,1152,'stop','concert','hut','steamer','skiers');
 bind(1990,681,'branch','north');
 const shared=journal.get(681);
 if(!shared.includes('oremif-blukher-1990'))shared.splice(2,0,'oremif-blukher-1990');
 inno.journal.set(681,shared);
 function model(key,kind,x,z,w,d,bearing,angle=24,short){
  const stop=keys.get(key),e=get(stop.id),label=short||stop.label;
  const ref={id:e.id,key:'village-'+kind,site:[w,d,bearing],angle,short:label,village:true};
  if(e.p)ref.known=true;
  else{
   e.sketch=[x,z];
   if(e.radius)e.radius=Math.max(e.radius,Math.ceil(Math.hypot(x-e.xy[0],z-e.xy[1])+Math.hypot(w,d)*.5))
  }
  e.mapLabel=label;villageGuide.models.set(e.id,ref)
 }
 function home(key){
  const e=get(keys.get(key).id),[a,b,c]=e.p,L=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]);
  const [u,v]=L(a,b)>L(b,c)?[a,b]:[b,c],angle=Math.atan2(v[1]-u[1],v[0]-u[0])*180/Math.PI;
  model(key,L(u,v)>.52?'longhut':'shorthut',...e.xy,L(u,v),Math.min(L(a,b),L(b,c)),angle,22)
 }
 model('steamer','wintership',-.29,-.38,3.57,1.12,-6,16);
 model('skiers','skiers',.93,1.06,1.66,.86,6,-18);
 model('right','homestead',-1.6,.96,1.36,.97,19);
 model('board','soviet',-1.6,.96,.96,.62,19);
 model('station','mechanic',.95,.5,1.47,.96,13);
 model('stop','skiers',-.74,-1.52,1.73,.95,17,-12);
 model('repair','slip',2.24,2.1,1.62,1.05,70,-33);
 model('center','soviet',-1.65,.83,1.01,.71,14);
 model('ilyich','timberoffice',1.45,.63,1.28,.81,12);
 model('concert','concert',.12,-1.14,1.61,1.05,11,23);
 model('early','homestead',-2,.01,1.61,.96,-28);
 model('mikoyan','cooperage',-2,.01,1.46,.92,-28);
 model('hut','winterhut',1.11,1.95,1.14,.86,-32,-14);
 model('hay','barn',-3.72,1.47,1.35,.96,-28);
 model('catch','catch',-3.01,-2.5,2.18,1.26,-29);
 model('branch','timberoffice',-1.51,-.14,1.12,.73,-30);
 home('five');
 model('cape','soviet',-1.76,-1.76,.94,.62,23);
 model('mayak','cooperage',1.69,.06,1.42,.97,24);
 model('class','riverclass',-2.26,.24,1.07,.72,25,18);
 model('north','timberoffice',2.36,-1.22,1.08,.7,24);
 return {routes,stops,keys,charts,papers,journal,sheets,added}
})();
