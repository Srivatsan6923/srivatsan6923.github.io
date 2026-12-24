/* Site interactions: theme toggle, mobile navigation, project filter. No dependencies. */
(function () {
  var root = document.documentElement;

  // Theme toggle. The initial theme is set in <head> before first paint.
  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    var label = function () {
      var dark = root.getAttribute('data-theme') === 'dark';
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    };
    label();
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
  }

  // Mobile navigation.
  var navBtn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (navBtn && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    navBtn.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); navBtn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !navBtn.contains(e.target)) setOpen(false);
    });
  }

  // Filter lists by category (projects by research area, contributions by technical area).
  // Items declare data-pillar or a space-separated data-cats. Without JS everything stays visible.
  var filter = document.querySelector('.filter:not(.notes-tools .filter)');
  if (filter) {
    filter.hidden = false;
    var buttons = filter.querySelectorAll('.filter__btn');
    var items = document.querySelectorAll('[data-filterable] > [data-pillar], [data-filterable] > [data-cats]');
    var empty = document.querySelector('.filter__empty');
    var apply = function (key) {
      var shown = 0;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === key ? 'true' : 'false'); });
      items.forEach(function (el) {
        var cats = (el.dataset.cats || el.dataset.pillar || '').split(' ');
        el.hidden = key !== 'all' && cats.indexOf(key) === -1;
        if (!el.hidden) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      document.querySelectorAll('.gsec').forEach(function (s) { s.hidden = !s.querySelector('.pc:not([hidden])'); });
    };
    buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.filter); }); });
  }
  // Projects page: gallery or list, remembered between visits.
  var bar = document.querySelector('.gbar');
  if (bar) {
    bar.hidden = false;
    var gal = document.querySelector('.gallery'), vb = bar.querySelectorAll('[data-view]');
    var view = function (v) {
      gal.classList.toggle('is-list', v === 'list');
      vb.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.view === v ? 'true' : 'false'); });
    };
    try { if (localStorage.getItem('projects-view') === 'list') view('list'); } catch (e) {}
    vb.forEach(function (b) { b.addEventListener('click', function () { view(b.dataset.view); try { localStorage.setItem('projects-view', b.dataset.view); } catch (e) {} }); });
  }
  // Research figures: play a few cycles when they come into view, and again on hover.
  var figs = document.querySelectorAll('[data-play]');
  if (figs.length && 'IntersectionObserver' in window) {
    var play = function (el) {
      if (el.classList.contains('is-active')) return;
      el.classList.add('is-active');
      setTimeout(function () { el.classList.remove('is-active'); }, 5600);
    };
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { play(e.target); seen.unobserve(e.target); } });
    }, { threshold: 0.5 });
    figs.forEach(function (el) { seen.observe(el); el.addEventListener('mouseenter', function () { play(el); }); });
  }
  // Publications: copy a BibTeX entry.
  document.querySelectorAll('.bibtex__copy').forEach(function (b) {
    if (!navigator.clipboard) return;
    b.hidden = false;
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.parentNode.querySelector('pre').textContent).then(function () {
        b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1600);
      });
    });
  });
  // Research notes archive: text search + category filter, combined.
  var notes = document.querySelector('[data-notes]');
  var tools = document.querySelector('.notes-tools');
  if (notes && tools) {
    tools.hidden = false;
    var q = document.getElementById('notes-q');
    var cbtns = tools.querySelectorAll('.filter__btn');
    var cards = notes.querySelectorAll('.note');
    var none = document.querySelector('.notes-empty');
    var cat = 'all';
    var run = function () {
      var terms = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (c) {
        var okCat = cat === 'all' || c.dataset.cat === cat;
        var text = c.dataset.text || '';
        var okText = terms.every(function (t) { return text.indexOf(t) !== -1; });
        c.hidden = !(okCat && okText);
        if (!c.hidden) shown++;
      });
      if (none) none.hidden = shown > 0;
    };
    q.addEventListener('input', run);
    cbtns.forEach(function (b) {
      b.addEventListener('click', function () {
        cat = b.dataset.filter;
        cbtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        run();
      });
    });
  }

  // Article table of contents, built from the body's h2/h3 headings.
  var toc = document.querySelector('[data-toc]');
  var body = document.querySelector('.article__body');
  if (toc && body) {
    var hs = body.querySelectorAll('h2[id], h3[id]');
    if (hs.length >= 3) {
      var ol = toc.querySelector('ol');
      var links = [];
      hs.forEach(function (h) {
        var li = document.createElement('li');
        li.className = 'toc__' + h.tagName.toLowerCase();
        var a = document.createElement('a');
        a.href = '#' + h.id; a.textContent = h.textContent;
        li.appendChild(a); ol.appendChild(li); links.push(a);
      });
      toc.hidden = false;
      var det = toc.querySelector('details');
      if (window.matchMedia('(max-width: 1023px)').matches) det.open = false;
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
          });
        }, { rootMargin: '-15% 0px -75% 0px' });
        hs.forEach(function (h) { io.observe(h); });
      }
    }
  }
})();
