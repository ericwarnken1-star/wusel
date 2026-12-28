/* Sicherheit mit echten Konten auf einem echten Supabase-Server, der nur auf diesem Rechner läuft.
   Erst store-app/test/partner-server.sh starten, dann node store-app/test/sicherheit.test.cjs. NUR=Wort startet einzelne Tests. */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),crypto=require('crypto'),{execFileSync,spawn}=require('child_process');
const D=process.env.FLUSELO_TESTSERVER||'/tmp/fluselo-testserver';
if(!fs.existsSync(D+'/status.json')){console.log('Übersprungen: Der Testserver läuft nicht (store-app/test/partner-server.sh).');process.exit(0)}
const ST=JSON.parse(fs.readFileSync(D+'/status.json','utf8')),API=ST.API_URL,KEY=ST.PUBLISHABLE_KEY,SECRET=ST.SECRET_KEY;
assert(/^http:\/\/(127\.0\.0\.1|localhost):/.test(API),'Nur gegen den Testserver auf diesem Rechner');
const DB=execFileSync('docker',['ps','--format','{{.Names}}']).toString().split('\n').find(x=>x.startsWith('supabase_db_'));
const sql=q=>execFileSync('docker',['exec',DB,'psql','-U','postgres','-v','ON_ERROR_STOP=1','-Atqc',q]).toString().trim();
const W=path.join(__dirname,'../../wusel-app'),FN=path.join(__dirname,'../../supabase/functions'),BASE='http://localhost:4174/';
const MIME={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
const srv=http.createServer((q,a)=>{const u=decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html');
  if(u==='/config.js'){a.writeHead(200,{'content-type':MIME.js});return a.end(`window.FOKUS_CFG={url:'${API}',key:'${KEY}'};`)}
  fs.readFile(path.join(W,u),(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':MIME[u.split('.').pop()]||'application/octet-stream'});a.end(d)})});
const PW='geheim-Test-1',warte=ms=>new Promise(r=>setTimeout(r,ms));
const bis=async(f,t,ms=9000)=>{const e=Date.now()+ms;for(;;){try{if(await f())return}catch{}if(Date.now()>e)assert.fail(t);await warte(100)}};
const PROF={kind:'profile',name:'Test',xp:0,spent:0,goal:100,stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},rewards:[],lastOpen:'2099-01-01',einst:1,teile:{}};
const TASK=(title,x={})=>({kind:'task',title,steps:[],prio:'mid',mins:15,slot:'',plan:'today',done:false,created:1,...x});
let nr=0;
async function konto(plan='gratis',status='active'){
  const email='sicher'+Date.now()+(nr++)+'@example.org',post=(p,k,b)=>fetch(API+p,{method:'POST',headers:{apikey:k,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json());
  const uid=(await post('/auth/v1/admin/users',SECRET,{email,password:PW,email_confirm:true})).id;
  sql(`insert into fokus_access(uid,plan_id,status) values('${uid}',${plan?`'${plan}'`:'null'},'${status}');insert into fokus_consents(uid,kind,version) values('${uid}','art9','t')`);
  const ses=await post('/auth/v1/token?grant_type=password',KEY,{email,password:PW}),k={uid,email,ses};
  k.api=async(t,b,o={})=>{const r=await fetch(API+'/rest/v1/'+t,{method:'POST',...o,headers:{apikey:KEY,Authorization:'Bearer '+ses.access_token,'Content-Type':'application/json'},body:b===undefined?undefined:JSON.stringify(b)}),x=await r.text();let j=null;try{j=JSON.parse(x)}catch{}return {s:r.status,j}};
  k.rpc=(n,a={})=>k.api('rpc/'+n,a);k.neu=(id,data)=>k.api('fokus_items',{owner:uid,id,data});
  k.zugang=()=>JSON.parse(sql(`select coalesce((select to_jsonb(a)-'created_at'-'updated_at' from fokus_access a where uid='${uid}'),'null')`));
  return k}
let br;
async function geraet(k){const c=await br.newContext({viewport:{width:393,height:852},locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(9000);
  await c.addInitScript(s=>{if(location.protocol!=='about:'&&!sessionStorage.da){sessionStorage.da=1;localStorage.setItem('sb-127-auth-token',s)}},JSON.stringify(k.ses));
  await p.goto(BASE);await p.waitForSelector('#view h1');return p}
// Leitung zum Live-Server, so wie sie auch jemand mit bösen Absichten aufbauen könnte. Antwort: Status des Beitritts und alles, was ankommt
async function lauschen(p,k,topic,privat,pg){
  await p.evaluate(async([url,key,tok,topic,privat,pg])=>{const s=window.supabase.createClient(url,key,{auth:{persistSession:false,storageKey:'x'+Math.random()}});s.realtime.setAuth(tok);window.__h=[];window.__s='';
    window.__c=s.channel(topic,{config:{private:privat}});if(pg)window.__c.on('postgres_changes',{event:'*',schema:'public',table:pg},m=>window.__h.push(m));else window.__c.on('broadcast',{event:'*'},m=>window.__h.push(m));
    window.__c.subscribe(x=>window.__s=window.__s||x)},[API,KEY,k.ses.access_token,topic,privat,pg||'']);
  await bis(()=>p.evaluate(()=>window.__s),'Antwort vom Live-Server',15000);return p.evaluate(()=>window.__s)}
// Edge Function auf diesem Rechner starten. fetch zu Anthropic wird nachgestellt.
async function funktion(name,port,env,vorher=''){
  const d=fs.mkdtempSync('/tmp/fn-'),f=path.join(d,'los.ts');
  fs.writeFileSync(f,`${vorher}const f=globalThis.fetch;globalThis.fetch=((u:any,o:any)=>String(u).startsWith("https://api.stripe.com")?Promise.resolve(/sub_weg/.test(String(u))?new Response(JSON.stringify({error:{message:"No such subscription",type:"invalid_request_error"}}),{status:404}):new Response(JSON.stringify({id:"sub",object:"subscription",cancel_at_period_end:/cancel_at_period_end=true/.test(String(o&&o.body)),items:{data:[{current_period_end:4102444800}]}}))):String(u).startsWith("https://api.anthropic.com")?new Promise(r=>setTimeout(()=>r(String(o.body).includes("KAPUTT")?new Response("{}",{status:500}):new Response(JSON.stringify({content:[{type:"text",text:"ok "+JSON.parse(o.body).model}],usage:{input_tokens:4000,output_tokens:400}}))),60)):f(u,o)) as any;await import(${JSON.stringify(path.join(FN,name,'index.ts'))});`);
  const p=spawn('npx',['--yes','deno@2','run','-A','--node-modules-dir=none',f],{cwd:d,detached:true,env:{...process.env,DENO_TLS_CA_STORE:'system,mozilla',NO_PROXY:'127.0.0.1,localhost',DENO_SERVE_ADDRESS:'tcp:127.0.0.1:'+port,SUPABASE_URL:API,SUPABASE_SERVICE_ROLE_KEY:SECRET,...env},stdio:['ignore','pipe','pipe']});
  let log='';p.stdout.on('data',x=>log+=x);p.stderr.on('data',x=>log+=x);
  await bis(async()=>(await fetch('http://127.0.0.1:'+port,{method:'OPTIONS'}).then(()=>1,()=>0)),'Function '+name+' startet',60000).catch(e=>{console.log(log);throw e});
  return {ruf:(b,h)=>fetch('http://127.0.0.1:'+port,{method:'POST',headers:h,body:b}),log:()=>log,zu:()=>{try{process.kill(-p.pid)}catch{}fs.rmSync(d,{recursive:true,force:true})}}}

const T={
 'Support: Ticket mit Bild und Video, Antwort aus der Verwaltung, Fremde sehen nichts':async()=>{
  const FOTO=process.env.FOTO,k=await konto(),x=await konto(),a=await konto();sql(`insert into fokus_admins(uid) values('${a.uid}')`);
  const bild={name:'fehler.png',mimeType:'image/png',buffer:fs.readFileSync(W+'/icon-192.png')},video={name:'film.mp4',mimeType:'video/mp4',buffer:Buffer.alloc(300000,7)};
  await k.neu('profile',PROF);const p=await geraet(k);p.on('pageerror',e=>console.log('Fehler:',e.message));const foto=async(s,n)=>FOTO&&s.screenshot({path:FOTO+'/'+n+'.png'});
  await p.click('.avatar[data-act=profile]');await p.click('.p-z[data-act=support]');await p.waitForSelector('#sup-in');await foto(p,'1-support');
  await p.click('[data-act=supfrage][data-id=push]');assert.match(await p.innerText('#sup-c'),/Test in 1 Minute/);await foto(p,'2-antwort');
  await p.fill('#sup-in','Der Timer bleibt immer stehen');await p.click('[data-form=support] [type=submit]');assert.match(await p.innerText('#sup-c'),/keine fertige Antwort/);
  await p.click('.sup-w [data-act=supneu]');assert.match(await p.inputValue('#sup-t'),/Timer bleibt/);
  await p.setInputFiles('input[data-sup]',[bild,video,{name:'x.avi',mimeType:'video/x-msvideo',buffer:Buffer.from('x')}]);await bis(async()=>await p.locator('.sup-d li').count()===2,'zwei Anhänge');assert.match(await p.innerText('#sup-ds'),/Format/);await foto(p,'3-ticket');
  await p.click('[data-form=supneu] [type=submit]');await bis(async()=>/Angekommen/.test(await p.innerText('#layer h2')),'Ticket angekommen',20000);await foto(p,'4-angekommen');
  const [t]=(await k.rpc('fokus_tickets_mein')).j;assert.equal(t.status,'offen');assert.match(t.geraet,/393×852/);const D=t.texte[0].dateien;assert.deepEqual(D.map(d=>d.split('.').pop()),['jpg','mp4']);assert.equal(t.email,undefined);
  // Fremde: keine Tabelle, kein Ticket, keine Datei, auch nicht als Anhang am eigenen Ticket
  const obj=(w,pfad,o={})=>fetch(API+'/storage/v1/object/'+pfad,{...o,headers:{apikey:KEY,Authorization:'Bearer '+w.ses.access_token,...o.headers}}).then(r=>r.status);
  for(const w of [k,x]){assert((await w.api('fokus_tickets?select=*',undefined,{method:'GET'})).s>=400);assert((await w.api('fokus_ticket_texte?select=*',undefined,{method:'GET'})).s>=400);assert((await w.rpc('fokus_admin_tickets')).s>=400);assert((await w.rpc('fokus_admin_ticket',{p_id:t.id,p_text:'x',p_status:'erledigt'})).s>=400);
    for(const [f,b] of [['fokus_ticket_liste',{p_admin:true}],['fokus_ticket_mail',{p_ticket:t.id,p_art:'neu'}],['fokus_support_waisen',{}]])assert((await w.rpc(f,b)).s>=400,f)}
  assert.deepEqual((await x.rpc('fokus_tickets_mein')).j,[]);assert((await x.rpc('fokus_ticket_antwort',{p_id:t.id,p_text:'hallo'})).s>=400);await x.rpc('fokus_ticket_weg',{p_id:t.id});
  assert.notEqual(await obj(x,'fokus-support/'+D[0]),200);assert.equal(await obj(k,'fokus-support/'+D[0]),200);assert.equal(await obj(a,'fokus-support/'+D[0]),200);
  const n=(await x.rpc('fokus_ticket_neu',{p_thema:'fehler',p_text:'fremde Datei',p_dateien:[D[0]]})).j;assert.deepEqual((await x.rpc('fokus_tickets_mein')).j.find(q=>q.id===n).texte[0].dateien,[]);
  const lade=(w,pfad,typ='image/png')=>obj(w,'fokus-support/'+pfad,{method:'POST',body:bild.buffer,headers:{'Content-Type':typ}});
  assert.notEqual(await lade(x,k.uid+'/fremd.png'),200);assert.notEqual(await lade(x,x.uid+'/seite.html','text/html'),200);
  // Verwaltung: lesen, Anhang sehen, antworten
  const c=await br.newContext({viewport:{width:900,height:900},locale:'de-DE'}),v=await c.newPage();v.setDefaultTimeout(9000);await c.addInitScript(s=>localStorage.setItem('sb-127-auth-token',s),JSON.stringify(a.ses));await v.goto(BASE+'admin.html#support');
  const karte=v.locator('.card',{hasText:'Ticket '+t.id+' '});await karte.waitFor();assert.match(await karte.innerText(),/Timer bleibt/);await bis(()=>v.evaluate(()=>[...document.querySelectorAll('.anh img')].some(i=>i.naturalWidth>50)),'Bild in der Verwaltung');assert.equal(await karte.locator('video').count(),1);
  await karte.locator('textarea').fill('Danke, wir schauen <b>nach</b>.');await foto(v,'5-verwaltung');await karte.locator('.pri').click();await bis(async()=>/Beantwortet/.test(await karte.innerText()),'beantwortet');
  // Beim nächsten Start kommt der Hinweis, die Antwort steht im Ticket
  await p.reload();await p.waitForSelector('#view h1');await p.waitForSelector('.toast .undo',{timeout:12000});await p.click('.toast .undo');await p.click('[data-act=supticket]');assert.match(await p.innerText('.sup-v'),/wir schauen <b>nach<\/b>/);
  await bis(()=>p.evaluate(()=>[...document.querySelectorAll('.sup-b img')].some(i=>i.naturalWidth>50)),'Bild im Ticket');await foto(p,'6-antwort');await bis(async()=>(await k.rpc('fokus_tickets_mein')).j[0].neu===false,'gelesen');
  await p.fill('#sup-t','Geht wieder');await p.click('[data-form=supantwort] [type=submit]');await bis(async()=>/Geht wieder/.test(await p.innerText('.sup-v')),'Nachfrage');assert.equal((await k.rpc('fokus_tickets_mein')).j[0].status,'offen');
  // Löschen nimmt die Dateien mit
  await p.click('[data-act=supweg]');await p.click('[data-act=supweg]');await bis(async()=>!(await k.rpc('fokus_tickets_mein')).j.length,'weg');await bis(()=>sql(`select count(*) from storage.objects where bucket_id='fokus-support' and name like '${k.uid}/%'`)==='0','Dateien weg')},
 'Support: Bremse, wartende Konten und Aufräumen':async()=>{
  const k=await konto(null,'pending'),neu=()=>k.rpc('fokus_ticket_neu',{p_thema:'konto',p_text:'Hallo'}),F=await funktion('fokus-support',4709,{});
  try{
    const c=await br.newContext({viewport:{width:393,height:852},locale:'de-DE',serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(9000);await c.addInitScript(s=>localStorage.setItem('sb-127-auth-token',s),JSON.stringify(k.ses));await p.goto(BASE);
    await p.click('#g-sup');await p.fill('#g-st','Wann geht es los?');await p.click('#g-sf button');await bis(async()=>/Wann geht es los/.test(await p.innerText('#g-sl')),'Ticket ohne Zugang');await c.close();
    for(let i=0;i<4;i++)assert.equal((await neu()).s,200);assert((await neu()).s>=400,'sechstes Ticket');
    const lade=i=>fetch(API+`/storage/v1/object/fokus-support/${k.uid}/${i}.png`,{method:'POST',body:'x',headers:{apikey:KEY,Authorization:'Bearer '+k.ses.access_token,'Content-Type':'image/png'}}).then(r=>r.status);
    for(let i=0;i<10;i++)assert.equal(await lade(i),200);assert.notEqual(await lade(11),200,'elfte Datei');
    const S=sql(`select v from fokus_intern where k='hook_secret'`),ruf=(b,h=S)=>F.ruf(JSON.stringify(b),{'x-hook-secret':h});assert.equal((await ruf({art:'raeumen'},'falsch')).status,403);
    const id=(await k.rpc('fokus_tickets_mein')).j[0].id;await k.rpc('fokus_ticket_antwort',{p_id:id,p_text:'mit Bild',p_dateien:[k.uid+'/0.png']});
    sql(`update storage.objects set created_at=now()-interval '4 hours' where name like '${k.uid}/%' and name not like '%/9.png'`);assert.equal((await ruf({art:'raeumen'})).status,200);
    assert.equal(sql(`select string_agg(right(name,5),',' order by name) from storage.objects where name like '${k.uid}/%'`),'0.png,9.png','verknüpft oder frisch bleibt');
    // Daten löschen nimmt die Tickets mit
    assert.equal((await k.rpc('fokus_delete_me')).s,204);assert.equal(sql(`select count(*) from fokus_tickets where uid='${k.uid}'`),'0')}finally{F.zu()}},
 'KI-Tageslimit hält auch bei vielen Anfragen gleichzeitig':async()=>{
  sql(`insert into fokus_plans(id,name,price_cents,billing,ai_per_day,active) values('t7','Test',0,'kostenlos',7,false) on conflict (id) do nothing`);
  const k=await konto('t7'),o=await konto('gratis'),F=await funktion('fokus-ai',4701,{ANTHROPIC_API_KEY:'x'});
  try{const frag=x=>F.ruf(JSON.stringify({messages:[{role:'user',content:'hi'}]}),{Authorization:'Bearer '+x.ses.access_token}).then(r=>r.status);
    assert.equal(await frag(k),403,'ohne Zustimmung geht nichts an die KI');
    assert.equal((await k.api('fokus_consents',{uid:k.uid,kind:'ki',version:'t'})).s,201);
    const a=await Promise.all(Array.from({length:30},()=>frag(k)));assert.equal(a.filter(x=>x===200).length,7);assert.equal(a.filter(x=>x===429).length,23);
    assert.equal(await frag(o),403);assert.equal((await F.ruf('{}',{Authorization:'Bearer quatsch'})).status,401);
    // Daten löschen setzt den Zähler nicht zurück
    assert.equal((await k.rpc('fokus_delete_me')).s,204);sql(`update fokus_access set plan_id='t7',status='active',valid_until=null where uid='${k.uid}'`);await k.api('fokus_consents',{uid:k.uid,kind:'ki',version:'t'});
    assert.equal(await frag(k),429)}finally{F.zu()}
  assert.equal((await k.rpc('fokus_ki_nehmen',{p_uid:k.uid})).s,403,'nur der Server darf zählen')},

 'Gratis-KI: aus, bis die Verwaltung sie einschaltet, dann mit Tageslimit und Monatsbudget':async()=>{
  const aus=()=>sql(`update fokus_settings set value='false' where key='ki_frei';update fokus_settings set value='{"tag":5,"budget_cent":1000}' where key='ki_grenzen';delete from fokus_ki_kosten`);aus();
  const a=await konto(),k=await konto(),b=await konto('basis'),z=await konto(null,'paused');sql(`insert into fokus_admins values('${a.uid}')`);
  const F=await funktion('fokus-ai',4704,{ANTHROPIC_API_KEY:'x'}),ruf=async(x,o={})=>{const r=await F.ruf(JSON.stringify({messages:[{role:'user',content:'hi'}],tier:'default',...o}),{Authorization:'Bearer '+x.ses.access_token});return {s:r.status,...await r.json()}};
  const lies=async(x,key)=>(await x.api('fokus_settings?select=value&key=eq.'+key,undefined,{method:'GET'})).j,ich=async x=>(await x.rpc('fokus_my_access')).j,ja=x=>x.api('fokus_consents',{uid:x.uid,kind:'ki',version:'t'});
  try{
    // Aus: alles wie bisher, auch mit Zustimmung
    await ja(k);assert.equal((await ruf(k)).s,403);let m=await ich(k);assert.deepEqual([m.ki,m.ki_frei,m.ai_per_day],[false,false,null]);
    // Nur die Verwaltung schaltet, und nur sie sieht Budget und Kosten
    await k.api('fokus_settings?key=eq.ki_frei',{value:true},{method:'PATCH'});assert.equal(sql(`select value from fokus_settings where key='ki_frei'`),'false');assert.deepEqual(await lies(k,'ki_grenzen'),[]);
    const P=await geraet(a);await P.goto(BASE+'admin.html');await P.waitForSelector('#kig');await P.fill('#kig [name=tag]','2');await P.click('#kig button');await bis(async()=>/Gespeichert/.test(await P.innerText('#kimsg')),'Grenzen gespeichert');await P.check('#kifrei');await bis(async()=>/für alle an/.test(await P.innerText('#kimsg')),'eingeschaltet');
    m=await ich(k);assert.deepEqual([m.ki,m.ki_frei,m.ai_per_day],[true,true,2]);m=await ich(b);assert.deepEqual([m.ki,m.ki_frei,m.ai_per_day],[true,false,40]);
    // Gratis: kleines Modell. Fehler bei Anthropic zählen nicht. Danach Schluss, auch bei vielen gleichzeitig
    let r=await ruf(k);assert.deepEqual([r.s,r.text],[200,'ok claude-haiku-5-5']);assert.equal((await ruf(k,{messages:[{role:'user',content:'KAPUTT'}]})).s,502);
    const v=await Promise.all(Array.from({length:8},()=>ruf(k)));assert.equal(v.filter(x=>x.s===200).length,1);assert(v.filter(x=>x.s!==200).every(x=>x.s===429&&x.grund==='tag'));
    // Ernste Lage: das große Modell, aber nicht mit riesigem Text
    const e=await konto();assert.equal((await ruf(e)).s,403,'erst zustimmen');await ja(e);assert.equal((await ruf(e,{tier:'complex'})).text,'ok claude-sonnet-5-5');assert.equal((await ruf(e,{tier:'complex',messages:[{role:'user',content:'x'.repeat(30000)}]})).text,'ok claude-haiku-5-5');
    await ja(z);assert.equal((await ruf(z)).s,403,'gesperrt bleibt gesperrt');await ja(b);assert.equal((await ruf(b)).text,'ok claude-sonnet-5-5');
    // Natürliche Stimmen kosten extra und bleiben zu
    await k.api('fokus_consents',{uid:k.uid,kind:'stimme',version:'t'});assert.equal(sql(`select fokus_stimme_nehmen('${k.uid}',10,1000)`),'ki');
    // Kosten: 4000 rein, 400 raus sind 600 Millionstel Dollar beim kleinen und 12000 beim großen Modell
    assert.equal(sql(`select string_agg(art||' '||modell||' '||anfragen||' '||mikro,',' order by art,modell) from fokus_ki_kosten`),'frei claude-haiku-5-5 3 1800,frei claude-sonnet-5-5 1 12000,paket claude-sonnet-5-5 1 12000');
    assert.deepEqual((await k.api('fokus_ki_kosten?select=*',undefined,{method:'GET'})).j,[]);assert.equal((await a.api('fokus_ki_kosten?select=*',undefined,{method:'GET'})).j.length,3);assert((await k.rpc('fokus_ki_fertig',{p_uid:k.uid,p_art:'frei',p_modell:'x',p_rein:0,p_raus:0,p_mikro:0,p_geklappt:false})).s>=400);
    await P.reload();await P.waitForSelector('#kig');assert.match(await P.innerText('#view'),/0,01 \$\s*von 10,00 \$ Budget/);if(process.env.BILD)await P.screenshot({path:process.env.BILD+'/admin.png'});
    // In der App: fragen, dann reden, dann freundlich ohne KI weiter
    const n=await konto(),Q=await geraet({...n}).catch(()=>null);assert(!Q,'erst kommt die Frage nach der Zustimmung');
    const c=await br.newContext({viewport:{width:393,height:852},locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block'}),H=await c.newPage();H.setDefaultTimeout(9000);
    await c.addInitScript(s=>{if(!sessionStorage.da){sessionStorage.da=1;localStorage.setItem('sb-127-auth-token',s)}},JSON.stringify(n.ses));
    await c.route('**/functions/v1/fokus-ai',async q=>{const x=await F.ruf(q.request().postData(),{Authorization:q.request().headers().authorization});await q.fulfill({status:x.status,headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:await x.text()})});
    await n.neu('profile',PROF);await H.goto(BASE);await H.waitForSelector('#g-kia');assert.match(await H.innerText('#gate'),/kostenlos, bis zu 2-mal am Tag/);if(process.env.BILD)await H.screenshot({path:process.env.BILD+'/frage.png'});
    await H.click('#g-kia');await H.waitForSelector('#view h1');assert.equal(await H.evaluate(()=>!!window.fokusStimme),false);
    const rede=()=>H.evaluate(()=>{const b=document.createElement('button');b.dataset.act='coach';document.querySelector('#view').append(b);b.click()});await rede();
    for(const t of ['Hallo','Ich muss morgen einkaufen','Und jetzt'])await H.fill('#coach-in',t).then(()=>H.press('#coach-in','Enter')).then(()=>H.waitForTimeout(700));
    const chat=await H.innerText('#chat');assert.equal((chat.match(/ok claude-haiku/g)||[]).length,2,chat);assert.match(chat,/Für heute ist die KI aufgebraucht/);
    await H.keyboard.press('Escape');await rede();await H.waitForSelector('#red-h');assert.match(await H.innerText('#layer'),/morgen geht es weiter.*ohne sie/s);if(process.env.BILD)await H.screenshot({path:process.env.BILD+'/leer.png'});
    // Budget leer: Pause für alle Gratis-Konten, Pakete laufen weiter. Danach wieder aus
    sql(`update fokus_settings set value='{"tag":2,"budget_cent":1}' where key='ki_grenzen'`);const w=await konto();await ja(w);r=await ruf(w);assert.deepEqual([r.s,r.grund],[429,'monat']);assert.equal((await ruf(b)).s,200);
    await P.uncheck('#kifrei');await bis(async()=>/für alle ist aus/.test(await P.innerText('#kimsg')),'ausgeschaltet');assert.equal((await ruf(w)).s,403);assert.equal((await ich(w)).ki,false);
  }finally{F.zu();aus()}},

 'Eigene Kalender: Link bleibt auf dem Server, jeder sieht nur seine, höchstens fünf':async()=>{
  const heute=new Date().toISOString().slice(0,10).replace(/-/g,''),ics='BEGIN:VCALENDAR\\r\\nX-WR-CALNAME:Privat\\r\\nBEGIN:VEVENT\\r\\nUID:a\\r\\nSUMMARY:Zahnarzt\\r\\nDTSTART;VALUE=DATE:'+heute+'\\r\\nEND:VEVENT\\r\\nEND:VCALENDAR\\r\\n';
  // kalender.example.com antwortet, intern.example.com zeigt auf einen privaten Rechner
  const F=await funktion('fokus-termine',4703,{},`const g=globalThis.fetch;globalThis.fetch=((u:any,o:any)=>/^https:\\/\\/kalender\\.example\\.com/.test(String(u))?Promise.resolve(new Response(/kaputt/.test(String(u))?"<html>":"${ics}")):g(u,o)) as any;(Deno as any).resolveDns=(h:string,t:string)=>Promise.resolve(t==="AAAA"?[]:[/intern/.test(h)?"10.0.0.7":"142.250.1.1"]);`);
  try{
    const a=await konto(),b=await konto(),p=await konto(null,'paused'),ruf=async(k,o)=>{const r=await F.ruf(JSON.stringify(o),{Authorization:'Bearer '+k.ses.access_token});return {s:r.status,j:await r.json()}},U='https://kalender.example.com/';
    let r=await ruf(a,{was:'neu',url:U+'geheim.ics'});assert.equal(r.s,200,JSON.stringify(r.j)+F.log());assert.deepEqual([r.j.kalender[0].name,r.j.kalender[0].termine[0].titel],['Privat','Zahnarzt']);assert.doesNotMatch(JSON.stringify(r.j),/geheim/,'Der Link kommt nie zurück');
    assert.equal((await ruf(a,{was:'neu',url:U+'geheim.ics'})).j.kalender.length,1,'doppelt zählt einmal');assert.deepEqual((await ruf(b,{was:'termine'})).j.kalender,[]);
    await ruf(b,{was:'weg',id:r.j.kalender[0].id});assert.equal((await ruf(a,{was:'termine'})).j.kalender.length,1,'fremde Kalender lassen sich nicht löschen');
    assert.deepEqual((await ruf(a,{was:'neu',url:U+'kaputt'})).j,{fehler:'kein_kalender'});assert.deepEqual((await ruf(a,{was:'neu',url:'https://intern.example.com/x'})).j,{fehler:'adresse'});
    for(const i of [2,3,4,5])assert.equal((await ruf(a,{was:'neu',url:U+i})).s,200);assert.deepEqual((await ruf(a,{was:'neu',url:U+6})).j,{fehler:'zuviele'});
    assert.equal((await ruf(p,{was:'termine'})).s,403);assert.equal((await F.ruf('{}',{Authorization:'Bearer quatsch'})).status,401);
    for(const o of [{method:'GET'},{method:'DELETE'}])assert((await a.api('fokus_cal_in?uid=eq.'+a.uid,undefined,o)).s>=400,'Tabelle ist zu');assert((await a.api('fokus_cal_in',{uid:a.uid,url:'https://x.de/'})).s>=400);
    assert.equal((await ruf(a,{was:'weg',id:r.j.kalender[0].id})).j.kalender.length,4);await a.rpc('fokus_delete_me');assert.equal(sql(`select count(*) from fokus_cal_in where uid='${a.uid}'`),'0');assert.doesNotMatch(F.log(),/geheim|Zahnarzt/);
  }finally{F.zu()}},

 'Fluselo-Daten löschen: Inhalte weg, Sperre und Probezeit bleiben gemerkt, Abo endet':async()=>{
  const k=await konto('plus');sql(`update fokus_access set stripe_customer='cus_1',stripe_subscription='sub_${k.uid}',note='Notiz' where uid='${k.uid}'`);
  await k.neu('profile',PROF);await k.neu('t_a',TASK('Geheim'));await k.rpc('fokus_cal_set',{p_neutral:false,p_tz:'Europe/Berlin'});
  sql(`insert into fokus_usage(uid,day,ai_calls) values('${k.uid}',current_date-1,3),('${k.uid}',current_date,2);insert into fokus_reports(uid,grund,text) values('${k.uid}','falsch','Meldung ${k.uid}')`);
  assert.equal((await k.rpc('fokus_delete_me')).s,204);
  assert.equal(sql(`select (select count(*) from fokus_items where owner='${k.uid}')+(select count(*) from fokus_cal where uid='${k.uid}')+(select count(*) from fokus_consents where uid='${k.uid}')`),'0');
  assert.equal(sql(`select string_agg(ai_calls::text,',') from fokus_usage where uid='${k.uid}'`),'2');
  assert.equal(sql(`select uid is null from fokus_reports where text='Meldung ${k.uid}'`),'t');
  assert.equal(sql(`select action from private.stripe_tasks where subscription_id='sub_${k.uid}'`),'cancel_now');
  const z=k.zugang();assert.equal(z.status,'ended');assert.deepEqual([z.plan_id,z.note,z.stripe_customer,z.stripe_subscription],[null,'',null,null]);
  // Gesperrt bleibt gesperrt
  const p=await konto(null,'paused');await p.rpc('fokus_delete_me');assert.equal(p.zugang().status,'paused');assert.equal((await p.rpc('fokus_my_access')).j.ok,false);
  // Neue Probezeit gibt es nicht noch mal, kostenlos geht es normal weiter
  sql(`update fokus_settings set value='true' where key='sales_live';update fokus_settings set value='false' where key='require_approval'`);
  try{const t=await konto('probe','trial');await t.rpc('fokus_delete_me');const m=(await t.rpc('fokus_my_access')).j;assert.equal(m.ok,false);assert.equal(m.status,'ended')}
  finally{sql(`update fokus_settings set value='false' where key='sales_live'`)}
  const g=await konto();await g.rpc('fokus_delete_me');assert.equal(g.zugang(),null);assert.equal((await g.rpc('fokus_my_access')).j.ok,true);
  assert.equal(sql(`select count(*) from private.stripe_tasks where subscription_id is null`),'0')},

 'Größe: normale Einträge gehen, riesige nicht':async()=>{
  const k=await konto();assert.equal((await k.neu('t_a',TASK('Groß',{steps:Array.from({length:60},()=>({t:'x'.repeat(90),d:false}))}))).s,201);
  assert.equal((await k.neu('t_b',TASK('x'.repeat(70000)))).s,400);assert.equal((await k.neu('t_'+'b'.repeat(80),TASK('x'))).s,400);
  sql(`insert into fokus_items(owner,id,data) select '${k.uid}','f_'||g,'{}' from generate_series(1,19999) g`);
  assert.equal((await k.neu('t_c',TASK('Zu viel'))).s,400);assert.equal((await k.api('fokus_items?id=eq.t_a',{data:TASK('Neu')},{method:'PATCH'})).s,204);
  sql(`delete from fokus_items where owner='${k.uid}'`)},

 'Live-Abgleich: das eigene zweite Gerät merkt es sofort, andere Konten hören nichts':async()=>{
  const a=await konto(),b=await konto();for(const k of [a,b])await k.neu('profile',PROF);await a.neu('t_a',TASK('Erste'));
  const A=await geraet(a),B=await geraet(b);await A.waitForSelector('.now');await warte(2500);
  // Beim zweiten Start zeigt die App sofort den Stand vom Gerät. Die Leitung muss auch dann stehen.
  await A.reload();await A.waitForSelector('.now');assert.equal(await A.evaluate(()=>window.fokusAccount.schnell),true);await warte(2500);
  // Fremder Kanal: abgelehnt. Eigener Kanal: nur ein leeres Signal.
  assert.notEqual(await lauschen(B,b,'fokus:'+a.uid,true),'SUBSCRIBED');
  const O=await br.newPage();await O.goto(BASE);await lauschen(O,b,'fokus:'+a.uid,false);
  const P=await br.newPage();await P.goto(BASE);await lauschen(P,b,'alles',false,'fokus_items');
  const E=await br.newPage();await E.goto(BASE);assert.equal(await lauschen(E,a,'fokus:'+a.uid,true),'SUBSCRIBED');await warte(1500);
  const t0=Date.now();await a.neu('t_neu',TASK('Vom anderen Gerät'));
  await bis(async()=>/Vom anderen Gerät/.test(await A.innerText('#view')),'Neue Aufgabe erscheint ohne Neuladen',6000);console.log('   nach',Date.now()-t0,'ms');
  await a.api('fokus_items?id=eq.t_neu',undefined,{method:'DELETE'});
  await bis(async()=>!/Vom anderen Gerät/.test(await A.innerText('#view')),'Gelöschte Aufgabe verschwindet',6000);await warte(1500);
  const eig=await E.evaluate(()=>window.__h);assert(eig.length>=2);assert.doesNotMatch(JSON.stringify(eig),/anderen Gerät|t_neu/);
  assert.deepEqual(await O.evaluate(()=>window.__h),[]);assert.deepEqual(await P.evaluate(()=>window.__h.filter(x=>x.table==='fokus_items')),[]);
  // Auch im eigenen Kanal darf niemand senden, nur der Server
  await E.evaluate(()=>window.__c.send({type:'broadcast',event:'neu',payload:{x:'gefälscht'}}).catch(()=>{}));await warte(800);
  assert.doesNotMatch(JSON.stringify(await E.evaluate(()=>window.__h)),/gefälscht/)},

 'Bezahlung: freigeschaltet wird, was bezahlt wurde':async()=>{
  const S='whsec_test';sql(`insert into fokus_intern values('stripe_webhook_secret','${S}') on conflict (k) do update set v=excluded.v`);
  const F=await funktion('fokus-stripe',4702,{STRIPE_SECRET_KEY:'sk_test_x'});let id=0;
  const melde=(type,object)=>{const b=JSON.stringify({id:'evt_'+(++id),object:'event',type,data:{object}}),t=Math.floor(Date.now()/1000);return F.ruf(b,{'stripe-signature':`t=${t},v1=${crypto.createHmac('sha256',S).update(t+'.'+b).digest('hex')}`}).then(async r=>[r.status,await r.text()])};
  const kauf=(k,plan,cent,x={})=>({id:'cs_'+(++id),metadata:{app:'wusel'},client_reference_id:k.uid+'__'+plan,payment_status:'paid',currency:'eur',amount_subtotal:cent,customer:'cus_x',subscription:'sub_'+id,...x}),FERTIG='checkout.session.completed';
  const tage=z=>Math.round((new Date(z.valid_until)-Date.now())/864e5);
  try{
    const k=await konto(),alt=k.zugang();assert.deepEqual(await melde(FERTIG,kauf(k,'basis',699)),[200,'ok']);let z=k.zugang();assert.equal(z.plan_id,'basis');assert.equal(z.status,'active');assert.equal(tage(z),33);assert.doesNotMatch(z.note,/prüfen/);
    // Paket im Link ausgetauscht: Basis bezahlt, Plus Jahr verlangt
    const m=await konto();await melde(FERTIG,kauf(m,'plus-jahr',699));z=m.zugang();assert.equal(z.plan_id,'basis');assert.equal(tage(z),33);
    const n=await konto();await melde(FERTIG,kauf(n,'plus',123));z=n.zugang();assert.equal(z.plan_id,'basis');assert.match(z.note,/passt zu keinem Paket/);
    // Lastschrift: erst nach dem Geldeingang
    const l=await konto();assert.deepEqual(await melde(FERTIG,kauf(l,'plus',1199,{payment_status:'unpaid'})),[200,'not paid yet']);assert.deepEqual(l.zugang(),{...alt,uid:l.uid});
    await melde('checkout.session.async_payment_succeeded',kauf(l,'plus',1199));assert.equal(l.zugang().plan_id,'plus');
    // Kauf aus DigiFit, falsche Unterschrift, gelöschtes Konto
    const d=await konto();await melde(FERTIG,kauf(d,'plus',1199,{metadata:{}}));assert.equal(d.zugang().plan_id,'gratis');
    assert.equal((await F.ruf('{}',{'stripe-signature':'t=1,v1=00'})).status,400);assert.deepEqual(await melde(FERTIG,kauf({uid:crypto.randomUUID()},'plus',1199)),[200,'no user']);
    // Verlängern, kündigen, und „Pausiert“ bleibt pausiert
    const sub=k.zugang().stripe_subscription,end=Math.floor(Date.now()/1000)+60*86400;await melde('invoice.paid',{subscription:sub,lines:{data:[{period:{end}}]}});assert.equal(tage(k.zugang()),62);
    sql(`update fokus_access set status='paused' where uid='${k.uid}'`);await melde('invoice.paid',{subscription:sub,lines:{data:[{period:{end}}]}});await melde('customer.subscription.deleted',{id:sub});assert.equal(k.zugang().status,'paused');
    await melde('customer.subscription.deleted',{id:l.zugang().stripe_subscription});assert.equal(l.zugang().status,'ended');assert.equal(l.zugang().stripe_subscription,null)
  }finally{F.zu()}},

 // Testerliste (fokus_testkauf.sql) und abgesicherter Stripe-Teil zusammen, vom ersten Bildschirm bis zum Löschen
 'Testkauf: Tester sieht Preise, kauft, kündigt und löscht, alle anderen merken nichts':async()=>{
  sql(`insert into fokus_intern values('stripe_webhook_secret','whsec_test') on conflict (k) do update set v=excluded.v;update fokus_settings set value='false' where key in ('sales_live','require_approval');update fokus_plans set checkout_url='https://buy.stripe.com/test_'||id where price_cents>0`);
  const F=await funktion('fokus-stripe',4703,{STRIPE_SECRET_KEY:'sk_test_x'}),C=await funktion('fokus-cancel',4704,{STRIPE_SECRET_KEY:'sk_test_x'});let id=0;
  const melde=(type,object)=>{const b=JSON.stringify({id:'evt_t'+(++id),object:'event',type,data:{object}}),t=Math.floor(Date.now()/1000);return F.ruf(b,{'stripe-signature':`t=${t},v1=${crypto.createHmac('sha256','whsec_test').update(t+'.'+b).digest('hex')}`}).then(r=>r.status)};
  const kauf=(ref,cent,sub)=>melde('checkout.session.completed',{id:'cs_t'+id,metadata:{app:'wusel'},client_reference_id:ref,payment_status:'paid',currency:'eur',amount_subtotal:cent,customer:'cus_x',subscription:sub});
  const auf=async k=>{const c=await br.newContext({viewport:{width:393,height:852},locale:'de-DE',serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(9000);await c.addInitScript(s=>{if(location.protocol!=='about:'&&!sessionStorage.da){sessionStorage.da=1;localStorage.setItem('sb-127-auth-token',s)}},JSON.stringify(k.ses));
    await c.route(API+'/functions/v1/fokus-cancel',async r=>{if(r.request().method()==='OPTIONS')return r.fulfill({status:200,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}});const x=await C.ruf('{}',{Authorization:r.request().headers().authorization});r.fulfill({status:x.status,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:await x.text()})});await p.goto(BASE);return p};
  const profil=async p=>{await p.click('[data-act=profile]');return p.evaluate(()=>{document.querySelectorAll('#layer details').forEach(d=>d.open=true);return document.querySelector('#layer').textContent})};
  try{
    const t=await konto(null,'ended'),n=await konto();sql(`update fokus_access set sales_tester=true where uid='${t.uid}'`);await t.neu('profile',PROF);await n.neu('profile',PROF);
    // Alle anderen: kostenlos, kein Preis, kein Kauf
    const N=await auf(n);await N.waitForSelector('#view h1');assert.equal((await n.rpc('fokus_my_access')).j.live,false);await N.close();
    const P=await auf(t);await P.waitForSelector('#gate .plan');assert.match(await P.innerText('#gate'),/6,99[\s\S]*Buchen/);const link=new URL(await P.locator('#gate a.buy').first().getAttribute('href'));
    assert.equal(link.origin+link.pathname,'https://buy.stripe.com/test_basis');assert.equal(link.searchParams.get('client_reference_id'),t.uid+'__basis');assert.equal(link.searchParams.get('prefilled_email'),t.email);
    // Kauf mit genau dem, was der Link mitgibt. Danach ist die App offen, KI erst nach Zustimmung
    assert.equal(await kauf(link.searchParams.get('client_reference_id'),699,'sub_gut'+t.uid),200);assert.equal(t.zugang().sales_tester,true,'Tester bleibt Tester');
    await P.click('#g-re');await P.waitForSelector('#g-kio');await P.click('#g-kio');await P.waitForSelector('#view h1');let m=(await t.rpc('fokus_my_access')).j;assert.deepEqual([m.ok,m.ki,m.abo,m.live,m.plan],[true,true,true,true,'basis']);
    // Kündigen über den Knopf in der App: bei Stripe zum Ende der bezahlten Zeit, der Zugang bleibt bis dahin
    await P.evaluate(()=>{const b=document.createElement('button');b.dataset.act='cancelsheet';document.querySelector('#view').append(b);b.click()});await P.click('[data-act=cancelgo]');await bis(async()=>/Kündigung eingegangen/.test(await P.innerText('#layer')),'Kündigung');assert.match(await P.innerText('#layer'),/Wirksam zum: 1\.1\.2100/);assert.doesNotMatch(await P.innerText('#layer'),/nicht automatisch gestoppt/);
    assert(t.zugang().cancel_requested_at);assert.equal((await t.rpc('fokus_my_access')).j.ok,true);
    // Ende des Abos: Tester sieht wieder die Preise und kann noch mal kaufen, die alte Kündigung gilt dann nicht mehr
    await melde('customer.subscription.deleted',{id:'sub_gut'+t.uid});m=(await t.rpc('fokus_my_access')).j;assert.deepEqual([m.ok,m.abo,m.live],[false,false,true]);await P.reload();await P.waitForSelector('#gate .plan');
    await kauf(t.uid+'__plus-jahr',9900,'sub_weg'+t.uid);let z=t.zugang();assert.deepEqual([z.plan_id,z.status,z.cancel_requested_at,z.sales_tester],['plus-jahr','active',null,true]);assert.doesNotMatch(z.note,/prüfen/);
    // Stripe kennt das Abo nicht: Die Kündigung ist trotzdem vermerkt, und die Person erfährt es
    const r=await(await C.ruf('{}',{Authorization:'Bearer '+t.ses.access_token})).json();assert.deepEqual([r.ok,r.stripe,r.until],[true,false,null]);assert.match(t.zugang().note,/NICHT beendet/);
    // Löschen beendet das Abo. Was Stripe danach noch meldet, legt nichts wieder an
    assert.equal((await t.rpc('fokus_delete_me')).s,204);assert.equal(sql(`select action from private.stripe_tasks where subscription_id='sub_weg${t.uid}'`),'cancel_now');assert.equal(await melde('customer.subscription.deleted',{id:'sub_weg'+t.uid}),200);z=t.zugang();assert.deepEqual([z.status,z.plan_id,z.stripe_subscription],['ended',null,null]);
    // Pausiert: kein Kauf anbieten, der dann doch nichts öffnet
    const s=await konto(null,'paused');sql(`update fokus_access set sales_tester=true where uid='${s.uid}'`);const Q=await auf(s);await Q.waitForSelector('#gate #g-re');assert.equal(await Q.locator('.buy').count(),0);assert.match(await Q.innerText('#gate'),/nicht freigeschaltet/);
    // Kostenloses Konto kauft über einen selbst gebauten Link: zählt als Kauf, sonst ändert sich für es nichts
    await kauf(n.uid+'__basis',699,'sub_gut'+n.uid);m=(await n.rpc('fokus_my_access')).j;assert.deepEqual([m.plan,m.ki,m.live],['basis',true,false]);await melde('customer.subscription.deleted',{id:'sub_gut'+n.uid});m=(await n.rpc('fokus_my_access')).j;assert.deepEqual([m.ok,m.plan,m.ki,m.abo],[true,'gratis',false,false]);
  }finally{F.zu();C.zu()}}
};
(async()=>{
  await new Promise(r=>srv.listen(4174,r));br=await chromium.launch();let n=0,schlecht=0;
  for(const [name,f] of Object.entries(T)){if(process.env.NUR&&!name.includes(process.env.NUR))continue;try{await f();n++;console.log('✓',name)}catch(e){schlecht++;console.log('✗',name,'\n ',e.stack||e)}}
  await br.close();srv.close();console.log(n+' Tests bestanden'+(schlecht?', '+schlecht+' nicht':''));process.exit(schlecht?1:0)})();
