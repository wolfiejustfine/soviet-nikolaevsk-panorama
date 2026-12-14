/* Paper relief and silhouettes for browsers using the Canvas2D renderer. */
function createCanvasScenery(T, terrain, port) {
 function path(rings){
  const p=new Path2D();
  for(const ring of rings){ring.forEach(([x,z],i)=>i?p.lineTo(x,z):p.moveTo(x,z));p.closePath()}
  return p;
 }
 const contours=terrain.layers.map(polygons=>polygons.map(path));
 const tones=['#e3cfac','#e9d8b8','#efdfc2','#e8d5b3'];
 const treeStamp=makeSpruceStamps(T);
 const register=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
 port.updateMatrixWorld(true);
 const harbor=[];
 for(const mesh of port.children){
  const pos=mesh.geometry.attributes.position;
  for(let i=0;i<pos.count;i+=3){
   const points=[0,1,2].map(n=>new T.Vector3().fromBufferAttribute(pos,i+n).applyMatrix4(mesh.matrixWorld));
   const normal=a.subVectors(points[1],points[0]).cross(b.subVectors(points[2],points[0])).normalize();
   const color=mesh.material.color.clone().multiplyScalar(.78+.18*normal.y-.13*normal.x).getStyle();
   harbor.push({points,color});
  }
 }
 return {
  ground(c,screen,step){
   const o=screen(0,0,0),x=screen(1,0,0),z=screen(0,0,1);
   c.save();
   for(const [i,paths] of contours.entries()){
    const top=screen(0,(i+1)*step,0),side=screen(.035,(i+.16)*step,.045);
    c.setTransform(x[0]-o[0],x[1]-o[1],z[0]-o[0],z[1]-o[1],...side);
    c.fillStyle='#c2ab8b';c.strokeStyle='#a48c6f';c.lineWidth=.055;for(const p of paths){c.fill(p,'evenodd');c.stroke(p)}
    c.setTransform(x[0]-o[0],x[1]-o[1],z[0]-o[0],z[1]-o[1],...top);
    c.fillStyle=paperFill(c,'rag-paper',tones[i%tones.length],5.8);
    for(const p of paths)c.fill(p,'evenodd');
    c.save();c.fillStyle=forestFloor.pattern(c);c.globalAlpha=.66;
    for(const p of paths)c.fill(p,'evenodd');
    c.globalAlpha=1;c.fillStyle=forestFloor.landuse.pattern(c);
    for(const p of paths)c.fill(p,'evenodd');
    c.restore();
    c.fillStyle=i%2?'#ccb18a19':'#a4845f1c';c.strokeStyle='#f9ebce';c.lineWidth=.065;
    for(const p of paths){c.fill(p,'evenodd');c.stroke(p)}
   }
   c.restore();
  },
  forest(c,screen,step,w,h,unitsPerPixel,yaw,pitch){
   if(unitsPerPixel>8)return;
   const items=[];
   for(let i=0;i<woodland.length;i++){
    const [x,z,level,height,color]=woodland[i],base=screen(x,level*step,z),px=height/unitsPerPixel;
    if(px<.65||base[0]<-px||base[0]>w+px||base[1]<-px||base[1]>h+2*px)continue;
    items.push({x:base[0],y:base[1],px,color,variant:i%4});
   }
   items.sort((a,b)=>a.y-b.y);
   c.fillStyle='#4a4b3830';c.beginPath();
   for(const {x,y,px} of items){c.moveTo(x+px*.45,y);c.ellipse(x+px*.26,y,px*.52,px*.14,-.12,0,Math.PI*2)}c.fill();
   for(const {x,y,px,variant,color} of items){
    const stamp=treeStamp(yaw,pitch,variant,color),k=px/56;
    c.drawImage(stamp,x-32*k,y-86*k,64*k,108*k);
   }
  },
  shadows(c,screen,models,w,h){
   c.fillStyle='#66564136';c.beginPath();
   for(const {g,top,fold} of models){
    if(!g.visible)continue;
    const mesh=g.children[0],box=mesh?.geometry.parameters;if(!box?.width)continue;
    const [cx,cy]=screen(g.position.x,0,g.position.z);
    if(cx < -100||cx>w+100||cy < -100||cy>h+100)continue;
    if(fold){
     // Cast each moving panel onto the paper, using the same light as the finished house.
     for(const panel of fold.panels){
      if(!panel.visible)continue;
      const pos=panel.geometry.attributes.position;
      const corners=pos.count===3?[0,1,2]:[0,1,3,5,4,2];
      const shadow=corners.map(i=>{
       const v=register.fromBufferAttribute(pos,i).applyMatrix4(panel.matrixWorld);
       return screen(v.x+v.y*.7,0,v.z+v.y*.24);
      });
      const area=shadow.reduce((sum,[x,y],i)=>{const [u,v]=shadow[(i+1)%shadow.length];return sum+x*v-y*u},0);
      if(area<0)shadow.reverse();
      shadow.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
     }
     continue;
    }
    const ht=top*g.scale.y,points=[];
    for(const dx of [-box.width/2,box.width/2])for(const dz of [-box.depth/2,box.depth/2]){
     const v=new T.Vector3(dx,0,dz).applyMatrix4(mesh.matrixWorld);
     points.push(screen(v.x,0,v.z),screen(v.x+ht*.7,0,v.z+ht*.24));
    }
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    const hull=[];
    for(const ordered of [points,points.slice().reverse()]){
     const chain=[];for(const pt of ordered){while(chain.length>1&&cross(chain.at(-2),chain.at(-1),pt)<=0)chain.pop();chain.push(pt)}
     hull.push(...chain.slice(0,-1));
    }
    hull.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
   }
   c.fill();
  },
  facades(faces,mesh,camera){
   const {width:w,depth:d,height:h}=mesh.geometry.parameters,eye=mesh.worldToLocal(camera.position.clone());
   for(const front of [true,false]){
    const facing=front?eye.z:eye.x,side=Math.sign(facing);
    const fixed=side*(front?d:w)/2,span=(front?w:d)/2;
    if(Math.abs(facing)<=Math.abs(fixed))continue;
    const tile=mesh.material[front?(side>0?4:5):(side>0?0:1)].map.image;
    const pts=[[-span,h/2],[span,h/2],[-span,-h/2],[span,-h/2]].map(([u,y])=>{
     const v=front?new T.Vector3(u*side,y,fixed):new T.Vector3(fixed,y,-u*side);
     return v.applyMatrix4(mesh.matrixWorld).project(camera);
    });
    const normal=new T.Vector3(front?0:side,0,front?side:0).transformDirection(mesh.matrixWorld);
    faces.push({tile,pts,depth:pts.reduce((a,v)=>a+v.z,0)*.75,shade:.08+.22*Math.max(0,normal.x)});
   }
  },
  roof(faces,cap,camera){
   const {x,z,ridge}=cap.userData.slope,eye=cap.worldToLocal(camera.position.clone());
   for(const side of [-1,1]){
    if(eye.y-ridge+side*eye.z*ridge/z<=0)continue;
    const pts=[[-x,ridge,0],[x,ridge,0],[-x,0,side*z],[x,0,side*z]].map(p=>new T.Vector3(...p).applyMatrix4(cap.matrixWorld).project(camera));
    const normal=new T.Vector3(0,z,ridge*side).transformDirection(cap.matrixWorld);
    faces.push({tile:cap.material.map.image,pts,depth:pts.reduce((a,v)=>a+v.z,0)*.75,shade:.03+.22*Math.max(0,normal.x)});
   }
  },
  drawWall(c,{tile,pts,shade,band},w,h){
   const [a,b,d]=pts.map(v=>[(v.x+1)*w/2,(1-v.y)*h/2]);
   c.save();c.setTransform((b[0]-a[0])/tile.width,(b[1]-a[1])/tile.width,(d[0]-a[0])/tile.height,(d[1]-a[1])/tile.height,...a);
   if(band===undefined)c.drawImage(tile,0,0);
   else c.drawImage(tile,0,band*tile.height/2,tile.width,tile.height/2,0,0,tile.width,tile.height);
   c.fillStyle='rgba(77,59,40,'+shade+')';c.fillRect(0,0,tile.width,tile.height);c.restore();
  },
  houses(c,screen,base,w,h){
   if(!base)return;
   c.fillStyle='#b6a58a';const dark=new Path2D(),light=new Path2D(),a=base.instanceMatrix.array;
   for(let i=0;i<base.count;i++){
    const n=i*16,x=a[n+12],z=a[n+14],top=screen(x,a[n+5],z);
    if(top[0]<-8||top[0]>w+8||top[1]<-8||top[1]>h+8)continue;
    const dx=a[n]/2,dz=a[n+2]/2,ex=a[n+8]/2,ez=a[n+10]/2;
    const l=screen(x-dx,a[n+5],z-dz),r=screen(x+dx,a[n+5],z+dz);
    for(const [side,p] of [[1,dark],[-1,light]]){
     const u=screen(x+dx+side*ex,.025,z+dz+side*ez),v=screen(x-dx+side*ex,.025,z-dz+side*ez);
     p.moveTo(...l);p.lineTo(...r);p.lineTo(...u);p.lineTo(...v);p.closePath();
    }
   }
   c.fill(dark);c.fillStyle='#c8b99d';c.fill(light);
  },
  harbor(faces,camera){
   for(const {points,color} of harbor){
    const pts=points.map(p=>register.copy(p).project(camera).clone());
    faces.push({pts,color,depth:pts[0].z+pts[1].z+pts[2].z});
   }
  }
 };
}
