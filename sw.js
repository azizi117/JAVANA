const CACHE='javana-explorer-hub-cache-v99';
const ASSETS=[
 './','./index.html','./explorer.html','./exchange.html','./profile.html','./explore.html','./more.html','./direct.html','./channels.html', './groups.html','./create.html',
 './styles.css?v=49','./manifest.json',
 './assets/file_000000009080920ca59988c0a38d9027.png','./assets/icon.svg'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.allSettled(ASSETS.map(async asset=>{
  try{const response=await fetch(asset,{cache:'reload'});if(response.ok)await cache.put(asset,response)}catch(e){}
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(event.request,{cache:'no-store'});
   if(response.ok)await cache.put(event.request,response.clone());
   return response;
  }catch(error){
   return (await cache.match(event.request))||(await cache.match('./index.html'))||Response.error();
  }
 })());
});