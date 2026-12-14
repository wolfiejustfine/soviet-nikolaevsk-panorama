'use strict';
// Enrich panorama records independently of the legacy atlas' multi-part hospital.
const sources192={
 rodina:['Музей имени В. Е. Розова · кинотеатр','https://nik-mkm.ru/tis/object-ecskurs-turizm.php?id=27'],
 hall:['История Дома культуры','https://rdknikol.ru/o-nas'],
 officers:['Краевой каталог · площадь и Дом офицеров','https://khabr.ru/nikolaevsk-na-amure/str.15'],
 archive:['Краевой каталог · фотографии зданий','https://khabr.ru/nikolaevsk-na-amure/str.17'],
 med:['Краевой реестр · училище','https://perechen.nasledie27.ru/monument/николаевское-ремесленное-училище-1904'],
 museum:['Музей имени В. Е. Розова · училище','https://nik-mkm.ru/tis/object-ecskurs-turizm.php?id=18'],
 party:['Государственный архив Хабаровского края · фонд П-2015','https://guides.rusarchives.ru/terms/75/12011/oblastnye-komitety']
};
function extendRecord(id,fields,...sources){
 const e=byId.get(id);
 Object.assign(e,fields,{evidence:[...sources,...e.evidence||[]]})
}
const yearNames=(from,fn)=>Object.fromEntries(Array.from({length:1992-from},(_,i)=>[from+i,fn(from+i)]));
const hallNames=yearNames(1936,y=>y===1936?'Дом Красной армии':y<=1948?'Областной драматический театр':y<=1966?'Дом офицеров':y===1967?'Здание на Пионерской, 111':'Районный Дом культуры');
extendRecord('95491679',{note:'Советская, 85. Кинотеатр открылся в январе 1951 года. По данным городского музея, малый зал на 100 мест открылся в 1960 году.'},sources192.rodina,['Историческая справка ДВГНБ, с. 27','https://www.kulturanaukadv.ru/docs-downloads/kraeved/NNA165/Hisspr.pdf#page=27']);
for(const id of ['culture-hall','regional-drama-theatre','city-dk-pionerskaya-1939']){
 extendRecord(id,{namesByYear:hallNames,xy:byId.get('culture-hall').xy},sources192.hall,sources192.officers,sources192.archive)
}
byId.get('culture-hall').note='Пионерская, 111. В Доме Красной армии в 1936 году выступал Валерий Чкалов. В 1937–1948 годах здесь работал областной театр, с 1949 по 1966 год — Дом офицеров. Городской РДК ведёт отсчёт с 1962 года. Летопись отмечает открытие в 1968-м.';
extendRecord('executive',{namesByYear:yearNames(1934,y=>y<1956?'Нижнеамурский облисполком':'Бывшее здание облисполкома'),note:'Советская, 75. Областной исполнительный комитет занимал здание с сентября 1934 года. В 1956 году после упразднения области здание, по данным краевого реестра, передали Дому пионеров. Партийный обком в этой карточке не локализован.'},sources192.archive);
extendRecord('house-613158160',{},sources192.archive);
const historicHospital=[hospitalPlan[0],hospitalPlan[1],hospitalPlan[2],[-23.733,7.6315],[-23.687,6.628],[-24.1887,6.605],hospitalPlan[0]];
for(const id of ['trade-school-1918','red-hospital'])extendRecord(id,{p:historicHospital,levels:2},sources192.med,sources192.museum);
const regionalParty={id:'regional-party-committee',name:'Нижнеамурский обком партии',year:1934,last:1956,dateLabel:'1934–1956',xy:[-27.8,16.3],radius:48,mapSize:57,searchOnSelection:true,
 mapLabel:'Обком партии · известен только город',note:'Нижнеамурский областной комитет партии избран 10 октября 1934 года. Архивный путеводитель указывает период работы до 1956 года. Адрес конторы в Николаевске не установлен. Пунктир охватывает город, дом показан условно. Облисполком на Советской, 75 был отдельным учреждением.',
 evidence:[sources192.party],localOnly:true};
byId.set(regionalParty.id,regionalParty);
