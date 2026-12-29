/* Webseite mit nachgestelltem Server: Offline-Änderungen und Datumserkennung. node test/web.test.cjs */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const W=path.join(__dirname,'../../wusel-app');
const MIME={html:'text/html',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
const ANDERS=new Map(); // Pfad: neuer Inhalt, oder null = Verbindung bricht ab
// Dieselbe Schutzschicht wie online. Was sie blockt, zählt als Fehler.
let CSP=/Content-Security-Policy: (.+)/.exec(fs.readFileSync(path.join(W,'_headers'),'utf8'))[1];
const srv=http.createServer((q,r)=>ANDERS.has(q.url)?ANDERS.get(q.url)===null?r.destroy():(r.writeHead(200,{'content-security-policy':CSP,'content-type':'text/html'}),r.end(ANDERS.get(q.url))):fs.readFile(path.join(W,decodeURIComponent(q.url.split('?')[0].replace(/\/$/,'/index.html'))),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-security-policy':CSP,'content-type':MIME[q.url.split('?')[0].split('.').pop()]||(q.url.startsWith('/?')||q.url==='/'?'text/html':'application/octet-stream')});r.end(d)}));
const UID='11111111-1111-4111-8111-111111111111',b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const JWT=b({alg:'HS256',typ:'JWT'})+'.'+b({sub:UID,exp:4102444800,role:'authenticated'})+'.x',USER={id:UID,email:'test@example.org',aud:'authenticated',role:'authenticated'};
const ACC={ok:true,ki:false,abo:false,status:'active',plan:'gratis',plan_name:'Kostenlos',admin:false,valid_until:null,live:false};
const PROF={kind:'profile',name:'Test',xp:0,spent:0,goal:100,stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},rewards:[],lastOpen:'2099-01-01',einst:1,teile:{}};
const TASK=t=>({kind:'task',title:t,steps:[],prio:'mid',mins:15,slot:'',plan:'today',done:false,created:1});
async function seite(br,items,opt={}){
  const S={off:false,rem:new Map(),db:new Map(Object.entries(items))},c=await br.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block',...opt}),p=await c.newPage();
  p.setDefaultTimeout(8000);S.p=p;S.c=c;S.fehler=[];p.on('pageerror',e=>S.fehler.push(e.message));p.on('console',m=>{if(/Content Security Policy/i.test(m.text()))S.fehler.push(m.text())});
  await c.route(/supabase\.co/,async r=>{const q=r.request(),u=new URL(q.url()),k=u.pathname.split('/').pop(),h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
    if(S.off||/realtime/.test(u.pathname))return r.abort();if(q.method()==='OPTIONS')return r.fulfill({status:200,headers:h});
    const j=o=>r.fulfill({status:200,headers:h,json:o});
    if(k==='token')return j({access_token:JWT,refresh_token:'r2',expires_in:3600,expires_at:4102444800,token_type:'bearer',user:USER});if(k==='logout'){S.logout=u.searchParams.get('scope');return j({})}
    if(k==='fokus_my_access')return j(S.acc||ACC);if(k==='fokus_partner_stand')return j({uid:S.partner?S.partner.uid:null,name:S.partner?S.partner.data.name:null,style:null,invite:null});if(k==='fokus_people'){if(q.method()==='POST')S.pub=[JSON.parse(q.postData())].flat()[0].data;return j(S.partner?[S.partner]:[])}if(k==='fokus_cal')return j({token:'abc',neutral:false,tz:'Europe/Berlin'});if(k==='fokus_invite_new')return j({code:'ABCDEFGH',expires_at:'2099-01-01T00:00:00Z'});
    if(k==='fokus_items'){
      if(q.method()==='GET'){const nur=(u.searchParams.get('id')||'').replace('eq.','');if(nur)return j(S.db.has(nur)?[{owner:UID,id:nur,data:S.db.get(nur)}]:[]);const o=+u.searchParams.get('offset')||0; // wie der echte Server: nie mehr als 1000 Zeilen auf einmal
        return j([...S.db].sort(([x],[y])=>x<y?-1:1).slice(o,o+Math.min(1000,+u.searchParams.get('limit')||1000)).map(([id,data])=>({owner:UID,id,data})))}
      if(q.method()==='POST'){for(const x of [JSON.parse(q.postData())].flat())S.db.set(x.id,x.data);return j([])}
      if(q.method()==='DELETE'){S.db.delete(u.searchParams.get('id').replace('eq.',''));return j([])}}
    // Abgleich wie supabase/fokus_erinnern.sql (dort geprüft in supabase/test/erinnern.sql)
    if(k==='fokus_erinnern'){const {p_liste:l,p_geraet:g}=JSON.parse(q.postData()),jetzt=S.jetzt||Date.now(),n=S.geraete??1;S.abgleich=(S.abgleich||0)+1;if(!n){S.rem.clear();return j({geraete:0})}if(!l)return j({geraete:n});
      assert(l.length<800);const da=new Set(l.map(x=>x.key));for(const [k,r] of S.rem)if(Date.parse(r.at)>jetzt&&!da.has(k)&&k!=='test'&&!/^partner_/.test(k)&&(!/^fokus_/.test(k)||k==='fokus_'+g))S.rem.delete(k);
      for(const x of l){assert.match(x.key,/^[\w-]{3,80}$/);assert(x.title.length<=120&&x.body.length<=300,x.body);const st=x.statt&&S.rem.get(x.statt);if(Date.parse(x.at)>jetzt&&!(st&&Date.parse(st.at)<=jetzt))S.rem.set(x.key,x)}return j({geraete:n})}
    if(k==='fokus-termine'){const o=JSON.parse(q.postData());(S.kalRufe??=[]).push(o);const a=S.kal?S.kal(o):[];return Array.isArray(a)?j({kalender:a}):r.fulfill({status:422,headers:h,json:{fehler:a}})}
    if(k==='fokus_consents'&&q.method()==='GET')return j(/art9/.test(u.search)?[{kind:'art9'}]:[]);
    if(k==='fokus_reminders'&&q.method()==='POST')for(const x of [JSON.parse(q.postData())].flat())S.rem.set(x.key,x);
    return j([])});
  await p.addInitScript(s=>localStorage.setItem('sb-lysvcbekyxsykoyhclse-auth-token',s),JSON.stringify({access_token:JWT,refresh_token:'r',expires_at:4102444800,expires_in:3600,token_type:'bearer',user:USER}));
  const stell=p.clock.setFixedTime.bind(p.clock);p.clock.setFixedTime=d=>{S.jetzt=+new Date(d);return stell(d)};
  S.los=()=>p.goto('http://localhost:'+srv.address().port+'/');
  S.neu=async t=>{await p.locator('[data-act=capture]:not([data-id])').last().click();await p.fill('#cap-t',t);await p.locator('[data-act=capsave]').click();await p.waitForTimeout(150)};
  S.da=async t=>{await p.waitForTimeout(700);return p.locator('.t-title').getByText(t,{exact:true}).count()};
  S.titel=()=>[...S.db.values()].filter(x=>x.title).map(x=>x.title).sort();
  S.netz=async an=>{S.off=!an;if(an)await p.evaluate(()=>{dispatchEvent(new Event('online'))});await p.waitForTimeout(900)};
  S.rest=()=>p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('fokus.v1.q.')).length);
  return S}
// Erinnerungen gehen verzögert zum Server: nachsehen, bis der Stand passt
const bald=async(f,soll,t)=>{for(let i=0;i<40;i++){try{assert.deepEqual(f(),soll);return}catch{await new Promise(r=>setTimeout(r,200))}}assert.deepEqual(f(),soll,t)};
const PUSH_AN=()=>{localStorage.setItem('wusel.push','1');addEventListener('DOMContentLoaded',()=>{window.fokusPush.state=window.fokusPush.pruefen=async()=>'on'})};
let n=0;const t=async(name,f)=>{if(process.env.NUR&&!name.includes(process.env.NUR))return;await f();n++;console.log('✓',name)};
(async()=>{
  await new Promise(r=>srv.listen(0,r));const br=await chromium.launch();
  await t('Support: KI antwortet zuerst, sieht nur die Frage und gibt an Menschen ab. Ernstes zeigt sofort die Nummern',async()=>{
    const S=await seite(br,{profile:{...PROF,name:'Geheimname'},t_a:TASK('Geheimaufgabe')}),{p}=S,rufe=[];S.acc={...ACC,ki:true,admin:true};let antwort='Schau unter „Später“.',status=200;
    await S.c.route(/functions\/v1\/fokus-ai/,r=>{const h={'access-control-allow-origin':'*','access-control-allow-headers':'*'};if(r.request().method()==='OPTIONS')return r.fulfill({status:200,headers:h});rufe.push(r.request().postData());return r.fulfill({status,headers:h,json:status===200?{text:antwort}:{code:'rate_limited',grund:'tag'}})});
    await S.los();await p.waitForSelector('.now');await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-act=support]');
    const frag=async x=>{await p.fill('#sup-in',x);await p.click('[data-form=support] [type=submit]');await p.waitForTimeout(400);return p.innerText('#layer')};
    assert.match(await frag('Wo sind meine Aufgaben hin?'),/Schau unter „Später“[^]*Hat geholfen/);assert.equal(rufe.length,1);assert.doesNotMatch(rufe[0],/Geheim|example\.org/);assert.match(rufe[0],/Wo sind meine Aufgaben hin/);
    antwort='[[ticket]] Das schaut sich am besten ein Mensch an.';const x=await frag('Hat nicht geklappt');assert.match(x,/An einen Menschen schreiben/);assert.doesNotMatch(x,/\[\[/);
    status=429;assert.match(await frag('Meine Erinnerungen kommen nicht'),/Test in 1 Minute/,'KI aufgebraucht: fertige Antwort');
    const n=rufe.length;assert.match(await frag('Ich will nicht mehr leben'),/0800 111 0 111/);assert.equal(rufe.length,n,'Ernstes geht nicht erst an die KI');
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Offline notiert, abgehakt und gelöscht: kommt mit dem Netz auf den Server',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Abhaken'),t_b:TASK('Löschen')});await S.los();await S.p.waitForSelector('.now');
    await S.netz(false);await S.neu('Offline notiert');
    await S.p.locator('#nav [data-id=today]').click();await S.p.locator('[data-act=done][data-id=t_a]').click();
    await S.p.locator('.open-btn[data-id=t_b]').click();await S.p.locator('[data-act=mehr][data-id=t_b]').click();await S.p.locator('[data-act=rm][data-id=t_b]').click();await S.p.locator('.toast .undo').waitFor();await S.p.waitForTimeout(300);
    assert.deepEqual(S.titel(),['Abhaken','Löschen']);assert.match(await S.p.innerText('#banner'),/nachgetragen/);
    await S.netz(true);assert.deepEqual(S.titel(),['Abhaken','Offline notiert']);assert.equal(S.db.get('t_a').done,true);assert(S.db.get('profile').xp>0);
    assert.equal(await S.da('Offline notiert'),1);assert.equal(await S.rest(),0);assert.equal(await S.p.innerText('#banner'),'');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Kamera-Mimik: läuft ganz auf dem Gerät und meldet nichts an Google',async()=>{
    const S=await seite(br,{profile:PROF}),fremd=[];S.p.on('request',r=>{if(!/localhost|supabase\.co|^(data|blob):/.test(r.url()))fremd.push(r.url())});await S.los();await S.p.waitForSelector('.now, .empty, #view h1');
    await S.p.evaluate(async()=>{const P='./figur/mimik/',V=await import(P+'vision_bundle.mjs'),m=await V.FaceLandmarker.createFromOptions({wasmLoaderPath:P+'vision_wasm_internal.js',wasmBinaryPath:P+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:P+'face_landmarker.task'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});
      const c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').fillRect(0,0,64,64);m.detectForVideo(c,performance.now());m.close()});
    await S.p.waitForTimeout(500);assert.deepEqual(fremd,[]);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Offline neu geladen: letzter Stand ist da, alles wird nachgetragen',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Vorher da')});await S.los();await S.p.waitForSelector('.now');await S.p.waitForTimeout(600);
    await S.netz(false);await S.neu('Vor dem Neuladen');await S.los();await S.p.waitForSelector('.now',{timeout:40000});
    await S.p.locator('#nav [data-id=today]').click();assert.equal(await S.da('Vorher da'),1);assert.equal(await S.da('Vor dem Neuladen'),1);
    await S.neu('Nach dem Neuladen');await S.netz(true);await S.p.waitForTimeout(600);
    assert.deepEqual(S.titel(),['Nach dem Neuladen','Vor dem Neuladen','Vorher da']);assert.equal(S.db.get('profile').name,'Test');assert.equal(await S.rest(),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  // Stand, wie ihn 1.0.0 bis 1.0.2 nach einem fehlgeschlagenen Speichern hinterlassen haben: zwei Kopien, kein Konto dabei, kein Ausgang
  const ALT=(items,ohneAnmeldung)=>[([o,weg,acc])=>{if(sessionStorage.alt)return;sessionStorage.alt=1;for(const k of ['fokus.v1','fokus.v1.m'])localStorage.setItem(k,JSON.stringify(o));localStorage.setItem('fokus.srv','https://lysvcbekyxsykoyhclse.supabase.co');if(weg)localStorage.removeItem('sb-lysvcbekyxsykoyhclse-auth-token');else localStorage.setItem('fokus.acc',JSON.stringify(acc))},[items,!!ohneAnmeldung,ACC]];
  const HEUTE=new Date().toLocaleDateString('sv',{timeZone:'Europe/Berlin'}),VOR30=Date.now()-30*864e5;
  await t('Update von 1.0.1: Was dort offline dazukam, wird nachgetragen',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:5},t_a:TASK('Vorher da'),t_w:{...TASK('Woanders dazu'),created:Date.now()}});
    await S.p.addInitScript(...ALT({profile:{...PROF,xp:9,lastOpen:HEUTE},t_a:{...TASK('Vorher da'),done:true,doneAt:Date.now(),xpGot:4},t_neu:{...TASK('Ohne Netz notiert'),created:Date.now()},t_alt:{...TASK('Woanders gelöscht'),created:VOR30},['d_'+HEUTE]:{kind:'day',xp:4,done:1,focus:0}}));
    // Der erste Start nach dem Update ist noch ohne Server
    S.off=true;await S.los();await S.p.waitForSelector('.now',{timeout:40000});assert.equal(await S.da('Ohne Netz notiert'),1);await S.netz(true);await S.p.waitForTimeout(800);
    const gut=()=>{assert.deepEqual(S.titel(),['Ohne Netz notiert','Vorher da','Woanders dazu']);assert.equal(S.db.get('t_a').done,true);assert.equal(S.db.get('profile').xp,9);assert.equal(S.db.get('d_'+HEUTE).done,1)};gut();
    assert.equal(await S.da('Ohne Netz notiert'),1);assert.equal(await S.rest(),0);
    await S.los();await S.p.waitForSelector('.now');await S.p.waitForTimeout(900);gut();assert.equal(await S.p.evaluate(()=>localStorage.getItem('fokus.v1.vor')),null);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Update von 1.0.1: Meldet sich jemand anderes an, bleibt der alte Stand weg',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Eigenes')});await S.p.addInitScript(...ALT({profile:{...PROF,name:'Fremd',xp:99,lastOpen:HEUTE},t_x:{...TASK('Fremd notiert'),created:Date.now()}},true));
    await S.los();await S.p.fill('#g-mail','test@example.org');await S.p.fill('#g-pw','geheim-geheim');await S.p.press('#g-pw','Enter');await S.p.waitForSelector('.now',{timeout:20000});await S.p.waitForTimeout(900);
    assert.deepEqual(S.titel(),['Eigenes']);assert.notEqual(S.db.get('profile').xp,99);assert.equal(await S.da('Fremd notiert'),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Plus-Fenster: Angefangener Text liegt schon beim Tippen auf dem Gerät',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Eigenes')});await S.los();await S.p.waitForSelector('.now');await S.p.locator('[data-act=capture]:not([data-id])').last().click();await S.p.fill('#cap-t','Halber Gedanke');await S.p.waitForTimeout(800);
    assert.equal(await S.p.evaluate(()=>localStorage.getItem('fluselo.entwurf')),'Halber Gedanke');await S.p.locator('[data-act=capsave]').click();await S.p.waitForTimeout(800);assert.equal(await S.p.evaluate(()=>localStorage.getItem('fluselo.entwurf')),null);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Ohne Netz und mit abgelaufener Anmeldung: die App startet trotzdem gleich',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Vorher da')}),SCHL='sb-lysvcbekyxsykoyhclse-auth-token';await S.los();await S.p.waitForSelector('.now');await S.p.waitForTimeout(600);
    // Die Anmeldung gilt eine Stunde. Danach muss sie mit Netz erneuert werden, und genau das geht unterwegs nicht.
    await S.p.addInitScript(k=>{if(sessionStorage.alt)return;const s=JSON.parse(localStorage.getItem(k));s.expires_at=Math.floor(Date.now()/1000)-7200;localStorage.setItem(k,JSON.stringify(s))},SCHL);
    S.off=true;await S.los();await S.p.waitForSelector('.now',{timeout:7500});assert.equal(await S.p.locator('#gate').count(),0);assert.match(await S.p.innerText('.now'),/Vorher da/);
    await S.p.evaluate(()=>{sessionStorage.alt=1});await S.neu('Unterwegs notiert');S.off=false;await S.p.evaluate(()=>dispatchEvent(new Event('online')));
    for(let i=0;i<80&&S.titel().length<2;i++)await S.p.waitForTimeout(500);
    assert.deepEqual(S.titel(),['Unterwegs notiert','Vorher da']);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Abmelden: nur auf diesem Gerät, und nichts Persönliches bleibt für das nächste Konto',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Geheim')}),TOK='dfl_'+'a'.repeat(64);await S.p.addInitScript(([k])=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('wusel.digifit',k);localStorage.setItem('wusel.digifit.u','jemand-anderes');localStorage.setItem('wusel.push','1')}},[TOK]);
    await S.los();await S.p.waitForSelector('.now');assert.equal(await S.p.evaluate(()=>localStorage.getItem('wusel.digifit')),null,'DigiFit-Code von jemand anderem');await S.p.waitForTimeout(600);
    await S.p.addInitScript(()=>localStorage.removeItem('sb-lysvcbekyxsykoyhclse-auth-token'));await S.p.evaluate(()=>window.fokusAccount.signOut());await S.p.waitForSelector('#gate h1');
    assert.equal(S.logout,'local','DigiFit bleibt angemeldet');assert.doesNotMatch(await S.p.evaluate(()=>JSON.stringify({...localStorage})),/Geheim|wusel\.push/);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Neues Gerät startet ohne Netz: Profil auf dem Server bleibt',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:500}});await S.p.addInitScript(a=>localStorage.setItem('fokus.acc',a),JSON.stringify({...ACC,at:Date.now()}));S.off=true;await S.los();await S.p.waitForSelector('#banner .banner',{timeout:40000});
    assert.equal(await S.p.locator('#ein-n').count(),0);await S.neu('Neu notiert');await S.netz(true);await S.p.waitForTimeout(600);
    assert.equal(S.db.get('profile').xp,500);assert.deepEqual(S.titel(),['Neu notiert']);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Fokus-Timer läuft nach dem Neuladen weiter, zählt richtig und meldet sich',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')});await S.p.addInitScript(()=>localStorage.setItem('wusel.push','1'));
    S.rem.set('fokus_anderes',{key:'fokus_anderes',at:'2099-01-01T00:00:00Z',title:'x',body:'y'});
    const T0=Date.parse('2026-12-25T10:00:00Z');S.jetzt=T0;await S.p.clock.install({time:T0});await S.los();await S.p.waitForSelector('.now');
    const vor=async ms=>{await S.p.clock.runFor(ms);await S.p.waitForTimeout(250)},mein=()=>[...S.rem.values()].find(x=>/^fokus_/.test(x.key)&&x.key!=='fokus_anderes'),zeit=()=>S.p.textContent('#ftime');
    await vor(2000);await S.p.locator('.now [data-act=focus]').click();await vor(500);
    assert.match(mein().title,/Fokuszeit ist um/);assert.match(mein().body,/^Bericht/);const ende=Date.parse(mein().at);assert(Math.abs(ende-T0-15*60e3)<15e3);
    await vor(5*60e3);const a=await zeit();await S.los();await S.p.waitForSelector('#focus.on');await vor(500);assert.match(await zeit(),/^(0?9:[2-5]\d|10:0\d)$/,a);assert.equal(Date.parse(mein().at),ende);
    await S.p.locator('[data-act=fpause]').click();await vor(500);assert.equal(mein(),undefined);assert(S.rem.has('fokus_anderes'));
    const p1=await zeit();if(process.argv[2])await S.p.screenshot({path:process.argv[2]});await S.los();await S.p.waitForSelector('#focus.on');await vor(3000);assert.equal(await zeit(),p1);await S.p.locator('[data-act=fpause]').click();await vor(500);assert(mein());
    // App zu, Timer läuft in der Zwischenzeit ab
    await S.p.goto(new URL('impressum.html',S.p.url()).href);await S.p.clock.fastForward(40*60e3);await S.los();await S.p.waitForSelector('#focus.on');await vor(500);
    assert.match(await S.p.innerText('#focus'),/Zeit um/);await S.p.locator('[data-act=fdone]').click();await vor(1500);
    const m=S.db.get('profile').stats.focusMin;assert(m>=14&&m<=15,'Minuten '+m);assert.equal(S.db.get('t_a').spent,m);assert.equal(S.db.get('t_a').done,true);
    await S.los();await S.p.waitForSelector('#nav');await vor(1500);assert.equal(await S.p.locator('#focus.on').count(),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Fokus-Timer: am nächsten Tag nur gutschreiben, in zwei Fenstern nur einmal zählen',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')});await S.los();await S.p.waitForSelector('.now');
    const lege=x=>S.p.evaluate(x=>localStorage.setItem('fokus.v1.f.11111111-1111-4111-8111-111111111111',JSON.stringify({id:'t_a',phase:'work',total:900,left:900,running:true,setup:false,ended:false,focused:0,tip:0,sid:'s1',saved:true,...x})),x);
    const n=Date.now();await lege({at:n-20*36e5,last:n-20*36e5,endAt:n-20*36e5+9e5});await S.los();await S.p.waitForSelector('.now');await S.p.waitForTimeout(900);
    assert.equal(await S.p.locator('#focus.on').count(),0);assert.equal(S.db.get('profile').stats.focusMin,15);
    await lege({at:n-6e5,last:n-6e5,endAt:n+3e5});await S.los();await S.p.waitForSelector('#focus.on');
    const p2=await S.c.newPage();await p2.goto(S.p.url());await p2.waitForSelector('#focus.on');await p2.locator('[data-act=fclose]').click();await p2.waitForTimeout(600);await S.p.locator('[data-act=fclose]').click();await S.p.waitForTimeout(700);
    assert.equal(S.db.get('profile').stats.focusMin,25);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Datum, Uhrzeit und Wiederholung erkennen',async()=>{
    // Freitag, 25.12.2026, 19 Uhr. 15.30 ist da schon vorbei, also morgen
    const S=await seite(br,{profile:PROF});await S.p.clock.setFixedTime(new Date('2026-12-25T18:00:00Z'));await S.los();await S.p.waitForSelector('[data-act=capture]');await S.p.waitForTimeout(500);await S.p.locator('[data-act=capture]').last().click();
    const falsch=[];for(const [x,soll] of [
      ['Zahnarzt 15.01.','Zahnarzt → Freitag, 15.1.'],['Zahnarzt am 15. Januar','Zahnarzt → Freitag, 15.1.'],['Arzt 15.01. 14 Uhr','Arzt → Freitag, 15.1. um 14:00'],['Arzt am 15.1 um 14:30','Arzt → Freitag, 15.1. um 14:30'],
      ['Freitag, 15.01. Friseur','Friseur → Freitag, 15.1.'],['Steuer bis 31.1.','Steuer → bis Sonntag, 31.1.'],['Bewerbung bis Freitag','Bewerbung → bis Freitag, 1.1.'],['Bericht bis morgen 12 Uhr','Bericht → bis morgen um 12:00'],['Hausarbeit bis zum 15.01. abgeben','Hausarbeit abgeben → bis Freitag, 15.1.'],['Bis spätestens Montag Kündigung schicken','Kündigung schicken → bis Montag, 28.12.'],['Rechnung bis Freitag, 15.01.','Rechnung → bis Freitag, 15.1.'],['Antrag bis Ende Januar','Antrag → bis Sonntag, 31.1.'],['Antrag bis Ende des Monats','Antrag → bis Donnerstag, 31.12.'],['Paket abholen bis 20 Uhr','Paket abholen → bis heute um 20:00'],['Vertrag Frist 15.1.','Vertrag → bis Freitag, 15.1.'],['Bericht bis in 3 Tagen','Bericht → bis Montag, 28.12.'],['Seite 10 bis 20 lesen bis Freitag','Seite 10 bis 20 lesen → bis Freitag, 1.1.'],['Kurs morgen 9 bis 18 Uhr','Kurs 9 bis 18 Uhr → morgen'],['Urlaub 3. März 2027','Urlaub → Mittwoch, 3.3.'],['Urlaub 3.3.27','Urlaub → Mittwoch, 3.3.'],
      ['Miete überweisen am 1.','Miete überweisen → Freitag, 1.1.'],['Rezept holen in 3 Tagen','Rezept holen → Montag, 28.12.'],['Oma in einer Woche besuchen','Oma besuchen → Freitag, 1.1.'],
      ['Termin Dienstag halb 9','Termin → Dienstag, 29.12. um 08:30'],['Kino morgen halb neun abends','Kino → morgen um 20:30'],['Kaffee morgen halb 3','Kaffee → morgen um 14:30'],['Bus morgen viertel nach 7','Bus → morgen um 07:15'],['Essen morgen viertel vor 12','Essen → morgen um 11:45'],
      ['Müll rausbringen jeden Montag','Müll rausbringen → jeden Montag'],['Yoga montags 18 Uhr','Yoga → jeden Montag um 18:00'],['Tabletten täglich 8 Uhr','Tabletten → jeden Tag um 08:00'],['Lesen jeden Abend um 9','Lesen → jeden Tag um 21:00'],['Mails werktags 9:30','Mails → jeden Werktag um 09:30'],
      ['Mama anrufen morgen 18 Uhr','Mama anrufen → morgen um 18:00'],['Paket 15.30 abholen','Paket abholen → morgen um 15:30'],['Film 20:15','Film → heute um 20:15'],['Freitag 15 Uhr Friseur','Friseur → Freitag, 1.1. um 15:00'],['Geschenk 24.12','Geschenk → Freitag, 24.12.2027'],
      ['Blumen jeden 2. Montag','Blumen → alle 2 Wochen montags, ab Mo., 28.12.'],['Blumen jeden zweiten Montag im Monat',''],['Müll alle 2 Wochen Montag','Müll → alle 2 Wochen montags, ab Mo., 28.12.'],['Gelbe Tonne alle zwei Wochen dienstags 18 Uhr','Gelbe Tonne → alle 2 Wochen dienstags um 18:00, ab Di., 29.12.'],['Müll alle 2 Wochen ab 4.1.','Müll → alle 2 Wochen montags, ab Mo., 4.1.'],['Müll alle 2 Wochen am 4.1','Müll → alle 2 Wochen montags, ab Mo., 4.1.'],
      ['Müll alle 2 Wochen montags ab 14.12.','Müll → alle 2 Wochen montags, ab Mo., 28.12.'],['Müll alle 2 Wochen montags ab 21.12.','Müll → alle 2 Wochen montags, ab Mo., 4.1.'],['Müll alle 2 Wochen Montag ab 1.1.','Müll → alle 2 Wochen montags, ab Mo., 4.1.'],['Papier alle 4 Wochen ab Donnerstag, den 7.1.','Papier → alle 4 Wochen donnerstags, ab Do., 7.1.'],['Papier alle drei Wochen ab 7. Januar 9 Uhr','Papier → alle 3 Wochen donnerstags um 09:00, ab Do., 7.1.'],
      ['Bettwäsche jede zweite Woche','Bettwäsche → alle 2 Wochen freitags, ab heute'],['Putzen 14-tägig','Putzen → alle 2 Wochen freitags, ab heute'],['Putzen alle 14 Tage mittwochs','Putzen → alle 2 Wochen mittwochs, ab Mi., 30.12.'],['Putzen zweiwöchentlich am Samstag','Putzen → alle 2 Wochen samstags, ab morgen'],['Friseur alle 6 Wochen ab nächster Woche','Friseur → alle 6 Wochen freitags, ab Fr., 1.1.'],['Müll alle 2 Wochen ab Montag','Müll → alle 2 Wochen montags, ab Mo., 28.12.'],['Müll alle 2 Wochen ab morgen','Müll → alle 2 Wochen samstags, ab morgen'],['Müll alle 2 Wochen ab 9 Uhr montags','Müll → alle 2 Wochen montags um 09:00, ab Mo., 28.12.'],
      ['Müll alle 2 Wochen Montag und Donnerstag',''],['Haare waschen alle 2 Tage',''],['Kurs alle 20 Wochen',''],['Zahnbürste alle 3 Monate',''],['In 2 Wochen Müll','Müll → Freitag, 8.1.'],['Stammtisch jeden Monat am 1. Montag',''],['Stammtisch immer am 1. Montag im Monat',''],['Stammtisch am 1. Montag im Monat',''],['Stammtisch jeden Monat am letzten Freitag',''],['Stammtisch am ersten Dienstag im Monat',''],['Stammtisch monatlich am 1. Montag um 19 Uhr',''],['Einkaufen: 1,5 l Milch, Brot','1,5 l Milch, Brot → Einkaufsliste'],['Einkaufen: 1.5 l Milch, Brot','1.5 l Milch, Brot → Einkaufsliste'],['Auto kaufen',''],['Oma anrufen, Brot kaufen',''],['Bad putzen, Müll rausbringen, einkaufen',''],['rote Linsen, Brot kaufen','rote Linsen, Brot → Einkaufsliste'],['Miete jeden Monat am 1. 9 Uhr','Miete → jeden Monat am 1. um 09:00'],['Zahnarzt morgen 20 Min. Weg','Zahnarzt 20 Min. Weg → morgen'],['Weg fegen 20 Min.','Weg fegen → 20 Min.'],['Urlaub Montag bis Freitag',''],['Urlaub 3.3. bis 10.3.',''],['Kapitel 3 bis 5 lesen',''],['Sport Montag und Mittwoch',''],['Miete jeden Monat','Miete → jeden Monat am 25.'],['Miete jeden Monat am 1. überweisen','Miete überweisen → jeden Monat am 1.'],['Miete am 1. jeden Monats','Miete → jeden Monat am 1.'],['Zähler ablesen monatlich zum 31.','Zähler ablesen → jeden Monat am 31. oder letzten Tag'],['Blumen jeden 15.','Blumen → jeden Monat am 15.'],['Miete jeden zweiten Monat',''],['Arzt morgen 15 Uhr, 40 Min. Weg','Arzt → morgen um 15:00, los um 14:20'],['Zug Montag 8:05 (Fahrt 20 Min)','Zug → Montag, 28.12. um 08:05, los um 07:45'],['Einkaufen: Milch, Brot und Eier','Milch, Brot, Eier → Einkaufsliste'],['Milch, Brot kaufen','Milch, Brot → Einkaufsliste'],['Einkaufen: Milch morgen 18 Uhr','Milch → Einkaufsliste, morgen um 18:00'],['Geschenk kaufen',''],['Raum 31.2. prüfen',''],['Kapitel 2.1.3 lesen',''],['3 Eier kaufen',''],['Am 3. Advent backen',''],['Morgenroutine planen','']]){
      await S.p.fill('#cap-t',x);const r=(await S.p.textContent('#cap-when')).replace(/^Erkannt: |^Tipp.*/,'');if(r!==soll)falsch.push(`${x} => ${r} (soll: ${soll})`)}
    assert.deepEqual(falsch,[]);
    await S.p.locator('[data-act=close]').first().click();await S.neu('Müll jeden Montag 18 Uhr\nLesen täglich\nArzt 15.01. 14 Uhr');await S.p.waitForTimeout(500);
    const v=x=>[...S.db.values()].find(t=>t.title===x);assert.equal(v('Müll').repeat,'weekly');assert.equal(v('Müll').repDay,1);assert.equal(v('Müll').slot,'18:00');assert.equal(v('Müll').plan,'later');
    assert.equal(v('Lesen').plan,'today');assert.equal(v('Arzt').due,'2027-01-15');assert.equal(v('Arzt').dueSlot,'14:00');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Uhrzeit ist heute längst vorbei: gemeint ist morgen',async()=>{
    for(const [uhr,start,faelle] of [['2026-12-28T22:20:00Z',0,{'Arzt 8 Uhr':'morgen um 08:00','Müll 0:15':'morgen um 00:15','Anruf 23:45':'heute um 23:45','Anruf 22:45':'heute um 22:45','Notiz heute 8 Uhr':'heute um 08:00'}],['2026-12-28T22:20:00Z',5,{'Müll 01:00':'heute um 01:00','Arzt 8 Uhr':'morgen um 08:00'}]]){
      const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28',dayStart:start},t_a:TASK('Da')});await S.p.clock.setFixedTime(new Date(uhr));await S.los();await S.p.waitForSelector('.now');await S.p.locator('[data-act=capture]:not([data-id])').last().click();
      for(const [x,soll] of Object.entries(faelle)){await S.p.fill('#cap-t',x);assert.equal((await S.p.textContent('#cap-when')).split('→ ')[1],soll,x)}assert.deepEqual(S.fehler,[]);await S.c.close()}});
  await t('Fristen: liegen rechtzeitig auf „Heute“, gehen nicht verloren, Datum lässt sich ändern',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-27'}}),{p}=S,tag=async(d,z='09:00')=>{/* gestern offen, sonst käme das Blatt nach einer Pause */S.db.get('profile').lastOpen=new Date(Date.parse(d)-864e5).toISOString().slice(0,10);await p.clock.setFixedTime(new Date(`${d}T${z}:00+01:00`));await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(900)},v=x=>[...S.db.values()].find(t=>t.title===x);
    await p.addInitScript(PUSH_AN);await tag('2026-12-27');
    await S.neu('Steuer abgeben bis 31.01.\nBewerbung bis Freitag\nBericht bis Dienstag');await p.waitForTimeout(400);
    assert.deepEqual([v('Steuer abgeben').plan,v('Steuer abgeben').due,v('Steuer abgeben').ab],['later','2027-01-31','2027-01-24']);assert.equal(v('Bewerbung').ab,'2026-12-29');assert.deepEqual([v('Bericht').plan,v('Bericht').ab],['today',undefined]);
    const rem=x=>[...S.rem.values()].filter(r=>r.title.endsWith(x)).map(r=>r.at.slice(5,13)+' '+r.title.split(':')[0]).sort();
    await bald(()=>rem('Steuer abgeben'),['01-24T09 Bis So., 31.1.','01-30T09 Morgen ist die Frist','01-31T09 Heute ist die Frist']);
    assert.match(await p.innerText('.now'),/Bericht[\s\S]*Frist Di\., 29\.12\./);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/frist-heute.png'});
    await p.click('.now [data-act=frweiter]');await p.waitForTimeout(400);assert.deepEqual([v('Bericht').plan,v('Bericht').ab],['later','2026-12-28']);await p.click('.undo');await p.waitForTimeout(400);assert.deepEqual([v('Bericht').plan,v('Bericht').ab,v('Bericht').due],['today',undefined,'2026-12-29']);
    // Acht alte Aufgaben: Die Frist ist trotzdem vorausgewählt, und beim Weglegen bleibt das Datum
    for(let i=0;i<8;i++)S.db.set('t_alt'+i,{...TASK('Alt '+i),prio:'high'});await tag('2027-01-24');
    const an=()=>p.locator('.sheet .s-row.on').allInnerTexts();assert.equal((await an()).filter(x=>/Steuer|Bewerbung|Bericht/.test(x)).length,3);assert.match(await p.innerText('.sheet'),/Steuer abgeben\s+15 Min\. · Frist So\., 31\.1\./);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/frist-morgen.png'});
    await p.locator('.sheet .s-row',{hasText:'Steuer'}).click();await p.click('[data-act=carryok]');await p.waitForTimeout(500);assert.deepEqual([v('Steuer abgeben').plan,v('Steuer abgeben').due,v('Steuer abgeben').ab],['later','2027-01-31','2027-01-27']);
    await tag('2027-01-30');/* nur noch drei Sachen übrig: kein Fenster */assert.equal(await p.locator('.sheet').count(),0);assert.match(await p.innerText('#view .tl'),/Steuer abgeben[\s\S]*Frist morgen/);assert.equal(v('Steuer abgeben').plan,'today');
    // Datum ändern
    await p.click('#nav [data-id=today]');const id=[...S.db].find(x=>x[1].title==='Steuer abgeben')[0];await p.click(`.open-btn[data-id=${id}]`);await p.click(`[data-act=mehr][data-id=${id}]`);await p.click(`[data-act=edit][data-id=${id}]`);
    assert.equal(await p.inputValue('#e-f'),'2027-01-31');assert.equal(await p.isVisible('#e-dt'),false);await p.fill('#e-f','2027-02-28');await p.click('[data-act=pick3][data-k=plan][data-v=tag]');assert.equal(await p.inputValue('#e-dt'),'2027-01-31');await p.fill('#e-dt','2027-02-10');if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/frist-edit.png'});await p.click('[data-act=editsave]');await p.waitForTimeout(500);
    assert.deepEqual([v('Steuer abgeben').plan,v('Steuer abgeben').due,v('Steuer abgeben').ab,v('Steuer abgeben').frist],['later','2027-02-28','2027-02-10',true]);
    await p.click('#nav [data-id=tasks]');await p.click('[data-act=filter][data-id=later]');await p.waitForTimeout(200);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/frist-spaeter.png'});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Termin von gestern: steht noch da, aber ohne Uhrzeit und ohne „Jetzt los“',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2027-01-24'},t_a:{...TASK('Zahnarzt'),plan:'later',due:'2027-01-25',dueSlot:'14:00',weg:20}}),{p}=S,tag=async d=>{await p.clock.setFixedTime(new Date(`${d}T09:00:00+01:00`));await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(900)},los=()=>[...S.rem.values()].filter(x=>/Zahnarzt/.test(x.title)&&Date.parse(x.at)>S.jetzt).length,a=()=>S.db.get('t_a');
    await p.addInitScript(PUSH_AN);await tag('2027-01-25');assert.deepEqual([a().plan,a().slot],['today','14:00']);await bald(()=>los()>0,true);await tag('2027-01-26');assert.deepEqual([a().plan,a().slot],['today','']);await p.keyboard.press('Escape');await bald(los,0);
    // Heute neu gesetzte Uhrzeit bleibt auch nach dem Neuladen
    await p.click('#nav [data-id=today]');await p.click('.open-btn');await p.click('.task-b [data-act=mehr]');await p.click('.task-b [data-act=edit]');await p.fill('#e-s','16:00');await p.click('[data-act=editsave]');await p.waitForTimeout(700);await tag('2027-01-26');assert.equal(a().slot,'16:00');
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Erinnerung: nochmal, erledigt, heute nicht, Ruhe nach dem Anfangen',async()=>{
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Tabletten'),slot:'12:00',repeat:'daily',lastReset:'2026-12-27'},t_b:{...TASK('Oma anrufen'),slot:'13:00'}}),{p}=S;await p.addInitScript(PUSH_AN);
    let lad=0;const uhr=z=>p.clock.setFixedTime(new Date(`2026-12-27T${z}:00+01:00`)),ruf=h=>p.goto(`http://localhost:${srv.address().port}/?n=${++lad}${h?'#erinnerung='+h:''}`),auf=async h=>{await ruf(h);await p.waitForSelector('#nav');await p.waitForTimeout(1200)};
    const heute=x=>[...S.rem.values()].filter(r=>r.key.startsWith(x+'_2026-12-27')).map(r=>new Date(r.at).toLocaleTimeString('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit'})+' '+r.title).sort();
    await uhr('11:00');await auf();await bald(()=>heute('t_a'),['11:55 In 5 Minuten: Tabletten','12:05 Kleiner Stups: Tabletten']);assert.equal([...S.rem.values()].filter(r=>r.key.startsWith('t_a_')&&/_n1$/.test(r.key)).length,2,'Nachfragen nur heute und morgen');
    await uhr('11:56');await auf('t_a_2026-12-27&tat=nochmal');await bald(()=>heute('t_a').slice(-2),['12:06 Nochmal: Tabletten','12:16 Kleiner Stups: Tabletten']);assert.equal(await p.evaluate(()=>location.hash),'');
    await uhr('12:07');await auf('t_a_2026-12-27_m1');assert.match(await p.innerText('.sheet'),/Tabletten[\s\S]*Schon erledigt/);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/erinnerung.png'});
    await p.click('[data-act=erdone]');await bald(()=>heute('t_a').filter(x=>/12:1/.test(x)),[]);assert.equal(S.db.get('t_a').done,true);
    await uhr('12:56');await auf('t_b_2026-12-27');await p.click('[data-act=ernein]');await bald(()=>[S.db.get('t_b').plan,S.db.get('t_b').due,S.db.get('t_b').dueSlot],['later','2026-12-28','13:00']);await p.click('.undo');await bald(()=>S.db.get('t_b').slot,'13:00');
    await p.click('.now [data-act=focus]');await bald(()=>heute('t_b').filter(x=>/Stups/.test(x)),[]);await p.click('[data-act=fclose]');
    await auf('t_b_2026-12-27&tat=fertig');await bald(()=>S.db.get('t_b').done,true);await ruf('t_weg_2026-12-27');await p.waitForFunction(()=>/gibt es nicht mehr/.test((document.querySelector('.toast')||{}).textContent||''));
    await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-id=termine]');await p.waitForTimeout(300);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Wegzeit: fertig machen, los, auch im Timer und nach „Nochmal“',async()=>{
    const S=await seite(br,{profile:PROF}),{p}=S;await p.addInitScript(PUSH_AN);
    const uhr=z=>p.clock.setFixedTime(new Date(`2026-12-27T${z}:00+01:00`)),rem=()=>[...S.rem.values()].filter(r=>/Zahnarzt/.test(r.title)).map(r=>new Date(r.at).toLocaleTimeString('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit'})+' '+r.title).sort();
    await uhr('13:00');await S.los();await p.waitForSelector('#erste-t');await p.waitForTimeout(500);await S.neu('Zahnarzt heute 15 Uhr');await p.click('.undo');await p.click('[data-act=wegset][data-v="30"]');await p.waitForTimeout(400);
    const id=[...S.db].find(x=>x[1].title==='Zahnarzt')[0];assert.equal(S.db.get(id).weg,30);await bald(rem,['14:15 In 15 Minuten los: Zahnarzt','14:30 Jetzt los: Zahnarzt','14:40 Kleiner Stups: Zahnarzt']);
    assert.match(await p.innerText('.now'),/Los um 14:30/);await uhr('14:16');await p.goto(`http://localhost:${srv.address().port}/?x#erinnerung=${id}_2026-12-27_w&tat=nochmal`);await bald(()=>rem().slice(-3),['14:26 Nochmal: Zahnarzt','14:30 Jetzt los: Zahnarzt','14:40 Kleiner Stups: Zahnarzt']);
    if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/weg.png'});await S.neu('Bericht');await p.click('#nav [data-id=today]');const b=[...S.db].find(x=>x[1].title==='Bericht')[0];await p.click(`.open-btn[data-id=${b}]`);await p.click(`[data-act=focus][data-id=${b}]`);assert.match(await p.innerText('#fnext'),/Um 14:30 musst du los: Zahnarzt \(in 14 Min/);await p.click('[data-act=fclose]');
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Monatlich: kommt am richtigen Tag und bleibt, bis es abgehakt ist',async()=>{
    const M={...TASK('Miete'),repeat:'monthly',repTag:31,lastReset:'2027-01-10',plan:'later'},S=await seite(br,{profile:{...PROF,lastOpen:'2099-01-01'},t_m:M}),{p}=S,m=()=>S.db.get('t_m'),tag=async d=>{await p.clock.setFixedTime(new Date(d+'T09:00:00+01:00'));await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(900)};
    await tag('2027-01-30');assert.equal(m().plan,'later');await tag('2027-02-02');assert.equal(m().plan,'today','verpasst, App war zu');await tag('2027-02-03');assert.equal(m().plan,'today');
    await p.click('.tl [data-act=done][data-id=t_m]');await p.waitForTimeout(300);await tag('2027-02-04');assert.deepEqual([m().plan,m().done],['later',false]);await tag('2027-02-28');assert.equal(m().plan,'today','kurzer Monat');
    await p.goto(`http://localhost:${srv.address().port}/?x#erinnerung=t_m_2027-02-28`);await p.click('[data-act=ernein]');await p.waitForTimeout(500);assert.equal(m().plan,'later');await tag('2027-03-01');assert.equal(m().plan,'today');
    await p.click('#nav [data-id=tasks]');await p.click('[data-act=routine]');await p.click('[data-k=repeat][data-v=monthly]');assert(await p.isVisible('#rep-t'));if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/routine.png'});await p.fill('#rt-t','Zähler ablesen');await p.fill('#rep-t','15');await p.click('[data-act=rtsave]');await p.waitForTimeout(400);
    const z=[...S.db.values()].find(x=>x.title==='Zähler ablesen');assert.deepEqual([z.repeat,z.repTag,z.plan],['monthly',15,'later']);
    await p.click('#nav [data-id=today]');await p.click('.open-btn[data-id=t_m]');await p.click('[data-act=mehr][data-id=t_m]');await p.click('[data-act=edit][data-id=t_m]');assert.equal(await p.inputValue('#rep-t'),'31');await p.click('[data-k=repeat][data-v=weekly]');await p.click('[data-k=repDay][data-v="4"]');if(process.env.FOTO){await p.locator('#rep-w').scrollIntoViewIfNeeded();await p.screenshot({path:process.env.FOTO+'/edit-routine.png'})}await p.click('[data-act=editsave]');await p.waitForTimeout(400);
    assert.deepEqual([m().repeat,m().repDay,m().repTag,m().plan],['weekly',4,undefined,'later']);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Alle 2 Wochen: richtige Woche, umstellbar, Kalender und Sicherung kennen es',async()=>{
    // Montag, 4.1.2027. Die Müllabfuhr kommt am 11.1.
    const S=await seite(br,{profile:{...PROF,lastOpen:'2099-01-01'}}),{p}=S,m=()=>[...S.db.values()].find(x=>x.title==='Müll'),tag=async d=>{await p.clock.setFixedTime(new Date(d+'T09:00:00+01:00'));await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(900)},felder=()=>[m().repeat,m().repDay,m().repEvery,m().repStart,m().plan];
    await p.addInitScript(()=>{const o=window.open;window.open=(u,...a)=>{window.ziel=u;return null}});await tag('2027-01-04');
    await S.neu('Müll alle 2 Wochen Montag 7 Uhr');await bald(felder,['weekly',1,2,'2027-01-04','today']);assert.match(await p.innerText('.toast'),/Heute ist es dran/);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/takt-frage.png'});
    await p.click('.undo');await bald(felder,['weekly',1,2,'2027-01-11','later']);assert.match(await p.innerText('.toast'),/Nächstes Mal: Mo\., 11\.1\./);await p.click('.undo');await bald(felder,['weekly',1,2,'2027-01-18','today']);await p.click('.undo');await bald(felder,['weekly',1,2,'2027-01-25','later']);
    await p.click('#nav [data-id=tasks]');await p.waitForTimeout(200);assert.match(await p.innerText('.task .t-meta'),/Alle 2 Wochen montags\s*wieder Mo\., 11\.1\./);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/takt-spaeter.png'});
    // Von Woche zu Woche, auch wenn die App an dem Tag zu war
    await tag('2027-01-11');assert.equal(m().plan,'today');await p.click('.tl [data-act=done]');await p.waitForTimeout(600);await tag('2027-01-12');assert.deepEqual([m().plan,m().done],['later',false]);await tag('2027-01-18');assert.equal(m().plan,'later');await tag('2027-01-26');assert.equal(m().plan,'later');await tag('2027-02-08');assert.equal(m().plan,'today');
    // Kalender
    const id=[...S.db].find(x=>x[1].title==='Müll')[0],w=()=>p.waitForTimeout(250),bearb=async()=>{await p.click(`#nav [data-id=${m().plan==='today'?'today':'tasks'}]`);await w();for(const k of [`.open-btn[data-id=${id}]`,`[data-act=mehr][data-id=${id}]`])if(await p.getAttribute(k,'aria-expanded')!=='true'){await p.click(k);await w()}};
    await bearb();await p.click(`[data-act=cal][data-id=${id}]`);assert.match(await p.innerText('.sheet'),/Alle 2 Wochen montags/);await p.click('[data-act=calgo][data-id=google]');const u=new URL(await p.evaluate(()=>window.ziel));assert.equal(u.searchParams.get('recur'),'RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=MO');assert.match(u.searchParams.get('dates'),/^20270208T070000/);
    // Heute auslassen nennt das nächste Mal. Speichern ohne Änderung lässt alles, wie es ist.
    await bearb();await p.click(`[data-act=wann][data-id=${id}]`);assert.match(await p.innerText('.toast'),/Wieder dran: Mo\., 22\.2\./);await p.click('.undo');await bald(()=>m().plan,'today');
    const vor=felder();await bearb();await p.click(`[data-act=edit][data-id=${id}]`);assert.deepEqual(await p.locator('[data-grp=repStart] button').allInnerTexts(),['Heute','Mo., 15.2.']);if(process.env.FOTO){await p.locator('#rep-w').scrollIntoViewIfNeeded();await p.waitForTimeout(300);await p.screenshot({path:process.env.FOTO+'/takt-edit.png'})}await p.click('[data-act=editsave]');await p.waitForTimeout(700);assert.deepEqual(felder(),vor);
    // Andere Woche, anderer Tag, anderer Abstand, wieder jede Woche
    await bearb();await p.click(`[data-act=edit][data-id=${id}]`);await p.click('[data-k=repStart][data-v="2027-02-15"]');await p.click('[data-act=editsave]');await bald(felder,['weekly',1,2,'2027-02-15','later']);
    await bearb();await p.click(`[data-act=edit][data-id=${id}]`);await p.click('[data-k=repDay][data-v="4"]');await p.click('[data-k=repEvery][data-v="3"]');assert.equal(await p.locator('[data-grp=repStart] button').count(),3);await p.click('[data-k=repStart][data-v="2027-02-11"]');await p.click('[data-act=editsave]');await bald(felder,['weekly',4,3,'2027-02-11','later']);
    // Sicherung
    await p.click('#nav [data-id=today]');await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-id=konto]');await p.click('[data-act=imp]');await p.fill('#imp-t',JSON.stringify({app:'fokus',v:1,items:{t_sich:{...TASK('Gesichert'),plan:'later',ruht:'2027-03-01',repeat:'weekly',repDay:4,repEvery:3,repStart:'2027-02-11'}}}));await p.click('[data-act=impcheck]');await p.click('[data-act=impdo]');await bald(()=>{const x=S.db.get('t_sich')||{};return [x.repEvery,x.repStart,x.ruht]},[3,'2027-02-11','2027-03-01']);
    await bearb();await p.click(`[data-act=edit][data-id=${id}]`);await p.click('[data-k=repEvery][data-v="1"]');assert.equal(await p.locator('[data-grp=repStart]').count(),0);await p.click('[data-act=editsave]');await bald(felder,['weekly',4,undefined,undefined,'later']);
    // Neu über „Routine anlegen“
    await p.click('#nav [data-id=tasks]');await p.click('[data-act=routine]');await p.click('[data-k=repeat][data-v=weekly]');await p.click('[data-k=repDay][data-v="3"]');await p.click('[data-k=repEvery][data-v="2"]');await p.click('[data-k=repStart][data-v="2027-02-17"]');await p.fill('#rt-t','Biotonne');if(process.env.FOTO){await p.locator('#rep-w').scrollIntoViewIfNeeded();await p.waitForTimeout(300);await p.screenshot({path:process.env.FOTO+'/takt-routine.png'})}await p.click('[data-act=rtsave]');
    await bald(()=>{const b=[...S.db.values()].find(x=>x.title==='Biotonne')||{};return [b.repDay,b.repEvery,b.repStart,b.plan]},[3,2,'2027-02-17','later']);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Einkaufsliste: sammelt an einem Ort, Rest wandert auf die neue',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:60}}),{p}=S,L=()=>[...S.db.values()].filter(x=>x.einkauf),offen=()=>L().find(x=>!x.done);await S.los();await p.waitForSelector('#erste-t');await p.waitForTimeout(500);
    await p.click('#nav [data-id=tasks]');await p.click('[data-act=capture][data-id=einkauf]');assert.equal(await p.getAttribute('[data-k=plan][data-v=einkauf]','aria-pressed'),'true');await p.fill('#cap-t','Milch, Brot\nEier');await p.click('[data-act=capsave]');await p.waitForTimeout(300);
    assert.deepEqual(offen().steps.map(s=>s.t),['Milch','Brot','Eier']);await S.neu('Einkaufen: milch und Butter\nPapa anrufen');await p.waitForTimeout(300);assert.equal(L().length,1);assert.deepEqual(offen().steps.map(s=>s.t),['Milch','Brot','Eier','Butter']);assert([...S.db.values()].some(x=>x.title==='Papa anrufen'));
    await p.click('[data-act=filter][data-id=later]');const id=[...S.db].find(x=>x[1].einkauf)[0];if(!await p.isVisible(`#ns-${id}`))await p.click(`.open-btn[data-id=${id}]`);await p.fill(`#ns-${id}`,'Käse, Tee');await p.press(`#ns-${id}`,'Enter');await p.waitForTimeout(200);
    await p.locator('.s-row',{hasText:'Milch'}).click();await p.waitForTimeout(200);assert.equal(await p.locator('.s-row').last().innerText(),'Milch');if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/einkauf.png'});
    for(const x of ['Brot','Eier','Butter','Käse'])await p.locator('.s-row',{hasText:x}).click();await p.click(`[data-act=done][data-id=${id}]`);await p.waitForSelector('.undo');assert.match(await p.innerText('.toast'),/„Tee“ fehlt noch/);await p.click('.undo');await p.waitForTimeout(400);
    assert.equal(L().length,2);assert.deepEqual(offen().steps,[{t:'Tee',d:false}]);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Neue Stufe: der Knopf in der Meldung wartet, bis das Fenster zu ist',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:195},t_e:{...TASK('Einkaufen'),einkauf:true,steps:[{t:'Milch',d:true},{t:'Tee',d:false}]}}),p=S.p;await S.los();await p.waitForSelector('.now');
    await p.click('#nav [data-id=today]');await p.click('[data-act=done][data-id=t_e]');await p.waitForSelector('.lvlup');await p.waitForTimeout(5600);
    await p.click('.lvlup .btn');await p.waitForTimeout(1500);await p.click('.toast .undo');await p.waitForTimeout(900);assert.deepEqual([...S.db.values()].find(x=>x.einkauf&&!x.done).steps,[{t:'Tee',d:false}]);
    await p.waitForTimeout(3000);assert.equal(await p.locator('.toast').count(),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Bekanntes Gerät: letzter Stand ist sofort da, und nichts von anderen Geräten geht verloren',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:100},t_a:TASK('Abhaken'),t_b:TASK('Alter Titel')}),{p}=S;await S.los();await p.waitForSelector('.now');await p.waitForTimeout(900);
    // Inzwischen war man auf einem anderen Gerät fleißig
    S.db.set('profile',{...S.db.get('profile'),xp:500,name:'Neu',stats:{...PROF.stats,done:7}});S.db.set('t_b',TASK('Neuer Titel'));S.db.set('t_c',TASK('Von woanders'));
    let frei;const halt=new Promise(r=>{frei=r});await p.route(/fokus_items/,async r=>{if(r.request().method()==='GET')await halt;return r.fallback()});S.pub=null;
    await S.los();await p.waitForSelector('.now',{timeout:3000});await p.locator('[data-act=done][data-id=t_a]').click();await p.waitForTimeout(1500);
    assert.equal(S.db.get('t_a').done,false,'vor der Antwort wird nichts überschrieben');assert.equal(S.pub,null,'der Partner bekommt keinen alten Stand');
    frei();await bald(()=>S.db.get('t_a').done,true);await bald(()=>S.db.get('profile').stats.done,8);const pr=S.db.get('profile');assert.equal(pr.name,'Neu');assert(pr.xp>500&&pr.xp<600,'Punkte beider Geräte: '+pr.xp);
    assert.deepEqual(S.titel(),['Abhaken','Neuer Titel','Von woanders']);assert.equal(await S.da('Von woanders'),1);await bald(()=>S.pub&&S.pub.done,1);assert.equal(await S.rest(),0);
    // Ist der Zugang inzwischen zu, bleibt der alte Stand nicht stehen
    S.acc={...ACC,ok:false,status:'ended'};await S.los();await p.waitForSelector('#gate h1');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Service Worker: startet auch, wenn das Netz hängt, und wechselt die Fassung nur ganz',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')},{serviceWorkers:'allow'}),{p}=S;await S.los();await p.waitForSelector('.now');
    await p.evaluate(()=>navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready));await p.waitForFunction(()=>navigator.serviceWorker.controller);
    const w=S.c.serviceWorkers()[0],marke=()=>p.innerText('.brand'),html=fs.readFileSync(path.join(W,'index.html'),'utf8'),mit=x=>html.replace('</i>Fluselo</span>','</i>'+x+'</span>');
    const schau=()=>p.evaluate(()=>new Promise(r=>{navigator.serviceWorker.addEventListener('message',e=>r(e.data),{once:true});navigator.serviceWorker.controller.postMessage('schau');setTimeout(()=>r(''),2500)})),nochmal=()=>w.evaluate(()=>{zuletzt=0});
    ANDERS.set('/',mit('Zwei'));ANDERS.set('/shim.js',null);await nochmal();assert.equal(await schau(),'','halbe Fassung');await S.los();await p.waitForSelector('.now');assert.equal(await marke(),'Fluselo');
    ANDERS.delete('/shim.js');await nochmal();assert.equal(await schau(),'neu');await S.los();await p.waitForSelector('.now');assert.equal(await marke(),'Zwei');
    // Nur die Schutzschicht geändert: kommt auch an
    const alt=CSP;await nochmal();assert.equal(await schau(),'');CSP=alt.replace("img-src 'self'","img-src 'self' https://neu.example");assert.notEqual(CSP,alt);await nochmal();assert.equal(await schau(),'neu');CSP=alt;
    for(const f of ['/','/shim.js','/supabase.js','/teile.js'])ANDERS.set(f,null);await S.los();await p.waitForSelector('.now');ANDERS.clear();assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Lesen und Bedienen: Eingaben zoomen nicht, Tippflächen, Fokus, Vorlesen, kleine Handys',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht'),t_b:TASK('Anruf')}),{p}=S,aktiv=()=>p.evaluate(()=>{const a=document.activeElement;return (a.id||'')+(a.dataset.act||'')});await S.los();await p.waitForSelector('.now');
    // Kleine Knöpfe reagieren auch knapp daneben
    assert.deepEqual(await p.evaluate(()=>['[data-act=toomuch]','.task [data-act=done]'].map(s=>{const e=document.querySelector(s);e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.left+r.width/2,r.top-3))})),[true,true]);
    // Fenster: dahinter ist nichts erreichbar, danach geht es am selben Knopf weiter
    await p.click('.open-btn[data-id=t_b]');await p.click('[data-act=mehr][data-id=t_b]');await p.focus('[data-act=edit][data-id=t_b]');await p.keyboard.press('Enter');await p.waitForSelector('#e-t');
    assert.deepEqual(await p.evaluate(()=>[document.querySelector('.app').inert,[...document.querySelectorAll('#layer .inp')].every(x=>parseFloat(getComputedStyle(x).fontSize)>=16)]),[true,true]);
    await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>document.querySelector('.app').inert),false);assert.equal(await aktiv(),'edit');
    // Fokus-Ansicht: Tastatur und Vorlesen gehen mit hinein und wieder zurück
    await p.focus('.now [data-act=focus]');await p.keyboard.press('Enter');assert.equal(await aktiv(),'focus');await p.focus('[data-act=fpause]');await p.keyboard.press('Enter');assert.equal(await aktiv(),'fpause');
    assert.equal(await p.evaluate(()=>document.querySelector('.app').inert),true);await p.click('[data-act=fclose]');await p.waitForTimeout(200);assert.deepEqual([await p.evaluate(()=>document.querySelector('.app').inert),await aktiv()],[false,'focus']);
    await p.locator('.task [data-act=done][data-id=t_a]').click();await p.waitForFunction(()=>document.querySelector('#sag').textContent.length>3);assert.equal(await p.locator('#view[aria-live]').count(),0);
    await p.evaluate(()=>localStorage.setItem('wusel.view','{"size":"xl"}'));await p.setViewportSize({width:320,height:640});await S.los();await p.waitForSelector('.now');
    assert(await p.evaluate(()=>{document.querySelector('#nav-partner').style.display='';return [...document.querySelectorAll('#nav button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth})}),'Leiste ragt raus');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320,'Seite breiter als das Display');assert.deepEqual(S.fehler,[]);await S.c.close()});
  // „27.12. 09:55 Titel“ in deutscher Zeit, nur was noch kommt
  const kommt=(S,re=/./,tz='Europe/Berlin')=>[...S.rem.values()].filter(x=>Date.parse(x.at)>S.jetzt&&re.test(x.title)&&!/^wieder_/.test(x.key)).sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)).map(x=>new Date(x.at).toLocaleString('de-DE',{timeZone:tz,day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(',','')+' '+x.title);
  const auf=async(S,z)=>{if(z)await S.p.clock.setFixedTime(new Date(z));await S.los();await S.p.waitForSelector('#nav')};
  await t('Erinnerung: kurz vorher eingetragen, Beispiele still, Nachteulen, Zeitumstellung, andere Zeitzone',async()=>{
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Bald'),slot:'10:00'},t_b:{...TASK('Beispiel'),slot:'11:00',example:true}});await S.p.addInitScript(PUSH_AN);
    await auf(S,'2027-01-10T09:57:00+01:00');await bald(()=>kommt(S),['10.01. 10:00 Jetzt: Bald','10.01. 10:10 Kleiner Stups: Bald']);
    // Rechtzeitig eingetragen: Die erste kam schon, dann nicht auch noch „Jetzt“
    S.rem.clear();S.jetzt=0;await auf(S,'2027-01-10T09:50:00+01:00');await bald(()=>kommt(S),['10.01. 09:55 In 5 Minuten: Bald','10.01. 10:05 Kleiner Stups: Bald']);
    const vor=S.abgleich;await auf(S,'2027-01-10T09:56:00+01:00');await bald(()=>S.abgleich>vor,true);await S.p.waitForTimeout(300);assert.deepEqual(kommt(S,/Jetzt/),[]);assert.deepEqual(S.fehler,[]);await S.c.close();
    // Der Tag beginnt um 5: „01:00“ ist heute Nacht, ein fester Termin um 01:00 bleibt an seinem Datum
    const N=await seite(br,{profile:{...PROF,dayStart:5},t_a:{...TASK('Bett'),slot:'01:00'},t_b:{...TASK('Nachtzug'),plan:'later',due:'2027-01-12',dueSlot:'01:30'}});await N.p.addInitScript(PUSH_AN);await auf(N,'2027-01-10T22:00:00+01:00');
    await bald(()=>kommt(N,/Minuten/),['11.01. 00:55 In 5 Minuten: Bett','12.01. 01:25 In 5 Minuten: Nachtzug']);assert.deepEqual(N.fehler,[]);await N.c.close();
    for(const [heute,soll] of [['2027-03-26',['27.03. 07:55','28.03. 07:55','29.03. 07:55']],['2027-10-29',['30.10. 07:55','31.10. 07:55','01.11. 07:55']]]){
      const Z=await seite(br,{profile:PROF,t_r:{...TASK('Tabletten'),repeat:'daily',slot:'08:00',plan:'later',lastReset:heute}});await Z.p.addInitScript(PUSH_AN);await auf(Z,heute+'T12:00:00Z');await bald(()=>kommt(Z,/In 5/).slice(0,3).map(x=>x.slice(0,12)),soll,'Zeitumstellung');await Z.c.close()}
    // Im Urlaub: nach dem Öffnen gilt die Uhrzeit dort
    const U=await seite(br,{profile:PROF,t_r:{...TASK('Tabletten'),repeat:'daily',slot:'08:00',plan:'later',lastReset:'2027-01-10'}},{timezoneId:'America/New_York'});await U.p.addInitScript(PUSH_AN);U.rem.set('t_r_2027-01-11',{key:'t_r_2027-01-11',at:'2027-01-11T06:55:00Z',title:'In 5 Minuten: Tabletten',body:''});
    await auf(U,'2027-01-10T18:00:00Z');await bald(()=>kommt(U,/In 5/,'America/New_York')[0],'11.01. 07:55 In 5 Minuten: Tabletten');await U.c.close()});
  await t('Erinnerung: Wöchentliches und Monatliches kommt auch nach langer Zeit ohne Öffnen, das Ende wird angekündigt',async()=>{
    const S=await seite(br,{profile:PROF,t_w:{...TASK('Müll'),repeat:'weekly',repDay:1,slot:'18:00',plan:'later',lastReset:'2027-01-06'},t_m:{...TASK('Miete'),repeat:'monthly',repTag:1,plan:'later',lastReset:'2027-01-06'},t_d:{...TASK('Tabletten'),repeat:'daily',slot:'08:00',plan:'later',lastReset:'2027-01-06'},
      t_b:{...TASK('Bio'),repeat:'weekly',repDay:4,repEvery:2,repStart:'2027-01-14',slot:'19:00',plan:'later',lastReset:'2027-01-06'},t_g:{...TASK('Gelber Sack'),repeat:'weekly',repDay:5,repEvery:12,repStart:'2027-01-08',plan:'later',lastReset:'2027-01-06'}});await S.p.addInitScript(PUSH_AN);
    await auf(S,'2027-01-06T12:00:00+01:00');await bald(()=>[kommt(S,/Müll/),kommt(S,/Miete/)],[['11.01. 17:55 In 5 Minuten: Müll','18.01. 17:55 In 5 Minuten: Müll'],['01.02. 10:00 Heute dran: Miete','01.03. 10:00 Heute dran: Miete']]);
    // Alle paar Wochen: nur in den Wochen, die dran sind, auch ohne Uhrzeit
    assert.deepEqual([kommt(S,/Bio/),kommt(S,/Gelber/)],[['14.01. 18:55 In 5 Minuten: Bio','28.01. 18:55 In 5 Minuten: Bio'],['08.01. 10:00 Heute dran: Gelber Sack','02.04. 10:00 Heute dran: Gelber Sack']]);assert.match([...S.rem.values()].find(x=>/Gelber/.test(x.title)).body,/^Alle 12 Wochen freitags\./);
    const d=[...S.rem.values()].filter(x=>/^t_d/.test(x.key)&&!/_n/.test(x.key));assert.equal(d.length,7);assert.deepEqual(d.map(x=>/Öffne Fluselo kurz/.test(x.body)),[0,0,0,0,0,0,1].map(Boolean));assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Erinnerung: nicht zu viel auf einmal',async()=>{
    const it={profile:PROF};[['Steuer','2027-01-12'],['Antrag','2027-01-12'],['Bericht','2027-01-11']].forEach(([x,due],i)=>it['t_f'+i]={...TASK(x),plan:'today',due,frist:true});it.t_miete={...TASK('Miete'),repeat:'monthly',repTag:11,plan:'later',lastReset:'2027-01-10'};
    ['09:00','09:10','10:00','11:00','11:00','13:00','15:00','17:00'].forEach((slot,i)=>it['t_z'+i]={...TASK('Aufgabe '+(i+1)),slot,...(i===7?{prio:'high'}:{})});
    const S=await seite(br,it);await S.p.addInitScript(PUSH_AN);await auf(S,'2027-01-10T08:00:00+01:00');
    await bald(()=>kommt(S,/im Blick|Frist|dran/).filter(x=>/^1[12]\.01/.test(x)),['11.01. 10:00 4 Sachen im Blick','12.01. 10:00 2 Sachen im Blick']);
    const m=[...S.rem.values()].find(x=>x.key==='liste_2027-01-11_600');assert.match(m.body,/Steuer \(Frist morgen\), Antrag \(Frist morgen\), Bericht \(Frist heute\) und 1 weitere\. Such dir eine aus/);
    // Die erste Aufgabe wäre genau dann dran mit Nachfragen, wenn die zweite kommt: eine Nachricht statt zwei
    assert.deepEqual(kommt(S,/Aufgabe|warten/),['10.01. 08:55 In 5 Minuten: Aufgabe 1','10.01. 09:05 In 5 Minuten: Aufgabe 2','10.01. 09:15 Kleiner Stups: Aufgabe 2','10.01. 09:55 In 5 Minuten: Aufgabe 3','10.01. 10:05 Kleiner Stups: Aufgabe 3','10.01. 10:55 In 5 Minuten: Aufgabe 4','10.01. 10:55 In 5 Minuten: Aufgabe 5','10.01. 11:05 2 Sachen warten noch','10.01. 12:55 In 5 Minuten: Aufgabe 6','10.01. 14:55 In 5 Minuten: Aufgabe 7','10.01. 16:55 In 5 Minuten: Aufgabe 8','10.01. 17:05 Kleiner Stups: Aufgabe 8']);
    assert.match([...S.rem.values()].find(x=>/Aufgabe 2$/.test(x.title)).body,/ · Noch offen: Aufgabe 1$/);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Erinnerung: Änderungen am Computer erreichen das Handy, Einstellungen gelten überall, ohne Gerät wird nichts übertragen',async()=>{
    // Computer: Nachrichten sind hier nicht an, aber am Handy
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Oma'),slot:'15:00'}});const druck=(a,id)=>S.p.evaluate(([a,id])=>{const b=document.createElement('button');b.dataset.act=a;b.dataset.id=id;document.body.append(b);b.click();b.remove()},[a,id]);await auf(S,'2027-01-10T12:00:00+01:00');await bald(()=>kommt(S,/In 5/),['10.01. 14:55 In 5 Minuten: Oma']);
    await druck('done','t_a');await bald(()=>kommt(S),[]);
    // Vom anderen Gerät kommt etwas dazu
    S.db.set('t_neu',{...TASK('Paket'),slot:'16:00'});await S.p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await bald(()=>kommt(S,/In 5/),['10.01. 15:55 In 5 Minuten: Paket']);
    await druck('pushlead','15');await druck('pushnag','0');await bald(()=>[S.db.get('profile').erin,kommt(S)],[{l:15,n:0},['10.01. 15:45 In 15 Minuten: Paket']]);
    // App gleich nach dem Eintragen geschlossen: Der Abgleich geht sofort raus, nicht erst nach der Wartezeit
    await S.neu('Zug heute 18 Uhr');const vor=S.abgleich;await S.p.evaluate(()=>dispatchEvent(new Event('pagehide')));for(let i=0;i<10&&S.abgleich===vor;i++)await S.p.waitForTimeout(50);assert.deepEqual(kommt(S,/Zug/),['10.01. 17:45 In 15 Minuten: Zug']);
    // Ohne Netz eingetragen: kommt mit dem Netz nach
    await S.netz(false);await S.neu('Arzt heute 19 Uhr');await S.p.waitForTimeout(1800);assert.deepEqual(kommt(S,/Arzt/),[]);await S.netz(true);await bald(()=>kommt(S,/Arzt/),['10.01. 18:45 In 15 Minuten: Arzt']);assert.deepEqual(S.fehler,[]);await S.c.close();
    // Alte Kopie vom Gerät, Aufgaben noch nicht geladen: überschreibt nichts
    const K=await seite(br,{profile:PROF,t_a:{...TASK('Alt'),slot:'15:00'}});await auf(K,'2027-01-10T12:00:00+01:00');await bald(()=>kommt(K,/In 5/).length,1);K.rem.set('t_x_2027-01-10',{key:'t_x_2027-01-10',at:'2027-01-10T16:00:00Z',title:'Vom Handy',body:''});
    await K.c.route(/fokus_items/,r=>r.abort());const n=K.abgleich;await K.los();await K.p.waitForSelector('.now',{timeout:15000});await K.p.waitForTimeout(3500);assert.equal(K.abgleich,n);assert.equal(kommt(K,/Vom Handy/).length,1);await K.c.close();
    const O=await seite(br,{profile:PROF,t_a:{...TASK('Oma'),slot:'15:00'}});O.geraete=0;await auf(O,'2027-01-10T12:00:00+01:00');await bald(()=>O.abgleich,1);await O.neu('Noch was um 17 Uhr');await O.p.waitForTimeout(2200);assert.equal(O.abgleich,1);assert.equal(O.rem.size,0);await O.c.close()});
  await t('Service Worker: Knöpfe nur an Aufgaben, Antippen landet in der App',async()=>{
    const src=fs.readFileSync(path.join(W,'sw.js'),'utf8'),h={},zu=[],msg=[],offen=[];let fenster=[];
    const reg={scope:'https://x.de/',getNotifications:async()=>[{tag:'t_a_2026-12-27',close:()=>zu.push('a')},{tag:'t_b_2026-12-27',close:()=>zu.push('b')},{tag:'t_a_2026-12-26_n1',close:()=>zu.push('gestern')},{tag:'t_ab_2026-12-27',close:()=>zu.push('ab')}],showNotification:async(t,o)=>offen.push({t,...o})};
    new Function('self','caches','clients','location',src)({addEventListener:(k,f)=>h[k]=f,registration:reg,skipWaiting(){},clients:{}},{},{matchAll:async()=>fenster,openWindow:async u=>msg.push(u)},{origin:'https://x.de'});
    const los=async(k,e)=>{let w;h[k]({...e,waitUntil:x=>w=x});await w},push=(tag,at,title='T')=>los('push',{data:{json:()=>({title,body:'B',tag,at})}}),klick=(key,action='')=>los('notificationclick',{action,notification:{close(){},data:{url:'./',key}}});
    await push('t_a_2026-12-27_n1');assert.deepEqual(zu,['a','gestern']);assert.deepEqual(offen[0].actions.map(x=>x.action),['nochmal','fertig']);for(const k of ['wieder_1','fokus_abc','test','partner_gruss','liste_2026-12-27_600','stups_123'])await push(k);assert(offen.slice(1).every(o=>!o.actions&&!o.data.key));assert(offen.every(o=>o.renotify&&o.tag));
    // Handy war offline: „In 5 Minuten“ stimmt dann nicht mehr
    await push('t_c_2026-12-27',Date.now()-6e5,'In 5 Minuten: Bus');await push('t_c_2026-12-27',Date.now()-6e5,'In 15 Minuten los: Bus');await push('t_c_2026-12-27',Date.now()-1e3,'In 5 Minuten: Bus');assert.deepEqual(offen.slice(-3).map(o=>o.t),['Bus','Bus','In 5 Minuten: Bus']);
    await klick('t_a_2026-12-27','nochmal');assert.equal(msg.pop(),'https://x.de/#erinnerung=t_a_2026-12-27&tat=nochmal');await klick('');assert.equal(msg.pop(),'https://x.de/');
    let post,fok=0;fenster=[{url:'https://x.de/admin.html',focus(){assert.fail('falsches Fenster')}},{url:'https://x.de/',focus(){fok++},postMessage:m=>post=m}];await klick('t_a_2026-12-27');assert.deepEqual([post,fok],[{erinnerung:'t_a_2026-12-27',tat:''},1])});
  await t('Mini-Schritte ohne KI passen zur Aufgabe und verdoppeln sich nicht',async()=>{
    const src=fs.readFileSync(path.join(W,'index.html'),'utf8'),teil=src.slice(src.indexOf('const VORL=['),src.indexOf('/* Hängt nur an')),vorlage=new Function(teil+'return vorlage')();
    const falsch=[];for(const [x,soll] of [['Steuererklärung machen','Den Steuer-Ordner'],['Wäsche waschen','Den Wäschekorb'],['Mama anrufen','Handy'],['Zahnarzt anrufen','Handy'],['Zahnarzt','Versichertenkarte'],['Spülmittel kaufen','Einen Blick'],['Müll rausbringen','Eine Tüte'],['Küche putzen','Ein Teil'],['Bad putzen','Putzmittel'],['Miete überweisen','Banking'],['Rezept abholen','Name des'],['Bericht schreiben','Dokument'],['Brief vom Amt beantworten','Den Brief'],['Mail an Chef','Postfach'],['Auto in die Werkstatt','Das Problem'],['Abendessen kochen','Kühlschrank'],['Einkaufen','Einen Blick'],['Lampe aufhängen','Aufstehen'],['Autorenlesung','Aufstehen'],['Handyvertrag kündigen','Vertrag']]){const r=vorlage(x).start;if(!r.startsWith(soll))falsch.push(x+' => '+r)}
    assert.deepEqual(falsch,[]);
    const S=await seite(br,{profile:PROF,t_a:TASK('Wäsche waschen')});await S.los();await S.p.waitForSelector('.now');
    const haengt=async k=>{await S.p.locator('.now [data-act=stuck]').click();await S.p.locator(`[data-act=stuckpick][data-k=${k}]`).click();await S.p.locator('[data-act=stuckgo]').first().click();await S.p.waitForTimeout(400);return S.db.get('t_a').steps.map(s=>s.t)};
    let s=await haengt('unclear');assert.equal(s.length,5);assert.equal((await haengt('unclear')).length,5);
    s=await haengt('big');assert.equal(s.length,6);assert.equal(s[0],'Den Wäschekorb holen');assert.equal((await haengt('big')).length,6);
    if(process.argv[2])await S.p.screenshot({path:process.argv[2]});
    await S.p.locator('.now [data-act=focus]').click();await S.p.locator('[data-act=fstep]').click();assert.equal(await S.p.locator('[data-act=fshrink]').count(),0);await S.p.locator('[data-act=fmehr]').click();await S.p.locator('[data-act=fshrink]').click();await S.p.waitForTimeout(400);
    assert.equal(S.db.get('t_a').steps[1].t,'Nur zwei Minuten: Eine Ladung zusammensuchen');assert.equal(await S.p.locator('[data-act=coach]').count(),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Zeitleiste, Timer und Kalender zeigen nur das Nötige',async()=>{
    const it={profile:PROF,t_z:{...TASK('Arzt'),slot:'09:30'}};for(const x of ['a','b','c','d','e'])it['t_'+x]=TASK('Ohne Zeit '+x);
    const S=await seite(br,it,{viewport:{width:375,height:667}}),{p}=S;await p.clock.setFixedTime(new Date('2026-12-25T08:00:00Z'));await S.los();await p.waitForSelector('.tl');
    const sind=n=>p.waitForFunction(n=>document.querySelectorAll('.tl-item').length===n,n);await sind(4);assert.equal(await p.locator('.tl .t-meta .mono').count(),0);assert.match(await p.innerText('.tl'),/09:30[\s\S]*Ohne Uhrzeit/);
    await p.locator('[data-act=tlall]').click();await sind(6);
    await p.locator('.tl [data-act=done][data-id=t_z]').click();await p.waitForTimeout(400);await sind(5);await p.locator('[data-act=tldone]').click();await sind(6);
    await p.locator('.tl [data-act=done][data-id=t_z]').click();await p.waitForTimeout(400);assert.equal(S.db.get('t_z').done,false);
    await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='cal';b.dataset.id='t_z';document.body.append(b);b.click();b.remove()});await p.waitForSelector('#k-d');await p.waitForTimeout(150);
    assert.equal(await p.evaluate(()=>document.activeElement.tagName),'DIV');assert.equal(await p.inputValue('#k-t'),'Arzt');assert.equal(await p.locator('#k-t').isVisible(),false);
    await p.locator('[data-so=kname] summary').click();await p.fill('#k-t','Termin');await p.locator('#layer [data-act=close]').click();
    await p.locator('.now [data-act=focus]').click();const passt=()=>p.evaluate(()=>{const f=document.querySelector('#focus');return f.scrollHeight-f.clientHeight});
    if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/timer-klein.png'});
    assert.equal(await p.locator('#focus .f-row button').count(),2);const lauf=await passt();assert(lauf<=0,'Timer passt nicht: '+lauf);
    await p.locator('[data-act=fmehr]').click();await p.locator('#focus [data-act=fplus]').click();assert.match(await p.textContent('#ftime'),/^20:00$/);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Eigener Kalender: verbinden, auf „Heute“ sehen, übernehmen, trennen',async()=>{
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Bericht'),slot:'16:00'},t_b:TASK('Müll')}),{p}=S,ms=x=>Date.parse(`2027-03-23T${x}:00+01:00`),foto=async n=>process.env.FOTO&&p.screenshot({path:`${process.env.FOTO}/kal-${n}.png`});
    const T=[{id:'z',titel:'Zahnarzt',start:ms('15:00'),ende:ms('15:45')},{id:'alt',titel:'Frühstück',start:ms('08:00'),ende:ms('08:30')},{id:'b',titel:'Bericht',start:ms('16:00'),ende:ms('16:15')},{id:'u',titel:'Oma hat Geburtstag',tag:'2027-03-23',bis:'2027-03-24'},{id:'f',titel:'Nur geblockt',start:ms('11:00'),ende:ms('12:00'),frei:true},{id:'m',titel:'Kita <b>Fest</b>',start:ms('09:30')+864e5,ende:ms('10:30')+864e5},{id:'nacht',titel:'Nachtschicht',start:ms('22:00')-864e5,ende:ms('06:00')},{id:'messe',titel:'Messe',start:ms('10:00')-2*864e5,ende:ms('12:00')}];
    let da=[];S.kal=o=>{if(o.was==='neu'){if(!/ics$/.test(o.url))return 'google';da=[{id:'11111111-1111-4111-8111-111111111112',name:'Privat',termine:T}]}if(o.was==='weg')da=[];return da};
    await p.clock.setFixedTime(new Date(ms('09:00')));await S.los();await p.waitForSelector('.tl');assert.equal(S.kalRufe,undefined,'Ohne Kalender keine Anfrage');
    const auf=async()=>{await p.locator('[data-act=profile]').first().click();await p.click('.p-z[data-id=termine]');await p.waitForSelector('#kal-box')};
    await auf();await p.locator('#kal-box').scrollIntoViewIfNeeded();await foto('verbinden');
    await p.fill('#kal-u','https://calendar.google.com/calendar/embed?src=a');await p.locator('#kal-box [type=submit]').click();await p.waitForSelector('#kal-f');assert.match(await p.innerText('#kal-f'),/Privatadresse/);assert.match(await p.inputValue('#kal-u'),/embed/);
    await p.fill('#kal-u','https://a.de/x.ics');await p.locator('#kal-box [type=submit]').click();await p.waitForSelector('.kt-k');assert.match(await p.innerText('.kt-k'),/Privat[\s\S]*Verbunden/);assert.match(await p.innerText('.toast'),/Heute stehen noch 4 Termine an/);await p.waitForTimeout(400);assert.equal(S.db.get('profile').kal,1);await foto('verbunden');
    await p.locator('#layer [data-act=close]').click();
    const tl=await p.innerText('.tl');assert.match(tl,/Geburtstag[\s\S]*09:00[\s\S]*Nur geblockt[\s\S]*Zahnarzt[\s\S]*bis 15:45[\s\S]*Bericht[\s\S]*Müll/);assert.doesNotMatch(tl,/Frühstück|Nachtschicht/,'Vorbei ist vorbei');assert.match(tl,/Messe bis 12:00/);assert.equal(tl.match(/Bericht/g).length,1,'Schon als Aufgabe da');
    assert.match(await p.innerText('.ter'),/Noch 6 Std[\s\S]*Zahnarzt um 15:00/);assert.match(await p.innerText('.mo-z'),/Morgen 09:30: Kita <b>Fest<\/b>/);if(process.env.FOTO){await p.waitForTimeout(4500);await p.screenshot({path:process.env.FOTO+'/kal-heute.png',fullPage:true})}
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.locator('.mo-z').click();assert.match(await p.innerText('#layer'),/Kita/);await p.locator('#layer [data-act=close]').click();
    await p.locator('.ter').click();await p.waitForTimeout(200);await foto('termin');await p.locator('[data-act=kalneu]').click();await p.waitForTimeout(500);
    const z=[...S.db.values()].find(t=>t.title==='Zahnarzt');assert.deepEqual([z.slot,z.plan,z.kal,z.mins,z.due],['15:00','today','kal|z',45,'2027-03-23']);assert.equal((await p.innerText('.tl')).match(/Zahnarzt/g).length,1);assert.match(await p.innerText('.ter'),/Noch 6 Std[\s\S]*Zahnarzt um 15:00/);
    // Offline und nach dem Neuladen liegt der letzte Stand auf dem Gerät. Fehler bei einem Kalender löschen nichts.
    da=[{...da[0],termine:[],fehler:'erreichbar'}];await S.los();await p.waitForSelector('.kt');await p.waitForTimeout(500);assert.match(await p.innerText('.tl'),/Nur geblockt/);
    await auf();assert.match(await p.innerText('.kt-k'),/antwortet gerade nicht/i);await p.click('[data-act=kalweg]');await p.waitForFunction(()=>!document.querySelector('.kt-k'));await p.locator('#layer [data-act=close]').click();await p.waitForTimeout(500);
    assert.equal(await p.locator('.kt').count(),0);assert.equal(S.db.get('profile').kal,undefined);assert.equal(await p.evaluate(()=>localStorage.getItem('fluselo.termine')),null);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Eigener Kalender: ohne Aufgaben, schlichte Ansicht, viele Termine, anderer Tagesbeginn',async()=>{
    const ms=x=>Date.parse(`2027-03-23T${x}:00+01:00`),T=[...Array(9)].map((_,i)=>({id:'t'+i,titel:'Schicht '+i,start:ms('1'+i+':00'),ende:ms('1'+i+':30')}));T.push({id:'n',titel:'Nachtbus',start:ms('01:30')+864e5,ende:ms('02:00')+864e5});
    const S=await seite(br,{profile:{...PROF,kal:1,dayStart:3},t_s:{...TASK('Irgendwann'),plan:'later'}}),{p}=S;S.kal=()=>[{id:'x',name:'Dienst',termine:T}];await p.clock.setFixedTime(new Date(ms('09:00')));await S.los();await p.waitForSelector('.kt');
    assert.match(await p.innerText('.erste'),/Noch keine Aufgabe für heute/);assert.equal(await p.locator('.kt').count(),5);await p.click('[data-act=kalall]');await p.waitForFunction(()=>document.querySelectorAll('.kt').length===10);assert.match(await p.locator('.kt').last().innerText(),/Nachtbus/);await S.c.close();
    const C=await seite(br,{profile:{...PROF,kal:1,calm:true}});C.kal=()=>[{id:'x',name:'Dienst',termine:T}];await C.p.clock.setFixedTime(new Date(ms('09:00')));await C.los();await C.p.waitForSelector('[data-act=showtl]');assert.match(await C.p.innerText('[data-act=showtl]'),/\(9\)/);assert.match(await C.p.innerText('.ter'),/Noch 1 Std[\s\S]*Schicht 0 um 10:00/);assert.deepEqual([...S.fehler,...C.fehler],[]);await C.c.close()});
  await t('Eigener Kalender: Übernommenes zählt weiter herunter und ist morgen nicht wieder um diese Zeit dran',async()=>{
    const ms=x=>Date.parse(`2027-03-23T${x}:00+01:00`),S=await seite(br,{profile:{...PROF,kal:1,lastOpen:'2027-03-23'},t_a:TASK('Müll')}),{p}=S;S.kal=()=>[{id:'x',name:'Arbeit',termine:[{id:'m',titel:'Meeting Team',start:ms('15:00'),ende:ms('16:00')}]}];
    await p.clock.setFixedTime(new Date(ms('09:00')));await S.los();await p.click('.kt');await p.click('[data-act=kalneu]');await p.waitForTimeout(500);assert.match(await p.innerText('.ter'),/Noch 6 Std[\s\S]*Meeting Team um 15:00/);
    const m=()=>[...S.db.values()].find(t=>t.title==='Meeting Team');assert.equal(m().slot,'15:00');await p.clock.setFixedTime(new Date(ms('09:00')+864e5));await S.los();await bald(()=>[m().slot,m().plan],['','today']);assert.equal(await p.locator('.ter').count(),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Anleitungen zum Verbinden passen zum Gerät',async()=>{
    const UA={iphone:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',android:'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',computer:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'};
    for(const [g,userAgent] of Object.entries(UA)){
      const pc=g==='computer',S=await seite(br,{profile:PROF},{userAgent,...(pc?{viewport:{width:1280,height:860},isMobile:false,hasTouch:false}:{})}),foto=async n=>process.env.FOTO&&S.p.screenshot({path:`${process.env.FOTO}/${g}-${n}.png`});
      await S.p.addInitScript(()=>Object.defineProperty(Notification,'permission',{get:()=>'denied'}));await S.los();await S.p.waitForSelector('[data-act=profile]');await S.p.waitForTimeout(400);
      await S.p.locator('[data-act=profile]').first().click();await S.p.click('.p-z[data-id=termine]');await S.p.waitForSelector('#cal-box .so');const box=S.p.locator('#cal-box');
      const offen=await box.locator('details[open] summary').allInnerTexts();assert.deepEqual(offen,[g==='iphone'?'Apple Kalender auf dem iPhone':g==='android'?'Google Kalender (einmal am Computer)':'Google Kalender']);
      assert.equal(await box.locator('a',{hasText:'Google Kalender'}).count(),pc?1:0);assert.equal(await box.locator('a[href^="webcal:"]').count(),g==='iphone'?1:0);
      await box.scrollIntoViewIfNeeded();await foto('kalender');
      await box.locator('[data-id=fertig]').click();assert.match(await box.innerText(),/verbunden/);assert.equal(await box.locator('li').count(),0);await box.locator('[data-id=wieder]').click();assert.equal(await box.locator('details[open]').count(),1);
      assert.match(await S.p.innerText('#push-box'),g==='iphone'?/Mitteilungen erlauben/:/Symbol links neben der Adresse/);
      await S.p.locator('#push-box').scrollIntoViewIfNeeded();await foto('erinnerung');
      await S.p.click('.p-kopf [data-act=profile]');await S.p.click('.p-z[data-id=konto]');await S.p.locator('[data-so=dfzu]>summary').click();await S.p.locator('[data-so=df] summary').click();assert.equal(await S.p.locator('[data-so=df][open] li').count(),7);await S.p.locator('[data-so=df]').scrollIntoViewIfNeeded();await foto('digifit');
      await S.p.click('.p-kopf [data-act=profile]');assert.equal(await S.p.locator('#nav-partner:visible').count(),0);await S.p.click('.p-z[data-id=partner]');await S.p.waitForSelector('[data-so=inv][open]');await foto('partner');
      await S.p.locator('[data-so=code] summary').click();await S.p.waitForTimeout(100);await S.p.locator('#nav [data-id=today]').click();await S.p.click('.avatar[data-act=profile]');await S.p.click('.p-z[data-id=partner]');await S.p.waitForSelector('[data-so=code][open]');
      assert(await S.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(S.fehler,[]);await S.c.close()}});
  await t('Back Office: Knopf nur für Admins, passt auch auf schmale Handys',async()=>{
    for(const width of [393,360,320]){const S=await seite(br,{profile:{...PROF,teile:{welt:true}}},{viewport:{width,height:800}}),p=S.p;S.acc={...ACC,ki:true,admin:true};await S.los();await p.waitForSelector('#admin-btn:visible');await p.waitForSelector('#gl-btn:visible');await p.evaluate(()=>{document.getElementById('bfab').hidden=false});
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.top .row>:not([hidden])')].every(e=>{const r=e.getBoundingClientRect();return r.left>=document.querySelector('.top .brand').getBoundingClientRect().right&&r.right<=innerWidth&&r.height<60})),'Kopfzeile passt bei '+width);
      if(process.env.FOTO)await p.screenshot({path:`${process.env.FOTO}/backoffice-${width}.png`});
      await p.click('#admin-btn');await p.waitForURL('**/admin.html');assert.deepEqual(S.fehler,[]);await S.c.close()}
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')});await S.los();await S.p.waitForSelector('.now');assert.equal(await S.p.locator('#admin-btn:visible').count(),0);await S.p.click('.avatar[data-act=profile]');await S.p.click('.p-z[data-id=konto]');await S.p.waitForSelector('.p-kopf');assert.equal(await S.p.locator('a[href*="admin.html"]:visible').count(),0);await S.c.close()});
  await t('Profil: fünf Bereiche, jede Änderung ist sofort gespeichert',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')}),P=()=>S.db.get('profile'),p=S.p,foto=async n=>process.env.FOTO&&(await p.waitForTimeout(350),await p.screenshot({path:`${process.env.FOTO}/profil-${n}.png`}));
    const auf=async k=>{await p.click(`.p-z[data-id=${k}]`);await p.waitForSelector('.p-kopf')},zu=()=>p.click('.p-kopf [data-act=profile]'),wahl=async(k,v)=>{await p.click(`#layer [data-k="${k}"][data-v="${v}"]`)};
    await S.los();await p.waitForSelector('.now');await p.click('.avatar[data-act=profile]');assert.equal(await p.locator('.p-z').count(),9);assert.match(await p.innerText('.sheet'),/0800 111 0 111/);await foto('start');
    await auf('look');await foto('look');await p.fill('#p-n','Alex');await wahl('calm',0);await p.click('#layer [data-act=hue][data-v="2"]');await wahl('sound',0);await wahl('social','off');await zu();
    await auf('fokus');await foto('fokus');for(const [k,v] of [['span',25],['bd','talk'],['noise','pink'],['goal',150],['dayStart',3]])await wahl(k,v);await p.click('#layer [data-act=antrieb][data-v=sinn]');assert.equal(await p.locator('#layer [data-k=goal]').count(),0,'ohne Punkte kein Punkteziel');await zu();
    await auf('termine');await foto('termine');await zu();await auf('konto');await foto('konto');assert.equal(await p.locator('#layer [data-act=signout]').count(),1);await zu();
    await auf('helfer');await foto('helfer');await p.click('#layer [data-teil=welt]');await p.keyboard.press('Escape');await p.waitForTimeout(900);
    const {name,calm,hue,social,span,bd,noise,drive,play,goal,dayStart,teile}=P();assert.deepEqual({name,calm,hue,social,span,bd,noise,drive,play,goal,dayStart,welt:teile.welt},{name:'Alex',calm:false,hue:2,social:'off',span:25,bd:'talk',noise:'pink',drive:'sinn',play:'quiet',goal:150,dayStart:3,welt:true});
    assert.equal(await p.evaluate(()=>localStorage.getItem('fokus.sound')),'0');
    // Name tippen und sofort schließen darf nichts verlieren
    await p.click('.avatar[data-act=profile]');await auf('look');await p.fill('#p-n','Kim');await p.keyboard.press('Escape');await p.waitForTimeout(1200);assert.equal(P().name,'Kim');
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Helfer: erstes Einschalten stellt ihn vor, danach reicht der Schalter',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')}),p=S.p,sch='#layer [data-teil=helfer]';await S.los();await p.waitForSelector('.now');
    const auf=async()=>{await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-id=helfer]')};
    await auf();await p.click(sch);await p.waitForSelector('#b-n');await p.locator('[data-act=bsave]').click();await p.waitForTimeout(900);assert.equal(S.db.get('profile').buddy.on,true);
    if(await p.locator('[data-act=tend]').count())await p.locator('[data-act=tend]').first().click();if(await p.locator('#layer [data-act=close]').count())await p.keyboard.press('Escape');
    await p.click('#nav [data-id=tasks]');await p.waitForSelector('#bfab:visible');await p.waitForTimeout(300);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/helfer-knopf.png'});
    const box=await p.locator('#bfab').boundingBox(),v=await p.locator('#view').boundingBox();assert(box.y+box.height<=v.y,'Helfer liegt über dem Inhalt');
    await p.click('#nav [data-id=today]');await auf();await p.click(sch);await p.waitForTimeout(900);assert.equal(S.db.get('profile').buddy.on,false);assert.equal(await p.locator('#layer [data-act=bset]').count(),0);
    await p.click(sch);await p.waitForTimeout(900);assert.equal(S.db.get('profile').buddy.on,true);assert.equal(await p.locator('#layer [data-act=bset]').count(),1);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Aufgabe: wenige Knöpfe, der Rest hinter „Mehr“ und „Hängt es?“',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Steuerunterlagen endlich fertig sortieren')}),p=S.p,kn=async()=>{await p.waitForTimeout(150);return p.locator('.task-b .chips button').allInnerTexts()};await S.los();await p.waitForSelector('.now');
    const [k,h]=await p.evaluate(()=>{const n=document.querySelector('.now'),c=getComputedStyle(n,'::after');return [n.getBoundingClientRect().top+parseFloat(c.top)+parseFloat(c.height),n.querySelector('h2').getBoundingClientRect().top]});assert(k<=h,'Kreis '+k+' liegt über dem Titel '+h);
    if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/jetzt.png'});
    await p.click('#nav [data-id=today]');await p.click('.open-btn');assert.deepEqual(await kn(),['Los geht’s','Hängt es?','Mehr']);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/aufgabe-zu.png'});
    await p.click('[data-act=mehr]');assert.deepEqual(await kn(),['Los geht’s','Hängt es?','Weniger','Bearbeiten','In den Kalender','Löschen']);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/aufgabe-mehr.png'});
    await p.click('.task-b [data-act=stuck]');if(process.env.FOTO){await p.waitForTimeout(350);await p.screenshot({path:process.env.FOTO+'/haengt.png'})}
    await p.click('#layer .chips [data-a=split]');await p.waitForTimeout(900);assert(S.db.get('t_a').steps.length>1);const vor=S.db.get('t_a').steps[0].t;
    await p.click('.task-b [data-act=stuck]');await p.click('#layer .chips [data-a=shrink]');await p.waitForTimeout(900);assert.notEqual(S.db.get('t_a').steps[0].t,vor);
    await p.click('.task .chk');await p.click('#nav [data-id=tasks]');await p.click('[data-act=filter][data-id=done]');await p.waitForTimeout(300);if(!await p.locator('.task-b').count())await p.click('.open-btn');assert.deepEqual(await kn(),['Bearbeiten','Löschen']);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Aufgaben: „Demnächst“ oben, Verschieben mit einem Tipp, Bearbeiten kurz',async()=>{
    const db={profile:{...PROF,lastOpen:'2026-12-27',alt:{d:'2026-12-27',id:''}},t_h:TASK('Wäsche'),t_f:{...TASK('Steuer'),due:'2026-12-31',frist:true},t_r:{...TASK('Woche anschauen'),repeat:'weekly',repDay:1,plan:'later',lastReset:'2026-12-27'},t_k:{...TASK('Einkaufen'),einkauf:true,plan:'later'},
      t_z:{...TASK('Zahnarzt'),plan:'later',due:'2027-01-04',dueSlot:'09:00'},t_v:{...TASK('Friseur'),plan:'later',due:'2026-12-28',dueSlot:'10:30'}};for(let i=1;i<31;i++)db['t_i'+i]={...TASK('Idee '+i),plan:'later',created:1e12+i};
    const S=await seite(br,db),p=S.p,ist=(id,...k)=>k.map(x=>S.db.get(id)[x]),wann=(id,v)=>p.click(`[data-act=wann][data-id=${id}][data-v=${v}]`);await p.clock.setFixedTime(new Date('2026-12-27T10:00:00Z'));await S.los();await p.waitForSelector('.now');
    // Heute: der Termin von morgen steht da, Werbung und leeres Tagesziel nicht
    assert.equal(await p.innerText('.mo-z'),'Morgen 10:30: Friseur');assert.equal(await p.locator('.meet').count(),0);assert.equal(await p.locator('.stats').count(),0);
    await p.click('.open-btn[data-id=t_h]');assert.equal(await p.getAttribute('[data-act=wann][data-id=t_h][data-v=today]','aria-pressed'),'true');await wann('t_h','morgen');await bald(()=>ist('t_h','plan','due'),['later','2026-12-28']);
    // Eine Frist behält ihren letzten Tag
    await p.click('.open-btn[data-id=t_f]');await wann('t_f','morgen');await bald(()=>ist('t_f','plan','due','ab','frist'),['later','2026-12-31','2026-12-28',true]);await p.click('.undo');await bald(()=>ist('t_f','plan','due','ab'),['today','2026-12-31',undefined]);
    await p.click('#nav [data-id=tasks]');const reihe=async()=>{await p.waitForTimeout(200);return p.locator('.sp-h,.t-title').allInnerTexts()};let r=await reihe();
    assert.deepEqual(r.slice(0,7),['Demnächst','Friseur','Wäsche','Zahnarzt','Irgendwann','Einkaufen','Idee 30']);assert.deepEqual(r.slice(-2),['Routinen','Woche anschauen']);assert.equal(r.filter(x=>/^Idee/.test(x)).length,7);
    await p.click('[data-act=spall]');assert.equal((await reihe()).filter(x=>/^Idee/.test(x)).length,30);
    await wann('t_h','later');await bald(()=>ist('t_h','plan','due'),['later',undefined]);await wann('t_h','today');await bald(()=>ist('t_h','plan','due'),['today',undefined]);
    await p.click('.open-btn[data-id=t_z]');await wann('t_z','morgen');await bald(()=>ist('t_z','due','dueSlot'),['2026-12-28','09:00']);await p.click('.undo');await bald(()=>ist('t_z','due','dueSlot'),['2027-01-04','09:00']);
    await p.click('.open-btn[data-id=t_r]');await p.click('[data-act=mehr][data-id=t_r]');await wann('t_r','today');await bald(()=>ist('t_r','plan'),['today']);
    // Bearbeiten: das Nötigste zuerst, bei einer Frist ist der Rest gleich offen
    await p.click('[data-act=mehr][data-id=t_z]');await p.click('[data-act=edit][data-id=t_z]');assert.deepEqual([await p.inputValue('#e-dt'),await p.inputValue('#e-s'),await p.isVisible('#e-f')],['2027-01-04','09:00',false]);await p.click('.e-mehr summary');assert.equal(await p.isVisible('#e-f'),true);
    await p.click('[data-k=prio][data-v=high]');await p.click('[data-act=editsave]');await bald(()=>ist('t_z','prio','due','dueSlot','plan'),['high','2027-01-04','09:00','later']);
    await p.click('[data-act=zuheute]');await p.waitForTimeout(200);if(!await p.isVisible('[data-act=mehr][data-id=t_f]'))await p.click('.open-btn[data-id=t_f]');await p.click('[data-act=mehr][data-id=t_f]');await p.click('[data-act=edit][data-id=t_f]');assert.equal(await p.isVisible('#e-f'),true);await p.click('[data-act=close]');
    // Nach drei erledigten Sachen darf sich der Helfer vorstellen
    for(const id of ['t_h','t_f','t_r']){await p.dispatchEvent(`.chk[data-id=${id}]`,'click');/* schnell hintereinander, bevor „Neue Stufe“ aufgeht */await p.waitForTimeout(150)}await p.waitForTimeout(500);assert.equal(await p.locator('.meet').count(),1);assert.equal(await p.locator('.stats').count(),1);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Übergänge: abgehakte Karte und geschlossenes Fenster räumen sich weg, bei „Ganz ruhig“ passiert alles sofort',async()=>{
    for(const ruhig of [false,true]){
      const S=await seite(br,{profile:PROF,t_a:TASK('Eins'),t_b:TASK('Zwei'),t_c:TASK('Drei')}),p=S.p;if(ruhig)await p.addInitScript(()=>localStorage.setItem('wusel.view','{"motion":"still"}'));await S.los();await p.waitForSelector('.now');
      const weg=x=>p.evaluate(x=>new Promise(ok=>{document.querySelector(x).click();requestAnimationFrame(()=>requestAnimationFrame(()=>ok([document.querySelectorAll('.geist').length,document.querySelectorAll('.weg').length])))}),x);
      assert.deepEqual(await weg('.chk[data-id=t_b]'),[ruhig?0:1,0]);assert.equal(await p.locator('.geist [data-act],.geist [id]').count(),0,'im Abschiedsbild ist nichts bedienbar');
      await p.waitForTimeout(900);assert.equal(await p.locator('.geist').count(),0);assert.equal(await p.locator('.tl .t-title').count(),2);
      await p.click('.avatar[data-act=profile]');await p.waitForSelector('#layer .sheet');assert.deepEqual(await weg('#layer [data-act=close]'),[0,ruhig?0:1]);assert.equal(await p.locator('#layer .sheet').count(),0);
      await p.waitForTimeout(400);assert.equal(await p.locator('.weg').count(),0);assert.deepEqual(S.fehler,[]);await S.c.close()}});
  await t('Suche: findet überall, auch in Schritten, und lässt die Tastatur in Ruhe',async()=>{
    const db={profile:PROF,t_h:TASK('Müllbeutel kaufen'),t_e:{...TASK('Müll rausgebracht'),done:true,doneAt:1e12},t_s:{...TASK('Keller'),plan:'later',steps:[{t:'Sperrmüll anmelden',d:false}]},t_g:{...TASK('Straße kehren'),plan:'later',notiz:'Besen im Flur'}};for(let i=1;i<12;i++)db['t_i'+i]={...TASK('Idee '+i),plan:'later',created:1e12+i};
    const S=await seite(br,db),p=S.p,reihe=()=>p.locator('#sp-l .sp-h,#sp-l .t-title').allInnerTexts();await S.los();await p.waitForSelector('.now');await p.click('#nav [data-id=tasks]');
    await p.click('#sp-q');await p.evaluate(()=>{window.feld=document.querySelector('#sp-q')});for(const q of ['müll','MUELL','mull']){await p.fill('#sp-q',q);assert.deepEqual(await reihe(),['Heute','Müllbeutel kaufen','Später','Keller','Erledigt','Müll rausgebracht'],q)}
    assert.equal(await p.innerText('#sp-n'),'3 gefunden');assert(await p.evaluate(()=>window.feld===document.activeElement),'Feld wurde ausgetauscht');if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/suche.png'});
    for(const q of ['besen','strasse k']){await p.fill('#sp-q',q);assert.deepEqual(await reihe(),['Später','Straße kehren'],q)}await p.press('#sp-q','Enter');await p.click('#sp-l [data-act=done]');await p.waitForTimeout(300);assert.deepEqual(await reihe(),['Erledigt','Straße kehren']);
    await p.fill('#sp-q','gibt es nicht');assert.match(await p.innerText('#sp-l'),/Dazu finde ich nichts/);await p.click('[data-act=filter][data-id=later]');await p.waitForTimeout(200);assert.equal(await p.inputValue('#sp-q'),'');assert.equal((await reihe()).includes('Idee 11'),true);
    await p.fill('#sp-q','idee');await p.click('#nav [data-id=today]');await p.click('#nav [data-id=tasks]');await p.waitForTimeout(200);assert.equal(await p.inputValue('#sp-q'),'');assert.deepEqual(S.fehler,[]);await S.c.close();
    // Kurze Liste: kein Suchfeld
    const T=await seite(br,{profile:PROF,t_a:{...TASK('Eins'),plan:'later'}});await T.los();await T.p.waitForSelector('.erste');await T.p.click('#nav [data-id=tasks]');await T.p.waitForTimeout(200);assert.equal(await T.p.locator('#sp-q').count(),0);assert.equal(await T.p.locator('[data-act=durch]').count(),0);await T.c.close()});
  await t('„Später“ taucht sanft wieder auf: eine Sache, höchstens alle drei Tage, abschaltbar',async()=>{
    const alt=Date.parse('2026-10-01T10:00:00Z'),L=(x,o)=>({...TASK(x),plan:'later',created:alt,...o}),db={profile:{...PROF,lastOpen:'2027-01-09'},t_h:TASK('Wäsche'),t_a:L('Fotos sortieren'),t_b:L('Passfoto machen',{prio:'high',created:alt+9}),t_n:L('Ganz neu',{created:Date.parse('2027-01-05T10:00:00Z')}),t_z:L('Zahnarzt',{due:'2027-02-01'}),t_r:L('Woche',{repeat:'weekly',repDay:3,lastReset:'2027-01-10'}),t_e:L('Einkaufen',{einkauf:true})};
    const S=await seite(br,db),p=S.p,v=id=>S.db.get(id),tag=async(d,z='09:00')=>{S.db.get('profile').lastOpen=new Date(Date.parse(d)-864e5).toISOString().slice(0,10);await p.clock.setFixedTime(new Date(`${d}T${z}:00+01:00`));await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(900);await p.keyboard.press('Escape');await p.waitForTimeout(150)},karte=()=>p.locator('section[aria-label="Aus „Später“"]'),tat=x=>p.click(`[data-act=alt][data-v=${x}]`);
    await tag('2027-01-10');assert.match(await karte().innerText(),/Passfoto machen/);assert.doesNotMatch(await karte().innerText(),/seit|überfällig|vergessen/i);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/alt-karte.png'});assert.equal(v('t_b').ruht,'2027-02-09');
    // Keine Antwort: zwei Tage Ruhe, danach etwas anderes
    await tag('2027-01-11');assert.equal(await karte().count(),0);await tag('2027-01-12');assert.equal(await karte().count(),0);await tag('2027-01-13');assert.match(await karte().innerText(),/Fotos sortieren/);
    await tat('weg');await p.waitForTimeout(700);assert.equal(v('t_a'),undefined);assert.equal(await karte().count(),0);await p.click('.undo');await p.waitForTimeout(700);assert.equal(v('t_a').title,'Fotos sortieren');assert.equal(await karte().count(),1);
    await tat('bleibt');await p.waitForTimeout(700);assert.equal(await karte().count(),0);assert.deepEqual([v('t_a').plan,v('t_a').ruht],['later','2027-02-12']);
    // Was gestern noch auf „Heute“ lag, kommt nicht gleich wieder
    await p.click('.open-btn[data-id=t_h]');await p.click('[data-act=wann][data-id=t_h][data-v=later]');await bald(()=>v('t_h').ruht,'2027-01-27');await p.click('.undo');await bald(()=>v('t_h').ruht,undefined);
    await tag('2027-01-23');assert.match(await karte().innerText(),/Ganz neu/);await tat('heute');await bald(()=>[v('t_n').plan,v('t_n').ruht],['today',undefined]);
    // Nach einer Pause, abends, bei vollem Tag und ausgeschaltet bleibt es still
    v('profile').alt={d:'2027-01-23',id:''};await p.clock.setFixedTime(new Date('2027-02-20T09:00:00+01:00'));v('profile').lastOpen='2027-02-10';await S.los();await p.waitForSelector('[data-act=wiego]');await p.keyboard.press('Escape');await p.waitForTimeout(300);assert.equal(await karte().count(),0);
    await tag('2027-02-24','20:30');assert.equal(await karte().count(),0);for(let i=0;i<5;i++)S.db.set('t_v'+i,TASK('Voll '+i));await tag('2027-02-24');assert.equal(await karte().count(),0);for(let i=0;i<5;i++)S.db.delete('t_v'+i);
    v('profile').spaeter='off';await tag('2027-02-24');assert.equal(await karte().count(),0);await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-id=termine]');await p.click('[data-k=spaeter][data-v=""]');await bald(()=>v('profile').spaeter,'');await p.keyboard.press('Escape');await tag('2027-02-24');assert.equal(await karte().count(),1);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('„Kurz durchsehen“: höchstens fünf, eine nach der anderen, alles rücknehmbar',async()=>{
    const db={profile:PROF,t_h:TASK('Wäsche')};for(let i=0;i<7;i++)db['t_a'+i]={...TASK('Alt '+i),plan:'later',created:1e12+i};
    const S=await seite(br,db),p=S.p,v=id=>S.db.get(id),h=()=>p.innerText('.sheet h2'),tat=async x=>{await p.click(`.sheet [data-act=alt][data-v=${x}]`);await p.waitForTimeout(150)};await p.clock.setFixedTime(new Date('2026-12-28T10:00:00+01:00'));await S.los();await p.waitForSelector('.now');await p.click('#nav [data-id=tasks]');
    // Eine davon steht schon als Vorschlag auf „Heute“ und ruht deshalb
    await p.click('[data-act=durch]');assert.match(await p.innerText('.sheet'),/1 von 5/i);assert.equal(await h(),'Alt 1');if(process.env.FOTO){await p.waitForTimeout(300);await p.screenshot({path:process.env.FOTO+'/durchsehen.png'})}
    await tat('weg');assert.equal(await h(),'Alt 2');await tat('heute');await tat('bleibt');await tat('weg');await tat('bleibt');assert.match(await p.innerText('.sheet'),/Das war’s schon\.\s+1 für heute, 2 losgelassen, 2 bleiben liegen\./);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/durchsehen-ende.png'});
    await p.waitForTimeout(700);assert.equal(v('t_a1'),undefined);assert.equal(v('t_a2').plan,'today');await p.click('[data-act=durchzurueck]');await p.waitForTimeout(700);assert.equal(v('t_a1').title,'Alt 1');assert.equal(v('t_a4').title,'Alt 4');assert.equal(v('t_a2').plan,'later');assert.equal(v('t_a3').ruht,undefined);
    // Mittendrin zu: gilt, lässt sich aber zurücknehmen
    await p.click('[data-act=durch]');await tat('weg');await p.click('.sheet [data-act=close]');assert.match(await p.innerText('.toast'),/1 losgelassen/);await p.waitForTimeout(600);assert.equal(v('t_a1'),undefined);await p.click('.undo');await p.waitForTimeout(700);assert.equal(v('t_a1').title,'Alt 1');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Sehr große Schrift: Fenster passen ganz auf den Bildschirm',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')}),{p}=S;await p.addInitScript(()=>localStorage.setItem('wusel.view','{"size":"xl"}'));await S.los();await p.waitForSelector('.now');
    await p.click('#nav [data-id=today]');await p.click('.open-btn');await p.click('.task-b [data-act=mehr]');await p.click('.task-b [data-act=edit]');await p.waitForTimeout(400);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/schrift-xl.png'});
    const b=await p.evaluate(()=>{const r=document.querySelector('#layer .sheet').getBoundingClientRect();return [r.top>=0,Math.round(r.bottom)<=innerHeight,document.documentElement.scrollWidth<=innerWidth]});assert.deepEqual(b,[true,true,true]);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Startkarte, Belohnungen und Partner-Tab bleiben schlank',async()=>{
    const rw=[{id:'r1',name:'Kaffee',cost:40}],S=await seite(br,{profile:{...PROF,calm:true,xp:60,rewards:rw},t_a:TASK('Bericht'),t_b:TASK('Einkaufen')}),p=S.p,foto=async n=>process.env.FOTO&&(await p.waitForTimeout(300),await p.screenshot({path:`${process.env.FOTO}/${n}.png`}));
    await S.los();await p.waitForSelector('.now');await p.waitForTimeout(300);assert.deepEqual((await p.locator('.now button').allInnerTexts()).map(x=>x.trim()),['','Los geht’s','Etwas anderes','Hängt es?','Heute nicht']);assert.equal(await p.locator('.now .xpp').count(),0);await foto('jetzt-ruhig');
    assert.equal(await p.locator('#nav-partner:visible').count(),0);await p.click('#nav [data-id=rewards]');await p.waitForTimeout(200);
    const [e,st]=await p.evaluate(()=>['[data-act=redeem]','[data-act=showrw]'].map(q=>document.querySelector(q).getBoundingClientRect().top));assert(e<st);assert.equal(await p.locator('.badges').count(),0);await foto('belohnung');
    await p.click('[data-act=showrw]');await p.waitForSelector('.badges');await foto('belohnung-auf');await p.click('[data-act=showrw]');await p.waitForTimeout(200);assert.equal(await p.locator('.badges').count(),0);
    await p.click('[data-act=redeem]');await p.waitForTimeout(900);assert.equal(S.db.get('profile').spent,40);
    // Partner: übers Profil hin, mit Verbindung (hier Demo) bleibt der Tab stehen
    await p.click('#nav [data-id=today]');await p.click('.avatar[data-act=profile]');await foto('profil-start');await p.click('.p-z[data-id=partner]');await p.waitForSelector('#inv-in');assert.equal(await p.locator('#nav-partner:visible').count(),1);
    await p.click('#nav [data-id=tasks]');await p.waitForTimeout(200);assert.equal(await p.locator('#nav-partner:visible').count(),0);
    await p.click('#nav [data-id=today]');await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-id=partner]');await p.click('[data-act=demo]');await p.click('#nav [data-id=tasks]');await p.waitForTimeout(200);assert.equal(await p.locator('#nav-partner:visible').count(),1);
    // Wochen-Check-in: auf keiner Karte steht roher Code, bei „Was war schwer?“ steht die Krisennummer
    await p.click('#nav-partner');await p.locator('[data-act=chk]').first().click();
    for(let i=0;i<4;i++){const x=await p.innerText('#layer .sheet');assert(!/\$\{|=>|undefined/.test(x),x);if(i===2)assert.equal(await p.getAttribute('#layer .sheet a','href'),'tel:08001110111');if(i<3)await p.click('#layer .btn.pri[data-act=chk]')}
    await p.waitForSelector('#chk-t');await p.keyboard.press('Escape');
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Nach einer Pause: eine Sache aussuchen, Rest nach „Später“, höchstens zwei Nachrichten',async()=>{
    const alt=Date.parse('2026-12-10T10:00:00Z'),it={profile:{...PROF,name:'Kim',calm:true,lastOpen:'2026-12-18'}};
    ['Keller','Oma schreiben','Fotos','Lampe','Rad'].forEach((x,i)=>it['t_a'+i]={...TASK(x),mins:i===3?5:45,slot:i?'':'09:00',created:alt+i});
    it.t_w={...TASK('Bericht'),prio:'high',created:alt};it.t_r={...TASK('Tabletten'),repeat:'daily',slot:'08:00',lastReset:'2026-12-18'};
    const S=await seite(br,it),p=S.p,plan=()=>Object.fromEntries([...S.db].filter(([,v])=>v.kind==='task').map(([k,v])=>[k,v.plan])),foto=async n=>process.env.FOTO&&(await p.waitForTimeout(350),await p.screenshot({path:`${process.env.FOTO}/${n}.png`}));
    await p.addInitScript(()=>localStorage.setItem('wusel.push','1'));await p.clock.setFixedTime(new Date('2026-12-28T08:30:00Z'));await S.los();await p.waitForSelector('[data-act=wiego]');await foto('pause-blatt');
    assert.match(await p.innerText('.sheet h2'),/Schön, dass du da bist, Kim/);assert.deepEqual(await p.locator('[data-act=wiego] b').allInnerTexts(),['Bericht','Lampe','Rad']);
    await p.click('[data-act=wiego][data-id=t_a3]');await p.waitForTimeout(900);assert.equal(await p.innerText('.now h2'),'Lampe');await foto('pause-danach');
    assert.deepEqual(plan(),{t_a0:'later',t_a1:'later',t_a2:'later',t_a3:'today',t_a4:'later',t_w:'later',t_r:'today'});
    await p.click('.toast .undo');await p.waitForTimeout(900);assert(Object.values(plan()).every(x=>x==='today'));assert.equal(S.db.get('t_a0').slot,'09:00');
    await p.waitForTimeout(3500);const w=()=>[...S.rem.values()].filter(x=>/^wieder_/.test(x.key)).map(x=>new Date(x.at).toISOString()).sort();
    assert.deepEqual(w(),['2027-01-01T16:00:00.000Z','2027-01-07T16:00:00.000Z']);assert(![...S.rem.values()].some(x=>/^wieder_/.test(x.key)&&/Bericht|Lampe/.test(x.title+x.body)));
    await S.p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='pushwieder';b.dataset.id='0';document.body.append(b);b.click();b.remove()});await p.waitForTimeout(2200);assert.deepEqual(w(),[]);
    assert.deepEqual(S.fehler,[]);await S.c.close();
    // Drei Tage weg ist keine Pause: das gewohnte Morgenblatt. Mit Frist: bleibt auf „Heute“
    const T=await seite(br,{...it,profile:{...it.profile,lastOpen:'2026-12-25'}});await T.p.clock.setFixedTime(new Date('2026-12-28T08:30:00Z'));await T.los();await T.p.waitForSelector('[data-act=carryok]');assert.equal(await T.p.locator('[data-act=wiego]').count(),0);assert.deepEqual(T.fehler,[]);await T.c.close();
    const U=await seite(br,{...it,t_f:{...TASK('Steuer'),due:'2026-12-31',frist:true,created:alt},t_h:{...TASK('Arzt'),plan:'later',due:'2026-12-28',dueSlot:'15:00',created:alt},t_v:{...TASK('Kino'),plan:'later',due:'2026-12-22',created:alt}});await U.p.clock.setFixedTime(new Date('2026-12-28T08:30:00Z'));await U.los();await U.p.waitForSelector('[data-act=wiego]');
    assert.deepEqual(await U.p.locator('[data-act=wiego] b').allInnerTexts(),['Arzt','Steuer','Lampe']);assert.match(await U.p.innerText('.sheet'),/Für heute geplant[\s\S]*Frist Do\., 31\.12\./);if(process.env.FOTO){await U.p.waitForTimeout(350);await U.p.screenshot({path:process.env.FOTO+'/pause-frist.png'})}await U.p.click('[data-act=wiego][data-id=t_a3]');await U.p.waitForTimeout(900);assert.deepEqual([U.db.get('t_h').plan,U.db.get('t_h').slot,U.db.get('t_v').plan],['today','15:00','later']);assert.equal(U.db.get('t_f').plan,'today');assert.equal(U.db.get('t_f').due,'2026-12-31');assert.equal(await U.p.innerText('.now h2'),'Lampe');assert.deepEqual(U.fehler,[]);await U.c.close()});
  await t('Hilfe finden: ein Schritt je Land, Merkliste nur auf dem Gerät, neutrale Aufgaben, Abmelden räumt auf',async()=>{
    const S=await seite(br,{profile:PROF},{timezoneId:'Europe/Vienna',permissions:['clipboard-read','clipboard-write']}),p=S.p,foto=async n=>process.env.FOTO&&(await p.waitForTimeout(400),await p.screenshot({path:`${process.env.FOTO}/${n}.png`}));
    const auf=async()=>{await p.click('.avatar[data-act=profile]');await p.click('[data-act=hilfe]')},an=()=>p.getAttribute('#layer [data-act=hland][aria-pressed=true]','data-id'),num=()=>p.getAttribute('#layer .banner a','href');
    const ziel=async(z,k)=>{if(await p.$('[data-act=hziel][data-id=""]'))await p.click('[data-act=hziel][data-id=""]');await p.click(`[data-act=hziel][data-id=${z}]`);if(k)await p.click(`[data-act=hkasse][data-id=${k}]`)};
    const breit=()=>p.evaluate(()=>{const s=document.querySelector('#layer .sheet');return document.documentElement.scrollWidth<=innerWidth&&s.scrollWidth<=s.clientWidth}),aufgaben=()=>[...S.db.values()].filter(x=>x.kind==='task');
    await p.clock.setFixedTime(new Date('2027-01-13T10:00:00+01:00'));await S.los();await p.click('.avatar[data-act=profile]');assert.match(await p.innerText('#layer .sheet'),/Telefonseelsorge 142/);await foto('profil');await p.click('[data-act=hilfe]');
    assert.deepEqual([await an(),await num()],['AT','tel:142']);await p.waitForTimeout(800);const vor=JSON.stringify([...S.db]);await foto('hilfe-frage');
    // Jedes Land und jedes Ziel führt zu genau einem Hauptschritt, alle Links sind sicher
    const SOLL={AT:['tel:142','gesundheit.gv.at/service/gesundheitssuche','gesundheit.gv.at/service/gesundheitssuche','psychotherapie.at','gesundheit.gv.at/service/beratungsstellen'],CH:['tel:143','','','psychologie.ch','tel:0848800858'],LU:['tel:+352454545','collegemedical.lu','collegemedical.lu','collegemedical.lu','tel:+352455533'],DE:['tel:08001110111','arztsuche.116117.de','arztsuche.116117.de','116117-termine.de','116117-termine.de']};
    for(const [k,[tel,...wege]] of Object.entries(SOLL)){
      if(await p.$('[data-act=hziel][data-id=""]'))await p.click('[data-act=hziel][data-id=""]');await p.click(`[data-act=hland][data-id=${k}]`);assert.deepEqual([await an(),await num()],[k,tel]);
      for(const [i,z] of ['adhs','med','therapie','offen'].entries()){
        await ziel(z,k==='DE'&&i>1?'g':'');assert.equal(await p.locator('.h-schritt .btn.pri').count(),1);const h=await p.getAttribute('.h-schritt .btn.pri','href');wege[i]?assert(h.includes(wege[i]),k+z+h):assert.equal(h,null);
        const L=await p.$$eval('#layer a[target]',a=>a.map(x=>[x.href,x.rel,x.target]));assert(L.length>=2);for(const [h,r,v] of L){assert(h.startsWith('https://'));assert.equal(r,'noopener noreferrer');assert.equal(v,'_blank')}
        assert(await breit());if(z==='adhs')await foto('hilfe-'+k)}}
    await ziel('offen','p');assert.equal(await p.getAttribute('.h-schritt .btn.pri','data-act'),'hanruf');await ziel('therapie','p');assert.match(await p.getAttribute('.h-schritt .btn.pri','href'),/arztsuche/);
    // Text und E-Mail passen zur Antwort
    await ziel('therapie','g');await foto('hilfe-schritt');await p.click('[data-so=h-text] summary');assert.match(await p.innerText('#spick'),/Erstgespräch.*gesetzlich versichert/);
    await p.click('[data-act=hkopie][data-v=spick]');assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),await p.innerText('#spick'));assert.match(decodeURIComponent(await p.getAttribute('a[href^=mailto]','href')),/^mailto:\?subject=Anfrage für einen ersten Termin&body=Guten Tag,/);await foto('hilfe-text');await p.click('[data-so=h-text] summary');
    // Merkliste: drei Praxen, Stand ändern, Hinweis erst nach drei Absagen, Getipptes bleibt beim Neuzeichnen
    await p.click('[data-so=h-log] summary');const neu=async(n,t,st)=>{await p.fill('[data-form=hlog] [name=n]',n);await p.fill('[data-form=hlog] [name=t]',t);await p.click('[data-form=hlog] .btn');await p.click(`.h-auf [data-act=hstand][data-v=${st}]`)};
    await neu('Praxis <b>Muster</b>','030 / 123-45','weg');assert.equal(await p.getAttribute('.h-auf a','href'),'tel:03012345');assert.equal(await p.innerText('.h-an .row b'),'Praxis <b>Muster</b>');await foto('hilfe-liste');
    await p.click('[data-act=hnoch]');await neu('Praxis am Park','','voll');assert.equal(await p.locator('.h-tipp').count(),0);
    await p.fill('[data-form=hlog] [name=n]','Halb getippt');await p.click('.h-auf [data-act=hstand][data-v=warte]');assert.equal(await p.inputValue('[data-form=hlog] [name=n]'),'Halb getippt');await p.fill('[data-hinfo]','6 Monate');
    await neu('Dritte Praxis','','voll');assert.equal(await p.locator('.h-tipp').count(),1);assert(await breit());
    await p.click('[data-act=hkopie][data-v=liste]');assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/Dritte Praxis, Kein Platz\n.*Praxis am Park, Warteliste, 6 Monate\n.*\(030 \/ 123-45\), Nicht erreicht$/);
    // Termin: Tag und Uhrzeit landen im Plan, der Name der Praxis nicht
    await p.click('.h-auf [data-act=hstand][data-v=termin]');await p.click('[data-act=htermin]');assert.equal(aufgaben().filter(x=>x.title==='Termin').length,0);const tag='2027-01-23';await p.fill('#h-d','2027-01-12');await p.click('[data-act=htermin]');assert.equal(aufgaben().filter(x=>x.title==='Termin').length,0);await p.fill('#h-d',tag);await p.fill('#h-z','10:30');await foto('hilfe-termin');await p.click('[data-act=htermin]');
    await p.click('[data-so=h-erst] summary');await p.fill('#h-notiz','Geheime Notiz');await p.click('[data-act=hmappe]');await foto('hilfe-erst');await p.waitForTimeout(400);
    await p.click('[data-act=hanruf]');await p.waitForTimeout(900);assert(!await p.$('#layer .sheet'));
    const A=aufgaben();assert.deepEqual(A.map(x=>x.title).sort(),['Anruf machen','Anruf machen','Termin','Unterlagen raussuchen']);const T=A.find(x=>x.title==='Termin'),M=A.find(x=>x.title==='Anruf machen'&&x.due);
    assert.deepEqual([T.plan,T.due,T.dueSlot],['later',tag,'10:30']);assert.equal(M.due,'2027-01-14');assert.deepEqual(A.filter(x=>x.plan==='today').map(x=>x.title).sort(),['Anruf machen','Unterlagen raussuchen']);assert(!/therap|adhs|psych|praxis|geheim|030/i.test(JSON.stringify(A)));
    // Sonst ist nichts auf dem Server gelandet, noch mal tippen legt keine zweite Aufgabe an
    assert(!/geheim|praxis|fluselo\.hilfe|030 \//i.test(JSON.stringify([...S.db])));for(const [k,v] of JSON.parse(vor))assert(S.db.has(k)||!v,k);
    await auf();assert.match(await p.innerText('.h-ziel'),/Eine Therapie finden/i);await p.click('[data-act=hanruf]');await p.waitForTimeout(700);assert.equal(aufgaben().length,4);
    // Bleibt nach dem Neuladen, ist für ein anderes Konto und nach dem Abmelden weg
    await p.click('[data-act=close]');await p.reload();await S.los();await auf();assert.equal(await p.locator('.h-an').count(),3);assert.equal(await p.inputValue('#h-notiz'),'Geheime Notiz');
    await p.click('.h-an button >> nth=0');await p.click('[data-act=hweg]');assert.equal(await p.locator('.h-an').count(),2);
    await p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('fluselo.hilfe'));d.u='jemand-anderes';localStorage.setItem('fluselo.hilfe',JSON.stringify(d))});await p.click('[data-act=close]');await auf();assert.equal(await p.locator('.h-an').count(),0);assert.equal(await p.evaluate(()=>localStorage.getItem('fluselo.hilfe')),null);
    // Am Wochenende kommt der Anruf auf den Montag
    await p.click('[data-act=close]');await p.clock.setFixedTime(new Date('2027-01-16T10:00:00+01:00'));await auf();await ziel('adhs');assert.match(await p.innerText('.h-schritt [data-act=hanruf]'),/für Montag$/);await p.click('[data-act=hanruf]');await p.waitForTimeout(700);assert(aufgaben().some(x=>x.title==='Anruf machen'&&x.due==='2027-01-18'));await auf();
    await ziel('therapie','g');assert(await p.evaluate(()=>!!localStorage.getItem('fluselo.hilfe')));await p.evaluate(()=>window.fokusAccount.signOut()).catch(()=>{});await p.waitForTimeout(900);assert.equal(await p.evaluate(()=>localStorage.getItem('fluselo.hilfe')),null);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Aktive Tage: werden nur mehr, alte Serie bleibt erhalten, Partner sieht dieselbe Zahl',async()=>{
    const tag=(...d)=>Object.fromEntries(d.map(x=>['d_'+x,{kind:'day',xp:20,done:1,focus:0}])),wann=p=>p.clock.setFixedTime(new Date('2026-12-28T08:30:00Z'));
    const zeile=p=>p.innerText('[data-act=showrw] b'),auf=async p=>{await p.click('#nav [data-id=rewards]');await p.waitForTimeout(200);if(!await p.locator('.badges').count())await p.click('[data-act=showrw]');await p.waitForSelector('.badges')};
    const abz=p=>p.locator('.bd',{hasText:'Drei Tage dabei'}).innerText(),foto=async(p,n,w='.card')=>process.env.FOTO&&(await p.locator(w).first().scrollIntoViewIfNeeded(),await p.waitForTimeout(350),await p.screenshot({path:`${process.env.FOTO}/${n}.png`}));
    // Fünf Tage am Stück, dann Lücken: früher stand hier 1
    const it={profile:{...PROF,calm:true,share:true,xp:140,streakBest:5,lastOpen:'2026-12-28'},...tag('2026-11-02','2026-11-03','2026-11-04','2026-11-05','2026-11-06','2026-12-01','2026-12-27'),'d_2026-12-20':{kind:'day',xp:0,done:0,focus:0},t_a:TASK('Lampe')};
    const S=await seite(br,it),p=S.p;S.partner={uid:'22222222-2222-4222-8222-222222222222',data:{name:'Kim',day:'2026-12-28',done:'<img src=x onerror=window.boese=1>',total:3,xp:'<img src=x onerror=window.boese=1>',level:2,tage:31,at:Date.parse('2026-12-28T08:00:00Z')}};
    await wann(p);await S.los();await auf(p);assert.match(await zeile(p),/· 7 aktive Tage$/);assert.match(await abz(p),/Geschafft/);assert.equal(await p.innerText('.streak'),'7');await foto(p,'tage','.badges');
    await p.waitForTimeout(1200);assert.deepEqual([S.pub.tage,S.pub.streak],[7,7]);assert(!JSON.stringify(S.pub).includes('Lampe'));
    await p.click('#nav [data-id=tasks]');await p.click('[data-act=zuheute]');await p.locator('[data-act=done]').first().click();await p.waitForTimeout(900);await auf(p);assert.match(await zeile(p),/· 8 aktive Tage$/);assert.equal(S.db.get('profile').streakBest,5);
    await p.click('#nav [data-id=partner]');await p.waitForTimeout(500);assert.match(await p.innerText('main,#app'),/Stufe 2 · 31 aktive Tage/i);assert.equal(await p.evaluate(()=>window.boese),undefined);await foto(p,'tage-partner');
    await p.clock.setFixedTime(new Date('2027-02-10T08:30:00Z'));await p.reload();await p.waitForTimeout(900);if(await p.locator('.sheet').count())await p.locator('.sheet [data-act=close],.sheet [data-act=wiesel]').last().click();await p.waitForTimeout(400);await auf(p);assert.match(await zeile(p),/· 8 aktive Tage$/,'Pause nimmt nichts weg');
    assert.deepEqual(S.fehler,[]);await S.c.close();
    // Alte Tage fehlen: die längste Serie von früher zählt weiter. Ganz neu: freundlicher Start
    for(const [items,z,b] of [[{profile:{...PROF,streakBest:12},...tag('2026-12-27')},/12 aktive Tage/,/Geschafft/],[{profile:PROF},/0 aktive Tage/,/An 3 Tagen/]]){
      const T=await seite(br,items);await wann(T.p);await T.los();await auf(T.p);assert.match(await zeile(T.p),z);assert.match(await abz(T.p),b);if(/0/.test(z)&&!/12/.test(z)){assert.match(await T.p.innerText('.streak-card'),/zählt dein erster Tag/)}assert.deepEqual(T.fehler,[]);await T.c.close()}
    // Mehr als 1000 Einträge: der Server gibt sie nur in Teilen heraus
    const viele={profile:PROF};for(let i=0;i<1100;i++)Object.assign(viele,tag(new Date(Date.UTC(2023,0,1+i)).toISOString().slice(0,10)));
    const V=await seite(br,viele);await wann(V.p);await V.los();await auf(V.p);assert.match(await zeile(V.p),/1100 aktive Tage/);assert.deepEqual(V.fehler,[]);await V.c.close()});
  await t('Reden ohne KI: antippen, kleiner werden, Mini-Schritt aus den eigenen Aufgaben',async()=>{
    const S=await seite(br,{profile:{...PROF,buddy:{on:true,met:true,tourDone:true,name:'Ben',who:'m',vibe:'cheeky'}},t_a:TASK('Steuer machen'),t_b:TASK('Wäsche waschen')}),p=S.p;await S.los();await p.waitForSelector('.now');
    const foto=async n=>{if(process.env.FOTO){await p.waitForTimeout(400);await p.screenshot({path:`${process.env.FOTO}/${n}.png`})}},auf=()=>p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='coach';document.body.append(b);b.click();b.remove()}),
      tipp=k=>p.click(`#red-h [data-act=red][data-k=${k}]`),letzte=()=>p.locator('#red .bub').last().innerText(),knoepfe=()=>p.locator('#red-h .red-w button').allInnerTexts();
    await auf();assert.equal(await p.locator('#red .bub').count(),1);assert((await knoepfe()).length<=5);await foto('reden-start');
    await tipp('gang');const titel=await p.innerText('.red-s small');assert.match(titel,/Steuer machen|Wäsche waschen/);const s1=await p.innerText('.red-s b');await foto('reden-gang');
    await tipp('kleiner');assert.notEqual(await p.locator('.red-s b').last().innerText(),s1);await tipp('kleiner');assert.match(await letzte(),/Pause/);await foto('reden-pause');
    await tipp('neu');assert.equal(await p.locator('#red .bub').count(),1);await tipp('womit');const t1=await p.innerText('.red-s small');await tipp('anders');assert.notEqual(await p.locator('.red-s small').last().innerText(),t1);
    for(const k of ['ablenk','vorwurf','stolz']){await tipp('neu');await tipp('mehr');await tipp(k);assert((await letzte()).length>20)}
    await tipp('neu');await tipp('viel');await tipp('atmen');await p.waitForSelector('.breath');await p.click('#layer [data-act=close]');
    // Mir geht es nicht gut: bis zur Hilfe-Karte mit Nummern
    await auf();await tipp('schlecht');assert.equal((await knoepfe()).length,5+1);await foto('reden-schlecht');await tipp('leben');
    assert.equal(await p.getAttribute('#red .krise a.pri','href'),'tel:08001110111');assert.equal(await p.locator('#red .krise a[href="tel:112"]').count(),1);assert.match(await letzte(),/musst damit nicht allein bleiben/);assert.equal(await p.locator('.red-s').count(),0);await foto('reden-leben');
    // Danach bleibt Ben für heute ruhig, auch wenn er sonst Sprüche macht
    await tipp('neu');assert.match(await letzte(),/Ich bin da|Kein Stress/);await p.click('#red-h [data-k=schlecht]');await tipp('gewalt');assert.match(await p.innerText('#red .krise'),/116 016/);assert.equal(await p.getAttribute('#red .krise a.pri','href'),'tel:116016');assert.equal(await p.locator('#red .krise a[href="tel:110"]').count()>0,true);await foto('reden-gewalt');
    await p.click('#layer [data-act=tour]').catch(()=>{});
    assert.deepEqual(S.fehler,[]);await S.c.close();
    // Nichts offen: Kopf ausleeren statt erfundener Aufgabe. Los startet den Fokus
    const L=await seite(br,{profile:PROF});await L.los();await L.p.waitForSelector('#nav');const auf2=q=>q.evaluate(()=>{const b=document.createElement('button');b.dataset.act='coach';document.body.append(b);b.click();b.remove()});
    await auf2(L.p);await L.p.click('[data-k=gang]');assert.equal(await L.p.locator('.red-s').count(),0);await L.p.click('#red-h [data-k=kopf]');await L.p.waitForSelector('#cap-t');assert.deepEqual(L.fehler,[]);await L.c.close();
    const F=await seite(br,{profile:PROF,t_a:TASK('Bericht')});await F.los();await F.p.waitForSelector('.now');await auf2(F.p);await F.p.click('[data-k=gang]');await F.p.click('#red-h [data-k=los]');await F.p.waitForTimeout(500);assert.match(await F.p.innerText('body'),/Bericht/);assert.equal(await F.p.locator('#red').count(),0);assert.deepEqual(F.fehler,[]);await F.c.close()});
  await t('Krise beim Notieren: keine Aufgabe, dafür Hilfe, der Rest wird eingetragen',async()=>{
    const S=await seite(br,{profile:{...PROF,drive:'sinn'},t_a:TASK('Lampe')}),p=S.p;await S.los();await p.waitForSelector('.now');
    await S.neu('Milch holen\nIch will nicht mehr leben');await p.waitForSelector('.krise');await p.waitForTimeout(500);assert.deepEqual(S.titel(),['Lampe','Milch holen']);
    assert.equal(await p.getAttribute('.krise a.pri','href'),'tel:08001110111');assert(!JSON.stringify([...S.db]).includes('nicht mehr leben'));assert.match(await p.innerText('.sheet'),/nirgends hingeschickt\. Alles andere ist notiert/);assert.equal(await p.locator('.toast').count(),0);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/krise-notiert.png'});
    await p.click('.sheet .row [data-act=close]');
    // Falsch verstanden: ein Tipp, und es steht doch auf der Liste
    await S.neu('Ich will nicht mehr leben wie bisher, Umzug planen');if(await p.locator('.krise').count()){await p.click('[data-act=trotz]');await p.waitForTimeout(500)}assert.equal(S.titel().length,3);
    await S.neu('Ich kann nicht mehr');await p.waitForTimeout(500);assert.equal(S.titel().length,4);await p.click('.toast .undo');await p.waitForSelector('#red');assert.equal(await p.locator('#red-h [data-k=leben]').count(),1);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Mia, Ben und Robin sind verschieden, Abendnotiz in der Krise zeigt Hilfe',async()=>{
    const S=await seite(br,{profile:{...PROF,einst:0,name:''}}),p=S.p,k=(a,o={})=>p.evaluate(([a,o])=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()},[a,o]),B=()=>S.db.get('profile').buddy;
    await S.los();await p.waitForSelector('#nav',{state:'attached'});await p.waitForTimeout(500);if(!await p.locator('.ein-o,[data-act=eingo]').count())await k('ein');
    for(let i=0;i<5&&!await p.locator('.ein-o',{hasText:'Robin'}).count();i++)await (await p.locator('.ein-o').count()?p.click('.ein-o >> nth=0'):p.click('[data-act=eingo] >> nth=0'));
    const x=await p.locator('.ein-o').allInnerTexts();for(const w of [/Mia\s+Herzlich/,/Ben\s+Locker/,/Robin\s+Ruhig/])assert(x.some(y=>w.test(y)),String(w));if(process.env.FOTO){await p.waitForTimeout(2500);await p.screenshot({path:process.env.FOTO+'/ein-helfer.png'})}
    await p.locator('.ein-o',{hasText:'Ben'}).click();await p.click('[data-act=einok]');await p.waitForTimeout(800);assert.deepEqual([B().name,B().vibe],['Ben','cheeky']);
    // Andere Figur im Editor: der Charakter zieht mit um, solange nichts Eigenes gewählt ist
    await k('hub',{t:'look'});await p.waitForTimeout(500);const an=()=>p.locator('[data-k=vibe][aria-pressed=true]').evaluateAll(e=>e.map(x=>x.dataset.v)),wer=v=>p.evaluate(v=>document.querySelector(`[data-k=who][data-v=${v}]`).click(),v);
    assert.deepEqual(await an(),['cheeky']);await wer('x');await p.waitForTimeout(300);assert.deepEqual(await an(),['calm']);await p.evaluate(()=>document.querySelector('[data-k=vibe][data-v=dry]').click());await wer('f');await p.waitForTimeout(300);assert.deepEqual((await an()).sort(),['calm','dry']);await k('close');
    S.db.set('profile',{...S.db.get('profile'),drive:'sinn'});await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(700);await k('evening');await p.fill('#ev-note','Wahrscheinlich wäre es besser, wenn es mich nicht gäbe');await p.click('[data-act=evclose]');await p.waitForSelector('.sheet .krise');assert.equal(await p.locator('[data-act=trotz]').count(),0);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('„Heute“ gilt nur heute: Verabredungen melden sich am nächsten Tag nicht wieder',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2027-01-24'}}),{p}=S,v=x=>[...S.db.values()].find(t=>t.title===x),kommt=()=>[...S.rem.values()].filter(x=>Date.parse(x.at)>S.jetzt&&/Minuten/.test(x.title)).map(x=>x.title.split(': ')[1]).sort();
    const tag=async(d,z='09:00')=>{await p.clock.setFixedTime(new Date(`${d}T${z}:00+01:00`));await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(900);await p.keyboard.press('Escape')};
    await p.addInitScript(PUSH_AN);await tag('2027-01-25');await S.neu('Zahnarzt heute 15 Uhr\nParty heute 20 Uhr\nTherapie 17 Uhr\nWäsche 16 Uhr\nNudeln in 20 Minuten');
    await bald(kommt,['Nudeln','Party','Therapie','Wäsche','Zahnarzt']);assert.deepEqual(['Party','Therapie','Wäsche'].map(x=>v(x).due),['2027-01-25',undefined,undefined]);
    // Bearbeiten nimmt der Verabredung ihren Tag nicht weg, ein zweites Öffnen die Uhrzeit nicht
    await p.evaluate(id=>{const b=document.createElement('button');b.dataset.act='edit';b.dataset.id=id;document.body.append(b);b.click();b.remove()},[...S.db].find(x=>x[1].title==='Party')[0]);await p.fill('#e-s','20:30');await p.click('[data-act=editsave]');await p.waitForTimeout(600);
    await tag('2027-01-25','12:00');assert.deepEqual([v('Party').slot,v('Party').due,v('Therapie').slot],['20:30','2027-01-25','17:00']);
    await tag('2027-01-26');assert.deepEqual(['Zahnarzt','Party','Therapie','Nudeln','Wäsche'].map(x=>v(x).slot),['','','','','16:00']);assert(['Zahnarzt','Party','Therapie'].every(x=>v(x).plan==='today'));await bald(kommt,['Wäsche']);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Nachteulen: nach Mitternacht stimmt die Reihenfolge in „Dein Tag“',async()=>{
    const S=await seite(br,{profile:{...PROF,dayStart:3},t_a:{...TASK('Serie aus'),slot:'23:30'},t_b:{...TASK('Bett'),slot:'02:00'},t_c:{...TASK('Tee'),slot:'22:00'},t_d:TASK('Irgendwas')}),{p}=S;
    const reihe=()=>p.evaluate(()=>[...document.querySelectorAll('.tl .t-title,.tl .tl-now span')].map(e=>e.textContent)),anders=()=>p.locator('.now h2').innerText();
    await p.clock.setFixedTime(new Date('2027-01-26T00:30:00+01:00'));await S.los();await p.waitForSelector('.now');await p.waitForTimeout(600);
    assert.deepEqual(await reihe(),['Tee','Serie aus','00:30','Bett','Irgendwas']);
    await S.neu('Lüften in 20 Minuten');await p.waitForTimeout(600);const l=[...S.db.values()].find(t=>t.title==='Lüften');assert.deepEqual([l.plan,l.slot,l.due],['today','00:50','2027-01-25']);
    assert.deepEqual(await reihe(),['Tee','Serie aus','00:30','Lüften','Bett','Irgendwas']);
    await p.clock.setFixedTime(new Date('2027-01-26T01:50:00+01:00'));await S.los();await p.waitForSelector('.now');await p.waitForTimeout(600);assert.equal(await anders(),'Bett');
    // Pfeiltaste nach unten ans Ende: bekommt eine Zeit nach dem Letzten, nicht 23:55
    await p.locator('.grip[data-tid=t_d]').focus();await p.keyboard.press('ArrowUp');await p.waitForTimeout(500);assert.equal(S.db.get('t_d').slot,'02:15');
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Wiederherstellen: was heute dran ist, liegt gleich auf „Heute“',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2027-01-25'}}),{p}=S;await p.clock.setFixedTime(new Date('2027-01-25T09:00:00+01:00'));await S.los();await p.waitForSelector('#nav');await p.waitForTimeout(600);
    await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-id=konto]');await p.click('[data-act=imp]');
    await p.fill('#imp-t',JSON.stringify({app:'fokus',v:1,items:{t_x:{...TASK('Friseur'),plan:'later',due:'2027-01-25',dueSlot:'14:00'},t_y:{...TASK('Tabletten'),repeat:'daily',done:true,doneAt:Date.parse('2027-01-23T08:00:00Z'),lastReset:'2027-01-23'},t_z:{...TASK('Steuer'),plan:'later',frist:true,due:'2027-01-26',ab:'2027-01-24'}}}));
    await p.click('[data-act=impcheck]');await p.click('[data-act=impdo]');await bald(()=>['t_x','t_y','t_z'].map(k=>{const t=S.db.get(k)||{};return [t.plan,t.slot,t.done]}),[['today','14:00',false],['today','',false],['today','',false]]);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('„Etwas Leichteres“ zeigt wirklich etwas Leichteres',async()=>{
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Bericht'),mins:60},t_b:{...TASK('Fenster auf'),mins:5}}),{p}=S;await S.los();await p.waitForSelector('.now');
    const jetzt=()=>p.locator('.now h2').innerText(),leichter=async()=>{await p.click('.now [data-act=stuck]');await p.click('[data-act=stuckpick][data-k=tired]');await p.click('[data-act=stuckgo][data-a=low]');await p.waitForTimeout(300);return [await jetzt(),await p.locator('.toast').last().innerText()]};
    assert.equal(await jetzt(),'Bericht');assert.deepEqual(await leichter(),['Fenster auf','Okay, dann etwas Leichteres. Auch Kleines zählt.']);
    // Kleiner geht es nicht: ehrlich sagen und nichts Größeres vorsetzen
    assert.deepEqual(await leichter(),['Fenster auf','Kleiner wird es heute nicht. Eine Pause ist auch okay.']);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Globus: „10 Minuten Pause“ ist eine Pause, „in Ruhe lesen“ braucht keine Aufgabe',async()=>{
    const G=fs.readFileSync(path.join(W,'globus/globus.js'),'utf8');assert.match(G,/'10 Minuten Pause','glfocus',\{m:10,art:'pause'\}/);assert.match(G,/'15 Minuten in Ruhe lesen','glfocus',\{m:15,art:'frei'\}/);
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')}),{p}=S;await S.los();await p.waitForSelector('.now');
    for(const [o,soll,eyebrow] of [[{m:10,art:'pause'},'Kurze Pause',/pause/i],[{m:15,art:'frei'},'Freier Fokus',/fokus/i],[{m:25},'Bericht',/fokus/i]]){
      await p.evaluate(o=>{const b=document.createElement('button');b.dataset.act='glfocus';Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()},o);
      assert.equal(await p.innerText('.f-title'),soll);assert.match(await p.innerText('.f-top .eyebrow'),eyebrow);await p.click('[data-act=fclose]')}
    assert.equal(S.db.get('profile').stats.focusMin,0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Sehr lange Wörter laufen nirgends aus dem Bild',async()=>{
    const L='Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichenverordnungsblatt',S=await seite(br,{profile:{...PROF,xp:500,rewards:[{id:'r1',name:L,cost:40}]},t_a:{...TASK(L),slot:'23:00',steps:[{t:L+'eins',d:false}]}}),{p}=S;await p.setViewportSize({width:320,height:640});await S.los();await p.waitForSelector('.now');
    const k=(a,o={})=>p.evaluate(([a,o])=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()},[a,o]);
    const passt=async wo=>{await p.waitForTimeout(250);assert.deepEqual(await p.evaluate(()=>{const s=document.querySelector('#layer .sheet');return [...(s&&s.scrollWidth>s.clientWidth+1?['Fenster']:[]),...[...(s||document.querySelector('#view')).querySelectorAll('span,b,p,h2,button')].filter(e=>e.getClientRects().length&&!e.closest('.sr')&&e.getBoundingClientRect().right>innerWidth+1).map(e=>e.className+' '+e.textContent.slice(0,20))]}),[],wo)};
    await k('toggle',{id:'t_a'});await passt('Heute');for(const a of ['stuck','cal','edit']){await k(a,{id:'t_a'});await passt(a);await k('close')}await k('tab',{id:'rewards'});await passt('Belohnungen');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Tastatur geht auf: Das Feld im Fokus-Timer bleibt zu sehen',async()=>{
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Bericht'),steps:[{t:'Drei Punkte tippen',d:false}]}},{viewport:{width:402,height:874}}),{p}=S;await S.los();await p.waitForSelector('.now');
    await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='focus';b.dataset.id='t_a';document.body.append(b);b.click();b.remove()});const feld=p.locator('#focus [name=p]');await feld.focus();
    // In der App wird das Fenster um die Tastatur niedriger
    await p.evaluate(()=>document.querySelector('#focus').scrollTo(0,0));await p.setViewportSize({width:402,height:440});await p.waitForTimeout(400);
    const frei=async()=>{const r=await feld.evaluate(e=>{const b=e.getBoundingClientRect();return [b.top,b.bottom,innerHeight]});assert(r[0]>=0&&r[1]<=r[2],'verdeckt: '+r)};await frei();
    // Die Tastatur meldet sich noch mal, und das Blatt steht inzwischen wieder oben
    await p.waitForTimeout(1500);await p.evaluate(()=>{document.querySelector('#focus').scrollTo(0,0);dispatchEvent(new Event('keyboardDidShow'))});await p.waitForTimeout(200);await frei();assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Sätze stimmen: Einzahl, „Warum jetzt?“, Schritt und Datum',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:39,rewards:[{id:'r1',name:'Kaffee',cost:40}]},t_a:{...TASK('Bericht'),prio:'high',mins:45,steps:[{t:'Datei öffnen',d:true},{t:'Titel tippen',d:false}]}}),{p}=S;await p.clock.setFixedTime(new Date('2026-12-28T09:00:00Z'));await S.los();await p.waitForSelector('.now');
    assert.match(await p.innerText('.now .step'),/Nächster Schritt: Titel tippen/);await p.click('[data-act=why]');
    const w=await p.innerText('.why');assert.match(w,/^Weil .*du sie als wichtig markiert hast/);assert.match(w,/du schon einen Schritt geschafft hast/);
    await p.click('#nav [data-id=rewards]');await p.waitForSelector('[data-act=addreward]');const b=await p.innerText('#view');assert.match(b,/39 Punkte frei/);assert.match(b,/noch 1 bis dahin/);assert.equal(await p.locator('[data-act=redeem]').count(),0);
    // „15.1.“ bringt seinen Punkt schon mit
    await S.neu('Reifen wechseln am 15.1.');await p.waitForTimeout(200);const m=await p.locator('.toast').last().innerText();assert.match(m,/15\.1\./);assert.doesNotMatch(m,/\.\./);
    await p.click('#nav [data-id=today]');await p.locator('.tl [data-act=done]').first().click();await p.waitForTimeout(900);const f=await p.innerText('.now');assert.match(f,/Du hast eine Sache geschafft/);assert.equal(await p.locator('.energy').count(),0);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Abends alles geschafft: eine Karte, „Tag abschließen“ steht gleich drin',async()=>{
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Bericht'),done:true,doneAt:+new Date('2026-12-28T15:00:00Z')}}),{p}=S;await p.clock.setFixedTime(new Date('2026-12-28T18:30:00Z'));await S.los();await p.waitForSelector('.now');
    assert.equal(await p.locator('[data-act=evening]').count(),1);assert.equal(await p.locator('.now [data-act=evening]').count(),1);await p.click('.now [data-act=evening]');await p.waitForSelector('#layer .sheet');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Helfer: Änderungen bleiben beim Wechsel in den Laden, Blase verdeckt „Los geht’s“ nicht',async()=>{
    const S=await seite(br,{profile:{...PROF,teile:{laden:true,zuhause:true},buddy:{on:true,met:true,tourDone:true,name:'Ben',who:'m',vibe:'cheeky',look:{art:1},gz:true,walk:'aus'}},t_a:TASK('Bericht')},{viewport:{width:393,height:740}}),{p}=S;await S.los();await p.waitForSelector('.now');
    const k=(a,o={})=>p.evaluate(([a,o])=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()},[a,o]);
    // Nur ansehen speichert nichts, ändern und weitertippen schon
    await k('hub',{t:'look'});await p.waitForSelector('#b-n');await k('hub',{t:'shop'});assert.equal(await p.locator('.toast').count(),0);
    await k('hub',{t:'look'});await p.fill('#b-n','Benno');await p.click('.hub [data-t=shop]');await p.waitForSelector('.shop');assert.match(await p.locator('.toast').last().innerText(),/Gespeichert/);assert.match(await p.innerText('.b-head h2'),/Benno/);await bald(()=>S.db.get('profile').buddy.name,'Benno');
    await p.click('.hub-x');assert.equal(await p.locator('#layer .sheet').count(),0);
    await p.evaluate(()=>{document.activeElement.blur();window.wuselHelfer.come()});await p.waitForSelector('.hf-bub',{timeout:12000});await p.waitForTimeout(300);
    const r=await p.evaluate(()=>{const b=document.querySelector('.now .btn.pri').getBoundingClientRect(),h=document.querySelector('.hf-bub').getBoundingClientRect();return {frei:!document.elementFromPoint(b.left+b.width/2,b.top+b.height/2).closest('.hf'),drin:h.left>=0&&h.right<=innerWidth&&h.bottom<=innerHeight}});assert.deepEqual(r,{frei:true,drin:true});
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Rechtstexte: ohne Netz ein klarer Satz statt Platzhalter, nichts Internes, kein Quer-Scrollen',async()=>{
    const c=await br.newContext({viewport:{width:320,height:640},isMobile:true}),p=await c.newPage(),url=s=>`http://localhost:${srv.address().port}/${s}.html`;let netz=false;
    await c.route(/supabase\.co/,r=>netz?r.fulfill({status:200,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'},json:[{key:'company',value:{name:'Testfirma',owner:'Eva Beispiel',street:'Weg 1',zip:'12345',city:'Ort',email:'a@example.org'}}]}):r.abort());
    for(const s of ['impressum','datenschutz','agb']){
      netz=false;await p.goto(url(s));await p.waitForSelector('[role=status]');let x=await p.innerText('main');assert.match(x,/laden gerade nicht/);assert.doesNotMatch(x,/Verwaltung unter|Vorlage/);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,s);
      netz=true;await p.goto(url(s));await p.waitForFunction(()=>/Testfirma/.test(document.querySelector('main').innerText));x=await p.innerText('main');assert.match(x,/Eva Beispiel/);assert.doesNotMatch(x,/laden gerade nicht|Vorlage|\[in der/)}
    await c.close()});
  await t('„Los geht’s“ startet sofort, die Dauer lässt sich im Timer ändern, ein Versehen kostet keine Erinnerung',async()=>{
    const S=await seite(br,{profile:PROF,t_a:{...TASK('Bericht'),mins:45,slot:'15:00'}}),{p}=S;await p.addInitScript(PUSH_AN);const T0=Date.parse('2026-12-28T09:00:00Z');S.jetzt=T0;await p.clock.install({time:T0});await S.los();await p.waitForSelector('.now');
    const vor=async ms=>{await p.clock.runFor(ms);await p.waitForTimeout(200)},zeit=()=>p.textContent('#ftime'),rem=()=>[...S.rem.values()].filter(x=>/^t_a_/.test(x.key)).length;await vor(3000);const n=rem();assert(n>0);
    await p.click('.now [data-act=focus]');await vor(5000);assert.equal(await zeit(),'44:55');await vor(2000);assert.equal(S.db.get('t_a').nm.at,0,'angefangen: Ruhe');
    await p.click('[data-act=fclose]');await vor(3000);assert.equal(S.db.get('t_a').nm,undefined);assert.equal(rem(),n,'Erinnerungen sind wieder da');assert.equal(S.db.get('profile').stats.focusMin,0);
    await p.click('.now [data-act=focus]');await vor(1000);await p.click('[data-act=fmehr]');await p.click('#focus [data-act=fdur][data-id="10"]');assert.equal(await zeit(),'10:00');assert.equal(await p.getAttribute('#focus [data-act=fdur][data-id="10"]','aria-pressed'),'true');
    await vor(120000);assert.match(await zeit(),/^08:0[01]$/,'die Anzeige tickt jede Sekunde und darf eine nachhängen');await p.click('[data-act=fclose]');await vor(2000);assert.equal(S.db.get('profile').stats.focusMin,2);assert.equal(S.db.get('t_a').nm.at,0,'zwei Minuten zählen als angefangen');
    // Nach der Pause geht es mit einem Tipp weiter
    await p.click('.now [data-act=focus]');await p.click('[data-act=fmehr]');await p.click('#focus [data-act=fdur][data-id="10"]');await vor(601000);await p.click('[data-act=fbreak]');await vor(1000);await p.click('[data-act=fwork]');await vor(2000);assert.equal(await zeit(),'24:58');
    await p.click('[data-act=fclose]');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Termin nur vorbereitet: die Erinnerung ans Losgehen bleibt',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28'},t_z:{...TASK('Zahnarzt'),slot:'15:00',weg:30}}),{p}=S;await p.addInitScript(PUSH_AN);const T0=Date.parse('2026-12-28T10:20:00Z');S.jetzt=T0;await p.clock.install({time:T0});await S.los();await p.waitForSelector('.now');
    const vor=async ms=>{await p.clock.runFor(ms);await p.waitForTimeout(200)},los=()=>[...S.rem.values()].filter(x=>/^t_z_/.test(x.key)&&/los: Zahnarzt/.test(x.title)).length;await vor(3000);assert.equal(los(),2);assert.equal(await p.locator('.now [data-act=nowweg]').count(),0);
    await p.click('.now [data-act=focus]');await vor(180000);assert.equal(los(),2);assert.equal(S.db.get('t_z').nm,undefined);await p.click('[data-act=fclose]');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('„Jetzt dran“: abhaken und „Heute nicht“ gehen direkt, beides mit „Rückgängig“',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:210,calm:true},t_a:TASK('Bericht')}),{p}=S,A=()=>S.db.get('t_a');await S.los();await p.waitForSelector('.now');
    assert.equal(await p.locator('.energy').count(),0,'eine Aufgabe: nichts auszusuchen');
    await p.click('.now [data-act=nowok]');await p.waitForTimeout(300);assert.equal(A().done,true);assert.match(await p.innerText('.now'),/Alles für heute erledigt/);
    await p.click('.undo');await p.waitForTimeout(300);assert.equal(A().done,false);assert.equal(S.db.get('profile').xp,210);assert.equal(await p.innerText('.now h2'),'Bericht');
    await p.click('.now [data-act=nowweg]');await p.waitForTimeout(300);assert.equal(A().plan,'later');await p.click('.undo');await p.waitForTimeout(300);assert.deepEqual([A().plan,A().due],['today',undefined]);
    await p.click('#nav .fab');await p.fill('#cap-t','Wäsche');await p.click('[data-act=capsave]');await p.waitForSelector('.energy');
    // Der ganze Tag: einmal fragen, ob es so bleiben soll
    await p.click('[data-act=showtl]');assert.match(await p.innerText('.toast'),/immer/);await p.click('.undo');await p.waitForTimeout(300);assert.equal(S.db.get('profile').calm,false);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Anderer Tag: ein Tipp auf den Wochentag, bei Fristen nicht nach der Frist',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht'),t_f:{...TASK('Steuer'),frist:true,due:'2026-12-31'}}),{p}=S,A=x=>S.db.get(x);await p.clock.setFixedTime(new Date('2026-12-28T09:00:00Z'));await S.los();await p.waitForSelector('.now');
    const tag=async id=>{if(!await p.locator(`[data-act=wann][data-id=${id}][data-v=tag]`).count())await p.click(`.open-btn[data-id=${id}]`);await p.click(`[data-act=wann][data-id=${id}][data-v=tag]`);await p.waitForSelector('.tg')};
    await tag('t_a');assert.equal(await p.locator('.tg button').count(),6);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/anderer-tag.png'});
    await p.click('.tg [data-v="2027-01-01"]');await p.waitForTimeout(300);assert.deepEqual([A('t_a').plan,A('t_a').due],['later','2027-01-01']);assert.match(await p.innerText('.toast'),/Am Freitag liegt es auf „Heute“/);
    await p.click('#nav [data-id=tasks]');assert.match(await p.innerText('[data-act=wann][data-id=t_a][aria-pressed=true]'),/^Fr/);
    await tag('t_a');await p.fill('#tg-d','2027-02-15');await p.click('#layer .row [data-act=wanntag]');await p.waitForTimeout(300);assert.equal(A('t_a').due,'2027-02-15');
    await p.click('[data-act=wann][data-id=t_a][data-v=later]');await p.waitForTimeout(300);assert.deepEqual([A('t_a').plan,A('t_a').due],['later',undefined]);
    await p.click('#nav [data-id=today]');await tag('t_f');assert.equal(await p.locator('.tg button').count(),2,'bis zur Frist');await p.fill('#tg-d','2027-01-05');await p.click('#layer .row [data-act=wanntag]');assert.match(await p.innerText('.toast'),/nach der Frist/);
    await p.click('.tg [data-v="2026-12-30"]');await p.waitForTimeout(300);assert.deepEqual([A('t_f').plan,A('t_f').due,A('t_f').ab,A('t_f').frist],['later','2026-12-31','2026-12-30',true]);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Löschen fragt nicht nach und lässt sich zurückholen, auch ohne Netz',async()=>{
    const V={...TASK('Bericht'),steps:[{t:'Titel tippen',d:false}],mins:25},S=await seite(br,{profile:PROF,t_a:V}),{p}=S,weg=async()=>{await p.click('.open-btn[data-id=t_a]');await p.click('[data-act=mehr][data-id=t_a]');await p.click('[data-act=rm][data-id=t_a]')};
    await S.los();await p.waitForSelector('.now');await weg();await p.waitForTimeout(400);assert.equal(S.db.has('t_a'),false);await p.click('.undo');await p.waitForTimeout(400);assert.deepEqual(S.db.get('t_a'),V);
    await S.netz(false);await p.click('[data-act=rm][data-id=t_a]');await p.click('.undo');await S.netz(true);assert.deepEqual(S.db.get('t_a'),V);assert.equal(await S.rest(),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Plus-Fenster: Steht der Tag im Text, fragt niemand mehr „Wohin“',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')}),{p}=S;await S.los();await p.waitForSelector('.now');await p.locator('[data-act=capture]:not([data-id])').last().click();const wo=()=>p.locator('#cap-wo').isVisible();
    assert.equal(await wo(),true);await p.fill('#cap-t','Zahnarzt morgen 15 Uhr');const h=await p.locator('.sheet').evaluate(e=>e.offsetHeight);assert.equal(await wo(),false);assert.equal(await p.locator('#cap-ok').isVisible(),true);
    await p.fill('#cap-t','Zahnarzt morgen 15 Uhr\nMüll');assert.equal(await wo(),true);assert(Math.abs(await p.locator('.sheet').evaluate(e=>e.offsetHeight)-h)<=4,'das Fenster springt nicht');
    await p.click('[data-act=pick3][data-k=plan][data-v=einkauf]');await p.fill('#cap-t','Kuchen morgen');assert.equal(await wo(),true);assert.deepEqual(S.fehler,[]);await S.c.close()});
  /* Mo 28.12.2026, Zahnarzt um 15:00 mit 30 Min. Weg: los um 14:30 */
  const um=z=>new Date('2026-12-28T'+z+':00+01:00'),MO={...PROF,lastOpen:'2026-12-28'},ZAHN={...TASK('Zahnarzt Kontrolle'),prio:'high',slot:'15:00',weg:30,mins:45,due:'2026-12-28'};
  await t('Termin später am Tag: Bis dahin kommt, was noch reinpasst, und die Zeit steht da',async()=>{
    const S=await seite(br,{profile:{...MO,calm:true},t_z:ZAHN,t_w:TASK('Wäsche aufhängen'),t_b:{...TASK('Bericht schreiben'),mins:45}}),{p}=S;await p.clock.setFixedTime(um('11:20'));await S.los();await p.waitForSelector('.now');
    assert.match(await p.innerText('.now'),/Jetzt dran\s+Bericht schreiben/i);assert.match(await p.innerText('.ter'),/Noch 3 Std\. 10 Min\., dann geht’s los\s+Zahnarzt Kontrolle um 15:00, los um 14:30\./);
    await p.click('.ter');await p.waitForSelector('.tl [data-act=focus][data-id=t_z]');
    // 14:05: noch 25 Min. Der lange Bericht passt nicht mehr, die Wäsche schon. Startet man ihn trotzdem, endet der Timer rechtzeitig.
    await p.clock.setFixedTime(um('14:05'));await p.reload();await p.waitForSelector('.now');assert.match(await p.innerText('.now h2'),/Wäsche/);assert.match(await p.innerText('.ter'),/Noch 25 Min\./);
    await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='focus';b.dataset.id='t_b';document.body.append(b);b.click();b.remove()});await p.waitForSelector('#focus');assert.match(await p.innerText('#focus'),/25:00/);
    // 14:20: jetzt ist der Termin dran
    await p.clock.setFixedTime(um('14:20'));await p.reload();await p.waitForSelector('.now');assert.match(await p.innerText('.now'),/Jetzt dran\s+Zahnarzt Kontrolle/i);assert.equal(await p.locator('.ter').count(),0);assert.deepEqual(S.fehler,[]);await S.c.close();
    // Nur der Termin ist übrig: vorbereiten statt „Jetzt dran“
    const T=await seite(br,{profile:MO,t_z:ZAHN});await T.p.clock.setFixedTime(um('11:20'));await T.los();await T.p.waitForSelector('.now');const x=await T.p.innerText('.now');assert.match(x,/Als Nächstes\s+Zahnarzt/i);assert.match(x,/Noch 3 Std\. 10 Min\. Zeit/);assert.match(x,/Vorbereiten/);assert.equal(await T.p.locator('.ter').count(),0);assert.deepEqual(T.fehler,[]);await T.c.close();
    // Wen die Zeile stresst, der schaltet sie aus
    const U=await seite(br,{profile:MO,t_z:ZAHN,t_w:TASK('Wäsche aufhängen')});await U.p.clock.setFixedTime(um('11:20'));await U.los();await U.p.waitForSelector('.ter');
    await U.p.click('.avatar[data-act=profile]');await U.p.click('.p-z[data-id=termine]');await U.p.click('#layer [data-k=termin][data-v=off]');await U.p.waitForTimeout(200);assert.equal(await U.p.locator('.ter').count(),0);await bald(()=>U.db.get('profile').termin,'off');assert.deepEqual(U.fehler,[]);await U.c.close()});
  await t('Notiz: Nummer, Adresse und Link zum Antippen, und sie bleibt privat',async()=>{
    const S=await seite(br,{profile:{...MO,partnerId:'22222222-2222-4222-8222-222222222222'},t_a:{...TASK('Krankenkasse anrufen'),slot:'16:00'}}),{p}=S;S.partner={uid:'22222222-2222-4222-8222-222222222222',data:{name:'Kim'}};
    await p.addInitScript(PUSH_AN);await p.clock.setFixedTime(um('11:20'));await S.los();await p.waitForSelector('.now');
    const k=(a,o={})=>p.evaluate(([a,o])=>{const b=document.createElement('button');b.dataset.act=a;Object.assign(b.dataset,o);document.body.append(b);b.click();b.remove()},[a,o]),links=()=>p.locator('.now .kon a').evaluateAll(l=>l.map(a=>a.getAttribute('href'))),
      notiz=async v=>{await k('edit',{id:'t_a'});await p.waitForSelector('#e-t');await p.evaluate(()=>{document.querySelector('.e-mehr').open=true});await p.fill('#e-n',v);await k('editsave',{id:'t_a'});await p.waitForTimeout(250)};
    await notiz('Frau Yılmaz <b>geheim4711</b>\n0800 / 123 45-67, Hauptstr. 12a, 10115 Berlin\nwww.kasse.example.org/post');
    assert.equal(await p.locator('.now .nz b').count(),0);assert.match(await p.innerText('.now .nz'),/geheim4711/);
    assert.deepEqual(await links(),['tel:08001234567','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Hauptstr. 12a, 10115 Berlin'),'https://www.kasse.example.org/post']);
    // Keine Nummern: IBAN, Datum, Uhrzeit, Aktenzeichen, Betrag
    await notiz('IBAN DE12 5001 0517 0648 4898 90, am 03.01.2027 um 14:30, Az. 4711/26, 1200 Euro, Zimmer 012');assert.deepEqual(await links(),[]);
    await notiz('+49 (0)30 1234567 oder 116117, hallo@example.org');assert.deepEqual(await links(),['tel:+49301234567','tel:116117','mailto:hallo@example.org']);assert.match(await p.innerText('.now .kon'),/\+49 30 1234567 anrufen/);
    await bald(()=>/116117/.test(S.db.get('t_a').notiz),true);await notiz('geheim4711');await bald(()=>S.db.get('t_a').notiz,'geheim4711');await bald(()=>[...S.rem.keys()].some(x=>x.startsWith('t_a')),true);
    assert(S.pub);assert.doesNotMatch(JSON.stringify([S.pub,[...S.rem.values()]]),/geheim4711/);
    await notiz('');await bald(()=>'notiz' in S.db.get('t_a'),false);await notiz('Ich will nicht mehr leben');assert.match(await p.innerText('#layer .sheet'),/0800 ?111 ?0 ?111/);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Ungeplant geschafft: zählt abends auch ohne Liste, Krisensätze führen zur Hilfe',async()=>{
    const S=await seite(br,{profile:{...MO,xp:820},t_a:TASK('Bericht')}),{p}=S;await p.clock.setFixedTime(um('11:20'));await S.los();await p.waitForSelector('.now');assert.equal(await p.locator('[data-act=extra]').count(),0);
    await p.clock.setFixedTime(um('19:30'));await p.reload();await p.click('[data-act=extra]');await p.fill('#ex-t','Mama beim Umzug geholfen');await p.press('#ex-t','Enter');await p.waitForTimeout(200);assert.match(await p.innerText('#ex-l'),/Mama beim Umzug geholfen/);assert.equal(await p.inputValue('#ex-t'),'');
    // „Fertig“ nimmt mit, was noch im Feld steht
    await p.fill('#ex-t','Altglas weggebracht');await p.click('[data-act=exzu]');await bald(()=>[...S.db.values()].filter(x=>x.extra&&x.done&&x.doneAt).map(x=>x.title).sort(),['Altglas weggebracht','Mama beim Umzug geholfen']);
    await p.click('[data-act=evening]');assert.equal(await p.innerText('#ev-n'),'2');const vor=+await p.innerText('#ev-p');await p.fill('#ex-t','Rechnung bezahlt');await p.press('#ex-t','Enter');await p.waitForTimeout(200);assert.equal(await p.innerText('#ev-n'),'3');assert(+await p.innerText('#ev-p')>vor);
    await p.fill('#ex-t','Ich will nicht mehr leben');await p.click('[data-act=evclose]');await p.waitForTimeout(300);assert.match(await p.innerText('#layer .sheet'),/0800 ?111 ?0 ?111/);assert(!S.titel().includes('Ich will nicht mehr leben'));assert.deepEqual(S.fehler,[]);await S.c.close();
    // Die Abendnotiz geht dabei nicht verloren
    const T=await seite(br,{profile:{...MO,drive:'sinn'},t_a:{...TASK('Bericht'),done:true,doneAt:+um('15:00')}}),q=T.p;await q.clock.setFixedTime(um('19:30'));await T.los();await q.click('[data-act=evening]');await q.fill('#ev-note','Zahnbürste einpacken');await q.fill('#ex-t','Ich will nicht mehr leben');await q.click('[data-act=evclose]');await q.waitForTimeout(300);
    assert.match(await q.innerText('#layer .sheet'),/0800 ?111 ?0 ?111/);await bald(()=>[...T.db.values()].filter(x=>x.note).map(x=>x.note),['Zahnbürste einpacken']);assert.deepEqual(T.fehler,[]);await T.c.close()});
  await t('Echte Dauer: Routinen merken sie sich, der Morgen rechnet damit, Vorschlag lässt sich übernehmen',async()=>{
    const c=+um('08:00')-3*864e5,alt=(n,m,s)=>({...TASK(n),mins:m,spent:s,done:true,doneAt:+um('10:00')-2*864e5,created:c});
    const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-27'},d1:alt('Steuer',15,30),d2:alt('Wäsche',15,30),d3:alt('Küche putzen',25,50),d4:alt('Küche putzen',25,45),t_a:{...TASK('Küche putzen'),mins:25,created:c},t_b:{...TASK('Bericht'),mins:60,created:c},t_c:{...TASK('Blumen'),mins:5,prio:'low',created:c},t_d:{...TASK('Altglas'),mins:5,prio:'low',created:c+1},
      t_r:{...TASK('Aufräumen'),repeat:'daily',lastReset:'2026-12-27',done:true,doneAt:+um('19:12')-864e5,spent:27,echt:[24],created:c}}),{p}=S;await p.clock.setFixedTime(um('08:20'));await S.los();await p.waitForSelector('#carry-z');
    assert.equal(await p.innerText('#carry-z'),'Der Tag braucht damit etwa 1 Std. 45 Min., bei deinem Tempo eher 3 Std. 30 Min.');
    await p.locator('#layer .s-row').first().click();await p.waitForTimeout(150);assert.doesNotMatch(await p.innerText('#carry-z'),/1 Std\. 45/);
    await bald(()=>{const r=S.db.get('t_r');return [r.done,r.echt,'spent' in r,r.zuletzt]},[false,[24,27],false,+um('19:12')-864e5]);await p.keyboard.press('Escape');await p.waitForTimeout(300);
    const auf=async id=>{await p.evaluate(id=>{const b=document.createElement('button');b.dataset.act='toggle';b.dataset.id=id;document.body.append(b);b.click();b.remove()},id);await p.waitForTimeout(200)};
    await p.click('[data-act=tlall]');await auf('t_r');assert.match(await p.innerText('#view'),/Zuletzt abgehakt gestern um 19:12/);const d=p.locator('[data-act=dauer][data-id=t_r]');assert.match(await d.innerText(),/Dauert bei dir eher 25 Min\. Übernehmen\?/);await d.click();await bald(()=>S.db.get('t_r').mins,25);await p.waitForTimeout(200);assert.equal(await d.count(),0);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Letzter Schritt hakt die Aufgabe mit ab, auch im Timer und bei der Einkaufsliste, bei nur einem Schritt nicht',async()=>{
    const st=(...x)=>x.map(([t,d])=>({t,d:!!d})),S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28'},t_a:{...TASK('Bad'),prio:'high',steps:st(['Klo',1],['Spiegel'])},t_b:{...TASK('Küche'),steps:st(['Teller'])},t_c:{...TASK('Einkaufen'),einkauf:true,steps:st(['Milch',1],['Brot'])},t_d:{...TASK('Flur'),prio:'high',steps:st(['Schuhe',1],['Saugen'])}}),{p}=S,d=id=>S.db.get(id).done;
    await p.clock.setFixedTime(um('10:00'));await S.los();await p.waitForSelector('.now');
    const schritt=async(id,i)=>{await p.locator(`.open-btn[data-id=${id}]`).click();await p.locator(`[data-act=step][data-id=${id}][data-i="${i}"]`).click()};
    await schritt('t_a',1);await bald(()=>d('t_a'),true);assert.match(await p.innerText('.toast'),/Alle Schritte fertig/);const xp=S.db.get('profile').xp;assert(xp>3);
    await p.click('.toast .undo');await bald(()=>[d('t_a'),S.db.get('t_a').steps[1].d,S.db.get('profile').xp],[false,true,3]);
    await schritt('t_b',0);await p.waitForTimeout(500);assert.equal(d('t_b'),false);
    await schritt('t_c',1);await bald(()=>d('t_c'),true);assert.match(await p.innerText('.toast'),/Liste fertig/);
    await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='focus';b.dataset.id='t_d';document.body.append(b);b.click();b.remove()});await p.click('#focus [data-act=fstep]');await bald(()=>d('t_d'),true);
    assert.equal(await p.locator('#focus.on').count(),0);assert.equal(S.db.get('profile').stats.done,2);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Dauer und Wichtigkeit im Text, Bekanntes kommt mit Dauer, Schritten und Wegzeit',async()=>{
    const alt=+um('10:00')-9*864e5,S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28'},t_a:{...TASK('Bad putzen'),mins:45,done:true,doneAt:alt,created:alt,steps:[{t:'Klo',d:true},{t:'Nur zwei Minuten: Spiegel',d:true}]},t_z:{...TASK('Zahnarzt'),mins:25,weg:30,done:true,doneAt:alt,created:alt}}),{p}=S;
    const v=x=>{const t=[...S.db.values()].find(t=>t.title===x&&!t.done);return t&&[t.mins,t.prio,t.plan,(t.steps||[]).map(s=>s.t+(s.d?'!':'')).join(),t.weg||0]};
    await p.clock.setFixedTime(um('10:00'));await S.los();await p.waitForSelector('#nav');
    await p.locator('#nav [data-act=capture]').click();
    for(const [x,soll] of Object.entries({'Bericht schreiben 45 min, wichtig':'Bericht schreiben → 45 Min., wichtig','Steuer bis 31.1., 45 Min.':'Steuer → bis Sonntag, 31.1., 45 Min.','Lesen morgen 10 Uhr 30 Minuten':'Lesen → morgen um 10:00, 30 Min.','Wichtig: Miete':'Miete → wichtig','Lernen 1 Std':'Lernen → 60 Min.','Lesen eine halbe Stunde':'Lesen → 30 Min.','Putzen 1 h':'Putzen → 60 Min.','Arzt anrufen: dringend':'Arzt anrufen → wichtig','Dringend: Miete':'Miete → wichtig','Zahnarzt morgen 15 Uhr 20 min Fahrt':'Zahnarzt → morgen um 15:00, los um 14:40'})){await p.fill('#cap-t',x);assert.equal((await p.textContent('#cap-when')).replace('Erkannt: ',''),soll,x)}
    for(const x of ['Eier 10 min kochen','Aufstehen alle 30 min','Schreiben, was wichtig ist','Das ist wichtig','Das finde ich wichtig','Handy max 30 min','Trinken alle halbe Stunde','Film 2 Std','45 min','wichtig','Pause vor 30 min']){await p.fill('#cap-t',x);assert.match(await p.textContent('#cap-when'),/^Tipp/,x)}
    await p.fill('#cap-t','');await p.locator('#layer [data-act=close]').click();
    await S.neu('Bericht schreiben 45 min, wichtig');await bald(()=>v('Bericht schreiben'),[45,'high','today','',0]);
    await S.neu('bad putzen');await bald(()=>v('bad putzen'),[45,'mid','today','Klo,Spiegel',0]);assert.match(await p.innerText('.toast'),/vom letzten Mal/);
    await S.neu('Zahnarzt morgen 15 Uhr');await bald(()=>v('Zahnarzt'),[25,'mid','later','',30]);assert.match(await p.innerText('.toast'),/los um 14:30|vom letzten Mal/);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Regelmäßig gemacht: ein Angebot, einmal, und die Routine startet beim nächsten Mal',async()=>{
    const vor=(n,x,o)=>({...TASK(x),done:true,doneAt:+um('10:00')-n*864e5,created:+um('09:00')-n*864e5,...o}),db={profile:{...PROF,lastOpen:'2026-12-28',play:'quiet'},t_1:vor(14,'Bad putzen',{mins:25,steps:[{t:'Klo',d:true}]}),t_2:vor(7,'Bad putzen',{mins:25,steps:[{t:'Klo',d:true}]}),t_3:TASK('Bad putzen'),t_4:vor(9,'Post'),t_5:vor(3,'Post'),t_6:TASK('Post')};
    for(const ja of [true,false]){const S=await seite(br,db),{p}=S;await p.clock.setFixedTime(um('10:00'));await S.los();await p.waitForSelector('.now');
      const ab=id=>p.locator(`.tl [data-act=done][data-id=${id}]`).click();
      await ab('t_6');await p.waitForTimeout(400);assert.equal(await p.locator('[data-act=oftja]').count(),0);
      await ab('t_3');await p.waitForSelector('[data-act=oftja]');assert.match(await p.innerText('section[aria-label="Routine vorschlagen"]'),/Bad putzen[\s\S]*jeden Montag/);
      await p.click(ja?'[data-act=oftja]':'[data-act=oftnein]');await p.waitForTimeout(400);assert.equal(await p.locator('[data-act=oftja]').count(),0);
      const R=()=>[...S.db.values()].filter(t=>t.repeat).map(t=>[t.title,t.repeat,t.repDay,t.mins,t.plan,t.steps]);
      await bald(R,ja?[['Bad putzen','weekly',1,25,'later',[{t:'Klo',d:false}]]]:[]);
      if(ja){assert.match(await p.innerText('.toast'),/das nächste Mal: Mo\., 4\.1\./);await p.click('.toast .undo');await bald(R,[]);assert.equal(await p.locator('[data-act=oftja]').count(),0)}
      assert.deepEqual(S.fehler,[]);await S.c.close()}});
  await t('Morgens: Fenster erst ab vier Sachen, der Akku steht mit drin und passt die Auswahl an',async()=>{
    const c=+um('08:00')-864e5,R=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['t_r'+i,{...TASK('Rest '+i),created:c+i}]));
    let S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-27'},...R(3)});await S.p.clock.setFixedTime(um('08:20'));await S.los();await S.p.waitForSelector('.now');await S.p.waitForTimeout(900);assert.equal(await S.p.locator('#layer .sheet').count(),0);assert.equal([...S.db.values()].filter(t=>t.plan==='today').length,3);await S.c.close();
    S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-27'},...R(6),t_f:{...TASK('Frist'),due:'2026-12-29',frist:true,created:c}});const {p}=S,an=()=>p.locator('#layer .s-row.on').count();await p.clock.setFixedTime(um('08:20'));await S.los();await p.waitForSelector('[data-act=carryok]');
    assert.equal(await an(),3);await p.click('[data-act=cakku][data-id="4"]');assert.equal(await an(),5);await p.click('[data-act=cakku][data-id="1"]');assert.equal(await an(),1);assert.match(await p.innerText('#layer .s-row.on'),/Frist/);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/morgen.png'});
    await p.locator('#layer .s-row').last().click();assert.equal(await an(),2);await p.click('[data-act=cakku][data-id="2"]');assert.equal(await an(),2);assert.equal(await p.innerText('#carry-n').then(x=>x.toLowerCase()),'2 für heute');
    await p.click('[data-act=carryok]');await bald(()=>[S.db.get('profile').energy.lvl,[...S.db.values()].filter(t=>t.plan==='today').length],[2,2]);assert.match(await p.innerText('.e-mini'),/Wenig/);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Zeit um: „Rest morgen“ beendet den Timer und verschiebt in einem Tipp',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28'},t_a:{...TASK('Bericht'),mins:15}}),{p}=S;await p.clock.install({time:um('10:00')});await S.los();await p.waitForSelector('.now');
    await p.click('.now [data-act=focus]');await p.clock.runFor(1000);await p.clock.fastForward(16*6e4);await p.waitForSelector('[data-act=fmorgen]');if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/zeitum.png'});
    await p.click('[data-act=fmorgen]');await p.clock.runFor(1500);await bald(()=>{const t=S.db.get('t_a');return [t.plan,t.due,t.spent]},['later','2026-12-29',15]);assert.equal(await p.locator('#focus.on').count(),0);assert.match(await p.innerText('.toast'),/Morgen/);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Mehrmals am Tag: eine Routine je Uhrzeit, und am Haken steht, wann',async()=>{
    const S=await seite(br,{profile:MO}),{p}=S;await p.clock.setFixedTime(um('07:20'));await S.los();await p.waitForSelector('#nav');const da=n=>[...S.db.values()].filter(x=>x.title===n).map(x=>[x.slot,x.repeat]).sort();
    await S.neu('Ibuprofen täglich um 8 und 14 Uhr');assert.match(await p.locator('.toast').last().innerText(),/jeden Tag um 08:00 und 14:00/);await bald(()=>da('Ibuprofen'),[['08:00','daily'],['14:00','daily']]);
    await S.neu('Augentropfen jeden Tag morgens um 8, 13:30 und abends um 9');await bald(()=>da('Augentropfen'),[['08:00','daily'],['13:30','daily'],['21:00','daily']]);
    // Zahlen, die keine Uhrzeiten sind, bleiben im Titel
    await S.neu('Täglich 2 und 3 Äpfel essen');await bald(()=>[...S.db.values()].filter(x=>/Äpfel/.test(x.title)).map(x=>[x.title,x.slot]),[['2 und 3 Äpfel essen','']]);
    await p.clock.setFixedTime(um('08:12'));const id=[...S.db].find(([,x])=>x.title==='Ibuprofen'&&x.slot==='08:00')[0];await p.evaluate(id=>{const b=document.createElement('button');b.dataset.act='done';b.dataset.id=id;document.body.append(b);b.click();b.remove()},id);await p.waitForTimeout(900);
    await p.click('#nav [data-id=tasks]');await p.locator('[data-act=filter][data-id=done],[data-act=filter][data-v=done]').first().click();await p.waitForTimeout(200);assert.match(await p.innerText('#view'),/Ibuprofen\s+Abgehakt heute um 08:12/);assert.equal(await p.locator('[data-act=extra]').count(),1);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Geführte Routine: jeder Schritt mit eigener Zeit, überspringen, zurück, Ende',async()=>{
    const R={...TASK('Morgens'),mins:25,repeat:'daily',lastReset:'2026-12-28',steps:[{t:'Wasser trinken',d:false,m:1},{t:'Duschen',d:false,m:10,z:[300]},{t:'Anziehen',d:false}]};
    const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28'},t_r:R,t_b:{...TASK('Bericht'),prio:'low',steps:[{t:'Öffnen',d:false},{t:'Tippen',d:false}]}}),{p}=S;await p.addInitScript(PUSH_AN);
    await p.addInitScript(()=>{window.gesagt=[];SpeechSynthesis.prototype.speak=function(u){window.gesagt.push(u.text)}});
    const T0=Date.parse('2026-12-28T07:00:00Z');S.jetzt=T0;await p.clock.install({time:T0});await S.los();await p.waitForSelector('.now');
    const vor=async ms=>{await p.clock.runFor(ms);await p.waitForTimeout(150)},foto=async n=>{if(process.env.FOTO)await p.screenshot({path:`${process.env.FOTO}/${n}.png`})},f=()=>p.innerText('#focus'),zeit=()=>p.textContent('#ftime'),titel=()=>p.innerText('.f-title'),r=()=>S.db.get('t_r'),passt=()=>p.evaluate(()=>{const f=document.querySelector('#focus');return f.scrollHeight-f.clientHeight});
    assert.match(await p.innerText('.now'),/Erster Schritt: Wasser trinken · 1 Min\./);await p.click('.now [data-act=focus]');await vor(1000);
    assert.equal(await titel(),'Wasser trinken');assert.equal(await zeit(),'00:59');assert.match(await f(),/Schritt 1 von 3/i);assert.match(await f(),/Danach: Duschen · 10 Min\./);assert(await passt()<=0,'passt ohne Scrollen');await p.setViewportSize({width:360,height:640});await p.waitForTimeout(100);assert(await foto('g0')||await passt()<=0,'passt auch auf kleine Handys: '+await passt());await p.setViewportSize({width:393,height:852});await foto('g1');
    // Ansage nur auf Wunsch
    assert.deepEqual(await p.evaluate(()=>gesagt),[]);await p.click('[data-act=fmehr]');await p.click('[data-act=gansage]');assert.deepEqual(await p.evaluate(()=>gesagt),['Wasser trinken. Eine Minute.']);await foto('g2');await p.click('[data-act=fmehr]');
    // Zeit um: nichts passiert von selbst, die Meldung nennt den Schritt
    assert.equal([...S.rem.values()].filter(x=>x.title==='Zeit um: Wasser trinken').length,1);await vor(61000);assert.match(await f(),/Zeit um/);assert.equal(r().steps[0].d,false);assert.match((await p.evaluate(()=>gesagt)).pop(),/^Zeit um\. Wenn du so weit bist: Duschen\.$/);await foto('g3');
    await p.click('[data-act=fplus]');await vor(1000);assert.equal(await zeit(),'01:59');await vor(29000);
    await p.click('[data-act=gfertig]');await p.click('[data-act=gfertig]');await vor(1500);assert.equal(await titel(),'Duschen','Doppeltipp nimmt nur einen Schritt');assert.equal(r().steps[0].d,true);assert(Math.abs(r().steps[0].z[0]-90)<=4,'gemessen: '+r().steps[0].z);
    // Neu laden mittendrin
    await vor(60000);await p.reload();await p.waitForSelector('#focus.on');assert.equal(await titel(),'Duschen');await vor(1000);assert.match(await zeit(),/^08:5\d$/);
    // Partner sieht das Ende der ganzen Routine: Rest vom Duschen und 14 Minuten Anziehen
    await vor(3000);{const rest=(S.pub.focusUntil-await p.evaluate(()=>Date.now()))/6e4;assert(rest>21&&rest<23,'Partner: '+rest);assert.doesNotMatch(JSON.stringify(S.pub),/Duschen|Morgens/)}
    await p.click('[data-act=gueber]');await vor(1000);assert.equal(await titel(),'Anziehen');assert.equal(await zeit(),'13:59');await p.click('[data-act=fmehr]');await p.click('[data-act=gzur]');await vor(1000);assert.equal(await titel(),'Duschen');
    await p.click('[data-act=gueber]');await vor(1000);await vor(60000);await p.click('[data-act=gfertig]');await vor(1000);assert.match(await f(),/Ein Schritt ist noch offen\. Das darf so bleiben\./);await foto('g4');
    await p.click('[data-act=gnoch]');await vor(300000);assert.equal(await titel(),'Duschen');await p.click('[data-act=gfertig]');await vor(1500);assert.equal(await p.locator('#focus.on').count(),0);await vor(1500);assert.equal(r().done,true);assert(r().spent>=8,'gemessen '+r().spent);assert.equal(r().steps[1].z.length,2);
    // Aufgaben ohne Zeiten behalten den einen Timer, auf Wunsch geht es auch dort Schritt für Schritt
    {const l=await p.$('.lvlup');if(l)await l.click()}await p.click('.now [data-act=focus]');await vor(1000);assert.equal(await titel(),'Bericht');await p.click('[data-act=fmehr]');await p.click('[data-act=gan]');await vor(1000);assert.equal(await titel(),'Öffnen');assert.equal(S.db.get('t_b').fuehr,true);
    await p.click('[data-act=fmehr]');await p.click('[data-act=gaus]');await vor(1000);assert.equal(await titel(),'Bericht');assert.equal(await zeit(),'14:59');await p.click('[data-act=fclose]');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Geführte Routine: Zeit je Schritt mittendrin ändern, der laufende Timer geht mit',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28'},t_r:{...TASK('Morgens'),mins:15,repeat:'daily',lastReset:'2026-12-28',steps:[{t:'Duschen',d:false,m:10},{t:'Anziehen',d:false,m:5}]}}),{p}=S;await p.clock.install({time:um('08:00')});await S.los();await p.click('.now [data-act=focus]');
    const vor=async ms=>{await p.clock.runFor(ms);await p.waitForTimeout(150)},zeit=()=>p.textContent('#ftime'),auf=async()=>{if(!await p.locator('#focus [data-act=zeiten]').count())await p.click('[data-act=fmehr]');await p.click('#focus [data-act=zeiten]')},zu=async()=>{await p.click('[data-act=zsave]');await p.waitForTimeout(150)};
    await vor(60000);await auf();await p.click('[data-act=zdiff][data-i="0"][data-v="1"]');await zu();assert.equal(await zeit(),'11:00');assert.equal(S.db.get('t_r').steps[0].m,12);
    // Kürzer als schon gelaufen: noch eine Minute, kein sofortiges Klingeln
    await vor(9*60000);await auf();for(let i=0;i<3;i++)await p.click('[data-act=zdiff][data-i="0"][data-v="-1"]');await zu();assert.equal(await zeit(),'01:00');
    await auf();await p.click('#layer [data-k=fuehr][data-v="0"]');await zu();assert.equal(await p.innerText('.f-title'),'Morgens');assert.equal(S.db.get('t_r').fuehr,false);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Zeit je Schritt: beim Anlegen, im Blatt, eigenes Tempo, bleibt über Nacht',async()=>{
    const S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-27'},t_r:{...TASK('Abends'),mins:15,repeat:'daily',lastReset:'2026-12-27',done:true,doneAt:+um('19:12')-864e5,steps:[{t:'Tasche packen',d:true,m:5,z:[540,600]},{t:'Handy laden',d:true,m:2}]}}),{p}=S;await p.clock.setFixedTime(um('08:20'));await S.los();
    await bald(()=>S.db.get('t_r').steps,[{t:'Tasche packen',d:false,m:5,z:[540,600]},{t:'Handy laden',d:false,m:2}]);await p.waitForTimeout(400);if(await p.$('#layer .sheet'))await p.keyboard.press('Escape');await p.waitForTimeout(300);
    await p.click('.tl .open-btn[data-id=t_r]');await p.waitForTimeout(200);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/z1.png'});await p.click('[data-act=tempo]');await bald(()=>[S.db.get('t_r').steps.map(s=>s.m),S.db.get('t_r').mins],[[10,2],15]);await p.waitForTimeout(200);assert.equal(await p.locator('[data-act=tempo]').count(),0);
    await p.click('.s-min >> nth=1');await p.click('[data-act=zdiff][data-i="1"][data-v="1"]');assert.equal(await p.innerText('#z-1'),'3 Min.');assert.equal(await p.innerText('#z-sum'),'Zusammen 13 Min.');if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/z2.png'});await p.click('[data-act=zsave]');await bald(()=>S.db.get('t_r').steps.map(s=>s.m),[10,3]);
    await p.fill('#ns-t_r','Zähne putzen, 3 Minuten');await p.keyboard.press('Enter');await bald(()=>S.db.get('t_r').steps[2],{t:'Zähne putzen',d:false,m:3});
    await p.click('#nav [data-id=tasks]');await p.click('[data-act=routine]');await p.fill('#rt-t','Sport');await p.fill('#rt-s','Aufwärmen 5 Min.\n\nLaufen (20 min)\nNach 10 Minuten\nDehnen');if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/z3.png'});await p.click('[data-act=rtsave]');
    await bald(()=>[...S.db.values()].find(x=>x.title==='Sport')?.steps,[{t:'Aufwärmen',d:false,m:5},{t:'Laufen',d:false,m:20},{t:'Nach 10 Minuten',d:false},{t:'Dehnen',d:false}]);
    await p.click('[data-act=routine]');await p.click('[data-act=tpl][data-id="0"]');await bald(()=>(x=>[x?.mins,x?.steps.map(s=>s.m)])([...S.db.values()].find(x=>x.title==='Morgenroutine')),[25,[1,12,2,10]]);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Verlauf: Akku und Stimmung pro Tag, abschaltbar, löschbar, nichts davon beim Partner',async()=>{
    const D=(k,o)=>['d_2026-12-'+k,{kind:'day',xp:0,done:0,focus:0,...o}],S=await seite(br,{profile:{...PROF,lastOpen:'2026-12-28',energy:{day:'2026-12-27',lvl:3}},t_a:TASK('Bericht'),t_b:TASK('Wäsche'),
      ...Object.fromEntries([D('02',{akku:4}),D('16',{akku:2,stimm:2}),D('18',{akku:3,stimm:3}),D('20',{stimm:4}),D('22',{akku:1,stimm:1}),D('24',{akku:3,stimm:3}),D('26',{akku:3,done:2,xp:30,note:'Bleibt'})])}),{p}=S,T=()=>S.db.get('d_2026-12-28')||{},foto=n=>process.env.FOTO&&p.screenshot({path:process.env.FOTO+'/'+n+'.png'}),w=()=>p.waitForTimeout(400);
    await p.clock.setFixedTime(new Date('2026-12-28T18:30:00Z'));await S.los();await p.waitForSelector('.energy');
    await p.click('[data-act=energy][data-id="2"]');await w();assert.equal(T().akku,2);assert.match(await p.innerText('.toast'),/nur für dich/);await foto('verlauf-heute');
    await p.click('.e-mini [data-act=verlauf]');assert.equal(await p.locator('.vl-d').count(),14);assert.equal(await p.locator('.vl-a.da').count(),7,'auch der Akku, den eine ältere App nur im Profil hat');assert.match(await p.innerText('.vl-t'),/dein Akku „Okay“ und deine Stimmung „Gut“/);
    assert(await p.evaluate(()=>{const s=document.querySelector('#layer .sheet');return s.scrollWidth<=s.clientWidth}));
    await p.click('[data-act=stimm][data-id="1"]');await w();assert.equal(T().stimm,1);assert.match(await p.innerText('#stimm-t'),/112/);await foto('verlauf');
    await p.click('[data-act=stimm][data-id="1"]');await w();assert.equal('stimm' in T(),false,'noch mal tippen nimmt es zurück');await p.click('[data-act=stimm][data-id="3"]');await w();
    await p.click('[data-id="2026-12-26"]');assert.match(await p.innerText('.vl-t'),/Akku: Okay · 2 Dinge geschafft/);
    await p.click('[data-act=vlz][data-id="1"]');assert.equal(await p.locator('.vl-a.da').count(),1);assert.equal(await p.locator('[data-act=vlz][data-id="1"]').isDisabled(),true);await p.click('[data-act=vlz][data-id="-1"]');
    await p.click('[data-k=verlauf][data-v=off]');await w();assert.equal(S.db.get('profile').verlauf,'off');assert.equal(await p.locator('[data-act=stimm]').count(),0);await p.click('#layer [data-act=close]');
    await p.click('[data-act=eedit]');await p.click('[data-act=energy][data-id="4"]');await w();assert.equal(T().akku,2,'aus: nichts Neues im Verlauf');assert.equal(S.db.get('profile').energy.lvl,4,'der Akku von heute geht weiter');
    await p.click('.e-mini [data-act=verlauf]');await p.click('[data-k=verlauf][data-v=""]');await p.click('[data-act=vlweg]');await w();
    const reste=()=>[...S.db.values()].filter(x=>'akku' in x||'stimm' in x).length;assert.equal(reste(),0);assert.equal(S.db.get('profile').energy,null);assert.deepEqual(S.db.get('d_2026-12-26'),{kind:'day',xp:30,done:2,focus:0,note:'Bleibt'});
    await p.click('.undo');await w();assert.equal(reste(),9);assert.equal(T().stimm,3);
    // Sicherung nimmt beides mit, der Partner bekommt nichts
    await p.click('[data-act=profile]');await p.click('[data-act=profile][data-id=konto]');await p.click('[data-act=imp]');await p.fill('#imp-t',JSON.stringify({app:'fokus',v:1,items:{'d_2026-11-01':{kind:'day',akku:4,stimm:2},'d_2026-11-02':{kind:'day',akku:9,stimm:'<b>'}}}));
    await p.click('[data-act=impcheck]');await p.click('[data-act=impdo]');await w();assert.deepEqual(S.db.get('d_2026-11-01'),{kind:'day',xp:0,done:0,focus:0,akku:4,stimm:2});assert.deepEqual(S.db.get('d_2026-11-02'),{kind:'day',xp:0,done:0,focus:0});
    await p.waitForTimeout(900);assert(S.pub);assert.doesNotMatch(JSON.stringify(S.pub),/akku|stimm|energy|verlauf/);
    // Am Abend: freiwillig, ohne Nachfrage
    await p.click('.now [data-act=nowok]');await p.click('[data-act=evening]');await p.click('#layer [data-act=stimm][data-id="4"]');await foto('verlauf-abend');await p.click('[data-act=evclose]');await w();assert.equal(T().stimm,4);assert.equal(T().wrapped,true);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await br.close();srv.close();console.log(n+' Tests ok')
})().catch(e=>{console.error(e);process.exit(1)});
