/* Fluselo eigenständig: stellt dieselben Fähigkeiten bereit wie claude.ai (Speicher, Konto, KI, Sprache),
   aber über Supabase, die Anthropic-API (über eine Edge Function) und die Sprachfunktionen des Browsers. */
(function(){
const CFG=window.FOKUS_CFG||{};
// Nur in der Handy-App gesetzt (store-app/nativ.js)
const NAT=window.FLUSELO_NATIV||null;
// Links in E-Mails führen immer auf die Webseite, die App selbst hat keine Adresse
const seite=()=>NAT?NAT.web:location.href.split('#')[0];
// Aus Links in E-Mails: vor createClient lesen, denn Supabase räumt die Adresse danach auf
const LINK={neuesPw:/[#&]type=recovery(&|$)/.test(location.hash),kaputt:/[#&]error_code=/.test(location.hash)};
const sb=window.supabase&&CFG.url?window.supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true}}):null;
let uid=null;
/* Ohne Netz lässt sich eine abgelaufene Anmeldung nicht erneuern, und supabase-js wartet dann eine halbe Minute.
   Deshalb kurz warten und mit dem gemerkten Konto starten. Der Server prüft später trotzdem jede Anfrage. */
let ohneNetz=false,raus=false;
const flott=(p,ersatz,ms=4000)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(ersatz),navigator.onLine===false||ohneNetz?300:ms))]);
const gemerkt=()=>{try{const u=JSON.parse(localStorage.getItem(sb.auth.storageKey)||'null');return u&&u.user&&u.user.id||null}catch{return null}};

/* ---- Speicher (gleiche Form wie claude.ai db) ---- */
function route(path){
  const p=path.split('/');
  if(p[0]==='data'&&p[1]==='users')return {t:'fokus_items',key:'id',filter:q=>q.eq('owner',uid),row:(id,data)=>({owner:uid,id,data,updated_at:new Date().toISOString()})};
  if(p[0]==='people')return {t:'fokus_people',key:'uid',filter:q=>q,row:(id,data)=>({uid:id,data,updated_at:new Date().toISOString()})};
  if(p[0]==='cheers')return {t:'fokus_cheers',key:'id',filter:q=>q,row:(id,data)=>({to_uid:data.to,data})};
  throw new Error('unknown path '+path);
}
/* Eigene Einträge: Der Server meldet im privaten Kanal des Kontos nur, dass es Neues gibt, nie was (supabase/fokus_sicherheit.sql).
   Dazu braucht die Leitung die Anmeldung. Fehlt sie noch, weil gerade kein Netz da ist, geht es los, sobald sie erneuert ist. */
function eigenerKanal(neu){
  const ch=sb.channel('fokus:'+uid,{config:{private:true}}).on('broadcast',{event:'neu'},neu);let an=false;
  const {data:{subscription}}=sb.auth.onAuthStateChange((_,s)=>{if(!s||an)return;an=true;sb.realtime.setAuth(s.access_token);ch.subscribe()});
  return ()=>{subscription.unsubscribe();sb.removeChannel(ch)}}
const snapDoc=(id,data)=>({id,exists:true,data:()=>Object.freeze({...data})});
function collection(path,wh,lim){
  const r=route(path);
  const api={
    doc:id=>docRef(path,id),
    where:(f,op,v)=>collection(path,[f,v],lim),
    limit:n=>collection(path,wh,n),
    async add(data){const {error}=await sb.from(r.t).insert(r.row(null,data));if(error)throw error},
    async get(){return fetchSnap()},
    onSnapshot(next,err){
      let prev=new Set(),alive=true,first=true,t=null;
      const run=async()=>{if(!alive)return;try{const s=await fetchSnap();const ids=new Set(s.docs.map(d=>d.id));
        const ch=first?[]:s.docs.filter(d=>!prev.has(d.id)).map(d=>({type:'added',doc:d}));s.docChanges=()=>ch;prev=ids;first=false;next(s)}catch(e){if(first&&err)err(e)}};
      run();
      const neu=()=>{clearTimeout(t);t=setTimeout(run,250)};
      const weg=r.t==='fokus_items'?eigenerKanal(neu):(ch=>()=>sb.removeChannel(ch))(sb.channel('f-'+r.t+'-'+Math.random().toString(36).slice(2)).on('postgres_changes',{event:'*',schema:'public',table:r.t},neu).subscribe());
      const poll=setInterval(run,30000);
      const vis=()=>{if(document.visibilityState==='visible')run()};document.addEventListener('visibilitychange',vis);
      // Netz wieder da: gleich abgleichen, sonst wartet offline Notiertes bis zu einer halben Minute
      addEventListener('online',run);
      return ()=>{alive=false;clearInterval(poll);document.removeEventListener('visibilitychange',vis);removeEventListener('online',run);weg()};
    }
  };
  // Der Server gibt höchstens 1000 Zeilen auf einmal heraus. Aufgaben und Tage deshalb seitenweise holen, sonst fehlen irgendwann welche.
  async function alle(){
    const S=1000,data=[];
    for(;;){const {data:d,error}=await r.filter(sb.from(r.t).select('*')).order(r.key).range(data.length,data.length+S-1);if(error)return {error};
      data.push(...d);if(d.length<S)return {data}}
  }
  async function fetchSnap(){
    let q=r.filter(sb.from(r.t).select('*'));
    if(wh&&wh[0]==='to')q=q.eq('to_uid',wh[1]);
    if(r.t==='fokus_cheers')q=q.order('created_at',{ascending:false});
    if(lim)q=q.limit(lim);
    const {data,error}=await(r.t==='fokus_items'?alle():q);if(error)throw error;
    const docs=(data||[]).map(row=>snapDoc(String(row[r.key]),row.data||{}));
    return {docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false},docChanges:()=>[]};
  }
  return api;
}
function docRef(path,id){
  if(id===undefined){const p=path.split('/');id=p.pop();path=p.join('/')}
  const r=route(path);
  return {
    id,
    async get(){const {data,error}=await r.filter(sb.from(r.t).select('*')).eq(r.key,id).maybeSingle();if(error)throw error;return data?snapDoc(id,data.data):{id,exists:false,data:()=>undefined}},
    async set(data){const {error}=await sb.from(r.t).upsert(r.row(id,JSON.parse(JSON.stringify(data))));if(error)throw error},
    async update(patch){const cur=await this.get();await this.set({...(cur.exists?cur.data():{}),...patch})},
    async delete(){const {error}=await r.filter(sb.from(r.t).delete()).eq(r.key,id);if(error)throw error}
  };
}
const db={collection:p=>collection(p),doc:p=>docRef(p)};
const user={id:async()=>uid,me:async()=>({id:uid}),isOwner:async()=>true,canEdit:async()=>true,can:async()=>true,profiles:async ids=>Object.fromEntries((ids||[]).map(i=>[i,{id:i,name:''}]))};

/* ---- KI über die Edge Function ---- */
const toB64=b=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]);fr.onerror=rej;fr.readAsDataURL(b)});
let kiLeer=null; // Tageslimit oder Monatsbudget erreicht: {tag,grund}
async function ask(input,o={}){
  if(!kiAn)throw {code:'not_granted'};
  const messages=typeof input==='string'?[{role:'user',content:input}]:input;
  const images=o.images?await Promise.all(o.images.slice(0,3).map(async b=>({type:b.type||'image/jpeg',data:await toB64(b)}))):undefined;
  const {data:{session}}=await sb.auth.getSession();
  let res;
  try{res=await fetch(CFG.url+'/functions/v1/fokus-ai',{method:'POST',signal:o.signal,headers:{'Content-Type':'application/json',apikey:CFG.key,Authorization:'Bearer '+(session?session.access_token:CFG.key)},body:JSON.stringify({messages,images,tier:o.modelTier||'default',max_tokens:o.json?1500:1200})})}
  catch(e){if(e&&e.name==='AbortError')throw {code:'cancelled'};throw {code:'network',message:'Keine Verbindung'}}
  const out=await res.json().catch(()=>({}));
  if(!res.ok){if(out.grund)kiLeer={tag:new Date().toDateString(),grund:out.grund};throw {code:out.code||(res.status===401?'not_granted':'error'),grund:out.grund,message:out.message||'Fehler'}}
  return out;
}
const sample=async(input,o={})=>{const r=await ask(input,o);if(o.onText)try{o.onText({text:r.text,delta:r.text})}catch{}return {text:r.text,truncated:!!r.truncated}};
sample.json=async(prompt,o={})=>{
  const r=await ask((typeof prompt==='string'?prompt:JSON.stringify(prompt))+'\n\nAntworte ausschließlich mit gültigem JSON, ohne Erklärung und ohne Codeblock.',{...o,json:true});
  const t=r.text.trim().replace(/^```(?:json)?\s*|\s*```$/g,'');
  try{return JSON.parse(t)}catch{}
  const m=t.match(/[\[{][\s\S]*[\]}]/);if(m)try{return JSON.parse(m[0])}catch{}
  throw {code:'bad_json',message:'Antwort war kein JSON'};
};
sample.limits=async()=>({images:true,webSearch:false});

/* ---- Einsprechen (Web Speech) ---- */
function makeDictation(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;
  let rec=null,state='idle';const L={final:new Set(),partial:new Set(),state:new Set()};
  const emit=(k,v)=>L[k].forEach(f=>{try{f(v)}catch{}});const setS=(s,reason)=>{state=s;emit('state',{state:s,reason})};
  const on=k=>f=>{L[k].add(f);return ()=>L[k].delete(f)};
  return {
    start(){return new Promise((res,rej)=>{try{rec=new SR();rec.lang='de-DE';rec.continuous=true;rec.interimResults=true;
      rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];emit(r.isFinal?'final':'partial',{text:r[0].transcript})}};
      rec.onerror=e=>{setS('idle',e.error);if(e.error==='not-allowed')rej({code:'not_granted'})};
      rec.onend=()=>setS('idle','stopped');rec.onstart=()=>{setS('listening');res()};rec.start()}catch(e){rej({code:'error'})}})},
    stop(){return new Promise(r=>{if(!rec||state==='idle')return r();rec.addEventListener('end',()=>r(),{once:true});rec.stop()})},
    active:()=>state!=='idle',onFinal:on('final'),onPartial:on('partial'),onState:on('state')
  };
}
/* ---- Vorlesen (speechSynthesis) ---- */
/* Stimmenwahl für Browser und Handy-App (nativ.js). Safari auf dem iPhone gibt Webseiten nur wenige eingebaute Stimmen,
   oft nur eine brauchbare. Deshalb hat jedes Profil zusätzlich eigene Tonhöhe und eigenes Tempo. */
const TON={'':[1,1],buttery:[.86,.9],airy:[1.3,1.02],glassy:[1.1,1.16],rounded:[.68,.96]};
const ROBOTER=/\b(eddy|flo|grandma|grandpa|oma|opa|reed|rocko|sandy|shelley)\b|eloquence|espeak/i;
const guete=v=>{const n=v.name+' '+(v.voiceURI||'');return ROBOTER.test(n)?0:/natural|neural|premium/i.test(n)?4:/enhanced|erweitert|google/i.test(n)?3:/siri|compact/i.test(n)?1:2};
window.fluseloStimme=(stimmen,profil)=>{
  const [pitch,rate]=TON[profil]||TON[''],da=new Set();
  const de=[...stimmen].filter(v=>/^de/i.test(v.lang)&&!da.has(v.name)&&da.add(v.name)).sort((a,b)=>guete(b)-guete(a));
  // Roboterstimmen nur, wenn es gar nichts anderes gibt
  const gut=de.filter(v=>guete(v)>0),wahl=gut.length?gut:de;
  return {voice:wahl.length?wahl[Math.max(0,Object.keys(TON).indexOf(profil))%wahl.length]:null,pitch,rate};
};
function makeTts(){
  const S=window.speechSynthesis;if(!S)return null;const L=new Set();const emit=v=>L.forEach(f=>{try{f(v)}catch{}});
  // Die Liste kommt oft erst nach dem ersten Abruf, deshalb gleich beim Start anstoßen
  S.getVoices();let jetzt=null;
  return {
    // Ohne Warten bis S.speak: iOS spricht nur direkt nach einem Tipp
    speak(text,o={}){return new Promise((res,rej)=>{if(S.speaking||S.pending)S.cancel();
      const u=jetzt=new SpeechSynthesisUtterance(String(text).slice(0,2000)),w=window.fluseloStimme(S.getVoices(),o.voice||'');
      u.lang='de-DE';if(w.voice){u.voice=w.voice;u.lang=w.voice.lang.replace('_','-')}u.pitch=w.pitch;u.rate=w.rate*(o.rate||1);
      const melde=v=>{if(jetzt===u)emit(v)};
      u.onstart=()=>melde({state:'speaking'});u.onend=()=>{melde({state:'idle',reason:'completed'});res()};u.onerror=e=>{melde({state:'idle',reason:'error'});e.error==='interrupted'||e.error==='canceled'?res():rej({code:'error'})};S.speak(u)})},
    stop(){S.cancel();emit({state:'idle',reason:'viewer_stopped'})},onState:f=>{L.add(f);return ()=>L.delete(f)}
  };
}

/* ---- Natürliche Stimmen (Edge Function fokus-stimme), nur für Konten mit KI und nach eigener Zustimmung.
   Klappt etwas nicht, liest die Gerätestimme vor. ---- */
const STILLE='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==',STIMME_M='fluselo.stimme';
const NATUR=['lucy','hannah','pauli','jonas','lennart'];
const stimmeMerk=v=>{try{if(v===undefined)return localStorage.getItem(STIMME_M)==='an';v?localStorage.setItem(STIMME_M,'an'):localStorage.removeItem(STIMME_M)}catch{}return !!v};
function mitNatur(basis){
  const A=new Audio(),L=new Set(),emit=v=>L.forEach(f=>{try{f(v)}catch{}}),da=new Map();let nr=0,ab=null,fertig=null;
  const still=()=>{nr++;if(ab)ab.abort();ab=null;A.onended=A.onerror=null;A.pause();if(fertig)fertig();fertig=null};
  async function holen(text,voice,signal){
    const k=voice+'|'+text;if(da.has(k))return da.get(k);
    const {data:{session}}=await sb.auth.getSession();
    const r=await fetch(CFG.url+'/functions/v1/fokus-stimme',{method:'POST',signal,headers:{'Content-Type':'application/json',apikey:CFG.key,Authorization:'Bearer '+(session?session.access_token:CFG.key)},body:JSON.stringify({text,voice})});
    if(!r.ok)throw {code:(await r.json().catch(()=>({}))).code||'error'};
    const url=URL.createObjectURL(await r.blob());da.set(k,url);
    if(da.size>8){const [a,u]=da.entries().next().value;da.delete(a);URL.revokeObjectURL(u)}
    return url;
  }
  // iOS spielt Ton nur nach einem Tipp: im Tipp kurz Stille abspielen, danach darf dasselbe Element später sprechen
  const bereit=()=>{if(!A.paused)return;A.src=STILLE;A.play().catch(()=>{})};
  return {bereit,tts:{
    async speak(text,o={}){
      still();if(basis)basis.stop();
      if(!NATUR.includes(o.voice)||!stimmeMerk()){if(basis)return basis.speak(text,o);throw {code:'error'}}
      const ich=nr;bereit();ab=new AbortController();emit({state:'speaking'});
      try{const url=await holen(String(text).trim().slice(0,1500),o.voice,ab.signal);if(ich!==nr)return;
        await new Promise((res,rej)=>{fertig=res;A.onended=res;A.onerror=()=>rej({code:'ton'});A.src=url;A.play().catch(rej)});
        if(ich===nr){fertig=null;emit({state:'idle',reason:'completed'})}}
      catch(e){if(ich!==nr)return;fertig=null;emit({state:'idle',reason:'error'});if(e&&e.code==='zustimmung')stimmeMerk(false);
        if(basis)basis.speak(text,{...o,voice:''}).catch(()=>{});return {ersatz:e&&e.code||'error'}}
    },
    stop(){still();if(basis)basis.stop();emit({state:'idle',reason:'viewer_stopped'})},
    onState:f=>{L.add(f);const w=basis&&basis.onState(f);return ()=>{L.delete(f);if(w)w()}}
  }};
}

/* ---- Anmeldung, Zugang, Bezahlung ---- */
const LEGAL_V='2026-12d';
const css=`#gate{position:fixed;inset:0;z-index:999;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;display:flex;flex-direction:column;padding:calc(24px + env(safe-area-inset-top,0px)) max(20px,env(safe-area-inset-right,0px)) calc(24px + env(safe-area-inset-bottom,0px)) max(20px,env(safe-area-inset-left,0px));-webkit-text-size-adjust:100%;background:var(--bg,#eef0f5);color:var(--ink,#12141f);font-family:var(--f-body,system-ui,sans-serif);font-size:16px}
#gate .box{width:min(400px,100%);margin:auto;display:grid;gap:14px;flex:none}#gate *{box-sizing:border-box}#gate form{display:grid;gap:14px}#gate label{display:grid;gap:6px;font-weight:600}
#gate input,#gate button{-webkit-appearance:none;appearance:none;margin:0}#gate input[type=checkbox]{-webkit-appearance:checkbox;appearance:auto;accent-color:var(--red,#f0432b)}#gate h1{margin:0;font-family:var(--f-display,system-ui);font-size:32px;line-height:1.1;letter-spacing:-.02em;text-wrap:balance}#gate h2{margin:6px 0 0;font-size:20px}#gate p{margin:0;color:var(--mute,#5b6074);line-height:1.45}#gate p b{color:var(--ink,#12141f);overflow-wrap:anywhere}
#gate .marke{display:flex;align-items:center;gap:10px;font-family:var(--f-display,system-ui);font-weight:800;font-size:20px;letter-spacing:-.03em;margin-bottom:6px}#gate .marke i{width:24px;height:24px;border-radius:50%;background:conic-gradient(var(--red,#f0432b) 0 62%,var(--surface,#fff) 0);box-shadow:inset 0 0 0 2px var(--line,#dfe1ea)}
#gate input[type=email],#gate input[type=password],#gate input[type=text],#gate textarea{width:100%;font:16px var(--f-body,system-ui);min-height:50px;padding:12px 14px;border:2px solid var(--line,#cfcfdc);border-radius:12px;background:var(--surface,#fff);color:inherit}
#gate input:focus{border-color:var(--blue,#3552ff);outline:none}#gate :is(button,a,input[type=checkbox]):focus-visible{outline:3px solid var(--blue,#3552ff);outline-offset:2px}
#gate button,#gate .buy{font:700 16px var(--f-body,system-ui);min-height:50px;padding:12px 16px;border-radius:14px;border:0;background:var(--red-f,#d4331b);color:var(--on,#fff);cursor:pointer;text-align:center;text-decoration:none;display:block}#gate button[disabled]{opacity:.6;cursor:default}
#gate button.alt{background:var(--surface,#fff);color:inherit;border:2px solid var(--line,#cfcfdc)}#gate button.link{background:none;color:inherit;min-height:44px;padding:8px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
#gate .pw{position:relative;display:block}#gate .pw input{padding-right:96px}#gate .pw button{position:absolute;right:4px;top:3px;min-height:44px;padding:0 12px;background:none;color:var(--mute,#5b6074);font-size:14px;font-weight:600}
#gate label small{font-weight:400;color:var(--mute,#5b6074)}#gate label.ck{display:flex;gap:12px;align-items:flex-start;font-size:14px;font-weight:400;line-height:1.45;color:var(--ink,#12141f)}
#gate label.ck input{width:22px;height:22px;flex:none;margin-top:0}#gate a{color:inherit}#gate .msg{padding:0;margin:0;max-width:none;background:none;font-size:15px;font-weight:600;line-height:1.4}#gate .msg:empty{display:none}#gate .hin{background:var(--surface,#fff);border-radius:14px;padding:12px 14px;font-size:15px}
#gate .plan{border:2px solid var(--line,#e2e2ec);border-radius:14px;padding:14px;display:grid;gap:6px;background:var(--surface,#fff)}#gate .plan b{font-size:17px}#gate .price{font:700 20px var(--f-body,system-ui)}
#gate .bsp{display:grid;gap:10px;padding:16px;border-radius:18px;background:color-mix(in srgb,var(--blue,#3552ff) 14%,var(--surface,#fff))}#gate .bsp b{font:800 20px/1.1 var(--f-display,system-ui);letter-spacing:-.02em}#gate .bsp img{display:block;max-width:none;width:calc(100% + 32px);height:auto;aspect-ratio:5/4;object-fit:cover;object-position:50% 0;margin:-16px -16px 0;border-radius:18px 18px 0 0}#gate .bsp span{padding:12px 14px;border-radius:12px;background:var(--surface,#fff);font-weight:600;line-height:1.35}#gate .bsp small{display:block;font-weight:400;color:var(--mute,#5b6074)}
#gate .reiter{display:flex;gap:8px;margin-bottom:14px}#gate .reiter a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:10px 16px;border-radius:14px;font-weight:700;text-decoration:none;background:var(--surface,#fff);border:2px solid var(--line,#cfcfdc)}#gate .reiter a+a{flex:1;background:var(--sun,#f5b300);border-color:var(--sun,#f5b300);color:#12141f}#gate .reiter a[aria-current]{border-color:var(--ink,#12141f)}#gate .reiter svg{width:20px;height:20px;flex:none}
@media (max-width:899px){#gate .bsp img{aspect-ratio:auto;height:clamp(110px,calc(100vh - 640px),270px);height:clamp(110px,calc(100svh - 640px),270px)}}@media (max-width:899px) and (max-height:749px){#gate .bsp img{display:none}}
@media (min-width:900px){#gate .box.start{position:relative;width:min(1080px,100%);padding-right:calc(54% + 28px);min-height:min(620px,56vw);align-content:center}#gate .start .bsp{position:absolute;right:0;top:50%;transform:translateY(-50%);width:54%;padding:24px;border-radius:28px}#gate .start .bsp img{width:calc(100% + 48px);margin:-24px -24px 4px;border-radius:28px 28px 0 0}#gate .start .bsp b{font-size:24px}#gate .start .bsp span{font-size:18px}#gate .start h1{font-size:42px}#gate .start>p{font-size:18px}#gate .start .legal{justify-content:flex-start}}
#gate .legal{font-size:13px;color:var(--mute,#5b6074);display:flex;gap:0 14px;flex-wrap:wrap;justify-content:center;margin-top:6px}#gate .legal a{padding:12px 0}`;
const recht='<a href="impressum.html" target="_blank">Impressum</a><a href="datenschutz.html" target="_blank">Datenschutz</a><a href="agb.html" target="_blank">AGB</a>';
const legalKurz='<div class="legal">'+recht+'</div>';
const legal='<div class="legal">'+(NAT?'':'<a href="installieren.html" target="_blank">Aufs Handy</a><a href="preise.html" target="_blank">Preise</a>')+recht+'</div>';
const domReady=()=>document.body?Promise.resolve():new Promise(r=>addEventListener('DOMContentLoaded',r,{once:true}));
let G2=null;
async function shell(html){await domReady();if(!document.getElementById('gate-css')){const st=document.createElement('style');st.id='gate-css';st.textContent=css;document.head.appendChild(st)}
  if(!G2||!G2.isConnected){G2=document.createElement('div');G2.id='gate';document.body.appendChild(G2)}document.documentElement.style.overflow='hidden';G2.innerHTML=`<div class="box">${html}</div>`;return G2}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Anmeldung: immer nur eine Sache pro Seite. Wer auf diesem Gerät schon einmal angemeldet war, landet direkt bei „Anmelden“. */
const KONTO_M='fluselo.konto';
const kontoDa=()=>{try{return !!(localStorage.getItem(KONTO_M)||localStorage.getItem('fokus.v1.m'))}catch{return false}};
/* Einladung vom Partner: aus dem Link, sonst vom Gerät, sonst vom Konto. Beim Anlegen kommt der Code mit ans Konto,
   weil sich der Link in der Bestätigungs-Mail oft in einem anderen Browser öffnet als der Einladungslink. */
const EINL_M='wusel.einladung';let einlKonto='';
const eingeladen=()=>{try{const m=/[#&]partner=([A-Za-z0-9-]{8,9})/.exec(location.hash);return m?m[1]:localStorage.getItem(EINL_M)||einlKonto}catch{return einlKonto}};
const einlMerk=c=>{try{localStorage.setItem(EINL_M,c)}catch{}};
// Diese beiden Häkchen braucht jedes Konto, auch eins, das über DigiFit entstanden ist
const HAKEN=`<label class="ck"><input type="checkbox" id="g-agb"><span>Ich akzeptiere die <a href="agb.html" target="_blank">AGB</a> und habe die <a href="datenschutz.html" target="_blank">Datenschutzerklärung</a> gelesen. Ich bin mindestens 16 Jahre alt.</span></label>
      <label class="ck"><input type="checkbox" id="g-art9"><span>Ich willige ein, dass Fluselo meine Angaben zum Alltag mit ADHS (Aufgaben, Stimmung, Notizen) speichert (Art. 9 Abs. 2 lit. a DSGVO). Widerruf jederzeit durch Löschen des Kontos.</span></label>`,HAKEN_FEHLEN='Bitte setz beide Häkchen, sonst darf Fluselo nichts für dich speichern.';
const authFehler=e=>{const c=e&&e.code||'',m=e&&e.message||'',st=e&&e.status;
  if(c==='email_not_confirmed'||/not confirmed/i.test(m))return 'unbestaetigt';
  if(c==='invalid_credentials'||/invalid login/i.test(m))return 'E-Mail und Passwort passen nicht zusammen. Schau noch mal drüber oder setz dein Passwort zurück.';
  if(/rate_limit/.test(c)||st===429)return 'Das waren gerade viele Versuche. Warte ein paar Minuten und probier es dann noch mal.';
  if(c==='weak_password')return 'Das Passwort ist zu leicht zu erraten. Nimm ein längeres.';
  if(c==='email_address_invalid'||c==='validation_failed')return 'Die E-Mail-Adresse sieht nicht richtig aus.';
  if(!st||/fetch|network/i.test(m))return 'Gerade keine Verbindung. Prüf dein Internet und versuch es noch mal.';
  return 'Das hat gerade nicht geklappt. Versuch es gleich noch mal.'};
const marke='<div class="marke"><i></i>Fluselo</div>';
// Reiter der Homepage, wie oben in vorteile.html. In der Handy-App gibt es die Seite nicht.
const reiter=NAT?'':'<nav class="reiter" aria-label="Homepage"><a href="./" aria-current="page">Start</a><a href="vorteile.html" id="g-vorteile"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.6z"/></svg>Ihre Vorteile</a></nav>';
const auge=(a,i)=>a.addEventListener('click',()=>{const zu=i.type==='password';i.type=zu?'text':'password';a.textContent=zu?'Verbergen':'Zeigen';a.setAttribute('aria-label',zu?'Passwort verbergen':'Passwort zeigen')});
function loginUi(){return new Promise(async resolve=>{
  let mail='',pw='',g;
  const $=q=>g.querySelector(q);
  const msg=t=>{const m=$('#g-msg');if(m)m.textContent=t};
  const merk=()=>{if($('#g-mail'))mail=$('#g-mail').value.trim();if($('#g-pw'))pw=$('#g-pw').value};
  const feldMail='<label>E-Mail<input id="g-mail" type="email" autocomplete="email" inputmode="email" required></label>';
  const feldPw=neu=>`<label for="g-pw">Passwort${neu?' <small>Mindestens 8 Zeichen</small>':''}<span class="pw"><input id="g-pw" type="password" autocomplete="${neu?'new':'current'}-password"${neu?' minlength="8"':''} required><button type="button" id="g-auge" aria-label="Passwort zeigen">Zeigen</button></span></label>`;
  const meldung='<div class="msg" role="status" id="g-msg"></div>';
  const S={
    start:()=>`${marke}${reiter}<h1>Sag, was ansteht. Fluselo macht den ersten Schritt daraus.</h1><p>Für Erwachsene mit ADHS, denen andere Planer nicht geholfen haben.</p>
      <div class="bsp"><img src="bild/start.webp" alt="" width="1200" height="960"><b>Steuererklärung</b><span><small>Erster Schritt</small>Den Steuer-Ordner nur auf den Tisch legen</span></div>
      ${eingeladen()?'<p class="hin"><b>Du bist eingeladen.</b> Leg ein Konto an oder melde dich an, dann könnt ihr euch verbinden.</p>':''}
      <button type="button" data-zu="neu">Konto anlegen</button><button type="button" class="alt" data-zu="an">Ich habe schon ein Konto</button>${legal}`,
    an:()=>`${marke}${reiter}<h1>Anmelden</h1><form>${feldMail}${feldPw()}${meldung}<button type="submit">Anmelden</button></form>
      <button type="button" class="link" data-zu="weg">Passwort vergessen?</button><button type="button" class="alt" data-zu="neu">Neu hier? Konto anlegen</button><p style="text-align:center"><small>Dein Konto von DigiFit gilt auch hier.</small></p>${legalKurz}`,
    neu:()=>`${marke}<h1>Konto anlegen</h1><form>${feldMail}${feldPw(true)}
      ${HAKEN}
      ${meldung}<button type="submit">Konto anlegen</button></form><button type="button" class="link" data-zu="an">Ich habe schon ein Konto, auch von DigiFit</button>${legalKurz}`,
    post:()=>`${marke}<h1>Schau in dein Postfach</h1><p>Wir haben eine Mail an <b>${esc(mail)}</b> geschickt. Tippe dort auf den Link${NAT?' und komm dann hierher zurück':''}.</p>
      ${meldung}<button type="button" id="g-fertig">Link angetippt, weiter</button><button type="button" class="link" id="g-noch">Mail noch mal schicken</button><button type="button" class="link" data-zu="neu">Adresse ändern</button>
      <p><small>Nichts da? Schau auch im Spam-Ordner. Hattest du schon ein Konto, kommt keine Mail. Dann <a href="#" data-zu="an">melde dich an</a>.</small></p>`,
    weg:()=>`${marke}<h1>Passwort vergessen?</h1><p>Kein Problem. Du bekommst einen Link per Mail.</p><form>${feldMail}${meldung}<button type="submit">Link schicken</button></form><button type="button" class="link" data-zu="an">Zurück zum Anmelden</button>`
  };
  const an=async()=>{const {error}=await sb.auth.signInWithPassword({email:mail,password:pw});return error?authFehler(error):''};
  const tun={
    async an(){const f=await an();if(f==='unbestaetigt')await zeig('post','Fast geschafft: Der Link in der Mail fehlt noch.');else if(f)msg(f)},
    async neu(){
      if(pw.length<8){msg('Das Passwort braucht mindestens 8 Zeichen.');$('#g-pw').focus();return}
      if(!$('#g-agb').checked||!$('#g-art9').checked){msg(HAKEN_FEHLEN);$($('#g-agb').checked?'#g-art9':'#g-agb').focus();return}
      try{localStorage.setItem('fokus.consent',LEGAL_V)}catch{}
      const {data,error}=await sb.auth.signUp({email:mail,password:pw,options:{emailRedirectTo:seite(),data:{consent:LEGAL_V,...(eingeladen()?{einladung:eingeladen()}:{})}}});
      if(error)msg(authFehler(error));else if(!data.session)await zeig('post')},
    async weg(){const {error}=await sb.auth.resetPasswordForEmail(mail,{redirectTo:seite()});msg(error?authFehler(error):'Wenn es ein Konto gibt, kommt gleich eine Mail. Schau auch im Spam-Ordner.')}
  };
  // Knopf sperren, solange etwas läuft, damit ein zweiter Tipp nichts doppelt auslöst
  const los=async(b,fn)=>{if(b.disabled)return;b.disabled=true;msg('Einen Moment …');try{await fn()}catch(e){msg(authFehler(e))}finally{b.disabled=false}};
  async function zeig(k,t){
    g=await shell(S[k]());g.firstChild.classList.toggle('start',k==='start');g.scrollTop=0;
    if($('#g-mail'))$('#g-mail').value=mail;if($('#g-pw'))$('#g-pw').value=pw;if(t)msg(t);
    g.querySelectorAll('[data-zu]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();merk();zeig(b.dataset.zu)}));
    const f=$('form');if(f)f.addEventListener('submit',e=>{e.preventDefault();merk();los(f.querySelector('[type=submit]'),tun[k])});
    if($('#g-auge'))auge($('#g-auge'),$('#g-pw'));
    // Der Einladungscode steht nur in der Adresse, auf der anderen Seite wäre er weg
    if($('#g-vorteile'))$('#g-vorteile').addEventListener('click',()=>{if(eingeladen())einlMerk(eingeladen())});
    if(k==='post'){
      $('#g-fertig').addEventListener('click',e=>los(e.currentTarget,async()=>{if(!pw){await zeig('an');return}const x=await an();if(x)msg(x==='unbestaetigt'?'Der Link wurde noch nicht angetippt. Lass dir Zeit.':x)}));
      $('#g-noch').addEventListener('click',e=>los(e.currentTarget,async()=>{const {error}=await sb.auth.resend({type:'signup',email:mail,options:{emailRedirectTo:seite()}});msg(error?authFehler(error):'Ist noch mal unterwegs.')}));
    }
    const h=$('h1');h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true});
  }
  await domReady();
  // „Konto anlegen“ auf vorteile.html
  const neu=location.hash==='#neu';if(neu)history.replaceState(null,'',location.pathname+location.search);
  await zeig(neu?'neu':LINK.kaputt||kontoDa()?'an':'start',LINK.kaputt?'Der Link ist abgelaufen oder wurde schon benutzt. Probier einfach, dich anzumelden.':'');
  const {data:sub}=sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY'){newPwUi()}else if(s&&s.user){sub.subscription.unsubscribe();uid=s.user.id;resolve(true)}});
})}
async function newPwUi(){const g=await shell(`${marke}<h1>Neues Passwort</h1><form novalidate><label for="g-npw">Passwort <small>Mindestens 8 Zeichen</small><span class="pw"><input id="g-npw" type="password" minlength="8" autocomplete="new-password"><button type="button" id="g-auge" aria-label="Passwort zeigen">Zeigen</button></span></label><div class="msg" id="g-msg" role="status"></div><button id="g-save" type="submit">Speichern</button></form>`);
  auge(g.querySelector('#g-auge'),g.querySelector('#g-npw'));
  g.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const pw=g.querySelector('#g-npw').value;if(pw.length<8){g.querySelector('#g-msg').textContent='Das Passwort braucht mindestens 8 Zeichen.';return}const {error}=await sb.auth.updateUser({password:pw});g.querySelector('#g-msg').textContent=error?(error.code==='same_password'?'Das ist dein altes Passwort. Nimm ein anderes.':authFehler(error)):'Gespeichert. Einen Moment …';if(!error)setTimeout(()=>location.reload(),800)})}
const money=c=>(c/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});
const BILL={monat:'pro Monat',jahr:'pro Jahr',einmalig:'einmalig',kostenlos:''};
async function paywallUi(acc){
  if(acc&&acc.offline){const g=await shell('<h1>Gerade keine Verbindung</h1><p>Fluselo erreicht den Server nicht. Deine Daten sind sicher. Prüf kurz dein Internet und versuch es dann noch mal.</p><button id="g-re">Noch mal versuchen</button>');
    g.querySelector('#g-re').addEventListener('click',()=>location.reload());addEventListener('online',()=>location.reload(),{once:true});return}
  const {data:plans}=await sb.from('fokus_plans').select('*').eq('active',true).order('sort');
  const {data:set}=await sb.from('fokus_settings').select('*').eq('key','contact').maybeSingle();
  const contact=set&&set.value?String(set.value):'';
  const {data:{user}}=await sb.auth.getUser();
  if(acc&&acc.status==='pending'){const g=await shell(`<h1>Fast geschafft</h1><p>Dein Konto ist angelegt und wartet auf Freischaltung. Schau einfach später wieder rein, dann geht es los.</p>
    <form id="g-einl"><label>Hat dich jemand eingeladen? Dann geht es sofort los.<input id="g-code" type="text" maxlength="12" placeholder="Code, zum Beispiel ABCD-EFGH" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><div class="msg" role="status" id="g-msg"></div><button type="submit">Mit Code starten</button></form>${contact?'<p><small>Fragen? '+esc(contact)+'</small></p>':''}<button class="alt" id="g-re">Neu prüfen</button><button class="alt" id="g-sup">Support schreiben</button><button class="alt" id="g-out">Abmelden</button><button class="link" id="g-del">Konto löschen</button>${legal}`);
    g.querySelector('#g-re').addEventListener('click',()=>location.reload());g.querySelector('#g-sup').addEventListener('click',supportUi);g.querySelector('#g-out').addEventListener('click',()=>window.fokusAccount.signOut());g.querySelector('#g-del').addEventListener('click',delUi);
    g.querySelector('#g-einl').addEventListener('submit',async e=>{e.preventDefault();const c=g.querySelector('#g-code').value.trim(),b=e.target.querySelector('button');if(!c||b.disabled)return;b.disabled=true;
      const x=await mitCode(c);if(x==='ok'){location.reload();return}b.disabled=false;
      g.querySelector('#g-msg').textContent={invalid:'Der Code passt nicht oder gilt nicht mehr. Lass dir einfach einen neuen schicken.',slow_down:'Das waren viele Versuche. Probier es in einer Stunde noch mal.',voll:'Über diese Person sind gerade schon viele dazugekommen. Dein Konto wird von Hand freigeschaltet.'}[x]||'Das hat gerade nicht geklappt. Versuch es gleich noch mal.'});return}
  // Solange nichts verkauft wird, und in der Handy-App immer (Store-Regeln): keine Preise und keine Kauf-Links.
  // „Pausiert“ hebt nur die Verwaltung wieder auf. Dann auch nichts zum Kaufen zeigen, eine Zahlung würde nichts öffnen.
  if(NAT||!(acc&&acc.live)||acc.status==='paused'){const g=await shell(`<h1>Dein Zugang</h1><p>Für dieses Konto ist Fluselo gerade nicht freigeschaltet. Deine Daten bleiben gespeichert.</p>${contact?'<p><small>Fragen? '+esc(contact)+'</small></p>':''}<button class="alt" id="g-re">Neu prüfen</button><button class="alt" id="g-sup">Support schreiben</button><button class="alt" id="g-out">Abmelden</button><button class="link" id="g-del">Konto löschen</button>${legal}`);
    g.querySelector('#g-re').addEventListener('click',()=>location.reload());g.querySelector('#g-sup').addEventListener('click',supportUi);g.querySelector('#g-out').addEventListener('click',()=>window.fokusAccount.signOut());g.querySelector('#g-del').addEventListener('click',delUi);return}
  const g=await shell(`<h1>Dein Zugang</h1><p>${acc.status==='trial'?'Deine Probezeit ist vorbei.':'Du hast gerade keinen aktiven Zugang.'} Wähl ein Paket, um weiterzumachen. Deine Daten bleiben gespeichert.</p>
   ${(plans||[]).filter(p=>p.price_cents>0).map(p=>`<div class="plan"><b>${esc(p.name)}</b><span class="price">${money(p.price_cents)} <small style="font-size:14px;font-weight:500">${BILL[p.billing]||''}</small></span><p>${esc(p.description)}</p>
     ${/^https:\/\//.test(p.checkout_url)?`<a class="buy" href="${esc(p.checkout_url)}${p.checkout_url.includes('?')?'&':'?'}prefilled_email=${encodeURIComponent(user&&user.email||'')}&client_reference_id=${encodeURIComponent(uid+'__'+p.id)}" target="_blank" rel="noopener">Buchen</a>`:'<p><small>Buchung bald möglich.</small></p>'}</div>`).join('')}
   <p><small>Nach der Zahlung wird dein Zugang freigeschaltet. ${contact?'Fragen? '+esc(contact):''}</small></p>
   <button class="alt" id="g-re">Ich habe bezahlt, neu prüfen</button><button class="alt" id="g-out">Abmelden</button><button class="link" id="g-del">Konto löschen</button>${legal}`);
  g.querySelector('#g-del').addEventListener('click',delUi);
  g.querySelector('#g-re').addEventListener('click',()=>location.reload());
  g.querySelector('#g-out').addEventListener('click',()=>window.fokusAccount.signOut());
}
/* Support für alle, die (noch) nicht in die App dürfen: Tickets lesen und schreiben, ohne Anhänge */
async function supportUi(){
  const g=await shell(`<h1>Support</h1><p>Schreib kurz, was los ist. Das liest ein Mensch. Bitte keine Passwörter.</p><div id="g-sl"></div><form id="g-sf"><label>Deine Nachricht<textarea id="g-st" maxlength="3000" rows="5"></textarea></label><div class="msg" id="g-msg" role="status"></div><button type="submit">Abschicken</button></form><button class="alt" id="g-sz">Zurück</button>${legalKurz}`),
    q=s=>g.querySelector(s),m=t=>{q('#g-msg').textContent=t};
  const zeig=async()=>{const l=await window.fokusSupport.liste();q('#g-sl').innerHTML=l.map(t=>`<div class="plan"><b>Ticket ${+t.id}</b>${(t.texte||[]).map(x=>`<p style="white-space:pre-wrap;overflow-wrap:anywhere"><b>${x.team?'Support':'Du'}:</b> ${esc(x.text)}</p>`).join('')}</div>`).join('');l.filter(t=>t.neu).forEach(t=>window.fokusSupport.gelesen(t.id).catch(()=>{}));return l};
  let L=zeig().catch(()=>[]);
  q('#g-sz').addEventListener('click',()=>location.reload());
  q('#g-sf').addEventListener('submit',async e=>{e.preventDefault();const b=e.target.querySelector('button'),t=q('#g-st').value.trim();if(!t||b.disabled)return;b.disabled=true;m('Einen Moment …');
    // Läuft schon ein Gespräch, geht es dort weiter
    try{const l=(await L).filter(x=>x.status!=='erledigt')[0];l?await window.fokusSupport.antwort(+l.id,t):await window.fokusSupport.neu('konto',t,'');q('#g-st').value='';m('Ist angekommen. Die Antwort steht dann hier, und du bekommst einen Hinweis per E-Mail.');L=zeig().catch(()=>[])}
    catch(x){m(/zu viele/.test(x&&x.message||'')?'Für heute sind das genug Nachrichten. Morgen geht es weiter.':'Das hat gerade nicht geklappt. Versuch es gleich noch mal.')}b.disabled=false})}
/* Konto löschen, auch für alle, die (noch) keinen Zugang haben */
async function delUi(){const g=await shell(`<h1>Konto löschen</h1><p>Dein Konto wird sofort und endgültig gelöscht, mit allen Inhalten. Es gilt auch für DigiFit: Hast du dort Daten, sind sie danach ebenfalls weg.</p><label>Zum Bestätigen LÖSCHEN eintippen<input id="g-dw" type="text" autocomplete="off"></label><button id="g-dgo">Endgültig löschen</button><button class="alt" id="g-dno">Zurück</button><div class="msg" id="g-msg" role="status"></div>`);
  const m=t=>g.querySelector('#g-msg').textContent=t;g.querySelector('#g-dno').addEventListener('click',()=>location.reload());
  g.querySelector('#g-dgo').addEventListener('click',async()=>{if(g.querySelector('#g-dw').value.trim().toUpperCase()!=='LÖSCHEN'){m('Bitte LÖSCHEN eintippen.');return}m('Wird gelöscht …');try{await window.fokusAccount.deleteAll()}catch{m('Das Löschen hat nicht geklappt. Bitte versuch es noch mal.')}})}
let ACC=null;
/* Zustimmung zu AGB und Gesundheitsangaben (Art. 9): beim Anlegen gibt man sie hier, ein Konto aus DigiFit hat sie noch nicht.
   Wird die Mail in einem anderen Browser bestätigt, steht sie nur am Konto (user_metadata.consent) und kommt hier in die Tabelle. */
const JA_M='fluselo.ja',jaMerk=()=>{try{localStorage.setItem(JA_M,uid)}catch{}};
const jaSpeichern=async()=>{const {error}=await sb.from('fokus_consents').upsert(['agb_datenschutz','art9'].map(kind=>({uid,kind,version:LEGAL_V})));if(error)throw error;jaMerk()};
async function jaPruefen(){
  if(ohneNetz)return;
  const {data,error}=await flott(sb.from('fokus_consents').select('kind').eq('uid',uid).eq('kind','art9').limit(1),{error:1});if(error)return;
  if(data.length){jaMerk();return}
  const {data:{session}}=await sb.auth.getSession();
  if(session&&session.user.user_metadata.consent===LEGAL_V){try{await jaSpeichern()}catch{}return}
  const g=await shell(`<h1>Kurz dein Okay</h1><p>Du nutzt Fluselo mit deinem bestehenden Konto. Bevor es losgeht, brauchen wir einmal deine Zustimmung.</p>${HAKEN}<div class="msg" role="status" id="g-msg"></div><button id="g-ja">Zustimmen und weiter</button><button class="alt" id="g-out">Abmelden</button>${legal}`);
  g.querySelector('#g-out').addEventListener('click',()=>window.fokusAccount.signOut());
  await new Promise(r=>g.querySelector('#g-ja').addEventListener('click',async e=>{const b=e.currentTarget,m=t=>g.querySelector('#g-msg').textContent=t;
    if(!g.querySelector('#g-agb').checked||!g.querySelector('#g-art9').checked){m(HAKEN_FEHLEN);return}
    b.disabled=true;try{await jaSpeichern();r()}catch{b.disabled=false;m('Das Speichern hat nicht geklappt. Versuch es gleich noch mal.')}}));
}
/* KI: für Admins, für Konten mit einem Paket mit KI und, wenn „KI für alle“ in der Verwaltung an ist, gratis mit Tageslimit (ACC.ki_frei).
   Alle außer Admins stimmen vorher ausdrücklich zu. */
const KI_M='fluselo.ki';let kiAn=false;
const kiMerk=v=>{try{if(v===undefined)return localStorage.getItem(KI_M);localStorage.setItem(KI_M,v)}catch{}return v};
async function kiSetzen(an){
  const {error}=an?await sb.from('fokus_consents').upsert({uid,kind:'ki',version:LEGAL_V}):await sb.from('fokus_consents').delete().eq('uid',uid).in('kind',['ki','stimme']);if(!an)stimmeMerk(false);
  if(error)throw error;kiMerk(an?'an':'aus');kiAn=an}
async function kiPruefen(acc){
  if(!acc.ki||acc.admin){kiAn=!!acc.ki;return}
  const {data,error}=ohneNetz?{error:1}:await flott(sb.from('fokus_consents').select('kind').eq('uid',uid).eq('kind','ki').limit(1),{error:1});
  if(error){kiAn=kiMerk()==='an';return}
  kiAn=!!(data&&data.length);if(kiAn){kiMerk('an');return}
  if(kiMerk()==='aus')return;
  const g=await shell(`<h1>KI ist für dich frei</h1><p>Für dein Konto wurden KI-Funktionen freigeschaltet: mit deinem Helfer reden, Aufgaben zerlegen, den Tag planen.${acc.ki_frei?` Das ist kostenlos, bis zu ${+acc.ai_per_day||0}-mal am Tag.`:''}</p><p>Dafür gehen deine Eingaben und der nötige Zusammenhang (zum Beispiel dein Name, Aufgaben und Akku-Stand) an den KI-Anbieter Anthropic in den USA. Darin können Angaben zu deiner Gesundheit stecken. Das passiert nur, wenn du zustimmst (Art. 9 Abs. 2 lit. a DSGVO). Du kannst es jederzeit im Profil wieder ausschalten. Was genau wohin geht, steht unten unter „Datenschutz“ ganz oben.</p>
   <button id="g-kia">Zustimmen und KI nutzen</button><button class="alt" id="g-kio">Ohne KI weiter</button><div class="msg" id="g-msg" role="status"></div>${legal}`);
  await new Promise(r=>{g.querySelector('#g-kia').addEventListener('click',async()=>{try{await kiSetzen(true);r()}catch{g.querySelector('#g-msg').textContent='Das Speichern hat nicht geklappt. Versuch es gleich noch mal.'}});
    g.querySelector('#g-kio').addEventListener('click',()=>{kiMerk('aus');r()})});
}
const accAlt=()=>{try{const c=JSON.parse(localStorage.getItem('fokus.acc')||'null');if(c&&c.ok&&(!c.valid_until||new Date(c.valid_until)>new Date()))return c}catch{}return null};
const accFrag=()=>sb.rpc('fokus_my_access').then(({data,error})=>{if(error)throw error;try{localStorage.setItem('fokus.acc',JSON.stringify({...data,at:Date.now()}))}catch{}return data});
/* Bekanntes Gerät: Konto, Zugang und letzter Stand liegen schon hier. Dann startet die App sofort, und der Server wird nebenher gefragt.
   Er prüft ohnehin jede Anfrage selbst. Alles, was eine Seite braucht (Anmeldung, Links aus Mails, Zustimmungen), geht den normalen Weg. */
let schnell=false,neuAn=false;
function schnellStart(){
  const wer=gemerkt(),acc=accAlt(),ls=k=>{try{return localStorage.getItem(k)}catch{return null}};
  if(!wer||!acc||LINK.neuesPw||LINK.kaputt||/[?#&](access_token|code)=/.test(location.href)||ls('fokus.consent')||ls(JA_M)!==wer||ls('fokus.srv')!==CFG.url||ls('fokus.v1.mu')!==wer||(ls('fokus.v1.m')||'').length<3)return false;
  if(acc.ki&&!acc.admin&&!kiMerk())return false;
  uid=wer;ACC=acc;kiAn=!!acc.ki&&(!!acc.admin||kiMerk()==='an');schnell=true;
  accFrag().then(async d=>{
    if(!d.ok)return location.reload(); // Zugang ist zu: Der Neustart zeigt die passende Seite
    ACC=d;
    if(!d.ki||d.admin){if(kiAn&&!d.ki)kiAn=false;return}
    const {data,error}=await sb.from('fokus_consents').select('kind').eq('uid',uid).eq('kind','ki').limit(1);if(error)return;
    if(data&&data.length)kiMerk('an');
    else if(kiAn){kiAn=false;try{localStorage.removeItem(KI_M)}catch{}} // auf einem anderen Gerät zurückgezogen
  }).catch(()=>{});
  return true;
}
async function checkAccess(){
  const alt=accAlt(),frag=accFrag();
  try{
    const d=await(alt?flott(frag,null):frag);if(d){ACC=d;return d}
    // Antwort kommt später: Ist der Zugang inzwischen zu, zeigt der Neustart das an
    ohneNetz=true;frag.then(x=>{if(x&&!x.ok)location.reload()}).catch(()=>{})}
  catch{ohneNetz=true}
  if(alt){ACC=alt;return alt}
  return {ok:navigator.onLine===false,offline:true}
}
/* Mit einem gültigen Partner-Code entfällt das Warten auf die Freischaltung (supabase/fokus_partner.sql).
   Der Code bleibt gemerkt, die App fragt danach „Mit … verbinden?“. */
async function mitCode(c){try{const {data,error}=await sb.rpc('fokus_invite_join',{p_code:c});if(error)throw error;if(data==='ok')einlMerk(c);return data}catch{return ''}}
async function gate(){
  if(!sb){await shell('<h1>Fluselo</h1><p>Die Verbindung zum Server ist nicht eingerichtet (config.js).</p>');return new Promise(()=>{})}
  const wacht=()=>sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'&&!raus)location.reload()});
  if(schnellStart()){wacht();return true}
  const wer=gemerkt(),{data:{session}}=await(wer?flott(sb.auth.getSession(),{data:{}}):sb.auth.getSession());
  if(session&&session.user)uid=session.user.id;
  else if(wer&&gemerkt()){uid=wer;ohneNetz=true} // noch gemerkt, also nur gerade nicht erneuert. Eine ungültige Anmeldung räumt supabase-js weg.
  else{await loginUi();neuAn=true}
  wacht();
  try{localStorage.setItem(KONTO_M,'1')}catch{}
  // Der Link aus „Passwort vergessen?“ meldet gleich an, das neue Passwort muss trotzdem noch gesetzt werden
  if(LINK.neuesPw){await newPwUi();return new Promise(()=>{})}
  try{const v=localStorage.getItem('fokus.consent');if(v&&ohneNetz)throw 0;if(v)await sb.from('fokus_consents').upsert([{uid,kind:'agb_datenschutz',version:v},{uid,kind:'art9',version:v}]);localStorage.removeItem('fokus.consent')}catch{}
  try{einlKonto=session&&session.user&&session.user.user_metadata.einladung||(uid&&!ohneNetz&&(await sb.auth.getSession()).data.session?.user.user_metadata.einladung)||'';if(einlKonto&&!localStorage.getItem(EINL_M))einlMerk(einlKonto)}catch{}
  let acc=await checkAccess();
  if(acc&&acc.status==='pending'&&!acc.offline&&eingeladen()&&await mitCode(eingeladen())==='ok')acc=await checkAccess();
  if(!acc||!acc.ok){await paywallUi(acc);return new Promise(()=>{})}
  await jaPruefen();
  await kiPruefen(acc);
  if(G2)G2.remove();document.documentElement.style.overflow='';
  return true;
}
/* Abmelden gilt nur für dieses Gerät (scope local): Das Konto teilt sich Fluselo mit DigiFit, dort soll man angemeldet bleiben.
   Vorher die Mitteilungen lösen, sonst kommen hier weiter Aufgabentitel an, auch wenn sich jemand anderes anmeldet. */
async function abmelden(){
  raus=true;
  try{await flott(NAT?NAT.abmelden():window.fokusPush.geraetWeg())}catch{}
  try{await flott(sb.auth.signOut({scope:'local'}))}catch{}
  try{localStorage.removeItem(sb.auth.storageKey)}catch{} // ohne Netz räumt supabase-js nicht auf
}
window.fokusAccount={
  get signedIn(){return !!uid},
  get uid(){return uid},
  // Beim Start kam keine Antwort: Die App wartet dann nicht lange, sondern zeigt gleich den Stand vom Gerät
  get ohneNetz(){return ohneNetz},
  // Der letzte Stand vom Gerät darf sofort zu sehen sein
  get schnell(){return schnell},
  // Gerade erst angemeldet: Was ohne Namen auf dem Gerät liegt, kann von jemand anderem sein
  get neuAn(){return neuAn},
  get access(){return ACC},
  // Nur gesetzt, wenn KI für dieses Konto frei ist und man sie selbst an- und ausschalten kann
  get kiWahl(){return ACC&&ACC.ki&&!ACC.admin?{an:kiAn}:null},
  // Gratis-KI: so viele Anfragen am Tag, sonst 0. Die App fragt die KI dann nur, wenn man es selbst antippt
  get kiFrei(){return ACC&&ACC.ki_frei?+ACC.ai_per_day||0:0},
  // Heute keine KI mehr: 'tag' (Tageslimit) oder 'monat' (Gratis-Budget leer), sonst ''
  get kiLeer(){return kiLeer&&kiLeer.tag===new Date().toDateString()?kiLeer.grund:''},
  async kiSetzen(an){await kiSetzen(an);location.reload()},
  get isAdmin(){return !!(ACC&&ACC.admin)},
  async signOut(){await abmelden();try{await caches.delete('wusel-ics')}catch{}try{['fokus.acc',KI_M,STIMME_M,'fokus.v1','fokus.v1.vor','fokus.v1.m','fokus.v1.mu','fokus.v1.sh',EINL_M,'wusel.push','wusel.pushask','wusel.calok','wusel.digifit.sum','fluselo.hilfe','fluselo.termine','fluselo.sanft','fluselo.entwurf','fluselo.ticket'].forEach(k=>localStorage.removeItem(k))}catch{}location.reload()},
  async cancel(){const {data:{session}}=await sb.auth.getSession();const r=await fetch(CFG.url+'/functions/v1/fokus-cancel',{method:'POST',headers:{'Content-Type':'application/json',apikey:CFG.key,Authorization:'Bearer '+(session&&session.access_token)},body:'{}'});const o=await r.json().catch(()=>({}));if(!r.ok)throw o;return o},
  async email(){const {data:{user}}=await sb.auth.getUser();return user&&user.email||''},
  async deleteMe(){return this.weg('fokus_delete_me',()=>sb.auth.updateUser({data:{consent:null}}))}, // die Zustimmung ist damit widerrufen
  // Das ganze Konto samt Login, gilt auch für DigiFit (Funktion stammt von dort und beendet auch laufende Abos)
  async deleteAll(){return this.weg('delete_account')},
  async weg(f,noch){const {error}=await sb.rpc(f);if(error)throw error;if(noch)try{await flott(noch())}catch{}await abmelden();try{localStorage.clear();await caches.delete('wusel-ics')}catch{}location.reload()}
};
// KI-Antwort melden (supabase/fokus_meldungen.sql)
window.fokusMelden=async(grund,text)=>{const {error}=await sb.from('fokus_reports').insert({uid,grund,text:String(text).slice(0,4000)});if(error)throw error};
/* ---- Support-Tickets (supabase/fokus_support.sql) ---- */
const ANH=()=>sb.storage.from('fokus-support'),ENDE={'image/png':'png','image/webp':'webp','video/mp4':'mp4','video/quicktime':'mov','video/webm':'webm'};
window.fokusSupport={
  liste:async()=>await rpc('fokus_tickets_mein')||[],
  neu:(thema,text,geraet,dateien)=>rpc('fokus_ticket_neu',{p_thema:thema,p_text:text,p_geraet:geraet||'',p_dateien:dateien||[]}),
  antwort:(id,text,dateien)=>rpc('fokus_ticket_antwort',{p_id:id,p_text:text,p_dateien:dateien||[]}),
  gelesen:id=>rpc('fokus_ticket_gelesen',{p_id:id}),
  async weg(t){const p=(t.texte||[]).flatMap(x=>x.dateien||[]);await rpc('fokus_ticket_weg',{p_id:+t.id});if(p.length)try{await ANH().remove(p)}catch{}}, // sonst räumt der Server nachts auf
  async datei(blob){const p=uid+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)+'.'+(ENDE[blob.type]||'jpg');const {error}=await ANH().upload(p,blob,{contentType:blob.type});if(error)throw error;return p},
  async links(p){const {data,error}=await ANH().createSignedUrls(p,3600);if(error)throw error;return Object.fromEntries((data||[]).filter(x=>x.signedUrl).map(x=>[x.path,x.signedUrl]))}
};
/* ---- Gemeinsame Aufgaben (supabase/fokus_gemeinsam.sql) ---- */
const rpc=async(n,a)=>{const {data,error}=await sb.rpc(n,a);if(error)throw error;return data};
window.fokusShared={
  // ok=false: Tabelle gibt es in diesem Projekt (noch) nicht, die App blendet den Bereich aus
  async load(){
    const p=await rpc('fokus_partner_stand',{})||{},o={partner:p.uid||'',name:p.name||'',style:p.style||null,invite:p.invite||null};
    // Offene zuerst, sonst fallen sie nach vielen gemeinsamen Aufgaben hinten aus der Liste
    const {data,error}=await sb.from('fokus_shared').select('*').order('done_at',{ascending:false,nullsFirst:true}).order('created_at',{ascending:false}).limit(200);
    if(error){if(['PGRST205','42P01','42501'].includes(error.code))return {...o,ok:false,list:[]};throw error}
    return {...o,ok:true,list:data||[]}},
  inviteNew:fresh=>rpc('fokus_invite_new',{p_new:fresh}),
  inviteCancel:()=>rpc('fokus_invite_cancel',{}),
  inviteUse:(code,ok)=>rpc('fokus_invite_use',{p_code:code,p_ok:ok}),
  // Einladung erledigt (angenommen, abgelehnt oder ungültig): auch am Konto vergessen
  inviteDone(){if(einlKonto){einlKonto='';sb.auth.updateUser({data:{einladung:null}}).catch(()=>{})}},
  unpair:()=>rpc('fokus_unpair',{}),
  create:(partner,title,mins,steps,einkauf)=>rpc('fokus_shared_new',{p_partner:partner,p_title:title,p_mins:mins,p_steps:steps,p_einkauf:!!einkauf}),
  // Grüße, die man gerade in der App gelesen hat, müssen nicht noch als Mitteilung aufs Gerät
  gelesen(){sb.from('fokus_reminders').delete().eq('uid',uid).eq('key','partner_gruss').is('sent_at',null).then(()=>{},()=>{})},
  act:(id,act,step,val)=>rpc('fokus_shared_act',{p_id:id,p_act:act,p_step:step??null,p_val:val??null}),
  async remove(id){const {error}=await sb.from('fokus_shared').delete().eq('id',id);if(error)throw error},
  watch(cb){let t;const go=()=>{clearTimeout(t);t=setTimeout(cb,300)};
    sb.channel('f-shared').on('postgres_changes',{event:'*',schema:'public',table:'fokus_shared'},go).subscribe();
    setInterval(()=>{if(document.visibilityState==='visible')cb()},30000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')cb()})}
};
/* ---- Zusammen auf dem Globus (treff.js, supabase/fokus_treff.sql) ---- */
window.fokusTreff=rpc;
/* ---- Push-Erinnerungen ---- */
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
const isIos=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
// Push-Anmeldungen gelten nur für den Server, auf dem sie entstanden sind (eigener VAPID-Schlüssel).
const PSRV='fokus.push.srv',srvOk=()=>{try{return localStorage.getItem(PSRV)===CFG.url}catch{return true}};
// „ready“ wartet ewig, wenn der Service Worker nicht starten konnte
const swDa=()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,no)=>setTimeout(()=>no({code:'server'}),8000))]);
const anmeldung=async()=>(await swDa()).pushManager.getSubscription();
/* Abgleich mit dem Server (supabase/fokus_erinnern.sql). Er läuft auf jedem Gerät, auch wenn dort keine Nachrichten ankommen sollen:
   Was am Computer eingetragen oder abgehakt wird, muss das Handy wissen. geraete zählt, wie viele Geräte des Kontos
   Erinnerungen bekommen (null = noch nicht gefragt). Bei 0 wird nichts übertragen. */
let geraete=null,letzte='',kette=Promise.resolve();
async function abgleich(liste){
  if(!uid||raus||geraete===0)return;
  const sig=JSON.stringify(liste);if(sig===letzte)return;
  const {data:{session}}=await sb.auth.getSession();if(!session)throw {code:'anmeldung'};
  let g='x';try{g=localStorage.getItem('fokus.geraet')||'x'}catch{}
  const ruf=async p_liste=>{const body=JSON.stringify({p_liste,p_geraet:g});
    // keepalive: kommt auch an, wenn man die App gleich nach dem Eintragen schließt (geht nur bis 64 KB)
    const r=await fetch(CFG.url+'/rest/v1/rpc/fokus_erinnern',{method:'POST',keepalive:new Blob([body]).size<6e4,headers:{'Content-Type':'application/json',apikey:CFG.key,Authorization:'Bearer '+session.access_token},body});
    if(!r.ok)throw {code:'server'};return geraete=(await r.json()).geraete};
  // Erst fragen, ob überhaupt ein Gerät wartet. Ohne eins verlassen die Texte dieses Gerät nicht.
  if(geraete===null&&!await ruf(null))return;
  letzte=await ruf(liste.map(x=>({...x,at:new Date(x.at).toISOString()})))?sig:'';
}
window.fokusPush={
  // 'ok' | 'needs-install' (iPhone im Browser) | 'unsupported'
  support(){if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))return isIos&&!standalone()?'needs-install':'unsupported';return 'ok'},
  async state(){if(this.support()!=='ok')return 'off';if(Notification.permission==='denied')return 'denied';
    try{const s=await anmeldung();return s&&srvOk()&&Notification.permission==='granted'?'on':'off'}catch{return 'off'}},
  async enable(){
    if(this.support()!=='ok')throw {code:this.support()};
    const perm=await Notification.requestPermission();if(perm!=='granted')throw {code:'denied'};
    await this.eintragen();return true},
  // Dieses Gerät beim Browser anmelden und beim Server eintragen. Fragt nicht nach, die Erlaubnis muss schon da sein.
  async eintragen(){
    const {data:key,error}=await sb.rpc('fokus_vapid_public');if(error||!key)throw {code:'server'};
    const r=await swDa(),k=b64u(key);let sub=await r.pushManager.getSubscription();
    const alt=sub&&sub.options&&sub.options.applicationServerKey;
    if(sub&&(!srvOk()||(alt&&String(new Uint8Array(alt))!==String(k)))){await sub.unsubscribe();sub=null}
    sub=sub||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
    const j=sub.toJSON(),{error:e2}=await sb.rpc('fokus_geraet_an',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});
    if(e2)throw {code:'server'};try{localStorage.setItem(PSRV,CFG.url)}catch{}this.frisch()},
  /* Beim Start: Browser tauschen Anmeldungen manchmal still aus, und der Server wirft tote weg. Dann käme nichts mehr an,
     obwohl hier „An“ steht. Deshalb jedes Mal neu eintragen. Ohne Netz bleibt alles, wie es ist. */
  async pruefen(){if(this.support()!=='ok')return 'off';if(Notification.permission!=='granted')return Notification.permission==='denied'?'denied':'off';
    try{await this.eintragen()}catch(e){if(!e||e.code!=='server')return this.state()}return 'on'},
  async geraetWeg(){if(this.support()!=='ok'||!await navigator.serviceWorker.getRegistration())return;
    const s=await anmeldung();if(s){await s.unsubscribe();await sb.from('fokus_push_subs').delete().eq('endpoint',s.endpoint);
      // War es das letzte Gerät, löscht der Server auch die geplanten Erinnerungen. Andere Geräte behalten ihre.
      await sb.rpc('fokus_erinnern',{p_liste:null})}},
  async disable(){try{await this.geraetWeg()}catch{}this.frisch()},
  async test(){const at=new Date(Date.now()+60e3).toISOString();
    const {error}=await sb.from('fokus_reminders').upsert({uid,key:'test',at,title:'Fluselo',body:'So sehen deine Erinnerungen aus. 👋',sent_at:null,versuche:0});if(error)throw error},
  // list: [{key, at (ms), title, body, statt}], immer vollständig. sicher=false: Der Stand vom Server fehlt noch, also nichts überschreiben
  sync(list,sicher){return kette=kette.catch(()=>{}).then(()=>sicher?abgleich(list):undefined)},
  // Beim nächsten Abgleich wieder alles vergleichen, zum Beispiel weil ein anderes Gerät dazugekommen ist
  frisch(){geraete=null;letzte=''},
  // Schon angezeigte Nachrichten wegräumen, weg(key) entscheidet
  async aufraeumen(weg){if(this.support()!=='ok')return;const r=await navigator.serviceWorker.getRegistration();
    if(r)for(const n of await r.getNotifications())if(weg(n.tag))n.close()},
  // Wann auf diesem Gerät zuletzt etwas ankam (merkt sich sw.js)
  async zuletzt(){try{const r=await(await caches.open('fluselo-push')).match('zuletzt');return r?+await r.text():0}catch{return 0}}
};
// Die Handy-App plant ihre Meldungen selbst auf dem Gerät. Den Server hält sie für andere Geräte trotzdem auf dem Laufenden.
if(NAT){const web=window.fokusPush;window.fokusPush={...NAT.push,frisch:()=>web.frisch(),async sync(l,sicher){const [a,b]=await Promise.allSettled([NAT.push.sync(l),web.sync(l,sicher)]);if(a.reason||b.reason)throw a.reason||b.reason}}}
/* ---- Automatischer Kalender (Abo-Link) ---- */
const myTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch{return 'Europe/Berlin'}};
window.fokusCal={
  // null = aus, sonst {neutral, url}
  async get(){const {data,error}=await sb.from('fokus_cal').select('token,neutral,tz').maybeSingle();if(error)throw error;
    if(data&&data.tz!==myTz())return this.set(data.neutral);return this.out(data)},
  async set(neutral,fresh){const {data,error}=await sb.rpc('fokus_cal_set',{p_neutral:!!neutral,p_tz:myTz(),p_new:!!fresh});if(error)throw error;return this.out(data)},
  async off(){const {error}=await sb.rpc('fokus_cal_off');if(error)throw error;return null},
  out(d){return d&&d.token?{neutral:!!d.neutral,url:CFG.url+'/functions/v1/fokus-cal/'+d.token+'.ics'}:null}
};
/* ---- Termine aus dem eigenen Kalender. Der Link bleibt auf dem Server (supabase/functions/fokus-termine) ---- */
window.fokusTermine={async ruf(o){
  const {data:{session}}=await sb.auth.getSession();if(!session)throw {code:'anmelden'};
  const r=await fetch(CFG.url+'/functions/v1/fokus-termine',{method:'POST',signal:AbortSignal.timeout(3e4),headers:{'Content-Type':'application/json',apikey:CFG.key,Authorization:'Bearer '+session.access_token},body:JSON.stringify({...o,tz:myTz()})});
  const d=await r.json().catch(()=>({}));if(!r.ok||!Array.isArray(d.kalender))throw {code:d.fehler||'server'};return d.kalender}};
const dict=NAT?NAT.dict:makeDictation(),tts=NAT?NAT.tts:makeTts();
window.__fokusGate=gate().then(ok=>{
  let vor=tts;
  if(kiAn&&!ACC.ki_frei){ // natürliche Stimmen kosten extra und gehören nicht zur Gratis-KI
    const N=mitNatur(tts);vor=N.tts;
    window.fokusStimme={bereit:N.bereit,get erlaubt(){return stimmeMerk()},
      async erlauben(an){const q=sb.from('fokus_consents');const {error}=an?await q.upsert({uid,kind:'stimme',version:LEGAL_V}):await q.delete().eq('uid',uid).eq('kind','stimme');if(error)throw error;stimmeMerk(an)}};
    sb.from('fokus_consents').select('kind').eq('uid',uid).eq('kind','stimme').limit(1).then(({data,error})=>{if(!error)stimmeMerk(!!data.length)});
  }
  const caps={dictation:dict,tts:vor,db,user,sample:kiAn?sample:null};
  window.claude={use:async n=>caps[n]||null};
});
})();
