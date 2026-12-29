/* Die App startet immer aus der Gerätekopie, auch bei schlechtem Netz. Danach schaut der Worker im Hintergrund, ob es eine neue Fassung gibt.
   C: die Dateien der App, sie wechseln nur gemeinsam, damit alt und neu sich nie mischen. C-x: Seiten und Globus, Netz zuerst.
   M: Bilder und Modelle, bis zur nächsten Fassung.
   C muss nicht hochgezählt werden, schau() merkt jede geänderte Datei selbst. */
const C='fokus-v46',M='fluselo-medien',FILES=['./','./supabase.js','./shim.js','./teile.js','./helfer.js','./gemalt.js','./krise.js','./reden.js','./treff.js','./support.js','./config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./badge.png','./fonts.css','./fonts/bricolage-grotesque-latin-opsz-normal.woff2','./fonts/hanken-grotesk-latin-400-normal.woff2','./fonts/hanken-grotesk-latin-500-normal.woff2','./fonts/hanken-grotesk-latin-600-normal.woff2','./fonts/hanken-grotesk-latin-700-normal.woff2','./fonts/dm-mono-latin-400-normal.woff2','./fonts/dm-mono-latin-500-normal.woff2'];
const MEDIEN=/\.(webp|png|jpe?g|woff2|bin|task|wasm|mp3)$/,GEDULD=4000;
const basis=()=>new URL(self.registration.scope).pathname;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>{zuletzt=Date.now();return self.skipWaiting()}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>![C,C+'-x',M,'wusel-ics','fluselo-push'].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const gut=r=>r.ok&&r.type==='basic'&&!r.redirected;
// Vom Netz holen und nebenher in die Gerätekopie n legen
function hole(e,n){const netz=fetch(e.request);e.waitUntil(netz.then(r=>{if(gut(r)&&r.status===200){const k=r.clone();return caches.open(n).then(c=>c.put(e.request,k))}}).catch(()=>{}));return netz}
// Holt alle Dateien der App neu und tauscht sie nur komplett aus. Bricht das Netz ab, bleibt die alte Fassung heil.
let laeuft=null,zuletzt=0;
function schau(){
  if(laeuft||Date.now()-zuletzt<6e4)return laeuft;
  return laeuft=(async()=>{
    const c=await caches.open(C),da=await Promise.all(FILES.map(async f=>{
      const r=await fetch(f,{cache:'no-cache'});if(!gut(r))throw 0;
      const alt=await c.match(f),neu=await r.clone().arrayBuffer(),a=alt&&await alt.arrayBuffer();
      return {f,r,gleich:!!a&&gleich(a,neu)&&schutz(alt)===schutz(r)}}));
    zuletzt=Date.now();if(da.every(x=>x.gleich))return;
    await caches.delete(M); // neue Fassung, vielleicht auch neue Bilder
    await Promise.all(da.filter(x=>!x.gleich).map(x=>c.put(x.f,x.r)));
    for(const w of await self.clients.matchAll({type:'window'}))w.postMessage('neu');
  })().catch(()=>{}).finally(()=>{laeuft=null});
}
// Die Schutzschicht aus _headers liegt mit in der Gerätekopie. Ändert sie sich, zählt das auch als neue Fassung.
const schutz=r=>r.headers.get('content-security-policy');
function gleich(a,b){if(a.byteLength!==b.byteLength)return false;const x=new Uint8Array(a),y=new Uint8Array(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return false;return true}
self.addEventListener('message',e=>{if(e.data==='schau')e.waitUntil(Promise.resolve(schau()))});
const SCHALE=new Set(FILES.map(f=>new URL(f,self.registration.scope).pathname));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  // Kalender-Termin fürs iPhone: liegt nur auf dem Gerät (siehe calGo in index.html)
  if(u.pathname.endsWith('/kalender/termin.ics')){e.respondWith(caches.open('wusel-ics').then(c=>c.match(u.href)).then(r=>r||Response.redirect('../',302)));return}
  // Die App selbst: aus der Gerätekopie. './' statt './index.html': Cloudflare leitet index.html um, und umgeleitete Seiten nimmt der Browser offline nicht an
  if(SCHALE.has(u.pathname)){e.respondWith(caches.open(C).then(c=>c.match(u.pathname===basis()?'./':q,{ignoreSearch:true,ignoreVary:true})).then(r=>r||fetch(q)));return}
  // Bilder, Schriften und Modelle: Gerätekopie sofort, einmal am Tag im Hintergrund auffrischen
  if(MEDIEN.test(u.pathname)&&!q.headers.has('range')){
    e.respondWith(caches.open(M).then(c=>c.match(q,{ignoreVary:true})).then(r=>{if(!r)return hole(e,M);if(!(Date.now()-Date.parse(r.headers.get('date'))<864e5))hole(e,M).catch(()=>{});return r}));return}
  // Alles andere (Globus, Rechtstexte): Netz zuerst. Hängt es, nach ein paar Sekunden die Gerätekopie.
  const netz=hole(e,C+'-x');
  e.respondWith(Promise.race([netz,new Promise((_,n)=>setTimeout(n,GEDULD))]).catch(()=>caches.open(C+'-x').then(c=>c.match(q,{ignoreVary:true})).then(r=>r||(q.mode==='navigate'?netz.catch(()=>caches.match('./')):netz))));
});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch{d={body:e.data&&e.data.text()}}
  const key=String(d.tag||''),a=aufgabe(key);let titel=d.title||'Fluselo';
  // Kam sie zu spät an (Handy war offline), stimmt „In 5 Minuten“ nicht mehr. Die Uhrzeit steht im Text.
  if(d.at&&Date.now()-d.at>18e4)titel=titel.replace(/^In \d+ Minuten(?: los)?: /,'');
  // renotify: Auch wenn eine ältere Nachricht mit demselben Namen noch dasteht, macht das Handy sich bemerkbar
  e.waitUntil(Promise.all([gemerkt(),weg(a).then(()=>self.registration.showNotification(titel,{body:d.body||'',tag:key||'wusel',renotify:true,timestamp:d.at||Date.now(),icon:'icon-192.png',badge:'badge.png',data:{url:d.url||'./',key:a?key:''},
    ...(a?{actions:[{action:'nochmal',title:'In 10 Min. nochmal'},{action:'fertig',title:'Erledigt'}]}:{})}))]))});
// Erinnerungen an Aufgaben heißen t_…_JJJJ-MM-TT…, nur sie bekommen Knöpfe. Ältere zur selben Aufgabe verschwinden, auch die von gestern.
function aufgabe(k){return (/^t_[a-z0-9]+_\d{4}-\d{2}-\d{2}/.exec(k)||[''])[0]}
const name=a=>a.slice(0,-11);
async function weg(a){if(a)try{for(const n of await self.registration.getNotifications()){const b=aufgabe(n.tag);if(b&&name(b)===name(a))n.close()}}catch{}}
// Für „Zuletzt angekommen“ im Profil
async function gemerkt(){try{await(await caches.open('fluselo-push')).put('zuletzt',new Response(String(Date.now())))}catch{}}
// Knöpfe und Antippen gibt die App weiter (siehe erinnert in index.html). Knöpfe zeigt das iPhone nicht, dort öffnet sich die Auswahl in der App.
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{},u=new URL(d.url||'./',self.registration.scope),key=d.key||'',tat=e.action||'',app=new URL(self.registration.scope).pathname;
  if(key)u.hash='erinnerung='+key+(tat?'&tat='+tat:'');
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w&&(key?new URL(w.url).pathname===app:w.url.startsWith(self.registration.scope))){if(key)w.postMessage({erinnerung:key,tat});return w.focus()}}return clients.openWindow(u.href)}))});
