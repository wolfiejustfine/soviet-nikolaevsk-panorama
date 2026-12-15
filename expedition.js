'use strict';
// The chronology identifies places and departments. xy remains the search anchor.
// Only sketch is used to separate illustrations on a present-day street plan.
const expedition=(()=>{
 const entries=new Map([...survey.entries,...batch.entries].map(e=>[e.id,e]));
 const get=id=>entries.get(id);
 const S='susanino',P='polovinka',R='red',M=vershinka.main;
 const names={[S]:'Сусанино',[P]:'Половинка',[R]:'Красное',[M]:'Многовершинный'};
 const coordinates={"homes": [-2.16, 3.14, 3.06, 2.52, -20], "base": [1.8, -1.65, 1.04, 0.59, -21], "station": [0.78, -2.64, 1.23, 0.7, -21], "saw": [2.4, -4.29, 1.51, 0.94, -21], "mechanic": [-0.74, -3.22, 1.3, 0.74, -21], "garage": [-2.92, -1.81, 1.36, 0.71, -21], "dorm": [1.25, 0.73, 1.41, 0.63, -21], "club": [0.22, 0.12, 0.93, 0.6, -21], "bakery": [2.11, 2.4, 0.93, 0.57, -21], "bath": [3.71, 1.92, 0.98, 0.6, -21], "dining": [1.23, 1.8, 1.17, 0.57, -21], "desk": [-0.38, -1.66, 1, 0.57, -21], "derricks": [5.32, -1.84, 1.62, 0.91, -21], "office": [-2.35, -3.64, 1.3, 0.7, 24], "assay": [-0.84, -2.52, 1.17, 0.61, 24], "spectrum": [1.22, -1.48, 1.3, 0.61, 24], "shop": [-19.21, -20.01, 1.53, 0.84, 42], "control": [4.84, 2.84, 1.31, 0.69, 22], "survey": [2.87, -0.87, 1.26, 0.62, 22], "fleet": [-2.97, -3.22, 1.76, 1, 42], "repair": [-4.54, -1.98, 1.46, 0.8, 42], "wood": [-4.76, -0.63, 1.48, 0.88, 42], "stores": [-4.21, 1.46, 1.72, 0.92, 42], "heat": [-5.58, 0.21, 1.34, 0.83, 42], "pad": [-5.28, 3.05, 1.72, 1.44, 44], "flotskaya": [21.23, -2.88, 1.64, 0.72, -3], "reunion": [1.51, -2.06, 1.5, 0.75, 22], "newlab": [-0.71, -3.72, 1.6, 0.87, 22], "foundation": [2.06, -2.95, 1.39, 0.65, 22]};
 const keyToId={},models=new Map(),many=new Map();
 const cite=(y,n)=>['Летопись · '+y+' · № '+n,'https://wolfiejustfine.github.io/nikolaevsk-sovet/'+y+'.html#e'+n];
 const participants=['Школьный музей · В. Р. Поликанов','https://mnogovershinnyi.khbschool.ru/?section_id=256'];
 const archive=['Фотографии экспедиции · Многовершинный зимой 1977 года','https://ok.ru/sotsialistichesky.nikolaevsk/statuses/153664858169374'];
 const outline=cite(1957,1007),order=cite(1967,450),move=cite(1968,1017),early=cite(1967,453);
 const late=cite(1970,481),campus=cite(1974,517),lab=cite(1975,533),split=cite(1977,1023);
 const transfer=cite(1981,1025),reunion=cite(1984,1026),office=cite(1984,619),newLab=cite(1985,631);
 function change(id,values,...sources){
  const e=get(id);
  Object.assign(e,values);
  e.evidence=[...sources,...e.evidence||[]].filter((s,i,a)=>a.findIndex(v=>s[1]===v[1])===i);
  return e
 }
 function building(key,type,label,id,options={}){
  const e=get(id),[x,z,w,d,a]=coordinates[key];
  keyToId[key]=id;
  Object.assign(e,{sketch:[x,z],mapLabel:label,mapAction:'Показать примерное место · '+label,
   keywords:[e.keywords,names[e.sheet],'Нижнеамурская геологоразведочная экспедиция Нижне-Амурская',label].join(' '),...options});
  if(!e.landmarkLine)e.radius=Math.max(e.radius||0,Math.ceil(Math.hypot(x-e.xy[0],z-e.xy[1])+Math.hypot(w,d)*.5));
  const ref={id,key:'village-'+type,site:[w,d,a],angle:key==='newlab'?-14:key==='homes'?-11:-26,short:label,village:true};
  models.set(id,ref);villageGuide.models.set(id,ref)
 }
 function create(sheet,year,record,last,rows,options={}){
  for(const [key,kind,name,note] of rows){
   const id='expedition-'+key;
   const e={id,sheet,year,record,last,xy:[0,0],radius:6,mapSize:20,name:names[sheet]+' · '+name,searchOnSelection:true,
    note,evidence:[cite(year,record)],...options};
   entries.set(id,e);batch.entries.push(e);building(key,kind,name,id)
  }
 }
 function connect(y,n,...ids){
  const row=chronicle.years[y].find(r=>r.id===n);
  const links=[...new Set([...ids.map(key=>keyToId[key]||key),...row.placeLinks||[]])];
  row.placeLinks=links;
  many.set(n,links);villageGuide.many.set(n,links)
 }
 const base='locality-susanino-1008',homes='locality-susanino-1009';
 // Dates on these drawings bound the story of the base, not the lives of its buildings.
 const during={last:1970,constructionEvent:true};
 change(base,{...during,name:'Сусанино · контора экспедиции',dateLabel:'Январь–февраль 1958 года',
  note:'В октябре 1957 года Нижне-Амурскую экспедицию возглавил А. Ф. Дымнов, главным геологом стал Н. В. Огнянов. Для базы выбрали Сусанино в Ульчском районе. Зимой отсюда можно было летать в город. Строительство начали в январе–феврале 1958-го. Среди первых зданий была контора.'},cite(1958,1008),outline,participants);
 building('base','geology','Контора',base);
 change(homes,{...during,name:'Сусанино · 30 жилых домов',dateLabel:'К весне 1959 года',
  note:'В посёлке уже стояли 30 стандартных домов. По воспоминаниям, к началу 1960 года каждая семья экспедиции получила отдельную квартиру. На карте можно пересчитать все 30 домов. Их расстановка условна, план улиц базы пока не найден.'},cite(1959,1009),late);
 building('homes','thirty','30 домов',homes);
 create(S,1958,1008,1970,[
  ['station','generator','Дизельная станция','Собственную электростанцию построили в Сусанино в первый год работ. Мощность и число агрегатов здесь неизвестны. Воспоминания о двух ДГС-300 относятся к другой станции, в Многовершинном.'],
  ['mechanic','electro','Механический цех','В 1958 году у геологов в Сусанино появился мехцех. В записи за 1967 год мастерская уже упоминается у нефтебазы в Красном. Перевозили ли само здание, неизвестно.'],
  ['garage','garage','Гараж','Гараж и механический цех названы в перечне первых построек базы. Число машин в Сусанино неизвестно. Данные об автопарке 1970-х относятся к Красному.'],
  ['saw','lumber','Пилорама','Пилораму поставили во время строительства базы. К маю уже заложили жилые дома «таёжного» типа. Расположение лесного двора и размеры станка неизвестны.'],
  ['dorm','bunk','Общежитие','Общежитие было готово к маю 1958 года. В это же время в Сусанино закладывали первые жилые дома.']
 ],during);
 create(S,1959,1009,1970,[
  ['bakery','bake','Пекарня','К весне 1959 года у посёлка экспедиции была своя пекарня. В перечне того же года столовая названа отдельно.'],
  ['bath','bath','Баня','Баня появилась на базе не позднее весны 1959 года. В летописи она упомянута вместе с пекарней и клубом.'],
  ['club','club','Клуб','К весне 1959 года в Сусанино уже работал клуб геологов. Число мест и адрес в источнике не указаны.'],
  ['dining','canteen','Столовая','Столовая входила в число построек, готовых к весне 1959 года. Её облик и вместимость пока неизвестны.'],
  ['desk','office','Камеральное помещение','После полевого сезона геологи обрабатывали собранные материалы и составляли карты. Такое рабочее помещение в Сусанино упомянуто весной 1959 года.'],
  ['derricks','derricks','Буровые вышки','В перечне за 1959 год упомянуты несколько буровых вышек. На модели показаны две для примера. Точное число и места бурения неизвестны.']
 ],during);
 connect(1958,1008,'base','station','mechanic','garage','saw','dorm');
 connect(1959,1009,'homes','bakery','bath','club','dining','desk','derricks');
 // The annotations on the original pages are not present in the compact text of chronicle.js.
 const orderId='locality-red-450',transferId='locality-red-1017',families='locality-red-481';
 const pol='polovinka-expedition-office-labs',shop='red-expedition-mechanical-shop';
 const admin='red-expedition-headquarters',fleet='red-expedition-motor-pool',pad='priority-518-red',flot='flotskaya-lab';
 const chief=vershinka.hq,mLab=vershinka.local(1025),rLab='locality-red-631',rOffice='red-expedition-office-1984';
 const ground='locality-red-1026',residents='locality-red-1027';
 Object.assign(keyToId,{order:orderId,move:transferId,families,chief,lab:mLab,residents});
 change(orderId,{name:'Красное · приказ о передаче техники',dateLabel:'30 мая 1967 года',last:1967,noStructure:true,radius:8,mapLabel:'Строительство базы',
  note:'Первый приказ о передаче техники на строительство базы в Красном вышел 30 мая. Так начался переезд из Сусанино. В том же году управление и лаборатории заняли помещения у Половинки, а мехцех разместился у нефтебазы. Перевозку основной базы М. Р. Салихова датирует следующим годом.'},order,early,move);
 change(pol,{name:'Половинка · управление экспедиции',dateLabel:'1967 год · объект № 94',
  note:'Большая часть аппарата управления заняла арендованные здания у Половинки. Вместе с управлением там разместили две лаборатории. На схеме можно открыть каждую отдельно. Какие службы делили один корпус, неизвестно.'},early,move);
 building('office','office','Управление',pol);
 create(P,1967,453,1967,[
  ['assay','bake','Пробирная лаборатория','В 1967 году у Половинки разместили пробирную лабораторию. Здесь определяли содержание драгоценных металлов в пробах. Сведения о числе печей и расположении помещений не найдены.'],
  ['spectrum','lab','Спектральная лаборатория','В 1967 году здесь исследовали состав образцов спектральными методами. Позже в Красном упомянут лабораторный комплекс на Флотской. Состав переехавших служб не указан.']
 ],{dateLabel:'1967 год · объект № 94',keywords:'объект № 94'});
 building('shop','electro','Мехцех у нефтебазы',shop);
 change('red-klubnaya-1967',{noStructure:true,last:1968,dateLabel:'1967–1968 · две датировки',
  note:'Первая улица двухквартирных домов в тексте летописи отнесена к 1967 году. Уточнение по очерку и книге М. Р. Салиховой даёт 1968-й. В этом году сданы дома № 5, 7 и 8. Принадлежность каждого из них к первой очереди пока не доказана.'},early,move);
 change('red-flats',{noStructure:true,dateLabel:'Запись 1967 года · дата закладки спорна',
  note:'В основном тексте закладка дома отнесена к 1967 году, в примечании по документам — к 1968-му. Поэтому в 1967 году выделен только участок. Ввод готового дома подтверждён за 1968 год.'},early,move);
 change('red-sovetskaya-41',{note:'Двухэтажный кирпичный дом на Советской, 41 ввели в 1968 году. Летопись называет этот адрес и расходится в дате закладки. Основной текст даёт 1967 год, редакторское уточнение по документам — 1968-й.'},early,move);
 change(transferId,{name:'Красное · перевозка базы из Сусанино',last:1968,noStructure:true,dateLabel:'5 сентября 1968 года',mapLabel:'Переезд базы',radius:8,
  note:'М. Р. Салихова указывает 5 сентября как день перевозки базы. В этом году в Красном строили двухквартирные дома на Клубной и кирпичный дом на Советской, 41. Последние сотрудники геологосъёмочных партий переехали только в 1970 году.'},move,early,order,late);
 change(families,{name:'Красное · переселение геологов из Сусанино',last:1970,noStructure:true,dateLabel:'Осень 1970 года',radius:8,mapLabel:'Переселение геологов',
  note:'Осенью, по воспоминаниям в октябре, последние сотрудники геологосъёмочных партий перебрались из Сусанино в Красное. Их поселили в двух- и трёхэтажных домах. Номера домов в записи не указаны.'},late,move);
 connect(1967,453,'office','assay','spectrum','shop','red-klubnaya-1967','red-flats');
 connect(1968,1017,'move','red-klubnaya-1967','red-klubnaya-5','red-klubnaya-7','red-klubnaya-8','red-sovetskaya-41');
 const period={dateLabel:'1972–1974 · строительство',last:1976};
 change(admin,{...period,name:'Красное · двухэтажная контора',note:'В 1972–1974 годах в Красном строили двухэтажную контору экспедиции. Отдельно в перечне названо камеральное помещение с общежитием. Руководство перевели в Многовершинный весной 1977 года. Место конторы и дата её сдачи неизвестны.'},campus,split,participants);
 building('control','directorate','Контора экспедиции',admin);
 change(fleet,{...period,name:'Красное · тёплые боксы',note:'В боксах и на открытых площадках стояло около сорока автомобилей повышенной проходимости и около десяти тракторов и тягачей. На модели видна лишь часть парка. Улица и число гаражей не установлены.'},campus,split);
 building('fleet','depot','Тёплые боксы',fleet);
 create(R,1974,517,1976,[
  ['survey','dorm','Камеральное помещение и общежитие','В перечне капитальных строек камеральное помещение, где работали с полевыми материалами, упомянуто вместе с общежитием. Внутренняя планировка неизвестна.'],
  ['repair','electro','Механический цех','В 1972–1974 годах для мехцеха строили капитальное здание. Мастерская 1967 года находилась у нефтебазы. Где разместился новый корпус, пока неизвестно.'],
  ['wood','lumber','Столярный цех','В перечне строек столярный цех упомянут отдельно от механического. В 1977 году цеха в Красном передали другим организациям.'],
  ['stores','stores','Склады ОРС','Для отдела рабочего снабжения строили большие склады со шлакозаливными стенами. По записи нельзя определить их количество.'],
  ['heat','heat','Котельная базы','Котельная упомянута среди строек первой половины 1970-х. Котельная микрорайона Самоцветы относится к другой экспедиции.']
 ],period);
 change('khokhlova-housing',{noStructure:true});
 connect(1974,517,'control','survey','fleet','repair','wood','stores','heat','khokhlova-housing','khokhlova-7','khokhlova-11');
 change(pad,{dateLabel:'Упоминание 1974 года',name:'Красное · вертолётная площадка',keywords:'Ми-8 Ми-6 Вершинка воздушный мост Амур',
  note:'С берега Амура на Вершинку отправляли грузы. В напряжённые месяцы одновременно работали три или четыре Ми-8, иногда к ним присоединялся Ми-6. На схеме показан один вертолёт. Точное место на берегу и трасса полёта неизвестны.'},cite(1974,518));
 building('pad','airlift','Воздушный мост',pad);
 change(flot,{name:'Красное · лаборатория на Флотской',dateLabel:'1975–1981 · до переезда',note:'В 1975 году лабораторный комплекс занял бывшую казарму на Флотской. Улица известна, номер здания пока не найден. Когда в 1977 году руководство уехало, лаборатория осталась здесь. В 1981-м по решению Минобороны её перевели в Многовершинный.'},lab,split,transfer);
 building('flotskaya','lab','Лаборатория на Флотской',flot);
 change(chief,{note:'С 1 апреля по 1 мая 1977 года экспедицию разделили. В Многовершинный перевели руководство. Поисково-съёмочные партии и цеха в Красном передали другим организациям. Лабораторный комплекс переехал отдельно, в 1981 году.'},split,transfer,archive);
 change(mLab,{note:'Из бывшей казармы на Флотской в Красном сюда перевели лабораторный комплекс. Это произошло через четыре года после переезда руководства. Участок лаборатории в Многовершинном не установлен.'},transfer,lab,split);
 change('mnog-discovery',{},participants);
 change('mnog-field-1962',{},['Фото № 2 · палатка разведчиков, 1963 год',archive[1]]);
 change(rOffice,{name:'Красное · новая деревянная контора',note:'В январе 1984 года красносельские подразделения Нижне-Амурской экспедиции вновь объединили. Их возглавил В. К. Брехов. В центре села построили большую деревянную контору. Связь со зданием из перечня 1972–1974 годов не доказана.'},office,reunion);
 building('reunion','timberoffice','Деревянная контора',rOffice);
 change(ground,{last:1984,dateLabel:'Зима 1984 года',note:'Зимой заложили фундамент двенадцатиквартирного кирпичного дома. Ни адрес, ни дата ввода в этой записи не названы. На модели виден только фундамент.'},reunion);
 building('foundation','foundation','Фундамент дома',ground);
 connect(1984,619,'reunion','red-pobedy-1984');connect(1984,1026,'reunion','foundation');
 change(rLab,{dateLabel:'Открытие · 1985 год',constructionEvent:true,note:'На верхнем этаже работала спектральная лаборатория. Внизу находился дробильный цех, рядом готовили помещения для будущей пробирной лаборатории. Летопись не называет адрес и организацию. Связь с комплексом, который уехал в 1981 году, не подтверждена.'},newLab);
 building('newlab','twolevels','Новая лаборатория',rLab);
 change(residents,{name:'Красное · жильё геологов',last:1986,noStructure:true,radius:8,mapLabel:'Жильё экспедиции',note:'В 1986 году в экспедиции работали 927 человек. По очерку, жильём были обеспечены все работники. Это численность всей экспедиции. Сколько из них жило в Красном и в каких домах, не указано.'},cite(1986,1027));
 const links={
  station:[['Другая станция · Многовершинный',vershinka.power]],mechanic:[['Мехцех у нефтебазы · 1967',shop]],
  base:[['В. Р. Поликанов · находка 1959 года','mnog-discovery']],order:[['База в Сусанино · 1958',base]],
  move:[['Дома на Клубной · 1968','red-klubnaya-5'],['Советская, 41 · 1968','red-sovetskaya-41']],
  control:[['Дома на улице Хохлова','khokhlova-housing']],repair:[['У нефтебазы · 1967',shop]],
  pad:[['На Вершинке · общежития геологов',vershinka.local(1020)]],
  chief:[['Из Красного · контора',admin]],lab:[['Новая лаборатория в Красном · 1985',rLab]],
  newlab:[['Флотская · 1975',flot],['Перевод в Многовершинный · 1981',mLab]],
  reunion:[['Фундамент дома · 1984',ground]],residents:[['Дома на улице Победы','red-pobedy-1984']]
 };
 for(const [key,pairs] of Object.entries(links))(get(keyToId[key]).relatedPlaces??=[]).push(...pairs);
 // Distinct itineraries reuse the same records, including the mountain village tour.
 const tracks={
  all:['Переезды',[
   ['base','Строительство базы'],['homes','30 домов для семей'],['order','Техника для стройки'],['office','Управление и лаборатории'],
   ['shop','Мехцех у нефтебазы'],['move','Перевозка базы'],['families','Последние сотрудники из Сусанино'],
   ['control','Двухэтажная контора'],['fleet','Гаражное хозяйство'],['pad','Вертолёты на Вершинку'],
   ['flotskaya','Лаборатория на Флотской'],['chief','Переезд руководства'],['lab','Лаборатория из Красного'],
   ['reunion','Новая контора'],['newlab','Два этажа лаборатории'],['residents','Жильё геологов']
  ]],
  labs:['Лаборатории',['office','assay','spectrum','flotskaya','lab','newlab']],
  base:['Сусанино',['base','station','mechanic','garage','saw','dorm','homes','bakery','bath','club','dining','desk','derricks']],
  yard:['База в Красном',['control','survey','fleet','repair','wood','stores','heat','pad']]
 };
 for(const tr of Object.values(tracks)){
  tr[1]=tr[1].map(item=>{
   const [key,title]=Array.isArray(item)?item:[item],id=keyToId[key],e=get(id);
   return {id,key,title:title||e.mapLabel,year:e.year,town:names[e.sheet],sheet:e.sheet}
  })
 }
 return {tracks,models,many,names,keyToId,S,P,R,M}
})();
