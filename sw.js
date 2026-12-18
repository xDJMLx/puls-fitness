const NAME='puls-287e3edce655ad00'
const files=['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png','./apple.png','./dumbbell.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(NAME)
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
})()))
self.addEventListener('message',e=>{if(e.data==='apply')e.waitUntil(self.skipWaiting())})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('puls-')&&key!==NAME)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const cache=await caches.open(NAME)
 return await cache.match(e.request,{ignoreSearch:true})||fetch(e.request)
 })())
})
