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

  var STATUS_LABEL = {
    'finished': 'Finished',
    '100%':     '100%',
    'played':   'Played',
    'dropped':  'Dropped'
  };

  var DEFAULT_HEADINGS = {
    updates: { title: 'The big moments', kicker: 'Life updates' },
    trips:   { title: 'Places I went',   kicker: 'Trips' },
    games:   { title: 'What I played',   kicker: 'Video games' }
  };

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

  // Fixed list of names the CSS knows (status colour classes).
  function statusClass(s) {
    return { 'finished': 'finished', '100%': 'complete',
             'played': 'played', 'dropped': 'dropped' }[s] || 'played';
  }

  // ── Section header ─────────────────────────────────────────────────

  function sectionHead(key, data, count) {
    var h = Object.assign({}, DEFAULT_HEADINGS[key], (data.headings || {})[key]);
    var head = el('div', 'w-section-head w-reveal');
    var h2 = el('h2', null, h.title);
    h2.id = key + '-heading';
    return append(head,
      el('p', 'w-kicker', h.kicker),
      h2,
      count ? el('p', 'w-count', count) : null);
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
    var h1 = el('h1', 'w-hero-title');
    append(h1,
      el('span', 'w-hero-year', String(data.year)),
      el('span', 'w-hero-name', data.title || 'Wrapped'));

    var nav = null;
    if (order.length > 1) {
      nav = el('nav', 'w-jump');
      nav.setAttribute('aria-label', 'Sections');
      order.forEach(function (key) {
        var h = Object.assign({}, DEFAULT_HEADINGS[key], (data.headings || {})[key]);
        var a = el('a', null, h.kicker);
        a.href = '#' + key;
        nav.appendChild(a);
      });
    }

    append(hero,
      el('p', 'w-hero-kicker', 'Jeff Guebert'),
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
      var card = el('article', 'w-card w-reveal' + (u.size === 'wide' ? ' w-card--wide' : ''));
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
    trips.forEach(function (t) { if (t.country) countries[t.country.toLowerCase()] = 1; });
    var nCountries = Object.keys(countries).length;
    var count = plural(trips.length, 'trip') +
                (nCountries ? ' · ' + plural(nCountries, 'country', 'countries') : '');

    var s = section('trips', data, count);
    var list = el('div', 'w-trips');

    trips.forEach(function (t, ti) {
      var photos = (t.photos || []).filter(function (p) { return p && p.src; });
      var trip = el('article', 'w-trip w-reveal' + (photos.length ? '' : ' w-trip--no-photos'));

      var text = el('div', 'w-trip-text');
      var meta = el('p', 'w-trip-meta');
      append(meta,
        t.dates ? el('span', 'w-trip-dates', t.dates) : null,
        t.place ? el('span', 'w-trip-place', t.place) : null);

      var chips = null;
      if (t.activities && t.activities.length) {
        chips = el('ul', 'w-chips');
        chips.setAttribute('aria-label', 'Activities');
        t.activities.forEach(function (a) { chips.appendChild(el('li', null, a)); });
      }

      append(text,
        el('p', 'w-trip-index', String(ti + 1).padStart(2, '0')),
        meta,
        el('h3', 'w-trip-title', t.title),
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

  // ── Games ──────────────────────────────────────────────────────────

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

  function cover(g, cls) {
    var c = el('div', 'w-cover ' + (cls || ''));
    if (g.cover) {
      var img = el('img');
      img.src = g.cover;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      c.appendChild(img);
    } else {
      c.classList.add('w-cover--tile');
      c.appendChild(el('span', null, g.title));
    }
    c.setAttribute('aria-hidden', 'true');
    return c;
  }

  function gameCard(g) {
    var card = el('article', 'w-game w-reveal' + (g.favorite ? ' is-favorite' : ''));
    var body = el('div', 'w-game-body');
    var meta = el('p', 'w-game-meta');
    append(meta,
      g.platform ? el('span', 'w-game-platform', g.platform) : null,
      g.status ? el('span', 'w-status w-status--' + statusClass(g.status),
                    STATUS_LABEL[g.status] || g.status) : null);
    append(body,
      g.favorite ? el('p', 'w-goty-badge', 'Game of the year') : null,
      el('h4', 'w-game-title', g.title),
      meta,
      stars(g.rating),
      g.take ? el('p', 'w-game-take', g.take) : null);
    return append(card, cover(g), body);
  }

  function renderGames(data) {
    var games = data.games || [];
    if (!games.length) return null;

    var dated = games.filter(function (g) { return g.month >= 1 && g.month <= 12; })
      .map(function (g, i) { return { g: g, i: i }; })
      .sort(function (a, b) { return a.g.month - b.g.month || a.i - b.i; })
      .map(function (x) { return x.g; });
    var undated = games.filter(function (g) { return !(g.month >= 1 && g.month <= 12); });

    var count = plural(dated.length, 'game') + ' completed' +
                (undated.length ? ' · ' + undated.length + ' more played' : '');
    var s = section('games', data, count);

    // Year strip: twelve months with each completed game in its column.
    if (dated.length) {
      var strip = el('ol', 'w-yearstrip w-reveal');
      strip.setAttribute('aria-label', 'Games completed by month');
      for (var m = 1; m <= 12; m++) {
        var inMonth = dated.filter(function (g) { return g.month === m; });
        var col = el('li', 'w-yearstrip-month' + (inMonth.length ? '' : ' is-empty'));
        var stack = el('div', 'w-yearstrip-stack');
        inMonth.forEach(function (g) {
          var mini = cover(g, 'w-cover--mini' + (g.favorite ? ' is-favorite' : ''));
          mini.removeAttribute('aria-hidden');
          mini.setAttribute('title', g.title);
          stack.appendChild(mini);
        });
        var label = el('span', 'w-yearstrip-label', MON[m - 1]);
        if (inMonth.length) {
          var sr = el('span', 'w-sr',
            ': ' + inMonth.map(function (g) { return g.title; }).join(', '));
          label.appendChild(sr);
        }
        append(col, stack, label);
        strip.appendChild(col);
      }
      s.appendChild(strip);
    }

    // Sequence: months that have games, in order.
    if (dated.length) {
      var seq = el('ol', 'w-sequence');
      var months = [];
      dated.forEach(function (g) { if (months.indexOf(g.month) < 0) months.push(g.month); });
      months.forEach(function (m) {
        var li = el('li', 'w-seq-month');
        var label = el('h3', 'w-seq-label w-reveal', monthName(m));
        var list = el('div', 'w-seq-games');
        dated.filter(function (g) { return g.month === m; })
             .forEach(function (g) { list.appendChild(gameCard(g)); });
        seq.appendChild(append(li, label, list));
      });
      s.appendChild(seq);
    }

    if (undated.length) {
      var also = el('div', 'w-also');
      also.appendChild(el('h3', 'w-also-heading w-reveal', 'Also played'));
      var list = el('div', 'w-seq-games');
      undated.forEach(function (g) { list.appendChild(gameCard(g)); });
      also.appendChild(list);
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

  // ── Scroll reveal ──────────────────────────────────────────────────

  function setupReveal(root) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('w-motion');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('.w-reveal').forEach(function (n) { io.observe(n); });
  }

  // ── Year page ──────────────────────────────────────────────────────

  function renderYear(root, data) {
    var renderers = {
      updates: renderUpdates,
      trips: renderTrips,
      games: renderGames
    };
    var order = (data.sections || ['updates', 'trips', 'games']).filter(function (k) {
      return renderers[k] && (data[k] || []).length;
    });

    var lightbox = createLightbox();
    root.textContent = '';
    root.appendChild(renderHero(data, order));

    if (data.intro) root.appendChild(el('p', 'w-intro w-reveal', data.intro));

    order.forEach(function (key) {
      var s = renderers[key](data, lightbox);
      if (s) root.appendChild(s);
    });

    var outro = el('section', 'w-outro w-reveal');
    outro.setAttribute('aria-label', 'Closing');
    var links = el('p', 'w-outro-links');
    var all = el('a', null, 'All years');
    all.href = '/wrapped/';
    var home = el('a', null, 'jeffguebert.com');
    home.href = '/';
    append(links, all, home);
    append(outro,
      el('p', 'w-outro-year', String(data.year)),
      data.outro ? el('p', 'w-outro-text', data.outro) : null,
      links);
    root.appendChild(outro);

    setupReveal(root);
  }

  // ── Archive page ───────────────────────────────────────────────────

  function renderArchive(root, years) {
    root.textContent = '';
    var list = el('ol', 'w-archive');
    years.slice().sort(function (a, b) { return b.year - a.year; }).forEach(function (y) {
      var li = el('li', 'w-archive-item w-reveal w-archive--' + y.year);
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
    setupReveal(root);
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
