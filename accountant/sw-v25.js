/* Scope-limited offline shell. Financial data stays in IndexedDB/localStorage. */
const SCOPE=self.registration.scope;
const CACHE='personal-finance-v25-shell-v1:'+SCOPE;
const CORE=['v2-5-personal.html','v2-5-public.html','manifest-v25-personal.webmanifest','manifest-v25-public.webmanifest','asset-icon-180.png','asset-icon.svg'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(CORE);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const u=new URL(event.request.url),key=u.origin+u.pathname;
 if(!CORE.includes(key))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);
  // For an immutable commit URL, the cached app shell is safe to reuse.
  const hit=await cache.match(key);if(hit)return hit;
  const response=await fetch(event.request);if(response.ok)await cache.put(key,response.clone());return response
 })());
});
