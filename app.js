// Portfolio v8.1 — shared by index.html, certificates.html, projects.html.
// Blank-page fix: content is visible by default in CSS. This script only hides
// .reveal elements AFTER load (html.js), reveals them on scroll, and forces
// everything visible after 1.5s — so a JS/observer failure can never leave a blank page.
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var yr = document.getElementById('yr');
  if (yr) { yr.textContent = new Date().getFullYear(); }

  var nav = document.getElementById('nav');
  var bar = document.getElementById('progress');
  function onScroll() {
    if (nav) { nav.classList.toggle('scrolled', window.scrollY > 24); }
    if (bar) {
      var h = document.documentElement;
      var max = h.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // v8.1: on phones (small width) and touch devices, animations are OFF —
  // no fade/slide reveal, no counting numbers. Text is fully visible at once,
  // so fast scrolling can never show faint, overlapping or half-counted text.
  // Desktop keeps the animations.
  var smallScreen = window.matchMedia('(max-width: 760px)').matches ||
                    window.matchMedia('(pointer: coarse)').matches;

  // Soft glow follows the cursor in the hero (desktop pointers only).
  var glow = document.getElementById('glow');
  if (glow) {
    if (window.matchMedia('(pointer:fine)').matches) {
      window.addEventListener('mousemove', function (e) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = Math.min(e.clientY, window.innerHeight) + 'px';
      }, { passive: true });
    } else { glow.style.display = 'none'; }
  }

  // Scroll reveal, with a gentle stagger between siblings.
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function revealAll() {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
  if (smallScreen) {
    revealAll();
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = ((i % 3) * 0.08) + 's';
      io.observe(el);
    });
  } else {
    revealAll();
  }
  // Fallback: never leave content hidden.
  setTimeout(revealAll, 1500);

  // Animated counters (respect reduced motion: jump straight to final value).
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion || smallScreen || !target) { el.textContent = target + suffix; return; }
    var start = performance.now(), dur = 1400;
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) { requestAnimationFrame(tick); }
    }
    requestAnimationFrame(tick);
  }
  var counts = Array.prototype.slice.call(document.querySelectorAll('.count'));
  if (smallScreen) {
    counts.forEach(animateCount);
  } else if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counts.forEach(function (el) { cio.observe(el); });
  } else {
    counts.forEach(animateCount);
  }
  setTimeout(function () {
    counts.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      if (el.textContent === '0' || el.textContent === '') { el.textContent = target + suffix; }
    });
  }, 3000);

  // Certificate filters (certificates.html only).
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        document.querySelectorAll('.cert-card, .cert-group').forEach(function (el) {
          var cat = el.getAttribute('data-cat');
          var show = (f === 'all') || (cat === f) || (cat === 'all');
          el.classList.toggle('hidden', !show);
        });
      });
    });
  }
})();
