'use strict';
// A single place may have different newspaper entries over time.
// Coordinates here stage the models. All records retain their approximate status.
function mayak(year,issue,page,date){
 return ['«Красный маяк» · '+date+' '+year+', с. '+page,'https://sun.tsu.ru/mminfo/2021/000471289/'+year+'/'+year+'_'+String(issue).padStart(3,'0')+'.pdf#page='+page]
}
const fishSources={
 power:mayak(1940,207,1,'6 сентября'),
 machine:mayak(1941,59,3,'12 марта'),
 plots:mayak(1941,107,2,'9 мая'),
 stock:mayak(1944,162,2,'16 августа'),
 capital:['«Крайний Север к 1934 г.» · с. 30, раздел II, п. 5','https://xn--80afg3aiou.xn--p1ai/docs/krajnij_sever.pdf#page=31'],
 report:['Итоги второй пятилетки · Госплан СССР, 1939, с. 42','https://istmat.org/files/uploads/32068/itogi_vypolneniya_vtorogo_pyatiletnego_plana_0.pdf#page=35'],
 director:['М. А. Ковальчук · «Село моё родное», с. 66','https://fessl.ru/docs-downloads/bookpdf/2021/K_SMR.pdf#page=66'],
 engineer:mayak(1940,302,3,'29 декабря'),
 cold:mayak(1943,182,3,'3 сентября'),
 shift:mayak(1945,186,2,'21 сентября'),
 crane:['Музей им. В. Е. Розова · негатив НКМ ОФ 3707/11047, описание','https://www.sinref.ru/000_uchebniki/02700kultura/987_Katalog_muzei_fond_muzei_13/099.htm#:~:text=42315268'],
 island:['«Тихоокеанская звезда» · 1 января 1941, с. 1','https://www.fessl.ru/tozsite/1941/001_1941.pdf#page=1'],
 raft:mayak(1941,35,3,'12 февраля'),
 coop:mayak(1944,86,3,'30 апреля'),
 expedition:mayak(1948,170,1,'27 августа'),
 rail:['«Правда» · 26 июля 1936, с. 2','https://pravda36.wordpress.com/wp-content/uploads/2018/08/pravda-1936-204.pdf#page=2'],
 plant:['Предприятия рыбной промышленности · путеводитель по архивам','https://guides.rusarchives.ru/node/18635']
};
function addFisheries(album){
 const s=fishSources;
 const anchors={puir:'puir-archive-kolkhoz-1932',tneyvakh:'tneyvakh-fishworks-1940',oremif:'locality-oremif-166',chnyrrakh:'fish-base-power-1940',ozerpakh:'ozerpakh-fish-combine-1926',baydukovo:'baydukovo-chkalov-fishery','udd-east':'udd-landing'};
 function entry(d,zone,fields={}){
  const origin=byId.get(anchors[zone]),record='fish-'+d.id;
  const name=({puir:'Пуир',tneyvakh:'Тнейвах',oremif:'Оремиф',chnyrrakh:'Чныррах',ozerpakh:'Озерпах',baydukovo:'Остров Байдукова','udd-east':'Удд'})[zone]+' · '+d.title;
  const e={id:d.id,name,mapLabel:d.short,localOnly:true,sheet:zone,xy:origin.xy.slice(),radius:origin.radius||4,year:d.year,last:d.year,record,note:d.text,keywords:d.place,searchOnSelection:true,evidence:[d.source],...fields};
  if(byId.has(d.id))throw Error(d.id);
  byId.set(e.id,e);
  if(e.year&&e.record===record)chronicle.years[e.year].push({id:record,text:name+'. '+e.note,sourceLabel:d.source[0],url:d.source[1]});
  return e
 }
 function add(zone,d,fields){
  d.fishery=true;
  if(!byId.has(d.id))entry(d,zone,fields);
  else extendRecord(d.id,fields||{});
  album.push(d);
  return d
 }
 const c='chnyrrakh',o='ozerpakh',b='baydukovo';
 add(c,{key:'basepower',id:'fish-base-power-1940',short:'База № 1',title:'Электростанция базы № 1',place:'Чныррахский рыбозавод · 1940',year:1940,point:[-12.24,-5.84],site:[1.28,1.05,75],angle:19,pitch:29,
  legend:'Своя станция на рыбоприёмной базе',metric:'1940',source:s.power,
  text:'В сентябре 1940 года у базы № 1 была собственная электростанция. Корреспондент описал базу близ Николаевска. Она принимала уловы для Чныррахского рыбозавода.',
  basis:'Берег в Чныррахе выбран по предприятию. Точное положение базы, тип двигателя и мощность станции неизвестны. В разрезе показан условный генератор.'},{last:1940,dateLabel:'6 сентября 1940 · упоминание',mapLabel:'Электростанция базы № 1'});
 add(c,{key:'chwork',id:'chnyrrakh-machine-1941',short:'Мехцех',title:'Механический цех Чнырраха',place:'Чныррах · 12 марта 1941',year:1941,point:[-12.14,-6.9],site:[1.66,1.12,76],angle:21,pitch:26,
  legend:'Мастерская на рыбозаводе',metric:'Март 1941',source:s.machine,
  text:'В марте 1941 года «Красный маяк» писал о порядке в механическом цехе. В том же сообщении отмечено, что на рыбозаводе стали лучше изготавливать клёпку — дощечки для бочек.',
  basis:'Мастерская показана с открытым фасадом. Верстаки и станки условны. Газета не указывает, в каком помещении делали клёпку.'});
 add(c,{key:'plots',id:'chnyrrakh-vegetable-1941',short:'Подсобное хозяйство',title:'Хозяйство рыбозавода',place:'Чныррах · май 1941',year:1941,point:[-8.08,8.78],site:[2.98,1.97,-20],angle:26,pitch:43,
  legend:'Земля под овощи и картофель',metric:'12 га',source:s.plots,
  text:'По сообщению от 9 мая, вместо пяти запланированных гектаров рыбозавод подготовил двенадцать под картофель и овощи. Для рабочих на участке оборудовали жильё. Ограду ещё ставили.',
  basis:'Показан небольшой фрагмент хозяйства. Размеры грядок и облик жилья условны. Где проходили границы всех двенадцати гектаров, неизвестно.'});
 add(c,{key:'factorydepot',id:'chnyrrakh-store-1944',short:'Склад завода',title:'Склад Чныррахского рыбозавода',place:'Чныррах · август 1944',year:1944,point:[-12.14,-3],site:[1.57,.96,77],angle:-24,pitch:24,
  legend:'Хранение продовольствия',metric:'Август 1944',source:s.stock,
  text:'Газета от 16 августа 1944 года сообщает о проверке заводского склада. Среди хранившихся продуктов названы свинина и растительное масло.',
  basis:'Типовой дощатый склад с погрузочным настилом. Связь со складом для засолки, который планировали в 1941 году, не установлена.'});
 add(c,{key:'bakerytwo',id:'chnyrrakh-bakery-1944',short:'Пекарня № 2',title:'Пекарня № 2 при рыбозаводе',place:'Чныррах · апрель 1944',year:1944,point:[-9.3,-7.28],site:[1.36,.98,75],angle:19,pitch:24,
  legend:'Пекарня Николаевского рыбкоопа',metric:'30 апреля 1944',source:s.coop,
  text:'Пекарня № 2 Николаевского рыбкоопа при заводе Чныррах заняла первое место в соревновании пекарен. В сообщении о коллективе Моисеева отмечены качество хлеба и экономия 209 килограммов муки.',
  basis:'Печная труба, деревянная пристройка и ящики у входа показаны условно. В газете есть номер пекарни и привязка к рыбозаводу, адреса нет.'});
 extendRecord('chnyrrakh-smokehouse-1941',{last:1941});
 extendRecord('chnyrrakh-fishworks-1946',{last:1946});
 const ice=add(o,{key:'iceplant',id:'ozerpakh-cold-build-1932',short:'Холодильник',title:'Озерпахский холодильник',place:'Озерпах · 1932–1943',year:1932,point:[5.48,7.92],site:[2.18,1.47,-33],angle:24,pitch:28,
  legend:'Холодильные камеры и котельная',metric:'К 1936 году',source:s.capital,initial:['Строительство холодильника','1932'],
  stages:[[1932,'Стройка'],[1936,'В работе','ozerpakh-cold-run-1936']],stageSources:[s.capital,s.director],also:['ozerpakh-cold-run-1936','locality-ozerpakh-166','ozerpakh-cold-store-1943'],
  text:'Стройку начали в 1932 году. Ввести холодильник намечали в 1935-м. По биографии Г. Г. Дракопуло, к его назначению директором в 1936 году предприятие уже работало. В 1940-м главный инженер описал летнюю остановку, в сентябре 1943-го газета сообщила о работе в путину.',
  basis:'Госплан датирует ввод второй пятилеткой. Точный день пуска неизвестен. Между двумя стадиями показана условная стройка. Камеры и котельная известны из статьи 1940 года. Фасады и планировка предположительны.',
  periods:[[1939,'Обзор','locality-ozerpakh-166'],[1940,'Котельная','locality-ozerpakh-166'],[1943,'Путина','ozerpakh-cold-store-1943']]},{last:1935,dateLabel:'1932 · начало стройки'});
 entry({...ice,id:'ozerpakh-cold-run-1936',year:1936,source:s.director,title:'Холодильник в работе к 1936 году'},o,{last:1938,dateLabel:'К 1936 году · по биографии директора'});
 for(const id of [ice.id,...ice.also])extendRecord(id,{mapLabel:'Озерпахский холодильник'},s.report,s.engineer,s.cold);
 extendRecord('locality-ozerpakh-166',{last:1942,note:ice.text,dateLabel:'1939 · обзор / 1940 · свидетельство инженера'},s.capital,s.director);
 extendRecord('ozerpakh-cold-store-1943',{last:1943},s.capital,s.director);
 add(o,{key:'smokeframe',id:'ozerpakh-smoke-1940',short:'Коптильня',title:'Стройка коптильного завода',place:'Озерпах · декабрь 1940',year:1940,point:[7.75,9.03],site:[1.6,1.18,-33],angle:-25,pitch:27,
  legend:'Достройка коптильного завода',metric:'Декабрь 1940',source:s.engineer,
  text:'Главный инженер А. Тупчий писал, что в Озерпахе заканчивали строить коптильный завод для балыка и тёшки.',
  basis:'Каркас, трубы и леса условны. Срок ввода по статье неизвестен. Предложения инженера об узкоколейке и насосе на карту как готовые объекты не нанесены.'});
 const tin=add(o,{key:'ozcans',id:'ozerpakh-tins-build-1944',short:'Консервы',title:'Консервный завод Озерпаха',place:'Озерпах · 1944–1945',year:1944,point:[2.92,10.18],site:[2.59,1.55,-33],angle:14,pitch:35,
  legend:'Подача рыбы и закатка банок',metric:'Путина 1945',source:s.shift,initial:['Завершение монтажа','1944'],
  stages:[[1944,'Монтаж'],[1945,'Путина','ozerpakh-tins-shift-1945']],also:['ozerpakh-tins-shift-1945'],
  text:'В 1944 году завершали стройку и исправляли ошибки монтажа. Корреспондент Г. Бычков назвал путину 1945-го первым полноценным сезоном. Рыбу нужно было доставлять от приёмного плота к бункеру. Банки и крышки приходили из Нижнего Пронге.',
  basis:'Модель в разрезе позволяет проследить, из-за чего останавливался завод. Расстановка оборудования и маршрут подачи рыбы условны. Транспортёр на плоту известен по плану, его ввод не подтверждён.'});
 entry({...tin,id:tin.also[0],title:'Консервный завод в путину',year:1945},o,{dateLabel:'Август и сентябрь 1945 · работа завода'});
 add(o,{key:'ozcrane',id:'ozerpakh-crane-sixties',short:'Причал с краном',title:'Рыбоприёмный причал с краном',place:'Озерпах · 1960-е годы',year:1960,periodLabel:'1960-е',point:[9.94,10.86],site:[1.66,2.1,-31.5],angle:24,pitch:26,
  legend:'Причал, катер и рыбацкие лодки',metric:'1960-е',source:s.crane,
  text:'В музейном описании негатива Н. К. Заикина справа от катера, буксирующего лодки, виден причал с краном для приёмки рыбы. Снимок датирован десятилетием.',
  basis:'Модель создана по описанию кадра НКМ ОФ 3707/11047. Марка крана и конструкция настила неизвестны. На шкале выбран интервал 1960–1969. Он обозначает возможную дату съёмки. Связь с плотом 1945 года не установлена.'},{year:undefined,visibleFrom:1960,last:1969,dateLabel:'1960-е годы · датировка негатива',record:undefined});
 add(b,{key:'twins',id:'baydukovo-machine-1940',short:'Паровые машины',title:'Две паровые машины',place:'Остров Байдукова · декабрь 1940',year:1940,point:[3.15,7.36],site:[1.71,1.08,-6],angle:19,pitch:29,
  legend:'Механический цех комбината имени Чкалова',metric:'Две машины',source:s.island,
  text:'30 декабря 1940 года директор комбината имени Чкалова рассказал корреспонденту о ремонте моторов и двух стационарных паровых машин. Разговор опубликовали 1 января 1941 года. В феврале мастерскую вновь упоминали в печати.',
  basis:'Два агрегата показаны рядом в условном разрезе. Неизвестно, стояли ли обе машины в здании мастерской. Местом действия газета прямо называет остров Байдукова.'},{last:1941,dateLabel:'Декабрь 1940 · февраль 1941'});
 extendRecord('baydukovo-machine-1940',{},s.raft);
 add(b,{key:'kungas',id:'baydukovo-chkalov-fishery',short:'Кунгас',title:'Кунгас у приёмного плота',place:'Остров Байдукова · февраль 1941',year:1941,point:[2.64,12.04],site:[1.43,1.82,13],angle:28,pitch:28,
  legend:'Рыба с кунгаса поступала на плот',metric:'Февраль 1941',source:s.raft,
  text:'В очерке с острова Байдукова Н. Авдеенко описывает, как рыбу перегружали с кунгасов на приёмный плот и отправляли на разделку. На обоих участках оставалось много ручной работы.',
  basis:'На модели видны настил, бочки и промысловая лодка. Конструкция и размеры условны. Подтверждения установки транспортёра на этом плоту нет.'},{mapLabel:'Комбинат им. Чкалова · приёмный плот'});
 extendRecord('baydukovo-chkalov-fishery',{},s.island,s.expedition,coastSources.archive);
 extendRecord('baydukov-rendering-plant',{attestedYears:[1939,1941],last:1941,dateLabel:'1939 · 1941',note:'Жиротопный завод на острове назван в обзоре под 1939 годом и в описании промысла от 12 февраля 1941 года. Дата ввода и площадка неизвестны.'},s.raft);
 add(b,{key:'cooper',id:'baydukovo-barrels-1944',short:'Бондарный цех',title:'Бондарный цех',place:'Остров Байдукова · апрель 1944',year:1944,point:[.64,7.94],site:[1.44,.95,6],angle:-18,pitch:25,
  legend:'Бочки для рыбы делали на острове',metric:'Апрель 1944',source:s.coop,
  text:'В феврале 1941 года с острова сообщали, что комбинат сам производит 70 процентов бочкотары. 30 апреля 1944-го газета прямо называет бондарный цех среди подразделений комбината имени Чкалова.',
  basis:'Бочки с обручами и запасы клёпки иллюстрируют работу бондарей. Число бочек, место цеха и форма навеса неизвестны.'});
 extendRecord('baydukovo-barrels-1944',{},s.raft);
 add(b,{key:'boatshop',id:'baydukovo-repair-1944',short:'Судоремонт',title:'Судоремонтный цех комбината',place:'Остров Байдукова · апрель 1944',year:1944,point:[3.07,9.12],site:[1.92,1.42,12],angle:29,pitch:30,
  legend:'Плотники судоремонтного цеха',metric:'Апрель 1944',source:s.coop,
  text:'В заметке о подготовке комбината имени Чкалова к путине отдельно отмечены плотники судоремонтного цеха. В том же номере названы мастерская по ремонту моторов и цех, где шили орудия лова.',
  basis:'Корпус лодки на подпорках перед мастерской иллюстрирует работу плотников. Тип судна, размеры и расположение цеха на острове неизвестны.'});
 extendRecord('baydukovo-repair-1944',{},s.island,coastSources.archive);
 add('udd-east',{key:'uddrail',id:'udd-fish-rails-1936',short:'Рельсы на Удде',title:'Рельсовый путь рыбозавода',place:'Остров Удд · июль 1936',year:1936,point:[-2.2,-.8],site:[2.6,.81,26],angle:18,pitch:35,
  legend:'Фрагмент пути на острове Удд',metric:'Июль 1936',source:s.rail,
  text:'После посадки АНТ-25 самолёт перетаскивали к месту взлёта. В корреспонденции «Правды» от 26 июля упомянуты лесок и рельсовый путь рыбозавода, которые пришлось пересечь. Удд позднее получил имя Чкалова.',
  basis:'Показан условный фрагмент пути в районе посадки. Ширина колеи, направление и положение рельсов неизвестны. Связь с комбинатом имени Чкалова на соседнем острове не установлена.'},{keywords:'Удд остров Чкалова промысел рыбозавод железная дорога АНТ-25'});
 addLiman(add,entry);
 addOzerpakh(album,add,entry);
 album.sort((a,b)=>(a.stages?.[0][0]||a.year)-(b.stages?.[0][0]||b.year))
}
const fishChapters=()=>[
 {id:'chnyrrakh',name:'Чныррах',period:'1924–1970',sheet:8,camera:[2082,3007,469],zones:[[2086,3027,148,94]],
  title:'Что было на рыбозаводе',
  note:'В 1924 году здесь уже вели промысел, вспоминали старожилы. В 1937-м предприятие получило название рыбозавода. В 1970 году в Чныррахе разместили центральную базу Нижнеамурского рыбокомбината.',
  map:'Ниже Каменки подписан мыс Chnyrrakh. На более позднем листе N-54-102 отмечен рыбозавод. Точное положение мастерской, склада и станции базы № 1 установить пока не удалось.',
  archive:'В 1941 году завод подготовил под овощи и картофель 12 гектаров. На участке оборудовали жильё. Местоположение полей предстоит проверить по документам фонда Р-678.',
  sources:[yardYear(1924,1079),yardYear(1937,1081),fishSources.power,fishSources.machine,fishSources.plots,fishSources.stock,fishSources.coop,fishSources.plant,coastSources.archive,byId.get('fish-base-power-1940').evidence.find(q=>q[1].includes('satmaps'))],
  keys:['basepower','chwork','plots','bakerytwo','factorydepot'],main:'chwork'},
 ozChapter(),
 {id:'islands',name:'Два острова',period:'1936–1948',sheet:8,camera:[2819,2126,994],zones:[[2746,1996,184,100],[3101,2250,196,108]],
  title:'Имя Чкалова на двух берегах',
  note:'Слева вверху лежит Удд, нынешний остров Чкалова. Корреспондент «Правды» в 1936 году упомянул там рельсы рыбозавода. Южнее, на острове Байдукова, работал рыбокомбинат имени Чкалова.',
  map:'На листе видны обе подписи, Ostrov Chkalov и Ostrov Baydukov. Цехи на карте такого масштаба неразличимы. В списке ниже можно перейти с одного острова на другой.',
  archive:'Адрес комбината на острове Байдукова подтверждают газеты и архивный фонд Р-642. В публикации 1948 года об экспедиции упомянуты оба острова.',
  sources:[fishSources.rail,fishSources.island,fishSources.raft,fishSources.coop,fishSources.expedition,coastSources.archive],
  keys:['uddrail','twins','kungas','cooper','boatshop'],main:'kungas',action:'Кунгас в 3D'}
];
