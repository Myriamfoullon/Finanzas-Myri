'use strict';
const root=new URL(self.registration.scope);
const prefix='finanzas-myri-pwa:'+root.pathname+':';
const version=prefix+'orange-light-20270101-categoriasugerencias1';
const urls=["index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"].map(path=>new URL(path,root).href);
const index=urls[0];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(k=>(k.startsWith(prefix)&&k!==version)||(root.pathname==='/Finanzas-Myri/'&&k==='finanzas-myri-v5-pwa-3')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request,u=new URL(request.url);
 if(request.method!=='GET'||u.origin!==root.origin)return;
 if(request.mode==='navigate'){
  if(u.pathname!==root.pathname&&u.pathname!==new URL(index).pathname)return;
  // Only the prepackaged static app is cached, never user files or arbitrary network responses.
  event.respondWith(fetch(request).then(r=>r.ok?r:caches.open(version).then(c=>c.match(index))).catch(()=>caches.open(version).then(c=>c.match(index))));
 } else if(urls.includes(u.href)){
  event.respondWith(caches.open(version).then(c=>c.match(request)).then(response=>response||fetch(request)));
 }
});
