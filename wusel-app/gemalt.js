/* Fluselo: gemalte Figuren (Mia, Ben, Robin) in der App.
   Hier liegt alles, was zwischen index.html und der Zeichen-Maschine puppe/puppe.js steht:
   Aussehen zusammenstellen, Standbilder, eine lebendige Bühne, der Editor, das Zuhause, Wesenszüge und die Kamera-Mimik.
   puppe.js und die Bilder werden erst geladen, wenn eine gemalte Figur wirklich gebraucht wird. */
(()=>{
'use strict';
const ORT=(document.currentScript&&document.currentScript.src||'gemalt.js').replace(/[^/]*$/,'');
let H=null,kaputt=false;
const $=(s,r=document)=>r.querySelector(s);
const FIG={f:'mia',m:'ben',x:'robin'},fig=b=>FIG[(b&&b.who)||'x']||'robin';
const isHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const alle3=n=>({mia:n,ben:n,robin:n});

/* ---------- Was gibt es für wen? Teil im Laden -> Schicht je Figur ---------- */
const LAGE={
 top:{tee:alle3('tee'),hoodie:alle3('hoodie'),hemd:alle3('hemd'),pulli:alle3('pulli'),rolli:{mia:'rolli'},kleid:{mia:'kleid'},badeshirt:alle3('badeshirt')},
 over:{bomber:{mia:'bomber',robin:'bomber'},jeansjacke:{mia:'jeansjacke'},mantel:{mia:'mantel',robin:'mantel'},lederjacke:{ben:'lederjacke'},zipper:{ben:'zipper'}},
 bot:{jeans:alle3('jeans'),cargo:alle3('cargo'),jogger:{ben:'jogger'},shorts:{mia:'shorts',ben:'shorts'},rock:{mia:'rock',robin:'rock'},chino:{mia:'chino'},weit:{robin:'weit'},badeshorts:alle3('badeshorts')},
 shoes:{sneaker:{mia:'sneaker',ben:'sneaker',robin:'chucks'},low:{mia:'low',robin:'low'},boots:alle3('boots'),loafer:{mia:'loafer',robin:'loafer'},runner:{mia:'runner',ben:'runner'},sandalen:{mia:'sandalen',ben:'sandalen'}}};
/* Badesachen sind grau gemalt und bekommen von Haus aus Farbe */
const BADE={badeshirt:'#2f7f79',badeshorts:'#e8743b'};
const NOT={top:'tee',bot:'jeans',shoes:'sneaker'};
const SLOTS=[['top','Oberteil'],['over','Drüber'],['bot','Unten'],['shoes','Schuhe']];
/* Damit zieht jede Figur ein. Diese Teile gehören ihr von Anfang an. */
const START={f:{top:'tee',over:'bomber',bot:'cargo',shoes:'sneaker'},m:{top:'hoodie',over:'',bot:'cargo',shoes:'runner'},x:{top:'pulli',over:'',bot:'weit',shoes:'low'}};
const HAAR={mia:[['pony','Hoher Zopf'],['lang','Lang'],['bob','Bob'],['dutt','Dutt'],['buns','Zwei Dutts'],['pixie','Pixie'],['locken','Locken']],
 ben:[['halb','Halb hoch'],['kurz','Kurz'],['offen','Offen'],['locken','Locken']],
 robin:[['kurz','Kurz'],['bob','Bob'],['dutt','Dutt'],['locken','Locken']]};
const MUSTER=[['streifen','Streifen',0],['karo','Karo',0],['punkte','Punkte',0],['laengs','Längsstreifen',25],['block','Blockstreifen',25],['verlauf','Farbverlauf',30],['wellen','Wellen',30],['zickzack','Zickzack',30],['sterne','Sterne',30],['blueten','Blüten',35],['batik','Batik',40],['tarn','Tarnmuster',40],['herz','Herz',25],['blitz','Blitz',25],['mond','Mond',25],['wusel','Fluselo',20]];
const MNAME=Object.fromEntries(MUSTER.map(m=>[m[0],m[1]]));
const BAU=[['groesse','Größe',.88,1.1,'Ganzer Körper'],['kopf','Kopf',.88,1.16],['hals','Hals',.6,1.5],['schultern','Schultern',.88,1.18],['brust','Brustkorb',.88,1.16],['taille','Taille',.84,1.28],['huefte','Hüfte',.86,1.24],
 ['armlang','Armlänge',.86,1.12,'Arme und Hände'],['armdick','Armumfang',.8,1.4],['hand','Hände',.75,1.35],
 ['beinlang','Beinlänge',.8,1.14,'Beine und Füße'],['beindick','Oberschenkel',.86,1.22],['wade','Waden',.86,1.24],['fuss','Füße und Zehen',.78,1.3]];
const FORMEN=[['Wie gemalt',{}],['Zierlich',{groesse:.94,schultern:.94,taille:.92,huefte:.94,armdick:.88,beindick:.92,wade:.92,hand:.92,fuss:.92}],['Sportlich',{schultern:1.1,brust:1.05,taille:.96,armdick:1.2,beindick:1.1,wade:1.12}],
 ['Kräftig',{schultern:1.12,brust:1.12,taille:1.14,huefte:1.1,armdick:1.28,beindick:1.18,wade:1.18,hals:.86}],['Rundlich',{brust:1.1,taille:1.26,huefte:1.2,armdick:1.26,beindick:1.2,wade:1.14}],['Groß',{groesse:1.09,beinlang:1.08,armlang:1.05}],['Klein',{groesse:.9,kopf:1.06,beinlang:.92}]];
const F_HAUT=['#fbe0d0','#f3cba8','#dea680','#c08357','#95603c','#6a4229','#4b2f20'];
const F_HAAR=['#1e1a22','#4a2f22','#7a4a2c','#b5763a','#e2be74','#f0e3c2','#b5402c','#e06a2b','#e77fae','#8b6ce0','#4aa3d8','#4fb08a','#c9c9d6'];
const F_AUGE=['#4a2f1e','#8a5a2c','#2f6fb3','#3e8e5e','#7a8a3c','#6c6c78','#7c5cf0','#c2503f'];
const F_LIPPE=['#d9727f','#c2303f','#7a2e46','#e8967a','#b5588f'];
const F_STOFF=['#f4f2ee','#1f2027','#8b8f9c','#c23b3b','#e8743b','#f0b73e','#5f9e6e','#2f7f79','#3c6fd1','#27365c','#7b5bd0','#e08bb0','#8a5a3a','#d9c7a5'];
/* Farbklänge fürs selbst Umziehen und Überraschen: Oberteil, Drüber, Unten, Schuhe ('' = wie gemalt) */
const KLANG=[['','','',''],['#f3efe6','#2f3b52','#4a5a78',''],['#c9573f','#3a2f36','#e7dfd0',''],['#8fa98b','#5b4a3c','#3c3f46','#f4f2ee'],['#2e3a59','#b08a5a','#cfc7b8',''],['#d9a5b3','#4b4458','#5c6b8a','#f4f2ee'],['#e5b94e','#39424e','#2e2f38',''],['#6f5aa8','#23242c','#8b8fa3','#f4f2ee'],['#2f7f79','#d9c7a5','#23242c',''],['#f4f2ee','#5f9e6e','#27365c','#8a5a3a']];

/* ---------- Daten des Buddys säubern ---------- */
const zahl=(v,a,z,d)=>typeof v==='number'&&isFinite(v)?Math.round(Math.max(a,Math.min(z,v))*100)/100:d;
const farbe=v=>isHex(v)?v.toLowerCase():'';
function stoff(s){const o={};SLOTS.forEach(([k])=>{const q=s&&typeof s[k]==='object'&&s[k]||{};o[k]={f:farbe(q.f),f2:farbe(q.f2),m:MNAME[q.m]&&k!=='shoes'?q.m:''}});return o}
const kleid=(w,F)=>{const o={};SLOTS.forEach(([s])=>{const v=(w||{})[s];o[s]=typeof v==='string'&&LAGE[s][v]&&LAGE[s][v][F]?v:v===''&&(s==='over'||s==='shoes')?'':s==='over'?'':NOT[s]});return o};
function cleanMal(m,who){
  const F=FIG[who]||'robin';m=m&&typeof m==='object'?m:{};const h=m.haar&&typeof m.haar==='object'?m.haar:{},k=m.koerper&&typeof m.koerper==='object'?m.koerper:{},koerper={};
  BAU.forEach(([n,,a,z])=>{const v=zahl(k[n],a,z,1);if(v!==1)koerper[n]=v});
  return {haut:farbe(m.haut),haar:{t:HAAR[F].some(x=>x[0]===h.t)?h.t:HAAR[F][0][0],f:farbe(h.f),f2:farbe(h.f2)},auge:farbe(m.auge),lippe:farbe(m.lippe),gr:zahl(m.gr,.86,1.14,1),spr:m.spr?1:0,koerper,st:stoff(m.st),
    fits:(Array.isArray(m.fits)?m.fits:[]).filter(x=>x&&typeof x==='object').slice(0,6).map(x=>({wear:kleid(x.wear,F),st:stoff(x.st)}))};
}
const leer=who=>cleanMal({},who);

/* ---------- Von selbst umziehen ---------- */
const WECHSEL=[['aus','Nie'],['ab','Ab und zu'],['tag','Jeden Tag']];
const tagNr=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const epoche=b=>b.wechsel==='aus'?'':b.wechsel==='tag'?'t'+tagNr():'a'+Math.floor(tagNr()/3);
const streu=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const wuerfel=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
const da=(b,s)=>Object.keys(LAGE[s]).filter(id=>LAGE[s][id][fig(b)]&&!/^bade/.test(id)&&H.owns(b,id));
function kombi(b,R){
  const pick=a=>a[Math.floor(R()*a.length)],w={},k=pick(KLANG),st={},ueber=da(b,'over'),mu=MUSTER.filter(m=>H.owns(b,'m_'+m[0]));
  ['top','bot','shoes'].forEach(s=>w[s]=pick(da(b,s))||NOT[s]);w.over=ueber.length&&R()<.5?pick(ueber):'';
  SLOTS.forEach(([s],i)=>st[s]={f:R()<.75?k[i]:'',f2:'',m:''});
  if(R()<.25&&mu.length){st.top.m=pick(mu)[0];st.top.f2=pick(F_STOFF)}
  return {wear:w,st:stoff(st)};
}
/* Das Outfit, das sie sich gerade selbst ausgesucht hat, oder null. Rein rechnerisch, damit nichts Gespeichertes überschrieben wird. */
function auto(b){
  if(!b||!H||!b.wAb||b.wechsel==='aus')return null;const e=epoche(b);if(e===b.wAb)return null;
  const R=wuerfel(streu(e+b.who)),fits=(b.mal&&b.mal.fits)||[];
  if(fits.length&&R()<.5)return fits[Math.floor(R()*fits.length)];
  return kombi(b,R);
}
const tragen=b=>{const A=auto(b);return A?{wear:kleid(A.wear,fig(b)),st:A.st}:{wear:kleid(b.wear,fig(b)),st:stoff((b.mal||{}).st)}};
/* Macht das gerade Getragene zum festen Outfit (Buddy-Objekt wird verändert) */
function festhalten(b){const t=tragen(b);b.wear=Object.assign({},b.wear,t.wear);b.mal=Object.assign(leer(b.who),b.mal,{st:t.st});b.wAb=epoche(b)||'x';return b}

/* ---------- Aussehen für die Zeichen-Maschine ---------- */
function aussehen(b){
  const F=fig(b),m=b.mal?cleanMal(b.mal,b.who):leer(b.who),t=b.anprobe?{wear:kleid(b.wear,F),st:stoff(m.st)}:tragen(b);
  const teil=s=>{const id=t.wear[s],q=t.st[s];return {t:id&&LAGE[s][id][F]||'',...q,f:q.f||BADE[id]||''}},oben=teil('top'),unten=teil('bot');
  if(oben.t==='kleid'&&!['rock','shorts','badeshorts'].includes(unten.t))unten.t='';
  return {haut:m.haut,basis:'',haar:m.haar,gesicht:{auge:m.auge,lippe:m.lippe,gr:m.gr,sprossen:m.spr},oben,jacke:teil('over'),unten,schuhe:teil('shoes'),koerper:m.koerper};
}

/* ---------- Laden der Maschine ---------- */
let maschine=null;
const lade=()=>maschine||(maschine=window.wuselPuppe?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=ORT+'puppe/puppe.js';s.onload=ok;s.onerror=()=>{maschine=null;s.remove();no()};document.head.append(s)}));
/* Ohne WebGL oder ohne Netz beim ersten Mal: die gezeichnete Figur übernimmt */
function aus(){if(kaputt)return;kaputt=true;if(H)H.neu();setTimeout(()=>{if(navigator.onLine!==false)kaputt=false},6e4)}

/* ---------- Standbilder (Kopf im Kreis, ganze Figur) ---------- */
const bilder=new Map(),offen=new Map(),LS='wusel.mal.bild.';let foto=null,laeuft=false,fotoZeit=0;
const schl=(b,art)=>art+streu(JSON.stringify([fig(b),aussehen(b)])).toString(36);
function bild(b,art){
  const k=schl(b,art);let u=bilder.get(k);
  if(!u&&art==='k')try{u=localStorage.getItem(LS+k)||'';if(u)bilder.set(k,u)}catch{}
  if(!u&&!offen.has(k)&&!kaputt){offen.set(k,{wer:fig(b),L:aussehen(b),art});if(!laeuft){laeuft=true;setTimeout(knipsen,30)}}
  return {k,u:u||''};
}
const img=(b,art,a)=>{const {k,u}=bild(b,art);return `<image data-gm="${k}"${u?` href="${u}"`:''} ${a}/>`};
async function knipsen(){
  try{
    await lade();
    while(offen.size){
      const [k,j]=offen.entries().next().value;
      if(!foto||foto.wer!==j.wer){if(foto)foto.api.weg();foto=null;const cv=document.createElement('canvas'),api=await window.wuselPuppe(cv,j.wer,j.L);if(!api)throw 0;foto={wer:j.wer,cv,api}}else await foto.api.look(j.L);
      const a=foto.api,kopf=j.art==='k',w=kopf?560:480,h=kopf?960:824;a.calm(true);a.size(w,h,(kopf?.62:.5),0);a.wach();for(let i=0;i<3;i++)a.step(.02);a.draw();
      let url;
      if(kopf){const c=document.createElement('canvas'),q=330*a.mass*(a.M.kinn-a.M.scheitel)/230;c.width=c.height=192;c.getContext('2d').drawImage(foto.cv,a.kopfOrt[0]-q/2,a.kopfOrt[1]-q*.5,q,q,0,0,192,192);url=c.toDataURL('image/webp',.86)}
      else url=foto.cv.toDataURL('image/webp',.86);
      offen.delete(k);bilder.set(k,url);if(bilder.size>40)bilder.delete(bilder.keys().next().value);
      if(kopf)try{const alt=JSON.parse(localStorage.getItem(LS+'liste')||'[]');alt.push(k);while(alt.length>4)localStorage.removeItem(LS+alt.shift());localStorage.setItem(LS+k,url);localStorage.setItem(LS+'liste',JSON.stringify(alt))}catch{}
      document.querySelectorAll(`[data-gm="${k}"]`).forEach(e=>e.setAttribute('href',url));
      await new Promise(r=>setTimeout(r,0));
    }
  }catch{offen.clear();if(foto){try{foto.api.weg()}catch{}foto=null}laeuft=false;aus();return}
  laeuft=false;clearTimeout(fotoZeit);fotoZeit=setTimeout(()=>{if(foto&&!laeuft){foto.api.weg();foto=null}},15e3);
}

/* ---------- Eine lebendige Bühne. Es gibt immer nur eine, sie zieht dorthin um, wo sie gebraucht wird. ---------- */
let B=null,ruf=0;
const ruhig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('v-still');
/* o: hoehe (CSS-Pixel der Figur), fuss (Abstand Boden zum unteren Rand), sag(text) für Reaktionen, takt(api,dt) je Bild, still (keine eigenen Einfälle) */
async function buehne(host,b,o){
  const nr=++ruf,wer=fig(b),L=aussehen(b);
  try{await lade()}catch{aus();return null}
  if(nr!==ruf||!host.isConnected)return null;
  if(B&&B.wer!==wer){B.api.weg();B.cv.remove();B=null}
  if(!B){
    const cv=document.createElement('canvas');cv.className='gm-cv';let api=null;
    try{api=await window.wuselPuppe(cv,wer,L)}catch{}
    if(!api){aus();return null}
    if(nr!==ruf||!host.isConnected){api.weg();return null}
    B={wer,cv,api,sig:'',neu:0};finger(cv);
  }
  const S=B;clearTimeout(S.zeit);S.host=host;S.o=o||{};S.b=b;host.replaceChildren(S.cv);S.cv.style.pointerEvents=S.o.still?'none':'';
  S.api.haltung('');S.api.gang(null);S.api.act('');S.api.nah(false);S.api.mimik(null);S.api.calm(ruhig());S.idee=4+Math.random()*4;
  S.sig=JSON.stringify(L);await S.api.look(L);if(nr!==ruf)return null;
  mass();if(!S.an){S.an=true;S.last=0;requestAnimationFrame(lauf)}
  return S.api;
}
function mass(){const S=B;if(!S||!S.host)return;const w=S.host.clientWidth,h=S.host.clientHeight,d=Math.min(2,devicePixelRatio||1),k=[w,h,d,S.o.hoehe,S.o.fuss].join();if(!w||!h||k===S.mk)return;S.mk=k;S.d=d;const base=Math.min((S.o.hoehe||h*.86)*d/1500,(h-(S.o.fuss||0)-8)*d/(S.api.hoehe()+40));S.api.size(Math.round(w*d),Math.round(h*d),base,(S.o.fuss||0)*d-40*base)}
function lauf(t){
  const S=B;if(!S)return;
  if(!S.cv.isConnected){S.an=false;S.mk='';clearTimeout(S.zeit);S.zeit=setTimeout(()=>{if(B===S&&!S.an){S.api.weg();B=null}},2e4);return}
  requestAnimationFrame(lauf);if(document.hidden||S.last&&t-S.last<30)return;
  const dt=Math.min(.06,(t-(S.last||t))/1000);S.last=t;mass();
  if(!S.o.still){S.idee-=dt;if(S.idee<0&&!S.api.acting&&!S.api.haltungIst&&!ruhig()){S.idee=einfall(S)}}
  S.api.step(dt);S.api.draw();if(S.o.takt)S.o.takt(S.api,dt);
}
/* Kleine Einfälle zwischendurch, je nach Wesen */
function einfall(S){const z=(S.b.zug||{}),r=Math.random(),e=(z.ruhe||0)/2,f=(z.brav||0)/2;
  if(r<.3+f*.15)S.api.wink();else if(r<.55){S.api.blick(Math.random()*1.6-.8,Math.random()*.8-.4);setTimeout(()=>S.api.blick(0,0),1400)}else if(r<.75+e*.1)S.api.schubs(Math.random()<.5?1.6:-1.6);else if(r<.86+e*.1&&e>=0)S.api.act('hopp');
  return 5+Math.random()*7-e*3}
/* neues Aussehen auf der laufenden Bühne, gesammelt damit Regler flüssig bleiben */
function umziehen(b){const S=B;if(!S)return;S.b=b;const L=aussehen(b),{koerper,...r}=L,sig=JSON.stringify(r);S.api.body(koerper);S.mk='';if(sig===S.rs)return;S.rs=sig;clearTimeout(S.neu);S.neu=setTimeout(()=>S.api.look(L).catch(()=>{}),40)}

/* Reagiert auf den Finger: schaut hin, und jede Stelle antwortet anders */
const FASS={kopf:['streicheln',['Mmh, das tut gut.','Hey, meine Frisur!','Noch ein bisschen.']],hand:['high5',['Schlag ein!','High five!','Boom.']],zopf:['',['Nicht ziehen!','Huiii.']],bauch:['kichern',['Hihi, das kitzelt!','Hey! Hahaha.','Na warte.']],bein:['hopp',['Hopp!','Wach bin ich.']],fuss:['kichern',['Nicht die Füße!','Kitzelt, kitzelt!']]};
function fass(api,z,b){const f=FASS[z];if(!f)return '';if(z==='zopf')api.schubs(2.6);if(f[0])api.act(f[0]);api.talk(1.2);return f[1][Math.floor(Math.random()*f[1].length)]}
function finger(cv){
  let x0=0,y0=0,t0=0,lx=0;const pos=e=>{const r=cv.getBoundingClientRect(),d=B?B.d:1;return [(e.clientX-r.left)*d,(e.clientY-r.top)*d]};
  cv.addEventListener('pointerdown',e=>{[x0,y0]=pos(e);lx=x0;t0=Date.now()});
  cv.addEventListener('pointermove',e=>{const S=B;if(!S||S.o.still||!S.api.kopfOrt)return;const [x,y]=pos(e),k=S.api.kopfOrt;S.api.blick((x-k[0])/(160*S.d),(y-k[1])/(160*S.d));if(Math.abs(x-lx)>8&&['zopf','kopf'].includes(S.api.treffer(x,y))){S.api.schubs((x-lx)/14)}lx=x});
  cv.addEventListener('pointerleave',()=>{if(B)B.api.blick(0,0)});
  cv.addEventListener('pointerup',e=>{const S=B;if(!S||S.o.still||Date.now()-t0>600)return;const [x,y]=pos(e);if(Math.hypot(x-x0,y-y0)>14*S.d)return;if(S.o.tipp&&S.o.tipp(e)===false)return;const z=S.api.treffer(x,y);if(!z){if(S.o.leer)S.o.leer(e);return}const t=fass(S.api,z,S.b);if(t&&S.o.sag)S.o.sag(t)});
}

/* ---------- Wesen: stärkere, einstellbare Charakterzüge (gilt für jeden Zeichenstil) ---------- */
const ZUEGE=[['ernst','Ernst','Albern'],['sanft','Behutsam','Direkt'],['ruhe','Ruhig','Energiegeladen'],['brav','Brav','Frech'],['real','Realistisch','Verträumt'],['wort','Wortkarg','Redselig']];
const STAERKE=[['0','Dezent'],['1','Deutlich'],['2','Voll aufgedreht']];
const MACKEN={musik:['Musikmensch','vergleicht vieles mit Songs, Bands und Rhythmus',['Heute klingt nach Refrain. Den mag ich am liebsten.']],fakten:['Fun Facts','streut winzige, wahre Alltagsfakten ein',['Wusstest du? Seeotter halten beim Schlafen Händchen.']],snack:['Snackdenker','denkt ständig an Essen und baut Snacks in Vergleiche ein',['Ich bin nur hier, weil es nach Snack aussah.']],drama:['Theaterreif','kommentiert Kleinigkeiten herrlich dramatisch, wie auf einer Bühne',['Vorhang auf! Ich betrete die Szene. Und winke.']],
 sport:['Sportkommentar','kommentiert kleine Schritte wie ein Sportreporter',['Und da kommt Bewegung ins Bild, was für ein Einlauf!']],all:['Weltraumfan','liebt Planeten, Raketen und Sterne und nutzt sie als Bilder',['Kurzer Vorbeiflug. Umlaufbahn stabil.']],
 detektiv:['Spürnase','geht Hürden an wie ein Detektiv einen Fall',['Ich ermittle. Verdächtig ruhig hier.']],sprich:['Schiefe Sprichwörter','erfindet lustige, leicht verdrehte Sprichwörter',['Wie man so sagt: Der frühe Vogel braucht auch erst Kaffee.']],pflanzen:['Pflanzenmensch','redet gern über Pflanzen und vergleicht Fortschritt mit Wachsen',['Ich hab gerade einer Pflanze Hallo gesagt. Jetzt dir.']],nacht:['Nachteule','ist abends besonders wach und morgens charmant verschlafen',['Eigentlich bin ich ja erst abends so richtig da.']],listen:['Listenfan','fasst gern in genau drei kurzen Punkten zusammen',['Drei Dinge: hallo, trinken, atmen.']],tier:['Tierfan','vergleicht Situationen liebevoll mit Tieren',['Ich gehe heute im Tempo einer sehr zufriedenen Schildkröte.']]};
const cleanZug=z=>{const o={};ZUEGE.forEach(([k])=>{const v=z&&Math.round(+z[k])||0;if(v)o[k]=Math.max(-2,Math.min(2,v))});return o};
const cleanMacken=m=>Array.isArray(m)?[...new Set(m.filter(x=>MACKEN[x]))].slice(0,3):[];
function wesenTxt(b){
  const z=cleanZug(b.zug),m=cleanMacken(b.macken),s=[0,1,2].includes(b.staerke)?b.staerke:1,a=ZUEGE.filter(([k])=>z[k]).map(([k,l,r])=>(Math.abs(z[k])===2?'sehr ':'eher ')+(z[k]<0?l:r).toLowerCase());
  if(!a.length&&!m.length&&s===1)return '';
  return `${a.length?` Deine Wesenszüge: ${a.join(', ')}.`:''}${m.length?` Deine Eigenarten: ${m.map(x=>MACKEN[x][1]).join('; ')}.`:''} ${['Zeig deinen Charakter nur dezent, zwischen den Zeilen.','Dein Charakter ist in jeder Antwort klar zu spüren: Wortwahl, Satzbau und Humor passen dazu. Klinge nie wie ein neutraler Assistent.','Dreh deinen Charakter voll auf: unverwechselbare Stimme, eigene Lieblingswörter, klare Haltung, Eigenarten in fast jeder Antwort. Klinge nie wie ein neutraler Assistent.'][s]} Die Hilfe bleibt trotzdem kurz und verständlich. Dein Charakter macht nie Druck oder Schuldgefühle, macht sich nie über ADHS lustig, und bei Not oder Krise legst du ihn sofort ab.`;
}
/* Ein Satz fürs Vorbeikommen, passend zu den Eigenarten */
function spruch(b){const m=cleanMacken(b&&b.macken);if(!m.length||Math.random()>[.2,.4,.65][b.staerke??1])return '';const a=MACKEN[m[Math.floor(Math.random()*m.length)]][2];return a[Math.floor(Math.random()*a.length)]}
function wesenHtml(f){
  const z=f.zug||{};
  return `<span class="lbl">Wesenszüge</span>${ZUEGE.map(([k,l,r])=>`<label class="gm-zug"><span>${l}</span><input type="range" min="-2" max="2" step="1" value="${z[k]||0}" data-gk="zug.${k}" aria-label="${l} bis ${r}"><span>${r}</span></label>`).join('')}
   <span class="lbl">Eigenarten (bis zu drei)</span><div class="chips">${Object.entries(MACKEN).map(([k,m])=>`<button type="button" class="chip" data-gm-act="macke" data-v="${k}" aria-pressed="${(f.macken||[]).includes(k)}" title="${H.esc(m[1])}">${m[0]}</button>`).join('')}</div>
   <span class="lbl">Wie stark kommt das durch?</span><div class="chips">${STAERKE.map(([v,l])=>`<button type="button" class="chip" data-gm-act="staerke" data-v="${v}" aria-pressed="${String(f.staerke??1)===v}">${l}</button>`).join('')}</div>`;
}

/* ---------- Editor ---------- */
let E=null; // {f, tab, slot, hist, letzt}
const TABS=[['haar','Haare'],['gesicht','Gesicht'],['koerper','Körper'],['top','Oberteil'],['over','Drüber'],['bot','Unten'],['shoes','Schuhe'],['outfit','Outfits'],['wesen','Charakter'],['verhalten','Verhalten']];
const farben=(k,pal,wert,lab,orig)=>`<div class="chips gm-farben">${orig===false?'':`<button type="button" class="sw gm-orig" data-gm-act="farbe" data-k="${k}" data-v="" aria-pressed="${!wert}" aria-label="${lab}: wie gemalt" title="Wie gemalt"></button>`}${pal.map(c=>`<button type="button" class="sw" data-gm-act="farbe" data-k="${k}" data-v="${c}" aria-label="${lab} ${c}" aria-pressed="${wert===c}" style="background:${c}"></button>`).join('')}<label class="sw cust" title="Eigene Farbe"><input type="color" data-gk="${k}" value="${wert||'#888888'}" aria-label="${lab}: eigene Farbe"></label></div>`;
const regler=(k,l,a,z,v)=>`<label class="gm-r"><span>${l}</span><input type="range" min="${a}" max="${z}" step=".01" value="${v}" data-gk="${k}"></label>`;
const bildchen=(F,n)=>`<img src="${ORT}puppe/${F}/${n}.webp" alt="" loading="lazy" decoding="async">`;
function panel(t){
  const f=E.f,m=f.mal,F=fig(f);
  if(t==='haar')return `<span class="lbl">Frisur</span><div class="gm-karten">${HAAR[F].map(([k,n])=>`<button type="button" class="gm-k" data-gm-act="haar" data-v="${k}" aria-pressed="${m.haar.t===k}">${bildchen(F,k+'_v')}<b>${n}</b></button>`).join('')}</div><span class="lbl">Haarfarbe</span>${farben('haar.f',F_HAAR,m.haar.f,'Haarfarbe')}<span class="lbl">Spitzen</span>${farben('haar.f2',F_HAAR,m.haar.f2,'Spitzen')}`;
  if(t==='gesicht')return `<span class="lbl">Hautton</span>${farben('haut',F_HAUT,m.haut,'Hautton')}<span class="lbl">Augenfarbe</span>${farben('auge',F_AUGE,m.auge,'Augenfarbe')}${regler('gr','Augengröße',.86,1.14,m.gr)}<span class="lbl">Lippen</span>${farben('lippe',F_LIPPE,m.lippe,'Lippen')}<span class="lbl">Sommersprossen</span><div class="chips">${[[0,'Ohne'],[1,'Mit']].map(([v,l])=>`<button type="button" class="chip" data-gm-act="spr" data-v="${v}" aria-pressed="${m.spr===v}">${l}</button>`).join('')}</div>`;
  if(t==='koerper')return `<span class="lbl">Schnell wählen</span><div class="chips">${FORMEN.map(([n],i)=>`<button type="button" class="chip" data-gm-act="form" data-v="${i}">${n}</button>`).join('')}</div>${BAU.map(([k,l,a,z,g])=>(g?`<span class="lbl">${g}</span>`:'')+regler('koerper.'+k,l,a,z,m.koerper[k]||1)).join('')}`;
  if(LAGE[t]){
    const s=t,id=f.wear[s],q=m.st[s],frei=H.frei(),mus=s!=='shoes';
    const karten=(s==='over'||s==='shoes'?[['',s==='over'?'Nichts':'Barfuß']]:[]).concat(Object.keys(LAGE[s]).filter(i=>LAGE[s][i][F]).map(i=>[i,H.item(i).n]));
    return `<div class="gm-karten">${karten.map(([i,n])=>{const mein=!i||H.owns(f,i);return `<button type="button" class="gm-k" data-gm-act="teil" data-s="${s}" data-v="${i}" aria-pressed="${id===i}">${i?bildchen(F,LAGE[s][i][F]):'<i class="gm-nix"></i>'}<b>${H.esc(n)}</b>${mein?'':`<small>${H.item(i).p} P.</small>`}</button>`}).join('')}</div>
     ${!id?'':`<span class="lbl">Farbe</span>${farben(`st.${s}.f`,F_STOFF,q.f,'Farbe')}${mus?`<span class="lbl">Muster</span><div class="gm-karten klein"><button type="button" class="gm-k" data-gm-act="muster" data-s="${s}" data-v="" aria-pressed="${!q.m}"><i class="gm-nix"></i><b>Uni</b></button>${MUSTER.map(([k,n,p])=>`<button type="button" class="gm-k" data-gm-act="muster" data-s="${s}" data-v="${k}" aria-pressed="${q.m===k}"><img data-mu="${k}" alt=""><b>${n}</b>${H.owns(f,'m_'+k)||frei?'':`<small>${p} P.</small>`}</button>`).join('')}</div>`:''}
     <span class="lbl">${q.m?'Farbe vom Muster':'Akzente (Streifen, Sohle, Bündchen)'}</span>${farben(`st.${s}.f2`,F_STOFF,q.f2,'Zweite Farbe')}`}`;
  }
  if(t==='outfit')return `<span class="lbl">Zieht sich von selbst um</span><div class="chips">${WECHSEL.map(([v,l])=>`<button type="button" class="chip" data-gm-act="wechsel" data-v="${v}" aria-pressed="${(f.wechsel||'ab')===v}">${l}</button>`).join('')}</div><p class="gm-klein">Nimmt nur Sachen, die schon im Schrank sind. Badesachen bleiben im Schrank, bis du sie auswählst.</p>
     <span class="lbl">Lieblings-Outfits</span><div class="chips">${m.fits.map((x,i)=>`<button type="button" class="chip" data-gm-act="fit" data-v="${i}">Outfit ${i+1}</button>`).join('')}${m.fits.length<6?'<button type="button" class="chip" data-gm-act="fitneu">＋ Aktuelles merken</button>':''}${m.fits.length?'<button type="button" class="chip" data-gm-act="fitweg">Letztes löschen</button>':''}</div>
     <div class="row" style="margin-top:14px"><button type="button" class="btn sm" data-gm-act="kombi">Stell mir was zusammen</button></div>`;
  return '';
}
/* fremd: {wesen, verhalten} kommt fertig aus index.html (Name, Charakter, Flirt, Stimme …) */
function editorHtml(f,fremd,o){
  o=o||{};E={f,tab:o.tab||(E&&E.tab)||'haar',hist:[],letzt:''};f.anprobe=true;f.mal=cleanMal(f.mal,f.who);
  return `<div class="gm-oben"><div class="gm-b" id="gm-b" aria-hidden="true"></div><div class="gm-blase" id="gm-blase" aria-live="polite" hidden></div>
    <div class="gm-werk"><button type="button" class="btn sm" data-gm-act="wuerfel">Überrasch mich</button><button type="button" class="btn sm" data-gm-act="zurueck" id="gm-z" aria-disabled="true">Rückgängig</button><button type="button" class="btn sm" data-gm-act="tanz">Beweg dich</button></div>
    <div class="gm-kauf" id="gm-kauf" hidden></div>
    <div class="gm-tabs" role="tablist">${TABS.map(([k,l])=>`<button type="button" role="tab" data-gm-act="tab" data-v="${k}" aria-selected="${E.tab===k}">${l}</button>`).join('')}</div></div>
   ${TABS.map(([k])=>`<div class="gm-p" data-p="${k}"${E.tab===k?'':' hidden'}>${k==='wesen'||k==='verhalten'?fremd[k]:panel(k)}</div>`).join('')}`;
}
function editorAn(){
  const h=$('#gm-b');if(!h||!E)return;
  const an=$('#layer .gm-tabs [aria-selected=true]');if(an){const l=an.parentNode;l.scrollLeft=an.offsetLeft-l.offsetLeft-(l.clientWidth-an.offsetWidth)/2} // sonst ist der offene Reiter rechts aus dem Bild
  buehne(h,E.f,{hoehe:h.clientHeight*.88,fuss:h.clientHeight*.035,sag:t=>blase(t)}).then(a=>{if(a&&h.isConnected){a.nah(nah());a.act('winken');B.rs='';musterBilder()}});kauf();
}
const nah=()=>E&&['haar','gesicht'].includes(E.tab);
let blT=0;function blase(t){const e=$('#gm-blase');if(!e)return;e.textContent=t;e.hidden=false;clearTimeout(blT);blT=setTimeout(()=>{e.hidden=true},2600)}
function musterBilder(){if(!B||!E)return;const s=E.tab,q=E.f.mal.st[s];if(!q)return;document.querySelectorAll('#layer [data-mu]').forEach(i=>{if(i.offsetParent)i.src=B.api.probe(i.dataset.mu,q.f,q.f2)})}
function merken(k){const jetzt=Date.now();if(E.letzt===k&&jetzt-E.lz<1200){E.lz=jetzt;return}E.letzt=k;E.lz=jetzt;E.hist.push(JSON.stringify([E.f.mal,E.f.wear]));if(E.hist.length>40)E.hist.shift();const z=$('#gm-z');if(z)z.removeAttribute('aria-disabled')}
function neu(alles){const p=t=>$(`#layer [data-p="${t}"]`);TABS.forEach(([t])=>{if(t==='wesen'||t==='verhalten'||!alles&&t!==E.tab)return;const e=p(t);if(!e)return;const r=[...e.querySelectorAll('.gm-karten')].map(x=>x.scrollLeft);e.innerHTML=panel(t);e.querySelectorAll('.gm-karten').forEach((x,i)=>x.scrollLeft=r[i]||0)});musterBilder();umziehen(E.f);kauf();H.beruehrt()}
/* Anprobe: was noch nicht gehört, steht hier mit Preis */
const fehlt=f=>{const o=[];SLOTS.forEach(([s])=>{const id=f.wear[s],m=f.mal.st[s].m;if(id&&!H.owns(f,id))o.push(id);if(m&&id&&!H.owns(f,'m_'+m)&&!o.includes('m_'+m))o.push('m_'+m)});return o};
function kauf(){const e=$('#gm-kauf');if(!e||!E)return;const o=fehlt(E.f);e.hidden=!o.length;if(!o.length)return;const p=o.reduce((a,i)=>a+H.item(i).p,0);e.innerHTML=`<span><b>Anprobe:</b> ${o.map(i=>H.esc(H.item(i).n)).join(', ')}</span><button type="button" class="btn sm pri" data-gm-act="kaufen"${H.bal()<p?' aria-disabled="true"':''}>Für ${p} Punkte holen</button>`}
const setz=(o,pfad,v)=>{const a=pfad.split('.'),l=a.pop();a.reduce((x,k)=>x[k]=x[k]||{},o)[l]=v};
function klick(el){
  const a=el.dataset.gmAct,v=el.dataset.v;if(raumKlick(a,el))return;if(kameraKlick(a))return;
  if(a==='macke'||a==='staerke'){const f=H.form();if(!f)return;if(a==='macke'){const l=f.macken||[];f.macken=l.includes(v)?l.filter(x=>x!==v):l.concat(v).slice(-3);document.querySelectorAll('#layer [data-gm-act=macke]').forEach(x=>x.setAttribute('aria-pressed',String(f.macken.includes(x.dataset.v))))}else{f.staerke=+v;document.querySelectorAll('#layer [data-gm-act=staerke]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.v===v)))}return}
  if(!E||E.f!==H.form())return;const f=E.f,m=f.mal;
  if(a==='tab'){E.tab=v;document.querySelectorAll('#layer [data-gm-act=tab]').forEach(x=>x.setAttribute('aria-selected',String(x===el)));document.querySelectorAll('#layer .gm-p').forEach(x=>x.hidden=x.dataset.p!==v);el.scrollIntoView({block:'nearest',inline:'center',behavior:ruhig()?'auto':'smooth'});const s=$('#layer .sheet');if(s)s.scrollTop=Math.min(s.scrollTop,($('.gm-oben')||{}).offsetTop||0);if(!['wesen','verhalten'].includes(v))neu();if(B)B.api.nah(nah());return}
  if(a==='tanz'){if(B){B.api.nah(false);const l=['tanzen','jubeln','laufen','winken'];B.api.act(l[E.tz=((E.tz??-1)+1)%l.length])}return}
  if(a==='zurueck'){const h=E.hist.pop();if(!h)return;[f.mal,f.wear]=JSON.parse(h);E.letzt='';if(!E.hist.length)el.setAttribute('aria-disabled','true');neu(true);return}
  if(a==='kaufen'){const o=fehlt(f);if(H.kaufen(o)){neu(true);if(B)B.api.act('jubeln');blase('Danke! Steht mir, oder?')}return}
  if(a==='wechsel'){f.wechsel=v;neu();return}
  if(a==='fitneu'){if(fehlt(f).length){H.toast('Da ist noch etwas aus der Anprobe dabei. Hol es dir erst, dann kannst du das Outfit merken.');return}m.fits.push(JSON.parse(JSON.stringify({wear:kleid(f.wear,fig(f)),st:m.st})));neu();return}
  if(a==='fitweg'){m.fits.pop();neu();return}
  merken(a+(el.dataset.k||el.dataset.s||''));
  if(a==='farbe')setz(m,el.dataset.k,v);
  else if(a==='haar'){m.haar.t=v;if(B)B.api.schubs(2)}
  else if(a==='spr')m.spr=+v;
  else if(a==='form'){m.koerper={...FORMEN[+v][1]}}
  else if(a==='teil'){f.wear={...f.wear,[el.dataset.s]:v};if(B&&!ruhig())B.api.act('hopp')}
  else if(a==='muster')m.st[el.dataset.s].m=v;
  else if(a==='fit'){const x=m.fits[+v];if(x){f.wear={...f.wear,...x.wear};m.st=stoff(x.st)}}
  else if(a==='kombi'||a==='wuerfel'){const k=kombi(f,Math.random);f.wear={...f.wear,...k.wear};m.st=k.st;
    if(a==='wuerfel'){const p=l=>l[Math.floor(Math.random()*l.length)],R=Math.random;m.haar={t:p(HAAR[fig(f)])[0],f:R()<.3?'':p(F_HAAR),f2:R()<.25?p(F_HAAR):''};m.auge=R()<.4?'':p(F_AUGE);m.haut=R()<.4?'':p(F_HAUT);m.spr=R()<.3?1:0;const q=p(FORMEN)[1];m.koerper={};BAU.forEach(([n,,lo,hi])=>{m.koerper[n]=zahl((q[n]||1)+(R()-.5)*(hi-lo)*.25,lo,hi,1)})}
    if(B&&!ruhig())B.api.act('jubeln')}
  else return;
  f.mal=cleanMal(m,f.who);neu(a==='wuerfel'||a==='fit'||a==='kombi');
}
function eingabe(el){
  const k=el.dataset.gk,v=el.type==='range'?+el.value:el.value,f=H.form();if(!f)return;
  if(k.startsWith('zug.')){f.zug=cleanZug({...f.zug,[k.slice(4)]:v});return}
  if(!E||E.f!==f)return;merken(k);setz(f.mal,k,v);umziehen(f);H.beruehrt();if(el.type==='color'){el.closest('.gm-farben').querySelectorAll('[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed','false'));clearTimeout(E.mt);E.mt=setTimeout(musterBilder,120)}
}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-gm-act]');if(!el||!H)return;if(el.getAttribute('aria-disabled')==='true'&&el.dataset.gmAct!=='kaufen')return;klick(el)});
document.addEventListener('input',e=>{if(H&&e.target.dataset&&e.target.dataset.gk)eingabe(e.target)});
/* Zum Speichern: Anprobiertes, das noch im Laden hängt, geht zurück */
function fertig(f,alt){
  const weg=fehlt(f),a=alt&&alt.wear?{wear:kleid(alt.wear,fig(f)),st:stoff((alt.mal||{}).st)}:{wear:START[f.who],st:stoff()};
  SLOTS.forEach(([s])=>{const id=f.wear[s];if(id&&!H.owns(f,id)){const z=a.wear[s];f.wear[s]=z&&!H.owns(f,z)?(s==='over'?'':NOT[s]):z}const m=f.mal.st[s].m;if(m&&!H.owns(f,'m_'+m))f.mal.st[s].m=''});
  f.wAb=epoche(f)||'x';delete f.anprobe;return weg.length;
}
/* ---------- Zuhause: sie wohnt wirklich darin und benutzt, was du gekauft hast ---------- */
/* Je Platz im Zimmer: Haltung oder Bewegung, Ort (x, Boden y im 360×220-Zimmer), Ding in der Hand, Sätze */
const TUN={
 bed:{n:'Schlafen',h:'schlafen',x:70,s:['Nur fünf Minuten. Wirklich.','Pause ist auch was wert.','Gute Nacht. Oder guten Mittag.']},
 seat:{n:'Im Sitzsack chillen',h:'sitzen',x:44,y:206,tief:26,s:['Setz dich dazu. Metaphorisch.','Hier steh ich nie wieder auf.']},
 chair:{n:'Hinsetzen',h:'sitzen',x:294,y:192,s:['Kurz sitzen. Tut gut.','So, Beine ausruhen.']},
 pc:{n:'Am Rechner tippen',h:'tippen',x:294,y:194,d:'tast',s:['Ich tippe. Sehr wichtig. Glaub ich.','Nur noch ein Tab. Versprochen.']},
 shelf:{n:'Lesen',h:'lesen',x:190,y:196,d:'buch',s:['Ein Kapitel. Vielleicht zwei.','Eine Seite zählt auch als Lesen.']},
 lego:{n:'Bauen',h:'zocken',x:190,y:198,d:'lego',s:['Das wird ein Turm. Oder ein Boot.','Stein auf Stein, kein Plan nötig.']},
 console:{n:'Zocken',h:'zocken',x:130,y:200,d:'pad',s:['Ein Level noch!','Oh, fast. Nächster Versuch.']},
 guitar:{n:'Gitarre spielen',h:'gitarre',x:214,y:192,d:'gitarre',weg:1,s:['Drei Akkorde reichen für fast alles.','Das Lied heißt: Erstmal anfangen.']},
 speaker:{n:'Tanzen',a:'tanzen',x:200,y:194,s:['Mein Lied!','Tanzpause. Du auch?']},
 rug:{n:'Dehnen',h:'dehnen',x:185,y:200,s:['Mach mit: Arme hoch und einmal strecken.','Schultern kreisen. Ahh.']},
 plant:{n:'Gießen',h:'giessen',x:172,y:190,d:'kanne',s:['Ein Schluck für dich, Pflanze. Und für uns auch.','Wachsen geht langsam. Und trotzdem.']},
 pet:{n:'Mit der Katze kuscheln',h:'halten',x:110,y:194,d:'katze',weg:1,s:['Sie schnurrt! Hörst du das?','Wer ist hier flauschig? Du, genau.']},
 teddy:{n:'Teddy knuddeln',h:'halten',x:112,y:194,d:'teddy',weg:1,s:['Der kann echt gut zuhören.','Einmal drücken. Besser.']},
 fidget:{n:'Mit dem Würfel spielen',h:'zocken',x:270,y:198,d:'fidget',weg:1,s:['Klick. Klick. Klick.','Hände beschäftigt, Kopf frei.']},
 ball:{n:'Ball spielen',h:'ball',x:250,y:202,d:'ball',weg:1,s:['Zwei, drei, vier … hoppla.','Neuer Rekord: fünf!']},
 skate:{n:'Skaten',h:'skaten',x:225,y:200,d:'skate',weg:1,s:['Drinnen skaten. Pssst.','Keine Sorge, ich pass auf die Lampe auf.']},
 desk:{n:'',x:300,y:196}
};
const DING={
 buch:['0 0 40 26',40,'<path d="M20 5C14 1 6 1 2 3v19c4-2 12-2 18 2 6-4 14-4 18-2V3c-4-2-12-2-18 2z" fill="#c9573f"/><path d="M20 6C14 2.5 8 2.5 4 4v16c4-1.5 11-1 16 2 5-3 12-3.500 16-2V4c-4-1.5-10-1.5-16 2z" fill="#fff8ea"/><path d="M20 6v16M7 8c4-1 7 0 10 1M7 12c4-1 7 0 10 1M23 9c3-1 6-2 10-1M23 13c3-1 6-2 10-1" stroke="#b9a98c" fill="none"/>'],
 pad:['0 0 40 24',34,'<path d="M9 4h22c6 0 9 14 6 18-2 2-5 0-8-5H11c-3 5-6 7-8 5C0 18 3 4 9 4z" fill="#2b2b3c"/><path d="M9 11h6M12 8v6" stroke="#fff" stroke-width="2"/><circle cx="27" cy="9" r="1.8" fill="#e84a4a"/><circle cx="31" cy="12" r="1.8" fill="#3fa7d6"/>'],
 tast:['0 0 60 16',54,'<rect x="1" y="2" width="58" height="12" rx="3" fill="#e9e9f0" stroke="#b5b5c4"/><path d="M5 6h50M5 10h50" stroke="#a9a9ba" stroke-width="2" stroke-dasharray="3 1.5"/>'],
 kanne:['0 0 44 34',30,'<path d="M12 10h20v20q0 3-3 3H15q-3 0-3-3z" fill="#3fa7d6"/><path d="M12 16L2 8M32 14q10 0 8 8t-8 6" fill="none" stroke="#2f86b0" stroke-width="3"/><path d="M12 10h20" stroke="#2f86b0" stroke-width="3"/>'],
 lego:['0 0 30 24',24,'<rect x="2" y="12" width="26" height="11" rx="1.5" fill="#e84a4a"/><rect x="7" y="3" width="16" height="10" rx="1.5" fill="#f5b935"/><path d="M10 3V1M15 3V1M20 3V1" stroke="#f5b935" stroke-width="3"/>']};
/* Dinge, die schon im Zimmer gezeichnet sind, kommen von dort */
const AUS={gitarre:['gitarre','208 92 30 84',30],katze:['katze','54 124 42 26',44],teddy:['teddy','92 112 24 34',26],fidget:['fidget','298 106 14 14',14],ball:['ball','283 193 18 18',17],skate:['skate','224 198 60 15',62]};
let R=null;
const uebrig=(b,tun)=>{const r={...H.zimmer(b)};if(tun&&TUN[tun].weg)delete r[tun];return r};
const kann=b=>{const r=H.zimmer(b);return Object.keys(TUN).filter(s=>TUN[s].n&&r[s])};
function raumHtml(b,satz){
  return `<div class="room gm-raum" id="gm-raum"><div class="gm-welt"><div class="gm-zi">${H.raumSvg({...b,room:uebrig(b)})}</div><div class="gm-fig"></div><svg class="gm-ding" aria-hidden="true"></svg><svg class="gm-decke" viewBox="0 0 360 220" aria-hidden="true" hidden></svg></div>
    <button type="button" class="btn sm gm-zoom" data-gm-act="zoom" aria-pressed="false">Ganzes Zimmer</button></div><div class="bub gm-sag" id="gm-sag" aria-live="polite">${H.esc(satz)}</div>
   <span class="lbl">Was soll ${H.esc(b.name)} machen?</span><div class="chips" id="gm-tun">${kann(b).map(s=>`<button type="button" class="chip" data-gm-act="tun" data-v="${s}" aria-pressed="false">${TUN[s].n}</button>`).join('')}<button type="button" class="chip" data-gm-act="tun" data-v="" aria-pressed="false">Such dir was aus</button></div>
   <p class="gm-klein">Du kannst ${H.esc(b.name)} und die Sachen im Zimmer auch direkt antippen.</p>`;
}
async function raumAn(b){
  const host=$('#gm-raum');if(!host)return;const w=$('.gm-welt',host),f=$('.gm-fig',host);
  R={b,host,w,f,x:200,y:196,tun:'',ganz:false,ziel:null,pan:null};stellen();
  const api=await buehne(f,b,{sag:sagen,takt:(a,dt)=>takt(a,dt),leer:e=>raumTipp(e),tipp:()=>{if(R.tun==='bed'){tun('');sagen('Wach! Na gut, ich bin wach.');return false}}});
  if(!R||R.host!==host||!api)return;R.api=api;stellen();api.act('winken');R.ruhe=14;
  w.onclick=e=>{if(e.target.closest('.gm-cv'))return;raumTipp(e)};
}
function sagen(t){const e=$('#gm-sag');if(e&&t)e.textContent=t}
/* Größe und Ausschnitt: nah dran, das Zimmer wandert mit */
function stellen(){
  if(!R||!R.host.isConnected)return;const HR=R.host.clientHeight,WR=R.host.clientWidth,k=R.ganz?Math.min(HR/220,WR/360):Math.max(HR/220,WR/360);R.k=k;
  R.w.style.width=360*k+'px';R.w.style.height=220*k+'px';R.w.style.top=(HR-220*k)*(R.ganz?.5:.9)+'px';
  const bett=R.tun==='bed'&&!R.ziel,q=bett?120:210,f=R.f.style;f.width=f.height=q*k+'px';
  if(bett){f.left=(76-q/2)*k+'px';f.top=((H.zimmer(R.b).bed==='matratze'?159:141)-q/2)*k+'px';f.transform='rotate(-90deg)'}
  f.clipPath='';
  if(!bett){const tief=!R.ziel&&TUN[R.tun]&&TUN[R.tun].tief||0;if(tief)f.clipPath=`inset(0 0 ${(tief+14)*k}px 0)`;f.transform='';f.left=(R.x-q/2)*k+'px';f.top=(R.y-q+6+tief)*k+'px'}
  if(B&&B.host===R.f){B.o.hoehe=(bett?100:150+(R.y-190)*.9)*k;B.o.fuss=(bett?10:6)*k;B.mk=''}
  const p=Math.max(WR-360*k,Math.min(0,WR/2-(bett?70:R.x)*k));R.pan=R.ganz?(WR-360*k)/2:p;R.w.style.transform=`translateX(${R.pan}px)`;
}
function takt(a,dt){
  if(!R||!R.host.isConnected){R=null;return}
  if(R.ziel){const dx=R.ziel.x-R.x,v=52*dt;if(Math.abs(dx)<=v||ruhig()){R.x=R.ziel.x;R.y=R.ziel.y;const d=R.ziel.dann;R.ziel=null;a.gang(null);if(d)d()}else{R.x+=Math.sign(dx)*v;R.y+=(R.ziel.y-R.y)*Math.min(1,v/Math.abs(dx))}stellen()}
  else if(R.tun&&TUN[R.tun].a&&!a.acting)a.act(TUN[R.tun].a);
  else if(!R.tun){R.ruhe-=dt;if(R.ruhe<0&&!a.acting&&!ruhig()){R.ruhe=16+Math.random()*12;const l=kann(R.b);if(l.length&&Math.random()<.5)tun(l[Math.floor(Math.random()*l.length)]);else geh(90+Math.random()*190,190+Math.random()*12)}}
  ding(a);
}
function geh(x,y,dann){if(!R||!R.api)return;R.api.haltung('');if(!TUN[R.tun]||!TUN[R.tun].a)R.api.act('');R.ziel={x,y,dann};R.api.gang(Math.sign(x-R.x)||.01)}
function tun(s){
  if(!R||!R.api)return;const a=R.api,b=R.b,war=R.tun;R.tun='';a.haltung('');a.act('');
  if(war&&TUN[war].weg||s&&TUN[s].weg)$('.gm-zi',R.host).innerHTML=H.raumSvg({...b,room:uebrig(b,s)});
  $('.gm-ding',R.host).innerHTML='';$('.gm-decke',R.host).setAttribute('hidden','');R.dn='';
  if(war==='bed'){R.x=130;R.y=196}
  document.querySelectorAll('#gm-tun [data-v]').forEach(x=>x.setAttribute('aria-pressed',String(!!s&&x.dataset.v===s)));
  stellen();if(!s){R.ruhe=12;return}
  const T=TUN[s];R.ruhe=30;
  geh(s==='bed'?128:T.x,s==='bed'?194:T.y,()=>{
    R.tun=s;if(T.h)a.haltung(T.h);if(T.a)a.act(T.a);R.dn=T.d||'';if(R.dn)$('.gm-ding',R.host).innerHTML=dingSvg(R.dn);
    if(s==='bed'){const m=H.zimmer(b).bed==='matratze',y=m?146:128,c=H.zimmer(b).bed==='himmelbett'?'#E86FA6':'#5B8DEF',d=$('.gm-decke',R.host);d.removeAttribute('hidden');d.innerHTML=`<path d="M62 ${y+1}Q94 ${y-3} 127 ${y+1}Q130 ${y+14} 127 ${y+27}Q94 ${y+30} 62 ${y+27}Q58 ${y+14} 62 ${y+1}Z" fill="${c}" stroke="#2a1f2e" stroke-opacity=".25"/><path d="M62 ${y+1}Q58 ${y+14} 62 ${y+27}L71 ${y+27}Q67 ${y+14} 71 ${y}Z" fill="#fff" opacity=".85"/><text x="34" y="${y-12}" class="gm-zz">z</text><text x="42" y="${y-20}" class="gm-zz" style="animation-delay:.8s">Z</text>`}
    if(T.tief){const d=$('.gm-decke',R.host);d.removeAttribute('hidden');d.innerHTML=H.moebel('sitzsack')}
    stellen();sagen(T.s[Math.floor(Math.random()*T.s.length)]);if(s!=='bed')a.talk(1.4)});
}
function dingSvg(d){if(DING[d])return `<svg viewBox="${DING[d][0]}" overflow="visible">${DING[d][2]}</svg>`;const q=AUS[d];return `<svg viewBox="${q[1]}">${H.moebel(q[0])}</svg>`}
function ding(a){
  const e=$('.gm-ding',R.host);if(!R.dn||R.ziel){e.style.display='none';return}
  const q=DING[R.dn]||AUS[R.dn],vb=(DING[R.dn]?q[0]:q[1]).split(' ').map(Number),br=(DING[R.dn]?q[1]:q[2])*R.k,ho=br*vb[3]/vb[2],d=B.d,L=R.f.offsetLeft,T=R.f.offsetTop,h=a.haende,t=performance.now()/1000;
  let x=(h[0][0]+h[1][0])/2/d,y=(h[0][1]+h[1][1])/2/d,w=0;
  if(R.dn==='kanne'){x=h[1][0]/d+br*.1;y=h[1][1]/d+ho*.15;w=-18}
  else if(R.dn==='gitarre'){x=(h[0][0]*.55+h[1][0]*.45)/d;w=62}
  else if(R.dn==='ball'){const k=Math.max(0,Math.sin(t*4.4));x=a.kopfOrt[0]/d+16*R.k;y=(a.unten/d)-9*R.k-k*42*R.k;w=t*160%360}
  else if(R.dn==='skate'){x=a.kopfOrt[0]/d;y=a.unten/d+4*R.k}
  else if(R.dn==='katze'||R.dn==='teddy')y-=ho*.18;
  e.style.cssText=`display:block;width:${br}px;height:${ho}px;transform:translate(${L+x-br/2}px,${T+y-ho/2}px) rotate(${w}deg)`;
}
function raumTipp(e){
  if(!R||!R.api)return;const r=R.w.getBoundingClientRect(),x=(e.clientX-r.left)/R.k,y=(e.clientY-r.top)/R.k,z=H.zimmer(R.b),l=kann(R.b).filter(s=>{const q=H.kasten[s];return z[s]&&q&&x>=q[0]-4&&x<=q[0]+q[2]+4&&y>=q[1]-4&&y<=q[1]+q[3]+4}).sort((a,b)=>H.kasten[a][2]*H.kasten[a][3]-H.kasten[b][2]*H.kasten[b][3]);
  if(l.length){tun(l[0]);return}
  if(y>140){tun('');geh(Math.max(40,Math.min(320,x)),Math.max(186,Math.min(208,y)))}
}
function raumKlick(a,el){
  if(a==='tun'){let v=el.dataset.v;if(!v&&R){const l=kann(R.b).filter(s=>s!==R.tun);v=l[Math.floor(Math.random()*l.length)]||''}if(R&&v===R.tun)v='';tun(v);return true}
  if(a==='zoom'){if(R){R.ganz=!R.ganz;el.setAttribute('aria-pressed',String(R.ganz));el.textContent=R.ganz?'Näher ran':'Ganzes Zimmer';stellen()}return true}
  return false;
}
addEventListener('resize',()=>{if(R)stellen();if(B)B.mk=''});
/* ---------- Kamera-Mimik: nur wenn man es einschaltet, nur auf diesem Gerät, nur solange die Bühne offen ist ----------
   Das Bild geht direkt an die lokale Erkennung (figur/mimik/). Es wird nichts gespeichert, gesendet oder angezeigt,
   und es werden nur Bewegungen gespiegelt (Lächeln, Mund offen, Zwinkern, Kopf neigen), keine Gefühle gedeutet. */
let K=null;
const kameraHtml=()=>`<div class="gm-kam" id="gm-kam">${K?'<span class="gm-an">Kamera an</span><button type="button" class="btn sm" data-gm-act="kamaus">Kamera aus</button>':'<button type="button" class="btn sm" data-gm-act="kamfrag">Auf mein Gesicht reagieren</button>'}</div>`;
function kamNeu(h){const e=$('#gm-kam');if(e)e.outerHTML=h||kameraHtml()}
function kameraKlick(a){
  if(a==='kamfrag'){kamNeu(`<div class="gm-kam frage" id="gm-kam"><p><b>Kamera einschalten?</b> Lächelst, staunst oder zwinkerst du, macht ${H.esc(H.bud().name)} mit. Das Bild bleibt auf deinem Gerät. Es wird nicht gezeigt, nicht gespeichert und nicht verschickt. Beim Schließen geht die Kamera aus.${window.FLUSELO_NATIV?'':' Beim ersten Mal werden rund 18 MB geladen.'}</p><div class="row"><button type="button" class="btn sm" data-gm-act="kamnein">Lieber nicht</button><button type="button" class="btn sm pri" data-gm-act="kaman">Einschalten</button></div></div>`);return true}
  if(a==='kamnein'){kamNeu();return true}
  if(a==='kamaus'){kameraAus();kamNeu();return true}
  if(a==='kaman'){kameraAn();return true}
  return false;
}
function kameraAus(){const k=K;K=null;if(!k)return;clearTimeout(k.t);if(k.s)k.s.getTracks().forEach(t=>t.stop());if(k.v)k.v.srcObject=null;if(k.m)try{k.m.close()}catch{}if(B)B.api.mimik(null)}
async function kameraAn(){
  if(K)return;const k=K={};kamNeu('<div class="gm-kam" id="gm-kam"><span class="gm-an">Einen Moment …</span></div>');
  const da=()=>K===k&&!!$('#gm-kam');
  try{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw {name:'NotFoundError'};
    k.s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:320},height:{ideal:240}},audio:false});
    if(!da()){k.s.getTracks().forEach(t=>t.stop());if(K===k)K=null;return}
    k.v=document.createElement('video');k.v.muted=true;k.v.playsInline=true;k.v.srcObject=k.s;await k.v.play();
    const V=await import(ORT+'figur/mimik/vision_bundle.mjs'),P=ORT+'figur/mimik/';
    const m=await V.FaceLandmarker.createFromOptions({wasmLoaderPath:P+'vision_wasm_internal.js',wasmBinaryPath:P+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:P+'face_landmarker.task'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});
    if(!da()){m.close();k.m=null;if(K===k)kameraAus();else k.s.getTracks().forEach(t=>t.stop());return}
    k.m=m;kamNeu();blick(k);
  }catch(e){
    if(K===k)kameraAus();else if(k.s)k.s.getTracks().forEach(t=>t.stop());kamNeu();
    H.toast(e&&e.name==='NotAllowedError'?'Kein Problem, die Kamera bleibt aus.':e&&e.name==='NotFoundError'?'Ich finde hier keine Kamera.':'Die Kamera-Mimik klappt auf diesem Gerät gerade nicht.');
  }
}
const mimikAus=(c,lm)=>{const g=n=>{const x=c.find(q=>q.categoryName===n);return x?x.score:0},l=(g('mouthSmileLeft')+g('mouthSmileRight'))/2,a=lm[33],z=lm[263];
  return {froh:l>.35?l+.15:0,staunen:g('jawOpen')>.35&&l<.35,links:g('eyeBlinkLeft'),rechts:g('eyeBlinkRight'),neigung:Math.max(-.22,Math.min(.22,-Math.atan2(z.y-a.y,z.x-a.x)*.8)),x:Math.max(-1,Math.min(1,(.5-lm[1].x)*2.4)),y:Math.max(-1,Math.min(1,(lm[1].y-.5)*2))}};
function blick(k){
  if(K!==k)return;if(!$('#gm-kam')||document.hidden){kameraAus();kamNeu();return}
  try{
    const r=k.m.detectForVideo(k.v,performance.now()),c=r.faceBlendshapes&&r.faceBlendshapes[0];
    if(B&&c){const q=mimikAus(c.categories,r.faceLandmarks[0]);B.api.mimik(q);B.api.blick(q.x,q.y);if(Math.abs(q.links-q.rechts)>.4&&!k.zw){k.zw=8;B.api.wink()}if(k.zw)k.zw--}
    else if(B)B.api.mimik(null);
  }catch{}
  k.t=setTimeout(()=>blick(k),120);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&K){kameraAus();kamNeu()}});
window.wuselGemalt={
  FIG,LAGE,START,HAAR,MUSTER,SLOTS,MACKEN,WECHSEL,
  init(h){H=h},ok:()=>!kaputt,lade,cleanMal,cleanZug,cleanMacken,leer,aussehen,auto,tragen,festhalten,epoche,
  bild:img,schl,karte:(b,it)=>{const t=LAGE[it.slot]&&LAGE[it.slot][it.id];return t&&t[fig(b)]?bildchen(fig(b),t[fig(b)]):''},gibt:(b,it)=>!!(LAGE[it.slot]&&LAGE[it.slot][it.id]&&LAGE[it.slot][it.id][fig(b)]),
  buehne,umziehen,fass,ruhig,wesenTxt,wesenHtml,spruch,editorHtml,editorAn,fertig,get stage(){return B},tab:t=>{if(E)E.tab=t;else E={tab:t}},
  raumHtml,raumAn,kameraHtml,kameraAus
};
})();
