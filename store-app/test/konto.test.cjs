/* Konto von Anfang bis Ende mit echten Konten auf einem echten Supabase-Server, der nur auf diesem Rechner läuft.
   Erst store-app/test/partner-server.sh starten, dann node store-app/test/konto.test.cjs [Bildordner]. NUR=Wort startet einzelne Tests. */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{execFileSync}=require('child_process');
const D=process.env.FLUSELO_TESTSERVER||'/tmp/fluselo-testserver';
if(!fs.existsSync(D+'/status.json')){console.log('Übersprungen: Der Testserver läuft nicht (store-app/test/partner-server.sh).');process.exit(0)}
const ST=JSON.parse(fs.readFileSync(D+'/status.json','utf8')),API=ST.API_URL,KEY=ST.PUBLISHABLE_KEY,SECRET=ST.SECRET_KEY,MAIL=ST.MAILPIT_URL||ST.INBUCKET_URL;
assert(/^http:\/\/(127\.0\.0\.1|localhost):/.test(API),'Nur gegen den Testserver auf diesem Rechner');
const DB=execFileSync('docker',['ps','--format','{{.Names}}']).toString().split('\n').find(x=>x.startsWith('supabase_db_'));
const sql=q=>execFileSync('docker',['exec',DB,'psql','-U','postgres','-v','ON_ERROR_STOP=1','-Atqc',q]).toString().trim();
// Port 4173, weil nur diese Adresse in den Mails erlaubt ist (partner-server.sh). Deshalb nicht gleichzeitig mit partner.test.cjs starten.
const W=path.join(__dirname,'../../wusel-app'),BASE='http://localhost:4173/',BILD=process.argv[2],TOK='sb-127-auth-token';
const MIME={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
const srv=http.createServer((q,a)=>{const u=decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html');
  if(u==='/config.js'){a.writeHead(200,{'content-type':MIME.js});return a.end(`window.FOKUS_CFG={url:'${API}',key:'${KEY}'};`)}
  fs.readFile(path.join(W,u),(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':MIME[u.split('.').pop()]||'application/octet-stream'});a.end(d)})});
const PW='geheim-Test-1',warte=ms=>new Promise(r=>setTimeout(r,ms));
const bis=async(f,t,ms=9000)=>{const e=Date.now()+ms;let x;for(;;){try{x=await f();if(x)return x}catch(z){x=z}if(Date.now()>e)assert.fail(t+' (zuletzt: '+String(x).slice(0,300)+')');await warte(150)}};
const PROF={kind:'profile',name:'Test',xp:0,spent:0,goal:100,stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},rewards:[],lastOpen:'2099-01-01',einst:1,teile:{}};
const TASK=(title,x={})=>({kind:'task',title,steps:[],prio:'mid',mins:15,slot:'',plan:'today',done:false,created:1,...x});
const post=(p,k,b)=>fetch(API+p,{method:'POST',headers:{apikey:k,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json());
let nr=0;const adresse=n=>n+Date.now()+(nr++)+'@example.org';
async function konto(items={},{zugang=true,ja=true}={}){
  const email=adresse('konto'),uid=(await post('/auth/v1/admin/users',SECRET,{email,password:PW,email_confirm:true})).id;
  if(zugang)sql(`insert into fokus_access(uid,plan_id,status) values('${uid}','gratis','active')`);
  if(ja)sql(`insert into fokus_consents(uid,kind,version) values('${uid}','art9','t'),('${uid}','agb_datenschutz','t')`);
  const ses=await post('/auth/v1/token?grant_type=password',KEY,{email,password:PW}),k={uid,email,ses};
  k.api=async(t,o={})=>{const r=await fetch(API+'/rest/v1/'+t,{...o,headers:{apikey:KEY,Authorization:'Bearer '+ses.access_token,'Content-Type':'application/json',...(o.headers||{})}}),x=await r.text();let j=null;try{j=JSON.parse(x)}catch{}return {s:r.status,j}};
  k.neu=(t,b)=>k.api(t,{method:'POST',body:JSON.stringify(b)});k.rpc=(n,a={})=>k.neu('rpc/'+n,a);
  for(const [id,data] of Object.entries(items))assert.equal((await k.neu('fokus_items',{owner:uid,id,data})).s,201);
  k.item=id=>{const x=sql(`select data from fokus_items where owner='${uid}' and id='${id}'`);return x?JSON.parse(x):null};
  k.titel=()=>sql(`select coalesce(string_agg(data->>'title','|' order by data->>'title'),'') from fokus_items where owner='${uid}' and data->>'kind'='task'`);
  return k}
let br;
async function geraet(k){const c=await br.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block'}),p=await c.newPage(),g={c,p,fehler:[],starts:0};
  p.setDefaultTimeout(9000);p.on('pageerror',e=>g.fehler.push(e.message));p.on('framenavigated',f=>{if(f===p.mainFrame())g.starts++});
  if(k)await c.addInitScript(([t,s])=>{if(location.protocol!=='about:'&&!sessionStorage.da){sessionStorage.da=1;localStorage.setItem(t,s)}},[TOK,JSON.stringify(k.ses)]);
  g.auf=async(h='')=>{await p.goto('about:blank');await p.goto(BASE+h)};g.los=async h=>{await g.auf(h);await p.waitForSelector('#view h1')};
  g.gate=()=>p.innerText('#gate');g.txt=()=>p.innerText('#view');g.seite=(re,t)=>bis(async()=>re.test(await g.gate())&&1,t||'Seite '+re);
  g.an=async(mail,pw=PW)=>{await p.waitForSelector('#gate h1');if(await p.locator('[data-zu=an]').count())await p.click('[data-zu=an]');await p.fill('#g-mail',mail);await p.fill('#g-pw',pw);await p.click('form [type=submit]')};
  g.neu=async t=>{await p.locator('[data-act=capture]:not([data-id])').last().click();await p.fill('#cap-t',t);await p.locator('[data-act=capsave]').click()};
  g.hak=async t=>{await p.locator('.task',{hasText:t}).first().locator('[data-act=done]').first().click()};
  g.netz=async an=>{if(an)await c.unroute(API+'/**');else await c.route(API+'/**',r=>r.abort());if(an)await p.evaluate(()=>{dispatchEvent(new Event('online'));document.dispatchEvent(new Event('visibilitychange'))})};
  g.foto=async n=>{if(BILD)await p.screenshot({path:path.join(BILD,n+'.png')})};g.zu=async()=>{assert.deepEqual(g.fehler,[]);await c.close()};return g}
const mailLink=mail=>bis(async()=>{const l=await(await fetch(`${MAIL}/api/v1/search?query=${encodeURIComponent('to:"'+mail+'"')}`)).json();if(!l.messages.length)return;
  return /href="([^"]+verify[^"]+)"/.exec((await(await fetch(`${MAIL}/api/v1/message/${l.messages[0].ID}`)).json()).HTML)[1].replace(/&amp;/g,'&')},'Mail an '+mail);
const ja=k=>sql(`select coalesce(string_agg(kind||':'||version,',' order by kind),'') from fokus_consents where uid='${k}'`);

const T={
 'Neu anlegen, Mail im anderen Browser bestätigen: Zustimmung ist festgehalten':async()=>{
  sql(`update fokus_settings set value='false' where key='require_approval'`);
  const A=await geraet(),B=await geraet(),mail=adresse('neu');await A.auf();await A.p.click('[data-zu=neu]');await A.p.fill('#g-mail',mail);await A.p.fill('#g-pw',PW);await A.p.check('#g-agb');await A.p.check('#g-art9');await A.p.click('form [type=submit]');await A.p.waitForSelector('#g-fertig');
  await A.p.click('#g-fertig');await A.seite(/noch nicht angetippt/);
  await B.p.goto(await mailLink(mail));await B.p.waitForSelector('#ein-n');const uid=sql(`select id from auth.users where email='${mail}'`);
  await bis(()=>/art9/.test(ja(uid)),'Zustimmung steht in der Datenbank');await A.p.click('#g-fertig');await A.p.waitForSelector('#view h1,#ein-n');await A.zu();await B.zu()},

 'Konto aus DigiFit: Fluselo fragt einmal nach der Zustimmung':async()=>{
  sql(`update fokus_settings set value='false' where key='require_approval'`);
  const k=await konto({},{zugang:false,ja:false}),A=await geraet();await A.auf();await A.an(k.email);
  await A.p.waitForSelector('#g-art9');await A.foto('1-zustimmung');assert.equal(ja(k.uid),'');await A.p.click('#g-ja');await A.seite(/beide Häkchen/);
  await A.p.check('#g-agb');await A.p.check('#g-art9');await A.p.click('#g-ja');await A.p.waitForSelector('#ein-n');assert.match(ja(k.uid),/agb_datenschutz.*art9/);
  await A.auf();await A.p.waitForSelector('#ein-n');assert.equal(await A.p.locator('#g-art9').count(),0);await A.zu()},

 'Passwort vergessen: neues Passwort gilt, altes nicht mehr':async()=>{
  const k=await konto({profile:PROF}),A=await geraet(),neu='ganz-Neu-22';await A.auf();await A.an(k.email,'falsch-falsch');await A.seite(/passen nicht zusammen/);
  await A.p.click('[data-zu=weg]');await A.p.fill('#g-mail',k.email);await A.p.click('form [type=submit]');await A.seite(/kommt gleich eine Mail/);
  await A.p.goto(await mailLink(k.email));await A.p.waitForSelector('#g-npw');await A.p.fill('#g-npw',PW);await A.p.click('#g-save');await A.seite(/altes Passwort/);
  await A.p.fill('#g-npw',neu);await A.p.click('#g-save');await A.p.waitForSelector('#view h1');await A.zu();
  const B=await geraet();await B.auf();await B.an(k.email);await B.seite(/passen nicht zusammen/);await B.p.fill('#g-pw',neu);await B.p.click('form [type=submit]');await B.p.waitForSelector('#view h1');await B.zu()},

 'Abmelden: Offenes ist gesichert, das nächste Konto am selben Gerät sieht nichts davon':async()=>{
  const a=await konto({profile:{...PROF,name:'Anna'}}),b=await konto({profile:{...PROF,name:'Ben'},t_b:TASK('Bens Sache')}),A=await geraet(a),X=await geraet(a);await A.los();await X.los();
  await A.neu('Annas Geheimnis');await bis(()=>a.titel()==='Annas Geheimnis','Gespeichert');
  await A.p.evaluate(()=>window.fokusAccount.signOut());await A.p.waitForSelector('#gate h1');const rest=await A.p.evaluate(()=>JSON.stringify(localStorage));assert.doesNotMatch(rest,/Geheimnis|Anna/);
  await A.an(b.email);await A.p.waitForSelector('#view h1');await bis(async()=>/Bens Sache/.test(await A.txt()),'Bens Stand');assert.doesNotMatch(await A.p.innerText('body'),/Geheimnis|Anna/);
  // Nur dieses Gerät ist abgemeldet, das andere bleibt an
  await X.los();assert.match(await X.txt(),/Annas Geheimnis/);await A.zu();await X.zu()},

 'Zwei Geräte: Funkloch mitten in der Benutzung, nichts geht verloren':async()=>{
  const k=await konto({profile:PROF,t_1:TASK('Eins',{steps:[{t:'a',d:false}]}),t_2:TASK('Zwei'),t_3:TASK('Drei')}),A=await geraet(k),B=await geraet(k);await Promise.all([A.los(),B.los()]);await warte(2000);
  await A.netz(false);await A.hak('Eins');await warte(300);await A.neu('Unterwegs notiert');
  await B.hak('Zwei');await bis(()=>k.item('t_2').done,'Zwei ist erledigt');await bis(()=>k.item('profile').stats.done===1,'Ein Haken gezählt');await B.p.evaluate(()=>0);
  await A.netz(true);await bis(()=>k.item('t_1').done&&/Unterwegs notiert/.test(k.titel()),'Nachgetragen',20000);await warte(1500);
  const p=k.item('profile');assert.equal(p.stats.done,2,'Beide Haken zählen, nicht nur der letzte');assert.equal(p.xp,52);
  const tag=JSON.parse(sql(`select data from fokus_items where owner='${k.uid}' and id like 'd\\_%'`));assert.equal(tag.done,2);await A.zu();await B.zu()},

 'Zwei Geräte: lange weg oder Antwort verloren, gezählt wird trotzdem genau einmal':async()=>{
  const k=await konto({profile:PROF,t_1:TASK('Eins'),t_2:TASK('Zwei'),t_3:TASK('Drei')}),A=await geraet(k),B=await geraet(k),st=()=>k.item('profile').stats.done;await Promise.all([A.los(),B.los()]);await warte(2000);
  // Handy lag eine Weile in der Tasche und kennt den neuen Stand noch nicht, der erste Tipp ist schneller als der Abgleich
  const alt=u=>/fokus_items/.test(u.href)&&/order/.test(u.search);await A.c.route(alt,r=>r.abort());await B.hak('Eins');await bis(()=>st()===1,'Eins gezählt');
  await A.p.clock.setFixedTime(Date.now()+6e4);await A.hak('Zwei');await bis(()=>k.item('t_2').done&&st()===2,'Beide Haken zählen');await A.c.unroute(alt);
  // Der Server hat gespeichert, aber die Antwort kam nie an
  let verloren=0;await B.c.route(u=>/fokus_items/.test(u.href),async r=>{if(r.request().method()==='POST'&&/"id":"profile"/.test(r.request().postData())&&!verloren){verloren=1;await r.fetch();return r.abort()}return r.continue()});
  await B.p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await warte(800);await B.hak('Drei');await bis(()=>st()===3,'Drei gezählt');await bis(()=>B.p.evaluate(()=>!Object.keys(localStorage).some(x=>x.startsWith('fokus.v1.q.'))),'Alles gesendet',15000);assert.equal(verloren,1);assert.equal(st(),3,'nicht doppelt');assert.equal(k.item('profile').xp,75);await A.zu();await B.zu()},

 'Sperre und Ende: Das Gerät merkt es beim nächsten Start, ohne Endlosschleife':async()=>{
  const k=await konto({profile:PROF}),A=await geraet(k);await A.los();await warte(800);sql(`update fokus_access set status='paused' where uid='${k.uid}'`);
  await A.auf();await A.seite(/nicht freigeschaltet/);A.starts=0;await warte(2500);assert.equal(A.starts,0);sql(`update fokus_access set status='active' where uid='${k.uid}'`);await A.p.click('#g-re');await A.p.waitForSelector('#view h1');
  // Anmeldung überall beendet und hier abgelaufen: zurück zum Anmelden, einmal und nicht immer wieder
  await warte(500);sql(`delete from auth.sessions where user_id='${k.uid}'`);await A.p.evaluate(t=>{const s=JSON.parse(localStorage.getItem(t));s.expires_at=1;localStorage.setItem(t,JSON.stringify(s))},TOK);
  await A.auf();await bis(()=>A.p.locator('#g-mail').count(),'Anmelden');await warte(500);A.starts=0;await warte(2500);assert.equal(A.starts,0);await A.an(k.email);await A.p.waitForSelector('#view h1');await A.zu()},

 'Konto löschen: nur Fluselo oder alles':async()=>{
  const k=await konto({profile:PROF,t_1:TASK('Weg damit')}),A=await geraet(k),loesch=async w=>{await A.p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='delsheet';b.id='xx';document.querySelector('#view').append(b)});await A.p.evaluate(()=>document.querySelector('#xx').click());await A.p.check(`[name=del-w][value=${w}]`);await A.p.fill('#del-in','löschen');await A.p.click('[data-act=delgo]');await A.p.waitForSelector('#gate h1')};
  await A.los();await loesch('fluselo');assert.equal(sql(`select count(*) from fokus_items where owner='${k.uid}'`),'0');assert.equal(sql(`select count(*) from auth.users where id='${k.uid}'`),'1');assert.equal(ja(k.uid),'');
  assert.doesNotMatch(await A.p.evaluate(()=>JSON.stringify(localStorage)),/Weg damit/);
  await A.an(k.email);await A.p.waitForSelector('#g-art9');await A.p.check('#g-agb');await A.p.check('#g-art9');await A.p.click('#g-ja');await A.p.waitForSelector('#ein-n');await A.p.click('[data-act=einskip]');await A.p.waitForSelector('#view h1');
  sql(`update fokus_access set plan_id='basis',stripe_subscription='sub_${k.uid}' where uid='${k.uid}'`);await loesch('alles');
  assert.equal(sql(`select (select count(*) from auth.users where id='${k.uid}')+(select count(*) from fokus_items where owner='${k.uid}')+(select count(*) from fokus_access where uid='${k.uid}')`),'0');
  assert.equal(sql(`select action from private.stripe_tasks where subscription_id='sub_${k.uid}'`),'cancel_now');await A.an(k.email);await A.seite(/passen nicht zusammen/);await A.zu()},

 'Rechte: ohne Anmeldung und mit fremdem Konto geht in keiner Tabelle etwas':async()=>{
  const a=await konto({profile:PROF,t_1:TASK('Privat')}),b=await konto({profile:PROF});sql(`insert into fokus_people(uid,data) values('${a.uid}','{"name":"A"}');insert into fokus_usage(uid,day,ai_calls) values('${a.uid}',current_date,3);insert into fokus_push_subs(uid,endpoint,p256dh,auth) values('${a.uid}','https://example.org/r${a.uid}','x','y');
    insert into fokus_reminders(uid,key,at,title) values('${a.uid}','t_x',now()+interval '1 day','Privat');insert into fokus_cal(uid,token) values('${a.uid}','tok${a.uid}');insert into fokus_reports(uid,grund,text) values('${a.uid}','falsch','Privat')`);
  const tab=sql(`select string_agg(relname,',') from pg_class where relnamespace='public'::regnamespace and relkind='r' and relname like 'fokus%'`).split(','),SP={fokus_items:'owner',fokus_shared:'creator',fokus_cheers:'to_uid',fokus_invite_joins:'von'};
  const stand=()=>sql(tab.map(t=>`select md5(coalesce(string_agg(to_jsonb(x)::text,'' order by to_jsonb(x)::text),'')) from ${t} x where to_jsonb(x)::text like '%${a.uid}%'`).join(' union all '));
  const vor=stand(),anon=(t,o={})=>fetch(API+'/rest/v1/'+t,{...o,headers:{apikey:KEY,'Content-Type':'application/json'}}).then(async r=>({s:r.status,j:await r.json().catch(()=>null)}));
  for(const t of tab){const s=SP[t]||'uid',ohne=/^fokus_(settings|plans|intern)$/.test(t),wo=ohne?'':`?${s}=eq.${a.uid}`;
    for(const [wer,ruf] of [['ohne Anmeldung',anon],['fremdes Konto',b.api]]){const r=await ruf(t+wo);if(!ohne)assert(r.s>=400||r.j.length===0,`${t} lesen, ${wer}`);if(t==='fokus_intern')assert(r.s>=400,t);if(ohne)continue;
      await ruf(t+wo,{method:'DELETE'});await ruf(t+wo,{method:'PATCH',body:JSON.stringify({[s]:b.uid})});assert((await ruf(t,{method:'POST',body:JSON.stringify({[s]:a.uid})})).s>=400,`${t} schreiben, ${wer}`)}}
  assert.equal(stand(),vor,'Nichts verändert');
  assert.deepEqual((await anon('fokus_settings')).j.map(x=>x.key).sort().filter(x=>!['company','contact','sales_live','trial_days','ki_frei'].includes(x)),[]);
  // Sich selbst mehr geben, als einem zusteht
  for(const x of [{plan_id:'plus'},{status:'active'},{sales_tester:true},{valid_until:null},{stripe_subscription:'sub_x'}])await b.api('fokus_access?uid=eq.'+b.uid,{method:'PATCH',body:JSON.stringify(x)});
  assert.equal(sql(`select plan_id||status||sales_tester||coalesce(stripe_subscription,'') from fokus_access where uid='${b.uid}'`),'gratisactivefalse');assert((await b.neu('fokus_admins',{uid:b.uid})).s>=400);
  for(const [t,x] of [['fokus_settings?key=eq.sales_live',{value:true}],['fokus_plans?id=eq.basis',{price_cents:1}]]){await b.api(t,{method:'PATCH',body:JSON.stringify(x)});await anon(t,{method:'PATCH',body:JSON.stringify(x)})}
  assert.equal(sql(`select value from fokus_settings where key='sales_live'`)+sql(`select price_cents from fokus_plans where id='basis'`),'false699');
  for(const [n,x] of [['fokus_admin_users',{}],['fokus_admin_approve',{p_uid:b.uid}],['fokus_admin_grant',{p_email:b.email,p_plan:'plus',p_status:'active',p_valid_until:null}],['fokus_ki_ok',{p_uid:a.uid}],['fokus_push_holen',{}],['fokus_push_tick',{}],['fokus_stimme_nehmen',{p_uid:b.uid,p_zeichen:1,p_limit:9}]])assert((await b.rpc(n,x)).s>=400,n);
  const fn=sql(`select string_agg(proname,',') from pg_proc where pronamespace='public'::regnamespace and proname like 'fokus%' and proname<>'fokus_push_frist' and has_function_privilege('anon',oid,'execute')`);assert.equal(fn,'','Funktionen ohne Anmeldung')},
};
(async()=>{
  sql(`update fokus_settings set value='false' where key in ('sales_live','require_approval')`);
  await new Promise(r=>srv.listen(4173,r));br=await chromium.launch();if(BILD)fs.mkdirSync(BILD,{recursive:true});
  const l=Object.entries(T).filter(([n])=>!process.env.NUR||n.includes(process.env.NUR));let f=0;
  // Jeder Test hat eigene Konten, deshalb laufen immer drei nebeneinander
  const einer=async()=>{for(let x;x=l.shift();){try{await x[1]();console.log('✓',x[0])}catch(e){f++;console.log('✗',x[0]+'\n ',String(e.stack).split('\n').slice(0,6).join('\n  '))}}};
  await Promise.all([einer(),einer(),einer()]);sql(`update fokus_settings set value='true' where key='require_approval'`);await br.close();srv.close();console.log(f?f+' fehlgeschlagen':'Konto: alles in Ordnung');process.exit(f?1:0)})();
