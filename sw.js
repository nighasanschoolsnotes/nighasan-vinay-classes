
/* Nighasan Vinay Classes: PWA Cache + Firebase Push Notifications */

importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: "AIzaSyBn_xdOofj6nl96TmbXqPxYG12zQEvACfQ",
  authDomain: "nighasan-vinay-classes.firebaseapp.com",
  projectId: "nighasan-vinay-classes",
  storageBucket: "nighasan-vinay-classes.firebasestorage.app",
  messagingSenderId: "944295408116",
  appId: "1:944295408116:web:35bb813546aad2af4189a",
  measurementId: "G-VLHVW0T2QN"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;

  const data = payload.data || {};

  const title = data.title || "Nighasan Vinay Classes";

  return self.registration.showNotification(title, {
    body: data.body || data.message || "आपके लिए नई सूचना है।",
    icon: "./icon-192.svg",
    badge: "./icon-192.svg",
    data: {
      url: data.url || "./"
    }
  });
});

// OFFLINE CACHE SYSTEM
const CACHE_NAME = "nvc-pwa-v3";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.svg",
  "./icon-512.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            key.startsWith("nvc-pwa-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// FETCH SYSTEM
self.addEventListener("fetch", event => {
  const request = event.request;

  if (
    request.method !== "GET" ||
    new URL(request.url).origin !== self.location.origin
  ) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();

          caches.open(CACHE_NAME)
            .then(cache =>
              cache.put("./index.html", copy)
            );

          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
  } else {
    event.respondWith(
      caches.match(request)
        .then(cached => cached || fetch(request))
    );
  }
});

// NOTIFICATION CLICK
self.addEventListener("notificationclick", event => {
  event.notification.close();

  const target = new URL(
    event.notification.data?.url || "./",
    self.location.origin
  ).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(list => {
      for (const client of list) {
        if (
          client.url.startsWith(self.location.origin) &&
          "focus" in client
        ) {
          return client.navigate(target)
            .then(() => client.focus());
        }
      }

      return self.clients.openWindow(target);
    })
  );
});
