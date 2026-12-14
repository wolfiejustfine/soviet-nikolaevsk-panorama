'use strict';

function createResourcePanel({byId, canVisit, selectYear, visit}) {
 const activities = {
  fish: [
   ['locality-chnyrrakh-1079', 'Добыча'],
   ['ozerpakh-fish-combine-1926', 'Переработка', 1969],
   ['locality-city-1050', 'Переработка'],
   ['tneyvakh-fishworks-1940', 'Приём рыбы'],
   ['puir-fishworks-plan-1941', 'План строительства'],
   ['dzhaore-processing-1941', 'Переработка'],
   ['pronge-cannery-1943', 'Переработка'],
   ['tneyvakh-freezing-1943', 'Заморозка'],
   ['dzhaore-freezing-1943', 'Заморозка'],
   ['ozerpakh-processing-1946', 'Переработка'],
   ['pronge-fishworks-lab-1951', 'Переработка'],
   ['chnyrrakh-fish-combine-1970', 'Приём и переработка'],
   ['pronge-fishery-1975-map', 'Переработка'],
   ['puir-interkolkhoz-fish-1989', 'Создание предприятия']
  ],
  wood: [
   ['priority-301-nigir', 'Лесозаготовки'],
   ['locality-mago-reid-344', 'Сплотка и перевалка'],
   ['priority-555-mago', 'Переработка'],
   ['konstantinovka-industries-1990', 'Лесозаготовки и переработка']
  ],
  gold: [
   ['locality-mnogovershinny-1024', 'Закладка фабрики'],
   ['priority-627-mnogovershinny', 'Строительство рудника и фабрики'],
   ['priority-693-mnogovershinny', 'Переработка · первое золото']
  ],
  milk: [
   ['priority-140-city', 'Создание овоще-молочного совхоза'],
   ['priority-397-city-2', 'Молочный цех · ввод в строй'],
   ['dairy-restart-1987', 'Молочный цех · реконструкция и пуск']
  ],
  eggs: [],
  pigs: [
   ['priority-140-city', 'Свиноводство в пригородном совхозе'],
   ['shipyard-pig-farm-1977', 'Ввод свинофермы'],
   ['priority-1121-city', 'Свиноводство']
  ],
  cans: [
   ['locality-city-1050', 'Рыбоконсервный завод работал'],
   ['locality-nizhnee-pronge-166', 'Расширение консервного производства'],
   ['orel-chlya-cannery-1941', 'Строительство завода'],
   ['orel-chlya-cannery-1943', 'Выпуск рыбных консервов'],
   ['pronge-cannery-1943', 'Выпуск рыбных консервов'],
   ['pronge-fishworks-lab-1951', 'Работа консервного цеха']
  ],
  beer: [
   ['priority-275-city', 'Ввод пивзавода · май 1950 года'],
   ['priority-334-city', 'Реконструкция · 1955–1956 годы']
  ],
  kvass: [
   ['priority-397-city', 'Пивзавод · ввод квасного цеха']
  ],
  bread: [
   ['bakery-1939', 'Ввод первой очереди · пять печей'],
   ['bakery', 'Завершение строительства'],
   ['locality-city-251', 'Хлебосухарный комбинат · мощность 27 т хлеба в сутки'],
   ['food-combine-1950', 'Выпуск хлебобулочных изделий'],
   ['priority-291-city', 'Выпуск баранок'],
   ['bakery', 'Реконструкция хлебозавода', 1965, 1965]
  ],
  sausage: [
   ['priority-290-city', 'Образование фабрики на базе колбасной мастерской'],
   ['priority-522-city', 'Ввод новой фабрики']
  ],
  pasta: [
   ['pasta-factory-1950', 'Строительство близко к завершению']
  ],
  sweets: [
   ['food-combine-1950', 'Кондитерские изделия, джемы и варенье'],
   ['priority-291-city', 'Конфеты, мармелад и баранки']
  ],
  vegetables: [
   ['priority-140-city', 'Создание пригородного овоще-молочного совхоза']
  ]
 };
 const supply1941 = {
  year: 1941,
  label: 'Совхоз Колчанского золотопродснаба',
  url: 'https://wolfiejustfine.github.io/nikolaevsk-sovet/1942.html#e1078'
 };
 const district1975 = {
  year: 1975,
  label: 'Колхозы района и птицесовхоз',
  activity: 'Продажа продукции · участки не указаны',
  url: 'https://wolfiejustfine.github.io/nikolaevsk-sovet/1975.html#e530'
 };
 const districtReports = {
  milk: [{...supply1941, activity: 'Поставка молока · место хозяйства не указано'}, district1975],
  eggs: [{...supply1941, activity: 'Поставка яиц · место хозяйства не указано'}, district1975],
  pigs: [{...supply1941, activity: 'Продажа поросят · место хозяйства не указано'}],
  vegetables: [
   {...supply1941, activity: 'Поставка картофеля и других овощей · место хозяйства не указано'},
   {
    year: 1942,
    label: 'Подсобные хозяйства, снабжавшие город',
    activity: '712,2 т картофеля, 393,3 т капусты и 74 т прочих овощей · участки не указаны',
    url: 'https://wolfiejustfine.github.io/nikolaevsk-sovet/1942.html#e199'
   }
  ]
 };
 const buttons = [...document.querySelectorAll('#resources [data-resource]')];
 const details = document.getElementById('resourceDetails');
 const status = document.getElementById('resourceStatus');
 const places = document.getElementById('resourcePlaces');
 const years = document.getElementById('resourceYears');
 const groups = Object.fromEntries(Object.entries(activities).map(([resource, rows]) => [
  resource, rows.map(([id, activity, last, first]) => {
   const place = byId.get(id);
   return {place, activity, first: first ?? place?.year, last: last ?? place?.year};
  }).filter(item => item.place)
 ]));
 let selected = null;
 let currentYear;
 let renderedResource;

 function makeButton(text, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', action);
  return button;
 }

 function update(year) {
  if (currentYear === year && renderedResource === selected) return;
  currentYear = year;
  renderedResource = selected;
  const matches = {};
  for (const [resource, items] of Object.entries(groups)) {
   matches[resource] = [
    ...items.filter(({place, first, last}) => first <= year && year <= last && canVisit(place, year)),
    ...(districtReports[resource] ?? []).filter(report => report.year === year)
   ];
  }
  for (const button of buttons) {
   const resource = button.dataset.resource;
   button.setAttribute('aria-pressed', String(resource === selected));
   button.querySelector('.resource-count').textContent = matches[resource].length;
  }

  details.hidden = !selected;
  if (!selected) return;

  const items = matches[selected];
  status.textContent = items.length ? '' : `За ${year} год пока нет подтверждённых отметок по этому ресурсу.`;
  status.hidden = Boolean(items.length);
  places.replaceChildren(...items.map(({place, label, url, activity}) => {
   const item = document.createElement('li');
   const caption = document.createElement('span');
   caption.textContent = activity;
   if (place) {
    item.append(makeButton(place.name, () => visit(place, year)), caption);
   } else {
    const source = document.createElement('a');
    source.href = url;
    source.target = '_blank';
    source.rel = 'noopener';
    source.textContent = 'Запись в летописи';
    item.append(document.createTextNode(label), caption, source);
   }
   return item;
  }));

  years.replaceChildren();
  if (items.length) return;
  const dates = [...new Set([
   ...groups[selected].map(({first}) => first),
   ...(districtReports[selected] ?? []).map(report => report.year)
  ])].sort((a, b) => a - b);
  const previous = dates.filter(date => date < year).at(-1);
  const next = dates.find(date => date > year);
  if (previous) years.append(makeButton(`← ${previous}`, () => selectYear(previous)));
  if (next) years.append(makeButton(`${next} →`, () => selectYear(next)));
 }

 for (const button of buttons) {
  button.addEventListener('click', () => {
   const resource = button.dataset.resource;
   selected = selected === resource ? null : resource;
   update(currentYear);
  });
 }
 return {update};
}
