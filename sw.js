const C='car-overlay-v38',F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png", "vendor/tf.min.js", "vendor/tf-backend-webgpu.min.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='op-model-38').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // the 34 MB driving model is kept in its own cache so app updates don't download it again
 if(u.pathname.includes('/op/')){const n=u.pathname.split('/op/')[1];e.respondWith(caches.open('op-model-38').then(c=>c.match('m38/'+n).then(r=>r||fetch(e.request).then(x=>{if(x.ok)c.put('m38/'+n,x.clone());return x}))));return}
 if(/\.(json|js|png)$/.test(u.pathname)&&!u.pathname.endsWith('sw.js'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n})));
 else e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));});
