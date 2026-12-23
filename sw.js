const CACHE='mein-todo-v1.1.0', ASSETS=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mein-todo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function saveShare(payload){
 const db=await new Promise((resolve,reject)=>{let r=indexedDB.open('mein-todo-inbox-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('shares',{autoIncrement:true});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 await new Promise((resolve,reject)=>{let tx=db.transaction('shares','readwrite');tx.objectStore('shares').add(payload);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});db.close();
}
self.addEventListener('fetch', e=>{
 const u=new URL(e.request.url);
 if(e.request.method==='POST'&&u.pathname.endsWith('/share-target')){
  e.respondWith((async()=>{try{let f=await e.request.formData();await saveShare({title:f.get('title')||'',text:f.get('text')||'',url:f.get('url')||'',files:f.getAll('files').filter(x=>x instanceof File)});return Response.redirect(new URL('./?share=1',self.registration.scope),303)}catch{return Response.redirect(new URL('./?shareError=1',self.registration.scope),303)}})());return;
 }
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{try{let res=await fetch(e.request);if(res.ok&&ASSETS.some(x=>new URL(x,self.registration.scope).pathname===u.pathname)){let cache=await caches.open(CACHE);await cache.put(e.request,res.clone())}return res}catch{let cached=await caches.match(e.request,{ignoreSearch:true});if(cached)return cached;if(e.request.mode==='navigate')return (await caches.match('./index.html'))||Response.error();return Response.error()}})());
});
