// 인터넷이 되면 최신 페이지를, 안 되면 저장해 둔 페이지를 보여준다. 일기 내용은 여기서 다루지 않는다.
const C='block-diary-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('block-diary-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(key,r)=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(key,x))}return r};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET')return;
  if(q.mode==='navigate')e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>keep('./',r)).catch(()=>caches.match('./')));
  else if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>keep(q,r))));
});
