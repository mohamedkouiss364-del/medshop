/* =========================================================
   MEDSHOP — statistiques de visite (console admin)
   Chaque appareil envoie : type d'appareil, navigateur, langue,
   nombre de pages, dernière page, provenance (domaine) et
   ville/pays approximatifs déduits de l'IP via ipwho.is.
   Aucun nom ni numéro de téléphone.
   Tout est stocké dans le document unique « visitors » (les
   80 derniers appareils), pour ne pas créer une entrée par
   visiteur et rester sous la limite de la base.
   ========================================================= */
(function () {
  'use strict';

  if (/admin\.html/i.test(location.pathname)) return;

  var DOC = 'https://mantledb.sh/v2/medshop-rabat-7f3k9x2q/visitors';
  var CAP = 80;

  function get(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; }
  }
  function set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function uid() {
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var out = '';
    for (var i = 0; i < 8; i++) out += s.charAt(Math.floor(Math.random() * s.length));
    return out;
  }

  var ua = navigator.userAgent || '';
  var device = /iPhone/i.test(ua) ? 'iPhone'
    : /iPad/i.test(ua) ? 'iPad'
    : /Android/i.test(ua) ? 'Android'
    : /Windows/i.test(ua) ? 'Windows'
    : /Macintosh|Mac OS X/i.test(ua) ? 'Mac'
    : 'أخرى';
  var browser = /Edg\//i.test(ua) ? 'Edge'
    : /OPR\//i.test(ua) ? 'Opera'
    : /Chrome\//i.test(ua) ? 'Chrome'
    : /Firefox\//i.test(ua) ? 'Firefox'
    : /Safari\//i.test(ua) ? 'Safari'
    : 'متصفح';

  var vid = get('ms_vid', null);
  if (!vid) { vid = uid(); set('ms_vid', vid); }

  var rec = get('ms_visitor', {});
  var now = Date.now();
  var page = (location.pathname.split('/').pop() || 'index.html') + (location.search || '');

  rec.id = vid;
  rec.first = rec.first || now;
  rec.last = now;
  rec.pages = (rec.pages || 0) + 1;
  rec.lastPage = page;
  rec.device = device;
  rec.browser = browser;
  rec.lang = document.documentElement.lang || navigator.language || '';
  if (!rec.ref) {
    try {
      var refHost = document.referrer ? new URL(document.referrer).hostname : '';
      rec.ref = refHost && refHost !== location.hostname ? refHost : '';
    } catch (e) { rec.ref = ''; }
  }
  set('ms_visitor', rec);

  function post() {
    fetch(DOC + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : { items: [] }; })
      .then(function (j) {
        var list = (j && Array.isArray(j.items)) ? j.items.filter(function (v) {
          return v && v.id && v.id !== vid;
        }) : [];
        list.unshift(rec);
        if (list.length > CAP) list.length = CAP;
        return fetch(DOC, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: list, updated: Date.now() }),
          keepalive: true
        });
      })
      .catch(function () {});
  }

  window.TRACK = {
    event: function (name, meta) {
      rec.lastAction = String(name || '');
      rec.lastActionAt = Date.now();
      if (meta) rec.lastMeta = meta;
      set('ms_visitor', rec);
      post();
    }
  };

  var geo = get('ms_geo', null);
  if (geo) {
    rec.city = geo.city || '';
    rec.country = geo.country || '';
    post();
    return;
  }

  var lastTry = get('ms_geo_try', 0);
  if (now - lastTry < 3600000) { post(); return; }
  set('ms_geo_try', now);

  fetch('https://ipwho.is/', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (g) {
      if (g && g.success) {
        geo = { city: g.city || '', country: g.country || '' };
        set('ms_geo', geo);
        rec.city = geo.city;
        rec.country = geo.country;
        set('ms_visitor', rec);
      }
      post();
    })
    .catch(post);
})();
