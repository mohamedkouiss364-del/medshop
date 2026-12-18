/* =========================================================
   MEDSHOP — notifications téléphone via ntfy.sh
   Aucun compte : il suffit de s'abonner au sujet dans l'app ntfy.
   ========================================================= */
(function () {
  'use strict';

  var TOPIC = 'medshop-rabat-hxwtwr3y536626';
  var ADMIN = 'https://mohamedkouiss364-del.github.io/medshop/admin.html';

  function send(title, message, tags, priority) {
    return fetch('https://ntfy.sh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        topic: TOPIC,
        title: title,
        message: message,
        tags: tags || ['bell'],
        priority: priority || 3,
        click: ADMIN
      })
    }).catch(function () {});
  }

  window.NOTIFY = {
    topic: TOPIC,
    url: 'https://ntfy.sh/' + TOPIC,
    appUrl: 'https://ntfy.sh/app',
    order: function (o) {
      o = o || {};
      var lines = [];
      if (o.name) lines.push('👤 ' + o.name);
      if (o.phone) lines.push('📞 ' + o.phone);
      /* Ville seulement : l'adresse complète reste dans la console admin. */
      if (o.city) lines.push('📍 ' + o.city);
      if (Array.isArray(o.items) && o.items.length) {
        lines.push('🛍 ' + o.items.map(function (it) {
          var meta = [it.size ? 'مقاس ' + it.size : '', it.color || ''].filter(Boolean).join(' / ');
          return it.qty + '× ' + (it.name || it.id) + (meta ? ' (' + meta + ')' : '');
        }).join('\n   '));
      }
      if (o.total) lines.push('💰 ' + Number(o.total).toLocaleString('fr-MA') + ' DH');
      if (o.no) lines.push('#' + o.no);
      return send('🛍 طلب جديد', lines.join('\n') || 'طلب جديد', ['shopping_cart'], 4);
    },
    contact: function (r) {
      r = r || {};
      var lines = [];
      if (r.name) lines.push('👤 ' + r.name);
      if (r.phone) lines.push('📞 ' + r.phone);
      if (r.email) lines.push('✉ ' + r.email);
      if (r.subject) lines.push('📌 ' + r.subject);
      if (r.message) lines.push('📝 ' + r.message);
      if (r.no) lines.push('#' + r.no);
      return send('✉ رسالة جديدة — MEDSHOP', lines.join('\n') || 'رسالة جديدة', ['email'], 3);
    },
    request: function (r) {
      r = r || {};
      var lines = [];
      if (r.name) lines.push('👤 ' + r.name);
      if (r.phone) lines.push('📞 ' + r.phone);
      if (r.email) lines.push('✉ ' + r.email);
      if (r.category) {
        var cat = r.category;
        try {
          var c = window.CATS && window.CATS[r.category];
          if (c && c.label) cat = (typeof c.label === 'string' ? c.label : (c.label.fr || r.category));
        } catch (e) {}
        lines.push('📌 ' + cat);
      }
      if (r.product) lines.push('🛍 ' + r.product);
      if (r.budget) lines.push('💰 ' + r.budget);
      if (r.details) lines.push('📝 ' + r.details);
      if (r.no) lines.push('#' + r.no);
      return send('✉ طلب منتج جديد', lines.join('\n') || 'طلب منتج جديد', ['email'], 3);
    },
    test: function () {
      return send('🔔 تجربة إشعار MEDSHOP', 'إلا وصلاتك هاد الرسالة، الإشعارات خدامة مزيان.', ['bell'], 3);
    }
  };
})();
