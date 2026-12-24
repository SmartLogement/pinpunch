/* PinPunch: builds the Excel reports file (4 sheets) with ExcelJS.
   build(ExcelJS, d) returns an ExcelJS Workbook. d comes from reportsPayload() in app.js:
   { lang, periodLabel, generated, otHours, active, kpis, weeks, clients, weekly, plan, wages, otWeeks } */
(function (root) {
  'use strict';

  var L = {
    en: {
      title: 'PinPunch reports', period: 'Period', demo: 'Demo data with made-up workers and sites.',
      sTs: 'Weekly timesheets', sSites: 'Clients & sites', sPlan: 'Planned vs actual', sWages: 'Wages & overtime',
      weekOf: 'Week of', worker: 'Worker', total: 'Total', ot: 'Overtime', none: 'No hours in this period.',
      client: 'Client', site: 'Site', shifts: 'Shifts', hours: 'Hours', share: 'Share', workers: 'Workers', cost: 'Cost at pay rates',
      clientTotal: 'Total', perWeek: 'Hours per week', weekCol: 'Week of (Monday)',
      start: 'Job starts', end: 'Job ends', planned: 'Planned hours', actual: 'Hours worked', left: 'Hours left', used: '% of plan used',
      time: '% of time passed', status: 'Status', planNote: 'Uses each job\u2019s own dates, not the period above. Hours left below zero means the job is over plan.',
      rate: 'Rate ($/h)', reg: 'Regular hours', otH: 'Overtime hours', regPay: 'Regular pay', otPay: 'Overtime pay', totalPay: 'Total pay',
      wagesNote: 'Overtime = hours past {n} in a week, paid at 1.5\u00d7. Change a rate and the pay updates. Estimates before taxes and deductions.',
      otWeeks: 'Weeks with overtime', noOt: 'Nobody went past {n} hours in a week.',
      money: '$#,##0.00', dateFmt: 'yyyy-mm-dd', dayFmt: 'ddd d'
    },
    fr: {
      title: 'Rapports PinPunch', period: 'P\u00e9riode', demo: 'Donn\u00e9es de d\u00e9mo avec des employ\u00e9s et des sites fictifs.',
      sTs: 'Feuilles de temps', sSites: 'Clients et sites', sPlan: 'Pr\u00e9vu ou r\u00e9el', sWages: 'Salaires et heures sup',
      weekOf: 'Semaine du', worker: 'Employ\u00e9', total: 'Total', ot: 'Heures sup.', none: 'Aucune heure dans cette p\u00e9riode.',
      client: 'Client', site: 'Site', shifts: 'Quarts', hours: 'Heures', share: 'Part', workers: 'Employ\u00e9s', cost: 'Co\u00fbt aux taux horaires',
      clientTotal: 'Total', perWeek: 'Heures par semaine', weekCol: 'Semaine du (lundi)',
      start: 'D\u00e9but du contrat', end: 'Fin du contrat', planned: 'Heures pr\u00e9vues', actual: 'Heures travaill\u00e9es', left: 'Heures restantes', used: '% du plan utilis\u00e9',
      time: '% du temps \u00e9coul\u00e9', status: '\u00c9tat', planNote: 'Suit les dates propres \u00e0 chaque contrat, pas la p\u00e9riode ci-dessus. Des heures restantes sous z\u00e9ro veulent dire que le plan est d\u00e9pass\u00e9.',
      rate: 'Taux ($/h)', reg: 'Heures normales', otH: 'Heures sup.', regPay: 'Paie normale', otPay: 'Paie heures sup.', totalPay: 'Paie totale',
      wagesNote: 'Heures sup. = heures au-del\u00e0 de {n} par semaine, pay\u00e9es \u00e0 1,5\u00d7. Changez un taux et la paie se met \u00e0 jour. Estimations avant imp\u00f4ts et retenues.',
      otWeeks: 'Semaines avec heures sup.', noOt: 'Personne n\u2019a d\u00e9pass\u00e9 {n} heures dans une semaine.',
      money: '#,##0.00 "$"', dateFmt: 'yyyy-mm-dd', dayFmt: 'ddd d'
    }
  };

  var GREEN = 'FF3D6757', GREEN2 = 'FF4A7A68', SOFT = 'FFE6F0EB', BAND = 'FFF4F8F6', LINE = 'FFD8E3DE', INK = 'FF14231D', MUTED = 'FF55665F';
  var RED_BG = 'FFFDE8E6', RED = 'FFA5302A', OK_BG = 'FFE3F4EA', OK = 'FF1F7A4D', AMBER_BG = 'FFFFF3DC', AMBER = 'FF9A5B00', BLUE = 'FF2F7FC1', ORANGE = 'FFF0A92B';

  var Z = '0.00;-0.00;"\u2013"';
  function utcDate(s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function round2(n) { return Math.round((+n || 0) * 100) / 100; }
  function col(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  function fill(c) { return { type: 'pattern', pattern: 'solid', fgColor: { argb: c } }; }
  function thin(c) { return { style: 'thin', color: { argb: c || LINE } }; }
  function fmt(s, vars) { Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); }); return s; }

  function sheet(wb, name, tab, widths) {
    var ws = wb.addWorksheet(name, { views: [{ showGridLines: false }], properties: { tabColor: { argb: tab } }, pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
    widths.forEach(function (w, i) { ws.getColumn(i + 1).width = w; });
    return ws;
  }
  function titleBlock(ws, d, t, name, ncols) {
    ws.mergeCells(1, 1, 1, ncols);
    var c = ws.getCell(1, 1); c.value = t.title + ' \u00b7 ' + name;
    c.font = { size: 18, bold: true, color: { argb: 'FFFFFFFF' } }; c.fill = fill(GREEN); c.alignment = { vertical: 'middle', indent: 1 };
    ws.getRow(1).height = 32;
    ws.mergeCells(2, 1, 2, ncols);
    var c2 = ws.getCell(2, 1); c2.value = t.period + ': ' + d.periodLabel + '   \u00b7   ' + t.demo;
    c2.font = { size: 11, color: { argb: MUTED } }; c2.alignment = { indent: 1 };
    return 4;
  }
  function header(ws, r, labels, c0) {
    c0 = c0 || 1;
    labels.forEach(function (lab, i) {
      var c = ws.getCell(r, c0 + i); c.value = lab;
      c.font = { bold: true, color: { argb: 'FFFFFFFF' } }; c.fill = fill(GREEN2);
      c.alignment = { vertical: 'middle', horizontal: i === 0 ? 'left' : 'center', wrapText: true };
      c.border = { bottom: thin(GREEN) };
    });
    ws.getRow(r).height = 30;
  }
  function band(ws, r, n, i, c0) {
    c0 = c0 || 1;
    for (var k = 0; k < n; k++) {
      var c = ws.getCell(r, c0 + k);
      if (i % 2) c.fill = fill(BAND);
      c.border = { bottom: thin() };
    }
  }
  function totals(ws, r, n, c0) {
    c0 = c0 || 1;
    for (var k = 0; k < n; k++) {
      var c = ws.getCell(r, c0 + k);
      c.font = { bold: true, color: { argb: INK } }; c.fill = fill(SOFT); c.border = { top: thin(GREEN2), bottom: thin(GREEN2) };
    }
  }
  function num(c, v, f) { c.value = v; c.numFmt = f || '0.00'; c.alignment = { horizontal: 'right' }; }
  function formula(c, f, result, nf) { c.value = { formula: f, result: result }; c.numFmt = nf || '0.00'; c.alignment = { horizontal: 'right' }; }
  function noteRow(ws, r, text, ncols) {
    ws.mergeCells(r, 1, r, ncols);
    var c = ws.getCell(r, 1); c.value = text; c.font = { italic: true, size: 10, color: { argb: MUTED } }; c.alignment = { wrapText: true, vertical: 'top' };
    ws.getRow(r).height = 30;
  }

  function build(ExcelJS, d) {
    var t = L[d.lang] || L.en;
    var wb = new ExcelJS.Workbook();
    wb.creator = 'PinPunch'; wb.created = d.generated || new Date();

    // ---------- Weekly timesheets ----------
    var ts = sheet(wb, t.sTs, GREEN2, [22, 9, 9, 9, 9, 9, 9, 9, 10, 11]);
    var r = titleBlock(ts, d, t, t.sTs, 10);
    if (!d.weeks.length) { ts.getCell(r, 1).value = t.none; }
    d.weeks.slice().reverse().forEach(function (wk) {
      var wc = ts.getCell(r, 1); wc.value = wk.label || (t.weekOf + ' ' + wk.monday); wc.font = { bold: true, size: 13, color: { argb: INK } };
      r++;
      header(ts, r, [t.worker].concat(wk.days.map(function () { return ''; }), [t.total, t.ot]));
      wk.days.forEach(function (ds, i) { var c = ts.getCell(r, 2 + i); c.value = utcDate(ds); c.numFmt = t.dayFmt; });
      var first = r + 1;
      wk.rows.forEach(function (row, i) {
        r++;
        ts.getCell(r, 1).value = row.worker;
        row.days.forEach(function (h, k) { var c = ts.getCell(r, 2 + k); if (h) num(c, round2(h)); });
        formula(ts.getCell(r, 9), 'SUM(B' + r + ':H' + r + ')', round2(row.total));
        ts.getCell(r, 9).font = { bold: true };
        formula(ts.getCell(r, 10), 'MAX(0,I' + r + '-' + d.otHours + ')', round2(row.ot), Z);
        band(ts, r, 10, i);
        if (row.ot > 0) { var oc = ts.getCell(r, 10); oc.fill = fill(RED_BG); oc.font = { bold: true, color: { argb: RED } }; }
      });
      var last = r; r++;
      ts.getCell(r, 1).value = t.total;
      for (var k = 2; k <= 10; k++) {
        var L2 = col(k), res = 0;
        if (k <= 8) res = wk.rows.reduce(function (s, x) { return s + (x.days[k - 2] || 0); }, 0);
        else if (k === 9) res = wk.rows.reduce(function (s, x) { return s + x.total; }, 0);
        else res = wk.rows.reduce(function (s, x) { return s + x.ot; }, 0);
        formula(ts.getCell(r, k), 'SUM(' + L2 + first + ':' + L2 + last + ')', round2(res), Z);
      }
      totals(ts, r, 10);
      r += 2;
    });
    ts.views = [{ state: 'frozen', ySplit: 2, showGridLines: false }];

    // ---------- Clients & sites ----------
    var cs = sheet(wb, t.sSites, 'FF2F7FC1', [18, 12, 10, 11, 10, 11, 18]);
    r = titleBlock(cs, d, t, t.sSites, 7);
    header(cs, r, [t.client, t.site, t.shifts, t.hours, t.share, t.workers, t.cost]);
    var grand = d.clients.reduce(function (s, c) { return s + c.sites.reduce(function (a, x) { return a + x.hours; }, 0); }, 0);
    var subRows = [], i2 = 0;
    d.clients.forEach(function (c) {
      var first = r + 1;
      c.sites.forEach(function (x) {
        r++;
        cs.getCell(r, 1).value = c.client; cs.getCell(r, 2).value = x.site;
        num(cs.getCell(r, 3), x.shifts, '0'); num(cs.getCell(r, 4), round2(x.hours));
        num(cs.getCell(r, 5), grand ? x.hours / grand : 0, '0%'); num(cs.getCell(r, 6), x.workers, '0'); num(cs.getCell(r, 7), round2(x.cost), t.money);
        band(cs, r, 7, i2++);
      });
      var last = r; r++;
      cs.getCell(r, 1).value = c.client; cs.getCell(r, 2).value = t.clientTotal;
      var hs = c.sites.reduce(function (s, x) { return s + x.hours; }, 0);
      formula(cs.getCell(r, 3), 'SUM(C' + first + ':C' + last + ')', c.sites.reduce(function (s, x) { return s + x.shifts; }, 0), '0');
      formula(cs.getCell(r, 4), 'SUM(D' + first + ':D' + last + ')', round2(hs));
      formula(cs.getCell(r, 5), 'SUM(E' + first + ':E' + last + ')', grand ? hs / grand : 0, '0%');
      formula(cs.getCell(r, 7), 'SUM(G' + first + ':G' + last + ')', round2(c.sites.reduce(function (s, x) { return s + x.cost; }, 0)), t.money);
      for (var k2 = 1; k2 <= 7; k2++) { var cc = cs.getCell(r, k2); cc.font = { bold: true }; cc.border = { bottom: thin(GREEN2) }; }
      subRows.push(r);
    });
    r++;
    cs.getCell(r, 1).value = t.total;
    var sumOf = function (L3) { return subRows.length ? subRows.map(function (x) { return L3 + x; }).join('+') : '0'; };
    formula(cs.getCell(r, 3), sumOf('C'), d.clients.reduce(function (s, c) { return s + c.sites.reduce(function (a, x) { return a + x.shifts; }, 0); }, 0), '0');
    formula(cs.getCell(r, 4), sumOf('D'), round2(grand));
    formula(cs.getCell(r, 5), sumOf('E'), grand ? 1 : 0, '0%');
    formula(cs.getCell(r, 7), sumOf('G'), round2(d.clients.reduce(function (s, c) { return s + c.sites.reduce(function (a, x) { return a + x.cost; }, 0); }, 0)), t.money);
    totals(cs, r, 7);
    // Hours per week by client
    r += 3;
    var names = d.clients.map(function (c) { return c.client; });
    var wcell = cs.getCell(r, 1); wcell.value = t.perWeek; wcell.font = { bold: true, size: 13, color: { argb: INK } };
    r++;
    header(cs, r, [t.weekCol].concat(names, [t.total]));
    var wFirst = r + 1;
    d.weekly.forEach(function (w, i) {
      r++;
      var c0 = cs.getCell(r, 1); c0.value = utcDate(w.monday); c0.numFmt = t.dateFmt; c0.alignment = { horizontal: 'left' };
      var tot = 0;
      names.forEach(function (n, k) { var h = round2(w.byClient[n] || 0); tot += h; num(cs.getCell(r, 2 + k), h); });
      var lastCol = col(1 + names.length);
      formula(cs.getCell(r, 2 + names.length), names.length ? 'SUM(B' + r + ':' + lastCol + r + ')' : '0', round2(tot));
      band(cs, r, names.length + 2, i);
    });
    if (d.weekly.length) {
      r++;
      cs.getCell(r, 1).value = t.total;
      for (var k3 = 2; k3 <= names.length + 2; k3++) {
        var L4 = col(k3);
        var res3 = k3 <= names.length + 1 ? d.weekly.reduce(function (s, w) { return s + (w.byClient[names[k3 - 2]] || 0); }, 0) : grand;
        formula(cs.getCell(r, k3), 'SUM(' + L4 + wFirst + ':' + L4 + (r - 1) + ')', round2(res3));
      }
      totals(cs, r, names.length + 2);
    }

    // ---------- Planned vs actual ----------
    var ps = sheet(wb, t.sPlan, 'FFF0A92B', [12, 14, 13, 13, 11, 11, 11, 10, 22, 10, 22, 18]);
    r = titleBlock(ps, d, t, t.sPlan, 12);
    header(ps, r, [t.site, t.client, t.start, t.end, t.planned, t.actual, t.left, t.used, '', t.time, '', t.status]);
    d.plan.forEach(function (p, i) {
      r++;
      ps.getCell(r, 1).value = p.site; ps.getCell(r, 2).value = p.client;
      [3, 4].forEach(function (k) { var c = ps.getCell(r, k); c.value = utcDate(k === 3 ? p.start : p.end); c.numFmt = t.dateFmt; c.alignment = { horizontal: 'center' }; });
      num(ps.getCell(r, 5), round2(p.planned), '0.0'); num(ps.getCell(r, 6), round2(p.actual), '0.0');
      formula(ps.getCell(r, 7), 'E' + r + '-F' + r, round2(p.planned - p.actual), '0.0;[Red]-0.0');
      var used = p.planned ? p.actual / p.planned : 0;
      formula(ps.getCell(r, 8), 'IF(E' + r + '>0,F' + r + '/E' + r + ',0)', used, '0%');
      var bars = function (v) { var n = Math.max(0, Math.min(20, Math.round(v * 20))); return new Array(n + 1).join('\u2588') + new Array(21 - n).join('\u2591'); };
      formula(ps.getCell(r, 9), 'REPT("\u2588",MAX(0,MIN(20,ROUND(H' + r + '*20,0))))&REPT("\u2591",20-MAX(0,MIN(20,ROUND(H' + r + '*20,0))))', bars(used), '@');
      ps.getCell(r, 9).font = { color: { argb: used > 1 ? RED : BLUE } }; ps.getCell(r, 9).alignment = { horizontal: 'left' };
      num(ps.getCell(r, 10), p.datePct, '0%');
      var c11 = ps.getCell(r, 11); c11.value = bars(p.datePct); c11.font = { color: { argb: ORANGE } };
      var st = ps.getCell(r, 12); st.value = p.status; st.alignment = { horizontal: 'center' };
      var map = { onTrack: [OK_BG, OK], fast: [AMBER_BG, AMBER], overPlan: [RED_BG, RED] }[p.statusKey] || [BAND, INK];
      band(ps, r, 12, i);
      st.fill = fill(map[0]); st.font = { bold: true, color: { argb: map[1] } };
      ps.getRow(r).height = 20;
    });
    r += 2; noteRow(ps, r, t.planNote, 12);

    // ---------- Wages & overtime ----------
    var wsW = sheet(wb, t.sWages, 'FFE09A2B', [22, 11, 10, 13, 13, 14, 14, 15]);
    r = titleBlock(wsW, d, t, t.sWages, 8);
    header(wsW, r, [t.worker, t.rate, t.hours, t.reg, t.otH, t.regPay, t.otPay, t.totalPay]);
    var wf = r + 1;
    d.wages.forEach(function (w, i) {
      r++;
      var reg = round2(w.hours - w.ot), regPay = round2(reg * w.rate), otPay = round2(w.ot * w.rate * 1.5);
      wsW.getCell(r, 1).value = w.worker;
      num(wsW.getCell(r, 2), w.rate, t.money);
      num(wsW.getCell(r, 3), round2(w.hours));
      formula(wsW.getCell(r, 4), 'C' + r + '-E' + r, reg);
      num(wsW.getCell(r, 5), round2(w.ot));
      formula(wsW.getCell(r, 6), 'ROUND(B' + r + '*D' + r + ',2)', regPay, t.money);
      formula(wsW.getCell(r, 7), 'ROUND(B' + r + '*E' + r + '*1.5,2)', otPay, t.money);
      formula(wsW.getCell(r, 8), 'F' + r + '+G' + r, round2(regPay + otPay), t.money);
      wsW.getCell(r, 8).font = { bold: true };
      band(wsW, r, 8, i);
      wsW.getCell(r, 2).fill = fill('FFFFFBEA');
      if (w.ot > 0) { var oc = wsW.getCell(r, 5); oc.fill = fill(RED_BG); oc.font = { bold: true, color: { argb: RED } }; }
    });
    var wl = r; r++;
    wsW.getCell(r, 1).value = t.total;
    var wsum = function (k) {
      return d.wages.reduce(function (s, w) {
        var reg = round2(w.hours - w.ot), regPay = round2(reg * w.rate), otPay = round2(w.ot * w.rate * 1.5);
        return s + [0, 0, w.hours, reg, w.ot, regPay, otPay, regPay + otPay][k - 1];
      }, 0);
    };
    [3, 4, 5, 6, 7, 8].forEach(function (k) {
      formula(wsW.getCell(r, k), d.wages.length ? 'SUM(' + col(k) + wf + ':' + col(k) + wl + ')' : '0', round2(wsum(k)), k >= 6 ? t.money : '0.00');
    });
    totals(wsW, r, 8);
    r += 2; noteRow(wsW, r, fmt(t.wagesNote, { n: d.otHours }), 8);
    r += 2;
    var oh = wsW.getCell(r, 1); oh.value = t.otWeeks; oh.font = { bold: true, size: 13, color: { argb: INK } };
    r++;
    if (!d.otWeeks.length) { wsW.getCell(r, 1).value = fmt(t.noOt, { n: d.otHours }); }
    else {
      header(wsW, r, [t.worker, t.weekOf, t.hours, t.otH]);
      d.otWeeks.forEach(function (o, i) {
        r++;
        wsW.getCell(r, 1).value = o.worker;
        var c = wsW.getCell(r, 2); c.value = utcDate(o.monday); c.numFmt = t.dateFmt; c.alignment = { horizontal: 'center' };
        num(wsW.getCell(r, 3), round2(o.hours)); num(wsW.getCell(r, 4), round2(o.ot));
        band(wsW, r, 4, i);
      });
    }

    var active = Math.max(0, Math.min(3, d.active || 0));
    wb.views = [{ x: 0, y: 0, width: 20000, height: 12000, firstSheet: 0, activeTab: active, visibility: 'visible' }];
    return wb;
  }

  root.PinPunchReportsXlsx = { build: build };
})(typeof window !== 'undefined' ? window : this);
