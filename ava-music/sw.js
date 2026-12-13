const CACHE="ava-v16",PACK="avavoice-pack-v16";
const SHELL=["./","./index.html","./icon.svg","./manifest.webmanifest","./voice-worker.js?v=1.6"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("ava-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const req=e.request;if(req.method!=="GET"||!req.url.startsWith(self.registration.scope))return;
 const url=new URL(req.url),path=url.pathname;
 if(path.includes("/vendor/")||path.includes("/models/")){
  e.respondWith((async()=>{const cache=await caches.open(PACK);const hit=await cache.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok&&!String(r.headers.get("content-type")).includes("text/html"))try{await cache.put(req,r.clone())}catch{}return r})());return;
 }
 e.respondWith(fetch(req).catch(async()=>{const c=await caches.open(CACHE);return await c.match(req)|| (req.mode==="navigate"?await c.match("./index.html"):null)||Response.error()}));
});
