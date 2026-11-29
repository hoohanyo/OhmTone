/* Hangtér – autóhifi tervező · felület */
(function () {
  'use strict';
  var APP_VERSION = '0.1';
  var KEY = 'hangter.v1';
  var C = window.HCalc;

  /* ---------- ikonok (vonalas, 24×24) ---------- */
  var P = {
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 21H20"/><path d="M8 7.5h8M8 11h6"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    box: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><circle cx="10" cy="12" r="4.2"/><circle cx="10" cy="12" r="1.3"/><circle cx="17" cy="16.5" r="1.4"/>',
    ohm: '<path d="M4 19h4.5v-1.6A6.5 6.5 0 1 1 15.5 17.4V19H20"/>',
    amp: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10v4M9 10v4M12 10v4"/><circle cx="17" cy="12" r="2"/>',
    cable: '<path d="M4 18c4 0 4-12 8-12s4 12 8 12"/><circle cx="4" cy="18" r="1.5"/><circle cx="20" cy="18" r="1.5"/>',
    xover: '<path d="M3 17c4 0 6-10 9-10M21 17c-4 0-6-10-9-10"/><path d="M3 20h18"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    gauge: '<path d="M4.5 17a8.5 8.5 0 1 1 15 0"/><path d="M12 13l4-4"/><circle cx="12" cy="13" r="1.2"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || '') + '</svg>'; }

  /* ---------- állapot ---------- */
  var DEF = {
    box: { type: 'sealed', fs: '', qts: '', vas: '', sd: '', xmax: '', disp: '', n: '1', qtc: '0.8', sMode: 'qtc', vbS: '', vbV: '', fbV: '',
      shape: 'round', pd: '10', pw: '5', ph: '25', np: '1', cabin: 'none', H: '380', D: '400', t: '18', brace: '0', dbl: false },
    imp: { n: '2', coils: '2', ohm: '4', min: '1', sel: -1 },
    amp: { ampRms: '', spkRms: '', n: '1' },
    wire: { watt: '', cls: 'd', volt: '13.8', len: '5', gnd: '0,5', mat: 'cu' },
    xo: { f: '3500', r: '4', type: 'lr2' },
    dsp: { fsr: '48000', rows: [['Bal első mélyközép', ''], ['Bal magassugárzó', ''], ['Jobb első mélyközép', ''], ['Jobb magassugárzó', ''], ['Bal hátsó', ''], ['Jobb hátsó', ''], ['Mélyláda', '']] },
    gain: { watt: '', ohm: '4' }
  };
  var S;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    S = { theme: (d && d.theme) || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'), c: {} };
    Object.keys(DEF).forEach(function (k) { S.c[k] = Object.assign(clone(DEF[k]), d && d.c && d.c[k] ? d.c[k] : {}); });
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* tárhely nem elérhető */ } }

  /* ---------- segédek ---------- */
  function num(v) { if (v === null || v === undefined) return NaN; var x = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isFinite(x) ? x : NaN; }
  function fmt(x, d) { if (x === null || x === undefined || !isFinite(x)) return '–'; return x.toLocaleString('hu-HU', { maximumFractionDigits: d === undefined ? 1 : d, minimumFractionDigits: 0 }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function F(k, label, unit, o) {
    o = o || {};
    return '<div class="fld' + (o.wide ? ' wide' : '') + '"><label>' + label + '</label><div class="inp"><input data-k="' + k + '" inputmode="decimal" autocomplete="off" placeholder="' + (o.ph || '') + '" value="' + esc(cur()[k] === undefined ? '' : cur()[k]) + '">' + (unit ? '<span class="u">' + unit + '</span>' : '') + '</div></div>';
  }
  function SEG(k, opts) {
    return '<div class="seg" data-seg="' + k + '">' + opts.map(function (o) { return '<button data-v="' + o[0] + '"' + (String(cur()[k]) === String(o[0]) ? ' class="on"' : '') + '>' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function CHIPS(k, opts) {
    return '<div class="chips" data-seg="' + k + '">' + opts.map(function (o) { return '<button class="chip' + (String(cur()[k]) === String(o[0]) ? ' on' : '') + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function KV(label, val, unit, big) { return '<div class="kv' + (big ? ' big' : '') + '"><small>' + label + '</small><b>' + val + (unit ? '<i>' + unit + '</i>' : '') + '</b></div>'; }
  function MSG(cls, t) { return '<div class="msg ' + cls + '">' + t + '</div>'; }

  /* ---------- kalkulátorok ---------- */
  var curId = null;
  function cur() { return S.c[curId]; }

  var CALCS = {};

  /* ===== LÁDA ===== */
  CALCS.box = {
    name: 'Mélyláda', ic: 'box', desc: 'Zárt vagy reflex, görbe, méretek, vágási lista',
    example: { fs: '31', qts: '0,48', vas: '62', sd: '480', xmax: '14', disp: '3', n: '1', vbV: '55', fbV: '33', pd: '10' },
    form: function (s) {
      var h = '<p class="intro">A hangszóró adatlapján megtalálod a Thiele–Small paramétereket (Fs, Qts, Vas). Ezekből számolom a ládát.</p>';
      h += '<div class="card"><h3>Hangszóró<span class="h-act"><button class="btn sm" data-act="example">Példa</button></span></h3><div class="fields f3">' +
        F('fs', 'Fs (rezonancia)', 'Hz') + F('qts', 'Qts', '') + F('vas', 'Vas', 'liter') +
        F('sd', 'Sd (membránfelület)', 'cm²', { ph: 'nem kötelező' }) + F('xmax', 'Xmax', 'mm', { ph: 'nem kötelező' }) + F('disp', 'Kiszorítás', 'liter/db', { ph: 'pl. 2–4' }) +
        '<div class="fld wide"><label>Hangszórók száma egy ládában</label>' + CHIPS('n', [['1', '1 db'], ['2', '2 db'], ['3', '3 db'], ['4', '4 db']]) + '</div></div></div>';
      h += '<div class="card"><h3>Ládatípus</h3>' + SEG('type', [['sealed', 'Zárt'], ['vented', 'Reflex (bass-reflex)']]);
      if (s.type === 'sealed') {
        h += '<div class="mt">' + SEG('sMode', [['qtc', 'Cél hangzás (Qtc)'], ['vb', 'Saját térfogat']]) + '</div>';
        if (s.sMode === 'qtc') h += '<div class="mt">' + CHIPS('qtc', [['0.707', '0,707 · legmélyebb, legpontosabb'], ['0.8', '0,8 · autóban ajánlott'], ['0.9', '0,9 · feszesebb, kisebb láda'], ['1.0', '1,0 · ütős, kicsi láda']]) + '</div>';
        else h += '<div class="fields mt">' + F('vbS', 'Nettó belső térfogat', 'liter') + '</div>';
      } else {
        h += '<div class="fields mt">' + F('vbV', 'Nettó belső térfogat', 'liter') + F('fbV', 'Hangolás (Fb)', 'Hz') + '</div>' +
          '<div class="row mt">' + CHIPS('fbV', [['30', '30 Hz'], ['32', '32 Hz'], ['35', '35 Hz'], ['38', '38 Hz']]) + '<button class="btn sm" data-act="suggest">Elméleti javaslat</button></div>' +
          '<div class="hint">Autóban a legtöbben 30–36 Hz-re hangolnak, és az elméletinél kisebb ládát építenek. Az utastér úgyis rásegít a mélyre.</div>' +
          '<h3 class="mt">Reflexcső</h3>' + SEG('shape', [['round', 'Kerek cső'], ['slot', 'Résport (lapos)']]) +
          '<div class="fields mt">' + (s.shape === 'round' ? F('pd', 'Belső átmérő', 'cm') : F('pw', 'Rés szélessége', 'cm') + F('ph', 'Rés magassága', 'cm')) +
          '<div class="fld"><label>Csövek száma</label>' + CHIPS('np', [['1', '1'], ['2', '2'], ['3', '3']]) + '</div></div>';
      }
      h += '</div>';
      h += '<div class="card"><h3>Frekvenciamenet</h3><div class="fld"><label>Utastér-erősítés</label>' +
        CHIPS('cabin', [['none', 'Nélküle'], ['70', 'Kisautó'], ['55', 'Szedán, kombi'], ['45', 'SUV, kisbusz']]) + '</div><div id="chart"></div></div>';
      h += '<div id="out"></div>';
      h += '<div class="card"><h3>A láda méretei</h3><p class="intro" style="margin:0 0 10px">Add meg a kívánt külső magasságot és mélységet. A szélességet a térfogatból számolom.</p><div class="fields f3">' +
        F('H', 'Külső magasság', 'mm') + F('D', 'Külső mélység', 'mm') + F('brace', 'Merevítők térfogata', 'liter') +
        '<div class="fld wide"><label>Lapvastagság (MDF)</label>' + CHIPS('t', [['16', '16 mm'], ['18', '18 mm'], ['19', '19 mm'], ['22', '22 mm']]) + '</div>' +
        '<label class="chk wide fld" style="flex-direction:row"><input type="checkbox" data-k="dbl"' + (s.dbl ? ' checked' : '') + '> Dupla előlap (merevebb rögzítés a hangszórónak)</label></div><div id="dims"></div></div>';
      return h;
    },
    calc: function (s) {
      var d = { fs: num(s.fs), qts: num(s.qts), vas: num(s.vas), n: num(s.n) || 1 };
      var r = { d: d };
      if (s.type === 'sealed') {
        r.main = s.sMode === 'qtc' ? C.sealed(Object.assign({ qtc: num(s.qtc) }, d)) : (num(s.vbS) > 0 && d.fs > 0 ? C.sealedFromVb(Object.assign({ vb: num(s.vbS) }, d)) : { err: 'Add meg a paramétereket és a térfogatot.' });
        r.vb = r.main.vb;
      } else {
        r.main = C.vented(Object.assign({ vb: num(s.vbV), fb: num(s.fbV) }, d));
        r.vb = num(s.vbV);
        if (!r.main.err) r.port = C.port({ vb: r.vb, fb: num(s.fbV), shape: s.shape, d: num(s.pd), w: num(s.pw), h: num(s.ph), np: num(s.np) || 1, sd: num(s.sd), xmax: num(s.xmax), ndrv: d.n });
      }
      return r;
    },
    out: function (s) {
      var r = this.calc(s), h = '';
      if (!(r.d.fs > 0 && r.d.qts > 0 && r.d.vas > 0)) {
        $('#out').innerHTML = '<div class="card">' + MSG('info', 'Írd be az Fs, Qts és Vas értéket, vagy nyomd meg a <b>Példa</b> gombot.') + '</div>';
        $('#chart').innerHTML = ''; $('#dims').innerHTML = ''; return;
      }
      if (r.main.err) { $('#out').innerHTML = '<div class="card">' + MSG('err', r.main.err) + '</div>'; $('#chart').innerHTML = ''; $('#dims').innerHTML = ''; return; }
      var ebp = r.d.fs / r.d.qts;
      h += '<div class="card"><h3>Eredmény</h3><div class="res">';
      if (s.type === 'sealed') {
        h += KV('Nettó belső térfogat', fmt(r.main.vb, 1), 'liter', true) + KV('Qtc', fmt(r.main.qtc, 2)) + KV('Rendszer-rezonancia (Fc)', fmt(r.main.fc, 1), 'Hz') + KV('−3 dB pont (F3)', fmt(r.main.f3, 1), 'Hz');
      } else {
        h += KV('Nettó belső térfogat', fmt(r.vb, 1), 'liter', true) + KV('Hangolás (Fb)', fmt(num(s.fbV), 1), 'Hz') + KV('−3 dB pont (F3)', r.main.f3 ? fmt(r.main.f3, 1) : '–', 'Hz');
        if (r.port && !r.port.err) {
          h += KV('Cső hossza', fmt(r.port.len, 1), 'cm') + KV('Cső keresztmetszete', fmt(r.port.areaTot, 0), 'cm²') + KV('Cső térfogata', fmt(r.port.vol, 1), 'liter');
          if (r.port.vel) h += KV('Becsült légsebesség', fmt(r.port.vel, 1), 'm/s');
        }
      }
      h += KV('EBP (Fs/Qts)', fmt(ebp, 0)) + '</div>';
      if (ebp < 50) h += MSG('info', 'Az EBP 50 alatti, ez a hangszóró inkább <b>zárt</b> ládába való.');
      else if (ebp > 100) h += MSG('info', 'Az EBP 100 fölötti, ez a hangszóró inkább <b>reflex</b> ládába való.');
      else h += MSG('info', 'Az EBP 50 és 100 között van: zártban és reflexben is jól szólhat.');
      if (s.type === 'sealed' && r.main.qtc > 1.1) h += MSG('warn', 'Ilyen magas Qtc mellett a mély dongóssá, kongóvá válik. Nagyobb ládát javaslok.');
      if (s.type === 'sealed' && r.main.qtc < 0.6) h += MSG('warn', 'Ez a láda a hangszóróhoz képest nagyon nagy, a kúp alig kap légrugót. Figyelj az Xmax-ra.');
      if (r.port && !r.port.err) {
        if (r.port.warn) h += MSG('err', r.port.warn);
        if (r.port.areaTot < r.port.areaMin) h += MSG('warn', 'A cső keresztmetszete kicsi ehhez a ládához (legalább ' + fmt(r.port.areaMin, 0) + ' cm² ajánlott). Nagy hangerőnél fújni, süvíteni fog.');
        if (r.port.vel > 25) h += MSG('err', 'Nagyon nagy a légsebesség a csőben, biztosan hallható zúgás lesz. Növeld a keresztmetszetet.');
        else if (r.port.vel > 17) h += MSG('warn', 'A légsebesség 17 m/s fölött van, csúcsban lehet hallható fújás.');
        var inner = Math.max(num(s.H), num(s.D)) / 10;
        if (r.port.len > 0 && inner > 0 && r.port.len > inner - 2 * num(s.t) / 10 - 5) h += MSG('info', 'A cső nem fér el egyenesen a ládában. Hajlítsd meg (könyökkel), vagy használj L alakú résportot.');
      }
      h += '</div>';
      $('#out').innerHTML = h;
      this.chart(s, r);
      this.dims(s, r);
    },
    chart: function (s, r) {
      var d = r.d, vasT = d.vas * d.n, cab = s.cabin === 'none' ? 0 : num(s.cabin);
      var mainFn, otherFn = null, mainLbl, otherLbl;
      if (s.type === 'sealed') {
        mainFn = function (f) { return C.sealedResp(r.main.fc, r.main.qtc, f); }; mainLbl = 'Zárt, ' + fmt(r.main.vb, 0) + ' L';
        var vs = num(s.vbV), fb = num(s.fbV);
        if (vs > 0 && fb > 0) { otherFn = function (f) { return C.ventedResp(d.fs, d.qts, vasT, vs, fb, f); }; otherLbl = 'Reflex, ' + fmt(vs, 0) + ' L / ' + fmt(fb, 0) + ' Hz'; }
      } else {
        var vb = r.vb, fbb = num(s.fbV);
        mainFn = function (f) { return C.ventedResp(d.fs, d.qts, vasT, vb, fbb, f); }; mainLbl = 'Reflex, ' + fmt(vb, 0) + ' L / ' + fmt(fbb, 0) + ' Hz';
        var sz = C.sealed(Object.assign({ qtc: 0.8 }, d));
        if (!sz.err) { otherFn = function (f) { return C.sealedResp(sz.fc, sz.qtc, f); }; otherLbl = 'Zárt összevetésként, ' + fmt(sz.vb, 0) + ' L'; }
      }
      var cg = function (f) { return cab && f < cab ? Math.min(12 * Math.log(cab / f) / Math.LN2, 18) : 0; };
      drawChart($('#chart'), [
        otherFn ? { fn: function (f) { return otherFn(f) + cg(f); }, cls: 'o', lbl: otherLbl } : null,
        { fn: function (f) { return mainFn(f) + cg(f); }, cls: 'm', lbl: mainLbl }
      ].filter(Boolean), cab);
    },
    dims: function (s, r) {
      var el = $('#dims');
      var net = r.vb;
      if (!(net > 0)) { el.innerHTML = ''; return; }
      var pv = r.port && !r.port.err ? r.port.vol : 0;
      var d = C.boxDims({ net: net, disp: num(s.disp) || 0, n: r.d.n, portVol: pv, brace: num(s.brace) || 0, t: num(s.t), H: num(s.H), D: num(s.D), dblFront: s.dbl });
      if (d.err) { el.innerHTML = MSG('err', d.err); return; }
      var h = '<div class="res mt">' + KV('Külső szélesség', fmt(d.W, 0), 'mm', true) + KV('Bruttó belső térfogat', fmt(d.gross, 1), 'liter') + KV('Külső méret', fmt(num(s.H), 0) + ' × ' + fmt(num(s.D), 0) + ' × ' + fmt(d.W, 0), 'mm') + '</div>';
      if (d.wi < 2 * 10 * Math.sqrt((num(s.sd) || 0) / Math.PI) + 20 && num(s.sd) > 0) h += MSG('warn', 'A láda túl keskeny lesz a hangszóróhoz. Csökkentsd a magasságot vagy a mélységet.');
      h += '<table class="t mt"><tr><th>Lap</th><th class="n">Db</th><th class="n">Méret (mm)</th></tr>' + d.cut.map(function (c) { return '<tr><td>' + c.name + '</td><td class="n">' + c.db + '</td><td class="n">' + fmt(c.a, 0) + ' × ' + fmt(c.b, 0) + '</td></tr>'; }).join('') + '</table>';
      h += '<div class="hint">A vágási lista azt feltételezi, hogy az előlap és a hátlap takarja a többi lapot. ' + (d.note || '') + ' A hangszóró és a cső kiszorítását már beleszámoltam.</div>';
      el.innerHTML = h;
    }
  };

  function drawChart(el, series, cab) {
    var W = Math.max(340, Math.min(640, Math.round(el.clientWidth || 640))), H = Math.round(W * 0.56), L = 36, R = 12, T = 14, B = 30;
    var f0 = 10, f1 = 250, yMax = cab ? 18 : 6, yMin = -30;
    var xs = function (f) { return L + (Math.log(f / f0) / Math.log(f1 / f0)) * (W - L - R); };
    var ys = function (db) { return T + (yMax - Math.max(yMin, Math.min(yMax, db))) / (yMax - yMin) * (H - T - B); };
    var g = '';
    [10, 20, 30, 40, 50, 70, 100, 150, 200].forEach(function (f) { g += '<line x1="' + xs(f) + '" x2="' + xs(f) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--grid)"/><text x="' + xs(f) + '" y="' + (H - B + 16) + '" text-anchor="middle">' + f + '</text>'; });
    for (var db = yMin; db <= yMax; db += 6) g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + ys(db) + '" y2="' + ys(db) + '" stroke="var(--grid)"' + (db === 0 ? ' stroke-width="1.6"' : '') + '/><text x="' + (L - 6) + '" y="' + (ys(db) + 4) + '" text-anchor="end">' + (db > 0 ? '+' : '') + db + '</text>';
    g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + ys(-3) + '" y2="' + ys(-3) + '" stroke="var(--mu)" stroke-dasharray="3 4" opacity=".6"/>';
    var paths = series.map(function (s) {
      var d = '';
      for (var f = f0; f <= f1 * 1.001; f *= 1.03) d += (d ? 'L' : 'M') + xs(f).toFixed(1) + ',' + ys(s.fn(f)).toFixed(1);
      return '<path d="' + d + '" fill="none" stroke="' + (s.cls === 'm' ? 'var(--curve)' : 'var(--curve2)') + '" stroke-width="' + (s.cls === 'm' ? 2.6 : 1.8) + '"' + (s.cls === 'm' ? '' : ' stroke-dasharray="6 4"') + ' stroke-linejoin="round"/>';
    }).join('');
    var svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + g + paths +
      '<text x="' + (W - R) + '" y="' + (H - 2) + '" text-anchor="end">Hz</text><text x="4" y="' + (T + 4) + '">dB</text>' +
      '<g class="cur" style="display:none"><line y1="' + T + '" y2="' + (H - B) + '" stroke="var(--tx)" stroke-width="1" opacity=".5"/><circle r="4" fill="var(--curve)"/><rect rx="6" height="22" fill="var(--card)" stroke="var(--line)"/><text class="ct" style="fill:var(--tx);font-size:12px"></text></g></svg>';
    el.innerHTML = svg + '<div class="legend">' + series.map(function (s) { return '<span><i style="background:' + (s.cls === 'm' ? 'var(--curve)' : 'var(--curve2)') + '"></i>' + esc(s.lbl) + '</span>'; }).join('') + (cab ? '<span>utastér-erősítéssel együtt</span>' : '') + '</div><div class="hint">Érintsd meg vagy húzd végig az ujjad a görbén, és megmutatom az értéket.</div>';
    var svgEl = el.querySelector('svg'), curG = svgEl.querySelector('.cur'), main = series[series.length - 1];
    function show(ev) {
      var rc = svgEl.getBoundingClientRect(), x = (ev.clientX - rc.left) / rc.width * W;
      if (x < L || x > W - R) { curG.style.display = 'none'; return; }
      var f = f0 * Math.pow(f1 / f0, (x - L) / (W - L - R)), v = main.fn(f), y = ys(v);
      curG.style.display = '';
      curG.querySelector('line').setAttribute('x1', x); curG.querySelector('line').setAttribute('x2', x);
      var c = curG.querySelector('circle'); c.setAttribute('cx', x); c.setAttribute('cy', y);
      var txt = fmt(f, 0) + ' Hz: ' + (v > 0 ? '+' : '') + fmt(v, 1) + ' dB', tw = txt.length * 6.6 + 14;
      var bx = x + 10 + tw > W - R ? x - 10 - tw : x + 10;
      var rr = curG.querySelector('rect'); rr.setAttribute('x', bx); rr.setAttribute('y', T + 2); rr.setAttribute('width', tw);
      var t = curG.querySelector('.ct'); t.setAttribute('x', bx + 7); t.setAttribute('y', T + 17); t.textContent = txt;
    }
    svgEl.addEventListener('pointerdown', show); svgEl.addEventListener('pointermove', function (e) { if (e.buttons || e.pointerType === 'mouse') show(e); });
  }

  /* ===== IMPEDANCIA ===== */
  CALCS.imp = {
    name: 'Impedancia', ic: 'ohm', desc: 'Soros, párhuzamos kötés, végső ohm, bekötési rajz',
    form: function () {
      return '<p class="intro">Megmutatom, hogyan kötheted össze a hangszórókat (mélynyomókat), és mekkora terhelést lát majd az erősítő.</p>' +
        '<div class="card"><div class="fields">' +
        '<div class="fld wide"><label>Hangszórók száma</label>' + CHIPS('n', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['6', '6'], ['8', '8']]) + '</div>' +
        '<div class="fld wide"><label>Tekercs</label>' + SEG('coils', [['1', 'Egytekercses (SVC)'], ['2', 'Kéttekercses (DVC)']]) + '</div>' +
        '<div class="fld wide"><label>Impedancia tekercsenként</label>' + CHIPS('ohm', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω'], ['8', '8 Ω']]) + '</div>' +
        '<div class="fld wide"><label>Az erősítő ennyi ohmig stabil</label>' + CHIPS('min', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω']]) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.impedance({ n: num(s.n), coils: num(s.coils), ohm: num(s.ohm) }), min = num(s.min);
      if (r.err) { $('#out').innerHTML = MSG('err', r.err); return; }
      var list = r.list, sel = s.sel;
      if (!(sel >= 0 && sel < list.length)) { sel = -1; list.forEach(function (o, i) { if (sel < 0 && o.z >= min) sel = i; }); if (sel < 0) sel = list.length - 1; }
      var h = '<div class="card"><h3>Lehetséges kötések</h3><table class="t"><tr><th>Kötés</th><th class="n">Végső terhelés</th></tr>' +
        list.map(function (o, i) {
          var ok = o.z >= min;
          return '<tr class="clk' + (i === sel ? ' sel' : '') + (ok ? '' : ' dim') + '" data-sel="' + i + '"><td>' + o.desc + (o.coil ? '<br><small style="color:var(--mu)">hangszórón belül ' + o.coil + '</small>' : '') + '</td><td class="n"><b>' + fmt(o.z, 2) + ' Ω</b>' + (ok ? '<span class="tag">jó</span>' : '<span class="tag no">túl kevés</span>') + '</td></tr>';
        }).join('') + '</table><div class="hint">Koppints egy sorra, és megmutatom a bekötési rajzot.</div></div>';
      var o = list[sel];
      h += '<div class="card"><h3>Bekötés: ' + fmt(o.z, 2) + ' Ω</h3>' + impDiag(o, num(s.n), num(s.coils), num(s.ohm)) + '</div>';
      $('#out').innerHTML = h;
    }
  };
  function impDiag(o, n, coils, ohm) {
    var g = o.groups, k = o.inGroup, bw = 104, bh = 44, gap = 22, W = Math.max(320, 90 + k * (bw + gap)), rowH = bh + 26, H = 30 + g * rowH;
    var xL = 30, xR = W - 20, svg = '<svg class="diag" viewBox="0 0 ' + W + ' ' + H + '">';
    svg += '<line class="wire" x1="' + xL + '" y1="18" x2="' + xL + '" y2="' + (18 + (g - 1) * rowH + bh / 2 + 12) + '" style="stroke:var(--er)"/><text x="' + (xL - 4) + '" y="12" style="fill:var(--er);font-weight:700">+</text>';
    svg += '<line class="wire" x1="' + xR + '" y1="18" x2="' + xR + '" y2="' + (18 + (g - 1) * rowH + bh / 2 + 12) + '"/><text x="' + (xR - 4) + '" y="12" style="font-weight:700">−</text>';
    var cz = coils === 2 ? (o.coil.indexOf('soros') > -1 ? 2 * ohm : ohm / 2) : ohm;
    for (var gi = 0; gi < g; gi++) {
      var y = 30 + gi * rowH, yc = y + bh / 2;
      var x = xL + 22;
      svg += '<line class="wire" x1="' + xL + '" y1="' + yc + '" x2="' + x + '" y2="' + yc + '" style="stroke:var(--er)"/>';
      for (var ki = 0; ki < k; ki++) {
        svg += '<rect class="spk" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="10"/><text x="' + (x + bw / 2) + '" y="' + (yc - 3) + '" text-anchor="middle" style="font-weight:600">' + (gi * k + ki + 1) + '. hangszóró</text><text x="' + (x + bw / 2) + '" y="' + (yc + 13) + '" text-anchor="middle" style="fill:var(--mu)">' + fmt(cz, 2) + ' Ω</text>';
        svg += '<circle class="pos" cx="' + (x + 3) + '" cy="' + yc + '" r="3"/><circle class="neg" cx="' + (x + bw - 3) + '" cy="' + yc + '" r="3"/>';
        var nx = x + bw + gap;
        var end = ki === k - 1 ? xR : nx;
        svg += '<line class="wire" x1="' + (x + bw) + '" y1="' + yc + '" x2="' + end + '" y2="' + yc + '"/>';
        x = nx;
      }
    }
    svg += '</svg>';
    var steps = [];
    if (coils === 2) steps.push(o.coil.indexOf('soros') > -1 ? 'Minden hangszórón belül kösd sorba a két tekercset: az 1. tekercs mínuszát a 2. tekercs pluszára. A maradék plusz és mínusz lesz a hangszóró kivezetése (' + fmt(2 * ohm, 2) + ' Ω).' : 'Minden hangszórón belül kösd párhuzamosan a két tekercset: pluszt a pluszra, mínuszt a mínuszra (' + fmt(ohm / 2, 2) + ' Ω).');
    if (n > 1) {
      if (k > 1) steps.push((g > 1 ? 'Csoportonként ' : '') + 'kösd sorba a hangszórókat: az egyik mínuszát a következő pluszára.');
      if (g > 1) steps.push('A ' + (k > 1 ? 'csoportokat' : 'hangszórókat') + ' kösd párhuzamosan: minden plusz az erősítő pluszára, minden mínusz az erősítő mínuszára.');
    }
    steps.push('Bekötés előtt multiméterrel mérd meg az egészet. Az egyenáramú ellenállás kicsit kevesebb a névlegesnél (4 Ω-on kb. 3,2–3,6 Ω).');
    return svg + '<ol class="steps mt">' + steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
  }

  /* ===== ERŐSÍTŐ ===== */
  CALCS.amp = {
    name: 'Erősítőillesztés', ic: 'amp', desc: 'Elég-e az erősítő a hangszóróknak (RMS)',
    example: { ampRms: '1000', spkRms: '500', n: '2' },
    form: function () {
      return '<p class="intro">Mindig az RMS (folyamatos) teljesítményt nézd, ne a dobozon virító csúcsértéket. Az erősítő RMS-ét azon az ohmon add meg, amelyre bekötöd (lásd az Impedancia kalkulátort).</p>' +
        '<div class="card"><h3>Adatok<span class="h-act"><button class="btn sm" data-act="example">Példa</button></span></h3><div class="fields">' +
        F('ampRms', 'Erősítő RMS a végső terhelésen', 'W', { wide: true }) + F('spkRms', 'Hangszóró RMS', 'W/db') +
        '<div class="fld"><label>Hangszórók száma</label>' + CHIPS('n', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']]) + '</div></div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.ampMatch({ ampRms: num(s.ampRms), spkRms: num(s.spkRms), n: num(s.n) });
      if (r.err) { $('#out').innerHTML = '<div class="card">' + MSG('info', 'Add meg az erősítő és a hangszóró RMS teljesítményét.') + '</div>'; return; }
      var pct = Math.min(r.ratio / 2.5, 1) * 100;
      $('#out').innerHTML = '<div class="card"><h3>Eredmény</h3><div class="res">' + KV('Arány', fmt(r.ratio * 100, 0), '%', true) + KV('Hangszórók összesen', fmt(r.tot, 0), 'W') + KV('Egy hangszóróra jut', fmt(r.per, 0), 'W') + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i><u style="left:30%"></u><u style="left:60%"></u></div><div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--mu);margin-top:4px"><span>0%</span><span style="margin-left:22%">75%</span><span>150%</span><span>250%</span></div>' +
        MSG(r.lvl === 'warn' ? 'warn' : 'ok', r.txt) + '<div class="hint">Jó tartomány: a hangszórók összes RMS-ének 75–150%-a.</div></div>';
    }
  };

  /* ===== TÁPKÁBEL ===== */
  CALCS.wire = {
    name: 'Tápkábel, biztosíték', ic: 'cable', desc: 'Áramfelvétel, kábelkeresztmetszet, biztosíték',
    example: { watt: '1500', len: '5', gnd: '0,5' },
    form: function () {
      return '<p class="intro">Az erősítők összes RMS teljesítményéből kiszámolom az áramfelvételt, és ehhez választok kábelt meg biztosítékot.</p>' +
        '<div class="card"><h3>Adatok<span class="h-act"><button class="btn sm" data-act="example">Példa</button></span></h3><div class="fields">' +
        F('watt', 'Erősítők RMS teljesítménye összesen', 'W', { wide: true }) +
        '<div class="fld wide"><label>Erősítő osztálya</label>' + SEG('cls', [['d', 'D osztály (~80%)'], ['ab', 'A/B osztály (~60%)']]) + '</div>' +
        F('len', 'Tápkábel hossza (akkutól)', 'm') + F('gnd', 'Testkábel hossza', 'm') +
        '<div class="fld wide"><label>Kábel anyaga</label>' + SEG('mat', [['cu', 'Tiszta réz (OFC)'], ['cca', 'Rezezett alumínium (CCA)']]) + '</div>' +
        '<div class="fld wide"><label>Feszültség</label>' + SEG('volt', [['13.8', 'Járó motor (13,8 V)'], ['12.6', 'Álló motor (12,6 V)']]) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.powerWire({ watt: num(s.watt), eff: s.cls === 'ab' ? 0.6 : 0.8, volt: num(s.volt), len: num(s.len), gnd: num(s.gnd), mat: s.mat, drop: 0.5 });
      if (r.err) { $('#out').innerHTML = '<div class="card">' + MSG('info', 'Add meg a teljesítményt és a kábel hosszát.') + '</div>'; return; }
      var h = '<div class="card"><h3>Eredmény</h3><div class="res">';
      if (r.cable) h += KV('Ajánlott tápkábel', fmt(r.cable.mm, 0) + ' mm²', r.cable.awg, true);
      h += KV('Áramfelvétel (csúcs)', fmt(r.I, 0), 'A') + KV('Minimális keresztmetszet', fmt(r.aMin, 1), 'mm²');
      if (r.cable) h += KV('Fő biztosíték', r.fuse ? fmt(r.fuse, 0) : '–', 'A') + KV('Feszültségesés', fmt(r.dropReal, 2), 'V');
      h += '</div>';
      if (!r.cable) h += MSG('err', 'Ekkora áramhoz 95 mm² sem elég. Oszd meg a terhelést két tápkábelre, vagy tegyél be második akkumulátort.');
      if (r.upsized) h += MSG('info', 'Egy mérettel vastagabb kábelt választottam, hogy a biztosíték védje a kábelt.');
      if (s.mat === 'cca') h += MSG('warn', 'A CCA kábel ellenállása kb. 60%-kal nagyobb a rézénél, és jobban melegszik. Ha teheted, válassz tiszta rezet.');
      if (r.big3) h += MSG('warn', '100 A fölött érdemes megcsinálni a „Big 3” cserét: akku plusz–generátor, akku mínusz–karosszéria, motor–karosszéria vezeték vastagítását.');
      h += '<ol class="steps mt"><li>A fő biztosítékot legfeljebb 30–40 cm-re tedd az akkumulátor pluszától.</li><li>A testkábel legyen ugyanolyan vastag, mint a tápkábel, és a lehető legrövidebb. A rögzítési pontot csiszold fémtisztára.</li><li>Ha több erősítőd van, osztóblokkban mindegyik kapjon saját biztosítékot, a gyártó által ajánlott értékkel.</li><li>A kábelt gumigyűrűvel (tömszelencével) vezesd át a karosszérián.</li></ol></div>';
      $('#out').innerHTML = h;
    }
  };

  /* ===== KERESZTVÁLTÓ ===== */
  CALCS.xo = {
    name: 'Passzív keresztváltó', ic: 'xover', desc: 'Kondenzátor és tekercs értéke',
    form: function () {
      return '<p class="intro">Megadom a kondenzátor (C) és a tekercs (L) értékét egy egyszerű passzív váltóhoz.</p>' +
        '<div class="card"><div class="fields">' + F('f', 'Vágási frekvencia', 'Hz') + F('r', 'Hangszóró impedanciája', 'Ω') +
        '<div class="fld wide"><label>Típus</label>' + SEG('type', [['1', '1. rendű · 6 dB/okt'], ['bw2', 'Butterworth · 12 dB'], ['lr2', 'Linkwitz–Riley · 12 dB']]) + '</div>' +
        '<div class="fld wide"><label>Gyakori vágások</label>' + CHIPS('f', [['80', '80 Hz'], ['2500', '2,5 kHz'], ['3500', '3,5 kHz'], ['5000', '5 kHz']]) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.crossover({ f: num(s.f), r: num(s.r), type: s.type });
      if (r.err) { $('#out').innerHTML = '<div class="card">' + MSG('info', 'Add meg a frekvenciát és az impedanciát.') + '</div>'; return; }
      var h = '<div class="card"><h3>Alkatrészek</h3><div class="res">' + KV('Kondenzátor (C)', fmt(r.C, 2), 'µF', true) + KV('Legközelebbi szabványos', fmt(r.Ce12, 1), 'µF') + KV('Tekercs (L)', fmt(r.L, 3), 'mH') + '</div>';
      h += '<table class="t mt"><tr><th>Ág</th><th>Bekötés</th></tr>';
      if (r.order === 1) h += '<tr><td>Magas</td><td>C sorosan a magassugárzó pluszával</td></tr><tr><td>Mély/közép</td><td>L sorosan a hangszóró pluszával</td></tr>';
      else h += '<tr><td>Magas</td><td>C sorosan, utána L párhuzamosan a magassugárzóval</td></tr><tr><td>Mély/közép</td><td>L sorosan, utána C párhuzamosan a hangszóróval</td></tr>';
      h += '</table>';
      if (r.polarity) h += MSG('info', r.polarity);
      h += '<div class="hint">A számítás a névleges impedanciával dolgozik. A valódi hangszóró impedanciája frekvenciafüggő, ezért a végeredmény eltérhet. A kondenzátor legyen fólia (MKP), legalább 100 V-os, a tekercs pedig légmagos vagy kis ellenállású.</div></div>';
      $('#out').innerHTML = h;
    }
  };

  /* ===== DSP ===== */
  CALCS.dsp = {
    name: 'DSP-késleltetés', ic: 'clock', desc: 'Időzítés a hangszórók távolsága alapján',
    form: function (s) {
      return '<p class="intro">Mérőszalaggal mérd meg, milyen messze van az egyes hangszórók közepe a fejed közepétől (a fejtámla közepétől, fülmagasságban). Amelyiket nem használod, hagyd üresen.</p>' +
        '<div class="card"><h3>Távolságok<span class="h-act"><button class="btn sm" data-act="example">Példa</button></span></h3><div class="fields">' +
        s.rows.map(function (rw, i) { return '<div class="fld"><label>' + esc(rw[0]) + '</label><div class="inp"><input data-row="' + i + '" inputmode="decimal" autocomplete="off" value="' + esc(rw[1]) + '"><span class="u">cm</span></div></div>'; }).join('') +
        '<div class="fld wide"><label>A DSP mintavételi frekvenciája</label>' + CHIPS('fsr', [['44100', '44,1 kHz'], ['48000', '48 kHz'], ['96000', '96 kHz']]) + '</div></div></div><div id="out"></div>';
    },
    exampleFn: function (s) { var v = ['112', '98', '138', '125', '', '', '170']; s.rows.forEach(function (r, i) { r[1] = v[i]; }); },
    out: function (s) {
      var r = C.timeAlign({ list: s.rows.map(function (x) { return { name: x[0], cm: num(x[1]) }; }), fsr: num(s.fsr) });
      if (r.err) { $('#out').innerHTML = '<div class="card">' + MSG('info', r.err) + '</div>'; return; }
      $('#out').innerHTML = '<div class="card"><h3>Késleltetések</h3><table class="t"><tr><th>Hangszóró</th><th class="n">Táv.</th><th class="n">Késleltetés</th><th class="n">Minta</th></tr>' +
        r.list.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td class="n">' + fmt(x.cm, 0) + ' cm</td><td class="n"><b>' + fmt(x.ms, 2) + ' ms</b></td><td class="n">' + x.smp + '</td></tr>'; }).join('') +
        '</table><div class="hint">A legtávolabbi hangszóró kap 0-t, a többit hozzá késleltetem. Ha a DSP távolságot kér (cm), add meg közvetlenül a mért értékeket. A mélyládánál gyakran fülre kell még finomítani, mert a láda és az utastér is késleltet.</div></div>';
    }
  };

  /* ===== GAIN ===== */
  CALCS.gain = {
    name: 'Gain beállítása', ic: 'gauge', desc: 'Célfeszültség multiméteres beállításhoz',
    example: { watt: '500', ohm: '2' },
    form: function () {
      return '<p class="intro">A gain nem hangerő-szabályzó: az erősítő bemeneti érzékenységét illeszti a fejegységhez. Ha jól állítod be, nem torzít, és nem ég le a hangszóró.</p>' +
        '<div class="card"><h3>Adatok<span class="h-act"><button class="btn sm" data-act="example">Példa</button></span></h3><div class="fields">' + F('watt', 'Erősítő RMS csatornánként (ezen az ohmon)', 'W', { wide: true }) +
        '<div class="fld wide"><label>Terhelés</label>' + CHIPS('ohm', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω'], ['8', '8 Ω']]) + '</div></div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.gain({ watt: num(s.watt), ohm: num(s.ohm) });
      if (r.err) { $('#out').innerHTML = '<div class="card">' + MSG('info', 'Add meg az erősítő RMS teljesítményét.') + '</div>'; return; }
      $('#out').innerHTML = '<div class="card"><h3>Célfeszültség</h3><div class="res">' + KV('Teljes teljesítményre', fmt(r.v, 1), 'V AC', true) + KV('Óvatosabban (80%)', fmt(r.v80, 1), 'V AC') + '</div>' +
        '<ol class="steps mt"><li>A fejegységen kapcsold ki az EQ-t, a loudnesst és a basszuskiemelést. A fadert és a balanszot tedd középre.</li><li>Az erősítőn tekerd a gaint minimumra, a basszuskiemelést (bass boost) kapcsold ki.</li><li><b>Kösd le a hangszórókat</b> az erősítő kimenetéről.</li><li>Játssz le 0 dB-es szinuszjelet: mélynyomóhoz 40–50 Hz-eset, közép- és magassugárzóhoz 1 kHz-eset.</li><li>A fejegység hangerejét tedd arra a szintre, ahol még nem torzít (jellemzően a maximum kb. ¾-e).</li><li>Állítsd a multimétert AC feszültségre, és mérd a kimenet plusz és mínusz pontja között.</li><li>Tekerd a gaint addig, amíg el nem éred a célfeszültséget. Utána kapcsold ki, és kösd vissza a hangszórókat.</li></ol></div>';
    }
  };

  /* ---------- nézetek ---------- */
  var tab = 'tools';
  function setHeader(t, sub, back) {
    $('#title').textContent = t; $('#subtitle').textContent = sub || ''; $('#back').hidden = !back;
  }
  function mount(html) { var v = $('#view'); v.innerHTML = html; v.classList.remove('view-in'); void v.offsetWidth; v.classList.add('view-in'); window.scrollTo(0, 0); }

  function viewTools() {
    curId = null; setHeader('Hangtér', 'autóhifi tervező', false);
    mount('<p class="hello">Válassz egy eszközt. Minden kalkulátor megjegyzi, amit utoljára beírtál.</p><div class="grid">' +
      Object.keys(CALCS).map(function (k) { var c = CALCS[k]; return '<button class="tool" data-open="' + k + '"><span class="ti">' + ic(c.ic) + '</span><b>' + c.name + '</b><span>' + c.desc + '</span></button>'; }).join('') +
      '</div><div class="soon"><b>Hamarosan: projekt mód.</b> Egy autóhoz összeállíthatod az egész rendszert: fejegység, hangszórók, erősítő, láda, kábelezés, és a végén összesítő lap. Ezek a kalkulátorok lesznek az alapjai.</div>');
  }
  function viewCalc(id) {
    curId = id; var c = CALCS[id];
    setHeader(c.name, 'Hangtér', true);
    mount(c.form(cur()));
    c.out(cur());
  }
  function viewHelp() {
    curId = null; setHeader('Fogalmak', 'rövid magyarázatok', false);
    var g = [
      ['Fs (rezonanciafrekvencia)', 'A hangszóró saját rezonanciája szabad levegőn. Minél kisebb, annál mélyebbre képes elvileg lemenni.'],
      ['Qts (teljes jósági tényező)', 'Megmutatja, mennyire „csillapított” a hangszóró. Kb. 0,4 alatt inkább reflexbe, 0,5 fölött inkább zártba való.'],
      ['Vas (egyenértékű térfogat)', 'Akkora légtérfogat, amelynek rugalmassága megegyezik a hangszóró felfüggesztésével. Literben adják meg.'],
      ['Qtc', 'A zárt láda és a hangszóró együttes jósági tényezője. A 0,707 a legsimább, a nagyobb érték kisebb ládát és ütősebb, de kevésbé mély hangot jelent.'],
      ['Fb (hangolás)', 'A reflexláda rezonanciája, ezt a cső hossza és keresztmetszete határozza meg. E körül a cső adja a hang nagy részét.'],
      ['F3', 'Az a frekvencia, ahol a kimenet 3 dB-lel esik. Ennél lejjebb a mély gyorsan gyengül.'],
      ['EBP', 'Fs/Qts. 50 alatt zárt, 100 fölött reflex, a kettő között mindkettő jó lehet.'],
      ['Sd, Xmax', 'A membrán sugárzó felülete és a lengőtekercs lineáris kitérése. Ezekből becsülöm a légsebességet a csőben.'],
      ['Utastér-erősítés', 'Az autó zárt tere egy adott frekvencia alatt felerősíti a mélyet, oktávonként nagyjából 12 dB-lel. Minél kisebb az autó, annál magasabbról indul.'],
      ['RMS', 'A folyamatos, tartósan leadható teljesítmény. A „max” vagy „peak” érték erre nem jó.'],
      ['SVC / DVC', 'Egy- vagy kéttekercses hangszóró. A DVC két tekercsét sorosan vagy párhuzamosan kötheted, így több impedancia közül választhatsz.'],
      ['OFC / CCA', 'Tiszta oxigénmentes réz, illetve rézbevonatú alumínium. A CCA olcsóbb, de nagyobb az ellenállása és jobban melegszik.'],
      ['Big 3', 'Az akku, a generátor és a karosszéria közötti három gyári vezeték cseréje vastagabbra. Nagy teljesítményű rendszereknél ajánlott.'],
      ['Butterworth / Linkwitz–Riley', 'Keresztváltó-típusok. Az LR2 a vágásnál −6 dB-t ad, így a két ág összege sima lesz.']
    ];
    mount('<div class="card"><dl class="gl">' + g.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div>');
  }
  function viewSettings() {
    curId = null; setHeader('Beállítások', '', false);
    mount('<div class="card"><h3>Megjelenés</h3>' + '<div class="seg" data-theme-seg><button data-v="light"' + (S.theme === 'light' ? ' class="on"' : '') + '>Nappali</button><button data-v="dark"' + (S.theme === 'dark' ? ' class="on"' : '') + '>Éjszakai</button></div></div>' +
      '<div class="card"><h3>Adatok</h3><p class="intro" style="margin:0 0 10px">A beírt értékek csak ezen a készüléken, a böngészőben tárolódnak.</p><button class="btn" data-act="reset">' + '<span style="display:inline-block;width:16px;vertical-align:-3px">' + ic('trash') + '</span> Minden kalkulátor ürítése</button></div>' +
      '<div class="card"><h3>Névjegy</h3><p class="intro" style="margin:0">A számítások tájékoztató jellegűek. A láda-szimuláció a Thiele–Small modellre épül, az autó valódi akusztikája ettől eltérhet.</p></div>' +
      '<div class="ver">Hangtér ' + APP_VERSION + '</div>');
  }
  function go(t) {
    tab = t;
    $$('#bnav button').forEach(function (b, i) { b.classList.toggle('on', b.dataset.tab === t); if (b.dataset.tab === t) $('.bn-ind').style.left = (i * 33.33) + '%'; });
    if (t === 'tools') viewTools(); else if (t === 'help') viewHelp(); else viewSettings();
  }

  /* ---------- téma ---------- */
  function applyTheme() {
    document.documentElement.dataset.theme = S.theme;
    $('#themeBtn').innerHTML = ic(S.theme === 'dark' ? 'sun' : 'moon'); // azt mutatja, amire vált
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = S.theme === 'dark' ? '#0e1116' : '#f3f4f6';
  }

  /* ---------- események ---------- */
  function openCalc(id) { history.pushState({ calc: id }, ''); viewCalc(id); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open],[data-tab],[data-seg] [data-v],[data-theme-seg] [data-v],[data-act],[data-sel],#back,#themeBtn');
    if (!t) return;
    if (t.dataset.open) { openCalc(t.dataset.open); return; }
    if (t.dataset.tab) { if (curId) history.back(); go(t.dataset.tab); return; }
    if (t.id === 'back') { history.back(); return; }
    if (t.id === 'themeBtn') { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); if (tab === 'settings' && !curId) viewSettings(); else if (curId === 'box') CALCS.box.out(cur()); return; }
    if (t.parentNode.hasAttribute('data-theme-seg')) { S.theme = t.dataset.v; save(); applyTheme(); viewSettings(); return; }
    if (t.dataset.sel !== undefined) { cur().sel = +t.dataset.sel; save(); CALCS[curId].out(cur()); return; }
    if (t.dataset.act === 'example') { var c = CALCS[curId]; if (c.exampleFn) c.exampleFn(cur()); else Object.assign(cur(), c.example); save(); viewCalc(curId); return; }
    if (t.dataset.act === 'suggest') {
      var s = cur(), v = C.ventedSuggest({ fs: num(s.fs), qts: num(s.qts), vas: num(s.vas), n: num(s.n) || 1 });
      if (v.err) { alertMsg(v.err); return; }
      s.vbV = fmt(v.vb, 1); s.fbV = fmt(v.fb, 1); save(); viewCalc(curId); return;
    }
    if (t.dataset.act === 'reset') {
      if (!t.dataset.armed) { t.dataset.armed = '1'; t.innerHTML = 'Biztosan? Koppints még egyszer'; t.classList.add('ac'); return; }
      Object.keys(DEF).forEach(function (k) { S.c[k] = clone(DEF[k]); }); save(); viewSettings(); return;
    }
    var seg = t.parentNode.dataset.seg;
    if (seg && curId) {
      cur()[seg] = t.dataset.v; if (curId === 'imp') cur().sel = -1; save();
      var scroll = window.scrollY; viewCalc(curId); window.scrollTo(0, scroll);
    }
  });
  function alertMsg(m) { var o = $('#out'); if (o) o.innerHTML = '<div class="card">' + MSG('err', m) + '</div>'; }
  document.addEventListener('input', function (e) {
    var t = e.target; if (!curId) return;
    if (t.dataset.k) { cur()[t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value; }
    else if (t.dataset.row !== undefined) { cur().rows[+t.dataset.row][1] = t.value; }
    else return;
    save();
    // a chipek kijelölése kövesse a kézzel beírt értéket
    if (t.dataset.k) $$('[data-seg="' + t.dataset.k + '"] [data-v]').forEach(function (b) { b.classList.toggle('on', num(b.dataset.v) === num(t.value)); });
    CALCS[curId].out(cur());
  });
  window.addEventListener('popstate', function () { if (curId) go(tab); });

  /* ---------- indulás ---------- */
  load(); applyTheme();
  $('#back').innerHTML = ic('back');
  $$('#bnav .ni').forEach(function (n) { n.innerHTML = ic(n.dataset.ic); });
  go('tools');
  setTimeout(function () { $('#splash').classList.add('out'); setTimeout(function () { $('#splash').remove(); }, 400); }, 700);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
  window.__hangter = { CALCS: CALCS, S: function () { return S; } };
})();
