'use strict';
// Catalogue anchors carry area-level evidence. Points below only stage the miniatures.
const beaconMap=['AMS · Николаевск-на-Амуре, NN 54-8','https://commons.wikimedia.org/wiki/File:USSR_map_NN_54-8_Nikolayevsk-na-Amure.jpg'];
const capeMap=['AMS · Погиби, NN 54-11','https://commons.wikimedia.org/wiki/File:USSR_map_NN_54-11_Pogibi.jpg'];
const coastSources={
 lunch:['«Красный маяк» · 13 сентября 1940, с. 3','https://sun.tsu.ru/mminfo/2021/000471289/1940/1940_213.pdf#page=3'],
 boats:['«Красный маяк» · 8 января 1941, с. 2','https://sun.tsu.ru/mminfo/2021/000471289/1941/1941_006.pdf#page=2'],
 lamps:['Г. Вагаев · «Красный маяк», 18 марта 1941, с. 4','https://sun.tsu.ru/mminfo/2021/000471289/1941/1941_064.pdf#page=4'],
 homes:['«Красный маяк» · 1 января 1941, с. 4','https://sun.tsu.ru/mminfo/2021/000471289/1941/1941_001.pdf#page=4'],
 smoke:['«Красный маяк» · 11 мая 1941, с. 1','https://sun.tsu.ru/mminfo/2021/000471289/1941/1941_109.pdf#page=1'],
 belt:['Д. Тимофеев · «Комсомольская правда», 17 сентября 1942, с. 4','https://upload.wikimedia.org/wikipedia/commons/d/de/Komsomolskaya-Pravda-77-1942-09-17-all.pdf#page=4'],
 plan:['«Амурский лиман» · о плане города 1945 года, с. 4','https://todaykhv.ru/upload/iblock/fe2/noot584rrrqglak0gw1bjmlg6ukod0bi/amurskiyliman2501-_1_.pdf#page=4'],
 mills:['«Амурский лиман» · календарь, с. 14','https://todaykhv.ru/upload/iblock/fe2/noot584rrrqglak0gw1bjmlg6ukod0bi/amurskiyliman2501-_1_.pdf#page=14'],
 archive:['Фонды Николаевского архива','https://kazaknikol.ru/fondy-kollekcii']
};
function addShores(album){
 const s=coastSources;
 const find=key=>album.find(d=>d.key===key);
 const village='nizhnee-pronge';
 function place(ref,anchor,fields={}){
  const origin=byId.get(anchor),record='shore-'+ref.key;
  const e={id:ref.id,year:ref.year,last:ref.year,name:ref.title,mapLabel:ref.short,
   note:ref.text,xy:origin.xy.slice(),sheet:origin.sheet,radius:origin.radius,
   localOnly:true,record,evidence:[ref.source],...fields};
  if(e.sheet===village)e.name='Нижнее Пронге · '+e.name;
  if(ref.plant)e.landmarkBoundary=yardBoundary;
  if(byId.has(e.id))throw Error('Повторная запись '+e.id);
  byId.set(e.id,e);
  chronicle.years[e.year].push({id:record,text:e.name+'. '+e.note,sourceLabel:ref.source[0],url:ref.source[1]});
  return e
 }
 function add(ref,anchor,fields){
  if(anchor)place(ref,anchor,fields);
  album.push(ref);
  return ref
 }
 const mill=add({key:'yardmill',id:'shipyard-mill',short:'Лесопильный цех',title:'Лесопильный цех судоверфи',place:'Судоверфь · 1938–1940',year:1938,point:[8.36,31.62],site:[1.85,1.22,0],angle:-25,pitch:29,plant:true,
  initial:['Ввод лесопильного цеха','1938'],legend:'Подача брёвен к пилораме',metric:'1939',source:yardYear(1938,139),
  stages:[[1938,'Пилорама'],[1939,'Электропривод']],stageSources:[yardYear(1938,139),yardYear(1939,147)],
  text:'Лесопильный цех сдали в 1938 году. В 1939-м от заводской электростанции получили ток пилорама и бревнотаска. В сентябре 1940 года газета писала о простоях цеха из-за нехватки леса и перебоев с электричеством.',
  basis:'Во второй сцене добавлены подъёмник для брёвен и линия питания. Их устройство и направление условны. Дата установки самой бревнотаски неизвестна.'});
 extendRecord(mill.id,{note:mill.text,dateLabel:'1938 · 1939 · 1940',radius:3.6},s.lunch,s.mills,yardYear(1939,147));
 const power=add({key:'yardpower',id:'shipyard-powerhouse-1939',short:'Электростанция',title:'Электростанция судоверфи',place:'Машинный зал · 1939',year:1939,plant:true,
  point:[10.23,31.87],site:[1.42,.97,0],angle:27,pitch:33,metric:'1939',legend:'Локомобиль в машинном зале',source:yardYear(1939,147),
  text:'В 1938 году начали строить электростанцию. Год спустя в машинном зале поставили первый локомобиль. Станция снабжала энергией лесопильный цех.',
  basis:'Кирпичный корпус показан в разрезе со стороны двора. Форма машины, труба и наружные провода условны. Указана дата первого локомобиля.'});
 extendRecord(power.id,{note:power.text,landmarkBoundary:yardBoundary},yardYear(1938,139));
 add({key:'mess',id:'yard-mess-1940',short:'Столовая верфи',title:'Столовая судоверфи и лесокомбината',place:'В глубине заводского двора · 1940',year:1940,plant:true,point:[7.95,30.36],site:[1.12,.85,0],angle:16,pitch:48,
  metric:'до 50 человек',legend:'Зал для рабочих двух предприятий',source:s.lunch,
  text:'13 сентября 1940 года «Красный маяк» описал небольшую столовую в глубине двора судоверфи. Ею пользовались около 500 рабочих верфи и лесокомбината. Одновременно в зале помещалось не больше 50 человек.',
  basis:'Показан условный разрез зала. В заметке упомянуты табуретки и очереди. Количество столов, размеры здания и расстояние до ворот неизвестны.'},'shipyard',{dateLabel:'13 сентября 1940 · упоминание',radius:5.8});
 extendRecord('first-slipway',{},s.boats,s.plan);
 add({key:'lamp',id:'cape-koshka-dorm-one',short:'Барак № 1',title:'Барак № 1 на мысе Кошка',place:'Мыс Кошка · 18 марта 1941',year:1941,
  point:[-26.78,48.98],site:[1.16,.52,-6],angle:29,pitch:25,metric:'18 марта 1941',legend:'Свет в окнах барака № 1 днём',source:s.lamps,
  text:'Г. Вагаев заметил, что в бараке № 1 на мысе Кошка даже днём горели электрические лампы. Об этом он написал в «Красный маяк». Замечание было адресовано руководству судоремонтных мастерских.',
  basis:'Свет в окнах показан по заметке. Номер дома и мыс известны, дата строительства, материал стен и адрес не установлены.'},'cape-koshka-dorm-five',{dateLabel:'18 марта 1941 · упоминание',keywords:'мыс куэгда электроэнергия свет общежитие'});
 const market=add({key:'seastore',id:'cape-koshka-crew-store',short:'Магазин',title:'Магазин для судовых команд',place:'Мыс Кошка · 10 июня 1941',year:1941,point:[-25.11,49.96],site:[.92,.69,-6],angle:-27,
  legend:'Торговый зал и разгрузка товаров',metric:'10 июня 1941',source:yardYear(1941,1159),
  text:'К началу навигации порт готовился принять сотни грузчиков. 10 июня на мысе Кошка открыли магазин для плавсостава. Круглосуточная работа в летописи упомянута отдельно, применительно к продовольственной базе.',
  basis:'Адрес магазина и его связь со зданием базы неизвестны. Витрины, навес и ящики показаны условно.'});
 extendRecord(market.id,{note:market.text,dateLabel:'10 июня 1941 · открытие'});
 add({key:'loaders',id:'locality-koshka-1158',short:'Дом № 7',title:'Дом № 7 на мысе Кошка',place:'Мыс Кошка · апрель 1941',year:1941,point:[-24.65,53.01],site:[1.39,.59,-6],angle:-18,
  legend:'Переселение части жильцов на Читинскую',metric:'Апрель 1941',source:yardYear(1941,1158),
  text:'В апреле часть жильцов дома № 7 переселилась с мыса на Читинскую улицу. В мае среди построенных общежитий для грузчиков названы № 6 и № 7.',
  basis:'Совпадение номера не доказывает, что в обоих сообщениях речь об одном здании. Для дома на мысе показан пример деревянного жилья.'});
 extendRecord('locality-koshka-1158',{last:1941,name:'Мыс Кошка · Дом № 7',dateLabel:'Апрель 1941 · упоминание'},yardYear(1941,1159));
 for(const k of ['barrack','lamp','loaders','seastore','koshka'])extendRecord(find(k).id,{},s.plan);
 // In Pronge the only secure spatial clues are the village and the water's edge.
 // The quays touch the modern shoreline, not a purported surveyed historic edge.
 const shore={radius:15};
 const wharf=add({key:'fishpier',id:'pronge-fishworks-1931',short:'Первая пристань',title:'Пристань и две казармы рыбозавода',place:'Нижнее Пронге · 14 марта 1931',year:1931,point:[-4.34,-7.97],site:[2.45,2.38,155],angle:27,pitch:32,
  metric:'14 марта 1931',legend:'Одна казарма готова, вторая строится',source:byId.get('pronge-fishworks-1931').evidence[0],
  text:'По мартовской сводке, одна казарма уже стояла, но промерзала. Вторую ещё рубили. На стройке пристани работа тоже продолжалась.',
  basis:'Казармы и недостроенный настил собраны в одну сцену у современного берега. Их взаимное положение, длина пристани и год окончания работ неизвестны.'});
 extendRecord(wharf.id,{...shore,last:1931,dateLabel:'14 марта 1931 · ход стройки',note:wharf.text});
 const belt=add({key:'cannery',id:'locality-nizhnee-pronge-166',short:'Консервный завод',title:'Консервный завод на берегу лимана',place:'Нижнее Пронге · 1939–1943',year:1939,point:[-1.42,-9.39],site:[2.84,2.34,155],angle:24,pitch:34,
  metric:'1942',legend:'Подача рыбы с лодок по конвейеру',initial:['Ручная подача рыбы до реконструкции','1939'],source:s.belt,
  also:['pronge-belt-1942','pronge-cannery-1943'],stages:[[1939,'Ручная подача'],[1942,'Конвейер','pronge-belt-1942']],stageSources:[yardYear(1939,166),s.belt],
  text:'В обзоре за 1939 год завод уже назван расширенным. По репортажу Д. Тимофеева от 17 сентября 1942 года, после переоборудования рыбу с лодок подавали по конвейеру. Набивочная машина заполняла 120 банок в минуту. Это показатель одной машины.',
  basis:'Ручная подача описана в репортаже как прежний способ. Для сравнения выбран 1939 год. Причал, лодка, цех и скорость движения условны. Участок на берегу лимана не установлен.',
  periods:[[1943,'Перебой с сырьём','pronge-cannery-1943'],[1951,'Цеха и лаборатория','pronge-fishworks-lab-1951']]});
 extendRecord(belt.id,{...shore,last:1941,dateLabel:'К 1939 · расширение завода'},s.belt);
 place({...belt,id:'pronge-belt-1942',year:1942,title:'Конвейер консервного завода',text:'В сентябре 1942 года рыбу с лодок на комбинате уже подавали по конвейеру. По данным репортажа, набивочная машина могла заполнять 120 банок в минуту.'},belt.id,{...shore,dateLabel:'17 сентября 1942 · репортаж',keywords:'кунгас механизация консервы горбуша'});
 extendRecord('pronge-cannery-1943',{...shore,last:1943},s.belt);
 const camp='pronge-housing-1940-map';
 const longhouse=find('pronge');
 Object.assign(longhouse,{basis:'Газета называет 14 квартир. Материал стен и планировка неизвестны. В соседних карточках можно осмотреть дом на 24 квартиры и семь отдельных домов.',
  periods:[[1940,'Дом на 24 квартиры','pronge-flats-1940'],[1940,'Семь домов','pronge-cottages-1940']]});
 extendRecord(camp,{name:'Нижнее Пронге · Барак на 14 квартир',keywords:'жилое строительство'});
 add({key:'pronge24',id:'pronge-flats-1940',short:'24 квартиры',title:'Дом на 24 квартиры',place:'Нижнее Пронге · 1940',year:1940,point:[1.73,1.46],site:[1.71,.66,-23],angle:-22,pitch:24,legend:'Завершение строительства жилого дома',metric:'24 квартиры',source:s.homes,
  text:'В 1940 году в посёлке закончили дом на 24 квартиры. Итоги строительства напечатали в первом номере «Красного маяка» за 1941 год.',
  basis:'Два этажа и три подъезда выбраны для иллюстрации. Газета подтверждает количество квартир, но не приводит адрес или план.'},camp,{radius:3.8,last:undefined,constructionEvent:true});
 add({key:'cottages',id:'pronge-cottages-1940',short:'Семь домов',title:'Семь индивидуальных домов',place:'Нижнее Пронге · 1940',year:1940,point:[-.53,.27],site:[2.76,1.94,-23],angle:15,pitch:38,
  legend:'Индивидуальное строительство в посёлке',metric:'7 домов',source:s.homes,
  text:'За 1940 год в посёлке построили семь индивидуальных домов. В той же заметке упомянуты барак и многоквартирный дом.',
  basis:'Семь домов показаны вместе для удобства счёта. Были ли они соседями, неизвестно. Участки, заборы, крыльца и крыши условны.'},camp,{radius:5.7,last:undefined,constructionEvent:true});
 add({key:'postframe',id:'pronge-post-storehouse-1940-map',short:'Почта и склад',title:'Строительство почты и склада',place:'Нижнее Пронге · 1940',year:1940,point:[1.5,5.19],site:[1.63,.88,-19],angle:16,pitch:32,legend:'Почта и склад для магазина рыбкоопа',metric:'Начало работ',source:s.homes,
  text:'В 1940 году в Нижнем Пронге началось строительство почты и склада для магазина рыбкоопа.',
  basis:'Стройка показана только в год сообщения. Степень готовности двух зданий, срок ввода и адреса неизвестны.'});
 extendRecord('pronge-post-storehouse-1940-map',{last:1940});
 add({key:'fishshops',id:'pronge-workshops-1941',short:'Мастерские',title:'Столярная и механическая мастерские',place:'Нижнее Пронге · январь 1941',year:1941,point:[1.85,-8.72],site:[2.24,1.18,155],angle:23,pitch:31,metric:'Январь 1941',legend:'Две мастерские рыбокомбината',source:s.homes,
  text:'К началу 1941 года в столярной мастерской установили циркульную пилу и токарный станок. В посёлке оборудовали и новую механическую мастерскую.',
  basis:'Показаны цех и открытая рабочая площадка с досками. Расположение мастерских рядом и наличие у каждой своего здания условны.'},camp,{...shore,dateLabel:'1 января 1941 · публикация'});
 const smoke=add({key:'smokery',id:'pronge-smokehouse-1941',short:'Коптильный завод',title:'Коптильный завод в Нижнем Пронге',place:'Нижнее Пронге · 1941–1942',year:1941,point:[-1.77,-4.7],site:[1.76,1.08,155],angle:-26,pitch:28,
  metric:'Май 1941',legend:'Завод ещё достраивают',source:s.smoke,
  text:'В январе 1941 года газета писала о готовом здании и предстоящем монтаже. В мае завод ещё достраивали. В сентябре 1942 года корреспондент уже упоминает копчение рыбы на комбинате.',
  basis:'Неизвестно, в каком здании коптили рыбу в 1942 году. План в 300 тонн копчёностей в месяц из январской заметки не подтверждает фактический выпуск. Камеры и трубы показаны условно.'});
 extendRecord(smoke.id,{...shore,last:1942,note:smoke.text,dateLabel:'1941 · достройка / 1942 · копчение'},s.homes,s.belt);
 extendRecord('pronge-fishworks-lab-1951',{},s.belt);
 album.sort((a,b)=>(a.stages?.[0][0]||a.year)-(b.stages?.[0][0]||b.year))
}
