'use strict';
// A river mouth is documented, no cadastral plots or exact flight tracks are known.
// The frozen bay in the 1948 account is unnamed. Its position here is illustrative.
const amurSources={
 bay:['Устье Каморы · реестр края, позиция 336','https://base.garant.ru/25584558/'],
 district:['ДВГНБ · авиация Нижнего Амура, с. 15','https://www.fessl.ru/docs-downloads/kraeved/NNA165/Hisspr.pdf#page=15'],
 alternative:['RussianPlanes · год открытия','https://russianplanes.net/airline/Nikolaevsk-na-Amure_JAE'],
 crew:['«Советский Сахалин» · вылет 10 января','https://sovsakh.ru/1094-goda-nazad-v-aleksandrovske-sahalinskom-vstretili-pervyj-samolet-s-materika/'],
 flight:['Записки спецкора · 11 и 12 января','https://viewer.joomag.com/aeroport2020-preview/0977055001598101253/p10'],
 pilot:['М. В. Водопьянов · «Путь лётчика»','https://itexts.net/avtor-mihail-vasilevich-vodopyanov/217529-put-letchika-mihail-vodopyanov/read/page-2.html'],
 photo:['Фотография СССР-127 в Хабаровске','https://etoretro.ru/pic124144.htm'],
 news:['«Правда» № 103 · страница 4, PDF','https://opac.nekrasovka.ru/books/NEWSPAPERS/PRAVDA/1937/PRAVDA_1937_103.pdf#page=4'],
 funds:['Николаевский архив · фонды и коллекции','https://kazaknikol.ru/fondy-kollekcii'],
 record:['Путеводитель · документы 1930–1932 годов','https://guides.rusarchives.ru/node/17047']
};
// Move the longer-span F 13 down the channel. The parking position and
// take-off point share one transform, separate from the documented location.
function amurApron(s,v,year){
 const k=1/Math.sqrt(1+.85**2);
 if(year===1930)s+=2.76;
 return [-129.34-k*(.85*s+v),1.25+k*(s-.85*v)]
}
const riverDates=byId.get('priority-93-harbor').note;
const earlyRiver={
 id:'kamora-1931',year:1931,last:1931,record:88,xy:[-129.3,.16],radius:3.1,
 name:'Гидроаэропорт · запись 1931 года',mapLabel:'Устье Каморы',areaOnly:true,hydro:true,localOnly:true,
 note:'Летопись упоминает создание гидроаэропорта и зимние посадки на лёд Амура в 1931 году. Открытие в той же летописи датировано 1932 годом. Неизвестно, шла ли речь о разных событиях. Пунктир показывает только район устья Каморы.',
 evidence:[yardYear(1931,88),yardYear(1932,93),...byId.get('priority-93-harbor').evidence.slice(0,3)]
};
byId.set(earlyRiver.id,earlyRiver);
const riverAlbum=[
 {key:'landing',id:'priority-93-harbor',year:1932,last:1934,title:'Гидроаэропорт у Каморы',short:'У Каморы',
  site:[.46,.83,69.45],angle:-26,pitch:32,record:93,alsoRecords:[100],
  legend:'Выход с берега к воде',metric:'1932 · Устье Каморы',
  text:riverDates,
  basis:'Настил и сходни помогают представить посадку на самолёт. Их устройство и размеры неизвестны. В сцене показан период 1932–1934 годов. Дата закрытия не установлена.',
  refs:[amurSources.bay,amurSources.record,yardYear(1931,88),yardYear(1932,93),yardYear(1933,100)]},
 {key:'kamora',id:'kamora-office',year:1934,last:1934,point:[-127.33,.217],title:'Деревянный аэропорт',short:'Аэропорт',
  site:[.65,.45,69.45],angle:24,legend:'Деревянное здание у воды',metric:'1934 · Шесть сотрудников',
  text:'В 1934 году у гидроаэродрома появилось небольшое деревянное здание аэропорта. В штате было шесть человек. История центра ОВД называет одного из них по фамилии — начальник рации Киргов.',
  basis:'Подтверждены материал, год и район устья Каморы. План, фасад и положение дома на берегу условны. Модель показана в год упоминания.'},
 {key:'sh2',id:'priority-105-city',year:1934,last:1934,title:'Амфибия Ш-2',short:'Ш-2',record:105,
  site:[.325,.49,107],angle:-34,pitch:27,transport:true,season:'summer',legend:'Лодочный корпус и подкрыльные поплавки',metric:'1934 · Три Ш-2',
  text:byId.get('priority-105-city').note,
  basis:'Окраска и стоянка выбраны для иллюстрации. Одна машина стоит у берега, за второй можно следовать в полёте.',
  refs:[yardYear(1934,105),['Авиационная энциклопедия · Ш-2','https://kvs-vm.narod.ru/encikl/26/sh.html']]},
 {key:'po2',id:'ice-po2',year:1948,last:1948,point:[-128.87,1.27],title:'По-2 на льду залива',short:'По-2',
  site:[.34,.45,103],angle:-35,pitch:25,transport:true,season:'winter',legend:'Два крыла и лыжное шасси',metric:'1948 · Три По-2',
  text:'В 1948 году 257-й авиаотряд получил три По-2. Летопись упоминает в составе отряда и две амфибии Ш-2. Зимой По-2 взлетали со льда залива, летом пользовались сухопутным аэродромом на месте нынешнего аэропорта.',
  basis:'Летопись не называет залив. Устье Каморы находится у Константиновского залива. Это ориентир для реконструкции. Подтверждения, что отряд взлетал именно здесь, пока нет.',
  refs:[yardYear(1948,260),amurSources.bay]},
 {key:'f13',id:'junkers-1930',year:1930,last:1930,record:74,point:amurApron(1,-.29,1930),
  title:'«Юнкерс» F 13 · СССР-127',short:'СССР-127',name:'Рейс Водопьянова · «Юнкерс» F 13',
  site:[.37,.664,Math.atan2(1,-.85)*180/Math.PI],angle:-26,pitch:23,transport:true,season:'winter',legend:'Пассажирская кабина и лыжное шасси',metric:'Январь 1930 · СССР-127',
  text:'В январе 1930 года Михаил Водопьянов посадил в Николаевске самолёт на лыжах. По пути из Хабаровска на Сахалин лётчик взял горожан в несколько круговых полётов. Затем экипаж отправился в Оху.',
  basis:'Самолёт показан на льду у города условно. Место посадки не установлено. Указанная в справке дата 12 января расходится с сообщением о полётах 11 января. Пропорции, цвет и траектория реконструированы.',
  refs:[yardYear(1930,74),amurSources.flight,amurSources.pilot,amurSources.photo,amurSources.crew,amurSources.district]}
];
for(const d of riverAlbum){
 d.hydro=d.yard=true;
 d.place=d.key==='f13'?'Николаевск · январь 1930':(d.season==='winter'?'Залив · место условно':'Устье Каморы')+' · '+d.year;
 d.source=airHistory;
 d.photos=[['river-'+d.key+'.svg','Схема по модели. '+d.legend+'.']];
 d.periods=riverAlbum.filter(q=>q!==d).map(q=>[q.year,q.short,q.id]);
 if(!byId.has(d.id)){
  byId.set(d.id,{id:d.id,name:d.name||d.title,year:d.year,xy:d.point,record:d.record??d.id,localOnly:true,evidence:[airHistory]});
  if(!d.record)chronicle.years[d.year].unshift({id:d.id,text:d.text,sourceLabel:airHistory[0],url:airHistory[1]})
 }
 const e=byId.get(d.id);
 d.point=e.xy;
 extendRecord(d.id,{hydro:true,season:d.season,last:d.last,also:d.alsoRecords||[],radius:d.season==='winter'?10:3.1,
  mapLabel:d.title,note:d.text,keywords:'авиация Амур гидроаэропорт Камора Каморы лёд '+d.title+(d.key==='f13'?' Добролёт Ф-13 Ю-13 F13 Оха лыжи Водопьянов самолёт СССР 127':'' )},...(d.refs||[]));
}
const riverSeasonMatches=e=>!e?.season||(e.season==='winter')===(opts.weather===2);

// Keep record 116 in the regional chronicle only. The destination is unknown.
const riverStops=[...riverAlbum].sort((a,b)=>a.year-b.year);
const flightAt=year=>riverStops.find(d=>d.transport&&d.year===year);
