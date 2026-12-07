/*
  Wrapped renderer
  ─────────────────────────────────────────────────────────────────────
  Shared by every year. A year page loads its own data.js (which sets
  window.WRAPPED) and then this file, which builds the page inside
  #wrapped. The archive page loads years.js (window.WRAPPED_YEARS) and
  this file builds the list inside #wrapped-archive.

  Content is inserted with textContent / setAttribute only, and no
  inline styles are used, so the site's CSP needs no changes.
*/
(function () {
  'use strict';

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
                'August', 'September', 'October', 'November', 'December'];
  var MON = MONTHS.map(function (m) { return m.slice(0, 3); });

  /*
    Collections: any list of things finished over the year (games, books,
    films, albums…). Every key in a year's `sections` other than
    'updates' and 'trips' is rendered as a collection. Settings come from
    the preset below (if there is one), overridden by the year's
    `collections[key]`. All settings are optional:

      heading        section heading                      'Collection'
      noun           [singular, plural] for the count     ['item', 'items']
      verb           count wording, e.g. 'finished'       'finished'
      otherLabel     heading for items with no month      'Also'
      favoriteLabel  badge for the item marked favorite   'Favorite'
      cover          'portrait' (3:4) | 'book' (2:3) | 'square'
      strip          show the 12-month strip              true
      statuses       { status: 'accent' | 'muted' | 'struck' }
  */
  var COLLECTION_DEFAULTS = {
    heading: 'Collection',
    noun: ['item', 'items'],
    verb: 'finished',
    otherLabel: 'Also',
    favoriteLabel: 'Favorite',
    cover: 'portrait',
    strip: true,
    statuses: { 'dropped': 'struck', 'abandoned': 'struck', 'dnf': 'struck' }
  };

  var COLLECTION_PRESETS = {
    games: {
      heading: 'Video games',
      noun: ['game', 'games'],
      verb: 'completed',
      otherLabel: 'Also played',
      favoriteLabel: 'Game of the year',
      cover: 'portrait',
      statuses: { '100%': 'accent', 'dropped': 'struck' }
    },
    books: {
      heading: 'Books',
      noun: ['book', 'books'],
      verb: 'read',
      otherLabel: 'Also read',
      favoriteLabel: 'Book of the year',
      cover: 'book',
      statuses: { 'dnf': 'struck', 'abandoned': 'struck' }
    }
  };

  var BUILT_IN_HEADINGS = {
    updates: 'Life updates',
    trips:   'Trips'
  };

  function collectionConfig(key, data) {
    var c = Object.assign({}, COLLECTION_DEFAULTS, COLLECTION_PRESETS[key],
                          (data.collections || {})[key]);
    if (!COLLECTION_PRESETS[key] && !((data.collections || {})[key] || {}).heading) {
      c.heading = key.charAt(0).toUpperCase() + key.slice(1);
    }
    return c;
  }

  function headingFor(key, data) {
    return (data.headings || {})[key] || BUILT_IN_HEADINGS[key] ||
           collectionConfig(key, data).heading;
  }

  // ── DOM helpers ────────────────────────────────────────────────────

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null && text !== '') n.textContent = text;
    return n;
  }

  function append(parent) {
    for (var i = 1; i < arguments.length; i++) {
      if (arguments[i]) parent.appendChild(arguments[i]);
    }
    return parent;
  }

  function plural(n, one, many) {
    return n + ' ' + (n === 1 ? one : (many || one + 's'));
  }

  function monthName(m) { return MONTHS[m - 1] || ''; }

  // ── Section header ─────────────────────────────────────────────────

  function sectionHead(key, data, count) {
    var head = el('div', 'w-section-head');
    var h2 = el('h2', 'w-section-heading', headingFor(key, data));
    h2.id = key + '-heading';
    return append(head, h2, count ? el('span', 'w-count', count) : null);
  }

  function section(key, data, count) {
    var s = el('section', 'w-section w-section--' + key);
    s.id = key;
    s.setAttribute('aria-labelledby', key + '-heading');
    s.appendChild(sectionHead(key, data, count));
    return s;
  }

  // ── Hero ───────────────────────────────────────────────────────────

  function renderHero(data, order) {
    var hero = el('header', 'w-hero');
    var h1 = el('h1', 'w-hero-title', data.title || (data.year + ' Wrapped'));

    var nav = null;
    if (order.length > 1) {
      nav = el('nav', 'w-jump');
      nav.setAttribute('aria-label', 'Sections');
      order.forEach(function (key) {
        var a = el('a', null, headingFor(key, data));
        a.href = '#' + key;
        nav.appendChild(a);
      });
    }

    append(hero,
      h1,
      data.tagline ? el('p', 'w-hero-tagline', data.tagline) : null,
      nav,
      data.updated ? el('p', 'w-updated', 'Last updated ' + data.updated) : null);
    return hero;
  }

  // ── Life updates ───────────────────────────────────────────────────

  function renderUpdates(data) {
    var items = data.updates || [];
    if (!items.length) return null;
    var s = section('updates', data, plural(items.length, 'moment'));
    var grid = el('div', 'w-cards');

    items.forEach(function (u) {
      var card = el('article', 'w-card' + (u.size === 'wide' ? ' w-card--wide' : ''));
      if (u.photo && u.photo.src) {
        var img = el('img', 'w-card-photo');
        img.src = u.photo.src;
        img.alt = u.photo.alt || '';
        img.loading = 'lazy';
        img.decoding = 'async';
        card.appendChild(img);
      }
      var body = el('div', 'w-card-body');
      var top = el('div', 'w-card-top');
      if (u.icon) {
        var icon = el('span', 'w-card-icon', u.icon);
        icon.setAttribute('aria-hidden', 'true');
        top.appendChild(icon);
      }
      if (u.month) top.appendChild(el('span', 'w-card-month', monthName(u.month)));

      var link = null;
      if (u.link && u.link.href) {
        link = el('a', 'w-card-link', (u.link.label || 'More') + ' →');
        link.href = u.link.href;
        if (/^https?:/.test(u.link.href)) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
      }
      append(body, top,
        el('h3', 'w-card-title', u.title),
        u.note ? el('p', 'w-card-note', u.note) : null,
        link);
      card.appendChild(body);
      grid.appendChild(card);
    });

    s.appendChild(grid);
    return s;
  }

  // ── Trips ──────────────────────────────────────────────────────────

  function renderTrips(data, lightbox) {
    var trips = data.trips || [];
    if (!trips.length) return null;

    var countries = {};
    // `country` may be one name or a list; each distinct country counts once.
    trips.forEach(function (t) {
      [].concat(t.country || []).forEach(function (c) {
        if (c) countries[String(c).trim().toLowerCase()] = 1;
      });
    });
    var nCountries = Object.keys(countries).length;
    var count = plural(trips.length, 'trip') +
                (nCountries ? ' · ' + plural(nCountries, 'country', 'countries') : '');

    var s = section('trips', data, count);
    var list = el('div', 'w-trips');

    trips.forEach(function (t) {
      var photos = (t.photos || []).filter(function (p) { return p && p.src; });
      var trip = el('article', 'w-trip');

      var text = el('div', 'w-trip-text');
      var header = el('div', 'w-trip-header');
      append(header,
        el('h3', 'w-trip-title', t.title),
        t.dates ? el('span', 'w-trip-dates', t.dates) : null);

      var chips = null;
      if (t.activities && t.activities.length) {
        chips = el('ul', 'w-chips');
        chips.setAttribute('aria-label', 'Activities');
        t.activities.forEach(function (a) { chips.appendChild(el('li', null, a)); });
      }

      append(text,
        header,
        t.place ? el('p', 'w-trip-place', t.place) : null,
        t.summary ? el('p', 'w-trip-summary', t.summary) : null,
        chips);
      trip.appendChild(text);

      if (photos.length) {
        var gallery = el('ul', 'w-gallery w-gallery--' + Math.min(photos.length, 6));
        gallery.setAttribute('aria-label', 'Photos from ' + t.title);
        photos.forEach(function (p, pi) {
          var li = el('li');
          var btn = el('button', 'w-thumb');
          btn.type = 'button';
          btn.setAttribute('aria-label',
            'View photo ' + (pi + 1) + ' of ' + photos.length + ': ' + (p.alt || t.title));
          var img = el('img');
          img.src = p.thumb || p.src;
          img.alt = p.alt || '';
          img.loading = 'lazy';
          img.decoding = 'async';
          btn.appendChild(img);
          btn.addEventListener('click', function () {
            lightbox.open(photos, pi, t.title, btn);
          });
          li.appendChild(btn);
          gallery.appendChild(li);
        });
        trip.appendChild(gallery);
      }

      list.appendChild(trip);
    });

    s.appendChild(list);
    return s;
  }

  // ── Collections (games, books, …) ───────────────────────────────────

  function stars(rating) {
    if (rating == null || isNaN(rating)) return null;
    var halves = Math.max(0, Math.min(10, Math.round(rating * 2)));
    var wrap = el('span', 'w-stars');
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', 'Rated ' + (halves / 2) + ' out of 5');
    var base = el('span', 'w-stars-base', '★★★★★');
    var fill = el('span', 'w-stars-fill w-stars-fill--' + halves, '★★★★★');
    base.setAttribute('aria-hidden', 'true');
    fill.setAttribute('aria-hidden', 'true');
    return append(wrap, base, fill);
  }

  function cover(item, cfg, cls) {
    var shape = { portrait: 1, book: 1, square: 1 }[cfg.cover] ? cfg.cover : 'portrait';
    var c = el('div', 'w-cover w-cover--' + shape + (cls ? ' ' + cls : ''));
    if (item.cover) {
      var img = el('img');
      img.src = item.cover;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      c.appendChild(img);
    } else {
      c.classList.add('w-cover--tile');
      c.appendChild(el('span', null, item.title));
    }
    c.setAttribute('aria-hidden', 'true');
    return c;
  }

  function statusLabel(s) {
    s = String(s);
    return s.length <= 3 && /^[a-z]+$/.test(s) ? s.toUpperCase()
         : s.charAt(0).toUpperCase() + s.slice(1);
  }

  function itemCard(item, cfg) {
    var card = el('article', 'w-item' + (item.favorite ? ' is-favorite' : ''));
    var body = el('div', 'w-item-body');
    var meta = el('p', 'w-item-meta');
    var look = item.status != null ? (cfg.statuses || {})[String(item.status).toLowerCase()] : null;
    append(meta,
      item.subtitle ? el('span', 'w-item-subtitle', item.subtitle) : null,
      item.status ? el('span', 'w-status' + (look ? ' w-status--' + look : ''),
                       statusLabel(item.status)) : null,
      item.favorite ? el('span', 'w-fav-badge', cfg.favoriteLabel) : null);
    append(body,
      el('h4', 'w-item-title', item.title),
      meta,
      stars(item.rating),
      item.note ? el('p', 'w-item-note', item.note) : null);
    return append(card, cover(item, cfg), body);
  }

  function isMonth(m) { return m >= 1 && m <= 12; }

  function renderCollection(key, data) {
    var items = data[key] || [];
    if (!items.length) return null;
    var cfg = collectionConfig(key, data);
    var noun = cfg.noun || COLLECTION_DEFAULTS.noun;

    // Items with a month, in month order (ties keep their data order).
    var dated = items.map(function (it, i) { return { it: it, i: i }; })
      .filter(function (x) { return isMonth(x.it.month); })
      .sort(function (a, b) { return a.it.month - b.it.month || a.i - b.i; })
      .map(function (x) { return x.it; });
    var undated = items.filter(function (it) { return !isMonth(it.month); });

    var count = (dated.length ? plural(dated.length, noun[0], noun[1]) + ' ' + cfg.verb : '') +
                (dated.length && undated.length ? ' · ' : '') +
                (undated.length ? (dated.length ? undated.length + ' more'
                                                : plural(undated.length, noun[0], noun[1])) : '');
    var s = section(key, data, count);
    s.classList.add('w-collection');

    // Year strip: twelve months with each dated item in its column.
    if (cfg.strip && dated.length) {
      var strip = el('ol', 'w-yearstrip');
      strip.setAttribute('aria-label', cfg.heading + ' by month');
      for (var m = 1; m <= 12; m++) {
        var inMonth = dated.filter(function (it) { return it.month === m; });
        var col = el('li', 'w-yearstrip-month' + (inMonth.length ? '' : ' is-empty'));
        var stack = el('div', 'w-yearstrip-stack');
        inMonth.forEach(function (it) {
          var mini = cover(it, cfg, 'w-cover--mini' + (it.favorite ? ' is-favorite' : ''));
          mini.setAttribute('title', it.title);
          stack.appendChild(mini);
        });
        var label = el('span', 'w-yearstrip-label', MON[m - 1]);
        if (inMonth.length) {
          label.appendChild(el('span', 'w-sr',
            ': ' + inMonth.map(function (it) { return it.title; }).join(', ')));
        }
        strip.appendChild(append(col, stack, label));
      }
      s.appendChild(strip);
    }

    // Sequence: months that have items, in order.
    if (dated.length) {
      var seq = el('ol', 'w-sequence');
      var months = [];
      dated.forEach(function (it) { if (months.indexOf(it.month) < 0) months.push(it.month); });
      months.forEach(function (m) {
        var list = el('div', 'w-seq-items');
        dated.filter(function (it) { return it.month === m; })
             .forEach(function (it) { list.appendChild(itemCard(it, cfg)); });
        seq.appendChild(append(el('li', 'w-seq-month'),
                               el('h3', 'w-seq-label', monthName(m)), list));
      });
      s.appendChild(seq);
    }

    if (undated.length) {
      var also = el('div', 'w-also');
      var list = el('div', 'w-seq-items');
      undated.forEach(function (it) { list.appendChild(itemCard(it, cfg)); });
      append(also, dated.length ? el('h3', 'w-seq-label', cfg.otherLabel) : null, list);
      s.appendChild(also);
    }

    return s;
  }

  // ── Lightbox ───────────────────────────────────────────────────────

  function createLightbox() {
    var dlg = el('dialog', 'w-lightbox');
    dlg.setAttribute('aria-label', 'Photo viewer');
    var fig = el('figure', 'w-lb-figure');
    var img = el('img', 'w-lb-img');
    var cap = el('figcaption', 'w-lb-caption');
    var capText = el('span', 'w-lb-caption-text');
    var counter = el('span', 'w-lb-counter');
    append(cap, capText, counter);
    append(fig, img, cap);

    function btn(cls, label, glyph) {
      var b = el('button', 'w-lb-btn ' + cls, glyph);
      b.type = 'button';
      b.setAttribute('aria-label', label);
      return b;
    }
    var close = btn('w-lb-close', 'Close', '×');
    var prev = btn('w-lb-prev', 'Previous photo', '‹');
    var next = btn('w-lb-next', 'Next photo', '›');
    append(dlg, fig, prev, next, close);
    document.body.appendChild(dlg);

    var photos = [], index = 0, title = '', opener = null;

    function show(i) {
      index = (i + photos.length) % photos.length;
      var p = photos[index];
      img.src = p.src;
      img.alt = p.alt || '';
      capText.textContent = p.caption || title;
      counter.textContent = (index + 1) + ' / ' + photos.length;
      var multi = photos.length > 1;
      prev.hidden = !multi;
      next.hidden = !multi;
    }

    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    close.addEventListener('click', function () { dlg.close(); });

    // Click on the backdrop (the dialog itself, not its contents) closes.
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('w-lb-open');
      if (opener) opener.focus();
    });

    // Swipe left/right on touch screens.
    var x0 = null;
    dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50 && photos.length > 1) show(index + (dx < 0 ? 1 : -1));
    });

    return {
      open: function (list, i, t, from) {
        photos = list; title = t; opener = from;
        show(i);
        document.documentElement.classList.add('w-lb-open');
        dlg.showModal();
        close.focus();
      }
    };
  }

  // ── Year page ──────────────────────────────────────────────────────

  function renderYear(root, data) {
    var renderers = {
      updates: renderUpdates,
      trips: renderTrips
    };
    function render(key, lightbox) {
      return renderers[key] ? renderers[key](data, lightbox) : renderCollection(key, data);
    }
    // Every listed key that has entries; anything other than the
    // built-ins is a collection.
    var order = (data.sections || ['updates', 'trips', 'games']).filter(function (k) {
      return Array.isArray(data[k]) && data[k].length;
    });

    var lightbox = createLightbox();
    root.textContent = '';
    root.appendChild(renderHero(data, order));

    if (data.intro) root.appendChild(el('p', 'w-intro', data.intro));

    order.forEach(function (key) {
      var s = render(key, lightbox);
      if (s) root.appendChild(s);
    });

    var outro = el('section', 'w-outro');
    outro.setAttribute('aria-label', 'Closing');
    var links = el('p', 'w-outro-links');
    var all = el('a', null, 'All years');
    all.href = '/wrapped/';
    var home = el('a', null, 'jeffguebert.com');
    home.href = '/';
    append(links, all, home);
    append(outro,
      data.outro ? el('p', 'w-outro-text', data.outro) : null,
      links);
    root.appendChild(outro);
  }

  // ── Archive page ───────────────────────────────────────────────────

  function renderArchive(root, years) {
    root.textContent = '';
    var list = el('ol', 'w-archive');
    years.slice().sort(function (a, b) { return b.year - a.year; }).forEach(function (y) {
      var li = el('li', 'w-archive-item');
      var a = el('a', 'w-archive-link');
      a.href = '/wrapped/' + y.year + '/';
      append(a,
        el('span', 'w-archive-year', String(y.year)),
        el('span', 'w-archive-title', y.title || 'Wrapped'),
        y.tagline ? el('span', 'w-archive-tagline', y.tagline) : null,
        y.status ? el('span', 'w-archive-status', y.status) : null);
      li.appendChild(a);
      list.appendChild(li);
    });
    root.appendChild(list);
  }

  // ── Boot ───────────────────────────────────────────────────────────

  var yearRoot = document.getElementById('wrapped');
  if (yearRoot) {
    if (window.WRAPPED) renderYear(yearRoot, window.WRAPPED);
    else yearRoot.textContent = 'This year’s data could not be loaded.';
  }

  var archiveRoot = document.getElementById('wrapped-archive');
  if (archiveRoot && window.WRAPPED_YEARS) renderArchive(archiveRoot, window.WRAPPED_YEARS);
}());
