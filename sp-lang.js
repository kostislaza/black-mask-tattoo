/* Οι σελίδες στυλ ανοίγουν πάντα από την αρχή (το Safari/iPhone κρατούσε τη θέση κύλισης της αρχικής) */
(function () {
  var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  if (nav.type === 'back_forward' || location.hash) return;
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  function top() { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
  top();
  window.addEventListener('load', top);
  window.addEventListener('pageshow', function (e) { if (!e.persisted) top(); });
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
  each('.sp-addr', function (el) { el.textContent = 'Black Mask Tattoo Studio · 21 Ampelokypon St., Peraia, Thessaloniki · Every day 09:00–21:00, by appointment'; });
  each('.foot-addr', function (el) { el.textContent = '21 Ampelokypon St., Peraia, Thessaloniki 570 19'; });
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
