/* Fluselo-Globus: Weltall, Erde, Städte mit echten Gebäuden und Räume zum Reingehen.
   index.html ruft open(api) auf. Alles, was in der App etwas auslöst, läuft über data-act-Knöpfe und damit über den Klick-Verteiler in index.html.
   Gebäude, Straßen und Flächen: © OpenStreetMap-Mitwirkende, Overture Maps Foundation (ODbL). Erdbild: NASA Blue Marble. */
import {THREE,mat,mesh,LM,PROP,einfacheFigur} from './modelle.js';
import {becken,fotoBecken} from './bad.js';
import {malFigur,schatten} from './mal.js';
import {fotoRaum} from './raum.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),{PI,sin,cos,min,max,abs,hypot,random}=Math;
const clamp=(v,a,b)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,step=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const damp=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kurz=(s,n=30)=>s.length>n?s.slice(0,n-1).trim()+'…':s;
const here=f=>new URL(f,import.meta.url).href;
const at=(lat,lon,r=1)=>{lat*=PI/180;lon*=PI/180;return V(cos(lat)*cos(lon)*r,sin(lat)*r,-cos(lat)*sin(lon)*r)};

/* ---------- Orte ---------- */
/* Station: [Möbel, Beschriftung, data-act, weitere data-*] */
const CITY={
 berlin:{n:'Berlin',t:'Heute',ll:[52.52,13.405],lm:'fernsehturm',s:.0068,side:1,doors:{
  a:{n:'Fernsehturm',t:'Dein Tag',wall:'#dfe6f0',floor:'#8f9bb0',st:A=>{const t=A.next();return [t?['schreibtisch','Jetzt dran: '+kurz(t.title),'focus',{id:t.id}]:['schreibtisch','Etwas eintragen','capture'],['tafel','Dein ganzer Tag','tab',{id:'today'}],...(t?[['sofa','Kopf ausleeren','capture']]:[])]}},
  b:{n:'Rotes Rathaus',t:'Einstellungen',wall:'#efd9cd',floor:'#8a5a44',st:()=>[['pult','Einstellungen','profile'],['technik','DigiFit','digifit']]}}},
 paris:{n:'Paris',t:'Zu zweit',ll:[48.858,2.294],lm:'eiffel',s:.0074,side:-1,doors:{
  a:{n:'Eiffelturm',t:'Zu zweit',wall:'#f3dfe3',floor:'#a9795a',st:()=>[['tischzwei','Partner ansehen','tab',{id:'partner'}],['sofa','Was zu euch passt','us'],['tafel','Wochen-Check','chk',{id:'0'}],['pult','Gute Worte finden','say']]}}},
 newyork:{n:'New York',t:'Aufgaben',ll:[40.748,-73.986],lm:'empire',s:.0056,side:-1,doors:{
  a:{n:'Empire State Building',t:'Aufgaben-Büro',wall:'#e2e4ea',floor:'#6f7687',st:A=>[...A.tasks().slice(0,1).map(t=>['schreibtisch','Anfangen: '+kurz(t.title),'focus',{id:t.id}]),['tafel','Alle Aufgaben','tab',{id:'tasks'}],['sofa','Neue Aufgabe','capture']]},
  b:{n:'Macy’s',t:'Laden',wall:'#f7e6d2',floor:'#c49a6c',st:()=>[['kleidung','Kleidung','glshop',{c:'look'}],['moebel','Möbel','glshop',{c:'moebel'}],['technik','Technik','glshop',{c:'technik'}],['spielzeug','Spielzeug','glshop',{c:'spiel'}]]},
  c:{n:'Public Library',t:'Wissen',wall:'#e9dcc3',floor:'#7a5236',st:()=>[['buecher','Was die Forschung sagt','know'],['sessel','15 Minuten in Ruhe lesen','glfocus',{m:15,art:'frei'}]]}}},
 rio:{n:'Rio',t:'Freizeit',ll:[-22.912,-43.23],lm:'maracana',s:.0052,side:1,doors:{
  a:{n:'Maracanã',play:1,t:'Belohnungen',wall:'#cfe9d6',floor:'#4e9c4a',st:A=>[['podest','Deine Belohnungen','tab',{id:'rewards'}],['geschenk','Neue Belohnung ausdenken','addreward'],...(A.ai()?[['tafel','Wochenrückblick','review']]:[])]},
  b:{n:'Parque Júlio Delamare',t:'Schwimmbad',wall:'#d3eef2',bad:1,st:A=>[...(A.bud()?[['sprungbrett','Reinspringen','',{gl:'sprung'}]]:[]),['liege','10 Minuten Pause','glfocus',{m:10,art:'pause'}],...(A.bud()?[['schwimmring','Bahnen schwimmen','',{gl:'bahnen'}]]:[])]}}},
 kairo:{n:'Kairo',t:'Routinen',ll:[29.979,31.134],lm:'pyramiden',s:.0036,side:1,doors:{
  a:{n:'Cheops-Pyramide',t:'Routinen',wall:'#e8cf9f',floor:'#c9a469',st:A=>[['steine','Routine anlegen','routine'],...(A.ai()&&A.tasks().length?[['tafel','Tag planen','aiplan']]:[]),['laterne','Später-Fach ansehen','filter',{id:'later'}]]}}},
 tokio:{n:'Tokio',t:'Fokus',ll:[35.6586,139.745],lm:'tokyotower',s:.0074,side:-1,doors:{
  a:{n:'Tokyo Tower',t:'Fokus-Räume',wall:'#f3d9cf',floor:'#59627a',st:A=>[['uhr','10 Minuten','glfocus',{m:10},10],['uhr','25 Minuten','glfocus',{m:25},25],['uhr','45 Minuten','glfocus',{m:45},45]]},
  b:{n:'Zōjō-ji',t:'Ruhe',wall:'#e6dcc8',floor:'#8a6f4f',st:()=>[['kissen','Kurz durchatmen','toomuch'],['laterne','Tag abschließen','evening']]}}},
 sydney:{n:'Sydney',t:'Begleiter',ll:[-33.857,151.215],lm:'opera',s:.0072,side:-1,doors:{
  a:{n:'Opernhaus',t:'Reden',wall:'#e5dcef',floor:'#6b4a63',st:A=>A.bud()?[['mikro','Mit '+A.bud().name+' reden','buddy'],['spiegel','Aussehen ändern','hub',{t:'look'}]]:[['mikro','Begleiter kennenlernen','bset',{first:'1'}]]},
  b:{n:'Cadmans Cottage',t:'Zuhause',wall:'#d8e8dc',floor:'#b98556',st:A=>A.bud()?[['bett','Zuhause einrichten','glhome'],['sofa','Reden','buddy']]:[['sofa','Begleiter kennenlernen','bset',{first:'1'}]]}}}
};
/* Farben: Fassaden, Dach, Boden, Straße, Hochhaus */
const LOOK={
 berlin:[['#d9d2c5','#c9c3b8','#bdb7ae','#d3bd9d','#b3b1ae'],'#8c8079','#b9beb4','#e9e7e1','#a9b9c6'],
 paris:[['#eadfc4','#e4d6b9','#efe6d0','#ddcfb0'],'#7c8894','#c9c3b2','#efece4','#cfd3d6'],
 newyork:[['#b28c70','#a3745a','#cbbba1','#97a1ab','#b0aca6','#c2a183'],'#7d7872','#aaa9a5','#5d6068','#8fa8bd'],
 tokio:[['#d9dcdf','#c6ccd2','#e5e2db','#b3bcc5','#d6cfc4'],'#a2a8ad','#bcc0bb','#7c818a','#9db4c8'],
 rio:[['#ecd3ac','#e3ae90','#f1e5cc','#c6d8c3','#e8bf97','#bcd3df'],'#bb7355','#bdbf9f','#8b8a86','#b9c6cc'],
 sydney:[['#d3d9de','#bccad4','#dccfb8','#b08263','#e6e2d8'],'#8f979d','#b4bba6','#7f848a','#93b3c9'],
 kairo:[['#dcc397','#d2b586','#e3cfa6'],'#cdb181','#dbc08f','#c6a878','#d8bf94']};

/* ---------- Zustand ---------- */
let A=null,on=false,root,cv,lab,R,cam,raf=0,last=0,mode='space',busy=false,dirty=true,cool=0,W=1,H=1,tHint=0;
const ptr=new Map();let drag=null,active=0,pinch=0;
const S={scene:null,lon:13,lat:30,d:3.1,gLon:13,gLat:30,gD:3.1,vLon:0,foc:'earth',tgt:V(),labels:[]};
const C={scene:null,id:'',az:.6,el:.6,d:70,gAz:.6,gEl:.6,gD:70,tgt:V(),gT:V(),labels:[],graph:null,data:null};
const Z={scene:null,az:0,gAz:0,labels:[],door:'',stand:[]};
const fig={o:null,sig:'',real:false,state:'idle',path:null,pos:V(),place:'',wave:0,wait:0,bub:'',bubT:0};
const still=()=>A.still();
const night=()=>{const h=new Date().getHours();return h<7||h>=19};

/* ---------- Oberfläche ---------- */
const CSS=`
#globe{position:fixed;inset:0;z-index:5;background:#070a14;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
#globe[hidden]{display:none}
#globe canvas{position:absolute;inset:0;width:100%;height:100%;display:block;outline:none;cursor:grab}
#globe canvas:active{cursor:grabbing}
.gl-lab{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.gl-l{position:absolute;left:0;top:0;will-change:transform;pointer-events:auto;display:flex;flex-direction:column;align-items:flex-start;min-height:44px;padding:5px 13px;border-radius:14px;background:rgba(255,255,255,.95);color:#12141f;font-weight:700;font-size:calc(14px*var(--z,1));line-height:1.2;box-shadow:0 4px 14px rgba(5,8,20,.35);text-align:left;white-space:nowrap;justify-content:center}
.gl-l small{font-weight:600;font-size:calc(12px*var(--z,1));color:#4b5064}
.gl-l.st{background:var(--ink);color:var(--bg);white-space:normal;max-width:148px;align-items:center;text-align:center}
.gl-l.pl{background:none;box-shadow:none;color:#e6eaff;font-weight:600;font-size:13px;text-shadow:0 1px 6px #000,0 0 2px #000;min-height:32px;padding:2px 8px}
.gl-l.sun{background:#ffd34d}
.gl-l.gm{background:#ffd34d;border-radius:999px}
.gl-l.nm{pointer-events:none;min-height:0;padding:3px 10px;font-size:12px;border-radius:999px;background:rgba(18,20,31,.78);color:#fff}
.gl-l.bb{white-space:normal;max-width:230px;font-weight:600;background:#fff;border:2px solid #12141f;border-radius:16px;padding:8px 12px;align-items:flex-start}
.gl-l[hidden],.gl-zoom[hidden]{display:none}
.gl-top{position:absolute;left:0;right:0;top:0;display:flex;gap:10px;align-items:flex-start;padding:calc(12px + env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) 12px max(12px,env(safe-area-inset-left,0px));pointer-events:none}
.gl-top>*{pointer-events:auto}
.gl-b{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;min-width:44px;padding:0 14px;border-radius:14px;background:rgba(255,255,255,.95);color:#12141f;font-weight:700;box-shadow:0 4px 14px rgba(5,8,20,.3);white-space:nowrap}
.gl-b:active{transform:scale(.95)}
.gl-top::before{content:"";position:absolute;inset:0 0 -26px;background:linear-gradient(rgba(5,8,20,.62),transparent);pointer-events:none}.gl-top>*{position:relative}
.gl-ti{flex:1;min-width:0;pointer-events:none;text-align:center;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.75)}
.gl-ti b{display:block;font-family:var(--f-display);font-size:20px;line-height:1.15}
.gl-ti span{font-size:13px;font-weight:600;opacity:.95}
.gl-zoom{position:absolute;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(104px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:8px}
.gl-zoom .gl-b{font-size:22px;padding:0}
.gl-msg{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(112px + env(safe-area-inset-bottom,0px));width:max-content;max-width:min(340px,calc(100vw - 128px));background:rgba(18,20,31,.88);color:#fff;border-radius:16px;padding:11px 15px;font-size:calc(14px*var(--z,1));line-height:1.4;font-weight:600;text-align:center}
.gl-msg .gl-b{margin:8px 4px 0;min-height:40px}
.gl-msg[hidden]{display:none}
.gl-c{position:absolute;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(84px + env(safe-area-inset-bottom,0px));font-size:11px;color:#fff;opacity:.85;text-shadow:0 1px 4px #000;pointer-events:auto}
.gl-c a{color:inherit}
.gl-tr{position:absolute;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(104px + env(safe-area-inset-bottom,0px));padding:0 16px 0 6px;border-radius:999px;z-index:1}.gl-tr span{display:flex}.gl-tr svg{width:34px;height:34px;border-radius:50%;margin-left:-12px;box-shadow:0 0 0 2px #fff}.gl-tr svg:first-child{margin-left:0}
.gl-n{display:inline-flex;align-items:center;gap:5px;margin-top:3px;font-style:normal;font-size:12px;font-weight:700;color:#0d5c43}.gl-n::before{content:"";width:8px;height:8px;border-radius:50%;background:#1fc48c;box-shadow:0 0 0 3px rgba(31,196,140,.25)}
.gl-f{position:absolute;inset:0;background:#070a14;opacity:0;pointer-events:none;transition:opacity .28s}
.gl-f.on{opacity:1;pointer-events:auto}
@media (min-width:860px){.gl-tr{left:128px;bottom:36px}.gl-top{padding-left:128px}.gl-zoom{bottom:28px;right:24px}.gl-msg{bottom:28px}.gl-c{left:128px;bottom:12px}}
@media (max-width:480px){.gl-ti b{font-size:17px}.gl-ti span{font-size:12px}.gl-b{padding:0 12px}}
`;
function mount(){
  if(root)return;
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
  root=document.createElement('div');root.id='globe';root.setAttribute('role','region');root.setAttribute('aria-label','Globus');
  root.innerHTML=`<canvas tabindex="0" aria-label="Weltkugel. Pfeiltasten drehen, Plus und Minus zoomen. Alle Orte gibt es auch als Liste unter „Orte“."></canvas><div class="gl-lab"></div>
   <div class="gl-top"><button class="gl-b" data-gl="back"></button><div class="gl-ti" aria-live="polite"><b></b><span></span></div><button class="gl-b" data-act="glplaces">Orte</button></div>
   <div class="gl-zoom"><button class="gl-b" data-gl="in" aria-label="Näher ran">+</button><button class="gl-b" data-gl="out" aria-label="Weiter weg">−</button></div>
   <button class="gl-b gl-tr" data-act="treff"></button><div class="gl-c" hidden></div><div class="gl-msg" role="status" hidden></div><div class="gl-f"></div>`;
  document.body.append(root);cv=root.querySelector('canvas');lab=root.querySelector('.gl-lab');
  R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'low-power'});R.localClippingEnabled=true;
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
  cam=new THREE.PerspectiveCamera(42,1,.1,1000);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();A.toast('Die 3D-Ansicht macht kurz schlapp. Ich zeige dir die normale Ansicht.');A.exit()});
  root.addEventListener('click',e=>{const b=e.target.closest('[data-gl]');if(!b)return;const k=b.dataset.gl;touch();
    if(k==='back')back();else if(k==='in')zoom(.62);else if(k==='out')zoom(1.6);else if(k==='city')enterCity(b.dataset.c);else if(k==='door')enterDoor(b.dataset.d);else if(k==='body')focusBody(b.dataset.b);else if(k==='sprung'||k==='bahnen')badAktion(k);else if(k==='game')startGame(b.dataset.i);else if(k==='msgx')say('')});
  cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,up));
  root.addEventListener('wheel',e=>{e.preventDefault();touch();zoom(Math.exp(clamp(e.deltaY,-120,120)*.0032))},{passive:false});
  cv.addEventListener('keydown',e=>{const k=e.key,s=.16;if(!/^(Arrow|\+|-|=)/.test(k))return;e.preventDefault();touch();
    if(k==='+'||k==='=')zoom(.7);else if(k==='-')zoom(1.4);else turn(k==='ArrowLeft'?s:k==='ArrowRight'?-s:0,k==='ArrowUp'?s:k==='ArrowDown'?-s:0)});
  addEventListener('resize',size);new ResizeObserver(size).observe(root);
}
function size(){if(!root||root.hidden)return;W=root.clientWidth||innerWidth;H=root.clientHeight||innerHeight;R.setPixelRatio(min(devicePixelRatio||1,2));R.setSize(W,H,false);if(mode==='room'&&Z.foto){if((W<H*.95)!==Z.hoch)raumNeu()}else{cam.aspect=W/H;cam.updateProjectionMatrix()}dirty=true}
const touch=()=>{active=performance.now();dirty=true};
function title(b,s,backTxt){const t=root.querySelector('.gl-ti');t.children[0].textContent=b;t.children[1].textContent=s||'';root.querySelector('[data-gl=back]').textContent=backTxt;root.querySelector('.gl-zoom').hidden=mode==='room'; // im Raum gibt es nichts zu zoomen
 
  const c=root.querySelector('.gl-c');c.hidden=mode==='space'&&S.d>8;c.innerHTML=mode==='space'?'Erdbild: NASA':'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, Overture'}
let msgT=0;
function say(html,ms){const m=root.querySelector('.gl-msg');clearTimeout(msgT);m.hidden=!html;m.innerHTML=html||'';if(html&&ms)msgT=setTimeout(()=>{m.hidden=true},ms)}
function addLabel(L,cls,html,pos,o={}){const e=document.createElement(o.div?'div':'button');e.className='gl-l '+cls;e.innerHTML=html;e.hidden=true;for(const k in o.data||{})e.dataset[k]=o.data[k];if(o.aria)e.setAttribute('aria-label',o.aria);lab.append(e);const l={e,pos,...o};L.push(l);return l}
const clearLabels=L=>{L.forEach(l=>l.e.remove());L.length=0};
const tmp=V(),tmp2=V();
/* Setzt Beschriftungen an ihre Stelle. Was sich überdeckt oder verdeckt ist, bleibt weg. */
function place(L,used=[]){
  const vis=L.map(l=>{let v=!l.show||l.show();if(v){tmp.copy(typeof l.pos==='function'?l.pos():l.pos);tmp.project(cam);if(tmp.z>1||abs(tmp.x)>(l.free?.94:1.15)||abs(tmp.y)>1.1)v=false;l.x=(tmp.x*.5+.5)*W;l.y=(-tmp.y*.5+.5)*H}return v});
  L.forEach((l,i)=>{if(!vis[i]){if(!l.e.hidden)l.e.hidden=true;return}
    if(l.e.hidden){l.e.hidden=false;l.w=0}if(!l.w){l.w=l.e.offsetWidth;l.h=l.e.offsetHeight}
    let x=l.x+(l.side===1?10:l.side===-1?-l.w-10:-l.w/2),y=l.y-(l.side?l.h/2:l.h)-(l.up||0);
    if(!l.free){const br=innerWidth>=860;x=clamp(x,br&&l.keep?112:6,W-l.w-6);const lo=66,hi=H-(br?20:92)-l.h;if(l.keep)y=clamp(y,lo,hi);
      const stoss=y=>used.find(u=>x<u[2]&&x+l.w>u[0]&&y<u[3]&&y+l.h>u[1]);let hit=stoss(y);
      // Im Raum lieber nach oben ausweichen, weiter unten steht der Helfer und das Schild läge über dem Gesicht
      if(hit&&l.keep){const o=hit[1]-l.h-4;if(mode==='room'&&o>=lo&&!stoss(o)){y=o;hit=null}else{y=hit[3]+4;hit=stoss(y)}}
      if(hit||(!l.keep&&y<58)){l.e.hidden=true;return}used.push([x,y,x+l.w,y+l.h])}
    else if(used.some(u=>x<u[2]&&x+l.w>u[0]&&y<u[3]&&y+l.h>u[1])){l.e.hidden=true;return}else if(l.platz)used.push([x,y,x+l.w,y+l.h]); // der Name der Figur weicht den Schildern
    const k=min(3,devicePixelRatio||1);l.e.style.transform=`translate(${Math.round(x*k)/k}px,${Math.round(y*k)/k}px)`});
  return used;
}
const fade=v=>root.querySelector('.gl-f').classList.toggle('on',v);
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- Eingabe ---------- */
function down(e){cv.focus({preventScroll:true});cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);touch();
  if(ptr.size===1)drag={x:e.clientX,y:e.clientY,t:performance.now(),m:0};else{drag=null;const p=[...ptr.values()];pinch=hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])}}
function move(e){const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;touch();
  if(ptr.size>=2){const q=[...ptr.values()],n=hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);if(pinch>10&&n>10)zoom(pinch/n);pinch=n;return}
  if(!drag)return;drag.m+=abs(dx)+abs(dy);if(drag.m<7)return;
  const k=mode==='space'&&S.foc==='earth'&&S.d<8?clamp((S.d-1)*.62,.12,1.6):1.5;turn(dx/min(W,H)*k*2.1,dy/min(W,H)*k*1.7)}
function up(e){const d=drag;ptr.delete(e.pointerId);if(ptr.size<1)drag=null;else drag=null;
  if(e.type==='pointerup'&&d&&d.m<9&&performance.now()-d.t<600)tap(e.clientX,e.clientY)}
function turn(x,y){dirty=true;
  if(mode==='space'){S.gLon-=x*57;S.gLat=clamp(S.gLat+y*57,-82,82)}
  else if(mode==='city'){C.gAz-=x*1.5;C.gEl=clamp(C.gEl+y*1.2,.1,1.45)}
  else Z.gAz=clamp(Z.gAz-x,-.5,.5)}
function zoom(f){
  if(busy)return;dirty=true;const now=performance.now();
  if(mode==='space'){const r=BODY[S.foc].r,lo=r*1.32;
    if(f<1&&S.gD<=lo*1.01&&S.foc==='earth'&&now>cool){const v=at(S.lat,S.lon);let b=null,bd=.98;for(const k in CITY){const q=at(...CITY[k].ll).dot(v);if(q>bd){bd=q;b=k}}if(b)return enterCity(b)}
    const n=S.gD*f;if(n>4.2e5&&f>1&&S.d>3e5&&now>cool){cool=now+2500;return rundreise()}S.gD=clamp(n,lo,4.2e5)}
  else if(mode==='city'){if(f>1&&C.gD>=C.max*.99&&now>cool)return back();C.gD=clamp(C.gD*f,9,C.max)}
  else if(f>1&&now>cool)back();
}
async function rundreise(){ // ganz draußen wartet wieder die Erde
  busy=true;fade(true);await wait(still()?60:320);S.foc='earth';S.gD=S.d=60;S.tgt.set(0,0,0);fade(false);busy=false;S.gD=3.1;say('Einmal durchs ganze Universum und wieder zu Hause.',4500)}
const ray=new THREE.Raycaster();
function aim(x,y){const r=cv.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),cam);return ray.ray}
function tap(x,y){
  if(busy)return;const q=aim(x,y);
  if(mode==='space'){
    if(quiz)return quizTap(q);
    let b=null,bd=1/0;for(const k in BODY){const o=BODY[k];if(S.d>900&&k!=='sun')continue;const s=new THREE.Sphere(o.p,max(o.r,cam.position.distanceTo(o.p)*.018)),h=q.intersectSphere(s,tmp);if(h){const d=h.distanceTo(cam.position);if(d<bd){bd=d;b=k}}}
    if(b==='earth'&&S.foc==='earth'&&S.d<9){const h=q.intersectSphere(new THREE.Sphere(V(),1),tmp);if(!h)return;h.normalize();let c=null,cd=.9945;for(const k in CITY){const v=at(...CITY[k].ll).dot(h);if(v>cd){cd=v;c=k}}
      if(c)return enterCity(c);if(fig.o)walkGlobe(h.clone());return}
    if(b)focusBody(b);
  }else if(mode==='city'){
    let c=null,cd=1/0;for(const k in C.box){if(!doorOn(C.id,k))continue;const h=q.intersectBox(C.box[k],tmp);if(h){const d=h.distanceTo(cam.position);if(d<cd){cd=d;c=k}}}
    const g=q.intersectPlane(new THREE.Plane(V(0,1,0),0),tmp2);if(c)return enterDoor(c);
    if(g&&hypot(g.x,g.z)<C.R){C.gT.set(g.x,0,g.z);if(fig.o)walkCity(g.x,g.z)}
  }else{const g=q.intersectPlane(new THREE.Plane(V(0,1,0),0),tmp2);if(g&&fig.o&&Z.foto)walkRoom(...Z.foto.klemm(g.x,g.z));else if(g&&fig.o)walkRoom(clamp(g.x,-Z.w/2+.4,Z.w/2-.4),clamp(g.z,-2.4,Z.bad?3.4:2.6))}
}

/* ---------- Weltall ---------- */
/* Mittlere Längen nach J2000: heutige Stellung auf etwa ein Grad, Abstände gestaucht */
const tage=Date.now()/864e5-10957.5,winkel=(l0,n)=>((l0+n*tage)%360)*PI/180;
const PL={merkur:[252.25,4.0923388,26,.5,'Merkur'],venus:[181.98,1.6021302,42,.95,'Venus'],mars:[355.43,.5240208,84,.7,'Mars'],jupiter:[34.35,.0830853,124,5,'Jupiter'],saturn:[50.08,.0334442,170,4.1,'Saturn'],uranus:[314.05,.0117283,212,2.4,'Uranus'],neptun:[304.35,.0059810,250,2.3,'Neptun']};
const FAKT={merkur:'Ein Jahr dauert hier nur 88 Tage. Ein Tag, von Sonnenaufgang bis Sonnenaufgang, dauert 176.',venus:'Hier geht die Sonne im Westen auf. Die Venus dreht sich andersherum.',mars:'Der Mars-Tag hat 24 Stunden und 39 Minuten. Endlich etwas mehr Zeit.',jupiter:'Der Große Rote Fleck ist ein Sturm, größer als die Erde.',saturn:'Seine Ringe bestehen vor allem aus Eisbrocken. Die Hauptringe sind meist nur etwa zehn Meter dick.',uranus:'Uranus liegt auf der Seite und rollt sozusagen um die Sonne.',neptun:'Hier wehen die schnellsten Winde im Sonnensystem, über 2.000 km/h.',moon:'Der Mond entfernt sich jedes Jahr knapp vier Zentimeter von uns. Kein Stress, er bleibt noch lange.'};
const hel=(k)=>{const a=k==='earth'?winkel(100.46,.9856474):winkel(PL[k][0],PL[k][1]),r=k==='earth'?62:PL[k][2];return V(cos(a)*r,0,-sin(a)*r)};
const sunP=hel('earth').negate(),mA=winkel(218.32,13.176396);
const BODY={earth:{r:1,p:V()},moon:{r:.27,p:V(cos(mA)*5,.35,-sin(mA)*5)},sun:{r:9,p:sunP}};
for(const k in PL)BODY[k]={r:PL[k][3],p:hel(k).add(sunP)};
const GAL=9000,galC=sunP.clone().add(V(-4600,0,1500));
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const rng=s=>()=>((s=Math.imul(s^s>>>15,1|s))^(s+=Math.imul(s^s>>>7,61|s))^s>>>14)>>>0;
const rnd=s=>{const f=rng(s);return()=>f()/4294967296};
function planetTex(k){
  const P={merkur:['#8d8780','#a8a199','#746e68'],venus:['#e6c78b','#d8b06a','#f0d9a6'],mars:['#c1613a','#a84d2c','#d68659'],jupiter:['#d9b48c','#b98560','#efdcc0','#a86d4a','#e8cba5'],saturn:['#e3cf9d','#d1b87f','#efe0b8'],uranus:['#a5dde2','#97d3da','#b6e6ea'],neptun:['#3f63d8','#3152bd','#5b80ea'],moon:['#c9c9c6','#b4b4b1','#dcdcd8']}[k],r=rnd(k.length*97+k.charCodeAt(0));
  return canvasTex(512,256,(g,w,h)=>{const streif=/jup|sat|ura|nep|ven/.test(k);g.fillStyle=P[0];g.fillRect(0,0,w,h);
    if(streif){for(let y=0;y<h;){const n=4+r()*18;g.globalAlpha=.5+r()*.4;g.fillStyle=P[r()*P.length|0];g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=16)g.lineTo(x,y+sin(x/w*PI*2*(2+(y%3)))*2);g.lineTo(w,y+n);g.lineTo(0,y+n);g.fill();y+=n*.8}
      if(k==='jupiter'){g.globalAlpha=1;g.fillStyle='#b4502f';g.beginPath();g.ellipse(330,165,30,15,0,0,7);g.fill();g.strokeStyle='#efdcc0';g.lineWidth=4;g.stroke()}}
    else for(let i=0;i<260;i++){g.globalAlpha=.12+r()*.3;g.fillStyle=P[1+(r()*2|0)];const s=2+r()*r()*(k==='mars'?60:26),x=r()*w,y=r()*h;[0,-w,w].forEach(o=>{g.beginPath();g.ellipse(x+o,y,s*1.3,s*.8,0,0,7);g.fill()})}
    if(k==='mars'){g.globalAlpha=.95;g.fillStyle='#f6efe9';g.fillRect(0,0,w,9);g.fillRect(0,h-7,w,7)}});
}
let waterD=null,sGal=null,sUni=null,sSol=null,stars=null,sGlow=null;
function buildSpace(){
  const s=S.scene=new THREE.Scene();
  s.add(new THREE.AmbientLight('#fff',1.15));S.light=new THREE.DirectionalLight('#fff',2.3);s.add(S.light,S.light.target);
  const L=new THREE.TextureLoader(),tx=L.load(here('erde.webp'),()=>{dirty=true});tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
  const bump=L.load(here('relief.webp'),()=>{dirty=true});
  s.add(new THREE.Mesh(new THREE.SphereGeometry(1,96,64),new THREE.MeshPhongMaterial({map:tx,bumpMap:bump,bumpScale:6,shininess:6,specular:'#1a2a3a'})));
  const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=720;c.height=360;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,720,360);waterD=g.getImageData(0,0,720,360).data};im.src=here('wasser.webp');
  const atm=new THREE.Mesh(new THREE.SphereGeometry(1.09,64,48),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'varying vec3 n;varying vec3 p;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n;varying vec3 p;void main(){float a=pow(clamp(dot(n,p),0.,1.),2.6)*2.4;gl_FragColor=vec4(.36,.62,1.,1.)*a;}'}));s.add(atm);
  for(const k in CITY){const c=CITY[k],m=LM[c.lm]();m.traverse(o=>{o.castShadow=o.receiveShadow=false});const h=new THREE.Group(),p=at(...c.ll);h.position.copy(p);h.quaternion.setFromUnitVectors(V(0,1,0),p);m.scale.multiplyScalar(c.s);h.add(m);
    const pl=mesh(new THREE.CylinderGeometry(.042,.046,.005,28),'#f5b300',0,.001,0);pl.castShadow=false;h.add(pl);s.add(h);c.g=h;
    addLabel(S.labels,'',`${esc(c.t)}<small>${esc(c.n)}</small>`,at(...c.ll,1.03),{side:c.side,data:{gl:'city',c:k},aria:`${c.t}: ${c.n}. Reingehen`,show:()=>S.foc==='earth'&&S.d<7&&!quiz&&front(c.ll,.3)})}
  /* Sonnensystem */
  sSol=new THREE.Group();s.add(sSol);
  const ph=k=>new THREE.MeshLambertMaterial({map:planetTex(k)});
  const mo=new THREE.Mesh(new THREE.SphereGeometry(.27,40,28),ph('moon'));mo.position.copy(BODY.moon.p);sSol.add(mo);
  for(const k in PL){const b=BODY[k],m=new THREE.Mesh(new THREE.SphereGeometry(b.r,40,28),ph(k));m.position.copy(b.p);sSol.add(m);
    if(k==='saturn'){const g=new THREE.RingGeometry(5.2,9,72,1),pp=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<pp.count;i++)uv.setXY(i,(hypot(pp.getX(i),pp.getY(i))-5.2)/3.8,.5);
      const t=canvasTex(128,1,(c,w)=>{const r=rnd(7);for(let x=0;x<w;x++){c.fillStyle=`rgba(${225-r()*40|0},${205-r()*40|0},${160-r()*30|0},${abs(x-84)<4?.05:.35+r()*.6})`;c.fillRect(x,0,1,1)}});
      const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,side:2,transparent:true,depthWrite:false}));q.position.copy(b.p);q.rotation.x=-PI/2+.45;sSol.add(q)}}
  const orbit=r=>{const p=[];for(let i=0;i<=160;i++){const a=i/160*PI*2;p.push(V(cos(a)*r,0,sin(a)*r).add(sunP))}const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(p),new THREE.LineBasicMaterial({color:'#8fa3ff',transparent:true,opacity:0,depthWrite:false}));sSol.add(l);return l};
  S.orbits=[62,...Object.values(PL).map(p=>p[2])].map(orbit);
  const sun=new THREE.Mesh(new THREE.SphereGeometry(9,48,32),new THREE.MeshBasicMaterial({map:canvasTex(512,256,(g,w,h)=>{const r=rnd(3);g.fillStyle='#ffc637';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.globalAlpha=.1+r()*.16;g.fillStyle=r()<.5?'#ff9a1f':'#ffe98a';g.beginPath();g.ellipse(r()*w,r()*h,4+r()*22,3+r()*9,r()*3,0,7);g.fill()}})}));sun.position.copy(sunP);sSol.add(sun);S.sun=sun;
  const halo=canvasTex(256,256,g=>{const q=g.createRadialGradient(128,128,10,128,128,128);q.addColorStop(0,'rgba(255,220,130,1)');q.addColorStop(.32,'rgba(255,180,60,.5)');q.addColorStop(1,'rgba(255,140,30,0)');g.fillStyle=q;g.fillRect(0,0,256,256)});
  sGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sGlow.position.copy(sunP);s.add(sGlow);
  /* Sterne ringsum */
  const r=rnd(11),pts=(n,fn,size,o)=>{const p=new Float32Array(n*3),c=new Float32Array(n*3),q=new THREE.Color();for(let i=0;i<n;i++){const v=fn(i,q);p.set([v.x,v.y,v.z],i*3);c.set([q.r,q.g,q.b],i*3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));const m=new THREE.Points(g,new THREE.PointsMaterial({size,sizeAttenuation:false,vertexColors:true,transparent:true,depthWrite:false,...o}));m.frustumCulled=false;return m};
  const dir=()=>{const z=r()*2-1,a=r()*7,q=Math.sqrt(1-z*z);return V(cos(a)*q,z,sin(a)*q)};
  stars=pts(1700,(i,q)=>{q.setHSL(r()<.3?.08:.6,.5,.45+r()*.5);return dir()},1.7,{depthTest:false,transparent:false});stars.renderOrder=-10;s.add(stars);
  /* Milchstraße: vier Arme, Balken in der Mitte */
  const gs=()=>r()+r()+r()-1.5;
  sGal=pts(26000,(i,q)=>{if(i<6500){const a=.5,x=gs()*1900,z=gs()*800;q.setHSL(.1,.75,.5+r()*.25);return V(x*cos(a)-z*sin(a),gs()*420,x*sin(a)+z*cos(a)).add(galC)}
    const t=Math.pow(r(),.7),rr=1300+t*(GAL-1300),a=(i%4)*PI/2+Math.log(rr/1300)*2.5+gs()*.34;q.setHSL(r()<.08?.93:.6-r()*.05,.65,.45+r()*.35);return V(cos(a)*rr,gs()*200*(1-t*.5),sin(a)*rr).add(galC)},1.6,{opacity:0,blending:THREE.AdditiveBlending});s.add(sGal);
  S.core=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));S.core.position.copy(galC);S.core.scale.setScalar(5600);s.add(S.core);
  /* Andere Galaxien */
  const spir=(hue)=>canvasTex(128,128,g=>{const q=rnd(hue);g.translate(64,64);for(let i=0;i<1500;i++){const t=q(),a=(i%2)*PI+t*7+(q()-.5)*.7,d=t*58;g.fillStyle=`hsla(${hue},70%,${70+q()*20}%,${.5*(1-t)+.1})`;g.fillRect(cos(a)*d,sin(a)*d,1.6,1.6)}const c=g.createRadialGradient(0,0,0,0,0,24);c.addColorStop(0,'rgba(255,244,214,1)');c.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=c;g.fillRect(-64,-64,128,128)});
  const ell=canvasTex(64,64,g=>{const c=g.createRadialGradient(32,32,0,32,32,31);c.addColorStop(0,'rgba(255,238,205,1)');c.addColorStop(.3,'rgba(255,214,160,.5)');c.addColorStop(1,'rgba(255,200,140,0)');g.fillStyle=c;g.fillRect(0,0,64,64)});
  const tex=[spir(215),spir(195),ell,spir(330)];sUni=new THREE.Group();S.uniM=[];
  for(let i=0;i<330;i++){const m=new THREE.SpriteMaterial({map:tex[i%4],transparent:true,opacity:0,depthWrite:false,rotation:r()*6,blending:THREE.AdditiveBlending});S.uniM.push(m);const p=new THREE.Sprite(m),d=5.2e4+Math.pow(r(),.6)*3.2e5,z=9000*(.6+r()*1.3);p.scale.set(z,z*(.4+r()*.6),1);p.position.copy(dir().multiplyScalar(d)).add(galC);if(!i){p.position.copy(galC).add(V(42000,9000,-26000));p.scale.set(17000,8000,1);S.androm=p.position}sUni.add(p)}
  s.add(sUni);
  const lb=(k,n,cls,a,b)=>addLabel(S.labels,cls||'pl',n,()=>tmp2.copy(BODY[k].p).add(V(0,BODY[k].r*1.15,0)),{data:{gl:'body',b:k},show:()=>S.d>a&&S.d<b&&(S.foc!==k||S.d>BODY[k].r*9)&&!behind(BODY[k].p)});
  lb('sun','Sonne<small>DigiFit</small>','sun',14,1500);lb('earth','Erde','pl',9,700);lb('moon','Mond','pl',3.6,26);for(const k in PL)lb(k,PL[k][4],'pl',26,700);
  const far=(n,p,a,b)=>addLabel(S.labels,'pl',n,p,{div:1,show:()=>S.d>a&&S.d<b});
  far('Unser Sonnensystem',sunP,1500,26000);far('Milchstraße',V(galC.x,900,galC.z),7000,1.6e5);far('Andromeda',S.androm,30000,3e5);
}
const doorOn=(c,d)=>!(CITY[c].doors[d].play&&A.playOff());
const front=(ll,m)=>{const p=at(...ll);tmp2.copy(cam.position).sub(S.tgt).normalize();return p.dot(tmp2)>max(m,1/max(1.05,S.d))};
const behind=p=>{ // liegt hinter der Erde
  if(S.d>60||p.lengthSq()<.5)return false;const q=tmp.copy(p).sub(cam.position),l=q.length();q.normalize();const t=-cam.position.dot(q);return t>0&&t<l&&tmp2.copy(cam.position).addScaledVector(q,t).length()<1};
function focusBody(k){
  const b=BODY[k];S.foc=k;S.gD=k==='earth'?3.1:b.r*(k==='saturn'?7.5:4.6);say('');
  if(k==='sun'){A.digifit();return}
  if(k==='moon')say(`<b>Mond.</b> ${FAKT.moon}<br><button class="gl-b" data-act="evening">Tag abschließen</button><button class="gl-b" data-gl="body" data-b="earth">Zur Erde</button>`);
  else if(k!=='earth')say(`<b>${PL[k][4]}.</b> ${FAKT[k]}<br><button class="gl-b" data-gl="body" data-b="earth">Zur Erde</button>`);
}
let zone='';
function stepSpace(dt,q){
  const d0=S.d;S.d=q?S.gD:Math.exp(damp(Math.log(S.d),Math.log(S.gD),5,dt));
  const idle=performance.now()-active>5000&&S.foc==='earth'&&S.d<9&&!quiz&&!q;if(idle)S.gLon+=dt*1.6;
  S.lon=q?S.gLon:damp(S.lon,S.gLon,9,dt);S.lat=q?S.gLat:damp(S.lat,S.gLat,9,dt);
  const f=BODY[S.foc].p,w1=step(45,230,S.d)*(S.foc==='sun'?0:1),w2=step(1800,12000,S.d);
  const g=V().copy(f).lerp(sunP,w1).lerp(galC,w2);if(q)S.tgt.copy(g);else S.tgt.lerp(g,1-Math.exp(-(S.d>45?30:4)*dt));
  const lat=mix(S.lat,clamp(abs(S.lat)<24?28:S.lat,-80,80),step(30,140,S.d)),kipp=S.foc==='earth'?1-step(1.45,3.4,S.d):0,v=at(max(lat-34*kipp,-88),S.lon);
  cam.up.set(0,1,0);cam.position.copy(S.tgt).addScaledVector(v,S.d*(W<H?mix(1,1.75,step(16,60,S.d)):1));cam.near=max(.004,(S.d-BODY[S.foc].r)*.04);cam.far=S.d*10+600;cam.fov=42*(W<H?mix(1.28,1.1,step(3,9,S.d)):1);cam.updateProjectionMatrix();cam.lookAt(kipp?tmp.copy(S.tgt).addScaledVector(at(lat,S.lon),.93*kipp):S.tgt);
  const up=V(0,1,0).applyQuaternion(cam.quaternion),re=V(1,0,0).applyQuaternion(cam.quaternion);
  S.light.position.copy(cam.position).addScaledVector(up,S.d*.55).addScaledVector(re,-S.d*.6);S.light.target.position.copy(S.tgt);
  stars.position.copy(cam.position);stars.scale.setScalar(cam.far*.5);
  const so=1-step(900,2600,S.d);S.orbits.forEach(o=>{o.material.opacity=.42*step(24,80,S.d)*so});sSol.visible=S.d<9000;
  sGal.material.opacity=.8*step(1200,6000,S.d)*(1-.72*step(12000,90000,S.d));sGal.visible=S.d>1200;S.core.material.opacity=.34*step(1500,8000,S.d)*(1-step(1.5e5,4e5,S.d)*.4);
  const sg=S.foc==='sun'?1:mix(.4,1,step(6,30,S.d));S.sun.scale.setScalar(sg);sGlow.scale.setScalar(max(38*sg,S.d*.05)*(S.d<3e4?1:0)||.001);
  const u=step(14000,60000,S.d);sUni.visible=u>0;S.uniM.forEach(m=>{m.opacity=u*.9});
  const z=S.foc!=='earth'&&S.d<45?S.foc:S.d<3.2?'erde':S.d<14?'nah':S.d<1300?'sol':S.d<30000?'gal':'uni';
  if(z!==zone){zone=z;const T={erde:['Dein Globus','Tipp auf eine Stadt'],nah:['Erde und Mond','Weiter raus geht immer'],sol:['Sonnensystem','Tipp auf einen Planeten'],gal:['Milchstraße','Irgendwo da drin sind wir'],uni:['Das Universum','Ganz schön viel Platz']}[z]||[z==='sun'?'Sonne':z==='moon'?'Mond':PL[z][4],''];title(T[0],T[1],z==='erde'?'Zur App':'Zur Erde');if(z!=='erde'&&z!=='nah'&&S.foc==='earth')say('')}
  if(CITY.berlin.g)for(const k in CITY)CITY[k].g.visible=S.d<20;
  if(fig.o)figGlobe(dt);games(dt);
}

/* ---------- Begleiter ---------- */
async function loadFig(){
  let b=A.bud();if(b&&mode==='room'&&Z.bad){const w=b.wear||{},t=/^bade(?!mantel)/;b={...b,wear:{...w,top:t.test(w.top)?w.top:'badeshirt',bot:t.test(w.bot)?w.bot:'badeshorts',shoes:'',head:'',neck:''},cols:{...b.cols,...(t.test(w.bot)?{}:{bot:'#f5b935'})}}}
  const G=window.wuselGemalt,mal=!!(b&&G&&G.ok()&&(b.look||{}).art===2);if(mal&&Z.bad&&mode==='room')b={...b,anprobe:true};
  const sig=b?JSON.stringify([b.look,b.wear,b.cols,b.who,mal&&G.schl(b,'')]):'';if(sig===fig.sig)return;fig.sig=sig;
  const weg=fig.o;if(weg){weg.object.removeFromParent();if(weg.weg)weg.weg()}fig.o=null;if(!b)return;
  let o=null;
  if(mal){try{o=await malFigur(G,b)}catch{o=null}if(fig.sig!==sig){if(o)o.weg();return}}
  if(fig.sig!==sig)return;fig.o=o||einfacheFigur(A.parts(b));
  if(!fig.o.gemalt)fotoreif(fig.o);fig.o.object.traverse(m=>{if(m.isMesh){m.castShadow=false}});if(Z.foto&&mode==='room'&&fig.o.licht)fig.o.licht(Z.foto.licht);putFig();dirty=true;
}
const figL=[];
/* Die einfache Figur bekommt im Foto einen Schattenfleck und wird im Wasser abgeschnitten, wie die gemalte von Haus aus */
function fotoreif(o){
  const e=new THREE.Plane(V(0,1,0),0),ms=[],sch=schatten();o.object.traverse(m=>{if(m.isMesh){m.material=m.material.clone();ms.push(m.material)}});sch.visible=false;o.object.add(sch);
  o.nass=y=>{const an=y!==null;e.constant=an?-y:0;ms.forEach(m=>{if(an!==!!m.clippingPlanes){m.clippingPlanes=an?[e]:null;m.needsUpdate=true}});sch.visible=!an&&!!Z.foto&&mode==='room'};
  const alt=o.weg;o.weg=()=>{ms.forEach(m=>m.dispose());if(alt)alt()}}
function putFig(){
  if(!fig.o)return;fig.bub='';fig.path=null;fig.ziel='';fig.spr=null;fig.y=0;fig.state='idle';const o=fig.o.object;
  if(!figL.length){addLabel(figL,'nm','',()=>fig.head,{div:1,free:1,up:4,show:()=>figVis()&&!fig.bub&&mode!=='space'});addLabel(figL,'bb','',()=>fig.head,{data:{act:'buddy'},up:6,keep:1,show:()=>figVis()&&!!fig.bub})}
  figL[0].e.textContent=A.bud().name;figL[0].w=0;
  if(mode==='space'){if(!fig.shell){fig.shell=new THREE.Group()}S.scene.add(fig.shell);fig.shell.add(o);o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);if(!fig.g)fig.g=at(46,20)}
  else if(mode==='city'){C.scene.add(o)}else{Z.scene.add(o)}
}
fig.head=V();
const figVis=()=>!!fig.o&&A.bud()&&(mode!=='space'||(S.foc==='earth'&&S.d<6&&fig.g&&fig.g.dot(tmp2.copy(cam.position).normalize())>1/S.d+.05));
function bubble(t,ms=5200){if(!fig.o||!t)return;fig.bub=t;fig.bubT=performance.now()+ms;figL[1].e.textContent=t;figL[1].w=0;fig.wave=2.2;if(fig.o.rede)fig.o.rede(2)}
const water=p=>{if(!waterD)return false;const la=Math.asin(clamp(p.y,-1,1)),lo=Math.atan2(-p.z,p.x),x=((lo/PI/2+.5)*720|0)%720,y=clamp((.5-la/PI)*360|0,0,359);return waterD[(y*720+x)*4]>128};
let boat=null;
function walkGlobe(p){fig.path=p.normalize();fig.wait=0}
function figGlobe(dt){
  const o=fig.o.object,g=fig.g;
  if(!fig.path){fig.wait-=dt;if(fig.wait<=0&&!still()&&!quiz){ // bummelt zur nächsten Stadt in der Nähe
    const ks=Object.keys(CITY).filter(k=>at(...CITY[k].ll).dot(g)<.985);const c=tmp.copy(cam.position).normalize();ks.sort((a,b)=>at(...CITY[b].ll).dot(c)-at(...CITY[a].ll).dot(c));
    const k=ks[random()*min(3,ks.length)|0],q=at(...CITY[k].ll),e=V(0,1,0).cross(q).normalize();fig.path=q.addScaledVector(e,.07*(random()<.5?-1:1)).normalize()}}
  let walking=false;
  if(fig.path){const an=g.angleTo(fig.path);if(an<.004){fig.path=null;fig.wait=5+random()*7;fig.wave=2}
    else if(still())g.copy(fig.path);
    else{walking=true;const sp=min(an,dt*(an>.6?.16:.075)),ax=V().crossVectors(g,fig.path).normalize();fig.dir=V().crossVectors(ax,g).normalize();g.applyAxisAngle(ax,sp).normalize()}}
  const sc=clamp((S.d-1)*.055,.035,.13);fig.shell.visible=S.d<9&&S.foc==='earth';fig.shell.scale.setScalar(sc);
  const up=g,cd=tmp.copy(cam.position).sub(g).normalize(),fw=walking&&fig.dir?fig.dir.clone():cd.addScaledVector(up,-cd.dot(up)).normalize().clone();
  const ri=V().crossVectors(up,fw).normalize(),wasser=water(g);fw.crossVectors(ri,up);
  const qn=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(ri,up,fw));fig.shell.quaternion.slerp(qn,still()?1:min(1,dt*7));
  if(!boat){boat=new THREE.Group();const h=mesh(new THREE.SphereGeometry(.42,20,12,0,PI*2,PI/2,PI/2),mat('#e84a4a',{side:2}));h.scale.set(.8,.7,1.35);h.position.y=.26;const r=new THREE.Mesh(new THREE.TorusGeometry(.42,.035,8,32),mat('#fff'));r.rotation.x=PI/2;r.scale.set(.8,1.35,1);r.position.y=.26;boat.add(h,r)}
  if(boat.parent!==fig.shell)fig.shell.add(boat);boat.visible=wasser;o.position.y=wasser?.06:0;
  fig.shell.position.copy(g).multiplyScalar(1.0015);fig.head.copy(g).multiplyScalar(1+sc*1.12);
  fig.state=fig.wave>0?'wave':walking&&!wasser?'walk':'idle';
}
function walkCity(x,z,fast){const p=route(C.graph,fig.pos.x,fig.pos.z,x,z);if(p){fig.path=p;fig.fast=!!fast;fig.wait=0}}
function walkRoom(x,z){if(fig.spr)return;fig.path=[[x,z]];fig.fast=fig.eil=false;fig.ziel=''}
/* Schwimmbad: vom Brett springen und Bahnen ziehen */
function badAktion(a){
  const B=Z.bad;if(!B||!fig.o||fig.spr)return;say('');fig.wave=0;
  if(a==='bahnen'){if(still()){fig.pos.set(B.mitte[0],0,B.mitte[1]);B.platsch(...B.mitte,.6);return say('Ein paar ruhige Bahnen, ganz ohne Eile.',3500)}fig.path=B.runde(2);fig.eil=false;fig.ziel='bahnen'}
  else if(still()){fig.pos.set(B.mitte[0],0,B.mitte[1]);say('Platsch!',2500)}
  else if(Z.foto){fig.path=[...B.hin(),B.bahn.p[0]];fig.ziel='sprung';fig.eil=true}
  else{fig.path=[...(B.drin(fig.pos.x,fig.pos.z)?[[Z.brett[0]+.75,B.z0+.4]]:[]),[Z.brett[0]+.75,Z.brett[1]-.2],[Z.brett[0],Z.brett[1]-.62]];fig.ziel='sprung'}
}
function sprung(dt){ // Leiter hoch, nach vorn, Bogen ins Wasser
  const q=fig.spr,B=Z.bad,[a,b,e]=B.bahn.p,h=B.bahn.h,von=(p,q,t)=>fig.pos.set(mix(p[0],q[0],t),0,mix(p[1],q[1],t));q.t+=dt;const t=q.t;fig.yaw=0;
  if(t<.8){von(a,a,0);fig.y=h*t/.8;return 'walk'}
  if(t<1.5){fig.y=h;von(a,b,(t-.8)/.7);return 'walk'}
  if(t<1.9){fig.y=h;return 'wave'}
  const f=min(1,(t-1.9)/.75),tief=B.y-.62*fig.sc;von(b,e,f);fig.y=mix(h,tief,f)+sin(f*PI)*.75;
  if(f===1){fig.spr=null;B.platsch(fig.pos.x,fig.pos.z,1.5);fig.wait=5;fig.wave=1.6;say(['Platsch!','Das war schön.','Noch mal?'][random()*3|0],2500)}return 'cheer'}
function figFloor(dt){
  const o=fig.o.object,room=mode==='room',B=room?Z.bad:null;let walking=false,nass=!!B&&B.drin(fig.pos.x,fig.pos.z);
  if(B&&!still()&&nass&&!fig.path&&!fig.spr){fig.wait-=dt;if(fig.wait<=0){const p=B.runde(1),i=random()*p.length|0;fig.path=p.slice(i,i+10);fig.wait=5+random()*6}}
  if(!fig.path&&!room&&!still()){fig.wait-=dt;if(fig.wait<=0){const n=C.graph.n;let b=null;for(let i=0;i<12;i++){const c=n[random()*n.length|0],d=hypot(c[0]-fig.pos.x,c[1]-fig.pos.z);if(d>4&&d<16){b=c;break}}if(b)walkCity(b[0],b[1]);fig.wait=3+random()*5}}
  if(fig.path&&fig.path.length){
    if(still()){const e=fig.path[fig.path.length-1];fig.pos.set(e[0],0,e[1]);fig.path=null}
    else{walking=true;let s=dt*(fig.eil?4.5:nass?(Z.foto?2.4:1.5):room?(Z.foto&&!B?1.15:2.4):fig.fast?14:clamp(fig.sc*1.5,1.3,3.4));
      while(s>0&&fig.path.length){const [x,z]=fig.path[0],dx=x-fig.pos.x,dz=z-fig.pos.z,l=hypot(dx,dz);if(l<=s){fig.pos.set(x,0,z);fig.path.shift();s-=l}else{fig.pos.x+=dx/l*s;fig.pos.z+=dz/l*s;s=0;fig.yaw=Math.atan2(dx,dz)}}
      if(!fig.path.length){fig.path=null;fig.eil=false;fig.wait=4+random()*6;if(fig.ziel==='sprung')fig.spr={t:0};else if(fig.ziel==='bahnen'){fig.wave=2;say('Zwei Runden geschwommen. Tut gut, oder?',3500)}fig.ziel=''}}}
  const sz=fig.spr?sprung(dt):'';if(!walking&&!sz)fig.yaw=Math.atan2(cam.position.x-fig.pos.x,cam.position.z-fig.pos.z);
  fig.sc=room?(Z.foto?1.62:Z.hoch?1.4:1.6):clamp(cam.position.distanceTo(fig.pos)*.036,.55,3.2);
  let d=((fig.yaw||0)-o.rotation.y)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;o.rotation.y+=still()?d:d*min(1,dt*9);
  if(B&&!sz){const n=B.drin(fig.pos.x,fig.pos.z);if(n!==nass)B.platsch(fig.pos.x,fig.pos.z,.8);else if(n&&walking&&(fig.spur=(fig.spur||0)-dt)<0){fig.spur=.45;B.platsch(fig.pos.x,fig.pos.z,.35)}nass=n;
    const y=nass?B.y+B.welle(fig.pos.x,fig.pos.z)-(fig.o.gemalt?.66:walking?.2:.6)*fig.sc:0;fig.y=still()?y:damp(fig.y,y,9,dt)}else if(!B)fig.y=0;
  o.position.copy(fig.pos).setY(fig.y);o.scale.setScalar(fig.sc);fig.head.copy(o.position);fig.head.y+=fig.sc*(nass&&walking&&!fig.o.gemalt?.55:1.06);if(fig.o.nass)fig.o.nass(B&&(nass||sz==='cheer')&&(!sz||fig.spr&&fig.spr.t>2.1)?B.y:null);
  fig.state=sz||(nass&&walking?'swim':fig.wave>0?'wave':walking?'walk':'idle');
}

/* ---------- Stadt ---------- */
const cache=new Map();
const ringOf=(a,off=0)=>{const o=[];let x=0,y=0;for(let i=off;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/20,-y/20])}return o}; // 0,5-m-Raster zu 10-m-Einheiten, Norden ist -z
const area=r=>{let s=0;for(let i=0;i<r.length;i++){const [a,b]=r[i],[c,d]=r[(i+1)%r.length];s+=a*d-c*b}return s/2};
function winTex(lit){ // 8 x 8 Fenster, je Zelle etwa 3,5 m
  const r=rnd(lit?21:5);return canvasTex(256,256,(g)=>{g.fillStyle=lit?'#000':'#fff';g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const X=x*32+8,Y=y*32+7;if(lit){if(r()<.32){g.fillStyle=r()<.7?'#ffd27a':'#ffe9bd';g.fillRect(X,Y,16,18)}}else{g.fillStyle=['#7f92a6','#73869b','#8a9cae'][r()*3|0];g.fillRect(X,Y,16,18);g.fillStyle='#dfe3e8';g.fillRect(X-1,Y+18,18,2)}}})}
let texW=null,texL=null;
function buildCity(id,D){
  const s=new THREE.Scene(),[pal,roofC,ground,road,glass]=LOOK[id],nt=night(),K=D.r/10,box={};
  s.background=new THREE.Color(nt?'#141b33':'#a9d3f2');s.fog=new THREE.Fog(s.background,K*2.6,K*6);
  s.add(new THREE.HemisphereLight(nt?'#8fa0dd':'#eaf4ff',nt?'#30344c':'#a59c88',nt?1.5:1.9));
  const sun=new THREE.DirectionalLight(nt?'#a9b8ff':'#fff1d6',nt?1.1:2.5);sun.position.set(-K*.75,K*1.15,K*.65);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-K*1.05,right:K*1.05,top:K*1.05,bottom:-K*1.05,near:1,far:K*4});sun.shadow.bias=-.0008;sun.shadow.normalBias=.08;s.add(sun);
  const flat=(geo,c,o)=>{const ix=geo.index.array,p=geo.attributes.position.array; // alle Dreiecke nach oben drehen
    for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,d=ix[i+2]*3;if((p[b+2]-p[a+2])*(p[d]-p[a])-(p[b]-p[a])*(p[d+2]-p[a+2])<0){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}}
    const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,depthWrite:false,side:2}));m.renderOrder=o;m.receiveShadow=true;s.add(m)};
  const disc=new THREE.CircleGeometry(K,96);disc.rotateX(-PI/2);flat(disc,ground,-9);
  const rim=mesh(new THREE.CylinderGeometry(K,K*.93,4,96,1,true),id==='kairo'?'#b5915c':'#7d6a58',0,-2.02,0);rim.castShadow=false;s.add(rim);
  const polyGeo=L=>{const p=[],ix=[];for(const a of L){const rs=a.map(q=>ringOf(q)).filter(q=>q.length>2);if(!rs.length)continue;const v=rs.map(q=>q.map(([x,z])=>new THREE.Vector2(x,z)));let t;try{t=THREE.ShapeUtils.triangulateShape(v[0],v.slice(1))}catch{continue}const n=p.length/3;v.flat().forEach(q=>p.push(q.x,0,q.y));t.forEach(f=>ix.push(n+f[0],n+f[1],n+f[2]))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);const nn=new Float32Array(p.length);for(let i=1;i<nn.length;i+=3)nn[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(nn,3));return g};
  flat(polyGeo(D.g),id==='kairo'?'#a9b56a':nt?'#5f8f62':'#8cc07a',-8);flat(polyGeo(D.w),nt?'#2c4f86':'#5aa5dc',-7);
  /* Straßen und Wegenetz */
  {const p=[],ix=[],q=[],qx=[];const N=[],key=new Map(),nid=(x,z)=>{const k=Math.round(x*6)+','+Math.round(z*6);if(!key.has(k)){key.set(k,N.length);N.push([x,z,[]])}return key.get(k)};
   for(const a of D.s){const w=a[0]/20,l=ringOf(a,1),P=a[0]<=3?q:p,I=a[0]<=3?qx:ix;
    for(let i=0;i<l.length;i++){const [x,z]=l[i],b=l[max(0,i-1)],c=l[min(l.length-1,i+1)];let dx=c[0]-b[0],dz=c[1]-b[1];const m=hypot(dx,dz)||1;dx/=m;dz/=m;P.push(x-dz*w,0,z+dx*w,x+dz*w,0,z-dx*w);if(i){const n=P.length/3-4;I.push(n,n+1,n+2,n+1,n+3,n+2);const u=nid(...l[i-1]),v=nid(x,z);if(u!==v){const d=hypot(x-l[i-1][0],z-l[i-1][1]);N[u][2].push([v,d]);N[v][2].push([u,d])}}
     if(a[0]>5&&(i===0||i===l.length-1)){const n=P.length/3;P.push(x,0,z);for(let k=0;k<=8;k++)P.push(x+cos(k*PI/4)*w,0,z+sin(k*PI/4)*w);for(let k=0;k<8;k++)I.push(n,n+k+1,n+k+2)}}}
   const geo=(P,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);const nn=new Float32Array(P.length);for(let i=1;i<nn.length;i+=3)nn[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(nn,3));return g};
   if(q.length)flat(geo(q,qx),id==='kairo'?'#cfb07c':'#ddd6c6',-6);flat(geo(p,ix),nt?'#59607a':road,-5);
   /* nur das größte zusammenhängende Netz benutzen */
   const seen=new Int32Array(N.length).fill(-1);let best=-1,bs=0;for(let i=0;i<N.length;i++)if(seen[i]<0){let c=0;const st=[i];seen[i]=i;while(st.length){const u=st.pop();c++;for(const [v] of N[u][2])if(seen[v]<0){seen[v]=i;st.push(v)}}if(c>bs){bs=c;best=i}}
   const map=new Map(),n=[];N.forEach((x,i)=>{if(seen[i]===best){map.set(i,n.length);n.push(x)}});n.forEach(x=>{x[2]=x[2].map(([v,d])=>[map.get(v),d])});s.userData.graph={n}}
  /* Gebäude: Wände mit Fenstern, Dächer ohne */
  const wp=[],wn=[],wc=[],wu=[],rp=[],rn=[],rc=[],col=new THREE.Color(),rcol=new THREE.Color();
  const tri=(a,b,c)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;if(ny<0){[b,c]=[c,b];nx=-nx;ny=-ny;nz=-nz}for(const v of[a,b,c]){rp.push(...v);rn.push(nx,ny,nz);rc.push(rcol.r,rcol.g,rcol.b)}};
  const hs={},zahm=c=>{c.getHSL(hs);c.setHSL(hs.h,min(hs.s,.42),clamp(hs.l,.2,.86))}; // grelle und schwarze Angaben aus der Karte abmildern
  D.b.forEach((b,i)=>{
    const h=b[0]/20,mn=b[1]/20,type=b[2],hoch=h>7&&(id==='newyork'||id==='tokio'||id==='sydney'||id==='berlin');let rh=b[3]/20;const rs=b.slice(6).map(q=>ringOf(q)).filter(q=>q.length>2);if(!rs.length)return;
    const o=rs[0],ar=abs(area(o)),v=((i*37)%17)/17-.5;
    col.set(b[4]?b[4]-1:hoch&&i%3?glass:pal[(i*7+(o[0][0]*10|0))%pal.length>>>0]);col.offsetHSL(0,0,v*.05);rcol.set(b[5]?b[5]-1:type===0&&h>5?roofC:roofC);rcol.offsetHSL(0,0,v*.07);zahm(col);zahm(rcol);
    const pyr=type===1&&id==='kairo';if(pyr){rcol.set('#d9bd88');rh=h-mn}else if(type&&!rh)rh=min((h-mn)*.6,Math.sqrt(ar)*(type===2?.5:.32));
    const top=type?max(mn,h-rh):h;
    for(const r of rs){const f=area(r)>0?1:-1,inner=r!==o;let u=0;for(let k=0;k<r.length;k++){const a=r[k],c=r[(k+1)%r.length],dx=c[0]-a[0],dz=c[1]-a[1],l=hypot(dx,dz);if(l<1e-4)continue;const s2=(inner?-1:1)*f,nx=dz/l*s2,nz=-dx/l*s2;if(top-mn>.01){const u0=u/2.8,u1=(u+l)/2.8,v0=mn/2.8,v1=top/2.8,q=[[a[0],mn,a[1],u0,v0],[c[0],mn,c[1],u1,v0],[c[0],top,c[1],u1,v1],[a[0],top,a[1],u0,v1]],id6=s2>0?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(const j of id6){const p=q[j];wp.push(p[0],p[1],p[2]);wn.push(nx,0,nz);wu.push(p[3],p[4]);wc.push(col.r,col.g,col.b)}}u+=l}}
    let cx=0,cz=0;o.forEach(p=>{cx+=p[0]/o.length;cz+=p[1]/o.length});
    if(type===0){const vv=rs.map(q=>q.map(([x,z])=>new THREE.Vector2(x,z)));let t;try{t=THREE.ShapeUtils.triangulateShape(vv[0],vv.slice(1))}catch{return}const F=rs.flat();t.forEach(q=>tri(...q.map(j=>[F[j][0],h,F[j][1]])))}
    else if(type===1)o.forEach((p,k)=>{const q=o[(k+1)%o.length];tri([p[0],top,p[1]],[q[0],top,q[1]],[cx,h,cz])});
    else if(type===2){const n=5;for(let j=0;j<n;j++){const a0=j/n*PI/2,a1=(j+1)/n*PI/2;o.forEach((p,k)=>{const q=o[(k+1)%o.length],P=(e,a)=>[cx+(e[0]-cx)*cos(a),top+rh*sin(a),cz+(e[1]-cz)*cos(a)];const A0=P(p,a0),B0=P(q,a0),A1=P(p,a1),B1=P(q,a1);tri(A0,B0,B1);if(j<n-1)tri(A0,B1,A1)})}}
    else{let li=0,ll=0;o.forEach((p,k)=>{const q=o[(k+1)%o.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l>ll){ll=l;li=k}});const p=o[li],q=o[(li+1)%o.length],dx=(q[0]-p[0])/ll,dz=(q[1]-p[1])/ll;let lo=0,hi=0,wd=0;o.forEach(e=>{const a=(e[0]-cx)*dx+(e[1]-cz)*dz;lo=min(lo,a);hi=max(hi,a);wd=max(wd,abs((e[0]-cx)*dz-(e[1]-cz)*dx))});lo+=wd*.6;hi-=wd*.6;if(hi<lo)lo=hi=0;
      const rid=e=>{const a=clamp((e[0]-cx)*dx+(e[1]-cz)*dz,lo,hi);return [cx+dx*a,h,cz+dz*a]};o.forEach((e,k)=>{const n=o[(k+1)%o.length],a=[e[0],top,e[1]],c=[n[0],top,n[1]];tri(a,c,rid(n));tri(a,rid(n),rid(e))})}
  });
  texW=texW||winTex(false);texL=texL||winTex(true);for(const t of[texW,texL]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4}
  const G=(p,n,c,u)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));if(u)g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return g};
  const plain=id==='kairo';
  const wm=new THREE.Mesh(G(wp,wn,wc,wu),new THREE.MeshLambertMaterial({vertexColors:true,map:plain?null:texW,side:2,...(nt&&!plain?{emissive:'#fff',emissiveMap:texL,emissiveIntensity:.95}:{})})),rm=new THREE.Mesh(G(rp,rn,rc),new THREE.MeshLambertMaterial({vertexColors:true,side:2}));
  for(const m of[wm,rm]){m.castShadow=m.receiveShadow=true;s.add(m)}
  /* Bäume */
  const nT=D.t.length/2;if(nT){const im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshLambertMaterial({flatShading:true}),nT),m=new THREE.Matrix4(),q=new THREE.Quaternion(),r=rnd(9),cs=['#5fa55a','#74b563','#4f9558','#86bd6a'];for(let i=0;i<nT;i++){const k=.32+r()*.3;m.compose(V(D.t[i*2]/10,k*1.35,-D.t[i*2+1]/10),q.setFromEuler(new THREE.Euler(r()*3,r()*3,0)),V(k,k*1.15,k));im.setMatrixAt(i,m);im.setColorAt(i,col.set(cs[i%4]))}im.castShadow=true;s.add(im)}
  /* Wahrzeichen und Türen */
  const add=(o,k)=>{const d=D.d[k];o.position.set(d[0]/10,0,-d[1]/10);s.add(o);return o};
  const own={berlin:['fernsehturm',36.8],paris:['eiffel',33],tokio:['tokyotower',33],sydney:['opera',7],rio:['maracana',3.5]}[id];
  if(own){const o=add(LM[own[0]](),'a');if(id==='sydney')o.rotation.y=-.2;D.d.a[2]=own[1]*10}
  s.userData.box=box;s.userData.doors=[];
  for(const k in CITY[id].doors){const d=D.d[k];if(!d)continue;const x=d[0]/10,z=-d[1]/10,w=max(1.6,d[3]/20*(own&&k==='a'&&id==='rio'?1:.95)),h=d[2]/10;box[k]=new THREE.Box3(V(x-w,0,z-w),V(x+w,max(h,2),z+w));s.userData.doors.push([k,x,z,h]);
    const pin=new THREE.Mesh(new THREE.TorusGeometry(w*1.12,.13,8,48),mat('#ffc933',{emissive:'#ffb300',emissiveIntensity:.6}));pin.rotation.x=PI/2;pin.position.set(x,.14,z);if(id!=='kairo')s.add(pin)}
  return s;
}
function route(G,x0,z0,x1,z1){
  const N=G.n,near=(x,z)=>{let b=0,d=1/0;for(let i=0;i<N.length;i++){const q=hypot(N[i][0]-x,N[i][1]-z);if(q<d){d=q;b=i}}return b},a=near(x0,z0),b=near(x1,z1);if(a===b)return [[N[b][0],N[b][1]]];
  const D=new Float64Array(N.length).fill(1/0),F=new Int32Array(N.length).fill(-1),H=[[0,a]];D[a]=0;
  while(H.length){const [d,u]=H[0],e=H.pop();if(H.length){let i=0;for(;;){let c=i*2+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=e[0])break;H[i]=H[c];i=c}H[i]=e}
    if(u===b)break;if(d>D[u]+1e-9)continue;for(const [v,l] of N[u][2]){const n=D[u]+l;if(n<D[v]){D[v]=n;F[v]=u;const q=[n+hypot(0,0),v];let i=H.push(q)-1;while(i){const p=(i-1)>>1;if(H[p][0]<=q[0])break;H[i]=H[p];i=p}H[i]=q}}}
  if(D[b]===1/0)return null;const p=[];for(let u=b;u>=0;u=F[u])p.unshift([N[u][0],N[u][1]]);return p;
}
async function getCity(id){
  if(cache.has(id))return cache.get(id);
  const r=await fetch(here(id+'.json'));if(!r.ok)throw 0;const D=await r.json(),s=buildCity(id,D);
  for(const [k,o] of cache)if(cache.size>1){free(o.s);cache.delete(k)}
  const o={s,D};cache.set(id,o);return o;
}
const free=s=>s.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isMesh&&o.material&&![...o.material.map?[o.material.map]:[]].length&&o.material.vertexColors)o.material.dispose();if(o.isDirectionalLight&&o.shadow.map)o.shadow.map.dispose()});
async function enterCity(id,door){
  if(busy)return;busy=true;endQuiz();say('');fig.bub='';const c=CITY[id];
  if(mode==='room'){leaveRoomNow();await loadFig()}
  if(mode==='space'){S.foc='earth';let l=c.ll[1];while(l-S.gLon>180)l-=360;while(l-S.gLon<-180)l+=360;S.gLon=l;S.gLat=clamp(c.ll[0]-4,-80,80);S.gD=1.4}
  const load=getCity(id).catch(()=>null);await wait(still()?0:620);fade(true);const [o]=await Promise.all([load,wait(still()?40:300)]);
  if(!on){busy=false;return}
  if(!o){busy=false;fade(false);S.gD=2.6;A.toast('Die Stadt lädt gerade nicht. Mit Internet klappt es gleich wieder.');return}
  clearLabels(C.labels);S.labels.forEach(l=>{l.e.hidden=true});gameL.forEach(l=>{l.e.hidden=true});
  mode='city';C.id=id;C.scene=o.s;C.data=o.D;C.graph=o.s.userData.graph;C.box=o.s.userData.box;C.R=o.D.r/10;C.max=C.R*(W<H?3.1:2.3);R.shadowMap.needsUpdate=true;
  const ds=o.s.userData.doors.filter(q=>doorOn(id,q[0]));let mx=0,mz=0;ds.forEach(d=>{mx+=d[1]/ds.length;mz+=d[2]/ds.length});C.gT.set(mx*.7,2,mz*.7);C.tgt.copy(C.gT);
  C.az=-.5;C.gAz=.45;C.el=1.2;C.gEl=.52;C.d=C.max;C.gD=C.R*(W<H?1.75:1.35);passend(ds);if(still()){C.az=C.gAz;C.el=C.gEl;C.d=C.gD}
  ds.forEach(([k,x,z,h])=>{const q=c.doors[k];addLabel(C.labels,'',`${esc(q.t)}<small>${esc(q.n)}</small>`,V(x,min(h+1.2,h>20?13:99),z),{keep:1,up:6,data:{gl:'door',d:k},aria:`${q.t}: ${q.n}. Reingehen`})});
  title(c.t,c.n+' · Tipp auf ein Gebäude','Zum Globus');
  const s=ds[0];if(fig.o){const p=route(C.graph,s[1]+6,s[2]+8,s[1]+6,s[2]+8)[0];fig.pos.set(p[0],0,p[1]);fig.sc=1.5;putFig()}else loadFig();
  cool=performance.now()+1300;fade(false);busy=false;zone='';touch();
  if(door)enterDoor(door);else if(fig.o&&!seen('stadt'))setTimeout(()=>mode==='city'&&bubble('Tipp auf den Boden, dann laufe ich dorthin.'),1500);
}
/* Blickwinkel und Abstand so wählen, dass alle Schilder einer Stadt im Bild sind. Hochkant fehlte sonst zum Beispiel Sydney seine Oper. */
function passend(ds){
  const c=new THREE.PerspectiveCamera(42,W/H,.1,1e4),m=V();ds.forEach(d=>m.add(tmp.set(d[1]/ds.length,0,d[2]/ds.length)));let best=null;
  for(const az of [.45,-.45,1.1,-1.1,1.9,-1.9,2.7,-2.7])for(let d=C.gD;d<=C.max*.96;d*=1.06){
    c.position.set(m.x+sin(az)*cos(C.gEl)*d,2+sin(C.gEl)*d,m.z+cos(az)*cos(C.gEl)*d);c.lookAt(m.x,2,m.z);c.updateMatrixWorld();
    if(ds.every(q=>{const p=tmp.set(q[1],min(q[3]+1.2,q[3]>20?13:99),q[2]).project(c);return abs(p.x)<.8&&p.y<.8&&p.y>-.68})){if(!best||d<best.d*.93)best={az,d};break}}
  if(best){C.gAz=best.az;C.gD=best.d;C.gT.set(m.x,2,m.z);C.tgt.copy(C.gT)}
}
const seen=k=>{try{const v=localStorage.getItem('wusel.globus.'+k);localStorage.setItem('wusel.globus.'+k,'1');return !!v}catch{return true}};
function stepCity(dt,q){
  const k=q?1e9:4.5;C.az=damp(C.az,C.gAz,k,dt);C.el=damp(C.el,C.gEl,k,dt);C.d=damp(C.d,C.gD,k,dt);C.tgt.lerp(C.gT,1-Math.exp(-k*dt));
  cam.up.set(0,1,0);cam.position.set(C.tgt.x+sin(C.az)*cos(C.el)*C.d,max(.6,C.tgt.y+sin(C.el)*C.d),C.tgt.z+cos(C.az)*cos(C.el)*C.d);cam.near=max(.15,C.d*.02);cam.far=C.d*3+C.R*5;cam.fov=42;cam.updateProjectionMatrix();cam.lookAt(C.tgt);
  if(C.scene.fog){C.scene.fog.near=C.d+C.R*1.1;C.scene.fog.far=C.d+C.R*4}
  if(fig.o)figFloor(dt);
}

/* ---------- Räume ---------- */
async function enterDoor(k){
  if(busy||mode!=='city'||!doorOn(C.id,k))return;busy=true;const d=CITY[C.id].doors[k],b=C.box[k],cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,h=b.max.y,back0=[C.gD,C.gEl];
  C.gT.set(cx,min(h*.35,6),cz);C.gD=max(7,(b.max.x-b.min.x)*1.1,min(h*.9,16));C.gEl=.3;if(fig.o){const p=route(C.graph,cx,cz,cx,cz);if(p){fig.pos.set(p[0][0]+1.5,0,p[0][1]+1.5);fig.wave=1.2;fig.path=null}}
  const bild=fotoRaum(C.id+k,W<H*.95,here); // lädt schon, während die Kamera hinfährt
  await wait(still()?0:780);fade(true);await wait(still()?40:290);const foto=await Promise.race([bild,wait(8000).then(()=>null)]);if(!on||mode!=='city'){busy=false;return}
  C.back=back0;C.labels.forEach(l=>{l.e.hidden=true});Z.foto=foto;mode='room';Z.door=k;buildRoom(d,cx,cz,h);if(d.bad)await loadFig();
  title(d.t,d.n,'Raus');cool=performance.now()+1200;fade(false);busy=false;touch();
  if(fig.o){const f=Z.foto;if(f)fig.pos.set(f.tuer[0],0,f.tuer[1]);else fig.pos.set(Z.w*.1,0,Z.bad?3.5:2.3);putFig();if(fig.o.licht)fig.o.licht(f?f.licht:'#ffffff');fig.o.object.rotation.y=PI;if(f)walkRoom(...f.start);else if(Z.bad)walkRoom(0,1);else walkRoom(Z.hoch?0:Z.n%2?1.35:0,Z.hoch?1.9:1.4);const L=A.roomLine(C.id+k);if(L)setTimeout(()=>{if(mode==='room'&&Z.door===k){fig.wave=2.2;if(fig.o&&fig.o.rede)fig.o.rede(2.4);say(`${esc(A.bud().name)}: ${esc(L)}`,5000)}},1000)}
}
function outlook(cx,cz,h){ // Blick aus dem Fenster: echtes Bild der Stadt draußen
  const c=new THREE.PerspectiveCamera(58,2.6,.2,C.R*5),t=new THREE.WebGLRenderTarget(832,320,{samples:4,colorSpace:THREE.SRGBColorSpace}),y=C.id==='rio'?9:clamp(h*.62,1.6,21),v=V(-cx,0,-cz);if(v.length()<4)v.set(1,0,.35);v.normalize();const w=(C.box[Z.door].max.x-C.box[Z.door].min.x)*.75;
  c.position.set(cx+v.x*w,y,cz+v.z*w);c.lookAt(cx+v.x*40,y*.45,cz+v.z*40);const f=fig.o&&fig.o.object;if(f)f.visible=false;R.setRenderTarget(t);R.render(C.scene,c);R.setRenderTarget(null);if(f)f.visible=true;return t}
function buildRoom(d,cx,cz,h){
  clearLabels(Z.labels);if(Z.scene)free(Z.scene);if(Z.rt)Z.rt.dispose();if(Z.bad)Z.bad.weg();Z.bad=Z.rt=null;
  if(Z.foto){ // Foto als Raum: Möbel sind im Bild, davor hängen nur die Schilder
    const f=Z.foto,mal={};Z.scene=f.scene;Z.hoch=W<H*.95;Z.az=still()?0:.12;Z.gAz=0;Z.nah=still()?0:.12;if(f.bad)Z.bad=fotoBecken(f.scene,f.bad,f.auf,f.uv);
    d.st(A).slice(0,4).forEach(([p,t,act,data])=>{const n=mal[p]=(mal[p]||0)+1;addLabel(Z.labels,'st',esc(t),f.schild(n>1?p+n:p),{keep:1,up:4,show:()=>!fig.spr,data:act?{act,...data}:data})});return}
  const s=Z.scene=new THREE.Scene(),hoch=W<H*.95,w=Z.w=hoch?5:9.4,st=d.st(A).slice(0,4);s.background=new THREE.Color(night()?'#1b2036':'#cfe0ee');Z.az=.18;Z.gAz=0;Z.hoch=hoch;Z.n=st.length;
  s.add(new THREE.HemisphereLight('#ffffff','#a89a88',2));const L=new THREE.DirectionalLight('#fff0d8',1.7);L.position.set(-4,7,6);L.castShadow=true;L.shadow.mapSize.set(1024,1024);Object.assign(L.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:22});L.shadow.bias=-.0008;L.shadow.normalBias=.03;s.add(L);
  const nb=(m)=>{m.castShadow=false;s.add(m);return m},H0=7.5,zb=-3;
  if(d.bad)Z.bad=becken(s,w,hoch);else{nb(mesh(new THREE.BoxGeometry(w,.2,16),d.floor,0,-.1,5));for(let i=1;i<18;i++)nb(mesh(new THREE.BoxGeometry(w,.004,.02),new THREE.Color(d.floor).multiplyScalar(.82).getStyle(),0,.002,-3+i*.82))}
  nb(mesh(new THREE.BoxGeometry(w,H0,.15),d.wall,0,H0/2,zb-.07));[-1,1].forEach(q=>nb(mesh(new THREE.BoxGeometry(.15,H0,16),new THREE.Color(d.wall).multiplyScalar(.93).getStyle(),q*(w/2+.07),H0/2,5)));nb(mesh(new THREE.BoxGeometry(w,.16,.06),'#fff',0,.08,zb+.03));
  Z.rt=outlook(cx,cz,h);const ww=min(w-.8,6.4),wh=ww/2.6;nb(mesh(new THREE.BoxGeometry(ww+.2,wh+.2,.08),'#fff',0,3.28-wh/2,zb+.02));
  const wi=new THREE.Mesh(new THREE.PlaneGeometry(ww,wh),new THREE.MeshBasicMaterial({map:Z.rt.texture}));wi.position.set(0,3.28-wh/2,zb+.07);s.add(wi);[-1,0,1].forEach(q=>nb(mesh(new THREE.BoxGeometry(.05,wh,.04),'#fff',q*ww/4,3.28-wh/2,zb+.09)));
  const rug=mesh(new THREE.CylinderGeometry(1.5,1.5,.02,48),'#ffffff',0,.012,1.1,{transparent:true,opacity:.35});rug.scale.x=hoch?1.1:1.8;rug.castShadow=false;if(!d.bad)s.add(rug);
  const n=st.length,P=hoch?(n===1?[[0,-1.6]]:n===2?[[-1.15,-1.9],[1.15,-1.9]]:n===3?[[-1.2,-2.1],[1.2,-2.1],[-1.2,.35]]:[[-1.2,-2.1],[1.2,-2.1],[-1.2,.45],[1.25,.45]]):st.map((_,i)=>[(i-(n-1)/2)*(n>3?2.25:2.7),-1.75+abs(i-(n-1)/2)*.35]);
  if(d.bad){const x=hoch?1.45:3.1;Z.bs=hoch?.86:1;Z.brett=[-x,-2.2];Z.bad.bahn={h:1.13*Z.bs,p:[-.62,1.05,2.6].map(q=>[-x,-2.2+q*Z.bs])};P.length=0;st.forEach(q=>P.push(q[0]==='sprungbrett'?Z.brett:q[0]==='liege'?[x,-2.3]:[x*.75,hoch?.2:1.2]))}
  st.forEach(([p,t,act,data,arg],i)=>{const o=PROP[p](arg);o.position.set(P[i][0],0,P[i][1]);o.rotation.y=-P[i][0]*.09;const k=hoch?.86:1;o.scale.multiplyScalar(k);s.add(o);if(p==='schwimmring')Z.bad.treib.push([o,P[i][0],P[i][1]]);if(p==='sprungbrett')o.rotation.y=0;const y=new THREE.Box3().setFromObject(o).max.y;
    addLabel(Z.labels,'st',esc(t),V(P[i][0],hoch?min(y,1.7):min(y,2.1),P[i][1]),{keep:1,up:4,show:()=>!fig.spr,data:act?{act,...data}:data})});
  if(!hoch&&!d.bad)[[-w/2+.6,-2.4],[w/2-.6,-2.4]].forEach(([x,z])=>{const q=PROP.pflanze();q.scale.setScalar(1.25);q.position.set(x,0,z);s.add(q)});
  R.shadowMap.needsUpdate=true;
}
function stepRoom(dt,q){
  if(Z.foto){Z.az=q?Z.gAz:damp(Z.az,Z.gAz,4,dt);Z.nah=q?0:damp(Z.nah,0,2.2,dt);Z.foto.kamera(cam,W,H,Z.az,Z.nah,innerWidth<860?78:0);if(fig.o)figFloor(dt);if(Z.bad)Z.bad.schritt(q?0:dt);return}
  Z.az=q?Z.gAz:damp(Z.az,Z.gAz,5,dt);const d=Z.hoch?clamp(7.4/Math.sqrt(W/H/.5),6.6,9.4)+1.2:clamp(9.2*1.75/(W/H),8.2,12.5),t=V(0,Z.hoch?1.35:1.25,-.5);
  cam.up.set(0,1,0);cam.position.set(sin(Z.az)*d,Z.hoch?3.6:2.7,cos(Z.az)*d-.3);cam.near=.1;cam.far=60;cam.fov=Z.hoch?46:36;cam.updateProjectionMatrix();cam.lookAt(t);if(fig.o)figFloor(dt);if(Z.bad)Z.bad.schritt(q?0:dt)}
function leaveRoomNow(){clearLabels(Z.labels);mode='city';if(Z.foto){Z.foto.weg();Z.foto=null;cam.clearViewOffset();cam.aspect=W/H;cam.updateProjectionMatrix()}if(fig.o&&fig.o.licht)fig.o.licht('#ffffff')}
/* Raum neu aufbauen: andere Schilder oder Handy gedreht */
async function raumNeu(){const k=Z.door,b=C.box[k];if(Z.foto){const f=await fotoRaum(C.id+k,W<H*.95,here);if(!f||mode!=='room'||Z.door!==k)return;const neu=f.F.b!==Z.foto.F.b;if(neu)Z.foto.weg();Z.foto=f;if(neu&&fig.o){fig.path=null;fig.pos.set(f.start[0],0,f.start[1])}}
  buildRoom(CITY[C.id].doors[k],(b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2,b.max.y);if(fig.o)Z.scene.add(fig.o.object);dirty=true}
async function back(){
  if(busy)return;say('');
  if(quiz)return endQuiz(true);
  if(mode==='space'){if(S.foc!=='earth'||S.d>3.3||S.gD>3.3){S.foc='earth';S.gD=2.9;return}return A.exit()}
  busy=true;fade(true);await wait(still()?40:290);
  if(mode==='room'){leaveRoomNow();[C.gD,C.gEl]=C.back;const c=CITY[C.id];C.d=10;R.shadowMap.needsUpdate=true;title(c.t,c.n+' · Tipp auf ein Gebäude','Zum Globus');await loadFig();
    if(fig.o){const b=C.box[Z.door],p=route(C.graph,b.max.x,b.max.z,b.max.x,b.max.z)[0];fig.pos.set(p[0],0,p[1]);putFig()}}
  else{clearLabels(C.labels);mode='space';const c=CITY[C.id];S.lon=S.gLon=c.ll[1];S.lat=S.gLat=c.ll[0]-4;S.d=1.45;S.gD=2.7;S.foc='earth';zone='';fig.g=at(c.ll[0]-4,c.ll[1]+4);putFig()}
  cool=performance.now()+1100;fade(false);busy=false;touch();
}

/* ---------- Treffpunkt: andere Nutzer als Tiere (treff.js) ----------
   A.treff() sagt, wer wo ist, oder null, wenn man nicht mitmacht. Auf der Kugel stehen bis zu drei neben ihrer Stadt, in der eigenen Stadt und ihren Räumen stehen sie herum. */
const gast={sig:'',ort:'',szene:null,l:[],zeit:0,ringe:[]},gastL=[],tierTx=new Map();
function tierBild(t,f){ // Zeichnung als Textur, je Tier nur einmal
  const k=t+(f?'f':'');if(tierTx.has(k))return tierTx.get(k);
  const c=document.createElement('canvas');c.width=256;c.height=384;const x=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace;x.anisotropy=4;tierTx.set(k,x);
  const im=new Image();im.onload=()=>{c.getContext('2d').drawImage(im,0,0,256,384);x.needsUpdate=true;dirty=true};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(A.tierBild(t,f,'width="256" height="384"'));return x}
function gastWeg(){gast.l.forEach(g=>{g.o.removeFromParent();g.sp.material.dispose();if(g.sch)g.sch.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})});gast.ringe.forEach(r=>{r.removeFromParent();r.geometry.dispose();r.material.dispose()});gast.l=[];gast.ringe=[];clearLabels(gastL)}
const gastDaten=()=>A.treff?A.treff():null;
function gastNeu(){
  const ort=mode+(mode==='space'?'':C.id+(mode==='room'?Z.door+!!Z.foto+Z.hoch:''));if(ort===gast.ort&&gast.szene===Z.scene)return;gast.ort=ort;gast.szene=Z.scene;
  const d=gastDaten(),da=d&&mode!=='space'&&d.ort===C.id&&!(mode==='room'&&Z.bad)?d.hier.slice(0,mode==='room'?4:6):[],sig=ort+(d?JSON.stringify([mode==='space'?d.orte:da,d.ort]):'')+(mode==='room'&&Z.scene?Z.scene.uuid:'');
  if(sig===gast.sig)return;gast.sig=sig;gastWeg();knopf(d);dirty=true;
  S.labels.forEach(l=>{const o=d&&d.orte[l.e.dataset.c],n=o?o.n:0;let e=l.e.querySelector('.gl-n');if(!n){if(e)e.remove();l.w=0;return}if(!e){e=document.createElement('i');e.className='gl-n';l.e.append(e)}e.textContent=!o.f?n+' da':o.f===n?n+' im Fokus':`${n} da, ${o.f} im Fokus`;l.w=0});
  if(!d)return;
  const neu=(t,f,i)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tierBild(t,f),transparent:true,depthWrite:false,depthTest:mode==='city'}));sp.center.set(.5,.02);sp.renderOrder=6;const g={sp,o:sp,t:i*1.7};gast.l.push(g);return g};
  if(mode==='space')for(const k in d.orte){const c=CITY[k];if(!c)continue;
    const r=new THREE.Mesh(new THREE.RingGeometry(.05,.062,40),new THREE.MeshBasicMaterial({color:'#5ff0b8',transparent:true,depthWrite:false,side:2}));r.position.copy(at(...c.ll,1.006));r.quaternion.setFromUnitVectors(V(0,0,1),at(...c.ll));S.scene.add(r);gast.ringe.push(r);
    (d.orte[k].wer||[]).forEach(([,t],i)=>{const g=neu(t,i<d.orte[k].f,i);g.stadt=c;g.sp.position.copy(at(...c.ll,1.02));g.sp.center.set(.5-(i-((d.orte[k].wer.length-1)/2))*.92,-.8+(i%2)*.08);S.scene.add(g.sp)})}
  else da.forEach((p,i)=>{const g=neu(p.t,p.f,i),n=da.length;let x,z,h;
    if(mode==='city'){const a=C.scene.userData.doors.filter(q=>doorOn(C.id,q[0]))[0],w=i/max(n,3)*PI*2+.6,q=route(C.graph,a[1]+cos(w)*13,a[2]+sin(w)*13,a[1]+cos(w)*13,a[2]+sin(w)*13);x=q[0][0]+(i%2?.9:-.9);z=q[0][1]+(i%3-1)*.9;h=0}
    else if(Z.foto){const [l,r,o,u]=Z.foto.F.boden;[x,z]=Z.foto.auf(l+(r-l)*[.1,.92,.7,.3][i],o+(u-o)*(Z.hoch?[.1,.14,0,0]:[.3,.36,.06,.02])[i]);h=.86}
    else{x=[-1.7,1.7,.9,-.8][i]*(Z.hoch?.8:1);z=[.6,.8,-.5,-.6][i];h=1.15}
    g.p=V(x,0,z);g.h=h;g.o=new THREE.Group();g.sch=schatten();g.o.add(g.sp,g.sch);g.o.position.copy(g.p);(mode==='city'?C.scene:Z.scene).add(g.o);g.kopf=V();
    addLabel(gastL,'nm',esc(p.name),()=>g.kopf,{div:1,free:1,up:3,platz:1})});
}
function gastSchritt(dt){
  gast.zeit+=dt;const t=gast.zeit,ruhe=still();
  gast.ringe.forEach((r,i)=>{const p=ruhe?.35:(t*.45+i*.31)%1;r.scale.setScalar(.8+p*1.5);r.material.opacity=(1-p)*.9;r.visible=S.foc==='earth'&&S.d<9});
  gast.l.forEach(g=>{const q=ruhe?0:(t+g.t)%4,hop=q>3.4?sin((q-3.4)/.6*PI):0; // ab und zu ein kleiner Hüpfer
    if(g.stadt){const s=clamp((S.d-1)*.066,.04,.15);g.sp.scale.set(s*.667,s*(1+hop*.05),1);g.sp.visible=S.foc==='earth'&&S.d<7&&!quiz&&front(g.stadt.ll,.3);g.sp.center.y=g.y??=g.sp.center.y;if(hop)g.sp.center.y=g.y-hop*.1}
    else{const s=g.h||clamp(cam.position.distanceTo(g.p)*.055,.7,4.6);g.sp.scale.set(s*.667,s,1);g.sp.position.y=hop*s*.1;g.sch.scale.setScalar(s);g.kopf.copy(g.p).setY(s*1.02+g.sp.position.y)}});
}
function knopf(d){let n=d?Object.values(d.orte).reduce((a,o)=>a+o.n,0):0;if(n===1&&d.da)n=0; // nur man selbst
  const b=root.querySelector('.gl-tr'),l=d?Object.values(d.orte).flatMap(o=>o.wer||[]).slice(0,3).map(x=>x[1]):[];b.innerHTML=`<span>${(l.length?l:[1,8]).map(t=>A.tierRund(t)).join('')}</span>${d&&n?n+' da':'Treffpunkt'}`;b.setAttribute('aria-label',d&&n?`Treffpunkt, ${n} gerade da`:'Treffpunkt')}
export function gaeste(){if(on){gast.ort='';gastNeu()}}

/* ---------- Minispiele auf dem Globus ---------- */
const SPOTS=[[64.1,-21.9],[19.4,-99.1],[-13.2,-72.5],[-1.3,36.8],[28.6,77.2],[55.7,37.6],[13.7,100.5],[-18.9,47.5],[49.3,-123.1],[69.6,18.9],[37.9,23.7],[-41.3,174.8],[6.5,3.4],[43.2,76.9]];
const gameL=[];let gList=[],gT=0,quiz=null;
function games(dt){
  if(!A.gamesOn()){if(gList.length){gList=[];clearLabels(gameL)}return}
  gT-=dt;if(gT<=0&&!quiz&&S.d<6){gT=45+random()*45;if(gList.length<2){const fr=SPOTS.map((s,i)=>i).filter(i=>!gList.some(g=>g.i===i)&&!(fig.near===i)),vor=fr.filter(i=>front(SPOTS[i],.35)),i=(vor.length?vor:fr)[random()*(vor.length||fr.length)|0],k=A.pickGame(gList.map(g=>g.k));if(k){gList.push({i,k:k.k});addLabel(gameL,'gm',`${esc(k.n)}<small>${esc(k.t)}</small>`,at(...SPOTS[i],1.02),{data:{gl:'game',i},aria:'Minispiel: '+k.n,show:()=>S.foc==='earth'&&S.d<6&&!quiz&&front(SPOTS[i],.25)})}}}
}
function startGame(i){i=+i;const g=gList.find(x=>x.i===i);if(!g)return;const j=gameL.findIndex(l=>+l.e.dataset.i===i);if(j>=0){gameL[j].e.remove();gameL.splice(j,1)}gList=gList.filter(x=>x!==g);gT=max(gT,30);if(fig.o)walkGlobe(at(...SPOTS[i]));A.play(g.k)}
/* „Wo liegt das?“: Ort auf der Kugel antippen */
const WO=[['Island',64.9,-18.6],['Madagaskar',-19.4,46.7],['Neuseeland',-42,172.5],['Japan',36.5,138],['Kenia',.5,37.9],['Peru',-9.8,-74.5],['Kanada',58,-105],['Indien',22.5,79],['Spanien',40,-3.7],['Mexiko',23.8,-102.5],['Südafrika',-29.5,24.5],['Norwegen',62,9.5],['die Türkei',39,35.2],['die Mongolei',46.8,103],['Thailand',15.5,101],['Argentinien',-35,-65],['Ägypten',26.7,29.8],['Kuba',21.8,-78.8],['Marokko',31.8,-6.6],['Griechenland',39,22.4]];
let marks=null;
function startQuiz(done,mit){
  const l=WO.slice().sort(()=>random()-.5).slice(0,3);quiz={l,i:0,p:0,mit,hp:0,done,lock:false};S.foc='earth';S.gD=2.9;if(!marks){marks=new THREE.Group();S.scene.add(marks)}ask()}
function ask(){const q=quiz;if(!q)return;q.lock=false;marks.clear();say(`${q.i+1} von 3: <b>Wo liegt ${esc(q.l[q.i][0])}?</b><br>Dreh die Kugel und tipp hin.`)}
const pin=(p,c)=>{const g=new THREE.Group(),b=mesh(new THREE.SphereGeometry(.022,14,10),mat(c,{emissive:c,emissiveIntensity:.5}),0,.06,0),n=mesh(new THREE.CylinderGeometry(.004,.004,.06,6),'#fff',0,.03,0);g.add(b,n);g.position.copy(p);g.quaternion.setFromUnitVectors(V(0,1,0),p);marks.add(g)};
function quizTap(r){
  const q=quiz;if(q.lock)return;const h=r.intersectSphere(new THREE.Sphere(V(),1),tmp);if(!h)return;q.lock=true;const p=h.clone().normalize(),[n,la,lo]=q.l[q.i],z=at(la,lo),km=Math.round(p.angleTo(z)*6371/50)*50;pin(p,'#ffd34d');pin(z,'#2ccb9b');
  const gut=km<900,nah=km<2200;if(gut)q.p+=2;else if(nah)q.p++;let t=gut?'Volltreffer!':nah?'Ganz nah dran!':'Gut geraten.';t+=` ${km<100?'Genau getroffen.':'Etwa '+km.toLocaleString('de-DE')+' km daneben.'}`;
  if(q.mit){const f=200+Math.round(random()*3200/50)*50;if(f<900)q.hp+=2;else if(f<2200)q.hp++;t+=` ${esc(q.mit)}: ${f.toLocaleString('de-DE')} km.`}
  S.gLon=S.lon+((lo-S.lon+540)%360-180);S.gLat=clamp(la,-70,70);say(`<b>${t}</b><br>Grün ist ${esc(n)}.`);
  setTimeout(()=>{if(quiz!==q)return;if(++q.i<3)ask();else{const f=q.done,p=q.p,hp=q.hp;endQuiz();f(p,hp)}},3000);
}
function endQuiz(){if(!quiz)return;quiz=null;if(marks)marks.clear();say('')}

/* ---------- Schleife ---------- */
function loop(t){
  raf=requestAnimationFrame(loop);if(!on||document.hidden)return;const ms=t-last,ruhig=t-active>2500;
  if(A.covered())return void(last=t);
  if(ruhig&&ms<30)return;const q=still();if(q&&!dirty&&t-active>1500)return;last=t;dirty=false;frame(min(.1,ms/1000),q);
}
function frame(dt,q){
  if(fig.wave>0)fig.wave-=dt;if(fig.bub&&performance.now()>fig.bubT)fig.bub='';
  if(mode==='space')stepSpace(dt,q);else if(mode==='city')stepCity(dt,q);else stepRoom(dt,q);
  gastNeu();gastSchritt(q?0:dt);
  if(fig.o){cam.updateMatrixWorld();fig.o.update(q?0:dt,fig.state,cam,mode==='room'&&!!Z.foto)}
  R.render(mode==='space'?S.scene:mode==='city'?C.scene:Z.scene,cam);
  const belegt=mode==='space'?place(S.labels).concat(place(gameL)):place(mode==='city'?C.labels:Z.labels);if(gastL.length)place(gastL,belegt);if(figL.length)place(figL,belegt);
}
export async function open(api){
  A=api;mount();root.hidden=false;on=true;size();if(!S.scene)buildSpace();
  gast.sig=gast.ort='';knopf(gastDaten());R.compile(S.scene,cam);zone='';mode='space';await loadFig();if(!fig.o||!fig.o.object.parent)putFig();
  if(!still()&&!S.opened){S.d=9;S.lon=-40}S.opened=true;gT=min(gT,7);touch();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  if(!seen('start'))say('Dreh die Welt mit dem Finger. Zoom rein in eine Stadt oder raus bis zu den Planeten.',7000);
  else if(fig.o)setTimeout(()=>{if(on&&mode==='space')bubble(A.hello())},1500);
}
export function close(){on=false;cancelAnimationFrame(raf);endQuiz();say('');if(mode==='room')leaveRoomNow();clearLabels(C.labels);mode='space';if(fig.o)putFig();root.hidden=true}
/* Nach Änderungen in der App: Figur und Raum-Schilder auffrischen */
export function refresh(){if(!on)return;loadFig();dirty=true;touch();if(mode==='room'){const d=CITY[C.id].doors[Z.door],sig=JSON.stringify(d.st(A));if(Z.sig&&Z.sig!==sig)raumNeu();Z.sig=sig}else Z.sig=''}
export const go=(c,d)=>{if(mode==='space'){S.foc='earth'}if(mode==='city'&&C.id===c&&d)return enterDoor(d);enterCity(c,d)};
export const goBack=()=>back();
export const places=()=>Object.entries(CITY).map(([k,c])=>({k,n:c.n,t:c.t,doors:Object.entries(c.doors).filter(([d])=>doorOn(k,d)).map(([d,x])=>({d,n:x.n,t:x.t}))}));
export {startQuiz,bubble};
/* nur zum Testen */
export const _t={S,C,Z,fig,gast,frame,get mode(){return mode},get busy(){return busy},stop(){cancelAnimationFrame(raf)},get gList(){return gList},R,get cam(){return cam}};
