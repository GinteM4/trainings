const V='treniruotes-2',F=['./','index.html','xlsx.mini.min.js','pavyzdys.xlsx','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('treniruotes-')&&n!=V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||!(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
if(e.request.mode=='navigate'){e.respondWith(caches.open(V).then(c=>fetch('./',{cache:'no-cache',signal:AbortSignal.timeout(4000)}).then(r=>{if(!r.ok)throw 0;c.put('./',r.clone());return r}).catch(()=>c.match('./'))));return}
e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request),n=fetch(e.request).then(r=>{if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
