'use strict';
function createCatalogue(){
 const dialog=$('catalog'),filter=$('catalogFilter'),query=$('catalogQuery'),list=$('catalogRows');
 const fresh=new Set(batch.entries.map(e=>e.id));
 const normalize=s=>s.toLocaleLowerCase('ru').replaceAll('ё','е');
 const records=Object.entries(chronicle.years).flatMap(([date,rows])=>rows.map(row=>{
  const places=placesForRecord(row),note=noteForRecord(row);
  const added=places.filter(p=>fresh.has(p.id));
  const terms=[date,row.text,note,...places.flatMap(p=>[p.name,p.mapLabel||'',p.note||''])];
  const health=/больниц|амбулатор|медпункт|поликлиник|диспансер|роддом|родильн\s*\S*\s+дом|фельдшер[а-я -]+пункт|водогрязелечебниц|санэпидстанц|станци[а-я]+\s+переливания крови|скор[а-я]+\s+помощ/.test(normalize([row.name,row.text,...places.map(p=>p.name)].join(' ')));
  return {date:Number(date),row,places,added,note,health,index:normalize(terms.join(' '))};
 }));
 for(const place of undatedRings){
  records.push({
   date:null,row:{id:place.id,yearLabel:place.dateLabel||'Без даты',text:place.note,url:place.sourceURL,sourceLabel:place.sourceLabel},
   places:[place],added:[],note:'',health:false,index:normalize(place.name+' '+place.note)
  });
 }
 const housing = housingRecords.map(({date,row})=>({date,row,places:placesForRecord(row),added:[],note:'',index:normalize(date+' '+row.text)}));
 const unplaced=(housingRegistry.unplaced||[]).map(({year,name,note,url,evidence,related,yearLabel})=>({
  date:year, places:[], added:[], note:'', index:normalize([year,name,note].join(' ')),
  row:{name,text:note,url,evidence,related,yearLabel,sourceLabel:'Паспорт дома',lastReview:true}
 }));
 const allHousing=[...housing,...unplaced].sort((a,b)=>a.date-b.date || a.index.localeCompare(b.index,'ru',{numeric:true}));
 let visible=[],shown=0;
 function append(){
  const fragment=document.createDocumentFragment();
  for(const item of visible.slice(shown,shown+30)){
   const {row,date,note,places,added}=item;
   const box=document.createElement('article'),heading=document.createElement('h3');
   const shownPlaces=filter.value==='new'?added:places;
   heading.textContent=[row.yearLabel || date,...(row.name?[row.name]:shownPlaces.map(p=>p.name))].join(' · ');
   const body=document.createElement('p');body.textContent=row.text;
   box.append(heading,body);
   for(const place of shownPlaces){
    const button=document.createElement('button');button.textContent='На карте · '+place.name;
    button.onclick=()=>{dialog.close();visitRecord(place,row,date)};
    box.append(button);
   }
   if(row.related && byId.has(row.related.id)){
    const button=document.createElement('button');
    button.textContent=row.related.label;
    button.onclick=()=>{
     dialog.close();
     history.replaceState(null,'','#'+row.related.id);
     fromHash();
     show();
    };
    box.append(button);
   }
   appendSchoolPhotos(box,row);
   if(note){const p=document.createElement('p');p.className='precision';p.textContent=note;box.append(p)}
   const sources=row.evidence || [[row.sourceLabel||'Оригинал записи',row.url||yearURL(date,row.id)]];
   const links=document.createElement('div');links.className='catalog-sources';
   for(const [label,url] of sources){
    const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener';
    links.append(a);
   }
   box.append(links);fragment.append(box);
  }
  list.append(fragment);shown=Math.min(shown+30,visible.length);
  $('catalogMore').hidden=shown>=visible.length;
 }
 function render(){
  const terms=normalize(query.value.trim()).split(/\s+/).filter(Boolean);
  const isHousing=['housing','housing-update','housing-248','housing-unplaced'].includes(filter.value);
  $('reviewDownload').hidden=!isHousing || filter.value==='housing-unplaced';
  const latest = filter.value === 'housing-248';
  $('reviewDownload').href = latest ? 'housing-review-248.csv' : 'housing-review.csv';
  $('reviewDownload').textContent = 'Скачать результаты сверки ' + (latest ? 248 : 298) + ' адресов (CSV)';
  const pool=filter.value==='housing-unplaced'?unplaced:latest?allHousing.filter(r=>r.row.lastReview):filter.value==='housing-update'?housing.filter(r=>r.row.reviewed):isHousing?allHousing:records;
  visible=pool.filter(r=>terms.every(t=>r.index.includes(t))&&(
   isHousing||filter.value==='all'||filter.value==='health'&&r.health||filter.value==='mapped'&&r.places.length||filter.value==='new'&&r.added.length||filter.value==='review'&&r.note));
  const count=new Set(visible.flatMap(r=>(filter.value==='new'?r.added:r.places).map(p=>p.id))).size;
  $('catalogCount').textContent=isHousing?'Записей: '+visible.length+' из '+pool.length+' · На карте: '+count:'Записей: '+visible.length+' из '+records.length+(count?' · Отметок на карте: '+count:'');
  list.replaceChildren();shown=0;append();
 }
 filter.onchange=render;query.oninput=render;$('catalogMore').onclick=append;
 dialog.addEventListener('close',()=>{if(['#catalog','#new-places','#health','#housing','#housing-update','#housing-248','#housing-unplaced'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)});
 return {open(mode){stop();filter.value=mode;query.value='';render();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;}};
}
