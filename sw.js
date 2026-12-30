const V='simbus-1.10',F=["./", "three.min.js", "manifest.webmanifest", "ikona-180.png", "ikona-192.png", "ikona-512.png", "ikona-mask.png", "a/k0.webp", "a/k1.webp", "a/k2.webp", "a/k3.webp", "a/k4.webp", "a/mat.jpg", "a/sky_day.jpg", "a/sky_eve.jpg", "a/sky_rain.jpg", "a/trees.webp", "a/win.jpg", "a/zem.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('simbus-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>(r.mode==='navigate'?c.match('./'):c.match(r,{ignoreSearch:true})).then(m=>m||fetch(r))))});
