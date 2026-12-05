/* =========================================================
   MEDSHOP — compteurs publics (Abacus)
   Visites, pages vues, commandes, demandes, avis.
   ========================================================= */
(function () {
  'use strict';

  var BASE = 'https://abacus.jasoncameron.dev';
  var NS = 'medshop-rabat-store-2027';

  function dayKey() {
    var d = new Date();
    return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  }

  function parse(res) {
    if (res.status === 404) return 0;
    return res.json().then(function (j) {
      if (typeof j === 'number') return j;
      return j && typeof j.value === 'number' ? j.value : 0;
    });
  }

  function read(path) {
    return fetch(BASE + path, { cache: 'no-store' })
      .then(parse)
      .catch(function () { return null; });
  }

  function rawHit(key) {
    return fetch(BASE + '/hit/' + encodeURIComponent(NS) + '/' + encodeURIComponent(key), { cache: 'no-store' })
      .then(parse)
      .catch(function () { return null; });
  }

  /* Increment total + today's bucket. Returns a promise for the total. */
  function hit(key) {
    rawHit(key + '-' + dayKey()).catch(function () {});
    return rawHit(key);
  }

  function get(key) {
    return read('/get/' + encodeURIComponent(NS) + '/' + encodeURIComponent(key));
  }

  function getToday(key) {
    return get(key + '-' + dayKey());
  }

  window.STATS = {
    NS: NS,
    hit: hit,
    get: get,
    getToday: getToday,
    dayKey: dayKey,
    keys: ['visits', 'pageviews', 'orders', 'requests', 'reviews']
  };
})();
