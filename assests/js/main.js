(function () {
  'use strict';

  var WA_NUMBER = '919543813232';
  var WA_BASE = 'https://wa.me/' + WA_NUMBER + '?text=';

  /* Logo fallback: if assets/logo.png is missing, use the SVG badge */
  document.querySelectorAll('img[data-logo]').forEach(function (img) {
    img.addEventListener('error', function () {
      if (img.getAttribute('src') !== '/assets/logo.svg') img.setAttribute('src', '/assets/logo.svg');
    }, { once: true });
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event('error'));
  });

  /* Pre-filled WhatsApp links: <a data-wa="message"> */
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', WA_BASE + encodeURIComponent(el.getAttribute('data-wa')));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  /* Mobile nav */
  var toggle = document.getElementById('nav-toggle');
  var mobileNav = document.getElementById('nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Scroll-to-top button */
  var topBtn = document.getElementById('scroll-top');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('show', window.scrollY > 300);
    }, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* 3-step routine matcher */
  var form = document.getElementById('matcher');
  if (form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll('.step'));
    var bars = Array.prototype.slice.call(form.querySelectorAll('.progress span'));
    var back = document.getElementById('m-back');
    var next = document.getElementById('m-next');
    var send = document.getElementById('m-send');
    var hint = document.getElementById('m-hint');
    var summary = document.getElementById('m-summary');
    var current = 0;

    function choice(name) {
      var el = form.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : '';
    }

    function buildMessage() {
      return 'Hi Sangupoo! I would like a personalised routine.\n' +
        'Focus area: ' + choice('focus') + '\n' +
        'Skin/Hair type & concern: ' + choice('concern') + '\n' +
        'Brand preference: ' + choice('brand') + '\n' +
        'Please suggest my 3-step routine.';
    }

    function render() {
      steps.forEach(function (s, i) { s.classList.toggle('active', i === current); });
      bars.forEach(function (b, i) { b.classList.toggle('active', i <= current); });
      back.hidden = current === 0;
      var last = current === steps.length - 1;
      next.hidden = last;
      send.hidden = !last;
      hint.textContent = '';
      if (last) {
        summary.innerHTML = '';
        [['Focus area', 'focus'], ['Type & concern', 'concern'], ['Brand preference', 'brand']].forEach(function (p) {
          var dt = document.createElement('dt'); dt.textContent = p[0];
          var dd = document.createElement('dd'); dd.textContent = choice(p[1]);
          summary.appendChild(dt); summary.appendChild(dd);
        });
      }
    }

    next.addEventListener('click', function () {
      var names = ['focus', 'concern', 'brand'];
      if (!choice(names[current])) { hint.textContent = 'Please pick one option to continue.'; return; }
      current += 1;
      render();
    });
    back.addEventListener('click', function () { current = Math.max(0, current - 1); render(); });
    send.addEventListener('click', function () {
      if (!choice('brand')) { hint.textContent = 'Please pick a brand preference.'; return; }
      window.open(WA_BASE + encodeURIComponent(buildMessage()), '_blank', 'noopener');
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    render();
  }

  /* Auto-redirect splash pages: <body data-redirect="url" data-delay="1200"> */
  var target = document.body.getAttribute('data-redirect');
  if (target) {
    var delay = parseInt(document.body.getAttribute('data-delay'), 10) || 1200;
    setTimeout(function () { window.location.replace(target); }, delay);
  }
})();
