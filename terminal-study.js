'use strict';
// Direct photo observations and the matching camera targets in local metres.
// null dates are deliberate. Only the two dated views may choose a map year.
// focus = local (x, y, z) and the approximate span of the photographic frame.
const terminalViews=[
 {id:'front',name:'Николаевск',date:'1952',yaw:-41,pitch:3,focus:[4.2,5.1,8.52,23.9],
  note:'Год указан в названии файла. Три круглых светильника выделяют фронтон. Под вывеской выступает остеклённая часть второго этажа.',
  captions:[
   'На вершине фронтона стоит один круглый светильник. Ещё два видны ниже, по краям скатов. Крепления на модели условные.',
   'Надпись «Николаевск» помещена над остеклением и выше перил. Сравните с кадром, где у входа стоит автобус.',
   'Справа между двумя крыльцами виден стенд с двумя светлыми полями. Разобрать текст на снимке не удалось.'],
  details:[
   ['Светильники',.314,.111,4.2,0,9.78,8.52,5],
   ['Вывеска',.338,.256,4.1,0,8.47,8.49,4.5],
   ['Стенд',.712,.710,3.8,10.8,1.88,10.0,4.55]]},
 {id:'square',name:'Крыльцо',date:'Без даты',yaw:0,pitch:3,focus:[4.7,3.8,8.1,24],
  note:'На правом крыле различимы треугольное окно в кровле и отдельное крыльцо. Сходство с кадром 1952 года помогает восстановить детали, но не датирует снимок.',
  captions:[
   'По обеим сторонам остеклённого выступа видны перила балкона. Под балконом расположен главный вход.',
   'На скате над правым крылом видно небольшое треугольное окно. Форма переплёта на модели условная.',
   'У бокового входа собственный навес с треугольным фронтоном. Правая часть крыльца обрезана краем фотографии.'],
  details:[
   ['Балкон',.311,.36,2.4,0,5.61,8.9,2.9],
   ['Окно на крыше',.736,.314,4.1,11,6.27,4.41,6],
   ['Крыльцо',.893,.514,2.7,17.42,3.4,7.88,3.5]]},
 {id:'bus',name:'Автобус',date:'Без даты',yaw:0,pitch:4,focus:[-1,.55,9.1,42],
  note:'Вывеска на балконе и три раздельных проёма отличаются от вида с надписью «Николаевск». Это может быть другой фасад. Тип автобуса и год съёмки не установлены.',
  captions:[
   'Надпись «Аэропорт» закреплена на перилах. На снимке 1952 года вывеска с названием города висит выше, под фронтоном.',
   'Над вывеской видны три раздельных проёма. На снимке 1952 года вместо них выступает остеклённая часть фасада. Это могут быть виды с разных сторон.',
   'Автобус стоит справа от входа. На модели условно показаны его форма и окраска. Для привязки снимка к году данных недостаточно.'],
  details:[
   ['Перила',.528,.299,3.4,0,5.14,9.81,3.5],
   ['Три проёма',.525,.246,3.7,0,6.81,6.83,3.6],
   ['Автобус',.744,.43,3.2,9.86,1.54,12.42,3.3]]},
 {id:'wide',name:'Два этажа',date:'Без точной даты',yaw:0,pitch:3,focus:[2,4.7,7.2,24.5],
  note:'В подписи к общему виду указан широкий период. Совпадают надпись над козырьком, окно и треугольный знак на июльском кадре. Длину здания по фотографии измерить нельзя.',
  captions:[
   'На крыше читается «Аэропорт». За буквами видны небольшое окно с фронтоном и две тонкие стойки. На снимке июля 1991 года этой части здания не видно.',
   'Над козырьком пассажирам желают счастливого пути. Конец фразы виден и на фотографии июля 1991 года.',
   'Треугольный знак справа от входа помогает сопоставить этот снимок с июльским. По фотографии нельзя уверенно определить символ на знаке.'],
  details:[
   ['Крыша',.415,.203,2.4,0,10.1,6.64,2.4],
   ['Надпись',.509,.483,1.72,2.91,4.64,7.21,2.34],
   ['Знак справа',.733,.675,3.3,8.42,2.14,10.52,4.5]]},
 {id:'july',name:'Вход',date:'Июль 1991',yaw:0,pitch:3,focus:[2.64,2.06,8.23,12.85],
  note:'Июль 1991 года указан в названии файла. Снимок подтверждает облик входа. Верхний этаж и кровля модели восстановлены по общему виду без точной даты.',
  captions:[
   'В июле 1991 года над дверями виден плоский козырёк. На правой стороне крыльца видно ограждение с перекрещенными планками.',
   'Ко входу ведёт широкая лестница. Часть ступеней закрыта людьми, высота и число ступеней в модели приблизительны.',
   'Между дверями и знаком видно окно со светлой рамой. Те же ориентиры читаются на общем виде двухэтажного фасада.'],
  details:[
   ['Козырёк',.344,.182,1.58,0,3.79,9.16,3.32],
   ['Ступени',.338,.701,1.69,0,.52,9.67,3.44],
   ['Окно и знак',.8,.414,2.2,7.22,2.42,8.36,5.3]]}
];
function photoModel(i){
 return makeMiniature(i===2?'terminal-bus':i===1?'terminal-square':'terminal')
}
function photoSurfaces(i){
 const m=photoModel(i);
 return i===1||i===2?m.surfaces:yardFaces(m.surfaces,i>2?1991:1952)
}
function buildTerminal(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,gable,ivory,stone,trim,grey,dark,wood}){
 if(!['terminal','terminal-bus','terminal-square','canteen'].includes(key))return;
 const {spar,mark}=aviationDetails(polygon,plane);
 const spruce='#376765',teal='#4b7976',slate='#505f69',pine='#b38760',cream='#f2e4c6',steel='#76838a',glass='#354554',wine='#914334',ink='#303940';
 function disk(x,y,z,r,col,detail=1,sides=16){
  for(let i=0;i<sides;i++){
   const pt=a=>[x+r*Math.cos(a*2*PI/sides),y+r*Math.sin(a*2*PI/sides),z];
   polygon([[x,y,z],pt(i),pt(i+1)],col,1,detail)
  }
 }
 if(key==='canteen'){
  // Cutaway interpretation only. Dimensions, table arrangement and finishes
  // are not recorded in the chronicle. Seat identifiers are for count checks.
  const oak='#865336',cloth='#f9eacf',sea='#4c8982',buff='#e1b46f';
  wall(0,0,15.2,10.2,0,.28,oak);
  for(let i=0;i<24;i++)for(let j=0;j<16;j++){
   const x=(i-11.5)*.62,z=(j-7.5)*.62;
   polygon([[x-.31,.284,z-.31],[x+.31,.284,z-.31],[x+.31,.284,z+.31],[x-.31,.284,z+.31]],(i+j)%2?'#c29871':'#e0c29f',1,1)
  }
  wall(0,-5,15.15,.22,.28,3.94,cream);
  wall(0,-4.87,15,.07,.29,1.58,sea);
  strip(0,-4.83,15,.08,1.57,.09,oak);
  strip(0,-4.96,15.18,.34,3.91,.1,oak);
  for(const s of [-1,1]){
   wall(s*7.48,0,.2,9.94,.28,1.21,sea);
   strip(s*7.48,0,.31,10,1.21,.09,oak);
   wall(s*4.3,4.99,6.42,.19,.28,.63,sea);
   strip(s*4.3,4.99,6.44,.2,.63,.1,oak);
   for(const x of [3.65,6.06])windowAt(x*s,-4.86,1.55,1.68,1.99,0,ivory);
   strip(s*2.7,-3.47,.14,.14,.28,2.36,oak);
  }
  wall(0,-3.46,5.66,1.08,.29,1.29,teal);
  strip(0,-3.46,5.88,1.22,1.29,.12,buff,0);
  strip(0,-3.46,5.86,.89,2.61,.12,oak,0);
  for(let i=-1;i<=1;i++)strip(i*1.67,-3.39,1.3,.59,1.41,.11,ivory);
  strip(0,-4.79,4.52,.1,2.92,.76,spruce);
  mark('СТОЛОВАЯ',-4.72,3.12,3.84,.4,cream);
  for(const s of [-1,1]){
   strip(s*2.77,-4.77,.67,.085,2.34,.86,oak);
   for(let j=0;j<4;j++)plane(s*2.77,-4.71,.51,2.49+.15*j,.056,0,cream,2)
  }
  let seat=0;
  for(let row=0;row<2;row++)for(let j=-2;j<=2;j++){
   const x=j*2.83,z=-.76+row*3.59;
   wall(x,z,1.69,1.08,.94,1.08,cloth);
   strip(x,z,.35,1.1,1.081,.018,wine);
   strip(x,z,.15,.15,1.099,.19,teal);
   for(const a of [-1,1])for(const s of [-1,1]){
    strip(x+a*.69,z+s*.39,.094,.094,.29,.69,oak,1);
    const u=x+a*.48,v=z+s*.97;
    strip(u,z+s*.303,.29,.25,1.081,.036,ivory,2);
    strip(u+.2,z+s*.263,.091,.092,1.081,.14,teal,2);
    const start=surfaces.length;
    wall(u,v,.47,.47,.71,.79,oak);
    strip(u,v+s*.206,.48,.07,.79,.43,sea,0);
    for(const k of [-1,1])strip(u+k*.171,v,.067,.37,.29,.43,oak);
    seat++;
    for(let n=start;n<surfaces.length;n++)surfaces[n].seat=seat
   }
  }
  return
 }
 const bus=key==='terminal-bus',square=key==='terminal-square';
 const start=surfaces.length;
 function dormer(x,z,y,w){
  const L=[x-w/2,y,z],R=[x+w/2,y,z],T=[x,y+1.33,z];
  polygon([L,R,T],cream);
  polygon([[x-w*.36,y+.1,z+.02],[x+w*.36,y+.1,z+.02],[x,y+1.1,z+.02]],glass);
  spar(L,T,.12,cream);spar(T,R,.12,cream);
  spar([x,y,z+.04],[x,y+1.12,z+.04],.077,cream);
  spar([x-.47,y+.52,z+.05],[x+.47,y+.52,z+.05],.066,cream);
  for(const s of [-1,1])polygon([[x+s*w/2,y,z],T,[x,y+1.33,z-2.6],[x+s*w/2,y,z-2.6]],steel,s<0?1.12:.9)
 }
 function steps(x,z,w,h){
  for(let i=0;i<6;i++)wall(x,z+.20+(6-i)*.15,w+.18*(6-i),.65+(6-i)*.3,0,h*(i+1)/6,i%2?stone:'#c5b194',1)
 }
 function roofSeams(x,z,w,y,h,d,col){
  for(let i=-w/2+.5;i<w/2;i+=.83)spar([x+i,y+.033,z],[x+i,y+h+.035,z-d],.042,col,2)
 }
 for(const s of [-1,1]){
  const x=s*13.85,top=body(x,0,15.2,11.8,1,pine,6,{logs:true,step:4.15,base:.84,win:1.55,wh:2.33,skip:i=>!bus&&(s<0?i<2:i>3)});
  roof(x,0,16.3,12.95,top,2.52,steel,.10);
  roofSeams(x,6.48,12.92,top,2.52,6.48,slate);
  dormer(s*11,4.44,5.81,2.12);
  if(bus)continue;
  const cx=s*18.06;
  porch(cx,5.94,4.41,.84,false);
  for(const a of [-1,1])strip(cx+a*1.99,8.05,.43,.43,.65,3.98,cream);
  strip(cx,7.04,5.21,3.04,4.34,.34,trim);
  gable(cx,8.58,5.34,4.67,1.48,pine);
  for(const a of [-1,1])polygon([[cx+a*2.94,4.65,8.66],[cx,6.24,8.66],[cx,6.24,4.13],[cx+a*2.94,4.65,4.13]],slate,a<0?1.1:.88);
  wall(s*10.4,7.47,10.24,2.89,0,.84,wood);
  strip(s*10.4,8.88,10.42,.11,1.77,.12,teal);
  for(let j=0;j<=29;j++)strip(s*(5.32+.35*j),8.88,.079,.095,.84,.95,teal,2)
 }
 const h=body(0,0,13.4,13.5,2,'#ac7a50',3,{base:.84,step:3.98,win:1.58,wh:2.24,logs:true,skip:()=>true});
 roof(0,0,14.54,14.35,h,2.49,slate,.37);
 strip(0,0,13.65,13.76,4.39,.31,cream);
 steps(0,7.87,9.89,.84);
 wall(0,7.27,3.36,.98,.84,3.31,dark);
 for(const s of [-1,1]){
  strip(.84*s,7.8,1.48,.085,1.64,1.42,glass);
  strip(.84*s,7.89,1.48,.08,2.32,.08,trim);
  for(const i of [1.73,4.86]){
   strip(i*s,9.43,.34,.34,.52,4.02,cream);strip(i*s,9.43,.55,.55,.17,1.18,stone)
  }
  windowAt(3.43*s,6.8,1.59,1.65,2.21);windowAt(3.43*s,6.8,5.22,1.72,2.04)
 }
 railing(0,8.2,10.45,3.26,4.42);
 const gZ=bus?7.34:8.51;
 if(!bus){
  wall(0,7.39,4.7,1.55,4.72,9.43,pine);
  for(const s of [-1,1])windowAt(s*2.35,7.43,5.23,1.04,2.13,s*PI/2,cream);
  for(const i of [-1,0,1])windowAt(i*1.28,8.17,5.13,1.08,2.46,0,cream);
  strip(0,8.24,5.26,.2,7.92,1.06,slate,0);
  mark('НИКОЛАЕВСК',8.37,8.12,4.93,.7,ivory);
 }else{
  windowAt(0,6.79,4.82,1.42,2.41);
  strip(0,9.93,5.84,.18,4.41,1.18,slate,0);
  mark('АЭРОПОРТ',10.05,4.67,5.26,.64,ivory)
 }
 gable(0,gZ,5.31,9.24,1.4,pine);
 for(const s of [-1,1]){
  polygon([[2.93*s,9.25,gZ+.08],[0,10.74,gZ+.08],[0,10.74,4.88],[2.93*s,9.25,4.88]],slate);
  spar([s*2.86,9.22,gZ+.09],[0,10.74,gZ+.09],.21,cream)
 }
 if(!bus&&!square){
  for(const i of [-1,0,1]){
   const y=11.11-Math.abs(i)*.78;
   strip(i*1.51,gZ,.11,.11,y-.55,.51,dark);
   disk(i*1.51,y,gZ+.14,.415,dark);disk(i*1.51,y,gZ+.17,.336,'#e1d5ae')
  }
  for(const x of [9.47,12.16])strip(x,10,.093,.094,0,2.52,slate);
  strip(10.815,10,3.25,.25,1.18,1.44,wood);
  for(const s of [-1,1])plane(10.815+s*.775,10.15,1.44,1.29,1.22,0,cream);
  roof(10.81,10,3.46,.65,2.61,.33,teal,.5)
 }
 if(bus){
  // Separate, undated plate. This bus never appears on the 1952 map.
  const x=9.85,z=11.54;
  wall(x,z,10.82,2.36,.5,1.44,ivory);
  strip(x,z,10.79,2.32,1.44,1.12,glass,0);
  strip(x,z,10.82,2.38,1.33,.16,teal,1);
  strip(x,z,10.79,2.4,2.55,.18,cream,0);
  strip(x,z,10.26,2.1,2.71,.24,ivory,0);
  for(let j=-4;j<=4;j++)strip(x+j*1.29,z,.111,2.38,1.41,1.16,ivory);
  for(const s of [-1,1])for(const k of [-1,1]){
   const q=x+s*3;
   disk(q,.596,z+1.2*k,.596,ink);disk(q,.596,z+1.215*k,.327,steel);disk(q,.596,z+1.24*k,.19,trim)
  }
 }
 if(bus||square)return;
 const second=surfaces.length;
 const h2=body(0,0,43.2,13.4,2,'#d7c6a5',15,{base:.85,step:4.19,wh:2.1,win:1.8,skip:(i,j)=>j===0&&i>5&&i<9});
 for(let x=-21.45;x<21.5;x+=.29)plane(x,6.707,.023,.88,8.1,0,'#a49477',2);
 roof(0,0,44.22,14.46,h2,2.78,steel,.06);
 roofSeams(0,7.23,38,h2,2.78,7.23,slate);
 wall(0,3.89,2.52,1.98,10.02,11.57,pine);
 windowAt(0,4.91,10.13,1.74,1.19);
 gable(0,5.21,2.7,11.53,.61,wood);
 for(const s of [-1,1])strip(s*1.2,4.14,.06,.06,10.22,3.59,dark,2);
 steps(0,7.68,9.12,.85);
 wall(0,7,8.45,.42,.85,3.74,glass);
 for(const s of [-1,1]){
  for(const i of [.16,1.73,3.98])strip(s*i,7.27,.14,.12,.86,2.84,trim,1);
  strip(s*3.98,8.51,.19,.19,.7,3.08,grey);
  // Door and sidelight panes are a reading of the July close-up.
  plane(s*.94,7.232,1.35,1.27,1.63,0,'#2b363e');
  plane(s*2.85,7.232,2.01,1.63,1.57,0,'#53606a');
  strip(s*.93,7.28,1.53,.08,2.94,.075,trim,1);
  strip(s*2.85,7.29,2.11,.08,3.21,.075,trim,1);
  strip(s*2.85,7.29,.047,.08,1.61,1.62,trim,2);
  strip(s*.30,7.35,.051,.07,1.84,.39,stone,2);
  strip(s*3,7.29,2.05,.08,1.52,.13,trim,1);
  for(const h of [1.1,1.99])strip(s*3,8.55,1.94,.05,h,.055,cream);
  for(const t of [-1,1])spar([s*2.08,1.53+.42*t,8.55],[s*3.92,1.53-.42*t,8.55],.045,cream);
 }
 strip(0,7.97,9.27,2.87,3.67,.31,slate);
 strip(0,6.89,20,.36,4.18,.88,cream);
 mark('СЧАСТЛИВОГО ПУТИ, ВАМ, ДОРОГИЕ ТОВАРИЩИ!',7.084,4.36,16.9,.51,'#884633');
 strip(0,6.97,8.35,.15,9.2,.11,slate);
 mark('АЭРОПОРТ',7.05,9.35,8.05,.93,wine);
 strip(8.42,10.38,.078,.084,0,2.46,slate);
 for(const off of [0,.117]){
  polygon([[7.76+off,1.75+off,10.48+off],[9.08-off,1.75+off,10.48+off],[8.42,2.99-1.6*off,10.48+off]],off?cream:wine)
 }
 for(let i=start;i<surfaces.length;i++)Object.assign(surfaces[i],i<second?{before:1991}:{since:1991})
}
