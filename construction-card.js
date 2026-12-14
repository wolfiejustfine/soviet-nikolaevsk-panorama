'use strict';
// The atlas also dates moves, leases and reorganizations. Only construction
// and commissioning records belong in the year notifications.
function createConstructionNotice(places,housingRecords,visit){
 const byYear=new Map();
 function add(date,place){
  if(!place)return;
  if(!byYear.has(date))byYear.set(date,new Set());
  byYear.get(date).add(place);
 }
 for(const place of places){
  if(place.constructionEvent)add(place.year,place);
 }
 for(const {date,row} of housingRecords){
  for(const id of row.placeLinks||[])add(date,byId.get(id));
 }
 const card=$('constructionCard'),replay=$('replayConstruction');
 let entries=[],index=0,date,cityOnly,timeout;
 function dismiss(){
  clearTimeout(timeout);
  card.hidden=true;
 }
 function arm(){
  clearTimeout(timeout);
  if(!card.hidden&&!card.matches(':hover, :focus-within'))timeout=setTimeout(dismiss,9000);
 }
 function display(){
  const place=entries[index];
  if(!place)return;
  const [town,address]=place.registryAddress?.split(' · ')||[];
  const sheetName=survey.sheets[place.sheet]?.name||'Николаевск-на-Амуре';
  const locality=town||sheetName;
  const prefix=locality.replace(/^(Посёлок|Село|Город) /i,'')+' · ';
  let title=place.name;
  if(title===place.registryAddress)title='Жилой дом · '+address;
  else if(title.startsWith(prefix))title=title.slice(prefix.length);
  $('constructionYear').textContent=date;
  $('constructionYear').dateTime=String(date);
  $('constructionTitle').textContent=title;
  $('constructionLocality').textContent=address&&!title.includes(address)?locality+' · '+address:locality;
  $('noticePager').hidden=entries.length<2;
  $('noticeCount').textContent=(index+1)+' / '+entries.length;
  card.hidden=false;
  arm();
 }
 function step(delta){stop(true);index=(index+delta+entries.length)%entries.length;display()}
 $('noticePrev').onclick=()=>step(-1);
 $('noticeNext').onclick=()=>step(1);
 $('noticeClose').onclick=()=>{dismiss();replay.focus({preventScroll:true})};
 $('noticeVisit').onclick=()=>{const place=entries[index];dismiss();visit(place);replay.focus({preventScroll:true})};
 replay.onclick=()=>{stop(true);display();$('noticeVisit').focus({preventScroll:true})};
 card.onpointerenter=card.onfocusin=()=>clearTimeout(timeout);
 card.onpointerleave=arm;
 card.onfocusout=()=>queueMicrotask(arm);
 return {update(nextDate,onlyCity){
  if(date===nextDate && cityOnly===onlyCity)return;
  dismiss();
  date=nextDate;cityOnly=onlyCity;index=0;
  entries=Array.from(byYear.get(date)||[]).filter(place=>!cityOnly||!place.sheet);
  replay.hidden=!entries.length;
  replay.textContent='Стройки года · '+entries.length;
  if(entries.length)timeout=setTimeout(display,180);
 }};
}
