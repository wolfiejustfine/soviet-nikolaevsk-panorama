'use strict';
// Separate dated evidence, schematic buildings and the contemporary address grid.
const liman=(()=>{
 const N='nizhnee-pronge',C='chnyrrakh',Z='ozerpakh',T='tneyvakh',P='puir',O='oremif';
 const sheets=new Set([N,C,Z,T,P,O]), get=id=>byId.get(id);
 const grades=[['Отлично',20,'#43bcab'],['Хорошо',9,'#ffb835'],['Посредственно',2,'#83affc'],['Плохо',2,'#f26464']].map(([label,count,color],i,a)=>({label,count,color,end:a.slice(0,i+1).reduce((n,g)=>n+g[1],0)}));
 const cite=(y,n)=>['Летопись · '+y+' · № '+n,yearURL(y,n)];
 const press=(y,n,p)=>['«Красный маяк» · '+y+', № '+Number(n)+', с. '+p,'https://sun.tsu.ru/mminfo/2021/000471289/'+y+'/'+y+'_'+n+'.pdf#page='+p];
 const papers=[[1940,'121',3],[1941,'018',3],[1941,'073',2],[1941,'113',4],[1948,'170',1],[1948,'198',1],[1949,'012',2],[1940,'207',1],[1948,'205',1]];
 const charts=[...[102,103,115].map(n=>['N-54-'+n+' · местность на 1991 год','https://satmaps.info/map.php?s=100k&map=n-54-'+n]),...papers.map(row=>press(...row))];
 const [west,east,south,exam,lessons,labor,training,repairs,loading,roe,power,base]=charts;
 const combined=cite(1970,1082),library=cite(1954,329);
 const added=[],journal=new Map(),stops=new Map(),keys=new Map();
 function add(id,year,sheet,name,note,evidence,record='source-'+id,attrs={}){
  const e={id,record,sheet,year,last:year,xy:[0,0],radius:5,mapSize:13,searchOnSelection:true,name,note,mapLabel:name,evidence,...attrs};
  const rows=chronicle.years[year];
  let row=rows.find(r=>r.id===record);
  if(!row){
   row={id:record,text:name+'. '+note,url:evidence[0][1],sourceLabel:evidence[0][0]};
   rows.push(row)
  }
  row.placeLinks=[...new Set([...(row.placeLinks||[]),id])];
  byId.set(id,e);survey.entries.push(e);added.push(e);return e
 }
 function source(id,...refs){
  const e=get(id),links=new Map();
  for(const item of [...refs,...e.evidence||[]])if(!links.has(item[1]))links.set(item[1],item);
  e.evidence=[...links.values()]
 }
 // The atlas omits industrial dioramas. Load their source cards there as well.
 for(const e of (typeof limanSupplement==='undefined'?[]:limanSupplement)){
  if(get(e.id))continue;
  const {id,year,sheet,name,note,evidence,record}=e;
  add(id,year,sheet,name,note,evidence,record,e)
 }
 const math=get('chronicle-school-1940');
 math.name='Нижнее Пронге · 33 работы по арифметике';
 math.note='28 мая 1940 года «Красный маяк» напечатал результаты письменной работы четвёртого класса. В классе Петросянц работу написали 33 ученика. Адрес школы того времени неизвестен.';
 source(math.id,exam,cite(1940,1073));
 const catch1924=get('locality-chnyrrakh-1079');
 catch1924.last=1936;
 source(catch1924.id,cite(1924,1079),cite(1932,1080));
 get('chronicle-chnyrrakh-fish-factory').last=1969;
 add('ch-director-1932',1932,C,'Чныррах · директор промысла','С 1 марта директором промысла назначен С. Л. Бермант. Это одно из ранних документальных свидетельств. Дату основания промысла старожилы относили к 1924 году.',[cite(1932,1080),cite(1924,1079)],1080,{xy:[-9.7,3.4],noStructure:true});
 add('pronge-combine-1970',1970,N,'Нижнее Пронге · реорганизация','Бывший рыбокомбинат Нижнего Пронге вошёл в Нижне-Амурский рыбокомбинат. Центральной базой нового предприятия стал Чныррах. Из записи о реорганизации нельзя установить, в каких цехах тогда продолжалась работа.',[combined,south],1082,{xy:[-1.42,-9.39]});
 add('puir-primary-1941',1941,P,'Пуир · начальная школа','В обзоре работы молодых учителей газета упоминает Вавилову, учительницу начальной школы Пуира. Семь лет спустя на страницах газеты появляется семилетка. Занимали ли они одно здание, неизвестно.',[lessons,repairs]);
 add('oz-history-1941',1941,Z,'Озерпах · на уроке истории','В старших классах средней школы историю вела Богданова. Она готовила наглядные пособия к урокам. Газета оценила успеваемость по её предмету в 85–90 %. Данных об общем числе школьников в заметке нет.',[lessons]);
 add('oz-evening-1968',1968,Z,'Озерпах · вечер поэзии','В сентябре Рутен Аёшин подарил библиотеке «Ветры». В книге семь стихотворений. Поэт оставил надпись «Библиотеке от её пусть не читателя, но почитателя». Дата вечера сохранилась в этой надписи. Точное помещение неизвестно.',[library],undefined,{noStructure:true,xy:[0,0],radius:8});
 add('or-training-1941',1941,O,'Оремиф · план открытия школы ФЗО','16 мая КрайТАСС сообщил о предстоящем открытии школы фабрично-заводского обучения в Оремифе. В школах ФЗО края занятия планировали начать 1 июля. Заметка не подтверждает, что в Оремифе они начались.',[training,cite(1939,166)],'oremif-fzo-plan',{noStructure:true,xy:[-1,5]});
 add('pronge-roe-1949',1949,N,'Нижнее Пронге · партия икры','Из Нижнего Пронге на хранение в Тнейвах доставили свыше 500 бочек икры. О судьбе партии газета рассказала 18 января 1949 года. Время самой перевозки и маршрут судна не указаны.',[roe],undefined,{noStructure:true,xy:[-1.42,-9.39]});
 const hike=ski.journal.get(1152);
 if(hike&&!hike.includes('pronge-ski-1941'))hike.push('pronge-ski-1941');
 const jobs=[['oz',Z,'Озерпах',120],['pr',N,'Нижнее Пронге',100],['pu',P,'Пуир',75],['tn',T,'Тнейвах',32],['or',O,'Оремиф',18]];
 for(const [code,sheet,name,n] of jobs){
  const plan=['oz','pr','pu'].includes(code);
  add(code+'-work-1941',1941,sheet,name+(plan?' · набор на путину':' · договоры на путину'),
   plan?'К массовому ходу рыбы на предприятии планировали привлечь к работе '+n+' домохозяек. Фактическое число вышедших на работу газета не приводит.':
   (sheet===T?'На рыбозаводе Тнейвах':'На рыбобазе Оремиф')+' к моменту публикации заключили '+n+' договор'+(n===32?'а':'ов')+' с домохозяйками. Газета отдельно сообщает о планах других предприятий.',[labor],undefined,{noStructure:true})
 }
 for(const [id,item] of Object.entries({'puir-school-1948':repairs,'tneyvakh-packing-1948':loading,'tneyvakh-ice-1949':roe,'oremif-fishbase-1941':base,'fish-base-power-1940':power,'chnyrrakh-fish-combine-1970':combined,'ozerpakh-fish-base-1970':combined,'ozerpakh-library-1954':library}))source(id,item);
 get('tneyvakh-ice-1949').note+=' После переработки 112 центнеров икры сдали как нестандартную продукцию, остальную партию отнесли к низшим сортам.';
 source('priority-620-ozerpakh',cite(1985,620));
 get('priority-620-ozerpakh').note='В 1985 году в Озерпахе и Чле работали участковые больницы. На них вместе приходилось 60 коек. Сколько мест было в каждом селе, сводка не уточняет. Участок больницы в Озерпахе неизвестен.';
 events.push(...added);events.sort((a,b)=>a.year-b.year);
 const routes=[
 {id:'liman',title:'Нижнее Пронге',sheet:N,year:1940,base:1939,center:[-1.7,-1],scale:1.04,angle:-16,map:'exam',
 subtitle:'Четвёртый класс и консервный завод',lead:'В 1940 году в школе писали работу по арифметике, а в посёлке строили семь домов. Зайдите в класс и сверьте оценки с газетой.',
 stops:[['pronge-fishworks-1931','Казармы и пристань','pier'],['locality-nizhnee-pronge-166','Консервный завод','tins'],['pronge-cottages-1940','Семь новых домов','homes'],[math.id,'33 работы по арифметике','math'],['pronge-workshops-1941','Две мастерские','shops'],['pr-work-1941','Набор на путину','prWork'],['pronge-belt-1942','Конвейер от лодок','belt'],['pronge-roe-1949','Бочки для Тнейваха','roe'],['pronge-fishworks-lab-1951','Лаборатория комбината','lab'],['pronge-school-1962','Кирпичная школа','brick'],['pronge-combine-1970','В составе комбината','prPlant'],['pronge-fishery-1975-map','Дом культуры в жилом доме','hall'],['pronge-club-1987','Клуб на Центральной','prClub'],['pronge-teremok-1987','Детский сад «Теремок»','garden']]},
 {id:'liman/chnyrrakh',title:'Чныррах',sheet:C,year:1982,base:1961,center:[-7,-.6],scale:1.17,angle:12,map:'chMap',
 subtitle:'От промысла до центральной базы',lead:'У рыбозавода была своя электростанция. Однако в начале осенней путины 1940 года на базе не было света. Откройте газетную полосу и найдите рассказ о базе № 1.',
 stops:[[catch1924.id,'Промысел в воспоминаниях','catch'],['ch-director-1932','Назначение директора','director'],['chronicle-chnyrrakh-fish-factory','Новое название завода','factory'],['fish-base-power-1940','База № 1 без света','power'],['chnyrrakh-machine-1941','Механический цех','machine'],['chnyrrakh-bakery-1944','Пекарня № 2','bread'],['chnyrrakh-sad-1955','Ясли-сад «Ромашка»','nursery'],['chnyrrakh-club-1961','Клуб на Центральной, 25','chClub'],['house-757246916','Гаражная, 6','garage'],['house-172603570','Центральная, 20','central'],['chnyrrakh-fish-combine-1970','Центральная рыбобаза','chPlant'],['locality-chnyrrakh-603','Открытие школы','chSchool']]},
 {id:'liman/ozerpakh',title:'Озерпах',sheet:Z,year:1968,base:1941,center:[5,4],scale:1.1,angle:-8,map:'history',
 subtitle:'От школьной доски до вечера поэзии',lead:'В библиотеке Озерпаха хранилась книга с дарственной надписью поэта. А за книгами можно было и не идти в библиотеку. Их привозили прямо на рыболовные заездки.',
 stops:[['ozerpakh-fish-combine-1926','Рыбокомбинат','ozCombine'],['locality-ozerpakh-166','Холодильник','cold'],['oz-club-1940','Клуб у промысла','ozClub'],['oz-history-1941','Уроки Богдановой','history'],['oz-work-1941','План на путину','ozWork'],['oz-trial-1943','Пробный выпуск консервов','trial'],['ozerpakh-library-1954','Библиотека и передвижки','books'],['oz-roe-1963','Икорный цех на снимке','caviar'],['ozerpakh-housing-1965','Четыре жилых дома','flats'],['oz-evening-1968','Семь стихотворений','poetry'],['ozerpakh-district-culture','Переезд Дома культуры','culture'],['ozerpakh-fish-base-1970','Рыбобаза','ozPlant'],['priority-620-ozerpakh','Участковая больница','ward']]},
 {id:'liman/tneyvakh',title:'Тнейвах',sheet:T,year:1948,base:1944,center:[.4,0],scale:.81,angle:-19,map:'cargo',
 subtitle:'Путь рыбы от чана до судна',lead:'Одну партию рыбы в Тнейвахе готовили к отправке. Другую партию, икру из Нижнего Пронге, привезли сюда на хранение. Что произошло с ней у ледника?',
 stops:[['tneyvakh-fishworks-1940','Баржа № 137','works'],['tn-work-1941','32 договора','tnWork'],['tneyvakh-freezing-1943','Заморозка рыбы','frozen'],['tneyvakh-shop-1944','Магазин рыбкоопа','shop'],['tneyvakh-cooper-1945','Бондарное дело','cooper'],['tneyvakh-mechanics-1948','Механическая мастерская','repair'],['tneyvakh-packing-1948','От чана до судна','cargo'],['tneyvakh-ice-1949','Соседнее с ледником помещение','ice'],['tneyvakh-factory-1950','Завод в 1950 и 1970 годах','tnPlant']]},
 {id:'liman/puir',title:'Пуир',sheet:P,year:1969,base:1948,center:[.9,-1.7],scale:1.01,angle:9,map:'school',
 subtitle:'Семилетка и заводская библиотека',lead:'В 1948 году родители помогли подготовить семилетку к занятиям. В рассказе директора школы упомянуты три печи, школьный огород и дети из колхоза «Коммунар».',
 stops:[['puir-archive-kolkhoz-1932','Колхоз «Алх»','alkh'],['puir-raft-1940','Приёмный плот','raft'],['puir-primary-1941','Начальная школа','primary'],['pu-work-1941','План набора','puWork'],['puir-salt-1942','Засольный цех','salt'],['puir-keta-1948','Приём осенней кеты','keta'],['puir-school-1948','Родители и семилетка','puSchool'],['puir-factory-1950','Три даты рыбозавода','puPlant'],['priority-337-puir','Библиотека рыбозавода','puBooks'],['puir-club-1960','Клуб на Красноармейской','puClub'],['house-551116980','Красноармейская, 6','red'],['puir-interkolkhoz-fish-1989','Межколхозный завод','late']]},
 {id:'liman/oremif',title:'Оремиф',sheet:O,year:1948,base:1939,center:[-1.6,6.2],scale:1.17,angle:9,map:'fzo',
 subtitle:'Где учили работников рыбной промышленности',lead:'В источниках встречаются учебный комбинат, план открытия школы ФЗО и документы школы ФЗУ. Сравните три свидетельства. Пока неизвестно, связывало ли их одно здание.',
 stops:[['oremif-blukher-1932','Колхоз имени Блюхера','blucher'],['locality-oremif-166','Учебный комбинат','study'],['or-work-1941','18 договоров','orWork'],['or-training-1941','Планы школы ФЗО','fzo'],['oremif-fishbase-1941','Рыбобаза в 1941 и 1948 годах','orBase'],['rural-oremif-fzu','Документы школы ФЗУ','fzu'],['house-757247290','Юбилейная, 6','jubilee'],['oremif-library-1977','Строительство библиотеки','orBooks'],['oremif-blukher-1990','Отделение колхоза','branch']]}
 ];
 for(const route of routes){
  route.group='liman';
  route.stops=route.stops.map(([id,label,key],i)=>{
   const e=get(id),stop={id,route,key,label,year:e.year,i};
   e.localOnly=false;
   stops.set(id,stop);keys.set(key,stop);villageGuide.stops.set(id,stop);return [id,label,e.year]
  });
  villageGuide.routes.push(route)
 }
 function bind(y,n,...items){
  const row=chronicle.years[y].find(r=>r.id===n);
  row.placeLinks=[...new Set([...items.map(k=>keys.get(k).id),...row.placeLinks||[]])];journal.set(n,row.placeLinks)
 }
 bind(1970,1082,'chPlant','prPlant','ozPlant','tnPlant','puPlant');
 bind(1950,272,'tnPlant','puPlant');
 bind(1939,166,'study','tins','cold');
 for(const e of byId.values())if(e.record===166&&!journal.get(166).includes(e.id))journal.get(166).push(e.id);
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
 model('math','reportroom',-5.31,.45,1.76,1.26,-18,-7,'Четвёртый класс');
 model('lab','lab',-3.68,-5.7,1.36,.8,-20);
 model('prPlant','canner',-2.67,-7.42,2.1,1.21,-17);
 model('catch','landing',-11.91,-5.52,1.61,.91,4);
 model('factory','canner',-9.56,-5.62,2.11,1.31,4);
 model('chPlant','canner',-11.97,-5.41,2.31,1.48,2);
 model('chSchool','riverclass',-7.63,3.23,1.45,.96,2);
 model('chClub','cultural',0,0,.62,.68,1);
 model('history','riverclass',2.24,-1.68,1.67,1.05,43,-5);
 model('culture','cultural',3.3,1.33,1.47,.85,0);
 model('ward','ward',-2.23,-1.07,1.56,.86,-4);
 model('primary','riverclass',-2.37,2.11,1.32,.81,39,7);
 model('puClub','cultural',0,0,1.44,.48,48);
 // Neither a file inventory nor a mention of freezing establishes a separate building.
 get('rural-nizhnee-factory').noStructure=true;
 for(const k of ['frozen','alkh','garden','hall','orBooks'])get(keys.get(k).id).noStructure=true;
 model('blucher','timberoffice',-.82,1.26,1.16,.65,-7);
 model('branch','timberoffice',-.82,1.26,1.16,.65,-7);
 for(const key of ['red','garage','central','jubilee'])home(key);
 return {routes,stops,keys,charts,papers,journal,sheets,added,grades,jobs}
})();
