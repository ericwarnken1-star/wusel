/* Fluselo-Globus: kurze Minispiele, jedes dauert höchstens zwei Minuten. Allein oder mit dem Begleiter.
   Der Begleiter spielt hier nach einfachen Regeln mit, ohne KI-Anfrage. Verlieren gibt es nicht. */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const SPIELE=[
 {k:'wo',n:'Wo liegt das?',t:'3 Orte finden',d:'Ich nenne dir drei Länder, du tippst auf den Globus. Schätzen reicht völlig.'},
 {k:'zeit',n:'Zeitgefühl',t:'Sekunden spüren',d:'Zeit zu schätzen fällt mit ADHS oft schwerer. Stopp nach Gefühl, dreimal hintereinander, ohne auf die Uhr zu schauen.'},
 {k:'blitz',n:'Aufräum-Blitz',t:'2 Minuten echt',d:'Zwei Minuten, fünf Dinge: Leg sie dahin, wo sie hingehören. Tipp nach jedem Ding. Weniger zählt auch.'},
 {k:'folge',n:'Was kommt zuerst?',t:'Schritte ordnen',d:'Eine Alltagssache, durcheinandergewürfelt. Tipp die Schritte in der Reihenfolge an, die für dich Sinn ergibt.'},
 {k:'wissen',n:'Stimmt das?',t:'ADHS-Wissen',d:'Drei Aussagen über ADHS. Stimmt oder stimmt nicht? Danach steht da, was man wirklich weiß.'},
 {k:'paare',n:'Paare finden',t:'Merkspiel',d:'Zwölf Karten, sechs Paare. Lass dir Zeit, es läuft keine Uhr.'}];
const FOLGE=[
 ['Wäsche',['Wäsche einsammeln','In die Maschine und starten','Handy-Wecker stellen','Aufhängen','Weglegen']],
 ['Eine Rechnung bezahlen',['Brief aufmachen','Betrag und Datum suchen','Banking-App öffnen','Überweisen','Brief abheften']],
 ['Einen Arzttermin machen',['Nummer raussuchen','Einen Satz zum Sagen notieren','Anrufen','Termin in den Kalender','Erinnerung stellen']],
 ['Kochen',['Rezept aussuchen','Zutaten rausstellen','Schneiden','Herd an und kochen','Herd aus und essen']],
 ['Aus dem Haus gehen',['Uhrzeit für den Aufbruch festlegen','Tasche packen','Schuhe und Jacke an','Schlüssel, Handy, Geldbeutel prüfen','Tür zu']]];
/* Nur Aussagen, die auch unter „Was die Forschung sagt“ stehen */
const WISSEN=[
 ['ADHS zeigt sich bei allen gleich.',false,'Manche sind eher unaufmerksam, manche innerlich unruhig, viele beides. Darum ist in Fluselo so viel einstellbar.'],
 ['Aufschieben ist oft ein Gefühlsproblem und keine Faulheit.',true,'Langeweile, Angst vor Fehlern und Unklarheit lassen Aufgaben schwer wirken.'],
 ['Bei ADHS sind Schlafprobleme sehr häufig.',true,'Oft geht die innere Uhr später. Feste Aufstehzeit und Morgenlicht gelten als sinnvoll.'],
 ['Rauschen im Hintergrund hilft allen mit ADHS stark.',false,'Der Effekt war in Studien klein und wurde fast nur bei Kindern gemessen. Ausprobieren lohnt sich trotzdem.'],
 ['ADHS wird bei Frauen oft spät erkannt.',true,'Es wird häufig verdeckt und deshalb übersehen.'],
 ['Wer sich stundenlang vertiefen kann, hat kein ADHS.',false,'Viele Erwachsene mit ADHS kennen Phasen tiefer Versunkenheit, den Hyperfokus.'],
 ['Wenn-dann-Pläne können beim Anfangen helfen.',true,'In Laborstudien halfen sie Kindern mit ADHS. Für Erwachsene ist das plausibel, aber weniger untersucht.'],
 ['Gemeinsam arbeiten kann das Dranbleiben erleichtern.',true,'Dafür gibt es erste Hinweise aus einer kleinen Studie. Manche stört Gesellschaft aber auch.']];
const BILD=['🌍','🚀','🪐','🌙','⭐','🐙','🍕','🎧','🌵','🦊','🎈','🍩'];
let A,G,mit='',run=0,tm=[];
const box=()=>document.querySelector('#layer .sheet');
const later=(f,ms)=>{const r=run;tm.push(setTimeout(()=>{if(r===run&&box())f()},ms))};
const stopAll=()=>{run++;tm.forEach(clearTimeout);tm=[]};
const show=h=>{stopAll();A.sheet(h)};
const kopf=g=>`<h2>${esc(g.n)}</h2>`;
const raus='<button class="btn ghost" data-act="close">Aufhören</button>';
export function start(k,api,globus){
  A=api;G=globus;const g=SPIELE.find(s=>s.k===k),b=A.bud(),p=A.points(1);
  show(`${kopf(g)}<p>${esc(g.d)}</p><p style="color:var(--mute);font-size:14px;margin-top:8px">${p?'Für jede Runde gibt es ein paar Punkte.':A.playOff()?'':'Deine Spielpunkte für heute hast du schon. Spielen geht natürlich trotzdem.'}</p>
   <div class="stack" style="gap:8px;margin-top:16px">${b?`<button class="btn pri" data-sp="los" data-m="1" data-k="${k}">Mit ${esc(b.name)} spielen</button>`:''}<button class="btn ${b?'':'pri'}" data-sp="los" data-k="${k}">Allein spielen</button><button class="btn ghost" data-act="close">Gerade nicht</button></div>`);
}
function ende(g,txt,xp){
  const n=A.points(xp);if(n)A.award(n);A.done(g.k);
  show(`${kopf(g)}<p style="font-size:17px">${txt}</p>${n?`<p style="margin-top:8px"><b>+${n} Punkte</b></p>`:''}<div class="row" style="margin-top:18px"><button class="btn" data-sp="los" data-k="${g.k}" ${mit?'data-m="1"':''}>Noch eine Runde</button><button class="btn pri grow" data-act="close">Weiter</button></div>`);
}
const LOS={
 wo(g){stopAll();A.close();G.startQuiz((p,h)=>ende(g,(mit?`Du ${p===1?'1 Punkt':p+' Punkte'}, ${esc(mit)} ${h}. `:'')+(p>=4?'Du kennst dich aus auf der Welt.':p>=2?'Gut geschätzt. Und jetzt weißt du drei Orte mehr.':'Drei neue Orte kennengelernt. Genau darum ging es.'),6+p),mit)},
 zeit(g){
  let i=0,sum=0;const Z=[5,10,15];
  const runde=()=>{const z=Z[i];show(`${kopf(g)}<p>Runde ${i+1} von 3: Stopp nach <b>${z} Sekunden</b>. Zählen im Kopf ist erlaubt.</p><div class="row" style="justify-content:center;margin:24px 0"><button class="btn pri big" data-sp="z0">Start</button></div>${raus}`);
   on('z0',()=>{const t0=performance.now();show(`${kopf(g)}<p>Tipp, wenn sich <b>${z} Sekunden</b> voll anfühlen.</p><div class="row" style="justify-content:center;margin:24px 0"><button class="btn ink big" data-sp="z1">Stopp</button></div>${raus}`);
    on('z1',()=>{const s=(performance.now()-t0)/1000,ab=Math.abs(s-z);sum+=ab/z;const h=z*(1+(Math.random()-.5)*.5);
     show(`${kopf(g)}<p style="font-size:19px"><b>${s.toFixed(1).replace('.',',')} Sekunden</b> statt ${z}.</p><p>${ab<z*.08?'Wahnsinn, fast auf den Punkt.':s<z?'Für dich verging die Zeit gerade etwas schneller als auf der Uhr.':'Für dich verging die Zeit gerade etwas langsamer als auf der Uhr.'}</p>${mit?`<p style="color:var(--mute)">${esc(mit)} hat bei ${h.toFixed(1).replace('.',',')} gestoppt.</p>`:''}<div class="row" style="margin-top:18px"><button class="btn pri grow" data-sp="z2">${i<2?'Nächste Runde':'Fertig'}</button></div>`);
     on('z2',()=>{if(++i<3)runde();else ende(g,`${sum/3<.1?'Dein Zeitgefühl war heute richtig gut.':`Im Schnitt warst du ${Math.round(sum/3*100)} % daneben, das geht vielen so.`} Ein sichtbarer Timer nimmt dir das Schätzen ab.`,8)})})})};runde()},
 blitz(g){
  let n=0,h=0;const end=Date.now()+120e3;
  const fertig=()=>ende(g,n?`Du hast ${n===1?'ein Ding':n+' Dinge'} weggeräumt.${mit&&h?` Zusammen mit ${esc(mit)} waren es ${n+h}.`:''} Das sieht man bestimmt schon.`:'Heute nur geschaut. Auch okay, der Raum läuft nicht weg.',n?5+Math.min(n,5)*2:0);
  show(`${kopf(g)}<p>Schnapp dir das Nächste, was herumliegt.</p><div style="text-align:center;margin:18px 0"><div class="f-time" id="sp-t">2:00</div><p style="margin-top:8px" id="sp-n" aria-live="polite">Noch nichts. Das Erste ist das schwerste.</p></div><div class="row"><button class="btn" data-sp="b1">Fertig</button><button class="btn pri big grow" data-sp="b0">Eins weg</button></div>`);
  const zeig=()=>{const e=document.getElementById('sp-n');if(e)e.textContent=`Du: ${n}`+(mit?` · ${mit}: ${h}`:'')};
  on('b0',()=>{n++;zeig();A.tick();if(n>=5&&n%5===0)A.chime();const b=document.querySelector('[data-sp=b0]');if(b&&n>=5)b.textContent='Noch eins'});on('b1',fertig);
  const t=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000)),e=document.getElementById('sp-t');if(e)e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!s)return fertig();later(t,250)};t();
  const helf=()=>{if(h<5){h++;zeig();later(helf,14e3+Math.random()*12e3)}};if(mit)later(helf,11e3)},
 folge(g){
  const [n,s]=FOLGE[Math.random()*FOLGE.length|0],m=mix(s);let i=0,um=0;
  show(`${kopf(g)}<p><b>${esc(n)}</b>: Was machst du zuerst?</p><div class="stack" style="gap:8px;margin:14px 0" id="sp-f">${m.map(x=>`<button class="btn" data-sp="f" data-v="${esc(x)}" style="justify-content:flex-start;text-align:left">${esc(x)}</button>`).join('')}</div><p id="sp-m" aria-live="polite" style="min-height:3em;color:var(--mute)"></p>${raus}`);
  on('f',el=>{const e=document.getElementById('sp-m');if(el.dataset.v===s[i]){i++;el.disabled=true;el.textContent=i+'. '+el.dataset.v;A.tick();e.textContent=i<s.length?'Passt. Und dann?':'';if(i===s.length)later(()=>ende(g,`${esc(n)} in fünf kleinen Schritten.${um?'':' Direkt in einem Rutsch.'} So fühlt es sich gleich weniger riesig an.`,um?7:9),600)}
   else{um++;e.textContent=(mit?mit+' überlegt mit: ':'')+`Vielleicht erst „${s[i]}“?`}})},
 wissen(g){
  const l=mix(WISSEN).slice(0,3);let i=0,r=0;
  const frage=()=>{const [t,ok,w]=l[i];show(`${kopf(g)}<p style="color:var(--mute)">${i+1} von 3</p><p style="font-size:19px;margin:10px 0 18px"><b>${esc(t)}</b></p><div class="row"><button class="btn grow" data-sp="w" data-v="1">Stimmt</button><button class="btn grow" data-sp="w" data-v="0">Stimmt nicht</button></div><div class="row" style="margin-top:12px">${raus}</div>`);
   on('w',el=>{const j=(el.dataset.v==='1')===ok;if(j)r++;const hj=Math.random()<.65;
    show(`${kopf(g)}<p style="font-size:17px"><b>${j?'Genau.':'Nicht ganz.'} Das ${ok?'stimmt':'stimmt nicht'}.</b></p><p style="margin-top:6px">${esc(w)}</p>${mit?`<p style="color:var(--mute);margin-top:8px">${esc(mit)} lag ${hj?'richtig':'daneben'}.</p>`:''}<div class="row" style="margin-top:18px"><button class="btn pri grow" data-sp="w2">${i<2?'Weiter':'Fertig'}</button></div>`);
    on('w2',()=>{if(++i<3)frage();else ende(g,`${r} von 3 richtig, und ein bisschen schlauer als vorher. Die Quellen findest du in New York in der Bibliothek.`,6+r)})})};frage()},
 paare(g){
  const k=mix(BILD).slice(0,6),d=mix(k.concat(k)),zu=new Set();let auf=[],z=0,my=0,hy=0,sperr=false;const merk=new Map();
  show(`${kopf(g)}<p id="sp-m" aria-live="polite">Deck zwei Karten auf.</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0">${d.map((_,i)=>`<button class="btn" data-sp="p" data-i="${i}" style="min-height:64px;padding:0;font-size:28px" aria-label="Karte ${i+1}">?</button>`).join('')}</div>${raus}`);
  const el=i=>document.querySelector(`[data-sp=p][data-i="${i}"]`),dreh=(i,o)=>{const e=el(i);if(e){e.textContent=o?d[i]:'?';e.setAttribute('aria-label','Karte '+(i+1)+(o?': '+d[i]:''));e.classList.toggle('ai',o)}};
  const pruef=ich=>{const [a,b]=auf;sperr=true;const p=d[a]===d[b];later(()=>{if(p){zu.add(a);zu.add(b);ich?my++:hy++;[a,b].forEach(i=>{el(i).disabled=true})}else{dreh(a,false);dreh(b,false)}auf=[];
    if(zu.size===12)return ende(g,`Alle Paare gefunden${mit?`: du ${my}, ${esc(mit)} ${hy}`:` in ${z} Zügen`}.`,8);
    const m=document.getElementById('sp-m');if(mit&&ich&&!p){m.textContent=mit+' ist dran.';later(helfer,700)}else if(!ich&&p)later(helfer,500);else{sperr=false;m.textContent=p?'Paar! Weiter geht’s.':'Du bist dran.'}},p?550:1000)};
  const helfer=()=>{const fr=d.map((_,i)=>i).filter(i=>!zu.has(i));let a=null,b=null;if(Math.random()<.5)for(const i of fr)for(const j of fr)if(i<j&&merk.has(i)&&merk.has(j)&&d[i]===d[j]){a=i;b=j}if(a==null)[a,b]=mix(fr);auf=[a,b];dreh(a,true);merk.set(a,1);later(()=>{dreh(b,true);merk.set(b,1);pruef(false)},650)};
  on('p',e=>{const i=+e.dataset.i;if(sperr||auf.includes(i)||zu.has(i))return;dreh(i,true);merk.set(i,1);auf.push(i);if(auf.length===2){z++;pruef(true)}})}
};
let H={};const on=(k,f)=>{H[k]=f};
document.addEventListener('click',e=>{const el=e.target.closest('[data-sp]');if(!el)return;const k=el.dataset.sp;
  if(k==='los'){H={};const g=SPIELE.find(s=>s.k===el.dataset.k),b=A.bud();mit=el.dataset.m&&b?b.name:'';LOS[g.k](g)}else if(H[k])H[k](el)});
