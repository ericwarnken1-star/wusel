/* Räumt auf Geräten auf, die Wusel schon hatten: Zwischenspeicher leeren, abmelden, zur neuen Adresse schicken. */
const NEU='https://fluselo.netlify.app/';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.clients.claim();
  const cs=await self.clients.matchAll({type:'window'});
  await self.registration.unregister();
  for(const c of cs){const u=new URL(c.url);await c.navigate(NEU+u.pathname.slice(1)+u.search+u.hash).catch(()=>{})}
})()));
