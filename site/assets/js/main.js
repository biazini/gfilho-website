// guilhermefilho.com: footer year, theme switch and the section index highlight.
// The page works without this script; it only adds orientation cues.
(function () {
  'use strict';

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  // Light/dark switch. Until the visitor picks one, the page follows the OS setting (CSS media
  // query); a click saves the opposite of the theme on screen, and theme.js restores it next time.
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    var root = document.documentElement;
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)');
    var bars = document.querySelectorAll('meta[name="theme-color"]');
    var shown = function () { return root.getAttribute('data-theme') || (prefersLight.matches ? 'light' : 'dark'); };
    var paint = function () {
      var mode = shown();
      var label = mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      toggle.setAttribute('data-mode', mode);
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      // keep the browser bar in step with an explicit choice
      if (root.hasAttribute('data-theme')) {
        for (var i = 0; i < bars.length; i++) bars[i].setAttribute('content', mode === 'dark' ? '#0B111C' : '#F3F5F8');
      }
    };
    toggle.addEventListener('click', function () {
      var next = shown() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* not saved: applies to this page only */ }
      paint();
    });
    if (prefersLight.addEventListener) prefersLight.addEventListener('change', paint);
    paint();
    toggle.hidden = false;
  }

  // Section index (home page, wide screens): mark the section being read.
  var index = document.querySelector('.index');
  if (!index) return;
  var links = Array.prototype.slice.call(index.querySelectorAll('a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);
  if (!sections.length) return;

  var currentId = null;
  function setCurrent(id) {
    if (id === currentId) return;
    currentId = id;
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  // After a click the target may sit near the bottom and never reach the reading line,
  // so hold the clicked item for a moment instead of letting the scroll position decide.
  var lockUntil = 0;
  var ticking = false;
  function update() {
    ticking = false;
    if (Date.now() < lockUntil) return;
    var line = window.innerHeight * 0.33;
    var current = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) current = sections[i];
    }
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && window.scrollY > 0) current = sections[sections.length - 1];
    setCurrent(current.id);
  }
  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }

  index.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    setCurrent(a.getAttribute('href').slice(1));
    lockUntil = Date.now() + 900;
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  if (document.readyState === 'complete') onScroll();
  else window.addEventListener('load', onScroll, { once: true });
})();
