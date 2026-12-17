'use strict';
// Same regional shore orientation. The extra vertices describe a schematic bank,
// not a historic survey or a record of the precise location of a building.
function banksGround(sheet){
 const r=sheet==='upper-pronge'?
 [[-300,-221],[-15.81,-19.67],[-7,-10.22],[-4,-8.22],[-1.4,-6.06],[.77,-4.73],[1.84,-3.93],[2.78,-2.36],[3.77,-.32],[6.36,2.1],[12,7.46],[55.304,48.48],[300,185],[300,300],[-300,300]]:
 [[-300,-300],[300,-300],[300,218],[10.37,41.63],[1.76,9.3],[.58,4.76],[-1.48,2.37],[-4.86,3.8],[-47.41,21.26],[-300,213]];
 return [[r]]
}
function banksWinter(){return area==='upper-pronge'&&opts.year===1941}
const banksView=(()=>{
 const title='Чардбах и Верхнее Пронге', {charts,papers,routes}=banks;
 const frames=[
 ['ice','Семеро рабочих и 800 м³ льда',3,[1443,2572,913],[1090,2440,709,267],'В начале статьи назван пункт передачи сообщения — Нижнее Пронге. Бригада, о которой пишет Н. Александров, работала на базе Верхнее Пронге. Объём указан в правой колонке.','ice'],
 ['room','Красный уголок на рыбобазе',4,[1619,1691,585],[1443,1493,359,418],'В одной комнате проводили разные занятия. Сначала в заметке названа вечерняя школа. Следом идут сведения о технической учёбе.','room'],
 ['circle','Кого учили обрабатывать рыбу',4,[1615,1778,529],[1442,1692,360,158],'Слова о 28 слушателях и 12 домохозяйках относятся к кружку под руководством мастера Васильченко. Занятия шли два раза в неделю.','circle'],
 ['pink','Чардбах · рыбаки артели «Лукс»',5,[1910,1241,588],[1752,1176,351,113],'В короткой заметке о горбуше названы артель, селение и дата улова. Выше напечатан отдельный материал о рыбозаводе Тнейвах.','pink'],
 ['letter','Чардбах · письмо о сельсовете',6,[1221,1510,576],[1068,1509,348,185],'В последнем абзаце председатель колхоза объясняет, почему женщинам приходилось по нескольку раз ходить за справками. Книги остались в Чардбахе.','papers'],
 ['district','Тнейвах и колхоз имени Лукса',7,[531,1865,587],[361,1860,350,73],'Мартовская статья называет завод Тнейвах и колхоз имени Лукса в связи с работой одного и того же сельсовета.','district'],
 ['chair','Строки 24–27 · соседние предприятия',8,[1394,1201,657],[1216,1013,395,384],'В списке 1948 года найдите работников завода и председателя колхоза. Название колхоза видно в пункте 27.','chair'],
 ['name','Верхнее Пронге на листе NN 54-11',0,[2502,571,782],[2442,573,184,43],'На южном берегу найдите кружок и подпись Verkhneye Pronge. Невельское находится левее и выше. Зимняя дорога на листе не определяет границы промысла.','chart'],
 ['lower','Берег у Нижнего Пронге',2,[833,1198,920],[976,1265,239,125],'Нижнее Пронге подписано у мыса. Левее прослеживается побережье в сторону устья реки Эри. Этот лист передаёт местность на другой момент времени.','gap'],
 ['river','Речка Чадбах',1,[778,2853,780],[853,2750,117,233],'Справа от Оремифа читается название реки Чадбах. Рассказ о старом стойбище связывает его с устьем речки. Место школы на листе не отмечено.','school'],
 ['cape','Мыс Чадбах и Тнейвах',2,[777,210,786],[[735,152,125,48],[868,115,91,65]],'На южном листе видны название мыса и застройка Тнейваха. Рассказ о позднем Чарбахе указывает на восточную окраину посёлка.','separate'],
 ['center','Оремиф и урочище Льва Толстого',1,[654,2914,688],[[574,2901,106,65],[589,2979,101,55]],'На листе подпись Оремифа расположена над урочищем Льва Толстого. Между этими населёнными пунктами в 1967 году перенесли центр сельсовета.','move']
 ];
 for(const item of frames){
  const boxes=Array.isArray(item[4][0])?item[4]:[item[4]];
  item[4]=boxes.map(([x,y,w,h])=>[x+w/2,y+h/2,w+5,h+5])
 }
 const sheets=[
  ['ams-54-11.jpg','NN 54-11 · Погиби','U.S. Army Map Service · 1950 · 1∶250 000'],
  ...[103,115].map(n=>['n-54-'+n+'.gif','N-54-'+n+' · 1991','Издание 1994 года · 1∶100 000']),
  ...papers.map(([y,n,p])=>['mayak-'+y+'-'+n+'.jpg','«Красный маяк» · '+y+', № '+Number(n),'Библиотека ТГУ · страница '+p])
 ];
 const frameFor=k=>frames.find(f=>f[0]===k)||frames[0],routeForMap=k=>banks.keys.get(frameFor(k)[6]).route;
 function maps(k){
  coastBook.straitSheets(frameFor(k),frames,sheets,charts,routeForMap,{title,heading:'Три карты и шесть газетных полос',data:banks,viewer:banksView,compact:true})
 }
 function inside(key){
  banksView.visit(key);
  const el=out.querySelector('[data-inside]');
  if(el&&el.getAttribute('aria-pressed')!=='true')el.click()
 }
 function archive(items,k){
  const nav=document.createElement('div');nav.className='bankDates';out.append(nav);
  for(const [key,y,text,date] of items){
   const b=btn(nav,text,()=>banksView.visit(key,date),'choice','<b>'+y+'</b><span>'+text+'</span>');
   b.setAttribute('aria-pressed',String(k===key&&(!date||opts.year===date)))
  }
 }
 const register=[['list','1926','Два отдельных названия'],['register','1934','Завод в списке',1934],['lists','1943','Завод в списке',1943],['lists','1946','Завод в списке',1946],['gap','1956','Упоминания нет']];
 const councils=[['center','К 1931','Центр в Чардбахе'],['papers','1945','Документы и сельсовет'],['union','1954','Объединение'],['move','1967','Центр в Оремифе'],['separate','1974','Два названия в списке'],['renamed','1981','Переименование']];
 function fillPanel(e,s,detail){
  const b=buildings.find(b=>b.e===e);
  if(!b?.parts)return;
  b.iceLevel=4;
  const panel=document.createElement('section');panel.className='icePanel';out.append(panel);
  panel.innerHTML='<div class="iceTitle"><span>Лёд в модели</span><strong aria-live="polite"></strong></div><div class="iceBlocks" role="group" aria-label="Объём льда в кубометрах"></div><div class="iceScale"></div>';
  const buttons=[0,1,2,3,4].map(n=>{
   const el=btn(panel.querySelector('.iceBlocks'),String(200*n),()=>set(n),'choice');
   el.dataset.ice=String(n);el.setAttribute('aria-label',(n*200)+' кубометров');return el
  });
  const stat=panel.querySelector('strong'),scale=panel.querySelector('.iceScale');
  detail(e,s,'Снять крышу ледника','Объём взят из газеты. Размеры здания и деление на слои выбраны для наглядности.');
  const roof=out.querySelector('[data-inside]');
  function paint(){
   const n=b.iceLevel;
   stat.textContent=(n*200)+' м³';
   scale.textContent=n?'20 м × 10 м × '+n+' м · '+(n*25)+' %':'Пустой ледник';
   buttons.forEach((v,i)=>{v.setAttribute('aria-pressed',String(n===i));v.classList.toggle('filled',i<=n)});
   dirty=true
  }
  function set(n){
   b.iceLevel=n;if(!b.cutaway)roof.click();paint();saveSoon()
  }
  roof.addEventListener('click',()=>{if(!b.cutaway)b.iceLevel=4;paint();saveSoon()});
  paint()
 }
 function variant(s){
  if(s.key!=='ice')return '';
  const n=buildings.find(b=>b.e===selected)?.iceLevel;
  return n!=null&&n<4?'/'+n:''
 }
 function applyVariant(k,n){
  if(k==='ice'&&/^[0-4]$/.test(n))out.querySelector('[data-ice="'+n+'"]')?.click()
 }
 function controls(e,s,{visit,chart,detail}){
  const k=s.key;
  if(k==='ice')fillPanel(e,s,detail);
  if(k==='room')detail(e,s,'Войти в красный уголок','Комната показана условно. Число парт не связано с числом слушателей кружка.');
  if(k==='empty')detail(e,s,'Проверить ледник','Модель показывает пустое хранилище. Размеры и конструкция условны.');
  if(k==='school'){
   add('<div class="bankProof"><b>1923</b>Летопись Николаевска<br><b>1930-е</b>Очерк школы Оремифа</div>');
   detail(e,s,'Заглянуть в класс','Обе датировки сохранены. Планировка и место здания условны.')
  }
  if(k==='pink'){
   const b=buildings.find(b=>b.e===e);
   const block=document.createElement('div');block.className='icePanel';out.append(block);
   block.innerHTML='<div class="iceTitle"><span>Показать ящик</span><strong aria-live="polite"></strong></div><div class="iceBlocks fishCount" role="group" aria-label="Выбрать ящик"></div>';
   const boxes=block.lastElementChild;
   const buttons=['Все','1','2','3','4','5'].map((text,i)=>btn(boxes,text,()=>pick(i),'choice'));
   function pick(i){
    b.crate=i===0||b.crate===i-1?null:i-1;
    block.querySelector('strong').textContent=b.crate==null?'5 × 10 = 50':'10 из 50';
    buttons.forEach((v,j)=>v.setAttribute('aria-pressed',String(j===(b.crate==null?0:b.crate+1))));
    dirty=true
   }
   pick(0);
   add('<small>Выберите ящик, чтобы сосчитать рыбу. Улов распределён по ящикам условно.</small>')
  }
  if(k==='circle')chart('Кружок технической учёбы',[['Слушателей',28],['Из них домохозяек',12]],28);
  const doc=frames.find(f=>f[6]===k&&f[2]>=3);
  if(doc)btn(out,'Открыть газету · № '+Number(papers[doc[2]-3][1]),()=>maps(doc[0]),'archAccess');
  if(['lists','gap','register','list'].includes(k))archive(register,k);
  if(['center','union','move','separate','renamed'].includes(k))archive(councils,k);
  if(k==='register'||k==='fishery')btn(out,'Сверить запись № 103',()=>read(docIndex.get(103)),'archAccess');
  if(k==='fishery'){
   btn(out,'1931 · Увидеть чаны',()=>visit('vats'),'archAccess');
   btn(out,'1941 · Войти в ледник',()=>inside('ice'),'archAccess')
  }
  if(k==='chart')btn(out,'Найти Верхнее Пронге',()=>maps('name'),'archAccess');
  if(k==='school'||k==='separate'){
   btn(out,'Река Чадбах на карте',()=>maps('river'),'archAccess');
   btn(out,'Мыс Чадбах и Тнейвах',()=>maps('cape'),'archAccess');
   add('<small>В статье о поездке художника Василия Беляева упоминается портрет жителя Чардбаха. Сведений о здании школы в ней нет.</small>')
  }
  if(k==='ice'||k==='empty')btn(out,k==='ice'?'1931 · Ледник перед путиной':'1941 · 800 м³ льда',()=>inside(k==='ice'?'empty':'ice'),'archAccess');
  if(k==='room'||k==='circle')btn(out,k==='room'?'Кто входил в число 28 слушателей':'Войти в вечернюю школу',()=>k==='room'?visit('circle'):inside('room'),'archAccess');
  if(k==='papers'||k==='district')btn(out,'Тнейвах · завод и посёлок',()=>limanView.open(liman.routes[3]),'archAccess');
  if(k==='names')btn(out,'Оборот листа · Верхнее Пронге',()=>visit('register'),'archAccess')
 }
 function more(e,s,{visit}){
  const k=s.key;
  if(s.route===routes[0]){
   if(k!=='chart')btn(out,'1950 · Верхнее Пронге на карте',()=>maps('name'),'archAccess');
   btn(out,'1991 · Берег у Нижнего Пронге',()=>maps('lower'),'archAccess');
   if(k==='register')btn(out,'Лицевая сторона листа · Чардбах',()=>visit('names'),'archAccess');
   if(k==='list')btn(out,'1926 · Алеевка и Алексеевское',()=>skiView.visit('early'),'archAccess');
   if(k==='room')btn(out,'Нижнее Пронге · работа по арифметике',()=>limanView.visit('math'),'archAccess');
   if(k==='vats'||k==='lodging')btn(out,'Нижнее Пронге · завод',()=>limanView.visit('tins'),'archAccess')
  }else{
   if(!['school','separate'].includes(k))btn(out,'Чадбах и Тнейвах на карте',()=>maps('cape'),'archAccess');
   if(['move','union','renamed'].includes(k)){
    btn(out,'Два центра на карте',()=>maps('center'),'archAccess');
    btn(out,'Маршрут по Оремифу',()=>limanView.open(liman.routes[5]),'archAccess')
   }
   if(k==='family')btn(out,'Маршрут по Маго',()=>magoView.open(),'archAccess');
   if(k==='later'||k==='luks')btn(out,k==='later'?'1932 · Колхоз имени Лукса':'1960 · Колхоз имени XXI партсъезда',()=>visit(k==='later'?'luks':'later'),'archAccess');
  }
  btn(out,'Другой берег · '+routes[1-routes.indexOf(s.route)].title,()=>banksView.open(routes[1-routes.indexOf(s.route)]),'action')
 }
 function journal(){
  add('<p>Справочник разделяет два вопроса. Сельсовет существовал не позднее 1933 года, а в перечне за 1934 год назван рыбозавод Верхнее Пронге.</p><small>МАНК, ф. Р-134, оп. 1, д. 15, л. 8 об. Ссылка приведена по справочнику. Само дело не просмотрено.</small>');
  link('Краевой справочник · с. 385–386','https://ru.djvu.online/file/XLsCQNXDpRBrc');
  archive(register,'')
 }
 function intro(r,visit){
  if(r===routes[0]){
   btn(out,'Снять крышу ледника',()=>inside('ice'),'tripStart');
   btn(out,'Войти в красный уголок',()=>inside('room'),'archAccess');
   btn(out,'1934 · Проверка записи № 103',()=>read(docIndex.get(103)),'archAccess')
  }else{
   btn(out,'Сосчитать улов артели',()=>visit('pink'),'tripStart');
   btn(out,'Две даты открытия школы',()=>visit('school'),'archAccess');
   btn(out,'1945 · Где остались документы',()=>visit('papers'),'archAccess')
  }
 }
 function search(test){return routes.find(r=>test([r.title,r.subtitle,r.sheet==='chardbakh'?'Чарбах Чадбах Лукс Карх Отаина':'ледник 800 кубометров лёд красный уголок'].join(' ')))}
 const plots={'upper-pronge':[[-2,1.1,31,29,1770]],chardbakh:[[0,0,29,29,1510]]};
 return settlementView(banks,{title,intro,recordDate:(r,e)=>e.year,mapLabel:'Карты и газеты · '+frames.length+' фрагментов',controls,more,search,journal,plots,maps,routeForMap,variant,applyVariant})
})();
