/* Nur im Probe-Bau (handy-einbauen.mjs), läuft vor shim.js: nachgestellter Server im Handy selbst.
   So prüfen handy-android.mjs und handy-iphone.mjs die echte App, ohne den echten Server oder ein echtes Konto zu berühren.
   Schalter im localStorage: probe.aus=1 (Server weg), probe.ki=1 (Konto mit KI), probe.neu=1 (abgemeldet starten). */
(()=>{
const L=localStorage,UID='11111111-1111-4111-8111-111111111111',TOK='sb-lysvcbekyxsykoyhclse-auth-token';
const lies=(k,x)=>{try{return JSON.parse(L.getItem(k))??x}catch{return x}},pad=n=>String(n).padStart(2,'0'),tag=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const b=o=>btoa(JSON.stringify(o)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),user={id:UID,email:'probe@example.org',aud:'authenticated',role:'authenticated'};
const sitzung=()=>({access_token:b({alg:'HS256',typ:'JWT'})+'.'+b({sub:UID,exp:Math.floor(Date.now()/1000)+864e3,role:'authenticated'})+'.x',refresh_token:'r',expires_at:Math.floor(Date.now()/1000)+864e3,expires_in:864e3,token_type:'bearer',user});
if(!L.getItem('probe.db')){
  const T=(id,title,o)=>({id,kind:'task',title,mins:15,prio:'mid',plan:'today',day:tag(),steps:[],created:Date.now(),...o});
  L.setItem('probe.db',JSON.stringify(Object.fromEntries([
    {id:'profile',kind:'profile',name:'Probe',lastOpen:tag(),goal:100,xp:140,stats:{done:7,focusMin:35,parked:1,cheers:0,early:0},rewards:[{id:'r1',name:'Kaffee in Ruhe',cost:40}],einst:true,teile:{zuhause:true,laden:true},buddy:{on:true,met:true,tourDone:true,name:'Mia',who:'f',vibe:'warm'}},
    T('t_bericht','Bericht schreiben',{mins:25,prio:'high',steps:[{t:'Datei öffnen',d:true},{t:'Drei Punkte tippen',d:false}]}),T('t_arzt','Zahnarzt anrufen',{plan:'later',due:tag(1),dueSlot:'10:00'}),
    T('t_tab','Tabletten',{plan:'later',repeat:'daily',slot:'08:00',lastReset:tag()}),T('t_waesche','Wäsche',{done:true,doneAt:Date.now()}),
    {id:'d_'+tag(-1),kind:'day',xp:30,done:3,focus:25}].map(x=>[x.id,x]))));
}
if(!L.getItem('probe.neu')&&!L.getItem(TOK))L.setItem(TOK,JSON.stringify(sitzung()));
const echt=window.fetch.bind(window),netz=window.PROBE_NETZ=[];
window.fetch=async(ein,o={})=>{
  const q=ein instanceof Request?ein:null,u=new URL(q?q.url:ein,location.href);if(u.origin===location.origin||/^(blob|data):/.test(u.protocol))return echt(ein,o);
  const m=(o.method||q&&q.method||'GET').toUpperCase(),k=u.pathname.split('/').pop(),body=o.body?String(o.body):q?await q.text():'';const eintrag=[m,k];netz.push(eintrag);
  await new Promise(r=>setTimeout(r,60));if(L.getItem('probe.aus')||navigator.onLine===false){eintrag.push('✗');throw new TypeError('Failed to fetch')}
  const j=(x,s=200)=>new Response(JSON.stringify(x),{status:s,headers:{'content-type':'application/json'}});
  if(/api\.github\.com/.test(u.host))return j({tag_name:L.getItem('probe.version')||'v1.0.0'});
  if(k==='token')return j(sitzung());if(k==='user')return j(user);if(k==='logout')return new Response(null,{status:204});
  if(k==='fokus_my_access'){const ki=!!L.getItem('probe.ki');return j({ok:true,ki,abo:false,status:'active',plan:ki?'basis':'gratis',plan_name:ki?'Basis':'Kostenlos',ai_per_day:ki?40:null,ai_today:0,admin:false,valid_until:null,live:false})}
  if(k==='fokus_items'){
    const db=lies('probe.db',{}),id=(u.searchParams.get('id')||'').replace(/^eq\./,'');
    if(m==='GET')return j(Object.entries(db).filter(([i])=>!id||i===id).sort((a,c)=>a[0]<c[0]?-1:1).map(([i,data])=>({owner:UID,id:i,data})));
    if(m==='DELETE')delete db[id];else for(const z of [].concat(JSON.parse(body)))db[z.id]=z.data;
    L.setItem('probe.db',JSON.stringify(db));return new Response(null,{status:m==='DELETE'?204:201})}
  // Die Zustimmung zu den Gesundheitsangaben (art9) liegt vor, sonst fragt die App beim Start erst danach
  if(k==='fokus_consents'&&m==='GET')return j(u.searchParams.get('kind')==='eq.art9'?[{kind:'art9'}]:L.getItem('probe.ki')?[{kind:'ki'}]:[]);
  if(k==='fokus-ai')return j({text:/"json"|JSON/.test(body)?'{"tasks":["Rechnung bezahlen","Müll rausbringen"]}':'Fang mit einem kleinen Schritt an.'});
  if(k==='fokus_erinnern')return j({geraete:0});if(k==='fokus_my_partner'||k==='fokus_cal')return j(null);
  if(k==='fokus_invite_new')return j({code:'ABCDEFGH',expires_at:new Date(Date.now()+5*864e5).toISOString()});
  return m==='GET'||/\/rpc\//.test(u.pathname)?j([]):new Response(null,{status:201});
};
// Live-Verbindung zum Server: bleibt einfach zu
window.WebSocket=class extends EventTarget{static OPEN=1;static CONNECTING=0;static CLOSING=2;static CLOSED=3;constructor(url){super();this.url=url;this.readyState=0;setTimeout(()=>{this.readyState=3;const e=new CloseEvent('close',{code:1006});this.onclose&&this.onclose(e);this.dispatchEvent(e)},80)}send(){}close(){}};
// iPhone: Dort gibt es keine Fernwartung von außen. Die App holt sich Befehle deshalb selbst bei handy-iphone.mjs ab.
// Kommt eine Antwort nicht an, schickt er denselben Befehl noch mal: Er läuft trotzdem nur einmal. Ein Befehl, der lange braucht, hält die anderen nicht auf.
if(location.protocol==='capacitor:')(async()=>{const H='http://127.0.0.1:9334/js',ich=Math.random().toString(36).slice(2),lief=new Map(),zeit=()=>({signal:AbortSignal.timeout(8000)});
  const tu=async x=>{try{return {v:await(0,eval)(x)}}catch(e){return {f:String(e&&(e.stack||e.code)||e)}}};
  for(;;)try{const {id,x}=await(await echt(H+'?'+ich,zeit())).json();if(!id)continue;if(!lief.has(id))lief.set(id,tu(x));lief.get(id).then(a=>echt(H+'/'+id,{method:'POST',body:JSON.stringify(a),...zeit()})).catch(()=>{})}
  catch{await new Promise(r=>setTimeout(r,400))}})();
window.PROBE_FEHLER=[];addEventListener('error',e=>{if(e.message)PROBE_FEHLER.push(e.message)});addEventListener('unhandledrejection',e=>PROBE_FEHLER.push('Promise: '+(e.reason&&(e.reason.message||e.reason.code)||e.reason)));
})();
