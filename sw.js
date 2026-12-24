/* Nighasan Vinay Classes - resilient PWA service worker + Firebase push */
const CACHE_NAME = "nvc-pwa-v5";
const CORE_FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];
const OPTIONAL_FILES = ["./branding.js", "./learning-games.js"];

/* Firebase Messaging is optional for installation: CDN errors must not block the PWA. */
let messagingReady = false;
try {
  importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
  importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");
  firebase.initializeApp({
    apiKey: "AIzaSyBn_xdOofj6nl96TmbXqPxYG12zQEvACfQ",
    authDomain: "nighasan-vinay-classes.firebaseapp.com",
    projectId: "nighasan-vinay-classes",
    storageBucket: "nighasan-vinay-classes.firebasestorage.app",
    messagingSenderId: "944295408116",
    appId: "1:944295408116:web:35bb813546aad2af4189a",
    measurementId: "G-VLHVW0T2QN"
  });
  const messaging = firebase.messaging();
  messaging.onBackgroundMessage(payload => {
    if (payload.notification) return;
    const data = payload.data || {};
    return self.registration.showNotification(data.title || "Nighasan Vinay Classes", {
      body: data.body || data.message || "आपके लिए नई सूचना है।",
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      data: { url: data.url || "./" }
    });
  });
  messagingReady = true;
} catch (error) {
  console.warn("Firebase background messaging unavailable:", error);
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache files one by one: a missing optional asset cannot cancel installation.
    for (const file of CORE_FILES.concat(OPTIONAL_FILES)) {
      try {
        const response = await fetch(file, { cache: "reload" });
        if (response && response.ok) await cache.put(file, response);
        else console.warn("PWA cache skipped:", file, response && response.status);
      } catch (error) {
        console.warn("PWA cache failed:", file, error);
      }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("nvc-pwa-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put("./index.html", response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match("./index.html");
        return cached || new Response("Offline - कृपया इंटरनेट चालू करके दोबारा कोशिश करें।", {
          status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    return cached || fetch(request);
  })());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "./", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.location.origin) && "focus" in client) {
        await client.navigate(target);
        return client.focus();
      }
    }
    return self.clients.openWindow(target);
  })());
});

if (!messagingReady) {
  self.addEventListener("push", event => {
    let data = {};
    try { data = event.data ? event.data.json() : {}; } catch (_) {}
    const note = data.notification || data;
    event.waitUntil(self.registration.showNotification(note.title || "Nighasan Vinay Classes", {
      body: note.body || "आपके लिए नई सूचना है।",
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      data: { url: data.url || "./" }
    }));
  });
}
