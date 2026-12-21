/* Fluselo-Globus: 3D-Modelle. Echte Gebäude kommen aus den Stadtdateien, hier stehen Wahrzeichen, Möbel und die einfache Figur. */
import * as THREE from '../vendor/three.module.min.js';
export {THREE};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const mats=new Map();
export const mat=(c,o)=>{const k=c+JSON.stringify(o||0);if(!mats.has(k))mats.set(k,new THREE.MeshLambertMaterial({color:c,...o}));return mats.get(k)};
const glow=c=>mat(c,{emissive:c,emissiveIntensity:.7});
export function mesh(geo,c,x=0,y=0,z=0,o){const m=new THREE.Mesh(geo,typeof c==='object'&&c.isMaterial?c:mat(c,o));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;return m}
const box=(w,h,d,c,x=0,y=0,z=0,o)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y+h/2,z,o);
const cyl=(r1,r2,h,c,x=0,y=0,z=0,n=16,o)=>mesh(new THREE.CylinderGeometry(r1,r2,h,n),c,x,y+h/2,z,o);
const ball=(r,c,x=0,y=0,z=0,o)=>mesh(new THREE.SphereGeometry(r,18,14),c,x,y,z,o);
const grp=(...a)=>{const g=new THREE.Group();if(a.length)g.add(...a.flat());return g};

/* Fachwerkturm aus Balken: Eiffelturm und Tokyo Tower */
function lattice(ys,ws,colorAt,t){
  const beams=[];
  const add=(a,b,k,c)=>beams.push([a,b,k,c]);
  for(let i=0;i<ys.length-1;i++){
    const y0=ys[i],y1=ys[i+1],a=ws[i],b=ws[i+1],c=colorAt(i,ys.length),k=t*(1-.55*i/ys.length);
    const lo=[V(-a,y0,-a),V(a,y0,-a),V(a,y0,a),V(-a,y0,a)],hi=[V(-b,y1,-b),V(b,y1,-b),V(b,y1,b),V(-b,y1,b)];
    for(let s=0;s<4;s++){
      const n=(s+1)%4;add(lo[s],hi[s],k*1.7,c);
      if(i>=2){add(lo[s],hi[n],k*.7,c);add(lo[n],hi[s],k*.7,c)}
      if(i>=1)add(hi[s],hi[n],k,c);
    }
  }
  const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial(),beams.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),up=V(0,1,0),col=new THREE.Color();
  beams.forEach(([a,b,k,c],i)=>{const d=b.clone().sub(a),l=d.length();q.setFromUnitVectors(up,d.normalize());m.compose(a.clone().add(b).multiplyScalar(.5),q,V(k,l,k));im.setMatrixAt(i,m);im.setColorAt(i,col.set(c))});
  im.castShadow=true;return im;
}
export const LM={
  /* Maße in 10 Metern */
  eiffel(){
    const c='#8a6a4c',ys=[0,2.6,5.7,8.6,11.6,14.6,17.6,20.6,23.6,27.6],ws=[6.2,4.7,3.4,2.5,1.75,1.35,1.02,.78,.6,.42];
    const g=grp(lattice(ys,ws,()=>c,.42),box(7.6,.5,7.6,c,0,5.5,0),box(4.3,.5,4.3,c,0,11.4,0),box(1.5,.7,1.5,c,0,27.4,0),cyl(.06,.2,4.6,c,0,28,0,8));
    [0,1,2,3].forEach(i=>{const a=new THREE.Mesh(new THREE.TorusGeometry(3.7,.22,6,20,Math.PI),mat(c)),h=new THREE.Group();a.position.set(0,1.4,4.9);a.rotation.x=-.32;h.add(a);h.rotation.y=i*Math.PI/2;g.add(h)});
    [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,z])=>g.add(box(2.4,.7,2.4,'#b9ab95',x*6.2,0,z*6.2)));
    g.rotation.y=Math.PI/4;return g},
  tokyotower(){
    const o='#f0532d',w='#f6f4f0',ys=[0,2.4,5,8,11.2,14.5,17.6,20.6,23.6,25.6],ws=[4.2,3.1,2.3,1.75,1.4,1.12,.9,.72,.55,.42];
    return grp(lattice(ys,ws,i=>[o,o,o,w,o,o,w,o,w,o][i]||o,.38),box(3.4,1.5,3.4,w,0,14.2,0),box(3.5,.35,3.5,'#5b7f98',0,14.8,0),box(1.6,.9,1.6,w,0,24.6,0),cyl(.08,.3,7.4,o,0,25.8,0,8),box(6.2,1.8,6.2,'#d8d5ce',0,0,0))},
  fernsehturm(){
    const c='#d6d7d9';return grp(cyl(.45,.8,20.6,c,0,0,0,20),cyl(.8,1.6,2,c,0,0,0,20),ball(1.6,mat('#c3ccd4',{emissive:'#27313a'}),0,21.6,0),cyl(1.64,1.64,.35,'#5d6c78',0,21.2,0,24),cyl(.42,.5,3,c,0,22.8,0,12),cyl(.22,.32,4,'#e14a3a',0,25.6,0,10),cyl(.16,.22,3.4,'#f3f3f3',0,29.4,0,10),cyl(.05,.14,3.8,'#e14a3a',0,32.8,0,8))},
  empire(){
    const c='#c8b79c',d='#b5a388';return grp(box(8,2.6,4.6,c),box(6.4,6,4,d,0,2.6,0),box(5.2,20,3.2,c,0,8,0),box(4.2,4,2.6,d,0,28,0),box(2.4,2.6,1.8,c,0,32,0),cyl(.5,.8,3.4,'#dcdcdc',0,34.6,0,12),cyl(.05,.16,6,'#dcdcdc',0,38,0,8))},
  pyramide(s=1){const m=mesh(new THREE.ConeGeometry(16.3*s,13.9*s,4),'#d9bc86',0,6.95*s,0);m.rotation.y=Math.PI/4;return m},
  pyramiden(){const a=LM.pyramide(1),b=LM.pyramide(.9),c=LM.pyramide(.48);b.position.x=-26;b.position.z=18;c.position.x=-44;c.position.z=36;const g=grp(a,b,c);g.children.forEach(m=>m.position.x+=20);return g},
  opera(){
    const shell=(L,W,H)=>{const nu=14,nv=12,p=[],ix=[];
      for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,v=j/nv*2-1,k=1-Math.pow(Math.abs(v),1.5);p.push(v*W*Math.pow(u,.55),H*Math.pow(u,.62)*k,-(L*u+.42*L*k*u*u))}
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
      const m=new THREE.Mesh(g,mat('#fbf8f0',{side:THREE.DoubleSide,emissive:'#3a3833'}));m.castShadow=true;return m};
    const row=(s)=>{const g=new THREE.Group();[[4.6,2.7,6.2,-2.6],[4.4,2.4,4.9,.6],[3.9,2,3.6,3.6]].forEach(([l,w,h,z])=>{const m=shell(l,w,h);m.position.z=z+1.6;g.add(m)});const b=shell(3.4,2.1,3.5);b.rotation.y=Math.PI;b.position.z=4.6;g.add(b);g.scale.setScalar(s);return g};
    const a=row(1.08),b=row(.92),c=row(.42);a.position.set(-2.9,1.2,-1);a.rotation.y=.1;b.position.set(3,1.2,0);b.rotation.y=-.1;c.position.set(-6.2,1.2,6.4);
    return grp(box(13.5,1.2,17,'#c9a98a',0,0,0),box(12.4,.3,4.4,'#d8bb9d',0,0,10),a,b,c)},
  maracana(){
    const g=new THREE.Group(),lat=(p,c)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),56),mat(c,{side:THREE.DoubleSide}));m.castShadow=m.receiveShadow=true;return m};
    g.add(lat([[7.2,.1],[12.4,2.2],[13.6,2.9]],'#3f7fc4'),lat([[10.6,1.45],[12.9,2.55]],'#f2c230'),lat([[14.2,0],[14.2,2.8],[13.6,3]],'#d9dcde'),lat([[14.6,3],[8.6,3.45],[8.5,3.3],[14.6,2.8]],'#f7f7f4'),mesh(new THREE.CylinderGeometry(8.2,8.2,.12,48),'#4e9c4a',0,.06,0));
    const f=box(7,.05,10.4,'#5cb356',0,.13,0),l=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6.4,.02,9.8)),new THREE.LineBasicMaterial({color:'#fff'}));l.position.y=.22;
    g.add(f,l);g.scale.set(.96,1,1.08);return g},
  sonde(){return grp(ball(1,'#fff'))}
};

/* Möbel für die Räume. Boden bei y=0, Vorderseite +z, Maße in Metern */
const top_=(w,d,c,h=.76)=>grp(box(w,.06,d,c,0,h,0),...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>box(.07,h,.07,c,x*(w/2-.08),0,z*(d/2-.08))));
export const PROP={
  schreibtisch(){const g=grp(top_(1.6,.8,'#b98556'),box(.8,.5,.05,'#22242e',0,.95,-.18),box(.74,.44,.02,glow('#4f7cff'),0,.98,-.145),box(.08,.18,.08,'#22242e',0,.8,-.2),box(.5,.02,.18,'#dfe2ea',0,.82,.14));g.add(box(.5,.06,.5,'#3b4a7a',0,.46,.75),box(.5,.55,.06,'#3b4a7a',0,.5,1),cyl(.04,.04,.46,'#555',0,0,.75,8));return g},
  tafel(){return grp(box(1.9,1.2,.07,'#f7f7f2',0,.95,0),box(2,.06,.1,'#8a6a4c',0,.92,0),box(2,.06,.1,'#8a6a4c',0,2.13,0),box(.06,2.1,.06,'#8a6a4c',-.9,0,-.05),box(.06,2.1,.06,'#8a6a4c',.9,0,-.05),box(.4,.4,.02,'#ffd34d',-.55,1.55,.05),box(.4,.4,.02,'#ff8a70',0,1.55,.05),box(.4,.4,.02,'#7fd8b4',.55,1.55,.05),box(1.3,.05,.02,'#c4c7d2',0,1.3,.05),box(1.3,.05,.02,'#c4c7d2',0,1.15,.05))},
  sofa(){const c='#e0694f';return grp(box(1.8,.42,.8,c),box(1.8,.55,.22,c,0,.4,-.32),box(.22,.62,.8,c,-.9,0,0),box(.22,.62,.8,c,.9,0,0),box(.5,.36,.14,'#ffd34d',-.45,.46,-.12))},
  kleidung(){const g=grp(cyl(.03,.03,1.6,'#9aa0ad',-.8,0,0,8),cyl(.03,.03,1.6,'#9aa0ad',.8,0,0,8),box(1.7,.04,.04,'#9aa0ad',0,1.58,0));['#e84a4a','#2f6fe8','#f5b935','#2bb673','#8b66f5','#e86fa6'].forEach((c,i)=>g.add(box(.1,.62,.44,c,-.6+i*.24,.92,0),box(.1,.14,.62,c,-.6+i*.24,1.36,0)));return g},
  moebel(){return grp(box(1.3,.24,1.7,'#8a6a4c'),box(1.2,.2,1.6,'#f4f1ea',0,.24,0),box(1.22,.1,1,'#7c9cf0',0,.4,.32),box(.9,.12,.34,'#fff',0,.42,-.55),box(1.3,.9,.08,'#8a6a4c',0,0,-.85))},
  technik(){return grp(top_(1.6,.7,'#3a3f52'),box(.95,.58,.05,'#15161d',-.2,.9,-.12),box(.89,.52,.02,glow('#8b66f5'),-.2,.93,-.085),box(.24,.5,.4,'#15161d',.55,.82,-.05),box(.02,.4,.02,glow('#2ccb9b'),.55,.87,.16),box(.5,.03,.16,'#e8e8ee',-.2,.82,.2))},
  spielzeug(){return grp(top_(1.4,.7,'#f0c987',.6),ball(.2,'#a8744a',-.35,.86,0),ball(.14,'#a8744a',-.35,1.14,0),ball(.05,'#a8744a',-.46,1.25,0),ball(.05,'#a8744a',-.24,1.25,0),box(.2,.2,.2,'#e84a4a',.12,.66,0),box(.2,.2,.2,'#2f6fe8',.34,.66,0),box(.2,.2,.2,'#f5b935',.23,.86,0),ball(.17,'#2bb673',.95,.17,.3))},
  buecher(){const g=grp(box(1.7,2.1,.34,'#7a5236',0,0,-.02));for(let r=0;r<4;r++){g.add(box(1.56,.42,.04,'#3d2a1d',0,.08+r*.5,.14));for(let i=0;i<11;i++)g.add(box(.1,.28+((i*7+r*3)%5)*.025,.2,['#e84a4a','#2f6fe8','#f5b935','#2bb673','#8b66f5','#f4f1ea'][(i*5+r)%6],-.7+i*.14,.1+r*.5,.2))}return g},
  sessel(){const c='#3b7a6a';return grp(box(.8,.42,.8,c),box(.8,.6,.2,c,0,.4,-.32),box(.16,.6,.8,c,-.42,0,0),box(.16,.6,.8,c,.42,0,0),cyl(.03,.03,1.5,'#555',.75,0,-.3,8),mesh(new THREE.ConeGeometry(.24,.3,16,1,true),mat('#ffe3a1',{emissive:'#ffcf70',emissiveIntensity:.8,side:2}),.75,1.6,-.3))},
  uhr(m=25){const g=grp(cyl(.5,.6,.5,'#e9ecf2',0,0,0,28)),f=mesh(new THREE.CylinderGeometry(.62,.62,.12,40),'#fff',0,1.2,0);f.rotation.x=Math.PI/2;
    const s=new THREE.Mesh(new THREE.CircleGeometry(.52,40,Math.PI/2,-0+m/60*Math.PI*2),mat('#f0432b',{side:2}));s.position.set(0,1.2,.07);g.add(f,s,box(.1,.2,.1,'#c9ccd6',0,.48,0));return g},
  kissen(){return grp(cyl(.55,.6,.18,'#8b66f5',0,0,0,28),cyl(.45,.55,.08,'#a68cff',0,.18,0,28),cyl(.09,.11,.16,'#f4f1ea',.85,0,.1,14),ball(.05,glow('#ffb347'),.85,.24,.1),cyl(.09,.11,.12,'#f4f1ea',1.05,0,-.15,14),ball(.05,glow('#ffb347'),1.05,.2,-.15))},
  laterne(){return grp(box(.5,.12,.5,'#8d9291'),cyl(.1,.14,.7,'#8d9291',0,.12,0,8),box(.42,.32,.42,mat('#ffe3a1',{emissive:'#ffc05e',emissiveIntensity:.8}),0,.82,0),mesh(new THREE.ConeGeometry(.48,.28,4),'#6f7473',0,1.28,0))},
  mikro(){return grp(cyl(1,1.05,.18,'#b98556',0,0,0,36),cyl(.16,.2,.04,'#22242e',0,.18,.2,16),cyl(.02,.02,1.15,'#9aa0ad',0,.2,.2,8),ball(.08,'#22242e',0,1.4,.2))},
  spiegel(){return grp(box(.9,1.9,.08,'#c59b5b',0,.05,0),box(.76,1.74,.02,mat('#cfe3f2',{emissive:'#7e9db5',emissiveIntensity:.5}),0,.13,.045),box(.5,.4,.4,'#e86fa6',.9,0,.2))},
  podest(){const g=grp(box(.6,.6,.6,'#f5b300',0,0,0),box(.6,.42,.6,'#cfd3dc',-.62,0,0),box(.6,.3,.6,'#c98a55',.62,0,0),cyl(.05,.12,.16,'#f5b300',0,.6,0,12),cyl(.2,.08,.26,'#ffd34d',0,.76,0,18));return g},
  geschenk(){return grp(box(.7,.5,.7,'#e84a4a'),box(.74,.12,.74,'#c93636',0,.5,0),box(.1,.63,.76,'#ffd34d'),box(.76,.63,.1,'#ffd34d'),ball(.1,'#ffd34d',-.1,.7,0),ball(.1,'#ffd34d',.1,.7,0),box(.4,.34,.4,'#2f6fe8',.72,0,.25),box(.06,.36,.42,'#fff',.72,0,.25))},
  tischzwei(){const g=grp(cyl(.55,.55,.05,'#f4f1ea',0,.74,0,32),cyl(.05,.05,.74,'#555',0,0,0,8),cyl(.3,.3,.03,'#555',0,0,0,20),cyl(.05,.06,.1,'#fff',-.22,.79,0,12),cyl(.05,.06,.1,'#fff',.22,.79,0,12),ball(.07,'#e84a4a',0,1,0),cyl(.015,.015,.2,'#3e8e5e',0,.78,0,6));[-1,1].forEach(s=>g.add(cyl(.22,.22,.05,'#e0694f',s*.95,.45,0,20),cyl(.03,.03,.45,'#555',s*.95,0,0,8),box(.05,.5,.4,'#e0694f',s*1.15,.45,0)));return g},
  pult(){return grp(box(1.8,1,.55,'#9c6b4f'),box(1.95,.07,.7,'#7a5236',0,1,0),ball(.1,'#f5b300',.6,1.12,.1),box(.4,.02,.3,'#fff',-.3,1.07,.1))},
  steine(){const g=grp();[[0,0,0],[.62,0,0],[-.62,0,0],[.31,.4,0],[-.31,.4,0],[0,.8,0]].forEach(([x,y],i)=>g.add(box(.58,.38,.5,['#d9bc86','#cfae76','#e0c795'][i%3],x,y,0)));return g},
  bett(){return PROP.moebel()},
  sprungbrett(){const g=grp(box(.34,.06,1.7,'#2f6fe8',0,1.1,.35),box(.3,.02,.4,'#ffffff',0,1.16,1),box(.5,.9,.5,'#e9ecf2',0,0,-.35),box(.06,.2,.06,'#9aa0ad',0,.9,.1));[-1,1].forEach(q=>g.add(cyl(.025,.025,1.75,'#c9ced8',q*.24,0,-.6,8),cyl(.025,.025,.75,'#c9ced8',q*.24,1.1,-.05,8),box(.04,.04,.6,'#c9ced8',q*.24,1.75,-.32)));for(let i=1;i<5;i++)g.add(box(.46,.04,.06,'#c9ced8',0,i*.22,-.62));return g},
  liege(){const g=grp(box(.7,.07,1.1,'#ffffff',0,.3,.25),box(.6,.05,1,'#35b9e6',0,.36,.25)),l=box(.7,.07,.75,'#ffffff',0,0,0),k=box(.6,.05,.7,'#35b9e6',0,.06,0),h=grp(l,k);h.position.set(0,.32,-.32);h.rotation.x=2.25;h.children.forEach(m=>{m.position.z=.36});k.position.y=-.05;g.add(h);[[-1,-.2],[1,-.2],[-1,.7],[1,.7]].forEach(([x,z])=>g.add(box(.05,.3,.05,'#c9ced8',x*.3,0,z)));
    const sch=mesh(new THREE.ConeGeometry(.75,.34,8),mat('#ff8a70',{flatShading:true}),.62,1.95,-.3);g.add(cyl(.025,.025,1.9,'#ffffff',.62,0,-.3,8),sch);return g},
  schwimmring(){const g=grp();for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.32,.115,12,8,Math.PI/4+.01),mat(i%2?'#ffffff':'#f0432b'));m.rotation.set(-Math.PI/2,0,i*Math.PI/4);m.castShadow=true;g.add(m)}return g},
  pflanze(){const g=grp(cyl(.2,.15,.34,'#e9ecf2',0,0,0,18));for(let i=0;i<7;i++){const l=mesh(new THREE.SphereGeometry(.2,8,6),i%2?'#3e8e5e':'#4fa872',Math.cos(i*.9)*.16,.62+i*.07,Math.sin(i*.9)*.16);l.scale.set(.6,1.2,.6);l.rotation.set(Math.sin(i)*.5,0,Math.cos(i)*.5);g.add(l)}return g}
};

/* Einfache Figur in den Farben des Begleiters. Füße bei y=0, Höhe 1, Blick nach +z */
export function einfacheFigur({look:L,wear:W,cols:C}){
  const aussen=new THREE.Group(),g=new THREE.Group(),sk=L.skin,hc=L.hair,tc=C.top,dress=/kleid|ruesche|bademantel/.test(W.top||'');
  const leg=s=>{const p=new THREE.Group();p.position.set(s*.075,.3,0);const bare=/shorts|rock/.test(W.bot||'')||dress;p.add(cyl(.05,.045,.27,bare?sk:C.bot,0,-.27,0,10),mesh(new THREE.SphereGeometry(.062,10,8),W.shoes===''?sk:C.shoes,0,-.262,.025));if(bare&&!dress)p.add(cyl(.06,.058,.12,C.bot,0,-.12,0,10));p.children[1].scale.set(1,.62,1.5);g.add(p);return p};
  const arm=s=>{const p=new THREE.Group();p.position.set(s*.145,.5,0);const lang=/hoodie|hemd|pulli|jacke|bademantel|badeshirt/.test(W.top||'');p.add(cyl(.036,.032,.21,lang?tc:sk,0,-.21,0,10),mesh(new THREE.SphereGeometry(.042,10,8),sk,0,-.225,0));if(!lang&&!/tank/.test(W.top||''))p.add(cyl(.046,.044,.09,tc,0,-.09,0,10));p.rotation.z=s*.16;g.add(p);return p};
  const l=[leg(-1),leg(1)],a=[arm(-1),arm(1)];
  g.add(cyl(.125,dress?.21:.12,dress?.34:.27,tc,0,dress?.2:.28,0,18));aussen.add(g);
  if(W.top==='badeshirt')g.add(cyl(.127,.127,.05,'#ffffff',0,.41,0,18));if(W.bot==='badeshorts')g.add(cyl(.124,.126,.07,C.bot,0,.265,0,18));
  const h=new THREE.Group();h.position.y=.74;g.add(h);
  const head=ball(.2,sk,0,0,0);head.scale.set(1,1.03,.95);h.add(head);
  [-1,1].forEach(s=>{const e=ball(.026,'#1b1b28',s*.075,-.005,.176);e.scale.set(.85,1.35,.5);h.add(e,ball(.008,mat('#fff',{emissive:'#fff'}),s*.075+.008,.012,.191));const b=ball(.024,'#f29c97',s*.115,-.06,.152);b.scale.z=.3;h.add(b)});
  const mo=new THREE.Mesh(new THREE.TorusGeometry(.034,.007,6,12,Math.PI),mat('#9c3b36'));mo.position.set(0,-.06,.186);mo.rotation.z=Math.PI;h.add(mo);
  const hs=L.hs|0;
  if(hs!==0){
    const kurz=hs===11,cap=new THREE.Mesh(new THREE.SphereGeometry(kurz?.206:.222,24,16,0,Math.PI*2,0,Math.PI*.5),mat(hc,{side:2}));cap.rotation.x=-.42;cap.position.set(0,.015,-.012);h.add(cap);
    if(!kurz){const f=mesh(new THREE.SphereGeometry(.12,14,10),hc,.05,.155,.105);f.scale.set(1.25,.5,.75);f.rotation.z=-.25;h.add(f)}
    if([3,4,12,13,10].includes(hs)){const len=hs===4||hs===13?.2:.36,b=mesh(new THREE.CapsuleGeometry(.15,len,6,14),hc,0,-.06-len*.36,-.09);b.scale.set(1.25,1,.62);h.add(b)}
    if(hs===5)h.add(ball(.09,hc,0,.22,-.06));
    if(hs===6){const z=mesh(new THREE.CapsuleGeometry(.05,.24,6,12),hc,0,-.05,-.25);z.rotation.x=.35;h.add(z,ball(.07,hc,0,.09,-.2))}
    if(hs===10)[-1,1].forEach(s=>h.add(mesh(new THREE.CapsuleGeometry(.04,.22,6,10),hc,s*.2,-.16,-.02)));
    if(hs===7||hs===8)for(let i=0;i<16;i++){const t=i/16*Math.PI*2,r=hs===8?.24:.19;h.add(ball(hs===8?.1:.07,hc,Math.cos(t)*r,.08+(i%3)*.055,Math.sin(t)*r*.8-.05))}
    if(hs===9){const i=mesh(new THREE.SphereGeometry(.13,12,10),hc,0,.2,-.02);i.scale.set(.3,1,1.4);h.add(i)}
  }
  if(L.glasses|0){[-1,1].forEach(s=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.045,.008,6,18),mat('#22242e'));r.position.set(s*.075,-.005,.192);h.add(r)})}
  if(W.head==='cap'||W.head==='muetze'){const k=new THREE.Mesh(new THREE.SphereGeometry(.236,20,12,0,Math.PI*2,0,Math.PI*.42),mat('#e84a4a'));k.position.y=.03;h.add(k)}
  if(W.head==='krone')h.add(mesh(new THREE.CylinderGeometry(.13,.11,.09,8,1,true),mat('#f5b300',{side:2}),0,.24,0));
  let t=0,liegt=0;
  return {object:aussen,update(dt,z){t+=dt;
    /* Schwimmen: Körper kippt nach vorn um die Mitte, Arme kraulen */
    liegt+=((z==='swim'?1:0)-liegt)*(dt?Math.min(1,dt*6):1);g.rotation.x=liegt*1.22;g.position.z=-liegt*.45;h.rotation.x=-liegt*.75;
    if(z==='swim'){l[0].rotation.x=Math.sin(t*13)*.32;l[1].rotation.x=-l[0].rotation.x;a[0].rotation.x=-t*5.5;a[1].rotation.x=-t*5.5+Math.PI;a[1].rotation.z=.16;h.rotation.z=Math.sin(t*5.5)*.12;h.position.y=.74;return}
    const w=z==='walk',s=w?Math.sin(t*10):0;
    l[0].rotation.x=s*.7;l[1].rotation.x=-s*.7;a[0].rotation.x=-s*.6;
    a[1].rotation.x=w?s*.6:0;a[1].rotation.z=z==='wave'?2.5+Math.sin(t*9)*.35:.16;
    a[0].rotation.z=z==='cheer'?-2.6:-.16;if(z==='cheer')a[1].rotation.z=2.6;
    h.rotation.z=z==='wave'?Math.sin(t*4.5)*.06:0;g.children.forEach(()=>0);h.position.y=.74+(w?Math.abs(s)*.018:Math.sin(t*2)*.004)}};
}
