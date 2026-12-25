const C='dossie-v48',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','jszip.min.js'],O=['modelo_convocatoria.xlsx','convocatoria_dados.json','jspdf.min.js','pdf.min.js','pdf.worker.min.js','docx-preview.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.all(O.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
