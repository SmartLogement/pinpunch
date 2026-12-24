/* PinPunch demo: a static, browser-only demo of a PIN time clock for field crews.
   All data is made up and kept in this browser (localStorage). Nothing is sent anywhere. */
(function () {
  'use strict';

  var STORE = 'pinpunch-demo-v3';
  var DAYS_BACK = 56;
  var OT_DEFAULT = 44;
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
      allTime: 'Last 8 weeks',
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
      geoNo: 'This browser can\u2019t share its location.',
      tabReports: 'Reports',
      repTitle: 'Reports',
      repSub: 'Pick a report, a period and who to include. Every report downloads to Excel.',
      rTimesheets: 'Weekly timesheets', rTimesheetsSub: 'Each worker\u2019s hours, day by day',
      rSites: 'Clients & sites', rSitesSub: 'Where the hours went, and what they cost',
      rPlan: 'Planned vs actual', rPlanSub: 'Hours used on each job, against the plan',
      rWages: 'Wages & overtime', rWagesSub: 'Pay before deductions, with overtime flagged',
      last4: 'Last 4 weeks', last8: 'Last 8 weeks', custom: 'Pick dates',
      from: 'From', to: 'To', client: 'Client', allClients: 'All clients',
      kLabour: 'Labour cost', kOt: 'Overtime hours', kShifts: 'Shifts',
      repXlsx: 'Download reports as Excel', repXlsxNote: 'One file with all 4 reports, one per sheet, for the period you picked.',
      repXlsxDone: 'Excel reports downloaded.',
      weekOf: 'Week of {date}', dayTotal: 'Total', ot: 'Overtime', noData: 'No hours in this period.',
      byClient: 'Hours by client', perWeek: 'Hours per week', siteTable: 'Every site',
      share: 'Share', cost: 'Cost at pay rates', workers: 'Workers', shifts: 'Shifts',
      planNote: 'This report follows each job\u2019s own dates, not the period above.',
      plannedVsActual: 'Actual vs planned', dateProgress: 'Date progress',
      worked: '{h} h worked', planned: '{h} h planned', left: 'left', over: 'over plan',
      dayOf: 'Day {d} of {n}', ended: 'Ended', notStarted: 'Not started',
      onTrack: 'On track', fast: 'Using hours fast', overPlan: 'Over plan',
      edit: 'Edit', save: 'Save', cancel: 'Cancel', plannedHours: 'Planned hours', jobStart: 'Job starts', jobEnd: 'Job ends', clientName: 'Client name',
      planSaved: 'Plan saved for {site}.',
      otAfter: 'Overtime after', otAfterUnit: 'hours a week, paid at 1.5\u00d7',
      otNote: 'Ontario: overtime after 44 hours a week. Qu\u00e9bec: after 40. Estimates before taxes and deductions.',
      rate: 'Rate ($/h)', regular: 'Regular', regPay: 'Regular pay', otPay: 'Overtime pay', totalPay: 'Total pay',
      rateNote: 'Type each worker\u2019s hourly rate once. It\u2019s saved for next time.',
      otWeeks: 'Weeks with overtime', otWeekRow: 'Week of {date} \u00b7 {h} h ({ot} h overtime)', noOt: 'Nobody went past {n} hours in a week.',
      payByWorker: 'Pay by worker', perHour: '/h', payRate: 'Pay rate',
      teamWeek: 'Team hours per week', hoursByWorker: 'Hours by worker', dayByDay: 'Day by day', otLine: '{n} h overtime line',
      shareClient: 'Share of hours by client', costBySite: 'Hours and cost by site', glance: 'All jobs at a glance', plannedMark: 'Plan',
      payMix: 'Regular and overtime pay', hoursOtWeek: 'Hours per week, overtime in red', regHours: 'Regular hours', otHours: 'Overtime hours', details: 'Details',
      drillHint: 'Tap a bar, a name or a slice to see the details.', drillBack: 'Back', close: 'Close', byDay: 'Hours by day', byClientWeek: 'Hours by client', workersCol: 'Workers', shiftsList: 'Shifts', perWeekWorker: 'Hours per week', sitesWorked: 'Sites worked', estPay: 'Estimated pay', recentShifts: 'Shifts in this period', tapWorker: 'Tap a worker to see their shifts.', noShifts: 'No shifts.'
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
      allTime: '8 derni\u00e8res semaines',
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
      geoNo: 'Ce navigateur ne peut pas partager sa position.',
      tabReports: 'Rapports',
      repTitle: 'Rapports',
      repSub: 'Choisissez un rapport, une p\u00e9riode et qui inclure. Chaque rapport se t\u00e9l\u00e9charge en Excel.',
      rTimesheets: 'Feuilles de temps', rTimesheetsSub: 'Les heures de chaque employ\u00e9, jour par jour',
      rSites: 'Clients et sites', rSitesSub: 'O\u00f9 sont all\u00e9es les heures, et leur co\u00fbt',
      rPlan: 'Pr\u00e9vu ou r\u00e9el', rPlanSub: 'Heures utilis\u00e9es sur chaque contrat, selon le plan',
      rWages: 'Salaires et heures sup.', rWagesSub: 'Paie avant retenues, heures suppl\u00e9mentaires signal\u00e9es',
      last4: '4 derni\u00e8res semaines', last8: '8 derni\u00e8res semaines', custom: 'Choisir les dates',
      from: 'Du', to: 'Au', client: 'Client', allClients: 'Tous les clients',
      kLabour: 'Co\u00fbt de main-d\u2019\u0153uvre', kOt: 'Heures suppl\u00e9mentaires', kShifts: 'Quarts',
      repXlsx: 'T\u00e9l\u00e9charger les rapports en Excel', repXlsxNote: 'Un seul fichier avec les 4 rapports, un par feuille, pour la p\u00e9riode choisie.',
      repXlsxDone: 'Rapports Excel t\u00e9l\u00e9charg\u00e9s.',
      weekOf: 'Semaine du {date}', dayTotal: 'Total', ot: 'Heures sup.', noData: 'Aucune heure dans cette p\u00e9riode.',
      byClient: 'Heures par client', perWeek: 'Heures par semaine', siteTable: 'Tous les sites',
      share: 'Part', cost: 'Co\u00fbt aux taux horaires', workers: 'Employ\u00e9s', shifts: 'Quarts',
      planNote: 'Ce rapport suit les dates propres \u00e0 chaque contrat, pas la p\u00e9riode ci-dessus.',
      plannedVsActual: 'R\u00e9el ou pr\u00e9vu', dateProgress: 'Avancement des dates',
      worked: '{h} h travaill\u00e9es', planned: '{h} h pr\u00e9vues', left: 'restantes', over: 'au-del\u00e0 du plan',
      dayOf: 'Jour {d} sur {n}', ended: 'Termin\u00e9', notStarted: 'Pas commenc\u00e9',
      onTrack: 'Dans les temps', fast: 'Heures vite utilis\u00e9es', overPlan: 'Plan d\u00e9pass\u00e9',
      edit: 'Modifier', save: 'Enregistrer', cancel: 'Annuler', plannedHours: 'Heures pr\u00e9vues', jobStart: 'D\u00e9but du contrat', jobEnd: 'Fin du contrat', clientName: 'Nom du client',
      planSaved: 'Plan enregistr\u00e9 pour {site}.',
      otAfter: 'Heures sup. apr\u00e8s', otAfterUnit: 'heures par semaine, pay\u00e9es \u00e0 1,5\u00d7',
      otNote: 'Ontario : heures sup. apr\u00e8s 44 heures par semaine. Qu\u00e9bec : apr\u00e8s 40. Estimations avant imp\u00f4ts et retenues.',
      rate: 'Taux ($/h)', regular: 'Normales', regPay: 'Paie normale', otPay: 'Paie heures sup.', totalPay: 'Paie totale',
      rateNote: 'Inscrivez le taux horaire de chaque employ\u00e9 une seule fois. Il est gard\u00e9 pour la prochaine fois.',
      otWeeks: 'Semaines avec heures sup.', otWeekRow: 'Semaine du {date} \u00b7 {h} h ({ot} h sup.)', noOt: 'Personne n\u2019a d\u00e9pass\u00e9 {n} heures dans une semaine.',
      payByWorker: 'Paie par employ\u00e9', perHour: '/h', payRate: 'Taux horaire',
      teamWeek: 'Heures de l\u2019\u00e9quipe par semaine', hoursByWorker: 'Heures par employ\u00e9', dayByDay: 'Jour par jour', otLine: 'Seuil de {n} h',
      shareClient: 'Part des heures par client', costBySite: 'Heures et co\u00fbt par site', glance: 'Tous les contrats d\u2019un coup d\u2019\u0153il', plannedMark: 'Plan',
      payMix: 'Paie normale et heures sup.', hoursOtWeek: 'Heures par semaine, heures sup. en rouge', regHours: 'Heures normales', otHours: 'Heures sup.', details: 'D\u00e9tails',
      drillHint: 'Touchez une barre, un nom ou une part pour voir le d\u00e9tail.', drillBack: 'Retour', close: 'Fermer', byDay: 'Heures par jour', byClientWeek: 'Heures par client', workersCol: 'Employ\u00e9s', shiftsList: 'Quarts', perWeekWorker: 'Heures par semaine', sitesWorked: 'Sites', estPay: 'Paie estim\u00e9e', recentShifts: 'Quarts de la p\u00e9riode', tapWorker: 'Touchez un employ\u00e9 pour voir ses quarts.', noShifts: 'Aucun quart.'
    }
  };

  // ---------- Sample data ----------
  var WORKERS = [
    { id: 'w1', name: 'Maria Santos', role: { en: 'Personal support worker', fr: 'Pr\u00e9pos\u00e9e aux b\u00e9n\u00e9ficiaires' }, pin: '1010', rate: 24.5 },
    { id: 'w2', name: 'James Okafor', role: { en: 'Cleaner', fr: 'Pr\u00e9pos\u00e9 \u00e0 l\u2019entretien' }, pin: '2020', rate: 19 },
    { id: 'w3', name: 'Sophie Tremblay', role: { en: 'Electrician', fr: '\u00c9lectricienne' }, pin: '3030', rate: 38 },
    { id: 'w4', name: 'Daniel Nguyen', role: { en: 'Security guard', fr: 'Agent de s\u00e9curit\u00e9' }, pin: '4040', rate: 21.5 },
    { id: 'w5', name: 'Aisha Rahman', role: { en: 'Landscaper', fr: 'Paysagiste' }, pin: '5050', rate: 23 }
  ];
  var SITES = [
    { id: 's1', name: 'Site 1', client: 'Client A', area: { en: 'Sample site, downtown', fr: 'Site fictif, centre-ville' }, lat: 43.64530, lng: -79.38060 },
    { id: 's2', name: 'Site 2', client: 'Client A', area: { en: 'Sample site, midtown', fr: 'Site fictif, centre-nord' }, lat: 43.70660, lng: -79.39850 },
    { id: 's3', name: 'Site 3', client: 'Client B', area: { en: 'Sample site, east end', fr: 'Site fictif, secteur est' }, lat: 43.77640, lng: -79.23180 },
    { id: 's4', name: 'Site 4', client: 'Client C', area: { en: 'Sample site, west end', fr: 'Site fictif, secteur ouest' }, lat: 43.58900, lng: -79.64410 }
  ];
  // Each site's job: start and end (days from today) and how full the plan should look today.
  var JOBS = { s1: [-56, 21, 0.7], s2: [-42, 7, 0.96], s3: [-56, 35, 0.58], s4: [-35, 4, 1.08] };
  var OWNER_PIN = '0000';

  function seedRand(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function hm(mins) { return pad(Math.floor(mins / 60) % 24) + ':' + pad(mins % 60); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }

  function makeSample() {
    var rnd = seedRand(20261224);
    var entries = [];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    // [start minute, shift length in hours]
    var plan = { w1: [8 * 60, 7.5], w2: [9 * 60, 6], w3: [7 * 60, 9], w4: [18 * 60, 10], w5: [7 * 60, 8] };
    WORKERS.forEach(function (w, wi) {
      for (var back = DAYS_BACK; back >= 1; back--) {
        var d = addDays(today, -back);
        var dow = d.getDay(), extra = false;
        var weekIdx = Math.floor(back / 7);
        if (w.id === 'w4') { if (dow === 1 || dow === 2) continue; }
        else if (w.id === 'w3' && dow === 6) { if (weekIdx % 2 === 0) extra = true; else continue; }
        else if (dow === 0 || dow === 6) continue;
        if (!extra && rnd() < (w.id === 'w3' ? 0.05 : 0.12)) continue;
        var startMin = (extra ? 8 * 60 : plan[w.id][0]) + Math.round(rnd() * 4 - 2) * 5;
        var lenMin = extra ? Math.round(6 * 60 + rnd() * 30) : Math.round(plan[w.id][1] * 60 + (rnd() * 60 - 30));
        var brk = lenMin > 300 ? 30 : 0;
        var siteId;
        if (w.id === 'w1') siteId = rnd() < 0.8 ? 's1' : 's2';
        else if (w.id === 'w2') siteId = (dow === 1 || dow === 3 || dow === 5) ? 's2' : 's1';
        else if (w.id === 'w3') siteId = ['s1', 's4', 's3'][weekIdx % 3];
        else if (w.id === 'w4') siteId = 's3';
        else siteId = rnd() < 0.6 ? 's4' : 's2';
        var r = rnd();
        var method = 'punch', inCheck = { dist: Math.round(10 + rnd() * 90), ok: true }, outCheck = { dist: Math.round(10 + rnd() * 90), ok: true };
        if (r < 0.06) { method = 'manual'; inCheck = null; outCheck = null; }
        else if (r < 0.1) { inCheck = { dist: Math.round(900 + rnd() * 4000), ok: false }; }
        entries.push({
          id: 'e' + w.id + back, workerId: w.id, siteId: siteId, date: ymd(d),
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
    // Planned hours for each job, so the planned-vs-actual report shows a mix of states.
    var sites = SITES.map(function (s) {
      var j = JOBS[s.id], from = ymd(addDays(today, j[0])), to = ymd(addDays(today, j[1]));
      var done = entries.filter(function (e) { return e.siteId === s.id && e.date >= from && e.date <= to; })
        .reduce(function (sum, e) { return sum + entryHours(e); }, 0);
      return { id: s.id, name: s.name, client: s.client, area: s.area, lat: s.lat, lng: s.lng, radius: RADIUS_M,
        planned: Math.max(10, Math.round(done / j[2] / 10) * 10), jobStart: from, jobEnd: to };
    });
    return {
      workers: WORKERS.map(function (w) { return { id: w.id, name: w.name, role: w.role, pin: w.pin, rate: w.rate }; }),
      sites: sites, entries: entries, open: open, ownerPin: OWNER_PIN, settings: { otHours: OT_DEFAULT }
    };
  }

  // ---------- State ----------
  var db, lang, session = null, view = 'login', ownerTab = 'today', flash = null, filters = { worker: 'all', period: 'all' };
  var report = 'timesheets', rf = { period: '4w', worker: 'all', client: 'all', from: '', to: '' }, editSite = null, drillStack = [];
  function load() {
    try { db = JSON.parse(localStorage.getItem(STORE)); } catch (e) { db = null; }
    if (!db || !db.workers || !db.sites || !db.settings) { db = makeSample(); save(); }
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
    document.body.classList.toggle('drill-open', view === 'owner' && ownerTab === 'reports' && drillStack.length > 0);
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
    var tabs = [['today', 'tabToday'], ['hours', 'tabHours'], ['reports', 'tabReports'], ['team', 'tabTeam'], ['sites', 'tabSites']];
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
    } else if (ownerTab === 'reports') {
      html += reportsView();
    } else if (ownerTab === 'team') {
      html += '<section class="card"><h3>' + esc(t('tabTeam')) + '</h3><ul class="list grid2">' + db.workers.map(function (w) {
        return '<li><div class="l"><div>' + esc(w.name) + '</div><div class="muted">' + esc(w.role[lang]) + ' \u00b7 ' + esc(t('pin')) + ' <b>' + esc(w.pin) + '</b> \u00b7 ' + esc(money(rateOf(w))) + esc(t('perHour')) + '</div></div>' +
          '<div class="r"><button class="btn small secondary" data-newpin="' + w.id + '" type="button">' + esc(t('newPin')) + '</button></div></li>';
      }).join('') + '</ul></section>';
    } else if (ownerTab === 'sites') {
      html += '<section class="card"><h3>' + esc(t('tabSites')) + '</h3><p class="sub">' + esc(t('sitesSub', { radius: RADIUS_M })) + '</p><ul class="list grid2">' + db.sites.map(function (s) {
        return '<li><div class="l"><div>' + esc(s.name) + '</div><div class="muted">' + esc(s.client || '') + ' \u00b7 ' + esc(s.area[lang]) + ' \u00b7 ' + s.lat.toFixed(4) + ', ' + s.lng.toFixed(4) + '</div></div>' +
          '<div class="r"><button class="btn small secondary" data-movesite="' + s.id + '" type="button">' + esc(t('moveHere')) + '</button></div></li>';
      }).join('') + '</ul></section>';
    }
    html += '<button class="btn secondary" id="resetBtn" type="button">' + esc(t('reset')) + '</button>';
    html += '<p class="footer">' + esc(t('footer')) + ' \u00b7 <a href="../">' + esc(t('back')) + '</a></p>';
    return html;
  }

  // ---------- Reports ----------
  var CLIENT_COLORS = ['#4a7a68', '#2f7fc1', '#e09a2b', '#8e6bbf', '#c0574f', '#3b9aa0'];
  var PENCIL = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.33-2.33a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
  function parseYmd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function mondayOf(s) { var d = parseYmd(s); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; }
  function daysBetween(a, b) { return Math.round((b - a) / 86400000); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function money(n) { try { return new Intl.NumberFormat(loc(), { style: 'currency', currency: 'CAD' }).format(n || 0); } catch (e) { return '$' + (n || 0).toFixed(2); } }
  function pctTxt(x) { var n = Math.round((x || 0) * 100); return lang === 'fr' ? n + '\u00a0%' : n + '%'; }
  function fmtDay(d) { return d.toLocaleDateString(loc(), { month: 'short', day: 'numeric' }); }
  function fmtDayLong(s) { return parseYmd(s).toLocaleDateString(loc(), { month: 'short', day: 'numeric', year: 'numeric' }); }
  function clientOf(siteId) { var s = site(siteId); return (s && s.client) || '\u2014'; }
  function clientList() { var seen = {}; return db.sites.map(function (s) { return s.client || '\u2014'; }).filter(function (c) { if (seen[c]) return false; seen[c] = 1; return true; }); }
  function clientColor(c) { var i = clientList().indexOf(c); return CLIENT_COLORS[(i < 0 ? 0 : i) % CLIENT_COLORS.length]; }
  function rateOf(w) { return +w.rate || 0; }
  function otLimit() { return (db.settings && +db.settings.otHours) || OT_DEFAULT; }
  function sumOf(arr, f) { return arr.reduce(function (s, x) { return s + (f ? f(x) : x); }, 0); }

  function reportRange() {
    var from, to;
    if (rf.period === 'custom' && rf.from && rf.to) { from = parseYmd(rf.from); to = addDays(parseYmd(rf.to), 1); if (to <= from) to = addDays(from, 1); }
    else if (rf.period === 'this') { from = weekStart(0); to = addDays(from, 7); }
    else if (rf.period === 'last') { from = weekStart(1); to = weekStart(0); }
    else if (rf.period === '8w') { from = weekStart(7); to = addDays(weekStart(0), 7); }
    else { from = weekStart(3); to = addDays(weekStart(0), 7); }
    return { from: from, to: to, fromS: ymd(from), toS: ymd(addDays(to, -1)) };
  }
  function reportEntries() {
    var r = reportRange();
    return db.entries.filter(function (e) {
      if (e.date < r.fromS || e.date > r.toS) return false;
      if (rf.worker !== 'all' && e.workerId !== rf.worker) return false;
      if (rf.client !== 'all' && clientOf(e.siteId) !== rf.client) return false;
      return true;
    });
  }
  function reportPeriodLabel() {
    var r = reportRange();
    var names = { 'this': t('thisWeek'), last: t('lastWeek'), '4w': t('last4'), '8w': t('last8') };
    var span = fmtDayLong(r.fromS) + ' \u2013 ' + fmtDayLong(r.toS);
    var parts = [names[rf.period] ? names[rf.period] + ' (' + span + ')' : span];
    parts.push(rf.worker === 'all' ? t('all') : worker(rf.worker).name);
    if (rf.client !== 'all') parts.push(rf.client);
    return parts.join(' \u00b7 ');
  }

  // Hours per worker per day, grouped by week (Monday first), newest week first.
  function weeklyData(list) {
    var byWeek = {}, lim = otLimit();
    list.forEach(function (e) {
      var m = ymd(mondayOf(e.date));
      var wk = byWeek[m] || (byWeek[m] = {});
      var row = wk[e.workerId] || (wk[e.workerId] = [0, 0, 0, 0, 0, 0, 0]);
      row[daysBetween(parseYmd(m), parseYmd(e.date))] += entryHours(e);
    });
    return Object.keys(byWeek).sort().reverse().map(function (m) {
      var mon = parseYmd(m), days = [];
      for (var i = 0; i < 7; i++) days.push(addDays(mon, i));
      var rows = db.workers.filter(function (w) { return byWeek[m][w.id]; }).map(function (w) {
        var d = byWeek[m][w.id].map(round2), total = round2(sumOf(d));
        return { w: w, days: d, total: total, ot: round2(Math.max(0, total - lim)) };
      });
      return {
        monday: m, days: days, rows: rows,
        dayTotals: days.map(function (x, i) { return round2(sumOf(rows, function (r) { return r.days[i]; })); }),
        total: round2(sumOf(rows, function (r) { return r.total; })), ot: round2(sumOf(rows, function (r) { return r.ot; }))
      };
    });
  }

  function wagesData(list) {
    var per = {};
    weeklyData(list).forEach(function (wk) {
      wk.rows.forEach(function (r) {
        var p = per[r.w.id] || (per[r.w.id] = { hours: 0, ot: 0, otWeeks: [] });
        p.hours += r.total; p.ot += r.ot;
        if (r.ot > 0) p.otWeeks.push({ monday: wk.monday, h: r.total, ot: r.ot });
      });
    });
    var rows = db.workers.filter(function (w) { return per[w.id]; }).map(function (w) {
      var p = per[w.id], hours = round2(p.hours), ot = round2(p.ot), reg = round2(hours - ot), rt = rateOf(w);
      var regPay = round2(reg * rt), otPay = round2(ot * rt * 1.5);
      return { w: w, rate: rt, hours: hours, reg: reg, ot: ot, regPay: regPay, otPay: otPay, total: round2(regPay + otPay), otWeeks: p.otWeeks };
    });
    var tot = {};
    ['hours', 'reg', 'ot', 'regPay', 'otPay', 'total'].forEach(function (k) { tot[k] = round2(sumOf(rows, function (r) { return r[k]; })); });
    return { rows: rows, totals: tot };
  }

  function sitesData(list) {
    var bySite = {}, weekly = {}, r = reportRange();
    list.forEach(function (e) {
      var x = bySite[e.siteId] || (bySite[e.siteId] = { hours: 0, shifts: 0, cost: 0, who: {} });
      var h = entryHours(e), w = worker(e.workerId);
      x.hours += h; x.shifts++; x.cost += h * rateOf(w); x.who[e.workerId] = 1;
      var m = ymd(mondayOf(e.date)), c = clientOf(e.siteId);
      weekly[m] = weekly[m] || {}; weekly[m][c] = (weekly[m][c] || 0) + h;
    });
    var total = sumOf(Object.keys(bySite), function (k) { return bySite[k].hours; });
    var clients = clientList().map(function (c) {
      var ss = db.sites.filter(function (s) { return (s.client || '\u2014') === c && bySite[s.id]; }).map(function (s) {
        var x = bySite[s.id];
        return { s: s, hours: round2(x.hours), shifts: x.shifts, cost: round2(x.cost), workers: Object.keys(x.who).length, share: total ? x.hours / total : 0 };
      });
      return { client: c, sites: ss, hours: round2(sumOf(ss, function (x) { return x.hours; })), cost: round2(sumOf(ss, function (x) { return x.cost; })),
        shifts: sumOf(ss, function (x) { return x.shifts; }), share: total ? sumOf(ss, function (x) { return x.hours; }) / total : 0 };
    }).filter(function (c) { return c.sites.length; }).sort(function (a, b) { return b.hours - a.hours; });
    var weeks = [];
    for (var m = ymd(mondayOf(r.fromS)); parseYmd(m) < r.to; m = ymd(addDays(parseYmd(m), 7))) {
      var byC = weekly[m] || {};
      weeks.push({ monday: m, byClient: byC, total: round2(sumOf(Object.keys(byC), function (k) { return byC[k]; })) });
    }
    return { clients: clients, total: round2(total), weekly: weeks };
  }

  function planData() {
    var today = ymd(new Date()), t0 = parseYmd(today);
    return db.sites.filter(function (s) { return rf.client === 'all' || s.client === rf.client; }).map(function (s) {
      var actual = round2(sumOf(db.entries.filter(function (e) { return e.siteId === s.id && e.date >= s.jobStart && e.date <= s.jobEnd; }), entryHours));
      var planned = +s.planned || 0;
      var a = parseYmd(s.jobStart), b = parseYmd(s.jobEnd), n = Math.max(1, daysBetween(a, b) + 1), d = daysBetween(a, t0) + 1;
      var datePct = Math.max(0, Math.min(1, d / n)), pct = planned ? actual / planned : 0;
      var status = pct > 1 ? 'overPlan' : (pct - datePct > 0.08 ? 'fast' : 'onTrack');
      return { s: s, actual: actual, planned: planned, pct: pct, datePct: datePct, n: n, d: Math.max(0, Math.min(n, d)), status: status,
        ended: today > s.jobEnd, notStarted: today < s.jobStart, left: round2(planned - actual) };
    });
  }

  var WORKER_COLORS = ['#4a7a68', '#2f7fc1', '#8e6bbf', '#e09a2b', '#3b9aa0', '#c0574f'];
  function workerColor(w) { var i = db.workers.indexOf(w); return WORKER_COLORS[(i < 0 ? 0 : i) % WORKER_COLORS.length]; }
  function dattr(d) { return d ? ' data-drill="' + esc(d) + '" role="button" tabindex="0"' : ''; }
  // Donut chart: segs [{ label, value, color, drill }]
  function donut(segs, big, small) {
    var total = sumOf(segs, function (x) { return x.value; }) || 1, r = 52, c = 2 * Math.PI * r, off = 0;
    var arcs = segs.filter(function (x) { return x.value > 0; }).map(function (x) {
      var len = x.value / total * c, a = '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="' + x.color + '" stroke-width="22" stroke-dasharray="' + len.toFixed(2) + ' ' + (c - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '"' + (x.drill ? ' class="dr" data-drill="' + esc(x.drill) + '"' : '') + '><title>' + esc(x.label) + '</title></circle>';
      off += len; return a;
    }).join('');
    return '<div class="donut-wrap"><svg class="donut" viewBox="0 0 140 140" role="img" aria-label="' + esc(segs.map(function (x) { return x.label + ' ' + pctTxt(x.value / total); }).join(', ')) + '">' +
      '<g transform="rotate(-90 70 70)"><circle cx="70" cy="70" r="' + r + '" fill="none" stroke="#e8eeeb" stroke-width="22"/>' + arcs + '</g>' +
      '<text x="70" y="68" text-anchor="middle" class="d-big">' + esc(big) + '</text><text x="70" y="86" text-anchor="middle" class="d-small">' + esc(small) + '</text></svg>' +
      '<ul class="dlegend">' + segs.map(function (x) {
        return '<li' + (x.drill ? ' class="dr"' + dattr(x.drill) : '') + '><i class="dot" style="background:' + x.color + '"></i><span>' + esc(x.label) + '</span><b>' + pctTxt(x.value / total) + '</b>' + (x.note ? '<em>' + esc(x.note) + '</em>' : '') + '</li>';
      }).join('') + '</ul></div>';
  }
  // Stacked columns: cols [{ label, segs:[{ v, color, title }] }], legend [{ label, color }], line: optional value for a dashed guide
  function columns(cols, legend) {
    var max = Math.max.apply(null, cols.map(function (c) { return sumOf(c.segs, function (x) { return x.v; }); })) || 1;
    return '<div class="vchart">' + cols.map(function (c) {
      var tot = sumOf(c.segs, function (x) { return x.v; });
      return '<div class="vcol' + (c.drill ? ' dr' : '') + '"' + dattr(c.drill) + (c.drill ? ' aria-label="' + esc(c.label + ': ' + Math.round(tot) + ' h') + '"' : '') + '><div class="vval">' + (tot ? Math.round(tot) : '') + '</div><div class="vstack">' + c.segs.map(function (x) {
        return x.v ? '<i style="height:' + (x.v / max * 100).toFixed(2) + '%;background:' + x.color + '" title="' + esc(x.title || '') + '"' + (x.drill ? ' data-drill="' + esc(x.drill) + '"' : '') + '></i>' : '';
      }).join('') + '</div><div class="vlab">' + esc(c.label) + '</div></div>';
    }).join('') + '</div>' + (legend ? '<div class="legend">' + legend.map(function (l) { return '<span' + (l.drill ? ' class="dr"' + dattr(l.drill) : '') + '><i class="dot" style="background:' + l.color + '"></i>' + esc(l.label) + '</span>'; }).join('') + '</div>' : '');
  }
  // Horizontal bars per worker with an overtime line: rows [{ name, total, ot, color }]
  function otBars(rows, lim, max) {
    return '<div class="otbars">' + rows.map(function (r) {
      var reg = r.total - r.ot;
      return '<div class="sbar wide' + (r.drill ? ' dr' : '') + '"' + dattr(r.drill) + '><span>' + esc(r.name) + '</span><div class="bar tall"><i style="width:' + (reg / max * 100).toFixed(1) + '%;background:' + (r.color || 'var(--green)') + '"></i>' +
        (r.ot ? '<i style="width:' + (r.ot / max * 100).toFixed(1) + '%;background:var(--bad)"></i>' : '') + '<b class="limline" style="left:' + (lim / max * 100).toFixed(1) + '%"></b></div>' +
        '<span class="num">' + fmtHours(r.total) + ' h' + (r.ot ? ' <em class="badtxt">+' + fmtHours(r.ot) + '</em>' : '') + '</span></div>';
    }).join('') + '<div class="legend"><span><i class="lim-key"></i>' + esc(t('otLine', { n: lim })) + '</span><span><i class="dot" style="background:var(--bad)"></i>' + esc(t('otHours')) + '</span></div></div>';
  }

  function noDataCard() { return '<section class="card"><p class="muted">' + esc(t('noData')) + '</p></section>'; }

  function reportsView() {
    var list = reportEntries(), wd = wagesData(list), r = reportRange();
    var picks = [['timesheets', 'rTimesheets', 'rTimesheetsSub'], ['sites', 'rSites', 'rSitesSub'], ['plan', 'rPlan', 'rPlanSub'], ['wages', 'rWages', 'rWagesSub']];
    var html = '<section class="card"><h2>' + esc(t('repTitle')) + '</h2><p class="sub">' + esc(t('repSub')) + '</p>' +
      '<div class="rpick">' + picks.map(function (x) {
        return '<button type="button" data-report="' + x[0] + '" class="' + (report === x[0] ? 'on' : '') + '" aria-pressed="' + (report === x[0]) + '"><b>' + esc(t(x[1])) + '</b><span>' + esc(t(x[2])) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="rfilters"><div><label for="rPeriod">' + esc(t('period')) + '</label><select id="rPeriod">' +
      [['this', 'thisWeek'], ['last', 'lastWeek'], ['4w', 'last4'], ['8w', 'last8'], ['custom', 'custom']].map(function (p) {
        return '<option value="' + p[0] + '"' + (rf.period === p[0] ? ' selected' : '') + '>' + esc(t(p[1])) + '</option>';
      }).join('') + '</select></div>' +
      (rf.period === 'custom' ? '<div><label for="rFrom">' + esc(t('from')) + '</label><input id="rFrom" type="date" value="' + esc(rf.from) + '"></div>' +
        '<div><label for="rTo">' + esc(t('to')) + '</label><input id="rTo" type="date" value="' + esc(rf.to) + '"></div>' : '') +
      '<div><label for="rWorker">' + esc(t('worker')) + '</label><select id="rWorker"><option value="all">' + esc(t('all')) + '</option>' +
      db.workers.map(function (w) { return '<option value="' + w.id + '"' + (rf.worker === w.id ? ' selected' : '') + '>' + esc(w.name) + '</option>'; }).join('') + '</select></div>' +
      '<div><label for="rClient">' + esc(t('client')) + '</label><select id="rClient"><option value="all">' + esc(t('allClients')) + '</option>' +
      clientList().map(function (c) { return '<option value="' + esc(c) + '"' + (rf.client === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div></div>' +
      '<p class="muted rspan">' + esc(fmtDayLong(r.fromS) + ' \u2013 ' + fmtDayLong(r.toS)) + '</p>' +
      '<button class="btn" id="repXlsxBtn" type="button">' + esc(t('repXlsx')) + '</button><p class="muted rnote">' + esc(t('repXlsxNote')) + '</p></section>';

    if (report !== 'plan') {
      html += '<div class="stats"><div class="stat"><div class="n">' + fmtHours(wd.totals.hours || 0) + '</div><div class="t">' + esc(t('hours')) + '</div></div>' +
        '<div class="stat"><div class="n">' + list.length + '</div><div class="t">' + esc(t('kShifts')) + '</div></div>' +
        '<div class="stat"><div class="n">' + esc(money(wd.totals.total)) + '</div><div class="t">' + esc(t('kLabour')) + '</div></div>' +
        '<div class="stat"><div class="n' + (wd.totals.ot ? ' bad' : '') + '">' + fmtHours(wd.totals.ot || 0) + '</div><div class="t">' + esc(t('kOt')) + '</div></div></div>';
    }
    if (report === 'timesheets') html += timesheetsView(list);
    else if (report === 'sites') html += sitesView(list);
    else if (report === 'plan') html += planView();
    else html += wagesView(list, wd);
    return html + drillPanel();
  }

  function timesheetsView(list) {
    var weeks = weeklyData(list), lim = otLimit();
    if (!weeks.length) return noDataCard();
    var workersIn = db.workers.filter(function (w) { return weeks.some(function (wk) { return wk.rows.some(function (r) { return r.w === w; }); }); });
    var chart = columns(weeks.slice().reverse().map(function (wk) {
      return { label: fmtDay(parseYmd(wk.monday)), drill: 'week|' + wk.monday, segs: workersIn.map(function (w) {
        var r = wk.rows.filter(function (x) { return x.w === w; })[0];
        return { v: r ? r.total : 0, color: workerColor(w), title: w.name + ': ' + (r ? fmtHours(r.total) : 0) + ' h', drill: 'ww|' + wk.monday + '|' + w.id };
      }) };
    }), workersIn.map(function (w) { return { label: w.name, color: workerColor(w), drill: 'worker|' + w.id }; }));
    var maxH = Math.max(lim + 8, Math.max.apply(null, weeks.map(function (wk) { return Math.max.apply(null, wk.rows.map(function (r) { return r.total; })); })));
    var html = '<section class="card"><h3>' + esc(t('teamWeek')) + '</h3>' + chart + '<p class="hint">' + esc(t('drillHint')) + '</p></section>';
    return html + weeks.map(function (wk, i) {
      var bars = otBars(wk.rows.map(function (r) { return { name: r.w.name, total: r.total, ot: r.ot, color: workerColor(r.w), drill: 'ww|' + wk.monday + '|' + r.w.id }; }), lim, maxH);
      var head = '<tr><th class="name">' + esc(t('worker')) + '</th>' + wk.days.map(function (d) {
        return '<th class="num">' + esc(d.toLocaleDateString(loc(), { weekday: 'short' })) + '<br><span class="dnum">' + d.getDate() + '</span></th>';
      }).join('') + '<th class="num">' + esc(t('dayTotal')) + '</th><th class="num">' + esc(t('ot')) + '</th></tr>';
      var body = wk.rows.map(function (r) {
        return '<tr><td class="name"><b>' + esc(r.w.name) + '</b></td>' + r.days.map(function (h) {
          return '<td class="num' + (h ? '' : ' dim') + '">' + (h ? fmtHours(h) : '\u2013') + '</td>';
        }).join('') + '<td class="num"><b>' + fmtHours(r.total) + '</b></td><td class="num">' + (r.ot ? '<span class="pill bad">' + fmtHours(r.ot) + '</span>' : '<span class="dim">\u2013</span>') + '</td></tr>';
      }).join('');
      var foot = '<tr class="tot"><td class="name">' + esc(t('total')) + '</td>' + wk.dayTotals.map(function (h) {
        return '<td class="num">' + (h ? fmtHours(h) : '\u2013') + '</td>';
      }).join('') + '<td class="num">' + fmtHours(wk.total) + '</td><td class="num">' + (wk.ot ? fmtHours(wk.ot) : '\u2013') + '</td></tr>';
      return '<section class="card"><details' + (i < 2 ? ' open' : '') + '><summary class="wksum"><span>' + esc(t('weekOf', { date: fmtDayLong(wk.monday) })) + '</span>' +
        '<span class="wkh">' + fmtHours(wk.total) + ' h' + (wk.ot ? ' \u00b7 <span class="badtxt">' + fmtHours(wk.ot) + ' h ' + esc(t('ot').toLowerCase()) + '</span>' : '') + '</span></summary>' +
        bars + '<h4 class="sub-h">' + esc(t('dayByDay')) + '</h4>' +
        '<div class="tblwrap"><table class="tbl ts"><thead>' + head + '</thead><tbody>' + body + foot + '</tbody></table></div></details></section>';
    }).join('');
  }

  function sitesView(list) {
    var d = sitesData(list);
    if (!d.total) return noDataCard();
    var max = Math.max.apply(null, d.clients.map(function (c) { return c.hours; })) || 1;
    var bars = d.clients.map(function (c) {
      var col = clientColor(c.client);
      return '<div class="cbar"><div class="cbar-top dr"' + dattr('client|' + c.client) + '><b><i class="dot" style="background:' + col + '"></i>' + esc(c.client) + '</b><span><b>' + fmtHours(c.hours) + ' h</b> \u00b7 ' + pctTxt(c.share) + '</span></div>' +
        '<div class="bar"><i style="width:' + (c.hours / max * 100).toFixed(1) + '%;background:' + col + '"></i></div>' +
        c.sites.map(function (x) {
          return '<div class="sbar dr"' + dattr('site|' + x.s.id) + '><span>' + esc(x.s.name) + '</span><div class="bar thin"><i style="width:' + (x.hours / max * 100).toFixed(1) + '%;background:' + col + ';opacity:.5"></i></div><span class="num">' + fmtHours(x.hours) + ' h</span></div>';
        }).join('') +
        '<div class="muted cbar-cost">' + esc(t('cost')) + ': ' + esc(money(c.cost)) + '</div></div>';
    }).join('');
    var chart = columns(d.weekly.map(function (w) {
      return { label: fmtDay(parseYmd(w.monday)), drill: 'week|' + w.monday, segs: d.clients.map(function (c) {
        var h = w.byClient[c.client] || 0;
        return { v: h, color: clientColor(c.client), title: c.client + ': ' + fmtHours(round2(h)) + ' h', drill: 'client|' + c.client };
      }) };
    }), d.clients.map(function (c) { return { label: c.client, color: clientColor(c.client), drill: 'client|' + c.client }; }));
    var pie = donut(d.clients.map(function (c) { return { label: c.client, value: c.hours, color: clientColor(c.client), drill: 'client|' + c.client, note: fmtHours(c.hours) + ' h \u00b7 ' + money(c.cost) }; }), fmtHours(Math.round(d.total)) + ' h', t('hours'));
    var rows = '';
    d.clients.forEach(function (c) {
      c.sites.forEach(function (x) {
        rows += '<tr class="dr"' + dattr('site|' + x.s.id) + '><td class="name">' + esc(c.client) + '</td><td>' + esc(x.s.name) + '</td><td class="num">' + x.shifts + '</td><td class="num"><b>' + fmtHours(x.hours) + '</b></td><td class="num">' + pctTxt(x.share) + '</td><td class="num">' + x.workers + '</td><td class="num">' + esc(money(x.cost)) + '</td></tr>';
      });
    });
    rows += '<tr class="tot"><td class="name">' + esc(t('total')) + '</td><td></td><td class="num">' + list.length + '</td><td class="num">' + fmtHours(d.total) + '</td><td class="num">100' + (lang === 'fr' ? '\u00a0%' : '%') + '</td><td></td><td class="num">' + esc(money(sumOf(d.clients, function (c) { return c.cost; }))) + '</td></tr>';
    return '<p class="hint top">' + esc(t('drillHint')) + '</p><div class="cols"><section class="card"><h3>' + esc(t('shareClient')) + '</h3>' + pie + '</section>' +
      '<section class="card"><h3>' + esc(t('perWeek')) + '</h3>' + chart + '</section></div>' +
      '<section class="card"><h3>' + esc(t('costBySite')) + '</h3>' + bars + '</section>' +
      '<section class="card"><h3>' + esc(t('siteTable')) + '</h3><div class="tblwrap"><table class="tbl"><thead><tr><th class="name">' + esc(t('client')) + '</th><th>' + esc(t('siteCol')) + '</th><th class="num">' + esc(t('shifts')) + '</th><th class="num">' + esc(t('hours')) + '</th><th class="num">' + esc(t('share')) + '</th><th class="num">' + esc(t('workers')) + '</th><th class="num">' + esc(t('cost')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }

  function planView() {
    var cards = planData().map(function (p) {
      var s = p.s, cls = { onTrack: 'ok', fast: 'warn', overPlan: 'bad' }[p.status];
      var html = '<section class="card plan"><div class="plan-head"><div><h3>' + esc(s.name) + '</h3><div class="muted">' + esc(s.client) + ' \u00b7 ' + esc(s.area[lang]) + '</div></div><span class="pill ' + cls + '">' + esc(t(p.status)) + '</span></div>';
      if (editSite === s.id) {
        html += '<div class="plan-edit"><label for="pClient">' + esc(t('clientName')) + '</label><input id="pClient" type="text" maxlength="40" value="' + esc(s.client) + '">' +
          '<label for="pHours">' + esc(t('plannedHours')) + '</label><input id="pHours" type="number" min="1" step="1" inputmode="numeric" value="' + (+s.planned || '') + '">' +
          '<div class="row"><div><label for="pStart">' + esc(t('jobStart')) + '</label><input id="pStart" type="date" value="' + esc(s.jobStart) + '"></div>' +
          '<div><label for="pEnd">' + esc(t('jobEnd')) + '</label><input id="pEnd" type="date" value="' + esc(s.jobEnd) + '"></div></div>' +
          '<div class="row"><button class="btn" id="pSave" type="button">' + esc(t('save')) + '</button><button class="btn secondary" id="pCancel" type="button">' + esc(t('cancel')) + '</button></div></div>';
      } else {
        var over = p.pct > 1, dateTxt = p.ended ? t('ended') : p.notStarted ? t('notStarted') : t('dayOf', { d: p.d, n: p.n });
        html += '<div class="plan-body"><div class="plan-bars">' +
          '<div class="pb-row"><b>' + esc(t('plannedVsActual')) + '</b><button class="iconbtn" type="button" data-editplan="' + s.id + '" aria-label="' + esc(t('edit') + ' ' + s.name) + '">' + PENCIL + '</button></div>' +
          '<div class="bar lg"><i style="width:' + Math.min(100, p.pct * 100).toFixed(1) + '%;background:' + (over ? 'var(--bad)' : (p.status === 'fast' ? '#e09a2b' : '#2f7fc1')) + '"></i></div>' +
          '<div class="pb-legend"><span>' + esc(t('worked', { h: fmtHours(p.actual) })) + '</span><span>' + esc(t('planned', { h: fmtHours(p.planned) })) + '</span></div>' +
          '<div class="pb-row"><b>' + esc(t('dateProgress')) + '</b></div>' +
          '<div class="bar lg"><i style="width:' + (p.datePct * 100).toFixed(1) + '%;background:#f0a92b"></i></div>' +
          '<div class="pb-legend"><span>' + esc(fmtDayLong(s.jobStart)) + '</span><span class="mid">' + esc(dateTxt) + '</span><span>' + esc(fmtDayLong(s.jobEnd)) + '</span></div></div>' +
          '<div class="plan-big"><div class="big' + (over ? ' bad' : (p.status === 'fast' ? ' warn' : '')) + '">' + fmtHours(Math.abs(p.left) >= 100 ? Math.round(Math.abs(p.left)) : Math.round(Math.abs(p.left) * 10) / 10) + ' h</div><div class="muted">' + esc(over ? t('over') : t('left')) + '</div>' +
          '<div class="pct">' + pctTxt(p.pct) + '</div></div></div>';
      }
      return html + '</section>';
    });
    var pd = planData(), pmax = Math.max.apply(null, pd.map(function (p) { return Math.max(p.planned, p.actual); })) || 1;
    var glance = pd.length ? '<section class="card"><h3>' + esc(t('glance')) + '</h3><div class="glance">' + pd.map(function (p) {
      var over = p.pct > 1, col = over ? 'var(--bad)' : (p.status === 'fast' ? '#e09a2b' : '#2f7fc1');
      return '<div class="sbar wide dr"' + dattr('site|' + p.s.id) + '><span>' + esc(p.s.name) + '<br><small class="muted">' + esc(p.s.client) + '</small></span>' +
        '<div class="bar tall track"><i style="width:' + (p.actual / pmax * 100).toFixed(1) + '%;background:' + col + '"></i><b class="limline pmark" style="left:' + (p.planned / pmax * 100).toFixed(1) + '%"></b></div>' +
        '<span class="num"><b' + (over ? ' class="badtxt"' : '') + '>' + pctTxt(p.pct) + '</b><br><small class="muted">' + fmtHours(Math.round(p.actual)) + ' / ' + fmtHours(p.planned) + ' h</small></span></div>';
    }).join('') + '<div class="legend"><span><i class="dot" style="background:#2f7fc1"></i>' + esc(t('onTrack')) + '</span><span><i class="dot" style="background:#e09a2b"></i>' + esc(t('fast')) + '</span><span><i class="dot" style="background:var(--bad)"></i>' + esc(t('overPlan')) + '</span><span><i class="lim-key"></i>' + esc(t('plannedMark')) + '</span></div><p class="hint">' + esc(t('drillHint')) + '</p></div></section>' : '';
    return '<p class="note">' + esc(t('planNote')) + '</p>' + glance + '<div class="plan-grid">' + (cards.join('') || noDataCard()) + '</div>';
  }

  function wagesView(list, d) {
    var lim = otLimit();
    var setting = '<section class="card"><div class="otset"><label for="otH">' + esc(t('otAfter')) + '</label><input id="otH" type="number" min="1" max="80" step="1" inputmode="numeric" value="' + lim + '"><span>' + esc(t('otAfterUnit')) + '</span></div><p class="muted" style="margin:8px 0 0">' + esc(t('otNote')) + '</p></section>';
    if (!d.rows.length) return setting + noDataCard();
    var pie = donut([{ label: t('regPay'), value: d.totals.regPay, color: 'var(--green)', note: money(d.totals.regPay) }, { label: t('otPay'), value: d.totals.otPay, color: '#c0574f', note: money(d.totals.otPay) }], money(Math.round(d.totals.total)).replace(/[.,]00(?=\D*$)/, ''), t('totalPay'));
    var max = Math.max.apply(null, d.rows.map(function (r) { return r.total; })) || 1;
    var bars = d.rows.map(function (r) {
      return '<div class="sbar wide dr"' + dattr('worker|' + r.w.id) + '><span>' + esc(r.w.name) + '</span><div class="bar tall"><i style="width:' + (r.regPay / max * 100).toFixed(1) + '%;background:var(--green)"></i><i style="width:' + (r.otPay / max * 100).toFixed(1) + '%;background:#c0574f"></i></div><span class="num">' + esc(money(r.total)) + '</span></div>';
    }).join('') + '<div class="legend"><span><i class="dot" style="background:var(--green)"></i>' + esc(t('regPay')) + '</span><span><i class="dot" style="background:#c0574f"></i>' + esc(t('otPay')) + '</span></div>';
    var weeks = weeklyData(list).reverse();
    var wchart = columns(weeks.map(function (wk) {
      return { label: fmtDay(parseYmd(wk.monday)), drill: 'week|' + wk.monday, segs: [
        { v: wk.total - wk.ot, color: 'var(--green)', title: t('regHours') + ': ' + fmtHours(round2(wk.total - wk.ot)) + ' h' },
        { v: wk.ot, color: '#c0574f', title: t('otHours') + ': ' + fmtHours(wk.ot) + ' h' }] };
    }), [{ label: t('regHours'), color: 'var(--green)' }, { label: t('otHours'), color: '#c0574f' }]);
    var rows = d.rows.map(function (r) {
      return '<tr><td class="name"><b>' + esc(r.w.name) + '</b></td><td class="num"><input class="rate" type="number" min="0" step="0.25" inputmode="decimal" data-rate="' + r.w.id + '" value="' + r.rate.toFixed(2) + '" aria-label="' + esc(t('payRate') + ' ' + r.w.name) + '"></td>' +
        '<td class="num">' + fmtHours(r.hours) + '</td><td class="num">' + fmtHours(r.reg) + '</td><td class="num">' + (r.ot ? '<span class="pill bad">' + fmtHours(r.ot) + '</span>' : '\u2013') + '</td>' +
        '<td class="num">' + esc(money(r.regPay)) + '</td><td class="num">' + (r.otPay ? esc(money(r.otPay)) : '\u2013') + '</td><td class="num"><b>' + esc(money(r.total)) + '</b></td></tr>';
    }).join('') + '<tr class="tot"><td class="name">' + esc(t('total')) + '</td><td></td><td class="num">' + fmtHours(d.totals.hours) + '</td><td class="num">' + fmtHours(d.totals.reg) + '</td><td class="num">' + fmtHours(d.totals.ot) + '</td><td class="num">' + esc(money(d.totals.regPay)) + '</td><td class="num">' + esc(money(d.totals.otPay)) + '</td><td class="num">' + esc(money(d.totals.total)) + '</td></tr>';
    var otw = [];
    d.rows.forEach(function (r) { r.otWeeks.forEach(function (x) { otw.push({ w: r.w, x: x }); }); });
    otw.sort(function (a, b) { return b.x.monday.localeCompare(a.x.monday); });
    var otList = otw.length ? '<ul class="list">' + otw.map(function (o) {
      return '<li class="dr"' + dattr('ww|' + o.x.monday + '|' + o.w.id) + '><div class="l"><div>' + esc(o.w.name) + '</div><div class="muted">' + esc(t('otWeekRow', { date: fmtDayLong(o.x.monday), h: fmtHours(o.x.h), ot: fmtHours(o.x.ot) })) + '</div></div><div class="r"><span class="pill bad">+' + fmtHours(o.x.ot) + ' h</span></div></li>';
    }).join('') + '</ul>' : '<p class="muted">' + esc(t('noOt', { n: lim })) + '</p>';
    return '<p class="hint top">' + esc(t('drillHint')) + '</p><div class="cols"><section class="card"><h3>' + esc(t('payMix')) + '</h3>' + pie + '</section><section class="card"><h3>' + esc(t('payByWorker')) + '</h3>' + bars + '</section></div>' +
      '<div class="cols"><section class="card"><h3>' + esc(t('hoursOtWeek')) + '</h3>' + wchart + '</section><section class="card"><h3>' + esc(t('otWeeks')) + '</h3>' + otList + '</section></div>' +
      setting +
      '<section class="card"><h3>' + esc(t('details')) + '</h3><p class="sub">' + esc(t('rateNote')) + '</p><div class="tblwrap"><table class="tbl wages"><thead><tr><th class="name">' + esc(t('worker')) + '</th><th class="num">' + esc(t('rate')) + '</th><th class="num">' + esc(t('hours')) + '</th><th class="num">' + esc(t('regular')) + '</th><th class="num">' + esc(t('ot')) + '</th><th class="num">' + esc(t('regPay')) + '</th><th class="num">' + esc(t('otPay')) + '</th><th class="num">' + esc(t('totalPay')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }

  // ---------- Drill-down ----------
  // Keys: week|YYYY-MM-DD, ww|YYYY-MM-DD|workerId, worker|workerId, client|name, site|siteId
  function drillView(key) {
    var i = key.indexOf('|'), kind = key.slice(0, i), rest = key.slice(i + 1), parts = rest.split('|');
    var all = reportEntries(), lim = otLimit(), html = '', title = '';
    var sum = function (l) { return round2(sumOf(l, entryHours)); };
    function shiftList(l) {
      l = l.slice().sort(function (a, b) { return (b.date + b.start).localeCompare(a.date + a.start); });
      return l.length ? '<ul class="list">' + l.map(function (e) {
        var s = site(e.siteId), w = worker(e.workerId);
        return '<li><div class="l"><div>' + esc(fmtDate(e.date)) + ' \u00b7 ' + esc(w.name) + '</div><div class="muted">' + esc(s.name + ' \u00b7 ' + (s.client || '')) + ' \u00b7 ' + esc(fmtTime(e.start)) + ' \u2013 ' + esc(fmtTime(e.end)) +
          (e.breakMin ? ' \u00b7 ' + e.breakMin + ' min' : '') + (e.notes ? '<br>' + esc(e.notes) : '') + '</div></div><div class="r"><div><b>' + fmtHours(entryHours(e)) + ' h</b></div>' + pill(e.inCheck, e.method) + '</div></li>';
      }).join('') + '</ul>' : '<p class="muted">' + esc(t('noShifts')) + '</p>';
    }
    function card(h, body) { return '<section class="dcard">' + (h ? '<h3>' + esc(h) + '</h3>' : '') + body + '</section>'; }
    function stats(items) {
      return '<div class="stats dstats">' + items.map(function (x) {
        return '<div class="stat"><div class="n' + (x[2] ? ' bad' : '') + '">' + esc(x[0]) + '</div><div class="t">' + esc(x[1]) + '</div></div>';
      }).join('') + '</div>';
    }
    // Weekly stacked columns for a list of entries, split by a key (site name, worker name)
    function weekCols(l, colorOf, segKeyOf, segDrill, colDrill) {
      var weeks = {};
      l.forEach(function (e) { var m = ymd(mondayOf(e.date)); (weeks[m] = weeks[m] || []).push(e); });
      return Object.keys(weeks).sort().map(function (m) {
        var groups = {};
        weeks[m].forEach(function (e) { var k = segKeyOf(e); groups[k] = (groups[k] || 0) + entryHours(e); });
        return { label: fmtDay(parseYmd(m)), drill: colDrill ? colDrill(m) : null, segs: Object.keys(groups).map(function (k) {
          return { v: groups[k], color: colorOf(k), title: k + ': ' + fmtHours(round2(groups[k])) + ' h', drill: segDrill ? segDrill(m, k) : null };
        }) };
      });
    }
    function dayLabel(d) { return d.toLocaleDateString(loc(), { weekday: 'short' }) + ' ' + d.getDate(); }
    function workerByName(name) { return db.workers.filter(function (x) { return x.name === name; })[0]; }

    if (kind === 'week') {
      var m = parts[0], mon = parseYmd(m), wl = all.filter(function (e) { return ymd(mondayOf(e.date)) === m; });
      title = t('weekOf', { date: fmtDayLong(m) });
      var days = []; for (var d = 0; d < 7; d++) days.push(addDays(mon, d));
      var ws = db.workers.filter(function (w) { return wl.some(function (e) { return e.workerId === w.id; }); });
      var cols = days.map(function (day) {
        var ds = ymd(day);
        return { label: dayLabel(day), segs: ws.map(function (w) {
          var h = sumOf(wl.filter(function (e) { return e.workerId === w.id && e.date === ds; }), entryHours);
          return { v: h, color: workerColor(w), title: w.name + ': ' + fmtHours(round2(h)) + ' h', drill: 'ww|' + m + '|' + w.id };
        }) };
      });
      var rows = ws.map(function (w) {
        var h = sum(wl.filter(function (e) { return e.workerId === w.id; }));
        return { name: w.name, total: h, ot: round2(Math.max(0, h - lim)), color: workerColor(w), drill: 'ww|' + m + '|' + w.id };
      });
      var maxH = Math.max(lim + 8, Math.max.apply(null, rows.map(function (r) { return r.total; }).concat([0])));
      var byC = clientList().map(function (c) {
        var l = wl.filter(function (e) { return clientOf(e.siteId) === c; });
        return { label: c, value: sum(l), color: clientColor(c), drill: 'client|' + c, note: fmtHours(sum(l)) + ' h' };
      }).filter(function (x) { return x.value; });
      var otT = round2(sumOf(rows, function (r) { return r.ot; }));
      html = stats([[fmtHours(sum(wl)), t('hours')], [String(wl.length), t('kShifts')], [fmtHours(otT), t('kOt'), otT > 0]]) +
        card(t('byDay'), columns(cols, ws.map(function (w) { return { label: w.name, color: workerColor(w), drill: 'ww|' + m + '|' + w.id }; }))) +
        card(t('hoursByWorker'), otBars(rows, lim, maxH) + '<p class="hint">' + esc(t('tapWorker')) + '</p>') +
        (byC.length ? card(t('byClientWeek'), donut(byC, fmtHours(Math.round(sum(wl))) + ' h', t('hours'))) : '');
    } else if (kind === 'ww' || kind === 'worker') {
      var w = worker(kind === 'ww' ? parts[1] : parts[0]);
      if (!w) return { title: '', html: '' };
      var l = all.filter(function (e) { return e.workerId === w.id && (kind === 'worker' || ymd(mondayOf(e.date)) === parts[0]); });
      title = w.name + (kind === 'ww' ? ' \u00b7 ' + t('weekOf', { date: fmtDayLong(parts[0]) }) : '');
      var wkTotals = {};
      l.forEach(function (e) { var mm = ymd(mondayOf(e.date)); wkTotals[mm] = (wkTotals[mm] || 0) + entryHours(e); });
      var otW = round2(sumOf(Object.keys(wkTotals), function (k) { return Math.max(0, wkTotals[k] - lim); })), hrs = sum(l), rt = rateOf(w);
      var pay = round2((hrs - otW) * rt + otW * rt * 1.5);
      html = stats([[fmtHours(hrs), t('hours')], [String(l.length), t('kShifts')], [fmtHours(otW), t('kOt'), otW > 0], [money(pay), t('estPay')]]);
      if (kind === 'ww') {
        var mon2 = parseYmd(parts[0]), dcols = [];
        for (var k = 0; k < 7; k++) {
          var dd = addDays(mon2, k), dss = ymd(dd), hh = sumOf(l.filter(function (e) { return e.date === dss; }), entryHours);
          dcols.push({ label: dayLabel(dd), segs: [{ v: hh, color: workerColor(w), title: fmtHours(round2(hh)) + ' h' }] });
        }
        html += card(t('byDay'), columns(dcols)) + card(t('shiftsList'), shiftList(l));
      } else {
        var cols2 = Object.keys(wkTotals).sort().map(function (mm) {
          var tot = wkTotals[mm], ot = Math.max(0, tot - lim);
          return { label: fmtDay(parseYmd(mm)), drill: 'ww|' + mm + '|' + w.id, segs: [
            { v: tot - ot, color: workerColor(w), title: t('regHours') + ': ' + fmtHours(round2(tot - ot)) + ' h' },
            { v: ot, color: 'var(--bad)', title: t('otHours') + ': ' + fmtHours(round2(ot)) + ' h' }] };
        });
        var bySite = db.sites.map(function (s) {
          var sl = l.filter(function (e) { return e.siteId === s.id; });
          return { label: s.name + ' \u00b7 ' + s.client, value: sum(sl), color: clientColor(s.client), drill: 'site|' + s.id, note: fmtHours(sum(sl)) + ' h' };
        }).filter(function (x) { return x.value; });
        html += card(t('perWeekWorker'), columns(cols2, [{ label: t('regHours'), color: workerColor(w) }, { label: t('otHours'), color: 'var(--bad)' }]) + '<p class="hint">' + esc(t('drillHint')) + '</p>') +
          (bySite.length ? card(t('sitesWorked'), donut(bySite, fmtHours(Math.round(hrs)) + ' h', t('hours'))) : '') +
          card(t('recentShifts'), shiftList(l));
      }
    } else if (kind === 'client') {
      var c = rest, cl = all.filter(function (e) { return clientOf(e.siteId) === c; });
      title = c;
      var sitesC = db.sites.filter(function (s) { return (s.client || '\u2014') === c; });
      var siteColor = function (name) { var i2 = sitesC.map(function (s) { return s.name; }).indexOf(name); return ['#4a7a68', '#2f7fc1', '#e09a2b', '#8e6bbf'][(i2 < 0 ? 0 : i2) % 4]; };
      var wcols = weekCols(cl, siteColor, function (e) { return site(e.siteId).name; },
        function (mm, k) { var s2 = sitesC.filter(function (s) { return s.name === k; })[0]; return s2 ? 'site|' + s2.id : null; },
        function (mm) { return 'week|' + mm; });
      var wrows = db.workers.map(function (w2) {
        return { name: w2.name, total: sum(cl.filter(function (e) { return e.workerId === w2.id; })), color: workerColor(w2), drill: 'worker|' + w2.id };
      }).filter(function (r) { return r.total; });
      var mx = Math.max.apply(null, wrows.map(function (x) { return x.total; }).concat([1]));
      var cost = round2(sumOf(cl, function (e) { return entryHours(e) * rateOf(worker(e.workerId)); }));
      html = stats([[fmtHours(sum(cl)), t('hours')], [String(cl.length), t('kShifts')], [money(cost), t('cost')]]) +
        card(t('perWeek'), columns(wcols, sitesC.map(function (s) { return { label: s.name, color: siteColor(s.name), drill: 'site|' + s.id }; }))) +
        card(t('workersCol'), '<div class="otbars">' + wrows.map(function (r) {
          return '<div class="sbar wide dr"' + dattr(r.drill) + '><span>' + esc(r.name) + '</span><div class="bar tall"><i style="width:' + (r.total / mx * 100).toFixed(1) + '%;background:' + r.color + '"></i></div><span class="num">' + fmtHours(r.total) + ' h</span></div>';
        }).join('') + '</div>');
    } else if (kind === 'site') {
      var st = site(parts[0]);
      if (!st) return { title: '', html: '' };
      var sl2 = all.filter(function (e) { return e.siteId === st.id; });
      title = st.name + ' \u00b7 ' + st.client;
      var scols = weekCols(sl2, function (name) { var ww = workerByName(name); return ww ? workerColor(ww) : '#999'; }, function (e) { return worker(e.workerId).name; },
        function (mm, name) { var ww = workerByName(name); return ww ? 'ww|' + mm + '|' + ww.id : null; }, function (mm) { return 'week|' + mm; });
      var wIn = db.workers.filter(function (x) { return sl2.some(function (e) { return e.workerId === x.id; }); });
      var cost2 = round2(sumOf(sl2, function (e) { return entryHours(e) * rateOf(worker(e.workerId)); }));
      html = stats([[fmtHours(sum(sl2)), t('hours')], [String(sl2.length), t('kShifts')], [money(cost2), t('cost')]]) +
        card(t('perWeek'), columns(scols, wIn.map(function (x) { return { label: x.name, color: workerColor(x), drill: 'worker|' + x.id }; }))) +
        card(t('recentShifts'), shiftList(sl2));
    }
    return { title: title, html: html };
  }

  function drillPanel() {
    if (!drillStack.length) return '';
    var v = drillView(drillStack[drillStack.length - 1]);
    if (!v.title) { drillStack = []; return ''; }
    return '<div class="drill-backdrop" data-drillclose></div><section class="drill" role="dialog" aria-modal="true" aria-label="' + esc(v.title) + '">' +
      '<div class="drill-head">' + (drillStack.length > 1 ? '<button class="btn small secondary" type="button" data-drillback>\u2190 ' + esc(t('drillBack')) + '</button>' : '<span></span>') +
      '<button class="iconbtn xbtn" type="button" data-drillclose aria-label="' + esc(t('close')) + '">\u2715</button></div>' +
      '<h2>' + esc(v.title) + '</h2><p class="muted dsub">' + esc(reportPeriodLabel()) + '</p>' + v.html + '</section>';
  }

  function reportsPayload() {
    var list = reportEntries(), weeks = weeklyData(list), sd = sitesData(list), wd = wagesData(list);
    var otWeeks = [];
    wd.rows.forEach(function (r) { r.otWeeks.forEach(function (x) { otWeeks.push({ worker: r.w.name, monday: x.monday, hours: x.h, ot: x.ot }); }); });
    otWeeks.sort(function (a, b) { return a.monday.localeCompare(b.monday) || a.worker.localeCompare(b.worker); });
    return {
      lang: lang, periodLabel: reportPeriodLabel(), generated: new Date(), otHours: otLimit(), active: ['timesheets', 'sites', 'plan', 'wages'].indexOf(report),
      kpis: { hours: wd.totals.hours || 0, shifts: list.length, labour: wd.totals.total || 0, ot: wd.totals.ot || 0 },
      weeks: weeks.slice().reverse().map(function (wk) {
        return { monday: wk.monday, label: t('weekOf', { date: fmtDayLong(wk.monday) }), days: wk.days.map(ymd), rows: wk.rows.map(function (r) { return { worker: r.w.name, days: r.days, total: r.total, ot: r.ot }; }) };
      }),
      clients: sd.clients.map(function (c) { return { client: c.client, sites: c.sites.map(function (x) { return { site: x.s.name, shifts: x.shifts, hours: x.hours, workers: x.workers, cost: x.cost }; }) }; }),
      weekly: sd.weekly.map(function (w) { return { monday: w.monday, byClient: w.byClient }; }),
      plan: planData().map(function (p) {
        return { site: p.s.name, client: p.s.client, start: p.s.jobStart, end: p.s.jobEnd, planned: p.planned, actual: p.actual, datePct: p.datePct, status: t(p.status), statusKey: p.status };
      }),
      wages: wd.rows.map(function (r) { return { worker: r.w.name, rate: r.rate, hours: r.hours, ot: r.ot }; }),
      otWeeks: otWeeks
    };
  }

  function downloadReports() {
    var btn = el('repXlsxBtn'); btn.disabled = true; toast(t('xlsxBusy'));
    var ready = (window.ExcelJS ? Promise.resolve() : loadScript('vendor/exceljs-4.4.0.min.js'))
      .then(function () { return window.PinPunchReportsXlsx ? null : loadScript('reports-xlsx.js?v=1'); });
    ready.then(function () {
      return window.PinPunchReportsXlsx.build(window.ExcelJS, reportsPayload()).xlsx.writeBuffer();
    }).then(function (buf) {
      var blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = (lang === 'fr' ? 'PinPunch rapports ' : 'PinPunch reports ') + ymd(new Date()) + '.xlsx';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast(t('repXlsxDone'));
    }).catch(function (err) { if (window.console) console.error(err); toast(t('xlsxFail')); })
      .then(function () { var b = el('repXlsxBtn'); if (b) b.disabled = false; });
  }

  function bindReports() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-report]'), function (b) {
      b.onclick = function () { report = b.getAttribute('data-report'); editSite = null; drillStack = []; render(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-drill]'), function (n) {
      var go = function (ev) {
        ev.stopPropagation(); if (ev.preventDefault) ev.preventDefault();
        var key = n.getAttribute('data-drill'), fromPanel = !!(n.closest && n.closest('.drill'));
        if (!fromPanel) drillStack = [];
        if (drillStack[drillStack.length - 1] !== key) drillStack.push(key);
        render(); var p = document.querySelector('.drill'); if (p) { p.scrollTop = 0; var h = p.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }
      };
      n.addEventListener('click', go);
      n.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') go(ev); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-drillclose]'), function (b) { b.onclick = function () { drillStack = []; render(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-drillback]'), function (b) { b.onclick = function () { drillStack.pop(); render(); }; });
    el('rPeriod').onchange = function () {
      rf.period = this.value; drillStack = [];
      if (rf.period === 'custom' && (!rf.from || !rf.to)) { rf.from = ymd(weekStart(3)); rf.to = ymd(new Date()); }
      render();
    };
    if (el('rFrom')) {
      el('rFrom').onchange = function () { if (this.value) { rf.from = this.value; render(); } };
      el('rTo').onchange = function () { if (this.value) { rf.to = this.value; render(); } };
    }
    el('rWorker').onchange = function () { rf.worker = this.value; drillStack = []; render(); };
    el('rClient').onchange = function () { rf.client = this.value; drillStack = []; render(); };
    el('repXlsxBtn').onclick = downloadReports;
    Array.prototype.forEach.call(document.querySelectorAll('[data-editplan]'), function (b) {
      b.onclick = function () { editSite = b.getAttribute('data-editplan'); render(); var f = el('pHours'); if (f) f.focus(); };
    });
    if (el('pSave')) {
      el('pSave').onclick = function () {
        var s = site(editSite), h = parseFloat(el('pHours').value), a = el('pStart').value, b = el('pEnd').value, c = el('pClient').value.trim();
        if (!(h > 0) || !a || !b) { toast(t('fillAll')); return; }
        if (b < a) { var x = a; a = b; b = x; }
        var oldClient = s.client;
        s.planned = Math.round(h * 10) / 10; s.jobStart = a; s.jobEnd = b; if (c) s.client = c;
        if (rf.client === oldClient && c && c !== oldClient) rf.client = c;
        save(); editSite = null; toast(t('planSaved', { site: s.name })); render();
      };
      el('pCancel').onclick = function () { editSite = null; render(); };
    }
    if (el('otH')) el('otH').onchange = function () {
      var v = parseInt(this.value, 10); if (!(v >= 1 && v <= 80)) v = OT_DEFAULT;
      db.settings.otHours = v; save(); render();
    };
    Array.prototype.forEach.call(document.querySelectorAll('[data-rate]'), function (inp) {
      inp.onchange = function () {
        var w = worker(inp.getAttribute('data-rate')), v = parseFloat(inp.value);
        w.rate = v >= 0 ? Math.round(v * 100) / 100 : 0; save(); render();
      };
    });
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
        b.onclick = function () { ownerTab = b.getAttribute('data-tab'); drillStack = []; render(); };
      });
      if (el('fWorker')) {
        el('fWorker').onchange = function () { filters.worker = this.value; render(); };
        el('fPeriod').onchange = function () { filters.period = this.value; render(); };
        el('csvBtn').onclick = downloadCsv;
        if (el('csvBtnTop')) el('csvBtnTop').onclick = downloadCsv;
      }
      if (el('xlsxBtn')) el('xlsxBtn').onclick = downloadXlsx;
      if (ownerTab === 'reports') bindReports();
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
    if (reset) reset.onclick = function () { db = makeSample(); save(); filters = { worker: 'all', period: 'all' }; editSite = null; toast(t('resetToast')); render(); };
  }

  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && drillStack.length) { drillStack = []; render(); } });
  el('langBtn').onclick = function () { lang = lang === 'fr' ? 'en' : 'fr'; localStorage.setItem(LANG_KEY, lang); render(); };
  load();
  render();
})();
