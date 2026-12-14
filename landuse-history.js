// The order of the plots follows build_airfield_landuse.py.
function createLanduseHistory(data) {
 const plots = [
  ['1153815503',2023,'Северо-западный массив'],
  ['260592652',2014,'Дачи шестого километра'],
  ['134971882',2011,'Огороды рядом с кладбищем'],
  ['1153815498',2023,'Восточный массив'],
  ['134970213',2011,'Юго-восточный участок'],
  ['1153947003',2023,'Западный участок'],
  ['1153947004',2023,'Участок рядом с западным']
 ].map(([id,year,title],i)=>({id,year,title,ring:data.gardens[i]}));
 const cemetery={id:'134970296',year:2011,title:'Кладбище на дороге в Маго',ring:data.cemetery};
 // Match the runway symbol painted between the two surveyed thresholds.
 const [x0,z0]=data.runway[0],[x1,z1]=data.runway.at(-1);
 const halfWidth=runwaySymbolWidth/(2*Math.hypot(x1-x0,z1-z0));
 const nx=(z0-z1)*halfWidth,nz=(x1-x0)*halfWidth;
 const runway={id:'runway-11-29',title:'Аэродром у Сергеевки · ВПП 11/29',
  ring:[[x0+nx,z0+nz],[x1+nx,z1+nz],[x1-nx,z1-nz],[x0-nx,z0-nz]]};
 const sites=[runway,cemetery,...plots];
 const dialog=document.getElementById('landuseHistory');
 const select=document.getElementById('landuseSite');
 const text=document.getElementById('landuseEvidence');
 for(const site of sites)select.add(new Option(site.title,site.id));
 function paragraph(sentence,links=[]){
  const p=document.createElement('p');p.append(sentence);
  for(const [label,url] of links){
   const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener';p.append(' ',a);
  }
  text.append(p);
 }
 function show(site){
  text.replaceChildren();select.value=site.id;document.getElementById('landuseTitle').textContent=site.title;
  if(site===runway){
   const heading=label=>{const h=document.createElement('h3');h.textContent=label;text.append(h)};
   heading('Сухопутный аэродром у Сергеевки');
   paragraph('Конец 1941 года. На плато между Каморой и Личи закончили полосу, и военные авиаторы приняли первые самолёты. Строительство аэродрома на этой площадке началось в конце 1930-х годов.',[['Историческая справка ДВГНБ, стр. 19','https://fessl.ru/docs-downloads/kraeved/NNA165/Hisspr.pdf#page=19'],['История центра ОВД','https://ovdrf.ru/page/393']]);
   paragraph('1948. Летом самолёты 257-го гражданского авиаотряда летали с военного аэродрома. С 1 апреля действовала служба движения.',[['Николаевский-на-Амуре центр ОВД','https://ovdrf.ru/page/393']]);
   heading('Нынешняя ВПП 11/29');
   paragraph('1992. По сведениям правительства Хабаровского края, началось строительство новой полосы.',[['Сообщение краевого правительства в прессе','https://www.kommersant.ru/doc/2498879']]);
   paragraph('2013. В ноябре получено заключение о соответствии второго этапа расширения аэропорта. В распоряжении краевого правительства № 441-рп сдача полосы также отнесена к 2013 году.',[['Заключение № 442','https://www.aex.ru/news/2013/11/8/113019/'],['Распоряжение от 9 июля 2015 года','https://www.lawmix.ru/zakonodatelstvo/2373295']]);
   paragraph('Июнь 2014 года. Состоялось публичное открытие новой полосы. На карте показана современная ось 11/29. Точное положение полосы 1941 года по найденным источникам восстановить не удалось.',[['Журнал «Взлёт», № 7–8 за 2014 год','https://www.universalinternetlibrary.ru/book/58379/chitat_knigu.shtml'],['Контур 11/29 на карте','https://www.openstreetmap.org/way/368257823']]);
   return;
  }
  const osm=['Версия карты', 'https://www.openstreetmap.org/way/'+site.id+'/history/1'];
  if(site===cemetery){
   paragraph('2008. В краевом законе от 27 февраля № 186 городское кладбище указано на третьем километре дороги Николаевск-на-Амуре — Маго.',[['Перечень имущества','https://www.lawmix.ru/zakonodatelstvo/2344804']]);
   paragraph('2011. Этот участок обозначен как кладбище в OpenStreetMap.',[osm]);
   paragraph('Подтверждения до 1991 года включительно для этого участка пока нет. В газете за 1944 год упомянуто городское кладбище без адреса.',[['Газета, с. 4','https://sun.tsu.ru/mminfo/2021/000471289/1944/1944_148.pdf#page=4']]);
  }else{
   const sixth=site.id==='260592652';
   paragraph(sixth?'2014. В первой версии карты участок подписан «Дачи 6,2 км».':site.year+'. В первой версии этого объекта в OpenStreetMap участок обозначен как огороды.',[osm]);
   paragraph(sixth?'1986. Г. Т. Казьмин описал сбор ягод на садовом массиве площадью 15 га в шести километрах от города. Расстояние согласуется с названием участка. Направление дороги в книге не указано, совпадение границ не установлено.':'Советская дата для границ именно этого участка пока не установлена.');
   const h=document.createElement('h3');h.textContent='Из истории садоводства Николаевска';text.append(h);
   paragraph('1980. Газета «Ленинское знамя» сообщила о собрании 273 садоводов и утверждении устава дачного кооператива № 1. Год определён по подшивке, адрес участка в заметке не указан.',[['Запись в летописи',yearURL(1980,1040)]]);
   paragraph('1987. В книге «Дальневосточный сад и огород» приведены сведения о более чем 2500 участках у работников предприятий Николаевска и об урожае ягод в 1986 году в шести километрах от города.',[['Книга Г. Т. Казьмина','https://ru.djvu.online/file/ZcPNQ0f3TgdU3#:~:text=%D0%92%206%20%D0%BA%D0%BC%20%D0%BE%D1%82%20%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B0']]);
  }
 }
 select.onchange=()=>show(sites.find(site=>site.id===select.value));
 function open(site){
  stop();show(site);dialog.showModal();dialog.scrollTop=0;
 }
 return {plots,cemetery,runway,sites,open};
}
