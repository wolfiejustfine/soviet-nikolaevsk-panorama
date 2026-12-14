'use strict';
// The airport sheet and the city use the same local scale. Align both ends of
// the surveyed modern runway, without changing the historical atlas datasets.
const fieldSheet=survey.sheets.airport;
const sheetAxis=fieldSheet.airstrips.find(p=>p.length>1&&p.at(-1)[0]-p[0][0]>60);
const airShift=airfieldData.runway[0].map((v,i)=>v-sheetAxis[0][i]);
const airWorld=([x,z])=>[x+airShift[0],z+airShift[1]];
// Exclude the modern service spur to the runway. It would cross the older strip symbol.
const airportRoads=fieldSheet.roads.map(([k,n,p])=>[k,n,p.map(airWorld)]).filter(([, ,p])=>
 !p.some(([x,z])=>Math.abs(x+186.385)<.01&&Math.abs(z+43.876)<.01));
const airportFootprints=fieldSheet.footprints.map(p=>p.map(airWorld));
const airportBoundary=byId.get('aviation-144').landmarkBoundary.map(airWorld);
const airHistory=['История Николаевского-на-Амуре центра ОВД','https://ovdrf.ru/page/393'];
const airLibrary=['ДВГНБ · историческая справка, с. 26','https://www.fessl.ru/docs-downloads/kraeved/NNA165/Hisspr.pdf#page=26'];
const airHomeSource=id=>['Паспорт дома · «Открытый адрес»','https://openaddress.ru/houses/'+id];
const stationPoint=[-179.95,-30.92];
const stripEnds=[[-213.45,-43.1],[-163.55,-38.98]]; // Approximate symbol only, NOT runway 11/29.
for(const e of byId.values())if(e.sheet==='airport'){
 e.xy=airWorld(e.xy);delete e.sheet;
 e.landmarkBoundary=airportBoundary;
 e.keywords='Аэропорт Сергеевка авиация';
}
extendRecord('airport-1941',{name:'Сухопутный аэродром у Сергеевки',mapLabel:'Аэродром · полоса показана условно',xy:[-188.5,-41.04],last:1991,mapSize:74,areaOnly:true,
 note:'В конце 1941 года на плато между Каморой и Личи закончили взлётную полосу. Летом 1948 года отсюда уже летал 257-й гражданский авиаотряд. Местоположение, длина и покрытие первой полосы не установлены. На карте это условный знак. Строительство нынешней ВПП 11/29 началось в 1992 году.'},
 airHistory,['Новая ВПП · сообщение правительства края','https://www.kommersant.ru/doc/2498879']);
extendRecord('aviation-144',{areaOnly:true,xy:[-183.6,-31.8],mapSize:12,mapLabel:'144-й авиаотряд',
 note:'История местного центра ОВД датирует организацию 144-го отряда 1951 годом. Городская летопись называет и 1951, и 1952 год. В справке ДВГНБ объединение с аэропортом отнесено к 1952 году. Отдельное здание отряда не установлено.'},airLibrary,airHistory);
extendRecord('aviation-nikolaevsk',{areaOnly:true,xy:[-183.6,-31.8],mapSize:12,mapLabel:'Объединённый авиаотряд'},airLibrary);
const airRegister=[
 ['Горисполком · фонды Р-167-Н и Р-834','https://guides.rusarchives.ru/node/18153'],
 ['Авиаотряд · фонд П-2043, 1960–1989','https://guides.rusarchives.ru/node/17485']
];
const canteenRecord={
 key:'canteen',id:'airport-1957',short:'Столовая',title:'Столовая аэровокзала',year:1957,last:1957,
 point:stationPoint,site:[.60,.42,5],angle:19,pitch:44,record:355,source:yardYear(1957,355),
 legend:'Условная расстановка столов',metric:'1957 · 40 мест',
 periods:[[1952,'Фасад с балконом','airport-photo-1952'],[1991,'Вход в июле','airport-photo-1991']],
 text:'В 1957 году в новом здании аэровокзала открылась столовая на 40 мест. В той же записи упоминается чайная на 80 мест. Она находилась на городском рынке.',
 basis:'Известна вместимость. Десять столов по четыре места, отделка и раздача показаны условно. Это разрез зала внутри аэровокзала. План здания, этаж и год ввода самого аэровокзала ещё не установлены.'
};
extendRecord('airport-1957',{xy:stationPoint,mapSize:10,areaOnly:false,name:'Столовая аэровокзала · 40 мест',last:1957});
const airAlbum=[canteenRecord,
 {key:'watch',id:'air-watch',short:'Вышка',title:'Деревянная вышка',year:1938,last:1983,point:[-182.68,-31.83],site:[.63,.53,5],angle:-24,
  metric:'1938',legend:'Три этажа деревянной вышки',periods:[[1965,'Диспетчеры'],[1983,'Переезд служб','air-centre']],
  text:'По воспоминаниям работников аэропорта, деревянную трёхэтажную вышку построили в 1938 году. В начале 1950-х её заняли гражданские службы. Здесь работали диспетчеры, связисты, штурманы и метеорологи.',
  basis:'Службы переехали в 1983 году. Когда разобрали старую вышку, неизвестно. Верхнее остекление и балкон показаны условно.'},
 {key:'radiohouse',id:'air-radio',short:'Радиоцентр',title:'Передающий радиоцентр',year:1945,point:[-174.64,-26.85],site:[.65,.43,6],angle:24,
  metric:'1945',legend:'Деревянный радиоцентр с двумя мачтами',
  text:'В 1945 году у аэропорта появилась служба связи. В неё входили передающий радиоцентр и радиобюро. Связист Владимир Панов вспоминал деревянный дом с двумя деревянными мачтами.',
  basis:'Известно только, что радиоцентр стоял на окраине города возле аэропорта. Отдельного дома для радиобюро на карте нет. Оно находилось в здании управления.'},
 {key:'tent',id:'aviation-257',title:'Брезентовый аэровокзал',short:'Палатка',year:1948,point:[-184.33,-31.05],site:[.41,.32,5],angle:-22,
  metric:'До 1950 года',legend:'Палатка для пассажиров',periods:[[1941,'Аэродром','airport-1941'],[1950,'Первое помещение','airport-1950']],
  text:'Пока у гражданских авиаторов не было своего здания, пассажиров принимали в брезентовой палатке. В 1948 году создали 257-й авиаотряд. Летом его самолёты летали с аэродрома, зимой со льда залива.',
  basis:'Для показа палатки выбраны 1948–1949 годы. Когда её поставили и как она выглядела, источник не сообщает.'},
 {key:'airhut',id:'airport-1950',short:'Штаб',title:'Первое помещение аэропорта',year:1950,point:[-184.33,-31.05],site:[.65,.41,5],angle:23,
  metric:'1950',legend:'Администрация, техническое отделение и штаб',periods:[[1952,'144-й отряд','aviation-144'],[1963,'Объединённый отряд','aviation-nikolaevsk']],
  text:'В 1950 году сотрудники аэропорта своими силами построили небольшое помещение. Под одной крышей разместились администрация, техническое отделение и штаб лётного отряда.',
  basis:'Здание условно поставлено на месте палатки. Связь со зданием на фотографии 1952 года не установлена.'},
 {key:'terminal',id:'airport-photo-1952',also:['airport-photo-1991'],title:'Два облика аэровокзала',short:'Аэровокзал',point:stationPoint,site:[1.69,.75,5],year:1952,angle:26,pitch:14,
  stages:[[1952,'С балконом','airport-photo-1952'],[1991,'Два этажа','airport-photo-1991']],periods:[[1957,'Столовая на 40 мест','airport-1957']],
  photos:[['air-1952.jpg','1952 год по подписи. На фасаде видны вывеска «Николаевск», балкон и боковые входы.'],
   ['air-square.jpg','Дата неизвестна. Под высокой вывеской видны три секции остекления. Справа заметны крыльцо и треугольное окно.'],
   ['air-bus.png','Дата неизвестна. На перилах висит вывеска «Аэропорт». Над ней видны три отдельных проёма. Справа стоит автобус.'],
   ['air-late.jpg','В названии файла указан широкий период «70-80-90 годы». Верхние окна идут вдоль фасада. Дата съёмки неизвестна.'],
   ['air-1991.jpg','Июль 1991 года. Ступени, двери и часть надписи над входом совпадают с общим видом.']],
  photoYears:[1952,null,null,null,1991],
  text:'У раннего фасада над входом возвышается балкон, от него в стороны идут низкие крылья. На позднем общем виде верхний ряд окон продолжается вправо и влево. Три снимка из пяти не имеют точной даты.',
  basis:'Пока неясно, были ли это разные здания, перестройка или виды с разных сторон. На карте совмещены условные точки. В 1957 году отдельно показана столовая.'},
 {key:'heli',id:'air-mi4',short:'Ми-4',title:'Вертолёт Ми-4',year:1960,angle:-25,point:[-177.72,-33.16],site:[.92,.88,-9],record:380,source:yardYear(1960,380),
  metric:'1960',legend:'Вертолёт местного авиаотряда',transport:true,
  text:'В 1960 году в Николаевский аэропорт поступили вертолёты Ми-4. До этого, в 1956 году, местные авиаторы получили первый Ми-1.',
  basis:'Условная модель гражданского вертолёта. Цвета, место стоянки и срок службы отдельной машины неизвестны.'},
 {key:'startdesk',id:'air-skp',short:'Диспетчеры',title:'Стартовый диспетчерский пункт',year:1968,angle:24,point:[-171.76,-35.77],site:[.58,.42,5],
  metric:'1968',legend:'Стартовый диспетчерский пункт',periods:[[1975,'Пункт подхода'],[1980,'Воспоминания']],
  text:'В 1968 году на аэродроме построили стартовый диспетчерский пункт. Ветераны вспоминали, что зимой здание приходилось дополнительно обогревать. В 1975 году здесь начал работу диспетчерский пункт подхода.',
  basis:'Год постройки известен. Число окон и форма остеклённой части условны. Это отдельное здание, его не следует путать с деревянной вышкой.'},
 {key:'aircentre',id:'air-centre',short:'Новый корпус',title:'Центр управления полётами',year:1983,point:[-176.88,-30.88],site:[1.46,.65,6],angle:24,
  metric:'1983',legend:'Переезд в трёхэтажный кирпичный корпус',periods:[[1938,'Старая вышка','air-watch']],
  text:'В 1983 году службы переехали из деревянной вышки в трёхэтажное кирпичное здание на территории аэродрома. Корпус строили работники авиапредприятия.',
  basis:'Дата показывает переезд. Этажность и материал подтверждены. Фасады и план здания пока неизвестны.'},
 {key:'jet40',id:'air-yak40',short:'Як-40',title:'Пассажирский Як-40',year:1984,record:615,angle:26,point:[-181.02,-33.75],site:[1.01,1.04,-18],source:yardYear(1984,615),transport:true,
  metric:'1984',legend:'Собственные Як-40 у авиапредприятия',
  text:'По городской летописи, в 1984 году предприятие начало эксплуатировать собственные Як-40. В том же году летопись упоминает поступление чехословацких Л-410.',
  basis:'Речь о собственных самолётах предприятия. Год первого прилёта Як-40 в город неизвестен. Окраска и стоянка условны.'}
];
const airHousing=[
 ['5',1977,1,2,2,[-136.62,-15.86],[.53,.39,82],'f31454a7-729a-4737-a56b-fcb8283d685e'],
 ['6',1977,1,2,2,[-135.06,-15.12],[.57,.39,-96],'81bac0a8-3cba-4d2b-b35a-2ee4dbaa067b'],
 ['1',1982,2,2,27,[-141.6,-16.97],[1.42,.55,-9],'79252f06-7cb8-4cac-a5f7-3f136f67db4e'],
 ['3',1985,2,5,37,[-138.12,-16.19],[2.25,.56,169],'7398b79d-ee98-4281-80b1-77f0cabc4364'],
 ['2а',1990,2,3,18,[-153.845,-19.186],[2.055,.542,-2],'597f083d-5fd8-431e-b6a6-885d02ad85c7']
];
for(const [num,year,levels,doors,flats,point,site,source] of airHousing){
 const known=num==='2а',id=known?'house-258590941':'address-city-ul-aerodromnaya-'+num+'-'+year;
 const text=levels===1?'Одноэтажный деревянный дом на две квартиры с двумя входами.':
  (known?'Двухэтажный дом со стенами из разных материалов.':'Двухэтажный деревянный дом.')+' По паспорту в доме '+flats+' квартир и '+doors+(doors===5?' подъездов.':' подъезда.');
 const basis=known?'Положение и габариты взяты с карты. Высота окон, рисунок фасада и крыльца условны.':'Паспорт подтверждает год, этажность, число квартир и подъездов. Точный контур не установлен. Дом показан у соответствующего участка улицы.';
 airAlbum.push({key:'aviators'+(known?'2a':num),id,short:'Дом № '+num,title:'Аэродромная, '+num,year,site,point,angle:23,levels,doors,flats,number:num,source:airHomeSource(source),text,basis,
  metric:year+' год',legend:'Аэродромная, '+num+' · '+(levels===1?'две квартиры':flats+' квартир'),known});
}
airAlbum.sort((a,b)=>a.year-b.year);
const terminalStudy=airAlbum.find(d=>d.key==='terminal');
terminalStudy.photoLinks=[...byId.get(terminalStudy.id).evidence.slice(0,3),...byId.get(terminalStudy.also[0]).evidence.slice(0,2)];
[terminalStudy.photoLinks[1],terminalStudy.photoLinks[2]]=[terminalStudy.photoLinks[2],terminalStudy.photoLinks[1]];
[terminalStudy.photoLinks[3],terminalStudy.photoLinks[4]]=[terminalStudy.photoLinks[4],terminalStudy.photoLinks[3]];
for(const d of airAlbum){
 d.airport=true;d.yard=true;d.place=(d.number?'Улица Аэродромная':'Сергеевка')+' · '+(d.stages?'1952 и 1991':d.year);
 d.photos??=[['air-'+d.key+'.svg','Условная схема по сведениям из источника. Пропорции и цвет выбраны для модели.']];
 d.source??=d.photoLinks?.[0]||airHistory;
 if(!byId.has(d.id)){
  const record=d.record||d.id;
  byId.set(d.id,{id:d.id,name:d.title,year:d.year,last:d.last,xy:d.point,radius:2.4,record,localOnly:true,note:d.text,evidence:[],landmarkBoundary:d.key==='radiohouse'?undefined:airportBoundary});
  if(!d.record)chronicle.years[d.year].unshift({id:record,text:d.text,sourceLabel:d.source[0],url:d.source[1]});
 }
 const e=byId.get(d.id);
 const note=d.key==='terminal'?'Снимок подписан 1952 годом. Под вывеской «Николаевск» видны балкон и высокий центральный объём. С обеих сторон к нему примыкают одноэтажные крылья.':d.number?d.year+' год постройки. '+d.text:d.text;
 extendRecord(d.id,{mapLabel:d.key==='terminal'?'Аэровокзал · 1952':d.title,keywords:'Аэропорт Сергеевка авиация '+(d===canteenRecord?'аэровокзал столовая 40 мест ':'')+(d.number?'жильё посёлок Аэропорт':d.transport?'стоянка самолёт':'')+' '+d.title,note,levels:d.levels||e.levels},
  ...[d.source,...(d.key==='heli'?[airHistory]:d.key==='jet40'?[yardYear(1984,614)]:[])].filter(s=>!e.evidence?.some(a=>a[1]===s[1])));
}
extendRecord('airport-1957',{mapLabel:'Столовая · 40 мест'});
extendRecord('aviation-nikolaevsk',{},airRegister[1]);
extendRecord('aviation-257',{last:1949,name:'257-й авиаотряд · брезентовый аэровокзал'},yardYear(1948,260));
extendRecord('airport-photo-1991',{mapLabel:'Аэровокзал · 1991',note:'Снимок входа сделан в июле 1991 года. С общим видом фасада совпадают ступени, окно справа и фрагмент надписи над входом. Точный год появления этого фасада неизвестен.'});
const airStops=[...airAlbum,{...terminalStudy,id:'airport-photo-1991',year:1991,title:'Аэровокзал в июле 1991 года'}];
function airPosition(d,year){
 return d===terminalStudy&&year===1991?airStops.length-1:airStops.indexOf(d)
}
