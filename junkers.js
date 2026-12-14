'use strict';
// F 13, interpreted from the Khabarovsk photograph of СССР-127.
// Local dimensions approximate a long-wing F 13. Nose +x, span z, y up.
const skiPitch=.174, f13Hub=[4.24,1.63];
function f13Tilt([x,y,z],a){
 const c=Math.cos(a),s=Math.sin(a);
 return [x*c-(y-1.6)*s,1.6+x*s+(y-1.6)*c,z]
}
function buildJunkers({polygon,wall,strip,surfaces,spar}){
 const alu='#bcc9ca',silver='#d5dad4',ink='#213a49',enamel='#314e62',blue='#6a8c9b',red='#b34234',dark='#383935',brass='#c28a4c';
 // The corrugated cabin narrows into a box-section rear fuselage.
 const ribs=[[-5.21,1.54,.06,.10],[-4.36,1.55,.18,.23],[-1.21,1.58,.73,.77],[.78,1.58,.744,.77],[1.68,1.53,.67,.53],[2.25,1.53,.55,.44],[3.77,1.61,.46,.39],[4,1.63,.37,.31]];
 const ring=([x,y,w,h])=>[[-1,-.77],[-.71,-1],[.71,-1],[1,-.77],[1,.81],[.8,1],[-.8,1],[-1,.81]].map(([u,v])=>[x,y+v*h,w*u]);
 for(let i=1;i<ribs.length;i++){
  const p=ring(ribs[i-1]),q=ring(ribs[i]);
  for(let j=0;j<8;j++){
   const k=(j+1)%8;
   polygon([p[j],p[k],q[k],q[j]],i>=5?enamel:i===3?silver:alu,[.71,.56,.67,.99,1.05,1.12,.99,.87][j])
  }
 }
 const cap=ring(ribs.at(-1));
 for(let j=0;j<8;j++)polygon([cap[j],cap[(j+1)%8],[4,1.63,0]],ink);
 // A small single-line alphabet for the photographed registration.
 const glyph={'С':'4130100105163645','Р':'06003041423303','-':'0343','1':'022026 0646','2':'01103041420646','7':'004016'};
 function lettering(str,project,w){
  [...str].forEach((ch,n)=>{
   for(const chain of glyph[ch].split(' ')){
    const point=j=>project(n*6+Number(chain[j]),6-Number(chain[j+1]));
    for(let i=2;i<chain.length;i+=2)spar(point(i-2),point(i),w,ink,1)
   }
  })
 }
 function wing(x,y,span,chord,rise,tail=false){
  for(const s of [-1,1]){
   const station=(v,w)=>{const u=x-v*(tail?.16:.36),h=y+rise*v,z=s*v*span*.5;
    return [[-.54,0],[-.26,.092],[.21,.113],[.45,.066],[.5,.008],[.38,-.045],[-.34,-.03],[-.54,-.01]].map(([dx,dy])=>[u+dx*chord*w,h+dy*chord*w*(tail?.54:1),z])
   };
   let p;
   for(const [v,w] of [[0,1],[.23,.99],[.58,.82],[.86,.55],[.95,.42],[.99,.23],[1,.035]]){
    const q=station(v,w);
    if(p)for(let j=0;j<7;j++)polygon([p[j],p[j+1],q[j+1],q[j]],tail?alu:silver,[1,.97,1.09,.92,.72,.74,.66][j]);
    if(!tail&&v>.1){
     spar(q[0],q[1],.017,blue,2);spar(q[1],q[2],.017,blue,2);
     spar(q[2],q[3],.017,blue,2);spar(q[3],q[4],.017,blue,2)
    }
    if(!tail&&v>.5)spar(p[1],q[1],.031,blue,1);
    p=q
   }
  }
 }
 wing(.38,1.06,17.75,3.09,.66);
 wing(-4.23,1.55,4.52,1.66,.08,true);
 // The number is visible on the near wing in the archive view.
 lettering('127',(u,v)=>[-.43+v*.174,1.06+.66*(3.28+u*.247)/8.875+.325-.009*u,3.28+u*.247],.096);
 for(const side of [-1,1]){
  const z=side*.035;
  const edge=[[-5.24,1.43],[-5.16,2.4],[-4.97,2.83],[-4.55,2.91],[-4.19,2.84],[-3.61,1.64],[-4.75,1.16]];
  for(let i=1;i<edge.length;i++)polygon([[-4.55,1.79,z],[...edge[i-1],z],[...edge[i],z]],i===2?alu:silver);
  spar([-4.67,1.42,z],[-4.58,2.86,z],.042,blue);
  for(let i=0;i<6;i++)spar([-5.13,1.78+i*.15,z],[-4.45,1.78+i*.15,z],.011,blue,2);
  const at=(x,y,p=.011)=>[x,y,side*(p+(x< -1.21?.73+.55*(x+1.21)/3.15:.73+.014*(x+1.21)/1.99))];
  for(let i=-5;i<6;i++){
   spar(at(-4.36,1.55+i*.032),at(-1.21,1.58+i*.105),.011,blue,2);
   spar(at(-1.21,1.58+i*.105),at(.78,1.58+i*.105),.01,blue,2)
  }
  lettering('СССР-127',(u,v)=>at(side>0?-4.12+u*.06:-1.36-u*.06,1.42+.062*v,.036),.047);
  for(const [a,b] of [[-.99,-.48],[-.34,.16],[.27,.71]]){
   const pane=(m,z,c)=>polygon([at(a-m,1.52-m,z),at(b+m,1.52-m,z),at(b+m,2.108+m,z),at(a-m,2.108+m,z)],c,1,0);
   pane(.036,.024,enamel);pane(0,.032,ink);
   polygon([at(a,2.1,.04),at(b,2.1,.04),at(a,1.56,.04)],blue,1,1)
  }
  for(const x of [-1.12,-.40])spar(at(x,1.04,.046),at(x,2.19,.046),.022,enamel,1);
  spar(at(-1.05,1.43,.047),at(-.92,1.43,.047),.048,brass);
  // Nose, pilot's cockpit, windscreen and exhaust.
  polygon([[.83,1.79,.749*side],[1.67,1.74,.69*side],[1.61,2.1,.66*side],[.83,2.17,.73*side]],ink);
  spar([1.66,1.77,.68*side],[1.52,2.23,.63*side],.047,silver);
  const e=side*.5;
  for(let i=0;i<8;i++)spar([2.57+i*.132,1.54,e],[2.62+i*.132,1.87,e],.033,alu,2);
  spar([2.18,1.79,side*.6],[3.71,1.82,e],.087,dark);
  spar([2.18,1.79,side*.6],[2,1.56,side*.79],.087,dark)
 }
 polygon([[1.67,1.8,-.67],[1.67,1.8,.67],[1.52,2.22,.63],[1.52,2.22,-.63]],blue);
 strip(1.94,0,.49,1.08,1.9,.13,enamel);
 strip(3.21,0,1.14,.55,1.92,.17,dark);
 strip(4.09,0,.34,.21,1.53,.21,brass);
 const [x0,y0]=f13Hub;
 for(const s of [-1,1]){
  const pt=(r,w)=>[x0,y0+s*r,s*(.42*r+w)];
  const blade=[pt(.02,-.059),pt(.89,-.113),pt(1.12,-.038),pt(1.14,.061),pt(.84,.122),pt(.03,.05)];
  polygon([blade[0],blade[1],blade[4],blade[5]],'#855435');surfaces.at(-1).propeller=true;
  polygon(blade.slice(1,5),brass);surfaces.at(-1).propeller=true;
 }
 for(const face of surfaces)face.p=face.p.map(p=>f13Tilt(p,skiPitch));
 // Skis rest level. The tail skid and the two pairs of struts carry the body.
 for(const s of [-1,1]){
  const z=s*1.07;
  wall(1.32,z,2.5,.41,.002,.091,'#9b683f');
  for(const w of [-.13,.13]){
   spar([2.49,.044,z+w],[2.91,.146,z+w],.15,'#a07049');
   spar([2.91,.146,z+w],[3.05,.26,z+w],.13,'#b17f53')
  }
  for(const x of [.25,2.19]){
   spar(f13Tilt([x,1.04,s*.446],skiPitch),[1.45,.17,z],.084,enamel,0);
   spar([1.45,.17,z],[x,.086,z],.057,ink)
  }
  spar([1.56,.68,z*.85],[2.9,.18,z],.023,ink,2);
  strip(1.42,z,.66,.23,.09,.16,dark)
 }
 spar([1.45,.17,-1.07],[1.45,.17,1.07],.087,enamel,0);
 spar([-4.17,.6,0],[-4.65,.057,0],.094,enamel,0);
 wall(-4.76,0,.76,.14,.002,.08,brass)
}
