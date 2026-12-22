// Keeps a copy of the game on the device so it opens without a connection.
// Online, the page itself always comes fresh. Change VERSION when an icon or font file changes.
const VERSION='gravitronica-1';
const FILES=['./','manifest.json','icons/icon-32.png','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','fonts/press-start-2p.woff2','fonts/pixelify-sans.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(keys=>Promise.all(keys.filter(k=>k.startsWith('gravitronica-')&&k!==VERSION).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{
      if(r.ok){const copy=r.clone();e.waitUntil(caches.open(VERSION).then(c=>c.put('./',copy)))}
      return r}).catch(()=>caches.match('./')));
  }else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
