/* =========================================================
   MEDSHOP — stockage cloud léger (MantleDB)
   Commandes + demandes de produit visibles depuis le téléphone.
   Chaque commande est aussi enregistrée comme document séparé
   (orders/MS-xxxx) : plus de perte si deux clients commandent
   en même temps ou si l'écriture du tableau échoue.
   ========================================================= */
(function () {
  'use strict';

  var NS = 'medshop-rabat-7f3k9x2q';
  var BASE = 'https://mantledb.sh/v2/' + NS;
  var LIMIT = 200;

  function read(name) {
    return fetch(BASE + '/' + name + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) {
        if (r.status === 404) return { items: [] };
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (j) {
        var items = j && (j.items || j.orders || j.requests);
        return Array.isArray(items) ? items : [];
      });
  }

  function write(name, items) {
    return fetch(BASE + '/' + name, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: items.slice(0, LIMIT), updated: Date.now() })
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return true;
    });
  }

  function writeDoc(path, item) {
    return fetch(BASE + '/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return true;
    });
  }

  function readDoc(path) {
    return fetch(BASE + '/' + path + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
  }

  function listDocs(prefix) {
    return fetch('https://mantledb.sh/v2/list/' + NS + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : { entries: [] }; })
      .then(function (j) {
        return (j.entries || []).map(function (e) { return e.path; }).filter(function (p) {
          return p && p.indexOf(prefix + '/') === 0;
        });
      });
  }

  function merge(name, arr, docs) {
    var map = {};
    (arr || []).forEach(function (o) { if (o && o.no) map[o.no] = o; });
    (docs || []).forEach(function (o) {
      if (!o || !o.no) return;
      map[o.no] = Object.assign({}, map[o.no] || {}, o);
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  function getAll(name) {
    var pArr = read(name).catch(function () { return []; });
    var pDocs = listDocs(name).then(function (paths) {
      return Promise.all(paths.map(function (p) {
        return readDoc(p).catch(function () { return null; });
      }));
    }).catch(function () { return []; });
    return Promise.all([pArr, pDocs]).then(function (res) {
      return merge(name, res[0], res[1]);
    });
  }

  function pendingKey(name) { return 'ms_pending_' + name; }

  function getPending(name) {
    try {
      var v = JSON.parse(localStorage.getItem(pendingKey(name)));
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }

  function setPending(name, items) {
    try { localStorage.setItem(pendingKey(name), JSON.stringify(items.slice(0, 50))); } catch (e) {}
  }

  function enqueue(name, item) {
    if (!item || !item.no) return;
    var list = getPending(name).filter(function (x) { return x.no !== item.no; });
    list.unshift(item);
    setPending(name, list);
  }

  function dequeue(name, no) {
    var list = getPending(name).filter(function (x) { return x.no !== no; });
    setPending(name, list);
  }

  function add(name, item) {
    var path = name + '/' + encodeURIComponent(String(item.no));
    var pDoc = writeDoc(path, item);
    var pArr = read(name).then(function (items) {
      items = items.filter(function (x) { return !x || x.no !== item.no; });
      items.unshift(item);
      return write(name, items);
    });
    return Promise.allSettled([pDoc, pArr]).then(function (results) {
      var ok = results.some(function (r) { return r.status === 'fulfilled'; });
      if (!ok) {
        enqueue(name, item);
        throw new Error('SAVE_FAILED');
      }
      dequeue(name, item.no);
      return true;
    });
  }

  function update(name, no, patch) {
    var pArr = read(name).then(function (items) {
      var found = false;
      items = items.map(function (it) {
        if (it && it.no === no) { found = true; return Object.assign({}, it, patch); }
        return it;
      });
      if (!found) throw new Error('NOT_FOUND');
      return write(name, items);
    });
    var pDoc = readDoc(name + '/' + encodeURIComponent(String(no)))
      .then(function (doc) { return writeDoc(name + '/' + encodeURIComponent(String(no)), Object.assign({}, doc, patch)); });
    return Promise.allSettled([pArr, pDoc]).then(function (results) {
      var ok = results.some(function (r) { return r.status === 'fulfilled'; });
      if (!ok) throw new Error('UPDATE_FAILED');
      return true;
    });
  }

  function flush(name) {
    var items = getPending(name);
    if (!items.length) return Promise.resolve();
    return items.reduce(function (p, item) {
      return p.then(function () {
        return add(name, item).catch(function () {});
      });
    }, Promise.resolve());
  }

  function listVisitors() {
    return fetch('https://mantledb.sh/v2/list/' + NS + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : { entries: [] }; })
      .then(function (j) {
        return (j.entries || []).filter(function (e) {
          return e.path && e.path.indexOf('visitors/') === 0;
        }).map(function (e) { return e.path; });
      });
  }

  function getVisitors() {
    return listVisitors().then(function (paths) {
      return Promise.all(paths.map(function (p) {
        return fetch(BASE + '/' + p + '?t=' + Date.now(), { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .catch(function () { return null; });
      }));
    }).then(function (list) {
      return list.filter(Boolean).sort(function (a, b) { return (b.last || 0) - (a.last || 0); });
    });
  }

  function clearVisitors() {
    return listVisitors().then(function (paths) {
      return Promise.all(paths.map(function (p) {
        return fetch(BASE + '/' + p, { method: 'DELETE' }).catch(function () {});
      }));
    });
  }

  window.DB = {
    addOrder: function (order) { return add('orders', order); },
    addRequest: function (req) { return add('requests', req); },
    getOrders: function () { return getAll('orders'); },
    getRequests: function () { return getAll('requests'); },
    getVisitors: getVisitors,
    clearVisitors: clearVisitors,
    setOrderStatus: function (no, status) { return update('orders', no, { status: status }); },
    flush: function () { return Promise.all([flush('orders'), flush('requests')]); }
  };

  window.addEventListener('load', function () {
    setTimeout(function () { window.DB.flush().catch(function () {}); }, 1500);
  });
})();
