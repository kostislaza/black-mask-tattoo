/* Lightbox των σελίδων στυλ: επόμενη/προηγούμενη με σύρσιμο, βελάκια ή πάτημα,
   ζουμ ΜΟΝΟ πάνω στη φωτογραφία (δύο δάχτυλα ή διπλό πάτημα), ποτέ μικρότερη από το φυσικό μέγεθος. */
(function () {
  var lb = document.getElementById('lightbox');
  if (!lb) return;
  var im = lb.querySelector('img'), cnt = lb.querySelector('.lb-count');
  var works = Array.prototype.slice.call(document.querySelectorAll('.work'));
  var cur = 0;
  var MAX = 4;

  // --- ζουμ
  var s = 1, tx = 0, ty = 0;
  function apply(anim) {
    im.style.transition = anim ? 'transform .2s ease' : 'none';
    im.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0) scale(' + s + ')';
  }
  function clamp() {
    var w = im.offsetWidth, h = im.offsetHeight;
    var mx = Math.max(0, (w * s - w) / 2), my = Math.max(0, (h * s - h) / 2);
    tx = Math.min(mx, Math.max(-mx, tx));
    ty = Math.min(my, Math.max(-my, ty));
  }
  function reset(anim) { s = 1; tx = 0; ty = 0; apply(anim); }
  function zoomAt(ns, cx, cy, anim) {
    // κρατά σταθερό το σημείο (cx, cy) της οθόνης
    var r = im.getBoundingClientRect();
    var ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    var k = ns / s;
    tx = tx - ox * (k - 1); ty = ty - oy * (k - 1);
    s = ns; clamp(); apply(anim);
  }

  // --- πλοήγηση
  function show(i) {
    cur = (i + works.length) % works.length;
    var a = works[cur];
    reset(false);
    im.src = a.getAttribute('href'); im.alt = a.dataset.alt || '';
    cnt.textContent = (cur + 1) + ' / ' + works.length;
    var n = new Image(); n.src = works[(cur + 1) % works.length].getAttribute('href');
  }
  function open(i) { show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { lb.hidden = true; reset(false); im.removeAttribute('src'); document.body.style.overflow = ''; }
  works.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(i); });
  });
  lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
  lb.querySelector('.lb-close').addEventListener('click', function (e) { e.stopPropagation(); close(); });

  // --- ποντίκι (υπολογιστής): πάτημα στη φωτογραφία = επόμενη, στο φόντο = κλείσιμο
  var lastTouch = 0;
  im.addEventListener('click', function (e) { e.stopPropagation(); if (Date.now() - lastTouch > 800) show(cur + 1); });
  lb.addEventListener('click', function () { if (Date.now() - lastTouch > 800) close(); });

  // --- αφή (κινητό)
  var mode = null, x0, y0, t0, tx0, ty0, s0, d0, moved = false, lastTap = 0, tapTimer = null;
  function dist(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
  function mid(t) { return { x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 }; }
  function onControl(e) { return e.target.closest && e.target.closest('.lb-nav, .lb-close'); }

  lb.addEventListener('touchstart', function (e) {
    lastTouch = Date.now();
    if (onControl(e)) { mode = null; return; }
    if (e.touches.length >= 2) {
      mode = 'pinch'; s0 = s; d0 = dist(e.touches); var m = mid(e.touches); x0 = m.x; y0 = m.y; tx0 = tx; ty0 = ty;
      if (tapTimer) { clearTimeout(tapTimer); tapTimer = null; }
      return;
    }
    if (mode === 'pinch') return;
    mode = 'one'; moved = false;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); tx0 = tx; ty0 = ty;
  }, { passive: true });

  lb.addEventListener('touchmove', function (e) {
    if (lb.hidden) return;
    e.preventDefault(); // όχι ζουμ/κύλιση της σελίδας πίσω από τη φωτογραφία
    if (mode === 'pinch' && e.touches.length >= 2) {
      var ns = Math.min(MAX, Math.max(1, s0 * dist(e.touches) / d0));
      var m = mid(e.touches);
      // ζουμ γύρω από το κέντρο των δαχτύλων + μετακίνηση μαζί τους
      var r = im.getBoundingClientRect();
      var cx = r.left + r.width / 2 - tx, cy = r.top + r.height / 2 - ty; // κέντρο χωρίς μετακίνηση
      var k = ns / s0;
      tx = (tx0 - (x0 - cx)) * k + (x0 - cx) + (m.x - x0);
      ty = (ty0 - (y0 - cy)) * k + (y0 - cy) + (m.y - y0);
      s = ns; clamp(); apply(false);
      return;
    }
    if (mode === 'one') {
      var dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
      if (s > 1) { tx = tx0 + dx; ty = ty0 + dy; clamp(); apply(false); }
    }
  }, { passive: false });

  lb.addEventListener('touchend', function (e) {
    lastTouch = Date.now();
    if (mode === 'pinch') {
      if (e.touches.length === 0) { mode = null; if (s < 1.05) reset(true); }
      return;
    }
    if (mode !== 'one') return;
    mode = null;
    var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if (s > 1) {
      if (!moved && Date.now() - t0 < 300) handleTap(t, e.target);
      return; // μεγεθυμένη: το σύρσιμο μετακινεί τη φωτογραφία, δεν αλλάζει
    }
    if (moved) {
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1));
      return;
    }
    if (Date.now() - t0 < 300) handleTap(t, e.target);
  });

  function handleTap(t, target) {
    var now = Date.now();
    if (now - lastTap < 300) { // διπλό πάτημα: ζουμ / επιστροφή
      lastTap = 0;
      if (tapTimer) { clearTimeout(tapTimer); tapTimer = null; }
      if (s > 1) reset(true); else zoomAt(2.5, t.clientX, t.clientY, true);
      return;
    }
    lastTap = now;
    if (s > 1) return; // σε ζουμ το μονό πάτημα δεν κάνει τίποτα
    var onImg = target === im;
    tapTimer = setTimeout(function () {
      tapTimer = null;
      if (onImg) show(cur + 1); else close();
    }, 300);
  }

  // iOS: κλείδωμα του ζουμ της σελίδας όσο είναι ανοιχτή η φωτογραφία
  ['gesturestart', 'gesturechange'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (!lb.hidden) e.preventDefault(); }, { passive: false });
  });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'ArrowLeft') show(cur - 1);
  });
})();
