// يحفظ ملفات التطبيق على الجهاز ليفتح بلا إنترنت. غيّر الرقم عند كل نسخة جديدة.
const V="aqsam-2",F=["./","index.html","style.css","config.js","app.js","cloud.js","nizam.md","manifest.webmanifest","vendor/fflate.js","vendor/firebase.js","fonts/readex-arabic.woff2","fonts/readex-latin.woff2","fonts/readex-latin-ext.woff2","templates/book.docx","templates/forma.docx","templates/letter.docx","icons/icon.svg","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x.startsWith("aqsam-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
