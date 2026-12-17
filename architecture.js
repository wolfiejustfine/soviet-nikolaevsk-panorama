'use strict';
// Gallery entries distinguish individual buildings from illustrative housing types. All heights, colours, detailing and unphotographed sides are interpretive.
const cityAlbum=[
 {key:'post',id:'95912820',title:'Главпочтамт',place:'Советская, 55',year:1958,angle:24,
  photos:[['post-1958.jpg','1958 год. Над входом видна вывеска «Почта».']],
  text:'Два этажа, выступающие части фасада, треугольные фронтоны и высокая лестница. С 1918 по 1923 год на карте показан только недостроенный первый этаж.',
  basis:'Современный контур. Второй этаж достроили в 1924 году.'},
 {key:'tower',id:'fire-tower',title:'Пожарная каланча',place:'Приамурская и Володарского',year:1918,angle:-32,
  photos:[['tower-corner.jpg','Угловой вид. Дата открытки неизвестна.'],['tower-front.jpg','Вид со стороны площади. На открытке подписаны полиция и каланча.']],
  text:'Над деревянным корпусом возвышалась ступенчатая башня с обходными площадками. Здание погибло в городском пожаре 1920 года.',
  basis:'На старом плане обозначен участок полиции. Положение стен неизвестно.'},
 {key:'ped',id:'ped-school-1964',title:'Педагогическое училище',place:'Северная, 185',year:1983,angle:16,
  photos:[['ped-1983.jpg','Июнь 1983 года. Главный вход со стороны двора.'],['ped-1980.jpg','1980 год. Слева видно боковое крыло.'],['ped-school-plan.png','Современный контур. Основа © OpenStreetMap contributors.']],
  text:'Три этажа, широкие группы окон, вход под козырьком и декоративный выступ над карнизом. Боковые крылья образуют открытый двор.',
  basis:'Корпус построен в 1964 году. План взят с современной карты.'},
 {key:'sea',id:'nautical-school',also:['nautical-college'],title:'Мореходка',place:'Кантера · спуск к порту',year:1950,angle:26,
  photos:[['nautical-1940s.jpg','1940-е годы. Деревянный корпус училища и памятник Невельскому.'],['nautical-1950.jpg','1950 год. Балконы над спуском к порту.']],
  text:'На углу видны балконы, над ними застеклённая надстройка. В 1949 году училище переехало в Холмск. В прежнем корпусе открылась мореходная школа.',
  basis:'Ориентиром служит памятник Невельскому. Положение и длина крыльев условны.'},
 {key:'school',id:'ru12-1953',title:'Ремесленное училище № 12',place:'Советская · район поиска',year:1953,angle:29,
  photos:[['ru12-facade.jpg','Уличный фасад. Снимок подписан «СПТУ», дата неизвестна.'],['ru12-procession.jpg','Вид сверху. По фронтону и окнам можно сопоставить два снимка.']],
  text:'Два ряда окон и высокий фронтон над выступающим центром. Летопись сообщает о новом корпусе в 1953 году. Связь здания на снимке с этой стройкой требует проверки.',
  basis:'Объявление 1980 года даёт адрес Советская, 151. Номер дома в записи 1953 года отсутствует.'},
 {key:'clinic',id:'clinic',title:'Водогрязелечебница',place:'Район больницы водздрава',year:1975,angle:-34,
  photos:[['clinic-facade.jpg','Фасад лечебницы. Дата фотографии неизвестна.']],
  text:'Светлый двухэтажный корпус с невысокой крышей, угловой кладкой и крыльцом под козырьком. Лечебница открылась в 1975 году.',
  basis:'Ориентиром служит адрес больницы. Точное положение корпуса уточняется.'},
 {key:'museum',id:'museum-gorky',title:'Краеведческий музей',place:'Улица Горького',year:1958,angle:-25,
  photos:[['museum-gorky.jpg','Музей датирует фотографию 1950–1960 годами.']],
  text:'В бывшей пекарне музей открыли в 1946 году. Снимок показывает высокий цоколь, крыльцо и широкую вальмовую крышу. В конце 1972 года начался переезд.',
  basis:'В источниках расходятся номера домов. Отмечена улица без точной привязки.'},
 {key:'red',id:'red-boarding',title:'Пришкольный интернат',place:'Село Красное',year:1963,angle:-32,
  photos:[['red-internat.jpg','Снимок подписан «с. Красное. Интернат». Дата неизвестна.']],
  text:'На снимке видны деревянные стены, два ряда окон и лестница на торце. Неизвестно, в какие из четырёх подтверждённых лет интернат занимал этот дом.',
  basis:'Установлено только село. Модель передаёт здание с фотографии. Годы относятся к учреждению.'},
 {key:'rodina',id:'95491679',title:'Кинотеатр «Родина»',place:'Советская, 85',year:1951,angle:-14,
  photos:[['rodina.jpg','Поздний вид главного входа. Музей имени В. Е. Розова. Дата съёмки неизвестна.']],
  text:'В январе 1951 года в Николаевске открылся кинотеатр. Две колонны обрамляют вход, над ними проходит полукруглая арка. В 1960 году, по данным музея, появился малый зал.',
  basis:'Фасад восстановлен по позднему снимку. Афиши и окраска условны. Длина зала взята с современной карты.',
  periods:[[1951,'Открытие'],[1960,'Малый зал']]},
 {key:'rdk',id:'culture-hall',also:['regional-drama-theatre','city-dk-pionerskaya-1939'],title:'Дом культуры',place:'Пионерская, 111',year:1968,angle:-22,
  photos:[['hall-officers.jpg','Площадь и бывший Дом офицеров. Краевой каталог датирует снимок 1970-ми годами.'],['hall-square.jpg','Более поздний вид с площади Победы. В правой части крыши видны слуховые окна.']],
  text:'В июле 1936 года здесь выступил Валерий Чкалов. В 1937–1948 годах зал занимал областной драмтеатр, в 1949–1966 годах здесь был Дом офицеров.',
  basis:'РДК ведёт историю с решения о переводе из Озерпаха в 1962 году. Открытие отмечено в летописи за 1968 год. Паспорт указывает 1939 год постройки, хотя здание упоминается уже в 1936-м. Показан один вариант фасада.',
  periods:[[1936,'Дом Красной армии'],[1937,'Драмтеатр','regional-drama-theatre'],[1949,'Дом офицеров'],[1968,'Районный ДК']]},
 {key:'council',id:'executive',also:['executive-building-1928'],title:'Нижнеамурский облисполком',place:'Советская, 75 · угол Кантера',year:1934,angle:-36,
  photos:[['council-south.jpg','Южный фасад. Краевой центр охраны памятников, 2016 год.'],['council-east.jpg','Вид со стороны Кантера. Под фронтоном видна лоджия.']],
  text:'В сентябре 1934 года здесь разместился областной исполнительный комитет. Башенка с шатром отмечает угол здания. В торцах под кровлей устроены открытые лоджии.',
  basis:'Контур и детали сверены с реестром памятников. С 1956 года реестр связывает здание с Домом пионеров. Сведения о помещении на Гоголя, 35 требуют отдельной сверки.',
  periods:[[1928,'Деревянный корпус','executive-building-1928'],[1934,'Облисполком'],[1956,'Передача здания']]},
 {key:'hospital',id:'red-hospital',also:['trade-school-1918'],title:'Красная больница',place:'Школьная, 115 · угол Ленина',year:1946,angle:49,
  photos:[['hospital-angle.jpg','Кирпичные фасады со стороны улицы Ленина. Краевой центр охраны памятников.'],['school-115-plan.jpg','План участка. Короткое крыло обращено к улице Ленина, длинное выходит на Школьную.'],['hospital-end.jpg','Торец крыла. Снимок из коллекции городского музея.']],
  text:'К началу 1918 года здесь уже стояло ремесленное училище. Красный кирпич стен дал городской больнице её неофициальное название.',
  basis:'Музей относит передачу здания горздраву к концу 1930-х. Летопись отмечает больницу в 1946 году. Переход на карте следует летописи. Оба крыла построены по плану участка.',
  periods:[[1918,'Училище','trade-school-1918'],[1946,'Больница']]},
 {key:'kantera',id:'house-613158160',title:'Жилой дом на Кантера',place:'Кантера, 19',year:1952,angle:-32,
  photos:[['kantera-19.jpg','Дом на Кантера, 19. В каталоге постройка отнесена к началу 1950-х годов. Дата съёмки неизвестна.']],
  text:'Два выступа по краям фасада завершаются фронтонами. Над окнами второго этажа видны полукруглые ниши. Вход под небольшим козырьком расположен сбоку.',
  basis:'Реестр жилых домов указывает 1952 год и два этажа. Пропорции сверены с контуром здания. Вид дворовой части условный.'},
 ...['Дом с крыльцом','Дом с сенями','Двухэтажный дом','Дом со слуховыми окнами'].map((title,i)=>({
  key:'wood'+i,id:['house-819273008','house-630315074','95911566','95911574'][i],title,place:'Типовая модель · '+(i<2?'один этаж':'два этажа'),year:i<2?1940:1955,angle:i%2?34:-28,typical:true,
  photos:i<2?[['street-1940s.jpg','Городская застройка 1940-х годов. Снимок показывает характер застройки, точный адрес дома неизвестен.']]:[['port-housing.jpg','Деревянные дома управления порта на Советской. Каталог относит постройки к 1930-м годам. Снимок служит примером.']],
  text:['Небольшой дом под двускатной крышей. Вход со ступенями и козырьком смещён к углу.','Одноэтажный дом с закрытыми сенями, наличниками и печной трубой.','Вальмовая крыша, два яруса окон и дощатая обшивка. Между этажами проходит светлый пояс.','Два слуховых окна над карнизом, выступающий вход и две печные трубы.'][i],
  basis:'Пример на карте — '+byId.get(['house-819273008','house-630315074','95911566','95911574'][i]).name.replace('Николаевск-на-Амуре · ул. ','')+'. Для дома известны контур и этажность. Материал, детали и цвет показаны условно.'
 })),
 ...portAlbum,...yardAlbum,...airAlbum,...riverAlbum
];
const albumById=new Map(cityAlbum.flatMap(d=>[d.id,...d.also||[]].map(id=>[id,d])));
const modelForPlace=id=>villageGuide.models.get(id)||albumById.get(id);
const miniatureCache=new Map();
function makeMiniature(key){
 if(miniatureCache.has(key))return miniatureCache.get(key);
 // Local x runs along the facade, z points into the forecourt, y points up.
 const surfaces=[],ivory='#fff1d2',stone='#92877a',trim='#e7d4ae',sand='#d9b786',grey='#697078',dark='#4c4744',red='#955440',wood='#956545',teal='#416970';
 const polygon=(p,color,s=1,detail=0)=>surfaces.push({p,color,s,detail});
 const wall=(x,z,w,d,lo,hi,col,detail=0)=>{
  const ring=y=>[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],a=ring(lo),b=ring(hi);
  for(let i=0;i<4;i++){const j=(i+1)%4;polygon([a[i],a[j],b[j],b[i]],col,[.73,.79,.96,.85][i],detail)}
  polygon(b,col,1.08,detail)
 };
 const strip=(x,z,w,d,y,h,color,detail=1)=>wall(x,z,w,d,y,y+h,color,detail);
 const roof=(x,z,w,d,y,r,col,hip=.26)=>{
  const a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],c=[x+w/2,y,z+d/2],e=[x-w/2,y,z+d/2];
  const l=[x-w/2+w*hip,y+r,z],m=[x+w/2-w*hip,y+r,z];
  polygon([a,b,m,l],col,.8);polygon([b,c,m],col,.71);polygon([c,e,l,m],col,1.11);polygon([e,a,l],col,.93);
  strip(x,z,w,.03,y,.025,col);strip(x,z,w,d,y-.15,.15,dark);
  strip(x,z,Math.max(.15,w*(1-2*hip)),.17,y+r-.06,.13,trim,2)
 };
 function gable(x,z,w,y,r,col){
  const tri=(off,depth,color)=>polygon([[x-w/2+off,y+off,z+depth],[x+w/2-off,y+off,z+depth],[x,y+r-off,z+depth]],color);
  tri(0,0,ivory);tri(.32,.045,col);strip(x,z,w+.27,.5,y-.23,.25,ivory);
  strip(x,z+.09,.52,.09,y+.4,.37,dark,1)
 }
 function plane(x,z,w,y,h,side,col,detail=1){
  const pt=(t,v)=>[x+t*Math.cos(side),y+v,z-t*Math.sin(side)];
  polygon([pt(-w/2,0),pt(w/2,0),pt(w/2,h),pt(-w/2,h)],col,1,detail)
 }
 function windowAt(x,z,y,w,h,side=0,f=ivory){
  const rect=(offset,a,b,u,v,c,k=1)=>plane(x+offset*Math.sin(side)+a*Math.cos(side),z+offset*Math.cos(side)-a*Math.sin(side),u,y+b,v,side,c,k);
  rect(.025,0,-.12,w+.35,h+.26,f);rect(.06,0,0,w,h,'#354554');
  rect(.08,0,h*.53,w*.94,h*.43,'#70868a',2);
  rect(.1,0,0,.084,h,f,2);rect(.11,0,h*.66,w,.085,f,2);
  rect(.14,0,-.18,w+.42,.13,trim,2);
  if(w>2.7)for(const d of [-1,1])rect(.12,w*.25*d,0,.09,h,f,2)
 }
 function body(x,z,w,d,n,col,cols,options={}){
  const {step=3.45,base=.67,skip=()=>false,paint=ivory,win=1.41,wh=1.83,sideCols=3,logs=false}=options,h=step*n+base;
  wall(x,z,w+.17,d+.17,0,base,stone);wall(x,z,w,d,base,h,col);
  for(let j=0;j<n;j++){
   const y=base+j*step;
   for(const side of [-1,1]){
    for(let i=0;i<cols;i++){
     if(side===1&&skip(i,j))continue;
     windowAt(x+((i+.5)/cols-.5)*w,z+side*d/2,y+.68,win,wh,side===1?0:PI,paint)
    }
    for(let i=0;i<sideCols;i++)windowAt(x+side*w/2,z+((i+.5)/sideCols-.5)*d,y+.68,Math.min(win,d/sideCols*.62),wh,side*PI/2,paint);
   }
   if(j&&!logs)strip(x,z,w+.25,d+.25,y-.23,.23,paint);
  }
  if(logs)for(let y=base+.23;y<h;y+=.32)for(const s of [-1,1])plane(x,z+s*(d/2+.011),w,y,.044,0,'#603e30',2);
  for(const s of [-1,1])for(const t of [-1,1])strip(x+s*(w/2-.16),z+t*(d/2-.1),.37,.31,base,h-base,paint,1);
  strip(x,z,w+.48,d+.48,h-.21,.27,paint);return h
 }
 function porch(x,z,w,base=1,awning=true){
  const n=Math.max(3,Math.round(base/.16));
  for(let i=0;i<n;i++)wall(x,z+.36+(n-i)*.145,w,.8+(n-i)*.29,0,base*(i+1)/n,i%2?'#b4a491':'#c6b8a4',1);
  wall(x,z+.11,w*.55,.23,base,base+2.38,dark);
  strip(x,z+.247,.085,.07,base,2.38,trim,2);
  if(awning){
   strip(x,z+.83,w+.52,1.99,base+2.46,.26,grey);
   for(const s of [-1,1])strip(x+s*w*.42,z+1.48,.21,.21,base,2.46,ivory)
  }
 }
 function stack(x,z,y){strip(x,z,.65,.68,y,1.62,red);strip(x,z,.84,.83,y+1.56,.23,dark)}
 function railing(x,z,w,d,y){
  strip(x,z,w,d,y,.23,trim);
  for(const s of [-1,1]){
   const f=z+s*(d/2-.04);
   strip(x,f,w,.14,y+1.03,.12,ivory);
   for(let i=0;i<=Math.ceil(w/.6);i++)strip(x-w/2+i*w/Math.ceil(w/.6),f,.08,.08,y+.23,.86,ivory,2);
   strip(x+s*w/2,z,.11,d,y+1.04,.12,ivory);
   for(let i=1;i<d/.65;i++)strip(x+s*w/2,z-d/2+i*.65,.09,.09,y+.23,.85,ivory,2)
  }
 }
 function arch(x,z,y,r,t,c,fill=null){
  const pt=(i,d)=>[x+Math.cos(i*PI/24)*d,y+Math.sin(i*PI/24)*d,z];
  for(let i=0;i<24;i++){
   polygon([pt(i,r),pt(i+1,r),pt(i+1,r+t),pt(i,r+t)],c,i%2?1:.91);
   if(fill)polygon([[x,y,z],pt(i,r),pt(i+1,r)],fill)
  }
 }
 function column(x,z,lo,hi,r){
  for(let i=0;i<16;i++){
   const p=(j,y)=>[x+r*Math.cos(j*PI/8),y,z+r*Math.sin(j*PI/8)];
   polygon([p(i,lo),p(i,hi),p(i+1,hi),p(i+1,lo)],ivory,.82+.18*Math.cos((i-5)*PI/8))
  }
  for(const [a,s] of [[lo,1.52],[lo+.17,1.24],[hi-.39,1.28],[hi-.22,1.52],[hi-.07,1.8]])
   strip(x,z,2*r*s,2*r*s,a,.17,ivory)
 }
 if(key==='rodina'){
  const ochre='#e7b480',pale='#fff1cc',eave=9.6;
  body(0,-1.45,14,40.8,1,ochre,4,{base:1.04,step:8.56,wh:3.72,win:1.57,sideCols:6,skip:()=>true});
  // The cinema entrance is recessed between the two poster walls.
  for(const s of [-1,1]){
   const x=s*5.36;
   wall(x,20.23,3.28,3.12,.05,eave,ochre);
   strip(x,20.23,3.48,3.32,0,.98,stone);
   strip(x,20.23,3.57,3.37,9.24,.39,pale);
   plane(x,21.82,2.77,4.72,3.94,0,pale);
   plane(x,21.85,2.56,4.82,3.74,0,s===1?'#34545b':'#a54b37');
   // Abstract playbills, not reproductions.
   for(let j=0;j<4;j++)plane(x,21.87,1.89-j*.24,7.99-j*.23,.11,0,trim);
   polygon([[x-1,5,21.9],[x+.42,7.02,21.9],[x+1,5,21.9]],s===1?'#e1a559':'#d7c59c',1,1);
   windowAt(s*2.85,18.96,2.26,1.06,2.34);
   arch(s*2.85,19.05,4.58,.54,.15,pale,dark);
   column(s*1.83,21.49,1.08,9.39,.36);
   strip(s*2.86,20.3,1.95,3.21,9.03,.59,pale)
  }
  const slope='#737277',peak=14.32,zFront=21.93,zBack=-22.14;
  strip(0,-.1,14.56,44.17,9.53,.16,stone);
  for(const s of [-1,1]){
   const sheet=(z,u)=>[7.28*s*u,peak-(peak-9.69)*u,z];
   polygon([sheet(zFront,1),sheet(zFront,0),sheet(-16,0),sheet(zBack,1)],slope,s<0?1.14:.86);
   for(let z=-15;z<21.95;z+=1.35)polygon([sheet(z,1),sheet(z,0),sheet(z+.054,0),sheet(z+.054,1)].map(([x,y,d])=>[x,y+.025,d]),'#555353',.94,2)
  }
  polygon([[-7.28,9.69,zBack],[7.28,9.69,zBack],[0,peak,-16]],slope,.72);
  strip(0,3,.18,38,peak-.07,.13,trim);

  const triangle=(w,y,v,z,c)=>polygon([[-w,y,z],[w,y,z],[0,v,z]],c);
  triangle(7.31,9.63,14.34,21.96,pale);triangle(6.51,9.84,13.89,22,ochre);
  for(const s of [-1,1])for(let i=1;i<=16;i++)strip(s*i*.41,22.03,.15,.11,13.9-i*.264,.17,trim,2);
  arch(0,22.04,9.44,1.87,.42,pale,'#977254');arch(0,22.08,9.44,1.64,.2,trim);
  strip(0,22.11,.34,.23,11.06,1.1,pale);
  wall(0,19.05,2.67,.31,1.09,5.64,dark);
  windowAt(0,19.27,5.72,2.51,.94);
  for(const u of [-1.25,0,1.25])strip(u,19.24,.12,.19,1.1,4.48,trim);
  for(let n=0;n<7;n++)wall(0,21.8-n*.17,8.15-n*.13,5.99-n*.34,0,.159*(1+n),n%2?'#b9a489':'#ccbba3');
  const glyphs=['110/101/110/100/100','111/101/101/101/111','0110/0110/0110/1111/1001','1001/1011/1101/1001/1001','101/101/111/101/101','010/101/111/101/101'];
  let tx=-1.24;
  for(const glyph of glyphs){const rows=glyph.split('/');rows.forEach((v,j)=>[...v].forEach((a,i)=>{if(a==='1')plane(tx+i*.098,20.33,.101,8.88-j*.124,.129,0,ivory,2)}));tx+=(rows[0].length+1)*.098}
 }
 if(key==='rdk'){
  const buff='#dfbf97',roofing='#754c43',h=10.4;
  body(-16.82,-7.2,22.66,33.2,2,buff,7,{base:.8,step:4.8,sideCols:10,wh:2.56});
  strip(-16.82,-7.2,23.25,34,h-.14,.14,dark);
  // Hip ridge oriented along the auditorium.
  const a=[-28.48,h,-24],b=[-5.14,h,-24],c=[-5.14,h,9.6],d=[-28.48,h,9.6],l=[-16.81,14,-17],r=[-16.81,14,4];
  polygon([a,b,l],roofing,.86);polygon([b,c,r,l],roofing,.74);polygon([c,d,r],roofing);polygon([d,a,l,r],roofing,1.13);
  body(0,16.2,56.35,15.2,2,buff,16,{step:4.8,base:.8,wh:2.5,win:1.91,sideCols:4,skip:i=>i<=4||i===7});
  roof(0,16.2,57,15.99,h,2.94,roofing,.129);
  for(let i=0;i<17;i++)strip(-28.13+i*3.51,23.85,.29,.39,.87,9.41,ivory);
  wall(-1.82,22.9,5.01,4.11,0,14.97,buff);
  strip(-1.82,22.9,5.4,4.49,14.83,.38,ivory);
  for(let j=0;j<3;j++)windowAt(-1.82,24.98,1.2+j*4.02,2.08,3.68);
  wall(-19.62,24.47,16.35,3.52,5.18,13.69,buff);
  for(let i=0;i<6;i++)windowAt(-26.24+i*2.64,26.24,5.91,1.96,2.63);
  for(let i=0;i<4;i++)strip(-27.6+i*5.32,26.11,.44,.53,.9,12.83,ivory);
  for(let i=0;i<3;i++)porch(-24.94+i*5.32,23.84,4.83,1.06,false);
  for(const y of [5.06,9.54,13.59])strip(-19.62,24.56,16.92,4.27,y,.32,ivory);
  for(let i=0;i<5;i++)wall(-19.62,26.12-i*.18,17.1,5.11-.36*i,0,(i+1)*.19,stone)
 }
 if(key==='council'){
  const blue='#537c90',ice='#f2ebd6';
  wall(8.67,-9.6,8.14,4.24,0,8.84,blue);
  roof(8.67,-9.6,8.39,4.6,8.84,1.6,grey,.38);
  wall(0,1.82,25.55,19.82,0,.95,stone);wall(0,1.82,25.55,19.82,.95,9.61,blue);
  for(let j=0;j<2;j++){
   const y=j?6.17:1.67,wh=j?2.36:3.01;
   for(const s of [-1,1]){
    for(let i=0;i<8;i++)windowAt(-10.99+i*3.14,s*9.91+1.82,y,1.74,wh,s===1?0:PI);
    for(let i=0;i<4;i++)windowAt(s*12.78,9.15-i*4.78,y,1.8,wh,s*PI/2);
    windowAt(s>0?12.78:4.59,-9.77,y,1.52,wh,s*PI/2)
   }
  }
  for(let y=1.1;y<9.6;y+=.31)plane(0,11.741,25.53,y,.049,0,'#2d5165',2);
  for(let i=0;i<=8;i++)strip(-12.55+i*3.14,11.8,.24,.31,.89,8.69,ice);
  for(const y of [5.24,5.63,9.16,9.53])strip(0,1.82,26.05,20.32,y,.18,ice);
  for(let i=0;i<50;i++)for(const y of [5.4,9.32])strip(-12.26+i*.5,12,.2,.17,y,.22,trim,2);
  roof(0,1.82,26.51,20.72,9.92,4.18,'#855a55',.018);
  for(const s of [-1,1]){
   const x=s*13.29;
   polygon([[x,9.87,-8.51],[x,9.87,12.15],[x,14.05,1.82]],ice);
   plane(x+.07*s,1.82,7.33,10.05,2.32,PI/2,dark);
   for(let i=-6;i<=6;i++)strip(x+.13*s,1.82+i*.6,.14,.12,10,.88,ice);
   strip(x+.16*s,1.82,.19,7.63,10.9,.13,ice);
   for(let i=-1;i<=1;i++)strip(x+.15*s,1.82+i*3.5,.18,.16,10,i?2.51:3.9,ice)
  }
  const x=9.66;
  wall(x,8.82,5.95,5.92,9.74,10.36,blue);roof(x,8.82,6.45,6.42,10.44,5.36,'#a4544d',.487);
  gable(x,12.05,3.97,10.36,2.32,blue);
  for(const s of [-1,0,1])strip(x+s*.29,8.82,.08,.08,15.15,s?1.38:2.69,dark);
  stack(-5,1.6,12.98)
 }
 if(key==='hospital'){
  const brick='#a45540',clay='#773c30',tile='#735a50',cream='#d49b7a';
  const h=body(0,13.56,65.24,13.8,2,brick,19,{step:4.37,base:1.6,wh:2.39,win:1.43,sideCols:4,paint:clay,skip:(i,j)=>!j&&i===5});
  const wing=body(-25.85,-6.97,13.55,27.22,2,brick,4,{step:4.37,base:1.6,wh:2.39,paint:clay,sideCols:8});
  roof(0,13.56,66,14.52,h,2.43,tile,.092);
  function crossWing(z,depth,x,w,height){
   const start=surfaces.length;roof(0,0,depth,w,height,2.25,tile,.16);
   for(const f of surfaces.slice(start))f.p=f.p.map(([u,y,v])=>[x-v,y,z+u])
  }
  crossWing(-6.48,28.96,-25.85,14.32,wing);
  for(const z of [-15.88,15.82]){
   wall(-26.2,z,14.21,9.19,0,h+.5,brick);
   for(const y of [2.28,6.65])for(let i=-1;i<=1;i++)windowAt(-33.34,z+2.7*i,y,1.41,2.45,-PI/2,clay);
   roof(-26.2,z,14.87,9.84,h+.54,2.22,tile,.31);
   for(const v of [-4.18,4.18])strip(-33.35,z+v,.32,.61,1.55,h-1.11,clay)
  }
  for(const y of [1.47,5.61,6.02,9.96]){
   strip(0,13.56,65.69,14.36,y,.17,clay);
   strip(-25.88,0,15.27,41.08,y,.19,clay)
  }
  for(let i=0;i<20;i++)strip(-32.42+i*3.42,20.47,.61,.23,5.72,.28,cream);
  for(let i=0;i<4;i++){
   const x=-22+i*14.75;wall(x,17,1.96,2.43,h+.85,h+2.66,brick);
   windowAt(x,18.22,h+1.38,.79,.96,0,clay);gable(x,18.37,2.09,h+2.64,.99,brick)
  }
  porch(-13.74,20.46,3.76,1.59);
  for(let i=0;i<17;i++)plane(-30.1+i*3.72,20.62,1.13,.34,.68,0,dark)
 }
 if(key==='kantera'){
  const plaster='#e8dfcb',h=body(0,2,15.45,8.94,2,plaster,5,{step:3.6,base:.86,wh:2.05,win:1.26,sideCols:3,skip:i=>i===0||i===4});
  body(2.16,-4.41,11.1,4.16,2,plaster,3,{base:.86,step:3.6,win:1.33,wh:2.05,sideCols:1});
  roof(0,2,16.09,9.43,h,2.52,grey,.18);
  roof(2.16,-4,11.61,5.56,h,1.51,grey,.21);
  for(const s of [-1,1]){
   const x=s*6.23;
   wall(x,6.42,3.25,.99,.81,h+.15,plaster);
   for(const y of [1.54,5.14])windowAt(x,6.93,y,1.38,2.07);
   for(const o of [-1,1])strip(x+o*1.41,6.97,.25,.25,.9,h-.68,ivory);
   const v=[x,h+1.6,7.19],r=[x,h+1.6,3.44];
   for(const o of [-1,1])polygon([[x+2.03*o,h+.19,7.19],v,r,[x+2.03*o,h+.19,3.44]],grey,o<0?1.09:.78);
   gable(x,7.19,3.99,h+.19,1.41,plaster);arch(x,7.26,h-.04,1.01,.14,ivory);
   stack(s*4.4,1.92,h+1.87)
  }
  // Side entrance on the return facade.
  const start=surfaces.length;porch(0,0,2.53,.84);
  for(const f of surfaces.slice(start))f.p=f.p.map(([u,y,v])=>[7.74+v,y,-1.23-u])
 }
 if(key.startsWith('wood')){
  const index=Number(key.at(-1)),two=index>=2,porched=index%2===1;
  const w=two?28:15,d=two?11:8,cols=two?9:5,door=porched?Math.floor(cols/2):1;
  const paint=['#d3a66f','#998778','#78927e','#84999b'][index],roofMat=['#785947','#707679','#80504a','#555d60'][index];
  const h=body(0,0,w,d,two?2:1,paint,cols,{logs:true,base:.84,step:3.37,win:1.31,wh:1.86,sideCols:two?4:3,skip:(i,j)=>i===door&&!j});
  const rise=two?2.54:2.08;
  roof(0,0,w+.74,d+.91,h+.04,rise,roofMat,index===0?0:.14);
  for(const s of [-1,1]){
   if(!two&&index===0)windowAt(s*(w/2+.38),0,h+.25,.79,.78,s*PI/2);
   if(two)for(let i=1;i<cols;i+=2)strip((i/cols-.5)*w,s*d/2,.14,.31,.89,h-.92,trim);
   if(two)strip(0,s*d/2,w,.32,4.14,.19,ivory);
   if(index===3){
    wall(s*6,3.54,2.13,2.32,h+.54,h+1.85,paint);
    windowAt(s*6,4.71,h+.72,1.05,.81);
    gable(s*6,4.73,2.3,h+1.85,.88,paint);
    roof(s*6,3.54,2.42,2.62,h+1.9,.9,roofMat,.14)
   }
  }
  const x=w*((door+.5)/cols-.5);
  if(porched){
   wall(x,d/2+.96,3.15,2.11,.36,3.87,paint);
   roof(x,d/2+.96,3.61,2.65,3.87,.91,roofMat,.11);
   porch(x,d/2+2.03,2.56,.84,false);
   for(const s of [-1,1])windowAt(x+s*1.58,d/2+.96,1.67,.81,1.25,s*PI/2);
  }else porch(x,d/2,2.7,.84);
  stack(w*.18,-.67,h+rise-.68);if(two)stack(-w*.26,-.21,h+rise-.6)
 }
 if(key==='shell'){
  // Unfinished brick perimeter, no inferred roof or interior rooms.
  wall(0,0,35.9,14.7,0,.92,stone);
  for(const sign of [-1,1])for(const axis of [0,1]){
   const span=axis?14.7:35.9,offset=sign*(axis?17.63:7.03),n=axis?5:13;
   const band=(u,w,lo,hi)=>wall(axis?offset:u,axis?u:offset,axis?.64:w,axis?w:.64,lo,hi,red);
   band(0,span,.92,1.76);band(0,span,4.01,4.9);
   for(let j=0;j<=n;j++)band((j/n-.5)*(span-1.11),1.11,1.76,4.01)
  }
 }
 if(key==='post'){
  const w=35.9,d=14.7,h=body(0,0,w,d,2,'#ecd5b0',15,{base:1.04,step:3.88,wh:2.26,win:1.29,skip:()=>true});
  for(const x of [-7.47,-4.82,-2.17,.48,3.13,11.76,14.52])
   for(const y of [1.72,5.6])windowAt(x,d/2,y,1.29,2.26);
  roof(0,0,w+.57,d+.55,h+.14,2.3,'#696d70',.18);
  for(const x of [-11.97,7.18]){
   wall(x,7.42,5.75,.71,0,h+.25,'#e8c99e');
   for(const u of [-2.49,2.49]){
    strip(x+u,7.8,.47,.3,1,h-1,ivory);
    for(let y=1;y<h;y+=.57)strip(x+u,7.97,.48,.07,y,.065,'#bba68f',2)
   }
   for(const y of [4.67,8.48])strip(x,7.85,5.94,.5,y,.28,ivory);
   gable(x,8.06,6.45,h+.22,2.02,'#bd9268');
   windowAt(x,7.78,5.55,1.6,2.2);
   if(x<0){windowAt(x,7.78,1.72,1.6,2.26);continue}
   porch(x,7.83,3.8,1.08,false);
   strip(x,7.99,2.99,.23,3.66,.72,teal);
   // Painted sign above the doorway.
   const pixels=['1110111010101110010','1010101010100100101','1010101011100100111','1010101000100100101','1010111000100100101'];
   pixels.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')plane(x+(i-9)*.129,8.15,.135,4.18-j*.106,.108,0,ivory,2)}))
  }
  for(const x of [-16.95,16.95])for(let y=1;y<h;y+=.58)strip(x,7.42,1.31,.27,y,.49,ivory,2);
  for(const x of [-6,0,13])stack(x,-.3,h+1.54);
  for(const x of [-4.6,1.5]){
   wall(x,3.52,1.55,1.83,h+.87,h+1.99,grey);
   windowAt(x,4.44,h+1.08,.88,.62);
   roof(x,3.52,1.86,2,h+2.01,.52,grey,.1)
  }
 }
 if(key==='tower'){
  const h=body(0,0,30,12,1,wood,11,{step:4.15,wh:2.28,logs:true,skip:i=>i===2});
  roof(0,0,31,13,h,2.79,grey,.21);
  const x=4.23;wall(x,1,5.6,5.6,h,11.1,'#b08350');
  for(const [w,y,top] of [[4.8,11,14.4],[3.32,14.4,17.1]]){
   railing(x,1,w+2.05,w+2.05,y);
   wall(x,1,w,w,y+.26,top,'#b48b5e');
   for(const s of [-1,1])for(const q of [-1,1]){
    windowAt(x+s*w*.23,1+q*w/2,y+.89,.71,1.28,q>0?0:PI);
    windowAt(x+q*w/2,1+s*w*.23,y+.89,.71,1.28,q*PI/2)
   }
   strip(x,1,w+.42,w+.42,top-.12,.2,ivory)
  }
  roof(x,1,4.2,4.2,17.1,1.94,'#506c69',.499);strip(x,1,.1,.1,18.9,1.58,dark);
  porch(-8.18,6,2.72,.67);stack(-10,-1,h+1.65)
 }
 if(key==='ped'){
  // Local plan follows the long courtyard edge and the three transverse wings.
  const e=byId.get('ped-school-1964'),[l,r]=e.p.slice(1,3),a=Math.atan2(r[1]-l[1],r[0]-l[0]);
  const xy=e.p.map(([x,z])=>[(Math.cos(a)*(x-l[0])+Math.sin(a)*(z-l[1]))*27,(-Math.sin(a)*(x-l[0])+Math.cos(a)*(z-l[1]))*27]);
  function wing(ids,n,side){
   const q=ids.map(i=>xy[i]),u=q.map(p=>p[0]),v=q.map(p=>p[1]),w=Math.max(...u)-Math.min(...u),d=Math.max(...v)-Math.min(...v);
   const x=(Math.min(...u)+Math.max(...u))/2-xy[2][0]/2,z=(Math.min(...v)+Math.max(...v))/2;
   const h=body(x,z,w,d,3,'#e6c6a0',n,{step:3.69,win:Math.min(w/n*.75,3.98),wh:2.06,sideCols:side,skip:(i,j)=>n===13&&i===6&&j===0});
   strip(x,z,w+.44,d+.44,h,.42,'#667575');strip(x,z,w+.51,d+.51,h+.42,.14,ivory);strip(x,z,w-.25,d-.25,h+.56,.06,'#888884');
   for(let i=1;i<n;i+=3)strip(x+w*(i/n-.5),z+d/2,.44,.47,.76,h-.76,ivory);
   return h
  }
  const h=wing([1,2,7,12],13,3);
  wing([0,13,14,15],4,17);wing([3,4,5,6],3,17);wing([8,9,10,11],4,5);
  porch(0,0,7.8,.75);strip(0,1.1,9.3,2.58,3.36,.41,ivory);
  strip(0,.15,4.73,.6,h+.48,.67,trim);strip(0,.16,2.42,.65,h+1.14,.91,sand);
  for(const x of [-26,-15,14,27])stack(x,-5,h+.31)
 }
 if(key==='school'){
  const h=body(0,0,44,12,2,'#e4be92',17,{step:3.83,base:1,win:1.5,wh:2.2});
  roof(0,0,44.8,12.7,h,2.65,grey,.123);
  body(0,5.92,9.8,3.15,2,'#e1ba8a',3,{base:1,step:3.83,sideCols:0,skip:(i,j)=>i===1&&!j});
  porch(0,7.52,4.38,1);gable(0,7.76,11,h+.21,3.21,'#c1986d');
  for(const s of [-1,1]){
   for(const x of [3.32,4.54,16.4,21.5])strip(x*s,x<5?7.59:6,.4,.46,1,h-1,ivory);
   stack(16*s,-.69,h+1.91)
  }
 }
 if(key==='sea'){
  for(const [x,z,w,d,cols,n] of [[-8,0,25,11,10,2],[9,-7,11,21,4,3]]){
   const h=body(x,z,w,d,n,'#966445',cols,{logs:true,sideCols:Math.round(d/2.5),step:3.58});
   roof(x,z,w+.7,d+.7,h,2.33,grey,.2)
  }
  const h=body(8,4,11.8,9.2,3,'#95603e',4,{logs:true,step:3.67});
  for(const y of [3.98,7.65,11.31])railing(8,9.27,10.48,1.71,y);
  body(8,4,8.72,7.55,1,wood,4,{base:h-.22,step:3.07,win:1.63,wh:1.91,sideCols:3});
  roof(8,4,10.4,8.8,h+3,1.76,grey,.42);strip(8,4,.09,.09,h+4.4,3.25,dark);
  porch(-2,5.5,3.21,.69)
 }
 if(key==='clinic'){
  const h=body(0,0,23,11,2,'#f2dfbc',7,{step:3.71,skip:(i,j)=>i===3&&!j,wh:1.98,win:1.28});
  for(const s of [-1,1])for(let y=.74;y<h-.36;y+=.68)strip(11.13*s,5.5,.75,.32,y,.51,'#c3ab8f',2);
  roof(0,0,23.94,11.95,h,1.39,'#73716e',.24);porch(0,5.54,4.25,.78);stack(-6,0,h+.98)
 }
 if(key==='museum'){
  const h=body(0,0,24,12,1,'#e8c69e',7,{base:1.17,step:4.33,wh:2.48,win:1.8,skip:i=>i===2});
  roof(0,0,25.24,13.07,h,2.85,'#64726d',.29);porch(-3.43,6.05,4.15,1.19,false);
  for(const s of [-1,1])for(let i=0;i<3;i++)strip(11.79*s,6.01,.67,.4,1.34+i*1.41,1.07,ivory);
  strip(0,0,24.7,12.6,1.07,.2,dark)
 }
 if(key==='red'){
  const h=body(0,0,29,11,2,'#966346',11,{step:3.1,logs:true,sideCols:0,win:1.05,wh:1.59,paint:'#ceb590'});
  roof(0,0,29.8,11.7,h,2.5,'#746a60',.05);
  for(let i=0;i<18;i++)strip(15.35,4.15-i*.32,1.6,.33,0,.2*(i+1),wood);
  strip(15.35,-2.14,1.79,1.89,3.54,.22,trim);strip(14.55,-2.14,.2,1.33,3.61,2.29,dark);
  for(let i=0;i<18;i+=2)strip(16.13,4.15-i*.32,.09,.1,.2*(i+1),1,ivory,2);
  polygon([[16.13,1.18,4.13],[16.13,1.31,4.13],[16.13,4.69,-1.45],[16.13,4.56,-1.45]],trim)
 }
 makeHarborModel(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,arch,ivory,stone,trim,grey,dark,wood});
 buildYard(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,ivory,stone,trim,grey,dark,wood});
 buildAirport(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,gable,ivory,stone,trim,grey,dark,wood});
 buildTerminal(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,gable,ivory,stone,trim,grey,dark,wood});
 buildRiver(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,railing,gable,ivory,stone,trim,grey,dark,wood});
 buildKrasnoe(key,{surfaces,polygon,wall,strip,roof,plane,windowAt,body,porch,stack,ivory,stone,trim,dark,wood,grey});
 const pts=surfaces.flatMap(f=>f.p),ranges=[0,1,2].map(i=>[Math.min(...pts.map(p=>p[i])),Math.max(...pts.map(p=>p[i]))]);
 const size=ranges.map(([a,b])=>b-a),centre=ranges.map(([a,b])=>(a+b)/2);
 const model={surfaces,size,centre};miniatureCache.set(key,model);return model
}

// A common face list feeds Three.js and the depth-tested software renderer.
const timberExamples=new Map(cityAlbum.filter(e=>e.typical).map(e=>[e.id,e]));
function timberType(b){
 if(!b.e?.p||b.style!=='timber'||b.p.length!==4||b.len<.4||!b.e.year||area!=='city')return null;
 if(!b.e.registryAddress&&!/^[А-Яа-яЁё .-]+, [0-9]/.test(b.e.name))return null;
 return timberExamples.get(b.e.id)||cityAlbum.find(e=>e.key==='wood'+((b.levels===2?2:0)+(b.id%2)))
}
function attachMiniature(b){
 const shell=b.e?.id==='post-shell',ref=modelForPlace(shell?'95912820':b.e?.id)||shopDesigns.get(b.e?.id)||timberType(b);
 if(!ref)return;
 const m=makeMiniature(shell?'shell':ref.key);
 let angle=.04,scale=Math.min(1/27,b.len/(m.size[0]*.91)),x=b.x,z=b.z,sx=1,sz=1;
 if(ref.site||ref.industry){
  const [w,d,bearing]=ref.site||[b.len,.5,b.angle/rad];
  angle=bearing*rad;scale=Math.min(w/m.size[0],d/m.size[2]);
  const [cx,,cz]=m.centre;
  x-=scale*(Math.cos(angle)*cx-Math.sin(angle)*cz);
  z-=scale*(Math.sin(angle)*cx+Math.cos(angle)*cz)
 }
 if(ref.anchor){[x,z]=ref.anchor;scale=1/27}
 if(ref.key==='post'||ref.key==='ped'){
  const [l,r]=b.p.slice(1,3);
  angle=Math.atan2(r[1]-l[1],r[0]-l[0]);scale=1/27;
  if(ref.key==='ped'){x=(l[0]+r[0])/2;z=(l[1]+r[1])/2}
 }
 if(ref.typical){
  const short=Math.min(...b.p.map(([u,v],i)=>dist(b.p[(i+1)%4][0]-u,b.p[(i+1)%4][1]-v)));
  if(short<.16)return;
  angle=b.angle;scale=1/27;sx=b.len*27/(b.levels===2?28:15);sz=short*27/(b.levels===2?11:8);
  if(sx<.58||sz<.56||sz>2.2)return;
  if(b.z>25&&b.z<28&&Math.cos(angle)>0)angle+=PI
 }
 if(['rodina','rdk','hospital','kantera','council'].includes(ref.key)){
  scale=1/27;
  const [i,j]={rodina:[0,1],rdk:[2,1],hospital:[0,1],council:[0,5],kantera:[1,0]}[ref.key];
  const l=b.p[i],r=b.p[j];angle=Math.atan2(r[1]-l[1],r[0]-l[0]);
  if(ref.key==='hospital'){
   x=l[0]+(32.62*Math.cos(angle)+20.46*Math.sin(angle))/27;
   z=l[1]+(32.62*Math.sin(angle)-20.46*Math.cos(angle))/27
  }
 }
 const a=Math.cos(angle)*scale,s=Math.sin(angle)*scale;
 const toWorld=([u,h,v])=>[x+u*sx*a-v*sz*s,h*scale,z+u*sx*s+v*sz*a];
 b.h=m.size[1]*scale;b.ref=ref;b.detailSize=Math.max(m.size[0]*sx,m.size[2]*sz)*scale;
 b.parts=m.surfaces.map(f=>({...f,p:f.p.map(toWorld)}));
 if(ref.key==='cannery')b.beltAxis=[-s,-.12*scale,a];
 if(ref.stages){
  b.phases=ref.stages.map(([year])=>{
   const parts=yardFaces(b.parts,year);
   const maxHeight=Math.max(...parts.flatMap(f=>f.p.map(p=>p[1])));
   return {year,parts,maxHeight}
  })
 }
 if(ref.site){
  const high=b.parts.flatMap(f=>f.p).filter(p=>p[1]>b.h-.004);
  b.highPoint=[high.reduce((v,p)=>v+p[0],0)/high.length,b.h,high.reduce((v,p)=>v+p[2],0)/high.length]
 }
 if(ref.key==='village-crusher'){
  // Rotation axes transform with the parent building.
  for(const f of b.parts)if(f.runner)f.axis=toWorld([f.runner[0],0,f.runner[1]]);
  b.bowls=1
 }
 if(ref.key==='village-powerlane'){
  b.bulbs=[-25,-5.44,10.41,26].map(u=>toWorld([u,5.63,5.07]));
  b.laneScale=scale
 }
 b.yaw=angle/rad+ref.angle
}
function activeParts(b){
 if(b.blackout&&b.e===selected&&b.ref?.key==='village-powerlane')return b.darkParts??=b.parts.map(f=>f.color==='#354554'?{...f,color:'#304055'}:f);
 if(b.ref?.key==='village-cinema'&&!(b.e===selected&&b.projecting))return b.blank??=b.parts.filter(f=>!f.projection);
 if(b.ref?.key==='village-crusher')return b.cutaway&&b.e===selected?millFaces(b):(b.exterior??=b.parts.filter(f=>!f.bowls));
 if(b.e===selected&&b.ref?.key==='village-banks-catch'&&b.crate!=null){
  b.crates??=[];
  return b.crates[b.crate]??=b.parts.filter(f=>f.fishIndex==null||Math.floor(f.fishIndex/10)===b.crate)
 }
 if(b.cutaway&&b.e===selected&&b.ref?.key==='village-banks-ice'){
  const n=b.iceLevel??4;
  b.fills??=[];
  return b.fills[n]??=b.parts.filter(f=>!f.cover&&(!f.ice||f.ice<=n))
 }
 if(b.cutaway&&b.e===selected&&b.grade!=null&&b.ref?.key==='village-reportroom'){
  b.groups??=[];
  return b.groups[b.grade]??=b.parts.filter(f=>!f.cover&&(f.grade==null||f.grade===b.grade))
 }
 if(b.cutaway&&b.e===selected)return b.interior??=b.parts.filter(f=>!f.cover);
 return b.phases?.findLast(stage=>stage.year<=opts.year)?.parts||b.parts
}
const miniColors=new Map();
function materialTone(f,light,selected){
 const key=[f.color,f.s,light,selected,!!f.ice].join('/');
 if(!miniColors.has(key)){
  const col=parseInt(f.color.slice(1),16),v=[col>>16,(col>>8)&255,col&255];
  let lightRGB=[[1,1,1],[1,.96,.89],[.72,.63,.69],[.24,.31,.44]][light];
  if(selected)lightRGB=[1.09,.98,.79];
  if(f.ice)lightRGB=[.94,1,1.08];
  const rgb=light>=2&&f.color==='#354554'?[255,185,91]:v.map((q,i)=>Math.min(255,Math.round(q*f.s*lightRGB[i])));
  miniColors.set(key,{rgb,hex:'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('')})
 }
 return miniColors.get(key)
}
// The archive viewer works offline and on devices without a WebGL context.
let stamp,stampCtx;
function paintMiniature(ctx,parts,projector,width,height,level,light=0,lit=false,res=1){
 const faces=[];let x0=width,y0=height,x1=0,y1=0;
 for(const f of parts){
  if(f.detail>level)continue;
  const p=f.p.map(projector);
  for(const [x,y] of p){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
  faces.push({p,rgb:materialTone(f,light,lit).rgb})
 }
 x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));
 const w=Math.ceil((Math.min(width,x1)-x0)*res),h=Math.ceil((Math.min(height,y1)-y0)*res);
 if(w<=0||h<=0||w*h>8500000)return;
 if(!stamp){stamp=document.createElement('canvas');stampCtx=stamp.getContext('2d')}
 stamp.width=w;stamp.height=h;
 const pixels=stampCtx.createImageData(w,h),data=pixels.data,depth=new Float32Array(w*h).fill(-Infinity);
 function triangle(a,b,c,rgb){
  const xStart=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),xEnd=Math.min(w,Math.ceil(Math.max(a[0],b[0],c[0])));
  const yStart=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),yEnd=Math.min(h,Math.ceil(Math.max(a[1],b[1],c[1])));
  const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1],det=ux*vy-vx*uy;
  if(Math.abs(det)<.001)return;
  for(let y=yStart;y<yEnd;y++)for(let x=xStart;x<xEnd;x++){
   const dx=x+.5-a[0],dy=y+.5-a[1],u=(dx*vy-dy*vx)/det,v=(dy*ux-dx*uy)/det;
   if(u<-.00001||v<-.00001||u+v>1.00001)continue;
   const i=y*w+x,z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]);
   if(depth[i]>z+.000001)continue;
   depth[i]=z;data[4*i]=rgb[0];data[4*i+1]=rgb[1];data[4*i+2]=rgb[2];data[4*i+3]=255
  }
 }
 for(const f of faces){
  const p=f.p.map(([x,y,d])=>[(x-x0)*res,(y-y0)*res,d]);
  triangle(p[0],p[1],p[2],f.rgb);if(p[3])triangle(p[0],p[2],p[3],f.rgb)
 }
 stampCtx.putImageData(pixels,0,0);
 ctx.drawImage(stamp,x0,y0,w/res,h/res)
}
function mapMiniature(b){
 const [x,y,k]=project(b.x,b.z,b.h),size=b.detailSize*k;
 const parts=b.beltAxis&&b.e===selected&&beltOnMap()?advanceTrays(activeParts(b),t*4.2%24,b.beltAxis):activeParts(b);
 paintMiniature(c,parts,([x,h,z])=>project(x,z,h),W,H,size>116?2:size>28?1:0,opts.light,b.e===selected||!!opts.mark&&b.e.year===opts.year,fast?1:Math.min(2,ratio*1.6));
 if(b.bulbs&&!b.blackout&&opts.light>=2&&b.e===selected&&size>75){
  for(const [x,h,z] of b.bulbs){
   const [u,v,s]=project(x,z,h),r=s*b.laneScale;
   glow(c,u,v,r*3.47,'#ffb03cb0');glow(c,u,v,r*1.11,'#fff6b8fc');
   const [i,j]=project(x,z,.079);
   c.save();c.translate(i,j);c.scale(1,S);glow(c,0,0,r*4.29,'#ffc46086');c.restore()
  }
 }
 hit.push({x,y,b,p:ground(b.p,b.h),f:ground(b.p)});
}
let modelEra,albumIndex=0,albumPhoto=0,orbitYaw=0,orbitPitch=19,orbitZoom=1,albumFrame=0;
function drawPortrait(){
 const board=$('modelPreview');if(!$('architecture').open||!board.clientWidth)return;
 const ref=cityAlbum[albumIndex],m=ref===terminalStudy?photoModel(albumPhoto):makeMiniature(ref.key);
 const faces=ref===terminalStudy?photoSurfaces(albumPhoto):ref.stages?yardFaces(m.surfaces,modelEra):m.surfaces;
 paintPortrait(board,m,ref.key==='ozcrane'?ozLens.frame(faces):(ref.key==='ozcans'&&modelEra===1945||ref.key==='tnflow')?shiftScene.paint(faces):ref.key==='cannery'&&modelEra===1942?beltAnimation.draw(faces):faces,orbitYaw,orbitPitch,orbitZoom)
}
function paintPortrait(board,m,faces,orbitYaw,orbitPitch,orbitZoom){
 const w=board.clientWidth,h=board.clientHeight,sc=Math.min(2,devicePixelRatio||1);
 board.width=Math.round(w*sc);board.height=Math.round(h*sc);
 const q=board.getContext('2d');q.scale(sc,sc);
 const a=Math.cos(orbitYaw*rad),b=Math.sin(orbitYaw*rad),s=Math.sin(orbitPitch*rad),t=Math.cos(orbitPitch*rad);
 const [cx,cy,cz]=m.centre;
 const transform=([x,y,z])=>{x-=cx;z-=cz;y-=cy;const n=-b*x+a*z;return [a*x+b*z,s*n-t*y,t*n+s*y]};
 let l=Infinity,r=-Infinity,top=Infinity,bottom=-Infinity;
 for(const f of m.surfaces)for(const p of f.p){
  const [x,y]=transform(p);l=Math.min(l,x);r=Math.max(r,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
 }
 const k=orbitZoom*Math.min(w*.85/(r-l),h*.72/(bottom-top),w*1.02/Math.max(...m.size));
 const pos=p=>{const [x,y,v]=transform(p);return [w*.5+(x-(l+r)*.5)*k,h*.48+(y-(top+bottom)*.5)*k,v]};
 const [u,v]=pos([cx,0,cz]);
 q.save();q.translate(u,v);q.scale(1,Math.max(.14,s));
 const grad=q.createRadialGradient(0,0,0,0,0,w*.51);
 grad.addColorStop(0,'#5b402946');grad.addColorStop(1,'#75563900');q.fillStyle=grad;q.fillRect(-w,-w,w*2,w*2);q.restore();
 q.fillStyle='#59452e30';q.beginPath();
 for(const f of faces){
  const p=f.p.map(([x,y,z])=>pos([x+y*.52,0,z+y*.3]));
  if(f.detail||f.p.length<3)continue;
  const sum=p.reduce((a,[x,y],j)=>a+x*p[(j+1)%p.length][1]-y*p[(j+1)%p.length][0],0);
  path(q,sum<0?p.reverse():p)
 }
 q.fill();
 paintMiniature(q,faces,pos,w,h,2,0,false,Math.min(2.5,Math.sqrt(3300000/(w*h))));
}
function repaintPortrait(){cancelAnimationFrame(albumFrame);albumFrame=requestAnimationFrame(drawPortrait)}
function selectPhoto(n){
 const ref=cityAlbum[albumIndex];albumPhoto=(n+ref.photos.length)%ref.photos.length;
 const [file,cap]=ref.photos[albumPhoto],src=ref.initial?yardImage(ref,modelEra):file;
 const photoSource={'hall-square.jpg':sources192.archive,'hall-officers.jpg':sources192.officers,'hospital-angle.jpg':sources192.med,'hospital-end.jpg':sources192.museum,'school-115-plan.jpg':['','atlas.html?archive=1#red-hospital@1946']}[src];
 if(photoSource)$('modelSources').href=photoSource[1];
 if(ref.photoYears){
  const year=ref.photoYears[albumPhoto];
  if(year!==modelEra){
   if(year)modelStage(ref,year,true,false);
   else{
    modelEra=null;
    for(const el of $('modelEras').children)el.setAttribute('aria-pressed','false');
    $('modelYear').textContent='Рассмотреть детали';
    history.replaceState(null,'','#architecture/terminal@'+terminalViews[albumPhoto].id)
   }
  }else if(!year)history.replaceState(null,'','#architecture/terminal@'+terminalViews[albumPhoto].id);
  $('modelPlace').textContent='Сергеевка · '+terminalViews[albumPhoto].date;
  $('modelNote').textContent=terminalViews[albumPhoto].note;
  repaintPortrait();
  $('modelSources').href=ref.photoLinks[albumPhoto][1]
 }
 $('refPhoto').src=src;$('refPhoto').alt=ref.title+'. '+cap;$('refCaption').textContent=cap;
 for(const [i,el] of [...$('photoTabs').children].entries())el.setAttribute('aria-pressed',String(i===albumPhoto))
}
function modelStage(ref,year,replace,resetPhoto=true){
 modelEra=ref.stages?yardStage(ref,year)[0]:ref.key==='ozwash'&&year>=1960?year:byId.get(ref.id)?.attestedYears?.includes(year)?year:ref.year;
 const controls=$('modelEras');controls.hidden=!ref.stages;
 for(const el of controls.children)el.setAttribute('aria-pressed',String(+el.dataset.year===modelEra));
 if(ref.initial)selectPhoto(0);
 if(ref.photoYears&&resetPhoto)selectPhoto(Math.max(0,ref.photoYears.indexOf(modelEra)));
 if(ref.stageSources)$('modelSources').href=ref.stageSources[ref.stages.findIndex(([y])=>y===modelEra)][1];
 ozLens.show(ref.key==='ozcrane');
 shiftScene.show(ref.key==='ozcans'&&modelEra===1945,ref.key==='tnflow');
 beltAnimation.select(ref.key==='cannery'&&modelEra===1942);
 if(['bays','stocks'].includes(ref.key))$('modelSources').href=yardYear(modelEra,yardEntry(ref,modelEra).record)[1];
 $('modelYear').textContent='На карте · '+(ref.key==='ozwash'&&modelEra>=1960?'1960-е':ref.periodLabel||modelEra);
 if(replace)history.replaceState(null,'','#architecture/'+ref.key+(ref.stages&&modelEra!==ref.year?'@'+modelEra:''));
 repaintPortrait()
}
function openArchitecture(i=0,replace=true,year){
 const d=$('architecture');
 if(!d.open){
  pause();stopRide();move=null;clearTimeout(saveTimer);
  d.showModal()
 }
 albumIndex=(i+cityAlbum.length)%cityAlbum.length;
 const ref=cityAlbum[albumIndex],entry=byId.get(ref.id);
 $('modelName').textContent=ref.title;$('modelPlace').textContent=ref.place;
 $('modelCount').textContent=String(albumIndex+1).padStart(2,'0')+' / '+String(cityAlbum.length).padStart(2,'0');
 $('modelNote').textContent=ref.text;$('modelBasis').textContent=ref.basis;
 $('modelAnchor').textContent=ref.known?'Контур на карте':ref.photoYears?'По архивным снимкам':ref.yard?'Условная реконструкция':ref.typical?'Условный облик':entry.p?'Контур на карте':'Место приблизительное';
 const stageBar=$('modelEras');stageBar.replaceChildren();
 for(const [date,label] of ref.stages||[]){
  const button=btn(stageBar,date+' · '+label,()=>modelStage(ref,date,true),'phaseButton');
  button.dataset.year=date
 }
 $('enlargePhoto').setAttribute('aria-label',ref.yard?'Увеличить иллюстрацию':'Увеличить архивный снимок');
 const chronology=$('modelDates');chronology.replaceChildren();
 for(const [year,title,id,period] of ref.periods||[]){
  const el=btn(chronology,(period||year)+' · '+title,()=>{d.close();goPlace(byId.get(id||ref.id),year)},'eraLink');
  el.title='Показать на карте'
 }
 $('reference').scrollTop=0;
 if(ref===terminalStudy||ref===canteenRecord)btn(chronology,ref===canteenRecord?'Зал в разрезе':'Снимок рядом с 3D',()=>stationReader.open(ref===canteenRecord?'hall':terminalViews[albumPhoto].id),'eraLink');
 const historyPage=shoreStops.find(p=>p.keys.includes(ref.key));
 if(historyPage)btn(chronology,'Старая карта · '+historyPage.name,()=>coastBook.open(historyPage.id),'eraLink');
 if(historyPage?.id==='ozerpakh')btn(chronology,'Прогулка по берегу',()=>{d.close();openOzCoast(ozStops.reduce((a,b)=>Math.abs(a[0]-modelEra)<=Math.abs(b[0]-modelEra)?a:b)[0])},'eraLink');
 if(ref.stages)btn(chronology,'Сравнить на карте',()=>{d.close();compareYard(ref)},'eraLink');
 const source=ref.source||{rodina:sources192.rodina,rdk:sources192.officers,hospital:sources192.med,council:entry.evidence?.find(a=>a[0].includes('наследия')),kantera:sources192.archive,wood0:['','https://khabr.ru/nikolaevsk-na-amure/str.14'],wood1:['','https://khabr.ru/nikolaevsk-na-amure/str.14'],wood2:sources192.archive,wood3:sources192.archive}[ref.key];
 const link=$('modelSources');
 link.href=source?source[1]:'atlas.html?archive=1#'+entry.id+'@'+ref.year;
 link.textContent=source?'К источнику':'Источники';link.target=source?'_blank':'_self';link.rel='noopener';
 $('photoTabs').replaceChildren();$('photoTabs').hidden=ref.photos.length===1;
 ref.photos.forEach(([src,cap],k)=>btn($('photoTabs'),cap,()=>selectPhoto(k),'photoTab','<img src="'+src+'" alt="'+esc(cap)+'">'));
 if(!ref.initial&&!ref.photoYears)selectPhoto(0);
 for(const [k,el] of [...$('modelIndex').children].entries())el.setAttribute('aria-pressed',String(k===albumIndex));
 $('modelIndex').children[albumIndex].scrollIntoView({block:'nearest',inline:'center'});
 $('modelBody').scrollTop=0;orbitYaw=ref.angle;orbitPitch=ref.pitch||(ref.key==='ped'?29:18);orbitZoom=1;modelStage(ref,year||ref.year,replace)
}
function installArchitecture(){
 const d=$('architecture'),board=$('modelPreview');
 const labels=['Главпочтамт','Каланча','Педучилище','Мореходка','Училище № 12','Лечебница','Музей','Интернат','Родина','Дом культуры','Облисполком','Больница','Кантера, 19','Крыльцо','Сени','Два этажа','Мансарда'];
 cityAlbum.forEach((ref,i)=>{
  const el=btn($('modelIndex'),ref.title,()=>openArchitecture(i),'modelTab','<img src="'+yardImage(ref,ref.year)+'" alt=""><span>'+esc(ref.short||labels[i])+'</span>');
  el.title=ref.title;el.setAttribute('aria-label',ref.title)
 });
 $('modelPrev').onclick=()=>openArchitecture(albumIndex-1);$('modelNext').onclick=()=>openArchitecture(albumIndex+1);
 $('modelClose').onclick=()=>d.close();
 d.onclose=()=>{ozLens.show(false);beltAnimation.select(false);shiftScene.show(false);if(location.hash.startsWith('#architecture'))saveSoon()};
 $('modelYear').onclick=()=>{
  const ref=cityAlbum[albumIndex];
  if(ref===terminalStudy&&!modelEra){stationReader.open(terminalViews[albumPhoto].id);return}
  d.close();goPlace(yardEntry(ref,modelEra),modelEra)
 };
 $('enlargePhoto').onclick=()=>{$('plate').src=$('refPhoto').src;$('plate').alt=$('refPhoto').alt;$('legend').textContent=$('refCaption').textContent;$('album').showModal()};
 $('modelHome').onclick=()=>{orbitYaw=cityAlbum[albumIndex].angle;orbitPitch=cityAlbum[albumIndex].pitch||(cityAlbum[albumIndex].key==='ped'?29:18);orbitZoom=1;repaintPortrait()};
 const zoom=delta=>{orbitZoom=clamp(orbitZoom+delta,.67,2.1);repaintPortrait()};
 $('modelPlus').onclick=()=>zoom(.15);$('modelMinus').onclick=()=>zoom(-.15);
 board.onwheel=e=>{e.preventDefault();zoom(-Math.sign(e.deltaY)*.11)};
 let last=null;
 board.onpointerdown=e=>{last=[e.clientX,e.clientY];board.setPointerCapture(e.pointerId)};
 board.onlostpointercapture=()=>last=null;
 board.onpointermove=e=>{if(!last||!board.hasPointerCapture(e.pointerId))return;orbitYaw+=(e.clientX-last[0])*.49;orbitPitch=clamp(orbitPitch+(e.clientY-last[1])*.35,3,78);last=[e.clientX,e.clientY];repaintPortrait()};
 d.onkeydown=e=>{
  if($('album').open)return;
  const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];
  if(delta){e.preventDefault();orbitYaw+=delta[0];orbitPitch=clamp(orbitPitch+delta[1],3,78);repaintPortrait()}
 };
 addEventListener('resize',()=>{if(d.open)repaintPortrait()});
}
