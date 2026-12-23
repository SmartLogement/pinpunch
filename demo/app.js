/* PinPunch demo: a static, browser-only demo of a PIN time clock for field crews.
   All data is made up and kept in this browser (localStorage). Nothing is sent anywhere. */
(function () {
  'use strict';

  var STORE = 'pinpunch-demo-v2';
  var LANG_KEY = 'pinpunch-lang';
  var RADIUS_M = 150;

  // ---------- Text in English and French ----------
  var T = {
    en: {
      banner: 'Demo with made-up people and sites. Data stays in this browser only.',
      back: 'Back to PinPunch',
      sub: 'Hours log',
      welcome: 'Welcome',
      welcomeSub: 'Pick your name and enter your PIN to log your hours.',
      yourName: 'Your name',
      namePh: 'Type your name (first 3 letters)',
      yourPin: 'Your PIN',
      cont: 'Continue',
      forgot: 'Forgot your PIN? Tap to notify your manager',
      forgotToast: 'In the real app, your manager gets an email right away.',
      ownerLink: 'Owner dashboard',
      demoPins: 'Demo PINs',
      demoPinsSub: 'Use any of these to try it.',
      owner: 'Owner',
      pickName: 'Pick your name from the list first.',
      wrongPin: 'That PIN doesn\u2019t match. Check the demo PINs below.',
      ownerTitle: 'Owner dashboard',
      ownerSub: 'Enter the owner PIN to see your team\u2019s hours.',
      ownerPin: 'Owner PIN',
      backToStaff: 'Back to staff sign-in',
      hi: 'Hi {name}',
      signOut: 'Sign out',
      punchTitle: 'Punch in at your site',
      punchSub: 'Pick the site you\u2019re at. Your phone checks that you\u2019re there.',
      site: 'Work site',
      punchIn: 'Punch in',
      punchOut: 'Punch out',
      checking: 'Checking your location\u2026',
      atSite: 'You\u2019re at {site}',
      atSiteSub: '{dist} from the site. Your shift has started.',
      offSite: 'You\u2019re not at {site}',
      offSiteSub: 'Your phone says you\u2019re {dist} away. You need to be within {radius} m.',
      tryAgain: 'Try again',
      punchAnyway: 'Punch in anyway (your manager will see it\u2019s off-site)',
      locOff: 'Location is turned off',
      locOffSub: 'Allow location for this site in your phone or browser settings, then try again.',
      locFail: 'Couldn\u2019t find your location',
      locFailSub: 'Move near a window or outside and try again.',
      punchNoLoc: 'Punch in without location (flagged for your manager)',
      onShift: 'On shift at {site}',
      since: 'Since {time}',
      breakMin: 'Break (min)',
      notes: 'Notes',
      notesPh: 'Optional',
      shiftSaved: 'Shift saved: {hours} h at {site}.',
      demoMove: 'Demo: move {site} to where I am',
      demoMoveSub: 'You\u2019re not at our sample sites, so this lets you try the check from anywhere.',
      demoMoved: '{site} now sits at your location. Tap Punch in.',
      manualTitle: 'Forgot to punch? Log hours by hand',
      date: 'Date',
      start: 'Start',
      end: 'End',
      submit: 'Submit hours',
      manualSaved: 'Hours saved: {hours} h.',
      fillAll: 'Fill in the date, site, start and end.',
      myHours: 'My hours this week',
      total: 'Total',
      none: 'Nothing logged yet.',
      atSitePill: 'At site \u00b7 {dist}',
      offSitePill: 'Off-site \u00b7 {dist}',
      noLocPill: 'No location',
      manualPill: 'Typed in',
      openPill: 'On shift',
      tabToday: 'Today',
      tabHours: 'Hours',
      tabTeam: 'Team & PINs',
      tabSites: 'Sites',
      onNow: 'On shift now',
      weekHours: 'Hours this week',
      flagged: 'Flagged this week',
      shiftsWeek: 'Shifts this week',
      nobodyOn: 'Nobody is on shift right now.',
      todayDone: 'Finished today',
      worker: 'Worker',
      all: 'Everyone',
      period: 'Period',
      thisWeek: 'This week',
      lastWeek: 'Last week',
      allTime: 'Last 14 days',
      xlsx: 'Download as Excel',
      xlsxBusy: 'Making your Excel file\u2026',
      xlsxDone: 'Excel timesheet downloaded.',
      xlsxFail: 'Couldn\u2019t make the Excel file. Try the CSV instead.',
      csv: 'Download CSV',
      pin: 'PIN',
      newPin: 'New PIN',
      newPinToast: 'New PIN for {name}: {pin}',
      sitesSub: 'Workers must be within {radius} m of a site to punch in without a flag.',
      moveHere: 'Move to my location',
      reset: 'Reset demo',
      resetToast: 'Demo reset to the sample data.',
      exitOwner: 'Exit dashboard',
      inAt: 'In',
      outAt: 'Out',
      hours: 'Hours',
      footer: 'PinPunch demo',
      siteCol: 'Site',
      checkCol: 'Location check',
      geoNo: 'This browser can\u2019t share its location.'
    },
    fr: {
      banner: 'D\u00e9mo avec des personnes et des sites fictifs. Les donn\u00e9es restent dans ce navigateur.',
      back: 'Retour \u00e0 PinPunch',
      sub: 'Registre des heures',
      welcome: 'Bienvenue',
      welcomeSub: 'Choisissez votre nom et entrez votre NIP pour inscrire vos heures.',
      yourName: 'Votre nom',
      namePh: 'Tapez votre nom (3 premi\u00e8res lettres)',
      yourPin: 'Votre NIP',
      cont: 'Continuer',
      forgot: 'NIP oubli\u00e9? Touchez pour avertir votre gestionnaire',
      forgotToast: 'Dans la vraie appli, votre gestionnaire re\u00e7oit un courriel tout de suite.',
      ownerLink: 'Tableau du propri\u00e9taire',
      demoPins: 'NIP de d\u00e9mo',
      demoPinsSub: 'Utilisez-en un pour essayer.',
      owner: 'Propri\u00e9taire',
      pickName: 'Choisissez d\u2019abord votre nom dans la liste.',
      wrongPin: 'Ce NIP ne correspond pas. Voyez les NIP de d\u00e9mo ci-dessous.',
      ownerTitle: 'Tableau du propri\u00e9taire',
      ownerSub: 'Entrez le NIP du propri\u00e9taire pour voir les heures de l\u2019\u00e9quipe.',
      ownerPin: 'NIP du propri\u00e9taire',
      backToStaff: 'Retour \u00e0 la connexion des employ\u00e9s',
      hi: 'Bonjour {name}',
      signOut: 'D\u00e9connexion',
      punchTitle: 'Pointez \u00e0 votre site',
      punchSub: 'Choisissez le site o\u00f9 vous \u00eates. Votre cellulaire v\u00e9rifie que vous y \u00eates.',
      site: 'Site de travail',
      punchIn: 'Pointer l\u2019arriv\u00e9e',
      punchOut: 'Pointer le d\u00e9part',
      checking: 'V\u00e9rification de votre position\u2026',
      atSite: 'Vous \u00eates \u00e0 {site}',
      atSiteSub: '\u00c0 {dist} du site. Votre quart a commenc\u00e9.',
      offSite: 'Vous n\u2019\u00eates pas \u00e0 {site}',
      offSiteSub: 'Votre cellulaire indique {dist}. Il faut \u00eatre \u00e0 moins de {radius} m.',
      tryAgain: 'R\u00e9essayer',
      punchAnyway: 'Pointer quand m\u00eame (votre gestionnaire verra que c\u2019est hors site)',
      locOff: 'La localisation est d\u00e9sactiv\u00e9e',
      locOffSub: 'Autorisez la localisation pour ce site dans les r\u00e9glages, puis r\u00e9essayez.',
      locFail: 'Position introuvable',
      locFailSub: 'Approchez-vous d\u2019une fen\u00eatre ou sortez, puis r\u00e9essayez.',
      punchNoLoc: 'Pointer sans position (signal\u00e9 au gestionnaire)',
      onShift: 'En quart \u00e0 {site}',
      since: 'Depuis {time}',
      breakMin: 'Pause (min)',
      notes: 'Notes',
      notesPh: 'Facultatif',
      shiftSaved: 'Quart enregistr\u00e9 : {hours} h \u00e0 {site}.',
      demoMove: 'D\u00e9mo : placer {site} \u00e0 ma position',
      demoMoveSub: 'Vous n\u2019\u00eates pas \u00e0 nos sites fictifs, alors ceci permet d\u2019essayer de partout.',
      demoMoved: '{site} est maintenant \u00e0 votre position. Touchez Pointer l\u2019arriv\u00e9e.',
      manualTitle: 'Oubli de pointage? Inscrire les heures \u00e0 la main',
      date: 'Date',
      start: 'D\u00e9but',
      end: 'Fin',
      submit: 'Envoyer les heures',
      manualSaved: 'Heures enregistr\u00e9es : {hours} h.',
      fillAll: 'Remplissez la date, le site, le d\u00e9but et la fin.',
      myHours: 'Mes heures cette semaine',
      total: 'Total',
      none: 'Rien d\u2019inscrit pour l\u2019instant.',
      atSitePill: 'Sur place \u00b7 {dist}',
      offSitePill: 'Hors site \u00b7 {dist}',
      noLocPill: 'Sans position',
      manualPill: '\u00c0 la main',
      openPill: 'En quart',
      tabToday: 'Aujourd\u2019hui',
      tabHours: 'Heures',
      tabTeam: '\u00c9quipe et NIP',
      tabSites: 'Sites',
      onNow: 'En quart maintenant',
      weekHours: 'Heures cette semaine',
      flagged: 'Signal\u00e9s cette semaine',
      shiftsWeek: 'Quarts cette semaine',
      nobodyOn: 'Personne n\u2019est en quart en ce moment.',
      todayDone: 'Termin\u00e9s aujourd\u2019hui',
      worker: 'Employ\u00e9',
      all: 'Tout le monde',
      period: 'P\u00e9riode',
      thisWeek: 'Cette semaine',
      lastWeek: 'Semaine derni\u00e8re',
      allTime: '14 derniers jours',
      xlsx: 'T\u00e9l\u00e9charger en Excel',
      xlsxBusy: 'Cr\u00e9ation du fichier Excel\u2026',
      xlsxDone: 'Feuille de temps Excel t\u00e9l\u00e9charg\u00e9e.',
      xlsxFail: 'Impossible de cr\u00e9er le fichier Excel. Essayez le CSV.',
      csv: 'T\u00e9l\u00e9charger en CSV',
      pin: 'NIP',
      newPin: 'Nouveau NIP',
      newPinToast: 'Nouveau NIP pour {name} : {pin}',
      sitesSub: 'Il faut \u00eatre \u00e0 moins de {radius} m d\u2019un site pour pointer sans signalement.',
      moveHere: 'Placer \u00e0 ma position',
      reset: 'R\u00e9initialiser la d\u00e9mo',
      resetToast: 'D\u00e9mo r\u00e9initialis\u00e9e avec les donn\u00e9es fictives.',
      exitOwner: 'Quitter le tableau',
      inAt: 'Arriv\u00e9e',
      outAt: 'D\u00e9part',
      hours: 'Heures',
      footer: 'D\u00e9mo PinPunch',
      siteCol: 'Site',
      checkCol: 'V\u00e9rification',
      geoNo: 'Ce navigateur ne peut pas partager sa position.'
    }
  };

  // ---------- Sample data ----------
  var WORKERS = [
    { id: 'w1', name: 'Maria Santos', role: { en: 'Personal support worker', fr: 'Pr\u00e9pos\u00e9e aux b\u00e9n\u00e9ficiaires' }, pin: '1010' },
    { id: 'w2', name: 'James Okafor', role: { en: 'Cleaner', fr: 'Pr\u00e9pos\u00e9 \u00e0 l\u2019entretien' }, pin: '2020' },
    { id: 'w3', name: 'Sophie Tremblay', role: { en: 'Electrician', fr: '\u00c9lectricienne' }, pin: '3030' },
    { id: 'w4', name: 'Daniel Nguyen', role: { en: 'Security guard', fr: 'Agent de s\u00e9curit\u00e9' }, pin: '4040' },
    { id: 'w5', name: 'Aisha Rahman', role: { en: 'Landscaper', fr: 'Paysagiste' }, pin: '5050' }
  ];
  var SITES = [
    { id: 's1', name: 'Site 1', area: { en: 'Sample site, downtown', fr: 'Site fictif, centre-ville' }, lat: 43.64530, lng: -79.38060 },
    { id: 's2', name: 'Site 2', area: { en: 'Sample site, midtown', fr: 'Site fictif, centre-nord' }, lat: 43.70660, lng: -79.39850 },
    { id: 's3', name: 'Site 3', area: { en: 'Sample site, east end', fr: 'Site fictif, secteur est' }, lat: 43.77640, lng: -79.23180 },
    { id: 's4', name: 'Site 4', area: { en: 'Sample site, west end', fr: 'Site fictif, secteur ouest' }, lat: 43.58900, lng: -79.64410 }
  ];
  var OWNER_PIN = '0000';

  function seedRand(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function hm(mins) { return pad(Math.floor(mins / 60) % 24) + ':' + pad(mins % 60); }

  function makeSample() {
    var rnd = seedRand(20261223);
    var entries = [];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var plan = { w1: [8 * 60, 7.5], w2: [9 * 60, 6], w3: [7 * 60 + 30, 8], w4: [18 * 60, 8], w5: [7 * 60, 8] };
    WORKERS.forEach(function (w, wi) {
      for (var back = 14; back >= 1; back--) {
        var d = new Date(today); d.setDate(d.getDate() - back);
        var dow = d.getDay();
        if (w.id === 'w4') { if (dow === 1 || dow === 2) continue; } else if (dow === 0 || dow === 6) continue;
        if (rnd() < 0.15) continue;
        var startMin = plan[w.id][0] + Math.round(rnd() * 4 - 2) * 5;
        var lenMin = Math.round(plan[w.id][1] * 60 + (rnd() * 60 - 30));
        var brk = lenMin > 300 ? 30 : 0;
        var site = SITES[(wi + back) % SITES.length];
        var r = rnd();
        var method = 'punch', inCheck = { dist: Math.round(10 + rnd() * 90), ok: true }, outCheck = { dist: Math.round(10 + rnd() * 90), ok: true };
        if (r < 0.08) { method = 'manual'; inCheck = null; outCheck = null; }
        else if (r < 0.13) { inCheck = { dist: Math.round(900 + rnd() * 4000), ok: false }; }
        entries.push({
          id: 'e' + w.id + back, workerId: w.id, siteId: site.id, date: ymd(d),
          start: hm(startMin), end: hm(startMin + lenMin), breakMin: brk, notes: '',
          method: method, inCheck: inCheck, outCheck: outCheck
        });
      }
    });
    // Make sure this week shows one off-site punch and one typed-in entry for the owner to see.
    var latest = function (wid) { return entries.filter(function (e) { return e.workerId === wid; }).slice(-1)[0]; };
    var a5 = latest('w5'); if (a5) { a5.method = 'punch'; a5.inCheck = { dist: 1400, ok: false }; a5.notes = 'Started at the yard, then drove to the site'; }
    var a2 = latest('w2'); if (a2) { a2.method = 'manual'; a2.inCheck = null; a2.outCheck = null; a2.notes = 'Forgot to punch in'; }
    var open = {};
    // Daniel is on an evening post right now, so the owner sees someone on shift.
    var started = new Date(Date.now() - (2 * 60 + 47) * 60000);
    open.w4 = { siteId: 's3', startTs: started.getTime(), inCheck: { dist: 38, ok: true } };
    return {
      workers: WORKERS.map(function (w) { return { id: w.id, name: w.name, role: w.role, pin: w.pin }; }),
      sites: SITES.map(function (s) { return { id: s.id, name: s.name, area: s.area, lat: s.lat, lng: s.lng, radius: RADIUS_M }; }),
      entries: entries, open: open, ownerPin: OWNER_PIN
    };
  }

  // ---------- State ----------
  var db, lang, session = null, view = 'login', ownerTab = 'today', flash = null, filters = { worker: 'all', period: 'all' };
  function load() {
    try { db = JSON.parse(localStorage.getItem(STORE)); } catch (e) { db = null; }
    if (!db || !db.workers || !db.sites) { db = makeSample(); save(); }
    var q = (location.search.match(/[?&]lang=(en|fr)/) || [])[1];
    if (q) { try { localStorage.setItem(LANG_KEY, q); } catch (e) {} }
    lang = q || localStorage.getItem(LANG_KEY) || ((navigator.language || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en');
    try { session = JSON.parse(sessionStorage.getItem(STORE + '-session')); } catch (e) { session = null; }
    if (session) view = session.owner ? 'owner' : 'worker';
  }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(db)); } catch (e) {} }
  function setSession(s) { session = s; if (s) sessionStorage.setItem(STORE + '-session', JSON.stringify(s)); else sessionStorage.removeItem(STORE + '-session'); }

  // ---------- Helpers ----------
  function t(key, vars) {
    var s = (T[lang] && T[lang][key]) || T.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(id) { return document.getElementById(id); }
  function worker(id) { return db.workers.filter(function (w) { return w.id === id; })[0]; }
  function site(id) { return db.sites.filter(function (s) { return s.id === id; })[0]; }
  function loc() { return lang === 'fr' ? 'fr-CA' : 'en-CA'; }
  function fmtDist(m) { if (m == null) return ''; return m >= 1000 ? (m / 1000).toFixed(1).replace('.', lang === 'fr' ? ',' : '.') + ' km' : Math.round(m) + ' m'; }
  function fmtHours(h) { return h.toFixed(2).replace(/0$/, '').replace(/\.0$/, '').replace('.', lang === 'fr' ? ',' : '.'); }
  function fmtTime(hhmm) {
    var p = hhmm.split(':'); var d = new Date(2000, 0, 1, +p[0], +p[1]);
    return d.toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' });
  }
  function fmtTs(ts) { return new Date(ts).toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' }); }
  function fmtDate(s) { var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); return d.toLocaleDateString(loc(), { weekday: 'short', month: 'short', day: 'numeric' }); }
  function toMin(hhmm) { var p = hhmm.split(':'); return (+p[0]) * 60 + (+p[1]); }
  function entryHours(e) {
    var a = toMin(e.start), b = toMin(e.end); if (b < a) b += 1440;
    return Math.max(0, (b - a - (+e.breakMin || 0)) / 60);
  }
  function weekStart(offset) {
    var d = new Date(); d.setHours(0, 0, 0, 0);
    var dow = (d.getDay() + 6) % 7; // Monday start
    d.setDate(d.getDate() - dow - 7 * (offset || 0)); return d;
  }
  function inWeek(dateStr, offset) {
    var s = weekStart(offset), e = new Date(s); e.setDate(e.getDate() + 7);
    var p = dateStr.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d >= s && d < e;
  }
  function haversine(lat1, lon1, lat2, lon2) {
    var R = 6371000, toR = Math.PI / 180;
    var dLat = (lat2 - lat1) * toR, dLon = (lon2 - lon1) * toR;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * toR) * Math.cos(lat2 * toR) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function pill(check, method) {
    if (method === 'manual') return '<span class="pill grey">' + esc(t('manualPill')) + '</span>';
    if (!check) return '<span class="pill warn">' + esc(t('noLocPill')) + '</span>';
    if (check.ok) return '<span class="pill ok">' + esc(t('atSitePill', { dist: fmtDist(check.dist) })) + '</span>';
    return '<span class="pill bad">' + esc(t('offSitePill', { dist: fmtDist(check.dist) })) + '</span>';
  }
  var toastTimer;
  function toast(msg) {
    var n = el('toast'); n.textContent = msg; n.classList.remove('hidden');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { n.classList.add('hidden'); }, 3800);
  }
  function getPosition(cb) {
    if (!navigator.geolocation) { cb({ code: 2 }); return; }
    navigator.geolocation.getCurrentPosition(function (p) {
      cb(null, { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy });
    }, function (err) { cb(err || { code: 2 }); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }
  function siteOptions(selected) {
    return db.sites.map(function (s) {
      return '<option value="' + s.id + '"' + (s.id === selected ? ' selected' : '') + '>' + esc(s.name) + ' \u2014 ' + esc(s.area[lang]) + '</option>';
    }).join('');
  }

  // ---------- Views ----------
  function render() {
    document.documentElement.lang = lang;
    el('banner').innerHTML = esc(t('banner')) + ' <a href="../">' + esc(t('back')) + '</a>';
    el('langBtn').textContent = lang === 'fr' ? 'EN' : 'FR';
    el('heroSub').textContent = t('sub');
    var app = el('app');
    if (view === 'login') app.innerHTML = loginView();
    else if (view === 'ownerLogin') app.innerHTML = ownerLoginView();
    else if (view === 'worker') app.innerHTML = workerView();
    else if (view === 'owner') app.innerHTML = ownerView();
    bind();
  }

  function demoPinsBox(ownerOnly) {
    var rows = ownerOnly ? '' : db.workers.map(function (w) {
      return '<tr><td>' + esc(w.name) + ' <span class="muted">\u00b7 ' + esc(w.role[lang]) + '</span></td><td>' + esc(w.pin) + '</td></tr>';
    }).join('');
    rows += '<tr><td><b>' + esc(t('owner')) + '</b></td><td>' + esc(db.ownerPin) + '</td></tr>';
    return '<div class="demo-box"><b>' + esc(t('demoPins')) + '</b> <span class="muted">' + esc(t('demoPinsSub')) + '</span><table>' + rows + '</table></div>';
  }

  function pinBlock(labelKey) {
    return '<label for="pin">' + esc(t(labelKey)) + '</label>' +
      '<input id="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
      '<div class="dots" id="dots"><span></span><span></span><span></span><span></span></div>';
  }

  function loginView() {
    return '<div class="cols login-cols"><div><section class="card"><h2>' + esc(t('welcome')) + '</h2><p class="sub">' + esc(t('welcomeSub')) + '</p>' +
      '<label for="name">' + esc(t('yourName')) + '</label>' +
      '<div class="combo"><input id="name" type="text" autocomplete="off" placeholder="' + esc(t('namePh')) + '"><div id="comboList" class="combo-list hidden" role="listbox"></div></div>' +
      pinBlock('yourPin') +
      '<div id="loginErr" class="status bad hidden"></div>' +
      '<button class="btn" id="continueBtn" type="button">' + esc(t('cont')) + '</button></section>' +
      '<button class="soft" id="forgotBtn" type="button">' + esc(t('forgot')) + '</button>' +
      '<button class="linkbtn" id="ownerLinkBtn" type="button">' + esc(t('ownerLink')) + '</button></div>' +
      '<div><section class="card pins-card">' + demoPinsBox(false) + '</section></div></div>';
  }

  function ownerLoginView() {
    return '<div class="narrow"><section class="card"><h2>' + esc(t('ownerTitle')) + '</h2><p class="sub">' + esc(t('ownerSub')) + '</p>' +
      pinBlock('ownerPin') +
      '<div id="loginErr" class="status bad hidden"></div>' +
      '<button class="btn" id="ownerContinue" type="button">' + esc(t('cont')) + '</button>' +
      '<button class="linkbtn" id="backStaff" type="button">' + esc(t('backToStaff')) + '</button>' +
      '<div style="margin-top:12px">' + demoPinsBox(true) + '</div></section></div>';
  }

  function workerView() {
    var w = worker(session.workerId);
    var open = db.open[w.id];
    var html = '<section class="card"><div class="topbar"><h2>' + esc(t('hi', { name: w.name.split(' ')[0] })) + '</h2>' +
      '<button class="btn small secondary" id="signOut" type="button">' + esc(t('signOut')) + '</button></div>' +
      '<p class="sub" style="margin:0">' + esc(w.role[lang]) + '</p></section>';

    html += '<div class="cols"><div><section class="card" id="punchCard">';
    if (open) {
      var s = site(open.siteId);
      html += '<h3>' + esc(t('onShift', { site: s.name })) + '</h3>' +
        '<div class="sitebar"><span class="muted">' + esc(t('since', { time: fmtTs(open.startTs) })) + '</span>' + pill(open.inCheck, open.method) + '</div>' +
        '<div class="timer" id="timer">0:00:00</div>' +
        '<div class="row"><div><label for="brk">' + esc(t('breakMin')) + '</label><input id="brk" type="number" min="0" step="5" value="0" inputmode="numeric"></div></div>' +
        '<label for="pnotes">' + esc(t('notes')) + '</label><textarea id="pnotes" placeholder="' + esc(t('notesPh')) + '"></textarea>' +
        '<button class="btn punch danger" id="punchOut" type="button">' + esc(t('punchOut')) + '</button>' +
        '<div id="punchStatus"></div>';
    } else {
      var sel = session.siteId || db.sites[0].id;
      html += '<h3>' + esc(t('punchTitle')) + '</h3><p class="sub">' + esc(t('punchSub')) + '</p>' +
        '<label for="punchSite">' + esc(t('site')) + '</label><select id="punchSite">' + siteOptions(sel) + '</select>' +
        '<button class="btn punch" id="punchIn" type="button">' + esc(t('punchIn')) + '</button>' +
        '<div id="punchStatus"></div>' +
        '<div class="demo-box" style="margin-top:14px"><button class="btn small secondary" id="demoMove" type="button">' + esc(t('demoMove', { site: site(sel).name })) + '</button>' +
        '<div class="muted" style="margin-top:6px">' + esc(t('demoMoveSub')) + '</div></div>';
    }
    html += '</section>';

    html += '<section class="card"><details id="manualBox"><summary>' + esc(t('manualTitle')) + '</summary>' +
      '<label for="mDate">' + esc(t('date')) + '</label><input id="mDate" type="date" value="' + ymd(new Date()) + '">' +
      '<label for="mSite">' + esc(t('site')) + '</label><select id="mSite">' + siteOptions(session.siteId || db.sites[0].id) + '</select>' +
      '<div class="row"><div><label for="mStart">' + esc(t('start')) + '</label><input id="mStart" type="time"></div>' +
      '<div><label for="mEnd">' + esc(t('end')) + '</label><input id="mEnd" type="time"></div></div>' +
      '<label for="mBreak">' + esc(t('breakMin')) + '</label><input id="mBreak" type="number" min="0" step="5" value="0" inputmode="numeric">' +
      '<label for="mNotes">' + esc(t('notes')) + '</label><textarea id="mNotes" placeholder="' + esc(t('notesPh')) + '"></textarea>' +
      '<button class="btn" id="mSubmit" type="button">' + esc(t('submit')) + '</button></details></section></div><div>';

    var mine = db.entries.filter(function (e) { return e.workerId === w.id && inWeek(e.date, 0); })
      .sort(function (a, b) { return (b.date + b.start).localeCompare(a.date + a.start); });
    var tot = mine.reduce(function (s, e) { return s + entryHours(e); }, 0);
    html += '<section class="card"><div class="topbar"><h3>' + esc(t('myHours')) + '</h3><b>' + esc(t('total')) + ': ' + fmtHours(tot) + ' h</b></div>';
    html += mine.length ? '<ul class="list">' + mine.map(function (e) {
      return '<li><div class="l"><div>' + esc(fmtDate(e.date)) + ' \u00b7 ' + esc(site(e.siteId).name) + '</div><div class="muted">' + esc(fmtTime(e.start)) + ' \u2013 ' + esc(fmtTime(e.end)) + '</div></div>' +
        '<div class="r"><div><b>' + fmtHours(entryHours(e)) + ' h</b></div>' + pill(e.inCheck, e.method) + '</div></li>';
    }).join('') + '</ul>' : '<p class="muted">' + esc(t('none')) + '</p>';
    html += '</section></div></div>';
    return html;
  }

  function filteredEntries() {
    return db.entries.filter(function (e) {
      if (filters.worker !== 'all' && e.workerId !== filters.worker) return false;
      if (filters.period === 'this') return inWeek(e.date, 0);
      if (filters.period === 'last') return inWeek(e.date, 1);
      return true;
    }).sort(function (a, b) { return (b.date + b.start).localeCompare(a.date + a.start); });
  }

  function ownerView() {
    var tabs = [['today', 'tabToday'], ['hours', 'tabHours'], ['team', 'tabTeam'], ['sites', 'tabSites']];
    var html = '<section class="card"><div class="topbar"><h2>' + esc(t('ownerTitle')) + '</h2>' +
      '<button class="btn small secondary" id="signOut" type="button">' + esc(t('exitOwner')) + '</button></div></section>';
    html += '<div class="tabs" role="tablist">' + tabs.map(function (x) {
      return '<button type="button" role="tab" data-tab="' + x[0] + '" class="' + (ownerTab === x[0] ? 'on' : '') + '">' + esc(t(x[1])) + '</button>';
    }).join('') + '</div>';

    if (ownerTab === 'today') {
      var week = db.entries.filter(function (e) { return inWeek(e.date, 0); });
      var openIds = Object.keys(db.open);
      var wh = week.reduce(function (s, e) { return s + entryHours(e); }, 0);
      var fl = week.filter(function (e) { return e.method !== 'manual' && (!e.inCheck || !e.inCheck.ok); }).length;
      html += '<div class="stats"><div class="stat"><div class="n">' + openIds.length + '</div><div class="t">' + esc(t('onNow')) + '</div></div>' +
        '<div class="stat"><div class="n">' + fmtHours(wh) + '</div><div class="t">' + esc(t('weekHours')) + '</div></div>' +
        '<div class="stat"><div class="n">' + week.length + '</div><div class="t">' + esc(t('shiftsWeek')) + '</div></div>' +
        '<div class="stat"><div class="n">' + fl + '</div><div class="t">' + esc(t('flagged')) + '</div></div></div>' +
        '<button class="btn" id="xlsxBtn" type="button" style="margin:0 0 14px">' + esc(t('xlsx')) + '</button>';
      html += '<div class="cols"><section class="card"><h3>' + esc(t('onNow')) + '</h3>';
      html += openIds.length ? '<ul class="list">' + openIds.map(function (id) {
        var o = db.open[id], w = worker(id), s = site(o.siteId);
        return '<li><div class="l"><div>' + esc(w.name) + '</div><div class="muted">' + esc(s.name) + ' \u00b7 ' + esc(t('since', { time: fmtTs(o.startTs) })) + '</div></div><div class="r">' + pill(o.inCheck, o.method) + '</div></li>';
      }).join('') + '</ul>' : '<p class="muted">' + esc(t('nobodyOn')) + '</p>';
      html += '</section>';
      var today = db.entries.filter(function (e) { return e.date === ymd(new Date()); });
      html += '<section class="card"><h3>' + esc(t('todayDone')) + '</h3>' + (today.length ? '<ul class="list">' + today.map(entryRow).join('') + '</ul>' : '<p class="muted">' + esc(t('none')) + '</p>') + '</section></div>';
    } else if (ownerTab === 'hours') {
      var list = filteredEntries();
      var total = list.reduce(function (s, e) { return s + entryHours(e); }, 0);
      html += '<section class="card"><div class="row"><div><label for="fWorker">' + esc(t('worker')) + '</label><select id="fWorker"><option value="all">' + esc(t('all')) + '</option>' +
        db.workers.map(function (w) { return '<option value="' + w.id + '"' + (filters.worker === w.id ? ' selected' : '') + '>' + esc(w.name) + '</option>'; }).join('') + '</select></div>' +
        '<div><label for="fPeriod">' + esc(t('period')) + '</label><select id="fPeriod">' +
        [['this', 'thisWeek'], ['last', 'lastWeek'], ['all', 'allTime']].map(function (p) { return '<option value="' + p[0] + '"' + (filters.period === p[0] ? ' selected' : '') + '>' + esc(t(p[1])) + '</option>'; }).join('') +
        '</select></div></div>' +
        '<div class="toolbar"><button class="btn" id="xlsxBtn" type="button">' + esc(t('xlsx')) + '</button>' +
        '<button class="btn secondary only-wide-inline" id="csvBtnTop" type="button">' + esc(t('csv')) + '</button></div>' +
        '<div class="topbar" style="margin-top:14px"><b>' + list.length + ' \u00b7 ' + esc(t('total')) + ': ' + fmtHours(total) + ' h</b></div>' +
        (list.length ? '<div class="only-wide">' + hoursTable(list) + '</div><ul class="list only-narrow">' + list.map(entryRow).join('') + '</ul>' : '<p class="muted">' + esc(t('none')) + '</p>') +
        '<button class="btn secondary only-narrow" id="csvBtn" type="button">' + esc(t('csv')) + '</button></section>';
    } else if (ownerTab === 'team') {
      html += '<section class="card"><h3>' + esc(t('tabTeam')) + '</h3><ul class="list grid2">' + db.workers.map(function (w) {
        return '<li><div class="l"><div>' + esc(w.name) + '</div><div class="muted">' + esc(w.role[lang]) + ' \u00b7 ' + esc(t('pin')) + ' <b>' + esc(w.pin) + '</b></div></div>' +
          '<div class="r"><button class="btn small secondary" data-newpin="' + w.id + '" type="button">' + esc(t('newPin')) + '</button></div></li>';
      }).join('') + '</ul></section>';
    } else if (ownerTab === 'sites') {
      html += '<section class="card"><h3>' + esc(t('tabSites')) + '</h3><p class="sub">' + esc(t('sitesSub', { radius: RADIUS_M })) + '</p><ul class="list grid2">' + db.sites.map(function (s) {
        return '<li><div class="l"><div>' + esc(s.name) + '</div><div class="muted">' + esc(s.area[lang]) + ' \u00b7 ' + s.lat.toFixed(4) + ', ' + s.lng.toFixed(4) + '</div></div>' +
          '<div class="r"><button class="btn small secondary" data-movesite="' + s.id + '" type="button">' + esc(t('moveHere')) + '</button></div></li>';
      }).join('') + '</ul></section>';
    }
    html += '<button class="btn secondary" id="resetBtn" type="button">' + esc(t('reset')) + '</button>';
    html += '<p class="footer">' + esc(t('footer')) + ' \u00b7 <a href="../">' + esc(t('back')) + '</a></p>';
    return html;
  }

  function hoursTable(list) {
    return '<div class="tblwrap"><table class="tbl"><thead><tr><th>' + esc(t('worker')) + '</th><th>' + esc(t('date')) + '</th><th>' + esc(t('siteCol')) + '</th><th>' + esc(t('inAt')) + '</th><th>' + esc(t('outAt')) + '</th><th class="num">' + esc(t('breakMin')) + '</th><th class="num">' + esc(t('hours')) + '</th><th>' + esc(t('checkCol')) + '</th><th>' + esc(t('notes')) + '</th></tr></thead><tbody>' +
      list.map(function (e) {
        return '<tr><td><b>' + esc(worker(e.workerId).name) + '</b></td><td>' + esc(fmtDate(e.date)) + '</td><td>' + esc(site(e.siteId).name) + '</td><td>' + esc(fmtTime(e.start)) + '</td><td>' + esc(fmtTime(e.end)) +
          '</td><td class="num">' + (+e.breakMin || 0) + '</td><td class="num"><b>' + fmtHours(entryHours(e)) + '</b></td><td>' + pill(e.inCheck, e.method) + '</td><td class="muted">' + esc(e.notes || '') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function entryRow(e) {
    var w = worker(e.workerId), s = site(e.siteId);
    return '<li><div class="l"><div>' + esc(w.name) + '</div><div class="muted">' + esc(fmtDate(e.date)) + ' \u00b7 ' + esc(s.name) + ' \u00b7 ' + esc(fmtTime(e.start)) + ' \u2013 ' + esc(fmtTime(e.end)) +
      (e.breakMin ? ' \u00b7 ' + e.breakMin + ' min' : '') + (e.notes ? '<br>' + esc(e.notes) : '') + '</div></div>' +
      '<div class="r"><div><b>' + fmtHours(entryHours(e)) + ' h</b></div>' + pill(e.inCheck, e.method) + '</div></li>';
  }

  // ---------- Actions ----------
  function setStatus(kind, title, body, extra) {
    var box = el('punchStatus'); if (!box) return;
    box.innerHTML = '<div class="status ' + kind + '"><strong>' + esc(title) + '</strong>' + esc(body || '') + '</div>' + (extra || '');
  }

  function startShift(siteId, check, method) {
    db.open[session.workerId] = { siteId: siteId, startTs: Date.now(), inCheck: check, method: method || 'punch' };
    save();
    flash = check && check.ok ? { kind: 'ok', title: t('atSite', { site: site(siteId).name }), body: t('atSiteSub', { dist: fmtDist(check.dist) }) } : null;
    render();
  }

  function doPunchIn() {
    var siteId = el('punchSite').value; var s = site(siteId);
    session.siteId = siteId; setSession(session);
    var btn = el('punchIn'); btn.disabled = true;
    setStatus('warn', t('checking'), '');
    getPosition(function (err, pos) {
      btn.disabled = false;
      if (err) {
        var denied = err.code === 1;
        setStatus('warn', denied ? t('locOff') : t('locFail'), denied ? t('locOffSub') : t('locFailSub'),
          '<button class="btn secondary" id="retryBtn" type="button">' + esc(t('tryAgain')) + '</button>' +
          '<button class="btn secondary" id="noLocBtn" type="button">' + esc(t('punchNoLoc')) + '</button>');
        el('retryBtn').onclick = doPunchIn;
        el('noLocBtn').onclick = function () { startShift(siteId, null, 'punch'); };
        return;
      }
      var dist = haversine(pos.lat, pos.lng, s.lat, s.lng);
      var check = { dist: Math.round(dist), acc: Math.round(pos.acc || 0), ok: dist <= (s.radius || RADIUS_M) };
      if (check.ok) { startShift(siteId, check, 'punch'); return; }
      setStatus('bad', t('offSite', { site: s.name }), t('offSiteSub', { dist: fmtDist(dist), radius: s.radius || RADIUS_M }),
        '<button class="btn secondary" id="retryBtn" type="button">' + esc(t('tryAgain')) + '</button>' +
        '<button class="btn secondary" id="anywayBtn" type="button">' + esc(t('punchAnyway')) + '</button>');
      el('retryBtn').onclick = doPunchIn;
      el('anywayBtn').onclick = function () { startShift(siteId, check, 'punch'); };
    });
  }

  function finishShift(outCheck) {
    var o = db.open[session.workerId]; if (!o) return;
    var start = new Date(o.startTs), end = new Date();
    var brk = Math.max(0, parseInt(el('brk').value, 10) || 0);
    var e = {
      id: 'e' + Date.now(), workerId: session.workerId, siteId: o.siteId, date: ymd(start),
      start: pad(start.getHours()) + ':' + pad(start.getMinutes()), end: pad(end.getHours()) + ':' + pad(end.getMinutes()),
      breakMin: brk, notes: el('pnotes').value.trim(), method: o.method || 'punch', inCheck: o.inCheck, outCheck: outCheck
    };
    db.entries.push(e); delete db.open[session.workerId]; save();
    toast(t('shiftSaved', { hours: fmtHours(entryHours(e)), site: site(e.siteId).name }));
    render();
  }

  function doPunchOut() {
    var o = db.open[session.workerId]; var s = site(o.siteId);
    el('punchOut').disabled = true;
    setStatus('warn', t('checking'), '');
    getPosition(function (err, pos) {
      if (err) { finishShift(null); return; }
      var dist = haversine(pos.lat, pos.lng, s.lat, s.lng);
      finishShift({ dist: Math.round(dist), ok: dist <= (s.radius || RADIUS_M) });
    });
  }

  function moveSiteHere(siteId, after) {
    getPosition(function (err, pos) {
      if (err) { toast(err.code === 1 ? t('locOff') : (navigator.geolocation ? t('locFail') : t('geoNo'))); return; }
      var s = site(siteId); s.lat = pos.lat; s.lng = pos.lng; save();
      toast(t('demoMoved', { site: s.name }));
      if (after) after();
    });
  }

  function downloadCsv() {
    var rows = [['Worker', 'Date', 'Site', 'Start', 'End', 'Break (min)', 'Hours', 'Punch-in check', 'Distance at punch-in (m)', 'Notes']];
    filteredEntries().slice().reverse().forEach(function (e) {
      var chk = e.method === 'manual' ? 'Typed in' : (!e.inCheck ? 'No location' : (e.inCheck.ok ? 'At site' : 'Off-site'));
      rows.push([worker(e.workerId).name, e.date, site(e.siteId).name, e.start, e.end, e.breakMin, entryHours(e).toFixed(2), chk, e.inCheck ? e.inCheck.dist : '', e.notes || '']);
    });
    var csv = rows.map(function (r) { return r.map(function (c) { c = String(c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\n');
    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pinpunch-timesheet.csv';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function loadScript(src) {
    return new Promise(function (ok, bad) {
      var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s);
    });
  }
  function periodLabel() {
    var p = filters.period === 'this' ? t('thisWeek') : filters.period === 'last' ? t('lastWeek') : t('allTime');
    return filters.worker === 'all' ? p + ' \u00b7 ' + t('all') : p + ' \u00b7 ' + worker(filters.worker).name;
  }
  function downloadXlsx() {
    var btn = el('xlsxBtn'); btn.disabled = true; toast(t('xlsxBusy'));
    var ready = (window.ExcelJS ? Promise.resolve() : loadScript('vendor/exceljs-4.4.0.min.js'))
      .then(function () { return window.PinPunchXlsx ? null : loadScript('xlsx.js?v=5'); });
    ready.then(function () {
      var rows = filteredEntries().map(function (e) {
        var w = worker(e.workerId);
        var chk = e.method === 'manual' ? 'manual' : (!e.inCheck ? 'none' : (e.inCheck.ok ? 'at' : 'off'));
        return { date: e.date, worker: w.name, role: w.role[lang], site: site(e.siteId).name, start: e.start, end: e.end,
          breakMin: +e.breakMin || 0, hours: entryHours(e), check: chk, dist: e.inCheck ? e.inCheck.dist : null, notes: e.notes || '' };
      });
      var wb = window.PinPunchXlsx.buildTimesheet(window.ExcelJS, rows, { lang: lang, periodLabel: periodLabel(), generated: new Date() });
      return wb.xlsx.writeBuffer();
    }).then(function (buf) {
      var blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = (lang === 'fr' ? 'pinpunch-feuille-de-temps-' : 'pinpunch-timesheet-') + ymd(new Date()) + '.xlsx';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast(t('xlsxDone'));
    }).catch(function () { toast(t('xlsxFail')); }).then(function () { var b = el('xlsxBtn'); if (b) b.disabled = false; });
  }

  // ---------- Wiring ----------
  var timerInt;
  function bindPin(onFull) {
    var pin = el('pin'); if (!pin) return;
    var dots = el('dots').children;
    pin.addEventListener('input', function () {
      pin.value = pin.value.replace(/\D/g, '').slice(0, 4);
      for (var i = 0; i < 4; i++) dots[i].className = i < pin.value.length ? 'on' : '';
      if (pin.value.length === 4 && onFull) onFull();
    });
  }
  function showErr(msg) { var b = el('loginErr'); b.textContent = msg; b.classList.remove('hidden'); }

  function bind() {
    clearInterval(timerInt);
    if (view === 'login') {
      var chosen = null, name = el('name'), listBox = el('comboList');
      var showList = function () {
        var q = name.value.trim().toLowerCase();
        var matches = db.workers.filter(function (w) { return !q || w.name.toLowerCase().indexOf(q) !== -1; });
        listBox.innerHTML = matches.map(function (w) { return '<div role="option" data-id="' + w.id + '">' + esc(w.name) + '</div>'; }).join('');
        listBox.classList.toggle('hidden', !matches.length);
      };
      name.addEventListener('focus', showList);
      name.addEventListener('input', function () { chosen = null; showList(); });
      listBox.addEventListener('mousedown', function (ev) {
        var d = ev.target.closest('[data-id]'); if (!d) return;
        ev.preventDefault(); chosen = worker(d.getAttribute('data-id')); name.value = chosen.name; listBox.classList.add('hidden'); el('pin').focus();
      });
      name.addEventListener('blur', function () {
        setTimeout(function () { listBox.classList.add('hidden'); }, 150);
        var exact = db.workers.filter(function (w) { return w.name.toLowerCase() === name.value.trim().toLowerCase(); })[0];
        if (exact) chosen = exact;
      });
      var go = function () {
        if (!chosen) { var exact = db.workers.filter(function (w) { return w.name.toLowerCase() === name.value.trim().toLowerCase(); })[0]; chosen = exact || null; }
        if (!chosen) { showErr(t('pickName')); return; }
        if (el('pin').value !== chosen.pin) { showErr(t('wrongPin')); return; }
        setSession({ workerId: chosen.id }); view = 'worker'; render(); window.scrollTo(0, 0);
      };
      bindPin(null);
      el('continueBtn').onclick = go;
      el('pin').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') go(); });
      el('forgotBtn').onclick = function () { toast(t('forgotToast')); };
      el('ownerLinkBtn').onclick = function () { view = 'ownerLogin'; render(); };
    } else if (view === 'ownerLogin') {
      var goOwner = function () {
        if (el('pin').value !== db.ownerPin) { showErr(t('wrongPin')); return; }
        setSession({ owner: true }); view = 'owner'; ownerTab = 'today'; render(); window.scrollTo(0, 0);
      };
      bindPin(goOwner);
      el('ownerContinue').onclick = goOwner;
      el('backStaff').onclick = function () { view = 'login'; render(); };
    } else if (view === 'worker') {
      el('signOut').onclick = function () { setSession(null); view = 'login'; render(); };
      var open = db.open[session.workerId];
      if (open) {
        var tick = function () {
          var s = Math.max(0, Math.floor((Date.now() - open.startTs) / 1000));
          var n = el('timer'); if (n) n.textContent = Math.floor(s / 3600) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
        };
        tick(); timerInt = setInterval(tick, 1000);
        el('punchOut').onclick = doPunchOut;
        if (flash) { setStatus(flash.kind, flash.title, flash.body); flash = null; }
      } else {
        el('punchIn').onclick = doPunchIn;
        el('punchSite').onchange = function () {
          session.siteId = this.value; setSession(session);
          el('demoMove').textContent = t('demoMove', { site: site(this.value).name });
          el('punchStatus').innerHTML = '';
        };
        el('demoMove').onclick = function () { moveSiteHere(el('punchSite').value); };
      }
      el('mSubmit').onclick = function () {
        var d = el('mDate').value, s = el('mSite').value, a = el('mStart').value, b = el('mEnd').value;
        if (!d || !s || !a || !b) { toast(t('fillAll')); return; }
        var e = { id: 'e' + Date.now(), workerId: session.workerId, siteId: s, date: d, start: a, end: b,
          breakMin: Math.max(0, parseInt(el('mBreak').value, 10) || 0), notes: el('mNotes').value.trim(), method: 'manual', inCheck: null, outCheck: null };
        db.entries.push(e); save(); toast(t('manualSaved', { hours: fmtHours(entryHours(e)) })); render();
      };
    } else if (view === 'owner') {
      el('signOut').onclick = function () { setSession(null); view = 'login'; render(); };
      Array.prototype.forEach.call(document.querySelectorAll('[data-tab]'), function (b) {
        b.onclick = function () { ownerTab = b.getAttribute('data-tab'); render(); };
      });
      if (el('fWorker')) {
        el('fWorker').onchange = function () { filters.worker = this.value; render(); };
        el('fPeriod').onchange = function () { filters.period = this.value; render(); };
        el('csvBtn').onclick = downloadCsv;
        if (el('csvBtnTop')) el('csvBtnTop').onclick = downloadCsv;
      }
      if (el('xlsxBtn')) el('xlsxBtn').onclick = downloadXlsx;
      Array.prototype.forEach.call(document.querySelectorAll('[data-newpin]'), function (b) {
        b.onclick = function () {
          var w = worker(b.getAttribute('data-newpin')); var used = db.workers.map(function (x) { return x.pin; }).concat([db.ownerPin]);
          var p; do { p = pad(Math.floor(Math.random() * 100)) + pad(Math.floor(Math.random() * 100)); } while (used.indexOf(p) !== -1);
          w.pin = p; save(); toast(t('newPinToast', { name: w.name, pin: p })); render();
        };
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-movesite]'), function (b) {
        b.onclick = function () { moveSiteHere(b.getAttribute('data-movesite'), render); };
      });
      if (Object.keys(db.open).length) timerInt = setInterval(function () {}, 60000);
    }
    var reset = el('resetBtn');
    if (reset) reset.onclick = function () { db = makeSample(); save(); filters = { worker: 'all', period: 'all' }; toast(t('resetToast')); render(); };
  }

  el('langBtn').onclick = function () { lang = lang === 'fr' ? 'en' : 'fr'; localStorage.setItem(LANG_KEY, lang); render(); };
  load();
  render();
})();
