/* Treffpunkt auf dem Globus mit echten Konten auf einem echten Supabase-Server, der nur auf diesem Rechner läuft.
   Erst store-app/test/partner-server.sh starten, dann node store-app/test/treff.test.cjs. NUR=Wort startet einzelne Tests, BILDER=Ordner legt Fotos ab. */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{execFileSync}=require('child_process');
const D=process.env.FLUSELO_TESTSERVER||'/tmp/fluselo-testserver';
if(!fs.existsSync(D+'/status.json')){console.log('Übersprungen: Der Testserver läuft nicht (store-app/test/partner-server.sh).');process.exit(0)}
const ST=JSON.parse(fs.readFileSync(D+'/status.json','utf8')),API=ST.API_URL,KEY=ST.PUBLISHABLE_KEY,SECRET=ST.SECRET_KEY,PORT=4176,BASE=`http://localhost:${PORT}/`;
assert(/^http:\/\/(127\.0\.0\.1|localhost):/.test(API),'Nur gegen den Testserver auf diesem Rechner');
const DB=execFileSync('docker',['ps','--format','{{.Names}}']).toString().split('\n').find(x=>x.startsWith('supabase_db_'));
const sql=q=>execFileSync('docker',['exec',DB,'psql','-U','postgres','-v','ON_ERROR_STOP=1','-Atqc',q]).toString().trim();
const W=path.join(__dirname,'../../wusel-app'),MIME={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
const CSP=/Content-Security-Policy: (.+)/.exec(fs.readFileSync(path.join(W,'_headers'),'utf8'))[1].replace(/https:\/\/\S+supabase\.co wss:\/\/[^;\s]+/,`${API} ${API.replace('http','ws')}`);
const srv=http.createServer((q,a)=>{const u=decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html');
  if(u==='/config.js'){a.writeHead(200,{'content-type':MIME.js});return a.end(`window.FOKUS_CFG={url:'${API}',key:'${KEY}'};`)}
  fs.readFile(path.join(W,u),(e,d)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':MIME[u.split('.').pop()]||'application/octet-stream','content-security-policy':CSP});a.end(d)})});
const PW='geheim-Test-1',warte=ms=>new Promise(r=>setTimeout(r,ms));
const bis=async(f,t,ms=12000)=>{const e=Date.now()+ms;for(;;){try{if(await f())return}catch{}if(Date.now()>e)assert.fail(t);await warte(120)}};
const PROF={kind:'profile',name:'Geheimname',xp:0,spent:0,goal:100,stats:{done:0,focusMin:0,early:0,parked:0,cheers:0},rewards:[],lastOpen:'2099-01-01',einst:1,teile:{welt:true}};
const TASK=(title,n)=>({kind:'task',title,steps:Array.from({length:n},(_,i)=>({t:'Schritt '+(i+1),d:false})),prio:'mid',mins:15,slot:'',plan:'today',done:false,created:1});
let nr=0,br;
async function konto(status='active',items={profile:PROF}){
  const email='treff'+Date.now()+(nr++)+'@example.org',post=(p,k,b)=>fetch(API+p,{method:'POST',headers:{apikey:k,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json());
  const uid=(await post('/auth/v1/admin/users',SECRET,{email,password:PW,email_confirm:true})).id;
  sql(`insert into fokus_access(uid,plan_id,status) values('${uid}','gratis','${status}');insert into fokus_consents(uid,kind,version) values('${uid}','art9','t')`);
  const ses=await post('/auth/v1/token?grant_type=password',KEY,{email,password:PW}),k={uid,ses};
  k.api=async(t,b,o={})=>{const r=await fetch(API+'/rest/v1/'+t,{method:'POST',...o,headers:{apikey:KEY,Authorization:'Bearer '+ses.access_token,'Content-Type':'application/json'},body:b===undefined?undefined:JSON.stringify(b)}),x=await r.text();let j=null;try{j=JSON.parse(x)}catch{}return {s:r.status,j,x}};
  k.rpc=async(n,a={})=>(await k.api('rpc/fokus_treff_'+n,a));
  for(const [id,data] of Object.entries(items))await k.api('fokus_items',{owner:uid,id,data});
  return k}
const mit=async(k,w,t,ort,o={})=>{const r=await k.rpc('an',{p_wie:w,p_tier:t,p_ort:ort,...o});assert.equal(r.s,200,r.x);return r.j};
async function geraet(k,o={}){const c=await br.newContext({viewport:{width:393,height:852},deviceScaleFactor:process.env.BILDER?2:1,locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block',...o}),p=await c.newPage();p.setDefaultTimeout(12000);
  p.fehler=[];p.on('pageerror',e=>p.fehler.push(e.message));p.on('console',m=>{if(/Content Security Policy/i.test(m.text()))p.fehler.push(m.text())});
  await c.addInitScript(s=>{if(location.protocol!=='about:'&&!sessionStorage.da){sessionStorage.da=1;localStorage.setItem('sb-127-auth-token',s)}},JSON.stringify(k.ses));
  await p.goto(BASE);await p.waitForSelector('#view h1');return p}
const foto=async(p,n,voll)=>{if(process.env.BILDER){await warte(500);await p.screenshot({path:path.join(process.env.BILDER,n+'.png')})}};
const leer=()=>sql('delete from fokus_treff');
let n=0;const t=async(name,f)=>{if(process.env.NUR&&!name.includes(process.env.NUR))return;leer();await f();n++;console.log('✓',name)};
(async()=>{
  await new Promise(r=>srv.listen(PORT,r));br=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
  await t('Server: Wer nicht mitmacht, sieht niemanden, und niemand kommt an die Tabellen',async()=>{
    const [a,b,x]=await Promise.all([konto(),konto(),konto('pending')]);await mit(a,0,1,'tokio');await a.rpc('da',{p_fokus:true,p_min:25});
    assert.deepEqual((await b.rpc('stand')).j,{ich:null});assert.equal((await b.rpc('gruss',{p_nr:0})).j,'nicht_da');
    for(const f of [['stand'],['an',{p_wie:0,p_tier:0,p_ort:'rio'}],['da',{p_fokus:true,p_min:5}],['gruss',{p_nr:0}]])assert.notEqual((await x.rpc(...f)).s,200,'Gesperrtes Konto: '+f[0]);
    for(const tb of ['fokus_treff','fokus_treff_tage','fokus_treff_gruesse']){assert.notEqual((await a.api(tb,undefined,{method:'GET'})).s,200);assert.notEqual((await a.api(tb,{uid:a.uid})).s,201)}
    const ohne=await fetch(API+'/rest/v1/rpc/fokus_treff_stand',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:'{}'});assert.notEqual(ohne.status,200);
    for(const s of [{p_wie:99,p_tier:0,p_ort:'rio'},{p_wie:0,p_tier:12,p_ort:'rio'},{p_wie:0,p_tier:0,p_ort:'Musterstraße 5'}])assert.notEqual((await b.rpc('an',s)).s,200)});
  await t('Server: Kennungen und Namen bleiben geheim, unsichtbar heißt unsichtbar',async()=>{
    const [a,b,c]=await Promise.all([konto(),konto(),konto()]);await mit(a,0,1,'tokio',{p_liga:true});await mit(b,1,2,'tokio');await mit(c,2,3,'tokio',{p_still:true});
    for(const [k,f] of [[a,true],[b,false],[c,true]])await k.rpc('da',{p_fokus:f,p_min:25});await a.rpc('gruss',{p_nr:1});
    const r=await b.rpc('stand');assert.deepEqual(r.j.hier,[{w:1,t:2,f:false,du:true},{w:0,t:1,f:true,du:false}]);assert.equal(r.j.orte.tokio.n,2);assert.equal(r.j.orte.tokio.f,1);assert.equal(r.j.woche,null);
    for(const g of [a.uid,c.uid,'Geheimname','example.org'])assert(!r.x.includes(g),g);assert.equal(r.j.gruesse[0].nr,1);
    assert.equal((await c.rpc('gruss',{p_nr:0})).j,'nicht_da');
    await a.rpc('da',{p_fokus:false,p_min:0});assert.equal((await b.rpc('stand')).j.hier.length,2,'Nur schauen beendet keinen Timer');
    await a.rpc('da',{p_fokus:true,p_min:0});assert.equal((await b.rpc('stand')).j.hier.length,1);
    sql(`update fokus_treff set bis=now()-interval '1 second' where uid='${b.uid}'`);assert.deepEqual((await b.rpc('stand')).j.hier,[])});
  await t('Server: Grüße nicht im Sekundentakt, höchstens 20 in der Stunde',async()=>{
    const a=await konto();await mit(a,0,1,'rio');await a.rpc('da',{p_fokus:false,p_min:3});
    assert.deepEqual((await Promise.all([1,2,3,4].map(()=>a.rpc('gruss',{p_nr:0})))).map(r=>r.j).sort(),['langsam','langsam','langsam','ok']);assert.notEqual((await a.rpc('gruss',{p_nr:6})).j,'ok');
    sql(`update fokus_treff_gruesse set at=now()-interval '5 minutes';insert into fokus_treff_gruesse(uid,ort,nr,at) select '${a.uid}','rio',0,now()-interval '5 minutes' from generate_series(1,19)`);assert.equal((await a.rpc('gruss',{p_nr:0})).j,'langsam');
    sql(`update fokus_treff_gruesse set at=now()-interval '2 hours'`);assert.equal((await a.rpc('gruss',{p_nr:0})).j,'ok');assert.equal(sql('select count(*) from fokus_treff_gruesse'),'1')});
  await t('Server: Das Wochenziel zählt je Stadt, gedeckelt, und beginnt montags neu',async()=>{
    const [a,b,c]=await Promise.all([konto(),konto(),konto()]);await mit(a,0,1,'rio',{p_liga:true});await mit(b,1,2,'rio',{p_liga:true});await mit(c,1,2,'kairo');
    const h=sql('select fokus_treff_heute()'),tag=(k,p_tag,p_n)=>k.rpc('tag',{p_tag,p_n});
    await tag(a,h,7);await tag(a,h,9);await tag(b,h,99999999);await tag(c,h,5);await tag(a,'2020-01-01',40);
    assert.deepEqual((await a.rpc('stand')).j.woche,{dein:9,orte:{rio:49}});
    sql(`update fokus_treff_tage set tag=date_trunc('week',fokus_treff_heute())::date-1 where uid='${b.uid}'`);assert.deepEqual((await a.rpc('stand')).j.woche.orte,{rio:9});
    await mit(a,0,1,'rio',{p_liga:false});assert.equal(sql(`select count(*) from fokus_treff_tage where uid='${a.uid}'`),'0')});
  await t('Server: Aussteigen, Daten löschen und Konto löschen nehmen alles mit',async()=>{
    for(const weg of ['fokus_treff_aus','fokus_delete_me','delete_account']){const a=await konto();await mit(a,0,1,'rio',{p_liga:true});await a.rpc('da',{p_fokus:true,p_min:9});await a.rpc('gruss',{p_nr:0});await a.rpc('tag',{p_tag:sql('select fokus_treff_heute()'),p_n:3});
      assert.equal(sql(`select count(*) from fokus_consents where uid='${a.uid}' and kind='treff'`),'1');const r=await a.api('rpc/'+weg,{});assert(r.s<300,weg+r.x);
      for(const tb of ['fokus_treff','fokus_treff_tage','fokus_treff_gruesse'])assert.equal(sql(`select count(*) from ${tb} where uid='${a.uid}'`),'0',weg+' '+tb);assert.equal(sql(`select count(*) from fokus_consents where uid='${a.uid}' and kind='treff'`),'0')}});
  await t('App: einschalten, mitmachen, grüßen, mitzählen, aussteigen',async()=>{
    const [a,b,c,d,e]=await Promise.all([konto('active',{profile:PROF,t_a:TASK('Küche aufräumen',3)}),konto(),konto(),konto(),konto()]);
    await mit(b,0,1,'tokio',{p_liga:true});await mit(c,1,3,'tokio',{p_liga:true});await mit(d,5,8,'tokio');await mit(e,4,9,'paris',{p_liga:true});const h=sql('select fokus_treff_heute()');
    for(const [k,f] of [[b,true],[c,true],[d,false],[e,true]])await k.rpc('da',{p_fokus:f,p_min:25});await b.rpc('tag',{p_tag:h,p_n:31});await c.rpc('tag',{p_tag:h,p_n:22});await e.rpc('tag',{p_tag:h,p_n:18});
    const p=await geraet(a),ich=()=>sql(`select ort||' '||liga||' '||still||' '||(coalesce(bis>now(),false))||' '||fokus from fokus_treff where uid='${a.uid}'`);
    assert.equal(ich(),'','Ohne Zutun ist niemand dabei');
    await p.locator('[data-act=profile]').first().click();await p.locator('.p-z[data-id=helfer]').click();await p.locator('[data-teil=treff]').click();
    await p.locator('[data-act=trmit]').waitFor();assert.equal(ich(),'');assert.equal(await p.locator('#tr-liga').isChecked(),false);await foto(p,'1-mitmachen');
    const nm=()=>p.locator('.tr-du b').first().innerText(),n1=await nm();await bis(async()=>{await p.locator('[data-act=trname]').click();return await nm()!==n1},'Name wechselt');
    await p.locator('.tz:has(#tr-liga)').click();assert(await p.locator('#tr-liga').isChecked());await p.locator('[data-act=trname]').click();assert(await p.locator('#tr-liga').isChecked(),'Haken bleibt');
    await p.locator('[data-act=trmit]').click();await p.locator('.tr-g').waitFor();await bis(()=>ich()==='tokio true false true false','sichtbar da: '+ich());
    await p.locator('[data-act=trgruss][data-id="0"]').click();await p.locator('.tr-f li').waitFor();assert.match(await p.innerText('.tr-f'),/Du, gerade eben\s+Du schaffst das!/);await b.rpc('gruss',{p_nr:3});
    await warte(3500);await foto(p,'2-treffpunkt');await p.locator('.tr-z').scrollIntoViewIfNeeded();await p.evaluate(()=>{document.querySelector('#layer .sheet').scrollTop=620});await foto(p,'3-wochenziel');
    assert.match(await p.innerText('.tr-s'),/1\s+Tokio\s+53\s+2\s+Paris\s+18/);
    await p.locator('.so summary').last().click();await p.locator('[data-act=trort][data-v=paris]').click();await bis(()=>ich().startsWith('paris'),'Stadt gewechselt');await p.locator('h2',{hasText:'Treffpunkt Paris'}).waitFor();
    assert(await p.locator('[data-act=traus]').isVisible(),'Einstellungen bleiben offen');
    await p.locator('[data-act=trset][data-k=still][data-v="1"]').click();await bis(()=>ich()==='paris true true false false','unsichtbar '+ich());
    await p.locator('[data-act=trset][data-k=still][data-v="0"]').click();await bis(()=>ich()==='paris true false true false','wieder sichtbar '+ich());await p.locator('[data-act=trort][data-v=tokio]').click();await bis(()=>ich().startsWith('tokio'),'zurück');
    await p.locator('#treff [data-act=close]').last().click();await bis(()=>ich()==='tokio true false false false','Zu heißt weg '+ich());
    // Schritte abhaken zählt mit, der Timer macht sichtbar
    await p.evaluate(()=>document.querySelector('[data-act=focus]').click());await p.locator('.tr-c').waitFor();await bis(()=>ich()==='tokio true false true true','Timer: '+ich());assert.match(await p.innerText('.tr-c'),/fokussieren mit dir in Tokio|: Kleine Schritte zählen\./);await foto(p,'4-timer');
    await p.locator('[data-act=fstep]').click();await bis(()=>sql(`select n from fokus_treff_tage where uid='${a.uid}'`)==='1','Schritt zählt');
    await p.locator('[data-act=fclose]').click();await bis(()=>ich().endsWith('false false'),'Timer zu: '+ich());
    await p.locator('[data-act=profile]').first().click();await p.locator('.p-z[data-act=treff]').click();await p.locator('.tr-g').waitFor();await p.evaluate(()=>{document.querySelector('[data-so=treff]').open=true});
    await p.locator('[data-act=traus]').click();assert.notEqual(ich(),'');await p.locator('[data-act=traus]').click();await bis(()=>ich()==='','ausgestiegen');assert.deepEqual(p.fehler,[]);await p.context().close()});
  const DABEI={...PROF,teile:{welt:true,treff:true}},stand=k=>()=>sql(`select coalesce(bis>now(),false)||' '||(fokus and coalesce(bis>now(),false)) from fokus_treff where uid='${k.uid}'`);
  const tu=(p,a)=>p.evaluate(a=>{const b=document.createElement('button');b.dataset.act=a;document.body.append(b);b.click();b.remove()},a);
  await t('Server: Unsichtbar nimmt auch die letzten Grüße mit, für andere',async()=>{
    const [a,b]=await Promise.all([konto(),konto()]);for(const [k,w] of [[a,0],[b,1]]){await mit(k,w,1,'rio');await k.rpc('da',{p_fokus:false,p_min:3})}
    await a.rpc('gruss',{p_nr:1});assert.equal((await b.rpc('stand')).j.gruesse.length,1);await mit(a,0,1,'rio',{p_still:true});
    assert.equal((await b.rpc('stand')).j.gruesse.length,0);assert.equal((await a.rpc('stand')).j.gruesse.length,1)});
  await t('App: Pause, Neuladen und Abmelden beenden „fokussiert“ auch für die anderen',async()=>{
    const a=await konto('active',{profile:DABEI,t_a:TASK('Küche aufräumen',3)}),da=stand(a);await mit(a,0,1,'rio');const p=await geraet(a),ist=(x,w)=>bis(()=>da()===x,w+': '+da());
    await p.evaluate(()=>document.querySelector('[data-act=focus]').click());await ist('true true','Start');
    await p.locator('.tr-c').click();await p.locator('.tr-g').waitFor();await tu(p,'fpause');await ist('true false','Pause bei offenem Treffpunkt: da, aber nicht fokussiert');
    await p.locator('#treff [data-act=close]').last().click();await ist('false false','Fenster zu');await tu(p,'fpause');await ist('true true','weiter');
    await p.reload();await p.locator('#focus.on').waitFor();await p.locator('button.tr-c').waitFor({timeout:6000});await tu(p,'fpause');await ist('false false','Pause nach dem Neuladen');
    await tu(p,'fpause');await ist('true true','noch mal weiter');await tu(p,'signout');await ist('false false','abgemeldet');assert.deepEqual(p.fehler,[]);await p.context().close()});
  await t('App: Wackliges Netz: Der Timer meldet sich nach, die letzte Eingabe gewinnt',async()=>{
    const a=await konto('active',{profile:DABEI,t_a:TASK('Küche aufräumen',3)}),da=stand(a);await mit(a,0,1,'rio');const ist=(x,w)=>bis(()=>da()===x,w+': '+da()),R='**/rpc/fokus_treff_*';
    let p=await geraet(a);await p.route(R,r=>r.abort());await p.evaluate(()=>document.querySelector('[data-act=focus]').click());await warte(1500);assert.equal(da(),'false false');
    await p.unroute(R);await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await ist('true true','nachgemeldet');
    // Start kommt langsam an, die Pause schnell: Trotzdem gilt die Pause
    await tu(p,'fpause');await ist('false false','Pause');let n=0;await p.route(R,async r=>{if(/_da$/.test(r.request().url())&&!n++)await warte(2000);await r.continue()});
    await tu(p,'fpause');await warte(200);await tu(p,'fpause');await warte(4500);assert.equal(da(),'false false','Reihenfolge');await p.context().close();
    // Timer an und sofort den Treffpunkt auf, während die erste Antwort noch unterwegs ist
    p=await geraet(a);n=0;await p.route(R,async r=>{if(!n++)await warte(1500);await r.continue()});
    await p.evaluate(()=>document.querySelector('[data-act=focus]').click());await warte(100);await tu(p,'treff');await ist('true true','trotz zwei Anfragen');await p.context().close()});
  for(const [art,vp] of [['handy',{width:393,height:852}],['computer',{width:1280,height:800}]])await t('Globus '+art+': andere stehen an ihrer Stadt und im Raum',async()=>{
    const l=await Promise.all([konto('active',{profile:{...PROF,teile:{welt:true,treff:true}}}),...Array.from({length:7},()=>konto())]);await mit(l[0],3,0,'tokio');
    for(const [i,o] of [[1,'tokio'],[2,'tokio'],[3,'tokio'],[4,'paris'],[5,'rio'],[6,'berlin'],[7,'berlin']]){await mit(l[i],i,[0,1,5,11,9,2,4,10][i],o);await l[i].rpc('da',{p_fokus:i%2===1,p_min:30})}
    const p=await geraet(l[0],{viewport:vp});await p.locator('#gl-btn').click();await p.locator('.gl-tr',{hasText:'7 da'}).waitFor({timeout:40000});await warte(5000);
    await foto(p,'5-globus-'+art);const g=()=>p.evaluate(async()=>{const m=await import('./globus/globus.js');return {n:m._t.gast.l.length,mode:m._t.mode,busy:m._t.busy}});assert.equal((await g()).n,7);
    await p.evaluate(async()=>{const m=await import('./globus/globus.js');m._t.S.gLon=135;m._t.S.gLat=20});await warte(6000);await foto(p,'6-tokio-'+art);
    await p.evaluate(async()=>{const m=await import('./globus/globus.js');m.go('tokio')});await bis(async()=>{const x=await g();return x.mode==='city'&&!x.busy},'Stadt',60000);await warte(5000);assert.equal((await g()).n,3);await foto(p,'7-stadt-'+art);
    await p.evaluate(async()=>{const m=await import('./globus/globus.js');m.go('tokio','a')});await bis(async()=>{const x=await g();return x.mode==='room'&&!x.busy},'Raum',60000);await warte(7000);assert.equal((await g()).n,3);await foto(p,'8-raum-'+art);
    await l[1].rpc('aus');await p.locator('.gl-tr').click();await p.locator('.tr-g').waitFor();await bis(async()=>(await g()).n===2,'Wer geht, verschwindet');assert.deepEqual(p.fehler,[]);await p.context().close()});
  await br.close();srv.close();leer();console.log(n+' Tests bestanden')
})().catch(e=>{console.error(e);process.exit(1)});
