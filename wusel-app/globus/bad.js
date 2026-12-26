/* Fluselo-Globus: Schwimmbad. Vorbild ist der Parque Aquático Júlio Delamare neben dem Maracanã, das Becken innen ist frei gestaltet. */
import {THREE,mat,mesh} from './modelle.js';
const {PI,sin,cos,min,random}=Math;
const box=(w,h,d,c,x,y,z,o)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,o);
function kacheln(farbe,fuge,n){
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),s=256/n;g.fillStyle=farbe;g.fillRect(0,0,256,256);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){g.fillStyle=`rgba(255,255,255,${((x*7+y*13)%5)*.035})`;g.fillRect(x*s,y*s,s,s)}
  g.strokeStyle=fuge;g.lineWidth=2;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s,256);g.moveTo(0,i*s);g.lineTo(256,i*s);g.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
/* Ringe und Tropfen, wenn jemand ins Wasser kommt. k: Größe */
function spritzer(s,Y){
  const ringe=[],tropfen=[],weiss=new THREE.MeshBasicMaterial({color:'#eefaff',transparent:true,opacity:.85});let n=0;
  for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.RingGeometry(.82,1,40),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,side:2}));r.rotation.x=-PI/2;r.visible=false;r.renderOrder=3;s.add(r);ringe.push({r,t:9})}
  for(let i=0;i<18;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),weiss);m.visible=false;m.renderOrder=6;s.add(m);tropfen.push({m,x:0,z:0,y:0})}
  return {platsch(x,z,k=1){for(let i=0;i<2;i++){const q=ringe[n++%4];q.t=-i*.18;q.k=k;q.r.position.set(x,Y+.03,z)}if(k>.8)tropfen.forEach(q=>{const a=random()*PI*2,v=.5+random()*1.1;q.x=cos(a)*v;q.z=sin(a)*v;q.y=2+random()*1.8;q.m.position.set(x,Y,z);q.m.visible=true})},
    schritt(dt){ringe.forEach(q=>{q.t+=dt;const a=q.t/1.3;q.r.visible=a>0&&a<1;if(q.r.visible){q.r.scale.setScalar((.2+a*1.1)*q.k);q.r.material.opacity=(1-a)*.7}});
      tropfen.forEach(q=>{if(!q.m.visible)return;q.y-=9*dt;q.m.position.x+=q.x*dt;q.m.position.z+=q.z*dt;q.m.position.y+=q.y*dt;if(q.m.position.y<Y)q.m.visible=false})},
    dispose(){weiss.dispose();ringe.forEach(q=>q.r.material.dispose())}};
}
/* Becken in einem Foto: das Wasser ist im Bild, hier liegt nur, wo es ist.
   b: hinten [links, rechts, Höhe], vorn [links, rechts, Höhe], brett [Anfang, Spitze, Landung] im Bild, bh = Höhe des Bretts in Metern, rand = Weg außen herum zum Brett.
   auf rechnet Bild in Meter um, uv zurück. */
export function fotoBecken(s,b,auf,uv){
  const Y=-.08,sp=spritzer(s,Y),[hl,hr,hv]=b.hinten,[vl,vr,vv]=b.vorn,kante=v=>{const t=(v-hv)/(vv-hv);return [hl+(vl-hl)*t,hr+(vr-hr)*t]},z0=auf(.5,hv)[1],z1=auf(.5,vv)[1],mz=(z0+z1)/2;let t=0;
  const B={y:Y,z0,z1,mitte:auf((vl+vr)/2,hv+(vv-hv)*.7),bahn:{p:b.brett.map(q=>auf(...q)),h:b.bh},hin:()=>b.rand.map(q=>auf(...q)),
    drin(x,z){const [u,v]=uv(x,z);if(v<=hv||v>=vv)return false;const [l,r]=kante(v);return u>l&&u<r},
    welle:()=>Math.sin(t*1.7)*.025,platsch:sp.platsch,schritt(dt){t+=dt;sp.schritt(dt)},weg(){sp.dispose()},
    runde(n=2){const p=[],rz=(z1-z0)*.3;for(let i=0;i<=n*28;i++){const a=PI/2+i/28*PI*2,z=mz+(z1-z0)*.12+sin(a)*rz,v=uv(0,z)[1],[kl,kr]=kante(v),l=Math.max(kl,.05),r=Math.min(kr,.95),m=(l+r)/2;p.push([auf(m+(r-l)*.34*cos(a),v)[0],z])}return p}};
  return B}
/* Baut Boden, Becken und Wasser in die Szene. Der Beckenrand liegt bei y=0. */
export function becken(s,w,hoch){
  const bx=w/2-(hoch?.55:1.15),z0=-1.45,z1=2.75,T=1.25,Y=-.13,len=z1-z0,mz=(z0+z1)/2,weg=[];
  const add=m=>{m.castShadow=false;s.add(m);return m},boden=kacheln('#e9e2d2','#cfc6b2',4),wand=kacheln('#8fdcee','#6cc6dd',8);weg.push(boden,wand);
  const flaeche=(b,d,x,z)=>{const g=new THREE.BoxGeometry(b,.2,d),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+x)/1.6,(p.getZ(i)+z)/1.6);const m=add(new THREE.Mesh(g,rand));m.receiveShadow=true;m.position.set(x,-.1,z)};
  const rand=new THREE.MeshLambertMaterial({map:boden}),innen=new THREE.MeshLambertMaterial({map:wand,emissive:'#1d5b70',emissiveIntensity:.35});weg.push(rand,innen);
  flaeche(w,z0+3,0,(z0-3)/2);flaeche(w,13-z1,0,(13+z1)/2);[-1,1].forEach(q=>flaeche(w/2-bx,len,q*(bx+w/2)/2,mz));
  const platte=(b,h,x,y,z,rx,ry)=>{const g=new THREE.PlaneGeometry(b,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*b/1.2,u.getY(i)*h/1.2);const m=add(new THREE.Mesh(g,innen));m.position.set(x,y,z);m.rotation.set(rx,ry,0)};
  platte(bx*2,len,0,-T,mz,-PI/2,0);platte(bx*2,T,0,-T/2,z0,0,0);platte(len,T,-bx,-T/2,mz,0,PI/2);platte(len,T,bx,-T/2,mz,0,-PI/2);
  [[bx*2+.2,.12,0,z0-.04],[bx*2+.2,.12,0,z1+.04],[.12,len,-bx-.04,mz],[.12,len,bx+.04,mz]].forEach(([b,d,x,z])=>add(box(b,.05,d,'#ffffff',x,.02,z)));
  const g=new THREE.PlaneGeometry(bx*2,len,36,30);g.rotateX(-PI/2);
  const wm=new THREE.MeshPhongMaterial({color:'#35b9e6',transparent:true,opacity:.5,shininess:120,specular:'#ffffff',flatShading:true,depthWrite:false}),wasser=new THREE.Mesh(g,wm);wasser.position.set(0,Y,mz);wasser.renderOrder=2;s.add(wasser);weg.push(wm);
  /* Leine mit Schwimmern */
  const leine=[];for(let x=-bx+.12;x<bx;x+=.24)leine.push(add(mesh(new THREE.SphereGeometry(.05,10,8),leine.length%4<2?'#e84a4a':'#ffffff',x,Y+.02,z0+.5)));
  /* Leiter */
  [-.2,.2].forEach(d=>{const h=new THREE.Mesh(new THREE.TorusGeometry(.16,.022,8,16,PI),mat('#c9ced8'));h.position.set(bx,.28,z1-1+d);add(h);add(mesh(new THREE.CylinderGeometry(.022,.022,.9,8),'#c9ced8',bx-.16,-.17,z1-1+d));add(mesh(new THREE.CylinderGeometry(.022,.022,.28,8),'#c9ced8',bx+.16,.14,z1-1+d))});
  const sp=spritzer(s,Y);weg.push(sp);
  let t=0;const B={y:Y,bx,z0,z1,treib:[],
    drin:(x,z)=>x>-bx&&x<bx&&z>z0&&z<z1,
    welle:(x,z)=>sin(x*2.1+t*1.5)*.018+sin(z*2.7-t*1.9)*.014,
    platsch:sp.platsch,mitte:[0,.6],runde:n=>runde(B,n),
    schritt(dt){t+=dt;const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,B.welle(p.getX(i),p.getZ(i)+mz));p.needsUpdate=true;
      leine.forEach(m=>{m.position.y=Y+.02+B.welle(m.position.x,m.position.z)});B.treib.forEach(([o,x,z])=>{o.position.set(x+sin(t*.3)*.12,Y+B.welle(x,z),z+cos(t*.24)*.1);o.rotation.y=t*.12});sp.schritt(dt)},
    weg(){weg.forEach(o=>o.dispose())}};
  B.schritt(0);return B}
/* Runde im Becken als Wegpunkte */
function runde(B,n=2){const p=[],rx=B.bx-.55,rz=min(1.25,(B.z1-B.z0)/2-.6),mz=(B.z0+B.z1)/2+.2;for(let i=0;i<=n*28;i++){const a=PI/2+i/28*PI*2;p.push([cos(a)*rx,mz+sin(a)*rz])}return p}
