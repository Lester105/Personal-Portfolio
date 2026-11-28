/**
 * BRADFORD — "Fontaine" experience layer
 * Particles, reveals, parallax, cursor glow, tabs, filters, timeline,
 * counters, tooltips, nav indicator. Progressive enhancement: the page is
 * fully readable if this file fails to load.
 */
(function () {
  'use strict';

  var doc = document;
  doc.documentElement.classList.add('js');
  var reduceMotion = false; // motion is part of the design; do not gate on the OS animation setting
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }

  /* ------------------------------------------------------------------
     Ready state (starts hero entrance once the preloader is gone)
     ------------------------------------------------------------------ */
  function markReady() { doc.body.classList.add('is-ready'); }
  (function initReady() {
    var pre = $('#preloader');
    if (!pre) { markReady(); return; }
    var mo = new MutationObserver(function () {
      if (pre.classList.contains('hidden')) { markReady(); mo.disconnect(); }
    });
    mo.observe(pre, { attributes: true, attributeFilter: ['class'] });
    setTimeout(markReady, 5000); // failsafe
  })();

  /* ------------------------------------------------------------------
     Floating particles (lightweight canvas, paused when tab hidden)
     ------------------------------------------------------------------ */
  (function initParticles() {
    var cv = $('#fxParticles');
    if (!cv || reduceMotion || !cv.getContext) return;
    if (window.matchMedia('(max-width: 680px)').matches) return; // no canvas effects on phones
    var ctx = cv.getContext('2d');
    var w = 0, h = 0, dpr = 1, ps = [], raf = 0, t0 = performance.now();

    function make() {
      return {
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.1 + 0.4,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(Math.random() * 0.16 + 0.04),
        a: Math.random() * 0.5 + 0.25,
        p: Math.random() * 6.28,
        gold: Math.random() < 0.65
      };
    }
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(30, Math.max(10, (w * h) / 60000)));
      while (ps.length < n) ps.push(make());
      ps.length = n;
    }
    function frame(now) {
      var t = (now - t0) * 0.001;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        var tw = p.a * (0.55 + 0.45 * Math.sin(t * 1.2 + p.p));
        var rgb = p.gold ? '150,195,240' : '213,222,232';
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + rgb + ',' + (tw * 0.18).toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r * 4, 0, 6.2832);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + rgb + ',' + tw.toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) { raf = requestAnimationFrame(frame); }
    });
    raf = requestAnimationFrame(frame);
  })();

  /* ------------------------------------------------------------------
     Soft glowing cursor + card spotlight (fine pointers only)
     ------------------------------------------------------------------ */
  (function initCursor() {
    if (!finePointer) return;

    doc.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.glass-card');
      if (card) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }
    }, { passive: true });

    var glow = $('#cursorGlow');
    if (!glow || reduceMotion) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, running = false;
    function tick() {
      cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14;
      glow.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) { requestAnimationFrame(tick); }
      else { running = false; }
    }
    doc.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      glow.classList.add('is-on');
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
    doc.addEventListener('mouseleave', function () { glow.classList.remove('is-on'); });
  })();

  /* ------------------------------------------------------------------
     Scroll: header state, progress bar, gentle parallax
     ------------------------------------------------------------------ */
  (function initScroll() {
    var header = $('#siteHeader');
    var bar = $('#scrollProgress');
    var par = $$('[data-parallax]');
    var mobileMQ = window.matchMedia('(max-width: 760px)');
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.pageYOffset || doc.documentElement.scrollTop || 0;
      var max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (bar) bar.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';
      if (!reduceMotion && !mobileMQ.matches) { // parallax is desktop-only
        for (var i = 0; i < par.length; i++) {
          var f = parseFloat(par[i].getAttribute('data-parallax')) || 0;
          var rect = par[i].parentElement.getBoundingClientRect();
          if (rect.bottom < -200 || rect.top > window.innerHeight + 200) continue;
          par[i].style.transform = 'translate3d(0,' + (-(rect.top) * f).toFixed(1) + 'px,0)';
        }
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* ------------------------------------------------------------------
     Active-section indicator under the floating navigation
     ------------------------------------------------------------------ */
  (function initNavIndicator() {
    var menu = $('#navLinks');
    var ind = $('#navIndicator');
    if (!menu || !ind) return;
    function move() {
      var a = $('.nav-item.active', menu);
      if (!a) { ind.style.opacity = '0'; return; }
      var mr = menu.getBoundingClientRect();
      var ar = a.getBoundingClientRect();
      if (!ar.width) return;
      ind.style.width = Math.max(10, ar.width - 22) + 'px';
      ind.style.transform = 'translateX(' + (ar.left - mr.left + 11).toFixed(1) + 'px)';
      ind.style.opacity = '1';
    }
    new MutationObserver(move).observe(menu, { attributes: true, subtree: true, attributeFilter: ['class'] });
    window.addEventListener('resize', move);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(move);
    move();
  })();

  /* ------------------------------------------------------------------
     Section state: .in-view while on screen (pauses continuous
     animation offscreen), .seen once (draws dividers and labels)
     ------------------------------------------------------------------ */
  (function initSections() {
    var secs = $$('main > section');
    if (!('IntersectionObserver' in window)) {
      secs.forEach(function (s) { s.classList.add('in-view', 'seen'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.classList.toggle('in-view', e.isIntersecting);
        if (e.isIntersecting) e.target.classList.add('seen');
      });
    }, { rootMargin: '8% 0px 8% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  })();

  /* ------------------------------------------------------------------
     Case-study modal: index children so they enter one after another
     ------------------------------------------------------------------ */
  (function initModalStagger() {
    var area = $('#modalContentArea');
    if (!area || !('MutationObserver' in window)) return;
    new MutationObserver(function () {
      Array.prototype.forEach.call(area.children, function (el, i) { el.style.setProperty('--mi', i); });
    }).observe(area, { childList: true });
  })();

  /* ------------------------------------------------------------------
     Scroll-triggered cinematic reveals (GSAP ScrollTrigger + IO fallback)
     ------------------------------------------------------------------ */
  (function initReveal() {
    var hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
    if (hasGSAP) {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);
      } catch (err) {}
    }

    var sel = [
      '.section-badge-row', '.editorial-section-title', '.section-lead-paragraph',
      '.contact-colossal-heading', '.contact-lead-paragraph', '.contact-cta-row',
      '.about-photo-frame', '.fact-card', '.profile-card', '.skills-hint', '.capability-row',
      '.filter-bar', '.project-card-editorial', '.cinqo-hero-container', '.cinqo-module-card',
      '.timeline-node', '.credentials-curation-box', '.cred-item', '.stats-band', '.achievement-card',
      '.film-still-card', '.spotify-player-container', '.contact-line',
      '.resume-editorial-card', '.contact-form-block', '.quick-stat-box'
    ].join(',');
    var keepClass = ['achievement-card', 'stats-band'];
    var els = $$(sel);

    els.forEach(function (el) {
      var idx = 0, sib = el;
      while ((sib = sib.previousElementSibling)) {
        if (sib.className === el.className) idx++;
      }
      el.style.setProperty('--rd', Math.min(idx, 5) * 80 + 'ms');
      el.classList.add('reveal');
    });

    if (hasGSAP && !reduceMotion) {
      // Cinematic GSAP ScrollTrigger enhancements
      $$('.editorial-section-title, .contact-colossal-heading').forEach(function (title) {
        window.gsap.fromTo(title,
          { y: 36, opacity: 0, filter: 'blur(3px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: title,
              start: 'top 88%',
              once: true,
              onEnter: function () {
                title.classList.add('is-visible');
              }
            }
          }
        );
      });

    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          var el = e.target;
          el.classList.add('is-visible');
          io.unobserve(el);
          var keep = keepClass.some(function (c) { return el.classList.contains(c); });
          if (!keep) {
            var cleaned = false;
            var cleanup = function () {
              if (cleaned) return;
              cleaned = true;
              el.classList.remove('reveal', 'is-visible');
              el.style.removeProperty('--rd');
            };
            el.addEventListener('transitionend', function (ev) {
              if (ev.target === el && ev.propertyName === 'opacity') cleanup();
            });
            setTimeout(cleanup, 2000);
          }
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------------------------
     Animated counters (only plain tallies marked data-count)
     ------------------------------------------------------------------ */
  (function initCounters() {
    var els = $$('[data-count]');
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) return; // final value stays in markup
    els.forEach(function (el) { el.textContent = '0' + (el.getAttribute('data-suffix') || ''); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        var end = parseInt(el.getAttribute('data-count'), 10) || 0;
        var suffix = el.getAttribute('data-suffix') || '';
        var start = performance.now(), dur = 1400;
        (function step(now) {
          var p = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------------------------
     About: accessible tabs
     ------------------------------------------------------------------ */
  (function initTabs() {
    $$('[data-tabs]').forEach(function (wrap) {
      var tabs = $$('[role="tab"]', wrap);
      var panels = tabs.map(function (t) { return doc.getElementById(t.getAttribute('aria-controls')); });
      function select(i, focus) {
        tabs.forEach(function (t, j) {
          var on = i === j;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          if (panels[j]) panels[j].hidden = !on;
        });
        if (focus) tabs[i].focus();
      }
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { select(i); });
        t.addEventListener('keydown', function (e) {
          var n = tabs.length, k = null;
          if (e.key === 'ArrowRight') k = (i + 1) % n;
          else if (e.key === 'ArrowLeft') k = (i - 1 + n) % n;
          else if (e.key === 'Home') k = 0;
          else if (e.key === 'End') k = n - 1;
          if (k !== null) { e.preventDefault(); select(k, true); }
        });
      });
      select(0);
    });
  })();

  /* ------------------------------------------------------------------
     Projects: category filters + whole-card open
     ------------------------------------------------------------------ */
  (function initProjects() {
    var cards = $$('.project-card-editorial[data-category]');
    var chips = $$('.filter-chip');
    var count = $('#filterCount');

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var shown = 0;
        cards.forEach(function (card) {
          var match = f === 'all' || card.getAttribute('data-category') === f;
          card.hidden = !match;
          if (match) {
            shown++;
            card.classList.remove('filter-in');
            void card.offsetWidth; // restart animation
            card.classList.add('filter-in');
          }
        });
        if (count) count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';
      });
    });

    cards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a, button')) return;
        var btn = $('.btn-expand-blueprint', card);
        if (btn) btn.click();
      });
    });

    $$('.cinqo-module-card').forEach(function (m) {
      m.setAttribute('tabindex', '0');
      m.setAttribute('role', 'button');
      m.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); m.click(); }
      });
    });
  })();

  /* ------------------------------------------------------------------
     Experience: expandable timeline
     ------------------------------------------------------------------ */
  (function initTimeline() {
    var nodes = $$('.timeline-node');
    nodes.forEach(function (node, i) {
      var btn = $('.node-toggle', node);
      if (!btn) return;
      var label = $('.nt-label', btn);
      function set(open) {
        node.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (label) label.textContent = open ? 'Hide accomplishments' : 'View accomplishments';
      }
      btn.addEventListener('click', function () { set(!node.classList.contains('is-open')); });
      set(i === 0);
    });
  })();

  /* ------------------------------------------------------------------
     Skill tooltips (hover + keyboard focus + tap)
     ------------------------------------------------------------------ */
  (function initTooltips() {
    var tip = doc.createElement('div');
    tip.className = 'tooltip';
    tip.id = 'skillTooltip';
    tip.setAttribute('role', 'tooltip');
    doc.body.appendChild(tip);
    var current = null;

    function show(el) {
      current = el;
      tip.textContent = el.getAttribute('data-tip');
      el.setAttribute('aria-describedby', 'skillTooltip');
      var r = el.getBoundingClientRect();
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      var x = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 8);
      var y = r.top - th - 10;
      if (y < 8) y = r.bottom + 10;
      tip.style.left = x + 'px';
      tip.style.top = y + 'px';
      tip.classList.add('is-on');
    }
    function hide() {
      if (current) current.removeAttribute('aria-describedby');
      current = null;
      tip.classList.remove('is-on');
    }
    doc.addEventListener('mouseover', function (e) {
      var el = e.target.closest && e.target.closest('[data-tip]');
      if (el) show(el); else if (current) hide();
    });
    doc.addEventListener('focusin', function (e) {
      var el = e.target.closest && e.target.closest('[data-tip]');
      if (el) show(el);
    });
    doc.addEventListener('focusout', hide);
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
    window.addEventListener('scroll', hide, { passive: true });
  })();

  /* ------------------------------------------------------------------
     Hero depth: pointer-driven parallax across layered architecture
     ------------------------------------------------------------------ */
  (function initDepth() {
    var hero = $('#hero');
    if (!hero || reduceMotion || !finePointer) return;
    var tx = 0, ty = 0, raf = 0;
    function apply() {
      raf = 0;
      hero.style.setProperty('--px', tx.toFixed(3));
      hero.style.setProperty('--py', ty.toFixed(3));
    }
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    hero.addEventListener('pointerleave', function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  })();

  /* ------------------------------------------------------------------
     Skills constellation — built from the capability rows already on the
     page (titles, descriptions, skill chips and their tooltips)
     ------------------------------------------------------------------ */
  (function initConstellation() {
    var root = $('#constellation');
    var rows = $$('.capability-row');
    if (!root || !rows.length) return;
    var stage = $('.const-stage', root);
    var panel = $('.const-panel', root);
    if (!stage || !panel) return;

    var data = rows.map(function (row) {
      var title = $('.cap-title', row);
      var desc = $('.cap-desc', row);
      return {
        short: row.getAttribute('data-short') || (title ? title.textContent.trim() : 'Capability'),
        title: title ? title.textContent.trim() : '',
        desc: desc ? desc.textContent.trim() : '',
        techs: $$('.skill-chip', row).map(function (c) {
          return { name: c.textContent.trim(), tip: c.getAttribute('data-tip') || '' };
        })
      };
    });

    var mq = window.matchMedia('(max-width: 760px)');
    var sel = 0, hot = -1;
    var STAR = 'M0-9 7.8-4.5 7.8 4.5 0 9-7.8 4.5-7.8-4.5z';

    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function f(n) { return n.toFixed(1); }

    function build() {
      var portrait = mq.matches;
      // phones: draw the graph at the container's real pixel width so labels stay ~1:1 and readable
      var W = portrait ? Math.min(560, Math.max(236, Math.round(stage.clientWidth || 340))) : 760, H = 520;
      var cx = W / 2, cy = H / 2;
      var rx = portrait ? Math.round(W * 0.3) : 245, ry = portrait ? 172 : 165;
      var sr = portrait ? 44 : 64;
      var n = data.length, lines = '', sats = '', hubsSvg = '';

      var hubs = data.map(function (d, k) {
        var a = -Math.PI / 2 + (k / n) * Math.PI * 2;
        var x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
        return { x: x, y: y, o: Math.atan2(y - cy, x - cx) };
      });

      hubs.forEach(function (h, k) {
        var nx = hubs[(k + 1) % n];
        lines += '<path class="const-line spoke" data-h="' + k + '" d="M' + f(cx) + ' ' + f(cy) + 'L' + f(h.x) + ' ' + f(h.y) + '"/>';
        lines += '<path class="const-line chain" pathLength="1" d="M' + f(h.x) + ' ' + f(h.y) + 'L' + f(nx.x) + ' ' + f(nx.y) + '"/>';
        lines += '<path class="const-line pulse" pathLength="1" style="--pd:' + (k * 1.1).toFixed(1) + 's" d="M' + f(h.x) + ' ' + f(h.y) + 'L' + f(nx.x) + ' ' + f(nx.y) + '"/>';
      });

      hubs.forEach(function (h, k) {
        var d = data[k], m = d.techs.length, dx, dy, anchor;
        if (portrait) {
          // phones: labels sit on the inner vertical side, centred, so neighbours never collide
          dx = 0; dy = Math.sin(h.o) < 0 ? 34 : -22; anchor = 'middle';
        } else if (Math.abs(Math.cos(h.o)) > 0.5) {
          var right = Math.cos(h.o) > 0;
          dx = right ? -18 : 18; dy = 4; anchor = right ? 'end' : 'start';
        } else {
          dx = 0; dy = Math.sin(h.o) < 0 ? 32 : -22; anchor = 'middle';
        }
        d.techs.forEach(function (t, j) {
          var off = (j - (m - 1) / 2) * (portrait ? 0.78 : 0.72);
          var rr = sr * (j % 2 ? 1.14 : 0.94);
          var sx = h.x + Math.cos(h.o + off) * rr, sy = h.y + Math.sin(h.o + off) * rr;
          lines += '<path class="const-line sat-line" data-h="' + k + '" d="M' + f(h.x) + ' ' + f(h.y) + 'L' + f(sx) + ' ' + f(sy) + '"/>';
          sats += '<g class="sat" data-h="' + k + '" data-t="' + j + '" style="--td:' + (((k * 4 + j) * 0.37) % 5).toFixed(2) + 's;--sd:' + (k * 0.22 + 0.4 + j * 0.09).toFixed(2) + 's">' +
            '<circle class="halo" cx="' + f(sx) + '" cy="' + f(sy) + '" r="9"/>' +
            '<circle class="dot" cx="' + f(sx) + '" cy="' + f(sy) + '" r="3.4"/>' +
            '<circle class="hit" cx="' + f(sx) + '" cy="' + f(sy) + '" r="16"/>' +
            '<title>' + esc(t.name) + '</title></g>';
        });
        hubsSvg += '<g class="hub" data-h="' + k + '" tabindex="0" role="button" aria-label="' + esc(d.title) + ', ' + m + ' skills" style="--hd:' + (k * 0.22).toFixed(2) + 's" transform="translate(' + f(h.x) + ' ' + f(h.y) + ')">' +
          '<circle class="halo" r="15"/><path class="star" d="' + STAR + '"/><circle class="hit" r="22"/>' +
          '<text class="hub-label" x="' + dx + '" y="' + dy + '" text-anchor="' + anchor + '">' + esc(d.short) + '</text></g>';
      });

      var center = '<g aria-hidden="true"><path class="center-star" d="' + STAR + '" transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(1.7)"/>' +
        '<text class="center-label" x="' + f(cx) + '" y="' + f(cy + 38) + '">BRADFORD</text></g>';

      stage.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Skills network: select a capability to see its technologies">' +
        lines + center + sats + hubsSvg + '</svg>';
      builtW = stage.clientWidth;
    }
    var builtW = 0, rz = 0;
    window.addEventListener('resize', function () {
      if (!mq.matches) return;
      clearTimeout(rz);
      rz = setTimeout(function () {
        if (Math.abs(stage.clientWidth - builtW) > 6) { build(); paint(false); }
      }, 150);
    });

    function markHot() {
      $$('li', panel).forEach(function (li) { li.classList.toggle('is-hot', +li.getAttribute('data-t') === hot); });
    }

    function renderPanel() {
      var d = data[sel];
      panel.classList.remove('swap');
      void panel.offsetWidth;
      panel.classList.add('swap');
      panel.innerHTML =
        '<span class="const-kicker">Capability ' + pad(sel + 1) + ' of ' + pad(data.length) + '</span>' +
        '<h3 class="const-title">' + esc(d.title) + '</h3>' +
        '<p class="const-desc">' + esc(d.desc) + '</p>' +
        '<ul class="const-techs">' + d.techs.map(function (t, j) {
          return '<li data-t="' + j + '"><strong>' + esc(t.name) + '</strong><span>' + esc(t.tip) + '</span></li>';
        }).join('') + '</ul>' +
        '<p class="const-hint">Hover, focus or tap a node to explore.</p>';
      markHot();
    }

    function paint(rebuildPanel) {
      $$('.hub', stage).forEach(function (g) { g.classList.toggle('is-on', +g.getAttribute('data-h') === sel); });
      $$('.sat', stage).forEach(function (g) {
        var on = +g.getAttribute('data-h') === sel;
        g.classList.toggle('is-on', on);
        g.classList.toggle('is-hot', on && +g.getAttribute('data-t') === hot);
      });
      $$('.sat-line, .spoke', stage).forEach(function (l) { l.classList.toggle('is-on', +l.getAttribute('data-h') === sel); });
      rows.forEach(function (r, i) { r.classList.toggle('active', i === sel); });
      if (rebuildPanel) renderPanel(); else markHot();
    }

    function choose(h, t) {
      var changed = h !== sel;
      sel = h;
      hot = typeof t === 'number' ? t : -1;
      paint(changed);
    }

    stage.addEventListener('click', function (e) {
      var g = e.target.closest && e.target.closest('.hub, .sat');
      if (!g) return;
      choose(+g.getAttribute('data-h'), g.classList.contains('sat') ? +g.getAttribute('data-t') : -1);
    });
    stage.addEventListener('keydown', function (e) {
      var g = e.target.closest && e.target.closest('.hub');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(+g.getAttribute('data-h'), -1); }
    });
    stage.addEventListener('focusin', function (e) {
      var g = e.target.closest && e.target.closest('.hub');
      if (g) choose(+g.getAttribute('data-h'), -1);
    });
    if (finePointer) {
      stage.addEventListener('pointerover', function (e) {
        var g = e.target.closest && e.target.closest('.hub, .sat');
        if (!g) return;
        choose(+g.getAttribute('data-h'), g.classList.contains('sat') ? +g.getAttribute('data-t') : -1);
      });
    }
    rows.forEach(function (row, i) {
      row.addEventListener('click', function () { choose(i, -1); });
      // keyboard access for the card itself (chips inside keep their own focus)
      row.setAttribute('tabindex', '0');
      row.addEventListener('keydown', function (e) {
        if (e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(i, -1); }
      });
    });

    build();
    paint(true);
    var onChange = function () { build(); paint(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);

    if (reduceMotion || !('IntersectionObserver' in window)) {
      root.classList.add('is-in');
    } else {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { root.classList.add('is-in'); io.disconnect(); }
      }, { threshold: 0.25 });
      io.observe(root);
    }
  })();
  /* ------------------------------------------------------------------
     Project card workflow previews: sequential step highlight
     (runs on hover/focus; also once in view so touch devices see it)
     ------------------------------------------------------------------ */
  (function initWorkflowPreviews() {
    var cards = $$('.project-card-editorial');
    cards.forEach(function (card) {
      if (!$('.card-edge', card)) {
        var edge = doc.createElement('span');
        edge.className = 'card-edge';
        edge.setAttribute('aria-hidden', 'true');
        card.appendChild(edge);
      }
      $$('.bp-step', card).forEach(function (s, i) { s.style.setProperty('--si', i); });
      $$('.bp-arrow', card).forEach(function (a, i) {
        a.style.setProperty('--ai', i);
        a.setAttribute('aria-hidden', 'true'); // decorative connector
      });
    });
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        en.target.classList.toggle('is-seen', en.isIntersecting);
      });
    }, { threshold: 0.25 });
    cards.forEach(function (c) { io.observe(c); });
  })();



  /* ------------------------------------------------------------------
     Career journey: scroll-driven spine + milestones that light up
     ------------------------------------------------------------------ */
  (function initJourney() {
    var stream = $('.timeline-stream');
    if (!stream) return;
    var nodes = $$('.timeline-node', stream);
    if (reduceMotion) {
      stream.style.setProperty('--fill', '1');
      nodes.forEach(function (n) { n.classList.add('is-lit'); });
      return;
    }
    var ticking = false;
    function update() {
      ticking = false;
      var line = window.innerHeight * 0.62;
      var r = stream.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (line - r.top) / Math.max(1, r.height)));
      stream.style.setProperty('--fill', p.toFixed(4));
      nodes.forEach(function (n) {
        if (!n.classList.contains('is-lit') && n.getBoundingClientRect().top < line) n.classList.add('is-lit');
      });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* ------------------------------------------------------------------
     Chapter navigation: side rail (wide screens) + active state mirrored
     to the mobile drawer and aria-current
     ------------------------------------------------------------------ */
  (function initRail() {
    var menu = $('#navLinks');
    if (!menu) return;
    var links = $$('.nav-item', menu);
    if (!links.length) return;

    var rail = doc.createElement('nav');
    rail.className = 'chapter-rail';
    rail.setAttribute('aria-label', 'Chapters');
    links.forEach(function (a) {
      var dot = doc.createElement('a');
      dot.className = 'rail-dot';
      dot.href = a.getAttribute('href');
      dot.setAttribute('aria-label', a.textContent.trim());
      var lab = doc.createElement('span');
      lab.className = 'rail-label';
      lab.textContent = a.textContent.trim();
      dot.appendChild(lab);
      dot.appendChild(doc.createElement('i'));
      rail.appendChild(dot);
    });
    doc.body.appendChild(rail);

    var dots = $$('.rail-dot', rail);
    var drawer = $$('.drawer-link');
    function sync() {
      var active = $('.nav-item.active', menu);
      var href = active ? active.getAttribute('href') : null;
      links.forEach(function (a) {
        if (a === active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
      dots.forEach(function (d) {
        var on = d.getAttribute('href') === href;
        d.classList.toggle('is-active', on);
        if (on) d.setAttribute('aria-current', 'location'); else d.removeAttribute('aria-current');
      });
      drawer.forEach(function (d) { d.classList.toggle('active', d.getAttribute('href') === href); });
    }
    new MutationObserver(sync).observe(menu, { attributes: true, subtree: true, attributeFilter: ['class'] });
    sync();
  })();

  /* ------------------------------------------------------------------
     Gallery cards: keyboard access
     ------------------------------------------------------------------ */
  $$('.film-still-card').forEach(function (c) {
    c.setAttribute('tabindex', '0');
    c.setAttribute('role', 'button');
    c.setAttribute('aria-label', 'Open photo');
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); }
    });
  });

  // Marked last: CSS that collapses/hides content only applies once every
  // interactive piece above has initialised successfully.
  doc.documentElement.classList.add('enhanced');
})();
