/* MEDSHOP — service worker (PWA store + admin) */
'use strict';

var CACHE = 'medshop-app-v13';
var CORE = [
  './',
  './index.html',
  './shop.html',
  './product.html',
  './cart.html',
  './wishlist.html',
  './checkout.html',
  './account.html',
  './track.html',
  './reviews.html',
  './request.html',
  './about.html',
  './contact.html',
  './legal.html',
  './admin.html',
  './app.html',
  './manifest.webmanifest',
  './manifest-admin.webmanifest',
  './assets/css/style.css',
  './assets/js/i18n.js?v=13',
  './assets/js/stats.js?v=13',
  './assets/js/data.js?v=13',
  './assets/js/db.js?v=13',
  './assets/js/core.js?v=13',
  './assets/js/notify.js?v=13',
  './assets/js/pages.js?v=13',
  './assets/js/track.js?v=13',
  './assets/brand/mark.svg',
  './assets/brand/favicon.svg',
  './assets/brand/logo-white.svg',
  './assets/brand/icon-192.png',
  './assets/brand/icon-512.png',
  './assets/brand/icon-maskable-512.png',
  './assets/brand/apple-touch-icon.png',
  './assets/brand/admin-192.png',
  './assets/brand/admin-512.png',
  './assets/brand/admin-maskable-512.png',
  './assets/brand/admin-apple-touch-icon.png',
  './assets/img/sn1-1.jpg',
  './assets/img/ts4-1.jpg',
  './assets/img/vt4-1.jpg',
  './assets/img/fe4-1.jpg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return cache.add(url).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function put(req, res) {
  if (!res || !res.ok) return;
  var copy = res.clone();
  caches.open(CACHE).then(function (cache) { cache.put(req, copy); }).catch(function () {});
}

function offlinePage(url) {
  var isAdmin = url.pathname.indexOf('admin.html') !== -1;
  return caches.match(isAdmin ? './admin.html' : './index.html');
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  /* Pages: network first, then cache, then app shell. */
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        put(req, res);
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true })
          .then(function (hit) { return hit || offlinePage(url); })
          .then(function (hit) { return hit || Response.error(); });
      })
    );
    return;
  }

  /* Code, styles, manifests: network first so deploys are never hidden. */
  if (/\.(js|css|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(req).then(function (res) {
        put(req, res);
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match(url.pathname);
        });
      })
    );
    return;
  }

  /* Images and other static assets: stale-while-revalidate. */
  event.respondWith(
    caches.match(req).then(function (hit) {
      var network = fetch(req).then(function (res) {
        put(req, res);
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
