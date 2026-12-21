// Knatt-kunnskap: appskallet fungerer uten nett etter første besøk.
// Sider: vis lagret versjon med én gang, hent ny i bakgrunnen (stale-while-revalidate).
const C='knatt-kunnskap-v19';
const SHELL=['./','index.html','manifest.webmanifest','fonts.css','icon-192.png','icon-512.png','icon-180.png','icon-maskable-512.png','lesson-hero.webp','hero-kant.webp','hero-linja.webp','hero-forsvar.webp','hero-soner.webp','hero-keeper.webp','hero-for-ballen.webp','hero-gi-videre.webp','hero-overtall.webp','hero-faser.webp','hero-nerver.webp','hero-mal.webp','hero-regler.webp','hero-skudd.webp','hero-kropp.webp','spr-a.webp','spr-d.webp','spr-k.webp','celebrate.webp',
 'fonts/Inter-latin-85f3b6.woff2','fonts/Inter-latin-ext-8db985.woff2','fonts/SpaceGrotesk-latin-a57c94.woff2','fonts/SpaceGrotesk-latin-ext-e911c2.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(caches.open(C).then(async c=>{const hit=await c.match('index.html');
  const net=fetch(r).then(res=>{if(res.ok)c.put('index.html',res.clone());return res}).catch(()=>hit);
  if(hit){e.waitUntil(net);return hit}return net}));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
