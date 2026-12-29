/* Fluselo als Handy-App (Capacitor): ersetzt das, was im eingebauten Browser fehlt.
   Wird nur in die App gepackt (siehe bauen.mjs), nicht in die Webseite.
   shim.js und index.html fragen window.FLUSELO_NATIV ab. */
(function(){
const Cap=window.Capacitor;if(!Cap||!Cap.isNativePlatform())return;
const P=n=>Cap.registerPlugin(n);
const Notif=P('LocalNotifications'),Share=P('Share'),Files=P('Filesystem'),Web=P('Browser'),App=P('App'),Cal=P('CapacitorCalendar'),Sr=P('SpeechRecognition'),Tts=P('TextToSpeech'),Hap=P('Haptics'),Wach=P('KeepAwake'),Jetzt=P('Jetzt');
const ios=Cap.getPlatform()==='ios',WEB='https://fluselo.pages.dev/';

/* ---- Erinnerungen: liegen nur auf dem Gerät, kein Push-Server ---- */
const ON='fluselo.nativ.push',KANAL='erinnerungen';
const on=()=>{try{return localStorage.getItem(ON)==='1'}catch{return false}};
const setOn=v=>{try{v?localStorage.setItem(ON,'1'):localStorage.removeItem(ON)}catch{}};
// Feste Zahl je Erinnerung, damit dieselbe Aufgabe dieselbe Meldung überschreibt
const nid=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h%2000000000)+1};
const TEST=2000000002,MAX=ios?60:250; // iPhones merken sich höchstens 64 Meldungen, Android 500 Wecker
/* stand: was gerade geplant ist (Nummer → Inhalt). Beim Start leer, dann wird einmal alles neu geplant: Android vergisst Wecker,
   wenn das Handy die App ganz beendet hat, und nach einem Update stimmen alte Verweise nicht mehr. Danach geht nur noch der Unterschied raus.
   PLAN (key → Zeit) bleibt gespeichert und sagt, was schon gekommen ist. */
const PLAN='fluselo.nativ.plan',plan=()=>{try{return JSON.parse(localStorage.getItem(PLAN)||'{}')}catch{return {}}};
let stand=null,chain=Promise.resolve();
const seq=f=>chain=chain.then(f,f);
// Knöpfe an Erinnerungen zu Aufgaben. Beide öffnen die App, dort steht, was dann passiert (erinnert in index.html).
const AUFG=/^t_[a-z0-9]+_\d{4}-\d{2}-\d{2}/;
Notif.registerActionTypes({types:[{id:'aufgabe',actions:[{id:'nochmal',title:'In 10 Min. nochmal',foreground:true},{id:'fertig',title:'Erledigt',foreground:true}]}]}).catch(()=>{});
Notif.addListener('localNotificationActionPerformed',e=>{const key=((e.notification||{}).extra||{}).key;if(!key)return;const tat=['nochmal','fertig'].includes(e.actionId)?e.actionId:'';
  if(window.fluseloErinnerung)window.fluseloErinnerung(key,tat);else window.FLUSELO_NATIV.offen=[key,tat]});
// largeBody: Android schneidet den Text sonst nach einer Zeile ab
const note=(id,x)=>({id,title:x.title,body:x.body,...(ios?{}:{largeBody:x.body}),channelId:KANAL,...(AUFG.test(x.key||'')?{actionTypeId:'aufgabe',extra:{key:x.key}}:{}),schedule:{at:new Date(x.at),allowWhileIdle:true}});
const push={
  support:()=>'ok',
  async state(){const {display}=await Notif.checkPermissions();if(display==='denied')return 'denied';if(display!=='granted'||!on())return 'off';
    // Android: Man kann auch nur die Art „Erinnerungen“ abschalten, die Erlaubnis bleibt dabei bestehen
    if(!ios)try{const k=(await Notif.listChannels()).channels.find(c=>c.id===KANAL);if(k&&k.importance===0)return 'denied'}catch{}
    return 'on'},
  pruefen(){return this.state()},
  async enable(){const {display}=await Notif.requestPermissions();if(display!=='granted')throw {code:'denied'};
    if(!ios)await Notif.createChannel({id:KANAL,name:'Erinnerungen',description:'Kurz vor Aufgaben mit Uhrzeit',importance:4,visibility:0});
    stand=null;setOn(true);return true},
  disable(){setOn(false);stand=null;try{localStorage.removeItem(PLAN)}catch{}
    return seq(async()=>{const {notifications:n}=await Notif.getPending();if(n.length)await Notif.cancel({notifications:n.map(x=>({id:x.id}))})})},
  test(){return Notif.schedule({notifications:[note(TEST,{title:'Fluselo',body:'So sehen deine Erinnerungen aus. 👋',at:Date.now()+60e3})]})},
  // list: [{key, at (ms), title, body, statt}], immer vollständig. statt: nur planen, wenn die genannte Erinnerung nicht schon kam
  sync(list){return seq(async()=>{if(!on()||(await Notif.checkPermissions()).display!=='granted')return;
    const jetzt=Date.now(),alt=plan(),kam=k=>alt[k]<=jetzt;
    const n=list.filter(x=>x.at>jetzt&&!(x.statt&&kam(x.statt))).sort((a,b)=>a.at-b.at).slice(0,MAX);
    const neu=new Map(n.map(x=>{const y=note(nid(x.key),x);return [y.id,[JSON.stringify(y),y]]})),vorbei=new Set(Object.keys(alt).filter(kam).map(nid));
    const weg=(await Notif.getPending()).notifications.filter(x=>x.id!==TEST&&!neu.has(x.id)&&!vorbei.has(x.id)).map(x=>({id:x.id}));
    const dazu=[...neu].filter(([id,[sig]])=>!stand||stand.get(id)!==sig).map(x=>x[1][1]);
    // Erst merken: Bricht das Planen ab, kommt beim nächsten Mal alles neu
    stand=null;
    if(weg.length)await Notif.cancel({notifications:weg});
    if(dazu.length)await Notif.schedule({notifications:dazu});
    try{localStorage.setItem(PLAN,JSON.stringify({...Object.fromEntries(Object.entries(alt).filter(([k,t])=>t<=jetzt&&t>jetzt-2*864e5)),...Object.fromEntries(n.map(x=>[x.key,x.at]))}))}catch{}
    stand=new Map([...neu].map(([id,[sig]])=>[id,sig]))})},
  // Schon angezeigte Meldungen wegräumen, weg(key) entscheidet
  aufraeumen(weg){return seq(async()=>{const k=new Map(Object.keys(plan()).map(k=>[nid(k),k]));k.set(TEST,'test');
    const n=(await Notif.getDeliveredNotifications()).notifications.filter(x=>k.has(x.id)&&weg(k.get(x.id))).map(x=>({id:x.id,title:'',body:''}));
    if(n.length)await Notif.removeDeliveredNotifications({notifications:n})})}
};

/* ---- Einsprechen ---- */
function dict(){
  let state='idle',text='',ab=null,wacht=null,nach=null,stumm=null,fertig=[];const L={final:new Set(),partial:new Set(),state:new Set()};
  const emit=(k,v)=>L[k].forEach(f=>{try{f(v)}catch{}}),on2=k=>f=>{L[k].add(f);return ()=>L[k].delete(f)};
  const ende=reason=>{if(state==='idle')return;state='idle';clearTimeout(ab);clearTimeout(nach);clearTimeout(stumm);clearInterval(wacht);const t=text.trim();text='';if(t)emit('final',{text:t});emit('state',{state:'idle',reason:t||reason!=='stopped'?reason:'leer'});fertig.splice(0).forEach(f=>f())};
  // Nach dem Stopp kommt der fertige Text oft erst ein, zwei Sekunden später
  const schluss=()=>{if(state!=='listening')return;state='processing';clearTimeout(ab);clearTimeout(stumm);clearInterval(wacht);emit('state',{state});nach=setTimeout(()=>ende('stopped'),text?1200:2500)};
  // Android hört nach ein paar Sekunden Stille selbst auf, aber nicht immer: Tippt man kurz nach dem Stoppen wieder oder hat es nur ein Knacken gehört,
  // hört es manchmal gar nicht mehr auf. Kommt 15 Sekunden nichts Neues, hier aufhören, statt fast eine Minute „Ich höre zu“ zu zeigen.
  const still=()=>{clearTimeout(stumm);if(!ios&&state==='listening')stumm=setTimeout(()=>{if(state==='listening'){Sr.stop().catch(()=>{});schluss()}},15e3)};
  Sr.addListener('partialResults',d=>{const t=d&&d.matches&&d.matches[0];if(state==='idle'||!t)return;text=t;still();emit('partial',{text:t});if(state==='processing'){clearTimeout(nach);nach=setTimeout(()=>ende('stopped'),300)}});
  Sr.addListener('listeningState',d=>{if(d.status==='started')still();if(d.status==='stopped')schluss()});
  return {
    async start(){
      const p=await Sr.requestPermissions();if(p.speechRecognition!=='granted')throw {code:'not_granted'};
      if(!(await Sr.available()).available)throw {code:'error'};
      text='';state='listening';emit('state',{state});ab=setTimeout(()=>this.stop(),55e3);
      still();
      // Hört Android nichts oder klappt etwas nicht, sagt es das nicht. Deshalb immer wieder nachsehen, ob es noch zuhört.
      Sr.start({language:'de-DE',partialResults:true,popup:false,maxResults:1}).then(()=>{if(!ios&&state==='listening')wacht=setInterval(()=>Sr.isListening().then(r=>{if(!r.listening)schluss()}).catch(()=>{}),700)},()=>ende('error'))},
    // Nicht auf Sr.stop warten: Auf Android antwortet es nie. Zweimal tippen hört sofort auf.
    stop(){if(state==='idle')return Promise.resolve();const p=new Promise(f=>fertig.push(f));if(state==='processing')ende('stopped');else{Sr.stop().catch(()=>{});schluss()}return p},
    active:()=>state!=='idle',onFinal:on2('final'),onPartial:on2('partial'),onState:on2('state')
  };
}

/* ---- Vorlesen ---- */
function tts(){
  const L=new Set(),emit=v=>L.forEach(f=>{try{f(v)}catch{}});let stimmen=null;
  // Auswahl und Klang der Profile stehen in shim.js, das Plugin will die Stimme als Nummer
  const waehl=async v=>{if(!stimmen)try{stimmen=(await Tts.getSupportedVoices()).voices.map((x,i)=>({i,lang:x.lang||'',name:x.name||String(i),voiceURI:x.voiceURI||''}))}catch{stimmen=[]}
    return window.fluseloStimme(stimmen,v||'')};
  return {
    async speak(t,o={}){const w=await waehl(o.voice);try{await Tts.stop()}catch{}emit({state:'speaking'});
      try{await Tts.speak({text:String(t).slice(0,2000),lang:'de-DE',rate:w.rate*(o.rate||1),pitch:w.pitch,category:'playback',...(w.voice?{voice:w.voice.i}:{})});emit({state:'idle',reason:'completed'})}
      catch(e){emit({state:'idle',reason:'error'});throw {code:'error'}}},
    stop(){Tts.stop().catch(()=>{});emit({state:'idle',reason:'viewer_stopped'})},onState:f=>{L.add(f);return ()=>L.delete(f)}
  };
}

/* ---- Teilen, Vibrieren, Links ---- */
const b64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
async function teilen(o){
  try{
    if(o.files&&o.files.length){const files=[];for(const f of o.files)files.push((await Files.writeFile({path:f.name,data:await b64(f),directory:'CACHE'})).uri);
      return void await Share.share({title:o.title,files})}
    await Share.share({title:o.title,text:o.text,url:o.url,dialogTitle:o.title})}
  catch(e){if(/cancel/i.test(e&&e.message||''))throw Object.assign(new Error('abgebrochen'),{name:'AbortError'});throw e}
}
const setz=(k,v)=>{try{Object.defineProperty(navigator,k,{value:v,configurable:true})}catch{}};
setz('share',teilen);setz('canShare',()=>true);
if(ios)setz('vibrate',()=>{Hap.notification({type:'SUCCESS'}).catch(()=>{});return true});
const oeffne=u=>{const s=String(u);if(/^https?:/.test(s))Web.open({url:s}).catch(()=>{});else location.href=s};
window.open=u=>{oeffne(u);return null};

/* Rechtstexte liegen in der App und öffnen sich darüber */
const RECHT={'impressum.html':'Impressum','datenschutz.html':'Datenschutz','agb.html':'AGB'};
let zurueck=null;
function recht(f){
  if(zurueck)return;const vor=document.activeElement,d=document.createElement('div');d.id='nativ-recht';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',RECHT[f]);
  d.style.cssText='position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:light-dark(#fff,#14141c);color:light-dark(#17171f,#f2f2f6);color-scheme:light dark;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)';
  d.innerHTML=`<div style="display:flex;justify-content:flex-end;padding:8px 12px"><button type="button" style="font:600 16px system-ui;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:#e84a4a;color:#fff">Fertig</button></div><iframe title="${RECHT[f]}" src="${f}" style="flex:1;border:0;width:100%"></iframe>`;
  zurueck=()=>{d.remove();zurueck=null;if(vor&&vor.isConnected)vor.focus()};
  d.querySelector('button').addEventListener('click',()=>zurueck());document.body.append(d);d.querySelector('button').focus();
}
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href'),f=h.split('/').pop().split('#')[0];
  if(RECHT[f]&&!/^https?:/.test(h)){e.preventDefault();recht(f)}
  else if(/^https?:/.test(h)){e.preventDefault();oeffne(h)}
  // webcal:, tel: und mailto: übernimmt das Handy selbst
},true);

/* Zurück-Taste (Android): erst Offenes schließen, dann zur Startseite, dann raus. Was offen ist, weiß index.html. */
if(!ios)App.addListener('backButton',()=>{
  if(zurueck)return zurueck();
  if(document.getElementById('gate')||!window.fluseloZurueck||!window.fluseloZurueck())App.minimizeApp();
});

// Bildschirm anlassen, solange der Fokus-Timer läuft. Der Webansicht erlaubt das iPhone das nur direkt nach einem Tipp, also nicht nach der Rückkehr in die App.
const wach=an=>{(an?Wach.keepAwake():Wach.allowSleep()).catch(()=>{})};wach(false);

/* ---- Termine aus dem Kalender des Handys: nur lesen, nur auf dem Gerät ---- */
const KAL='fluselo.nativ.kal',KALW='fluselo.nativ.kalwahl';
const kalWahl=()=>{try{return JSON.parse(localStorage.getItem(KALW)||'{}')}catch{return {}}};
const kalDarf=async()=>(await Cal.checkPermission({scope:'readCalendar'})).result==='granted';
const termine={
  an:()=>{try{return localStorage.getItem(KAL)==='1'}catch{return false}},
  async ein(){if(!await kalDarf())await (ios?Cal.requestFullCalendarAccess():Cal.requestReadOnlyCalendarAccess());
    const ok=await kalDarf();if(ok)localStorage.setItem(KAL,'1');return ok},
  aus(){try{localStorage.removeItem(KAL);localStorage.removeItem(KALW)}catch{}},
  // Fluselos eigenes Abo bleibt draußen, sonst stünde jede Aufgabe doppelt da. Was in der Kalender-App ausgeblendet ist, erst mal auch.
  async liste(){const w=kalWahl();return (await Cal.listCalendars()).calendars.map(k=>({id:String(k.id),name:k.title||'Kalender',an:w[k.id]??(k.title!=='Fluselo'&&k.visible!==false)}))},
  waehle(id){const w=kalWahl();return this.liste().then(l=>{const k=l.find(k=>k.id===id);if(k){w[id]=!k.an;localStorage.setItem(KALW,JSON.stringify(w))}})},
  // Gleiche Form wie supabase/functions/fokus-termine/leser.ts
  async laden(){
    if(!await kalDarf()){this.aus();return []} // Erlaubnis zurückgezogen
    const l=(await this.liste()).filter(k=>k.an).map(k=>k.id);if(!l.length)return [];
    const jetzt=Date.now(),{result}=await Cal.listEventsInRange({from:jetzt-36*36e5,to:jetzt+14*864e5,calendarIds:l});
    const pad=n=>String(n).padStart(2,'0'),utc=ms=>new Date(ms).toISOString().slice(0,10),ort=ms=>{const d=new Date(ms);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
    return result.filter(e=>e.status!=='canceled').slice(0,400).map(e=>{
      const o={id:`${e.id}|${e.startDate}`,titel:String(e.title||'').replace(/\s+/g,' ').trim().slice(0,140)||'Termin',...(e.availability===1?{frei:true}:{})};
      // Ganztägig: Android rechnet in UTC, das iPhone in Ortszeit und endet eine Sekunde vor Mitternacht
      return e.isAllDay?{...o,tag:(ios?ort:utc)(e.startDate),bis:ios?ort(Math.max(e.endDate,e.startDate)+12*36e5):utc(Math.max(e.endDate,e.startDate+864e5))}:{...o,start:e.startDate,ende:Math.max(e.endDate,e.startDate)}})}
};

/* ---- Widget und Timer auf dem Sperrbildschirm: Der Stand bleibt auf dem Gerät. Android: Jetzt.java, iPhone: JetztPlugin.swift ---- */
let jetztZu=false; // nach dem Abmelden nichts mehr hinschreiben
const jetzt={
  setze:async o=>{if(!jetztZu)await Jetzt.setze({json:JSON.stringify(o)})},
  // Was im Widget angetippt wurde: [{art:'schritt'|'fokus',id,nr,t,at}]. Jede Tat kommt nur einmal.
  taten:async()=>JSON.parse((await Jetzt.taten()).json||'[]'),
  info:()=>Jetzt.info(),
  anheften:async()=>!!(await Jetzt.anheften()).ok
};
Promise.resolve(Jetzt.addListener('tat',()=>{if(window.fluseloJetzt)window.fluseloJetzt()})).catch(()=>{});

/* ---- Apple Watch: Stand hinschicken, Taten vom Handgelenk abholen (UhrBruecke.swift). Was die Taten bedeuten, weiß uhrTat in index.html. ---- */
const Uhr=ios?P('Uhr'):null;
if(Uhr)Uhr.addListener('tat',()=>{if(window.fluseloUhr)window.fluseloUhr()});
const uhr=Uhr&&{
  stand:async s=>{if(!jetztZu)await Uhr.stand({json:JSON.stringify(s)}).catch(()=>{})},
  leeren:()=>Uhr.stand({json:'{"ab":true}',leeren:true}).catch(()=>{}),
  holen:()=>Uhr.holen().then(r=>(r.taten||[]).map(x=>{try{return JSON.parse(x)}catch{return null}}).filter(x=>x&&x.id),()=>[]),
  weg:ids=>Uhr.weg({ids}).catch(()=>{})
};

window.FLUSELO_NATIV={
  ios,web:WEB,push,wach,termine,jetzt,uhr,dict:dict(),tts:tts(),
  // ev: {title,start,mins,rule,alarm} wie in index.html. Das Handy zeigt sein eigenes Kalender-Fenster.
  async kalender(ev){
    const TAG={MO:1,TU:2,WE:3,TH:4,FR:5,SA:6,SU:7},by=/BYDAY=([A-Z,]+)/.exec(ev.rule||''),bm=/BYMONTHDAY=([\d,]+)/.exec(ev.rule||'');
    const recurrence=ev.rule?{frequency:/DAILY/.test(ev.rule)?'daily':bm?'monthly':'weekly',interval:+(/INTERVAL=(\d+)/.exec(ev.rule)||[0,1])[1],...(bm?{byMonthDay:[+bm[1].split(',').pop()]}:{}),...(by?{byWeekDay:by[1].split(',').map(d=>TAG[d])}:{})}:undefined;
    const r=await Cal.createEventWithPrompt({title:ev.title,startDate:ev.start,endDate:ev.start+ev.mins*6e4,...(ev.alarm!=null?{alerts:[-ev.alarm]}:{}),...(recurrence?{recurrence}:{})});
    return ios?!!(r&&r.id):true},
  // beim Abmelden: keine Aufgabentitel mehr auf dem Sperrbildschirm, auch nicht in Meldungen, die schon dastehen
  abmelden(){termine.aus();jetztZu=true;if(uhr)uhr.leeren();Jetzt.weg().catch(()=>{});seq(()=>Notif.removeAllDeliveredNotifications());return push.disable().catch(()=>{})},
  // Android kommt nicht aus einem Store, deshalb schaut die App selbst nach einer neuen Version
  async neueVersion(){
    if(ios)return null;
    try{const {version}=await App.getInfo();const r=await fetch('https://api.github.com/repos/ericwarnken1-star/wusel/releases/latest');if(!r.ok)return null;
      const v=(await r.json()).tag_name.replace(/^v/,''),z=s=>s.split('.').map(Number),a=z(v),b=z(version);
      for(let i=0;i<3;i++)if((a[i]||0)!==(b[i]||0))return (a[i]||0)>(b[i]||0)?v:null;return null}catch{return null}},
  apk:'https://github.com/ericwarnken1-star/wusel/releases/latest/download/Fluselo.apk'
};
})();
