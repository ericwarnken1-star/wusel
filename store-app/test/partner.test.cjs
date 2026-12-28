/* Partner-Modus mit echten Konten auf einem echten Supabase-Server, der nur auf diesem Rechner läuft.
   Erst store-app/test/partner-server.sh starten, dann node store-app/test/partner.test.cjs [Bildordner]. NUR=Wort startet einzelne Tests. */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{execFileSync}=require('child_process');
const D=process.env.FLUSELO_TESTSERVER||'/tmp/fluselo-testserver';
if(!fs.existsSync(D+'/status.json')){console.log('Übersprungen: Der Testserver läuft nicht (store-app/test/partner-server.sh).');process.exit(0)}
const ST=JSON.parse(fs.readFileSync(D+'/status.json','utf8')),API=ST.API_URL,KEY=ST.PUBLISHABLE_KEY,SECRET=ST.SECRET_KEY,MAIL=ST.MAILPIT_URL||ST.INBUCKET_URL;
assert(/^http:\/\/(127\.0\.0\.1|localhost):/.test(API),'Nur gegen den Testserver auf diesem Rechner');
const DB=execFileSync('docker',['ps','--format','{{.Names}}']).toString().split('\n').find(x=>x.startsWith('supabase_db_'));
const sql=q=>execFileSync('docker',['exec',DB,'psql','-U','postgres','-v','ON_ERROR_STOP=1','-Atqc',q]).toString().trim();
const W=path.join(__dirname,'../../wusel-app'),BASE='http://localhost:4173/',BILD=process.argv[2];
const MIME={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
// Dieselbe Schutzschicht wie online, nur mit der Adresse vom Testserver
const CSP=/Content-Security-Policy: (.+)/.exec(fs.readFileSync(path.join(W,'_headers'),'utf8'))[1].replace(/https:\/\/\w+\.supabase\.co/g,API).replace(/wss:\/\/\w+\.supabase\.co/g,API.replace('http','ws'));
const srv=http.createServer((q,a)=>{const u=decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html');
  if(u==='/config.js'){a.writeHead(200,{'content-type':MIME.js});return a.end(`window.FOKUS_CFG={url:'${API}',key:'${KEY}'};`)}
  fs.readFile(path.join(W,u),(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-security-policy':CSP,'content-type':MIME[u.split('.').pop()]||'application/octet-stream'});a.end(d)})});
const PW='geheim-Test-1',warte=ms=>new Promise(r=>setTimeout(r,ms));
const bis=async(f,t,ms=9000)=>{const e=Date.now()+ms;let x;for(;;){try{x=await f();if(x)return x}catch(z){x=z}if(Date.now()>e)assert.fail(t+' (zuletzt: '+String(x).slice(0,200)+')');await warte(150)}};
const ruf=async(tok,pfad,o={})=>{const r=await fetch(API+pfad,{...o,headers:{apikey:KEY,Authorization:'Bearer '+tok,'Content-Type':'application/json',...(o.headers||{})}}),t=await r.text();let j=null;try{j=JSON.parse(t)}catch{}return {s:r.status,j}};
const PROF={kind:'profile',xp:0,spent:0,goal:100,stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},rewards:[],lastOpen:'2099-01-01',einst:1,teile:{}};
const TASK=(title,x={})=>({kind:'task',title,steps:[],prio:'mid',mins:15,slot:'',plan:'today',done:false,created:1,...x});
let nr=0;const adresse=n=>n.toLowerCase()+Date.now()+(nr++)+'@example.org';
// Fertiges Konto: bestätigt, freigeschaltet, mit Profil
async function konto(name,items={},prof={}){
  const email=adresse(name||'x'),post=(p,k,b)=>fetch(API+p,{method:'POST',headers:{apikey:k,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json());
  const uid=(await post('/auth/v1/admin/users',SECRET,{email,password:PW,email_confirm:true})).id;
  sql(`insert into fokus_access(uid,plan_id,status) values('${uid}','gratis','active');insert into fokus_consents(uid,kind,version) values('${uid}','art9','t')`);
  const ses=await post('/auth/v1/token?grant_type=password',KEY,{email,password:PW}),k={uid,email,ses,name,api:(p,o)=>ruf(ses.access_token,'/rest/v1/'+p,o)};
  k.neu=(t,b,h)=>k.api(t,{method:'POST',headers:h,body:JSON.stringify(b)});k.rpc=(n,a={})=>k.neu('rpc/'+n,a);
  assert.equal((await k.neu('fokus_items',Object.entries({profile:{...PROF,name,...prof},...items}).map(([id,data])=>({owner:uid,id,data})))).s,201);
  k.item=id=>{const x=sql(`select data from fokus_items where owner='${uid}' and id='${id}'`);return x?JSON.parse(x):null};
  k.aufgaben=()=>JSON.parse(sql(`select coalesce(jsonb_agg(data order by data->>'title'),'[]') from fokus_items where owner='${uid}' and data->>'kind'='task'`));
  return k}
const paar=async(a,b)=>{const r=await b.rpc('fokus_invite_use',{p_code:(await a.rpc('fokus_invite_new')).j.code,p_ok:true});assert.equal(r.j.s,'paired')};
let br;
async function geraet(k){const c=await br.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block'}),p=await c.newPage(),g={c,p,k,fehler:[]};
  await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:BASE.slice(0,-1)});p.setDefaultTimeout(9000);p.on('pageerror',e=>g.fehler.push(e.message));
  await c.addInitScript(s=>{if(location.protocol==='about:')return;window.__t=[];new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('toast'))window.__t.push(n.textContent)}))).observe(document,{childList:true,subtree:true});
    if(s&&!sessionStorage.da){sessionStorage.da=1;localStorage.setItem('sb-127-auth-token',s)}},k?JSON.stringify(k.ses):'');
  g.los=async(h='')=>{await p.goto('about:blank');await p.goto(BASE+h);await p.waitForSelector('#view h1')};
  g.tab=async()=>{await p.evaluate(()=>{const b=document.querySelector('#nav-partner');b.style.display='';b.click()});await warte(150)};
  g.txt=()=>p.innerText('#view');g.sagt=(re,t)=>bis(()=>p.evaluate(s=>window.__t.find(x=>new RegExp(s).test(x)),re.source),t||'Meldung '+re);
  g.sieht=(re,t)=>bis(async()=>re.test(await g.txt()),t||'Ansicht zeigt '+re);g.sofort=()=>p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
  g.foto=async n=>{if(BILD)await p.screenshot({path:path.join(BILD,n+'.png'),fullPage:true})};
  g.zu=async()=>{assert.deepEqual(g.fehler,[]);await c.close()};return g}
async function anmelden(g,mail){const p=g.p;await p.click('[data-zu=neu]');await p.fill('#g-mail',mail);await p.fill('#g-pw',PW);await p.check('#g-agb');await p.check('#g-art9');await p.click('form [type=submit]');await p.waitForSelector('#g-fertig');
  return bis(async()=>{const l=await(await fetch(`${MAIL}/api/v1/search?query=${encodeURIComponent('to:"'+mail+'"')}`)).json();if(!l.messages.length)return;
    return /href="([^"]+verify[^"]+)"/.exec((await(await fetch(`${MAIL}/api/v1/message/${l.messages[0].ID}`)).json()).HTML)[1].replace(/&amp;/g,'&')},'Mail an '+mail)}

const T={
 'Einladung: neues Konto ohne Wartezeit, Mail in einem anderen Browser, verbinden mit Namen':async()=>{
  sql(`update fokus_settings set value='true' where key='require_approval'`);
  const a=await konto('Anna'),A=await geraet(a);await A.los();await A.p.click('[data-act=profile]');await A.p.click('#layer [data-act=tab][data-id=partner]');await A.foto('1-einladen');
  await A.p.click('[data-act=invsend]');await A.sagt(/Kopiert/);const text=await A.p.evaluate(()=>navigator.clipboard.readText()),link=/http\S+/.exec(text)[0];await A.foto('2-einladung-offen');
  assert.match(text,/[A-Z2-9]{4}-[A-Z2-9]{4}/);assert.doesNotMatch(text,/Anna/);
  // Nach dem Neuladen steht die offene Einladung noch da, mit demselben Code
  await A.los();await bis(()=>A.p.isVisible('#nav-partner'),'Partner-Tab bei offener Einladung');await A.tab();assert.equal((await A.p.innerText('#inv-c')).replace('-',''),link.slice(-8));
  const B1=await geraet(),B2=await geraet(),mail=adresse('ben');await B1.p.goto(link);assert.match(await B1.p.innerText('#gate'),/Du bist eingeladen/);
  const best=await anmelden(B1,mail);await B2.p.goto(best);await B2.p.waitForSelector('#ein-n');await B2.p.click('[data-act=einskip]');
  await B2.p.waitForSelector('[data-act=invok]');assert.match(await B2.p.innerText('#layer'),/Mit Anna verbinden/);await B2.foto('3-verbinden');
  await B2.p.fill('#inv-n2','Ben');await B2.p.click('[data-act=invok]');await B2.sieht(/Anna[\s\S]*Verbindung trennen/);await B2.sagt(/mit Anna verbunden/);await B2.foto('4-verbunden');
  await A.sagt(/mit Ben verbunden/);await A.sieht(/Ben/);
  const bu=sql(`select id from auth.users where email='${mail}'`);assert.equal(sql(`select status||plan_id from fokus_access where uid='${bu}'`),'activegratis');
  await bis(()=>sql(`select coalesce(raw_user_meta_data->>'einladung','leer') from auth.users where id='${bu}'`)==='leer','Code am Konto vergessen');
  await A.zu();await B1.zu();await B2.zu()},
 'Einladung: ohne Code wartet ein neues Konto weiter, mit Code geht es los, ein Code öffnet nur eins':async()=>{
  const a=await konto('Anna'),code=(await a.rpc('fokus_invite_new')).j.code,neu=async()=>{const k=await konto('Neu');sql(`update fokus_access set status='pending',plan_id=null where uid='${k.uid}'`);return k};
  const b=await neu(),c=await neu(),B=await geraet(b);await B.p.goto(BASE);await B.p.waitForSelector('#g-code');assert.match(await B.p.innerText('#gate'),/Fast geschafft/);await B.foto('5-warten');
  await B.p.fill('#g-code','ABCD-2345');await B.p.click('#g-einl button');await bis(async()=>/passt nicht/.test(await B.p.innerText('#g-msg')),'Falscher Code');
  await B.p.fill('#g-code',code.toLowerCase());await B.p.click('#g-einl button');await B.p.waitForSelector('[data-act=invok]');
  assert.equal((await c.rpc('fokus_invite_join',{p_code:code})).j,'invalid');assert.equal((await b.rpc('fokus_invite_join',{p_code:code})).j,'no_access');
  sql(`update fokus_access set status='paused' where uid='${c.uid}'`);const n=(await a.rpc('fokus_invite_new',{p_new:true})).j.code;assert.equal((await c.rpc('fokus_invite_join',{p_code:n})).j,'no_access','Pausiert bleibt pausiert');
  // Höchstens fünf Konten in 30 Tagen, auch wenn die neuen Konten wieder gelöscht werden
  sql(`insert into fokus_invite_joins(code,von) select 'T'||g||left('${a.uid}',6),'${a.uid}' from generate_series(1,4) g; delete from auth.users where id='${b.uid}'`);
  const d=await neu();assert.equal((await d.rpc('fokus_invite_join',{p_code:n})).j,'voll');await B.c.close()},
 'Link bei offener App, im Funkloch, ein zweites Mal und der eigene':async()=>{
  const a=await konto('Anna'),b=await konto('Ben'),code=(await a.rpc('fokus_invite_new')).j.code,B=await geraet(b),p=B.p;await B.los();await warte(500);
  await p.route('**/rpc/fokus_invite_use',r=>r.abort());await p.evaluate(c=>{location.hash='partner='+c},code);await B.sagt(/geht nicht verloren/);
  await p.unroute('**/rpc/fokus_invite_use');await B.los();await p.waitForSelector('[data-act=invok]');
  // Daneben getippt: fragt in dieser Sitzung nicht noch mal, beim nächsten Start schon
  await p.mouse.click(20,20);await warte(4500);assert.equal(await p.locator('[data-act=invok]').count(),0);await B.los();await p.click('[data-act=invok]');await B.sagt(/mit Anna verbunden/);
  await B.los('#partner='+code);await B.sagt(/schon mit Anna verbunden/);await B.sieht(/Verbindung trennen/);
  const c=await konto('Cora'),C=await geraet(c),eig=(await c.rpc('fokus_invite_new')).j.code;await C.los('#partner='+eig);await C.sagt(/dein eigener Code/);
  await C.los('#partner='+(await (await konto('Dana')).rpc('fokus_invite_new')).j.code);await C.p.click('[data-act=invno]');await C.los();await warte(4500);assert.equal(await C.p.locator('[data-act=invok]').count(),0,'Nein danke gilt');await B.zu();await C.zu()},
 'Teilen: Liste mit 36 Sachen, gleichzeitig abhaken, Funkloch, Punkte für beide':async()=>{
  const a=await konto('Anna',{t_a:TASK('Wocheneinkauf',{einkauf:true,slot:'18:00',steps:Array.from({length:36},(_,i)=>({t:'Sache '+(i+1),d:i===0}))}),t_g:TASK('Geheime Aufgabe')}),b=await konto('Ben',{t_b:TASK('Bens Geheimnis')});await paar(a,b);
  const A=await geraet(a),B=await geraet(b);await Promise.all([A.los(),B.los()]);await A.sagt(/verbunden/);await B.sagt(/verbunden/);
  await A.p.click('.open-btn[data-id=t_a]');await A.p.click('[data-act=mehr][data-id=t_a]');await A.p.click('[data-act=shshare]');assert.match(await A.p.innerText('#layer'),/und 28 weitere/);await A.foto('6-teilen');await A.p.click('[data-act=shgo]');await A.sagt(/gehört sie euch/);
  const id=await bis(()=>sql(`select id from fokus_shared where creator='${a.uid}'`),'Geteilt'),st=()=>JSON.parse(sql(`select steps from fokus_shared where id='${id}'`)),zeile=(g,t)=>g.p.locator('[data-act=shstep]').filter({hasText:new RegExp('^\\s*'+t+'$')});
  assert.equal(st().length,36);await bis(()=>a.aufgaben().map(t=>t.title).join()==='Geheime Aufgabe','Original ist weg');
  await B.tab();await B.sieht(/Wocheneinkauf/);assert.doesNotMatch(await B.txt(),/Geheime/);await B.p.click(`.open-btn[data-id="sh${id}"]`);await B.p.waitForSelector('[data-act=shstep]');assert.equal(await B.p.locator('[data-act=shclaim]').count(),0);
  await Promise.all([zeile(A,'Sache 3').click(),zeile(B,'Sache 4').click()]);await bis(()=>st().filter(s=>s.d).length===3,'Beide Häkchen zählen');
  // Viermal schnell getippt: am Ende gilt der letzte Tipp
  for(let i=0;i<4;i++)await zeile(B,'Sache 8').click();await warte(1500);assert.equal(st()[7].d,false);
  // Funkloch: abgehakt und ergänzt, neu geladen, nichts verloren und nichts doppelt
  await B.c.route(API+'/**',r=>r.abort());await zeile(B,'Sache 5').click();await B.sagt(/Gerade kein Netz/);await B.p.fill('#shs-'+id,'Eier, Hefe');await B.p.press('#shs-'+id,'Enter');await warte(400);
  await zeile(B,'Eier').waitFor();assert.equal(st().length,36);await B.foto('7-funkloch');
  await B.los();await B.p.waitForFunction(()=>getComputedStyle(document.querySelector('#nav-partner')).display!=='none',null,{timeout:20000});await B.tab();await B.sieht(/Wocheneinkauf/,'Liste ist auch ohne Netz da');
  await B.c.unroute(API+'/**');await B.p.evaluate(()=>dispatchEvent(new Event('online')));await bis(()=>st().length===38&&st()[4].d,'Nachgetragen',45000);assert.equal(st().filter(s=>/Eier|Hefe/.test(s.t)).length,2);
  await B.p.click(`[data-act=shdone][data-id="${id}"]`);await A.sagt(/Ben hat „Wocheneinkauf“ abgehakt/);await bis(()=>a.item('profile').xp===25&&b.item('profile').xp===25,'Punkte für beide, je einmal');
  await A.zu();await B.zu()},
 'Gemeinsame Aufgabe und Einkaufsliste direkt anlegen, Schritte übernehmen':async()=>{
  const a=await konto('Anna'),b=await konto('Ben');await paar(a,b);const A=await geraet(a),B=await geraet(b);await Promise.all([A.los(),B.los()]);await A.sagt(/verbunden/);await A.tab();
  const neu=async(g,t)=>{await g.p.fill('#shn-in',t);await g.p.press('#shn-in','Enter')};
  await neu(A,'Keller aufräumen');await A.sieht(/Keller aufräumen/);await neu(A,'Einkaufen: Milch, Brot');await A.sieht(/0\/2 Sachen/);await neu(A,'Einkaufen: Eier');await A.sieht(/0\/3 Sachen/);assert.equal(sql(`select count(*) from fokus_shared where creator='${a.uid}'`),'2');
  const id=sql(`select id from fokus_shared where creator='${a.uid}' and not einkauf`);await A.p.click(`.open-btn[data-id="sh${id}"]`);await A.p.fill('#shs-'+id,'Kisten holen');await A.p.press('#shs-'+id,'Enter');
  await B.tab();await B.sieht(/0\/1 Schritte/);await B.p.click(`.open-btn[data-id="sh${id}"]`);await B.p.click('[data-act=shclaim]');await bis(async()=>await A.p.locator('.task .pill',{hasText:'Ben'}).count()===1,'Anna sieht, dass Ben es macht');await A.foto('8-gemeinsam');
  // Ben ist im Fokus: Anna kann auf der Startseite mitmachen
  await b.neu('fokus_people',{uid:b.uid,data:{name:'Ben',focusUntil:Date.now()+12*60e3,at:Date.now()}},{Prefer:'resolution=merge-duplicates'});await A.p.click('#nav [data-id=today]');await A.sieht(/Ben ist gerade im Fokus/);await A.foto('9-mitmachen');
  await A.p.click('[data-act=join]');assert.match(await A.p.innerText('#ftime'),/^1[12]:/);await A.zu();await B.zu()},
 'Grüße: kommen an, gelten als gelesen, höchstens 30 pro Stunde, Mitteilung nur mit Erlaubnis':async()=>{
  const a=await konto('Anna'),b=await konto('Ben');await paar(a,b);const A=await geraet(a);await A.los();await A.sagt(/verbunden/);
  const g=(t,x={})=>b.neu('fokus_cheers',{to_uid:a.uid,data:{text:t,name:'Ben',at:1,from:a.uid,...x}}),rem=()=>sql(`select coalesce(string_agg(key||':'||title||':'||body,'|' order by key),'') from fokus_reminders where key like 'partner%' and uid='${a.uid}'`);
  assert.equal((await g('Stark gemacht')).s,201);await A.sagt(/Ben: Stark gemacht/);assert.equal(await A.p.innerText('#nav-partner .dot'),'1');assert.equal(rem(),'','Ohne Mitteilungen wird nichts abgelegt');
  sql(`insert into fokus_push_subs(uid,endpoint,p256dh,auth) values('${a.uid}','https://example.org/${a.uid}','x','y')`);await g('Eins');
  // Auch nach vielen verschickten Grüßen kommt der nächste noch an
  sql(`update fokus_reminders set sent_at=now(),versuche=12 where uid='${a.uid}'`);await g('Zwei');assert.equal(rem(),'partner_gruss:Ben:Zwei');assert.equal(sql(`select versuche||' '||(sent_at is null) from fokus_reminders where key='partner_gruss' and uid='${a.uid}'`),'0 true');
  await bis(async()=>await A.p.innerText('#nav-partner .dot')==='3','Drei ungelesen');await A.tab();await A.sieht(/Für dich[\s\S]*Zwei/);await bis(()=>rem()==='','Gelesen heißt keine Mitteilung mehr');await A.foto('10-gruesse');
  await g('Während ich hinschaue');await A.sieht(/Während ich hinschaue/);await A.p.click('#nav [data-id=today]');await warte(500);assert.equal(await A.p.locator('#nav-partner .dot').count(),0,'Schon gesehen');
  await a.api('fokus_items?id=eq.profile',{method:'PATCH',body:JSON.stringify({data:{...a.item('profile'),partnerPush:false}})});sql(`delete from fokus_reminders where uid='${a.uid}'`);await g('Leise');assert.equal(rem(),'','Abgeschaltet');
  const r=await Promise.all(Array.from({length:40},()=>g('Spam')));assert.equal(sql(`select count(*) from fokus_cheers where from_uid='${b.uid}'`),'30');assert(r.some(x=>x.j&&x.j.message==='slow_down'));assert.equal(sql(`select count(*) from fokus_cheers where data->>'from'<>from_uid::text and from_uid='${b.uid}'`),'0');
  await A.c.close()},
 'Trennen: beide sehen nichts mehr, Geteiltes kommt zurück, neue Verbindung mit jemand anderem':async()=>{
  const a=await konto('Anna',{t_a:TASK('Kueche streichen',{slot:'18:00',color:3,steps:[{t:'Farbe kaufen',d:true},{t:'Abkleben',d:false}]})}),b=await konto('Ben');await paar(a,b);
  const A=await geraet(a),B=await geraet(b);await Promise.all([A.los(),B.los()]);await A.sagt(/verbunden/);await B.sagt(/verbunden/);
  await A.p.click('.open-btn[data-id=t_a]');await A.p.click('[data-act=mehr][data-id=t_a]');await A.p.click('[data-act=shshare]');await A.p.click('[data-act=shgo]');await A.sagt(/gehört sie euch/);
  await b.rpc('fokus_shared_new',{p_partner:a.uid,p_title:'Von Ben',p_mins:10});await b.neu('fokus_cheers',{to_uid:a.uid,data:{text:'Alter Gruss',name:'Ben'}});await A.sieht(/Von Ben/);await A.sieht(/Alter Gruss/);
  await B.tab();await B.p.click('[data-act=unpair]');assert.match(await B.p.innerText('#layer'),/Aufgaben von Anna verschwinden/);await B.p.click('[data-act=unpairgo]');await B.sagt(/Getrennt/);
  await bis(()=>b.aufgaben().map(t=>t.title).join()==='Von Ben','Bens Aufgabe ist wieder privat');await A.sofort();await A.sagt(/nicht mehr verbunden.*liegt wieder nur bei dir/);
  const t=await bis(()=>a.aufgaben()[0],'Annas Aufgabe ist zurück');assert.deepEqual([t.title,t.slot,t.color,t.done,t.steps],['Kueche streichen','18:00',3,false,[{t:'Farbe kaufen',d:true},{t:'Abkleben',d:false}]]);
  await bis(()=>sql(`select count(*) from fokus_shared where creator in ('${a.uid}','${b.uid}')`)==='0','Nichts Geteiltes übrig');await A.tab();const x=await A.txt();assert.match(x,/Partner einladen/);assert.doesNotMatch(x,/Von Ben|Alter Gruss|Kueche/);await A.foto('11-getrennt');
  assert.equal((await b.api('fokus_people?uid=eq.'+a.uid)).j.length,0);assert.equal((await b.neu('fokus_cheers',{to_uid:a.uid,data:{text:'x'}})).s,403);
  const c=await konto('Cora');await paar(c,a);await A.sofort();await A.sagt(/mit Cora verbunden/);await A.sieht(/Cora/);assert.equal(a.aufgaben().length,1);await A.zu();await B.zu()},
 'Ohne Namen, ohne geteilten Fortschritt und mit kaputten Daten bleibt die Ansicht heil':async()=>{
  const a=await konto('Anna'),b=await konto('',{},{});await paar(a,b);const A=await geraet(a),X='<img src=x onerror=window.boese=1>';await A.los();await A.sagt(/mit deinem Partner verbunden/);await A.tab();await A.sieht(/Dein Partner[\s\S]*kein Fortschritt/);
  for(const d of [{name:'Ich',day:'x'},{name:X,done:X,total:X,xp:X,level:X,day:X,hue:X,focusUntil:X,at:X},{name:5},{name:{a:1}},{name:null}]){assert((await b.neu('fokus_people',{uid:b.uid,data:d},{Prefer:'resolution=merge-duplicates'})).s<300);await warte(700);await A.sieht(/Aufmuntern[\s\S]*Verbindung trennen/)}
  assert.match(await A.txt(),/Dein Partner/);for(const d of [[1],'text',{name:'x'.repeat(3000)}])assert.equal((await b.neu('fokus_people',{uid:b.uid,data:d},{Prefer:'resolution=merge-duplicates'})).s,400);
  for(const d of [{text:X,name:X},{text:{a:1},name:5},'nur text',{},null])await b.neu('fokus_cheers',{to_uid:a.uid,data:d});await b.rpc('fokus_shared_new',{p_partner:a.uid,p_title:X,p_mins:5,p_steps:[{t:X}]});const id=sql(`select id from fokus_shared where creator='${b.uid}'`);await b.rpc('fokus_shared_act',{p_id:id,p_act:'add',p_step:'"><img src=x',p_val:'z'});
  await A.sieht(/<img src=x/);await A.p.click('[data-act=toggle].open-btn');await warte(500);assert.equal(await A.p.evaluate(()=>window.boese||document.querySelectorAll('img[src=x]').length),0);
  assert.doesNotMatch(await A.txt(),/undefined|Jemand|null/);await A.zu()},
 'Löschen: Verbindung und Gemeinsames sind weg, die eigene Aufgabe kommt zurück':async()=>{
  const a=await konto('Anna'),b=await konto('Ben');await paar(a,b);await a.rpc('fokus_shared_new',{p_partner:b.uid,p_title:'Von Anna',p_mins:10});await b.rpc('fokus_shared_new',{p_partner:a.uid,p_title:'Von Ben',p_mins:10});
  const A=await geraet(a);await A.los();await A.tab();await A.sieht(/Von Ben/);assert.equal((await b.rpc('fokus_delete_me')).s,204);await A.sofort();await A.sagt(/nicht mehr verbunden/);await bis(()=>a.aufgaben().map(t=>t.title).join()==='Von Anna','Zurück');
  assert.equal(sql(`select (select count(*) from fokus_pairs where '${b.uid}' in (uid,partner))+(select count(*) from fokus_shared where '${b.uid}' in (creator,partner))+(select count(*) from fokus_people where uid='${b.uid}')`),'0');await A.zu()},
 'Zugriff: Dritte und Partner kommen an nichts, was nicht geteilt ist':async()=>{
  const a=await konto('Anna',{t_g:TASK('Geheim')}),b=await konto('Ben'),c=await konto('Cem');await paar(a,b);const id=(await a.rpc('fokus_shared_new',{p_partner:b.uid,p_title:'Geteilt',p_mins:5})).j,leer=async(k,q)=>assert.deepEqual((await k.api(q)).j,[],q);
  await a.neu('fokus_people',{uid:a.uid,data:{name:'Anna'}});await leer(b,'fokus_items?owner=eq.'+a.uid);await leer(c,'fokus_people?uid=eq.'+a.uid);await leer(c,'fokus_shared');
  for(const t of ['fokus_pairs','fokus_invites','fokus_invite_tries','fokus_invite_joins'])assert.equal((await b.api(t)).s,403,t);
  assert.equal((await c.rpc('fokus_shared_act',{p_id:id,p_act:'done',p_val:'1'})).j.message,'not_found');assert.equal((await c.rpc('fokus_shared_new',{p_partner:a.uid,p_title:'x',p_mins:5})).j.message,'not_paired');assert.equal((await c.neu('fokus_cheers',{to_uid:a.uid,data:{text:'x'}})).s,403);
  for(const [n,arg] of [['fokus_partner_push',{p_to:a.uid,p_key:'x',p_title:'x',p_body:'x'}]])assert((await b.rpc(n,arg)).s>=400,n);
  await b.api('fokus_shared?id=eq.'+id,{method:'DELETE'});assert.equal(sql(`select count(*) from fokus_shared where id='${id}'`),'1');assert.equal((await b.neu('fokus_cheers',{to_uid:a.uid,from_uid:a.uid,data:{text:'x'}})).s,403);
  const l=[];for(let i=0;i<11;i++)l.push((await c.rpc('fokus_invite_use',{p_code:'AAAAAAA'+'BCDEFGHJKLM'[i]})).j.s);assert.deepEqual([l[9],l[10]],['invalid','slow_down']);
  // Beide lösen gleichzeitig den Code des anderen ein, eine dritte Person auch: genau ein Paar
  const [d,e,f]=await Promise.all(['D','E','F'].map(n=>konto(n))),cd=(await d.rpc('fokus_invite_new')).j.code,ce=(await e.rpc('fokus_invite_new')).j.code;await Promise.all([d.rpc('fokus_invite_use',{p_code:ce,p_ok:true}),e.rpc('fokus_invite_use',{p_code:cd,p_ok:true}),f.rpc('fokus_invite_use',{p_code:cd,p_ok:true})]);
  assert.equal(sql(`select count(*) from fokus_pairs where uid in ('${d.uid}','${e.uid}','${f.uid}')`),'2')},
};
(async()=>{
  sql(`update fokus_settings set value=case key when 'sales_live' then 'false' else 'true' end::jsonb where key in ('sales_live','require_approval')`);
  await new Promise(r=>srv.listen(4173,r));br=await chromium.launch();if(BILD)fs.mkdirSync(BILD,{recursive:true});
  const l=Object.entries(T).filter(([n])=>!process.env.NUR||n.includes(process.env.NUR));let f=0;
  // Jeder Test hat eigene Konten, deshalb laufen immer drei nebeneinander
  const einer=async()=>{for(let x;x=l.shift();){try{await x[1]();console.log('✓',x[0])}catch(e){f++;console.log('✗',x[0]+'\n ',String(e.stack).split('\n').slice(0,6).join('\n  '))}}};
  await Promise.all([einer(),einer(),einer()]);await br.close();srv.close();console.log(f?f+' fehlgeschlagen':'Partner-Modus: alles in Ordnung');process.exit(f?1:0)})();
