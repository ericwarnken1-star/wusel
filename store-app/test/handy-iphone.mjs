/* Bedient die echte App im iPhone-Simulator. Tippt über test/handy-iphone/Bediener.swift und schaut der App über handy-probe.js zu.
   Aufruf: node test/handy-iphone.mjs <Simulator-ID> <neu.app> [alt.app]   Der Bediener muss schon laufen. */
import {execFileSync,spawnSync} from 'node:child_process';import {createServer} from 'node:http';import {writeFileSync,readFileSync,existsSync,mkdirSync,readdirSync,rmSync} from 'node:fs';import {homedir} from 'node:os';import assert from 'node:assert/strict';
const [ID,NEU,ALT]=process.argv.slice(2),APP='de.fluselo.app',NUR=process.env.NUR&&new RegExp(process.env.NUR);mkdirSync('fotos',{recursive:true});
const warte=ms=>new Promise(r=>setTimeout(r,ms)),sim=(...a)=>execFileSync('xcrun',['simctl',...a],{encoding:'utf8',maxBuffer:1e8,timeout:240e3});
const bis=async(f,ms=20e3,was='')=>{const E=Date.now()+ms*2.5;let l; // die Macs bei GitHub sind langsam
 for(;;){try{l=await f();if(l)return l}catch(e){l=e}if(Date.now()>E)throw new Error('Nicht eingetreten: '+(was||f)+(l instanceof Error?' ('+l.message+')':''));await warte(400)}};

/* ---- JavaScript in der App: Sie fragt hier nach und schickt das Ergebnis zurück. Bleibt das aus, bekommt dieselbe Seite den Befehl noch mal. ---- */
let holt=null,nr=0;const offen=new Map();
const weg=()=>{const h=holt;holt=null;if(h){clearTimeout(h.t);h.r.end('{}')}};
const gib=()=>{if(!holt)return;for(const [id,o] of offen)if(!o.wem||o.wem===holt.wer&&Date.now()-o.wann>5e3){o.wem=holt.wer;o.wann=Date.now();const {r,t}=holt;holt=null;clearTimeout(t);r.end(JSON.stringify({id,x:o.x}));return}};
createServer((q,r)=>{r.setHeader('access-control-allow-origin','*');r.setHeader('access-control-allow-headers','*');if(q.method==='OPTIONS')return r.end();
  if(q.method==='GET'){weg();holt={r,wer:q.url.split('?')[1]||'-',t:setTimeout(()=>holt&&holt.r===r&&weg(),4e3)};r.on('close',()=>{if(holt&&holt.r===r){clearTimeout(holt.t);holt=null}});return gib()}
  let t='';q.on('data',d=>t+=d);q.on('end',()=>{r.end('{}');const id=q.url.split('/').pop(),o=offen.get(id);if(!o)return;offen.delete(id);const a=JSON.parse(t);a.f?o.no(new Error(a.f)):o.ok(a.v)})}).listen(9334,'127.0.0.1');
const js=(x,ms=45e3)=>new Promise((ok,no)=>{const id=String(++nr);offen.set(id,{x,ok,no});gib();setTimeout(()=>{if(offen.delete(id))no(new Error('Keine Antwort aus der App'))},ms)});

/* ---- Finger ---- */
let bn=0;const D='/tmp/handy/',geh=(...a)=>{try{sim(...a)}catch{}};
async function finger(was,o={}){
  // Öffnen und Beenden geht direkt über den Simulator, das ist schneller und hängt nicht
  if(was==='start'||was==='vor')return geh('launch',ID,APP);if(was==='beende')return geh('terminate',ID,APP);
  const n=++bn;writeFileSync(D+n+'.tmp',JSON.stringify({was,...o}));execFileSync('mv',[D+n+'.tmp',D+n+'.json']);if(was==='ende')return;await bis(()=>{if(existsSync(D+'tot')){console.log('Der Bediener ist mehrmals ausgestiegen, Abbruch.');process.exit(1)}return existsSync(D+n+'.aus.json')},200e3,'Bediener antwortet auf '+was);return JSON.parse(readFileSync(D+n+'.aus.json','utf8'))}
const knopf=async(re,o={})=>{const r=await finger('knopf',{text:re,...o});
  if(!r.ok){const alle=async app=>[...((await finger('baum',app?{app}:{})).text||'').matchAll(/(Button|Cell|Alert|Sheet|NavigationBar), 0x[^\n]*?(?:identifier: '([^']*)')?[^\n]*?(?:label: '([^']*)')?[^\n]*/g)].map(m=>m[0].replace(/0x\w+, /,'').replace(/\{\{[^}]*\}, \{[^}]*\}\},? ?/,'')).slice(0,40).join(' | ');console.log('    Zu sehen: '+await alle(o.app)+(o.app?'':'\n    System: '+await alle('com.apple.springboard')).slice(0,1500))}
  assert(r.ok,'Knopf „'+re+'“ ist nicht zu sehen');await warte(900);return r.label},sieht=async(re,app)=>(await finger('da',{text:re,...(app?{app}:{})})).ok,tastatur=()=>js(`(()=>{const k=window.__kb||(innerHeight<screen.height-150?screen.height-innerHeight:0);return {ok:!!k,y:screen.height-k}})()`);
const Q=JSON.stringify,da=s=>js(`!!document.querySelector(${Q(s)})`),text=()=>js('document.body.innerText'),db=()=>js(`JSON.parse(localStorage['probe.db'])`),titel=async()=>Object.values(await db()).filter(x=>x.kind==='task').map(x=>x.title);
const LN=`Capacitor.registerPlugin('LocalNotifications')`,notif=()=>js(`${LN}.getPending().then(r=>r.notifications.map(n=>({t:n.title,k:(n.extra||{}).key})))`),angekommen=()=>js(`${LN}.getDeliveredNotifications().then(r=>r.notifications.map(n=>n.title))`),version=()=>js(`Capacitor.registerPlugin('App').getInfo().then(i=>i.version)`);
const klick=(a,o={})=>js(`(()=>{const b=document.createElement('button');b.dataset.act=${Q(a)};Object.assign(b.dataset,${Q(o)});document.body.append(b);b.click();b.remove()})()`);
const masse=async()=>{const t=await tastatur();return `Tastatur ${t.ok?'ab '+Math.round(t.y):'zu'}, Fenster `+await js(`innerHeight+', sichtbar '+Math.round(visualViewport.height)+', Zoom '+visualViewport.scale.toFixed(2)`)};
async function tipp(sel,nochmal){
  const p=await js(`(async()=>{let e;for(let i=0;i<40&&!e;i++){e=[...document.querySelectorAll(${Q(sel)})].find(e=>e.getClientRects().length);if(!e)await new Promise(r=>setTimeout(r,200))}if(!e)return null;e.scrollIntoView({block:'center',behavior:'instant'});let r=e.getBoundingClientRect();for(let i=0,ruhig=0;i<20&&ruhig<2;i++){await new Promise(r=>setTimeout(r,150));const n=e.getBoundingClientRect();ruhig=n.top===r.top&&n.left===r.left?ruhig+1:0;r=n}
    const x=r.left+r.width/2,y=r.top+r.height/2,o=document.elementFromPoint(x,y);const v=visualViewport;return {x:(x-v.offsetLeft)*v.scale,y:(y-v.offsetTop)*v.scale,frei:!!o&&(e.contains(o)||o.contains(e)||(e.labels&&[...e.labels].some(l=>l.contains(o)))),drauf:o?o.outerHTML.slice(0,120):'nichts'}})()`);
  // Verdeckt? Eine Meldung geht von selbst weg, und manchmal zeichnet Fluselo gerade neu. Bleibt es verdeckt, ist es ein Fehler.
  if(p&&!p.frei&&!nochmal){await warte(4000);return tipp(sel,true)}
  assert(p,`„${sel}“ gibt es gerade nicht`);assert(p.frei,`„${sel}“ ist verdeckt von ${p.drauf}`);
  await js(`window.__tipp=0;addEventListener('click',e=>{window.__tipp=[Math.round(e.clientX),Math.round(e.clientY)]},{capture:true,once:true});0`);await finger('tipp',{x:p.x,y:p.y});
  if(!await bis(()=>js('window.__tipp',5000),6e3).catch(()=>0)){merke(`Tipp auf „${sel}“ bei ${Math.round(p.x)}/${Math.round(p.y)} kam nicht an. ${await masse()}`);if(!nochmal){foto('tipp');return tipp(sel,true)}}await warte(500)}
// Mit echt: jeder Buchstabe über die Bildschirmtastatur. Sonst wie eingefügt, das geht schneller.
const tippe=async(t,echt)=>{if(echt)await finger('text',{text:t});else await js(`document.execCommand('insertText',false,${Q(t)})`);await warte(400)};
const bereit=async()=>{await bis(()=>js(`!!document.querySelector('#nav')&&!document.querySelector('#gate')`,4000),100e3,'App ist gestartet');await js(`if(!('__kb' in window)){window.__kb=0;addEventListener('keyboardDidShow',e=>{window.__kb=e.keyboardHeight});addEventListener('keyboardDidHide',()=>{window.__kb=0});window.__toast=[];new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('toast'))__toast.push(n.innerText)}))).observe(document.body,{childList:true,subtree:true})}0`);await warte(1500)},beende=async()=>{await finger('home');await warte(1500);await finger('beende')},starte=async nochmal=>{await beende();await finger('start');try{await bereit()}catch(e){foto('start-haengt');if(nochmal)throw e;merke('Start hängt, noch mal');await starte(true)}};
// Jedes Foto geht gleich klein ins Protokoll, damit man es auch ohne Download sieht
let fn=0;const foto=n=>{n=String(++fn).padStart(2,'0')+'-'+n;const f='fotos/'+n+'.png';const t0=Date.now();spawnSync('xcrun',['simctl','io',ID,'screenshot',f],{timeout:60e3,killSignal:'SIGKILL'});
  if(Date.now()-t0>25e3){console.log('  ! Bild '+n+' hat '+Math.round((Date.now()-t0)/1000)+' s gedauert');last()}
  spawnSync('sips',['-Z','900','-s','format','jpeg','-s','formatOptions','42',f,'--out','klein.jpg']);
  if(existsSync('klein.jpg')){console.log('FOTO '+n+'\n'+readFileSync('klein.jpg').toString('base64').replace(/.{200}/g,'$&\n')+'\nFOTO-ENDE');rmSync('klein.jpg')}};
async function heute(){await finger('vor');await warte(400);await js(`(()=>{document.activeElement&&document.activeElement.blur();const k=(a,o={})=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()};if(document.querySelector('#focus.on'))k('fclose');if(document.querySelector('#layer').firstChild)k('close');k('tab',{id:'today'})})()`);await warte(600)}
// Das Plus-Fenster holt die Tastatur selbst. Erst weiter, wenn sie steht, sonst landet der Tipp auf einem Wortvorschlag.
// ohne: Foto und Einsprechen brauchen die Tastatur nicht, und kurz nach dem Start lässt sie sich im Simulator manchmal sehr viel Zeit
const plus=async ohne=>{await heute();await tipp('[data-act=capture]');await bis(()=>da('#cap-t'),8e3,'Plus-Fenster');if(ohne){await warte(3000);await tastaturZu();return}if(!await bis(async()=>(await tastatur()).ok,3e3).catch(()=>0)){merke('Tastatur kam nicht von selbst');await tipp('#cap-t');await bis(async()=>(await tastatur()).ok,8e3,'Tastatur kommt')}await warte(1500)};
const tastaturZu=async()=>{await js('document.activeElement.blur()');await bis(async()=>!(await tastatur()).ok,8e3,'Tastatur geht zu');await warte(800)};
const neu=async(t,alt)=>{if(alt){await heute();await klick('capture');await bis(()=>da('#cap-t'),8e3,'Plus-Fenster');await js(`document.querySelector('#cap-t').focus()`)}else await plus();await tippe(t);if(alt)await klick('capsave');else await tipp('[data-act=capsave]');await bis(()=>js(`!document.querySelector('#cap-t')`),5e3,'Fenster zu')};
const DARF='Allow|Erlauben|OK|Allow Once|Zulassen';

let gut=0;const schlecht=[],ungeprueft=[],merke=t=>console.log('  · '+t);
// Antwortet die App nicht mehr, liegt meist etwas über ihr, dann legt iOS sie schlafen. Festhalten, was zu sehen ist, und neu starten.
const last=()=>console.log('  ! Am meisten rechnet gerade:\n  ! '+spawnSync('bash',['-c',"ps -Ao %cpu,time,comm -r | head -6 | sed -E 's#/.*/##' | cut -c1-100"],{encoding:'utf8',timeout:30e3}).stdout.trim().replace(/\n/g,'\n  ! '));
async function lebt(){
  if(await js('1',12e3).catch(()=>0))return;merke('Die App antwortet nicht');foto('antwortet-nicht');last();
  await starte().catch(e=>merke('Neustart: '+e.message))}
async function pruef(name,f){if(NUR&&!NUR.test(name))return;try{if(!/^Update|Absturz/.test(name))await lebt();await js('PROBE_FEHLER.splice(0).length',5000).catch(()=>{});await f();const e=await js('PROBE_FEHLER.splice(0)',8000).catch(()=>[]);if(e.length)throw new Error('JavaScript-Fehler: '+e.join(' | '));gut++;console.log('✓ '+name)}
  catch(e){if(e&&e.offen){ungeprueft.push(name);console.log('– '+name+'\n    Nicht prüfbar: '+e.message);return}schlecht.push(name);console.log('✗ '+name+'\n    '+String(e&&e.message||e).split('\n').slice(0,6).join('\n    '));foto('FEHLER-'+name.replace(/[^a-zA-Z0-9]+/g,'-').slice(0,40));await js(`localStorage.removeItem('probe.aus');dispatchEvent(new Event('online'))`,5000).catch(()=>{})
   // Was noch über der App liegt, soll die nächste Prüfung nicht stören
   if(!/Absturz/.test(name))await starte().catch(e=>merke('Neustart: '+e.message))}}

await bis(()=>existsSync(D+'bereit'),400e3,'Bediener läuft');
if(ALT&&(!NUR||NUR.test('Update')))await pruef('Update von der alten Version: nichts geht verloren',async()=>{
  sim('install',ID,ALT);await starte();const v=await version();merke('Alte Version: '+v);const T=new Date(Date.now()+40*60e3),hm=String(T.getHours()).padStart(2,'0')+':'+String(T.getMinutes()).padStart(2,'0');
  // In 1.0.1 liegt „Festhalten“ unter der Tastatur, deshalb dort ohne Finger
  await neu('Vor dem Update '+(T.getDate()===new Date().getDate()?'':'morgen ')+hm,true);await bis(async()=>(await titel()).some(t=>/^Vor dem Update/.test(t)),8e3,'Aufgabe beim Server');await klick('pushon');await knopf(DARF);await bis(async()=>(await notif()).length,15e3,'Erinnerungen geplant');
  await js(`localStorage['probe.aus']='1'`);await plus();foto('alt-tastatur');merke('Alte Version: '+await masse());await neu('Ohne Netz notiert',true);await warte(1500);foto('alt-vor-update');const vor=await db(),n0=(await notif()).length;assert(!Object.values(vor).some(x=>x.title==='Ohne Netz notiert'));
  await beende();await warte(1000);sim('install',ID,NEU);await starte();foto('neu-nach-update');assert.notEqual(await version(),v);const t=await bis(async()=>{const t=await text();return /Vor dem Update/.test(t)&&t},10e3,'Aufgaben sind nach dem Update da');assert.match(t,/Ohne Netz notiert/);
  await js(`localStorage.removeItem('probe.aus');dispatchEvent(new Event('online'))`);await bis(async()=>(await titel()).includes('Ohne Netz notiert'),40e3,'offline Notiertes kommt nach');
  const nach=await db();for(const [k,x] of Object.entries(vor)){assert(nach[k],k+' fehlt nach dem Update');if(x.kind==='task')assert.deepEqual([nach[k].title,nach[k].plan,nach[k].slot,!!nach[k].done,nach[k].steps],[x.title,x.plan,x.slot,!!x.done,x.steps],k)}assert(nach.profile.xp>=vor.profile.xp);
  assert.equal(await js('window.fokusPush.state()'),'on');const n=await bis(async()=>{const n=await notif();return n.length>=n0&&n},15e3,'Erinnerungen neu geplant');merke(`Erinnerungen vorher ${n0}, nachher ${n.length}`);assert.equal(n.filter(x=>/^In 5 Min.*Vor dem Update/i.test(x.t)).length,1,'nicht doppelt')});
if(!ALT||schlecht.length||NUR&&!NUR.test('Update')){sim('install',ID,NEU);await starte().catch(e=>merke('Start: '+e.message))}

await pruef('Nichts geht nach draußen: alles liegt in der App',async()=>assert.deepEqual(await js(`performance.getEntriesByType('resource').map(e=>e.name).filter(u=>!/^(capacitor:|blob:|data:|http:\\/\\/127)/.test(u))`),[]));
await pruef('Tastatur: Feld bleibt sichtbar, danach passt alles wieder',async()=>{
  await heute();const h0=await js('innerHeight');await plus();foto('tastatur');merke(await masse());const y=(await tastatur()).y,r=await js(`(()=>{const v=visualViewport,b=document.querySelector('#cap-t').getBoundingClientRect(),k=document.querySelector('[data-act=capsave]').getBoundingClientRect();return {h:v.height,o:v.offsetTop,feld:b.bottom-v.offsetTop,knopf:k.bottom-v.offsetTop,scroll:scrollY}})()`);merke(`Höhe ${h0} → ${Math.round(r.h)}, Tastatur ab ${Math.round(y)}, Feld bis ${Math.round(r.feld)}, Knopf bis ${Math.round(r.knopf)}`);
  assert(r.feld<=y+1,'Feld liegt unter der Tastatur');assert(r.o+r.h<=y+1,'Fluselo reicht unter die Tastatur');await tippe('Mama anrufen morgen 18 Uhr',true);await bis(()=>js(`/morgen um 18:00/.test(document.querySelector('#cap-when').textContent)`),8e3,'Tag und Uhrzeit erkannt');await tipp('[data-act=capsave]');await bis(async()=>(await titel()).includes('Mama anrufen'),8e3);await warte(900);assert.equal(await js('innerHeight'),h0);foto('nach-tastatur')});
await pruef('Tastatur im Fokus-Timer und im Chat',async()=>{
  const sichtbar=async(s,n)=>{await tipp(s);await bis(async()=>(await tastatur()).ok,8e3,'Tastatur kommt');await warte(1500);foto(n);const y=(await tastatur()).y,b=await js(`(()=>{const b=document.querySelector(${Q(s)}).getBoundingClientRect();return [b.top-visualViewport.offsetTop,b.bottom-visualViewport.offsetTop]})()`);assert(b[0]>=0&&b[1]<=y+1,`${s} verdeckt: ${b}, Tastatur ab ${y}`)};
  await heute();await klick('focus',{id:'t_bericht'});await warte(500);await sichtbar('#focus [name=p]','tastatur-fokus');await heute();await js(`localStorage['probe.ki']='1'`);await starte();await starte();await klick('coach');await warte(800);await sichtbar('#coach-in','tastatur-chat');await tippe('Hallo\n',true);await bis(async()=>/Fang mit einem kleinen Schritt an/.test(await text()),10e3,'Antwort im Chat')});
await pruef('Text im Plus-Fenster überlebt das Beenden',async()=>{await plus();await tippe('Halber Gedanke');await warte(3000);await beende();await starte();await tipp('[data-act=capture]');assert.equal(await js(`document.querySelector('#cap-t').value`),'Halber Gedanke');await js(`document.querySelector('#cap-t').value=''`);await heute()});
await pruef('Kalender: Fenster von Apple öffnet sich ausgefüllt und speichert',async()=>{
  await heute();await klick('cal',{id:'t_arzt'});await warte(600);foto('kalender-fenster');const [a,b2]=await js(`['#k-d','#k-s'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.right]})`);merke(`Tag ${a.map(Math.round)}, Uhrzeit ${b2.map(Math.round)}`);assert(a[1]<=b2[0]&&b2[1]<=await js('innerWidth'),'Tag und Uhrzeit liegen übereinander');await tipp('[data-act=calgo][data-id=ics]');await warte(7000);foto('kalender-apple');const b=(await finger('baum')).text;merke('Titel im Kalender: '+/Zahnarzt anrufen/.test(b));await knopf('Add|Hinzufügen|Done|Fertig|Save|Sichern',{warten:15});await bis(()=>js(`__toast.some(t=>/Schau kurz in deinen Kalender/.test(t))`),8e3,'Bestätigung');assert(!await da('#k-d'),'Fenster ist zu');
  await klick('cal',{id:'t_arzt'});await warte(600);await tipp('[data-act=calgo][data-id=ics]');await warte(7000);foto('kalender-noch-mal');
  // Über den Namen träfe es das „Abbrechen“ von Fluselo, das liegt unter dem Kalender-Fenster
  await finger('tipp',{x:37,y:106});await warte(2500);for(const x of ['Discard Changes','Änderungen verwerfen'])if(await sieht(x)){await knopf(x);await warte(1500)}
  assert(await da('#k-d'),'nach dem Abbrechen bleibt das Fenster offen');await tipp('#layer [data-act=close]');await bis(async()=>!await da('#k-d'),5e3,'Fenster von Fluselo geht zu')});
await pruef('Kalender lesen: Erlaubnis, dann stehen die Termine bereit',async()=>{
  await heute();await klick('profile',{id:'termine'});await warte(800);await tipp('[data-act=kalhandy][data-id=an]');await warte(2500);foto('termine-frage');await knopf('Allow Full Access|Vollen Zugriff erlauben|Voller Zugriff.*',{app:'com.apple.springboard',warten:15});
  await bis(()=>js(`/Trennen/.test(document.querySelector('#kal-box').innerText)`),12e3,'verbunden');foto('termine-verbunden');const l=await js(`FLUSELO_NATIV.termine.laden()`);merke('Gelesen: '+l.map(x=>x.titel+(x.tag?' '+x.tag+' bis '+x.bis:'')).join(', '));
  assert(l.some(x=>/Zahnarzt anrufen/.test(x.titel)&&x.start<x.ende),'der eben gespeicherte Termin fehlt');await heute()});
await pruef('Mikrofon: fragt nach, hört zu, lässt sich stoppen',async()=>{
  await plus(true);await js('__toast.splice(0).length');await tipp('#mic');for(let i=0;i<6&&!await js(`/Ich höre zu/.test(document.querySelector('#mic').innerText)||__toast.length`);i++){foto('mikrofon-frage');if(await sieht(DARF,'com.apple.springboard'))await knopf(DARF,{app:'com.apple.springboard'});await warte(2500)}merke('Meldungen: '+(await js('__toast')).join(' | '));const t=await js(`document.querySelector('#mic').innerText+' / '+((document.querySelector('.toast')||{}).innerText||'')`);foto('mikrofon');merke('Knopf: '+t);
  if(/Ich höre zu/.test(t)){await tipp('#mic');await bis(async()=>/Einsprechen/.test(await js(`document.querySelector('#mic').innerText`)),5e3,'Stopp wirkt')}else assert.match(t,/Einsprechen/)});
await pruef('Foto vom Zettel: Auswahl öffnet sich, Bild kommt an',async()=>{
  await heute();await js(`localStorage['probe.ki']='1'`);if(!await js(`!!window.claude&&fokusAccount.access.ki`)){await starte();await starte()}await plus(true);// Nur einmal tippen: Die Auswahl von iOS liegt genau darüber, ein zweiter Tipp träfe „Datei auswählen“
  await tipp('#layer label:has(input[type=file])',true);await warte(1500);foto('foto-auswahl');
  await knopf('Photo Library|Fotomediathek|Fotos?',{warten:15});
  // Erst das Bild antippen, dann den Haken oben rechts. Die Mediathek braucht hier unterschiedlich lange, bis dahin soll oben kein Tipp bei Fluselo ankommen.
  await js(`window.__foto=0;window.__oben=e=>{if(e.clientY<250&&!__foto){e.stopImmediatePropagation();e.preventDefault()}};for(const t of ['pointerdown','click'])addEventListener(t,__oben,true);addEventListener('change',e=>{if(e.target.type==='file')__foto=1},{capture:true,once:true});0`);
  const gewaehlt=()=>js('window.__foto');await warte(6000);for(let i=0;i<8&&!await gewaehlt();i++){if(i<2)foto('foto-mediathek');await finger('tipp',i%2?{x:363,y:116}:{x:70,y:520});await warte(5000)}
  await js(`for(const t of ['pointerdown','click'])removeEventListener(t,__oben,true);0`);assert(await gewaehlt(),'Bild kommt nicht an');await bis(()=>js(`/Rechnung bezahlen/.test((document.querySelector('#cap-t')||{}).value||'')`),15e3,'Aufgaben aus dem Foto');foto('foto-aufgaben');
  // Schließen hebt den Entwurf auf, er stünde sonst vor dem Text der nächsten Prüfung
  await js(`(t=>{t.value='';t.dispatchEvent(new Event('input',{bubbles:true}))})(document.querySelector('#cap-t'))`);await heute()});
await pruef('Kamera-Mimik: Erkennung lädt aus der App',async()=>{merke('Kamera: '+await js(`navigator.mediaDevices?navigator.mediaDevices.getUserMedia({video:true}).then(s=>{s.getTracks().forEach(t=>t.stop());return 'da'},e=>e.name):'keine Schnittstelle'`,8000).catch(()=>'fragt nach Erlaubnis'));if(await sieht(DARF,'com.apple.springboard'))await knopf(DARF,{app:'com.apple.springboard'});
  assert.equal(await js(`(async()=>{const V=await import(new URL('figur/mimik/vision_bundle.mjs',document.baseURI).href),P=new URL('figur/mimik/',document.baseURI).href;const m=await V.FaceLandmarker.createFromOptions({wasmLoaderPath:P+'vision_wasm_internal.js',wasmBinaryPath:P+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:P+'face_landmarker.task'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});m.close();return 'geladen'})()`,60e3),'geladen')});
await pruef('Links, Teilen, Kopieren',async()=>{
  await heute();const geh=h=>js(`(()=>{const a=document.createElement('a');a.href=${Q(h)};a.target='_blank';a.textContent='x';document.body.append(a);a.click();a.remove()})()`);
  await js(`window.zu=window.offen=0;const B=Capacitor.registerPlugin('Browser');B.addListener('browserFinished',()=>{window.zu=1});B.addListener('browserPageLoaded',()=>{window.offen=1});0`);await geh('https://www.telefonseelsorge.de/');await bis(()=>js('window.offen',3000),16e3,'').catch(()=>{});await warte(2500);foto('link');
  // Verdeckt der Browser Fluselo länger, legt iOS die App schlafen. Dann erst schließen, danach antwortet sie wieder.
  for(let i=0;i<10&&!await js('window.zu',3000).catch(()=>0);i++){await finger('tipp',{x:36,y:78});await warte(3000)}assert(await js('window.zu'),'Browser geht nicht zu');await geh('tel:08001110111');await warte(2000);foto('telefon');for(const x of ['Cancel|Abbrechen','OK'])if(await sieht(x))await knopf(x);await finger('vor');await warte(800);assert(await da('#nav'));
  await geh('webcal://example.org/x.ics');await warte(3500);foto('kalender-abo');const z=await finger('zustand',{app:'com.apple.mobilecal'});merke('Kalender-App nach webcal: '+z.andere+', Fluselo: '+z.app);for(const x of ['Cancel|Abbrechen','OK'])if(await sieht(x))await knopf(x);await finger('vor');await warte(1000);
  js(`navigator.share({title:'x',text:'Probe',url:'https://fluselo.pages.dev/'}).then(()=>window.teil='ok',e=>window.teil=e.name)`).catch(()=>{});await warte(9000);foto('teilen');for(let i=0;i<4&&!await js('window.teil');i++){await finger('tipp',{x:200,y:150});await warte(2500)}await bis(()=>js('window.teil'),6e3,'Teilen meldet sich zurück');assert.equal(await js('window.teil'),'AbortError');
  await js(`document.body.insertAdjacentHTML('beforeend','<button id="kop" style="position:fixed;z-index:9999;top:40%;left:20%;width:200px;height:80px">Kopieren</button>');document.querySelector('#kop').onclick=()=>navigator.clipboard.writeText('Hallo Probe').then(()=>window.kop='ok',e=>window.kop=e.name+': '+e.message);0`);await tipp('#kop');await bis(()=>js('window.kop'),4e3);const k=await js('window.kop');await js(`document.querySelector('#kop').remove()`);assert.equal(k,'ok')});
const erinnernAn=async()=>{await heute();if(await js('window.fokusPush.state()')==='on')return;await klick('pushon');await bis(async()=>{if(await js('window.fokusPush.state()')==='on')return true;if(await sieht(DARF,'com.apple.springboard'))await knopf(DARF,{app:'com.apple.springboard'})},20e3,'Erinnerungen sind an');await heute()};
await pruef('Erinnerung bei offener App wird angezeigt',async()=>{await erinnernAn();await js('window.fokusPush.test()');await warte(58e3);const gesehen=await bis(()=>sieht('.*Fluselo.*Erinnerungen.*|.*So sehen deine Erinnerungen aus.*','com.apple.springboard'),12e3,'Banner').catch(()=>false);foto('banner');assert(gesehen,'kein Banner bei offener App')});
await pruef('Fokus-Timer meldet sich, auch wenn die App beendet ist',async()=>{
  await erinnernAn();await klick('focus',{id:'t_bericht'});await warte(400);await klick('fmehr');await warte(300);await js(`document.querySelector('[data-act=fdur]').dataset.id='1'`);await tipp('[data-act=fdur][data-id="1"]');await bis(async()=>(await notif()).some(n=>/Fokus/.test(n.t)),8e3,'Ende ist geplant');await beende();await warte(40e3);await bis(()=>sieht('.*Fokuszeit.*','com.apple.springboard'),20e3,'Banner am Ende').then(()=>foto('fokus-banner'),e=>{console.log('  ! '+spawnSync('bash',['-c',`xcrun simctl spawn ${ID} log show --last 2m --style compact --predicate 'process == "SpringBoard" AND eventMessage CONTAINS "de.fluselo.app"' | grep -iE 'notif|banner|deliver|alert' | tail -25 | cut -c1-260`],{encoding:'utf8',timeout:100e3}).stdout.trim().replace(/\n/g,'\n  ! '));throw e});
  await knopf('.*Fokuszeit.*',{app:'com.apple.springboard',warten:4}).catch(()=>{});await finger('vor');await bereit();await bis(async()=>/Zeit um/.test(await text()),20e3,'Timer steht auf „Zeit um“');foto('fokus-ende')});
await pruef('Start ohne Server: alles da, Neues wird nachgetragen',async()=>{
  await js(`localStorage['probe.aus']='1'`);await beende();const t0=Date.now();await finger('start');await bis(async()=>/Bericht schreiben/.test(await js('document.body.innerText',3000)),40e3,'Stand vom Gerät');merke('Zu sehen nach höchstens '+(Date.now()-t0)+' ms');await warte(1500);await neu('Im Flugzeug notiert');assert(!(await titel()).includes('Im Flugzeug notiert'));foto('ohne-netz');await js(`localStorage.removeItem('probe.aus');dispatchEvent(new Event('online'))`);await bis(async()=>(await titel()).includes('Im Flugzeug notiert'),60e3,'kommt nach')});
await pruef('Dunkles Design und Bildschirm im Fokus-Timer',async()=>{await heute();sim('ui',ID,'appearance','dark');await warte(2000);assert.equal(await js(`matchMedia('(prefers-color-scheme:dark)').matches`),true);foto('dunkel');sim('ui',ID,'appearance','light');await warte(1200);foto('hell');
  const wach=()=>js(`Capacitor.registerPlugin('KeepAwake').isKeptAwake().then(r=>r.isKeptAwake)`),aus=[];
  await klick('focus',{id:'t_bericht'});await warte(500);await warte(1000);foto('fokus');if(!await wach())aus.push('Timer läuft');
  await finger('home');await warte(3000);await finger('vor');await warte(3000);if(!await wach())aus.push('nach der Rückkehr');
  await tipp('[data-act=fpause]');await warte(800);const p=await wach();await tipp('[data-act=fpause]');await warte(800);if(!await wach())aus.push('nach der Pause');await heute();const z=await wach();merke('Bildschirm bleibt an: Pause '+p+', beendet '+z);
  assert.deepEqual([aus,p,z],[[],false,false])});
const SB='com.apple.springboard',jetztInfo=()=>js(`Capacitor.registerPlugin('Jetzt').info()`),nurBericht=async()=>{await heute();await js(`(()=>{const d=JSON.parse(localStorage['probe.db']);for(const [k,x] of Object.entries(d))if(x.kind==='task'&&k!=='t_bericht')delete d[k];d.t_bericht={...d.t_bericht,done:false,steps:[{t:'Datei öffnen',d:true},{t:'Drei Punkte tippen',d:false},{t:'Absatz schreiben',d:false}]};localStorage['probe.db']=JSON.stringify(d)})()`);await beende();await starte();
  await bis(async()=>(await jetztInfo()).gelesen,8e3,'gemeinsamer Schlüsselbund lässt sich lesen');await warte(2000)};
await pruef('Sperrbildschirm zeigt den Fokus-Timer',async()=>{
  await nurBericht();await klick('focus',{id:'t_bericht'});await bis(async()=>(await jetztInfo()).timer===1,10e3,'Timer läuft auch bei iOS');await finger('sperren');await warte(4000);
  // Auf einem langsamen Mac zeichnet iOS den Timer erst nach einer Weile
  await bis(()=>sieht('.*Bericht schreiben.*',SB),40e3,'Timer steht auf dem Sperrbildschirm');foto('sperrbildschirm');
  await finger('home');await warte(1500);await finger('vor');await warte(1500);await heute();await bis(async()=>(await jetztInfo()).timer===0,10e3,'Timer verschwindet nach dem Beenden')});
await pruef('Widget auf dem Home-Bildschirm: zeigt den Schritt, Abhaken kommt an',async()=>{
  // Wie von Hand hinlegen. Solange die Symbole wackeln, findet XCTest keine Knöpfe, deshalb notfalls nach Stelle tippen.
  const drueck=async(re,x,y)=>{if(!re||!(await finger('knopf',{text:re,app:SB,warten:4})).ok)await finger('tipp',{x,y});await warte(2500)};
  // SpringBoard ist der Home-Bildschirm selbst. Startet er beim Ablegen neu, steht hier eine andere Nummer und womit er ausgestiegen ist.
  const board=()=>(sim('spawn',ID,'launchctl','list').split('\n').find(l=>/com\.apple\.SpringBoard$/.test(l))||'').trim().split(/\s+/).slice(0,2).join(' Status ');
  const lege=async was=>{const vorher=board();await finger('home');await warte(2000);await finger('home');await warte(2000);await finger('lang',{x:200,y:560});await drueck('',71,33);foto('widget-bearbeiten');
    await drueck('Widget hinzufügen|Add Widget',110,90);await warte(3000);await drueck('',200,176);await finger('text',{text:was,app:SB});await warte(4000);await drueck('',150,254);foto('widget-auswahl-'+was);
    await drueck('.*Widget hinzufügen|.*Add Widget',200,800);await warte(10000);const nachher=board();merke(`${was} abgelegt, Home-Bildschirm vorher ${vorher}, nachher ${nachher}`);if(vorher!==nachher)await warte(20e3);await finger('home');await warte(4000);foto('widget-'+was);return vorher===nachher&&nachher};
  const zuSehen=async()=>{for(let i=0;i<4;i++){if(await sieht('.*Bericht schreiben.*',SB))return true;await finger('seite');await warte(2500)}return false};
  await nurBericht();const heil=await lege('Fluselo');let da1=await zuSehen();
  if(!da1){await finger('vor');await bereit();merke('Fluselo meldet: '+Q(await jetztInfo()));const apple=heil||await lege('Reminders');if(!heil)merke('Zum Vergleich ein Widget von Apple: Home-Bildschirm '+(apple?'bleibt heil':'steigt auch aus'));await lege('Fluselo');da1=await zuSehen();
    // Der Simulator auf Intel-Macs stürzt beim Ablegen in Apples Wellen-Animation ab (SBHRippleSimulation), auch bei Apples eigenen Widgets. Nur dann zählt es nicht als Fehler von Fluselo.
    if(!da1&&!apple)throw Object.assign(new Error('Der Simulator stürzt beim Ablegen jedes Widgets ab, auch bei dem von Apple. Geht nur auf einem echten iPhone.'),{offen:true})}
  foto('widget');assert(da1,'Widget zeigt die Aufgabe nicht');await knopf('Schritt abhaken.*',{app:SB});await warte(4000);foto('widget-abgehakt');assert(!await sieht('Schritt abhaken: Drei Punkte tippen',SB),'Haken im Widget wirkt nicht');
  await finger('vor');await bis(async()=>(await db()).t_bericht.steps[1].d,10e3,'Haken kommt in Fluselo an')});
await pruef('Abmelden räumt auf',async()=>{await heute();await js(`localStorage['probe.neu']='1'`);js('window.fokusAccount.signOut()').catch(()=>{});await warte(3000);await bis(()=>js(`!!document.querySelector('#gate h1')`,4000),30e3,'Anmeldeseite');assert.deepEqual([await notif(),await angekommen()],[[],[]],'keine Erinnerungen mehr');await tipp('#g-mail');await bis(async()=>(await tastatur()).ok,8e3,'Tastatur');await warte(700);foto('anmelden')});
if(NUR)NUR.test=()=>true;
await pruef('Kein Absturz',async()=>{const o=homedir()+'/Library/Logs/DiagnosticReports',alle=existsSync(o)?readdirSync(o):[],l=alle.filter(f=>/^(App|FluseloWidget)-.*\.ips$/.test(f));for(const f of [...l.slice(0,2),...alle.filter(f=>/^SpringBoard-.*\.ips$/.test(f)).slice(0,1)]){
  // Kurz: womit und wo es ausgestiegen ist, die ganzen Berichte sind zu lang fürs Protokoll
  const x=JSON.parse(readFileSync(o+'/'+f,'utf8').split('\n').slice(1).join('\n')),th=x.threads[x.faultingThread]||{frames:[]};
  console.log('  · '+f+': '+JSON.stringify(x.exception)+' '+JSON.stringify(x.termination||{})+' '+JSON.stringify(x.asi||{}).slice(0,800));
  for(const z of th.frames.slice(0,30))console.log('    '+(x.usedImages[z.imageIndex]||{}).name+' '+(z.symbol||z.imageOffset))}
  console.log('  · Absturzberichte: '+alle.map(f=>f.replace(/-20.*/,'')).join(', '));assert.deepEqual(l,[])});

await finger('ende').catch(()=>{});console.log(`\n${gut} gut, ${schlecht.length} nicht: ${schlecht.join(' · ')}${ungeprueft.length?`\n${ungeprueft.length} nicht prüfbar: ${ungeprueft.join(' · ')}`:''}`);
// Erst beenden, wenn alles im Protokoll steht, sonst fehlen die letzten Zeilen
process.stdout.write('',()=>process.exit(schlecht.length?1:0));
