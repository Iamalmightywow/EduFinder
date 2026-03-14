self.addEventListener("install",event=>{

event.waitUntil(

caches.open("edufinder-cache")
.then(cache=>cache.addAll([
"/",
"/index.html",
"/style.css",
"/app.js",
"/schools.json"
]))

);

});

self.addEventListener("fetch",event=>{

event.respondWith(

caches.match(event.request)
.then(r=>r || fetch(event.request))

);

});