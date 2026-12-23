/* PinPunch: builds a formatted Excel timesheet (Summary + Timesheet sheets) with ExcelJS.
   buildTimesheet(ExcelJS, rows, opts) returns an ExcelJS Workbook.
   rows: [{ date:'YYYY-MM-DD', worker, role, site, start:'HH:MM', end:'HH:MM', breakMin, hours, check:'at'|'off'|'none'|'manual', dist, notes }]
   opts: { lang:'en'|'fr', periodLabel, generated: Date } */
(function (root) {
  'use strict';

  var L = {
    en: {
      title: 'PinPunch timesheet', summary: 'Summary', sheet: 'Timesheet', period: 'Period', generated: 'Created',
      kHours: 'Total hours', kShifts: 'Shifts', kWorkers: 'Workers', kFlag: 'Flagged shifts',
      byWorker: 'Hours by worker', bySite: 'Hours by site', byWeek: 'Hours by week',
      worker: 'Worker', role: 'Role', site: 'Site', shifts: 'Shifts', hours: 'Hours', avg: 'Avg hours per shift', flagged: 'Flagged',
      weekOf: 'Week of (Monday)', total: 'Total',
      date: 'Date', day: 'Day', start: 'Start', end: 'End', brk: 'Break (min)', check: 'Location check', dist: 'Distance at punch-in (m)', notes: 'Notes',
      at: 'At site', off: 'Off-site', none: 'No location', manual: 'Typed in',
      note: 'Flagged = punched in off-site or without location. Totals update if you edit the Timesheet sheet.',
      demo: 'Demo data with made-up workers and sites.',
      timeFmt: 'h:mm AM/PM', dateFmt: 'yyyy-mm-dd', dayFmt: 'ddd'
    },
    fr: {
      title: 'Feuille de temps PinPunch', summary: 'R\u00e9sum\u00e9', sheet: 'Feuille de temps', period: 'P\u00e9riode', generated: 'Cr\u00e9\u00e9e le',
      kHours: 'Heures totales', kShifts: 'Quarts', kWorkers: 'Employ\u00e9s', kFlag: 'Quarts signal\u00e9s',
      byWorker: 'Heures par employ\u00e9', bySite: 'Heures par site', byWeek: 'Heures par semaine',
      worker: 'Employ\u00e9', role: 'Poste', site: 'Site', shifts: 'Quarts', hours: 'Heures', avg: 'Moyenne par quart', flagged: 'Signal\u00e9s',
      weekOf: 'Semaine du (lundi)', total: 'Total',
      date: 'Date', day: 'Jour', start: 'D\u00e9but', end: 'Fin', brk: 'Pause (min)', check: 'V\u00e9rification', dist: 'Distance \u00e0 l\u2019arriv\u00e9e (m)', notes: 'Notes',
      at: 'Sur place', off: 'Hors site', none: 'Sans position', manual: '\u00c0 la main',
      note: 'Signal\u00e9 = arriv\u00e9e hors site ou sans position. Les totaux se mettent \u00e0 jour si vous modifiez la feuille de temps.',
      demo: 'Donn\u00e9es de d\u00e9mo avec des employ\u00e9s et des sites fictifs.',
      timeFmt: 'hh:mm', dateFmt: 'yyyy-mm-dd', dayFmt: 'ddd'
    }
  };

  var GREEN = 'FF3D6757', GREEN2 = 'FF4A7A68', SOFT = 'FFE6F0EB', BAND = 'FFF4F8F6', LINE = 'FFD8E3DE', INK = 'FF14231D', MUTED = 'FF55665F';
  var RED_BG = 'FFFDE8E6', RED = 'FFA5302A', OK_BG = 'FFE3F4EA', OK = 'FF1F7A4D', AMBER_BG = 'FFFFF3DC', AMBER = 'FF9A5B00';

  function utcDate(s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function frac(hhmm) { var p = hhmm.split(':'); return ((+p[0]) * 60 + (+p[1])) / 1440; }
  function monday(s) { var d = utcDate(s); var dow = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - dow); return d; }
  function round2(n) { return Math.round(n * 100) / 100; }
  function colLetter(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
  function q(name) { return "'" + name.replace(/'/g, "''") + "'"; }

  function thin(c) { return { style: 'thin', color: { argb: c || LINE } }; }
  function fill(c) { return { type: 'pattern', pattern: 'solid', fgColor: { argb: c } }; }

  function buildTimesheet(ExcelJS, rows, opts) {
    var t = L[opts.lang] || L.en;
    var wb = new ExcelJS.Workbook();
    wb.creator = 'PinPunch'; wb.created = opts.generated || new Date();
    var sum = wb.addWorksheet(t.summary, { views: [{ showGridLines: false }], properties: { tabColor: { argb: GREEN2 } } });
    var ts = wb.addWorksheet(t.sheet, { views: [{ state: 'frozen', ySplit: 4, showGridLines: false }], properties: { tabColor: { argb: 'FF8FB8A6' } } });

    rows = rows.map(function (x) { var y = Object.assign({}, x); y.hours = round2(+x.hours || 0); return y; });
    rows = rows.sort(function (a, b) { return (a.date + a.start + a.worker).localeCompare(b.date + b.start + b.worker); });
    var checkText = function (c) { return t[c] || t.none; };

    // ---------- Timesheet sheet ----------
    var cols = [
      { key: 'date', h: t.date, w: 12 }, { key: 'day', h: t.day, w: 7 }, { key: 'worker', h: t.worker, w: 20 }, { key: 'site', h: t.site, w: 10 },
      { key: 'start', h: t.start, w: 11 }, { key: 'end', h: t.end, w: 11 }, { key: 'brk', h: t.brk, w: 12 }, { key: 'hours', h: t.hours, w: 10 },
      { key: 'check', h: t.check, w: 16 }, { key: 'dist', h: t.dist, w: 14 }, { key: 'notes', h: t.notes, w: 34 }
    ];
    cols.forEach(function (c, i) { ts.getColumn(i + 1).width = c.w; });
    ts.mergeCells(1, 1, 1, cols.length);
    var t1 = ts.getCell(1, 1); t1.value = t.title; t1.font = { name: 'Calibri', size: 18, bold: true, color: { argb: 'FFFFFFFF' } };
    t1.fill = fill(GREEN); t1.alignment = { vertical: 'middle', indent: 1 }; ts.getRow(1).height = 32;
    ts.mergeCells(2, 1, 2, cols.length);
    var t2 = ts.getCell(2, 1); t2.value = t.period + ': ' + opts.periodLabel + '   \u00b7   ' + t.demo;
    t2.font = { size: 11, color: { argb: MUTED } }; t2.alignment = { indent: 1 };
    ts.getRow(3).height = 6;

    var HEAD = 4, first = HEAD + 1;
    // Totals are cached in the file, so viewers that don't recalculate still show numbers.
    var totalHours = round2(rows.reduce(function (s, x) { return s + (+x.hours || 0); }, 0));
    var totalBreak = rows.reduce(function (s, x) { return s + (+x.breakMin || 0); }, 0);
    var tableRows = rows.map(function (r) {
      return [utcDate(r.date), utcDate(r.date), r.worker, r.site, frac(r.start), frac(r.end), +r.breakMin || 0, round2(r.hours), checkText(r.check), r.dist == null ? null : r.dist, r.notes || null];
    });
    var hasRows = tableRows.length > 0;
    if (!hasRows) tableRows = [[null, null, null, null, null, null, null, 0, null, null, null]];
    ts.addTable({
      name: 'Timesheet', ref: 'A' + HEAD, headerRow: true, totalsRow: true,
      style: { theme: 'TableStyleMedium7', showRowStripes: true },
      columns: cols.map(function (c) {
        var def = { name: c.h, filterButton: true };
        if (c.key === 'date') { def.totalsRowLabel = t.total; }
        if (c.key === 'hours') { def.totalsRowFunction = 'sum'; def.totalsRowResult = totalHours; }
        if (c.key === 'brk') { def.totalsRowFunction = 'sum'; def.totalsRowResult = totalBreak; }
        if (c.key === 'worker') { def.totalsRowFunction = 'count'; def.totalsRowResult = rows.length; }
        return def;
      }),
      rows: tableRows
    });
    var last = first + tableRows.length - 1, totRow = last + 1;
    for (var r = first; r <= last; r++) {
      var row = ts.getRow(r); row.height = 20;
      row.getCell(1).numFmt = t.dateFmt; row.getCell(2).numFmt = t.dayFmt;
      row.getCell(5).numFmt = t.timeFmt; row.getCell(6).numFmt = t.timeFmt;
      row.getCell(7).numFmt = '0'; row.getCell(8).numFmt = '0.00'; row.getCell(10).numFmt = '#,##0';
      [1, 2, 5, 6, 7, 8, 9, 10].forEach(function (c) { row.getCell(c).alignment = { horizontal: c === 9 ? 'center' : (c <= 2 ? 'left' : 'right'), vertical: 'middle' }; });
      row.getCell(11).alignment = { wrapText: true, vertical: 'middle', horizontal: 'left', indent: 1 };
      row.getCell(3).alignment = { vertical: 'middle', horizontal: 'left' }; row.getCell(4).alignment = { vertical: 'middle', horizontal: 'left' };
    }
    var hr = ts.getRow(HEAD); hr.height = 30;
    for (var hc = 1; hc <= cols.length; hc++) {
      var hcell = hr.getCell(hc);
      hcell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      hcell.font = { bold: true, color: { argb: 'FFFFFFFF' } }; hcell.fill = fill(GREEN2); hcell.border = { bottom: thin(GREEN) };
    }
    // Explicit banding and colours, so the sheet looks the same in Excel, Google Sheets and Numbers.
    var tone = { at: [OK_BG, OK, false], off: [RED_BG, RED, true], none: [AMBER_BG, AMBER, true], manual: ['FFEEF1F0', MUTED, false] };
    for (var br = first; br <= last && hasRows; br++) {
      var rowB = ts.getRow(br), src = rows[br - first];
      for (var bc = 1; bc <= cols.length; bc++) {
        var cb = rowB.getCell(bc);
        if ((br - first) % 2) cb.fill = fill(BAND);
        cb.border = { bottom: thin() };
      }
      var tn = tone[src.check] || tone.none, ck = rowB.getCell(9);
      ck.fill = fill(tn[0]); ck.font = { bold: tn[2], color: { argb: tn[1] } };
    }
    var tr = ts.getRow(totRow); tr.height = 22;
    tr.getCell(8).numFmt = '0.00'; tr.getCell(7).numFmt = '0';
    for (var tc = 1; tc <= cols.length; tc++) { var tcell = tr.getCell(tc); tcell.font = { bold: true }; tcell.fill = fill(SOFT); tcell.border = { top: thin(GREEN), bottom: { style: 'double', color: { argb: GREEN } } }; }
    ts.pageSetup = { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 } };
    ts.pageSetup.printTitlesRow = HEAD + ':' + HEAD;
    ts.headerFooter.oddFooter = '&L' + t.title + '&R&P / &N';

    // ---------- Summary sheet ----------
    var TS = q(t.sheet);
    var colRange = function (n) { var L2 = colLetter(n); return TS + '!$' + L2 + '$' + first + ':$' + L2 + '$' + last; };
    var R_WORKER = colRange(3), R_SITE = colRange(4), R_HOURS = colRange(8), R_CHECK = colRange(9), R_DATE = colRange(1);

    [22, 26, 10, 11, 16, 11, 3, 20, 12, 12].forEach(function (w, i) { sum.getColumn(i + 1).width = w; });
    sum.mergeCells('A1:J1');
    var s1 = sum.getCell('A1'); s1.value = t.title; s1.font = { size: 20, bold: true, color: { argb: 'FFFFFFFF' } }; s1.fill = fill(GREEN); s1.alignment = { vertical: 'middle', indent: 1 };
    sum.getRow(1).height = 38;
    sum.mergeCells('A2:J2');
    var gen = opts.generated || new Date();
    var s2 = sum.getCell('A2'); s2.value = t.period + ': ' + opts.periodLabel + '   \u00b7   ' + t.generated + ' ' + gen.toISOString().slice(0, 10) + '   \u00b7   ' + t.demo;
    s2.font = { color: { argb: MUTED } }; s2.alignment = { indent: 1 };

    // KPI tiles (row 4 label, row 5 value)
    var workersSet = {}, sitesSet = {};
    rows.forEach(function (x) { workersSet[x.worker] = x.role || ''; sitesSet[x.site] = 1; });
    var flaggedN = rows.filter(function (x) { return x.check === 'off' || x.check === 'none'; }).length;
    var kpis = [
      ['A', 'B', t.kHours, { formula: 'SUM(' + R_HOURS + ')', result: totalHours }, '0.00'],
      ['C', 'D', t.kShifts, { formula: 'COUNTA(' + R_WORKER + ')', result: rows.length }, '0'],
      ['E', 'F', t.kWorkers, Object.keys(workersSet).length, '0'],
      ['H', 'J', t.kFlag, { formula: 'COUNTIF(' + R_CHECK + ',"' + t.off + '")+COUNTIF(' + R_CHECK + ',"' + t.none + '")', result: flaggedN }, '0']
    ];
    sum.getRow(3).height = 8; sum.getRow(4).height = 20; sum.getRow(5).height = 36;
    kpis.forEach(function (k) {
      sum.mergeCells(k[0] + '4:' + k[1] + '4'); sum.mergeCells(k[0] + '5:' + k[1] + '5');
      var a = sum.getCell(k[0] + '4'), b = sum.getCell(k[0] + '5');
      a.value = k[2]; a.font = { bold: true, color: { argb: MUTED }, size: 10 }; a.fill = fill(SOFT); a.alignment = { indent: 1, vertical: 'bottom', horizontal: 'left' };
      b.value = k[3]; b.numFmt = k[4]; b.font = { bold: true, size: 22, color: { argb: k[2] === t.kFlag && flaggedN ? RED : GREEN } }; b.fill = fill(SOFT); b.alignment = { indent: 1, vertical: 'middle', horizontal: 'left' };
    });

    function sectionTitle(cell, text) { var c = sum.getCell(cell); c.value = text; c.font = { bold: true, size: 13, color: { argb: INK } }; }
    function header(rowN, colStart, labels) {
      labels.forEach(function (lab, i) {
        var c = sum.getCell(rowN, colStart + i); c.value = lab; c.font = { bold: true, color: { argb: 'FFFFFFFF' } }; c.fill = fill(GREEN2);
        c.alignment = { vertical: 'middle', horizontal: i === 0 ? 'left' : 'center', wrapText: true, indent: i === 0 ? 1 : 0 }; c.border = { bottom: thin(GREEN) };
      });
      sum.getRow(rowN).height = 30;
    }
    function band(rowN, colStart, n, i) {
      for (var k = 0; k < n; k++) { var c = sum.getCell(rowN, colStart + k); if (i % 2) c.fill = fill(BAND); c.border = { bottom: thin() }; c.alignment = Object.assign({ vertical: 'middle' }, c.alignment || {}); }
      sum.getRow(rowN).height = 20;
    }
    function totalRow(rowN, colStart, n) {
      for (var k = 0; k < n; k++) { var c = sum.getCell(rowN, colStart + k); c.font = { bold: true }; c.fill = fill(SOFT); c.border = { top: thin(GREEN), bottom: { style: 'double', color: { argb: GREEN } } }; }
      sum.getRow(rowN).height = 22;
    }

    // Hours by worker (A:F)
    var r0 = 7; sectionTitle('A' + r0, t.byWorker);
    header(r0 + 1, 1, [t.worker, t.role, t.shifts, t.hours, t.avg, t.flagged]);
    var workers = Object.keys(workersSet).sort();
    var wFirst = r0 + 2;
    workers.forEach(function (name, i) {
      var rn = wFirst + i, ref = '$A' + rn;
      var mine = rows.filter(function (x) { return x.worker === name; });
      var h = round2(mine.reduce(function (s, x) { return s + (+x.hours || 0); }, 0));
      var fl = mine.filter(function (x) { return x.check === 'off' || x.check === 'none'; }).length;
      sum.getCell('A' + rn).value = name; sum.getCell('A' + rn).alignment = { indent: 1 };
      sum.getCell('B' + rn).value = workersSet[name]; sum.getCell('B' + rn).font = { color: { argb: MUTED } };
      sum.getCell('C' + rn).value = { formula: 'COUNTIF(' + R_WORKER + ',' + ref + ')', result: mine.length };
      sum.getCell('D' + rn).value = { formula: 'SUMIF(' + R_WORKER + ',' + ref + ',' + R_HOURS + ')', result: h };
      sum.getCell('E' + rn).value = { formula: 'IFERROR(D' + rn + '/C' + rn + ',0)', result: mine.length ? round2(h / mine.length) : 0 };
      sum.getCell('F' + rn).value = { formula: 'COUNTIFS(' + R_WORKER + ',' + ref + ',' + R_CHECK + ',"' + t.off + '")+COUNTIFS(' + R_WORKER + ',' + ref + ',' + R_CHECK + ',"' + t.none + '")', result: fl };
      ['C', 'F'].forEach(function (c) { sum.getCell(c + rn).numFmt = '0'; sum.getCell(c + rn).alignment = { horizontal: 'center' }; });
      ['D', 'E'].forEach(function (c) { sum.getCell(c + rn).numFmt = '0.00'; sum.getCell(c + rn).alignment = { horizontal: 'center' }; });
      band(rn, 1, 6, i);
    });
    var wLast = wFirst + Math.max(workers.length, 1) - 1, wTot = wLast + 1;
    sum.getCell('A' + wTot).value = t.total; sum.getCell('A' + wTot).alignment = { indent: 1 };
    sum.getCell('C' + wTot).value = { formula: 'SUM(C' + wFirst + ':C' + wLast + ')', result: rows.length };
    sum.getCell('D' + wTot).value = { formula: 'SUM(D' + wFirst + ':D' + wLast + ')', result: totalHours };
    sum.getCell('E' + wTot).value = { formula: 'IFERROR(D' + wTot + '/C' + wTot + ',0)', result: rows.length ? round2(totalHours / rows.length) : 0 };
    sum.getCell('F' + wTot).value = { formula: 'SUM(F' + wFirst + ':F' + wLast + ')', result: flaggedN };
    totalRow(wTot, 1, 6);
    ['C', 'F'].forEach(function (c) { sum.getCell(c + wTot).numFmt = '0'; sum.getCell(c + wTot).alignment = { horizontal: 'center' }; });
    ['D', 'E'].forEach(function (c) { sum.getCell(c + wTot).numFmt = '0.00'; sum.getCell(c + wTot).alignment = { horizontal: 'center' }; });
    if (workers.length) {
      sum.addConditionalFormatting({ ref: 'D' + wFirst + ':D' + wLast, rules: [{ type: 'dataBar', priority: 1, cfvo: [{ type: 'min' }, { type: 'max' }], color: { argb: 'FF8FB8A6' }, gradient: false }] });
    }

    // Hours by site (H:J)
    sectionTitle('H' + r0, t.bySite);
    header(r0 + 1, 8, [t.site, t.shifts, t.hours]);
    var sites = Object.keys(sitesSet).sort();
    sites.forEach(function (name, i) {
      var rn = wFirst + i, ref = '$H' + rn;
      var mine = rows.filter(function (x) { return x.site === name; });
      sum.getCell('H' + rn).value = name; sum.getCell('H' + rn).alignment = { indent: 1 };
      sum.getCell('I' + rn).value = { formula: 'COUNTIF(' + R_SITE + ',' + ref + ')', result: mine.length };
      sum.getCell('J' + rn).value = { formula: 'SUMIF(' + R_SITE + ',' + ref + ',' + R_HOURS + ')', result: round2(mine.reduce(function (s, x) { return s + (+x.hours || 0); }, 0)) };
      sum.getCell('I' + rn).numFmt = '0'; sum.getCell('J' + rn).numFmt = '0.00';
      sum.getCell('I' + rn).alignment = { horizontal: 'center' }; sum.getCell('J' + rn).alignment = { horizontal: 'center' };
      band(rn, 8, 3, i);
    });
    var sLast = wFirst + Math.max(sites.length, 1) - 1, sTot = sLast + 1;
    sum.getCell('H' + sTot).value = t.total; sum.getCell('H' + sTot).alignment = { indent: 1 };
    sum.getCell('I' + sTot).value = { formula: 'SUM(I' + wFirst + ':I' + sLast + ')', result: rows.length };
    sum.getCell('J' + sTot).value = { formula: 'SUM(J' + wFirst + ':J' + sLast + ')', result: totalHours };
    sum.getCell('I' + sTot).numFmt = '0'; sum.getCell('J' + sTot).numFmt = '0.00';
    sum.getCell('I' + sTot).alignment = { horizontal: 'center' }; sum.getCell('J' + sTot).alignment = { horizontal: 'center' };
    totalRow(sTot, 8, 3);

    // Hours by week (H:J, under sites)
    var k0 = sTot + 3; sectionTitle('H' + k0, t.byWeek);
    header(k0 + 1, 8, [t.weekOf, t.shifts, t.hours]);
    var weeks = {};
    rows.forEach(function (x) { var m = monday(x.date).toISOString().slice(0, 10); weeks[m] = weeks[m] || { n: 0, h: 0 }; weeks[m].n++; weeks[m].h += +x.hours || 0; });
    var wk = Object.keys(weeks).sort(), kFirst = k0 + 2;
    wk.forEach(function (m, i) {
      var rn = kFirst + i, end = new Date(utcDate(m)); end.setUTCDate(end.getUTCDate() + 7);
      sum.getCell('H' + rn).value = utcDate(m); sum.getCell('H' + rn).numFmt = t.dateFmt; sum.getCell('H' + rn).alignment = { indent: 1, horizontal: 'left' };
      var crit = ',' + R_DATE + ',">="&$H' + rn + ',' + R_DATE + ',"<"&($H' + rn + '+7)';
      sum.getCell('I' + rn).value = { formula: 'COUNTIFS(' + R_DATE + ',">="&$H' + rn + ',' + R_DATE + ',"<"&($H' + rn + '+7))', result: weeks[m].n };
      sum.getCell('J' + rn).value = { formula: 'SUMIFS(' + R_HOURS + crit + ')', result: round2(weeks[m].h) };
      sum.getCell('I' + rn).numFmt = '0'; sum.getCell('J' + rn).numFmt = '0.00';
      sum.getCell('I' + rn).alignment = { horizontal: 'center' }; sum.getCell('J' + rn).alignment = { horizontal: 'center' };
      band(rn, 8, 3, i);
    });
    var kLast = kFirst + Math.max(wk.length, 1) - 1, kTot = kLast + 1;
    sum.getCell('H' + kTot).value = t.total; sum.getCell('H' + kTot).alignment = { indent: 1 };
    sum.getCell('I' + kTot).value = { formula: 'SUM(I' + kFirst + ':I' + kLast + ')', result: rows.length };
    sum.getCell('J' + kTot).value = { formula: 'SUM(J' + kFirst + ':J' + kLast + ')', result: totalHours };
    sum.getCell('I' + kTot).numFmt = '0'; sum.getCell('J' + kTot).numFmt = '0.00';
    sum.getCell('I' + kTot).alignment = { horizontal: 'center' }; sum.getCell('J' + kTot).alignment = { horizontal: 'center' };
    totalRow(kTot, 8, 3);

    var noteRow = Math.max(wTot, kTot) + 2;
    sum.mergeCells('A' + noteRow + ':J' + noteRow);
    var nc = sum.getCell('A' + noteRow); nc.value = t.note; nc.font = { italic: true, color: { argb: MUTED }, size: 10 }; nc.alignment = { indent: 1, wrapText: true };
    sum.getRow(noteRow).height = 30;
    sum.pageSetup = { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 1 };
    [sum, ts].forEach(function (ws) {
      ws.eachRow({ includeEmpty: false }, function (row) {
        row.eachCell({ includeEmpty: true }, function (c) { c.font = Object.assign({ name: 'Calibri', size: 11, color: { argb: INK } }, c.font || {}); });
      });
    });
    return wb;
  }

  var api = { buildTimesheet: buildTimesheet };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PinPunchXlsx = api;
})(typeof window !== 'undefined' ? window : this);
