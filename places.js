'use strict';
const $=id=>document.getElementById(id);
survey.entries.push(...batch.entries);
Object.assign(survey.sheets,batch.sheets);
const housingRecords = installHousingRegistry();
const yearURL=(year,id)=>'https://wolfiejustfine.github.io/nikolaevsk-sovet/'+year+'.html'+(id?'#e'+id:'');
const links={
 tradeSchool:'https://nik-mkm.ru/tis/object-ecskurs-turizm.php?id=18',
 sov:'https://openaddress.ru/houses/street/57b93117-9545-4c25-a386-a8d5ff2267ab',
 kirov:'https://openaddress.ru/houses/street/9e56927c-8d87-456b-8c0d-dd1fd468139b',
 mobil:'https://fessl.ru/docs-downloads/kraeved/NNA165/Hisspr.pdf#page=25',
 clinic:'https://drive.google.com/file/d/18rfkTvg_qkCaDNz30E3yU4klNhxABI71/view',
 pier:'https://www.openstreetmap.org/way/95907470'
};
const clinic={id:'clinic',name:'Водогрязелечебница',xy:city.clinic,year:1975,record:524,archive:'clinicArchive',relatedPlace:['Портовская поликлиника · район поиска','port-polyclinic-search'],note:'В 1975 году открылась лечебница при больнице водздрава. На карте отмечен адрес больницы. Точное положение корпуса уточняется.'};
const mobil={id:'mobil',name:'Завод «Мобиль»',xy:city.mobil,year:1984,record:612,archive:'panorama',
 note:'Завод вступил в строй 3 октября 1984 года. Пунктир показывает примерный район поиска. Место корпуса с архивной панорамы пока не подтверждено.',
 relatedPlace:['Первый жилой дом серии «Мобиль» · Сибирская, 130','95491680'],
 evidence:[['Хронология Государственного архива Хабаровского края','https://sites.google.com/view/gahk85khabkrai/glavstr/8089god/84god']]};
const pier={id:'pier',name:'Дом у пристани',xy:city.pierHome,source:'pier',note:'Невельского, 11А. На современной основе виден контур дома. Год постройки неизвестен.'};
const port={id:'port',name:'Николаевский морской порт',xy:city.pier,year:1923,record:15,archive:'portArchive',note:'Учреждён порт, началось восстановление мастерских. Ориентир на современной карте — пристань. Исторические границы порта не установлены.'};
const portEvents=[port,
 {...port,id:'port-1941',year:1941,last:1941,record:1165,name:'Морской порт · открытие навигации',
  note:'12 мая ледокольный катер «Воевода» помог пароходу «Терек» пришвартоваться. «Терек» начал погрузку у первого причала второго погрузо-разгрузочного участка. На карте отмечена гавань. Точное положение этого причала пока неизвестно.'},
 {...port,id:'port-1942',year:1942,last:1942,record:206,name:'Морской порт · пять новых причалов',
  note:'К навигации 1942 года в порту построили два свайных морских причала и три ряжевых речных. На карте отмечена общая гавань. План с расположением пяти причалов пока не найден.'}
];
function portEventForYear(y){return portEvents.find(e=>e.year===y)||port}
// Approximate search area around the present quay, in the city sheet's projection.
function cityPoint(lon,lat){return [(lon-140.727)*66800/27,(53.1435-lat)*111320/27]}
const coalArea=[
 cityPoint(140.71489,53.13070),cityPoint(140.71582,53.13218),
 cityPoint(140.71682,53.13202),cityPoint(140.71589,53.13054)
];
const coal={id:'coal',name:'Угольный причал · вероятное место',xy:cityPoint(140.7157,53.1314),archive:'coalArchive',
 note:'Пунктир у восточного берега входа в гавань показывает район поиска у причала № 9. Уверенность в привязке архивного кадра средняя. Дата съёмки неизвестна.',
 evidence:[['Спутниковая карта','https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=140.7157,53.1314&level=17']]};
// The modern odd-side addresses 33 and 41 bracket this search, conditional on stable numbering.
const chitaDorm={
 id:'chitinskaya-37',name:'Общежития портовиков · Читинская, 37 и 39',year:1941,last:1941,record:1159,
 xy:cityPoint(140.70273,53.14317),archive:'chitaArchive',
 note:'Весна 1941 года. В доме № 37 ремонтировали общежитие. Пунктир показывает зону поиска между нынешними № 33 и 41 по обе стороны от улицы Луначарского. Точные участки № 37 и 39 неизвестны.'
};
// Leave a gap for Lunacharskogo. The width is illustrative, not a cadastral boundary.
const chitaStrips=[
 [[140.70248,53.14261],[140.70286,53.14260],[140.70288,53.14290],[140.70250,53.14291]],
 [[140.70251,53.14301],[140.70289,53.14300],[140.70297,53.14372],[140.70259,53.14373]]
].map(strip=>strip.map(([lon,lat])=>cityPoint(lon,lat)));
const kanteraDorm={
 id:'kantera-4',name:'Общежитие портовиков · Кантера, 4',year:1941,last:1941,record:1159,
 xy:cityPoint(140.71955,53.1367825),archive:'kanteraArchive',
 note:'Весной 1941 года по этому адресу жили рабочие порта. Пунктиром отмечено вероятное место рядом с ЦУМом. В 2009 году адрес Кантера, 4 указан для кафе «Маэстро». Положение стен общежития неизвестно.'
};
const kanteraArea=[[140.71935, 53.13668], [140.71975, 53.13668], [140.71975, 53.136885], [140.71935, 53.136885]].map(([lon,lat])=>cityPoint(lon,lat));
// A street-level reference only. The midpoint frames the map, not the building.
const kanteraRoute=city.roads.find(([,name])=>name==='улица Кантера')[2];
const routeStart=kanteraRoute[0],routeEnd=kanteraRoute[kanteraRoute.length-1];
const shippingHouse={
 id:'shipping-house-1941',name:'Трёхэтажный дом пароходства',year:1941,last:1941,record:1169,
 xy:[(routeStart[0]+routeEnd[0])/2,(routeStart[1]+routeEnd[1])/2],archive:'shippingArchive',
 mapLabel:'Улица Кантера · участок неизвестен',
 note:'К 7 июня 1941 года трёхэтажное здание уже стояло на улице Кантера. Номер дома, сторона улицы и ближайший перекрёсток неизвестны. Пунктир повторяет ход улицы на современной карте.'
};
// The archive identifies the street; its separate mapped ways must stay separate.
const gorkyRoutes=city.roads.filter(([,name])=>name==='улица Горького').map(road=>road[2]);
const gorkyPoints=gorkyRoutes.flat();
const gorkyXs=gorkyPoints.map(p=>p[0]);
const gorkyWidth=Math.max(...gorkyXs)-Math.min(...gorkyXs);
const gorkyMiddle=Math.min(...gorkyXs)+gorkyWidth/2;
const museumSite={
 xy:gorkyPoints.reduce((a,b)=>Math.abs(a[0]-gorkyMiddle)<Math.abs(b[0]-gorkyMiddle)?a:b),
 archive:'museumGorkyArchive',mapLabel:'Улица Горького · участок неизвестен'
};
const museumRepair={...museumSite,id:'museum-gorky-1944',name:'Бывшая пекарня · ремонт под музей',year:1944,last:1945,record:1141,
 note:'В апреле 1944 года для областного музея выделили бывшую пекарню. На улице Горького начался ремонт. Пунктир показывает улицу. Точный участок ещё не установлен.'};
const museumGorky={...museumSite,id:'museum-gorky',name:'Краеведческий музей на Горького',year:1946,last:1972,record:1142,also:[250],
 note:'Музей открылся 28 сентября 1946 года в здании бывшей пекарни. Номер дома в публикациях расходится. На фотографии в карточке виден фасад. В конце 1972 года начался переезд на Гоголя, 27А.'};
// The protected building fronts Shkolnaya. The modern hospital polygon also includes later wings.
const hospitalPlan=[[-24.258,8.1185],[-21.8441,8.229],[-21.8208,7.719],[-24.2347,7.6085],[-24.258,8.1185]];
const tradeSchool={
 id:'trade-school-1918',name:'Корпус ремесленного училища',year:1918,last:1945,
 xy:[-23.0394,7.9187],p:hospitalPlan,levels:2,source:'tradeSchool',archive:'redHospitalArchive',
 note:'Школьная, 115. К началу шкалы кирпичный корпус уже стоял на углу улиц Школьной и Ленина. Весной 1918 года училище выпустило последних учеников. Позже здесь разместилась городская больница.'
};
const redHospital={
 id:'red-hospital',name:'«Красная больница»',year:1946,record:246,xy:tradeSchool.xy,archive:tradeSchool.archive,
 note:'По записи за 1946 год больницу развернули в здании бывшего ремесленного училища. Музей относит передачу корпуса горздраву к концу 1930-х. Место установлено по плану памятника на Школьной, 115.'
};
// The monument locates the riverside terrace; the circle marks an approximate search area.
const nauticalSite={
 xy:cityPoint(140.71920,53.13618),radius:1.55,archive:'nauticalArchive',
 mapLabel:'Мореходка · район у спуска к порту'
};
const nauticalCollege={...nauticalSite,id:'nautical-college',name:'Мореходное училище на Кантера',
 year:1944,last:1948,record:1064,
 note:'В 1944 году морской техникум преобразовали в мореходное училище. В газете указан его адрес того времени — Кантера, 38. Корпус виден на снимке 1940-х годов. Пунктир показывает участок поиска у спуска к порту.'};
const nauticalSchool={...nauticalSite,id:'nautical-school',name:'Мореходная школа у спуска к порту',
 year:1949,last:1957,record:264,also:[1065],
 note:'В 1949 году училище переехало в Холмск. В его деревянном корпусе открылась мореходная школа. Снимок 1950 года связывает корпус с памятником Невельскому на Кантера. Положение стен известно лишь приблизительно.'};
// The 1997 property register locates the later bakery; its Soviet footprint is unverified.
const bakerySite={xy:cityPoint(140.692255,53.139916),radius:1.75,archive:'breadArchive',mapLabel:'Хлебокомбинат · район поиска'};
const firstOvens={...bakerySite,id:'bakery-1939',name:'Первая очередь хлебокомбината',year:1939,last:1942,record:148,
 note:'В 1939 году заработали пять печей первой очереди. Пунктир показывает вероятную площадку на Благовещенской. Адрес № 3 известен по более поздним документам.'};
const bakery={...bakerySite,id:'bakery',name:'Николаевский хлебокомбинат',year:1943,last:1965,record:209,also:[428],
 note:'В 1943 году завершили строительство хлебокомбината. В 1965 году летопись отмечает реконструкцию хлебозавода. Участок у Благовещенской, 3 показан приблизительно.'};
const flourMill=survey.entries.find(e=>e.id==='flour');
const breadEnd={...bakerySite,id:'first-bus-bread',name:'Первый автобус · Хлебокомбинат',year:1950,last:1950,record:278,
 note:'В 1950 году автобус ходил от Мельзавода до Хлебокомбината. Проезд стоил 25 копеек. Пунктир обозначает вероятный район предприятия. Где именно останавливался автобус, пока неизвестно.'};
const flourEnd={id:'first-bus-mill',name:'Первый автобус · Мельзавод',year:1950,last:1950,record:278,
 xy:flourMill.xy,radius:flourMill.radius,archive:'breadArchive',mapLabel:'Мельзавод · район поиска',
 note:'Второй ориентир первого маршрута — мелькомбинат № 14 на Советской, 154. Пунктир показывает район предприятия. Остановочная площадка и путь автобуса по улицам пока не установлены.'};
const bakeryEvents=[firstOvens,bakery,breadEnd,flourEnd];
const events=[...portEvents,...bakeryEvents,nauticalCollege,nauticalSchool,museumRepair,museumGorky,chitaDorm,kanteraDorm,shippingHouse,postShell,...survey.entries,...city.events,clinic,mobil,tradeSchool,redHospital].sort((a,b)=>a.year-b.year);
const years=[...new Set(events.map(e=>e.year))];
const min=1918,max=1991;
const mnogStation={
 id:'mnogovershinny-power-station',name:'Электростанция Многовершинной партии',sheet:'mnogovershinny',
 xy:[11.8,4.9],radius:9,mapSize:29,searchOnSelection:true,mapLabel:'Электростанция · в пределах посёлка',
 note:'Год строительства неизвестен. По воспоминаниям участников экспедиции, прежняя дизельная станция перестала справляться с нагрузкой. Для новой построили здание на бутобетонном фундаменте и доставили две установки ДГС-300. Во вводе станции участвовали старшие энергетики Т. И. Кодзаев и В. И. Классен. Алан Кодзаев также помнит об участии отца в строительстве. Пунктир обозначает посёлок. Место здания требует уточнения.',
 sourceURL:'https://drive.google.com/file/d/1FGsaNNlm0JJJUtrY32YUnFESGASxEe6e/view?usp=drive_open',sourceLabel:'Мемуары · архив В. В. Шевченко',
 evidence:[['Зимняя панорама посёлка','https://drive.google.com/file/d/1Iv_UQsLyYgWE2FHk1ssQ76Aa28g3h6ZJ/view']]
};
vershinka.station(mnogStation);
const polovinkaPoultry={
 id:'polovinka-poultry-farm',name:'Половинка · Птицеферма',sheet:'polovinka',
 xy:[0,0],radius:7,mapSize:28,searchOnSelection:true,mapLabel:'Половинка · участок птицефермы уточняется',
 note:'Жительница Наталья Сорокина вспоминает крупную птицеферму в Половинке между Николаевском-на-Амуре и Красным. Годы работы, подчинение и место птичников пока неизвестны. Пунктир показывает только поселение.',
 sourceURL:'https://www.astv.ru/news/society/2023-10-26-malen-kie-sela-bol-shoj-strany-sahalinskie-i-habarovskie-polovinki-peredali-privety-drug-drugu',
 sourceLabel:'АСТВ · рассказ жительницы Половинки, 2023'
};
const sovetskayaNurseryPhoto={
 id:'nursery-sovetskaya-gogol-photo',name:'Детские ясли у Советской и Гоголя',dateLabel:'Снимки 1955–1965',
 xy:[-2.08,25.645],radius:2,mapSize:13,searchOnSelection:true,mapLabel:'Советская и Гоголя · перекрёсток',
 note:'В архивной фотоподборке детских яслей указан угол Советской и Гоголя в Николаевске-на-Амуре. Публикатор датирует съёмку 1955–1965 годами. Пунктир охватывает перекрёсток. Номер учреждения, сторона перекрёстка и год постройки не установлены.',
 sourceURL:'https://etoretro.ru/pic36613.htm',sourceLabel:'Две фотографии яслей · «ЭтоРетро»'
};
const undatedRings=[mnogStation,polovinkaPoultry,sovetskayaNurseryPhoto];
const byId=new Map([...events,pier,coal,...undatedRings].map(e=>[e.id,e]));
