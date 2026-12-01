const CACHE = 'bodyweight-mastery-pwa-v2';
const ROOT = new URL('./', self.location.href).href;
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bodyweight-mastery-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return; if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(new URL('index.html',ROOT).href))));return;}e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request))));});
