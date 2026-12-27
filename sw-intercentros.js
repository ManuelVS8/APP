// Solo para intercentros.html: no toca las demás apps del repositorio
const CACHE='intercentros-1';
const PDFJS='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/';
const ARCHIVOS=['intercentros.html','intercentros/manifest.json','intercentros/icon-192.png','intercentros/icon-512.png',
  PDFJS+'pdf.min.mjs',PDFJS+'pdf.worker.min.mjs'];
const LOGO='https://raw.githubusercontent.com/ManuelVS8/Audios-juegos-SCIENCE/refs/heads/main/Web_Siurot/Logo_web.png';

self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(ARCHIVOS);
  await c.add(LOGO).catch(()=>{});
  await self.skipWaiting();
})()));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('intercentros-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    // la página: primero internet, para recibir los cambios; el resto: primero la copia
    if(r.mode==='navigate'){
      try{
        const n=await fetch(r);
        if(n.ok)c.put('intercentros.html',n.clone());
        return n;
      }catch{return(await c.match('intercentros.html'))||Response.error()}
    }
    return(await c.match(r,{ignoreVary:true}))||fetch(r);
  })());
});
