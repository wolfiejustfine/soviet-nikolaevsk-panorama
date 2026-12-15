'use strict';
// A street-level tour stays on the Red sheet. Only cards that document a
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
 const swap=area!=='red';
 pause();stopRide();changeArea('red');selected=null;close();
 villageRoute=route;
 const [x,z]=route.center,small=W<=700,angle=route.id==='krasnoe'?13:5;
 const d=small?Math.max(14,11.4*H/W):Math.max(18,(compare?21:15)*H/(W-(compare?0:388)));
 const offset=compare?0:d*villageOffset();
 Object.assign(opts,{approx:true,buildings:true,labels:true});
 if(!contextChoice)opts.context=false;
 setYear(route.year,false);
 const zFocus=compare&&route.id==='samotsvety'?30.3:z;
 const target={x:x+offset*Math.cos(angle*rad),z:zFocus+offset*Math.sin(angle*rad),a:angle,p:56,d};
 if(compare){
  Object.assign(cam,target);startPair(route.id==='krasnoe'?1948:1983);
  return
 }
 jump(target,swap?1:650);
 showPanel('village','Красное и Самоцветы');
 const tabs=document.createElement('div');tabs.className='villageTabs';out.append(tabs);
 for(const other of krasnoe.routes){
  const button=btn(tabs,other.title,()=>villageOverview(other),'choice');
  button.setAttribute('aria-pressed',String(other===route))
 }
 add('<div class="kicker">'+route.subtitle+' · '+route.stops.length+' остановок</div>');
 btn(out,'Сравнить '+(route.id==='krasnoe'?'1948 и 1958':'1983 и 1986')+' годы',()=>villageOverview(route,true),'archAccess');
 add('<small>Годы указаны по источникам. Пунктиром отмечены примерные места построек.</small>');
 for(const [id,title,year] of route.stops){
  btn(out,title,()=>goPlace(byId.get(id),year),'row','<b>'+year+'</b><span>'+esc(title)+'</span>');
 }
 btn(out,'Весь Николаевский район',district,'action')
}
function villageNav(e){
 const stop=krasnoe.stops.get(e.id);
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
 if(e.sheet!=='red')return;
 const stop=krasnoe.stops.get(e.id);
 if(stop){
  const years={'red-sawmill':[1948,1949,1953,1958],'red-samotsvety-buildings':[1983,1986]}[e.id];
  if(years){
   const list=document.createElement('div');list.className='group';out.append(list);
   for(const y of years)btn(list,''+y,()=>setYear(y),'choice'+(opts.year===y?' active':''));
  }
  if(e.sketch||e.landmarkBoundary){
   let wide=false;
   const toggle=btn(out,'Показать район поиска',()=>{
    if(wide){goPlace(e,opts.year);return}
    jump(villageArea(e));wide=true;toggle.textContent='Вернуться к модели'
   },'action')
  }
  btn(out,stop.route.id==='krasnoe'?'К Самоцветам':'К лесозаводу',()=>villageOverview(krasnoe.routes[stop.route.id==='krasnoe'?1:0]),'action')
 }else btn(out,'Красное и Самоцветы · все остановки',()=>villageOverview(krasnoe.routes[0]),'archAccess');
 if(e.schoolLinks)add('<h3>История школы</h3>');
 for(const [title,id] of e.relatedPlaces||[]){
  const other=byId.get(id);
  if(!other||stop&&krasnoe.stops.get(id)?.route===stop.route&&!e.schoolLinks?.some(([,key])=>key===id))continue;
  btn(out,title,()=>goPlace(other,other.year))
 }
}
function villageJournal(row){
 const ids=krasnoe.many.get(row.id);
 if(!ids)return false;
 const year=row.y||opts.year;
 pause();showPanel('story','Красное · '+year);
 add('<div class="kicker">Запись № '+row.id+'</div><h3>Открыть на карте</h3>');
 for(const id of ids){
  const e=byId.get(id);
  if(!e)continue;
  const stop=krasnoe.stops.get(id);
  const title=stop?(stop.route.title+' · '+stop.label):e.name;
  btn(out,title,()=>goPlace(e,year))
 }
 add('<h3>Из летописи</h3><p>'+esc(row.text)+'</p>');
 link('Летопись · запись № '+row.id,yearURL(year,row.id));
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
 const cover=[...data.land,...data.streams].map((points,i)=>{const shape=new Path2D();path(shape,points,i===0);return shape});
 const water=cover.slice(1);
 const onRoad=(x,z)=>roads.some(({u,v,dx,dz,len,margin})=>{
  const t=clamp(((x-u)*dx+(z-v)*dz)/len,0,1);
  return dist(x-u-t*dx,z-v-t*dz)<margin
 });
 const nearHome=(x,z)=>buildings.some(b=>dist(b.x-x,b.z-z)<b.r*.53+.18);
 const row=[];
 for(const [u,v,w,d,n] of [[20,25.9,14,12,510],[42.75,31,18,15,670],[9,6.6,7,5,84],[13,-2,7,6,95]]){
  for(let i=0;i<n;i++){
   const x=u+(rand()-.5)*w,z=v+(rand()-.5)*d,h=.18+rand()*.31;
   if(!coastTest.isPointInPath(cover[0],x,z)||nearHome(x,z)||onRoad(x,z))continue;
   if(water.some(p=>coastTest.isPointInStroke(p,x,z)))continue;
   if(row.some(b=>dist(x-b.x,z-b.z)<.28))continue;
   row.push({x,z,h,k:rand()>.45?3:1,i:row.length+181,r:h,tree:true})
  }
 }
 green=green.filter(b=>!nearHome(b.x,b.z)&&!onRoad(b.x,b.z)).concat(row)
}
