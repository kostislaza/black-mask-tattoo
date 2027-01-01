let currentLang = 'el';

function toggleLang() {
  currentLang = currentLang === 'el' ? 'en' : 'el';
  try { localStorage.setItem('bm_lang', currentLang); } catch (e) {}
  applyLang(currentLang);
  const flag = document.getElementById('lang-flag');
  if (currentLang === 'en') {
    flag.src = 'https://flagcdn.com/w40/gr.png';
    flag.alt = 'Ελληνικά';
  } else {
    flag.src = 'https://flagcdn.com/w40/gb.png';
    flag.alt = 'English';
  }
}

const translations = {
  el: {
    about_title: 'Behind the Mask',
    about_text: '<span class="about-lead">Πίσω από τη μάσκα βρίσκονται καλλιτέχνες με πιστοποιημένη κατάρτιση και πολυετή εμπειρία στην τέχνη του τατουάζ.</span><span class="about-line">Το <strong>Black Mask Tattoo Studio</strong></span> στην Περαία Θεσσαλονίκης, με 5★ από 150+ κριτικές στη Google, ξεχωρίζει για τον επαγγελματισμό και την προσοχή στη λεπτομέρεια. Σε βοηθάμε να βρεις το σχέδιο που σου ταιριάζει και δουλεύουμε μαζί επάνω στην ιδέα σου από το πρώτο σκίτσο μέχρι το τελικό αποτέλεσμα, σε ένα φιλικό και άνετο περιβάλλον. Αν είσαι λάτρης του τατουάζ, <span class="about-keep">σε προσκαλούμε να ζήσεις</span> <span class="about-line about-slogan">την απόλυτη εμπειρία του τατουάζ</span>',
    gallery_title: 'Οι Καλλιτέχνες μας',
    phone_label: 'Τηλέφωνο',
    address_label: 'Διεύθυνση',
    address_text: 'Αμπελοκήπων 21, 1ος Όροφος, Περαία 570 19',
    hours_label: 'Ώρες',
    hour_time: '09:00–21:00',
    mon: 'Δευτέρα', tue: 'Τρίτη', wed: 'Τετάρτη',
    thu: 'Πέμπτη', fri: 'Παρασκευή', sat: 'Σάββατο', sun: 'Κυριακή',
  },
  en: {
    about_title: 'Behind the Mask',
    about_text: '<span class="about-lead">Behind the mask are artists with certified training and years of experience in the art of tattooing.</span><strong class="about-line">Black Mask Tattoo Studio</strong> in Perea, Thessaloniki, rated 5★ from 150+ Google reviews, stands out for its professionalism and attention to detail. We help you find the design that suits you and work on it with you from the first sketch to the final result, in a friendly and relaxed setting. If you love tattoos, <span class="about-keep">we invite you to live</span> <span class="about-line about-slogan">The Ultimate Tattoo Experience</span>',
    gallery_title: 'Our Artists',
    phone_label: 'Phone',
    address_label: 'Address',
    address_text: '21 Ampelokypon St., 1st Floor, Perea 570 19',
    hours_label: 'Hours',
    hour_time: '09:00–21:00',
    mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday',
    thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday',
  }
};

function get(id) { return document.getElementById(id); }

function applyLang(lang) {
  const t = translations[lang];
  get('about-title').textContent = t.about_title;
  get('about-text').innerHTML = t.about_text;
  get('gallery-title').textContent = t.gallery_title;
  get('phone-label').textContent = t.phone_label;
  get('address-label').textContent = t.address_label;
  get('address-text').textContent = t.address_text;
  get('hours-label').textContent = t.hours_label;
  get('day-mon').textContent = t.mon;
  get('day-tue').textContent = t.tue;
  get('day-wed').textContent = t.wed;
  get('day-thu').textContent = t.thu;
  get('day-fri').textContent = t.fri;
  get('day-sat').textContent = t.sat;
  get('day-sun').textContent = t.sun;
  document.querySelectorAll('.hour-time').forEach(el => el.textContent = t.hour_time);
  get('hero-title').textContent = lang === 'en' ? 'Tattoo Studio in Perea, Thessaloniki' : 'Tattoo Studio στην Περαία Θεσσαλονίκης';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (!(key in i18nEl)) i18nEl[key] = el.innerHTML;
    el.innerHTML = lang === 'en' ? (i18nEn[key] || i18nEl[key]) : i18nEl[key];
  });
}

// Greek texts are read from the page itself; English versions below.
const i18nEl = {};
const i18nEn = {
  nav_about: 'Behind the Mask',
  nav_artists: 'Our Artists',
  nav_styles: 'Choose Your Style',
  nav_merch: 'Merch',
  nav_faq: 'FAQ',
  nav_contact: 'Contact',
  artist_kostis_bio: 'A distinction graduate of the School of Fine Arts at Aristotle University of Thessaloniki with a master’s degree in Printmaking, he specialises in the art of tattooing with 6+ years of experience.',
  artist_giannis_bio: 'A graduate of the certified “Dermatostixia – Body Tattooing” training programme at KDVM2 DELTA Thessaloniki, he specialises in the art of tattooing with 8+ years of experience.',
  styles_title: 'Choose Your Style',
  styles_intro: 'Choose the style that suits you and we will bring your idea to its best version with a<span class="intro-line">custom tattoo design.</span>',
  style_fineline: 'Thin, clean lines for subtle, elegant designs.',
  style_lettering: 'Names, dates and quotes in lettering designed for you.',
  style_minimal: 'Simple, small designs with a clean result.',
  style_blackwork: 'Bold black ink, graphic and geometric patterns.',
  style_neotrad: 'Bold outlines, depth and black & grey shading.',
  style_japanese: 'Dragons, waves, koi and classic Japanese motifs.',
  style_oldschool: 'Classic traditional designs with clean, bold lines in black.',
  style_realism: 'Realistic designs and portraits with fine detail.',
  faq_title: 'FAQ',
  faq_q1: 'How do I book a tattoo appointment?',
  faq_a1: 'Call or WhatsApp us at <a href="tel:+306981647973">+30 698 164 7973</a> or send a DM on Instagram <a href="https://www.instagram.com/black_mask_tattoo_studio/" target="_blank" rel="noopener">@black_mask_tattoo_studio</a>. Send us your idea, the placement and the approximate size.',
  faq_q2: 'How much does a tattoo cost?',
  faq_a2: 'The price depends on the size, the level of detail and the placement. Send us your idea and we will give you the price before you book.',
  faq_q3: 'Are you open on Sundays?',
  faq_a3: 'Yes. We are open every day, including Sunday, 09:00–21:00, by appointment.',
  faq_q4: 'Where is the studio?',
  faq_a4: '21 Ampelokipon St., 1st floor, Perea, Thessaloniki 570 19. We welcome clients from all over Thessaloniki, as well as visitors from abroad.',
  faq_q5: 'Can you design my own tattoo?',
  faq_a5: 'Yes. We can create a design from scratch for you or adapt a design you already like, depending on what you want.',
  faq_q6: 'What do I do after my tattoo?',
  faq_a6: 'After every session we give you aftercare instructions for proper healing and we are here for anything you need.',
  faq_q7: 'What hygiene standards do you follow?',
  faq_a7: 'We follow strict hygiene standards with sterilised equipment in every session.',
  faq_q8: 'Do you speak English?',
  faq_a8: 'Yes. We speak Greek and English and welcome many clients visiting Thessaloniki from abroad.',
  bar_call: 'Call',
  consent_text: 'We use Google cookies for ad measurement.',
  consent_no: 'No',
  consent_yes: 'Accept',
  foot_addr: '21 Ampelokypon St., Perea, Thessaloniki 570 19'
};

function toggleMenu() {
  const open = !get('site-menu').classList.contains('open');
  get('site-menu').classList.toggle('open', open);
  get('menu-toggle').classList.toggle('open', open);
  get('menu-toggle').setAttribute('aria-expanded', open);
  get('site-menu').setAttribute('aria-hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
}
function closeMenu() { if (get('site-menu').classList.contains('open')) toggleMenu(); }
// Escape κλείνει το μενού (υπολογιστής)
document.addEventListener('keydown', function (e) {
  if ((e.key === 'Escape' || e.key === 'Esc') && get('site-menu').classList.contains('open')) { closeMenu(); get('menu-toggle').focus(); }
});


// Θυμάται την επιλογή γλώσσας (και για τις σελίδες στυλ/merch)
(function () {
  var saved = 'el';
  try { saved = localStorage.getItem('bm_lang') || 'el'; } catch (e) {}
  if (saved === 'en' && currentLang !== 'en') toggleLang();
})();

// Άνοιγμα σελίδων στυλ/merch από την αρχή: η αρχική πάει στην κορυφή (κρυμμένα) πριν φύγει,
// ώστε ο browser του κινητού (iPhone/Opera) να μη μεταφέρει τη θέση κύλισης στη νέα σελίδα.
// Στο «πίσω» επιστρέφει πάντα στην κάρτα που πατήθηκε (όχι σε pixel, που μετακινούνται).
(function () {
  try { history.scrollRestoration = 'manual'; } catch (err) {}
  var root = document.documentElement;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.style-card[href], a.merch-card[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    e.preventDefault();
    try { sessionStorage.setItem('bm_home_card', a.getAttribute('href')); } catch (err) {}
    document.body.style.transition = 'opacity .12s';
    document.body.style.opacity = '0';
    setTimeout(function () {
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      location.href = a.href;
    }, 120);
  });
  // Πού πρέπει να σταθεί η σελίδα: (1) ανανέωση → εκεί που ήταν, (2) πίσω από φάκελο → η κάρτα, (3) #ενότητα → η ενότητα.
  function restore(e) {
    var body = document.body, st = window.__bmRestore || {}, href = null;
    window.__bmRestore = null;
    try { href = sessionStorage.getItem('bm_home_card'); } catch (err) {}
    var target = null, y = null, block = 'center';
    if (st.y != null && !(e && e.persisted)) y = parseInt(st.y, 10) || 0;
    else if (href) target = document.querySelector('a.style-card[href="' + href + '"], a.merch-card[href="' + href + '"]');
    if (y === null && !target && st.hash && st.hash.length > 1) {
      try { target = document.querySelector(st.hash); block = 'start'; } catch (err) {}
    }
    if (y === null && !target) { body.style.opacity = ''; root.classList.remove('bm-returning'); try { sessionStorage.removeItem('bm_home_card'); } catch (err) {} return; }
    body.style.transition = 'none';
    body.style.opacity = '0';
    root.classList.remove('bm-returning');
    root.style.scrollBehavior = 'auto';
    var t0 = Date.now();
    (function step() {
      if (y !== null) window.scrollTo(0, y); else target.scrollIntoView({ block: block });
      var t = Date.now() - t0;
      if (t < 350 || (document.readyState !== 'complete' && t < 1500)) { requestAnimationFrame(step); return; }
      root.style.scrollBehavior = '';
      body.style.transition = 'opacity .15s';
      body.style.opacity = '';
      try { sessionStorage.removeItem('bm_home_card'); } catch (err) {}
    })();
  }
  window.addEventListener('pageshow', restore);
  // Κρατάει τη θέση για την ανανέωση (pull-to-refresh)
  window.addEventListener('pagehide', function () {
    try { if (!sessionStorage.getItem('bm_home_card')) sessionStorage.setItem('bm_home_y', String(window.pageYOffset)); } catch (err) {}
  });
  // Τα κλικ στο μενού/βελάκια δεν αφήνουν #ενότητα στη διεύθυνση (αλλιώς η ανανέωση πηδάει εκεί)
  window.addEventListener('hashchange', function () {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (err) {}
  });
})();
