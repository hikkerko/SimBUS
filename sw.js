const V='simbus-1.48',F=["./", "three.min.js", "manifest.webmanifest", "ikona-180.png", "ikona-192.png", "ikona-512.png", "ikona-mask.png", "k0.webp", "k1.webp", "k2.webp", "k3.webp", "k4.webp", "mat.jpg", "sky_day.jpg", "sky_eve.jpg", "sky_rain.jpg", "trees.webp", "win.jpg", "zem.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('simbus-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||/verzia\.json|test-online/.test(r.url))return;
 e.respondWith(caches.open(V).then(c=>(r.mode==='navigate'?c.match('./'):c.match(r,{ignoreSearch:true})).then(m=>m||fetch(r))))});
