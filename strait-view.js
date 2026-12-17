'use strict';
const straitView=(()=>{
 const {routes,charts}=strait;
 // Native scan coordinates. Rings identify a printed label or an area,
 // never the supposed location of an individual Soviet building.
 const frames=[
  ['harbour','Порт',0,[157,936,309],[153,899,105,47],'У северного берега мыса подписан порт. Западная часть гавани уходит за рамку листа. Здесь совмещены сведения 1990–1999 годов. По этому листу нельзя восстановить линию причалов 1953 года.','pier'],
  ['cape','Лазарев',0,[158,1065,513],[170,1041,109,48],'От гавани на юг вдоль берега тянется застройка посёлка. Улица и номер школы на листе не подписаны. Для корпуса на Пограничной в панораме использован современный контур.','school'],
  ['wood','Склад леса',1,[1632,1938,401],[1606,1862,69,55],'Посмотрите вдоль дороги к северо-западу от Нигиря. На склоне напечатано «скл. леса». Эта подпись относится к 1990 году. Она не устанавливает место основания леспромхоза в 1951-м.','warehouse'],
  ['nigir','Нигирь',1,[1681,1985,505],[1674,1939,94,58],'Вдоль дороги видны две группы кварталов. Большой и Малый Нигирь объединили в 1969 году. На карте 1990 года у них уже одна подпись. Граница прежних поселений здесь не показана.','council'],
  ['village','Виданово',2,[1288,159,426],[1268,150,155,72],'Село попало к самой северной рамке листа. Западнее дороги видны кварталы. Указатель «Лазарев 34 км» относится к дороге. Расстояние до Нигиря в истории поселения указано отдельно.','library'],
  ['streets','Три улицы',3,[1284,3899,1180],null,'На генплане Виданово подписаны улицы Невельского, Центральная и Школьная. Номер 3 у западной улицы обозначает фельдшерско-акушерский пункт. Участок библиотеки здесь не подписан.','nev1'],
  ['hall','Клуб и книги',3,[3190,2780,824],[3245,2814,118,102],'Это Нигирь. К северо-западу от номера 6 виден корпус школы и детского сада под номером 4. Сверьте номер 6 с таблицей на правом поле этого же плана.','club'],
  ['saws','Пилорамы',3,[856,1771,1910],[[711,1390,151,154],[935,2136,143,134]],'На западной окраине Нигиря показаны две пилорамы. В экспликации под номером 9 указана пилорама № 2, под номером 10 — пилорама № 1. План отражает более позднее состояние посёлка.','warehouse'],
  ['mills','Легенда плана',3,[5308,3154,1190],[5303,3211,689,104],'Проверьте строки 9 и 10 в разделе производственных территорий. В таблице нет дат постройки пилорам или указания, кому они принадлежали в советское время.','warehouse'],
  ['legend','Экспликация',3,[5308,2917,1215],[5303,2934,643,58],'В строке 6 вместе указаны библиотека и клуб. Номер относится к комплексу в Нигире. Из этой таблицы нельзя узнать год открытия филиала на Центральной, 15.','club']
 ];
 const sheets=[
  ['n-54-140.gif','N-54-140 · 1990–1999','Издание 2001 года · 1∶100 000'],
  ['n-54-139.gif','N-54-139 · 1990','Издание 1994 года · 1∶100 000'],
  ['m-54-007.gif','M-54-7 · 1987','Издание 1993 года · 1∶100 000'],
  ['nigir-plan.jpg','Нигирь и Виданово','Генеральный план · позднейшая застройка']
 ];
 const frameFor=k=>frames.find(f=>f[0]===k)||frames[0];
 const routeForMap=k=>strait.keys.get(frameFor(k)[6]).route;
 function maps(k){coastBook.straitSheets(frameFor(k),frames,sheets,charts,routeForMap)}
 let sound;
 function piano(){
  const notes=document.createElement('div');notes.className='pianoKeys';notes.setAttribute('role','group');
  notes.setAttribute('aria-label','Сыграть ноты первой октавы');out.append(notes);
  for(const [i,name] of ['До','Ре','Ми','Фа','Соль','Ля','Си','До'].entries()){
   const key=btn(notes,name,async()=>{
    try{
     sound??=new AudioContext();if(sound.state==='suspended')await sound.resume();
     const t=sound.currentTime,frequency=261.6256*2**([0,2,4,5,7,9,11,12][i]/12);
     for(const [factor,gain] of [[1,.14],[2,.04],[3,.016]]){
      const o=sound.createOscillator(),v=sound.createGain();
      o.frequency.value=frequency*factor;
      v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(gain,t+.012);
      v.gain.exponentialRampToValueAtTime(.0001,t+1.6/factor);
      o.connect(v).connect(sound.destination);o.start(t);o.stop(t+1.64)
     }
     key.classList.add('sounding');setTimeout(()=>key.classList.remove('sounding'),185)
    }catch{notice('Браузер не смог воспроизвести звук.')}
   },'whiteKey');
   key.setAttribute('aria-label',name+(i===7?' второй октавы':' первой октавы'))
  }
  add('<small>Нажмите на клавиши, чтобы сыграть мелодию. Звук синтезируется в браузере.</small>')
 }
 function controls(e,s,{visit,chart,detail}){
  const k=s.key;
  if(k==='pier'){
   const years=[1953,1954,1969,1979,1983];
   group(['1953','1954','1969','1979','1983'],years.indexOf(opts.year===1980?1979:opts.year),i=>visit(k,years[i]));
   const text={
    1953:'21 июня · приказ о создании порта',
    1954:'История посёлка называет этот год началом работы торгового порта.',
    1969:'Инженера А. Стесенко наградили на ВДНХ за новый станок для торцовки древесины.',
    1979:'Итоги работы за 1979 год опубликованы в летописи за 1980-й. Экономический эффект составил 25,9 тысячи рублей.',
    1983:'Приказы от 10 марта и 5 апреля закрепили новое название «Лазаревская лесоэкспортная база». 28 декабря базу объединили с леспромхозом.'
   };
   if(text[opts.year])add('<p class="tripIntro">'+text[opts.year]+'</p>');
   if(opts.year===1979||opts.year===1980)chart('Предложения портовиков за 1979 год',[['Подали',51],['Внедрили',43]],51)
  }
  if(k==='barge')btn(out,'Итоги работы порта за 1979 год',()=>visit('pier',1979),'archAccess');
  if(k==='pier'&&opts.year===1979)btn(out,'Плашкоут у причала',()=>visit('barge'),'archAccess');
  if(k==='music'){detail(e,s,'Заглянуть в музыкальный класс','Обстановка класса условна.');piano()}
  if(['library','port-books'].includes(k))detail(e,s,'Открыть читальный зал','Планировка зала и расстановка книг условны.');
  if(k==='duplex')detail(e,s,'Посмотреть обе квартиры');
  if(k==='brigade')chart('Заготовка леса · декабрь 1966 года, м³',[['План',936],['Заготовили',1247]],1247);
  if(k==='council'){
   const years=[1956,1957,1969,1974];group(years,years.indexOf(opts.year),i=>visit(k,years[i]));
   const ix=years.indexOf(opts.year);
   if(ix>=0)add('<p class="tripIntro">'+['Центр сельсовета в Малом Нигире.','Начало сохранившейся серии документов.','26 июля · объединение двух поселений.','В составе сельсовета два села.'][ix]+'</p>')
  }
  if(k==='warehouse')btn(out,'Найти подпись на карте',()=>maps('wood'),'tripStart');
  if(k==='club')btn(out,'Показать № 6 на плане',()=>maps('hall'),'tripStart');
  if(['library','books'].includes(k))group(['1955 · Лесоучасток','1977 · Здание'],k==='books'?0:1,i=>visit(i?'library':'books'));
  if(['building','club'].includes(k))group(['1977 · Стройка','1978 · Клуб'],k==='building'?0:1,i=>visit(i?'club':'building'))
 }
 function more(e,s,{visit}){
  const k=s.key;
  const zone=({club:'hall',building:'hall',council:'nigir',library:'village',villages:'streets'})[k]||
   (e.id.startsWith('address-vidanovo')?'streets':s.route.map);
  if(k==='warehouse')btn(out,'Пилорамы на генплане',()=>maps('saws'),'archAccess');
  if(k!=='warehouse')btn(out,k==='club'?'Сверить с экспликацией':'Сверить с картой',()=>maps(k==='club'?'legend':zone),'archAccess');
  if([337,554].includes(e.record))btn(out,e.record===337?'Три библиотеки 1955 года':'Три стройки 1977 года',()=>read(docIndex.get(e.record)),'archAccess');
  if(['hall','tunnel'].includes(k))btn(out,'В Николаевск · клуб на Советской',()=>goPlace(byId.get('sailors'),1957),'archAccess');
  if(k==='logging'||k==='forestry')btn(out,k==='logging'?'1970 · Лесхоз':'1964 · Леспромхоз',()=>visit(k==='logging'?'forestry':'logging'));
  if(k==='camp')btn(out,'Склад на карте 1990 года',()=>maps('wood'));
  if(k==='villages')btn(out,'Перейти в Нигирь',()=>visit('council',1974));
  if(e.id.startsWith('address-'))add('<small>Реестр даёт год и номер дома. Пунктир показывает улицу. Участок и облик дома условны.</small>')
 }
 function journal(row){
  add('<small>'+(row.id===554?'В Виданове здание уже построено. В Нигире и Оремифе работы ещё идут.':'Пуир, Виданово и Лазарев упомянуты в одной записи.')+'</small>')
 }
 function search(test){
  return routes.find((r,i)=>test([r.title,r.subtitle,['Лазарев порт причалы мыс тоннель 1953','Лесная Пограничная пианино музыкальная школа','Нигирь Нигирский леспромхоз Большой Малый Шпилевой склад леса','Виданово библиотека Невельского Школьная Центральная'][i]].join(' ')))
 }
 const plots={lazarev:[[1,.5,14,12,120],[13,45,29,17,790]],nigir:[[0,0,22,18,860],[-49,-10,28,21,860]],vidanovo:[[-5,1,25,20,1050]]};
 return settlementView(strait,{title:'Лазарев, Нигирь и Виданово',mapLabel:'Три карты и генеральный план',controls,more,search,journal,plots,maps,routeForMap})
})();
