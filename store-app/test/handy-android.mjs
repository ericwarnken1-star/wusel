/* Bedient die echte App im Android-Emulator wie ein Mensch (echte Tipps, Tastatur, Zurück-Taste) und schaut ihr über die Fernwartung der Webansicht zu.
   Aufruf: node test/handy-android.mjs <neu.apk> [alt.apk]   Beide vorher mit handy-einbauen.mjs zum Probe-Bau gemacht. NUR=Text prüft nur passende Punkte. */
import {execFileSync,spawnSync} from 'node:child_process';import {writeFileSync,mkdirSync} from 'node:fs';import assert from 'node:assert/strict';
const APP='de.fluselo.app',[NEU,ALT]=process.argv.slice(2),NUR=process.env.NUR;mkdirSync('fotos',{recursive:true});
const warte=ms=>new Promise(r=>setTimeout(r,ms));
const adb=(...a)=>execFileSync('adb',a,{encoding:'utf8',maxBuffer:2e8,timeout:180e3}),sh=c=>{const r=spawnSync('adb',['shell',c],{encoding:'utf8',maxBuffer:2e8,timeout:180e3});return ((r.stdout||'')+(r.stderr||'')).replace(/\r/g,'')};
const bis=async(f,ms=15e3,was='')=>{const E=Date.now()+ms;let l;for(;;){try{l=await f();if(l)return l}catch(e){l=e}if(Date.now()>E)throw new Error('Nicht eingetreten: '+(was||f)+(l instanceof Error?' ('+l.message+')':''));await warte(300)}};
const pid=()=>sh('pidof '+APP).trim().split(/\s+/)[0];

/* ---- Fernwartung der Webansicht ---- */
let ws=null,nr=0;const offen=new Map(),fehler=[];
// Nach neuer Schriftgröße baut Android das Fenster neu auf. Trifft die Verbindung noch die alte Seite, schließt sie sich gleich wieder: neu verbinden.
// Bleibt sie offen und antwortet nicht, hängt die App wirklich, und das bleibt ein Fehler.
async function verbinde(mal=0){
  if(ws)try{ws.close()}catch{}ws=null;
  const url=await bis(async()=>{const p=pid();if(!p)return;adb('forward','tcp:9333','localabstract:webview_devtools_remote_'+p);
    const l=await(await fetch('http://127.0.0.1:9333/json',{signal:AbortSignal.timeout(4000)})).json();return (l.find(x=>x.type==='page'&&/^https:\/\/localhost/.test(x.url))||{}).webSocketDebuggerUrl},60e3,'Webansicht erreichbar');
  ws=new WebSocket(url);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=()=>no(new Error('Fernwartung'))});
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const o=offen.get(m.id);offen.delete(m.id);if(o)m.error?o[1](new Error(m.error.message)):o[0](m.result)}
    else if(m.method==='Runtime.exceptionThrown'){const d=m.params.exceptionDetails;fehler.push((d.exception&&d.exception.description||d.text).slice(0,300))}};
  const w=ws,zu=new Promise(f=>{w.onclose=()=>f('zu')});
  if(await Promise.race([cdp('Runtime.enable'),zu])==='zu'){if(mal>=4)throw new Error('Fernwartung schließt sich immer wieder');console.log('  · Fenster wurde gerade neu aufgebaut, verbinde noch mal');await warte(1000);return verbinde(mal+1)}
}
const cdp=(method,params={})=>new Promise((ok,no)=>{const id=++nr;offen.set(id,[ok,no]);ws.send(JSON.stringify({id,method,params}));setTimeout(()=>{if(offen.delete(id))no(new Error('Keine Antwort auf '+method))},20e3)});
/* Keine Antwort: Hängt die App oder nur die Fernwartung? Eine zweite Verbindung klärt es. Nur wenn die antwortet, geht es damit weiter. */
async function haengt(x){
  const zustand=ws&&ws.readyState,t=Date.now();let app='antwortet';try{await verbinde()}catch(e){app='hängt ('+e.message+')'}
  console.log(`  ! Keine Antwort auf ${x.slice(0,70).replace(/\s+/g,' ')} … Alte Verbindung: ${zustand}, App über neue Verbindung: ${app} nach ${Date.now()-t} ms`);
  console.log(sh('top -H -b -n 1 -m 8 -o PID,%CPU,CMD,THREAD | tail -9')+sh("logcat -d -t 400 | grep -iE 'chromium|cr_|webview|fluselo|lowmemory|am_kill|Network' | tail -25").replace(/^/gm,'    '));
  if(app!=='antwortet')throw new Error('App hängt')}
const js=async(x,geste=false,noch=true)=>{let r;try{r=await cdp('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true,userGesture:geste})}catch(e){if(!noch||!/Keine Antwort/.test(e.message))throw e;await haengt(x);return js(x,geste,false)}
  if(r.exceptionDetails)throw new Error((r.exceptionDetails.exception||{}).description||r.exceptionDetails.text);return r.result.value};
const Q=JSON.stringify,text=()=>js('document.body.innerText'),da=sel=>js(`!!document.querySelector(${Q(sel)})`),notif=()=>js(`Capacitor.registerPlugin('LocalNotifications').getPending().then(r=>r.notifications.map(n=>({t:n.title,at:n.schedule&&n.schedule.at,k:(n.extra||{}).key})))`);
const db=()=>js(`JSON.parse(localStorage['probe.db'])`),titel=async()=>Object.values(await db()).filter(x=>x.kind==='task').map(x=>x.title),hat=async t=>(await titel()).some(x=>x.toLowerCase().startsWith(t.toLowerCase())); // die Bildschirmtastatur schreibt Wörter manchmal groß
// Vor dem Beenden kurz in den Hintergrund: Sofort beendet, verliert die Webansicht die letzten Sekunden ihres Speichers
const starte=async(frisch=true)=>{if(frisch){sh('input keyevent HOME');await warte(2000);sh('am force-stop '+APP)}sh(`am start -W -n ${APP}/.MainActivity`);await verbinde();await bis(()=>js(`!!document.querySelector('#nav')&&!document.querySelector('#gate')`),40e3,'App ist gestartet');await warte(1200)};
/* Prozess beenden wie Android bei wenig Speicher: Wecker bleiben dabei bestehen, anders als bei „Beenden erzwingen“ */
const toete=async()=>{sh('input keyevent HOME');await warte(1500);const p=pid();if(p)sh('kill -9 '+p);await warte(800);assert(!pid(),'App ließ sich nicht beenden')};

/* ---- Bildschirm ---- */
const vorn=()=>(sh('dumpsys activity activities').match(/(?:topResumedActivity|mResumedActivity|ResumedActivity)[=:]\s*ActivityRecord\{\S+ \S+ (\S+)/)||[])[1]||'';
const tastatur=()=>/mInputShown=true/.test(sh('dumpsys input_method'));
// Wo die Webansicht auf dem Bildschirm liegt. Je nach Android beginnt sie unter der Statusleiste oder ganz oben.
function lage(){
  const z=sh('dumpsys activity '+APP+'/.MainActivity').split('\n'),st=[];
  for(const l of z){const m=/^(\s+)([\w.$]+)\{\S+ \S+ \S+ (-?\d+),(-?\d+)-(-?\d+),(-?\d+)/.exec(l);if(!m)continue;const t=m[1].length;while(st.length&&st.at(-1).t>=t)st.pop();
    const o=st.at(-1)||{x:0,y:0},k={t,x:o.x+ +m[3],y:o.y+ +m[4],b:m[5]-m[3],h:m[6]-m[4]};st.push(k);if(/WebView/.test(m[2]))return k}
  return {x:0,y:0,b:0,h:0};
}
let L=null,tippOrt='';
const stelle=(sel,t='')=>js(`(async()=>{const s=${Q(sel)},t=${Q(t)};let e;for(let i=0;i<40&&!e;i++){e=[...document.querySelectorAll(s)].find(e=>e.getClientRects().length&&(!t||(e.innerText||e.value||'').includes(t)));if(!e)await new Promise(r=>setTimeout(r,200))}
  if(!e)return null;e.scrollIntoView({block:'center',behavior:'instant'});
  // Das Fenster fährt beim Öffnen 40 Punkte hoch. Malt der Emulator gerade keine Bilder, steht es still und liegt trotzdem noch zu tief: auf das Ende der Bewegung warten.
  const fahrt=[];for(let v=e;v;v=v.parentElement)fahrt.push(...v.getAnimations().filter(a=>a.playState==='running'&&a.effect.getComputedTiming().endTime<5e3));await Promise.race([Promise.allSettled(fahrt.map(a=>a.finished)),new Promise(r=>setTimeout(r,8e3))]);let r=e.getBoundingClientRect();for(let i=0,ruhig=0;i<20&&ruhig<2;i++){await new Promise(r=>setTimeout(r,150));const n=e.getBoundingClientRect();ruhig=n.top===r.top&&n.left===r.left?ruhig+1:0;r=n}const x=r.left+r.width/2,y=r.top+r.height/2,o=document.elementFromPoint(x,y);
  return {x,y,b:innerWidth,h:innerHeight,frei:!!o&&(e.contains(o)||o.contains(e)||(e.labels&&[...e.labels].some(l=>l.contains(o)))),drauf:o?o.outerHTML.slice(0,120):'nichts'}})()`);
async function tipp(sel,t,nochmal){
  // Verdeckt? Eine Meldung geht von selbst weg, und manchmal zeichnet Fluselo gerade neu. Bleibt es verdeckt, ist es ein Fehler.
  let p=await stelle(sel,t);if(p&&!p.frei){await warte(4000);p=await stelle(sel,t)}assert(p,`„${sel}${t?' '+t:''}“ gibt es gerade nicht`);assert(p.frei,`„${sel}“ ist verdeckt von ${p.drauf}`);
  L=lage();const f=(L.b||sizeX)/p.b;tippOrt=`x ${Math.round(p.x)}, y ${Math.round(p.y)}, Seite ${p.b}×${p.h}, Webansicht ${L.x},${L.y} ${L.b}×${L.h}`;await js(`window.__tipp=0;addEventListener('click',e=>{window.__tipp=String((e.target.closest('button,a,label,input')||e.target).outerHTML).slice(0,120)},{capture:true,once:true});0`);sh(`input tap ${Math.round(L.x+p.x*f)} ${Math.round(L.y+p.y*f)}`);
  // Der Emulator verschluckt manchmal einen Tipp. Ein Mensch tippt dann noch mal.
  if(!nochmal&&vorn().includes(APP)&&!await bis(()=>js('window.__tipp'),4e3).catch(()=>0)&&vorn().includes(APP)){merke(`Tipp auf „${sel}“ kam nicht an, noch mal`);return tipp(sel,t,true)}
  await warte(700);
  // Das Plus-Fenster holt die Tastatur von selbst und rutscht dabei hoch. Auf dem Emulator kommt sie manchmal erst nach Sekunden, ein Tipp dazwischen träfe daneben.
  if(sel==='[data-act=capture]')await bis(tastatur,4e3).catch(()=>0);
}
const knoten=()=>{sh('uiautomator dump /sdcard/u.xml');const x=sh('cat /sdcard/u.xml');return [...x.matchAll(/<node [^>]*>/g)].map(m=>{const a=Object.fromEntries([...m[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(y=>[y[1],y[2].replace(/&amp;/g,'&').replace(/&quot;/g,'"')])),z=(a.bounds||'').match(/\d+/g)||[];return {t:a.text||a['content-desc']||'',id:a['resource-id']||'',p:a.package,x:(+z[0]+ +z[2])/2,y:(+z[1]+ +z[3])/2}})};
const systemTipp=async(re,ms=12e3)=>{const k=await bis(()=>knoten().find(k=>re.test(k.t)||re.test(k.id)),ms,'Systemfenster mit '+re);sh(`input tap ${Math.round(k.x)} ${Math.round(k.y)}`);await warte(1000);return k};
const zurueck=async()=>{sh('input keyevent BACK');await warte(900)},tippe=async t=>{const wert=()=>js(`(document.activeElement||{}).value||''`);if(!await bis(tastatur,5e3).catch(()=>0)){merke('Tastatur kam nicht, noch mal ins Feld getippt');await tipp((await da('#cap-t'))?'#cap-t':'#'+await js('document.activeElement.id'));await bis(tastatur,8e3,'Tastatur ist da')}// Der Emulator verschluckt beim Tippen manchmal Buchstaben
  for(let i=0;i<3;i++){const vor=await wert();sh(`input text '${t.replace(/ /g,'%s')}'`);await warte(700);if((await wert()).toLowerCase()===(vor+t).toLowerCase())return;await js(`(()=>{const e=document.activeElement;e.value=${Q(vor)};e.dispatchEvent(new Event('input',{bubbles:true}))})()`)}throw new Error('Tippen kommt nicht an: '+await wert())};
const fotos=[];const foto=n=>{const f='fotos/'+String(fotos.length+1).padStart(2,'0')+'-'+n+'.png';try{writeFileSync(f,execFileSync('adb',['exec-out','screencap','-p'],{maxBuffer:1e8}));fotos.push(f)}catch{}};
/* Zurück auf „Heute“, nichts offen */
async function heute(){if(!vorn().includes(APP)){sh(`am start -n ${APP}/.MainActivity`);await warte(1500)}if(!ws||ws.readyState!==1)await verbinde();if(tastatur())await zurueck();
  await js(`(()=>{const k=(a,o={})=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()};if(document.querySelector('#focus.on'))k('fclose');if(document.querySelector('#layer').firstChild)k('close');k('tab',{id:'today'})})()`);await warte(500)}
const klick=(a,o={})=>js(`(()=>{const b=document.createElement('button');b.dataset.act=${Q(a)};Object.assign(b.dataset,${Q(o)});document.body.append(b);b.click();b.remove()})()`,true);
const neu=async t=>{await heute();await tipp('[data-act=capture]');await tipp('#cap-t');await tippe(t);await tipp('[data-act=capsave]');await bis(()=>js(`!document.querySelector('#cap-t')`),5e3,'Fenster zu')};

/* ---- Prüfungen ---- */
let gut=0;const schlecht=[],hinweis=[];
async function pruef(name,f){
  if(NUR&&!name.includes(NUR))return;const n=fehler.length;
  try{await f();const neu=fehler.slice(n);if(neu.length)throw new Error('JavaScript-Fehler: '+neu.join(' | '));gut++;console.log('✓ '+name)}
  catch(e){schlecht.push(name);console.log('✗ '+name+'\n    '+String(e&&e.message||e).split('\n').slice(0,6).join('\n    '));merke('Letzter Tipp traf: '+await js('window.__tipp').catch(()=>'?')+' ('+tippOrt+')');foto('FEHLER-'+name.replace(/[^a-zA-Z0-9]+/g,'-').slice(0,40));
    // Aufräumen, damit die nächste Prüfung nicht wegen dieser hier scheitert
    sh('cmd connectivity airplane-mode disable');await js(`localStorage.removeItem('probe.aus');dispatchEvent(new Event('online'))`).catch(()=>{});await warte(1500)}
}
const merke=t=>{hinweis.push(t);console.log('  · '+t)};

// Direkt nach dem Start nimmt der Emulator das manchmal noch nicht an
await bis(()=>{adb('wait-for-device');return adb('root')},90e3,'Emulator nimmt Befehle an');await warte(3000);adb('wait-for-device');
const sizeX=+(sh('wm size').match(/(\d+)x\d+/)||[0,1080])[1];
sh('settings put global hide_error_dialogs 1');sh('settings put secure show_ime_with_hard_keyboard 1');sh('settings put system screen_off_timeout 1800000');sh('svc power stayon true');sh('wm dismiss-keyguard');sh('logcat -G 16M');sh('logcat -c');
console.log('Android '+sh('getprop ro.build.version.release').trim()+', Webansicht '+((sh('dumpsys webviewupdate').match(/Current WebView package[^)]*\)/)||[''])[0]));

const wecker=()=>new Set([...sh('dumpsys alarm').matchAll(/(?:RTC_WAKEUP|RTC|ELAPSED\w*) #\d+: Alarm\{(\w+) [^}]*de\.fluselo\.app/g)].map(m=>m[1])).size;
let vorher=null;
if(ALT)await pruef('Update von der alten Version: nichts geht verloren',async()=>{
  sh('pm uninstall '+APP);adb('install','-r',ALT);await starte();const v=await js(`Capacitor.registerPlugin('App').getInfo().then(i=>i.version)`);merke('Alte Version: '+v);
  const T=new Date(Date.now()+40*60e3),hm=String(T.getHours()).padStart(2,'0')+':'+String(T.getMinutes()).padStart(2,'0');
  await neu('Vor dem Update '+(T.getDate()===new Date().getDate()?'':'morgen ')+hm);await bis(async()=>hat('Vor dem Update'),8e3,'Aufgabe beim Server');
  if(await da('#push-offer [data-act=pushon]'))await tipp('#push-offer [data-act=pushon]');else await klick('pushon');
  await systemTipp(/permission_allow_button$/);await bis(async()=>(await notif()).length,15e3,'Erinnerungen geplant');
  // Eine Aufgabe ohne Netz: Sie liegt nur auf dem Handy, wenn das Update kommt
  await js(`localStorage['probe.aus']='1'`);await neu('Ohne Netz notiert');await warte(1500);foto('alt-vor-update');
  vorher={ls:await js(`JSON.stringify({...localStorage})`),db:await db(),n:await notif(),v};
  assert(!await hat('Ohne Netz notiert'),'darf noch nicht beim Server sein');
  await toete();const w1=wecker();adb('install','-r',NEU);await warte(3000);const w2=wecker();merke(`Wecker vor dem Update: ${w1}, danach ohne Öffnen: ${w2}, geplante Erinnerungen: ${vorher.n.length}`);
  sh(`am start -W -n ${APP}/.MainActivity`);await verbinde();await bis(()=>js(`!!document.querySelector('#nav')&&!document.querySelector('#gate')`),40e3,'neue Version startet');await warte(2500);foto('neu-nach-update');
  assert.notEqual(await js(`Capacitor.registerPlugin('App').getInfo().then(i=>i.version)`),v);
  const t=await text();assert.match(t,/Vor dem Update/i);assert.match(t,/Ohne Netz notiert/i);
  await js(`localStorage.removeItem('probe.aus');dispatchEvent(new Event('online'))`);await bis(async()=>hat('Ohne Netz notiert'),30e3,'offline Notiertes kommt nach');
  const nach=await db();for(const [k,x] of Object.entries(vorher.db)){assert(nach[k],k+' fehlt nach dem Update');if(x.kind==='task')assert.deepEqual([nach[k].title,nach[k].plan,nach[k].slot,!!nach[k].done,nach[k].steps],[x.title,x.plan,x.slot,!!x.done,x.steps],k)}
  assert(nach.profile.xp>=vorher.db.profile.xp,'Punkte');assert.deepEqual(nach.profile.rewards,vorher.db.profile.rewards);assert.equal(nach.profile.buddy.name,'Mia');
  assert.equal(await js(`window.fokusPush.state()`),'on','Erinnerungen bleiben an');const n=await bis(async()=>{const n=await notif();return n.length>=vorher.n.length&&n},15e3,'Erinnerungen neu geplant');merke('Erinnerungen nach dem Update: '+n.length);
  assert.equal(n.filter(x=>/^In 5 Min.*Vor dem Update/i.test(x.t)).length,1,'nicht doppelt: '+Q(n.map(x=>x.t)))});
else{sh('pm uninstall '+APP);adb('install','-r',NEU)}
if(schlecht.length)adb('install','-r',NEU); // sonst würde der Rest die alte Version prüfen
if(schlecht.length||!pid()||!ws)await starte();

await pruef('Nichts geht nach draußen: alles liegt in der App',async()=>{
  const r=await js(`performance.getEntriesByType('resource').map(e=>e.name).filter(u=>!/^(https:\\/\\/localhost|blob:|data:)/.test(u))`);assert.deepEqual(r,[])});

await pruef('Zurück-Taste schließt erst Offenes und geht dann raus',async()=>{
  await heute();await tipp('#nav [data-id=tasks]');await tipp('[data-act=capture]');assert(await da('#cap-t'));await warte(1500);if(tastatur())await zurueck();await zurueck();assert(!await da('#cap-t'),'Fenster geht zu');assert(vorn().includes(APP));
  await zurueck();assert.equal(await js(`document.querySelector('#nav [data-id=today]').getAttribute('aria-current')`),'page');assert(vorn().includes(APP),'erst zurück zu Heute');
  const p=pid();await zurueck();await bis(()=>!vorn().includes(APP),4e3,'dann raus').catch(async e=>{throw new Error(e.message+', vorn ist '+vorn()+', offen: '+await js(`['#layer','.lvlup','#tour','#focus.on'].filter(s=>{const x=document.querySelector(s);return x&&(x.firstChild||s!=='#layer'&&s!=='#tour')}).join(' ')`))});assert.equal(pid(),p,'läuft im Hintergrund weiter');sh(`am start -n ${APP}/.MainActivity`);await warte(1200);assert(vorn().includes(APP))});
await pruef('Zurück-Taste im Fokus-Timer vor dem Start',async()=>{
  await heute();await klick('focus',{id:'t_bericht'});await warte(600);assert(await da('#focus.on'));await zurueck();const raus=!vorn().includes(APP),offen=await da('#focus.on');assert(!raus&&!offen,raus?'verlässt die App, statt die Auswahl zu schließen':'Timer bleibt offen')});
await pruef('Zurück-Taste bei Rechtstexten',async()=>{
  await heute();await klick('profile');await warte(500);await js(`[...document.querySelectorAll('a[href="datenschutz.html"]')].length||0`);
  await js(`(()=>{const a=document.createElement('a');a.href='datenschutz.html';document.body.append(a);a.click();a.remove()})()`,true);await warte(900);assert(await da('#nativ-recht'));foto('rechtstext');await zurueck();assert(!await da('#nativ-recht'));assert(vorn().includes(APP))});

await pruef('Tastatur: Feld und Knopf bleiben sichtbar, danach passt alles wieder',async()=>{
  await heute();const h0=await js('innerHeight');await tipp('[data-act=capture]');await tipp('#cap-t');await bis(tastatur,6e3,'Tastatur kommt');await warte(800);foto('tastatur-neu');
  const r=await js(`(()=>{const v=visualViewport,b=document.querySelector('#cap-t').getBoundingClientRect(),k=document.querySelector('[data-act=capsave]').getBoundingClientRect();return {vh:v.height,vo:v.offsetTop,ih:innerHeight,feld:[b.top,b.bottom],knopf:[k.top,k.bottom]}})()`);merke('Höhe '+h0+' → sichtbar '+Math.round(r.vh)+', Feld bis '+Math.round(r.feld[1])+', Knopf bis '+Math.round(r.knopf[1]));
  assert(r.vh<h0-150,'Webansicht weiß nichts von der Tastatur');assert(r.feld[0]>=r.vo-1&&r.feld[1]<=r.vo+r.vh+1,'Feld verdeckt');
  await tippe('Mama anrufen morgen 18 Uhr');assert.match(await js(`document.querySelector('#cap-when').textContent`),/Mama anrufen → morgen um 18:00/i);
  await tipp('[data-act=capsave]');await bis(async()=>hat('Mama anrufen'),8e3);if(tastatur())await zurueck();await warte(600);assert.equal(await js('innerHeight'),h0,'Höhe danach')});
await pruef('Tastatur: Feld im Fokus-Timer und im Chat bleibt sichtbar',async()=>{
  const sichtbar=async s=>{await tipp(s);await bis(tastatur,6e3,'Tastatur kommt');await warte(900);const r=await js(`(()=>{const v=visualViewport,b=document.querySelector(${Q(s)}).getBoundingClientRect();return [b.top-v.offsetTop,v.height-(b.bottom-v.offsetTop)]})()`);assert(r[0]>=-1&&r[1]>=-1,s+' verdeckt: '+r)};
  await heute();await klick('focus',{id:'t_bericht'});await warte(500);await sichtbar('#focus [name=p]');foto('tastatur-fokus');await zurueck();await heute();
  await js(`localStorage['probe.ki']='1'`);await starte();await starte();await klick('coach');await warte(700);if(await da('#coach-in')){await sichtbar('#coach-in');foto('tastatur-chat');await tippe('Hallo');sh('input keyevent ENTER');await bis(async()=>/Fang mit einem kleinen Schritt an/.test(await text()),10e3,'Antwort im Chat')}else throw new Error('Chat fehlt')});

await pruef('Text im Plus-Fenster überlebt Zurück-Taste und Wegwischen',async()=>{
  await heute();await tipp('[data-act=capture]');await tipp('#cap-t');await tippe('Halber Gedanke');if(tastatur())await zurueck();await zurueck();await tipp('[data-act=capture]');const a=await js(`document.querySelector('#cap-t').value`);
  if(!a){await tipp('#cap-t');await tippe('Halber Gedanke')}await warte(400);await toete();await starte(false);await tipp('[data-act=capture]');const b=await js(`document.querySelector('#cap-t').value`);assert.deepEqual([a,b].map(x=>x.toLowerCase()),['halber gedanke','halber gedanke'],'nach Zurück / nach dem Beenden durch Android');
  // Schließen hebt den Entwurf auf. Für die nächsten Prüfungen muss das Feld leer sein.
  await js(`(t=>{t.value='';t.dispatchEvent(new Event('input',{bubbles:true}))})(document.querySelector('#cap-t'))`);await heute();assert.equal(await js(`localStorage.getItem('fluselo.entwurf')`),null)});

await pruef('Mikrofon: Nein wird verstanden, Ja hört zu und lässt sich stoppen',async()=>{
  sh(`pm revoke ${APP} android.permission.RECORD_AUDIO`);sh(`pm clear-permission-flags ${APP} android.permission.RECORD_AUDIO user-set user-fixed`);await starte();await tipp('[data-act=capture]');if(tastatur())await zurueck();
  await tipp('#mic');await systemTipp(/permission_deny(_and_dont_ask_again)?_button$/);await bis(()=>da('.toast'),5e3,'Hinweis');merke('Bei Nein: '+await js(`document.querySelector('.toast').innerText`));
  await tipp('#mic');await systemTipp(/permission_allow_foreground_only_button$|permission_allow_button$/);await warte(1500);const kann=await js(`Capacitor.registerPlugin('SpeechRecognition').available().then(r=>r.available)`);const t=await js(`document.querySelector('#mic').innerText`);foto('mikrofon');merke(`Spracherkennung vorhanden: ${kann}, Knopf: ${t}`);
  if(kann){assert.match(t,/Ich höre zu|Moment/);if(/höre/.test(t))await tipp('#mic');await bis(async()=>/Einsprechen/.test(await js(`document.querySelector('#mic').innerText`)),4e3,'Stopp wirkt');
    await tipp('#mic');await bis(async()=>/Einsprechen/.test(await js(`document.querySelector('#mic').innerText`)),25e3,'hört bei Stille von selbst auf')}
  else assert.match(await js(`(document.querySelector('.toast')||{}).innerText||''`),/Einsprechen klappt|Tipp es/)});

await pruef('Kamera: Foto vom Zettel aufnehmen',async()=>{
  sh(`pm grant ${APP} android.permission.CAMERA`);await heute();await tipp('[data-act=capture]');if(tastatur())await zurueck();const l=await js(`[...document.querySelectorAll('#layer input[type=file]')].map(i=>i.id+(i.hasAttribute('capture')?' Kamera':''))`);merke('Foto-Felder: '+l.join(', '));
  const p=await stelle('#layer label:has(input[type=file])');assert(p,'kein Foto-Knopf');await tipp('#layer label:has(input[type=file])');await warte(2500);const w=vorn();foto('foto-aufnehmen');merke('Es öffnet sich: '+w);await zurueck();if(!vorn().includes(APP))await zurueck();assert(/camera/i.test(w),'öffnet keine Kamera: '+w)});
await pruef('Kamera-Mimik: Bild kommt an, Kamera geht wieder aus',async()=>{
  const r=await js(`(async()=>{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}}),t=s.getVideoTracks()[0],v=document.createElement('video');v.muted=true;v.srcObject=s;await v.play();await new Promise(r=>setTimeout(r,800));const b=[v.videoWidth,v.videoHeight,t.readyState];s.getTracks().forEach(t=>t.stop());return [...b,t.readyState]})()`,true);assert(r[0]>0);assert.deepEqual(r.slice(2),['live','ended']);
  const m=await js(`(async()=>{const V=await import(new URL('figur/mimik/vision_bundle.mjs',document.baseURI).href),P=new URL('figur/mimik/',document.baseURI).href;const m=await V.FaceLandmarker.createFromOptions({wasmLoaderPath:P+'vision_wasm_internal.js',wasmBinaryPath:P+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:P+'face_landmarker.task'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});m.close();return 'geladen'})()`);assert.equal(m,'geladen')});

await pruef('Kalender: Termin-Fenster der Kalender-App öffnet sich',async()=>{
  await heute();await klick('cal',{id:'t_arzt'});await warte(500);foto('kalender-fenster');merke('Knöpfe: '+await js(`[...document.querySelectorAll('[data-act=calgo]')].map(b=>b.innerText+(b.classList.contains('pri')?' (Haupt)':'')).join(', ')`));
  await tipp('[data-act=calgo][data-id=ics]');await warte(4000);const w=vorn();foto('kalender-app');merke('Es öffnet sich: '+w);assert.match(sh('logcat -d -s ActivityTaskManager'),/act=android\.intent\.action\.INSERT dat=content:\/\/com\.android\.calendar/,'neuer Termin');
  if(w.includes(APP)){merke('Keine Kalender-App: '+await js(`(document.querySelector('.toast')||{}).innerText||''`))}else{const k=knoten().map(k=>k.t).filter(Boolean);merke('Dort steht: '+k.slice(0,14).join(' | '));await zurueck();for(let i=0;i<3&&!vorn().includes(APP);i++)await zurueck();assert(vorn().includes(APP),'zurück in Fluselo')}});

await pruef('Kalender lesen: Termine vom Handy stehen auf „Heute“',async()=>{
  // Ein echter Kalender auf dem Gerät mit einem Termin, der gerade läuft, und einem ganztägigen
  const U='content://com.android.calendar/',sync='?caller_is_syncadapter=true\\&account_name=probe\\&account_type=LOCAL',n=Date.now(),d=new Date(),utc=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
  merke('Anlegen: '+sh(`content insert --uri ${U}calendars${sync} --bind account_name:s:probe --bind account_type:s:LOCAL --bind name:s:Probe --bind calendar_displayName:s:Probekalender --bind calendar_access_level:i:700 --bind ownerAccount:s:probe --bind visible:i:1 --bind sync_events:i:1`).trim());
  const id=/_id=(\d+)/.exec(sh(`content query --uri ${U}calendars --projection _id:account_name`).split('\n').find(l=>/account_name=probe/.test(l))||'')?.[1];assert(id,'Kalender ließ sich nicht anlegen');
  const ev=(t,a,b,x)=>sh(`content insert --uri ${U}events --bind calendar_id:i:${id} --bind title:s:${t} --bind dtstart:l:${a} --bind dtend:l:${b} ${x}`);ev('Physiotherapie',n-6e5,n+30*6e4,'--bind eventTimezone:s:Europe/Berlin');ev('Feiertag',utc,utc+864e5,'--bind allDay:i:1 --bind eventTimezone:s:UTC');
  await heute();await klick('profile',{id:'termine'});await tipp('[data-act=kalhandy][data-id=an]');await systemTipp(/permission_allow_button$/);await bis(()=>js(`/Trennen/.test(document.querySelector('#kal-box').innerText)`),10e3,'verbunden');foto('termine-verbunden');merke((await js(`document.querySelector('#kal-box').innerText`)).split('\n').slice(0,2).join(', '));
  await heute();await bis(()=>js(`/Feiertag[\\s\\S]*Physiotherapie/.test((document.querySelector('.tl')||{}).innerText||'')`),8e3,'Termine auf „Heute“');await js(`document.querySelector('.kt').scrollIntoView({block:'center'});0`);await warte(600);foto('termine-heute');
  assert(!await js(`PROBE_NETZ.some(x=>x[1]==='fokus-termine')`),'Nichts geht an den Server')});

await pruef('Links nach draußen: Webseite, Telefon, SMS, E-Mail',async()=>{
  const geh=async(href,re)=>{await heute();await js(`(()=>{const a=document.createElement('a');a.href=${Q(href)};a.target='_blank';a.textContent='x';document.body.append(a);a.click();a.remove()})()`,true);await warte(3500);const w=vorn();merke(href.slice(0,40)+' → '+w);
    for(let i=0;i<4&&!vorn().includes(APP+'/.Main');i++)await zurueck();return w};
  const web=await geh('https://www.telefonseelsorge.de/');assert(!web.includes(APP+'/.Main'),'Webseite öffnet nichts');const tel=await geh('tel:08001110111');assert(!tel.includes(APP),'Telefon öffnet nichts');await geh('sms:116016');await geh('mailto:?subject=Test');
  assert(await da('#nav'),'Fluselo ist noch da')});

await pruef('Teilen und Kopieren',async()=>{
  await heute();await js(`navigator.share({title:'x',text:'Probe',url:'https://fluselo.pages.dev/'}).catch(()=>{});0`,true);await warte(2500);const w=vorn();foto('teilen');assert(/chooser|resolver|intentresolver|systemui/i.test(w),'Teilen öffnet '+w);await zurueck();await warte(500);
  await js(`document.body.insertAdjacentHTML('beforeend','<button id="kop" style="position:fixed;z-index:9999;top:40%;left:20%;width:200px;height:80px">Kopieren</button>');document.querySelector('#kop').onclick=()=>navigator.clipboard.writeText('Hallo Probe').then(()=>window.kop='ok',e=>window.kop=e.name+': '+e.message);0`);await tipp('#kop');await bis(()=>js('window.kop'),4e3);const k=await js('window.kop');await js(`document.querySelector('#kop').remove()`);assert.equal(k,'ok')});

await pruef('Bildschirm bleibt im Fokus-Timer an',async()=>{
  await heute();await klick('focus',{id:'t_bericht'});await warte(500);await warte(1200);const j=await js(`'wakeLock' in navigator`),h=/mHoldScreen(?:Window)?=(?!null)\S+|KEEP_SCREEN_ON/.test(sh('dumpsys window'))||/SCREEN_BRIGHT_WAKE_LOCK.*WindowManager/.test(sh('dumpsys power'));foto('fokus');merke(`wakeLock im Browser: ${j}, Bildschirm gehalten: ${h}`);assert(h,'Bildschirm geht während des Timers aus');
  await klick('fpause');await warte(800);assert.equal(await js(`Capacitor.registerPlugin('KeepAwake').isKeptAwake().then(r=>r.isKeptAwake)`),false,'in der Pause darf er ausgehen')});

await pruef('Fokus-Timer meldet sich, auch wenn die App beendet ist',async()=>{
  sh(`pm grant ${APP} android.permission.POST_NOTIFICATIONS`);await heute();await klick('pushon');await warte(1500);await klick('focus',{id:'t_bericht'});await warte(400);await klick('fmehr');await warte(300);await js(`document.querySelector('[data-act=fdur]').dataset.id='1'`);await tipp('[data-act=fdur][data-id="1"]');await bis(async()=>(await notif()).some(n=>/Fokus/.test(n.t)),8e3,'Ende ist geplant');
  await toete();await bis(()=>/android\.title=\S+ \([^)]*Fokuszeit/.test(sh('dumpsys notification --noredact')),110e3,'Meldung am Ende');sh('cmd statusbar expand-notifications');await warte(2500);foto('fokus-meldung');await systemTipp(/Fokuszeit/);await warte(4000);assert(vorn().includes(APP),'Tippen öffnet Fluselo');await verbinde();await bis(async()=>/Zeit um/.test(await text()),20e3,'Timer steht auf „Zeit um“');foto('fokus-ende')});
await pruef('Test-Erinnerung aus dem Profil, während die App offen ist',async()=>{
  await heute();await js('window.fokusPush.test()');await bis(()=>/android\.title=\S+ \(Fluselo\)/.test(sh('dumpsys notification --noredact')),100e3,'Test-Nachricht kommt');sh('cmd statusbar collapse')});

await pruef('Start ohne Netz: alles da, Neues wird nachgetragen',async()=>{
  sh('cmd connectivity airplane-mode enable');await warte(2500);sh('am force-stop '+APP);const t0=Date.now();sh(`am start -W -n ${APP}/.MainActivity`);foto('start');await verbinde();await bis(async()=>/Bericht schreiben/.test(await text()),30e3,'Stand vom Gerät');merke('Zu sehen nach '+(Date.now()-t0)+' ms');assert.equal(await js('navigator.onLine'),false,'App merkt nicht, dass das Netz fehlt');await warte(1500);foto('ohne-netz');assert.match(await text(),/Du bist offline/);
  await neu('Im Flugzeug notiert');assert.match(await text(),/Im Flugzeug notiert/i);assert(!await hat('Im Flugzeug notiert'));
  for(const t of ['tasks','rewards','today']){await tipp(`#nav [data-id=${t}]`);await warte(300)}sh('cmd connectivity airplane-mode disable');await bis(()=>js('navigator.onLine'),120e3,'Netz ist wieder da');const t1=Date.now();await bis(async()=>hat('Im Flugzeug notiert'),40e3,'kommt nach, sobald Netz da ist').catch(async e=>{merke(await js(`navigator.onLine+' '+PROBE_NETZ.map(x=>x.join(' ')).join(', ').slice(-900)+' | wartet: '+Object.keys(localStorage).filter(k=>/\\.q\\./.test(k)).length`)+' | Server: '+(await titel()).join(', '));throw e});merke('Nachgetragen '+(Date.now()-t1)+' ms, nachdem das Netz da war')});
await pruef('Drehen, dunkles Design und große Schrift',async()=>{
  await heute();const breit=()=>js(`document.documentElement.scrollWidth<=innerWidth+1`);sh('settings put system accelerometer_rotation 0');sh('settings put system user_rotation 1');await warte(2500);foto('quer');assert(await breit(),'quer zu breit');sh('settings put system user_rotation 0');await warte(1500);
  sh('cmd uimode night yes');await warte(2000);assert.equal(await js(`matchMedia('(prefers-color-scheme:dark)').matches`),true,'dunkel kommt an');await tipp('#nav [data-id=tasks]');foto('dunkel');sh('cmd uimode night no');await warte(1500);foto('hell');
  sh('settings put system font_scale 1.5');await warte(3000);await verbinde();await bis(()=>da('#nav'),20e3);await warte(1500);foto('grosse-schrift');assert(await breit(),'bei großer Schrift zu breit');sh('settings put system font_scale 1.0');await warte(2500);await verbinde()});
await pruef('Widget und Fokus-Timer auf dem Sperrbildschirm',async()=>{
  const info=()=>js(`Capacitor.registerPlugin('Jetzt').info()`),meld=()=>sh('dumpsys notification --noredact').split('NotificationRecord(').find(x=>/tag=fokus /.test(x)&&/pkg=de\.fluselo/.test(x));
  sh(`pm grant ${APP} android.permission.POST_NOTIFICATIONS`);await heute();await js(`(()=>{const d=JSON.parse(localStorage['probe.db']);for(const [k,x] of Object.entries(d))if(x.kind==='task'&&k!=='t_bericht')delete d[k];d.t_bericht={...d.t_bericht,done:false,steps:[{t:'Datei öffnen',d:true},{t:'Drei Punkte tippen',d:false},{t:'Absatz schreiben',d:false}]};localStorage['probe.db']=JSON.stringify(d)})()`);await starte();await warte(1500);
  await klick('profile',{id:'termine'});await bis(()=>da('[data-act=widget]'),8e3,'Knopf im Profil');await tipp('[data-act=widget]');await warte(1500);foto('widget-frage');
  await systemTipp(/^(Add to home screen|Add automatically|Add)$/i);await bis(async()=>(await info()).da,10e3,'Widget liegt auf dem Startbildschirm');sh('input keyevent HOME');await warte(3000);foto('widget');
  await bis(()=>knoten().some(k=>k.t==='Bericht schreiben'),10e3,'Aufgabe steht im Widget');assert(knoten().some(k=>k.t==='Drei Punkte tippen'),'Schritt steht im Widget');
  await systemTipp(/^Schritt abhaken/);await bis(()=>!knoten().some(k=>k.t==='Drei Punkte tippen'),8e3,'Haken wirkt sofort');foto('widget-abgehakt');await bis(async()=>(await db()).t_bericht.steps[1].d,15e3,'Haken kommt in Fluselo an');
  // „Los geht’s“ bei beendeter App
  await toete();
  // „Home“ springt auf die erste Seite, das Widget liegt oft auf der zweiten
  if(!knoten().some(k=>/^Los geht/.test(k.t))){sh(`input swipe ${sizeX*.85|0} 1200 ${sizeX*.15|0} 1200 200`);await warte(1500)}await systemTipp(/^Los geht/);await bis(()=>vorn().includes(APP),8e3,'Fluselo geht auf');await verbinde();
  await bis(()=>da('#focus.on'),30e3,'Fokus-Timer öffnet sich');await warte(1500);foto('widget-fokus');
  const m=await bis(meld,10e3,'Timer steht auf dem Sperrbildschirm');assert.match(m,/Bericht schreiben/);assert.match(m,/Absatz schreiben/);merke('Oben in der Statusleiste: '+(/PROMOTED_ONGOING/.test(m)?'ja':'nein'));
  sh('input keyevent SLEEP');await warte(1500);sh('input keyevent WAKEUP');await warte(2500);foto('sperrbildschirm');sh('wm dismiss-keyguard');await warte(1500);await heute();await bis(()=>!meld(),8e3,'Timer verschwindet nach dem Beenden');
  // Vom Handy im Hintergrund beendet und übers Symbol geöffnet: Der Tipp von vorhin startet keinen neuen Timer
  await toete();sh(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);await verbinde();await bis(()=>da('#nav'),30e3,'App ist wieder da');await warte(3000);assert(!await da('#focus.on'),'alter Tipp im Widget startet den Timer noch mal')});
await pruef('Abmelden räumt auf, Rückweg über Anmelden',async()=>{
  await bis(()=>da('#nav'),20e3);await heute();await js(`localStorage['probe.neu']='1'`);await js(`window.fokusAccount.signOut();0`);await warte(2500);await verbinde();await bis(()=>da('#gate h1'),20e3,'Anmeldeseite');assert.deepEqual((await notif()).map(n=>n.t),[],'keine Erinnerungen mehr');assert.equal(await js(`Capacitor.registerPlugin('LocalNotifications').getDeliveredNotifications().then(r=>r.notifications.length)`),0,'keine Meldung mehr auf dem Sperrbildschirm');assert.doesNotMatch(await js(`JSON.stringify(Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('probe.'))))`),/Bericht|Zahnarzt/);
  await tipp('#g-mail');await bis(tastatur,6e3);await warte(700);foto('anmelden');await zurueck();await zurueck();assert(!vorn().includes(APP),'Zurück auf der Anmeldeseite verlässt die App')});

const log=sh('logcat -d');writeFileSync('fotos/protokoll.txt',log);
await pruef('Kein Absturz',async()=>{const a=log.split('\n').filter(l=>/ANR in de\.fluselo|AndroidRuntime: Process: (de\.fluselo|com\.google\.android\.webview)|FATAL EXCEPTION/.test(l));assert.deepEqual(a.filter(l=>!/uiautomat/i.test(l)),[])});
console.log(`\n${gut} gut, ${schlecht.length} nicht: ${schlecht.join(' · ')}`);
// Kleine Fassungen ins Protokoll, damit man sie auch ohne Download sieht
for(const f of fotos){const r=spawnSync('convert',[f,'-resize','430x','-quality','42','jpg:-'],{maxBuffer:1e8});if(r.stdout&&r.stdout.length)console.log('FOTO '+f.slice(6,-4)+'\n'+r.stdout.toString('base64').replace(/.{200}/g,'$&\n')+'\nFOTO-ENDE')}
process.exit(schlecht.length?1:0);
