const C='car-overlay-v3',F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png", "vendor/tf.min.js", "vendor/coco-ssd.min.js", "ssd/model.json", "ssd/w0.json", "ssd/w1.json", "ssd/w2.json", "ssd/w3.json", "ssd/w4.json", "ssd/w5.json", "mn/model.json", "mn/w0.json"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/\.(json|js|png)$/.test(u.pathname)&&!u.pathname.endsWith('sw.js'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n})));
 else e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));});
