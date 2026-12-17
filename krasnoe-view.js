'use strict';
// Neighbouring tours may use different local sheets. Only cards that document a
// building can be picked as buildings. An account or a land grant opens an area.
let villageRoute=null;
function villageOffset(){
 const focal=Math.max(H*1.02,Math.min(H*1.52,W*1.55));
 return W<=700?0:194/focal
}
function villageArea(e){
 const [x,z]=e.xy;
 const d=e.landmarkBoundary?Math.max(145,110*H/W):Math.max(16,(e.landmarkLine?5:e.radius||5)*(W<=700?6:3.85));
 return {x:x+d*villageOffset(),z,d,p:66,a:0}
}
function villageOverview(route,compare=false){
 if(route.group==='banks')return banksView.open(route,compare);
 if(route.group==='liman')return limanView.open(route,compare);
 if(route.group==='ski')return skiView.open(route,compare);
 if(route.group==='inno')return innoView.open(route,compare);
 if(route.group==='chlya')return chlyaView.open(route,compare);
 if(route.group==='strait')return straitView.open(route,compare);
 if(route.group==='mago')return magoView.open(route,compare);
 const sheet=route.sheet||'red',swap=area!==sheet;
 const group=route.group==='mnog'?vershinka:route.sheet?rightBank:krasnoe;
 const earlier=route.base||(route.id==='krasnoe'?1948:1983);
 pause();stopRide();changeArea(sheet);selected=null;close();
 villageRoute=route;
 const schoolPair=compare&&route===vershinka.pupils;
 const [x,z]=schoolPair?[-3.42,2.4]:route.center,small=W<=700,angle=route.angle??(route.id==='krasnoe'?13:5);
 const d=schoolPair?Math.max(29,55*Math.max(H*1.02,Math.min(H*1.52,W*1.55))/W):
  (route.scale||1)*(small?Math.max(14,11.4*H/W):Math.max(18,(compare?21:15)*H/(W-(compare?0:388))));
 const offset=compare?0:d*villageOffset();
 Object.assign(opts,{approx:true,buildings:true,labels:true});
 if(!contextChoice)opts.context=false;
 setYear(route.year,false);
 const zFocus=compare&&route.id==='samotsvety'?30.3:z;
 const target={x:x+offset*Math.cos(angle*rad),z:zFocus+offset*Math.sin(angle*rad),a:angle,p:56,d};
 if(compare){
  Object.assign(cam,target);startPair(earlier);
  if(schoolPair)notice('Слева — школа на Лесной. Справа — на Черкашина, 37.');
  return
 }
 jump(target,swap?1:650);
 showPanel('village',group===vershinka?'Многовершинный':group.routes.map(r=>r.title).join(' и '));
 const tabs=document.createElement('div');tabs.className='villageTabs'+(group===vershinka?' mountainTabs':'');out.append(tabs);
 for(const other of group.routes){
  const button=btn(tabs,other.title,()=>villageOverview(other),'choice');
  button.setAttribute('aria-pressed',String(other===route))
 }
 add('<div class="kicker">'+route.subtitle+' · '+stopCount(route.stops.length)+'</div>');
 btn(out,'Сравнить '+earlier+' и '+route.year+' годы',()=>villageOverview(route,true),'archAccess');
 if(group===vershinka){
  if(route===vershinka.routes[0])btn(out,'Дизельная станция · без даты',()=>goPlace(mnogStation),'stationAccess');
  if(route===vershinka.industry)add('<small>Промплощадка показана на отдельной схеме. Расстояния и места построек условны.</small>');
 }
 if(group===krasnoe||route===vershinka.routes[0])fieldTrip.shortcut();
 if(route.id===rightBank.P)btn(out,'Пройти рейс ОМ-5 · 30 секунд',()=>sailToLanding(1982),'sail');
 if(group!==vershinka||route!==vershinka.industry)add('<small>Годы указаны по источникам. Пунктиром отмечены примерные места построек.</small>');
 for(const [id,title,year] of route.stops){
  btn(out,title,()=>goPlace(byId.get(id),year),'row','<b>'+(year??'—')+'</b><span>'+esc(title)+'</span>');
 }
 if(group!==vershinka)btn(out,'Многовершинный',()=>villageOverview(vershinka.routes[0]),'archAccess');
 const more=group===krasnoe?rightBank:krasnoe;
 btn(out,more.routes.map(r=>r.title).join(' и '),()=>villageOverview(more.routes[0]),'archAccess');
 btn(out,'Весь Николаевский район',district,'action')
}
function villageNav(e){
 const stop=villageGuide.stops.get(e.id);
 if(!stop)return;
 const {route,i}=stop,bar=document.createElement('div');
 bar.className='quayNav villageNav';out.append(bar);
 function arrow(delta,symbol){
  const n=(i+delta+route.stops.length)%route.stops.length;
  const [id,title,date]=route.stops[n];
  const button=btn(bar,symbol,()=>goPlace(byId.get(id),date),'quayArrow');
  button.title=(delta>0?'Далее':'Назад')+' · '+title+' · '+(date??'без даты');
  button.setAttribute('aria-label',button.title)
 }
 arrow(-1,'‹');
 const up=btn(bar,route.title+' · '+(i+1)+' / '+route.stops.length,()=>villageOverview(route),'quayList');
 up.title='Все остановки · '+route.title;
 arrow(1,'›');
}
function villageLinks(e){
 if([expedition.S,expedition.P].includes(e.sheet)&&fieldTrip.targets.has(e.id))return;
 if(banks.stops.has(e.id)||liman.stops.has(e.id)||ski.stops.has(e.id)||inno.stops.has(e.id)||chlya.stops.has(e.id))return;
 if(e.sheet!=='red'&&e.sheet!==rightBank.K&&e.sheet!==rightBank.P&&!vershinka.sheets.has(e.sheet)&&!e.relatedPlaces?.some(([,id])=>vershinka.stops.has(id)))return;
 const bank=e.sheet!=='red',group=vershinka.sheets.has(e.sheet)?vershinka:bank?rightBank:krasnoe;
 const stop=villageGuide.stops.get(e.id);
 if(stop){
  const years=e.years||{'red-sawmill':[1948,1949,1953,1958],'red-samotsvety-buildings':[1983,1986]}[e.id];
  if(years){
   const list=document.createElement('div');list.className='group';out.append(list);
   for(const y of years)btn(list,''+y,()=>e.siteFrom?goPlace(e,y):setYear(y),'choice'+(opts.year===y?' active':''));
  }
  if(group===rightBank)rightBankLinks(e);
  if(e.sheet!==vershinka.works&&e.sheet!==vershinka.upper&&(e.sketch||e.landmarkBoundary)&&!(e.siteFrom>opts.year)){
   let wide=false;
   const toggle=btn(out,'Показать район поиска',()=>{
    if(wide){goPlace(e,opts.year);return}
    jump(villageArea(e));wide=true;toggle.textContent='Вернуться к модели'
   },'action')
  }
  const other=group.routes.find(r=>r!==stop.route);
  if(group===vershinka)mountainLinks(e,stop);
  else btn(out,'Маршрут · '+other.title,()=>villageOverview(other),'action')
 }else if(group===vershinka)btn(out,'Многовершинный · все остановки',()=>villageOverview(vershinka.routes[0]),'archAccess');
 else if(['red',rightBank.K,rightBank.P].includes(e.sheet))btn(out,group.routes.map(r=>r.title).join(' и ')+' · все остановки',()=>villageOverview(group.routes.find(r=>r.sheet===e.sheet)||group.routes[0]),'archAccess');
 if(e.sheet==='red'&&['red-sovetskaya-41','red-klubnaya-1967','red-klubnaya-5','red-flats','khokhlova-housing','red-24-flats'].includes(e.id))fieldTrip.shortcut();
 if(e.schoolLinks)add('<h3>История школы</h3>');
 for(const [title,id] of e.relatedPlaces||[]){
  const other=byId.get(id);
  if(!other||!bank&&stop&&group.stops.has(id)&&villageGuide.stops.get(id)?.route===stop.route&&!e.schoolLinks?.some(([,key])=>key===id))continue;
  btn(out,title,()=>goPlace(other,other.siteFrom||other.year))
 }
}
function villageJournal(row){
 const ids=villageGuide.many.get(row.id);
 if(!ids)return false;
 const year=row.y||opts.year;
 let locality=fieldTrip.journalTitle(row.id)||'Красное';
 if(rightBank.many.has(row.id))locality=row.id==='konst-transfer-1985'?'Правый берег':'Константиновка';
 if(vershinka.many.has(row.id))locality=[620,625,503].includes(row.id)?'Николаевский район':'Многовершинный';
 pause();showPanel('story',locality+' · '+year);
 add('<div class="kicker">'+(row.sourceLabel||'Запись № '+row.id)+'</div><h3>Открыть на карте</h3>');
 if(row.id===453)add('<small>Управление и лаборатории заняли помещения у Половинки. Для жилья в Красном в примечании указан 1968 год.</small>');
 if(row.id===1017)add('<small>Для домов на Клубной подтверждён год ввода. Их связь с первой застройкой требует проверки.</small>');
 if(row.id===517)add('<small>Перечень относится к 1972–1974 годам. Связь со стоящими на Хохлова домами № 7 и 11 не установлена.</small>');
 if(row.id===1034)add('<small>Дома 1977 года по реестру. В газетной заметке адреса домов лесников не указаны. Совпадение не доказано.</small>');
 for(const id of ids){
  const e=byId.get(id);
  if(!e)continue;
  const stop=villageGuide.stops.get(id);
  const title=stop?((vershinka.stops.has(e.id)&&[620,625,503].includes(row.id)?'Многовершинный':stop.route.title)+' · '+stop.label):e.name;
  btn(out,title,()=>goPlace(e,year))
 }
 add('<h3>Из летописи</h3><p>'+esc(row.text)+'</p>');
 link(row.sourceLabel||'Летопись · запись № '+row.id,row.url||yearURL(year,row.id));
 btn(out,'Все записи года',()=>{setYear(year);journal()},'action');
 return true
}
// Illustrative tree cover, never placed over buildings, roadways or water.
function villageLandscape(){
 const rand=rng(203);
 const roads=streets.flatMap(({w,p})=>p.slice(1).map(([x,z],i)=>{
  const [u,v]=p[i],dx=x-u,dz=z-v;
  return {u,v,dx,dz,len:dx*dx+dz*dz||1,margin:w*.5+.19}
 }));
 const groundArea=new Path2D();
 for(const [shape] of land)for(const points of shape)path(groundArea,points,true);
 const water=(data.streams||[]).map(points=>{const shape=new Path2D();path(shape,points,false);return shape});
 const onRoad=(x,z)=>roads.some(({u,v,dx,dz,len,margin})=>{
  const t=clamp(((x-u)*dx+(z-v)*dz)/len,0,1);
  return dist(x-u-t*dx,z-v-t*dz)<margin
 });
 const nearHome=(x,z)=>buildings.some(b=>dist(b.x-x,b.z-z)<b.r*.53+.18);
 const row=[];
 const plots=banks.sheets.has(area)?banksView.plots[area]:liman.sheets.has(area)?limanView.plots[area]:ski.sheets.has(area)?skiView.plots[area]:inno.sheets.has(area)?innoView.plots[area]:chlya.sheets.has(area)?chlyaView.plots[area]:strait.sheets.has(area)?straitView.plots[area]:mago.sheets.has(area)?magoView.plots[area]:area==='susanino'?[[0,0,22,22,1500]]:area==='polovinka'?[[-1,-1,22,22,1300],[2,4,43,35,1350]]:area===vershinka.main?[[-12,-5,30,26,2900],[13,4,34,32,2200],[-7,-1,88,48,3100]]:
  vershinka.sheets.has(area)?[[0,0,31,20,2800],[0,0,58,47,2600]]:area===rightBank.K?[[0,1.5,26,27,1780],[-10,1,12,25,640]]:area===rightBank.P?[[-1,0,29,25,1570],[-5,7,23,11,410]]:[[20,25.9,14,12,510],[42.75,31,18,15,670],[9,6.6,7,5,84],[13,-2,7,6,95],[-4,-3,14,16,270],[22,-3,13,9,180],[-19.5,-19.5,15,16,290]];
 for(const [u,v,w,d,n] of plots){
  for(let i=0;i<n;i++){
   const x=u+(rand()-.5)*w,z=v+(rand()-.5)*d,h=.18+rand()*.31;
   if(!coastTest.isPointInPath(groundArea,x,z,'evenodd')||nearHome(x,z)||onRoad(x,z))continue;
   if(water.some(p=>coastTest.isPointInStroke(p,x,z)))continue;
   if(area===vershinka.works&&Math.abs(x)<5.33&&Math.abs(z)<3.15)continue;
   if(area===vershinka.upper&&Math.abs(x)<5.2&&z> -1.45&&z<1.6)continue;
   if(row.some(b=>dist(x-b.x,z-b.z)<.28))continue;
   row.push({x,z,h,k:rand()>(vershinka.sheets.has(area)?.13:.45)?3:1,i:row.length+181,r:h,tree:true})
  }
 }
 green=green.filter(b=>!nearHome(b.x,b.z)&&!onRoad(b.x,b.z)).concat(row)
}

function rightBankLinks(e){
 if(e.id===rightBank.home){
  add('<p>В 1977 году газета писала о новых домах лесников в Константиновке. В реестре за этот год найдены восемь жилых домов с контурами. Газета не называла их адресов, поэтому принадлежность домов леспромхозу пока не подтверждена.</p>');
  btn(out,'Все восемь домов · 1977',()=>villageJournal(docIndex.get(1034)),'archAccess');
  link('Летопись · № 1034',yearURL(1977,1034))
 }
 if(e.id===rightBank.pier){
  add('<div class="omBoard"><div>Николаевск<b>10:00</b></div><div>5 км<span>→</span></div><div>Подгорное<b>10:30</b></div></div>');
  add('<small>Ежедневно с 20 мая по 30 октября. Дополнительный рейс в 14:00 по понедельникам, вторникам, четвергам и пятницам. Скорость в панораме увеличена в 60 раз.</small>');
  btn(out,'Пройти рейс ОМ-5 · 30 секунд',()=>sailToLanding(opts.year),'sail')
 }
 if(e.id===rightBank.repair)btn(out,'К пристани ОМ-5 · 1982',()=>goPlace(byId.get(rightBank.pier),1982),'archAccess');
 if(e.id===rightBank.first)btn(out,'Мастерская на Первом Номере',()=>goPlace(byId.get(rightBank.yard),1949),'archAccess')
}
// One pass along the existing route. Keep the two harbour approaches slow.
function sailToLanding(year){
 pause();stopRide();close();changeArea('city');selected=null;move=null;
 if(opts.weather===2)opts.weather=0;
 opts.traffic=opts.water=opts.buildings=true;
 setYear(year===1983?1983:1982,false);
 const pts=crossRoute.points.map(p=>cityPoint(...p));
 // End the wide shot in open water before switching to the local shore.
 const end=pts.at(-1),prev=pts.at(-2);
 pts[pts.length-1]=end.map((x,i)=>x*.77+prev[i]*.23);
 const len=pts.slice(1).reduce((sum,p,i)=>sum+dist(p[0]-pts[i][0],p[1]-pts[i][1]),0);
 const trip=route('ОМ-5',1982,pts,len/30,0,'om'),start=t;
 follow={...trip,crossing:true,start,at(time){return trip.at(clamp(time-start,0,30))}};
 Object.assign(cam,{a:12,p:48,d:16});
 crossingCamera(t,0);rideStatus('ОМ-5 · 10:00 · Подгорное');saveSoon()
}
function crossingCamera(time,dt){
 const elapsed=Math.max(0,time-follow.start);
 if(elapsed>=30){goPlace(byId.get(rightBank.pier),opts.year);return}
 const [x,z]=follow.at(time),part=elapsed/30;
 const closeUp=Math.sin(part*PI)**2;
 Object.assign(cam,{x,z,d:16-6*closeUp,a:12+part*118,p:48-19*closeUp});
 const stamp='10:'+String(Math.floor(elapsed)).padStart(2,'0');
 $('ride').querySelector('span').textContent='ОМ-5 · '+stamp+' → 10:30 · Подгорное';
 dirty=true
}

function mountainControls(e,stop){
 const v=vershinka;
 if(e===mnogStation){
  const b=buildings.find(b=>b.e===e);
  if(!b)return;
  const toggle=btn(out,b.cutaway?'Вернуть крышу':'Заглянуть внутрь · две ДГС-300',()=>{
   b.cutaway=!b.cutaway;
   toggle.textContent=b.cutaway?'Вернуть крышу':'Заглянуть внутрь · две ДГС-300';
   toggle.setAttribute('aria-pressed',String(b.cutaway));
   const a=b.yaw+(b.cutaway?11:0),d=b.detailSize*(W<=700?4.6:3.25)*Math.max(1,W>700?1.05*H/(W-388):1);
   jump({x:b.x+Math.cos(a*rad)*d*villageOffset(),z:b.z+Math.sin(a*rad)*d*villageOffset(),p:b.cutaway?55:32,a,d},525)
  },'archAccess');
  toggle.setAttribute('aria-pressed',String(!!b.cutaway));
  add('<small>На шкале выбран год окружающей застройки. У станции своей даты пока нет. Расстановка и вид агрегатов условны.</small>');
  return
 }
 const makeYears=(items,title)=>{
  add('<h3>'+title+'</h3>');
  const list=document.createElement('div');list.className='group mineDates';out.append(list);
  for(const [id,y] of items){
   const b=btn(list,''+y,()=>goPlace(byId.get(id),y),'choice'+(opts.year===y&&id===e.id?' active':''));
   b.title=v.stops.get(id).label
  }
 };
 if(e.id===v.old||e.id===v.fire){
  makeYears([[v.old,1964],[v.fire,1966],[v.old,1967]],'До пожара и после него')
 }else if(e.mnogStages){
  makeYears(e.mnogStages.map(id=>[id,v.stops.get(id).year]),stop.route===v.pupils?'Где учились дети':e.mnogStages===v.stages[1]?'Стройка и пуск фабрики':'Разведка и разработка')
 }
}
function mountainLinks(e,stop){
 if(!stop)return;
 const v=vershinka;
 if(e.id===v.hq||e.id===v.local(1025))btn(out,'Карта Красного',()=>villageOverview(krasnoe.routes[0]),'action');
 if(stop.route===v.industry)btn(out,'Жилой посёлок',()=>villageOverview(v.routes[1]),'action');
 else if(e!==mnogStation&&!e.relatedPlaces?.some(([,id])=>id===v.power))btn(out,'Дизельная станция · без даты',()=>goPlace(mnogStation),'action')
}

// Decorative wooded slopes at the edge of the scene. No surveyed elevations.
function mountainContours(){
 const landscapeScale=area===vershinka.main?2.45:1;
 const x0=area===vershinka.main?-8:0;
 c.save();
 for(const sign of [-1,1]){
  for(let j=0;j<7;j++){
   const chain=[];
   for(let i=-54;i<=54;i++){
    const x=i*.76;
    const z=sign*(4.24+j*1.1+Math.sin(x*.31+j*.25)*.76+Math.sin(x*.9+j*.21)*.21);
    chain.push([x*landscapeScale+x0,z*landscapeScale])
   }
   const end=54*.76*landscapeScale;
   poly(ground([...chain,[end+x0,sign*100],[-end+x0,sign*100]]),winter?'#748a9411':night?'#13262b17':'#4456350e');
   line(ground(chain),winter?'#e1eff640':'#614f3021',.84);
  }
 }
 c.restore()
}
