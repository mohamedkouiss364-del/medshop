/* =========================================================
   MEDSHOP — pages (i18n ready)
   ========================================================= */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var qp = function (k) { return new URLSearchParams(location.search).get(k); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var T = function () { return window.T.apply(null, arguments); };
  var L = function (o) { return window.L(o); };
  var P = function () { return window.PRODUCTS; };
  var S = function () { return window.MS.S; };
  var SUB = function (p) { return window.MS.SUB(p); };
  var PDESC = function (p) { return window.MS.PDESC(p); };
  var SEASON = function (p) { return window.MS.SEASON(p); };

  var heroImages = ['assets/img/sn1-1.jpg', 'assets/img/ts4-1.jpg', 'assets/img/fe4-1.jpg'];

  /* =========================================================
     HOME
     ========================================================= */
  function initHome() {
    var media = $('#hero-media');
    if (media) {
      media.innerHTML = heroImages.map(function (src, i) {
        return '<div class="ph"><img src="' + src + '" alt="" ' + (i ? 'loading="lazy"' : '') + '></div>';
      }).join('');
    }

    var catWrap = $('#home-cats');
    if (catWrap) {
      var cats = window.DEPTS.map(function (k) {
        var c = window.CATS[k];
        return { k: k, img: c.img, href: k === 'sale' ? 'shop.html?tag=sale' : 'shop.html?cat=' + k };
      });
      catWrap.innerHTML = cats.map(function (c) {
        return '<a class="cat rv" href="' + c.href + '">' +
          '<img src="' + c.img + '" alt="' + esc(T('cats.' + c.k + '.title')) + '" loading="lazy">' +
          '<div class="cat-body">' +
            '<span class="k">' + esc(T('cats.' + c.k + '.kicker')) + '</span>' +
            '<h3>' + esc(T('cats.' + c.k + '.title')) + '</h3>' +
            '<p>' + esc(T('cats.' + c.k + '.text')) + '</p>' +
            '<span class="more">' + esc(T('common.shopNow')) + ' →</span>' +
          '</div></a>';
      }).join('');
    }

    var newWrap = $('#home-new');
    if (newWrap) {
      var picks = ['sn5', 'ts4', 'sn1', 'fe1', 'ts1', 'ac5', 'ac6', 'fe2'];
      var list = picks.map(function (id) { return window.byId(id); }).filter(Boolean);
      window.renderGrid(newWrap, list);
    }

    var collWrap = $('#home-coll');
    if (collWrap) {
      var c = window.COLLECTIONS;
      collWrap.innerHTML =
        '<a class="coll tall rv" href="' + c[0].href + '">' +
          '<img src="' + c[0].img + '" alt="' + esc(L(c[0].title)) + '" loading="lazy">' +
          '<div class="coll-body">' +
            '<span class="kicker">' + esc(L(c[0].kicker)) + '</span>' +
            '<h3>' + esc(L(c[0].title)) + '</h3>' +
            '<p>' + esc(L(c[0].text)) + '</p>' +
            '<span class="link-u" style="margin-top:.6rem">' + esc(T('common.discover')) + '</span>' +
          '</div></a>' +
        '<div class="coll-stack">' +
          c.slice(1, 5).map(function (x) {
            return '<a class="coll short rv" href="' + x.href + '">' +
              '<img src="' + x.img + '" alt="' + esc(L(x.title)) + '" loading="lazy">' +
              '<div class="coll-body">' +
                '<span class="kicker">' + esc(L(x.kicker)) + '</span>' +
                '<h3>' + esc(L(x.title)) + '</h3>' +
              '</div></a>';
          }).join('') +
        '</div>';
    }

    var accWrap = $('#home-acc');
    if (accWrap) {
      var acc = ['ac5', 'ac6', 'ac4', 'ac1', 'ac2', 'ac3'].map(function (id) { return window.byId(id); }).filter(Boolean);
      accWrap.innerHTML = acc.map(function (p) {
        return '<a class="acc rv" href="' + window.productURL(p.id) + '">' +
          '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
          '<div class="acc-body"><b>' + esc(SUB(p)) + '</b><span>' + window.money(p.price) + '</span></div>' +
        '</a>';
      }).join('');
    }

    var tw = $('#home-testi');
    if (tw) {
      tw.innerHTML = window.TESTIMONIALS.map(function (t) {
        var stars = '';
        for (var i = 0; i < 5; i++) {
          stars += '<svg viewBox="0 0 24 24" class="' + (i < t.rating ? '' : 'off') + '"><path d="m12 2 3 6.6 7 .7-5.2 4.7 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.7L12 2Z"/></svg>';
        }
        return '<div class="testi rv">' +
          '<span class="stars">' + stars + '</span>' +
          '<q>' + esc(L(t.text)) + '</q>' +
          '<div class="who"><span class="ava">' + esc(t.name.slice(0, 2)) + '</span>' +
            '<span><b>' + esc(t.name) + '</b><small>' + esc(L(t.city)) + ' · ' + esc(T('home.verified')) + '</small></span></div>' +
        '</div>';
      }).join('');
    }

    window.observeReveal(document);
  }

  /* =========================================================
     SHOP
     ========================================================= */
  function initShop() {
    var grid = $('#shop-grid');
    if (!grid) return;

    var state = {
      cats: new Set((qp('cat') ? [qp('cat')] : []).filter(function (k) { return window.CATS[k]; })),
      seasons: new Set((qp('season') ? [qp('season')] : []).filter(function (k) { return window.SEASONS[k]; })),
      sizes: new Set(),
      colors: new Set(),
      q: qp('q') || '',
      tag: qp('tag') || '',
      sort: 'new'
    };

    var sizesAll = [], colorsAll = [];
    P().forEach(function (p) {
      p.sizes.forEach(function (s) { if (s !== 'Unique' && !/\smm$/.test(s) && sizesAll.indexOf(s) < 0) sizesAll.push(s); });
      p.colors.forEach(function (c) { if (colorsAll.indexOf(c) < 0) colorsAll.push(c); });
    });

    function matchesCat(p) {
      if (!state.cats.size) return true;
      return state.cats.has(p.cat);
    }

    function colorHex(c) {
      var map = {
        Noir: '#0a0a0a', Navy: '#071B3A', Silver: '#C0C0C0', Ivory: '#efe9dd',
        Graphite: '#3a3f45', Blush: '#d8b6b0', Rosewood: '#7a3b45', Gold: '#b99a5b',
        Slate: '#5a6570', Solar: '#d8a83a', Pastel: '#c9c4d8', Bordeaux: '#4a1c24',
        Red: '#8c2b2b', Cognac: '#8a5a34', Olive: '#4c5a3c', Sand: '#d9c8a8',
        Cream: '#e8e1cf', Blue: '#7fb6d8', White: '#f2f2f2', Sky: '#bcd6e6'
      };
      return map[c] || '#333';
    }

    /* seasons actually stocked in the current scope */
    function scopeProducts() {
      return P().filter(function (p) { return !state.cats.size || state.cats.has(p.cat); });
    }
    var seasonKeys = ['ete', 'mi-saison', 'hiver'].filter(function (k) {
      return scopeProducts().some(function (p) { return p.season === k; });
    });

    var fw = $('#filters');
    if (fw) {
      fw.innerHTML =
        '<div class="fgroup"><h4>' + esc(T('shop.collection')) + '</h4>' +
          window.DEPTS.map(function (k) {
            var n = P().filter(function (p) { return p.cat === k; }).length;
            return '<label class="fopt"><input type="checkbox" data-f="cat" value="' + k + '" ' +
              (state.cats.has(k) ? 'checked' : '') + '> ' +
              esc(L(window.CATS[k].label)) + '<span class="c">' + n + '</span></label>';
          }).join('') +
        '</div>' +
        (seasonKeys.length ?
          '<div class="fgroup"><h4>' + esc(T('shop.season')) + '</h4>' +
          seasonKeys.map(function (k) {
            var n = scopeProducts().filter(function (p) { return p.season === k; }).length;
            return '<label class="fopt"><input type="checkbox" data-f="season" value="' + k + '" ' +
              (state.seasons.has(k) ? 'checked' : '') + '> ' +
              esc(L(window.SEASONS[k])) + '<span class="c">' + n + '</span></label>';
          }).join('') +
        '</div>' : '') +
        '<div class="fgroup"><h4>' + esc(T('common.size')) + '</h4>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
            sizesAll.map(function (s) {
              return '<button class="size" data-f="size" data-v="' + esc(s) + '" aria-pressed="false" ' +
                'style="min-width:42px;padding:.5rem .6rem;font-size:.68rem">' + esc(s) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="fgroup"><h4>' + esc(T('common.color')) + '</h4>' +
          '<div class="swatches">' +
            colorsAll.map(function (c) {
              return '<button class="swatch" data-f="color" data-v="' + esc(c) + '" title="' + esc(c) + '" ' +
                'aria-label="' + esc(c) + '" aria-pressed="false" style="background:' + colorHex(c) + '"></button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<button class="btn btn-sm btn-block" id="freset">' + esc(T('shop.reset')) + '</button>';
    }

    function filtered() {
      var list = P().filter(function (p) {
        if (!matchesCat(p)) return false;
        if (state.seasons.size && (!p.season || !state.seasons.has(p.season))) return false;
        if (state.sizes.size && !p.sizes.some(function (s) { return state.sizes.has(s); })) return false;
        if (state.colors.size && !p.colors.some(function (c) { return state.colors.has(c); })) return false;
        if (state.tag && p.badge !== state.tag && !(state.tag === 'sale' && p.old)) return false;
        if (state.q) {
          var cl = window.CATS[p.cat] ? L(window.CATS[p.cat].label) : '';
          if ((p.name + ' ' + p.sub + ' ' + SUB(p) + ' ' + p.desc + ' ' + PDESC(p) + ' ' + cl).toLowerCase().indexOf(state.q.toLowerCase()) < 0) return false;
        }
        return true;
      });
      var sorters = {
        rating: function (a, b) { return b.rating - a.rating; },
        'new': function (a, b) { return (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0); }
      };
      if (sorters[state.sort]) list.sort(sorters[state.sort]);
      return list;
    }

    function tagName(t) {
      var map = { new: 'tagNew', best: 'tagBest', trending: 'tagTrending', exclusive: 'tagExclusive', sale: 'tagSale' };
      return T('shop.' + (map[t] || 'tagNew'));
    }

    function chips() {
      var cw = $('#chips'); if (!cw) return;
      var items = [];
      state.cats.forEach(function (c) { items.push(['cat', c, L(window.CATS[c].label)]); });
      state.seasons.forEach(function (s) { items.push(['season', s, T('shop.season') + ' · ' + L(window.SEASONS[s])]); });
      state.sizes.forEach(function (s) { items.push(['size', s, T('common.size') + ' ' + s]); });
      state.colors.forEach(function (c) { items.push(['color', c, c]); });
      if (state.tag) items.push(['tag', state.tag, T('shop.tagPrefix', { t: tagName(state.tag) })]);
      cw.innerHTML = items.map(function (it) {
        return '<span class="chip">' + esc(it[2]) + '<button data-chip="' + it[0] + '" data-v="' + esc(it[1]) + '" aria-label="' + esc(T('common.remove')) + '">✕</button></span>';
      }).join('');
    }

    function render() {
      var list = filtered();
      var cnt = $('#shop-count');
      if (cnt) cnt.textContent = T('shop.count', { n: list.length });
      if (!list.length) {
        grid.innerHTML = '<div class="empty" style="grid-column:1/-1">' +
          '<p>' + esc(T('shop.empty')) + '</p>' +
          '<button class="btn btn-sm" id="empty-reset">' + esc(T('shop.clear')) + '</button></div>';
        chips();
        return;
      }
      window.renderGrid(grid, list);
      chips();
    }

    document.addEventListener('change', function (e) {
      var f = e.target.dataset.f;
      if (!f) return;
      if (f === 'cat') {
        if (e.target.checked) state.cats.add(e.target.value); else state.cats.delete(e.target.value);
        render(); renderSeasonBar();
      }
      if (f === 'season') {
        if (e.target.checked) state.seasons.add(e.target.value); else state.seasons.delete(e.target.value);
        render(); renderSeasonBar();
      }
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]');
      if (b && b.tagName === 'BUTTON') {
        var k = b.dataset.f, v = b.dataset.v;
        var set = k === 'size' ? state.sizes : state.colors;
        var on = !set.has(v);
        if (on) set.add(v); else set.delete(v);
        b.setAttribute('aria-pressed', on);
        render();
      }
      var chip = e.target.closest('[data-chip]');
      if (chip) {
        var f = chip.dataset.chip, val = chip.dataset.v;
        if (f === 'cat') state.cats.delete(val);
        if (f === 'season') state.seasons.delete(val);
        if (f === 'size') state.sizes.delete(val);
        if (f === 'color') state.colors.delete(val);
        if (f === 'tag') state.tag = '';
        $$('[data-f]').forEach(function (el) {
          if (el.dataset.f === f && (el.value === val || el.dataset.v === val)) el.checked = false;
          if (el.dataset.v === val) el.setAttribute('aria-pressed', 'false');
        });
        render(); renderSeasonBar();
      }
      if (e.target.id === 'freset' || e.target.id === 'empty-reset') {
        state.cats.clear(); state.seasons.clear(); state.sizes.clear(); state.colors.clear();
        state.tag = ''; state.q = '';
        $$('[data-f]').forEach(function (el) {
          if (el.tagName === 'INPUT') el.checked = false; else el.setAttribute('aria-pressed', 'false');
        });
        render(); renderSeasonBar();
      }
      if (e.target.closest('#filter-toggle')) { var ff = $('#filters'); if (ff) ff.classList.toggle('open'); }
    });
    var sortSel = $('#sort');
    if (sortSel) sortSel.addEventListener('change', function (e) { state.sort = e.target.value; render(); });

    var title = $('#shop-title'), sub = $('#shop-sub'), crumb = $('#shop-crumb');
    if (state.tag) {
      if (title) title.textContent = tagName(state.tag);
      if (sub) sub.textContent = T('shop.tagSub');
      if (crumb) crumb.textContent = tagName(state.tag);
    } else if (state.cats.size === 1) {
      var k2 = Array.from(state.cats)[0];
      var names = { homme: 'titleHomme', femme: 'titleFemme', shoes: 'titleShoes', accessories: 'titleAcc' };
      var subs = { homme: 'subHomme', femme: 'subFemme', shoes: 'subShoes', accessories: 'subAcc' };
      if (title) title.textContent = T('shop.' + names[k2]);
      if (sub) sub.textContent = T('shop.' + subs[k2]);
      if (crumb) crumb.textContent = T('shop.' + names[k2]);
      document.body.dataset.nav = k2;
    }
    if (state.q) {
      if (title) title.textContent = T('shop.searchTitle');
      if (sub) sub.textContent = T('shop.searchSub', { q: state.q });
    }

    function renderSeasonBar() {
      var bar = $('#season-bar');
      if (!bar) return;
      var k = state.cats.size === 1 ? Array.from(state.cats)[0] : '';
      if (k !== 'homme' && k !== 'femme') { bar.innerHTML = ''; bar.hidden = true; return; }
      bar.hidden = false;
      bar.innerHTML =
        '<a class="season-chip' + (!state.seasons.size ? ' on' : '') + '" href="shop.html?cat=' + k + '">' +
          esc(T('shop.allSeasons')) + '</a>' +
        seasonKeys.map(function (s) {
          return '<a class="season-chip' + (state.seasons.has(s) ? ' on' : '') + '" href="shop.html?cat=' + k + '&season=' + s + '">' +
            esc(L(window.SEASONS[s])) + '</a>';
        }).join('');
    }

    renderSeasonBar();
    render();
  }

  /* =========================================================
     PRODUCT
     ========================================================= */
  function initProduct() {
    var root = $('#pd-root');
    if (!root) return;
    var p = window.byId(window.MS_PRODUCT_ID || qp('id')) || P()[0];

    /* métadonnées de partage (la version statique /p/<id>.html reste la source pour WhatsApp) */
    function setMeta(key, value, byName) {
      var sel = byName ? 'meta[name="' + key + '"]' : 'meta[property="' + key + '"]';
      var el = document.querySelector(sel);
      if (!el) {
        el = document.createElement('meta');
        if (byName) el.setAttribute('name', key); else el.setAttribute('property', key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    }
    function setCanonical(href) {
      var el = document.querySelector('link[rel="canonical"]');
      if (!el) { el = document.createElement('link'); el.rel = 'canonical'; document.head.appendChild(el); }
      el.href = href;
    }
    function siteRoot() {
      var u = location.origin + location.pathname;
      if (/\/p\/[^/]+\.html$/.test(u)) return u.replace(/\/p\/[^/]+\.html$/, '/');
      if (/\/product\.html$/.test(u)) return u.replace(/\/product\.html$/, '/');
      return u.replace(/[^/]*$/, '');
    }
    var lname = (p[I18N.lang] && p[I18N.lang].name) || p.name;
    var ldesc = (p[I18N.lang] && p[I18N.lang].desc) || p.desc;
    var priceTxt = window.money(p.price);
    var shareTitle = lname + ' — ' + priceTxt + ' | MEDSHOP';
    var shareDesc = ldesc + ' ' + priceTxt + ' · ' + T('common.freeShipNote');
    var shareImg = siteRoot() + p.img.replace(/^\.\//, '');
    var shareURL = siteRoot() + 'p/' + p.id + '.html';

    document.title = shareTitle;
    setMeta('description', shareDesc, true);
    setMeta('og:type', 'product');
    setMeta('og:site_name', 'MEDSHOP');
    setMeta('og:title', shareTitle);
    setMeta('og:description', shareDesc);
    setMeta('og:url', shareURL);
    setMeta('og:image', shareImg);
    setMeta('og:image:alt', lname);
    setMeta('product:price:amount', String(p.price));
    setMeta('product:price:currency', 'MAD');
    setMeta('twitter:card', 'summary_large_image', true);
    setMeta('twitter:title', shareTitle, true);
    setMeta('twitter:description', shareDesc, true);
    setMeta('twitter:image', shareImg, true);
    setCanonical(shareURL);

    function colorHex(c) {
      var map = {
        Noir: '#0a0a0a', Navy: '#071B3A', Silver: '#C0C0C0', Ivory: '#efe9dd',
        Graphite: '#3a3f45', Blush: '#d8b6b0', Rosewood: '#7a3b45', Gold: '#b99a5b',
        Slate: '#5a6570', Solar: '#d8a83a', Pastel: '#c9c4d8', Bordeaux: '#4a1c24',
        Red: '#8c2b2b', Cognac: '#8a5a34', Olive: '#4c5a3c', Sand: '#d9c8a8',
        Cream: '#e8e1cf', Blue: '#7fb6d8', White: '#f2f2f2', Sky: '#bcd6e6'
      };
      return map[c] || '#333';
    }

    function detailKey(p) {
      if (p.cat === 'accessories') return 'detailsAcc';
      if (p.cat === 'shoes') return 'detailsSport';
      return 'detailsBody';
    }

    root.innerHTML =
      '<div class="crumbs"><a href="index.html">' + esc(T('pd.home')) + '</a><i>/</i>' +
        '<a href="shop.html?cat=' + p.cat + '">' + esc(L(window.CATS[p.cat].title)) + '</a><i>/</i>' +
        '<span>' + esc(p.name) + '</span></div>' +
      '<div class="pd">' +
        '<div class="pd-media rv">' +
          '<img src="' + p.img + '" alt="' + esc(p.name) + '" id="pd-img">' +
          ((p.gal && p.gal.length > 1)
            ? '<div class="pd-thumbs" id="pd-thumbs">' +
                p.gal.map(function (g, i) {
                  return '<button type="button" class="pd-thumb' + (i === 0 ? ' on' : '') + '" data-src="' + g + '" aria-label="' + esc(p.name) + ' — ' + (i + 1) + '">' +
                    '<img src="' + g + '" alt="" loading="lazy"></button>';
                }).join('') +
              '</div>'
            : '') +
        '</div>' +
        '<div class="pd-info rv">' +
          '<span class="kicker">' + esc(SUB(p)) + (SEASON(p) ? ' · ' + esc(SEASON(p)) : '') + (p.badge ? ' · ' + esc(window.badgeHTML(p.badge).replace(/<[^>]+>/g, '')) : '') + '</span>' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<div class="card-rate">' + window.starsHTML(p.rating) +
            '<span>' + esc(T('common.rating', { r: p.rating.toFixed(1), n: p.reviews })) + '</span></div>' +
          '<div class="pd-price">' +
            '<span class="price" style="color:#fff">' + window.money(p.price) + '</span>' +
            (p.old ? '<span class="price old">' + window.money(p.old) + '</span>' +
              '<span class="badge sale">' + esc(T('pd.save', { n: Math.round((1 - p.price / p.old) * 100) })) + '</span>' : '') +
          '</div>' +
          '<p class="pd-desc">' + esc(PDESC(p)) + '</p>' +
          (window.hasChoices(p)
            ? '<div>' +
                '<div class="opt-label"><span>' + esc(window.variantLabel(p)) + '</span>' +
                  ((p.cat !== 'accessories')
                    ? '<a href="legal.html?doc=returns" class="muted" style="font-size:.6rem;letter-spacing:.14em">' + esc(T('common.sizeGuide')) + '</a>'
                    : '') + '</div>' +
                '<div class="sizes" id="pd-sizes">' +
                  p.sizes.map(function (s, i) {
                    return '<button class="size" data-size="' + esc(s) + '" aria-pressed="' + (i === 0) + '">' + esc(s) + '</button>';
                  }).join('') +
                '</div>' +
              '</div>'
            : '') +
          '<div>' +
            '<div class="opt-label"><span>' + esc(T('common.color')) + ' · <span id="pd-color">' + esc(p.colors[0]) + '</span></span></div>' +
            '<div class="colorset" id="pd-colors">' +
              p.colors.map(function (c, i) {
                return '<button class="swatch" data-color="' + esc(c) + '" title="' + esc(c) + '" aria-label="' + esc(c) + '" ' +
                  'aria-pressed="' + (i === 0) + '" style="background:' + colorHex(c) + '"></button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="pd-actions">' +
            '<span class="qty">' +
              '<button id="q-dn" aria-label="−">−</button><span id="q-val">1</span><button id="q-up" aria-label="+">+</button>' +
            '</span>' +
            '<button class="btn btn-solid" id="pd-add">' + esc(T('common.addToCart')) + ' · ' + window.money(p.price) + '</button>' +
            '<button class="btn-icon" id="pd-wish" data-wish="' + p.id + '" aria-label="' + esc(T('nav.wish')) + '" aria-pressed="false" ' +
              'style="height:52px;width:52px">' + window.ICON.heart + '</button>' +
          '</div>' +
          '<a class="btn pd-wa" id="pd-wa" href="#" target="_blank" rel="noopener">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-1.8 0-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.1c.2-.2.4-.2.6-.1l2 1c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"/></svg>' +
            esc(T('wa.cta')) + '</a>' +
          '<p class="muted" style="font-size:.72rem;margin:.2rem 0 0">' + esc(T('common.freeShipNote')) + '</p>' +
          '<div class="pd-meta">' +
            '<details class="acc-item" open><summary>' + esc(T('pd.details')) + '</summary><p>' + esc(T('pd.' + detailKey(p))) + '</p></details>' +
            '<details class="acc-item"><summary>' + esc(T('pd.shipping')) + '</summary><p>' + esc(T('pd.shippingBody')) + '</p></details>' +
            '<details class="acc-item"><summary>' + esc(T('pd.returns')) + '</summary><p>' + esc(T('pd.returnsBody')) + '</p></details>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* barre d'achat collante sur mobile */
    var sticky = document.createElement('div');
    sticky.className = 'pd-sticky';
    sticky.innerHTML =
      '<div class="p"><b>' + window.money(p.price) + '</b><small>' + esc(lname) + '</small></div>' +
      '<a class="pd-sticky-wa" id="pd-sticky-wa" href="#" target="_blank" rel="noopener" aria-label="WhatsApp">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-1.8 0-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.1c.2-.2.4-.2.6-.1l2 1c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"/></svg>' +
      '</a>' +
      '<button type="button" class="btn btn-solid" id="pd-sticky-add">' + esc(T('common.addToCart')) + '</button>';
    document.body.appendChild(sticky);
    var stickyBtn = document.getElementById('pd-sticky-add');
    if (stickyBtn) {
      stickyBtn.addEventListener('click', function () {
        var add = document.getElementById('pd-add');
        if (add) add.click();
      });
    }

    function waOrderURL() {
      var s = $('#pd-sizes .size[aria-pressed="true"]');
      var c = $('#pd-colors .swatch[aria-pressed="true"]');
      var variant = '';
      if (s && s.dataset.size) variant += ' · ' + T('common.size') + ' ' + s.dataset.size;
      if (c && c.dataset.color) variant += ' · ' + T('common.color') + ' ' + c.dataset.color;
      return window.waLink(T('wa.order', {
        name: lname, price: window.money(p.price), variant: variant, url: shareURL
      }));
    }
    function updateWa() {
      var href = waOrderURL();
      var a = $('#pd-wa'); if (a) a.href = href;
      var b = $('#pd-sticky-wa'); if (b) b.href = href;
    }
    updateWa();

    var qty = 1;
    $('#q-up').onclick = function () { qty++; $('#q-val').textContent = qty; };
    $('#q-dn').onclick = function () { if (qty > 1) qty--; $('#q-val').textContent = qty; };
    $$('#pd-sizes .size').forEach(function (b) {
      b.onclick = function () {
        $$('#pd-sizes .size').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        updateWa();
      };
    });
    $$('#pd-colors .swatch').forEach(function (b) {
      b.onclick = function () {
        $$('#pd-colors .swatch').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        $('#pd-color').textContent = b.dataset.color;
        updateWa();
      };
    });
    $('#pd-add').onclick = function () {
      var s = $('#pd-sizes .size[aria-pressed="true"]');
      var c = $('#pd-colors .swatch[aria-pressed="true"]');
      window.addToCart(p.id, s && s.dataset.size, c && c.dataset.color, qty);
    };
    /* #pd-wish is handled by the delegated [data-wish] listener in core.js */

    var thumbs = $('#pd-thumbs');
    if (thumbs) {
      $$('#pd-thumbs .pd-thumb').forEach(function (b) {
        b.onclick = function () {
          $$('#pd-thumbs .pd-thumb').forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          var main = $('#pd-img');
          if (main) {
            main.src = b.dataset.src;
            main.classList.toggle('promo', b.dataset.src.indexOf('assets/img/price/') !== -1);
          }
        };
      });
    }

    var rel = $('#pd-related');
    if (rel) {
      window.renderGrid(rel, P().filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 4));
    }
    var rvRoot = $('#pd-reviews');
    if (rvRoot) renderProductReviews(p, rvRoot);
    window.observeReveal(document);
  }

  function renderProductReviews(p, root) {
    function draw() {
      var mine = window.REVIEWS.forProduct(p.id);
      root.innerHTML =
        '<div class="sec-head"><div class="t">' +
          '<span class="kicker">' + esc(T('reviews.listKicker')) + '</span>' +
          '<h2 class="display">' + esc(T('reviews.productTitle')) + '</h2>' +
        '</div><span class="muted" style="font-size:.7rem;letter-spacing:.18em;text-transform:uppercase">' +
          (mine.length ? esc(T('reviews.count', { n: mine.length })) : '') + '</span></div>' +
        (mine.length
          ? '<div class="testi-grid">' + mine.map(reviewCard).join('') + '</div>'
          : '<p class="muted" style="margin-bottom:1.6rem">' + esc(T('reviews.first')) + '</p>') +
        reviewFormHTML('pd-rv', p.id, false);
      bindReviewForm('pd-rv', function () { draw(); });
      window.observeReveal(root);
    }
    draw();
  }

  /* =========================================================
     CART
     ========================================================= */
  function initCart() {
    var root = $('#cart-root');
    if (!root) return;

    function render() {
      var S_ = S();
      if (!S_.cart.length) {
        root.innerHTML = '<div class="empty" style="padding:2rem 0 4rem">' +
          '<h2 class="display" style="font-size:2rem">' + esc(T('cart.emptyTitle')) + '</h2>' +
          '<p class="muted">' + esc(T('cart.emptyText')) + '</p>' +
          '<a class="btn btn-solid" href="shop.html">' + esc(T('cart.discover')) + '</a></div>';
        return;
      }
      var total = 0, oldTotal = 0;
      S_.cart.forEach(function (l) {
        var p = window.byId(l.id); if (!p) return;
        total += p.price * l.qty;
        oldTotal += (p.old || p.price) * l.qty;
      });
      var ship = 0;
      root.innerHTML =
        '<div class="cart-layout">' +
          '<div>' +
            S_.cart.map(function (l, i) {
              var p = window.byId(l.id); if (!p) return '';
              return '<div class="line" style="grid-template-columns:110px 1fr;border-bottom:1px solid var(--line);padding:22px 0">' +
                '<a href="' + window.productURL(p.id) + '"><img src="' + p.img + '" alt="' + esc(p.name) + '" style="width:110px;height:140px"></a>' +
                '<div>' +
                  '<div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap">' +
                    '<div>' +
                      '<a class="n" href="' + window.productURL(p.id) + '" style="font-size:1rem">' + esc(p.name) + '</a>' +
                      '<div class="v">' + esc(l.size) + ' · ' + esc(l.color) + '</div>' +
                    '</div>' +
                    '<div style="text-align:right">' +
                      '<div class="price">' + window.money(p.price * l.qty) + '</div>' +
                      (p.old ? '<div class="price old" style="font-size:.72rem">' + window.money(p.old * l.qty) + '</div>' : '') +
                    '</div>' +
                  '</div>' +
                  '<div class="row" style="display:flex;justify-content:space-between;align-items:center;margin-top:1rem">' +
                    '<span class="qty"><button data-q="' + i + '" data-d="-1" aria-label="−">−</button>' +
                      '<span>' + l.qty + '</span><button data-q="' + i + '" data-d="1" aria-label="+">+</button></span>' +
                    '<button class="rm" data-rm="' + i + '">' + esc(T('common.remove')) + '</button>' +
                  '</div>' +
                '</div>' +
              '</div>';
            }).join('') +
            '<div style="margin-top:1.6rem;display:flex;gap:1rem;flex-wrap:wrap">' +
              '<a class="btn btn-sm" href="shop.html">' + esc(T('cart.continue')) + '</a>' +
            '</div>' +
          '</div>' +
          '<aside class="panel">' +
            '<h3>' + esc(T('cart.summary')) + '</h3>' +
            '<div class="sum">' +
              '<div class="sum-row"><span>' + esc(T('common.subtotal')) + '</span><span>' + window.money(total) + '</span></div>' +
              (oldTotal > total
                ? '<div class="sum-row"><span>' + esc(T('cart.saved')) + '</span><span style="color:var(--silver)">−' + window.money(oldTotal - total) + '</span></div>'
                : '') +
              '<div class="sum-row"><span>' + esc(T('common.shipping')) + '</span><span>' + (ship ? window.money(ship) : esc(T('common.free'))) + '</span></div>' +
              '<div class="sum-row"><span>' + esc(T('cart.tva')) + '</span><span>—</span></div>' +
              '<div class="sum-row total"><span>' + esc(T('common.total')) + '</span><span>' + window.money(total + ship) + '</span></div>' +
            '</div>' +
            '<div class="field" style="margin-top:1.2rem">' +
              '<label>' + esc(T('cart.promo')) + '</label>' +
              '<div style="display:flex;gap:.5rem">' +
                '<input id="promo" placeholder="MED10" style="flex:1">' +
                '<button class="btn btn-sm" id="promo-btn">' + esc(T('cart.promoBtn')) + '</button>' +
              '</div>' +
            '</div>' +
            '<a class="btn btn-solid btn-block" href="checkout.html" style="margin-top:.6rem">' + esc(T('cart.order')) + '</a>' +
            '<p class="muted" style="font-size:.68rem;margin:1rem 0 0;text-align:center">' + esc(T('cart.secure')) + '</p>' +
          '</aside>' +
        '</div>';
    }

    render();
    window.AFTER_CART = render;
    document.addEventListener('click', function (e) {
      if (e.target.id === 'promo-btn') {
        var el = $('#promo');
        var v = (el ? el.value : '').trim().toUpperCase();
        if (v === 'MED10') window.toast(T('toast.promoOk'));
        else window.toast(T('toast.promoBad'));
      }
    });
  }

  /* =========================================================
     WISHLIST
     ========================================================= */
  function initWishlist() {
    var grid = $('#wish-grid');
    if (!grid) return;
    function render() {
      var list = S().wish.map(function (id) { return window.byId(id); }).filter(Boolean);
      var empty = $('#wish-empty');
      if (empty) empty.style.display = list.length ? 'none' : 'grid';
      window.renderGrid(grid, list);
    }
    render();
    window.AFTER_WISH = render;
  }

  /* =========================================================
     CHECKOUT
     ========================================================= */
  function initCheckout() {
    var form = $('#checkout');
    if (!form) return;
    var S_ = S();
    var root = $('#checkout-root');
    if (!S_.cart.length) {
      root.innerHTML = '<div class="empty">' +
        '<h2 class="display" style="font-size:2rem">' + esc(T('co.emptyTitle')) + '</h2>' +
        '<p class="muted">' + esc(T('co.emptyText')) + '</p>' +
        '<a class="btn btn-solid" href="shop.html">' + esc(T('co.shop')) + '</a></div>';
      return;
    }

    var total = 0;
    S_.cart.forEach(function (l) { var p = window.byId(l.id); if (p) total += p.price * l.qty; });
    var ship = 0;
    var grand = total + ship;

    $('#co-total').textContent = window.money(grand);
    $('#co-lines').innerHTML = S_.cart.map(function (l) {
      var p = window.byId(l.id);
      return '<div class="sum-row" style="align-items:center">' +
        '<span style="display:flex;gap:.7rem;align-items:center">' +
          '<img src="' + p.img + '" alt="" style="width:38px;height:48px;object-fit:cover;filter:grayscale(.5)">' +
          '<span>' + esc(p.name) + ' <span class="muted" style="font-size:.7rem">×' + l.qty + '</span></span>' +
        '</span>' +
        '<span>' + window.money(p.price * l.qty) + '</span></div>';
    }).join('');

    /* countries */
    var countrySel = $('select[name="country"]');
    if (countrySel) {
      var countries = T('co.countries');
      if (countries && countries.length) {
        countrySel.innerHTML = countries.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
      }
    }

    /* city picker (all cities, bilingual) */
    var citySlot = $('[data-city-slot]');
    if (citySlot) {
      citySlot.innerHTML = window.cityPickerHTML('city', S_.user && S_.user.city);
      window.initCityPickers(citySlot);
    }

    /* live summary */
    var subEl = $('#co-sub'), shipEl = $('#co-ship');
    if (subEl) subEl.textContent = window.money(total);
    if (shipEl) shipEl.textContent = ship ? window.money(ship) : T('common.free');

    /* prefill from the signed-in account */
    if (S_.user) {
      ['first', 'last', 'address', 'city'].forEach(function (k) {
        var el = form.querySelector('[name="' + k + '"]');
        if (el && S_.user[k]) el.value = S_.user[k];
      });
    }

    var step = 1;
    var submitting = false;
    var actions = document.getElementById('co-actions');
    var go = function (n) {
      step = n;
      $$('.step').forEach(function (el) {
        var i = +el.dataset.step;
        el.classList.toggle('on', i === step);
        el.classList.toggle('done', i < step);
      });
      $$('[data-pane]').forEach(function (el) { el.hidden = +el.dataset.pane !== step; });
      window.scrollTo({ top: 180, behavior: 'smooth' });
    };
    $$('.step').forEach(function (el) { el.onclick = function () { go(+el.dataset.step); }; });

    function validatePane(n) {
      var pane = $('[data-pane="' + n + '"]');
      var ok = true;
      $$('input[required]', pane).forEach(function (inp) {
        if (!inp.value.trim()) { inp.style.borderColor = '#c98b8b'; ok = false; }
        else inp.style.borderColor = '';
      });
      if (!ok) window.toast(T('toast.required'));
      return ok;
    }

    $$('[data-next]').forEach(function (b) {
      b.onclick = function () { if (validatePane(step)) go(step + 1); };
    });
    $$('[data-prev]').forEach(function (b) { b.onclick = function () { go(step - 1); }; });

    $$('.payopt').forEach(function (o) {
      o.onclick = function () {
        $$('.payopt').forEach(function (x) { x.classList.remove('on'); });
        o.classList.add('on');
        var r = o.querySelector('input'); if (r) r.checked = true;
      };
    });

    function orderSuccess(order) {
      S_.orders.unshift(order);
      S_.cart = [];
      S_.save();
      if (window.STATS) window.STATS.hit('orders');
      if (window.MS) window.MS.renderDrawer();
      $$('.count').forEach(function (c) { c.textContent = 0; c.hidden = true; });
      root.innerHTML =
        '<div class="ok-box">' +
          '<span class="kicker">' + esc(T('co.okKicker')) + '</span>' +
          '<h2 class="display" style="font-size:clamp(2rem,4vw,3.2rem)">' +
            esc(T('co.okTitle', { name: String(order.name).split(' ')[0] })) + '</h2>' +
          '<p class="muted" style="max-width:48ch">' + esc(T('co.okText', { phone: order.phone })) + '</p>' +
          '<div class="ok-num">' + order.no + '</div>' +
          '<div style="display:flex;gap:.7rem;flex-wrap:wrap;justify-content:center;margin-top:.6rem">' +
            '<a class="btn btn-solid" href="track.html?no=' + order.no + '">' + esc(T('co.track')) + '</a>' +
            '<a class="btn" href="shop.html">' + esc(T('co.continue')) + '</a>' +
          '</div>' +
        '</div>';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* Never submit while the customer is still typing (iPhone "Go" / Enter).
       The order is only sent by an explicit tap on the confirm button. */
    form.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || !e.target || e.target.tagName === 'TEXTAREA') return;
      if (e.target.tagName === 'BUTTON' && e.target.type === 'submit') return;
      e.preventDefault();
      var fields = Array.prototype.slice.call(form.querySelectorAll('input:not([type="hidden"]):not([disabled])'));
      var i = fields.indexOf(e.target);
      if (i > -1 && i < fields.length - 1) fields[i + 1].focus();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      if (!validatePane(1)) { go(1); return; }
      var data = new FormData(form);
      var digits = String(data.get('phone') || '').replace(/\D/g, '');
      if (digits.length < 9) {
        window.toast(T('toast.required'));
        var phoneEl = form.querySelector('[name="phone"]');
        if (phoneEl) { phoneEl.style.borderColor = '#c98b8b'; phoneEl.focus(); }
        return;
      }
      var cityValue = String(data.get('city') || '').trim();
      if (!cityValue) {
        window.toast(T('toast.required'));
        var cityBtn = form.querySelector('.citysel-btn');
        if (cityBtn) { cityBtn.style.borderColor = '#c98b8b'; cityBtn.focus(); cityBtn.click(); }
        return;
      }
      submitting = true;
      if (actions) actions.classList.add('co-sending');
      var no = 'MS-' + Date.now().toString().slice(-6);
      var order = {
        no: no, date: new Date().toISOString(),
        items: S_.cart.map(function (l) {
          var p = window.byId(l.id);
          return { id: l.id, size: l.size, color: l.color, qty: l.qty, name: p.name, img: p.img, price: p.price };
        }),
        total: grand, status: 'new',
        name: (String(data.get('first') || '').trim() + ' ' + String(data.get('last') || '').trim()).trim(),
        phone: data.get('phone'),
        address: data.get('address'), city: data.get('city'),
        notes: String(data.get('notes') || '').trim(),
        pay: '',
        vid: (function () { try { return JSON.parse(localStorage.getItem('ms_vid')) || ''; } catch (err) { return ''; } })()
      };

      var btn = form.querySelector('button[type="submit"]');
      var errEl = document.getElementById('co-error');
      if (errEl) errEl.hidden = true;
      if (btn) { btn.disabled = true; btn.textContent = T('co.sending'); }

      /* Notification immédiate, indépendante de la base. */
      if (window.NOTIFY) window.NOTIFY.order(order);
      if (window.TRACK) window.TRACK.event('checkout_submit', { no: no });

      function saveOrder(left) {
        var p = window.DB ? window.DB.addOrder(order) : Promise.reject(new Error('NO_DB'));
        return p.catch(function (err) {
          if (left <= 1) throw err;
          return new Promise(function (res) { setTimeout(res, 1400); }).then(function () {
            return saveOrder(left - 1);
          });
        });
      }

      saveOrder(3).then(function () {
        if (window.TRACK) window.TRACK.event('order_saved', { no: no });
        orderSuccess(order);
      }).catch(function () {
        if (window.TRACK) window.TRACK.event('order_failed', { no: no });
        submitting = false;
        if (actions) actions.classList.remove('co-sending');
        var msg = T('co.saveFail');
        if (errEl) { errEl.textContent = msg; errEl.hidden = false; }
        else window.toast(msg);
        if (btn) { btn.disabled = false; btn.textContent = T('co.retry'); }
      });
    });
  }

  /* =========================================================
     ACCOUNT
     ========================================================= */
  function initAccount() {
    var root = $('#acc-root');
    if (!root) return;
    var S_ = S();
    var tab = qp('tab') || (S_.user ? 'orders' : 'login');

    function render() {
      if (tab === 'login' && S_.user) tab = 'orders';
      $$('.tab').forEach(function (t) { t.classList.toggle('on', t.dataset.tab === tab); });

      if (tab === 'login') {
        root.innerHTML =
          '<div style="max-width:440px">' +
            '<h2 class="display" style="font-size:2rem;margin-bottom:.4rem">' + esc(T('acc.loginTitle')) + '</h2>' +
            '<p class="muted" style="font-size:.84rem;margin-bottom:1.6rem">' + esc(T('acc.loginSub')) + '</p>' +
            '<form id="login-form">' +
              '<div class="field"><label for="acc-login-email">' + esc(T('acc.email')) + '</label>' +
                '<input id="acc-login-email" type="email" name="email" required placeholder="you@example.com" autocomplete="email"></div>' +
              '<div class="field"><label for="acc-login-pass">' + esc(T('acc.pass')) + '</label>' +
                '<input id="acc-login-pass" type="password" name="pass" required placeholder="••••••••" autocomplete="current-password"></div>' +
              '<button class="btn btn-solid btn-block">' + esc(T('acc.signIn')) + '</button>' +
            '</form>' +
            '<p class="muted" style="font-size:.76rem;margin-top:1.2rem">' + esc(T('acc.noAccount')) +
              ' <a href="#" data-tab="register" style="color:var(--silver);border-bottom:1px solid var(--line)">' +
              esc(T('acc.create')) + '</a></p>' +
          '</div>';
      }

      if (tab === 'register') {
        root.innerHTML =
          '<div style="max-width:440px">' +
            '<h2 class="display" style="font-size:2rem;margin-bottom:.4rem">' + esc(T('acc.regTitle')) + '</h2>' +
            '<p class="muted" style="font-size:.84rem;margin-bottom:1.6rem">' + esc(T('acc.regSub')) + '</p>' +
            '<form id="reg-form">' +
              '<div class="field two"><div><label for="acc-first">' + esc(T('acc.first')) + '</label><input id="acc-first" required name="first" autocomplete="given-name"></div>' +
                '<div><label for="acc-last">' + esc(T('acc.last')) + '</label><input id="acc-last" required name="last" autocomplete="family-name"></div></div>' +
              '<div class="field"><label for="acc-email">' + esc(T('acc.email')) + '</label>' +
                '<input id="acc-email" type="email" required name="email" placeholder="you@example.com" autocomplete="email"></div>' +
              '<div class="field"><label for="acc-pass">' + esc(T('acc.pass')) + '</label>' +
                '<input id="acc-pass" type="password" required name="pass" minlength="6" autocomplete="new-password"></div>' +
              '<div class="field"><label>' + esc(T('acc.city')) + '</label>' +
                window.cityPickerHTML('city') + '</div>' +
              '<div class="field"><label for="acc-address">' + esc(T('acc.address')) + '</label>' +
                '<input id="acc-address" required name="address" autocomplete="street-address" placeholder="' + esc(T('acc.addressPh')) + '"></div>' +
              '<button class="btn btn-solid btn-block">' + esc(T('acc.createBtn')) + '</button>' +
            '</form>' +
            '<p class="muted" style="font-size:.76rem;margin-top:1.2rem">' + esc(T('acc.haveAccount')) +
              ' <a href="#" data-tab="login" style="color:var(--silver);border-bottom:1px solid var(--line)">' +
              esc(T('acc.signInLink')) + '</a></p>' +
          '</div>';
      }

      if (tab === 'orders') {
        var orders = S_.orders;
        root.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap">' +
            '<div>' +
              '<h2 class="display" style="font-size:2rem">' +
                esc(T('acc.hello', { name: (S_.user && S_.user.first) || T('acc.title') })) + '</h2>' +
              '<p class="muted" style="font-size:.8rem">' + (S_.user ? esc(S_.user.email) : '') + '</p>' +
            '</div>' +
            '<button class="btn btn-sm" id="logout">' + esc(T('acc.logout')) + '</button>' +
          '</div>' +
          '<h3 class="kicker" style="margin:2rem 0 1rem">' + esc(T('acc.orders')) + '</h3>' +
          (orders.length
            ? orders.map(function (o) {
                return '<div class="order">' +
                  '<div class="order-head"><span>' + esc(T('acc.order')) + ' <b>' + o.no + '</b></span>' +
                    '<span>' + new Date(o.date).toLocaleDateString(I18N.lang === 'ar' ? 'ar-MA' : (I18N.lang === 'en' ? 'en-GB' : 'fr-FR')) + '</span>' +
                    '<span class="status">' + esc(T('tr.' + (o.status || 'preparing'))) + '</span></div>' +
                  '<div class="order-head" style="text-transform:none;letter-spacing:.02em">' +
                    '<span>' + esc(T('acc.items', { n: o.items.length })) + ' · ' + window.money(o.total) + '</span>' +
                    '<a href="track.html?no=' + o.no + '" class="link-u" style="font-size:.62rem">' + esc(T('acc.track')) + '</a></div>' +
                '</div>';
              }).join('')
            : '<p class="muted" style="font-size:.86rem">' + esc(T('acc.none')) +
              ' <a href="shop.html" class="link-u">' + esc(T('acc.discover')) + '</a></p>') +
          '<h3 class="kicker" style="margin:2.4rem 0 1rem">' + esc(T('acc.info')) + '</h3>' +
          '<div class="panel" style="max-width:520px"><div class="sum">' +
            '<div class="sum-row"><span>' + esc(T('acc.nameLbl')) + '</span><span>' +
              esc(S_.user ? (S_.user.first + ' ' + (S_.user.last || '')) : '—') + '</span></div>' +
            '<div class="sum-row"><span>' + esc(T('acc.emailLbl')) + '</span><span>' +
              esc(S_.user ? S_.user.email : '—') + '</span></div>' +
            '<div class="sum-row"><span>' + esc(T('acc.cityLbl')) + '</span><span>' +
              esc((S_.user && S_.user.city) ? window.cityLabel(S_.user.city) : '—') + '</span></div>' +
            '<div class="sum-row"><span>' + esc(T('acc.addressLbl')) + '</span><span>' +
              esc((S_.user && S_.user.address) || '—') + '</span></div>' +
            '<div class="sum-row"><span>' + esc(T('acc.wishLbl')) + '</span><span>' +
              esc(T('acc.pieces', { n: S_.wish.length })) + '</span></div>' +
          '</div></div>';
      }
      window.initCityPickers(root);
    }

    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab]');
      if (t) { e.preventDefault(); tab = t.dataset.tab; render(); }
      if (e.target.id === 'logout') { S_.user = null; S_.save(); tab = 'login'; render(); window.toast(T('toast.logout')); }
    });

    document.addEventListener('submit', function (e) {
      if (e.target.id === 'login-form') {
        e.preventDefault();
        var f = new FormData(e.target);
        var mail = String(f.get('email') || 'client');
        S_.user = { first: mail.split('@')[0], email: mail };
        S_.save(); tab = 'orders'; render(); window.toast(T('toast.welcome'));
      }
      if (e.target.id === 'reg-form') {
        e.preventDefault();
        var g = new FormData(e.target);
        S_.user = { first: g.get('first'), last: g.get('last'), email: g.get('email'), city: g.get('city'), address: g.get('address') };
        S_.save(); tab = 'orders'; render(); window.toast(T('toast.accountCreated'));
      }
    });

    render();
  }

  /* =========================================================
     REVIEWS
     ========================================================= */
  function reviewCard(r) {
    var text = r.text && typeof r.text === 'object' ? L(r.text) : (r.text || '');
    var city = r.city && typeof r.city === 'object' ? L(r.city) : (r.city || '');
    var p = r.product ? window.byId(r.product) : null;
    return '<div class="testi rv">' +
      window.starsHTML(Number(r.rating) || 5) +
      '<q>' + esc(text) + '</q>' +
      '<div class="who"><span class="ava">' + esc(String(r.name || '').slice(0, 2).toUpperCase()) + '</span>' +
        '<span><b>' + esc(r.name || '') + '</b><small>' + esc(city) + (p ? ' · ' + esc(p.name) : '') +
        ' · ' + esc(T('reviews.verified')) + '</small></span></div>' +
    '</div>';
  }

  function reviewFormHTML(prefix, productId, withSelect) {
    var prodField = withSelect
      ? '<div class="field"><label for="' + prefix + '-product">' + esc(T('reviews.product')) + '</label>' +
          '<select id="' + prefix + '-product" name="product"><option value="">' + esc(T('reviews.any')) + '</option>' +
            P().map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>'; }).join('') +
          '</select></div>'
      : '<input type="hidden" name="product" value="' + esc(productId) + '">';
    return '<div class="panel review-panel">' +
      '<h3>' + esc(T('reviews.formTitle')) + '</h3>' +
      '<form class="review-form" id="' + prefix + '-form">' +
        prodField +
        '<div class="field two">' +
          '<div><label for="' + prefix + '-name">' + esc(T('reviews.name')) + '</label><input id="' + prefix + '-name" name="name" required autocomplete="name"></div>' +
          '<div><label for="' + prefix + '-city">' + esc(T('reviews.city')) + '</label><input id="' + prefix + '-city" name="city" autocomplete="address-level2"></div>' +
        '</div>' +
        '<div class="field"><label for="' + prefix + '-rating">' + esc(T('reviews.rating')) + '</label>' +
          '<select id="' + prefix + '-rating" name="rating">' +
            [5, 4, 3, 2, 1].map(function (n) { return '<option value="' + n + '">' + n + ' / 5</option>'; }).join('') +
          '</select></div>' +
        '<div class="field"><label for="' + prefix + '-text">' + esc(T('reviews.text')) + '</label>' +
          '<textarea id="' + prefix + '-text" name="text" rows="4" required></textarea></div>' +
        '<button class="btn btn-solid" type="submit">' + esc(T('reviews.send')) + '</button>' +
        '<p class="muted" style="font-size:.68rem;margin:1rem 0 0">' + esc(T('reviews.hint')) + '</p>' +
      '</form>' +
    '</div>';
  }

  function bindReviewForm(prefix, after) {
    var f = document.getElementById(prefix + '-form');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(f);
      window.REVIEWS.add({
        name: String(d.get('name') || '').trim(),
        city: String(d.get('city') || '').trim(),
        rating: Number(d.get('rating')) || 5,
        product: String(d.get('product') || ''),
        text: String(d.get('text') || '').trim(),
        date: Date.now()
      });
      if (window.STATS) window.STATS.hit('reviews');
      window.toast(T('reviews.thanks'));
      after();    });
  }

  function initReviews() {
    var root = $('#reviews-root');
    if (!root) return;
    function draw() {
      var mine = window.REVIEWS.all();
      var seeded = window.TESTIMONIALS || [];
      var all = mine.concat(seeded);
      root.innerHTML =
        '<div class="sec-head"><div class="t">' +
          '<span class="kicker">' + esc(T('reviews.listKicker')) + '</span>' +
          '<h2 class="display">' + esc(T('reviews.listTitle')) + '</h2>' +
        '</div><span class="muted" style="font-size:.7rem;letter-spacing:.18em;text-transform:uppercase">' +
          esc(T('reviews.count', { n: all.length })) + '</span></div>' +
        (all.length
          ? '<div class="testi-grid">' + all.map(reviewCard).join('') + '</div>'
          : '<p class="muted">' + esc(T('reviews.none')) + '</p>') +
        '<div style="margin-top:2.4rem">' + reviewFormHTML('reviews', '', true) + '</div>';
      bindReviewForm('reviews', function () { draw(); window.observeReveal(root); });
      window.observeReveal(root);
    }
    draw();
  }

  /* =========================================================
     PRODUCT REQUEST
     ========================================================= */
  function initRequest() {
    var f = $('#request-form');
    if (!f) return;
    var sel = f.querySelector('select[name="category"]');
    if (sel) {
      sel.innerHTML = '<option value="">' + esc(T('request.any')) + '</option>' +
        ['homme', 'femme', 'shoes', 'accessories'].map(function (k) {
          return '<option value="' + k + '">' + esc(L(window.CATS[k].title)) + '</option>';
        }).join('');
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(f);
      var req = {
        no: 'RQ-' + Date.now().toString().slice(-6),
        date: new Date().toISOString(),
        name: String(data.get('name') || '').trim(),
        email: String(data.get('email') || '').trim(),
        phone: String(data.get('phone') || '').trim(),
        category: String(data.get('category') || ''),
        product: String(data.get('product') || '').trim(),
        budget: String(data.get('budget') || '').trim(),
        details: String(data.get('details') || '').trim(),
        status: 'new'
      };
      var btn = f.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      if (window.NOTIFY) window.NOTIFY.request(req);

      var saving = window.DB ? window.DB.addRequest(req) : Promise.reject(new Error('NO_DB'));
      saving.then(function () {
        var list = [];
        try { list = JSON.parse(localStorage.getItem('ms_requests') || '[]'); } catch (err) {}
        list.unshift(req);
        try { localStorage.setItem('ms_requests', JSON.stringify(list)); } catch (err) {}
        if (window.STATS) window.STATS.hit('requests');
        window.toast(T('request.thanks'));
        f.reset();
        if (sel) sel.selectedIndex = 0;
      }).catch(function () {
        window.toast(T('request.saveFail'));
      }).then(function () {
        if (btn) btn.disabled = false;
      });
    });
  }

  /* =========================================================
     TRACK
     ========================================================= */
  function initTrack() {
    var root = $('#track-root');
    if (!root) return;
    var steps = ['confirmed', 'preparing', 'shipped', 'delivering', 'delivered'];

    function render(no) {
      var o = S().orders.filter(function (x) { return x.no.toLowerCase() === (no || '').toLowerCase().trim(); })[0];
      if (!o) {
        root.innerHTML =
          '<form id="track-form" style="max-width:440px">' +
            '<div class="field"><label for="track-no">' + esc(T('tr.no')) + '</label>' +
              '<input id="track-no" name="no" placeholder="MS-123456" required value="' + (no ? esc(no) : '') + '"></div>' +
            '<button class="btn btn-solid btn-block">' + esc(T('tr.btn')) + '</button>' +
            '<p class="muted" style="font-size:.72rem;margin-top:1rem">' + esc(T('tr.hint')) + '</p>' +
          '</form>';
        return;
      }
      var idx = Math.max(1, steps.indexOf(o.status));
      root.innerHTML =
        '<div class="panel" style="max-width:680px">' +
          '<div class="order-head"><span>' + esc(T('acc.order')) + ' <b>' + o.no + '</b></span>' +
            '<span class="status">' + esc(T('tr.' + (o.status || 'preparing'))) + '</span></div>' +
          '<p class="muted" style="font-size:.8rem;margin:.6rem 0 0">' +
            esc(T('acc.items', { n: o.items.length })) + ' · ' + window.money(o.total) + ' · ' +
            new Date(o.date).toLocaleDateString(I18N.lang === 'ar' ? 'ar-MA' : (I18N.lang === 'en' ? 'en-GB' : 'fr-FR')) + '</p>' +
          '<div class="track">' +
            steps.map(function (s, i) {
              return '<div class="tstep ' + (i <= idx ? 'done' : '') + '">' +
                '<span class="tdot">' + (i <= idx ? '✓' : '') + '</span>' +
                '<div><b>' + esc(T('tr.s' + (i + 1))) + '</b>' +
                  '<small>' + esc(i <= idx ? T('tr.done') : T('tr.todo')) + '</small></div></div>';
            }).join('') +
          '</div>' +
          '<div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem">' +
            '<a class="btn btn-sm" href="account.html?tab=orders">' + esc(T('tr.myOrders')) + '</a>' +
            '<a class="btn btn-sm" href="contact.html">' + esc(T('tr.contact')) + '</a>' +
          '</div>' +
        '</div>';
    }

    render(qp('no'));
    document.addEventListener('submit', function (e) {
      if (e.target.id === 'track-form') {
        e.preventDefault();
        var no = String(new FormData(e.target).get('no') || '');
        var found = S().orders.some(function (o) { return o.no.toLowerCase() === no.toLowerCase().trim(); });
        if (found) render(no); else window.toast(T('toast.orderNotFound'));
      }
    });
  }

  /* =========================================================
     LEGAL
     ========================================================= */
  function initLegal() {
    var root = $('#legal-root');
    if (!root) return;
    var key = qp('doc') || 'privacy';
    var titleEl = $('#legal-title');
    var title = T('legal.' + key + '.title');
    if (title === 'legal.' + key + '.title') { key = 'privacy'; title = T('legal.privacy.title'); }
    if (titleEl) titleEl.textContent = title;
    document.title = title + ' — MEDSHOP';
    root.innerHTML = T('legal.' + key + '.body');
  }

  /* =========================================================
     CONTACT
     ========================================================= */
  function initContact() {
    var f = $('#contact-form');
    if (!f) return;
    var subj = $('select[name="subject"]');
    if (subj) {
      subj.innerHTML = [1, 2, 3, 4, 5].map(function (i) {
        return '<option>' + esc(T('ct.subj' + i)) + '</option>';
      }).join('');
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(f);
      var name = String(data.get('name') || '').trim();
      var phone = String(data.get('phone') || '').trim();
      var email = String(data.get('email') || '').trim();
      var subject = String(data.get('subject') || '').trim();
      var message = String(data.get('message') || '').trim();
      if (!name || !message || (!phone && !email)) {
        window.toast(T('toast.required'));
        return;
      }
      var msg = {
        no: 'CT-' + Date.now().toString().slice(-6),
        date: new Date().toISOString(),
        kind: 'contact',
        name: name, phone: phone, email: email,
        subject: subject, message: message,
        product: subject, details: message,
        status: 'new'
      };
      var btn = f.querySelector('button.btn');
      if (btn) btn.disabled = true;
      if (window.NOTIFY) window.NOTIFY.contact(msg);
      var saving = window.DB ? window.DB.addRequest(msg) : Promise.reject(new Error('NO_DB'));
      saving.then(function () {
        var list = [];
        try { list = JSON.parse(localStorage.getItem('ms_messages') || '[]'); } catch (err) {}
        list.unshift(msg);
        try { localStorage.setItem('ms_messages', JSON.stringify(list)); } catch (err) {}
        window.toast(T('toast.sent'));
        f.reset();
        if (subj) subj.selectedIndex = 0;
      }).catch(function () {
        window.toast(T('request.saveFail'));
      }).then(function () {
        if (btn) btn.disabled = false;
      });
    });
  }

  /* =========================================================
     ABOUT
     ========================================================= */
  function initAbout() {
    var wrap = $('#about-cats');
    if (!wrap) return;
    wrap.innerHTML = window.DEPTS.map(function (k) {
      var c = window.CATS[k];
      var href = k === 'sale' ? 'shop.html?tag=sale' : 'shop.html?cat=' + k;
      return '<a class="cat rv" href="' + href + '">' +
        '<img src="' + c.img + '" alt="' + esc(T('cats.' + k + '.title')) + '" loading="lazy">' +
        '<div class="cat-body"><span class="k">' + esc(T('cats.' + k + '.kicker')) + '</span>' +
          '<h3>' + esc(T('cats.' + k + '.title')) + '</h3>' +
          '<span class="more">' + esc(T('common.discover')) + ' →</span></div></a>';
    }).join('');
    window.observeReveal(wrap);
  }

  /* =========================================================
     INSTALL (app.html)
     ========================================================= */
  function initApp() {
    var grid = document.querySelector('.app-grid');
    if (grid && /Android/i.test(navigator.userAgent || '')) grid.classList.add('is-android');

    var btn = document.getElementById('app-install');
    var hint = document.getElementById('app-install-hint');
    if (!btn) return;

    function showHint() {
      btn.hidden = true;
      if (hint) hint.hidden = false;
    }

    btn.addEventListener('click', function () {
      var ev = window.__msInstallPrompt;
      if (!ev) { showHint(); return; }
      window.__msInstallPrompt = null;
      try {
        var p = ev.prompt();
        if (p && p.catch) p.catch(function () {});
        if (ev.userChoice && ev.userChoice.then) {
          ev.userChoice.then(function (c) {
            if (c && c.outcome === 'accepted') btn.hidden = true;
          }).catch(function () {});
        }
      } catch (e) { showHint(); }
    });

    document.addEventListener('ms-installed', function () {
      btn.hidden = true;
      if (hint) hint.hidden = true;
      window.toast(T('pwa.installed'));
    });
  }

  /* =========================================================
     boot
     ========================================================= */
  function boot() {
    var page = document.body.dataset.page;
    if (page === 'app') initApp();
    if (page === 'home') initHome();
    if (page === 'about') initAbout();
    if (page === 'shop') initShop();
    if (page === 'product') initProduct();
    if (page === 'cart') initCart();
    if (page === 'wishlist') initWishlist();
    if (page === 'checkout') initCheckout();
    if (page === 'account') initAccount();
    if (page === 'track') initTrack();
    if (page === 'legal') initLegal();
    if (page === 'contact') initContact();
    if (page === 'reviews') initReviews();
    if (page === 'request') initRequest();
    window.observeReveal(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
