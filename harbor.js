'use strict';
// Illustrative vessels, in local bow/starboard coordinates. No live positions.
function drawShip(ctx,kind,x,z,a,scale,t,moored=false){
 const cargo=kind==='cargo',tug=kind==='tug',foil=kind==='fast',steam=kind==='steam';
 const ca=Math.cos(a),sa=Math.sin(a),k=project(x,z)[2]*scale;
 const pt=(f,s,y=0)=>project(x+(f*ca-s*sa)*scale,z+(f*sa+s*ca)*scale,y*scale);
 const paint=(path,fill,edge)=>poly(path.map(p=>pt(...p)),fill,edge,.55,ctx);
 const stroke=(path,color,width=.012)=>line(path.map(p=>pt(...p)),color,Math.max(.5,k*width),ctx);
 const navy=night?'#10162a':'#263947',cream=night?'#8397ad':'#fff4d9',shadow=night?'#485a75':'#bdbda9',red=night?'#994338':'#b3442d',glass=twilight?'#ffcd79':'#20435a',gold=night?'#c08847':'#dc943e';
 const w=cargo?.195:tug?.235:foil?.128:.171,h=cargo?.16:foil?.093:.108;
 const hull=[[-.9,-w*.76],[-.81,-w],[.49,-w],[.75,-w*.7],[1,0],[.75,w*.7],[.49,w],[-.81,w],[-.9,w*.76]];
 const prism=(p,b,y,wall,cap,shade=wall)=>{
  const top=p.map(([f,s])=>pt(f,s,y)),bottom=p.map(([f,s])=>pt(f,s,b));
  for(let i=0;i<p.length;i++){
   const j=(i+1)%p.length,[u,v]=top[i],[r,q]=top[j],[m,n]=bottom[i];
   if((r-u)*(n-v)-(q-v)*(m-u)<0)poly([bottom[i],bottom[j],top[j],top[i]],p[j][1]>p[i][1]?shade:wall,null,0,ctx)
  }
  poly(top,cap,navy,.4,ctx)
 };
 paint(hull.map(([u,v])=>[u-.054,v*1.23+.03]),'#061b2b66');
 if(opts.water&&!moored){
  const reach=foil?5:2.6;
  for(const sign of [-1,1])for(let i=0;i<5;i++){
   const wave=.03*Math.sin(4*t+i);
   stroke([[.82,.06*sign],[.38,(w+.02)*sign],[-.9,(w+.048+i*.028)*sign],[-reach+i*.23,(w+.25+i*.08+wave)*sign]],'#e4fff951',.013);
  }
  for(let i=0;i<14;i++){
   const q=(i/14+t*.62)%1,b=.12*Math.sin(i*31.15);
   stroke([[-.87-reach*.45*q,b],[-1.02-reach*.45*q,b+q*.07]],'rgba(246,255,255,'+.52*(1-q)+')',.037)
  }
 }
 prism(hull,0,.033,red,navy);
 prism(hull,.033,h,foil?cream:navy,cargo?'#9e7b5b':tug?gold:cream);
 const deck=(f,l,half,b,y)=>{
  const p=box(f,0,l,2*half);
  prism(p,b,y,shadow,cream,cream);
  if(k<11)return;
  const n=Math.max(2,Math.round(l/.089)),step=l/n;
  for(const sign of [-1,1]){
   const s=sign*half;
   if((-B*(-sa)+A*ca)*sign<0)continue;
   for(let j=0;j<n;j++){
    const u=f-l/2+(j+.16)*step;
    paint([[u,s,b+.28*(y-b)],[u+step*.67,s,b+.28*(y-b)],[u+step*.67,s,y-.17*(y-b)],[u,s,y-.17*(y-b)]],glass)
   }
  }
  const front=f+Math.sign(-B*ca+A*sa)*l/2;
  stroke([[front,-half*.79,y-.4*(y-b)],[front,half*.79,y-.4*(y-b)]],glass,(y-b)*.37);
 };
 const mast=(f,b,y,color)=>{
  stroke([[f,0,b],[f,0,y]],color,.016);
  stroke([[f,-.076,y-.045],[f,.076,y-.045]],color,.011);
  if(twilight){const [u,v]=pt(f,0,y);glow(ctx,u,v,6,'#ffb65b');ellipse(ctx,u,v,1.2,1.2,'#fff2b3')}
 };
 const stack=(f,y,size)=>{
  const p=box(f,0,.094,.084);
  prism(p,y,y+size,red,red);
  prism(p,y+size*.81,y+size,navy,navy)
 };
 if(cargo){
  for(const f of [-.22,.13,.48])prism(box(f,0,.299,.258),h,h+.036,navy,night?'#35394a':'#746454');
  deck(-.595,.39,.151,h,.275);deck(-.54,.211,.162,.275,.365);stack(-.732,.275,.169);
  for(const f of [-.39,.31]){
   mast(f,h,.57,gold);
   for(const s of [-1,1]){
    stroke([[f,0,.207],[f+.268*s,0,.388]],gold,.021);
    stroke([[f,0,.545],[f+.268*s,0,.388],[f+.268*s,0,.27]],navy,.005);
   }
  }
 }else if(foil){
  deck(-.053,1.32,.109,h,.202);deck(.385,.27,.078,.202,.275);
  stroke([[-.56,0,.213],[.096,0,.213]],'#3589a2',.045);mast(.21,.207,.335,navy)
 }else{
  const roof=tug?.27:.235;
  deck(tug?-.04:-.089,tug?.82:1.215,w*.8,h,roof);
  deck(tug?.145:.245,steam?.47:.335,w*.72,roof,roof+.119);
  stack(-.34,roof,steam?.252:.175);mast(.31,roof+.12,steam?.68:.534,navy);
  if(steam)mast(-.64,roof,.6,navy);
  if(k>20)for(const s of [-1,1])stroke([[-.78,s*w*.88,h+.023],[.45,s*w*.88,h+.023],[.8,s*w*.53,h+.043]],cream,.012);
 }
 if(k>14){
  const f=cargo?-.53:foil?.39:.24;
  if(twilight){const [u,v]=pt(f,0,.31);glow(ctx,u,v,k*.18,'#ffca6966')}
  if(!foil){
   const b=.31,y=cargo?.57:steam?.68:.534;
   paint([[b,0,y-.06],[b,0,y],[b-.135,.03,y-.032],[b-.135,.03,y-.087]],red)
  }
 }
}
// The quayside is illustrative scenery, excluded from historical comparison.
function quayside(){
 if(area!=='city'||opts.year<1923||!opts.buildings||!opts.context||!visible(-38,32,5))return;
 const edge=night?'#19202d':'#4a4541',planks=night?'#505366':'#ad9374';
 const pt=(x,z,h=0)=>project(x,z-(x+37.5)*.065,h);
 const deck=(l,r,b,f)=>{
  poly([pt(l,b,.09),pt(r,b,.09),pt(r,f,.09),pt(l,f,.09)],planks,edge);
  for(let i=l+.06;i<r;i+=.115)line([pt(i,b,.092),pt(i,f,.092)],'#39281b47',.55);
  line([pt(l,f,.03),pt(r,f,.03)],edge,Math.max(.7,px*.07));
  for(let i=l+.15;i<r;i+=.37){
   line([pt(i,f,0),pt(i,f,.134)],edge,Math.max(1,px*.058));
   const [u,v,k]=pt(i,f,.134);ellipse(c,u,v,k*.031,k*.018,planks);
  }
 };
 deck(-38.6,-37.72,31.28,32.04);deck(-40.25,-34.68,32,33.08);
 for(const x of [-39.4,-37.4,-35.4]){
  const [u,v,k]=pt(x,32.08,.72);
  line([pt(x,32.08,.09),pt(x,32.08,.72)],edge,Math.max(1,k*.021));
  if(twilight)glow(c,u,v,k*.35,'#ffc47d99');
  ellipse(c,u,v,k*.047,k*.027,twilight?'#fff5b4':'#e5e0d9')
 }
 for(const x of [-39.6,-35.7])line([pt(x,33.07,.126),pt(x+.42,33.58,.29)],edge,Math.max(.65,px*.012));
}
function harborDetails(){
 if(area!=='city'||opts.year<1923||!opts.buildings||!opts.context)return;
 for(const [kind,x,z,a,size] of [['cargo',-37.34,33.96,-.065,2.52],['tug',-33.12,35.8,-2.36,.98],['tug',-20.98,43.56,1.45,.99],['om',-22,38.52,.42,1.27],['cargo',-46.95,35.86,3.04,1.96]]){
  if(!visible(x,z,2*size))continue;
  drawShip(c,kind,x,z,a,size,0,true);
  const [u,v,k]=project(x,z,.13*size);
  hit.push({x:u,y:v,w:Math.max(14,k*size*1.28),e:portEventForYear(opts.year)})
 }
}
const portPhotos=[
 ['port-1975.jpg','Акватория порта','Фото А. Хейфеца. Открытку выпустило издательство «Планета» в 1975 году. Год съёмки неизвестен.'],
 ['port-1960s.jpg','Панорама берега','На переднем плане видны пассажирские суда. В имени файла указаны 1960-е годы. Датировка требует проверки.'],
 ['port-coal.jpg','Угольный причал','За судами видны краны и навалы угля. Точное место причала и дата съёмки неизвестны.']
];
function portGallery(){
 add('<h3>Гавань на снимках</h3><button id="enlarge" aria-label="Увеличить фотографию"><img id="photo"></button><div id="strips"></div><small id="caption"></small>');
 const show=i=>{
  const [path,title,note]=portPhotos[i];
  $('photo').src=path;$('photo').alt=title;$('caption').textContent=title+'. '+note;
  for(const el of $('strips').children)el.setAttribute('aria-pressed',String(+el.dataset.index===i));
  $('enlarge').onclick=()=>{
   $('plate').src=path;$('plate').alt=title;$('legend').textContent=$('caption').textContent;$('album').showModal()
  }
 };
 portPhotos.forEach(([path,title],i)=>{
  const el=btn($('strips'),title,()=>show(i),'thumbnail','<img src="'+path+'" alt="'+title+'">');
  el.dataset.index=i;el.title=title
 });
 show(0);
 add('<h3>Порт в летописи</h3>');
 group(portEvents.map(e=>e.year),portEvents.findIndex(e=>e.year===opts.year),i=>goPlace(portEvents[i],portEvents[i].year));
 btn(out,'К причалам',harborView,'action');
 add('<small>Суда у причалов показаны условно, вместе с фоновой застройкой. Их расстановка не привязана к году снимка.</small>')
}
function harborView(){
 endPair();pause();stopRide();close();deselect();changeArea('city');
 if(opts.year<1923)setYear(1984);
 opts.context=true;opts.buildings=true;refresh();jump({x:-37.2,z:34.65,d:W<700?21:22,p:30,a:23},860)
}

// Both sides share a camera and the same modern shoreline. The divider only
// changes the clip, never triggers a new map render.
let pairYear=0,split=50,leftHits=[];
const before=$('before'),barrier=$('divider');
function splitAt(n){
 split=clamp(Math.round(n),5,95);
 document.body.style.setProperty('--split',split+'%');
 barrier.setAttribute('aria-valuenow',split);saveSoon()
}
function startPair(year=opts.year>1941?1941:1984,at=50){
 if(area==='district'){changeArea('city');Object.assign(cam,home)}
 pause();stopRide();close();deselect();move=null;
 pairYear=clamp(Math.round(+year),1918,1991);
 $('toast').hidden=true;$('baseline').value=pairYear;opts.buildings=true;
 $('comparison').hidden=before.hidden=false;document.body.classList.add('comparing');
 splitAt(at);refresh()
}
function endPair(){
 if(!pairYear)return;
 pairYear=0;leftHits=[];$('comparison').hidden=before.hidden=true;document.body.classList.remove('comparing');
 before.width=before.height=1;refresh();saveSoon()
}
function drawPair(low){
 const {year,context,labels,mark,plan}=opts;
 const count=()=>hit.filter(s=>s.b?.e).length;
 if(before.width!==view.width||before.height!==view.height){before.width=view.width;before.height=view.height}
 Object.assign(opts,{year:pairYear,context:false,labels:false,mark:false,plan:false});
 try{
  render(low);leftHits=hit;
  const left=count();
  before.getContext('2d',{alpha:false}).drawImage(view,0,0);
  opts.year=year;render(low);
  $('total').textContent='В кадре по годам · '+left+' / '+count();
  $('later').value=year;
  g.clearRect(0,0,W,H);rides=[]
 }finally{Object.assign(opts,{year,context,labels,mark,plan})}
}
for(const id of ['baseline','later']){
 for(let y=1918;y<=1991;y++)$(id).append(new Option(y,y));
}
$('baseline').onchange=e=>{pairYear=+e.target.value;dirty=true;saveSoon()};
$('later').onchange=e=>setYear(+e.target.value);
$('endPair').onclick=endPair;
$('swapYears').onclick=()=>{const year=opts.year;setYear(pairYear);pairYear=year;$('baseline').value=year};
barrier.onpointerdown=e=>{barrier.setPointerCapture(e.pointerId);e.preventDefault()};
barrier.onpointermove=e=>{if(barrier.hasPointerCapture(e.pointerId))splitAt(e.clientX/W*100)};
barrier.onkeydown=e=>{
 const step=e.shiftKey?10:2;
 const value={ArrowLeft:split-step,ArrowRight:split+step,Home:5,End:95}[e.key];
 if(value!=null){e.preventDefault();e.stopPropagation();splitAt(value)}
};
$('dismiss').onclick=()=>$('album').close();
$('album').onclick=e=>{if(e.target===$('album'))$('album').close()};
