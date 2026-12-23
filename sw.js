const C='payday-v7',F=['./','manifest.webmanifest','go-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-store'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('payday-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* the page always comes fresh from the internet; the saved copy is only for when there is none */
self.addEventListener('fetch',e=>{const r=e.request,u=r.url,nav=r.mode==='navigate';if(r.method!=='GET'||!u.startsWith(self.registration.scope))return;const key=nav?'./':r;
 e.respondWith((nav?fetch(u,{cache:'no-store'}):fetch(r)).then(a=>{if(a.ok&&(nav||!u.includes('?'))){const k=a.clone();caches.open(C).then(c=>c.put(key,k))}return a}).catch(()=>caches.open(C).then(c=>c.match(key,{ignoreSearch:true}).then(a=>a||c.match('./')))))});
