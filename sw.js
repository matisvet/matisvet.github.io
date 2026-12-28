const version='matikarty-v85'
const fallback='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(version)
  const index='karty/index.json'
  const response=await fetch(index,{cache:'reload'})
  const ids=await response.clone().json()
  await cache.put(index,response)
  await cache.addAll(['./','karty/catalog.json?v=44','karty/guided.json?v=71','teach.css?v=71','teach.js?v=71','lessons.js','figures.js?v=71','index.html','hraci-deska.svg?v=10','app.js?v=85','school.js?v=85','notes.css?v=84','notes.js?v=85','live.css?v=85','live.js?v=85','topics.js?v=84','conversions.js?v=81','cas.pdf?v=81','obsah.pdf?v=81','objem.pdf?v=81','litry.pdf?v=81','rychlost.pdf?v=81','length.js?v=81','mass.js?v=81','hmotnost.pdf?v=80','length.css?v=81','delka.pdf?v=79','play.js?v=67','engine.js?v=31','peerjs.min.js','style.css?v=84','math-pattern.svg','gold.svg','blue.svg','green.svg','montserrat-latin.woff2','montserrat-latin-ext.woff2','qr.js?v=7','cards.mjs?v=18','manifest.webmanifest','logo.svg','192.png','512.png',...ids.map(id=>'karty/'+id+'.md')].map(path=>new Request(path,{cache:'reload'})))
  await cache.add(new Request(fallback,{signal:AbortSignal.timeout?.(4000)})).catch(()=>{})
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const key of await caches.keys()) if (key.startsWith('matikarty-') && key!==version) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if (req.method!=='GET' || !(req.url.startsWith(self.registration.scope)||req.url===fallback)) return
  event.respondWith((async()=>{
    const cache=await caches.open(version)
    if (req.mode==='navigate' && ['/', '/index.html'].includes(new URL(req.url).pathname)) {
      try {
        const response=await fetch(req,{cache:'no-store',signal:AbortSignal.timeout?.(4500)})
        if (response.ok) return response
        return (await cache.match('./')) || response
      } catch (error) {
        const saved=await cache.match('./')
        if (saved) return saved
        throw error
      }
    }
    const hit=await cache.match(req)
    if (hit) return hit
    const response=await fetch(req)
    if ((req.url===fallback || req.url.startsWith(self.registration.scope+'karty/svg/')) && response.ok) await cache.put(req,response.clone())
    return response
  })())
})
