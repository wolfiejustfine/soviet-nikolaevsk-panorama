'use strict';
// Continue the river outside the cropped local sheets. The frontages of the
// three landings only convey which side of the settlement meets the river.
function innoGround(area){
 const data=survey.sheets[area];
 let ring=data.land[0];
 if(area==='innokentevka')ring=[[-300,-300],[300,-300],[300,220],...data.land[3].slice(6,14).reverse(),[-7,13.07],[-11,13.07],[-22,10],[-300,-26]];
 if(area==='sakharovka')ring=[[-300,-300],[300,-300],[300,-47],[17,8],[6,9.4],[-1,11.27],[-7,12.88],[-19,16.9],[-35,23],[-300,113]];
 if(area==='vaida')ring=[[60,300],[300,300],[300,-300],[-75,-300],...ring.slice(3)];
 if(area==='arkhangelskoe')ring=[[-300,-300],[300,-300],[300,240],...ring.slice(3),[-300,-213]];
 if(area==='tyvlino')ring=[[-300,-300],[-235,-300],...ring.slice(1,-2),[300,219],[300,300],[-300,300]];
 return [[ring]]
}
let restoreInnoLight=null;
function leaveInnoLight(){
 if(!restoreInnoLight)return;
 const {lamp,light}=restoreInnoLight;restoreInnoLight=null;lamp.blackout=false;opts.light=light;dirty=true;refresh()
}
const innoView=(()=>{
 const title='Пять сёл · от Амура до залива Екатерины';
 const {charts,papers,routes}=inno;
 const frames=[
  ['four','Сёла на Амуре · 1950',0,[1040,2574,570],[915,2482,217,101],'От Маго вдоль берега читаются Sakharovo, Innokent’yevka и Vayda. На следующем фрагменте посмотрите, где ниже по Амуру стоит Архангельское.','sakharovo'],
  ['ark50','Архангельское · 1950',0,[1135,2706,484],[1025,2705,167,34],'Подпись Arkhangel’skoye стоит у берега ниже Вайды. Населённый пункт показан отдельно от Иннокентьевки.','bank'],
  ['pier','Пристань · 1991',1,[1720,992,483],[1633,975,92,42],'Подпись «прист.» видна со стороны Сахаровки. В расписании теплохода обе остановки названы отдельно. Карта показывает более позднее состояние берега.','dock'],
  ['fields','Сахаровка · 1991',1,[1555,870,468],[1455,826,197,72],'Сравните с подписью Sakharovo на карте 1950 года. На этом листе видна полоса застройки, но определить по нему границы полей 1941 года нельзя.','farm'],
  ['vaida91','Вайда · 1991',1,[1901,1157,391],[1872,1085,130,86],'Рядом с Вайдой показаны садовые и огородные участки. Название на карте не позволяет разделить Первую, Вторую и Третью Вайды из списка 1948 года.','vaida-end'],
  ['ark91','Архангельское · 1991',1,[2234,1490,402],[2183,1475,154,47],'Село помечено как нежилое. Место ещё можно найти на берегу у поворота Амура. Более ранний лист даёт вторую точку для проверки.','former-a'],
  ['bay','Урочище Тывлино',2,[1843,2071,454],[1784,2056,117,43],'У берега залива Екатерины читается «ур. Тывлино». Это ориентир бывшего поселения. Положение школы и рыбобазы на нём не указано.','tract'],
  ['litke','Мыс Литке',2,[1791,538,480],[1726,481,143,70],'В перечне Тывлинского сельсовета 1954 года встречаются и село Литке, и рыбобаза Мыс Литке. Пролистайте карту на юг до урочища Тывлино.','north'],
  ['meadow','Вайда · поле «Ударника»',3,[1420,308,638],[1216,246,389,162],'В начале газетной заметки упомянуты картофельное поле и сенокос «Ударника». Речь о колхозе в стойбище Вайда.','potatoes'],
  ['glass','200 рам · первая полоса',4,[635,1100,675],[437,1044,395,118],'В сообщении о подготовке к весне указано, сколько рам имелось на Сахаровском участке. На четвёртой полосе того же номера напечатано письмо работника совхоза.','glass'],
  ['crop','42 гектара · письмо',5,[441,1538,992],[43,1322,759,114],'Ф. Гусев называет площадь участка, пишет о картофеле и об овощехранилищах. В конце второй колонки упомянут участок на Вайде.','farm'],
  ['closed','Закрытие участка',5,[642,2004,670],[442,1938,392,122],'Участок на Вайде закрыли в предыдущем хозяйственном году. Сахаровский остался основным. Под письмом стоит подпись Ф. Гусева.','former'],
  ['stable','Жеребята «Ленинца»',6,[1434,2052,774],[1248,1829,396,158],'В правой части заметки председателя А. Пакалова приведены данные о жеребятах и кобылах. Сравните с рассказом о конюшне овощесовхоза.','stable'],
  ['salt','Рыбобаза Тывлино',7,[284,872,695],[44,807,401,144],'В первой колонке описаны последствия нехватки соли на рыбобазе. Упомянутые в статье 102 центнера составляют 10,2 тонны рыбы.','salt'],
  ['district','Комиссия № 31',8,[2187,1432,685],[2011,1166,401,200],'Заголовок связывает участок № 31 с Архангельским. Ниже среди членов комиссии указаны представители «Пятилетки». Затем начинается перечень по Иннокентьевке.','vote'],
  ['council','Комиссия № 32',8,[2180,2190,688],[2010,2008,398,163],'Участок № 32 назван Иннокентьевским. В его комиссии работали представители села и «Ударника». Место голосования по списку не определяется.','board'],
  ['crew','Рыбобаза Сахаровки',9,[1415,2134,676],[1211,2189,407,144],'Под номером 37 указан рабочий рыбобазы Сахаровки. В строках 34–36 упомянуты колхоз имени Молотова и Иннокентьевский сельсовет.','base'],
  ['tutor','Письмо из Тывлина',10,[2109,1371,709],[1951,1103,398,183],'Н. Линько пишет о молодом учителе Георгии Федосееве. Прочитайте, как родители помогли ему подготовить школу и чем занимались дети после уроков.','teacher']
 ];
 const sheets=[
  ['ams-54-8.jpg','NN 54-8 · 1950','U.S. Army Map Service · 1∶250 000'],
  ['n-54-101.gif','N-54-101 · 1991','Издание 1994 года · 1∶100 000'],
  ['n-54-077.gif','N-54-77 · 1991','Издание 1994 года · 1∶100 000'],
  ...papers.map(([y,n,p])=>['mayak-'+y+'-'+n+(n==='064'&&p===1?'a':'')+'.jpg','«Красный маяк» · '+y+', № '+Number(n),'Библиотека ТГУ · страница '+p])
 ];
 const frameFor=k=>frames.find(f=>f[0]===k)||frames[2],routeForMap=k=>inno.keys.get(frameFor(k)[6]).route;
 function maps(k){
  coastBook.straitSheets(frameFor(k),frames,sheets,charts,routeForMap,{title,heading:'Три карты и восемь газетных полос',data:inno,viewer:innoView,compact:true})
 }
 function switchboard(e){
  const lamp=buildings.find(b=>b.e===e);
  if(!lamp)return;
  const panel=document.createElement('div');panel.className='powerControls';out.append(panel);
  const label=document.createElement('small');label.setAttribute('aria-live','polite');
  const bar=document.createElement('div');bar.className='group';panel.append(bar,label);
  function stage(i){
   if(!restoreInnoLight)restoreInnoLight={lamp,light:opts.light};
   lamp.blackout=i===1;opts.light=i===0?0:2;
   [...bar.children].forEach((el,j)=>{el.setAttribute('aria-pressed',String(i===j));el.classList.toggle('active',i===j)});
   label.textContent=['Станция и жилые дома показаны рядом для наглядности.','Наступили сумерки. Нажмите «Дать свет» и посмотрите на окна домов и фонари.','В окнах и на столбах загорелись лампы. Расстановка домов и линия электропередачи условны.'][i];
   dirty=true;refresh()
  }
  for(const [i,name] of ['День','Сумерки','Дать свет'].entries())btn(bar,name,()=>stage(i),'choice');
  label.textContent='Выберите «Сумерки», затем «Дать свет». Посмотрите, как меняется улица.'
 }
 function controls(e,s,{visit,chart,detail}){
  const k=s.key;
  if(k==='light')switchboard(e);
  if(['classroom','seven','new','teacher'].includes(k))detail(e,s,'Заглянуть в класс','Обстановка класса показана условно.');
  if(k==='books'||k==='library')detail(e,s,'Открыть читальню','Два условных интерьера. Что именно передали в 1954 году, неизвестно.');
  if(k==='glass'){
   detail(e,s,'Снять рамы','Число парников условное. В газете подсчитаны только рамы.');
   const key=out.querySelector('[data-inside]');
   const label=()=>{key.textContent=key.getAttribute('aria-pressed')==='true'?'Вернуть рамы':'Снять рамы'};
   key.addEventListener('click',label);label()
  }
  if(k==='homes'||k==='sakharovo')chart('Перепись 1923 года · жители',[['Иннокентьевка',122],['Сахарово',133]],133);
  if(k==='stable')chart('«Ленинец» · голов в заметке',[['Жеребята',12],['Жерёбые кобылы',13]],13);
  if(k==='weir')add('<div class="magoGraph"><strong>21 хозяйство · 42 работника</strong><br>Рыба идёт вдоль изгороди из кольев и попадает в сеть. Схема передаёт общий принцип заездка. Устройство снасти «Пятилетки» неизвестно.</div>');
  const jumps=(ids,labels)=>{if(ids.includes(k))group(labels,ids.indexOf(k),i=>visit(ids[i]))};
  jumps(['light','frame'],['Свет в Иннокентьевке','Стройка в Вайде']);
  jumps(['books','hall','library'],['Читальня','Клуб','Тывлино']);
  jumps(['farm','glass','stable'],['Совхоз','Парники','«Ленинец»']);
  jumps(['a-dock','dock','s-dock'],['Архангельское','Иннокентьевка','Сахаровка']);
  jumps(['quay8','quay10','quay16'],['№ 8 · 1978','№ 10 · 1979','№ 16 · 1980']);
  jumps(['five','seven-house'],['Школьная, 5','Школьная, 7']);
  jumps(['sov1','sov3','sov5','sov7','sov9'],['№ 1','№ 3','№ 5','№ 7','№ 9']);
  if(['a-dock','dock','s-dock'].includes(k))add('<small>Остановки «ОМ-5» вверх по Амуру. Следующая после Сахаровки — Маго.</small>');
  if(['classroom','seven','new','eight','school','secondary'].includes(k)){
   const row=document.createElement('div');row.className='schoolYears';out.append(row);
   if(['classroom','seven','new'].includes(k))add('<small>Ранние школьные здания показаны на одной условной площадке. Их адреса неизвестны.</small>');
   for(const name of ['classroom','seven','new','eight','school','secondary']){
    const dest=inno.keys.get(name);const el=btn(row,String(dest.year),()=>visit(name),'choice');el.setAttribute('aria-pressed',String(k===name));el.title=dest.label
   }
  }
  const doc=({potatoes:'meadow',former:'closed',farm:'crop',glass:'glass',stable:'stable',salt:'salt',vote:'district',board:'council',molotov:'crew',base:'crew',teacher:'tutor'})[k];
  if(doc)btn(out,'Открыть газетную полосу',()=>maps(doc),'tripStart');
  if(['vaida-end','former-a','tract'].includes(k))btn(out,'Найти на карте 1991 года',()=>maps(k==='tract'?'bay':k==='former-a'?'ark91':'vaida91'),'tripStart');
 }
 function more(e,s,{visit}){
  const k=s.key;
  const sheet=({north:'litke',dock:'pier','s-dock':'fields',bank:'ark50',weir:'ark50',sakharovo:'four',homes:'four'})[k]||({innokentevka:'pier',tyvlino:'bay',arkhangelskoe:'ark91',sakharovka:'fields',vaida:'vaida91'})[e.sheet];
  if(!['vaida-end','former-a','tract'].includes(k))btn(out,'Сверить с картой',()=>maps(sheet),'archAccess');
  const dest={frame:'saw',saw:'frame',udarnik:'union',union:'udarnik',books:'library',library:'books',branch:'s-branch','s-branch':'branch',teacher:'library',former:'farm',farm:'former',weir:'vote',vote:'weir',camp:'saw','former-a':'a-dock',school:'garden',garden:'school'};
  if(dest[k]){
   const d=inno.keys.get(dest[k]);btn(out,d.route.title+' · '+d.label,()=>visit(d.key),'archAccess')
  }
  if(k==='s-dock')btn(out,'Дальше по Амуру · порт Маго',()=>magoView.open(mago.routes[3]),'archAccess');
  if(['vaida','arkhangelskoe','tyvlino'].includes(e.sheet))add('<small>Места построек и расстояния на схеме условны.</small>');
 }
 function journal(row){
  add('<small>'+({91:'В одной записи соединены основание колхоза в 1931 году и объединение в 1963-м.',261:'Для Вайды подтверждено только начало стройки. В этой же записи упомянуто радио на Лысой Горе.',331:'В Сахаровке открылся клуб. Сведений о перевозке самого здания читальни нет.',562:'К 1978 году относится начало стройки. Перечень четырёх колхозов объединяет разные годы.',681:'Пять сёл в одной записи. Два отделения остались в «Ленинце», три вошли в колхоз имени Блюхера.'})[row.id]+'</small>')
 }
 function search(test){
  return routes.find(r=>test([r.title,r.subtitle,...r.stops.map(([id,label])=>label+' '+(byId.get(id).keywords||''))].join(' ')))
 }
 const plots={innokentevka:[[0,1,55,47,1930]],sakharovka:[[-5,3,41,38,1720]],vaida:[[1,0,29,25,1370]],tyvlino:[[-2,1,26,25,1090]],arkhangelskoe:[[0,0,26,24,1100]]};
 function intro(route,visit){
  if(route!==routes[0])return;
  btn(out,'Зажечь свет в селе · 1948',()=>{
   visit('light');out.querySelector('.powerControls button:last-child').click()
  },'tripStart')
 }
 return settlementView(inno,{title,intro,mapLabel:'Карты и газетные полосы · 18 фрагментов',controls,more,search,journal,plots,maps,routeForMap})
})();
