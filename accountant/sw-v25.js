/* Scope-limited offline shell. Financial data stays in IndexedDB/localStorage. */
const SCOPE=self.registration.scope;
const PREFIX='personal-finance-v25-shell:' + SCOPE + ':';
const CACHE=PREFIX+'24-notifications';
const CORE=['Vazir.woff2','v2-5-personal.html','v2-5-public.html','v2-5-trial.html','manifest-v25-trial.webmanifest','manifest-v25-personal.webmanifest','manifest-v25-public.webmanifest','app-icon-ios-v4-180.png','app-icon-ios-v4-192.png','app-icon-ios-v4-512.png','apple-touch-icon.png'].map(p=>new URL(p,SCOPE).href);
const LEGACY=['asset-icon-180.png','asset-icon.svg','apple-touch-icon-v3.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(CORE.map(url=>new Request(url,{cache:'reload'})));await Promise.allSettled(LEGACY.map(url=>cache.add(new Request(url,{cache:'reload'}))));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const u=new URL(event.request.url),key=u.origin+u.pathname;
 if(!CORE.includes(key)&&!LEGACY.includes(key))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);
  // Network first allows a mutable branch preview to update; the cached shell is the offline fallback.
  try{const response=await fetch(event.request,{cache:'reload'});if(response.ok){try{await cache.put(key,response.clone())}catch{}return response}const hit=await cache.match(key);return hit||response}catch(e){const hit=await cache.match(key);if(hit)return hit;throw e}
 })());
});
