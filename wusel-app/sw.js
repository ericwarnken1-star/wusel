const C='fokus-v42',FILES=['./','./supabase.js','./shim.js','./teile.js','./helfer.js','./gemalt.js','./krise.js','./reden.js','./config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./badge.png','./fonts.css','./fonts/bricolage-grotesque-latin-opsz-normal.woff2','./fonts/hanken-grotesk-latin-400-normal.woff2','./fonts/hanken-grotesk-latin-500-normal.woff2','./fonts/hanken-grotesk-latin-600-normal.woff2','./fonts/hanken-grotesk-latin-700-normal.woff2','./fonts/dm-mono-latin-400-normal.woff2','./fonts/dm-mono-latin-500-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='wusel-ics'&&x!=='fluselo-push').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Nur './' statt './index.html': Cloudflare leitet index.html um, und umgeleitete Seiten nimmt der Browser offline nicht an
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // Kalender-Termin fürs iPhone: liegt nur auf dem Gerät (siehe calGo in index.html)
  if(u.pathname.endsWith('/kalender/termin.ics')){e.respondWith(caches.open('wusel-ics').then(c=>c.match(u.href)).then(r=>r||Response.redirect('../',302)));return}
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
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
