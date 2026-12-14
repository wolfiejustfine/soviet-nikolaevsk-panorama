let yearSpreadState=null;

// Fit the actual building extents in camera space, including unfolded walls and roof height.
function constructionBounds(models,yaw,pitch,aspect,minHalf){
 const co=Math.cos(yaw),si=Math.sin(yaw),tilt=Math.sin(pitch);
 let left=Infinity,right=-Infinity,top=-Infinity,bottom=Infinity;
 for(const m of models){
  const x=m.g.position.x,z=m.g.position.z;
  const u=x*co-z*si,v=(x*si+z*co)*tilt;
  const pad=1.46*(Math.hypot(m.width,m.depth)/2+m.h+m.depth*.6)+.6;
  left=Math.min(left,u-pad);right=Math.max(right,u+pad);
  top=Math.max(top,v+pad*tilt);bottom=Math.min(bottom,v-pad*tilt-(m.top+.4)*2.14*Math.cos(pitch));
 }
 const u=(left+right)/2,v=(top+bottom)/(2*tilt);
 return {x:u*co+v*si,z:-u*si+v*co,half:Math.max(minHalf,(right-left)*.62/aspect,(top-bottom)*.62)};
}
function clearYearSpread(){
 if(!yearSpreadState)return;
 yearSpreadState=null;
 $('yearSpread').hidden=true;
 for(const id of ['yearPins','yearList','yearInsets'])$(id).replaceChildren();
}
function updateYearSpread(shot,date,mainSheet){
 clearYearSpread();
 if(!shot||(shot.places.length<2&&(survey.sheets[shot.subject.e.sheet]||city)===mainSheet))return;
 const places=shot.places,groups=new Map(),pins=[];
 $('yearSpread').hidden=false;
 $('yearSpreadTitle').textContent='Планы строек · '+date;
 for(const [i,e] of places.entries()){
  const base=survey.sheets[e.sheet]||city;
  if(!groups.has(base))groups.set(base,[]);
  groups.get(base).push(e);
  const card=document.createElement('article'),number=document.createElement('span');
  const title=document.createElement('h3'),town=document.createElement('p');
  const [locality,address]=e.registryAddress?.split(' · ')||[];
  title.textContent=e.name===e.registryAddress?address:e.name;
  town.textContent=[e.name===e.registryAddress?'Жилой дом':null,locality||(base===city?'Николаевск-на-Амуре':base.name),address&&!title.textContent.includes(address)?address:null].filter(Boolean).join(' · ');
  number.textContent=String(i+1);card.append(number,title,town);$('yearList').append(card);
  if(base===mainSheet){
   const pin=number.cloneNode(true);$('yearPins').append(pin);pins.push({e,pin});
  }
 }
 const insets=[];
 for(const [base,entries] of groups){
  if(base===mainSheet)continue;
  const figure=document.createElement('figure'),caption=document.createElement('figcaption'),canvas=document.createElement('canvas');
  caption.textContent=base===city?'Николаевск-на-Амуре':base.name;
  figure.append(canvas,caption);$('yearInsets').append(figure);
  insets.push(makeConstructionInset(canvas,base,shot.models.filter(m=>entries.includes(m.e)),entries,places));
 }
 yearSpreadState={pins,insets};
}
function makeConstructionInset(canvas,base,models,entries,places){
 const w=canvas.width=360,h=canvas.height=148;
 const view=new T.OrthographicCamera(-1,1,1,-1,.1,2200),angle=-.22,tilt=.84;
 const fit=constructionBounds(models,angle,tilt,w/h,4);
 view.left=-fit.half*w/h;view.right=-view.left;view.top=fit.half;view.bottom=-fit.half;
 view.position.set(fit.x+1000*Math.sin(angle)*Math.cos(tilt),1000*Math.sin(tilt),fit.z+1000*Math.cos(angle)*Math.cos(tilt));
 view.lookAt(fit.x,0,fit.z);view.updateProjectionMatrix();view.updateMatrixWorld();
 const bg=document.createElement('canvas');bg.width=w;bg.height=h;
 const b=bg.getContext('2d'),v=new T.Vector3();
 function point(x,y,z){v.set(x,y,z).project(view);return [(1+v.x)*w/2,(1-v.y)*h/2]}
 const origin=point(0,0,0),x=point(1,0,0),z=point(0,0,1);
 b.fillStyle='#ede0c7';b.fillRect(0,0,w,h);
 b.setTransform(x[0]-origin[0],x[1]-origin[1],z[0]-origin[0],z[1]-origin[1],...origin);
 function path(points){b.beginPath();points.forEach(([u,v],i)=>i?b.lineTo(u,v):b.moveTo(u,v))}
 b.strokeStyle='#aa977b';b.lineWidth=fit.half/h*2;
 for(const [, ,road] of base.roads||[]){path(road);b.stroke()}
 b.fillStyle='#c7b798';for(const poly of base.footprints||[]){path(poly);b.fill()}
 const ctx=canvas.getContext('2d');
 return ()=>{
  ctx.drawImage(bg,0,0);ctx.fillStyle='rgba(53,42,30,.04)';ctx.fillRect(0,0,w,h);
  const faces=[];
  for(const m of models){
   for(const mesh of m.g.children){
    if(!mesh.visible)continue;
    const pos=mesh.geometry.attributes.position,idx=mesh.geometry.index;
    const pts=Array.from({length:pos.count},(_,i)=>new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).project(view));
    for(let i=0;i<(idx?.count||pos.count);i+=3){
     const vs=[0,1,2].map(j=>pts[idx?idx.getX(i+j):i+j]);
     const shade=mesh===m.cap||m.fold?.panels.slice(4).includes(mesh)?'#98553f':mesh.userData.construction?'#927453':'#cfbda0';
     faces.push({vs,shade,depth:vs[0].z+vs[1].z+vs[2].z});
    }
   }
  }
  faces.sort((a,b)=>b.depth-a.depth);
  for(const {vs,shade} of faces){
   ctx.beginPath();vs.forEach((v,i)=>{const x=(v.x+1)*w/2,y=(1-v.y)*h/2;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});
   ctx.closePath();ctx.fillStyle=shade;ctx.fill();
  }
  ctx.font='bold 17px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
  for(const e of entries){
   const [x,y]=point(e.xy[0],0,e.xy[1]);ctx.fillStyle='#8c382a';ctx.beginPath();ctx.arc(x,y-12,9,0,2*Math.PI);ctx.fill();
   ctx.fillStyle='#fff5df';ctx.fillText(String(places.indexOf(e)+1),x,y-12);
  }
 };
}
function renderYearSpread(){
 if(!yearSpreadState)return;
 if($('yearSpread').open)for(const draw of yearSpreadState.insets)draw();
 const w=stage.clientWidth,h=stage.clientHeight;
 for(const {e,pin} of yearSpreadState.pins){
  const [x,y]=screen(e.xy[0],.4,e.xy[1]);
  pin.hidden=x<5||x>w-5||y<8||y>h;
  pin.style.left=x+'px';pin.style.top=y+'px';
 }
}
