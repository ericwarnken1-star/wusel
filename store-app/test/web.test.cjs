/* Webseite mit nachgestelltem Server: Offline-Änderungen und Datumserkennung. node test/web.test.cjs */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const W=path.join(__dirname,'../../wusel-app');
const MIME={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(W,decodeURIComponent(q.url.split('?')[0].replace(/\/$/,'/index.html'))),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[q.url.split('?')[0].split('.').pop()]||(q.url.startsWith('/?')||q.url==='/'?'text/html':'application/octet-stream')});r.end(d)}));
const UID='11111111-1111-4111-8111-111111111111',b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const JWT=b({alg:'HS256',typ:'JWT'})+'.'+b({sub:UID,exp:4102444800,role:'authenticated'})+'.x',USER={id:UID,email:'test@example.org',aud:'authenticated',role:'authenticated'};
const ACC={ok:true,ki:false,abo:false,status:'active',plan:'gratis',plan_name:'Kostenlos',admin:false,valid_until:null,live:false};
const PROF={kind:'profile',name:'Test',xp:0,spent:0,goal:100,stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},rewards:[],lastOpen:'2099-01-01',einst:1,teile:{}};
const TASK=t=>({kind:'task',title:t,steps:[],prio:'mid',mins:15,slot:'',plan:'today',done:false,created:1});
async function seite(br,items,opt={}){
  const S={off:false,rem:new Map(),db:new Map(Object.entries(items))},c=await br.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block',...opt}),p=await c.newPage();
  p.setDefaultTimeout(8000);S.p=p;S.c=c;S.fehler=[];p.on('pageerror',e=>S.fehler.push(e.message));
  await c.route(/supabase\.co/,async r=>{const q=r.request(),u=new URL(q.url()),k=u.pathname.split('/').pop(),h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
    if(S.off||/realtime/.test(u.pathname))return r.abort();if(q.method()==='OPTIONS')return r.fulfill({status:200,headers:h});
    const j=o=>r.fulfill({status:200,headers:h,json:o});
    if(k==='fokus_my_access')return j(ACC);if(k==='fokus_my_partner')return j(null);if(k==='fokus_cal')return j({token:'abc',neutral:false,tz:'Europe/Berlin'});if(k==='fokus_invite_new')return j({code:'ABCDEFGH',expires_at:'2099-01-01T00:00:00Z'});
    if(k==='fokus_items'){
      if(q.method()==='GET')return j([...S.db].map(([id,data])=>({owner:UID,id,data})));
      if(q.method()==='POST'){for(const x of [JSON.parse(q.postData())].flat())S.db.set(x.id,x.data);return j([])}
      if(q.method()==='DELETE'){S.db.delete(u.searchParams.get('id').replace('eq.',''));return j([])}}
    if(k==='fokus_reminders'){
      if(q.method()==='GET')return j([...S.rem.values()].map(x=>({key:x.key,at:x.at,title:x.title,body:x.body})));
      if(q.method()==='POST')for(const x of [JSON.parse(q.postData())].flat())S.rem.set(x.key,x);
      if(q.method()==='DELETE')for(const x of (u.searchParams.get('key')||'').replace(/^in\.\(|\)$/g,'').split(','))S.rem.delete(x.replace(/"/g,''))}
    return j([])});
  await p.addInitScript(s=>localStorage.setItem('sb-lysvcbekyxsykoyhclse-auth-token',s),JSON.stringify({access_token:JWT,refresh_token:'r',expires_at:4102444800,expires_in:3600,token_type:'bearer',user:USER}));
  S.los=()=>p.goto('http://localhost:'+srv.address().port+'/');
  S.neu=async t=>{await p.locator('[data-act=capture]').last().click();await p.fill('#cap-t',t);await p.locator('[data-act=capsave]').click();await p.waitForTimeout(150)};
  S.da=async t=>{await p.waitForTimeout(700);return p.locator('.t-title').getByText(t,{exact:true}).count()};
  S.titel=()=>[...S.db.values()].filter(x=>x.title).map(x=>x.title).sort();
  S.netz=async an=>{S.off=!an;if(an)await p.evaluate(()=>{dispatchEvent(new Event('online'));document.dispatchEvent(new Event('visibilitychange'))});await p.waitForTimeout(900)};
  S.rest=()=>p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('fokus.v1.q.')).length);
  return S}
let n=0;const t=async(name,f)=>{if(process.env.NUR&&!name.includes(process.env.NUR))return;await f();n++;console.log('✓',name)};
(async()=>{
  await new Promise(r=>srv.listen(0,r));const br=await chromium.launch();
  await t('Offline notiert, abgehakt und gelöscht: kommt mit dem Netz auf den Server',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Abhaken'),t_b:TASK('Löschen')});await S.los();await S.p.waitForSelector('.now');
    await S.netz(false);await S.neu('Offline notiert');
    await S.p.locator('#nav [data-id=tasks]').click();await S.p.locator('[data-act=done][data-id=t_a]').click();
    await S.p.locator('.open-btn[data-id=t_b]').click();await S.p.locator('[data-act=mehr][data-id=t_b]').click();await S.p.locator('[data-act=rm][data-id=t_b]').click();await S.p.locator('[data-act=rmok]').click();await S.p.waitForTimeout(300);
    assert.deepEqual(S.titel(),['Abhaken','Löschen']);assert.match(await S.p.innerText('#banner'),/nachgetragen/);
    await S.netz(true);assert.deepEqual(S.titel(),['Abhaken','Offline notiert']);assert.equal(S.db.get('t_a').done,true);assert(S.db.get('profile').xp>0);
    assert.equal(await S.da('Offline notiert'),1);assert.equal(await S.rest(),0);assert.equal(await S.p.innerText('#banner'),'');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Offline neu geladen: letzter Stand ist da, alles wird nachgetragen',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Vorher da')});await S.los();await S.p.waitForSelector('.now');await S.p.waitForTimeout(600);
    await S.netz(false);await S.neu('Vor dem Neuladen');await S.los();await S.p.waitForSelector('.now',{timeout:40000});
    await S.p.locator('#nav [data-id=tasks]').click();assert.equal(await S.da('Vorher da'),1);assert.equal(await S.da('Vor dem Neuladen'),1);
    await S.neu('Nach dem Neuladen');await S.netz(true);await S.p.waitForTimeout(600);
    assert.deepEqual(S.titel(),['Nach dem Neuladen','Vor dem Neuladen','Vorher da']);assert.equal(S.db.get('profile').name,'Test');assert.equal(await S.rest(),0);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Neues Gerät startet ohne Netz: Profil auf dem Server bleibt',async()=>{
    const S=await seite(br,{profile:{...PROF,xp:500}});await S.p.addInitScript(a=>localStorage.setItem('fokus.acc',a),JSON.stringify({...ACC,at:Date.now()}));S.off=true;await S.los();await S.p.waitForSelector('#banner .banner',{timeout:40000});
    assert.equal(await S.p.locator('#ein-n').count(),0);await S.neu('Neu notiert');await S.netz(true);await S.p.waitForTimeout(600);
    assert.equal(S.db.get('profile').xp,500);assert.deepEqual(S.titel(),['Neu notiert']);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Fokus-Timer läuft nach dem Neuladen weiter, zählt richtig und meldet sich',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')});await S.p.addInitScript(()=>localStorage.setItem('wusel.push','1'));
    S.rem.set('fokus_anderes',{key:'fokus_anderes',at:'2099-01-01T00:00:00Z',title:'x',body:'y'});
    const T0=Date.parse('2026-12-25T10:00:00Z');await S.p.clock.install({time:T0});await S.los();await S.p.waitForSelector('.now');
    const vor=async ms=>{await S.p.clock.runFor(ms);await S.p.waitForTimeout(250)},mein=()=>[...S.rem.values()].find(x=>/^fokus_/.test(x.key)&&x.key!=='fokus_anderes'),zeit=()=>S.p.textContent('#ftime');
    await vor(2000);await S.p.locator('.now [data-act=focus]').click();await S.p.locator('[data-act=fstart]').click();await vor(500);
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
    // Freitag, 25.12.2026, 19 Uhr
    const S=await seite(br,{profile:PROF});await S.p.clock.setFixedTime(new Date('2026-12-25T18:00:00Z'));await S.los();await S.p.waitForSelector('[data-act=capture]');await S.p.waitForTimeout(500);await S.p.locator('[data-act=capture]').last().click();
    const falsch=[];for(const [x,soll] of [
      ['Zahnarzt 15.01.','Zahnarzt → Freitag, 15.1.'],['Zahnarzt am 15. Januar','Zahnarzt → Freitag, 15.1.'],['Arzt 15.01. 14 Uhr','Arzt → Freitag, 15.1. um 14:00'],['Arzt am 15.1 um 14:30','Arzt → Freitag, 15.1. um 14:30'],
      ['Freitag, 15.01. Friseur','Friseur → Freitag, 15.1.'],['Steuer bis 31.1.','Steuer → Sonntag, 31.1.'],['Urlaub 3. März 2027','Urlaub → Mittwoch, 3.3.'],['Urlaub 3.3.27','Urlaub → Mittwoch, 3.3.'],
      ['Miete überweisen am 1.','Miete überweisen → Freitag, 1.1.'],['Rezept holen in 3 Tagen','Rezept holen → Montag, 28.12.'],['Oma in einer Woche besuchen','Oma besuchen → Freitag, 1.1.'],
      ['Termin Dienstag halb 9','Termin → Dienstag, 29.12. um 08:30'],['Kino morgen halb neun abends','Kino → morgen um 20:30'],['Kaffee morgen halb 3','Kaffee → morgen um 14:30'],['Bus morgen viertel nach 7','Bus → morgen um 07:15'],['Essen morgen viertel vor 12','Essen → morgen um 11:45'],
      ['Müll rausbringen jeden Montag','Müll rausbringen → jeden Montag'],['Yoga montags 18 Uhr','Yoga → jeden Montag um 18:00'],['Tabletten täglich 8 Uhr','Tabletten → jeden Tag um 08:00'],['Lesen jeden Abend um 9','Lesen → jeden Tag um 21:00'],['Mails werktags 9:30','Mails → jeden Werktag um 09:30'],
      ['Mama anrufen morgen 18 Uhr','Mama anrufen → morgen um 18:00'],['Paket 15.30 abholen','Paket abholen → heute um 15:30'],['Film 20:15','Film → heute um 20:15'],['Freitag 15 Uhr Friseur','Friseur → Freitag, 1.1. um 15:00'],['Geschenk 24.12','Geschenk → Freitag, 24.12.2027'],
      ['Blumen jeden 2. Montag',''],['Sport Montag und Mittwoch',''],['Miete jeden Monat',''],['Raum 31.2. prüfen',''],['Kapitel 2.1.3 lesen',''],['3 Eier kaufen',''],['Am 3. Advent backen',''],['Morgenroutine planen','']]){
      await S.p.fill('#cap-t',x);const r=(await S.p.textContent('#cap-when')).replace(/^Erkannt: |^Tipp.*/,'');if(r!==soll)falsch.push(`${x} => ${r} (soll: ${soll})`)}
    assert.deepEqual(falsch,[]);
    await S.p.locator('[data-act=close]').first().click();await S.neu('Müll jeden Montag 18 Uhr\nLesen täglich\nArzt 15.01. 14 Uhr');await S.p.waitForTimeout(500);
    const v=x=>[...S.db.values()].find(t=>t.title===x);assert.equal(v('Müll').repeat,'weekly');assert.equal(v('Müll').repDay,1);assert.equal(v('Müll').slot,'18:00');assert.equal(v('Müll').plan,'later');
    assert.equal(v('Lesen').plan,'today');assert.equal(v('Arzt').due,'2027-01-15');assert.equal(v('Arzt').dueSlot,'14:00');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Mini-Schritte ohne KI passen zur Aufgabe und verdoppeln sich nicht',async()=>{
    const src=fs.readFileSync(path.join(W,'index.html'),'utf8'),teil=src.slice(src.indexOf('const VORL=['),src.indexOf('/* Hängt nur an')),vorlage=new Function(teil+'return vorlage')();
    const falsch=[];for(const [x,soll] of [['Steuererklärung machen','Den Steuer-Ordner'],['Wäsche waschen','Den Wäschekorb'],['Mama anrufen','Handy'],['Zahnarzt anrufen','Handy'],['Zahnarzt','Versichertenkarte'],['Spülmittel kaufen','Einen Blick'],['Müll rausbringen','Eine Tüte'],['Küche putzen','Ein Teil'],['Bad putzen','Putzmittel'],['Miete überweisen','Banking'],['Rezept abholen','Name des'],['Bericht schreiben','Dokument'],['Brief vom Amt beantworten','Den Brief'],['Mail an Chef','Postfach'],['Auto in die Werkstatt','Das Problem'],['Abendessen kochen','Kühlschrank'],['Einkaufen','Einen Blick'],['Lampe aufhängen','Aufstehen'],['Autorenlesung','Aufstehen'],['Handyvertrag kündigen','Vertrag']]){const r=vorlage(x).start;if(!r.startsWith(soll))falsch.push(x+' => '+r)}
    assert.deepEqual(falsch,[]);
    const S=await seite(br,{profile:PROF,t_a:TASK('Wäsche waschen')});await S.los();await S.p.waitForSelector('.now');
    const haengt=async k=>{await S.p.locator('.now [data-act=stuck]').click();await S.p.locator(`[data-act=stuckpick][data-k=${k}]`).click();await S.p.locator('[data-act=stuckgo]').first().click();await S.p.waitForTimeout(400);return S.db.get('t_a').steps.map(s=>s.t)};
    let s=await haengt('unclear');assert.equal(s.length,5);assert.equal((await haengt('unclear')).length,5);
    s=await haengt('big');assert.equal(s.length,6);assert.equal(s[0],'Den Wäschekorb holen');assert.equal((await haengt('big')).length,6);
    if(process.argv[2])await S.p.screenshot({path:process.argv[2]});
    await S.p.locator('.now [data-act=focus]').click();await S.p.locator('[data-act=fstart]').click();await S.p.locator('[data-act=fstep]').click();assert.equal(await S.p.locator('[data-act=fshrink]').count(),0);await S.p.locator('[data-act=fmehr]').click();await S.p.locator('[data-act=fshrink]').click();await S.p.waitForTimeout(400);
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
    await p.locator('.now [data-act=focus]').click();const passt=()=>p.evaluate(()=>{const f=document.querySelector('#focus');return f.scrollHeight-f.clientHeight});const vor=await passt();
    await p.locator('[data-act=fstart]').click();if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/timer-klein.png'});
    assert.equal(await p.locator('#focus .f-row button').count(),2);assert(vor<=0,'Einstellen passt nicht: '+vor);const lauf=await passt();assert(lauf<=0,'Timer passt nicht: '+lauf);
    await p.locator('[data-act=fmehr]').click();await p.locator('#focus [data-act=fplus]').click();assert.match(await p.textContent('#ftime'),/^20:00$/);assert.deepEqual(S.fehler,[]);await S.c.close()});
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
      await S.p.click('.p-kopf [data-act=profile]');await S.p.click('.p-z[data-id=konto]');await S.p.locator('[data-so=df] summary').click();assert.equal(await S.p.locator('[data-so=df][open] li').count(),7);await S.p.locator('[data-so=df]').scrollIntoViewIfNeeded();await foto('digifit');
      await S.p.click('.p-kopf [data-act=profile]');assert.equal(await S.p.locator('#nav-partner:visible').count(),0);await S.p.click('.p-z[data-id=partner]');await S.p.waitForSelector('[data-so=inv][open]');await foto('partner');
      await S.p.locator('[data-so=code] summary').click();await S.p.waitForTimeout(100);await S.p.locator('#nav [data-id=today]').click();await S.p.click('.avatar[data-act=profile]');await S.p.click('.p-z[data-id=partner]');await S.p.waitForSelector('[data-so=code][open]');
      assert(await S.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(S.fehler,[]);await S.c.close()}});
  await t('Profil: fünf Bereiche, jede Änderung ist sofort gespeichert',async()=>{
    const S=await seite(br,{profile:PROF,t_a:TASK('Bericht')}),P=()=>S.db.get('profile'),p=S.p,foto=async n=>process.env.FOTO&&(await p.waitForTimeout(350),await p.screenshot({path:`${process.env.FOTO}/profil-${n}.png`}));
    const auf=async k=>{await p.click(`.p-z[data-id=${k}]`);await p.waitForSelector('.p-kopf')},zu=()=>p.click('.p-kopf [data-act=profile]'),wahl=async(k,v)=>{await p.click(`#layer [data-k="${k}"][data-v="${v}"]`)};
    await S.los();await p.waitForSelector('.now');await p.click('.avatar[data-act=profile]');assert.equal(await p.locator('.p-z').count(),6);assert.match(await p.innerText('.sheet'),/0800 111 0 111/);await foto('start');
    await auf('look');await foto('look');await p.fill('#p-n','Alex');await wahl('calm',0);await p.click('#layer [data-act=hue][data-v="2"]');await wahl('sound',0);await wahl('social','off');await zu();
    await auf('fokus');await foto('fokus');for(const [k,v] of [['span',25],['bd','talk'],['noise','pink'],['drive','sinn'],['play','quiet'],['goal',150],['dayStart',3]])await wahl(k,v);await zu();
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
    await p.click('#nav [data-id=tasks]');await p.click('.open-btn');assert.deepEqual(await kn(),['Fokus','Hängt es?','Mehr']);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/aufgabe-zu.png'});
    await p.click('[data-act=mehr]');assert.deepEqual(await kn(),['Fokus','Hängt es?','Weniger','Bearbeiten','In den Kalender','Löschen']);if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'/aufgabe-mehr.png'});
    await p.click('.task-b [data-act=stuck]');if(process.env.FOTO){await p.waitForTimeout(350);await p.screenshot({path:process.env.FOTO+'/haengt.png'})}
    await p.click('#layer .chips [data-a=split]');await p.waitForTimeout(900);assert(S.db.get('t_a').steps.length>1);const vor=S.db.get('t_a').steps[0].t;
    await p.click('.task-b [data-act=stuck]');await p.click('#layer .chips [data-a=shrink]');await p.waitForTimeout(900);assert.notEqual(S.db.get('t_a').steps[0].t,vor);
    await p.click('.task .chk');await p.click('[data-act=filter][data-id=done]');await p.waitForTimeout(300);if(!await p.locator('.task-b').count())await p.click('.open-btn');assert.deepEqual(await kn(),['Bearbeiten','Löschen']);
    assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Startkarte, Belohnungen und Partner-Tab bleiben schlank',async()=>{
    const rw=[{id:'r1',name:'Kaffee',cost:40}],S=await seite(br,{profile:{...PROF,calm:true,xp:60,rewards:rw},t_a:TASK('Bericht'),t_b:TASK('Einkaufen')}),p=S.p,foto=async n=>process.env.FOTO&&(await p.waitForTimeout(300),await p.screenshot({path:`${process.env.FOTO}/${n}.png`}));
    await S.los();await p.waitForSelector('.now');await p.waitForTimeout(300);assert.deepEqual((await p.locator('.now button').allInnerTexts()).map(x=>x.trim()),['Los geht’s','Etwas anderes','Hängt es?']);assert.equal(await p.locator('.now .xpp').count(),0);await foto('jetzt-ruhig');
    assert.equal(await p.locator('#nav-partner:visible').count(),0);await p.click('#nav [data-id=rewards]');await p.waitForTimeout(200);
    const [e,st]=await p.evaluate(()=>['[data-act=redeem]','[data-act=showrw]'].map(q=>document.querySelector(q).getBoundingClientRect().top));assert(e<st);assert.equal(await p.locator('.badges').count(),0);await foto('belohnung');
    await p.click('[data-act=showrw]');await p.waitForSelector('.badges');await foto('belohnung-auf');await p.click('[data-act=showrw]');await p.waitForTimeout(200);assert.equal(await p.locator('.badges').count(),0);
    await p.click('[data-act=redeem]');await p.waitForTimeout(900);assert.equal(S.db.get('profile').spent,40);
    // Partner: übers Profil hin, mit Verbindung (hier Demo) bleibt der Tab stehen
    await p.click('#nav [data-id=today]');await p.click('.avatar[data-act=profile]');await foto('profil-start');await p.click('.p-z[data-id=partner]');await p.waitForSelector('#inv-in');assert.equal(await p.locator('#nav-partner:visible').count(),1);
    await p.click('#nav [data-id=tasks]');await p.waitForTimeout(200);assert.equal(await p.locator('#nav-partner:visible').count(),0);
    await p.click('#nav [data-id=today]');await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-id=partner]');await p.click('[data-act=demo]');await p.click('#nav [data-id=tasks]');await p.waitForTimeout(200);assert.equal(await p.locator('#nav-partner:visible').count(),1);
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
    const U=await seite(br,{...it,t_f:{...TASK('Steuer'),due:'2026-12-31',created:alt}});await U.p.clock.setFixedTime(new Date('2026-12-28T08:30:00Z'));await U.los();await U.p.waitForSelector('[data-act=wiego]');
    assert.equal(await U.p.locator('[data-act=wiego] b').first().innerText(),'Steuer');await U.p.click('[data-act=wiego][data-id=t_w]');await U.p.waitForTimeout(900);assert.equal(U.db.get('t_f').plan,'today');assert.equal(U.db.get('t_f').due,'2026-12-31');assert.equal(await U.p.innerText('.now h2'),'Bericht');assert.deepEqual(U.fehler,[]);await U.c.close()});
  await br.close();srv.close();console.log(n+' Tests ok')
})().catch(e=>{console.error(e);process.exit(1)});
