/* Startet www/ mit nachgestellter Handy-Brücke und nachgestelltem Server: node test/nativ.test.cjs [Ordner für Fotos] */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const W=path.join(__dirname,'../www'),FOTO=process.argv[2];
const MIME={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2',wasm:'application/wasm'};
const srv=http.createServer((q,r)=>{const f=path.join(W,decodeURIComponent(q.url.split('?')[0].replace(/\/$/,'/index.html')));
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});r.end(d)})});
const PL={LocalNotifications:['checkPermissions','requestPermissions','createChannel','schedule','getPending','cancel','registerActionTypes','listChannels','getDeliveredNotifications','removeDeliveredNotifications','removeAllDeliveredNotifications'],Share:['share'],Filesystem:['writeFile'],Browser:['open'],App:['getInfo','minimizeApp'],CapacitorCalendar:['createEventWithPrompt','checkPermission','requestFullCalendarAccess','requestReadOnlyCalendarAccess','listCalendars','listEventsInRange'],SpeechRecognition:['requestPermissions','available','start','stop','isListening'],TextToSpeech:['speak','stop','getSupportedVoices'],Haptics:['notification'],KeepAwake:['keepAwake','allowSleep'],Jetzt:['setze','taten','weg','info','anheften'],Uhr:['stand','holen','weg']};
function bruecke({PL,plat}){
  const log=window.__log=[],pend=new Map(),hoerer=window.__hoerer={};let ok='prompt';const kam=n=>!!n&&Date.parse(n.schedule.at)<=Date.now();
  if(plat==='ios')window.webkit={messageHandlers:{bridge:{postMessage(){}}}};else window.androidBridge={};
  const antwort={checkPermissions:()=>({display:ok}),requestPermissions:p=>p==='SpeechRecognition'?{speechRecognition:'granted'}:(ok='granted',{display:ok}),
    schedule:(p,o)=>{o.notifications.forEach(n=>pend.set(n.id,n));return {}},getPending:()=>({notifications:[...pend.values()]}),cancel:(p,o)=>{o.notifications.forEach(n=>{if(!kam(pend.get(n.id)))pend.delete(n.id)});return {}},removeAllDeliveredNotifications:()=>{for(const [k,n] of pend)if(kam(n))pend.delete(k)}, // wie das Plugin: cancel lässt schon Angezeigtes stehen
    
    listChannels:()=>({channels:[{id:'erinnerungen',importance:window.__laut??4}]}),getDeliveredNotifications:()=>({notifications:[...pend.values()].filter(n=>Date.parse(n.schedule.at)<=Date.now()).map(n=>({id:n.id}))}),removeDeliveredNotifications:(p,o)=>{o.notifications.forEach(n=>pend.delete(n.id));return {}},
    taten:()=>({json:JSON.stringify((window.__taten||[]).splice(0))}),info:()=>({da:!!window.__widget,anheften:true}),anheften:()=>({ok:window.__widget=true}),
    createEventWithPrompt:()=>({id:'1'}),checkPermission:()=>({result:window.__kalDarf||'prompt'}),requestFullCalendarAccess:()=>({result:window.__kalDarf=window.__kalNein?'denied':'granted'}),requestReadOnlyCalendarAccess:()=>({result:window.__kalDarf=window.__kalNein?'denied':'granted'}),
    listCalendars:()=>({calendars:[{id:'1',title:'Privat',visible:true},{id:'2',title:'Fluselo',visible:true},{id:'3',title:'Arbeit',visible:true}]}),listEventsInRange:(p,o)=>({result:(window.__termine||[]).filter(e=>o.calendarIds.includes(e.calendarId))}),available:()=>({available:true}),getSupportedVoices:()=>({voices:[{lang:'en-US',name:'Samantha'},{lang:'de-DE',name:'Eddy (Deutsch (Deutschland))'},{lang:'de-DE',name:'Anna'}]}),getInfo:()=>({version:'1.0.0'}),writeFile:(p,o)=>({uri:'file:///'+o.path})};
  window.__uhr=[];Object.assign(antwort,{holen:()=>({taten:window.__uhr.map(x=>JSON.stringify(x))}),weg:(p,o)=>{if(p==='Uhr')window.__uhr=window.__uhr.filter(x=>!o.ids.includes(x.id))}});
  window.__pend=pend;
  window.Capacitor={PluginHeaders:Object.entries(PL).map(([name,m])=>({name,methods:m.map(n=>({name:n,rtype:'promise'})).concat([{name:'addListener',rtype:'callback'},{name:'removeListener'}])})),
    nativePromise:async(p,m,o)=>{o=o&&JSON.parse(JSON.stringify(o));log.push([p+'.'+m,o]);
      // Wie das echte Plugin: Auf Android antwortet „stop“ nie, und bei Stille kommt keine Nachricht, nur isListening kippt
      if(p==='SpeechRecognition'){if(m==='start')window.__hoert=true;if(m==='stop'){window.__hoert=false;if(plat==='android')return new Promise(()=>{})}if(m==='isListening')return {listening:!!window.__hoert}}
      return (antwort[m]||(()=>({})))(p,o)},
    nativeCallback:(p,m,o,cb)=>{(hoerer[p+'.'+o.eventName]??=[]).push(cb);return Promise.resolve('1')}};
}
const UID='11111111-1111-4111-8111-111111111111',b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const JWT=b({alg:'HS256',typ:'JWT'})+'.'+b({sub:UID,exp:Math.floor(Date.now()/1000)+3600,role:'authenticated'})+'.x',USER={id:UID,email:'test@example.org',aud:'authenticated',role:'authenticated'};
// Kurze Stille als Ton-Antwort
const WAV=(()=>{const n=800,w=Buffer.alloc(44+n);w.write('RIFF',0);w.writeUInt32LE(36+n,4);w.write('WAVEfmt ',8);w.writeUInt32LE(16,16);w.writeUInt16LE(1,20);w.writeUInt16LE(1,22);w.writeUInt32LE(8000,24);w.writeUInt32LE(8000,28);w.writeUInt16LE(1,32);w.writeUInt16LE(8,34);w.write('data',36);w.writeUInt32LE(n,40);w.fill(128,44);return w})();
async function seite(br,{plat,acc,login=true,ja=false,items=[],neu='v1.0.0',gross=false,ua,stimme=()=>200,ki=()=>'Fang mit einem kleinen Schritt an.',tz='Europe/Berlin'}){
  const c=await br.newContext({viewport:gross?{width:402,height:874}:{width:393,height:852},deviceScaleFactor:gross?3:FOTO?2:1,isMobile:true,hasTouch:true,locale:'de-DE',timezoneId:tz,...(ua?{userAgent:ua}:{})}),p=await c.newPage(),netz=[],fehler=[];
  p.on('pageerror',e=>fehler.push(e.message));
  await c.route(/supabase\.co/,async r=>{const q=r.request(),u=new URL(q.url()),k=u.pathname.split('/').pop();const h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
    if(q.method()==='OPTIONS')return r.fulfill({status:200,headers:h});if(/realtime/.test(u.pathname))return r.abort();
    netz.push([q.method(),k,q.postData()]);const j=o=>r.fulfill({status:200,headers:h,json:o});
    if(k==='token')return j({access_token:JWT,refresh_token:'r',expires_in:3600,token_type:'bearer',user:USER});if(k==='user')return j(USER);
    if(k==='fokus_my_access')return j(acc);if(k==='fokus-ai'){const text=ki(JSON.parse(q.postData()));return text?j({text}):r.fulfill({status:500,headers:h,json:{code:'error'}})}
    if(k==='fokus_items'&&q.method()==='GET')return j(items.map(x=>({owner:UID,id:x.id,data:x})));
    if(k==='fokus_settings')return j(/object/.test(q.headers().accept)?{key:'contact',value:''}:[]);
    if(k==='fokus_consents'&&q.method()==='GET')return j(/art9/.test(u.search)?[{kind:'art9'}]:ja?[{kind:'ki'}]:[]);
    if(k==='fokus-stimme'){const w=stimme(JSON.parse(q.postData()));return w===200?r.fulfill({status:200,headers:{...h,'content-type':'audio/wav'},body:WAV}):r.fulfill({status:w,headers:h,json:{code:w===429?'limit':'upstream'}})}
    if(k==='fokus_partner_stand')return j({uid:null});if(k==='fokus_erinnern')return j({geraete:0});return j([])});
  await c.route(/api\.github\.com/,r=>r.fulfill({json:{tag_name:neu}}));
  await p.addInitScript(bruecke,{PL,plat});
  if(login)await p.addInitScript(([s])=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('sb-lysvcbekyxsykoyhclse-auth-token',s)}},[JSON.stringify({access_token:JWT,refresh_token:'r',expires_at:Math.floor(Date.now()/1000)+3600,expires_in:3600,token_type:'bearer',user:USER})]);
  await p.goto('http://localhost:'+srv.address().port+'/');
  return {p,c,netz,fehler,log:()=>p.evaluate(()=>window.__log),foto:n=>FOTO&&p.screenshot({path:path.join(FOTO,plat+'-'+n+'.png')})};
}
// Normales Konto (kostenlos, ohne KI) und eins, dem die Verwaltung ein Paket mit KI gegeben hat
const OK={ok:true,ki:false,abo:false,status:'active',plan:'gratis',plan_name:'Kostenlos',ai_per_day:null,ai_today:0,admin:false,valid_until:null,live:false};
const MIT_KI={...OK,ki:true,plan:'basis',plan_name:'Basis',ai_per_day:40};
const KI_WORT=/\bKI\b|KI-|Claude|Anthropic|Paket|€|Probezeit|kündigen|Abo\b/;
let n=0;const nur=process.env.NUR;const t=async(name,f)=>{if(nur&&!name.includes(nur))return;await f();n++;console.log('✓',name)};
const start=async()=>{await new Promise(r=>srv.listen(0,r));return chromium.launch()},ende=async br=>{await br.close();srv.close()};
module.exports={seite,start,ende,OK,MIT_KI};
if(require.main===module)(async()=>{
  const br=await start();
  for(const plat of ['ios','android']){
    await t(plat+': Anmeldung ohne Preise, Rechtstext öffnet sich in der App',async()=>{
      const s=await seite(br,{plat,login:false});await s.p.waitForSelector('#gate [data-zu=neu]');await s.foto('anmelden');
      assert.equal(await s.p.locator('#gate a[href*=preise],#gate a[href*=installieren],#gate a[href*=vorteile]').count(),0);
      await s.p.locator('#gate .legal a[href="datenschutz.html"]').click();await s.p.frameLocator('#nativ-recht iframe').locator('h1').waitFor();
      assert.equal(await s.p.frameLocator('#nativ-recht iframe').locator('nav').count(),0);await s.foto('datenschutz');
      await s.p.locator('#nativ-recht button').click();assert.equal(await s.p.locator('#nativ-recht').count(),0);
      await s.p.click('#gate [data-zu=neu]');await s.p.fill('#g-mail','neu@example.org');await s.p.fill('#g-pw','geheim123');await s.p.check('#g-agb');await s.p.check('#g-art9');await s.p.click('#gate [type=submit]');await s.p.waitForTimeout(400);
      assert.deepEqual(s.fehler,[]);await s.c.close()});
    await t(plat+': nichts zu Verkauf in Rechtstexten und Profil, Gesichtsdaten erklärt',async()=>{
      const s=await seite(br,{plat,acc:MIT_KI,ja:true,items:[{id:'profile',kind:'profile',name:'Test',goal:3}]});await s.p.waitForSelector('#nav');
      await s.p.waitForFunction(()=>!document.querySelector('#gate'));await s.p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='profile';document.body.append(b);b.click();b.remove()});await s.p.waitForTimeout(600);
      await s.p.getByText('Konto & Daten').click();await s.p.waitForTimeout(400);
      const profil=await s.p.evaluate(()=>[...document.querySelectorAll('.sheet,dialog')].map(e=>e.textContent).join(' '));assert(/Mein Zugang\s*KI heute 0 von 40/.test(profil),'Profil: '+profil.slice(0,900));assert(!/Basis|Paket|Abo\b|aktiv bis/.test(profil));await s.foto('profil');
      for(const f of ['agb','datenschutz','impressum']){const x=await s.p.evaluate(async f=>(await fetch(f+'.html')).text(),f);assert(!/Stripe|Paket|Probezeit|Preis|Abos|kündigen“|data-if="verkauf"/.test(x),f);if(f==='datenschutz')assert.match(x,/id="gesicht"[\s\S]*verlassen es nicht[\s\S]*never stored, never sent/)}
      const hilfe=await s.p.evaluate(async()=>{const x=await(await fetch('support.js')).text();return [x.includes('FLUSELO_NATIV'),!!window.FLUSELO_NATIV]});assert.deepEqual(hilfe,[true,true]);assert.deepEqual(s.fehler,[]);await s.c.close()});
    await t(plat+': Back Office öffnet für Admins die Webseite',async()=>{
      const s=await seite(br,{plat,acc:{...OK,admin:true}});await s.p.waitForSelector('#admin-btn:visible');await s.p.waitForTimeout(500);await s.p.evaluate(()=>document.getElementById('admin-btn').click());await s.p.waitForTimeout(200);
      assert.deepEqual((await s.log()).filter(x=>x[0]==='Browser.open').map(x=>x[1].url),['https://fluselo.pages.dev/admin.html']);await s.foto('backoffice');assert.deepEqual(s.fehler,[]);await s.c.close()});
    await t(plat+': ohne Zugang keine Preise und kein Kauf-Knopf, Konto löschbar',async()=>{
      const s=await seite(br,{plat,acc:{ok:false,status:'ended',live:true}});await s.p.waitForSelector('#g-del');const x=await s.p.innerText('#gate');
      assert(!/€|Paket|Buchen|bezahlt/i.test(x),x);await s.p.click('#g-del');await s.p.fill('#g-dw','löschen');await s.p.click('#g-dgo');await s.p.waitForTimeout(500);
      assert(s.netz.some(q=>q[1]==='delete_account'));assert.deepEqual(s.fehler,[]);await s.c.close()});
    await t(plat+': Erinnerungen, Kalender, Melden, Teilen, Löschen',async()=>{
      const mor=new Date(Date.now()+864e5).toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'});
      const items=[{id:'t_1',kind:'task',title:'Zahnarzt anrufen',mins:10,prio:'mid',plan:'later',due:mor,dueSlot:'10:00',steps:[],at:Date.now()},
        {id:'profile',kind:'profile',name:'Test',lastOpen:mor,goal:3,seen:1,xp:0,rewards:[],stats:{done:0,focusMin:0,early:0,parked:0,cheers:0}}];
      const s=await seite(br,{plat,acc:OK,items});await s.p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await s.p.waitForTimeout(2500);await s.foto('start');
      globalThis.S=s;
      const r=await s.p.evaluate(async mor=>{const P=window.fokusPush,o={};o.vorher=await P.state();await P.enable();o.nachher=await P.state();
        const at=Date.now()+36e5;await P.sync(Array.from({length:80},(_,i)=>({key:'k'+i,at:at+i*6e4,title:'T'+i,body:'b'})));o.viele=window.__pend.size;
        await P.sync([{key:'t_1_'+mor,at,title:'Neu',body:'b'}]);{const x=[...window.__pend.values()][0];o.knopf=[x.actionTypeId,x.extra.key.slice(0,4)]}
        o.eine=[...window.__pend.values()].map(x=>x.title);
        o.kal=await FLUSELO_NATIV.kalender({title:'Test',start:at,mins:15,rule:'FREQ=WEEKLY;BYDAY=MO,TU',alarm:5});
        await navigator.share({title:'x',files:[new File(['abc'],'a.ics',{type:'text/calendar'})]});
        window.open('https://example.org','_blank');
        const D=FLUSELO_NATIV.dict,txt=[];D.onFinal(e=>txt.push(e.text));await D.start();window.__hoerer['SpeechRecognition.partialResults'].forEach(f=>f({matches:['Hallo Welt']}));await D.stop();o.txt=txt;
        await FLUSELO_NATIV.tts.speak('Hallo');await FLUSELO_NATIV.tts.speak('Hallo',{voice:'airy'});await P.disable();o.leer=window.__pend.size;return o},mor);
      assert.deepEqual(r.knopf,['aufgabe','t_1_']);
      const druck=a=>s.p.evaluate(([a,k])=>window.__hoerer['LocalNotifications.localNotificationActionPerformed'].forEach(f=>f({actionId:a,notification:{extra:{key:k}}})),[a,'t_1_'+mor]);
      await druck('tap');await s.p.waitForSelector('[data-act=erdone]');await s.p.locator('#layer [data-act=close]').click();await druck('fertig');await s.p.waitForTimeout(300);assert.equal(s.netz.filter(q=>q[0]==='POST'&&q[1]==='fokus_items'&&/"done":true/.test(q[2])).length,1);
      assert.deepEqual([r.vorher,r.nachher,r.viele,r.eine,r.kal,r.txt,r.leer],['off','on',plat==='ios'?60:80,['Neu'],true,['Hallo Welt'],0]);
      assert.equal(s.netz.filter(q=>q[1]==='fokus_erinnern').length,1,'einmal fragen, ob andere Geräte dran hängen');
      const log=await s.log(),von=k=>log.filter(x=>x[0]===k).map(x=>x[1]);
      assert.deepEqual(von('CapacitorCalendar.createEventWithPrompt')[0].recurrence,{frequency:'weekly',interval:1,byWeekDay:[1,2]});assert.deepEqual(von('CapacitorCalendar.createEventWithPrompt')[0].alerts,[-5]);
      assert.equal(von('Browser.open')[0].url,'https://example.org');const st=von('TextToSpeech.speak');assert.deepEqual(st.map(x=>x.voice),[2,2]);assert.notEqual(st[0].pitch,st[1].pitch);assert.deepEqual(von('Share.share')[0].files,['file:///a.ics']);
      assert.deepEqual(s.fehler,[]);await s.c.close()});
  }
  await t('Erinnerungen in der App: nur Änderungen planen, nichts doppelt, Erledigtes verschwindet, nach dem Neustart alles neu',async()=>{
    const s=await seite(br,{plat:'android',acc:OK});await s.p.waitForFunction(()=>window.fokusPush&&!document.querySelector('#gate'));await s.p.waitForTimeout(1200);
    const r=await s.p.evaluate(async()=>{const P=FLUSELO_NATIV.push,o={},log=window.__log,zahl=()=>log.filter(x=>x[0]==='LocalNotifications.schedule').map(x=>x[1].notifications.map(n=>n.title)).splice(0),ab=()=>{const z=zahl();log.length=0;return z},J=Date.now();await P.enable();log.length=0;
      const a={key:'t_a_2027-01-01',at:J+36e5,title:'A',body:'Text'},b={key:'t_b_2027-01-01',at:J+72e5,title:'B',body:''},bald={key:'t_c_2027-01-01',at:J+400,title:'C',body:''},j={key:'t_c_2027-01-01_j',at:J+9e5,title:'C jetzt',body:'',statt:'t_c_2027-01-01'};
      await P.sync([a,b,bald]);o.erst=ab();await P.sync([a,b,bald]);o.gleich=ab();await new Promise(r=>setTimeout(r,500));
      await P.sync([a,{...b,title:'B neu'},bald,j]);o.anders=ab();o.da=[...window.__pend.values()].map(n=>n.title).sort();o.gross=[...window.__pend.values()].find(n=>n.title==='A').largeBody;
      await P.aufraeumen(k=>k==='t_c_2027-01-01'||k==='t_a_2027-01-01');o.weg=[...window.__pend.values()].map(n=>n.title).sort();
      await P.sync([a]);o.nurA=[...window.__pend.values()].map(n=>n.title);
      window.__laut=0;o.stumm=await P.state();window.__laut=4;o.an=await P.state();await P.sync([a,{...bald,key:'t_d_2027-01-01',at:Date.now()+300}]);await new Promise(r=>setTimeout(r,400));o.vor=window.__pend.size;await FLUSELO_NATIV.abmelden();o.raus=[window.__pend.size,await P.state()];localStorage.setItem('wusel.push','1');return o});
    assert.deepEqual(r,{erst:[['C','A','B']],gleich:[],anders:[['B neu']],da:['A','B neu','C'],gross:'Text',weg:['A','B neu'],nurA:['A'],stumm:'denied',an:'on',vor:2,raus:[0,'off']});
    assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Einsprechen: Stopp wirkt sofort, später Text zählt noch, Stille hört von selbst auf',async()=>{
    for(const plat of ['android','ios']){const s=await seite(br,{plat,acc:OK});await s.p.waitForFunction(()=>window.fokusPush&&!document.querySelector('#gate'));
      const r=await s.p.evaluate(async plat=>{const D=FLUSELO_NATIV.dict,txt=[],st=[],o={},los=(k,v)=>window.__hoerer['SpeechRecognition.'+k].forEach(f=>f(v)),w=ms=>new Promise(r=>setTimeout(r,ms));D.onFinal(e=>txt.push(e.text));D.onState(e=>st.push(e.state+(e.reason?':'+e.reason:'')));
        await D.start();const p=D.stop();o.nachStopp=st.at(-1);await w(400);los('partialResults',{matches:['Kommt erst spät']});await p;o.spaet=txt.splice(0);
        await D.start();los('partialResults',{matches:['Halber']});los('listeningState',{status:'stopped'});await w(500);los('partialResults',{matches:['Halber Satz fertig']});await w(500);o.voll=txt.splice(0);o.aus=D.active();
        await D.start();D.stop();const t=Date.now();await D.stop();o.zweimal=Date.now()-t<200;
        st.length=0;await D.start();if(plat==='android')window.__hoert=false;else los('listeningState',{status:'stopped'});await w(4200);o.stille=st.at(-1);
        // Android behauptet, es hört zu, tut es aber nicht (die 15 Sekunden laufen hier schneller). Redet jemand, läuft es weiter.
        if(plat==='android'){const uhr=window.setTimeout;window.setTimeout=(f,ms,...a)=>uhr(f,ms===15e3?300:ms,...a);
          st.length=0;await D.start();window.__hoert=true;await w(3500);o.taub=st.at(-1);await D.start();window.__hoert=true;los('listeningState',{status:'started'});for(let i=0;i<9;i++){await w(100);los('partialResults',{matches:['Wort '+i]})}o.redet=st.at(-1);
          // Nach dem Reden Stille, und Android meldet das Ende nicht: aufhören und den Text behalten. Genauso, wenn es nur ein Knacken war.
          await w(2500);o.danach=[st.at(-1),...txt.splice(0)];await D.start();window.__hoert=true;los('listeningState',{status:'started'});await w(3500);o.knacken=st.at(-1);await D.stop();window.setTimeout=uhr}
        return o},plat);
      assert.deepEqual(r,{nachStopp:'processing',spaet:['Kommt erst spät'],voll:['Halber Satz fertig'],aus:false,zweimal:true,stille:'idle:leer',...(plat==='android'?{taub:'idle:leer',redet:'listening',danach:['idle:stopped','Wort 8'],knacken:'idle:leer'}:{})},plat);assert.deepEqual(s.fehler,[]);await s.c.close()}});
  const heute=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'});
  const alles=[{id:'t_1',kind:'task',title:'Bericht schreiben',mins:25,prio:'high',slot:'11:00',plan:'today',day:heute,steps:[],created:1},{id:'t_2',kind:'task',title:'Wäsche',mins:15,prio:'mid',plan:'today',day:heute,steps:[{t:'Korb holen',d:false}],done:true,doneAt:Date.now(),created:2},
    {id:'profile',kind:'profile',name:'Test',lastOpen:heute,goal:100,xp:50,stats:{done:1,focusMin:0,parked:0,cheers:0,early:0},rewards:[],einst:true,teile:{zuhause:true,laden:true},buddy:{on:true,met:true,tourDone:true,name:'Mia',who:'f',vibe:'warm'}}];
  const drueck=p=>(a,o={})=>p.evaluate(([a,o])=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()},[a,o]);
  await t('Zurück-Taste: schließt von oben nach unten, laufender Timer bleibt, erst dann raus',async()=>{
    const s=await seite(br,{plat:'android',acc:OK,items:alles}),k=drueck(s.p);await s.p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await s.p.waitForTimeout(1200);
    const zur=async()=>{await s.p.evaluate(()=>window.__hoerer['App.backButton'].forEach(f=>f({})));await s.p.waitForTimeout(150)},raus=async()=>(await s.log()).filter(x=>x[0]==='App.minimizeApp').length,hat=q=>s.p.locator(q).count();
    await k('tab',{id:'tasks'});await k('capture');await zur();assert.equal(await hat('#cap-t'),0);await zur();assert.equal(await s.p.getAttribute('#nav [data-id=today]','aria-current'),'page');assert.equal(await raus(),0);
    await k('focus',{id:'t_1'});await zur();assert.equal(await hat('#focus.on'),0);assert.equal(await raus(),0);
    // Eben erst gestartet war meist ein Versehen und geht zu (Zeile davor). Danach läuft der Timer weiter.
    await k('focus',{id:'t_1'});await s.p.evaluate(()=>{const jetzt=Date.now;Date.now=()=>jetzt()+6e4});await s.p.waitForTimeout(500);await zur();assert.equal(await hat('#focus.on'),1);assert.equal(await raus(),1);await k('fclose');
    await zur();assert.equal(await raus(),2);assert.deepEqual(s.fehler,[]);await s.c.close()});
  for(const plat of ['android','ios'])await t('Widget und Timer auf dem Sperrbildschirm: '+plat,async()=>{
    const s=await seite(br,{plat,acc:OK,items:[{...alles[0],slot:undefined,steps:[{t:'Datei öffnen',d:false},{t:'Drei Punkte tippen',d:false},{t:'Abschicken',d:false}]},...alles.slice(1)]}),{p}=s,k=drueck(p);await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));
    const stand=()=>p.evaluate(()=>{const l=window.__log.filter(x=>x[0]==='Jetzt.setze');return l.length?JSON.parse(l.at(-1)[1].json):null}),bis=async(f,was)=>{for(let i=0;i<40;i++){const o=await stand();if(o&&f(o))return o;await p.waitForTimeout(100)}assert.fail(was+': '+JSON.stringify(await stand()))};
    const tat=a=>p.evaluate(a=>{window.__taten=[{at:Date.now(),...a}];window.__hoerer['Jetzt.tat'].forEach(f=>f({}))},a),schritte=async()=>(await stand()).aufgabe.schritte.map(x=>x.d);
    let o=await bis(o=>o.aufgabe,'Aufgabe kommt an');assert.deepEqual([o.aufgabe.id,o.aufgabe.titel,o.aufgabe.schritte.length,o.timer,o.geheim,o.sperr,o.fertig],['t_1','Bericht schreiben',3,null,false,true,1]);assert(o.bis>Date.now()&&o.bis<=Date.now()+25*36e5);
    const n=()=>p.evaluate(()=>window.__log.filter(x=>x[0]==='Jetzt.setze').length),n0=await n();await k('tab',{id:'tasks'});await k('tab',{id:'today'});await p.waitForTimeout(700);assert.equal(await n(),n0,'Gleiches nicht noch mal schicken');
    // Im Widget abgehakt: derselbe Tipp zählt nur einmal, ein verrutschter Schritt wird am Text erkannt
    await tat({art:'schritt',id:'t_1',nr:0,t:'Datei öffnen'});await bis(o=>o.aufgabe.schritte[0].d,'Haken');assert.deepEqual(await schritte(),[true,false,false]);
    await tat({art:'schritt',id:'t_1',nr:0,t:'Datei öffnen'});await p.waitForTimeout(700);assert.deepEqual(await schritte(),[true,false,false]);await tat({art:'schritt',id:'gibtsnicht',nr:0,t:'x'});await p.waitForTimeout(200);
    await tat({art:'schritt',id:'t_1',nr:0,t:'Drei Punkte tippen'});await bis(o=>o.aufgabe.schritte[1].d,'am Text erkannt');await k('step',{id:'t_1',i:'1'});await bis(o=>!o.aufgabe.schritte[1].d,'Haken wieder weg');
    // „Los geht’s“ öffnet den Timer, ein alter Tipp nicht mehr
    await tat({art:'fokus',id:'t_1',nr:-1,t:'',at:Date.now()-36e5});await p.waitForTimeout(300);assert.equal(await p.locator('#focus.on').count(),0);await tat({art:'fokus',id:'t_1',nr:-1,t:''});await p.waitForSelector('#focus.on');
    o=await bis(o=>o.timer&&o.timer.laeuft,'Timer läuft');assert.deepEqual([o.timer.titel,o.timer.schritt,o.timer.phase],['Bericht schreiben','Drei Punkte tippen','work']);assert(Math.abs(o.timer.bis-Date.now()-25*6e4)<15e3);
    await k('fpause');o=await bis(o=>o.timer&&!o.timer.laeuft,'Pause');assert(o.timer.rest>0);await k('fpause');await bis(o=>o.timer.laeuft,'weiter');await k('fclose');await bis(o=>!o.timer,'Timer weg');
    // Einstellungen: ohne Titel geht auch kein Titel ans Widget
    await k('profile',{id:'termine'});if(plat==='android'){await p.click('[data-act=widget]');assert.equal(await p.evaluate(()=>window.__log.filter(x=>x[0]==='Jetzt.anheften').length),1);await p.evaluate(()=>dispatchEvent(new Event('focus')));await p.waitForFunction(()=>/Liegt auf deinem Startbildschirm/.test(document.querySelector('#je-w').innerText))}else assert.equal(await p.locator('[data-act=widget]').count(),0);
    await p.locator('[data-k=je-titel]').first().scrollIntoViewIfNeeded();await s.foto('widget-einstellung');await p.click('[data-k=je-titel][data-v=off]');o=await bis(o=>o.geheim,'geheim');assert.doesNotMatch(JSON.stringify(o),/Bericht|Datei/);
    await p.click('[data-k=je-timer][data-v=off]');await bis(o=>!o.sperr,'Timer aus');assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage['fluselo.widget'])),{titel:'off',timer:'off'});await k('close');
    // Nach dem Abmelden ist das Widget leer und bleibt es
    await p.evaluate(async()=>{await FLUSELO_NATIV.abmelden();window.__log.push(['weg'])});await k('tab',{id:'tasks'});await p.waitForTimeout(700);const l=(await s.log()).map(x=>x[0]);assert(l.includes('Jetzt.weg'));assert(!l.slice(l.lastIndexOf('weg')).includes('Jetzt.setze'));
    assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Widget: Termin von nachmittags heißt erst „Als Nächstes“, „Festhalten“ öffnet das Fenster, lange Listen sind ganz da',async()=>{
    const s=await seite(br,{plat:'android',acc:OK,items:[{...alles[0],slot:'15:00',steps:Array.from({length:50},(_,i)=>({t:'Sache '+i,d:i<45}))},...alles.slice(1).filter(x=>x.kind!=='task'&&!String(x.id).startsWith('t_'))]}),{p}=s,k=drueck(p);await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));
    const um=(h,m=0)=>p.evaluate(([h,m])=>new Date(new Date().setHours(h,m,0,0)).getTime(),[h,m]),stand=()=>p.evaluate(()=>JSON.parse(window.__log.filter(x=>x[0]==='Jetzt.setze').at(-1)[1].json)),neu=async()=>{await k('tab',{id:'tasks'});await k('tab',{id:'today'});await p.waitForTimeout(700)};
    await p.clock.setFixedTime(await um(9));await neu();let o=await stand();assert.equal(o.aufgabe.ab,await um(14,45));assert.equal(o.termine[0].ab,o.aufgabe.ab);assert.equal(o.aufgabe.schritte.filter(x=>!x.d).length,5);
    await p.clock.setFixedTime(await um(14,50));await neu();o=await stand();assert.equal(o.aufgabe.ab,undefined);assert.deepEqual(o.termine,[]);
    await p.evaluate(()=>{window.__taten=[{art:'neu',id:'',nr:-1,t:'',at:Date.now()}];window.__hoerer['Jetzt.tat'].forEach(f=>f({}))});await p.waitForSelector('#cap-t');assert.deepEqual(s.fehler,[]);await s.c.close()});
  for(const plat of ['android','ios'])await t('Bildschirm bleibt nur an, solange der Fokus-Timer läuft: '+plat,async()=>{
    const s=await seite(br,{plat,acc:OK,items:alles}),{p}=s;await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(800);
    const k=(a,o={})=>p.evaluate(([a,o])=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()},[a,o]),an=()=>p.evaluate(()=>(window.__log.filter(x=>x[0].startsWith('KeepAwake.')).pop()||[])[0]==='KeepAwake.keepAwake');
    assert.equal(await an(),false);await k('focus',{});assert.equal(await an(),true);await k('fpause');assert.equal(await an(),false);await k('fpause');assert.equal(await an(),true);
    await k('fclose');assert.equal(await an(),false);assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Plus-Fenster: Text bleibt nach Zurück und Neustart, „Abbrechen“ und „Festhalten“ räumen ihn weg',async()=>{
    const s=await seite(br,{plat:'android',acc:OK,items:alles}),{p}=s,k=drueck(p),da=()=>p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav')),wert=async()=>{await k('capture');return p.inputValue('#cap-t')};await da();await p.waitForTimeout(1200);
    await k('capture');await p.fill('#cap-t','Halber Gedanke');await p.evaluate(()=>window.__hoerer['App.backButton'].forEach(f=>f({})));assert.equal(await wert(),'Halber Gedanke');
    await p.fill('#cap-t','Mama anrufen morgen 18 Uhr');await p.reload();await da();await p.waitForTimeout(800);assert.equal(await wert(),'Mama anrufen morgen 18 Uhr');assert.match(await p.textContent('#cap-when'),/morgen um 18:00/);
    await p.click('.sheet [data-act=close]');assert.equal(await wert(),'');await p.fill('#cap-t','Fertig');await p.click('[data-act=capsave]');assert.equal(await wert(),'');assert.deepEqual(s.fehler,[]);await s.c.close()});
  for(const plat of ['ios','android'])await t(plat+': Termine vom Handy lesen, Kalender auswählen, ohne Erlaubnis und nach dem Entzug',async()=>{
    const s=await seite(br,{plat,acc:OK,items:[{kind:'profile',id:'profile',name:'Test',xp:0,spent:0,goal:100,stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},rewards:[],lastOpen:'2099-01-01',einst:1,teile:{}}]}),{p}=s;await p.waitForSelector('#nav');await p.waitForTimeout(800);
    await p.evaluate(ios=>{const d=new Date();d.setHours(0,0,0,0);const m=d.getTime(),utc=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()),n=Date.now(),t=(id,calendarId,title,startDate,endDate,x={})=>({id,calendarId,title,startDate,endDate,isAllDay:false,status:'confirmed',availability:0,...x});
      window.__termine=[t('a','1','Läuft gerade',n-6e5,n+6e5),t('b','3','Meeting',n-6e5,n+12e5),t('c','2','Fluselo-Abo',n-6e5,n+6e5),t('d','1','Abgesagt',n-6e5,n+6e5,{status:'canceled'}),t('e','1','Feiertag',ios?m:utc,ios?m+864e5-1000:utc+864e5,{isAllDay:true}),t('f','1','Übermorgen frei',(ios?m:utc)+2*864e5,(ios?m-1000:utc)+3*864e5,{isAllDay:true})]},plat==='ios');
    const auf=async()=>{await p.locator('[data-act=profile]').first().click();await p.click('.p-z[data-id=termine]');await p.waitForSelector('#kal-box')},zu=()=>p.locator('#layer [data-act=close]').click(),tl=()=>p.evaluate(()=>(document.querySelector('.tl')||{}).innerText||'');
    await p.evaluate(()=>{window.__kalNein=true});await auf();await p.click('[data-act=kalhandy]');await p.waitForFunction(()=>/Einstellungen/.test(document.querySelector('#kal-box').innerText));assert.match(await p.innerText('#kal-box'),plat==='ios'?/Voller Zugriff/:/Berechtigungen/);
    await p.evaluate(()=>{window.__kalNein=false});await p.click('[data-act=kalhandy][data-id=an]');await p.waitForSelector('[data-so=kalwahl]');await p.locator('[data-so=kalwahl] summary').click();await s.foto('kalender-lesen');
    assert.deepEqual(await p.$$eval('[data-act=kalwahl]',l=>l.map(b=>b.innerText+b.getAttribute('aria-pressed'))),['Privattrue','Fluselofalse','Arbeittrue']);await zu();
    assert.match(await tl(),/Feiertag[\s\S]*Läuft gerade[\s\S]*Meeting/);assert.doesNotMatch(await tl(),/Fluselo-Abo|Abgesagt|Übermorgen/);await s.foto('termine-heute');
    await auf();await p.locator('[data-act=kalwahl][data-id="3"]').click();await p.waitForFunction(()=>!/Meeting/.test(document.querySelector('.tl').innerText));await zu();
    assert(!s.netz.some(x=>x[1]==='fokus-termine'||/Läuft gerade|Feiertag/.test(x[2]||'')),'Termine bleiben auf dem Handy');
    await p.evaluate(()=>{window.__kalDarf='denied'});await auf();await p.evaluate(async()=>{await FLUSELO_NATIV.termine.laden()});assert.equal(await p.evaluate(()=>FLUSELO_NATIV.termine.an()),false);await zu();await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForFunction(()=>!document.querySelector('.kt'));
    assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Android: Zettel fotografieren und Bild auswählen, eigener Kalender zuerst',async()=>{
    for(const plat of ['android','ios']){const s=await seite(br,{plat,acc:MIT_KI,ja:true,items:alles,ua:plat==='android'?'Mozilla/5.0 (Linux; Android 16; Pixel 7) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36':'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148'}),{p}=s,k=drueck(p);await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(1200);
      await k('capture');assert.deepEqual(await p.$$eval('[data-foto]',l=>l.map(i=>i.parentNode.innerText.trim()+(i.hasAttribute('capture')?'*':''))),plat==='android'?['Zettel fotografieren*','Bild auswählen']:['Foto von Zettel oder Brief']);await s.foto('foto-knopf');
      await k('close');await k('cal',{id:'t_1'});assert.deepEqual(await p.$$eval('[data-act=calgo]',l=>l.map(b=>b.innerText+(b.classList.contains('pri')?'*':''))),plat==='android'?['In meinen Kalender*','Google im Browser']:['Apple Kalender*','Google Kalender']);await s.foto('kalender');assert.deepEqual(s.fehler,[]);await s.c.close()}});
  await t('Normales Konto: nirgends KI, Pakete oder Preise, keine KI-Anfrage',async()=>{
    const s=await seite(br,{plat:'ios',acc:OK,items:alles}),k=drueck(s.p);await s.p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await s.p.waitForTimeout(2500);
    const pruef=async(n,w)=>{const x=await s.p.evaluate(()=>document.body.innerText+[...document.querySelectorAll('body [aria-label],body [placeholder]')].map(e=>'\n'+(e.getAttribute('aria-label')||'')+' '+(e.placeholder||'')).join(''));assert(!KI_WORT.test(x),n+': '+(x.match(new RegExp('.{0,60}(?:'+KI_WORT.source+').{0,60}'))||[])[0]);if(w)assert(x.includes(w),n+' ohne „'+w+'“');await s.foto('frei-'+n)};
    for(const tab of ['today','tasks','rewards','partner']){await k('tab',{id:tab});await s.p.waitForTimeout(300);await pruef(tab)}
    await k('tab',{id:'today'});
    for(const [n,a,o,w] of [['buddy','buddy',{},'Ich komme nicht in Gang'],['aussehen','hub',{t:'look'}],['zuhause','hub',{t:'home'}],['laden','hub',{t:'shop'}],['neu','capture'],['aufgabe','edit',{id:'t_1'}],['zuviel','toomuch'],['gefuehl','tm',{v:'feel',f:'überfordert'}],['abend','evening'],['profil','profile',{},'Abmelden'],['einstieg','ein'],['loeschen','delsheet',{},'Endgültig']]){await k(a,o);await s.p.waitForTimeout(350);await pruef(n,w);await k('close');await s.p.waitForTimeout(150)}
    await k('ein');for(let i=0;i<5;i++){await k('eingo',{i:String(i)});await s.p.waitForTimeout(200);await pruef('einstieg'+i)}await k('close');
    await k('tour');let schritte=0;for(let i=0;i<16;i++){await s.p.waitForTimeout(80);if(!await s.p.locator('#tour .t-card').count())break;schritte++;await pruef('tour'+i);await k('tnext')}
    assert.equal(schritte,6,'Rundgang');
    await k('focus',{id:'t_1'});await s.p.waitForTimeout(500);await pruef('fokus');
    assert(!s.netz.some(q=>q[1]==='fokus-ai'));assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Freigeschaltet: erst nach Zustimmung KI, im Profil wieder abschaltbar',async()=>{
    const s=await seite(br,{plat:'ios',acc:MIT_KI,items:alles}),k=drueck(s.p);await s.p.waitForSelector('#g-kia');await s.foto('ki-zustimmung');assert(!s.netz.some(q=>q[1]==='fokus-ai'));
    await s.p.click('#g-kia');await s.p.waitForFunction(()=>!document.querySelector('#gate'));assert(s.netz.some(q=>q[0]==='POST'&&q[1]==='fokus_consents'&&/"kind":"ki"/.test(q[2])));
    await s.p.waitForTimeout(1500);await k('coach');await s.p.waitForSelector('#coach-in');await k('close');
    await k('kiwahl');await s.p.click('[data-act=kiwahlgo]');await s.p.waitForTimeout(3000);assert(s.netz.some(q=>q[0]==='DELETE'&&q[1]==='fokus_consents'));
    assert.equal(await s.p.locator('#g-kia').count(),0);await k('coach');await s.p.waitForTimeout(300);assert.equal(await s.p.locator('#coach-in').count(),0);assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Daten-Übersicht: stimmt mit dem überein, was wirklich an die KI geht',async()=>{
    const tag=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'}),geheim=[{id:'t_9',kind:'task',title:'Steuer sortieren',notiz:'GEHEIMNOTIZ',mins:15,prio:'mid',plan:'today',steps:[],created:1},{id:'d_'+tag,kind:'day',xp:0,done:0,focus:0,note:'GEHEIMABEND'},
      {id:'profile',kind:'profile',name:'Testname',lastOpen:tag,goal:3,seen:1,einst:1,xp:0,rewards:[],stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},us:{me:'adhs',other:'',ai:false,share:false}}];
    let s=await seite(br,{plat:'ios',acc:OK,items:geheim}),k=drueck(s.p);await s.p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await s.p.waitForTimeout(1500);
    await k('profile',{id:'konto'});await s.p.click('.sheet [data-act=daten]');let x=await s.p.innerText('.sheet');assert.match(x,/Die KI ist bei dir aus/);assert(!/Claude|Anthropic/.test(x));await s.foto('daten-ohne');assert.deepEqual(s.fehler,[]);await s.c.close();
    s=await seite(br,{plat:'ios',acc:MIT_KI,ja:true,items:geheim});k=drueck(s.p);await s.p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await s.p.waitForTimeout(1500);
    await k('daten');x=await s.p.innerText('.sheet');assert.match(x,/Die KI ist bei dir an/);assert.match(x,/Anthropic aus den USA/);await s.foto('daten-mit');await k('close');
    await k('coach');await s.p.fill('#coach-in','Hallo du');await s.p.press('#coach-in','Enter');await s.p.waitForTimeout(700);await k('close');await k('aiplan');await s.p.waitForTimeout(700);await k('close');await k('review');await s.p.waitForTimeout(700);await k('close');await k('evening');await s.p.waitForTimeout(700);
    const ki=s.netz.filter(q=>q[1]==='fokus-ai').map(q=>q[2]);assert.equal(ki.length,4);
    assert.match(ki[0],/Testname/);assert.match(ki[0],/Steuer sortieren/);assert.match(ki[1],/Steuer sortieren/);assert(!/Steuer|Testname/.test(ki[2]),'Rückblick nur Zahlen');
    for(const q of ki)assert(!/GEHEIM|example\.org|Selbst angegeben, wie/.test(q),q.slice(0,300));
    assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Natürliche Stimme: erst nach Zustimmung, sonst Gerätestimme, Widerruf beim Wechsel',async()=>{
    let code=200;const s=await seite(br,{plat:'ios',acc:MIT_KI,ja:true,items:alles,stimme:()=>code}),k=drueck(s.p),ruf=()=>s.netz.filter(q=>q[1]==='fokus-stimme').map(q=>JSON.parse(q[2])),geraet=async()=>(await s.log()).filter(x=>x[0]==='TextToSpeech.speak').length;
    await s.p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await s.p.waitForTimeout(1500);
    // Der Test-Server meldet jede Einwilligung als vorhanden, hier soll sie noch fehlen
    await s.p.evaluate(()=>localStorage.removeItem('fluselo.stimme'));
    const waehle=v=>s.p.evaluate(v=>document.querySelector(`[data-k=voice][data-v="${v}"]`).click(),v);
    await k('hub',{t:'look'});await s.p.waitForTimeout(400);await waehle('jonas');await s.p.waitForTimeout(300);
    assert.equal(ruf().length,0);assert.equal(await s.p.evaluate(()=>document.querySelector('#b-natur').hidden),false);
    await s.p.evaluate(()=>{const d=document.querySelector('#b-natur').closest('details');if(d)d.open=true;document.querySelector('#b-natur').scrollIntoView({block:'center'})});await s.foto('stimmen');
    await k('bnatur');await s.p.waitForTimeout(700);
    assert(s.netz.some(q=>q[0]==='POST'&&q[1]==='fokus_consents'&&/"kind":"stimme"/.test(q[2])));assert.deepEqual(ruf().map(x=>x.voice),['jonas']);assert.equal(await geraet(),0);
    await waehle('jonas');await s.p.waitForTimeout(300);assert.equal(ruf().length,1,'gleiche Probe kostet nicht doppelt');
    code=429;await waehle('lucy');await s.p.waitForTimeout(500);assert.equal(ruf().length,2);assert.equal(await geraet(),1);await s.p.getByText('macht bis morgen Pause').waitFor();
    // Schlüssel-Guthaben bei ElevenLabs leer: der Server meldet 502, auch dann liest die Gerätestimme
    code=502;await waehle('hannah');await s.p.waitForTimeout(500);assert.equal(ruf().length,3);assert.equal(await geraet(),2);
    await waehle('airy');await s.p.waitForTimeout(200);await k('bsave');await s.p.waitForTimeout(500);
    assert.equal(ruf().length,3);assert(s.netz.some(q=>q[0]==='DELETE'&&q[1]==='fokus_consents'));assert.deepEqual(s.fehler,[]);await s.c.close()});
  for(const plat of ['ios','android'])await t(plat+': Erinnerungen & Kalender springt beim Öffnen nicht',async()=>{
      const s=await seite(br,{plat,acc:OK,items:alles}),{p}=s,k=drueck(p);await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(800);
      const sprung=()=>p.evaluate(async()=>{await document.fonts.ready;const o=()=>[document.querySelector('#kal-box').getBoundingClientRect().top-document.querySelector('#push-box').getBoundingClientRect().top,document.querySelector('#push-box').innerText.slice(0,30)],b=document.createElement('button');b.dataset.act='profile';b.dataset.id='termine';document.body.append(b);b.click();b.remove();const a=o();await new Promise(r=>setTimeout(r,700));return [a,o()]});
      let [a,b]=await sprung();assert.deepEqual(a,b);assert.match(a[1],/^Fluselo stupst/);await p.click('[data-act=pushon]');await p.waitForSelector('[data-act=pushoff]');await k('close');[a,b]=await sprung();assert.deepEqual(a,b);assert.match(a[1],/^An\./);
      assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Apple Watch: Tag geht hin, Taten kommen mit ihrer Uhrzeit an, auch verspätet und doppelt',async()=>{
    const gestern=new Date(Date.now()-864e5).toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'});
    const T=(id,o)=>({id,kind:'task',mins:15,prio:'mid',plan:'today',day:heute,steps:[],created:1,...o});
    const items=[T('t_b',{title:'Bericht',mins:25,prio:'high',steps:[{t:'Öffnen',d:true},{t:'Tippen',d:false},{t:'Lesen',d:false}]}),T('t_k',{title:'Einkaufen',einkauf:true,steps:[{t:'Milch',d:false},{t:'Brot',d:false}]}),
      T('t_r',{title:'Tabletten',repeat:'daily',lastReset:heute}),T('t_w',{title:'Wäsche',done:true,doneAt:Date.now()}),alles[2]];
    const s=await seite(br,{plat:'ios',acc:OK,items}),p=s.p;await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(1500);
    const stand=async()=>JSON.parse((await s.log()).filter(x=>x[0]==='Uhr.stand').at(-1)[1].json);
    const tat=async(...l)=>{await p.evaluate(l=>{window.__uhr.push(...l);window.__hoerer['Uhr.tat'].forEach(f=>f({}))},l);await p.waitForTimeout(900)};
    const prof=()=>{const d=Object.fromEntries(items.map(i=>[i.id,i]));for(const q of s.netz)if(q[0]==='POST'&&q[1]==='fokus_items')for(const z of [].concat(JSON.parse(q[2])))d[z.id]=z.data;return d};
    let x=await stand();assert.equal(x.tag,heute);assert.equal(x.fertig,1);assert.equal(x.timer,null);assert.deepEqual(x.auf.map(a=>a.id).sort(),['t_b','t_k','t_r']);
    assert.deepEqual([x.auf[0].id,x.auf[0].m,x.auf[0].schon,x.auf[0].sch],['t_b',25,1,[{i:1,t:'Tippen'},{i:2,t:'Lesen'}]]);assert.equal(x.auf.find(a=>a.id==='t_k').kauf,true);
    // Schritt doppelt geschickt: zählt einmal. Unbekannte Aufgabe und Routine von gestern: nichts passiert.
    const J=Date.now(),a={id:'u1',art:'schritt',at:J-5e3,auf:'t_b',i:1,t:'Tippen'};
    await tat(a,a,{id:'u2',art:'fertig',at:J,auf:'t_weg'},{id:'u3',art:'fertig',at:J-864e5,auf:'t_r'});await tat(a);
    let d=await prof();assert.deepEqual(d.t_b.steps.map(q=>q.d),[true,true,false]);assert.equal(d.profile.xp,53);assert(!d.t_r.done);
    x=await stand();assert.deepEqual(x.ok,['u3','u1','u2']);assert.deepEqual(x.auf.find(q=>q.id==='t_b').sch,[{i:2,t:'Lesen'}]);assert.equal(await p.evaluate(()=>window.__uhr.length),0);
    // Timer lief schon 10 Minuten, als das iPhone davon erfährt
    await tat({id:'u4',art:'start',at:J-6e5,auf:'t_b',s:1500});x=await stand();assert.deepEqual([x.timer.auf,x.timer.an,x.timer.ende,x.timer.ganz],['t_b',true,J-6e5+15e5,1500]);assert.equal(await p.locator('#focus.on').count(),1);await s.foto('uhr-timer');
    // Vor vier Minuten angehalten: sechs Minuten zählen, 19 bleiben
    await tat({id:'u5',art:'pause',at:J-24e4,auf:'t_b'});x=await stand();assert.deepEqual([x.timer.an,x.timer.rest],[false,1140]);
    await tat({id:'u6',art:'weiter',at:J-12e4,auf:'t_b'});x=await stand();assert.equal(x.timer.ende,J-12e4+114e4);
    await tat({id:'u7',art:'fertig',at:J-6e4,auf:'t_b'});d=await prof();x=await stand();assert(d.t_b.done);assert.equal(d.profile.stats.focusMin,7);assert.equal(d.t_b.spent,7);assert.equal(x.timer,null);assert.equal(await p.locator('#focus.on').count(),0);
    // Ganzer Fokus ohne iPhone, vor Stunden: wird gutgeschrieben und geht nicht mehr auf
    await tat({id:'u8',art:'start',at:J-4*36e5,auf:'t_k',s:600});d=await prof();assert.equal(d.profile.stats.focusMin,17);assert.equal(await p.locator('#focus.on').count(),0);
    await p.evaluate(()=>FLUSELO_NATIV.abmelden());assert.deepEqual((await s.log()).filter(q=>q[0]==='Uhr.stand').at(-1)[1],{json:'{"ab":true}',leeren:true});
    assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Apple Watch: geführte Routine läuft mit jedem Haken weiter, der letzte Schritt schließt ab',async()=>{
    const T=(id,o)=>({id,kind:'task',mins:15,prio:'mid',plan:'today',day:heute,steps:[],created:1,...o});
    const items=[T('t_m',{title:'Morgen',prio:'high',steps:[{t:'Duschen',d:false,m:10},{t:'Anziehen',d:false,m:4},{t:'Frühstück',d:false,m:8}]}),T('t_z',{title:'Zettel',steps:[{t:'Suchen',d:false},{t:'Abheften',d:false}]}),alles[2]];
    const s=await seite(br,{plat:'ios',acc:OK,items}),p=s.p;await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(1500);
    const stand=async()=>JSON.parse((await s.log()).filter(x=>x[0]==='Uhr.stand').at(-1)[1].json);
    const tat=async(...l)=>{await p.evaluate(l=>{window.__uhr.push(...l);window.__hoerer['Uhr.tat'].forEach(f=>f({}))},l);await p.waitForTimeout(900)};
    const prof=()=>{const d=Object.fromEntries(items.map(i=>[i.id,i]));for(const q of s.netz)if(q[0]==='POST'&&q[1]==='fokus_items')for(const z of [].concat(JSON.parse(q[2])))d[z.id]=z.data;return d};
    let x=await stand(),m=x.auf.find(a=>a.id==='t_m');assert.equal(m.gef,true);assert.deepEqual(m.sch.map(q=>q.m),[10,4,8]);assert.equal(x.auf.find(a=>a.id==='t_z').gef,false);
    // Zwei Schritte ohne iPhone: Der dritte läuft seit dem zweiten Haken
    const J=Date.now();await tat({id:'g1',art:'start',at:J-12e4,auf:'t_m',s:600},{id:'g2',art:'schritt',at:J-9e4,auf:'t_m',i:0,t:'Duschen'},{id:'g3',art:'schritt',at:J-3e4,auf:'t_m',i:1,t:'Anziehen'});
    x=await stand();assert.deepEqual([x.timer.gef,x.timer.st,x.timer.an,x.timer.ganz,x.timer.ende],[true,'Frühstück',true,480,J-3e4+48e4]);await s.foto('uhr-routine');
    let d=await prof();assert.deepEqual(d.t_m.steps.map(q=>[q.d,q.z&&q.z[0]]),[[true,30],[true,60],[false,undefined]]);
    await tat({id:'g4',art:'schritt',at:Date.now(),auf:'t_m',i:2,t:'Frühstück'});await p.waitForTimeout(600);d=await prof();x=await stand();assert(d.t_m.done);assert.equal(x.timer,null);assert(!x.auf.some(a=>a.id==='t_m'));
    // Ohne Führung und ohne Timer genauso
    await tat({id:'g5',art:'schritt',at:Date.now(),auf:'t_z',i:0,t:'Suchen'},{id:'g6',art:'schritt',at:Date.now(),auf:'t_z',i:1,t:'Abheften'});d=await prof();x=await stand();assert(d.t_z.done);assert.deepEqual([x.fertig,x.auf],[2,[]]);
    assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Apple Watch: Termine wissen, wann sie dran sind, „Nur ein Hinweis“ und der letzte Haken gehen gleich raus',async()=>{
    const T=(id,o)=>({id,kind:'task',mins:15,prio:'mid',plan:'today',day:heute,steps:[],created:1,...o});
    const items=[T('t_a',{title:'Zettel',prio:'high',steps:[{t:'Suchen',d:false},{t:'Abheften',d:false}]}),T('t_z',{title:'Zahnarzt',slot:'15:30',mins:30,weg:20}),T('t_e',{title:'Müll',steps:[{t:'Tüte holen',d:false}]}),alles[2]];
    const s=await seite(br,{plat:'ios',acc:OK,items}),p=s.p;await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(1500);
    await p.clock.setFixedTime(await p.evaluate(d=>new Date(d+'T09:00:00').getTime(),heute));const tab=i=>p.evaluate(i=>document.querySelector('#nav').querySelectorAll('button')[i].click(),i);await tab(1);await p.waitForTimeout(600);
    const alleS=async()=>(await s.log()).filter(x=>x[0]==='Uhr.stand').map(x=>JSON.parse(x[1].json)),stand=async()=>(await alleS()).at(-1);
    const tat=async(...l)=>{await p.evaluate(l=>{window.__uhr.push(...l);window.__hoerer['Uhr.tat'].forEach(f=>f({}))},l);await p.waitForTimeout(900)};
    const um=h=>p.evaluate(([d,h])=>new Date(d+'T'+h).getTime(),[heute,h]);
    // Zwanzig Minuten Weg, eine Viertelstunde vorher rückt er nach vorn
    let x=await stand(),z=x.auf.find(a=>a.id==='t_z');assert.deepEqual([z.ab,z.zu],[await um('14:55:00'),await um('16:00:00')]);assert.equal(x.auf[0].id,'t_a');assert.equal(x.auf[0].ab,undefined);
    assert.equal(x.bis,await um('00:00:00')+864e5);assert.equal(x.geheim,false);
    // Am iPhone läuft etwas Neueres als der Start, der erst jetzt von der Uhr ankommt
    const J=await p.evaluate(()=>Date.now());await tat({id:'n1',art:'start',at:J,auf:'t_a',s:1500});await tat({id:'n2',art:'start',at:J-6e4,auf:'t_z',s:600});x=await stand();assert.equal(x.timer.auf,'t_a');assert.deepEqual(x.ok,['n1','n2']);
    await tat({id:'n3',art:'stopp',at:J+1e3,auf:'t_a'});assert.equal((await stand()).timer,null);
    // Kommt etwas an, während Fluselo noch das Vorige einträgt, bleibt es nicht liegen
    await p.evaluate(J=>{const n=(id,i,t)=>{window.__uhr.push({id,art:'schritt',at:J,auf:'t_a',i,t});window.__hoerer['Uhr.tat'].forEach(f=>f({}))};n('n4',0,'Suchen');n('n5',1,'Abheften')},J);await p.waitForTimeout(900);
    x=await stand();assert.deepEqual(x.ok.slice(-2),['n4','n5']);assert.equal(x.fertig,1);assert.equal(await p.evaluate(()=>window.__uhr.length),0);
    // Der einzige Schritt schließt die Aufgabe nicht ab, also läuft auch der Timer weiter
    await tat({id:'n6',art:'start',at:J,auf:'t_e',s:900},{id:'n7',art:'schritt',at:J,auf:'t_e',i:0,t:'Tüte holen'});x=await stand();assert.deepEqual([x.timer.auf,x.timer.an,x.auf.find(a=>a.id==='t_e').sch],['t_e',true,[]]);await tat({id:'n8',art:'fertig',at:J,auf:'t_e'});
    // Umgestellt und das iPhone sofort weggesteckt
    const k=drueck(p);await k('profile',{id:'termine'});await p.waitForSelector('[data-k=je-titel][data-v=off]',{state:'attached'});await p.waitForTimeout(600);
    await p.evaluate(()=>{document.querySelector('[data-k=je-titel][data-v=off]').click();Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});assert.equal((await stand()).geheim,true);
    assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Neue Android-Version wird einmal angeboten',async()=>{
    const s=await seite(br,{plat:'android',acc:MIT_KI,ja:true,items:[{id:'profile',kind:'profile',name:'Test',goal:3}],neu:'v9.0.1'});await s.p.getByText('Fluselo 9.0.1 ist da').waitFor();await s.foto('neu');
    await s.p.click('[data-act=neuno]');await s.p.getByText('Fluselo 9.0.1 ist da').waitFor({state:'detached',timeout:5000});assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Chat: KI-Antwort melden, dann Konto löschen',async()=>{
    const s=await seite(br,{plat:'ios',acc:MIT_KI,ja:true,items:[{id:'profile',kind:'profile',name:'Test',goal:3}]});await s.p.waitForSelector('#nav');await s.p.waitForTimeout(1500);const klick=a=>s.p.evaluate(a=>{const b=document.createElement('button');b.dataset.act=a;document.body.append(b);b.click();b.remove()},a);
    await klick('coach');await s.p.fill('#coach-in','Hallo');await s.p.press('#coach-in','Enter');await s.p.click('[data-act=chatmehr]');await s.p.click('[data-act=aimeld]');await s.foto('melden');await s.p.click('[data-act=aimeldgo][data-id=falsch]');await s.p.waitForTimeout(300);
    const m=s.netz.find(q=>q[1]==='fokus_reports');assert.deepEqual(JSON.parse(m[2]),{uid:UID,grund:'falsch',text:'Fang mit einem kleinen Schritt an.'});
    await klick('delsheet');await s.foto('loeschen');await s.p.check('[name=del-w][value=fluselo]');await s.p.fill('#del-in','LÖSCHEN');await s.p.click('[data-act=delgo]');await s.p.waitForTimeout(500);
    assert(s.netz.some(q=>q[1]==='fokus_delete_me')&&!s.netz.some(q=>q[1]==='delete_account'));assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Chat in der Krise: feste Antwort sofort, Nummern statt Aufgaben, KI bekommt den Hinweis',async()=>{
    let antwort='Ich höre dir zu. Ist gerade jemand bei dir?';const s=await seite(br,{plat:'ios',acc:MIT_KI,ja:true,items:alles,ki:()=>antwort}),p=s.p,k=drueck(p);await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(1200);
    const ruf=()=>s.netz.filter(q=>q[1]==='fokus-ai').map(q=>JSON.parse(q[2])),sag=async x=>{await p.fill('#coach-in',x);await p.press('#coach-in','Enter');await p.waitForTimeout(500)};
    await k('coach');await sag('Ich möchte am liebsten nicht mehr aufwachen');
    assert.equal(ruf().length,0,'erste Antwort kommt vom Gerät');assert.equal(await p.getAttribute('#chat .krise a.pri','href'),'tel:08001110111');assert.equal(await p.locator('#chat [data-act=coachfocus],#chat [data-act=bxmake],#chat [data-act=coachok]').count(),0);await s.foto('krise-chat');
    await sag('Nein, ich bin allein');assert.equal(ruf().length,1);const r=ruf()[0];assert.equal(r.tier,'complex');assert.match(r.messages.at(-1).content,/Hinweis der App, nicht von der Person/);assert.match(r.messages[0].content,/ohne Scherze und ohne Flirt/);
    assert.equal(await p.locator('#chat .krise').count(),1);assert.equal(await p.locator('#chat [data-act=coachfocus]').count(),0);await s.foto('krise-chat-weiter');
    await k('coachok');await p.waitForTimeout(100);assert.equal(await p.locator('#chat .krise').count(),0);
    // Was das Gerät nicht erkennt, meldet die KI mit einer Marke. Die Marke selbst sieht niemand
    antwort='[[hilfe]] Ich nehme das ernst. Denkst du daran, dir das Leben zu nehmen?';await sag('Bald muss sich keiner mehr über mich ärgern');assert.match(await p.locator('#chat .bub').last().innerText(),/^Ich nehme das ernst/);assert.equal(await p.locator('#chat .krise').count(),1);assert(!(await p.innerText('#chat')).includes('[['));
    await k('coachok');antwort='Das klingt schwer. Wie meinst du das?';await sag('Ich kann nicht mehr');assert.match(ruf().at(-1).messages.at(-1).content,/Erschöpfung/);assert.equal(await p.locator('#chat [data-act=ernster]').count(),1);assert.equal(await p.locator('#chat [data-act=coachfocus]').count(),0);await s.foto('krise-leise');
    await k('ernster');await p.waitForTimeout(100);assert.equal(await p.locator('#chat .krise').count(),1);assert.deepEqual(s.fehler,[]);await s.c.close()});
  await t('Chat ohne Krise: Stil und Regeln gehen mit, KI-Fehler führt zum Reden ohne KI',async()=>{
    let kaputt=false;const s=await seite(br,{plat:'ios',acc:MIT_KI,ja:true,items:alles,ki:()=>kaputt?'':'Öffne nur das Dokument.'}),p=s.p,k=drueck(p);await p.waitForFunction(()=>!document.querySelector('#gate')&&document.querySelector('#nav'));await p.waitForTimeout(1200);
    await k('coach');await p.fill('#coach-in','Ich drücke mich vor dem Bericht');await p.press('#coach-in','Enter');await p.waitForTimeout(500);
    const r=JSON.parse(s.netz.find(q=>q[1]==='fokus-ai')[2]);assert.equal(r.tier,'quick');assert.match(r.messages[0].content,/höchstens drei kurzen Sätzen/);assert.match(r.messages[0].content,/So klingst du zum Beispiel/);assert.match(r.messages[0].content,/Bericht schreiben/);assert(!/Hinweis der App/.test(r.messages.at(-1).content));
    assert.equal(await p.locator('#chat [data-act=coachfocus]').count(),1);await s.foto('chat-normal');
    kaputt=true;await p.fill('#coach-in','Und jetzt?');await p.press('#coach-in','Enter');await p.click('#chat [data-act=redauf]');assert.equal(await p.locator('#red-h [data-k=gang]').count(),1);
    await k('coach');await p.fill('#coach-in','Ich will nicht mehr leben');await p.press('#coach-in','Enter');await p.waitForTimeout(200);await p.fill('#coach-in','Hallo?');await p.press('#coach-in','Enter');await p.getByText('Die Nummern hier unten gehen trotzdem').waitFor();assert.equal(await p.locator('#chat .krise').count(),1);assert.deepEqual(s.fehler,[]);await s.c.close()});
  await ende(br);console.log(n+' Prüfungen bestanden');
})().catch(e=>{console.error('✗',e);process.exit(1)});
