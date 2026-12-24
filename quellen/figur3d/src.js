/* Fluselo-Figur: Anime-Figur in 3D, vom Haar bis zu den Zehen einstellbar, Kleidung in Schichten.
   Gebaut mit: npx esbuild src.js --bundle --minify --format=iife --outfile=../../wusel-app/figur/figur.js */
import {WebGLRenderer,Scene,PerspectiveCamera,Mesh,BufferGeometry,BufferAttribute,ShaderMaterial,DataTexture,RGBAFormat,FloatType,Matrix4,Vector3,Vector4,Quaternion,Euler,FrontSide,BackSide,DoubleSide,Texture,LinearFilter,LinearMipmapLinearFilter,CanvasTexture,Group,NoColorSpace} from 'three';
import {VERT,CUT,LIGHT,PAT,SKIN,FACE,HAIR,CLOTH,LINE} from './shader.js';
import {POSES} from './posen.js';
import {SLIDERS,scales} from './koerper.js';

const BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
let D=null,loading=null,R=null;
const hex=c=>{const n=parseInt(String(c||'#888888').slice(1),16);return new Vector3((n>>16)/255,(n>>8&255)/255,(n&255)/255)};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};

function load(){
  return loading||(loading=(async()=>{
    const [buf,tex]=await Promise.all([fetch(BASE+'figur.bin').then(r=>{if(!r.ok)throw Error('figur '+r.status);return r.arrayBuffer()}),new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('gesicht'));i.src=BASE+'gesicht.webp'})]);
    const n=new Uint32Array(buf,0,1)[0],M=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),o=4+n,q=M.q,P={};
    for(const k in M.parts){
      const p=M.parts[k],v=p.v,f=new Float32Array(new Int16Array(buf.slice(o+p.pos[0],o+p.pos[0]+v*6))).map(x=>x*q);
      const g={v,pos:f,nor:new Float32Array(new Int8Array(buf,o+p.nor[0],v*3)).map(x=>x/127),uv:new Float32Array(new Uint16Array(buf.slice(o+p.uv[0],o+p.uv[0]+v*4))).map(x=>x/65535),
        ji:new Uint8Array(buf,o+p.ji[0],v*4),jw:new Uint8Array(buf,o+p.jw[0],v*4),idx:new Uint16Array(buf.slice(o+p.idx[0],o+p.idx[0]+p.idx[1]*2)),str:p.str,mo:{}};
      for(const m in p.mo||{}){const [a,b]=p.mo[m];g.mo[m]=[new Uint16Array(buf.slice(o+a[0],o+a[0]+a[1]*2)),new Float32Array(new Int16Array(buf.slice(o+b[0],o+b[0]+b[1]*2))).map(x=>x*q)]}
      P[k]=g}
    D={bones:M.bones,parts:P,bi:Object.fromEntries(M.bones.map((b,i)=>[b[0],i])),morphs:M.morphs};
    const t=D.tex=new Texture(tex);t.flipY=false;t.colorSpace=NoColorSpace;t.generateMipmaps=true;t.minFilter=LinearMipmapLinearFilter;t.magFilter=LinearFilter;t.anisotropy=4;t.needsUpdate=true;
    weld(P.koerper);return D})().catch(e=>{loading=null;throw e}))}

/* gleiche Punkte zusammenfassen, Nachbarn merken (für weiche Kleidung) */
function weld(g){
  const map=new Map(),w=new Uint16Array(g.v),P=[],N=[];
  for(let i=0;i<g.v;i++){const k=Math.round(g.pos[i*3]*2e4)+'_'+Math.round(g.pos[i*3+1]*2e4)+'_'+Math.round(g.pos[i*3+2]*2e4);let j=map.get(k);
    if(j===undefined){j=P.length/3;map.set(k,j);P.push(g.pos[i*3],g.pos[i*3+1],g.pos[i*3+2]);N.push(0,0,0)}
    w[i]=j;for(let c=0;c<3;c++)N[j*3+c]+=g.nor[i*3+c]}
  const n=P.length/3,nb=Array.from({length:n},()=>new Set());
  for(let i=0;i<g.idx.length;i+=3){const a=w[g.idx[i]],b=w[g.idx[i+1]],c=w[g.idx[i+2]];nb[a].add(b).add(c);nb[b].add(a).add(c);nb[c].add(a).add(b)}
  for(let i=0;i<n;i++){const l=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1;N[i*3]/=l;N[i*3+1]/=l;N[i*3+2]/=l}
  g.w=w;g.wp=new Float32Array(P);g.wn=new Float32Array(N);g.nb=nb.map(s=>[...s]);
}
function normals(pos,idx,w,n){
  const N=new Float32Array(n*3);
  for(let i=0;i<idx.length;i+=3){const a=w[idx[i]]*3,b=w[idx[i+1]]*3,c=w[idx[i+2]]*3;
    const ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2],vx=pos[c]-pos[a],vy=pos[c+1]-pos[a+1],vz=pos[c+2]-pos[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
    for(const k of [a,b,c]){N[k]+=x;N[k+1]+=y;N[k+2]+=z}}
  for(let i=0;i<n*3;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}
  return N;
}
/* ---------- Kleidung aus der Körperform ---------- */
const lut=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const t=(x-T[i-1][0])/(T[i][0]-T[i-1][0]);return mix(T[i-1][1],T[i][1],t)}return T[T.length-1][1]};
const LEGZ=[[.03,-.031],[.086,-.031],[.4946,-.0066],[.86,.001]];
function shell(o){
  const g=D.parts.koerper,n=g.wp.length/3,use=new Uint8Array(n),P=new Float32Array(g.wp),W=g.wp,N=g.wn;
  for(let i=0;i<n;i++)use[i]=o.in(W[i*3],W[i*3+1],W[i*3+2])?1:0;
  const th=o.th;
  for(let i=0;i<n;i++){if(!use[i])continue;const k=i*3,x=W[k],y=W[k+1],z=W[k+2];
    let t=typeof th==='function'?th(x,y,z):th;P[k]=x+N[k]*t;P[k+1]=y+N[k+1]*t;P[k+2]=z+N[k+2]*t;
    const ax=Math.abs(x);
    if(o.leg&&y<.86&&ax<.2){const s=x<0?-1:1,cx=.0695*s,cz=lut(LEGZ,y),dx=P[k]-cx,dz=P[k+2]-cz,r=Math.hypot(dx,dz)||1e-4,T=lut(o.leg,y),b=ss(.87,.80,y),r2=mix(r,Math.max(r,T),b);
      P[k]=cx+dx/r*r2;P[k+2]=cz+dz/r*r2;if(s*P[k]<.0015)P[k]=s*.0015}
    if(o.arm&&ax>.1&&y>1.1){const dy=P[k+1]-1.247,dz=P[k+2]+.0205,r=Math.hypot(dy,dz)||1e-4,T=lut(o.arm,ax),r2=mix(r,Math.max(r,T),ss(.09,.16,ax));P[k+1]=1.247+dy/r*r2;P[k+2]=-.0205+dz/r*r2}
    if(o.torso&&ax<.2&&y<1.2){const cz=.008,dx=P[k],dz=P[k+2]-cz,a=Math.atan2(dx,dz),T=lut(o.torso,y),e=T/Math.hypot(Math.sin(a),Math.cos(a)*1.22),r=Math.hypot(dx,dz)||1e-4,r2=mix(r,Math.max(r,e),ss(1.2,1.12,y));P[k]=dx/r*r2;P[k+2]=cz+dz/r*r2}
  }
  for(let it=0;it<(o.smooth||0);it++){const Q=P.slice();for(let i=0;i<n;i++){if(!use[i]||o.keep&&o.keep(W[i*3],W[i*3+1],W[i*3+2]))continue;const B=g.nb[i];let a=0,b=0,c=0,m=0;for(const j of B)if(use[j]){a+=Q[j*3];b+=Q[j*3+1];c+=Q[j*3+2];m++}if(m<3)continue;
      P[i*3]=mix(Q[i*3],a/m,.55);P[i*3+1]=mix(Q[i*3+1],b/m,.55);P[i*3+2]=mix(Q[i*3+2],c/m,.55);
      const k=i*3,d=(P[k]-W[k])*N[k]+(P[k+1]-W[k+1])*N[k+1]+(P[k+2]-W[k+2])*N[k+2],mi=(typeof th==='function'?th(W[k],W[k+1],W[k+2]):th)*.75;if(d<mi){P[k]+=N[k]*(mi-d);P[k+1]+=N[k+1]*(mi-d);P[k+2]+=N[k+2]*(mi-d)}}}
  if(o.hem)for(let i=0;i<n;i++)if(use[i]&&W[i*3+1]<.34){const k=i*3,s=W[k]<0?-1:1,cx=.0695*s,cz=lut(LEGZ,W[k+1]),dx=P[k]-cx,dz=P[k+2]-cz,r=Math.hypot(dx,dz)||1e-4,T=mix(lut(o.leg,W[k+1]),r,ss(.2,.34,W[k+1]));P[k]=cx+dx/r*T;P[k+2]=cz+dz/r*T;P[k+1]=W[k+1];if(s*P[k]<.0015)P[k]=s*.0015}
  const kn=o.fold??(o.smooth>3?1:o.smooth>2?.55:0);if(kn)for(let i=0;i<n;i++){if(!use[i])continue;const k=i*3,x=W[k],y=W[k+1],z=W[k+2],ax=Math.abs(x);let a=0;
    if(o.leg&&y<.8){const an=Math.atan2(P[k]-.0695*Math.sign(x),P[k+2]);const w=o.hem?ss(.3,.06,y)*.5:ss(.36,.16,y);a=.0075*w*Math.sin(y*95+Math.sin(an*2+(x>0?1:3))*1.7)+.004*ss(.12,0,Math.abs(y-.5))*Math.sin(y*80+an*2)}
    else if(o.arm&&ax>.14&&y>1.1){const an=Math.atan2(y-1.247,z+.02);a=.0052*ss(.12,.02,Math.abs(ax-.34))*Math.sin(ax*110+an*1.6)+.006*ss(.42,.5,ax)*Math.sin(ax*130+Math.sin(an*2)*1.5)}
    else if(o.torso&&y<1.1&&o.smooth>3){const an=Math.atan2(x,z);a=.0045*ss(1.08,.95,y)*Math.sin(y*85+Math.sin(an*3)*1.6)}
    a*=kn;P[k]+=N[k]*a;P[k+1]+=N[k+1]*a*.3;P[k+2]+=N[k+2]*a}
  if(o.post)for(let i=0;i<n;i++)if(use[i])o.post(P,i*3,W[i*3],W[i*3+1],W[i*3+2]);
  const I=[];for(let i=0;i<g.idx.length;i+=3){const a=g.idx[i],b=g.idx[i+1],c=g.idx[i+2];if(use[g.w[a]]&&use[g.w[b]]&&use[g.w[c]])I.push(a,b,c)}
  const nn=normals(P,I,g.w,n),m=new Map(),J=I.map(i=>{let k=m.get(i);if(k===undefined)m.set(i,k=m.size);return k}),V=m.size,A={pos:new Float32Array(V*3),nor:new Float32Array(V*3),body:new Float32Array(V*3),uv:new Float32Array(V*2),ji:new Uint8Array(V*4),jw:new Uint8Array(V*4),idx:new Uint16Array(J)};
  m.forEach((k,i)=>{const w=g.w[i];for(let c=0;c<3;c++){A.pos[k*3+c]=P[w*3+c];A.nor[k*3+c]=nn[w*3+c];A.body[k*3+c]=W[w*3+c]}for(let c=0;c<4;c++){A.ji[k*4+c]=g.ji[i*4+c];A.jw[k*4+c]=g.jw[i*4+c]}});
  return A;
}
/* Röhre entlang einer Kurve (Haarsträhnen, Kordeln, Bügel). pts [[x,y,z,r]], flach = Verhältnis */
function tube(pts,seg,flat,id,out,joint,sway){
  const n=pts.length,b=out.pos.length/3;let U=[0,0,1];
  for(let i=0;i<n;i++){const p=pts[i],a=pts[Math.max(0,i-1)],c=pts[Math.min(n-1,i+1)];let t=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],l=Math.hypot(...t)||1;t=t.map(x=>x/l);
    if(p[4])U=p[4];let s=[t[1]*U[2]-t[2]*U[1],t[2]*U[0]-t[0]*U[2],t[0]*U[1]-t[1]*U[0]];l=Math.hypot(...s)||1;s=s.map(x=>x/l);const u=[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]];
    for(let k=0;k<seg;k++){const w=k/seg*Math.PI*2,cx=Math.cos(w),cy=Math.sin(w)*flat;for(let c2=0;c2<3;c2++)out.pos.push(p[c2]+(s[c2]*cx+u[c2]*cy)*p[3]);const q=[0,1,2].map(c2=>s[c2]*cx*flat+u[c2]*Math.sin(w)),m=Math.hypot(...q)||1;out.nor.push(q[0]/m,q[1]/m,q[2]/m);out.uv.push(k/seg,i/(n-1));out.body.push(id,1,0);out.ji.push(joint,0,0,0);out.jw.push(255,0,0,0);out.sway.push(sway?sway(i/(n-1)):0)}
    if(i)for(let k=0;k<seg;k++){const k2=(k+1)%seg,A=b+(i-1)*seg;out.idx.push(A+k,A+k2,A+seg+k,A+k2,A+seg+k2,A+seg+k)}}
}
const blank=()=>({pos:[],nor:[],uv:[],body:[],ji:[],jw:[],sway:[],idx:[]});
function ell(out,c,r,joint,id,noise){ // Kugel/Ellipsoid
  const b=out.pos.length/3,A=18,B=12;for(let i=0;i<=B;i++)for(let k=0;k<=A;k++){const v=i/B*Math.PI,u=k/A*Math.PI*2,n=[Math.sin(v)*Math.cos(u),Math.cos(v),Math.sin(v)*Math.sin(u)],q=1+(noise?noise(n):0);out.pos.push(c[0]+n[0]*r[0]*q,c[1]+n[1]*r[1]*q,c[2]+n[2]*r[2]*q);out.nor.push(...n);out.uv.push(k/A,i/B*.6);out.body.push(id,1,0);out.ji.push(joint,0,0,0);out.jw.push(255,0,0,0);out.sway.push(0);if(i<B&&k<A){const q0=b+i*(A+1)+k;out.idx.push(q0,q0+1,q0+A+1,q0+1,q0+A+2,q0+A+1)}}
}
function box(out,c,s,joint,rot){const b=out.pos.length/3,co=Math.cos(rot||0),si=Math.sin(rot||0);[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach((n,f)=>{const u=f<2?[0,1,0]:[1,0,0],v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],B=out.pos.length/3;for(const [a,d] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,1,2].map(i=>(n[i]+u[i]*a+v[i]*d)*s[i]);out.pos.push(c[0]+p[0]*co+p[2]*si,c[1]+p[1],c[2]-p[0]*si+p[2]*co);out.nor.push(n[0]*co+n[2]*si,n[1],-n[0]*si+n[2]*co);out.uv.push(0,0);out.body.push(0,1,0);out.ji.push(joint,0,0,0);out.jw.push(255,0,0,0);out.sway.push(0)}out.idx.push(B,B+1,B+2,B,B+2,B+3)})}

/* ---------- Frisuren ---------- */
export const HAIRS=[['bob','Bob'],['lang','Lang'],['pferd','Pferdeschwanz'],['tief','Tiefer Zopf'],['zoepfe','Zwei Zöpfe'],['dutt','Dutt'],['halb','Halb offen'],['mbun','Zurück mit Dutt'],['kurz','Kurz'],['strubbel','Strubbelig'],['locken','Locken'],['afro','Afro'],['iro','Iro'],['raspel','Raspelkurz'],['glatze','Glatze']];
const rnd=s=>{const x=Math.sin(s*127.1+3.7)*43758.5453;return x-Math.floor(x)};
/* Kopfoberfläche als Ellipsoid, a = Winkel um die Hochachse (0 vorn), e = Höhe -1..1 */
const skull=(a,e,g)=>{const c=Math.cos(e),k=1+(g||0);return [Math.sin(a)*c*.094*k,1.452+Math.sin(e)*.103*k,-.032+Math.cos(a)*c*(Math.cos(a)>0?.098:.112)*k]};
/* Haaransatz: Höhe je Winkel um den Kopf, und die echte Kopfoberfläche dort */
const HL=[[0,1.522],[.75,1.492],[1.1,1.452],[1.3,1.425],[1.5,1.41],[1.62,1.39],[1.85,1.378],[2.5,1.375],[3.15,1.372]];
function onHead(a,y,g){let m=0;for(const k of ['koerper','gesicht']){const p=D.parts[k].pos;for(let i=0;i<p.length;i+=3){if(Math.abs(p[i+1]-y)>.014||p[i+1]<1.33)continue;const x=p[i],z=p[i+2]+.032;if(Math.abs(x)>.0885&&p[i+1]<1.45)continue;let d=Math.abs(Math.atan2(x,z)-a);d=Math.min(d,Math.PI*2-d);if(d<.16)m=Math.max(m,Math.hypot(x,z))}}m=(m||.08)+(g||0);return [Math.sin(a)*m,y,-.032+Math.cos(a)*m]}
function hair(L){
  const h=D.parts.haar,id=L.hs,len=L.hlen??1,vol=L.hvol??1,out=blank(),J=D.bi.C_Head;let cap=0;
  const strands=(sel,map)=>{h.str.forEach(([a,n],s)=>{let lo=9,z=0,x=0,c=0,back=0;const S=new Set(h.idx.subarray(a,a+n));S.forEach(i=>{lo=Math.min(lo,h.pos[i*3+1]);if(h.pos[i*3+1]<1.46){z+=h.pos[i*3+2];x+=h.pos[i*3];c++}});z/=c||1;x/=c||1;
      const kind=lo>1.38&&z>.02?'pony':z>.028&&Math.abs(x)>.045?'seite':z>.02?'pony':z>-.02?'ohr':'hinten';const w=sel(kind,s,x,z,lo);if(!w)return;
      const m=new Map();for(let i=a;i<a+n;i++){const v=h.idx[i];let k=m.get(v);if(k===undefined){k=out.pos.length/3;m.set(v,k);const p=[h.pos[v*3],h.pos[v*3+1],h.pos[v*3+2]],q=map?map(p,kind,s):p;out.pos.push(...q);out.nor.push(h.nor[v*3],h.nor[v*3+1],h.nor[v*3+2]);const t=clamp((1.55-p[1])/.25,0,1);out.uv.push(h.uv[v*2]*7.3%1,t);out.body.push(s,1,0);out.ji.push(J,0,0,0);out.jw.push(255,0,0,0);out.sway.push(ss(1.44,1.28,q[1])*Math.max(1,(1.44-q[1])*6))}out.idx.push(k)}})};
  const vo=(p,k)=>{const y=ss(1.36,1.5,p[1]);return [p[0]*(1+(vol-1)*.5),p[1]+(vol-1)*.03*y,p[2]+((p[2]+.03)*(vol-1)*.35)]};
  const shrink=(p,y0,f)=>p[1]<y0?[p[0],y0-(y0-p[1])*f,p[2]]:p;
  const bangs=L.pony??1;
  const front=(k,s)=>k==='pony'&&bangs>0;
  const bmap=(p,k)=>k==='pony'?vo(shrink(p,1.47,bangs<1?.35+bangs*.65:bangs)):vo(p);
  const lock=(pts,r,ph,sw,fl)=>tube(pts.map(p=>[...p]),6,fl||.5,Math.floor(ph*50),out,J,sw);
  const tail=(o,dir,L0,R0,cnt,cv,sd)=>{ // Zopf ab Punkt o
    for(let i=0;i<cnt;i++){const a=i/cnt*Math.PI*2+rnd(i+sd),q=i?(.35+.65*rnd(i*3+sd)):0,l=L0*(.72+.28*rnd(i*7+sd)),pts=[],S=11;
      for(let t=0;t<=S;t++){const f=t/S,sp=R0*q*Math.sin(Math.min(1,f*1.9)*Math.PI/2)*(1-.25*f),wv=(cv||0)*Math.sin(f*14+i)*.012;
        const c=[o[0]+dir[0]*Math.sin(f*1.7)*.62,o[1]+dir[1]*(Math.sin(Math.min(1,f*3.2)*Math.PI/2))*.4-l*Math.pow(f,1.35),o[2]+dir[2]*Math.sin(Math.min(1,f*1.6)*Math.PI/2)];
        pts.push([c[0]+Math.cos(a)*sp+wv,c[1]+Math.sin(a)*sp*.35,c[2]+Math.sin(a)*sp*.8+wv,(R0*.46)*Math.pow(Math.sin(Math.PI*Math.min(.995,.13+f*.87)),.75)*(i?.8:1.15)+.0008])}
      lock(pts,0,rnd(i+sd),f=>f*f*L0*3.2,.55)}};
  const tie=(p,r)=>{const o=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI*2;o.push([p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r*.6,p[2]+Math.sin(a)*r,.006])}return o};
  const swept=(to,cnt,half)=>{ // glatt zurückgekämmte Strähnen zum Zopfansatz
    for(let i=0;i<cnt;i++){const s=i/(cnt-1)*2-1,a0=half?Math.sign(s)*mix(.95,1.75,Math.abs(s)):s*3.1;const A=half?skull(a0,mix(.62,.3,Math.abs(s)),.1):onHead(a0,lut(HL,Math.abs(a0))-.004+.004*rnd(i),-.007),pts=[],S=9,ad=Math.atan2(A[0],A[2]+.032),T=to;
      for(let t=0;t<=S;t++){const f=t/S,l=[mix(A[0],T[0],f),mix(A[1],T[1],f),mix(A[2],T[2],f)],d=[l[0]/.094,(l[1]-1.452)/.103,(l[2]+.032)/(l[2]>-.032?.098:.112)],m=Math.hypot(...d)||1,k=((half?1.1:1.035)+.05*Math.sin(f*Math.PI)*vol)/m,w=t===S?0:1,U=[d[0]/m,d[1]/m,d[2]/m];
        const w2=w*ss(0,.3,f);pts.push([mix(l[0],l[0]*k,w2),mix(l[1],1.452+(l[1]-1.452)*k,w2),mix(l[2],-.032+(l[2]+.032)*k,w2),mix(.0165,.011,f)*(t===0?.3:1),U])}
      tube(pts,6,.42,i*3+1,out,J,null)}};
  const longer=(p,k)=>{const y0=1.44;if(p[1]>=y0)return vo(p);const f=1+(len-1)*(k==='hinten'?1:k==='ohr'?.8:.55),d=(y0-p[1])*f,y=y0-d;let z=p[2],x=p[0];const b=ss(1.32,1.2,y);if(k==='hinten'||k==='ohr'){z=mix(z,Math.min(z*.6-.075,-.085-.02*Math.sin(d*5)),b);x=x*(1+b*.35)}else{z=mix(z,Math.max(z,.075),b);x=x*(1+b*.15)}const wv=(L.welle||0)*.012*Math.sin(d*38+x*50)*ss(0,.1,d);return vo([x+wv,y,z+wv*.6])};
  if(id==='bob'||id==='lang'){const f=id==='lang'?2.6:1;const l0=len*f;const sv=len;L={...L};const lg=(p,k)=>{const y0=1.44;if(k==='pony')return bmap(p,k);if(p[1]>=y0)return vo(p);const ff=k==='hinten'?l0:k==='ohr'?1+(l0-1)*.85:1+(l0-1)*.45,d=(y0-p[1])*ff,y=y0-d;let z=p[2],x=p[0];const b=ss(1.33,1.2,y);if(k==='hinten'||k==='ohr'){z=mix(z,Math.min(z*.5-.07,-.088),b);x*=1+b*.3}else{z=mix(z,Math.max(z,.085),b);x*=1+b*.12}const wv=(L.welle||0)*.014*Math.sin(d*36+x*60)*ss(0,.08,d);return vo([x+wv,y,z+wv*.6])};
    strands(k=>k!=='pony'||bangs>0,lg)}
  else if(id==='kurz'||id==='strubbel'){const f=id==='kurz'?.34:.5;strands(k=>k!=='pony'||bangs>0,(p,k,s)=>{let q=k==='pony'?shrink(p,1.475,.45+bangs*.4):shrink(p,1.47,f*len);const d=ss(1.5,1.4,p[1]);if(id==='strubbel'){const a=rnd(s)*6.28;q=[q[0]*(1+.12*d)+Math.cos(a)*.012*d,q[1]+.02*d*rnd(s+9),q[2]+Math.sin(a)*.012*d]}return vo(q)});
    if(id==='strubbel')for(let i=0;i<44;i++){const row=i%3,a=(i/44+rnd(i)*.05)*6.2832*3,e0=[1.45,1.05,.62][row]+rnd(i+40)*.12,le=(.5+.25*rnd(i+9))*len,pts=[];if(row===2&&Math.cos(a)>-.1||row===1&&Math.cos(a)>.75)continue;for(let t=0;t<=7;t++){const f2=t/7,e=e0-le*f2,q=skull(a+(rnd(i+3)-.5)*.7*f2,Math.max(e,-.15),.05+.02*(vol-1)+(row?.13:.06)*(1+.9*rnd(i+5))*vol*f2*f2),n=[q[0]/.094,(q[1]-1.452)/.103,(q[2]+.032)/.105];if(q[2]>.04&&q[1]<1.5)q[1]=Math.max(q[1],1.497);pts.push([...q,.021*Math.pow(1-f2,.7)*(t?1:.5)+.0005,n])}tube(pts,6,.38,i,out,J,f=>f*.3)}}
  else if(id==='pferd'){const T=[0,1.533,-.115];cap=1;swept(T,30);strands((k,s)=>k==='pony'&&bangs>0||k==='seite'&&(L.straehnen??1)>0&&s%3!==1,(p,k)=>k==='pony'?bmap(p,k):vo(shrink(p,1.44,.55+.55*(L.straehnen??1))));tail(T,[0,.075,-.085],.40*len,.062*vol,15,L.welle||0,1);tube(tie([T[0],T[1]+.004,T[2]-.012],.017),6,1,99,out,J,null)}
  else if(id==='tief'){const T=[0,1.375,-.135];cap=1;swept(T,30);strands((k,s)=>k==='pony'&&bangs>0||k==='seite'&&(L.straehnen??1)>0&&s%3!==1,(p,k)=>k==='pony'?bmap(p,k):vo(shrink(p,1.44,.55+.55*(L.straehnen??1))));tail(T,[0,-.01,-.03],.34*len,.045*vol,12,L.welle||0,4)}
  else if(id==='zoepfe'){cap=1;for(const s of [-1,1]){const T=[s*.09,1.5,-.075];swept(T,30);tail(T,[s*.085,.03,-.02],.40*len,.045*vol,11,L.welle||0,s+5)}strands((k,s)=>k==='pony'&&bangs>0||k==='seite'&&(L.straehnen??1)>0,(p,k)=>k==='pony'?bmap(p,k):vo(shrink(p,1.44,.55)))}
  else if(id==='dutt'){const T=[0,1.535,-.105];cap=1;swept(T,30);ell(out,[0,1.572,-.118],[.045*vol,.04*vol,.045*vol],J,5,n=>.05*Math.sin(n[1]*16+n[0]*6));for(let i=0;i<7;i++){const a=i/7*6.28,pts=[];for(let t=0;t<=8;t++){const f=t/8*Math.PI;pts.push([Math.cos(a+f*.6)*.046*vol*Math.sin(f),1.572-Math.cos(f)*-.041*vol,-.118+Math.sin(a+f*.6)*.046*vol*Math.sin(f),.0125])}tube(pts,5,.5,i+7,out,J,null)}strands((k,s)=>k==='pony'&&bangs>0||k==='seite'&&(L.straehnen??1)>0&&s%3!==1,(p,k)=>k==='pony'?bmap(p,k):vo(shrink(p,1.44,.55+.5*(L.straehnen??1))))}
  else if(id==='halb'){const T=[0,1.52,-.12],l0=len*2.2;strands(k=>k!=='pony'||bangs>0,(p,k)=>{if(k==='pony')return bmap(p,k);if(p[1]>=1.44)return vo(p);const d=(1.44-p[1])*(k==='hinten'?l0:1+(l0-1)*.6),y=1.44-d,b=ss(1.33,1.2,y);let z=p[2];z=k==='hinten'||k==='ohr'?mix(z,Math.min(z*.5-.07,-.088),b):mix(z,Math.max(z,.085),b);return vo([p[0]*(1+b*.25),y,z])});swept([T[0],T[1]+.012,T[2]-.016],14,1);tail([0,1.53,-.137],[0,.035,-.035],.2*len,.034*vol,8,L.welle||0,3)}
  else if(id==='mbun'){cap=1;const T=[0,1.525,-.128],top=[];
    for(let i=0;i<26;i++){const s=i/25*2-1,a0=s*1.75,A=onHead(a0,lut(HL,Math.abs(a0))-.004+.004*rnd(i),-.007),pts=[];for(let t=0;t<=9;t++){const f=t/9,l=[mix(A[0],T[0],f),mix(A[1],T[1],f),mix(A[2],T[2],f)],m=Math.hypot(l[0]/.094,(l[1]-1.452)/.103,(l[2]+.032)/(l[2]>-.032?.098:.112))||1,k=(1.06+.075*Math.sin(Math.min(1,f*1.6)*Math.PI*.7)*vol)/m,w=t===9?0:ss(0,.22,f);pts.push([mix(l[0],l[0]*k,w),mix(l[1],1.452+(l[1]-1.452)*k,w),mix(l[2],-.032+(l[2]+.032)*k,w),mix(.0165,.011,f)*(t?1:.3),[l[0],l[1]-1.452,l[2]+.032]])}tube(pts,6,.45,i*3+1,out,J,null)}
    ell(out,[0,1.54,-.146],[.03*vol,.03*vol,.028*vol],J,5,n=>.07*Math.sin(n[1]*14+n[0]*8));for(let i=0;i<5;i++){const a=i*1.3,pts=[];for(let t=0;t<=5;t++){const f=t/5;pts.push([Math.cos(a)*(.016+.03*f),1.548+Math.sin(a)*(.014+.03*f)+.008*f,-.15-.012*f,.009*(1-f)+.0006])}tube(pts,5,.5,i+9,out,J,null)}
    strands(k=>k==='hinten',(p,k,s)=>{const q=p[1]<1.44?[p[0],1.44-(1.44-p[1])*(.55+.45*len),p[2]]:[p[0]*.93,1.44+(p[1]-1.44)*.82,p[2]*.93-.002],d=ss(1.42,1.33,q[1]);return [q[0]*(1+.06*d)+Math.sin(s*3)*.004*d,q[1],q[2]-.008*d]});
    /* lose Strähnen vor dem Gesicht */
    if((L.straehnen??1)>0)for(const [a,l,r,b] of [[-.82,.115,.009,1],[-1.12,.13,.012,1],[-1.32,.115,.01,.9],[.6,.1,.008,1],[1.0,.13,.012,1],[1.28,.125,.012,.95]]){const A=onHead(a,lut(HL,Math.abs(a))+.004,-.004),sg=Math.sign(a),pts=[],N=[Math.sin(a),.2,Math.cos(a)];for(let t=0;t<=10;t++){const f=t/10,o=.017*Math.sin(Math.min(1,f*1.5)*Math.PI*.62)*vol;pts.push([A[0]+sg*o*(.35+.5*Math.abs(a))+sg*.004*Math.sin(f*5+a*9),A[1]+.02*Math.sin(Math.min(1,f*3)*Math.PI)*vol-l*len*1.35*Math.pow(f,1.25),A[2]+N[2]*o*1.3+.006*Math.sin(f*4+a)-.012*f*Math.abs(a),r*b*Math.pow(Math.sin(Math.PI*Math.min(.985,.16+f*.84)),.7)+.0006,N])}tube(pts,6,.4,Math.round(a*20)+40,out,J,f=>f*f*1.2)}}
  else if(id==='locken'||id==='afro'){const af=id==='afro';cap=1;const n=af?230:150;for(let i=0;i<n;i++){const y=1-(i+.5)/n*(af?1.45:1.62),a=i*2.39996,e=Math.asin(clamp(y,-1,1));let A=skull(a,e,af?.16*vol:.05);if(A[2]>.045&&A[1]<1.50||A[2]>.02&&A[1]<1.44&&Math.abs(A[0])<.085)continue;const r=(af?.026:.021)*(.8+.5*rnd(i))*Math.sqrt(vol);
        if(af)ell2(out,A,r*1.1,J,i);else{const N=[A[0]/.094,(A[1]-1.452)/.103,(A[2]+.032)/.11],pts=[],ln=(.05+.09*Math.max(0,.6-e))*len;for(let t=0;t<=14;t++){const f=t/14,w=f*Math.PI*(4+len*2)+i;pts.push([A[0]+N[0]*.018*vol+Math.cos(w)*r*.62,A[1]+N[1]*.014-ln*f,A[2]+N[2]*.018*vol+Math.sin(w)*r*.62,.0092*(1-.5*f)*(t?1:.5)])}tube(pts,5,.75,i,out,J,f=>f*.4)}}
      if(!af&&bangs>0)strands(k=>k==='pony',bmap)}
  else if(id==='iro'){cap=.3;for(let i=0;i<34;i++){const f=i/33,e=mix(.75,2.75,f),A=[rnd(i)*.034-.017,1.452+Math.sin(e)*.104,-.032+Math.cos(e)*.108],h2=.085*len*Math.sin(Math.PI*(.18+f*.72)),N=[(rnd(i+3)-.5)*.55,Math.sin(e),Math.cos(e)],pts=[];for(let t=0;t<=5;t++){const g=t/5;pts.push([A[0]+N[0]*h2*g,A[1]+N[1]*h2*g,A[2]+N[2]*h2*g-.02*g*g,.017*(1-g*.9)*(t?1:.8),[1,0,0]])}tube(pts,5,.6,i,out,J,null)}}
  return {g:arr(out),cap,scalp:id==='glatze'?1:0};
}
function ell2(out,c,r,J,id){const b=out.pos.length/3,A=7,B=5;for(let i=0;i<=B;i++)for(let k=0;k<=A;k++){const v=i/B*Math.PI,u=k/A*6.2832,n=[Math.sin(v)*Math.cos(u),Math.cos(v),Math.sin(v)*Math.sin(u)];out.pos.push(c[0]+n[0]*r,c[1]+n[1]*r,c[2]+n[2]*r);out.nor.push(...n);out.uv.push(rnd(id+k),.3);out.body.push(id,1,0);out.ji.push(J,0,0,0);out.jw.push(255,0,0,0);out.sway.push(0);if(i<B&&k<A){const q=b+i*(A+1)+k;out.idx.push(q,q+1,q+A+1,q+1,q+A+2,q+A+1)}}}
/* Dreiecke so drehen, dass sie zur Punktnormale passen (sonst zeigt die Umrisslinie nach innen) */
function orient(o){const P=o.pos,N=o.nor,I=o.idx;for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  if((uy*vz-uz*vy)*(N[a]+N[b]+N[c])+(uz*vx-ux*vz)*(N[a+1]+N[b+1]+N[c+1])+(ux*vy-uy*vx)*(N[a+2]+N[b+2]+N[c+2])<0){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}}return o}
const arr=o=>orient(o)&&({pos:new Float32Array(o.pos),nor:new Float32Array(o.nor),uv:new Float32Array(o.uv),body:new Float32Array(o.body),ji:new Uint8Array(o.ji),jw:new Uint8Array(o.jw),sway:new Float32Array(o.sway),idx:o.pos.length/3>65535?new Uint32Array(o.idx):new Uint16Array(o.idx)});
function geo(a){
  const g=new BufferGeometry(),n=a.pos.length/3;
  g.setAttribute('position',new BufferAttribute(a.pos,3));g.setAttribute('normal',new BufferAttribute(a.nor,3));g.setAttribute('uv',new BufferAttribute(a.uv||new Float32Array(n*2),2));g.setAttribute('body',new BufferAttribute(a.body||a.pos.slice(),3));
  g.setAttribute('ji',new BufferAttribute(a.ji,4));g.setAttribute('jw',new BufferAttribute(a.jw,4,true));if(a.sway)g.setAttribute('sway',new BufferAttribute(a.sway,1));g.setIndex(new BufferAttribute(a.idx,1));return g;
}
/* Rock und Kleidsaum: Ring um die Hüfte, unten an den Beinen mitgeführt */
function skirt(y0,y1,r0,r1,pl,dep,go){
  const o=blank(),S=72,H=9,h=D.bi.C_Hips,l=D.bi.L_UpperLeg,r=D.bi.R_UpperLeg,ll=D.bi.L_LowerLeg,rl=D.bi.R_LowerLeg;
  for(let i=0;i<=H;i++)for(let k=0;k<=S;k++){const f=i/H,a=go?mix(go,Math.PI*2-go,k/S):k/S*Math.PI*2,y=mix(y0,y1,f),q=1+(pl?dep*f*Math.cos(a*pl):0),R=mix(r0,r1,Math.pow(f,.8))*q,x=Math.sin(a)*R,z=Math.cos(a)*R*.9+.004;
    o.pos.push(x,y,z);o.nor.push(0,0,0);o.uv.push(k/S,f);o.body.push(x,y,z);const s=ss(-.05,.05,x),lg=ss(.9,.7,y)*.72,kn=ss(.52,.35,y)*.7;
    const w=[1-lg,lg*(1-kn)*s,lg*(1-kn)*(1-s),lg*kn].map(v=>Math.round(v*255));w[0]+=255-w[0]-w[1]-w[2]-w[3];o.ji.push(h,l,r,x>0?ll:rl);o.jw.push(...w);o.sway.push(f*f*.35);if(i<H&&k<S){const b=i*(S+1)+k;o.idx.push(b,b+S+1,b+1,b+1,b+S+1,b+S+2)}}
  const A=arr(o),w=new Uint16Array(A.pos.length/3).map((_,i)=>!go&&i%(S+1)===S?i-S:i),N=normals(A.pos,A.idx,w,A.pos.length/3);for(let i=0;i<w.length;i++)for(let c=0;c<3;c++)A.nor[i*3+c]=N[w[i]*3+c];return A;
}
/* ---------- Kleiderschrank: Schnitt, Weite, Einzelheiten ---------- */
const TOPIN=(x,y)=>y>.7&&y<1.335&&Math.abs(x)<.6,BOTIN=(x,y)=>y<1.02&&Math.abs(x)<.3,FOOTIN=h=>(x,y)=>y<h&&Math.abs(x)<.3;
const T0=[[.75,.142],[.9,.131],[1.0,.112],[1.1,.104]],T1=[[.75,.158],[.86,.156],[.93,.142],[1.0,.134],[1.1,.121]],T2=[[.75,.165],[.88,.162],[.95,.158],[1.0,.152],[1.1,.137]];
const A0=[[.1,.05],[.2,.049],[.3,.047]],A1=[[.1,.055],[.25,.053],[.45,.047],[.52,.044],[.55,.031]],A2=[[.1,.064],[.2,.064],[.4,.061],[.48,.06],[.525,.052],[.548,.033]];
export const WEAR={
 /* Oberteile */
 tee:{s:'top',cut:[1,[.86,.215,1.262,.062],[0,0,1.285,0]],sh:{in:TOPIN,th:.0065,torso:T0,arm:A0,smooth:3},rib:.004},
 crop:{s:'top',cut:[1,[1.005,.205,1.262,.064],[0,0,1.285,0]],sh:{in:TOPIN,th:.0065,torso:T0,arm:A0,smooth:3},rib:.004},
 vtee:{s:'top',cut:[1,[.86,.2,1.205,.058],[1,0,1.28,0]],sh:{in:TOPIN,th:.006,torso:T0,arm:A0,smooth:3},rib:.005},
 tank:{s:'top',cut:[1,[.88,.092,1.205,.06],[0,0,1.2,.014]],sh:{in:TOPIN,th:.0045,torso:T0,smooth:2},rib:.003},
 sport:{s:'top',cut:[1,[1.03,.092,1.215,.058],[0,0,1.19,.019]],sh:{in:TOPIN,th:.004,smooth:1},rib:.01},
 lang:{s:'top',cut:[1,[.86,.548,1.27,.056],[0,0,1.288,0]],sh:{in:TOPIN,th:.0055,torso:T0,arm:[[.1,.046],[.4,.04],[.55,.028]],smooth:3},rib:.006},
 rolli:{s:'top',cut:[1,[.86,.55,1.34,.3],[0,0,1.34,0]],sh:{in:TOPIN,th:.0065,torso:T0,arm:[[.1,.05],[.4,.045],[.55,.03]],smooth:2},rib:.012,d:13},
 hemd:{s:'top',cut:[1,[.85,.55,1.235,.048],[1,0,1.292,0]],sh:{in:TOPIN,th:.008,torso:T1,arm:A1,smooth:4},rib:.006,d:6,x:'kragen'},
 pulli:{s:'top',cut:[1,[.85,.553,1.272,.055],[0,0,1.288,0]],sh:{in:TOPIN,th:.011,torso:T2,arm:A2,smooth:5},rib:.02,d:14},
 hoodie:{s:'top',cut:[1,[.845,.553,1.278,.052],[0,0,1.29,0]],sh:{in:TOPIN,th:.012,torso:T2,arm:A2,smooth:5},rib:.02,d:5,x:'kapuze'},
 kleid:{s:'top',cut:[1,[.955,.092,1.21,.06],[0,0,1.215,.017]],sh:{in:TOPIN,th:.005,torso:[[.9,.13],[.97,.112],[1.03,.1],[1.1,.098]],smooth:3},rib:.0,sk:[.985,.56,.113,.2,0,0]},
 ruesche:{s:'top',cut:[1,[.955,.2,1.235,.062],[0,0,1.26,0]],sh:{in:TOPIN,th:.006,torso:[[.9,.13],[.97,.112],[1.03,.1],[1.1,.098]],arm:[[.1,.06],[.17,.066],[.2,.045]],smooth:3},rib:.0,sk:[.985,.52,.113,.235,14,.07]},
 /* Jacken, offen über dem Oberteil */
 bomber:{s:'over',cut:[1,[.925,.553,1.262,.05],[0,.036,1.3,0]],sh:{in:TOPIN,th:.018,torso:[[.9,.13],[.95,.152],[1.0,.158],[1.1,.146]],arm:[[.1,.071],[.2,.072],[.4,.071],[.48,.07],[.527,.06],[.55,.036]],smooth:6},rib:.022,d:4,x:'stand'},
 jacke:{s:'over',cut:[1,[.89,.556,1.25,.06],[1,.045,1.292,0]],sh:{in:TOPIN,th:.015,torso:[[.86,.145],[1,.14],[1.1,.132]],arm:[[.1,.062],[.4,.056],[.55,.043]],smooth:5},rib:.004,d:4,x:'kragen'},
 jeansj:{s:'over',cut:[1,[.915,.556,1.25,.06],[1,.04,1.292,0]],sh:{in:TOPIN,th:.015,torso:[[.9,.14],[1,.144],[1.1,.134]],arm:[[.1,.062],[.4,.056],[.55,.042]],smooth:5},rib:.014,d:6,x:'kragen'},
 zipper:{s:'over',cut:[1,[.84,.553,1.262,.056],[0,.036,1.29,0]],sh:{in:TOPIN,th:.016,torso:T2,arm:A2,smooth:5},rib:.02,d:5,x:'kapuze'},
 mantel:{s:'over',sk:[.93,.5,.152,.2,0,0,.3],cut:[1,[.9,.556,1.235,.062],[1,.03,1.292,0]],sh:{in:TOPIN,th:.02,torso:[[.5,.19],[.8,.172],[1,.146],[1.1,.138]],arm:[[.1,.068],[.4,.064],[.55,.052]],smooth:7},rib:.003,x:'kragen',coat:1},
 bademantel:{s:'over',sk:[.95,.46,.128,.19,0,0,.1],cut:[1,[.93,.54,1.17,.07],[1,.012,1.285,0]],sh:{in:TOPIN,th:.019,torso:[[.5,.185],[.8,.165],[.95,.12],[1.1,.138]],arm:[[.1,.07],[.4,.075],[.55,.075]],smooth:6},rib:.016,coat:1},
 weste:{s:'over',cut:[1,[.89,.13,1.24,.062],[1,.045,1.29,0]],sh:{in:TOPIN,th:.018,torso:T2,arm:[[.1,.066],[.14,.066]],smooth:5},rib:.005,d:4},
 /* Hosen */
 jeans:{s:'bot',cut:[2,[.945,.075]],sh:{in:BOTIN,th:.006,leg:[[.08,.064],[.2,.061],[.3,.059],[.5,.06],[.75,.074]],smooth:3},rib:.0,d:1},
 weit:{s:'bot',cut:[2,[.95,.045]],sh:{in:BOTIN,th:.008,leg:[[.04,.094],[.3,.088],[.6,.08],[.78,.08]],smooth:4,hem:1},rib:0,d:16,wide:1},
 cargo:{s:'bot',cut:[2,[.955,.098]],sh:{in:BOTIN,th:.009,leg:[[.09,.066],[.125,.066],[.17,.079],[.24,.082],[.55,.081],[.78,.082]],smooth:4},rib:.012,d:2,wide:1},
 jogger:{s:'bot',cut:[2,[.95,.095]],sh:{in:BOTIN,th:.008,leg:[[.09,.059],[.125,.059],[.19,.066],[.3,.069],[.6,.072],[.78,.078]],smooth:4},rib:.016,d:3,wide:1},
 shorts:{s:'bot',cut:[2,[.945,.655]],sh:{in:BOTIN,th:.009,leg:[[.6,.094],[.78,.082]],smooth:3},rib:.004,d:1},
 leggings:{s:'bot',slim:1,cut:[2,[.955,.095]],sh:{in:BOTIN,th:.0028,smooth:1},rib:.004},
 radler:{s:'bot',cut:[2,[.955,.56]],sh:{in:BOTIN,th:.0028,smooth:1},rib:.006},
 rock:{s:'bot',cut:[2,[.95,.915]],sh:{in:BOTIN,th:.007,smooth:2},rib:.03,sk:[.93,.63,.112,.2,0,0]},
 falten:{s:'bot',cut:[2,[.95,.915]],sh:{in:BOTIN,th:.007,smooth:2},rib:.03,sk:[.93,.66,.112,.2,22,.075]},
 langrock:{s:'bot',cut:[2,[.95,.915]],sh:{in:BOTIN,th:.007,smooth:2},rib:.03,sk:[.93,.2,.112,.24,10,.06]},
 /* Socken */
 socken:{s:'sock',cut:[3,[.17]],sh:{in:FOOTIN(.25),th:.0022,smooth:2},rib:.014},
 knie:{s:'sock',cut:[3,[.46]],sh:{in:FOOTIN(.55),th:.0022,smooth:1},rib:.012},
 over:{s:'sock',cut:[3,[.66]],sh:{in:FOOTIN(.75),th:.0022,smooth:1},rib:.012},
 stulpen:{s:'sock',cut:[2,[.42,.06]],sh:{in:FOOTIN(.5),th:.006,leg:[[.05,.062],[.12,.06],[.3,.06],[.42,.056]],smooth:3},rib:.016,d:14},
 /* Schuhe */
 sneaker:{s:'shoes',cut:[3,[.148]],shoe:{h:.155,sole:.02,w:.043,sh:.041,top:.074,toe:.043},d:7},
 flach:{s:'shoes',cut:[3,[.07]],shoe:{h:.082,sole:.019,w:.043,sh:.036,top:.07,toe:.041},d:8},
 loafer:{s:'shoes',cut:[3,[.055]],shoe:{h:.068,sole:.014,w:.041,sh:.036,top:.05,toe:.036,heel:.008},d:15},
 boots:{s:'shoes',cut:[3,[.215]],shoe:{h:.23,sole:.03,w:.046,sh:.045,top:.084,toe:.052,heel:.006},d:9},
 stiefel:{s:'shoes',cut:[3,[.40]],shoe:{h:.42,sole:.02,w:.042,sh:.046,top:.078,toe:.043,heel:.014,sh2:.058},d:12},
 sandalen:{s:'shoes',cut:[3,[.0]],shoe:{sandal:1,sole:.015,w:.043,h:.06,sh:.036,top:.06,toe:.036},d:10},
 puschen:{s:'shoes',cut:[3,[.062]],shoe:{h:.075,sole:.012,w:.05,sh:.042,top:.075,toe:.056},d:11},
 /* barfuß = kein Schuh */
};
/* Schuh: Sohle, Vorderteil als gewölbte Form, Schaft um den Knöchel */
const FW=[[-1,.0],[-.97,.42],[-.88,.68],[-.6,.8],[-.2,.8],[.2,.93],[.45,1.0],[.68,.95],[.86,.72],[.96,.42],[1,.0]];
function shoeGeo(o){
  const out=blank(),z0=-.0785,z1=.1165,cz=(z0+z1)/2,hz=(z1-z0)/2;
  for(const s of [-1,1]){const cx=.0698*s,F=D.bi[(s>0?'L_':'R_')+'Foot'],T=D.bi[(s>0?'L_':'R_')+'ToeBase'],LL=D.bi[(s>0?'L_':'R_')+'LowerLeg'];
    const we=(y,z)=>{const t=ss(.045,.075,z)*(1-ss(.08,.1,y)),l=ss(.07,.125,y);return [F,T,LL,0,Math.round((1-t-l*(1-t))*255),Math.round(t*255),Math.round(l*(1-t)*255),0]};
    const V=(x,y,z,n,part,bx,by,bz)=>{out.pos.push(cx+x*s,y,z);out.nor.push(n[0]*s,n[1],n[2]);out.uv.push(part,0);out.body.push(bx,by,bz);const w=we(y,z);w[4]+=255-w[4]-w[5]-w[6];out.ji.push(...w.slice(0,4));out.jw.push(...w.slice(4));out.sway.push(0);return out.pos.length/3-1};
    const quad=(a,b,c,d)=>{s>0?out.idx.push(a,b,c,b,d,c):out.idx.push(a,c,b,b,c,d)};
    const Zs=[-1,-.985,-.94,-.85,-.7,-.5,-.25,0,.2,.35,.5,.62,.74,.85,.93,.98,1],wid=q=>Math.abs(q)===1?0:lut(FW,q)*o.w,cu=q=>.004*Math.sin((q+1)*1.6);
    const lift=q=>Math.max(0,q-.6)*.022,hee=q=>(o.heel||0)*ss(-.1,-.45,q);
    /* Sohle: Oberkante, Rand, Unterkante */
    const g=1.06,A=[];for(const q of Zs){const w=wid(q)*(g+.0012/o.w),z=cz+q*hz*1.02,y=lift(q),yt=o.sole+y+hee(q)*.8,x=cu(q);const yb=y*.9;
      A.push([V(x,yb,z,[0,-1,0],0,0,0,q),V(x+w*.94,yb,z,[.6,-.7,q*.4],0,1,0,q),V(x+w,yb+.004,z,[1,0,q],0,1,.2,q),V(x+w,yt,z,[1,.1,q],0,1,1,q),V(x+w*.9,yt+.001,z,[0,1,0],0,.8,1,q),V(x,yt+.001,z,[0,1,0],0,0,1,q),V(x-w*.9,yt+.001,z,[0,1,0],0,-.8,1,q),V(x-w,yt,z,[-1,.1,q],0,-1,1,q),V(x-w,yb+.004,z,[-1,0,q],0,-1,.2,q),V(x-w*.94,yb,z,[-.6,-.7,q*.4],0,-1,0,q),V(x,yb,z,[0,-1,0],0,0,0,q)])}
    for(let i=1;i<A.length;i++)for(let k=0;k<A[0].length-1;k++)quad(A[i-1][k],A[i][k],A[i-1][k+1],A[i][k+1]);
    if(o.sandal){for(const [q,h,b] of [[.42,.042,.075],[.05,.062,.055]]){const R=[];for(const dz of [-1,1]){const r=[];for(let k=0;k<=10;k++){const a=k/10*Math.PI,w=wid(q)*1.03,z=cz+(q+dz*b)*hz;r.push(V(cu(q)+Math.cos(a)*w,o.sole+Math.pow(Math.sin(a),.75)*h,z,[Math.cos(a),Math.sin(a),0],1,Math.cos(a),Math.sin(a),q))}R.push(r)}for(let k=0;k<10;k++)quad(R[0][k],R[1][k],R[0][k+1],R[1][k+1])}
      const r1=[],r2=[];for(let k=0;k<=16;k++){const a=k/16*Math.PI*2,x=Math.sin(a)*.033,z=-.034+Math.cos(a)*.037;r1.push(V(x,.079+Math.cos(a)*.006,z,[Math.sin(a),0,Math.cos(a)],1,Math.sin(a),0,0));r2.push(V(x,.089+Math.cos(a)*.006,z,[Math.sin(a),0,Math.cos(a)],1,Math.sin(a),1,0))}for(let k=0;k<16;k++)quad(r1[k],r1[k+1],r2[k],r2[k+1]);continue}
    /* Oberschuh */
    const hgt=q=>q<.05?o.top:q<.62?mix(o.top,o.toe,ss(.05,.62,q)):o.toe*Math.sqrt(Math.max(.02,1-Math.pow((q-.62)/.4,2.4))),N=14,U=[];
    for(const q of Zs){const w=wid(q)*(1+.0008/o.w),z=cz+q*hz,x=cu(q),yb=o.sole+lift(q)+hee(q)*.8-.002,H=Math.max(.004,hgt(q)*(q<-.9?.92:1)-o.sole+hee(q)*.4),r=[];for(let k=0;k<=N;k++){const a=k/N*Math.PI,cxx=Math.cos(a),sy=Math.sin(a),px=Math.sign(cxx)*Math.pow(Math.abs(cxx),.72)*(1-.22*sy*sy*(q<.45?1:.5)),py=Math.pow(sy,.62);r.push(V(x+px*w,yb+py*H,z+(q>.9?.0:0),[cxx,sy*.9+.1,q>.6?(q-.6)*1.6:q<-.8?-1.2:0],1,px,py,q))}U.push(r)}
    for(let i=1;i<U.length;i++)for(let k=0;k<N;k++)quad(U[i-1][k],U[i][k],U[i-1][k+1],U[i][k+1]);
    /* Schaft */
    const y0=o.top*.55,y1=o.h,M=o.h>.3?9:6,Q=20,X=[];for(let i=0;i<=M;i++){const f=i/M,y=mix(y0,y1,f),fr=ss(.12,.05,y),rx=mix(o.sh,o.sh2||o.sh*.99,ss(.15,.4,y))*(1-.03*Math.sin(f*Math.PI)),zc=mix(lut(LEGZ,y),-.018,fr*.6),rzf=mix(o.sh*1.02,o.sh*1.25,fr),rzb=mix(o.sh*1.02,o.sh*1.05,fr),r=[];for(let k=0;k<=Q;k++){const a=k/Q*Math.PI*2,c=Math.cos(a),si=Math.sin(a);r.push(V(si*rx+cu(-.3),y+(c>0?.008*f*c:-.004*f*c),zc+c*(c>0?rzf:rzb),[si,0,c],2,si,f,c))}X.push(r)}
    for(let i=1;i<=M;i++)for(let k=0;k<Q;k++)quad(X[i-1][k],X[i-1][k+1],X[i][k],X[i][k+1]);
  }
  return arr(out);
}
const COVER={hemd:1};

/* ---------- Figur ---------- */
const mat=(frag,u,o)=>new ShaderMaterial({vertexShader:VERT,fragmentShader:'precision highp float;'+LIGHT+CUT+(o&&o.pat?PAT:'')+frag,uniforms:u,side:(o&&o.side)??FrontSide,defines:(o&&o.def)||{}});
const V4=a=>new Vector4(a[0]||0,a[1]||0,a[2]||0,a[3]||0);
const decal={};
const DECALS=['','stern','herz','blitz','pfote','smiley','mond','wusel','flamme','kirsche','note'];
function decalTex(k,col){
  const id=k+col;if(decal[id])return decal[id];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.translate(128,128);x.fillStyle=x.strokeStyle=col;x.lineCap=x.lineJoin='round';
  const poly=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};
  if(k==='stern')poly(Array.from({length:10},(_,i)=>{const r=i%2?42:100,a=i*Math.PI/5-Math.PI/2;return [Math.cos(a)*r,Math.sin(a)*r]}));
  if(k==='herz'){x.beginPath();x.moveTo(0,90);x.bezierCurveTo(-130,0,-90,-100,0,-40);x.bezierCurveTo(90,-100,130,0,0,90);x.fill()}
  if(k==='blitz')poly([[20,-110],[-60,15],[-5,15],[-25,110],[65,-25],[8,-25]]);
  if(k==='pfote'){x.beginPath();x.ellipse(0,40,52,42,0,0,7);x.fill();[[-68,-8,-.4],[-26,-58,-.1],[26,-58,.1],[68,-8,.4]].forEach(([a,b,r])=>{x.beginPath();x.ellipse(a,b,19,27,r,0,7);x.fill()})}
  if(k==='smiley'){x.beginPath();x.arc(0,0,95,0,7);x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(-33,-22,12,0,7);x.arc(33,-22,12,0,7);x.fill();x.lineWidth=13;x.beginPath();x.arc(0,8,52,.3,Math.PI-.3);x.stroke()}
  if(k==='mond'){x.beginPath();x.arc(0,0,92,0,7);x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(42,-24,78,0,7);x.fill()}
  if(k==='wusel'){x.font='900 64px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('fluselo',0,4)}
  if(k==='flamme'){x.beginPath();x.moveTo(0,-110);x.bezierCurveTo(20,-50,80,-20,70,45);x.bezierCurveTo(62,95,20,105,0,105);x.bezierCurveTo(-45,105,-80,70,-65,20);x.bezierCurveTo(-55,-10,-35,-10,-30,-40);x.bezierCurveTo(-10,-30,-5,-70,0,-110);x.fill()}
  if(k==='kirsche'){x.lineWidth=9;x.beginPath();x.moveTo(-42,45);x.quadraticCurveTo(-20,-40,30,-95);x.quadraticCurveTo(40,-30,48,55);x.stroke();x.beginPath();x.arc(-46,58,40,0,7);x.fill();x.beginPath();x.arc(48,66,40,0,7);x.fill()}
  if(k==='note'){x.lineWidth=15;x.beginPath();x.moveTo(-30,60);x.lineTo(-30,-75);x.lineTo(62,-95);x.lineTo(62,38);x.stroke();x.beginPath();x.ellipse(-54,64,32,24,-.3,0,7);x.fill();x.beginPath();x.ellipse(38,42,32,24,-.3,0,7);x.fill()}
  const t=new CanvasTexture(c);t.flipY=false;t.colorSpace=NoColorSpace;return decal[id]=t;
}
const tM=new Matrix4(),tQ=new Quaternion(),tE=new Euler(),tV=new Vector3(),ONE=new Vector3(1,1,1);
class Figur{
  constructor(){
    this.scene=new Scene();this.root=new Group();this.scene.add(this.root);this.nB=D.bones.length;this.bd=new Float32Array(this.nB*16);this.bt=new DataTexture(this.bd,4,this.nB,RGBAFormat,FloatType);this.bt.needsUpdate=true;
    this.W=D.bones.map(()=>new Matrix4());this.sw=new Vector3();this.swV=new Vector3();this.lastH=null;
    this.U={uB:{value:this.bt},uL:{value:new Vector3(.38,.62,.68).normalize()},uSway:{value:this.sw},uGlow:{value:new Vector3()}};
    this.pose={};this.cur={};this.hip=[0,0,0];this.face={};this.fw={};this.look=[0,0];this.lk=[0,0];this.t=0;this.act='idle';this.actT=0;this.meshes=[];this.blinkT=2;this.px=1;
  }
  uni(o){return Object.assign({uOut:{value:0}},this.U,o)}
  add(a,m,line,k){
    const g=a.isBufferGeometry?a:geo(a),me=new Mesh(g,m);me.frustumCulled=false;me.userData.k=k;this.root.add(me);this.meshes.push(me);
    if(line){const u=this.uni({uC:{value:line.c},uK:{value:line.k||0},uA:{value:line.a||new Vector4()},uBb:{value:line.b||new Vector4()},uM:{value:line.k?1:0},uHl:{value:line.hl||0},uCk:m.uniforms.uCk,uCa:m.uniforms.uCa,uCb:m.uniforms.uCb});u.uOut={value:.002};const lm=new Mesh(g,mat(LINE,u,{side:BackSide,def:m.defines&&m.defines.SWAY?{SWAY:1}:{}}));lm.frustumCulled=false;lm.userData.line=line.w||1;this.root.add(lm);this.meshes.push(lm)}
    return me;
  }
  /* L: Aussehen, siehe koerper.js und Editor */
  set(L){
    this.L=L;const old=this.meshes;this.meshes=[];old.forEach(m=>{this.root.remove(m);if(!m.userData.keep)m.geometry.dispose();m.material.dispose()});
    const S=scales(L.b||{});this.S=S;const f=L.f||{},w=L.w||{};
    const items=['sock','bot','top','over','shoes'].map(s=>w[s]&&WEAR[w[s].id]?Object.assign({slot:s,o:w[s]},WEAR[w[s].id]):null).filter(Boolean);
    const tuck=L.steck&&items.find(i=>i.slot==='top')&&items.find(i=>i.slot==='bot');
    let order=['sock','bot','top','over','shoes'];if(tuck)order=['sock','top','bot','over','shoes'];
    items.sort((a,b)=>order.indexOf(a.slot)-order.indexOf(b.slot));
    const covers=(from,ab)=>{const k=[0,0,0,0],a=[new Vector4(),new Vector4(),new Vector4(),new Vector4()],b=[new Vector4(),new Vector4(),new Vector4(),new Vector4()];let i=0;items.slice(from).reverse().forEach(it=>{if(i<4&&!(it.shoe&&(it.shoe.sandal||ab&&ab.slot==='bot'&&!ab.slim&&(ab.wide||it.shoe.h<.2)&&!it.shoe.sh2))){k[i]=it.cut[0];a[i]=V4(it.cut[1]);b[i]=V4(it.cut[2]||[]);i++}});return {uCk:{value:k},uCa:{value:a},uCb:{value:b}}};
    const hc=hex(f.hair),skin=hex(f.skin),ln=(c,m)=>c.clone().multiplyScalar(m??.32),H=hair(f);
    const sl=skin.clone().multiply(new Vector3(.45,.27,.27));
    this.add({...D.parts.koerper,body:D.parts.koerper.pos.slice(),pos:D.parts.koerper.pos,nor:D.parts.koerper.nor},mat(SKIN,this.uni({uC:{value:skin},uHair:{value:hc},uU:{value:hex(f.under||'#3a3550')},uNail:{value:hex(f.nail||f.skin)},uScalp:{value:H.scalp},...covers(0)})),{c:sl,hl:1-H.scalp});
    /* Gesicht */
    const fu={uT:{value:D.tex},uC:{value:skin},uHair:{value:hc},uBrow:{value:hex(f.brow||f.hair)},uEye:{value:hex(f.eye)},uEye2:{value:hex(f.eye2||f.eye)},uLip:{value:hex(f.lip||'#d9727f')},uMk:{value:new Vector4(f.lipA??.35,f.shadA??0,0,0)},uMkC:{value:hex(f.mk||'#8B66F5')},uScalp:{value:H.scalp},uFr:{value:f.fr?1:0},uBlush:{value:f.blush??.4},uBeard:{value:f.beard||0},uLash:{value:f.lashC?1:0},uLen:{value:f.lash??1},uMark:{value:f.mark||0},uIris:{value:f.iris||0}};
    this.fgeo=[];for(const k of ['gesicht','mund','iris','glanz']){const p=D.parts[k],g=geo({...p,pos:p.pos.slice(),body:p.pos.slice()});this.shape(g,p,L.b||{});const none={uCk:{value:[0,0,0,0]},uCa:{value:[0,1,2,3].map(()=>new Vector4())},uCb:{value:[0,1,2,3].map(()=>new Vector4())}};
      const m=this.add(g,mat(FACE,this.uni({...fu,...none}),{side:k==='gesicht'||k==='glanz'?DoubleSide:FrontSide}),k==='gesicht'?{c:sl,w:.9,hl:1-H.scalp}:null);if(k==='glanz')m.renderOrder=3;this.fgeo.push([g,p,g.attributes.position.array.slice()])}
    this.fkey='';
    /* Haare */
    const none={uCk:{value:[0,0,0,0]},uCa:{value:[0,1,2,3].map(()=>new Vector4())},uCb:{value:[0,1,2,3].map(()=>new Vector4())}};
    if(H.g.idx.length)this.add(H.g,mat(HAIR,this.uni({uHair:{value:hc},uTip:{value:hex(f.tip||f.hair)},uStr:{value:hex(f.str||f.hair)},uHp:{value:new Vector4(f.tipP??.45,f.tip?1:0,f.str?1:0,f.gloss??1)},...none}),{side:DoubleSide,def:{SWAY:1}}),{c:ln(hc,.3),w:.9});
    /* Kleidung */
    items.forEach((it,i)=>{const o=it.o,c1=hex(o.c),c2=hex(o.c2||'#ffffff'),tr=hex(o.tr||o.c),li=hex(o.li||o.c),ct=it.cut.slice();let a=V4(ct[1]),b=V4(ct[2]||[]);
      if(o.zu&&it.slot==='over')b.y=0;
      const u=this.uni({uK:{value:ct[0]},uA:{value:a},uBb:{value:b},uC1:{value:c1},uC2:{value:c2},uC3:{value:o.li?li:c1.clone().multiplyScalar(.62)},uTr:{value:tr},uP:{value:o.p||0},uPs:{value:o.ps||1},uD:{value:it.d||0},uRib:{value:it.rib||0},uDec:{value:decalTex(o.dec||'stern',o.dc||'#ffffff')},uDecOn:{value:o.dec?1:0},uNeon:{value:o.neon?1:0},...(it.shoe?none:covers(i+1,it))});
      if(it.shoe){this.add(shoeGeo(it.shoe),mat(CLOTH,u,{side:DoubleSide,pat:1,def:{SHOE:1}}),{c:ln(c1,.34)});return}
      this.add(shell(it.sh),mat(CLOTH,u,{side:DoubleSide,pat:1,def:{CUTTED:1}}),{c:ln(c1,.34),k:ct[0],a,b});
      const extra=(g,sway,col)=>{const u2={...u,uC1:{value:col||c1}};if(col)u2.uP={value:0};this.add(g,mat(CLOTH,u2,{side:DoubleSide,pat:1,def:sway?{SWAY:1}:{}}),{c:ln(col||c1,.34)})};
      if(it.sk)extra(skirt(...it.sk),1);
      if(it.x==='kapuze'){const k=blank(),J=D.bi.C_UpperChest,q=it.slot==='over'?1.1:1;for(const [r,yy,zz,t] of [[.062,1.287,-.05,.024],[.05,1.272,-.072,.028],[.034,1.25,-.088,.026]]){const pts=[];for(let j=0;j<=16;j++){const an=mix(-2.45,2.45,j/16),fr=Math.cos(an);pts.push([Math.sin(an)*r*1.12*q,yy-.012*Math.max(0,-fr)-(fr<-.2?(-fr-.2)*.022:0),zz-fr*r*1.0*q,t*(.42+.58*ss(-1.05,.2,fr))])}tube(pts,8,.75,0,k,J,null)}extra(arr(k));
        const c=blank();for(const s of [-1,1])tube([[s*.03,1.262,.028,.0024],[s*.033,1.235,.058,.0024],[s*.034,1.2,.082,.0024],[s*.034,1.165,.12,.003]],5,1,0,c,J,f2=>f2*.2);extra(arr(c),0,tr)}
      if(it.x==='stand'){const k=blank(),N=20,J=D.bi.C_UpperChest,R0=[];for(let j=0;j<=N;j++){const an=mix(-2.72,2.72,j/N)+Math.PI,fr=Math.cos(an),bk=(1-fr)/2,r=[];[[.047,1.297,0],[.0455,1.312,1],[.0505,1.318,1],[.057,1.31,1],[.064,1.286,0]].forEach(([q,y,m])=>{k.pos.push(Math.sin(an)*q*1.05,y-.034*(1-bk),-.028+fr*q*1.08+(1-bk)*.012);k.nor.push(Math.sin(an),m,fr);k.uv.push(0,0);k.body.push(Math.sin(an)*.1,1.32,fr*.1);k.ji.push(J,0,0,0);k.jw.push(255,0,0,0);k.sway.push(0);r.push(k.pos.length/3-1)});R0.push(r)}for(let j=1;j<=N;j++)for(let m=0;m<4;m++)k.idx.push(R0[j-1][m],R0[j-1][m+1],R0[j][m],R0[j-1][m+1],R0[j][m+1],R0[j][m]);const A=arr(k),id=new Uint16Array(A.pos.length/3).map((_,q2)=>q2);A.nor=normals(A.pos,A.idx,id,id.length);extra(A,0,tr)}
      if(it.x==='kragen'){const k=blank(),J=D.bi.C_UpperChest,q=it.slot==='over'?1.16:1;for(const s of [-1,1]){const b0=k.pos.length/3,N=9;for(let j=0;j<=N;j++){const f2=j/N,an=mix(Math.PI,.42,f2),r=.05*q,x=s*Math.sin(an)*r*1.1,z=-.028+Math.cos(an)*r,y=1.304-.036*f2*f2,w2=mix(.026,.034,f2);[[x*.95,y,z*1],[x*1.02,y+.012,z*1.02],[x*1.45+s*.004,y-w2*.55,-.028+(z+.028)*1.42+.01*f2],[x*1.5+s*.012*f2,y-w2*1.25,-.028+(z+.028)*1.5+.022*f2]].forEach((p,m)=>{k.pos.push(...p);k.nor.push(x*8,m>1?.4:.9,z*8);k.uv.push(f2,m/3);k.body.push(p[0],p[1],p[2]);k.ji.push(J,0,0,0);k.jw.push(255,0,0,0);k.sway.push(0)});if(j<N)for(let m=0;m<3;m++){const v=b0+j*4+m;s>0?k.idx.push(v,v+1,v+4,v+1,v+5,v+4):k.idx.push(v,v+4,v+1,v+1,v+4,v+5)}}}const A=arr(k),id=new Uint16Array(A.pos.length/3).map((_,q2)=>q2);A.nor=normals(A.pos,A.idx,id,id.length);extra(A)}
    });
    this.acc(w,f,none);
    this.fit();
  }
  /* Kopf, Hals, Gesicht: Zubehör */
  acc(w,f,none){
    const J=D.bi.C_Head,Nk=D.bi.C_Neck,Ch=D.bi.C_UpperChest;const part=(fn,c,j)=>{const o=blank();fn(o);const u=this.uni({uK:{value:0},uA:{value:new Vector4()},uBb:{value:new Vector4()},uC1:{value:hex(c)},uC2:{value:hex(c)},uC3:{value:hex(c).multiplyScalar(.7)},uTr:{value:hex(c)},uP:{value:0},uPs:{value:1},uD:{value:0},uRib:{value:0},uDec:{value:decalTex('stern','#ffffff')},uDecOn:{value:0},uNeon:{value:0},...none});const m=this.add(arr(o),mat(CLOTH,u,{side:DoubleSide,pat:1}),{c:hex(c).multiplyScalar(.35),w:.8});m.renderOrder=4;return m};
    const ring=(c,rx,rz,r,t0,t1,n)=>Array.from({length:n+1},(_,i)=>{const a=mix(t0,t1,i/n);return [c[0]+Math.sin(a)*rx,c[1],c[2]+Math.cos(a)*rz,r]});
    const h=w.head,c=h&&(h.c||'#E84A4A'),c2=h&&(h.c2||'#ffffff');
    if(h&&h.id==='cap')part(o=>{const A=20,B=8,b=0;for(let i=0;i<=B;i++)for(let k=0;k<=A;k++){const e=i/B*1.35,a=k/A*Math.PI*2,p=skull(a,Math.PI/2-e*1.03,.15);o.pos.push(p[0],p[1]+.006,p[2]);o.nor.push(p[0]*8,(p[1]-1.45)*8,p[2]*8+.3);o.uv.push(0,0);o.body.push(0,1,0);o.ji.push(J,0,0,0);o.jw.push(255,0,0,0);o.sway.push(0);if(i<B&&k<A){const q=i*(A+1)+k;o.idx.push(q,q+A+1,q+1,q+1,q+A+1,q+A+2)}}const s=o.pos.length/3;for(let i=0;i<=3;i++)for(let k=0;k<=12;k++){const a=mix(-1.05,1.05,k/12),r=1+i*.2*Math.cos(a*1.1),p=skull(a,.24,.15);o.pos.push(p[0]*(1+i*.015),p[1]+.004-i*i*.0022,-.032+(p[2]+.032)*r);o.nor.push(0,1,.2);o.uv.push(0,0);o.body.push(0,1,0);o.ji.push(J,0,0,0);o.jw.push(255,0,0,0);o.sway.push(0);if(i<3&&k<12){const q=s+i*13+k;o.idx.push(q,q+13,q+1,q+1,q+13,q+14)}}},c);
    if(h&&h.id==='muetze'){part(o=>{const A=24,B=9;for(let i=0;i<=B;i++)for(let k=0;k<=A;k++){const e=i/B*1.3,a=k/A*Math.PI*2,p=skull(a,Math.PI/2-e,.17);o.pos.push(p[0],p[1]+.012*(1-i/B),p[2]);o.nor.push(p[0]*8,(p[1]-1.45)*8,p[2]*8+.3);o.uv.push(0,0);o.body.push(0,1,0);o.ji.push(J,0,0,0);o.jw.push(255,0,0,0);o.sway.push(0);if(i<B&&k<A){const q=i*(A+1)+k;o.idx.push(q,q+A+1,q+1,q+1,q+A+1,q+A+2)}}},c);part(o=>tube(Array.from({length:25},(_,k)=>{const p=skull(k/24*Math.PI*2,.27,.18);return [...p,.0155]}),7,1,0,o,J),c2);part(o=>ell(o,[0,1.592,-.035],[.024,.024,.024],J,0,n=>.12*Math.sin(n[0]*20)*Math.sin(n[1]*20)*Math.sin(n[2]*20)),c2)}
    if(h&&h.id==='stirnband')part(o=>tube(Array.from({length:25},(_,k)=>{const p=skull(k/24*Math.PI*2,.42,.115);return [...p,.011]}),7,.6,0,o,J),c);
    if(h&&h.id==='kopfhoerer'){part(o=>tube(Array.from({length:15},(_,k)=>{const a=mix(-1.62,1.62,k/14);return [Math.sin(a)*.112,1.452+Math.cos(a)*.128,-.03,.0075,[0,0,1]]}),7,1.4,0,o,J),c);for(const s of [-1,1]){part(o=>ell(o,[s*.108,1.432,-.028],[.018,.036,.034],J,0),c);part(o=>ell(o,[s*.121,1.432,-.028],[.008,.022,.02],J,0),c2)}}
    if(h&&h.id==='katze')for(const s of [-1,1]){part(o=>tube([[s*.055,1.535,-.02,.028,[0,0,1]],[s*.064,1.572,-.02,.02,[0,0,1]],[s*.071,1.606,-.02,.002,[0,0,1]]],7,.45,0,o,J),c);part(o=>tube([[s*.055,1.538,-.009,.016,[0,0,1]],[s*.063,1.568,-.01,.011,[0,0,1]],[s*.069,1.592,-.013,.001,[0,0,1]]],7,.3,0,o,J),c2)}
    if(h&&h.id==='schleife'){for(const s of [-1,1])part(o=>tube([[.05,1.543,.02,.004,[0,0,1]],[.05+s*.02,1.55,.022,.017,[0,0,1]],[.05+s*.04,1.556,.02,.021,[0,0,1]],[.05+s*.048,1.557,.018,.004,[0,0,1]]],8,.5,0,o,J),c);part(o=>ell(o,[.05,1.544,.024],[.009,.01,.009],J,0),c)}
    if(h&&h.id==='blume'){for(let i=0;i<5;i++)part(o=>ell(o,[.083+Math.cos(i*1.257)*.013*.6,1.505+Math.sin(i*1.257)*.014,.024-Math.cos(i*1.257)*.011],[.009,.0095,.009],J,0),c);part(o=>ell(o,[.089,1.505,.029],[.006,.007,.007],J,0),'#F5B935')}
    if(h&&h.id==='krone')part(o=>{const n=10;tube(ring([0,1.548,-.03],.066,.07,.006,0,Math.PI*2,24),6,1.3,0,o,J);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=Math.sin(a)*.066,z=-.03+Math.cos(a)*.07;tube([[x,1.546,z,.011,[Math.sin(a),0,Math.cos(a)]],[x*1.05,1.572,z,.007,[Math.sin(a),0,Math.cos(a)]],[x*1.08,1.592,z,.001,[Math.sin(a),0,Math.cos(a)]]],5,.4,0,o,J)}},c);
    const n=w.neck,nc=n&&(n.c||'#E84A4A');
    if(n&&n.id==='schal'){part(o=>{tube(ring([0,1.3,-.026],.06,.062,.021,0,Math.PI*2,20),8,1,0,o,Nk);tube(ring([0,1.279,-.022],.068,.07,.018,0,Math.PI*2,20),8,1,0,o,Ch);tube([[.03,1.28,.045,.016],[.036,1.24,.085,.019],[.038,1.17,.135,.021],[.04,1.08,.14,.022],[.041,1.0,.135,.022]],8,.35,0,o,Ch)},nc)}
    if(n&&n.id==='choker')part(o=>tube(ring([0,1.316,-.027],.0335,.043,.005,0,Math.PI*2,20),6,1.5,0,o,Nk),nc);
    if(n&&n.id==='kette'){part(o=>tube(Array.from({length:21},(_,i)=>{const a=i/20*Math.PI*2;const f2=(Math.cos(a)+1)/2;return [Math.sin(a)*.052,1.302-.075*f2*f2,-.03+Math.cos(a)*.05+.052*f2*f2+.012,.0019]}),5,1,0,o,Ch),nc);part(o=>ell(o,[0,1.219,.094],[.007,.009,.005],Ch,0),nc)}
    if(n&&n.id==='krawatte')part(o=>{tube([[0,1.272,.03,.012,[0,0,1]],[0,1.255,.045,.008,[0,0,1]]],6,.7,0,o,Ch);tube([[0,1.258,.045,.007,[0,0,1]],[0,1.2,.088,.013,[0,0,1]],[0,1.14,.13,.016,[0,0,1]],[0,1.03,.128,.02,[0,0,1]],[0,1.0,.125,.002,[0,0,1]]],6,.25,0,o,Ch)},nc);
    if(n&&n.id==='nkh'){part(o=>tube(ring([0,1.293,-.03],.075,.068,.007,1.1,5.18,16),7,1,0,o,Ch),nc);for(const s of [-1,1])part(o=>ell(o,[s*.062,1.272,.028],[.024,.03,.015],Ch,0),nc)}
    const g=w.glas;if(g){const gc=g.c||'#1E1E2A',ex=.0375,ey=1.411+(this.L.b&&(this.L.b.augeY??.5)-.5)*.02,ez=.083,sq=g.id==='eckig'||g.id==='sonne';
      for(const s of [-1,1]){part(o=>tube(Array.from({length:21},(_,i)=>{const a=i/20*Math.PI*2,k=sq?1/Math.pow(Math.pow(Math.abs(Math.cos(a)),5)+Math.pow(Math.abs(Math.sin(a)),5),.2):1;return [s*ex+Math.cos(a)*.0285*k,ey+Math.sin(a)*(sq?.019:.0275)*k,ez-.55*Math.abs(s*ex+Math.cos(a)*.0285*k)*.34,.0021]}),5,1,0,o,J),gc);part(o=>tube([[s*.066,ey+.006,.07,.002],[s*.098,ey+.006,.02,.002],[s*.103,ey-.004,-.03,.002]],5,1,0,o,J),gc);
        if(g.id==='sonne')part(o=>{const b=o.pos.length/3;o.pos.push(s*ex,ey,ez-.007);o.nor.push(0,.3,1);o.uv.push(0,0);o.body.push(0,1,0);o.ji.push(J,0,0,0);o.jw.push(255,0,0,0);o.sway.push(0);for(let i=0;i<=20;i++){const a=i/20*Math.PI*2,k=1/Math.pow(Math.pow(Math.abs(Math.cos(a)),5)+Math.pow(Math.abs(Math.sin(a)),5),.2),x=s*ex+Math.cos(a)*.0285*k;o.pos.push(x,ey+Math.sin(a)*.019*k,ez-.187*Math.abs(x));o.nor.push(0,.3,1);o.uv.push(0,0);o.body.push(0,1,0);o.ji.push(J,0,0,0);o.jw.push(255,0,0,0);o.sway.push(0);if(i)o.idx.push(b,b+i,b+i+1)}},'#232334')}
      part(o=>tube([[-.012,ey+.004,ez-.001,.002],[0,ey+.007,ez+.001,.002],[.012,ey+.004,ez-.001,.002]],5,1,0,o,J),gc)}
    if(f.ear)for(const s of [-1,1])part(o=>f.ear===1?ell(o,[s*.094,1.372,-.022],[.0042,.0042,.0042],J,0):tube(Array.from({length:13},(_,i)=>{const a=i/12*Math.PI*2;return [s*.095,1.36+Math.cos(a)*.0125,-.022+Math.sin(a)*.0125,.0019]}),5,1,0,o,J),f.earC||'#F5B935');
  }
  /* Gesichtsform: verschiebt die Punkte vor der Mimik */
  shape(g,p,b){
    const P=g.attributes.position.array,v=k=>(b[k]??.5)*2-1;
    const es=1+v('augeG')*.22,eh=1+v('augeH')*.2,ed=v('augeA')*.007,ey=v('augeY')*.009,et=v('augeN')*.28,kb=v('kiefer')*.16,kl=v('kinn')*.016,gb=v('gesichtB')*.1,wa=v('wangen')*.07,nl=v('nase')*.6,mb=v('mundB')*.3,my=v('mundY')*.006,og=v('ohr'),os=v('ohrS'),by=v('braueY')*.007,bd=v('braueD'),bn=v('braueN')*.3;
    for(let i=0;i<P.length;i+=3){let x=P[i],y=P[i+1],z=P[i+2];const X=x,Y=y,Z=z,s=x<0?-1:1,uv=i/3;
      const U=p.uv[uv*2],V=p.uv[uv*2+1],brow=U>.5&&V<.24&&p===D.parts.glanz;
      /* Augen samt Lidern gemeinsam skalieren */
      const cx=.0375*s,cy=1.41,dx=x-cx,dy=y-cy,r=Math.hypot(dx*.85,dy),k=z>.02?ss(.045,.021,r):0;
      if(k>0&&!brow){const a=et*s,ca=Math.cos(a),sa=Math.sin(a);let ax=dx*es,ay=dy*es*eh;const bx=ax*ca-ay*sa,b2=ax*sa+ay*ca;x+=(bx-dx+ed*s)*k;y+=(b2-dy+ey)*k}
      if(brow){const d2=(x-cx);y+=by+(y-1.437)*bd*.5+d2*s*-bn*.6;z+=.0008}
      /* Mund */
      const m=z>.03?ss(.036,.016,Math.hypot(X*.8,Y-1.36)):0;if(m>0){x+=X*mb*m;y+=my*m}
      /* Nase */
      const n=z>.06?ss(.014,.003,Math.hypot(X,Y-1.383)):0;z+=n*nl*.009;
      /* Kiefer, Kinn, Wangen */
      const j=ss(1.395,1.335,Y);x*=1+kb*j*(1-ss(.0,-.04,Z)*.5);const c=ss(1.36,1.325,Y)*ss(0,.05,Z);y-=kl*c;x*=1+gb*ss(1.5,1.44,Y)*ss(-.05,0,Z);
      x*=1+wa*ss(.03,.0,Math.abs(Y-1.375))*ss(0,.03,Z);
      /* Ohren */
      if(p===D.parts.gesicht&&(U<.12||U>.38)&&(V<.09||V>.43)&&Math.abs(X)>.082){const ex=.086*s;const q=1+og*.45;x=ex+(x-ex)*q;y=1.405+(y-1.405)*q;z=-.02+(z+.02)*q;if(os>0&&Y>1.41){y+=os*.045*ss(1.41,1.44,Y);x+=s*os*.022*ss(1.41,1.44,Y);z-=os*.012}}
      P[i]=x;P[i+1]=y;P[i+2]=z}
  }
  fit(){this.hgt=this.S.h}
  /* nur Körper und Gesichtsform ändern, ohne Haare und Kleidung neu zu bauen (für Regler) */
  tune(L){this.L=L;this.S=scales(L.b||{});this.fit();this.fkey='';this.fgeo.forEach(q=>{const P=q[0].attributes.position;P.array.set(q[1].pos);this.shape(q[0],q[1],L.b||{});q[2]=P.array.slice();P.needsUpdate=true})}
  setPose(n,o){if(this.act!==n){this.act=n;this.actT=0}this.ao=o||{}}
  morph(){
    const F=this.fw;let key='';for(const k in F)if(F[k]>.004)key+=k+F[k].toFixed(2);if(key===this.fkey)return;this.fkey=key;
    this.fgeo.forEach(([g,p,base])=>{const P=g.attributes.position.array;P.set(base);for(const k in F){const w=F[k],m=p.mo[k];if(!m||w<.004)continue;const [I,V]=m;for(let i=0;i<I.length;i++){const a=I[i]*3;P[a]+=V[i*3]*w;P[a+1]+=V[i*3+1]*w;P[a+2]+=V[i*3+2]*w}}g.attributes.position.needsUpdate=true});
  }
  step(dt){
    dt=Math.min(dt,.1);this.t+=dt;this.actT+=dt;const t=this.t,k=1-Math.exp(-dt*(this.snap?1e3:9)),P=(POSES[this.act]||POSES.idle)(this.actT,t,this.ao||{});
    const T=P.r||{};for(const b in this.cur)if(!T[b])T[b]=[0,0,0];
    for(const b in T){const c=this.cur[b]||(this.cur[b]=[0,0,0]),q=P.fast?1:k;for(let i=0;i<3;i++)c[i]+=(T[b][i]-c[i])*(P.fast&&this.actT>.35?1:k)}
    const h=P.hip||[0,0,0];for(let i=0;i<3;i++)this.hip[i]+=(h[i]-this.hip[i])*(P.fast&&this.actT>.35?1:k);
    /* Blick */
    const lk=1-Math.exp(-dt*7);this.lk[0]+=(this.look[0]-this.lk[0])*lk;this.lk[1]+=(this.look[1]-this.lk[1])*lk;
    /* Mimik */
    const f=Object.assign({},P.f,this.face);this.blinkT-=dt;if(this.blinkT<-.13)this.blinkT=1.8+Math.random()*3.6;
    const eyeBusy=(f.EYE_Joy||0)+(f.EYE_Close||0)>.3;if(this.blinkT<0&&!eyeBusy)f.EYE_Close=1;
    const fk=1-Math.exp(-dt*(this.snap?1e3:22));new Set([...Object.keys(f),...Object.keys(this.fw)]).forEach(n=>{this.fw[n]=(this.fw[n]||0)+((f[n]||0)-(this.fw[n]||0))*fk});this.morph();
    this.bones();
    /* Haare schwingen dem Kopf nach */
    const H=this.W[D.bi.C_Head],p=tV.set(H.elements[12],H.elements[13],H.elements[14]).applyMatrix4(this.root.matrixWorld).clone();
    if(this.lastH){const v=p.clone().sub(this.lastH).divideScalar(Math.max(dt,.008));if(v.length()<4){const inv=tQ.setFromRotationMatrix(tM.multiplyMatrices(this.root.matrixWorld,H)).invert();v.applyQuaternion(inv);this.swV.addScaledVector(this.sw,-55*dt).addScaledVector(v,-.9*dt).multiplyScalar(Math.exp(-dt*5));this.sw.addScaledVector(this.swV,dt);const l=this.sw.length();if(l>.05)this.sw.multiplyScalar(.05/l)}}
    this.sw.x+=Math.sin(t*1.3)*.00004;this.lastH=p;
  }
  bones(){
    const B=D.bones,S=this.S,W=this.W,c=this.cur;this.root.updateMatrixWorld();
    for(let i=0;i<B.length;i++){const b=B[i],pa=b[1],n=b[0];let x=b[2],y=b[3],z=b[4];
      if(pa>=0){x-=B[pa][2];y-=B[pa][3];z-=B[pa][4];const l=S.len[n]||S.kid[B[pa][0]];if(l){x*=l[0];y*=l[1];z*=l[2]}const of=S.off[n];if(of){x+=of[0];y+=of[1];z+=of[2]}}
      else{y=S.hip+this.hip[1];x+=this.hip[0];z+=this.hip[2]}
      const r=c[n]||[0,0,0];let ex=r[0],ey=r[1],ez=r[2];
      if(n==='C_Head'){ey+=this.lk[0]*.55;ex-=this.lk[1]*.35}if(n==='C_Neck'){ey+=this.lk[0]*.25;ex-=this.lk[1]*.12}
      if(n==='L_FaceEye'||n==='R_FaceEye'){ey+=this.lk[0]*.13;ex-=this.lk[1]*.09}
      tM.makeRotationFromEuler(tE.set(ex,ey,ez,'YXZ'));tM.setPosition(x,y,z);if(pa>=0)W[i].multiplyMatrices(W[pa],tM);else W[i].copy(tM);
      const s=S.own[n]||[1,1,1],M=new Matrix4().copy(W[i]).scale(tV.set(s[0],s[1],s[2]));tM.makeTranslation(-b[2],-b[3],-b[4]);M.multiply(tM);M.toArray(this.bd,i*16)}
    this.bt.needsUpdate=true;
  }
  at(n){const e=this.W[D.bi[n]].elements;return new Vector3(e[12],e[13],e[14]).applyMatrix4(this.root.matrixWorld)}
  dispose(){this.meshes.forEach(m=>{m.geometry.dispose();m.material.dispose()});this.bt.dispose()}
}
function renderer(){
  if(R)return R;const c=document.createElement('canvas');
  R=new WebGLRenderer({canvas:c,antialias:true,alpha:true,premultipliedAlpha:true,powerPreference:'low-power'});R.setClearColor(0,0);R.outputColorSpace='srgb-linear';R.sortObjects=true;
  c.addEventListener('webglcontextlost',e=>{e.preventDefault()});return R;
}
/* Zeichnet die Figur in eine 2D-Leinwand. cam: {yaw,pitch,zoom,ty} in Metern */
const cam=new PerspectiveCamera(22,1,.05,40);
function draw(fig,cv,o){
  o=o||{};const r=renderer(),w=cv.width,h=cv.height;if(!w||!h)return;
  const c=r.domElement;if(c.width<w||c.height<h){r.setPixelRatio(1);r.setSize(Math.max(c.width,w),Math.max(c.height,h),false)}
  const vh=o.span||fig.hgt*1.1,ty=o.ty??fig.hgt*.5,dist=vh/2/Math.tan(11*Math.PI/180),yaw=o.yaw||0,pi=o.pitch||0;
  cam.aspect=w/h;cam.position.set(Math.sin(yaw)*Math.cos(pi)*dist+(o.tx||0),ty+Math.sin(pi)*dist,Math.cos(yaw)*Math.cos(pi)*dist);cam.up.set(0,1,0);if(pi>1.4)cam.up.set(0,0,-1);cam.lookAt(o.tx||0,ty,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const px=(o.line||1.5)*2/h*Math.max(1,h/700);fig.meshes.forEach(m=>{if(m.userData.line)m.material.uniforms.uOut.value=px*m.userData.line});
  r.setScissorTest(true);const y0=0;r.setViewport(0,y0,w,h);r.setScissor(0,y0,w,h);r.clear();r.render(fig.scene,cam);
  const x=cv.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(c,0,c.height-h,w,h,0,0,w,h);
  fig.view={cam:cam.clone(),w,h};
}
/* Bildschirmpunkt einer Körperstelle, 0..1 */
function spot(fig,n){if(!fig.view)return null;const p=fig.at(n).project(fig.view.cam);return [(p.x+1)/2,(1-p.y)/2]}
const ZONES={kopf:['C_Head'],bauch:['C_Spine'],handL:['L_Hand'],handR:['R_Hand'],fuss:['L_Foot','R_Foot','L_ToeBase','R_ToeBase'],arm:['L_LowerArm','R_LowerArm','L_UpperArm','R_UpperArm'],bein:['L_LowerLeg','R_LowerLeg']};
function hit(fig,x,y){let best=null,bd=9;for(const z in ZONES)for(const b of ZONES[z]){const s=spot(fig,b);if(!s)continue;const a=fig.view.w/fig.view.h,dy=y-s[1]+(z==='kopf'?.05:0),d=Math.hypot((x-s[0])*a,dy)*(z==='kopf'?.75:1);if(d<bd){bd=d;best=z}}return bd<.14?best:null}
let ok=null;
const supported=()=>{if(ok!==null)return ok;try{const c=document.createElement('canvas');ok=!!c.getContext('webgl2')}catch{ok=false}return ok};
/* Für andere 3D-Szenen: Füße bei y=0, Höhe 1, Blick nach +z */
window.wuselFigur3D=async(THREE,buddy)=>{
  await load();const f=new Figur();f.set(window.wusel3D?window.wusel3D.lookOf(buddy):{b:{},f:{skin:'#FFE3CF',hair:'#3A2550',eye:'#8B66F5',hs:'bob'},w:{}});
  const object=new Group();object.add(f.root);f.root.scale.setScalar(1/f.hgt);f.meshes.forEach(m=>{if(m.userData.line)m.material.uniforms.uOut.value=.0035*m.userData.line});
  let ph=0;return {object,figur:f,update(dt,z){if(z==='walk')ph+=dt*.95;f.setPose(POSES[z]?z:'idle',z==='walk'?{ph}:{});f.step(dt)},dispose(){f.dispose()}};
};
window.wuselFigur={load,supported,ready:()=>!!D,make:()=>new Figur(),draw,spot,hit,SLIDERS,HAIRS,WEAR,DECALS,POSES:Object.keys(POSES)};
