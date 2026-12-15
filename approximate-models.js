// Schematic objects use their own positions; survey coordinates stay available to the evidence layer.
function makeApproximateModels(T, entries, addBuilding, scene) {
 const groups = new Map(), models = new Map();
 for (const e of new Set(entries)) {
  if (e.p || e.sharedModel || e.noStructure) continue;
  // A deliberately placed sketch may share its site with another historical stage.
  const key = e.sketch ? 'sketch/'+e.id : [e.sheet || 'city', ...e.xy].join('/');
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(e);
 }
 const blocks = new Map(), inks = new Map();
 function block(group,w,h,d,x,y,z,color) {
  const size = [w,h,d].join('/');
  if (!blocks.has(size)) blocks.set(size,new T.BoxGeometry(w,h,d));
  if (!inks.has(color)) inks.set(color,new T.MeshStandardMaterial({color,roughness:1}));
  const mesh = new T.Mesh(blocks.get(size),inks.get(color));
  mesh.position.set(x,y+h/2,z);
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
 }
 function symbol(e,x,z,kind) {
  const g = new T.Group(); g.position.set(x,.025,z);
  const wood=0xb39572, dark=0x6a766a, pale=0xd6c6a9;
  let h=.24;
  if (kind==='quay') {
   block(g,1.1,.10,.46,0,.14,0,wood);
   for(const a of [-.42,.42]) for(const b of [-.15,.15]) block(g,.08,.14,.08,a,0,b,dark);
  } else if (kind==='tower') {
   block(g,.46,.12,.43,0,0,0,pale); block(g,.16,.49,.15,0,.12,0,wood);
   block(g,.38,.07,.29,0,.58,0,dark);h=.65;
  } else if (kind==='ground') {
   block(g,.91,.055,.56,0,0,0,wood);
   for(const b of [-.18,0,.18]) block(g,.78,.045,.065,0,.055,b,dark);
   h=.1;
  } else if (kind==='route') {
   block(g,1.18,.065,.16,0,0,0,wood);
   for(const a of [-.51,.51]) block(g,.09,.19,.09,a,.05,0,dark);
  } else {
   for(const a of [-.40,.40]) block(g,.07,.10,.46,a,0,0,wood);
   for(const b of [-.2,.2]) block(g,.80,.10,.06,0,0,b,wood);
   h=.10;
  }
  for(const mesh of g.children) {mesh.userData.id=e.id;mesh.userData.symbolInk=mesh.material.color.getHex()}
  scene.add(g);
  return {e,g,h,top:h,width:1.15,depth:.56,cap:null,amount:0};
 }
 for (const group of groups.values()) {
  // A compact spiral keeps distinct records at one locality individually selectable.
  const gap = Math.min(1.48,...group.map(e=>(e.radius || 5)*.81/Math.sqrt(group.length)));
  const scale = group.length>1 ? Math.min(1,gap/1.26) : 1;
  group.sort((a,b)=>(a.year||9999)-(b.year||9999)||String(a.id).localeCompare(String(b.id)));
  for (const [i,e] of group.entries()) {
   const angle=i*2.39996323, distance=gap*Math.sqrt(i);
   const [u,v]=e.sketch||e.xy;
   const x=u+distance*Math.cos(angle), z=v+distance*Math.sin(angle);
   const name=e.name.split(' · ').at(-1).toLowerCase();
   let kind='house';
   if (!e.id.startsWith('block-')) {
    if (/ходатайств|проект|план (строительств|механизац)|участ(ок|ки) под/.test(name)) kind='plan';
    else if (/мост|причал|пристань|морской порт|сухой док|плавучий док|слип/.test(name)) kind='quay';
    else if (/памятник|обелиск|маяк|подстанци|вышка/.test(name)) kind='tower';
    else if (/площадк|аэродром|полос[ауы]|сенокос|городской сад|парк|пляж|каток|сквер|поход|место посадки|место высадки/.test(name)) kind='ground';
    else if (/дорог|линия |лэп|кабел|нефтепровод|теплотрасс|маршрут|трасса/.test(name)) kind='route';
   }
   let m;
   if (kind==='house') {
    const industrial=/рыбобаз|завод|фабрик|склад|гараж|цех|ферм|мастерск/.test(name);
    const w=industrial ? .97 : .70, d=industrial ? .48 : .40;
    const corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2],[-w/2,-d/2]];
    m=addBuilding(e,corners.map(([u,v])=>[x+u,z+v]));
    m.g.scale.x=m.g.scale.z=scale;
   } else { m=symbol(e,x,z,kind);m.g.scale.x=m.g.scale.z=scale }
   m.elevationScale=Math.max(.56,scale);m.approximate=true;m.g.visible=false;
   models.set(e,m);
  }
 }
 return models;
}
