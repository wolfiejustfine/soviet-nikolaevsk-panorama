'use strict';

function installHousingRegistry() {
 const existing = new Map([...city.events, ...survey.entries].map(place => [place.id, place]));
 for (const [key, extension] of Object.entries(housingRegistry.sheets)) {
  const sheet = key === 'city' ? city : survey.sheets[key];
  if (!sheet) {
   survey.sheets[key] = extension;
   continue;
  }
  sheet.w = extension.w;
  sheet.centerX = extension.centerX || 0;
  sheet.d = extension.d;
  for (const field of ['land', 'roads', 'footprints', 'piers', 'streams', 'landAreas']) {
   sheet[field] = (sheet[field] || []).concat(extension[field] || []);
  }
 }
 const records = [];
 for (const house of housingRegistry.houses) {
  const built = house.basis === 'Постройка';
  const date = built ? 'Год постройки' : 'Год ввода в эксплуатацию';
  const address = house.locality + ' · ' + house.address;
  const levelNote = house.levels ? 'Этажей по реестру: ' + house.levels + '.' : 'Высота модели условная.';
  const detail = date + ' по реестру — ' + house.year + '. ' + levelNote + (house.note ? ' ' + house.note : '');
  const recordId = 'housing-record-' + house.way;
  const sources = house.sources.map(url => [url.startsWith('https://mkdbase.ru/') ? 'Паспорт дома · База N' : 'Паспорт дома · Открытый адрес', url]);
  const outline = ['Современный контур здания · OpenStreetMap', 'https://www.openstreetmap.org/way/' + house.way];
  let place = existing.get(house.existing);
  if (!place) {
   place = {
    id: 'house-' + house.way, year: house.year, record: recordId, name: address,
    mapLabel: house.address, xy: house.xy, p: house.p, levels: house.levels || 1,
    sheet: house.sheet === 'city' ? undefined : house.sheet, note: detail, evidence: []
   };
   survey.entries.push(place);
  }
  place.registryAddress = address;
  if (house.existing) place.registryDetail = detail;
  const seen = new Set((place.evidence || []).map(([, url]) => url));
  place.evidence = [...(place.evidence || [])];
  for (const source of [...sources, outline, ...(house.evidence || [])]) {
   if (!seen.has(source[1])) place.evidence.push(source);
   seen.add(source[1]);
  }
  records.push({
   date: house.year, row: {
    id: recordId, reviewed: Boolean(house.reviewed), lastReview: Boolean(house.lastReview), text: address + '. ' + detail, url: sources[0][1],
    sourceLabel: sources[0][0], placeLinks: [place.id]
   }
  });
 }
 for (const block of housingRegistry.blocks) {
  const name = block.locality + ' · ' + block.address;
  const recordId = 'housing-record-' + block.id;
  const date = block.basis === 'Постройка' ? 'Год постройки' : 'Год ввода в эксплуатацию';
  const detail = date + ' по реестру — ' + block.year + '. ' + block.note;
  const sources = block.sources.map(url => [url.startsWith('https://mkdbase.ru/') ? 'Паспорт дома · База N' : 'Паспорт дома · Открытый адрес', url]);
  let areaLabel = 'квартал', mapAction = 'Показать квартал';
  if (block.areaGuides) {
   areaLabel = 'район поиска';
   mapAction = 'Показать ориентиры района поиска';
  } else if (block.guideOnly) {
   areaLabel = 'подписанная часть улицы';
   mapAction = 'Показать ориентиры на улице';
  } else if (block.planOnly) {
   areaLabel = 'улица по плану';
   mapAction = 'Показать улицу по плану';
  } else if (block.wholeStreet) {
   areaLabel = 'улица целиком';
   mapAction = 'Показать всю улицу';
  } else if (block.line || block.lines) {
   areaLabel = 'отрезок улицы';
   mapAction = 'Показать отрезок улицы';
  }
  const place = {
   id: block.id, year: block.year, record: recordId, name, mapLabel: block.address + ' · ' + areaLabel,
   sheet: block.sheet === 'city' ? undefined : block.sheet, xy: block.xy, mapSize: block.size,
   searchOnSelection: true, landmarkBoundary: block.boundary, landmarkLine: block.line || block.lines?.[0], landmarkLines: block.lines,
   mapAction, dashScale: block.areaGuides ? 2 : 1,
   note: detail, evidence: [...sources, ...block.evidence]
  };
  survey.entries.push(place);
  records.push({date: block.year, row: {
   id: recordId, reviewed: !block.lastReview, lastReview: Boolean(block.lastReview), text: name + '. ' + detail, url: sources[0][1],
   sourceLabel: sources[0][0], placeLinks: [place.id]
  }});
 }
 return records.sort((a,b) => a.date-b.date || a.row.text.localeCompare(b.row.text,'ru',{numeric:true}));
}
