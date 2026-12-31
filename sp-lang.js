/* Οι σελίδες στυλ ανοίγουν πάντα από την αρχή, όποια κι αν ήταν η θέση στην αρχική (iPhone/Opera κρατούσαν την κύλιση) */
(function () {
  if (location.hash) return;
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  var root = document.documentElement, stop = false, t0 = Date.now();
  root.style.scrollBehavior = 'auto';
  function top() { if (!stop && (window.pageYOffset || root.scrollTop)) { window.scrollTo(0, 0); root.scrollTop = 0; document.body && (document.body.scrollTop = 0); } }
  function user() { stop = true; }
  ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (ev) { window.addEventListener(ev, user, { passive: true, once: true }); });
  (function loop() { top(); if (!stop && Date.now() - t0 < 2500) requestAnimationFrame(loop); })();
  document.addEventListener('DOMContentLoaded', top);
  window.addEventListener('load', function () { top(); setTimeout(top, 50); setTimeout(top, 300); });
  window.addEventListener('pageshow', function () { stop = false; t0 = Date.now(); top(); setTimeout(top, 50); });
})();

/* Αγγλικά στις σελίδες στυλ/merch όταν ο επισκέπτης έχει διαλέξει English στην αρχική (localStorage bm_lang) */
(function () {
  var lang = 'el';
  try { lang = localStorage.getItem('bm_lang') || 'el'; } catch (e) {}
  if (lang !== 'en') return;
  document.documentElement.lang = 'en';
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  each('[data-en]', function (el) { el.textContent = el.getAttribute('data-en'); });
  each('.sp-btn-call, .contact-bar-call span', function (el) { el.textContent = 'Call'; });
  each('.sp-addr', function (el) { el.textContent = 'Black Mask Tattoo Studio · 21 Ampelokypon St., Perea (Peraia), Thessaloniki · Every day 09:00–21:00, by appointment'; });
  each('.foot-addr', function (el) { el.textContent = '21 Ampelokypon St., Perea (Peraia), Thessaloniki 570 19'; });
  each('#consent-banner p', function (el) { el.textContent = 'We use Google cookies for ad measurement.'; });
  each('#consent-decline', function (el) { el.textContent = 'No'; });
  each('#consent-accept', function (el) { el.textContent = 'Accept'; });
  var aria = {
    'Πίσω στα στυλ': 'Back to styles', 'Πίσω στην αρχική': 'Back to home', 'Επικοινωνία': 'Contact',
    'Κλείσιμο': 'Close', 'Προηγούμενη φωτογραφία': 'Previous photo', 'Επόμενη φωτογραφία': 'Next photo'
  };
  each('[aria-label]', function (el) {
    var v = el.getAttribute('aria-label');
    if (aria[v]) el.setAttribute('aria-label', aria[v]);
  });
})();
