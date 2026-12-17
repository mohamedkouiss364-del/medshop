/* =========================================================
   MEDSHOP — core (état, header, footer, panier, recherche)
   ========================================================= */
(function () {
  'use strict';

  var T = window.T;
  var L = window.L;
  var PN = function (p) {
    var lang = window.I18N && window.I18N.lang;
    return (lang && p[lang] && p[lang].name) || p.name;
  };
  window.PNAME = PN;

  /* ---------------- coordonnées réelles ---------------- */
  var CONTACT = {
    phones: [
      { intl: '+212658905255', label: '+212 658 905 255' },
      { intl: '+212656222260', label: '+212 656 222 260' }
    ],
    wa: '212658905255',
    wa2: '212656222260'
  };
  window.MS_CONTACT = CONTACT;
  var SOCIAL = {
    instagram: 'https://www.instagram.com/medshoofficial/',
    facebook: 'https://www.facebook.com/people/Medshop/61597352333092/'
  };
  window.MS_SOCIAL = SOCIAL;
  var SOCIAL_ICON = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 2.8A5.2 5.2 0 1 1 12 17.2a5.2 5.2 0 0 1 0-10.4Zm0 2A3.2 3.2 0 1 0 12 15.2a3.2 3.2 0 0 0 0-6.4Zm5.4-2.9a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.5V14h2.8v8h3.2Z"/></svg>'
  };
  window.waLink = function (text, number) {
    return 'https://wa.me/' + (number || CONTACT.wa) + '?text=' + encodeURIComponent(text || T('wa.hello'));
  };

  /* ---------------- state ---------------- */
  var LS = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  var S = {
    cart: LS.get('ms_cart', []),
    wish: LS.get('ms_wish', []),
    user: LS.get('ms_user', null),
    orders: LS.get('ms_orders', []),
    promo: LS.get('ms_promo', ''),
    save: function () {
      LS.set('ms_cart', this.cart); LS.set('ms_wish', this.wish);
      LS.set('ms_user', this.user); LS.set('ms_orders', this.orders);
      LS.set('ms_promo', this.promo);
    }
  };
  window.S = S;

  /* ---------------- customer reviews (device-local) ---------------- */
  window.REVIEWS = {
    all: function () { return LS.get('ms_reviews', []); },
    add: function (r) {
      var a = this.all();
      a.unshift(r);
      LS.set('ms_reviews', a);
    },
    forProduct: function (id) {
      return this.all().filter(function (r) { return r.product === id; });
    }
  };

  var P = function () { return window.PRODUCTS || []; };
  var byId = function (id) { return P().filter(function (p) { return p.id === id; })[0]; };

  /* Chaque produit a une page statique /p/<id>.html avec ses balises de partage. */
  function productURL(id) { return 'p/' + id + '.html'; }
  window.productURL = productURL;

  /* localized product fields */
  function SUB(p) {
    if (!p) return '';
    if (I18N.lang === 'en') return p.sub;
    var s = window.SUBS && window.SUBS[p.sub];
    return s && s[I18N.lang] ? s[I18N.lang] : p.sub;
  }
  function PDESC(p) {
    if (!p) return '';
    if (I18N.lang === 'en') return p.desc;
    return (p[I18N.lang] && p[I18N.lang].desc) || p.desc;
  }
  function SEASON(p) {
    if (!p || !p.season || !window.SEASONS || !window.SEASONS[p.season]) return '';
    var s = window.SEASONS[p.season];
    return s[I18N.lang] || s.fr || '';
  }
  window.SUB = SUB;
  window.PDESC = PDESC;
  window.SEASON = SEASON;

  /* variant label: one-size = option, everything else = size */
  function VKEY(p) {
    if (!p) return 'option';
    if (p.sizes && p.sizes.length === 1 && p.sizes[0] === 'Unique') return 'option';
    return 'size';
  }
  function variantLabel(p) { return T('common.' + VKEY(p)); }
  function hasChoices(p) { return !(p && p.sizes && p.sizes.length === 1 && p.sizes[0] === 'Unique'); }
  window.variantLabel = variantLabel;
  window.hasChoices = hasChoices;

  /* ---------------- utils ---------------- */
  var money = function (n) {
    return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 0 }).replace(/\u202f|\u00a0/g, ' ') + ' DH';
  };
  window.money = money;
  window.byId = byId;

  /* drop lines whose product no longer exists (catalogue updates) */
  S.cart = S.cart.filter(function (l) { return byId(l.id); });
  S.wish = S.wish.filter(function (id) { return byId(id); });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  var ICON = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.3-7-9.3A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.7C19 15.7 12 20 12 20Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 12 5 5L20 6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'
  };
  window.ICON = ICON;

  var star = function (on) {
    return '<svg viewBox="0 0 24 24" class="' + (on ? '' : 'off') + '"><path d="m12 2 3 6.6 7 .7-5.2 4.7 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.7L12 2Z"/></svg>';
  };
  var starsHTML = function (r) {
    var h = '<span class="stars">';
    for (var i = 1; i <= 5; i++) h += star(i <= Math.round(r));
    return h + '</span>';
  };
  window.starsHTML = starsHTML;

  /* Note moyenne calculée uniquement à partir des avis enregistrés
     sur cet appareil. Aucune note inventée n'est affichée. */
  function localRating(id) {
    var rs = window.REVIEWS.forProduct(id);
    if (!rs.length) return null;
    var sum = 0;
    rs.forEach(function (r) { sum += Number(r.rating) || 0; });
    return { avg: sum / rs.length, count: rs.length };
  }
  window.localRating = localRating;

  /* ---------------- toast ---------------- */
  function toast(msg) {
    var w = $('.toast-wrap');
    if (!w) { w = document.createElement('div'); w.className = 'toast-wrap'; document.body.appendChild(w); }
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<span style="color:#0B2345">' + ICON.check + '</span><span>' + esc(msg) + '</span>';
    w.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, 2600);
  }
  window.toast = toast;

  /* ---------------- cart logic ---------------- */
  function cartCount() { return S.cart.reduce(function (n, l) { return n + l.qty; }, 0); }
  function cartTotal() {
    return S.cart.reduce(function (n, l) { var p = byId(l.id); return n + (p ? p.price * l.qty : 0); }, 0);
  }
  function addToCart(id, size, color, qty) {
    var p = byId(id); if (!p) return;
    size = size || (p.sizes && p.sizes[0]) || 'Unique';
    color = color || (p.colors && p.colors[0]) || 'Noir';
    qty = Math.max(1, qty || 1);
    var line = null;
    for (var i = 0; i < S.cart.length; i++) {
      if (S.cart[i].id === id && S.cart[i].size === size && S.cart[i].color === color) { line = S.cart[i]; break; }
    }
    if (line) line.qty += qty; else S.cart.push({ id: id, size: size, color: color, qty: qty });
    S.save(); syncBadges(); renderDrawer(); openDrawer();
    toast(T('toast.added', { name: PN(p) }));
  }
  window.addToCart = addToCart;

  function setQty(idx, q) {
    if (!S.cart[idx]) return;
    if (q <= 0) S.cart.splice(idx, 1); else S.cart[idx].qty = q;
    S.save(); syncBadges(); renderDrawer();
    if (window.AFTER_CART) window.AFTER_CART();
  }
  window.setQty = setQty;

  function toggleWish(id) {
    var i = S.wish.indexOf(id);
    if (i > -1) { S.wish.splice(i, 1); toast(T('toast.wishRemove')); }
    else { S.wish.push(id); toast(T('toast.wishAdd')); }
    S.save(); syncBadges(); syncWishButtons();
    if (window.AFTER_WISH) window.AFTER_WISH();
  }
  window.toggleWish = toggleWish;
  window.inWish = function (id) { return S.wish.indexOf(id) > -1; };

  function syncBadges() {
    var cc = cartCount(), wc = S.wish.length;
    $$('[data-count="cart"]').forEach(function (e) { e.textContent = cc; e.hidden = cc === 0; });
    $$('[data-count="wish"]').forEach(function (e) { e.textContent = wc; e.hidden = wc === 0; });
    var cb = $('[data-open="cart"]');
    if (cb) cb.setAttribute('aria-label', T('drawer.title') + (cc ? ' (' + cc + ')' : ''));
    var wb = $('.actions a[href="wishlist.html"]');
    if (wb) wb.setAttribute('aria-label', T('nav.wish') + (wc ? ' (' + wc + ')' : ''));
  }
  function syncWishButtons() {
    $$('[data-wish]').forEach(function (b) {
      var on = window.inWish(b.dataset.wish);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
  }

  /* ---------------- header ---------------- */
  function logoHTML(size) {
    var s = size || 26;
    return '<svg viewBox="0 0 64 64" aria-hidden="true" style="width:' + s + 'px;height:' + s + 'px">' +
      '<rect width="64" height="64" rx="14" fill="#050505"/>' +
      '<rect x=".75" y=".75" width="62.5" height="62.5" rx="13.25" fill="none" stroke="#1D4F91" stroke-opacity=".55" stroke-width="1.5"/>' +
      '<path d="M14 50V16l11 16" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M25 32l11-16v34" fill="none" stroke="#1D4F91" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>' +
    '</svg>';
  }
  window.logoHTML = logoHTML;

  var NAV = [
    ['homme', 'shop.html?cat=homme', 'homme'],
    ['femme', 'shop.html?cat=femme', 'femme'],
    ['shoes', 'shop.html?cat=shoes', 'shoes'],
    ['acc', 'shop.html?cat=accessories', 'accessories'],
    ['lunettes', 'shop.html?cat=lunettes', 'lunettes'],
    ['caps', 'shop.html?cat=casquettes', 'casquettes']
  ];

  function langHTML(extraClass) {
    var cur = I18N.lang;
    return '<div class="lang ' + (extraClass || '') + '" role="group" aria-label="' + esc(T('common.langLabel')) + '">' +
      ['fr', 'en', 'ar'].map(function (k) {
        return '<button type="button" data-lang="' + k + '" class="' + (cur === k ? 'on' : '') + '" ' +
          'aria-pressed="' + (cur === k) + '" hreflang="' + k + '">' + k.toUpperCase() + '</button>';
      }).join('') + '</div>';
  }

  function headerHTML() {
    var active = document.body.dataset.nav || '';
    return '' +
      '<div class="wrap">' +
      '<div class="header-in">' +
        '<a class="logo" href="index.html">' +
          logoHTML(26) +
          '<span><b>MED<i>SHOP</i></b><small>' + esc(T('brand.tagline')) + '</small></span>' +
        '</a>' +
        '<nav class="nav" aria-label="' + esc(T('nav.home')) + '">' +
          NAV.map(function (n) {
            var label = T('nav.' + n[0]);
            var cls = n[2] === active ? 'active' : '';
            return '<a href="' + n[1] + '" class="' + cls + '">' + esc(label) + '</a>';
          }).join('') +
        '</nav>' +
        '<div class="actions">' +
          langHTML('desk') +
          '<button class="icon-btn" data-open="search" aria-label="' + esc(T('common.search')) + '">' + ICON.search + '</button>' +
          '<a class="icon-btn desk" href="account.html" aria-label="' + esc(T('nav.account')) + '">' + ICON.user + '</a>' +
          '<a class="icon-btn desk" href="wishlist.html" aria-label="' + esc(T('nav.wish')) + '">' + ICON.heart +
            '<span class="count" data-count="wish" hidden></span></a>' +
          '<button class="icon-btn" data-open="cart" aria-label="' + esc(T('drawer.title')) + '">' + ICON.bag +
            '<span class="count" data-count="cart" hidden></span></button>' +
          '<button class="icon-btn burger" data-open="menu" aria-label="Menu">☰</button>' +
        '</div>' +
      '</div></div>';
  }

  function drawerHTML() {
    return '' +
      '<div class="scrim" data-close="all"></div>' +
      '<aside class="drawer" aria-label="' + esc(T('drawer.title')) + '" aria-hidden="true" inert>' +
        '<div class="drawer-head">' +
          '<h3>' + esc(T('drawer.title')) + ' <span class="muted" style="letter-spacing:.1em">(<span data-count="cart">0</span>)</span></h3>' +
          '<button class="icon-btn" data-close="cart" aria-label="' + esc(T('common.close')) + '">' + ICON.close + '</button>' +
        '</div>' +
        '<div class="drawer-body" id="drawer-body"></div>' +
        '<div class="drawer-foot">' +
          '<div class="sum-row" style="display:flex;justify-content:space-between;color:#fff">' +
            '<span style="font-size:.66rem;letter-spacing:.24em;text-transform:uppercase">' + esc(T('common.subtotal')) + '</span>' +
            '<b id="drawer-total" style="font-weight:400">0 DH</b>' +
          '</div>' +
          '<p class="muted" style="font-size:.7rem;margin:0">' + esc(T('drawer.note')) + '</p>' +
          '<a class="btn btn-solid btn-block" href="checkout.html">' + esc(T('drawer.checkout')) + '</a>' +
          '<a class="btn btn-block" href="cart.html">' + esc(T('drawer.viewCart')) + '</a>' +
        '</div>' +
      '</aside>';
  }

  function searchHTML() {
    return '' +
      '<div class="search-ov" aria-hidden="true" inert>' +
        '<button class="icon-btn ov-close" data-close="search" aria-label="' + esc(T('common.close')) + '">' + ICON.close + '</button>' +
        '<div class="search-box">' +
          '<label for="q">' + esc(T('common.searchLabel')) + '</label>' +
          '<div class="search-field">' + ICON.search +
            '<input id="q" type="search" placeholder="' + esc(T('common.searchPh')) + '" autocomplete="off">' +
            '<span class="muted" style="font-size:.62rem;letter-spacing:.2em">ESC</span>' +
          '</div>' +
          '<div class="search-results" id="search-results"></div>' +
        '</div>' +
      '</div>';
  }

  function menuHTML() {
    return '<div class="mmenu" aria-hidden="true" inert>' +
      '<div class="mm-top">' + langHTML('mm-lang') + '</div>' +
      '<a href="index.html">' + esc(T('nav.home')) + '<small>→</small></a>' +
      (window.DEPTS || []).map(function (k) {
        return '<a href="shop.html?cat=' + k + '">' + esc(T('cats.' + k + '.title')) + '<small>→</small></a>';
      }).join('') +
      '<a href="account.html">' + esc(T('nav.account')) + '<small>→</small></a>' +
      '<a href="wishlist.html">' + esc(T('nav.wish')) + '<small>→</small></a>' +
      '<div class="mm-foot">' +
        '<span>' + esc(T('footer.city')) + '</span>' +
        '<a href="tel:' + CONTACT.phones[0].intl + '">' + esc(CONTACT.phones[0].label) + '</a>' +
      '</div>' +
    '</div>';
  }

  function footerHTML() {
    var links = function (items) {
      return items.map(function (i) { return '<li><a href="' + i[1] + '">' + esc(T(i[0])) + '</a></li>'; }).join('');
    };
    return '' +
      '<footer class="footer">' +
      '<div class="wrap">' +
        '<div class="f-grid">' +
          '<div class="f-brand">' +
            '<a class="logo" href="index.html">' + logoHTML(24) +
              '<span><b>MED<i>SHOP</i></b><small>' + esc(T('brand.tagline')) + '</small></span></a>' +
            '<p>' + esc(T('footer.about')) + '</p>' +
            '<div class="f-contact">' +
              CONTACT.phones.map(function (ph) {
                var digits = ph.intl.replace(/\D/g, '');
                return '<a class="f-contact-row" href="tel:' + ph.intl + '">' +
                  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.3 11.3 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.56 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z"/></svg>' +
                  esc(ph.label) + '</a>' +
                  '<a class="f-contact-row wa" href="' + window.waLink(T('wa.contact'), digits) + '" target="_blank" rel="noopener">' +
                  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-1.8 0-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.1c.2-.2.4-.2.6-.1l2 1c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"/></svg>' +
                  'WhatsApp · ' + esc(ph.label) + '</a>';
              }).join('') +
              '<a class="f-contact-row" href="https://maps.google.com/?q=Hay+Diour+Jam%C3%A2a+Rabat+Morocco" target="_blank" rel="noopener">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>' +
                esc(T('footer.map')) + '</a>' +
            '</div>' +
            '<div class="socials f-socials">' +
              '<a href="' + SOCIAL.instagram + '" target="_blank" rel="noopener" aria-label="Instagram — @medshoofficial" title="Instagram — @medshoofficial">' + SOCIAL_ICON.instagram + '</a>' +
              '<a href="' + SOCIAL.facebook + '" target="_blank" rel="noopener" aria-label="Facebook — Medshop" title="Facebook — Medshop">' + SOCIAL_ICON.facebook + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="f-col"><h2 class="f-title">' + esc(T('footer.shop')) + '</h2><ul>' +
            links([['footer.homme', 'shop.html?cat=homme'],
                   ['footer.femme', 'shop.html?cat=femme'], ['footer.shoes', 'shop.html?cat=shoes'],
                   ['footer.acc', 'shop.html?cat=accessories'], ['footer.lunettes', 'shop.html?cat=lunettes'],
                   ['footer.caps', 'shop.html?cat=casquettes'], ['footer.coques', 'shop.html?cat=coques'],
                   ['footer.audio', 'shop.html?cat=audio']]) +
          '</ul></div>' +
          '<div class="f-col"><h2 class="f-title">' + esc(T('footer.help')) + '</h2><ul>' +
            links([['footer.contact', 'contact.html'], ['footer.reviews', 'reviews.html'],
                   ['footer.request', 'request.html'], ['footer.faq', 'legal.html?doc=faq'],
                   ['footer.shipping', 'legal.html?doc=shipping'], ['footer.returns', 'legal.html?doc=returns'],
                   ['footer.track', 'track.html']]) +
          '</ul></div>' +
          '<div class="f-col"><h2 class="f-title">' + esc(T('footer.house')) + '</h2><ul>' +
            links([['app.link', 'app.html'], ['footer.aboutLink', 'about.html'], ['footer.newLink', 'shop.html?tag=new'],
                   ['footer.account', 'account.html'], ['footer.privacy', 'legal.html?doc=privacy'],
                   ['footer.terms', 'legal.html?doc=terms']]) +
          '</ul></div>' +
        '</div>' +
        '<div class="f-bottom">' +
          '<span>' + esc(T('footer.rights', { year: new Date().getFullYear() })) + '</span>' +
          '<div class="pay"><span>' + esc(T('footer.cod')) + '</span></div>' +
          '<span>' + esc(T('footer.city')) + '</span>' +
        '</div>' +
      '</div></footer>';
  }

  /* ---------------- drawer render ---------------- */
  function renderDrawer() {
    var body = $('#drawer-body'); if (!body) return;
    if (!S.cart.length) {
      body.innerHTML = '<div class="empty" style="padding:4rem 0">' +
        '<p class="muted" style="font-size:.86rem">' + esc(T('drawer.empty')) + '</p>' +
        '<a class="btn btn-sm" href="shop.html">' + esc(T('drawer.discover')) + '</a></div>';
    } else {
      body.innerHTML = S.cart.map(function (l, i) {
        var p = byId(l.id); if (!p) return '';
        return '<div class="line">' +
          '<a href="' + productURL(p.id) + '"><img src="' + p.img + '" alt="' + esc(PN(p)) + '" loading="lazy"></a>' +
          '<div>' +
            '<a class="n" href="' + productURL(p.id) + '">' + esc(PN(p)) + '</a>' +
            '<div class="v">' + esc(l.size) + ' · ' + esc(l.color) + '</div>' +
            '<div class="row">' +
              '<span class="qty">' +
                '<button data-q="' + i + '" data-d="-1" aria-label="−">−</button>' +
                '<span>' + l.qty + '</span>' +
                '<button data-q="' + i + '" data-d="1" aria-label="+">+</button>' +
              '</span>' +
              '<span class="price">' + money(p.price * l.qty) + '</span>' +
            '</div>' +
            '<button class="rm" data-rm="' + i + '">' + esc(T('common.remove')) + '</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    var t = $('#drawer-total'); if (t) t.textContent = money(cartTotal());
    var c = $('.drawer [data-count="cart"]'); if (c) c.textContent = cartCount();
  }
  window.renderDrawer = renderDrawer;

  /* ---------------- open/close ---------------- */
  function openDrawer() {
    var d = $('.drawer'); if (!d) return;
    d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); d.inert = false;
    var sc = $('.scrim'); if (sc) sc.classList.add('open');
    document.body.classList.add('locked');
  }
  function closeAll() {
    $$('.drawer,.scrim,.search-ov,.mmenu').forEach(function (e) {
      e.classList.remove('open'); e.setAttribute('aria-hidden', 'true');
      if (!e.classList.contains('scrim')) e.inert = true;
    });
    document.body.classList.remove('locked');
  }
  window.closeAll = closeAll;
  window.openDrawer = openDrawer;

  /* ---------------- search ---------------- */
  function runSearch(q) {
    var box = $('#search-results'); if (!box) return;
    q = (q || '').trim().toLowerCase();
    if (!q) { box.innerHTML = ''; return; }
    var res = P().filter(function (p) {
      var cl = window.CATS[p.cat] ? L(window.CATS[p.cat].label) : '';
      return (p.name + ' ' + PN(p) + ' ' + p.sub + ' ' + SUB(p) + ' ' + p.desc + ' ' + PDESC(p) + ' ' + cl).toLowerCase().indexOf(q) > -1;
    }).slice(0, 7);
    box.innerHTML = res.length ? res.map(function (p) {
      return '<a class="sr-item" href="' + productURL(p.id) + '">' +
        '<img src="' + p.img + '" alt="" loading="lazy">' +
        '<span class="n">' + esc(PN(p)) + '<br><span class="muted" style="font-size:.66rem;letter-spacing:.18em;text-transform:uppercase">' +
          esc(SUB(p)) + '</span></span>' +
        '<span class="p">' + money(p.price) + '</span>' +
      '</a>';
    }).join('')
      : '<p class="muted" style="font-size:.84rem">' + esc(T('search.none', { q: q })) + '</p>';
  }

  /* ---------------- product card ---------------- */
  function badgeHTML(b) {
    if (!b) return '';
    var map = { new: T('common.newBadge') };
    var label = map[b];
    return label ? '<span class="badge ' + b + '">' + esc(label) + '</span>' : '';
  }
  window.badgeHTML = badgeHTML;

  function cardHTML(p, idx) {
    var on = window.inWish(p.id);
    var lr = localRating(p.id);
    return '<article class="card rv" style="transition-delay:' + Math.min(idx || 0, 8) * 40 + 'ms">' +
      '<div class="card-media">' +
        '<a href="' + productURL(p.id) + '" aria-label="' + esc(PN(p)) + '">' +
          '<img src="' + p.img + '" alt="' + esc(PN(p)) + '" loading="lazy">' +
        '</a>' +
        '<div class="badges">' + badgeHTML(p.badge) + '</div>' +
        '<div class="card-tools">' +
          '<button class="tool ' + (on ? 'on' : '') + '" data-wish="' + p.id + '" aria-label="' + esc(T('nav.wish')) + '" aria-pressed="' + on + '">' + ICON.heart + '</button>' +
          '<button class="tool" data-quick="' + p.id + '" aria-label="' + esc(T('common.quickView')) + '">' + ICON.eye + '</button>' +
        '</div>' +
        '<div class="quick"><button data-quick="' + p.id + '">' + esc(T('common.quickView')) + '</button></div>' +
      '</div>' +
      '<div class="card-info">' +
        '<span class="card-cat">' + esc(SUB(p)) + (SEASON(p) ? ' · ' + esc(SEASON(p)) : '') + '</span>' +
        '<h3 class="card-name"><a href="' + productURL(p.id) + '">' + esc(PN(p)) + '</a></h3>' +
        (lr ? '<div class="card-rate">' + starsHTML(lr.avg) +
          '<span>' + esc(T('common.reviews', { n: lr.count })) + '</span></div>' : '') +
        '<div class="price-row"><span class="price">' + money(p.price) + '</span></div>' +
      '</div>' +
    '</article>';
  }
  window.cardHTML = cardHTML;

  function renderGrid(el, list) {
    if (!el) return;
    el.innerHTML = list.map(function (p, i) { return cardHTML(p, i); }).join('');
    syncWishButtons(); observeReveal(el);
  }
  window.renderGrid = renderGrid;

  /* ---------------- quick view ---------------- */
  function quickView(id) {
    var p = byId(id); if (!p) return;
    var lr = localRating(p.id);
    var m = $('#qv'); if (m) m.remove();
    m = document.createElement('div');
    m.id = 'qv';
    m.className = 'modal';
    m.innerHTML = '<div class="modal-scrim" data-qv-close></div>' +
      '<div class="modal-box" role="dialog" aria-modal="true" aria-label="' + esc(PN(p)) + '">' +
        '<button class="icon-btn modal-close" data-qv-close aria-label="' + esc(T('common.close')) + '">' + ICON.close + '</button>' +
        '<div class="qv-media"><img src="' + p.img + '" alt="' + esc(PN(p)) + '"></div>' +
        '<div class="qv-body">' +
          '<span class="kicker">' + esc(SUB(p)) + '</span>' +
          '<h3 class="display" style="font-size:2rem;margin:.5rem 0">' + esc(PN(p)) + '</h3>' +
          (lr ? '<div class="card-rate">' + starsHTML(lr.avg) + '<span>' + esc(T('common.reviews', { n: lr.count })) + '</span></div>' : '') +
          '<div class="price-row" style="margin:.6rem 0 1rem">' +
            '<span class="price" style="font-size:1.2rem">' + money(p.price) + '</span>' +
          '</div>' +
          '<p class="pd-desc" style="font-size:.84rem">' + esc(PDESC(p)) + '</p>' +
          (hasChoices(p)
            ? '<div class="opt-label" style="margin-top:1rem"><span>' + esc(variantLabel(p)) + '</span></div>' +
              '<div class="sizes" data-qv-sizes>' +
                p.sizes.map(function (s, i) {
                  return '<button class="size" data-size="' + esc(s) + '" aria-pressed="' + (i === 0) + '">' + esc(s) + '</button>';
                }).join('') +
              '</div>'
            : '') +
          '<div class="pd-actions" style="margin-top:1.2rem">' +
            '<button class="btn btn-solid" data-qv-add="' + p.id + '" style="flex:1">' + esc(T('common.addToCart')) + '</button>' +
            '<a class="btn" href="' + productURL(p.id) + '">' + esc(T('common.details')) + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    requestAnimationFrame(function () { m.classList.add('open'); });
    document.body.classList.add('locked');
  }
  window.quickView = quickView;

  /* ---------------- city picker (1503 communes du Maroc, recherche FR/AR) ---------------- */
  var CITY_BATCH = 120;
  var _cityMeta = null;

  function cityNorm(s) {
    s = String(s || '').toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/[ىئ]/g, 'ي').replace(/ة/g, 'ه')
         .replace(/[ًٌٍَُِّْـ]/g, '');
    return s.replace(/[\s'’‘`´\-_.,()\/]/g, '');
  }

  var CITY_ALIASES = {
    'Mohammadia': 'Mohammedia',
    'Skhirate': 'Skhirat',
    'Tanger': 'Tangier',
    'Fès': 'Fez',
    'Marrakech': 'Marrakesh',
    'Nador': 'الناظور'
  };

  function cityMeta() {
    if (_cityMeta) return _cityMeta;
    var list = window.CITIES || [], prov = window.CITY_PROVINCES || [], reg = window.CITY_REGIONS || [];
    _cityMeta = list.map(function (c) {
      var p = prov[c.p] || { fr: '', ar: '', reg: 0 };
      var r = reg[p.reg] || { fr: '', ar: '' };
      var alias = CITY_ALIASES[c.fr] ? ' ' + CITY_ALIASES[c.fr] : '';
      var nameHay = cityNorm(c.fr + ' ' + c.ar + alias);
      return {
        c: c, p: p, r: r, nameHay: nameHay,
        hay: cityNorm([c.fr, c.ar, alias, p.fr, p.ar, r.fr, r.ar].join(' '))
      };
    });
    return _cityMeta;
  }

  function cityPickerHTML(name, selected) {
    var sel = selected || '';
    var selLabel = sel ? window.cityLabel(sel) : T('common.cityPick');
    return '<div class="citysel" data-citysel>' +
      '<input type="hidden" name="' + esc(name) + '" value="' + esc(sel) + '">' +
      '<button type="button" class="citysel-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="' + esc(sel ? T('common.cityPick') + ' · ' + selLabel : T('common.cityPick')) + '">' +
        '<span class="citysel-val">' + esc(selLabel) + '</span>' +
        '<svg viewBox="0 0 24 24" class="citysel-caret" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
      '</button>' +
      '<div class="citysel-pop" hidden>' +
        '<div class="citysel-head">' +
          '<input type="search" class="citysel-q" placeholder="' + esc(T('common.citySearch')) + '" aria-label="' + esc(T('common.citySearch')) + '" autocomplete="off">' +
          '<span class="citysel-n" data-city-count></span>' +
        '</div>' +
        '<div class="citysel-tabs" role="group" aria-label="' + esc(T('common.cityPick')) + '">' +
          '<button type="button" class="citytab on" data-citytype="all" aria-pressed="true">' + esc(T('common.cityAll')) + '</button>' +
          '<button type="button" class="citytab" data-citytype="u" aria-pressed="false">' + esc(T('common.cityUrbanP')) + '</button>' +
          '<button type="button" class="citytab" data-citytype="r" aria-pressed="false">' + esc(T('common.cityRuralP')) + '</button>' +
        '</div>' +
        '<div class="citysel-list" role="listbox" aria-label="' + esc(T('common.cityPick')) + '"></div>' +
        '<button type="button" class="citysel-more" hidden></button>' +
        '<p class="citysel-empty" hidden>' + esc(T('common.cityNone')) + '</p>' +
      '</div>' +
    '</div>';
  }
  window.cityPickerHTML = cityPickerHTML;

  function cityOptionHTML(m, lang, sel) {
    var c = m.c, p = m.p, r = m.r;
    var main = lang === 'ar' ? (c.ar + ' — ' + c.fr) : (c.fr + ' — ' + c.ar);
    var place = lang === 'ar' ? (p.ar + ' · ' + r.ar) : (p.fr + ' · ' + r.fr);
    var tag = T(c.t === 'u' ? 'common.cityUrban' : 'common.cityRural');
    return '<button type="button" class="cityopt" role="option" data-fr="' + esc(c.fr) + '" aria-selected="' + (c.fr === sel) + '">' +
      '<span class="cityopt-n">' + esc(main) + '</span>' +
      '<span class="cityopt-m"><span class="cityopt-t">' + esc(tag) + '</span>' + esc(place) + '</span>' +
    '</button>';
  }

  function renderCities(box, keepScroll) {
    var st = box._cityState;
    if (!st) return;
    var meta = cityMeta();
    var lang = (window.I18N && window.I18N.lang) || 'fr';
    var toks = String(st.q || '').trim().split(/\s+/).map(cityNorm).filter(Boolean);
    var filtered = [];
    var exactName = [], partName = [], fallback = [];
    for (var i = 0; i < meta.length; i++) {
      var m = meta[i];
      if (st.type !== 'all' && m.c.t !== st.type) continue;
      if (!toks.length) { filtered.push(m); continue; }
      var ok = true, inName = 0;
      for (var k = 0; k < toks.length; k++) {
        if (m.hay.indexOf(toks[k]) === -1) { ok = false; break; }
        if (m.nameHay.indexOf(toks[k]) !== -1) inName++;
      }
      if (!ok) continue;
      if (inName === toks.length) exactName.push(m);
      else if (inName > 0) partName.push(m);
      else fallback.push(m);
    }
    if (toks.length) {
      filtered = (exactName.length || partName.length) ? exactName.concat(partName) : fallback;
    }
    st.items = filtered;
    var listEl = box.querySelector('.citysel-list');
    var selVal = box.querySelector('input[type="hidden"]').value;
    var shown = Math.min(st.shown, filtered.length);
    var html = '';
    for (var j = 0; j < shown; j++) html += cityOptionHTML(filtered[j], lang, selVal);
    if (listEl) {
      listEl.innerHTML = html;
      if (!keepScroll) listEl.scrollTop = 0;
    }
    var countEl = box.querySelector('[data-city-count]');
    if (countEl) {
      var unit = st.type === 'u' ? T('common.cityUrbanP') : st.type === 'r' ? T('common.cityRuralP') : T('common.cities');
      countEl.textContent = filtered.length + ' ' + unit;
    }
    var more = box.querySelector('.citysel-more');
    if (more) {
      var rest = filtered.length - shown;
      more.hidden = rest <= 0;
      if (rest > 0) more.textContent = T('common.cityMore') + ' (' + rest + ')';
    }
    var empty = box.querySelector('.citysel-empty');
    if (empty) empty.hidden = filtered.length > 0;
  }

  function cityReset(box) {
    box._cityState = { q: '', type: 'all', shown: CITY_BATCH, items: [] };
    var qEl = box.querySelector('.citysel-q');
    if (qEl) qEl.value = '';
    $$('.citytab', box).forEach(function (b) {
      var on = b.dataset.citytype === 'all';
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function closeCityPops() {
    $$('.citysel.open').forEach(function (el) {
      el.classList.remove('open');
      var p = el.querySelector('.citysel-pop'); if (p) p.hidden = true;
      var b = el.querySelector('.citysel-btn'); if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  window.closeCityPops = closeCityPops;

  function initCityPickers(root) {
    $$('[data-citysel]', root || document).forEach(function (el) { el.classList.add('ready'); });
  }
  window.initCityPickers = initCityPickers;

  /* ---------------- modal CSS injection ---------------- */
  function injectModalCSS() {
    var css = '' +
      '.modal{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;opacity:0;transition:.35s}' +
      '.modal.open{opacity:1}' +
      '.modal-scrim{position:absolute;inset:0;background:rgba(0,0,0,.75);backdrop-filter:blur(6px)}' +
      '.modal-box{position:relative;z-index:1;background:#080b11;border:1px solid rgba(192,192,192,.2);' +
        'display:grid;grid-template-columns:1fr 1fr;max-width:900px;width:100%;max-height:90vh;overflow:auto;' +
        'transform:translateY(16px);transition:.45s var(--ease)}' +
      '.modal.open .modal-box{transform:none}' +
      '.modal-close{position:absolute;top:10px;right:10px;z-index:2}' +
      '.qv-media img{width:100%;height:100%;object-fit:cover;filter:grayscale(.5);min-height:340px}' +
      '.qv-body{padding:clamp(22px,3vw,40px);display:grid;align-content:start;gap:.2rem}' +
      '@media(max-width:760px){.modal-box{grid-template-columns:1fr}.qv-media img{min-height:0;height:280px}}';
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  }

  /* ---------------- reveal ---------------- */
  var io;
  function observeReveal(root) {
    if (!('IntersectionObserver' in window)) {
      $$('.rv').forEach(function (e) { e.classList.add('in'); }); return;
    }
    if (!io) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.rv:not(.in)', root || document).forEach(function (e) { io.observe(e); });
  }
  window.observeReveal = observeReveal;

  /* ---------------- boot ---------------- */
  function initChrome() {
    injectModalCSS();
    if (new URLSearchParams(location.search).has('still')) {
      document.body.classList.add('no-anim');
      setTimeout(function () {
        $$('img[loading="lazy"]').forEach(function (i) { i.loading = 'eager'; });
      }, 80);
    }
    var h = $('#site-header'); if (h) { h.className = 'header'; h.innerHTML = headerHTML(); }
    var f = $('#site-footer'); if (f) f.innerHTML = footerHTML();
    document.body.insertAdjacentHTML('beforeend', drawerHTML() + searchHTML() + menuHTML());

    /* bouton WhatsApp flottant */
    var waFab = document.createElement('a');
    waFab.className = 'wa-fab';
    waFab.href = window.waLink(T('wa.contact'));
    waFab.target = '_blank';
    waFab.rel = 'noopener';
    waFab.setAttribute('aria-label', 'WhatsApp — ' + T('ct.service'));
    waFab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-1.8 0-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.1c.2-.2.4-.2.6-.1l2 1c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"/></svg>';
    document.body.appendChild(waFab);

    renderDrawer(); syncBadges(); syncWishButtons();

    /* header scroll */
    var hdr = $('.header');
    var onScroll = function () { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 30); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

    /* global clicks */
    document.addEventListener('click', function (e) {
      var t = e.target;
      var langBtn = t.closest('button[data-lang]');
      if (langBtn) { I18N.setLang(langBtn.dataset.lang); return; }

      /* city picker */
      var cityBtn = t.closest('.citysel-btn');
      if (cityBtn) {
        var box = cityBtn.closest('[data-citysel]');
        var wasOpen = box.classList.contains('open');
        closeCityPops();
        if (!wasOpen) {
          box.classList.add('open');
          box.querySelector('.citysel-pop').hidden = false;
          cityBtn.setAttribute('aria-expanded', 'true');
          cityReset(box);
          renderCities(box, false);
          var cpop = box.querySelector('.citysel-pop');
          if (cpop) {
            requestAnimationFrame(function () {
              var rc = cpop.getBoundingClientRect();
              var over = rc.bottom - (window.innerHeight - 14);
              if (over > 0) {
                var maxUp = rc.top - 80;
                var dy = Math.max(0, Math.min(over, maxUp));
                if (dy > 0) window.scrollBy({ top: dy, behavior: 'smooth' });
              }
            });
          }
        }
        return;
      }
      var cityTab = t.closest('.citytab');
      if (cityTab) {
        var tbox = cityTab.closest('[data-citysel]');
        if (!tbox._cityState) tbox._cityState = { q: '', type: 'all', shown: CITY_BATCH, items: [] };
        var tst = tbox._cityState;
        tst.type = cityTab.dataset.citytype;
        tst.shown = CITY_BATCH;
        var tq = tbox.querySelector('.citysel-q');
        tst.q = tq ? tq.value : '';
        $$('.citytab', tbox).forEach(function (b) {
          var on = b === cityTab;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', String(on));
        });
        renderCities(tbox, false);
        return;
      }
      var cityMore = t.closest('.citysel-more');
      if (cityMore) {
        var mbox = cityMore.closest('[data-citysel]');
        if (mbox._cityState) {
          mbox._cityState.shown += CITY_BATCH;
          renderCities(mbox, true);
        }
        return;
      }
      var cityOpt = t.closest('.cityopt');
      if (cityOpt) {
        var cbox = cityOpt.closest('[data-citysel]');
        var cval = cityOpt.dataset.fr;
        var clbl = window.cityLabel(cval);
        cbox.querySelector('input[type="hidden"]').value = cval;
        cbox.querySelector('.citysel-val').textContent = clbl;
        cbox.querySelector('.citysel-btn').style.borderColor = '';
        cbox.querySelector('.citysel-btn').setAttribute('aria-label', T('common.cityPick') + ' · ' + clbl);
        $$('.cityopt', cbox).forEach(function (o) { o.setAttribute('aria-selected', String(o === cityOpt)); });
        closeCityPops();
        return;
      }
      if (!t.closest('[data-citysel]')) closeCityPops();

      var openBtn = t.closest('[data-open]');
      if (openBtn) {
        var k = openBtn.dataset.open;
        if (k === 'cart') openDrawer();
        if (k === 'search') {
          var ov = $('.search-ov');
          ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false'); ov.inert = false;
          setTimeout(function () { if ($('#q')) $('#q').focus(); }, 120);
        }
        if (k === 'menu') {
          var mm = $('.mmenu');
          mm.classList.add('open'); mm.setAttribute('aria-hidden', 'false'); mm.inert = false;
          document.body.classList.add('locked');
        }
        return;
      }
      if (t.closest('[data-close]')) { closeAll(); return; }
      var q = t.closest('[data-q]');
      if (q) {
        var i = +q.dataset.q;
        setQty(i, (S.cart[i] ? S.cart[i].qty : 0) + (+q.dataset.d)); return;
      }
      var rm = t.closest('[data-rm]');
      if (rm) { setQty(+rm.dataset.rm, 0); return; }
      var w = t.closest('[data-wish]');
      if (w) { toggleWish(w.dataset.wish); return; }
      var qv = t.closest('[data-quick]');
      if (qv) { quickView(qv.dataset.quick); return; }
      if (t.closest('[data-qv-close]')) {
        var m = $('#qv');
        if (m) { m.classList.remove('open'); setTimeout(function () { m.remove(); }, 300); document.body.classList.remove('locked'); }
        return;
      }
      var sz = t.closest('[data-qv-sizes] .size');
      if (sz) {
        $$('[data-qv-sizes] .size').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        sz.setAttribute('aria-pressed', 'true'); return;
      }
      var add = t.closest('[data-qv-add]');
      if (add) {
        var sel = $('[data-qv-sizes] .size[aria-pressed="true"]');
        var mm = $('#qv');
        if (mm) { mm.classList.remove('open'); setTimeout(function () { mm.remove(); }, 300); }
        document.body.classList.remove('locked');
        addToCart(add.dataset.qvAdd, sel ? sel.dataset.size : null);
        return;
      }
    });

    /* search input */
    document.addEventListener('input', function (e) {
      if (e.target.id === 'q') runSearch(e.target.value);
      if (e.target.classList && e.target.classList.contains('citysel-q')) {
        var ibox = e.target.closest('[data-citysel]');
        if (ibox) {
          if (!ibox._cityState) ibox._cityState = { q: '', type: 'all', shown: CITY_BATCH, items: [] };
          ibox._cityState.q = e.target.value;
          ibox._cityState.shown = CITY_BATCH;
          renderCities(ibox, false);
        }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeCityPops(); closeAll(); }
      if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        var b = $('[data-open="search"]'); if (b) b.click();
      }
    });

    observeReveal(document);
    initPWA();
  }

  /* ---------------- PWA / install ---------------- */
  function initPWA() {
    if (window.__msPWA) return;
    window.__msPWA = true;

    if ('serviceWorker' in navigator) {
      try {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
      } catch (e) {}
    }

    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      navigator.standalone === true;
    if (standalone) return;
    if (/app\.html$/.test(location.pathname)) {
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        window.__msInstallPrompt = e;
        document.dispatchEvent(new CustomEvent('ms-install-ready'));
      });
      window.addEventListener('appinstalled', function () {
        document.dispatchEvent(new CustomEvent('ms-installed'));
      });
      return;
    }

    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/i.test(ua);
    var deferred = null;
    var dismissed = false;
    try { dismissed = sessionStorage.getItem('ms_pwa_hide') === '1'; } catch (e) {}

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'pwa-fab';
    fab.hidden = true;
    fab.setAttribute('aria-label', T('pwa.install'));
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 3v11m0 0 4-4m-4 4-4-4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>' +
      '<span>' + esc(T('pwa.install')) + '</span>';
    document.body.appendChild(fab);

    function show() { if (!dismissed) fab.hidden = false; }

    function closeSheet() {
      var s = document.getElementById('pwa-sheet');
      if (s) s.hidden = true;
    }

    function openSheet() {
      var s = document.getElementById('pwa-sheet');
      if (!s) {
        s = document.createElement('div');
        s.id = 'pwa-sheet';
        s.className = 'pwa-sheet';
        var steps = isIOS
          ? '<ol class="pwa-steps"><li>' + esc(T('pwa.ios1')) + '</li><li>' + esc(T('pwa.ios2')) + '</li><li>' + esc(T('pwa.ios3')) + '</li></ol>'
          : '<p class="pwa-hint">' + esc(T('pwa.hint')) + '</p>';
        s.innerHTML =
          '<div class="pwa-sheet-card" role="dialog" aria-modal="true" aria-label="' + esc(T('pwa.title')) + '">' +
            '<button type="button" class="pwa-sheet-x" aria-label="' + esc(T('common.close')) + '">×</button>' +
            '<span class="kicker">' + esc(T('brand.tagline')) + '</span>' +
            '<h2>' + esc(isIOS ? T('pwa.iosTitle') : T('pwa.title')) + '</h2>' +
            '<p class="muted">' + esc(T('pwa.text')) + '</p>' + steps +
            '<div class="pwa-sheet-actions">' +
              '<button type="button" class="btn btn-solid pwa-ok">' + esc(T('pwa.ok')) + '</button>' +
              '<button type="button" class="pwa-later">' + esc(T('pwa.later')) + '</button>' +
            '</div>' +
            (isIOS ? '' : '<a class="pwa-apk" href="download/MEDSHOP.apk" download>' + esc(T('pwa.apk')) + '</a>') +
          '</div>';
        document.body.appendChild(s);
        s.querySelector('.pwa-sheet-x').addEventListener('click', closeSheet);
        s.querySelector('.pwa-ok').addEventListener('click', closeSheet);
        s.querySelector('.pwa-later').addEventListener('click', function () {
          dismissed = true;
          try { sessionStorage.setItem('ms_pwa_hide', '1'); } catch (e) {}
          fab.hidden = true;
          closeSheet();
        });
        s.addEventListener('click', function (e) { if (e.target === s) closeSheet(); });
      }
      s.hidden = false;
    }

    fab.addEventListener('click', function () {
      if (deferred) {
        var ev = deferred;
        deferred = null;
        try {
          var p = ev.prompt();
          if (p && p.catch) p.catch(function () {});
          if (ev.userChoice && ev.userChoice.then) {
            ev.userChoice.then(function () { fab.hidden = true; }).catch(function () {});
          }
          return;
        } catch (e) {}
      }
      openSheet();
    });

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferred = e;
      show();
    });

    window.addEventListener('appinstalled', function () {
      fab.hidden = true;
      toast(T('pwa.installed'));
    });

    if (isIOS) setTimeout(show, 1200);
  }

  /* ---------------- public counters (visits + page views) ---------------- */
  if (window.STATS) {
    try {
      var day = window.STATS.dayKey();
      if (localStorage.getItem('ms_visit_day') !== day) {
        localStorage.setItem('ms_visit_day', day);
        window.STATS.hit('visits');
      }
    } catch (e) {
      window.STATS.hit('visits');
    }
    window.STATS.hit('pageviews');
  }

  window.MS = {
    S: S, money: money, byId: byId, toast: toast, openDrawer: openDrawer, closeAll: closeAll,
    renderDrawer: renderDrawer, cartCount: cartCount, cartTotal: cartTotal, addToCart: addToCart,
    SUB: SUB, PDESC: PDESC, SEASON: SEASON
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChrome);
  else initChrome();
})();
