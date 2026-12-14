'use strict';
// Reference photographs describe appearance. The local site boxes are for
// staging only. They are never used as surveyed footprints or atlas records.
const sources193={
 club:['Краевой каталог · клуб моряков и мелькомбинат','https://khabr.ru/nikolaevsk-na-amure/str.15'],
 port:['Краевой каталог · управление порта и общежитие','https://khabr.ru/nikolaevsk-na-amure/str.16'],
 factory:['Завод «Мобиль» · архивная панорама','https://drive.google.com/file/d/1qkcKQ4pEwjCr5YFy1Z5JyQHyZ7Xk9sZR/view']
};
const quayRecords=[
 {id:'harbor-office',name:'Управление морского порта',mapLabel:'Управление порта',year:1924,xy:[-40.14,26.82],radius:1.9,levels:2,
  note:'Советская, 70а. Каталог датирует здание 1924 годом. На крыше видна небольшая надстройка с ограждённой площадкой. Когда здесь разместилось управление, пока неизвестно.'},
 {id:'harbor-dorm',name:'Общежитие морского порта',mapLabel:'Общежитие порта',dateLabel:'Начало 1950-х',visibleFrom:1955,xy:[-15.17,32.35],radius:2.5,levels:2,
  note:'Невельского, 14. Каталог относит постройку к началу 1950-х годов. Условно показываем её с середины десятилетия. Точный год постройки неизвестен.'}
];
for(const e of quayRecords)byId.set(e.id,Object.assign(e,{localOnly:true,evidence:[sources193.port]}));
// A catalogue date belongs in the journal with its own source. Never convert
// the dormitory's display threshold into a dated event.
const officeRecord=quayRecords[0];
officeRecord.record='catalog-port-1924';
chronicle.years[officeRecord.year].unshift({
 id:officeRecord.record,text:'К 1924 году краевой каталог относит здание управления морского порта на Советской, 70а.',
 sourceLabel:sources193.port[0],url:sources193.port[1]
});
extendRecord('locality-city-1155',{last:1941});
extendRecord('first-bus-mill',{xy:byId.get('flour').xy,radius:byId.get('flour').radius});
extendRecord('mobil',{radius:100/27},sources193.factory);
const portAlbum=[
 {key:'office',id:'harbor-office',short:'Управление',title:'Управление морского порта',place:'Советская, 70а',year:1924,angle:-24,site:[.92,.52,182],
  photos:[['port-board.jpg','Управление морского порта на Советской. 1924 год относится к зданию. Дата съёмки неизвестна.']],source:sources193.port,
  text:'Над главным входом видны три яруса. Сначала резной навес, выше полукруглое окно в кровле, а на самом верху ограждённая площадка с маленькой надстройкой.',
  basis:'Фасад восстановлен по снимку. Каталог сообщает, что в 2010 году дом разобрали. В записи 1983 года у управления другой адрес — Невельского, 10. Год переезда не установлен.',
  periods:[[1924,'Советская, 70а'],[1983,'Невельского, 10','port-board-1983']]},
 {key:'mill',id:'flour',also:['first-bus-mill'],short:'Мелькомбинат',title:'Мелькомбинат № 14',place:'Советская, 154',year:1934,angle:29,site:[1.05,.77,170],
  photos:[['port-mill.jpg','Деревянный корпус мелькомбината. На правом торце видна наружная лестница. Дата съёмки неизвестна.']],source:sources193.club,
  text:'Под мелькомбинат отвели участок в 1933 году. Его строили заключённые Нижнеамурлага. Летом 1934 года установили паровую мельницу. В 1950 году первый автобусный маршрут связал мелькомбинат с хлебокомбинатом.',
  basis:'По снимку восстановлены два пересекающихся корпуса и пристройки. Размеры условны. Склады и узкоколейку из проекта строительства не показываем, пока не найдены подтверждения.',
  periods:[[1934,'Паровая мельница'],[1950,'Первый автобус','first-bus-mill'],[1950,'Хлебокомбинат','first-bus-bread']]},
 {key:'dorm',id:'harbor-dorm',short:'Общежитие',title:'Общежитие морского порта',place:'Невельского, 14 · начало 1950-х',year:1955,angle:-31,site:[1.35,.55,1],
  photos:[['port-dorm.jpg','Общежитие портовиков. Датировка здания по каталогу — начало 1950-х годов. Дата съёмки неизвестна.']],source:sources193.port,
  text:'В центре зелёного деревянного фасада устроили открытый балкон над входом. Над ним под самой крышей видно полукруглое окно с веерным переплётом.',
  basis:'1955 год выбран для показа на карте. Датировка соседнего дома № 14а к общежитию не относится. Цвета взяты со снимка, вид боковых фасадов условный.'},
 {key:'sailors',id:'sailors',short:'Клуб моряков',title:'Клуб моряков',place:'Советская, 63',year:1957,angle:-23,site:[.89,.94,2],
  photos:[['port-sailors.jpg','Праздничное оформление клуба к Первому мая. Фотография 1950-х годов из краевого каталога.']],source:sources193.club,
  text:'В 1957 году в Николаевск перевезли здание с мыса Лазарев. Между шестью колоннами виден балкон. К трём входным дверям под ним ведёт широкая лестница.',
  basis:'Портик и боковое крыло показаны по фотографии. Цвета и задний фасад условны. Клуб упоминался и в 1941–1942 годах. Где он тогда находился, неизвестно.',
  periods:[[1941,'Довоенный клуб','locality-city-1155'],[1942,'Упоминание','priority-200-city'],[1957,'Советская, 63']]},
 {key:'mobil',id:'mobil',short:'«Мобиль»',title:'Завод «Мобиль»',place:'Николаевск-на-Амуре',year:1984,angle:-22,site:[2.98,1.67,10],
  photos:[['mobil-panorama.jpg','Панорама завода «Мобиль» из архива проекта. Дата съёмки неизвестна.']],source:sources193.factory,
  text:'Завод вступил в строй 3 октября 1984 года. На панораме за наклонной галереей видны производственные корпуса и ряд силосов. В 1986 году на Сибирской, 130 приняли первый жилой дом серии «Мобиль».',
  basis:'Модель передаёт силуэт завода. Расстояния между цехами, размеры силосов и положение площадки на карте приблизительные.',
  periods:[[1984,'Пуск завода'],[1986,'Первый жилой дом','95491680']]}
];
const shopDesigns=new Map([
 ['machine-shops','workshop'],['mechanical-shops-1964','workshop'],
 ['orgs-sawmill','sawmill'],['metal-store-1969','warehouse']
].map(([id,key])=>[id,{key,angle:-24,industry:true}]));
