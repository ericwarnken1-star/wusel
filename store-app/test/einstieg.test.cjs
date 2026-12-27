/* Vom ersten Öffnen bis zur ersten Aufgabe, mit nachgestelltem Server. node test/einstieg.test.cjs */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const W=path.join(__dirname,'../../wusel-app');
const MIME={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(W,decodeURIComponent(q.url.split('?')[0].replace(/\/$/,'/index.html'))),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[q.url.split('?')[0].replace(/\/$/,'/index.html').split('.').pop()]||'application/octet-stream'});r.end(d)}));
const UID='11111111-1111-4111-8111-111111111111',b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const JWT=b({alg:'HS256',typ:'JWT'})+'.'+b({sub:UID,exp:4102444800,role:'authenticated'})+'.x',USER={id:UID,email:'neu@example.org',aud:'authenticated',role:'authenticated'};
const SES={access_token:JWT,token_type:'bearer',expires_in:3600,expires_at:4102444800,refresh_token:'r',user:USER};
async function seite(br){
  const S={bestaetigt:false,netz:true,signup:0,pw:[],db:new Map(),fehler:[]},c=await br.newContext({viewport:{width:390,height:844},locale:'de-DE',timezoneId:'Europe/Berlin',serviceWorkers:'block'}),p=await c.newPage();
  p.setDefaultTimeout(8000);S.p=p;S.c=c;p.on('pageerror',e=>S.fehler.push(e.message));
  await c.route(/supabase\.co/,async r=>{const q=r.request(),u=new URL(q.url()),k=u.pathname.split('/').pop(),h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
    if(!S.netz||/realtime/.test(u.pathname))return r.abort();if(q.method()==='OPTIONS')return r.fulfill({status:200,headers:h});
    const j=(json,status=200)=>r.fulfill({status,headers:h,json}),nein=(status,error_code)=>j({code:status,error_code,msg:error_code},status);
    if(k==='signup'){S.signup++;return j(USER)}
    if(k==='resend')return nein(429,'over_email_send_rate_limit');
    if(k==='token')return JSON.parse(q.postData()).password!=='richtig123'?nein(400,'invalid_credentials'):S.bestaetigt?j(SES):nein(400,'email_not_confirmed');
    if(k==='user'){if(q.method()==='PUT')S.pw.push(JSON.parse(q.postData()).password);return j(USER)}
    if(k==='fokus_my_access')return j({ok:true,ki:false,admin:false,live:false});
    if(k==='fokus_items'&&q.method()==='POST'){for(const x of [JSON.parse(q.postData())].flat())S.db.set(x.id,x.data);return j([],201)}
    if(k==='fokus_settings'&&S.live)return j({value:true});
    if(k==='fokus_consents'&&q.method()==='GET')return j(/art9/.test(u.search)?[{kind:'art9'}]:[]);
    if(k==='fokus_items')return j([...S.db].map(([id,data])=>({owner:UID,id,data})));
    return j(/\/rpc\//.test(u.pathname)?null:[])});
  S.auf=async(hash='')=>{await p.goto('about:blank');await p.goto('http://localhost:'+srv.address().port+'/'+hash);await p.waitForSelector('#gate h1')};
  S.titel=t=>p.waitForFunction(t=>document.querySelector('#gate h1')?.textContent===t,t);
  S.msg=re=>p.waitForFunction(re=>new RegExp(re).test(document.querySelector('#g-msg')?.textContent||''),re);
  S.ok=()=>p.click('#gate [type=submit]');
  return S}
let n=0;const t=async(name,fn)=>{await fn();n++;console.log('✓ '+name)};
(async()=>{
  await new Promise(r=>srv.listen(0,r));const br=await chromium.launch();
  await t('Konto anlegen, Mail bestätigen, zwei Fragen, erste Aufgabe',async()=>{
    const S=await seite(br),p=S.p;await S.auf();assert.equal(await p.locator('#gate input').count(),0);
    await p.click('[data-zu=neu]');await p.fill('#g-mail','neu@example.org');await p.fill('#g-pw','richtig123');await S.ok();await S.msg('beide Häkchen');assert.equal(S.signup,0);
    await p.check('#g-agb');await p.check('#g-art9');await S.ok();await S.titel('Schau in dein Postfach');assert.equal(S.signup,1);
    await p.click('#g-fertig');await S.msg('noch nicht angetippt');await p.click('#g-noch');await S.msg('viele Versuche');
    S.bestaetigt=true;await p.click('#g-fertig');await p.waitForSelector('.ein-voll');assert.equal(await p.locator('#gate').count(),0);
    await p.keyboard.press('Escape');await p.mouse.click(3,3);assert.equal(await p.locator('.ein-voll').count(),1,'Einstieg schließt nicht aus Versehen');
    await p.click('[data-act=eingo]');for(let i=0;i<2;i++){assert.equal(await p.locator('.ein-p i').count(),2);await p.click('.ein-o >> nth=0')}
    await p.waitForSelector('.erste');assert.equal(await p.locator('.energy,#layer .sheet').count(),0);
    await p.fill('#erste-t','Halb getippt');await p.click('#nav [data-id=tasks]');await p.click('#nav [data-id=today]');assert.equal(await p.inputValue('#erste-t'),'Halb getippt');
    await p.fill('#erste-t','Mama anrufen morgen 18 Uhr');await p.press('#erste-t','Enter');await p.click('[data-act=holsheet]');await p.click('[data-act=holen]');await p.waitForSelector('.now');await p.waitForTimeout(900);
    const a=[...S.db.values()].find(x=>x.kind==='task');assert.deepEqual([a.title,a.plan,a.due],['Mama anrufen','today',undefined]);
    await p.evaluate(()=>window.fokusAccount.signOut());await S.titel('Anmelden');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Anmelden: Fehler verständlich, unbestätigt führt zum Postfach',async()=>{
    const S=await seite(br),p=S.p;await S.auf();await p.click('[data-zu=an]');await p.fill('#g-mail','neu@example.org');await p.fill('#g-pw','falsch999');await S.ok();await S.msg('passen nicht zusammen');
    S.netz=false;await S.ok();await S.msg('keine Verbindung');S.netz=true;
    await p.fill('#g-pw','richtig123');await S.ok();await S.titel('Schau in dein Postfach');assert.deepEqual(S.fehler,[]);await S.c.close()});
  await t('Links aus Mails: neues Passwort setzen, abgelaufener Link, Einladung',async()=>{
    const S=await seite(br),p=S.p;await S.auf(`#access_token=${JWT}&expires_at=4102444800&expires_in=3600&refresh_token=r&token_type=bearer&type=recovery`);await S.titel('Neues Passwort');
    await p.fill('#g-npw','kurz');await p.click('#g-save');await S.msg('mindestens 8');await p.fill('#g-npw','ganzneu123');await p.click('#g-save');await p.waitForSelector('.ein-voll');assert.deepEqual(S.pw,['ganzneu123']);await S.c.close();
    const T=await seite(br);await T.auf('#error=access_denied&error_code=otp_expired');await T.titel('Anmelden');await T.msg('abgelaufen');await T.c.close();
    const U=await seite(br);await U.auf('#partner=ABCD-EFGH');assert.match(await U.p.textContent('#gate .hin'),/eingeladen/);await U.c.close()});
  await t('Reiter „Ihre Vorteile“: von der Startseite hin und mit „Konto anlegen“ zurück',async()=>{
    const S=await seite(br),p=S.p;await S.auf('#partner=ABCD-EFGH');await p.click('#gate .reiter >> text=Ihre Vorteile');await p.waitForSelector('table');assert.equal(await p.locator('[data-frei]:visible').count(),2);
    const app=fs.readFileSync(path.join(W,'index.html'),'utf8'),vorl=eval(/const VORL=(\[[\s\S]*?\]\]);/.exec(app)[1]);
    for(const x of await p.locator('.liste button').all()){await x.click();const t=await x.textContent(),s=vorl.find(v=>v[0].test(t))[1];assert.deepEqual([await p.textContent('#sache'),await p.textContent('#schritt')],[t,s],'Beispiel wie in der App')}
    assert.equal(await p.getAttribute('.sicher a','href'),'datenschutz.html#kurz');assert.match(fs.readFileSync(path.join(W,'datenschutz.html'),'utf8'),/id="kurz"/);
    await p.click('.cta >> nth=0');await S.titel('Konto anlegen');assert.equal(new URL(p.url()).hash,'');assert.equal(await p.evaluate(()=>localStorage.getItem('wusel.einladung')),'ABCD-EFGH');
    S.live=true;await p.goto(p.url()+'vorteile.html');await p.waitForFunction(()=>!document.querySelector('[data-frei]:not([hidden])'));assert.doesNotMatch(await p.innerText('main'),/kostenlos|0 €/i);assert.deepEqual(S.fehler,[]);await S.c.close()});
  await br.close();srv.close();console.log(n+' Tests ok')
})().catch(e=>{console.error(e);process.exit(1)});
