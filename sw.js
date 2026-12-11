/* 디지몬 랜덤 디펜스 — 앱 설치용 서비스 워커: 항상 최신을 먼저 받고, 인터넷이 없으면 저장해 둔 것을 써요 */
const V='dgrd-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  try{const n=await fetch(r,{cache:'no-cache'});if(n&&n.status===200){const c=await caches.open(V);c.put(r,n.clone()).catch(()=>{})}return n}
  catch(x){const m=await caches.match(r);if(m)return m;throw x}})())});
