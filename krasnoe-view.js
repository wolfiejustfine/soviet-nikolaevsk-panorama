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
 const sheet=route.sheet||'red',swap=area!==sheet;
 const group=route.sheet?rightBank:krasnoe;
 const earlier=route.base||(route.id==='krasnoe'?1948:1983);
 pause();stopRide();changeArea(sheet);selected=null;close();
 villageRoute=route;
 const [x,z]=route.center,small=W<=700,angle=route.angle??(route.id==='krasnoe'?13:5);
 const d=(route.scale||1)*(small?Math.max(14,11.4*H/W):Math.max(18,(compare?21:15)*H/(W-(compare?0:388))));
 const offset=compare?0:d*villageOffset();
 Object.assign(opts,{approx:true,buildings:true,labels:true});
 if(!contextChoice)opts.context=false;
 setYear(route.year,false);
 const zFocus=compare&&route.id==='samotsvety'?30.3:z;
 const target={x:x+offset*Math.cos(angle*rad),z:zFocus+offset*Math.sin(angle*rad),a:angle,p:56,d};
 if(compare){
  Object.assign(cam,target);startPair(earlier);
  return
 }
 jump(target,swap?1:650);
 showPanel('village',group.routes.map(r=>r.title).join(' и '));
 const tabs=document.createElement('div');tabs.className='villageTabs';out.append(tabs);
 for(const other of group.routes){
  const button=btn(tabs,other.title,()=>villageOverview(other),'choice');
  button.setAttribute('aria-pressed',String(other===route))
 }
 add('<div class="kicker">'+route.subtitle+' · '+route.stops.length+' остановок</div>');
 btn(out,'Сравнить '+earlier+' и '+route.year+' годы',()=>villageOverview(route,true),'archAccess');
 if(route.id===rightBank.P)btn(out,'Пройти рейс ОМ-5 · 30 секунд',()=>sailToLanding(1982),'sail');
 add('<small>Годы указаны по источникам. Пунктиром отмечены примерные места построек.</small>');
 for(const [id,title,year] of route.stops){
  btn(out,title,()=>goPlace(byId.get(id),year),'row','<b>'+year+'</b><span>'+esc(title)+'</span>');
 }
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
  button.title=(delta>0?'Далее':'Назад')+' · '+title+' · '+date;
  button.setAttribute('aria-label',button.title)
 }
 arrow(-1,'‹');
 const up=btn(bar,route.title+' · '+(i+1)+' / '+route.stops.length,()=>villageOverview(route),'quayList');
 up.title='Все остановки · '+route.title;
 arrow(1,'›');
}
function villageLinks(e){
 if(e.sheet!=='red'&&e.sheet!==rightBank.K&&e.sheet!==rightBank.P)return;
 const bank=e.sheet!=='red',group=bank?rightBank:krasnoe;
 const stop=villageGuide.stops.get(e.id);
 if(stop){
  const years=e.years||{'red-sawmill':[1948,1949,1953,1958],'red-samotsvety-buildings':[1983,1986]}[e.id];
  if(years){
   const list=document.createElement('div');list.className='group';out.append(list);
   for(const y of years)btn(list,''+y,()=>e.siteFrom?goPlace(e,y):setYear(y),'choice'+(opts.year===y?' active':''));
  }
  if(bank)rightBankLinks(e);
  if((e.sketch||e.landmarkBoundary)&&!(e.siteFrom>opts.year)){
   let wide=false;
   const toggle=btn(out,'Показать район поиска',()=>{
    if(wide){goPlace(e,opts.year);return}
    jump(villageArea(e));wide=true;toggle.textContent='Вернуться к модели'
   },'action')
  }
  const other=group.routes.find(r=>r!==stop.route);
  btn(out,'Маршрут · '+other.title,()=>villageOverview(other),'action')
 }else btn(out,group.routes.map(r=>r.title).join(' и ')+' · все остановки',()=>villageOverview(group.routes.find(r=>r.sheet===e.sheet)||group.routes[0]),'archAccess');
 if(e.schoolLinks)add('<h3>История школы</h3>');
 for(const [title,id] of e.relatedPlaces||[]){
  const other=byId.get(id);
  if(!other||!bank&&stop&&villageGuide.stops.get(id)?.route===stop.route&&!e.schoolLinks?.some(([,key])=>key===id))continue;
  btn(out,title,()=>goPlace(other,other.siteFrom||other.year))
 }
}
function villageJournal(row){
 const ids=villageGuide.many.get(row.id);
 if(!ids)return false;
 const year=row.y||opts.year;
 pause();showPanel('story',(rightBank.many.has(row.id)?row.id==='konst-transfer-1985'?'Правый берег':'Константиновка':'Красное')+' · '+year);
 add('<div class="kicker">'+(row.sourceLabel||'Запись № '+row.id)+'</div><h3>Открыть на карте</h3>');
 if(row.id===1034)add('<small>Дома 1977 года по реестру. В газетной заметке адреса домов лесников не указаны. Совпадение не доказано.</small>');
 for(const id of ids){
  const e=byId.get(id);
  if(!e)continue;
  const stop=villageGuide.stops.get(id);
  const title=stop?(stop.route.title+' · '+stop.label):e.name;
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
 const plots=area===rightBank.K?[[0,1.5,26,27,1780],[-10,1,12,25,640]]:area===rightBank.P?[[-1,0,29,25,1570],[-5,7,23,11,410]]:[[20,25.9,14,12,510],[42.75,31,18,15,670],[9,6.6,7,5,84],[13,-2,7,6,95]];
 for(const [u,v,w,d,n] of plots){
  for(let i=0;i<n;i++){
   const x=u+(rand()-.5)*w,z=v+(rand()-.5)*d,h=.18+rand()*.31;
   if(!coastTest.isPointInPath(groundArea,x,z,'evenodd')||nearHome(x,z)||onRoad(x,z))continue;
   if(water.some(p=>coastTest.isPointInStroke(p,x,z)))continue;
   if(row.some(b=>dist(x-b.x,z-b.z)<.28))continue;
   row.push({x,z,h,k:rand()>.45?3:1,i:row.length+181,r:h,tree:true})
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
