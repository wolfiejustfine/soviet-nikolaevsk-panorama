'use strict';
// Book, map and album share these references. A scan date cannot date a building.
const ozEvidence={
 works:mayak(1945,188,2,'23 сентября'),
 office:mayak(1945,190,2,'26 сентября'),
 winch:mayak(1945,107,2,'2 июня'),
 promise:mayak(1944,10,4,'14 января'),
 report:mayak(1945,47,1,'10 марта'),
 repair:mayak(1941,109,2,'11 мая'),
 launch:mayak(1945,67,2,'7 апреля'),
 club:mayak(1940,202,3,'31 августа'),
 hall:mayak(1945,40,2,'28 февраля'),
 fire:mayak(1943,182,3,'3 сентября'),
 packing:mayak(1946,151,1,'31 июля'),
 women:['«Красный маяк» · июль 1941, № 158, с. 4',mayak(1941,158,4,'')[1]],
 print:['Отпечаток «Осенняя путина на Нижнем Амуре» · оборот','https://archivogram.top/21175414-fotografiya_osennyaya_putina_na_nizhnem_amure'],
 roe:['Икорный цех · Н. К. Заикин, сентябрь 1963','https://archivogram.top/34237752-kollektsiya_negativov_nikolaevskiy_rayon_1950-1980-e_gg_ozerpah'],
 wash:['Цех переработки рыбы · негатив, 1960-е','https://archivogram.top/32600583-kollektsiya_fotonegativov_kon_50-h_nach_80-h_gg_hh_v_nikolaevskiy_rayon_-_s_ozerpah_tseh_po_pererabotke_ryby'],
 wash2:['Цех переработки рыбы · второй негатив, 1960-е','https://archivogram.top/32600352-kollektsiya_fotonegativov_kon_50-h_nach_80-h_gg_hh_v_nikolaevskiy_rayon_-_s_ozerpah_tseh_po_pererabotke_ryby'],
 catch:mayak(1948,170,1,'27 августа'),
 farm:mayak(1941,64,4,'18 марта'),
 sheet:['Генштаб · N-54-103, местность на 1991 год, издание 1994 года','https://satmaps.info/map.php?s=100k&map=n-54-103'],
 model:['Музей им. В. Е. Розова · поступление макета в 1960 году','https://nik-mkm.ru/o-muzee/hronologiya-muzeya.php'],
 author:['Музей им. В. Е. Розова · Николай Кузьмич Заикин','https://nik-mkm.ru/publications/public.php?id=76']
};
const ozFrames=[
 [11040,96,42312952,1],[11041,96,42313027,1],[11042,96,42313446,2],
 [11043,97,42314064,0],[11044,97,42314170,0],[11045,98,42314854,0],
 [11046,98,42315003,1],[11047,99,42315268,1],[11048,99,42315674,0],[11049,99,42315796,0]
].map(([no,page,image,view])=>({no,view,link:['НКМ ОФ 3707/'+no+' · описание','https://www.sinref.ru/000_uchebniki/02700kultura/987_Katalog_muzei_fond_muzei_13/0'+page+'.htm#:~:text='+image]}));
function addOzerpakh(album,add,entry){
 const s=ozEvidence,o='ozerpakh',ref=k=>album.find(d=>d.key===k);
 const also=(id,...links)=>extendRecord(id,{},...links);
 extendRecord('ozerpakh-fish-works-1944',{dateLabel:'1944 · обязательства по строительству',mapLabel:'Проект складов и плота'},s.promise);
 const ice=ref('iceplant');
 ice.place='Озерпах · 1932–1945';ice.listDates='1932 / 1936 / 1939 / 1940 / 1943 / 1945';
 ice.text+=' В сентябре 1945-го газета называет соседний с холодильником консервный завод.';
 ice.periods.push([1945,'Соседние цеха','ozerpakh-cold-store-1943']);
 extendRecord('ozerpakh-cold-store-1943',{last:1945,attestedYears:[1943,1945],dateLabel:'1943 · работа в путину / 1945 · упоминание',note:'Газета 1943 года подтверждает работу холодильника в путину. Репортаж в сентябре 1945-го указывает, что рядом стоял консервный завод. Взаимное положение корпусов выбрано по этому описанию.'},s.works);
 // Continuity of a built structure here is evidenced by the factory story.
 // Keep the 1944 interval distinct from a written attestation.
 const tins=ref('ozcans'),trial='oz-trial-1943';
 const first='1 сентября 1943 года на консервном заводе Озерпаха опробовали конвейер. На склад поступили первые десять ящиков лососевых консервов. После пробы исправляли недочёты.';
 entry({...tins,id:trial,year:1943,title:'Пробный пуск конвейера',text:first,source:s.fire},o,{dateLabel:'1 сентября 1943 · пробный пуск'});
 tins.also.unshift(tins.id);tins.id=trial;tins.year=1943;
 tins.place='Озерпах · 1943–1945';tins.short='Консервный завод';
 tins.stages.unshift([1943,'Проба',trial]);tins.stages[1]=[1944,'Наладка','ozerpakh-tins-build-1944'];
 tins.stageSources=[s.fire,fishSources.shift,fishSources.shift];
 tins.initial=['Пробный пуск конвейера','10 ящиков'];
 tins.middle=['Завершение работ и наладка','1944'];
 tins.text=first+' В 1944-м завершали работы. По очерку Г. Бычкова, 1945-й стал первой полноценной путиной.';
 tins.basis='На схеме 1943 года можно пересчитать десять ящиков. В 1945 году откройте дневник смены. Соседство завода с холодильником подтверждено. Положение оборудования и путь от плота до бункера условны.';
 extendRecord(tins.also[0],{note:'В 1944 году завершали стройку и устраняли недостатки монтажа. Первую пробную партию получили ещё в сентябре 1943 года.'},s.fire);
 extendRecord(tins.also[1],{note:'В путину 1945 года на заводе случались перебои с подачей тока, рыбы и тары. С плота рыбу доставляли в заводской бункер. Банки и крышки приходили из Нижнего Пронге.'},s.works);
 for(const id of [trial,...tins.also])also(id,s.works,s.fire);
 const smoke=ref('smokeframe'),done='oz-smoke-1945';
 smoke.title='Коптильный завод';smoke.place='Озерпах · 1940 и 1945';
 smoke.stages=[[1940,'Стройка'],[1945,'Построен',done]];smoke.also=[done];smoke.snapshots=true;
 smoke.stageSources=[fishSources.engineer,s.works];
 smoke.initial=[smoke.legend,'1940'];smoke.legend='Коптильный завод к концу войны';smoke.metric='1945';
 smoke.text+=' В сентябре 1945 года «Красный маяк» включил его в число построенных за войну предприятий.';
 smoke.basis='День ввода не установлен. Отдельно показаны два состояния по сообщениям разных лет. Число камер, форма труб и положение здания условны.';
 entry({...smoke,id:done,title:'Коптильный завод построен',year:1945,source:s.works},o);
 also(smoke.id,s.works);
 const crane=ref('ozcrane');
 crane.point=[22.42,-7.93];crane.site=[1.91,2.52,-152];crane.angle=202;crane.pitch=24;
 crane.text='Десять негативов Н. К. Заикина в музейной описи посвящены Озерпаху. В четырёх описаниях причал с краном виден справа от катера с лодками. В пятом кран находится на переднем плане.';
 crane.basis='Доступны описания кадров. Трёхмерная сцена показывает возможную композицию. Число лодок, траектория катера, устройство крана и положение причала условны. Дата съёмки известна до десятилетия.';
 extendRecord(crane.id,{note:crane.text+' Положение справа относится к кадру. На карте выбран берег у мыса, точная точка съёмки неизвестна.'},ozFrames[1].link,ozFrames[2].link,ozFrames[6].link,s.author,s.model,s.sheet);
 // The chronicle and local catalogue describe the same library and houses.
 // Retain links by resolving both historic IDs to one canonical record.
 for(const [alias,id] of [['locality-ozerpakh-329','ozerpakh-library-1954'],['locality-ozerpakh-430','ozerpakh-housing-1965']]){
  const old=byId.get(alias),e=byId.get(id);
  e.also=[...new Set([...(e.also||[]),...(old.also||[])])];
  byId.set(alias,e)
 }
 function study(key,id,year,point,site,title,short,legend,metric,source,text,basis,fields={},angle=22,pitch=31){
  const years=fields.attestedYears||[year];
  return add(o,{key,id,short,title,place:'Озерпах · '+years.join(' / '),year,point,site,angle,pitch,legend,metric,source,text,basis},{note:text,...fields})
 }
 study('ozworks','ozerpakh-fish-combine-1926',1926,[8.06,10.35],[1.84,1.05,-33],'Промысел и рыбокомбинат','Рыбокомбинат','Ранний промысел у лимана','1926',yardYear(1926,58),
  'По летописи, в 1926 году на основе промысла потребительской кооперации возник комбинат. В первые годы здесь ловили и обрабатывали лосося. Завод Пуир вошёл в состав «Озерпаха» по приказу от 13 января 1956 года.',
  'Обобщённый образ производственной площадки. Год основания относится к предприятию. Срок службы первых построек неизвестен.',{last:1969,dateLabel:'1926 · создание комбината'});
 also('ozerpakh-fish-combine-1926',limanSources.archives,coastSources.archive);
 study('ozfleet','oz-fleet-1941',1941,[10.63,7.56],[2.24,1.61,-31],'Ремонт катеров и кунгасов','Ремонт флота','Катер на опорах, кунгас и двигатель','1941 / 1945',s.repair,
  'В мае 1941 года из шести моторных катеров успели отремонтировать два. В апреле 1945-го газета писала об установке двигателей на корпуса катеров и ремонте кунгасов.',
  'Условная открытая площадка на берегу. Способ подъёма на сушу и расположение места ремонта неизвестны.',{attestedYears:[1941,1945],last:1945});
 also('oz-fleet-1941',s.launch);
 study('ozcask','oz-cooper-1941',1941,[1.23,8.76],[1.52,1.1,-28],'Бондарный цех','Бондари','Клёпка, обручи и тара','Июль 1941',s.women,
  'Когда в начале июля шла укладка рыбы, на комбинате не хватило бочек. Газетная заметка называет и собственный бондарный цех Озерпаха.',
  'На схеме бочка в сборке и готовая тара. Производительность цеха и адрес не установлены.');
 study('ozwash','ozerpakh-processing-1946',1941,[5.17,11.54],[1.76,1.17,-32],'Цех обработки рыбы','Обработка','Мойка рыбы и подготовка к отправке','1941 / 1946',s.women,
  'В июле 1941 года в цех пришли 40 новых работниц из числа домохозяек. В 1946 году к 25 июля обработчики выполнили задание по горбуше на 103 процента.',
  'Схема показывает мойку и укладку. Один адрес в разные годы не подтверждён. Второй год на схеме относится к июльскому отчёту.',{year:1941,attestedYears:[1941,1946],last:1946,dateLabel:'Июль 1941 · июль 1946'});
 also('ozerpakh-processing-1946',s.packing);
 study('oztrap','oz-weir-1940',1940,[14.22,14.61],[3.75,2.38,-28],'Амурский заездок','Заездок','Городьба, садок и помост','1940 / 1948',s.club,
  'В августе 1940 года шторм угрожал трём заездкам Озерпаха. В 1945 году один заездок описан с борта «Петаха». 25 августа 1948-го бригада Короткова сдала комбинату 132 центнера осеннего лосося.',
  'Заездок — стационарная рыболовная ловушка. Показан один условный пример в акватории у посёлка. Места лова, размеры сооружений и их преемственность не установлены.',{attestedYears:[1940,1945,1948],last:1948},21,38);
 also('oz-weir-1940',s.works,s.catch);
 study('ozraft','ozerpakh-unloading-1945',1945,[8.78,11.98],[2.75,2.14,-31],'Приёмный плот и катер «Петах»','Приёмный плот','Транспортёр для подачи улова на плот','1945',s.works,
  'В марте механизацию разгрузки ещё планировали. 2 июня газета сообщила о задании отремонтировать транспортёр подачи рыбы на плот. К сентябрю плот назван механизированным. В очерке к нему подходит катер «Петах».',
  'На схеме короткий транспортёр подаёт рыбу на настил. Механизм для доставки до заводского бункера не установлен. Силуэт «Петаха» условный.',{name:'Озерпах · приёмный плот и катер «Петах»',dateLabel:'Март, июнь и сентябрь 1945',mapLabel:'Приёмный плот'},18,33);
 also('ozerpakh-unloading-1945',s.winch,s.office,s.model);
 study('ozbench','oz-mechanics-1945',1945,[1.63,6.45],[1.54,1.03,-31],'Механический цех комбината','Механический цех','Мастерская для завода и флота','Июнь 1945',s.winch,
  'Рабочим поручили отремонтировать транспортёр, испытать механизацию приёмного плота и изготовить детали для консервного завода и флота.',
  'Работы перечислены в задании. Станок, верстаки и привод служат иллюстрацией.');
 study('ozdine','oz-canteen-1945',1945,[7.23,6.27],[1.59,1.2,-28],'Столовая рыбокомбината','Столовая','Зал с окнами и раздачей','1945',s.works,
  'В сентябрьском очерке о возвращении Анатолия Лещёва в Озерпах столовая упомянута среди построек военных лет. Автор отметил просторный и светлый зал.',
  'Показан условный разрез. Число мест, год открытия и близость к другим цехам требуют проверки.',{},16,36);
 study('ozdesk','oz-director-1945',1945,[4.96,5.32],[1.24,.84,-31],'Контора рыбокомбината','Контора','Крыльцо и доска с приказом','1945',s.office,
  'В номере от 26 сентября говорится о приказе директора, вывешенном у конторы Озерпахского рыбокомбината.',
  'Доска объявлений у входа поясняет сюжет заметки. Архитектура конторы и её положение на берегу неизвестны.');

 const onset=byId.get('ozerpakh-unloading-1945');
 Object.assign(chronicle.years[1945].find(q=>q.id===onset.record),{text:onset.name+'. '+onset.note,sourceLabel:s.works[0],url:s.works[1]});
 chronicle.years[1941].push({id:'oz-processing-early',text:'Озерпах · цех обработки. В июле к работе приступили 40 домохозяек.',sourceLabel:s.women[0],url:s.women[1],placeLinks:['ozerpakh-processing-1946']});
 const wash=ref('ozwash');
 extendRecord(wash.id,{also:[...byId.get(wash.id).also||[],'oz-processing-early']});
 wash.also=['oz-processing-sixties'];
 entry({...wash,id:wash.also[0],source:s.wash},o,{year:undefined,visibleFrom:1960,last:1969,record:undefined,dateLabel:'1960-е · два негатива',note:'Два музейных описания подтверждают наличие цеха переработки рыбы в Озерпахе в 1960-х. Связь здания с цехом 1940-х годов не установлена.'});
 also(wash.also[0],s.wash2);
 wash.text+=' Два негатива цеха переработки относятся к 1960-м годам. Здание могло меняться.';
 wash.place+=' / 1960-е';wash.listDates='1941 / 1946 / 1960-е';
 wash.periods=[[1941,'Мойка рыбы'],[1946,'Отчёт за июль'],[1960,'Музейная опись',wash.also[0],'1960-е']];
 also(wash.id,s.wash,s.wash2);
 also(crane.id,s.print);
 crane.text+=' На обороте отдельного отпечатка «Осенняя путина на Нижнем Амуре» указано, что кунгасы с рыбой подают к приёмному плоту Озерпахского рыбокомбината.';
 study('ozbase','ozerpakh-fish-base-1970',1970,[22.34,-5.04],[2.12,1.22,29],'Сезонная рыбобаза','Рыбобаза','Посол и заморозка для Чнырраха','25 человек',yardYear(1970,1082),
  'С 1 января 1970 года сезонная база «Озерпах» вошла в объединение. В 1989 году здесь солили и замораживали рыбу для Чнырраха. На базе работали 25 человек.',
  'Обозначение «рыб.» на листе N-54-103 помогает выбрать берег. Принадлежность знака конкретной базе и контуры зданий не установлены.',{attestedYears:[1970,1989],last:1989});
 also('ozerpakh-fish-base-1970',s.sheet,yardYear(1989,671));
 study('ozforest','ozerpakh-timber-site',1989,[-3.61,6.11],[2.8,1.54,-26],'Лесоучасток Нижнеамурского рейда','Лесоучасток','Брёвна на подкладках и бытовка','Около 150 человек',yardYear(1989,671),
  'В 1989 году на лесоучастке работало около 150 человек. Это в шесть раз больше, чем на рыбобазе.',
  'Штабеля обозначают работу с лесом. Где располагались склад и контора участка, неизвестно.',{},-19,30);
 study('ozblock','ozerpakh-housing-1965',1965,[4.5,-2.36],[3.3,2.29,-56],'Четыре дома и колодец','Жилые дома','Четыре дома по двенадцать квартир','48 квартир',yardYear(1965,430),
  'В 1965 году в Озерпахе стояли четыре 12-квартирных дома. Воду брали из артезианского колодца. Водопровод ещё планировали. Среди посадок названы смородина и сливы.',
  'На схеме колодец показан во дворе для удобства обзора. Расстановка домов, этажность и место посадок условны. Планы следующего жилого района не включены.',{},27,36);
 study('ozreading','ozerpakh-library-1954',1954,[6.94,1.14],[1.43,.95,30],'Сельская библиотека','Библиотека','Полки, столы и книги для передвижек','1954',yardYear(1954,329),
  'Библиотека открылась в 1954 году. Спустя пару лет она переехала в деревянный дом с клубом и магазином. В летописи упомянуты 15 библиотек-передвижек.',
  'Виден условный читальный зал. Адреса обоих помещений неизвестны. Современный номер дома здесь не использован.',{},-18,37);
 study('ozclub','oz-club-1940',1940,[5.8,1.83],[1.7,1.09,30],'Клуб Озерпаха','Клуб','Сцена и зрительный зал','1940 / 1945',s.club,
  'Газета упоминает клуб Озерпаха в августе 1940-го и феврале 1945-го.',
  'Показан условный зрительный зал. Не установлено, тот ли это клуб, с которым позднее соседствовала библиотека.',{attestedYears:[1940,1945],last:1945},14,34);
 also('oz-club-1940',s.hall);
 study('ozfarm','ozerpakh-vegetable-farm',1941,[-7.73,-9.38],[3.45,2.35,22],'Пригородное хозяйство рыбозавода','Хозяйство','Подготовка к посевной','Март 1941',s.farm,
  'В марте 1941 года на сельсовете обсудили подготовку хозяйства рыбозавода к посевной.',
  'Границы грядок условны. Подсобное хозяйство на карте 1991 года может относиться к другому предприятию.',{},24,39);
 study('ozroe','oz-roe-1963',1963,[18.47,-5.99],[1.65,1.12,32],'Икорный цех','Икорный цех','Столы для обработки икры','Сентябрь 1963',s.roe,
  'В описи коллекции Н. К. Заикина есть групповой снимок в икорном цехе Озерпаха. В карточке указан сентябрь 1963 года.',
  'Месяц относится к съёмке. Сита, ёмкости и столы показывают назначение помещения. Вид и адрес цеха по описанию установить нельзя.',{},-21,35);
 for(const d of album.filter(d=>d.key.startsWith('oz')||d===ice||d===smoke)){
  for(const id of [d.id,...d.also||[]]){
   const e=byId.get(id);
   e.mapLabel=d.short;
   if(e?.evidence)e.evidence=e.evidence.filter((q,i,a)=>a.findIndex(v=>q[1]===v[1])===i)
  }
 }
}
const ozKeys=new Set('ozworks ozfleet ozcask ozwash oztrap ozraft ozbench ozdine ozdesk ozbase ozforest ozblock ozreading ozclub ozfarm ozroe'.split(' '));

function ozChapter(){
 const s=ozEvidence;
 return {id:'ozerpakh',name:'Озерпах',period:'1926–1989',sheet:103,camera:[1364,2641,336],zones:[[1420,2643,98,51],[1271,2577,123,42]],
  other:{sheet:8,camera:[2750,3125,421],zones:[[2758,3143,191,110]]},
  middleSheet:{sheet:28,camera:[730,1362,248],zones:[[750,1360,112,65]]},
  title:'Куда шли кунгасы',
  note:'Катер тянет кунгасы с рыбой к приёмному плоту. Так подписан снимок 1960-х годов. По описаниям четырёх негативов, справа от катера в кадр попал причал с краном. Поверните модель, чтобы сравнить ракурсы, или пройдите по берегу от мастерских до рыбобазы.',
  map:'На карте 1950 года севернее мыса стоит надпись Fishery. Лист 1986 года показывает кварталы села. На третьем листе видны пометка «рыб.» у мыса и подсобное хозяйство на северо-западе. Лист издан в 1994 году и показывает местность на 1991-й. Связь хозяйства с посевной 1941 года пока не установлена.',
  archive:'Первые десять ящиков консервов выпустили 1 сентября 1943 года. В 1945-м газета упоминает рядом с заводом холодильник. Точные места зданий и причала неизвестны. На карте их обозначает пунктир. Макет разделочного плота поступил в музей в 1960 году. Пока неизвестно, тот ли это плот, к которому в 1945-м подходил «Петах».',
  sources:[limanSources.topo,s.print,s.roe,s.wash,s.wash2,s.model,s.author,s.fire,s.winch,s.works,s.office,s.repair,s.launch,s.club,s.hall,s.farm,s.women,s.packing,s.catch,fishSources.shift,fishSources.capital,fishSources.director,fishSources.report,fishSources.engineer,yardYear(1954,329),yardYear(1965,430),yardYear(1989,671),coastSources.archive,...ozFrames.map(f=>f.link)],
  keys:['ozcrane','ozraft','ozcans','iceplant','smokeframe',...[...ozKeys].filter(k=>k!=='ozraft')],main:'ozcrane',date:1963,action:'Причал в 3D'}
}

// These viewpoints illustrate catalogue descriptions. No camera pose was measured.
const ozLens=(()=>{
 const shots=[
  [1,'Причал справа',202,24,'Катер ведёт лодки, справа виден причал с краном. Так описаны четыре негатива.'],
  [2,'У крана',116,16,'В описании одного негатива кран стоит на переднем плане. Форму стрелы и высоту мы выбрали условно.'],
  [0,'За катером',-42,37,'Ещё пять карточек описывают буксировку без указания положения крана. Этот вид сверху помогает проследить путь кунгасов.']
 ];
 let playing=0,progress=.46,active=false;
 function frame(faces){
  if(!active)return faces;
  const dz=4.2-progress*9;
  return faces.map(f=>f.fishingBoat?{...f,p:f.p.map(([x,y,z])=>[x,y+.065*Math.sin(progress*14+z*.13),z+dz])}:f)
 }
 function pause(){
  if(!playing)return;
  cancelAnimationFrame(playing);playing=0;
  $('ozPlay').textContent=progress===1?'Сначала':'Пуск'
 }
 function show(on){
  pause();active=on;
  const host=$('ozLens');host.hidden=!on;host.replaceChildren();
  if(!on)return;
  progress=.46;
  host.innerHTML='<div class="shiftHeading">Озерпах &nbsp; / &nbsp; Н. К. Заикин</div><div id="ozAngles" role="group" aria-label="Ракурс модели"></div><p id="ozCaption" aria-live="polite"></p><div id="ozControls"><button id="ozPlay">Пуск</button><input id="ozTow" aria-label="Положение катера" type="range" min="0" max="100" value="46"></div><details><summary>Музейная опись · 10 негативов</summary><div id="ozProof"></div></details><small>Условная сцена по описаниям. Оригиналы негативов пока недоступны.</small>';
  const list=$('ozProof');
  for(const [view,label] of shots){
   const section=document.createElement('div');section.textContent=label+' · ';
   for(const f of ozFrames.filter(e=>e.view===view)){
    const a=document.createElement('a');a.textContent=f.no;a.title=f.link[0];a.href=f.link[1];a.target='_blank';a.rel='noopener';section.append(a)
   }
   list.append(section)
  }
  const choose=([key,label,yaw,pitch,note])=>{
   for(const el of $('ozAngles').children)el.setAttribute('aria-pressed',String(+el.dataset.preset===key));
   orbitYaw=yaw;orbitPitch=pitch;orbitZoom=1;
   $('ozCaption').textContent=note;repaintPortrait()
  };
  for(const shot of shots)btn($('ozAngles'),shot[1],()=>choose(shot),'ozView').dataset.preset=shot[0];
  choose(shots[0]);
  const handle=$('ozTow'),play=$('ozPlay');
  handle.oninput=()=>{pause();progress=+handle.value/100;play.textContent=progress===1?'Сначала':'Пуск';repaintPortrait()};
  play.onclick=()=>{
   if(playing){pause();return}
   if(progress>=1)progress=0;
   const start=performance.now()-progress*9500;
   play.textContent='Пауза';
   const tick=now=>{
    if(!$('architecture').open||!active){pause();return}
    progress=clamp((now-start)/9500,0,1);handle.value=Math.round(progress*100);
    drawPortrait();if(progress>=1)pause();else playing=requestAnimationFrame(tick)
   };
   playing=requestAnimationFrame(tick)
  }
 }
 return {show,frame}
})();

const ozStops=[
 [1941,6.1,8.48,-30,18.75,'Перед путиной','На берегу ремонтируют катера и кунгасы. В бондарном цехе собирают бочки.','ozfleet','ozcask','ozwash'],
 [1943,4.46,9.24,-33,8.75,'Десять ящиков','Первого сентября опробовали конвейер. В цехе можно пересчитать пробную партию.','ozcans','iceplant'],
 [1945,6.86,9.07,-31,17.55,'От плота к заводу','К плоту подходит «Петах». За ним стоят коптильня, холодильник и консервный завод. В дневнике смены можно узнать, из-за чего останавливалась линия.','ozraft','ozcans','smokeframe','ozbench','ozdine','ozdesk'],
 [1963,20.76,-7.12,-153,8.45,'С мыса к причалу','Сентябрём 1963-го датирован снимок икорного цеха. Для серии у крана известны только 1960-е. Положение построек условно.','ozcrane','ozroe'],
 [1965,5.08,-1.23,-48,10.48,'Сельская улица','В четырёх домах 48 квартир. Двор с колодцем показан условно. Откройте библиотеку, чтобы узнать о передвижках.','ozblock','ozreading'],
 [1989,22.34,-5.04,-152,6.89,'Сезонная база','На рыбобазе работают 25 человек. На другом конце села условно показан лесоучасток. Там заняты около 150 человек.','ozbase','ozforest']
];
function openOzCoast(year){
 const stop=ozStops.find(q=>q[0]===year)||ozStops[2];
 const [y,x,z,a,span,title,note,...keys]=stop;
 const swap=area!=='ozerpakh';
 pause();stopRide();close();deselect();changeArea('ozerpakh');
 Object.assign(opts,{approx:true,buildings:true,context:false,labels:true});
 setYear(y,false);showPanel('coast','Озерпах с воды');
 group(ozStops.map(s=>s[0]),ozStops.indexOf(stop),i=>openOzCoast(ozStops[i][0]));
 add('<h3>'+title+'</h3><p>'+note+'</p><div id="ozChoices" class="group"></div>');
 for(const key of keys){
  const idx=cityAlbum.findIndex(d=>d.key===key),d=cityAlbum[idx];
  btn($('ozChoices'),key==='ozcans'&&y===1945?'Дневник смены':d.short+' · 3D',()=>openArchitecture(idx,true,y),'action')
 }
 if(y===1989)btn(out,'К лесоучастку на карте',()=>goPlace(byId.get('ozerpakh-timber-site'),1989),'stationAccess');
 btn(out,'Три карты и источники',()=>coastBook.open('ozerpakh'),'stationAccess');
 const d=span*(W<700?1.43:1),offset=W>800?.13*d:0;
 jump({x:x+Math.cos(a*rad)*offset,z:z+Math.sin(a*rad)*offset,d,p:39,a},swap?1:880);
 dirty=true;saveSoon()
}
