/* MEDSHOP — service worker (PWA store + admin) */
'use strict';

var CACHE = 'medshop-app-v35';
var CORE = [
  './',
  './index.html',
  './shop.html',
  './product.html',
  './p/sn1.html',
  './p/sn2.html',
  './p/sn3.html',
  './p/sn4.html',
  './p/sn5.html',
  './p/sn6.html',
  './p/pc1.html',
  './p/pc2.html',
  './p/pc3.html',
  './p/pc4.html',
  './p/pc5.html',
  './p/sg1.html',
  './p/sg2.html',
  './p/sg3.html',
  './p/sg4.html',
  './p/sg5.html',
  './p/sg6.html',
  './p/sg7.html',
  './p/sg8.html',
  './p/sg9.html',
  './p/sg10.html',
  './p/sg11.html',
  './p/cp1.html',
  './p/cp2.html',
  './p/cp3.html',
  './p/cp4.html',
  './p/cp5.html',
  './p/cp6.html',
  './p/cp7.html',
  './p/au1.html',
  './p/au2.html',
  './p/au3.html',
  './p/au4.html',
  './p/au5.html',
  './p/au6.html',
  './p/au7.html',
  './p/ac1.html',
  './p/ac2.html',
  './p/ac3.html',
  './p/ac4.html',
  './p/ac5.html',
  './p/ac6.html',
  './p/fe1.html',
  './p/fe2.html',
  './p/fe3.html',
  './p/fe4.html',
  './p/fe5.html',
  './p/fe6.html',
  './p/fe7.html',
  './p/ts1.html',
  './p/ts2.html',
  './p/ts3.html',
  './p/ts4.html',
  './p/ts5.html',
  './p/vt4.html',
  './p/vt5.html',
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
  './404.html',
  './admin.html',
  './app.html',
  './manifest.webmanifest',
  './manifest-admin.webmanifest',
  './assets/css/style.css?v=35',
  './assets/js/i18n.js?v=35',
  './assets/js/stats.js?v=35',
  './assets/js/data.js?v=35',
  './assets/js/cities.js?v=35',
  './assets/js/db.js?v=35',
  './assets/js/core.js?v=35',
  './assets/js/notify.js?v=35',
  './assets/js/pages.js?v=35',
  './assets/js/track.js?v=35',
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
  './assets/img/sn6-1.jpg',
  './assets/img/life/sn6-hero.jpg',
  './assets/img/life/sn6-detail.jpg',
  './assets/img/ts4-1.jpg',
  './assets/img/vt4-1.jpg',
  './assets/img/fe4-1.jpg',
  './assets/img/sg2-1.jpg',
  './assets/img/cp3-1.jpg',
  './assets/img/pc1-1.jpg',
  './assets/img/au3-1.jpg'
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

/* ---------- Background order check (Android/desktop periodic sync) ---------- */
var DB_ORDERS = 'https://mantledb.sh/v2/medshop-rabat-7f3k9x2q/orders';
var META_CACHE = 'medshop-live-meta';

function checkOrders(notify) {
  return fetch(DB_ORDERS + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) {
    return r.ok ? r.json() : null;
  }).then(function (j) {
    if (!j) return;
    var items = j.items || [];
    var top = items[0] || null;
    var sig = String(j.updated || 0) + '|' + (top && top.no || '') + '|' + items.length;
    return caches.open(META_CACHE).then(function (cache) {
      return cache.match('./__orders_sig').then(function (hit) {
        return hit ? hit.text() : '';
      }).then(function (prev) {
        return cache.put('./__orders_sig', new Response(sig)).then(function () {
          if (!notify || !prev || !top) return;
          var prevNo = prev.split('|')[1] || '';
          if (!top.no || top.no === prevNo) return;
          var body = [top.name, top.city, top.total ? Number(top.total).toLocaleString('fr-MA') + ' DH' : '']
            .filter(Boolean).join(' · ');
          return self.registration.showNotification('🛍 طلب جديد — MEDSHOP', {
            body: body || 'طلب جديد',
            icon: './assets/brand/admin-192.png',
            badge: './assets/brand/admin-192.png',
            tag: 'medshop-order',
            renotify: true,
            data: { url: './admin.html' }
          });
        });
      });
    });
  }).catch(function () {});
}

self.addEventListener('periodicsync', function (event) {
  if (event.tag === 'medshop-orders') event.waitUntil(checkOrders(true));
});

self.addEventListener('sync', function (event) {
  if (event.tag === 'medshop-orders') event.waitUntil(checkOrders(true));
});

self.addEventListener('message', function (event) {
  var data = event.data || {};
  if (data.type === 'orders-baseline') event.waitUntil(checkOrders(false));
  if (data.type === 'check-orders') event.waitUntil(checkOrders(true));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target;
  try {
    target = new URL((event.notification.data && event.notification.data.url) || './admin.html', self.location.href).href;
  } catch (e) {
    target = self.location.href.replace(/sw\.js.*$/, 'admin.html');
  }
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf('admin.html') > -1) return list[i].focus();
      }
      return clients.openWindow(target);
    })
  );
});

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
