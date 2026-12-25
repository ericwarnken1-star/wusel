const C='fokus-v27',FILES=['./','./supabase.js','./shim.js','./teile.js','./helfer.js','./gemalt.js','./config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fonts.css','./fonts/bricolage-grotesque-latin-opsz-normal.woff2','./fonts/hanken-grotesk-latin-400-normal.woff2','./fonts/hanken-grotesk-latin-500-normal.woff2','./fonts/hanken-grotesk-latin-600-normal.woff2','./fonts/hanken-grotesk-latin-700-normal.woff2','./fonts/dm-mono-latin-400-normal.woff2','./fonts/dm-mono-latin-500-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='wusel-ics').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Nur './' statt './index.html': Cloudflare leitet index.html um, und umgeleitete Seiten nimmt der Browser offline nicht an
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // Kalender-Termin fürs iPhone: liegt nur auf dem Gerät (siehe calGo in index.html)
  if(u.pathname.endsWith('/kalender/termin.ics')){e.respondWith(caches.open('wusel-ics').then(c=>c.match(u.href)).then(r=>r||Response.redirect('../',302)));return}
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch{d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'Fluselo',{body:d.body||'',tag:d.tag||'wusel',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if(w.url.startsWith(self.registration.scope)&&'focus' in w)return w.focus()}return clients.openWindow(u)}))});
