// stable worker: the app updates only when the user taps "Update needed"
const V='tem-maps';const FILES=['./','index.html','manifest.webmanifest','icon-v2-192.png','icon-v2-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>{if(!r.ok)throw r.status;return c.put(f,r);})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.pathname.indexOf('/pager/')>=0)return;
  if(u.pathname.endsWith('version.json')||u.search.includes('c=')){return;}
  if(/(manifest\.webmanifest|\.png)$/.test(u.pathname)&&u.pathname.indexOf('/icon')>=0||u.pathname.endsWith('manifest.webmanifest')){e.respondWith(fetch(r,{cache:'no-store'}).then(n=>{if(n.ok){const c2=n.clone();caches.open(V).then(c=>c.put(r,c2));}return n;}).catch(()=>caches.match(r,{ignoreSearch:true})));return;}
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){e.respondWith(caches.match('index.html').then(m=>m||fetch(r)));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));});
