const C="monbus-v33",T="monbus-tiles2",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","traces.json","suivi.js","maplibre-gl.js","maplibre-gl.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==T).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
 if(/(^|\.)(tile\.openstreetmap\.org|tile\.openstreetmap\.fr|basemaps\.cartocdn\.com)$/.test(u.hostname)){
  e.respondWith(caches.open(T).then(c=>c.match(e.request.url).then(h=>h||fetch(new Request(e.request,{mode:"cors",credentials:"omit"})).catch(()=>fetch(e.request)).then(r=>{if(r&&r.ok)c.put(e.request.url,r.clone());return r}).catch(()=>Response.error()))));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
