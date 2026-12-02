/* OhmTone – autóhifi tervező · felület */
(function () {
  'use strict';
  var APP_VERSION = '1.8.0';
  var KEY = 'tunify.v1', OLD_KEY = 'hangter.v1';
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
    spk: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    car: '<path d="M5 16.5V12l1.8-4.6A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.9 1.4L19 12v4.5"/><path d="M3.5 16.5h17v2h-17z"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/><path d="M5 12h14"/>',
    door: '<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M3 21h18"/><circle cx="12" cy="13" r="3.2"/><path d="M8 7h8"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    warn: '<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    project: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    wave: '<path d="M2 12h3l2-6 3 12 3-15 3 15 2-6h4"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    wand: '<path d="M4 20L15 9"/><path d="M14 4v3M19 9h-3M17.5 5.5l-2 2M18 2.5v1M21.5 6h-1"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v4"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    sheet: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
    eq: '<path d="M6 4v16M12 4v16M18 4v16"/><rect x="4" y="13" width="4" height="3" rx="1"/><rect x="10" y="7" width="4" height="3" rx="1"/><rect x="16" y="10" width="4" height="3" rx="1"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || '') + '</svg>'; }

  /* ---------- nyelv ---------- */
  var L = window.HI18N, LANGS = ['hu', 'de', 'en'];
  function T(k, p) {
    var d = L[S.lang] || L.hu, v = d[k] !== undefined ? d[k] : (L.hu[k] !== undefined ? L.hu[k] : k);
    if (p && typeof v === 'string') v = v.replace(/\{(\w+)\}/g, function (m, x) { return p[x] !== undefined ? p[x] : m; });
    return v;
  }
  function dec() { return S.lang === 'en' ? '.' : ','; }

  /* ---------- állapot ---------- */
  var DEF = {
    box: { type: 'sealed', fs: '', qts: '', vas: '', sd: '', xmax: '', disp: '', n: '1', qtc: '0.8', sMode: 'qtc', vbS: '', vbV: '', fbV: '',
      shape: 'round', pd: '10', pw: '5', ph: '25', np: '1', cabin: 'none', H: '380', D: '400', t: '18', brace: '0', dbl: false },
    spk: { size: '165', pos: 'front', depth: '', ring: '', hole: '', stype: 'comp', sens: '', rms: '', src: 'hu', pw: '18', sub: '1' },
    guide: { done: {}, open: 0 },
    proj: { cur: null, open: 0 },
    tone: { vol: '0.25', tw: '' },
    eq: { tab: 'taste', bands: '10', bass: '0', warm: '0', vocal: '0', soft: '0', air: '0', fx: '', ownf: '', per: '9', step: '1', saved: [], hid: '', msaved: '', cal: '105', meas: null, mdate: '' },
    diag: { topic: 'coil', n: '1', coils: '2', ohm: '4', min: '2', sel: -1, ch: '4', to: 'loc', hch: '2', kind: 'big3' },
    door: { doors: '4', dsize: 'mid', level: 'mid', spk: '165' },
    imp: { n: '2', coils: '2', ohm: '4', min: '1', sel: -1 },
    amp: { ampRms: '', spkRms: '', n: '1' },
    wire: { watt: '', cls: 'd', volt: '13.8', len: '5', gnd: '0.5', mat: 'cu' },
    xo: { f: '3500', r: '4', type: 'lr2' },
    dsp: { fsr: '48000', d: ['', '', '', '', '', '', ''] },
    gain: { watt: '', ohm: '4' }
  };
  var S, FRESH = false; // FRESH: első indítás ezen a készüléken (még nincs mentett adat)
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function detectLang() {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || 'hu';
    l = l.slice(0, 2).toLowerCase();
    return LANGS.indexOf(l) > -1 ? l : 'en';
  }
  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY) || 'null'); } catch (e) { d = null; }
    FRESH = !d;
    S = { theme: (d && d.theme) || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'),
      lang: (d && LANGS.indexOf(d.lang) > -1) ? d.lang : detectLang(), c: {} };
    Object.keys(DEF).forEach(function (k) { S.c[k] = Object.assign(clone(DEF[k]), d && d.c && d.c[k] ? d.c[k] : {}); });
    // 0.1 → 0.2: a DSP sorai korábban [név, érték] párok voltak
    S.cars = (d && d.cars) || []; S.projects = (d && d.projects) || []; S.lastBackup = (d && d.lastBackup) || 0; S.activeCar = (d && d.activeCar) || null; S.comm = (d && d.comm) || null;
    S.device = (d && d.device) || (function () { var a = 'abcdefghijklmnopqrstuvwxyz0123456789', r = ''; for (var i = 0; i < 20; i++) r += a[Math.floor(Math.random() * a.length)]; return r; })();
    var ds = S.c.dsp; if (ds.rows) { ds.d = ds.rows.map(function (r) { return r[1] || ''; }); delete ds.rows; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* tárhely nem elérhető */ } }

  /* ---------- segédek ---------- */
  function num(v) { if (v === null || v === undefined) return NaN; var x = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isFinite(x) ? x : NaN; }
  function fmt(x, d) { if (x === null || x === undefined || !isFinite(x)) return '–'; return x.toLocaleString(T('_loc'), { maximumFractionDigits: d === undefined ? 1 : d, minimumFractionDigits: 0 }); }
  // egyszerű szám a mezőben: a tizedesjelet a nyelvhez igazítja
  function showVal(v) { v = v === undefined || v === null ? '' : String(v); return /^-?\d+([.,]\d+)?$/.test(v) ? v.replace(/[.,]/, dec()) : v; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function F(k, label, unit, o) {
    o = o || {};
    return '<div class="fld' + (o.wide ? ' wide' : '') + '"><label>' + label + '</label><div class="inp"><input data-k="' + k + '" inputmode="decimal" autocomplete="off" placeholder="' + (o.ph || '') + '" value="' + esc(showVal(cur()[k])) + '">' + (unit ? '<span class="u">' + unit + '</span>' : '') + '</div></div>';
  }
  function SEG(k, opts) {
    return '<div class="seg" data-seg="' + k + '">' + opts.map(function (o) { return '<button data-v="' + o[0] + '"' + (String(cur()[k]) === String(o[0]) ? ' class="on"' : '') + '>' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function CHIPS(k, opts, byNum) {
    return '<div class="chips" data-seg="' + k + '">' + opts.map(function (o) {
      var on = byNum ? num(cur()[k]) === num(o[0]) : String(cur()[k]) === String(o[0]);
      return '<button class="chip' + (on ? ' on' : '') + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function KV(label, val, unit, big) { return '<div class="kv' + (big ? ' big' : '') + '"><small>' + label + '</small><b>' + val + (unit ? '<i>' + unit + '</i>' : '') + '</b></div>'; }
  function MSG(cls, t) { return '<div class="msg ' + cls + '">' + t + '</div>'; }
  function CARDH(title, ex) { return '<h3>' + title + (ex ? '<span class="h-act"><button class="btn sm" data-act="example">' + T('ex') + '</button></span>' : '') + '</h3>'; }
  function info(t) { return '<div class="card">' + MSG('info', t) + '</div>'; }
  function errT(r) { return T(r.err, r.ep ? { qts: fmt(r.ep.qts, 2) } : null); }
  function nums(arr) { return arr.map(function (v) { return [String(v), fmt(v, 2)]; }); }

  /* ---------- kalkulátorok ---------- */
  var curId = null;
  function cur() { return S.c[curId]; }
  var CALCS = {};

  /* ===== LÁDA ===== */
  CALCS.box = {
    ic: 'box', example: { fs: 31, qts: 0.48, vas: 62, sd: 480, xmax: 14, disp: 3, n: 1, vbV: 55, fbV: 33, pd: 10 },
    form: function (s) {
      var h = '<p class="intro">' + T('box_intro') + '</p>';
      h += '<div class="card">' + CARDH(T('box_spk'), true) + '<div class="fields f3">' +
        F('fs', T('f_fs'), 'Hz') + F('qts', T('f_qts'), '') + F('vas', T('f_vas'), T('u_l')) +
        F('sd', T('f_sd'), 'cm²', { ph: T('ph_opt') }) + F('xmax', T('f_xmax'), 'mm', { ph: T('ph_opt') }) + F('disp', T('f_disp'), T('u_lpc'), { ph: T('ph_disp') }) +
        '<div class="fld wide"><label>' + T('f_n') + '</label>' + CHIPS('n', [1, 2, 3, 4].map(function (n) { return [String(n), T('pcs', { n: n })]; }), true) + '</div></div></div>';
      h += '<div class="card"><h3>' + T('box_type') + '</h3>' + SEG('type', [['sealed', T('t_sealed')], ['vented', T('t_vented')]]);
      if (s.type === 'sealed') {
        h += '<div class="mt">' + SEG('sMode', [['qtc', T('s_qtc')], ['vb', T('s_vb')]]) + '</div>';
        if (s.sMode === 'qtc') h += '<div class="mt">' + CHIPS('qtc', [['0.707', fmt(0.707, 3) + ' · ' + T('qtc1')], ['0.8', fmt(0.8, 1) + ' · ' + T('qtc2')], ['0.9', fmt(0.9, 1) + ' · ' + T('qtc3')], ['1.0', fmt(1, 1) + (dec() === ',' ? ',0' : '.0') + ' · ' + T('qtc4')]], true) + '</div>';
        else h += '<div class="fields mt">' + F('vbS', T('f_vbnet'), T('u_l')) + '</div>';
      } else {
        h += '<div class="fields mt">' + F('vbV', T('f_vbnet'), T('u_l')) + F('fbV', T('f_fb'), 'Hz') + '</div>' +
          '<div class="row mt">' + CHIPS('fbV', [['30', '30 Hz'], ['32', '32 Hz'], ['35', '35 Hz'], ['38', '38 Hz']], true) + '<button class="btn sm" data-act="suggest">' + T('btn_suggest') + '</button></div>' +
          '<div class="hint">' + T('hint_tune') + '</div>' +
          '<h3 class="mt">' + T('port_h') + '</h3>' + SEG('shape', [['round', T('sh_round')], ['slot', T('sh_slot')]]) +
          '<div class="fields mt">' + (s.shape === 'round' ? F('pd', T('f_pd'), 'cm') : F('pw', T('f_pw'), 'cm') + F('ph', T('f_ph'), 'cm')) +
          '<div class="fld"><label>' + T('f_np') + '</label>' + CHIPS('np', [['1', '1'], ['2', '2'], ['3', '3']], true) + '</div></div>';
      }
      h += '</div>';
      h += '<div class="card"><h3>' + T('resp_h') + '</h3><div class="fld"><label>' + T('cabin_l') + '</label>' +
        CHIPS('cabin', [['none', T('cab_none')], ['70', T('cab_small')], ['55', T('cab_sedan')], ['45', T('cab_suv')]]) + '</div><div id="chart"></div></div>';
      h += '<div id="out"></div>';
      h += '<div class="card"><h3>' + T('dims_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('dims_intro') + '</p><div class="fields f3">' +
        F('H', T('f_H'), 'mm') + F('D', T('f_D'), 'mm') + F('brace', T('f_brace'), T('u_l')) +
        '<div class="fld wide"><label>' + T('f_t') + '</label>' + CHIPS('t', [['16', '16 mm'], ['18', '18 mm'], ['19', '19 mm'], ['22', '22 mm']], true) + '</div>' +
        '<label class="chk wide fld" style="flex-direction:row"><input type="checkbox" data-k="dbl"' + (s.dbl ? ' checked' : '') + '> ' + T('chk_dbl') + '</label></div><div id="dims"></div></div>';
      return h;
    },
    calc: function (s) {
      var d = { fs: num(s.fs), qts: num(s.qts), vas: num(s.vas), n: num(s.n) || 1 };
      var r = { d: d };
      if (s.type === 'sealed') {
        r.main = s.sMode === 'qtc' ? C.sealed(Object.assign({ qtc: num(s.qtc) }, d)) : (num(s.vbS) > 0 && d.fs > 0 ? C.sealedFromVb(Object.assign({ vb: num(s.vbS) }, d)) : { err: 'e_vbneed' });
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
      if (!(r.d.fs > 0 && r.d.qts > 0 && r.d.vas > 0)) { $('#out').innerHTML = info(T('enter_ts')); $('#chart').innerHTML = ''; $('#dims').innerHTML = ''; return; }
      if (r.main.err) { $('#out').innerHTML = '<div class="card">' + MSG('err', errT(r.main)) + '</div>'; $('#chart').innerHTML = ''; $('#dims').innerHTML = ''; return; }
      var ebp = r.d.fs / r.d.qts;
      h += '<div class="card"><h3>' + T('res_h') + '</h3><div class="res">';
      if (s.type === 'sealed') {
        h += KV(T('r_vbnet'), fmt(r.main.vb, 1), T('u_l'), true) + KV('Qtc', fmt(r.main.qtc, 2)) + KV(T('r_fc'), fmt(r.main.fc, 1), 'Hz') + KV(T('r_f3'), fmt(r.main.f3, 1), 'Hz');
      } else {
        h += KV(T('r_vbnet'), fmt(r.vb, 1), T('u_l'), true) + KV(T('r_fb'), fmt(num(s.fbV), 1), 'Hz') + KV(T('r_f3'), r.main.f3 ? fmt(r.main.f3, 1) : '–', 'Hz');
        if (r.port && !r.port.err) {
          h += KV(T('r_plen'), fmt(r.port.len, 1), 'cm') + KV(T('r_parea'), fmt(r.port.areaTot, 0), 'cm²') + KV(T('r_pvol'), fmt(r.port.vol, 1), T('u_l'));
          if (r.port.vel) h += KV(T('r_vel'), fmt(r.port.vel, 1), 'm/s');
        }
      }
      h += KV(T('r_ebp'), fmt(ebp, 0)) + '</div>';
      h += MSG('info', T(ebp < 50 ? 'ebp_lo' : ebp > 100 ? 'ebp_hi' : 'ebp_mid'));
      if (s.type === 'sealed' && r.main.qtc > 1.1) h += MSG('warn', T('w_qtc_hi'));
      if (s.type === 'sealed' && r.main.qtc < 0.6) h += MSG('warn', T('w_qtc_lo'));
      if (r.port && r.port.err) h += MSG('err', errT(r.port));
      if (r.port && !r.port.err) {
        if (r.port.warn) h += MSG('err', T(r.port.warn));
        if (r.port.areaTot < r.port.areaMin) h += MSG('warn', T('w_port_area', { a: fmt(r.port.areaMin, 0) }));
        if (r.port.vel > 25) h += MSG('err', T('e_vel_hi'));
        else if (r.port.vel > 17) h += MSG('warn', T('w_vel'));
        var inner = Math.max(num(s.H), num(s.D)) / 10;
        if (r.port.len > 0 && inner > 0 && r.port.len > inner - 2 * num(s.t) / 10 - 5) h += MSG('info', T('i_port_bend'));
      }
      h += '</div>';
      var tp = curProj() || (S.projects || []).slice(-1)[0];
      if (tp && r.vb > 0) h += '<div class="card"><h3>' + T('bx_proj_h') + '</h3><div class="row"><button class="btn sm ac" data-act="box2proj" data-id="' + tp.id + '">' + T('bx_to_proj', { n: esc(tp.name || T('pj_untitled')) }) + '</button></div><div id="b2p"></div></div>';
      $('#out').innerHTML = h;
      this.chart(s, r);
      this.dims(s, r);
    },
    chart: function (s, r) {
      var d = r.d, vasT = d.vas * d.n, cab = s.cabin === 'none' ? 0 : num(s.cabin);
      var mainFn, otherFn = null, mainLbl, otherLbl;
      if (s.type === 'sealed') {
        mainFn = function (f) { return C.sealedResp(r.main.fc, r.main.qtc, f); }; mainLbl = T('lg_sealed', { v: fmt(r.main.vb, 0) });
        var vs = num(s.vbV), fb = num(s.fbV);
        if (vs > 0 && fb > 0) { otherFn = function (f) { return C.ventedResp(d.fs, d.qts, vasT, vs, fb, f); }; otherLbl = T('lg_vented', { v: fmt(vs, 0), f: fmt(fb, 0) }); }
      } else {
        var vb = r.vb, fbb = num(s.fbV);
        mainFn = function (f) { return C.ventedResp(d.fs, d.qts, vasT, vb, fbb, f); }; mainLbl = T('lg_vented', { v: fmt(vb, 0), f: fmt(fbb, 0) });
        var sz = C.sealed(Object.assign({ qtc: 0.8 }, d));
        if (!sz.err) { otherFn = function (f) { return C.sealedResp(sz.fc, sz.qtc, f); }; otherLbl = T('lg_cmp', { v: fmt(sz.vb, 0) }); }
      }
      var cg = function (f) { return cab && f < cab ? Math.min(12 * Math.log(cab / f) / Math.LN2, 18) : 0; };
      drawChart($('#chart'), [
        otherFn ? { fn: function (f) { return otherFn(f) + cg(f); }, cls: 'o', lbl: otherLbl } : null,
        { fn: function (f) { return mainFn(f) + cg(f); }, cls: 'm', lbl: mainLbl }
      ].filter(Boolean), cab);
    },
    dims: function (s, r) {
      var el = $('#dims'), net = r.vb;
      if (!(net > 0)) { el.innerHTML = ''; return; }
      var pv = r.port && !r.port.err ? r.port.vol : 0;
      var d = C.boxDims({ net: net, disp: num(s.disp) || 0, n: r.d.n, portVol: pv, brace: num(s.brace) || 0, t: num(s.t), H: num(s.H), D: num(s.D), dblFront: s.dbl });
      if (d.err) { el.innerHTML = MSG('err', T(d.err)); return; }
      var h = '<div class="res mt">' + KV(T('r_W'), fmt(d.W, 0), 'mm', true) + KV(T('r_gross'), fmt(d.gross, 1), T('u_l')) + KV(T('r_ext'), fmt(num(s.H), 0) + ' × ' + fmt(num(s.D), 0) + ' × ' + fmt(d.W, 0), 'mm') + '</div>';
      if (num(s.sd) > 0 && d.wi < 2 * 10 * Math.sqrt(num(s.sd) / Math.PI) + 20) h += MSG('warn', T('w_narrow'));
      h += '<table class="t mt"><tr><th>' + T('th_panel') + '</th><th class="n">' + T('th_pcs') + '</th><th class="n">' + T('th_size') + '</th></tr>' + d.cut.map(function (c) { return '<tr><td>' + T(c.name) + '</td><td class="n">' + c.db + '</td><td class="n">' + fmt(c.a, 0) + ' × ' + fmt(c.b, 0) + '</td></tr>'; }).join('') + '</table>';
      h += '<div class="hint">' + T('dims_hint', { n: d.note ? T(d.note) : '' }) + '</div>' + cutSheet(d.cut);
      el.innerHTML = h;
    }
  };

  function drawChart(el, series, cab) {
    var W = Math.max(340, Math.min(640, Math.round(el.clientWidth || 640))), H = Math.round(W * 0.56), L0 = 36, R = 12, Tp = 14, B = 30;
    var f0 = 10, f1 = 250, yMax = cab ? 18 : 6, yMin = -30;
    var xs = function (f) { return L0 + (Math.log(f / f0) / Math.log(f1 / f0)) * (W - L0 - R); };
    var ys = function (db) { return Tp + (yMax - Math.max(yMin, Math.min(yMax, db))) / (yMax - yMin) * (H - Tp - B); };
    var g = '';
    [10, 20, 30, 40, 50, 70, 100, 150, 200].forEach(function (f) { g += '<line x1="' + xs(f) + '" x2="' + xs(f) + '" y1="' + Tp + '" y2="' + (H - B) + '" stroke="var(--grid)"/><text x="' + xs(f) + '" y="' + (H - B + 16) + '" text-anchor="middle">' + f + '</text>'; });
    for (var db = yMin; db <= yMax; db += 6) g += '<line x1="' + L0 + '" x2="' + (W - R) + '" y1="' + ys(db) + '" y2="' + ys(db) + '" stroke="var(--grid)"' + (db === 0 ? ' stroke-width="1.6"' : '') + '/><text x="' + (L0 - 6) + '" y="' + (ys(db) + 4) + '" text-anchor="end">' + (db > 0 ? '+' : db < 0 ? '−' : '') + Math.abs(db) + '</text>';
    g += '<line x1="' + L0 + '" x2="' + (W - R) + '" y1="' + ys(-3) + '" y2="' + ys(-3) + '" stroke="var(--mu)" stroke-dasharray="3 4" opacity=".6"/>';
    var paths = series.map(function (s) {
      var d = '';
      for (var f = f0; f <= f1 * 1.001; f *= 1.03) d += (d ? 'L' : 'M') + xs(f).toFixed(1) + ',' + ys(s.fn(f)).toFixed(1);
      return '<path d="' + d + '" fill="none" stroke="' + (s.cls === 'm' ? 'var(--curve)' : 'var(--curve2)') + '" stroke-width="' + (s.cls === 'm' ? 2.6 : 1.8) + '"' + (s.cls === 'm' ? '' : ' stroke-dasharray="6 4"') + ' stroke-linejoin="round"/>';
    }).join('');
    var svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + g + paths +
      '<text x="' + (W - R) + '" y="' + (H - 2) + '" text-anchor="end">Hz</text><text x="' + (L0 + 5) + '" y="' + (Tp + 11) + '">dB</text>' +
      '<g class="cur" style="display:none"><line y1="' + Tp + '" y2="' + (H - B) + '" stroke="var(--tx)" stroke-width="1" opacity=".5"/><circle r="4" fill="var(--curve)"/><rect rx="6" height="22" fill="var(--card)" stroke="var(--line)"/><text class="ct" style="fill:var(--tx);font-size:12px"></text></g></svg>';
    el.innerHTML = svg + '<div class="legend">' + series.map(function (s) { return '<span><i style="background:' + (s.cls === 'm' ? 'var(--curve)' : 'var(--curve2)') + '"></i>' + esc(s.lbl) + '</span>'; }).join('') + (cab ? '<span>' + T('lg_cabin') + '</span>' : '') + '</div><div class="hint">' + T('chart_hint') + '</div>';
    var svgEl = el.querySelector('svg'), curG = svgEl.querySelector('.cur'), main = series[series.length - 1];
    function show(ev) {
      var rc = svgEl.getBoundingClientRect(), x = (ev.clientX - rc.left) / rc.width * W;
      if (x < L0 || x > W - R) { curG.style.display = 'none'; return; }
      var f = f0 * Math.pow(f1 / f0, (x - L0) / (W - L0 - R)), v = main.fn(f), y = ys(v);
      curG.style.display = '';
      curG.querySelector('line').setAttribute('x1', x); curG.querySelector('line').setAttribute('x2', x);
      var c = curG.querySelector('circle'); c.setAttribute('cx', x); c.setAttribute('cy', y);
      var txt = fmt(f, 0) + ' Hz: ' + (v > 0 ? '+' : '') + fmt(v, 1) + ' dB', tw = txt.length * 6.6 + 14;
      var bx = x + 10 + tw > W - R ? x - 10 - tw : x + 10;
      var rr = curG.querySelector('rect'); rr.setAttribute('x', bx); rr.setAttribute('y', Tp + 2); rr.setAttribute('width', tw);
      var t = curG.querySelector('.ct'); t.setAttribute('x', bx + 7); t.setAttribute('y', Tp + 17); t.textContent = txt;
    }
    svgEl.addEventListener('pointerdown', show); svgEl.addEventListener('pointermove', function (e) { if (e.buttons || e.pointerType === 'mouse') show(e); });
  }



  /* ===== LÉPÉSRŐL LÉPÉSRE KALAUZ ===== */
  function guideData() { var G2 = window.TGUIDE || {}; return G2[S.lang] || G2.hu || []; }
  function guideProg() {
    var d = guideData(), st = S.c.guide, n = 0, t = 0;
    d.forEach(function (sec, i) { sec.c.forEach(function (x, j) { t++; if (st.done[i + '-' + j]) n++; }); });
    return { n: n, t: t, pct: t ? Math.round(n / t * 100) : 0 };
  }
  var KIND_IC = { tip: 'bulb', trick: 'spark', idea: 'star', warn: 'warn' };
  CALCS.guide = {
    ic: 'route', hidden: true,
    form: function (s) {
      var d = guideData(), pr = guideProg();
      var h = '<p class="intro">' + T('guide_intro') + '</p><div class="card"><div class="row" style="justify-content:space-between"><b>' + T('guide_prog', { n: pr.n, t: pr.t }) + '</b><span class="tag">' + pr.pct + '%</span></div><div class="bar"><i style="width:' + pr.pct + '%"></i></div></div>';
      d.forEach(function (sec, i) {
        var dn = sec.c.filter(function (x, j) { return s.done[i + '-' + j]; }).length, all = dn === sec.c.length, open = s.open === i;
        h += '<div class="card gstep' + (open ? ' open' : '') + (all ? ' done' : '') + '"><button class="ghead" data-gopen="' + i + '" aria-expanded="' + open + '"><span class="gnum">' + (all ? '✓' : (i + 1)) + '</span><span class="gtt"><b>' + esc(sec.t) + '</b><small>' + dn + ' / ' + sec.c.length + ' ' + T('guide_done') + '</small></span><span class="gchev"></span></button>';
        if (open) {
          h += '<p class="intro" style="margin:10px 0">' + sec.d + '</p><div class="gchecks">' + sec.c.map(function (x, j) { var k = i + '-' + j; return '<label class="chk gchk"><input type="checkbox" data-gk="' + k + '"' + (s.done[k] ? ' checked' : '') + '> <span>' + x + '</span></label>'; }).join('') + '</div>';
          h += sec.tips.map(function (tp) { return '<div class="gtip ' + tp[0] + '"><span class="gk">' + ic(KIND_IC[tp[0]]) + T('k_' + tp[0]) + '</span><div>' + tp[1] + '</div></div>'; }).join('');
          h += guideTips(i);
          if (sec.links.length) h += '<div class="hint mt">' + T('guide_tools') + '</div><div class="row mt">' + sec.links.map(function (l) { return l === 'garage' ? '<button class="btn sm" data-tab="garage">' + T('nav_garage') + ' →</button>' : '<button class="btn sm" data-open="' + l + '">' + T(l + '_name') + ' →</button>'; }).join('') + '</div>';
        }
        h += '</div>';
      });
      h += '<div class="row mt"><button class="btn sm" data-act="greset">' + T('guide_reset') + '</button></div>';
      loadComm(false);
      return h;
    },
    out: function () {}
  };


  /* ===== PROJEKT MÓD (rendszertervező) ===== */
  var PDEF = { name: '', carId: '', hu: { w: '18', rca: '2' },
    fr: { brand: '', size: '165', type: 'comp', sens: '', rms: '', ohm: '4', src: 'amp' },
    rr: { on: '0', brand: '', size: '165', type: 'coax', sens: '', rms: '', ohm: '4', src: 'hu' },
    sub: { on: '1', brand: '', n: '1', coils: '2', ohm: '4', rms: '', sens: '', box: 'sealed', vb: '', fb: '' },
    amp1: { name: '', ch: '4', r4: '', r2: '', cls: 'd' }, amp2: { on: '1', name: '', r1: '', r2: '', r4: '', cls: 'd' },
    wire: { len: '5', gnd: '0.5', mat: 'cu' }, damp: { level: 'mid', doors: '4', size: 'mid' },
    dsp: { on: '0', out: '8', front: 'passive' },
    cost: { cur: '', budget: '', hu: '', fr: '', rr: '', sub: '', box: '', amp1: '', amp2: '', dsp: '', wire: '', damp: '', other: '' } };
  // régebbi projektek: a később bevezetett szakaszok és mezők pótlása
  function fixProj(p) {
    if (!p) return p;
    Object.keys(PDEF).forEach(function (k) {
      if (PDEF[k] && typeof PDEF[k] === 'object') { if (!p[k] || typeof p[k] !== 'object') p[k] = clone(PDEF[k]); else Object.keys(PDEF[k]).forEach(function (f) { if (p[k][f] === undefined) p[k][f] = PDEF[k][f]; }); }
    });
    return p;
  }
  function curProj() { var id = S.c.proj.cur; return fixProj((S.projects || []).filter(function (x) { return x.id === id; })[0] || null); }
  function pget(o, path) { return path.split('.').reduce(function (a, k) { return a ? a[k] : undefined; }, o); }
  function pset(o, path, v) { var ks = path.split('.'), last = ks.pop(), t = ks.reduce(function (a, k) { return a[k] = a[k] || {}; }, o); t[last] = v; }
  function projNum(p) {
    fixProj(p);
    var n = function (v) { var x = num(v); return isFinite(x) ? x : 0; };
    var eff = function (c) { return c === 'ab' ? 0.6 : 0.8; };
    return { hu: { w: n(p.hu.w), rca: n(p.hu.rca) },
      fr: { brand: p.fr.brand, size: p.fr.size, type: p.fr.type, sens: n(p.fr.sens), rms: n(p.fr.rms), ohm: n(p.fr.ohm) || 4, src: p.fr.src },
      rr: { on: p.rr.on === '1', brand: p.rr.brand, size: p.rr.size, type: p.rr.type, sens: n(p.rr.sens), rms: n(p.rr.rms), ohm: n(p.rr.ohm) || 4, src: p.rr.src },
      sub: { on: p.sub.on === '1', brand: p.sub.brand, n: n(p.sub.n) || 1, coils: n(p.sub.coils) || 1, ohm: n(p.sub.ohm) || 4, rms: n(p.sub.rms), sens: n(p.sub.sens), box: p.sub.box, vb: n(p.sub.vb), fb: n(p.sub.fb) },
      amp1: { name: p.amp1.name, ch: n(p.amp1.ch), r4: n(p.amp1.r4), r2: n(p.amp1.r2), eff: eff(p.amp1.cls) },
      amp2: { on: p.amp2.on === '1', name: p.amp2.name, r1: n(p.amp2.r1), r2: n(p.amp2.r2), r4: n(p.amp2.r4), eff: eff(p.amp2.cls) },
      wire: { len: n(p.wire.len) || 5, gnd: n(p.wire.gnd) || 0.5, mat: p.wire.mat }, damp: { level: p.damp.level, doors: n(p.damp.doors) || 4, size: p.damp.size },
      dsp: { on: p.dsp.on === '1', out: n(p.dsp.out) || 8, active: p.dsp.front === 'active' },
      cost: Object.keys(PDEF.cost).reduce(function (o, k) { if (k !== 'cur') o[k] = n(p.cost[k]); return o; }, {}) };
  }
  function projCar(p) { return (S.cars || []).filter(function (c) { return c.id === p.carId; })[0] || null; }
  function projEval(p, car) { return C.projectEval(projNum(p), car === undefined ? projCar(p) : car); }
  function posName(pos) { return T(pos === 'fr' ? 'sh_front' : 'sh_rear'); }
  function ckText(c) {
    var a = Object.assign({}, c.a);
    if (a.pos) a.pos = posName(a.pos);
    if (a.car) a.car = sizeTxt(a.car);
    if (a.coil) a.coil = T(a.coil === 'ser' ? 'in_ser' : 'in_par');
    if (c.k === 'pc_sub_wiring') { a.how = impDesc({ groups: a.g, inGroup: a.k, coil: c.a.coil }, a.n); a.z = fmt(a.z, 2); a.coil = c.a.coil && a.n > 1 ? ' (' + a.coil + ')' : ''; }
    if (a.alt !== undefined) a.alt = c.a.alt ? ' (' + T('with_adapter') + ': ' + sizeTxt(c.a.alt) + ')' : '';
    if (c.k.indexOf('pc_cost') === 0) ['t', 'b', 'd', 'r'].forEach(function (k) { if (a[k] !== undefined) a[k] = money(a[k]); });
    if (c.k.indexOf('sn_') === 0) {
      // józansági ellenőrzés: melyik mező, milyen méret
      if (a.sec) a.sec = T('pc_i_' + c.a.sec);
      if (a.fk) a.what = (a.sec || a.pos || '') + ' – ' + T(c.a.fk, { o: c.a.o });
      if (a.size) a.size = sizeTxt(c.a.size);
      if (a.v !== undefined) a.v = fmt(c.a.v, c.a.v % 1 ? 1 : 0);
      if (!a.pos && a.sec) a.pos = a.sec;
    }
    return T(c.k, a);
  }
  function partText(x) {
    if (x.k.indexOf('pt_box') === 0 && !x.a.vb) return T(x.k + '0');
    var a = Object.assign({}, x.a);
    if (a.s) a.s = sizeTxt(a.s); if (a.t) a.t = T(a.t === 'comp' ? 'st_comp' : 'st_coax');
    if (a.mat) a.mat = T(a.mat === 'cca' ? 'mat_cca' : 'mat_cu');
    if (a.len) a.len = fmt(num(a.len), 1); if (a.b !== undefined) a.b = fmt(a.b, 2); if (a.st !== undefined) a.st = fmt(a.st, 1);
    var t = T(x.k, a);
    return t.replace(/\s+–\s*$/, '').replace(/\(\s*\)/g, '').replace(/\s{2,}/g, ' ').replace(/:\s*\(/, ' (').replace(/:\s*$/, '').trim();
  }
  function setText(x) { return T(x.k) + ': ' + (typeof x.v === 'number' ? fmt(x.v, x.u === 'V AC' ? 1 : 0) : String(x.v).replace(',', dec())) + ' ' + x.u; }
  var LV_IC = { err: 'warn', warn: 'warn', todo: 'edit', info: 'bulb', ok: 'check' };
  var CUR = null; // az éppen kiírt projekt pénzneme
  function pcur(p) { var c = p && p.cost && p.cost.cur; return c === 'Ft' || c === '€' ? c : T('cur'); }
  function money(v) { return fmt(v, 0) + ' ' + (CUR || T('cur')); }
  function dspRole(c) { return c.pos === 'sub' ? T('wb_sub') : T('wp_' + c.pos) + (c.role === 'tw' ? ' · ' + T('dsp_tw') : c.role === 'mid' ? ' · ' + T('dsp_mid') : ''); }
  function dspFilt(c) {
    var a = [];
    if (c.hp) a.push(c.pos === 'sub' ? T('dsp_subsonic', { f: fmt(c.hp, 0) }) : 'HPF ' + (c.hp >= 1000 ? fmt(c.hp / 1000, 1) + ' kHz' : fmt(c.hp, 0) + ' Hz'));
    if (c.lp) a.push('LPF ' + (c.lp >= 1000 ? fmt(c.lp / 1000, 1) + ' kHz' : fmt(c.lp, 0) + ' Hz'));
    return a.join(' · ') || '–';
  }
  function projSummary(p, car, ro) {
    var r = projEval(p, car), cnt = { err: 0, warn: 0, todo: 0 }; CUR = pcur(p);
    r.checks.forEach(function (c) { if (cnt[c.lvl] !== undefined) cnt[c.lvl]++; });
    var h = '<div class="res">' + KV(T('ps_power'), fmt(r.outW, 0), 'W RMS', true) + KV(T('r_I'), r.I ? fmt(r.I, 0) : '–', 'A') +
      (r.wire && r.wire.cable ? KV(T('r_cable'), fmt(r.wire.cable.mm, 0) + ' mm²', r.wire.cable.awg) + KV(T('r_fuse'), r.wire.fuse, 'A') : '') +
      (r.spl && r.spl.front ? KV(T('ps_spl_f'), '≈ ' + r.spl.front, 'dB') : '') + (r.spl && r.spl.sub ? KV(T('ps_spl_s') + (r.spl.subAssumed ? '*' : ''), '≈ ' + r.spl.sub, 'dB') : '') +
      (r.cost ? KV(T('ps_cost'), fmt(r.cost.total, 0), CUR) + (r.cost.budget ? KV(T(r.cost.total > r.cost.budget ? 'ps_over' : 'ps_left'), fmt(Math.abs(r.cost.budget - r.cost.total), 0), CUR) : '') : '') + '</div>';
    if (r.spl && (r.spl.front || r.spl.sub)) { var sv = Math.max(r.spl.front || 0, r.spl.sub || 0); h += '<div class="hint">' + T('ps_spl_c' + (sv < 95 ? 1 : sv < 105 ? 2 : sv < 115 ? 3 : sv < 125 ? 4 : 5)) + ' ' + T('ps_spl_tip') + (r.spl.subAssumed ? ' ' + T('ps_spl_ass') : '') + '</div>'; }
    if (r.blocked) h += MSG('err', T('sn_blocked'));
    h += '<h4>' + T('ps_checks') + '</h4>' + (r.checks.length ? r.checks.map(function (c) { return '<div class="pchk ' + c.lvl + '">' + ic(LV_IC[c.lvl]) + '<span>' + ckText(c) + '</span></div>'; }).join('') : MSG('info', T('ps_nochecks')));
    if (r.set.length) h += '<h4>' + T('ps_settings') + '</h4><table class="t">' + r.set.map(function (x) { return '<tr><td>' + T(x.k) + '</td><td class="n"><b>' + (typeof x.v === 'number' ? fmt(x.v, x.u === 'V AC' ? 1 : 0) : String(x.v).replace(',', dec())) + '</b> ' + x.u + '</td></tr>'; }).join('') + '</table>';
    if (r.dsp) h += '<h4>' + T('ps_dsp') + '</h4><table class="t"><tr><th>' + T('dsp_ch') + '</th><th>' + T('dsp_spk') + '</th><th class="n">' + T('dsp_filter') + '</th></tr>' + r.dsp.map(function (c) { return '<tr><td><b>' + c.n + '</b></td><td>' + dspRole(c) + '</td><td class="n">' + dspFilt(c) + '</td></tr>'; }).join('') + '</table><div class="hint">' + T('pj_dsp_hint') + '</div>';
    if (r.parts.length) h += '<h4>' + T('ps_parts') + '</h4><ul class="plist">' + r.parts.map(function (x) { return '<li>' + esc(partText(x)) + '</li>'; }).join('') + '</ul>';
    if (!ro) h += '<div class="row mt"><button class="btn ac" data-act="pprint">' + T('ps_print') + '</button><button class="btn" data-act="pcopy">' + T('ps_copy') + '</button><button class="btn" data-act="pshare"><span class="bi">' + ic('share') + '</span>' + T('sh_link') + '</button></div><div id="pmsg"></div>';
    return { html: h, cnt: cnt, r: r };
  }
  function projText(p) {
    var r = projEval(p), car = projCar(p), L = []; CUR = pcur(p);
    L.push('OhmTone – ' + (p.name || T('pj_untitled')) + (car ? ' (' + carName(car) + ')' : ''));
    L.push('', T('ps_checks') + ':'); r.checks.forEach(function (c) { L.push('- ' + ckText(c).replace(/<[^>]+>/g, '')); });
    if (r.set.length) { L.push('', T('ps_settings') + ':'); r.set.forEach(function (x) { L.push('- ' + setText(x)); }); }
    if (r.dsp) { L.push('', T('ps_dsp') + ':'); r.dsp.forEach(function (c) { L.push('- ' + c.n + ': ' + dspRole(c) + ' – ' + dspFilt(c)); }); }
    if (r.parts.length) { L.push('', T('ps_parts') + ':'); r.parts.forEach(function (x) { L.push('- ' + partText(x)); }); }
    if (r.cost) L.push('', T('ps_cost') + ': ' + money(r.cost.total) + (r.cost.budget ? ' / ' + T('pj_budget') + ': ' + money(r.cost.budget) : ''));
    L.push('', 'Powered by Claude');
    return L.join('\n');
  }
  function PF(path, label, unit, o) {
    o = o || {}; var v = pget(curProj(), path);
    return '<div class="fld' + (o.wide ? ' wide' : '') + '"><label>' + label + '</label><div class="inp"><input data-p="' + path + '" ' + (o.text ? 'autocomplete="off" maxlength="60"' : 'inputmode="decimal" autocomplete="off"') + ' placeholder="' + (o.ph || '') + '" value="' + esc(showVal(v)) + '">' + (unit ? '<span class="u">' + unit + '</span>' : '') + '</div></div>';
  }
  function PSEG(path, opts, chips) {
    var v = String(pget(curProj(), path));
    return '<div class="' + (chips ? 'chips' : 'seg') + '" data-pseg="' + path + '">' + opts.map(function (o) { return '<button class="' + (chips ? 'chip' : '') + (String(o[0]) === v ? ' on' : '') + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function PL(label, inner, wide) { return '<div class="fld' + (wide === false ? '' : ' wide') + '"><label>' + label + '</label>' + inner + '</div>'; }
  function sizeChips(path) { return PSEG(path, C.SPK.map(function (z) { return [z.id, z.cm.replace(',', dec()) + ' cm']; }), true); }
  function spkSection(pos) {
    return '<div class="fields">' + PF(pos + '.brand', T('pj_brand'), '', { text: true, wide: true, ph: T('ph_opt') }) +
      PL(T('spk_size'), sizeChips(pos + '.size')) + PL(T('f_stype'), PSEG(pos + '.type', [['comp', T('st_comp')], ['coax', T('st_coax')]])) +
      PF(pos + '.sens', T('f_sens'), 'dB') + PF(pos + '.rms', T('f_srms'), 'W') +
      PL(T('pj_ohm'), PSEG(pos + '.ohm', [['2', '2 Ω'], ['4', '4 Ω']], true), false) +
      PL(T('f_src'), PSEG(pos + '.src', [['hu', T('src_hu')], ['amp', T('src_amp')]])) + '</div>';
  }
  var PSECS = [
    ['pj_s_base', function (p) {
      return '<div class="fields">' + PF('name', T('pj_name'), '', { text: true, wide: true, ph: T('pj_name_ph') }) +
        '<div class="fld wide"><label>' + T('pj_car') + '</label><div class="inp"><select data-psel="carId"><option value="">' + T('pj_nocar') + '</option>' + (S.cars || []).map(function (c) { return '<option value="' + c.id + '"' + (p.carId === c.id ? ' selected' : '') + '>' + esc(carName(c)) + '</option>'; }).join('') + '</select></div></div>' +
        PF('hu.w', T('f_huw'), 'W') + PL(T('pj_rca'), PSEG('hu.rca', [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3']], true), false) + '</div>' +
        (!(S.cars || []).length ? MSG('info', T('pj_addcar')) : '');
    }],
    ['pj_s_front', function () { return spkSection('fr'); }],
    ['pj_s_rear', function (p) { return PL(T('pj_rear_on'), PSEG('rr.on', [['0', T('pj_none')], ['1', T('pj_yes')]])) + (p.rr.on === '1' ? '<div class="mt">' + spkSection('rr') + '</div>' : ''); }],
    ['pj_s_sub', function (p) {
      if (p.sub.on !== '1') return PL(T('pj_sub_on'), PSEG('sub.on', [['0', T('pj_none')], ['1', T('pj_yes')]]));
      return PL(T('pj_sub_on'), PSEG('sub.on', [['0', T('pj_none')], ['1', T('pj_yes')]])) + '<div class="fields mt">' + PF('sub.brand', T('pj_brand'), '', { text: true, wide: true, ph: T('ph_opt') }) +
        PL(T('f_nspk'), PSEG('sub.n', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']], true), false) + PL(T('f_coil'), PSEG('sub.coils', [['1', 'SVC'], ['2', 'DVC']]), false) +
        PL(T('f_ohm'), PSEG('sub.ohm', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω']], true), false) + PF('sub.rms', T('f_spkrms'), T('u_wpc')) + PF('sub.sens', T('f_sens'), 'dB') +
        PL(T('box_type'), PSEG('sub.box', [['sealed', T('t_sealed')], ['vented', T('t_vented')]])) +
        PF('sub.vb', T('f_vbnet'), T('u_l')) + (p.sub.box === 'vented' ? PF('sub.fb', T('f_fb'), 'Hz') : '') + '</div>' +
        '<div class="row mt"><button class="btn sm" data-open="box">' + T('box_name') + ' →</button><button class="btn sm" data-open="imp">' + T('imp_name') + ' →</button></div>';
    }],
    ['pj_s_amps', function (p) {
      return '<h4>' + T('pj_amp1') + '</h4><div class="fields">' + PF('amp1.name', T('pj_brand'), '', { text: true, wide: true, ph: T('ph_opt') }) +
        PL(T('pj_ch'), PSEG('amp1.ch', [['2', '2'], ['4', '4'], ['6', '6']], true), false) + PL(T('f_cls'), PSEG('amp1.cls', [['d', 'D'], ['ab', 'A/B']]), false) +
        PF('amp1.r4', T('pj_rms_at', { o: 4 }), 'W') + PF('amp1.r2', T('pj_rms_at', { o: 2 }), 'W', { ph: T('ph_opt') }) + '</div>' +
        (p.sub.on === '1' ? '<h4 class="mt">' + T('pj_amp2') + '</h4><div class="fields">' + PF('amp2.name', T('pj_brand'), '', { text: true, wide: true, ph: T('ph_opt') }) +
        PF('amp2.r1', T('pj_rms_at', { o: 1 }), 'W', { ph: T('ph_opt') }) + PF('amp2.r2', T('pj_rms_at', { o: 2 }), 'W', { ph: T('ph_opt') }) + PF('amp2.r4', T('pj_rms_at', { o: 4 }), 'W', { ph: T('ph_opt') }) +
        PL(T('f_cls'), PSEG('amp2.cls', [['d', 'D'], ['ab', 'A/B']]), false) + '</div>' : '') + '<div class="hint">' + T('pj_amp_hint') + '</div>';
    }],
    ['pj_s_wire', function () {
      return '<div class="fields">' + PF('wire.len', T('f_len'), 'm') + PF('wire.gnd', T('f_gnd'), 'm') + PL(T('f_mat'), PSEG('wire.mat', [['cu', T('mat_cu')], ['cca', T('mat_cca')]])) + '</div>';
    }],
    ['pj_s_damp', function () {
      return '<div class="fields">' + PL(T('f_level'), PSEG('damp.level', [['none', T('pj_none')], ['basic', T('lv_basic')], ['mid', T('lv_mid')], ['full', T('lv_full')]], true)) +
        PL(T('f_doors'), PSEG('damp.doors', [['2', T('doors2')], ['4', T('doors4')]], true)) + PL(T('f_dsize'), PSEG('damp.size', [['small', T('ds_small')], ['mid', T('ds_mid')], ['large', T('ds_large')]])) + '</div>';
    }],
    ['pj_s_dsp', function (p) {
      var h = '<p class="intro" style="margin:0 0 10px">' + T('pj_dsp_intro') + '</p>' + PL(T('pj_dsp_on'), PSEG('dsp.on', [['0', T('pj_none')], ['1', T('pj_yes')]]));
      if (p.dsp.on !== '1') return h;
      h += '<div class="fields mt">' + PL(T('pj_dsp_out'), PSEG('dsp.out', [['4', '4'], ['6', '6'], ['8', '8'], ['10', '10'], ['12', '12']], true));
      if (p.fr.type === 'comp') h += PL(T('pj_dsp_front'), PSEG('dsp.front', [['passive', T('pj_dsp_passive')], ['active', T('pj_dsp_active')]]));
      h += '</div>' + (p.fr.type === 'comp' ? '<div class="hint">' + T(p.dsp.front === 'active' ? 'pj_dsp_active_h' : 'pj_dsp_passive_h') + '</div>' : '') +
        '<div class="row mt"><button class="btn sm" data-open="dsp">' + T('dsp_name') + ' →</button></div>';
      return h;
    }],
    ['pj_s_cost', function (p) {
      var cu = pcur(p), n = projNum(p), a1 = n.fr.src === 'amp' || (n.rr.on && n.rr.src === 'amp');
      var f = function (k, lbl, show) { return show === false ? '' : PF('cost.' + k, T(lbl), cu); };
      return '<p class="intro" style="margin:0 0 10px">' + T('pj_cost_intro') + '</p><div class="fields">' + PF('cost.budget', T('pj_budget'), cu, { wide: true }) + '</div><h4 class="mt">' + T('pj_cost_items') + '</h4><div class="fields">' +
        f('hu', 'pc_i_hu') + f('fr', 'pc_i_fr') + f('rr', 'pc_i_rr', n.rr.on) + f('sub', 'pc_i_sub', n.sub.on) + f('box', 'pc_i_box', n.sub.on) +
        f('amp1', 'pc_i_amp1', a1) + f('amp2', 'pc_i_amp2', n.sub.on) + f('dsp', 'pc_i_dsp', n.dsp.on) + f('wire', 'pc_i_wire', a1 || n.sub.on) + f('damp', 'pc_i_damp', p.damp.level !== 'none') + f('other', 'pc_i_other') + '</div>' +
        '<div class="hint">' + T('pj_cost_hint') + '</div>';
    }]
  ];
  CALCS.proj = {
    ic: 'project', hidden: true,
    form: function (s) {
      var p = curProj();
      if (!p && WZ && window.TTPL) return wizardHTML();
      if (!p) {
        var h = '<p class="intro">' + T('pj_intro') + '</p><div class="card">' + CARDH(T('pj_list')) + '<div class="row"><button class="btn ac" data-act="pnew">+ ' + T('pj_new') + '</button></div>';
        (S.projects || []).forEach(function (x) {
          fixProj(x); var r = projEval(x), e = r.checks.filter(function (c) { return c.lvl === 'err'; }).length, w = r.checks.filter(function (c) { return c.lvl === 'warn'; }).length, td = r.checks.filter(function (c) { return c.lvl === 'todo'; }).length, car = projCar(x);
          h += '<div class="car"><div class="car-t"><b>' + esc(x.name || T('pj_untitled')) + '</b>' + (e ? '<span class="tag no">' + e + ' ' + T('pj_errs') + '</span>' : w ? '<span class="tag warnt">' + w + ' ' + T('pj_warns') + '</span>' : td ? '<span class="tag todo">' + T('pj_todo_tag') + '</span>' : '<span class="tag">OK</span>') + '</div>' +
            '<div class="car-s">' + (car ? esc(carName(car)) + ' · ' : '') + fmt(r.outW, 0) + ' W RMS</div><div class="row mt"><button class="btn sm ac" data-act="popen" data-id="' + x.id + '">' + T('pj_open') + '</button><button class="btn sm" data-act="pdup" data-id="' + x.id + '">' + T('pj_dup') + '</button><button class="btn sm" data-act="pdel" data-id="' + x.id + '">' + T('delete') + '</button></div></div>';
        });
        if (!(S.projects || []).length) h += MSG('info', T('pj_empty'));
        return h + '</div>';
      }
      var sm = projSummary(p);
      var h2 = (p.tpl ? '<div class="card">' + MSG('info', T('tpl_note', { n: T('tpl_' + p.tpl + '_n') })) + '<div class="row mt"><button class="btn sm" data-act="tplok">' + T('tpl_ok') + '</button></div></div>' : '') +
        '<div class="card pstat" id="pstat">' + pstat(sm.cnt) + '</div>';
      PSECS.forEach(function (sec, i) {
        var open = s.open === i;
        h2 += '<div class="card gstep' + (open ? ' open' : '') + '"><button class="ghead" data-popen="' + i + '"><span class="gnum">' + (i + 1) + '</span><span class="gtt"><b>' + T(sec[0]) + '</b></span><span class="gchev"></span></button>' + (open ? '<div class="pbody">' + sec[1](p) + '</div>' : '') + '</div>';
      });
      h2 += '<div class="card"><h3>' + T('ps_h') + '</h3><div id="psum">' + sm.html + '</div></div>' + wiringHTML(p);
      h2 += '<div class="row"><button class="btn sm" data-act="pback">← ' + T('pj_list') + '</button></div>';
      return h2;
    },
    out: function () {}
  };
  function pstat(cnt) {
    if (cnt.err) return MSG('err', T('pj_stat_err', { e: cnt.err, w: cnt.warn }));
    if (cnt.warn) return MSG('warn', T('pj_stat_warn', { w: cnt.warn }));
    if (cnt.todo) return MSG('info', T('pj_stat_todo', { n: cnt.todo }));
    return MSG('ok', T('pj_stat_ok'));
  }
  function projRefresh() { var p = curProj(); if (!p) return; var sm = projSummary(p); var a = $('#psum'), b = $('#pstat'); if (a) a.innerHTML = sm.html; if (b) b.innerHTML = pstat(sm.cnt); }
  function projNew(from, ov, tid) {
    var ac = activeCar(), p = from ? clone(from) : clone(PDEF);
    if (ov && window.TTPL) { window.TTPL.apply(p, ov); p.tpl = tid || ''; }
    if (from) delete p.tpl;
    p.id = 'p' + Date.now().toString(36);
    if (from) p.name = (from.name || T('pj_untitled')) + ' (2)';
    else if (tid && !ac) p.name = T('tpl_' + tid + '_n');
    if (!from && ac) {
      p.carId = ac.id; p.name = ac.make + ' ' + ac.model;
      if (ac.huW) p.hu.w = String(ac.huW);
      if (ac.fAlt) p.fr.size = ac.fAlt; else if (ac.front && ac.front !== '-') p.fr.size = ac.front;
      if (ac.rear && ac.rear !== '-') { p.rr.size = ac.rAlt || ac.rear; }
    }
    S.projects = S.projects || []; S.projects.push(p); S.c.proj.cur = p.id; S.c.proj.open = 0; save();
  }


  /* ----- mintarendszerek és indító kérdőív ----- */
  var WZ = null; // { step, a:{}, mode:null|'tpl' } – csak a képernyőn él, nem mentjük
  function tplCard(t, rec) {
    return '<div class="tplc' + (rec ? ' rec' : '') + '"><span class="ti">' + ic(t.ic) + '</span><div class="tplb"><b>' + T('tpl_' + t.id + '_n') + '</b><p>' + T('tpl_' + t.id + '_d') + '</p>' +
      '<button class="btn sm ac" data-act="wzmake" data-tpl="' + t.id + '"' + (rec ? ' data-rec="1"' : '') + '>' + T(rec ? 'wz_make' : 'tpl_pick') + '</button></div></div>';
  }
  function wizardHTML() {
    var TP = window.TTPL, Q = TP.QUESTIONS, h = '';
    if (WZ.mode === 'tpl') {
      h += '<p class="intro">' + T('tpl_intro') + '</p><div class="card">' + CARDH(T('tpl_h')) + TP.TPL.map(function (t) { return tplCard(t); }).join('') + '</div>';
    } else if (WZ.step < Q.length) {
      var q = Q[WZ.step];
      h += '<p class="intro">' + T('wz_intro') + '</p><div class="card wz"><div class="row" style="justify-content:space-between"><b>' + T('wz_step', { n: WZ.step + 1, t: Q.length }) + '</b></div><div class="bar"><i style="width:' + Math.round(WZ.step / Q.length * 100) + '%"></i></div>' +
        '<h3 class="mt">' + T('wz_q_' + q.k) + '</h3><div class="wzopts">' + q.a.map(function (v) {
          return '<button class="wzo' + (WZ.a[q.k] === v ? ' on' : '') + '" data-wz="' + v + '"><b>' + T('wz_a_' + q.k + '_' + v) + '</b><span>' + T('wz_d_' + q.k + '_' + v) + '</span></button>';
        }).join('') + '</div>' + (WZ.step ? '<div class="row mt"><button class="btn sm" data-act="wzback">← ' + T('wz_back') + '</button></div>' : '') + '</div>';
    } else {
      var rec = TP.recommend(WZ.a);
      h += '<div class="card">' + CARDH(T('wz_rec')) + tplCard(TP.byId(rec.tpl), true) + rec.notes.map(function (k) { return MSG('info', T(k)); }).join('') +
        '<div class="row mt"><button class="btn sm" data-act="wzback">← ' + T('wz_back') + '</button><button class="btn sm" data-act="wztpl">' + T('wz_other') + '</button></div></div>';
    }
    h += '<div class="row mt"><button class="btn sm" data-act="wzcancel">' + T('cancel') + '</button>' +
      (WZ.mode === 'tpl' ? '<button class="btn sm" data-act="wzstart">' + T('wz_to_wiz') + '</button>' : '<button class="btn sm" data-act="wztpl">' + T('wz_to_tpl') + '</button>') +
      '<button class="btn sm" data-act="wzempty">' + T('wz_empty') + '</button></div>';
    return h;
  }

  /* ----- bekötési rajz ----- */
  function wiringModel(p) {
    var n = projNum(p), a1 = n.fr.src === 'amp' || (n.rr.on && n.rr.src === 'amp'), a2 = n.sub.on;
    return { amp1: a1, amp2: a2, dist: a1 && a2, dsp: n.dsp.on && (a1 || a2), loc: !n.dsp.on && (a1 || a2) && !n.hu.rca,
      fr: { src: n.fr.src, comp: n.fr.type === 'comp' }, rr: n.rr.on ? { src: n.rr.src, comp: n.rr.type === 'comp' } : null, sub: n.sub.on ? { n: n.sub.n } : null };
  }
  var WIRE = null; // az utoljára rajzolt vezetékek (a koppintáshoz)
  function wiringSVG(p) { return window.TWire ? window.TWire.build(wiringModel(p), T) : null; }
  function wiringHTML(p, car, ro) {
    var w = wiringSVG(p); if (!w) return '';
    WIRE = { wires: w.wires, p: p, car: car };
    var dl = window.TDiag ? diagLinks(p, car) : [];
    return '<div class="card"><h3>' + T('wr_h') + '</h3><p class="intro" style="margin:0 0 8px">' + T('wr_intro') + '</p><div class="wbox">' + w.svg + '</div><div id="wtip">' + MSG('info', T('wr_tap')) + '</div>' +
      (dl.length ? '<h4 class="mt">' + T('dg_more_h') + '</h4><div class="chips">' + dl.map(function (k) { return '<button class="chip" data-dgo="' + k + '">' + ic('plug') + ' ' + T('dg_t_' + k) + '</button>'; }).join('') + '</div>' : '') +
      (ro ? '' : quickHTML(p)) + '</div>';
  }
  function wireTip(i) {
    var x = WIRE && WIRE.wires[i]; if (!x) return '';
    var r = projEval(WIRE.p, WIRE.car), n = projNum(WIRE.p), cab = r.wire && r.wire.cable;
    var a = { mm: cab ? fmt(cab.mm, 0) : '–', awg: cab ? cab.awg : '', fuse: r.wire && r.wire.fuse ? r.wire.fuse : '–', len: fmt(n.wire.len, 1), i: r.I ? fmt(r.I, 0) : '–', pos: x.a.pos ? T('wp_' + x.a.pos) : '', n: Math.max(1, (n.fr.src === 'amp' ? 1 : 0) + (n.rr.on && n.rr.src === 'amp' ? 1 : 0)) + (n.sub.on ? 1 : 0) };
    var body = T(x.k, a);
    if (x.k === 'wr_sub') { var c = r.checks.filter(function (k) { return k.k === 'pc_sub_wiring'; })[0]; body = c ? ckText(c) + ' ' + T('wr_sub_cable') : T('wr_sub_nohow'); }
    if ((x.k === 'wr_power' || x.k === 'wr_power_br' || x.k === 'wr_bat') && !cab) body += ' ' + T('wr_need_amp');
    var dk = x.k === 'wr_sub' ? 'coil' : (x.k === 'wr_loc_in' || x.k === 'wr_dsp_in') ? 'hl' : (x.k === 'wr_bat' || x.k === 'wr_power') ? 'power' : '';
    return '<div class="wtip ' + x.cls + '"><b>' + T(x.k + '_t', a) + '</b><div>' + body + '</div>' + (dk && window.TDiag ? '<button class="btn sm mt" data-dgo="' + dk + '">' + T('dg_open') + ' →</button>' : '') + '</div>';
  }

  /* ----- megosztás linkkel (csak olvasható) ----- */
  function b64e(str) { return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64d(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return decodeURIComponent(escape(atob(s))); }
  var CAR_F = ['make', 'model', 'yFrom', 'yTo', 'front', 'rear', 'fAlt', 'rAlt', 'fRing', 'rRing', 'fDepth', 'rDepth', 'huW'];
  function shareURL(p) {
    var car = projCar(p), o = { v: 1, p: {} };
    Object.keys(PDEF).forEach(function (k) { if (k !== 'carId') o.p[k] = p[k]; });
    if (car) { o.c = {}; CAR_F.forEach(function (f) { if (car[f] !== undefined && car[f] !== '' && car[f] !== '-') o.c[f] = car[f]; }); }
    return location.origin + location.pathname + '#p=' + b64e(JSON.stringify(o));
  }
  // a linkből jött adat idegen: csak az ismert mezőket vesszük át, szövegként, hosszkorláttal
  function cleanShared(o) {
    if (!o || o.v !== 1 || !o.p || typeof o.p !== 'object') return null;
    var p = clone(PDEF);
    Object.keys(PDEF).forEach(function (k) {
      if (k === 'carId') return;
      if (typeof PDEF[k] === 'string') { if (typeof o.p[k] === 'string') p[k] = o.p[k].slice(0, 60); return; }
      var src = o.p[k]; if (!src || typeof src !== 'object') return;
      Object.keys(PDEF[k]).forEach(function (f) { var v = src[f]; if (typeof v === 'string' || typeof v === 'number') p[k][f] = String(v).slice(0, 60); });
    });
    var car = null, ids = C.SPK.map(function (z) { return z.id; });
    var c = o.c;
    if (c && typeof c === 'object' && okName(c.make, 2) && okName(c.model, 1)) {
      var yF = parseInt(c.yFrom, 10), yT = parseInt(c.yTo, 10), nn = function (v, mx) { var x = parseInt(v, 10); return x > 0 && x <= mx ? x : ''; };
      car = { make: String(c.make).trim(), model: String(c.model).trim(), yFrom: yF >= 1960 && yF < 2100 ? yF : '', yTo: yT >= 1960 && yT < 2100 ? yT : '' };
      if (!car.yTo) car.yTo = car.yFrom;
      ['front', 'rear'].forEach(function (f) { car[f] = ids.indexOf(String(c[f])) > -1 ? String(c[f]) : '-'; });
      ['fAlt', 'rAlt'].forEach(function (f) { car[f] = ids.indexOf(String(c[f])) > -1 ? String(c[f]) : ''; });
      car.fRing = nn(c.fRing, 60); car.rRing = nn(c.rRing, 60); car.fDepth = nn(c.fDepth, 200); car.rDepth = nn(c.rDepth, 200); car.huW = nn(c.huW, 200);
    }
    return { p: p, car: car };
  }
  var SHARED = null, SHARED_BAD = false;
  CALCS.shared = {
    ic: 'share', hidden: true,
    form: function () {
      if (!SHARED) return info(T(SHARED_BAD ? 'sh_bad' : 'sh_none'));
      var p = SHARED.p, car = SHARED.car, sm = projSummary(p, car, true);
      return '<div class="card"><h3>' + esc(p.name || T('pj_untitled')) + '</h3>' + (car ? '<p class="intro" style="margin:0 0 8px">' + esc(carName(car)) + '</p>' : '') + MSG('info', T('sh_ro')) +
        '<div class="row mt"><button class="btn ac" data-act="shimport">' + T('sh_import') + '</button></div></div>' +
        '<div class="card pstat">' + pstat(sm.cnt) + '</div><div class="card"><h3>' + T('ps_h') + '</h3>' + sm.html + '</div>' + wiringHTML(p, car, true);
    },
    out: function () {}
  };
  function importShared() {
    var p = clone(SHARED.p), car = SHARED.car;
    p.id = 'p' + Date.now().toString(36); p.carId = '';
    if (car) {
      var ex = (S.cars || []).filter(function (c) { return c.make === car.make && c.model === car.model && String(c.yFrom) === String(car.yFrom); })[0];
      if (!ex) { ex = Object.assign({ id: 'm' + Date.now().toString(36), note: '', remoteId: '' }, car); S.cars = S.cars || []; S.cars.push(ex); if (!S.activeCar) S.activeCar = ex.id; }
      p.carId = ex.id;
    }
    S.projects = S.projects || []; S.projects.push(p); S.c.proj.cur = p.id; S.c.proj.open = -1; SHARED = null; save();
    if (CST.length) CST[CST.length - 1] = 'proj'; else CST.push('proj'); PDIRECT = false; viewCalc('proj'); syncNav();
  }


  /* szabásvázlat: a lapok méretarányosan, sorokba rakva (nem tábla-optimalizálás, csak áttekintés) */
  function cutSheet(cut) {
    var pcs = [];
    cut.forEach(function (c) { for (var i = 0; i < c.db; i++) pcs.push({ a: Math.max(c.a, c.b), b: Math.min(c.a, c.b), n: T(c.name) }); });
    if (!pcs.length) return '';
    pcs.sort(function (x, y) { return y.a * y.b - x.a * x.b; });
    var maxA = pcs.reduce(function (m, x) { return Math.max(m, x.a); }, 0), gap = maxA * 0.06, Wmm = maxA * 3 + gap * 2, x = 0, y = 0, rowH = 0, area = 0, rects = [];
    pcs.forEach(function (q) {
      if (x > 0 && x + q.a > Wmm) { x = 0; y += rowH + gap; rowH = 0; }
      rects.push({ x: x, y: y, w: q.a, h: q.b, q: q }); x += q.a + gap; rowH = Math.max(rowH, q.b); area += q.a * q.b;
    });
    var k = 340 / Wmm, H = (y + rowH) * k + 4;
    var svg = '<svg class="cutsvg" viewBox="0 0 344 ' + Math.ceil(H) + '">' + rects.map(function (r) {
      var w = r.w * k, h = r.h * k, cx = r.x * k + 2 + w / 2, cy = r.y * k + 2 + h / 2;
      return '<g><rect x="' + (r.x * k + 2) + '" y="' + (r.y * k + 2) + '" width="' + w + '" height="' + h + '" rx="2"/>' +
        (w > 46 && h > 20 ? '<text x="' + cx + '" y="' + (cy + (h > 34 ? -2 : 4)) + '" text-anchor="middle">' + fmt(r.q.a, 0) + '×' + fmt(r.q.b, 0) + '</text>' + (h > 34 ? '<text class="s" x="' + cx + '" y="' + (cy + 11) + '" text-anchor="middle">' + esc(r.q.n) + '</text>' : '') : '') + '</g>';
    }).join('') + '</svg>';
    return '<h4 class="mt">' + T('cut_h') + '</h4>' + svg + '<div class="res mt">' + KV(T('cut_area'), fmt(area / 1e6, 2), 'm²') + KV(T('cut_buy'), fmt(area / 1e6 * 1.15, 2), 'm²') + '</div><div class="hint">' + T('cut_hint') + '</div>';
  }

  /* ===== HANGSZÓRÓK ===== */
  function sizeLbl(z) { return z.cm.replace(',', dec()) + ' cm · ' + z.inch.replace(',', dec()); }
  CALCS.spk = {
    ic: 'spk', example: { size: '165', depth: 62, hole: 142, sens: 90, rms: 60, pw: 18 },
    form: function (s) {
      var ac = activeCar();
      return '<p class="intro">' + T('spk_intro') + '</p>' +
        (ac ? '<div class="card carbar"><div><small>' + T('active_car') + '</small><b>' + esc(carName(ac)) + '</b></div><div class="row">' + (((s.pos === 'rear') ? ac.rAlt : ac.fAlt) ? '<button class="btn sm" data-act="fillcar">' + T('fill_factory') + '</button><button class="btn sm ac" data-act="fillcar" data-alt="1">' + T('fill_adapter') + '</button>' : '<button class="btn sm ac" data-act="fillcar">' + T('fill_car') + '</button>') + '</div></div>' : '<div class="card carbar"><div><small>' + T('no_active') + '</small></div><button class="btn sm" data-tab="garage">' + T('nav_garage') + ' →</button></div>') +
        '<div class="card">' + CARDH(T('spk_size'), true) + CHIPS('size', C.SPK.map(function (z) { return [z.id, sizeLbl(z)]; })) +
        '<div class="fld mt"><label>' + T('spk_pos') + '</label>' + SEG('pos', [['front', T('pos_front')], ['rear', T('pos_rear')]]) + '</div></div>' +
        '<div class="card"><h3>' + T('spk_fit_h') + '</h3><div class="fields">' + F('depth', T('f_sdepth'), 'mm') + F('ring', T('f_ring_spk'), 'mm', { ph: T('ph_opt') }) + F('hole', T('f_hole'), 'mm', { ph: T('ph_opt'), wide: true }) + '</div><div id="fit"></div></div>' +
        '<div class="card"><h3>' + T('spk_pow_h') + '</h3><div class="fields">' +
        '<div class="fld wide"><label>' + T('f_stype') + '</label>' + SEG('stype', [['comp', T('st_comp')], ['coax', T('st_coax')]]) + '</div>' +
        F('sens', T('f_sens'), 'dB') + F('rms', T('f_srms'), 'W') +
        '<div class="fld wide"><label>' + T('f_src') + '</label>' + SEG('src', [['hu', T('src_hu')], ['amp', T('src_amp')]]) + '</div>' +
        F('pw', T('f_spw'), 'W', { wide: true }) +
        '<div class="fld wide"><label>' + T('f_sub') + '</label>' + SEG('sub', [['1', T('sub_yes')], ['0', T('sub_no')]]) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) {
      var f = C.spkFit({ size: s.size, depth: num(s.depth), ring: num(s.ring), hole: num(s.hole) }), z = f.z, h = '';
      // beépítés
      var cut = z.cut.length === 1 ? 'Ø ' + fmt(z.cut[0], 0) : fmt(z.cut[0], 0) + ' × ' + fmt(z.cut[1], 0);
      h += '<div class="res">' + KV(T('r_cut'), cut, 'mm', true) + KV(T('r_depth'), fmt(z.depth[0], 0) + '–' + fmt(z.depth[1], 0), 'mm') + '</div>';
      if (f.withRing) h += MSG('info', T('with_ring', { mm: f.withRing }));
      if (f.fit === 'ok') h += MSG('ok', T('fit_ok'));
      else if (f.fit === 'slim') h += MSG('warn', T('fit_slim'));
      else if (f.fit === 'no') h += MSG('err', T('fit_no', { mm: f.spacer }));
      else h += MSG('info', T('fit_enter'));
      if (f.holeOk === true) h += MSG('ok', T('hole_ok'));
      else if (f.holeBig) h += MSG('warn', T('hole_big'));
      else if (f.holeOk === false) h += MSG('warn', T('hole_small'));
      if (f.fits && f.fits.length) h += MSG('info', T('hole_fits', { l: f.fits.map(function (id) { var q = C.SPK.filter(function (x) { return x.id === id; })[0]; return q.cm.replace(',', dec()) + ' cm'; }).join(', ') }));
      if (s.pos === 'rear' && /x/.test(z.id)) h += MSG('info', T('rear_oval'));
      h += '<div class="hint">' + T('fit_hint') + '</div><ol class="steps mt">' + T('measure_steps').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
      $('#fit').innerHTML = h;
      // teljesítmény
      var p = C.spkPower({ size: s.size, sens: num(s.sens), rms: num(s.rms), pw: num(s.pw), sub: s.sub === '1', src: s.src });
      var o = '<div class="card"><h3>' + T('res_h') + '</h3><div class="res">' + KV(T('r_hpf'), fmt(p.hpf, 0), 'Hz', true);
      if (p.spl1) o += KV(T('r_spl1'), fmt(p.spl1, 0), 'dB') + KV(T('r_spl2'), fmt(p.spl2, 0), 'dB');
      if (p.ratio) o += KV(T('r_pratio'), fmt(p.ratio * 100, 0), '%');
      o += '</div>';
      if (!p.spl1) o += MSG('info', T('pow_enter'));
      if (p.quiet) o += MSG('warn', T('w_quiet'));
      if (p.ratio && p.ratio > 1.5) o += MSG('warn', T('w_pow_over'));
      else if (p.ratio && s.src === 'amp' && p.ratio < 0.5) o += MSG('warn', T('w_pow_low'));
      else if (p.ratio && s.src === 'hu' && p.ratio < 0.5) o += MSG('info', T('i_hu_low'));
      o += MSG('info', T(s.sub === '1' ? 'hpf_sub' : 'hpf_nosub', { f: fmt(p.hpf, 0) }));
      o += MSG('info', T(s.stype === 'comp' ? 'comp_tip' : 'coax_tip'));
      o += '<div class="row mt"><button class="btn sm" data-goto="xo">' + T('xo_name') + ' →</button><button class="btn sm" data-goto="amp">' + T('amp_name') + ' →</button></div></div>';
      $('#out').innerHTML = o;
    }
  };


  /* ===== AJTÓHANGOLÁS ===== */
  CALCS.door = {
    ic: 'door',
    form: function () {
      return '<p class="intro">' + T('door_intro') + '</p>' +
        '<div class="card"><h3>' + T('data_h') + '</h3><div class="fields">' +
        '<div class="fld wide"><label>' + T('f_doors') + '</label>' + CHIPS('doors', [['2', T('doors2')], ['4', T('doors4')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_dsize') + '</label>' + SEG('dsize', [['small', T('ds_small')], ['mid', T('ds_mid')], ['large', T('ds_large')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_level') + '</label>' + SEG('level', [['basic', T('lv_basic')], ['mid', T('lv_mid')], ['full', T('lv_full')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('spk_size') + '</label>' + CHIPS('spk', C.SPK.map(function (z) { return [z.id, z.cm.replace(',', dec()) + ' cm']; })) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.doorKit({ doors: num(s.doors), size: s.dsize, level: s.level, spk: s.spk });
      if (r.err) { $('#out').innerHTML = info(T(r.err)); return; }
      var h = '<div class="card"><h3>' + T('door_need') + '</h3><div class="res">' +
        KV(T('r_butyl'), fmt(r.butyl, 2), 'm²', true) + KV(T('r_sheets'), r.sheets, T('pcs_unit')) +
        KV(T('r_strip'), fmt(r.strip, 1), 'm') + KV(T('r_rings'), r.rings, T('sets')) +
        (r.foam ? KV(T('r_foam'), fmt(r.foam, 2), 'm²') : '') + '</div>' +
        MSG('info', T('door_cov', { o: fmt(r.outerPct, 0), i: fmt(r.innerPct, 0) })) +
        '<div class="hint">' + T('door_hint') + '</div></div>';
      h += '<div class="card"><h3>' + T('door_g1') + '</h3><dl class="gl">' + T('door_g1_items').map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div>';
      h += '<div class="card"><h3>' + T('door_g2') + '</h3><dl class="gl">' + T('door_g2_items').map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div>';
      h += '<div class="card"><h3>' + T('door_steps_h') + '</h3><ol class="steps">' + T('door_steps').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>';
      $('#out').innerHTML = h;
    }
  };

  /* ===== HANGTESZT (tesztjelek a beszerelés utáni ellenőrzéshez) ===== */
  var TONE_ST = null;
  var FIXF = [30, 40, 50, 63, 80, 100, 1000];
  CALCS.tone = {
    ic: 'wave', hidden: true,
    form: function (s) {
      var TT = window.TTone;
      if (!TT || !TT.supported) return info(T('tn_nosupport'));
      // mély tesztjelek: szűrő nélküli magassugárzót tönkretehetnek, ezért előbb rákérdezünk
      var lock = s.tw !== 'no', LOW = { pol_a: 1, pol_b: 1, sweep: 1, f30: 1, f40: 1, f50: 1, f63: 1, f80: 1, f100: 1 };
      var b = function (id, label, sub) { var lk = lock && LOW[id]; return '<button class="tbtn' + (TONE_ST && TONE_ST.id === id ? ' on' : '') + (lk ? ' lock' : '') + '" data-tn="' + id + '"' + (lk ? ' disabled' : '') + '><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</button>'; };
      var h = '<p class="intro">' + T('tn_intro') + '</p>';
      h += '<div class="card"><h3>' + T('tn_tw_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('tn_tw_q') + '</p>' + SEG('tw', [['no', T('tn_tw_no')], ['yes', T('tn_tw_yes')], ['unk', T('tn_tw_unk')]]) +
        (s.tw === 'no' ? '' : MSG(s.tw ? 'err' : 'warn', T(s.tw ? 'tn_tw_lock' : 'tn_tw_ask'))) + '</div>';
      h += '<div class="card tnpanel">' + MSG('warn', T('tn_safe')) +
        '<div class="fld mt"><label>' + T('tn_vol') + ' · <b id="tnvolv">' + Math.round(num(s.vol) * 100) + '%</b></label><input type="range" class="range" min="0.02" max="1" step="0.01" data-tnvol value="' + esc(s.vol) + '"></div>' +
        '<div class="lcd tnlcd"><div class="l1"><span>' + T('tn_now') + '</span><span>TEST</span></div><div class="l2" id="tnf">' + toneLbl(TONE_ST) + '</div></div>' +
        '<button class="btn ac tnstop mt" data-tn="stop"><span class="bi">' + ic('stop') + '</span>' + T('tn_stop') + '</button></div>';
      h += '<div class="card"><h3>' + T('tn_ch_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('tn_ch_txt') + '</p><div class="tgrid">' + b('l', T('tn_left')) + b('lr', T('tn_both')) + b('r', T('tn_right')) + '</div></div>';
      h += '<div class="card"><h3>' + T('tn_pol_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('tn_pol_txt') + '</p><div class="tgrid two">' + b('pol_a', 'A', T('tn_pol_a')) + b('pol_b', 'B', T('tn_pol_b')) + '</div><div class="hint">' + T('tn_pol_hint') + '</div></div>';
      h += '<div class="card"><h3>' + T('tn_sw_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('tn_sw_txt') + '</p><div class="tgrid one">' + b('sweep', T('tn_sw_start'), '20 → 150 Hz · 45 s') + '</div><div id="tnfound"></div></div>';
      h += '<div class="card"><h3>' + T('tn_fx_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('tn_fx_txt') + '</p><div class="tgrid">' + FIXF.map(function (f) { return b('f' + f, f >= 1000 ? '1 kHz' : f + ' Hz'); }).join('') + '</div>' +
        MSG('warn', T('tn_fx_warn')) + '<div class="row mt"><button class="btn sm" data-open="gain">' + T('gain_name') + ' →</button></div></div>';
      return h;
    },
    out: function () {}
  };
  function toneLbl(st) { return !st ? '—' : st.f ? fmt(st.f, 0) + ' Hz' : T('tn_lbl_' + st.id); }
  function toneFound(f) {
    var r = Math.round(f), el = $('#tnfound'); if (!el) return;
    el.innerHTML = MSG('ok', T('tn_found', { f: r })) + '<div class="row mt"><button class="btn sm" data-tnhold="' + (r - 3) + '">' + (r - 3) + ' Hz</button><button class="btn sm ac" data-tnhold="' + r + '">' + T('tn_hold', { f: r }) + '</button><button class="btn sm" data-tnhold="' + (r + 3) + '">' + (r + 3) + ' Hz</button></div>';
  }
  function toneClick(b) {
    var TT = window.TTone, id = b.dataset.tn;
    if (!TT || b.disabled) return;
    if (b.dataset.tnhold) { TT.setVol(num(cur().vol)); TT.sine(+b.dataset.tnhold, 0, 'hold'); return; }
    var running = TONE_ST && TONE_ST.id;
    if (id === 'stop' || running === id) { var f = running === 'sweep' ? TT.freq() : null; TT.stop(); if (f) toneFound(f); return; }
    TT.setVol(num(cur().vol));
    if (id === 'l' || id === 'r' || id === 'lr') TT.noise(id === 'l' ? -1 : id === 'r' ? 1 : 0, false, id);
    else if (id === 'pol_a' || id === 'pol_b') TT.polarity(id === 'pol_b');
    else if (id === 'sweep') { var fo = $('#tnfound'); if (fo) fo.innerHTML = ''; TT.sweep(20, 150, 45, function (fq) { var el = $('#tnf'); if (el) el.textContent = fmt(fq, 0) + ' Hz'; }); }
    else if (id.charAt(0) === 'f') TT.sine(+id.slice(1), 0, id);
  }
  if (window.TTone) window.TTone.on(function (st) {
    TONE_ST = st; if (curId !== 'tone') return;
    $$('[data-tn]').forEach(function (b) { b.classList.toggle('on', !!st && b.dataset.tn === st.id); });
    var f = $('#tnf'); if (f) f.textContent = toneLbl(st);
  });
  function toneOff() { if (window.TTone && TONE_ST) window.TTone.stop(); }

  /* ===== HANGOLÁS (EQ-segéd): ízlés, panaszok, mérés, frekvenciatérkép ===== */
  var EQP = ['soft_dyn', 'neutral', 'bassy', 'bright', 'vocal', 'quiet'];
  var EQFX = ['boomy', 'thin', 'muddy', 'boxy', 'nasal', 'harsh', 'sibilant', 'dull', 'vback', 'nopunch'];
  var EQ_LIVE = null; // mérés közben az utolsó pillanatnyi adat
  function eqTaste(s) { var o = {}; (window.TEQ ? window.TEQ.TASTE : []).forEach(function (k) { o[k] = num(s[k]) || 0; }); return o; }
  function eqFx(s) { var o = {}; String(s.fx || '').split(',').forEach(function (k) { if (k) o[k] = 1; }); return o; }
  function fLbl(f) { return f >= 1000 ? fmt(f / 1000, 2) + 'k' : String(Math.round(f)); }
  // a használt sávok: kész készlet, vagy a saját fejegység frekvenciái (pl. TEYES: oldalanként 9 csúszka)
  function eqFreqs(s) {
    var E = window.TEQ;
    if (s.bands === 'own') { var o = E.parseFreqs(s.ownf); if (o.length >= 2) return o; }
    return E.BANDS[s.bands] || E.BANDS['10'];
  }
  function eqOwnInfo(s) { var n = window.TEQ.parseFreqs(s.ownf).length; return n >= 2 ? T('eq_own_n', { n: n, a: fLbl(eqFreqs(s)[0]), b: fLbl(eqFreqs(s)[n - 1]) }) : T('eq_own_help'); }
  function eqOwn(s) { return s.bands === 'own' && window.TEQ.parseFreqs(s.ownf).length >= 2; }
  function dbTxt(d) { return (d > 0 ? '+' : d < 0 ? '−' : '') + fmt(Math.abs(d), 1) + ' dB'; }
  // logaritmikus frekvenciatengely 20 Hz – 20 kHz
  function fx_(f, x0, w) { return x0 + w * Math.log(f / 20) / Math.log(1000); }
  function eqAxis(x0, w, y0, y1) {
    return [50, 100, 200, 500, 1000, 2000, 5000, 10000].map(function (f) { var x = fx_(f, x0, w).toFixed(1); return '<line class="eqg" x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '"/><text class="eqax" x="' + x + '" y="' + (y1 + 12) + '">' + fLbl(f) + '</text>'; }).join('');
  }
  // görbe + a csúszkák helye
  function eqCurveSVG(fn, bands, dev) {
    var W = 340, H = 150, x0 = 26, w = 304, yc = 70, k = 9; // 1 dB = 9 px, ±6 dB látszik
    var y = function (d) { return (yc - Math.max(-6.5, Math.min(6.5, d)) * k).toFixed(1); };
    var h = '<svg class="eqsvg" viewBox="0 0 ' + W + ' ' + H + '">';
    [-6, -3, 0, 3, 6].forEach(function (d) { h += '<line class="eqg' + (d ? '' : ' z') + '" x1="' + x0 + '" y1="' + y(d) + '" x2="' + (x0 + w) + '" y2="' + y(d) + '"/><text class="eqay" x="' + (x0 - 4) + '" y="' + (+y(d) + 3) + '">' + (d > 0 ? '+' : '') + d + '</text>'; });
    h += eqAxis(x0, w, 12, 128);
    if (dev) { var pd = ''; window.TEQ.THIRD.forEach(function (f, i) { pd += (i ? 'L' : 'M') + fx_(f, x0, w).toFixed(1) + ' ' + y(dev[i]); }); h += '<path class="eqdev" d="' + pd + '"/>'; }
    var p = '', a = '';
    for (var i = 0; i <= 80; i++) { var f = 20 * Math.pow(1000, i / 80), xx = fx_(f, x0, w).toFixed(1), yy = y(fn(f)); p += (i ? 'L' : 'M') + xx + ' ' + yy; }
    a = p + 'L' + (x0 + w) + ' ' + yc + 'L' + x0 + ' ' + yc + 'Z';
    h += '<path class="eqarea" d="' + a + '"/><path class="eqline" d="' + p + '"/>';
    if (bands) bands.f.forEach(function (f, j) { h += '<circle class="eqdot" cx="' + fx_(f, x0, w).toFixed(1) + '" cy="' + y(bands.db[j] + bands.shift) + '" r="3.5"/>'; });
    return h + '</svg>';
  }
  // grafikus EQ, ahogy a fejegységen kinéz
  function eqSliders(b, set, from) {
    var names = set === '3' ? [T('eq_b_bass'), T('eq_b_mid'), T('eq_b_treb')] : null;
    from = from || 0;
    return '<div class="geq">' + b.f.map(function (f, i) { i += from;
      var d = b.db[i], pct = 50 - Math.max(-6, Math.min(6, d)) / 6 * 42;
      return '<div class="gq' + (d > 0 ? ' up' : d < 0 ? ' dn' : '') + '"><b>' + (d > 0 ? '+' : '') + fmt(d, 1) + '</b><span class="gtr"><i class="gfill" style="' + (d >= 0 ? 'top:' + pct + '%;bottom:50%' : 'top:50%;bottom:' + (100 - pct) + '%') + '"></i><i class="gk" style="top:' + pct + '%"></i></span><small>' + (names ? names[i] : fLbl(f)) + '</small></div>';
    }).join('') + '</div>';
  }
  function eqResult(fn, s, dev) {
    var E = window.TEQ, own = eqOwn(s), set = own ? 'own' : E.BANDS[s.bands] ? s.bands : '10', fr = eqFreqs(s),
      b = E.toBands(fn, fr, 3, own ? num(s.step) || 1 : 0.5), per = own ? Math.max(1, Math.round(num(s.per)) || 9) : fr.length, pages = Math.ceil(fr.length / per);
    // oldalakra bontva, ahogy a fejegységen lapozod
    var page = function (pg) { var a = pg * per, z = Math.min(fr.length, a + per); return { f: b.f.slice(a, z), db: b.db.slice(a, z), shift: b.shift }; };
    var h = '<div class="card"><h3>' + T('eq_res_h') + '</h3>' + eqCurveSVG(fn, b, dev) +
      '<div class="eqleg"><span><i class="l1"></i>' + T('eq_leg_tgt') + '</span>' + (dev ? '<span><i class="l2"></i>' + T('eq_leg_meas') + '</span>' : '') + '</div>' +
      '<h4>' + T('eq_set_h', { n: fr.length }) + '</h4>';
    for (var pg = 0; pg < pages; pg++) h += (pages > 1 ? '<div class="eqpg">' + T('eq_page', { n: pg + 1, m: pages }) + '</div>' : '') + eqSliders(page(pg), set);
    h += '<table class="t">' + b.f.map(function (f, i) {
      var d = b.db[i], pre = pages > 1 && i % per === 0 ? '<tr><th colspan="3">' + T('eq_page', { n: i / per + 1, m: pages }) + '</th></tr>' : '', nm = set === '3' ? [T('eq_b_bass'), T('eq_b_mid'), T('eq_b_treb')][i] : fLbl(f) + ' Hz';
      return pre + '<tr><td>' + nm + '</td><td class="n"><b>' + (d ? dbTxt(d) : '0') + '</b></td><td class="eqdir">' + T(d >= 1.5 ? 'eq_d_up2' : d > 0 ? 'eq_d_up' : d <= -1.5 ? 'eq_d_dn2' : d < 0 ? 'eq_d_dn' : 'eq_d_0') + '</td></tr>';
    }).join('') + '</table>';
    if (b.shift) h += MSG('info', T('eq_shift', { d: fmt(b.shift, 1) }));
    h += '<details class="eqrules"><summary>' + T('eq_rules_h') + '</summary><ul>' + T('eq_rules').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></details></div>';
    return h;
  }
  function eqSpk() {
    var p = curProj(), o = [];
    if (!p) return o;
    if (p.sub.on === '1') o.push(['sub', 25, 80]);
    if (p.fr.type === 'comp') { o.push(['fr_mid', 70, 3000]); o.push(['fr_tw', 3000, 20000]); } else o.push(['fr', 70, 20000]);
    if (p.rr.on === '1') o.push(['rr', 80, 16000]);
    return o;
  }
  function eqMap(s) {
    var E = window.TEQ, W = 340, x0 = 8, w = 324, y = 6, h = '';
    var bar = function (lo, hi, yy, hh, cls, attr, label) { var a = fx_(Math.max(20, lo), x0, w), b2 = fx_(Math.min(20000, hi), x0, w); return '<g class="' + cls + '"' + attr + '><rect x="' + a.toFixed(1) + '" y="' + yy + '" width="' + Math.max(3, b2 - a).toFixed(1) + '" height="' + hh + '" rx="4"/>' + (label ? '<text x="' + (a + 5).toFixed(1) + '" y="' + (yy + hh / 2 + 4) + '">' + label + '</text>' : '') + '</g>'; };
    // egy sor egy szöveg: a felirat a sáv mellé kerül (jobbra, vagy ha nem fér, balra), így nem lóg ki
    var lbl = function (lo, hi, yy, txt) { var r = fx_(Math.min(20000, hi), x0, w), l = fx_(Math.max(20, lo), x0, w), right = r + 5 <= W - 90, left = l - 5 >= 70;
      if (!right && !left) return '<text class="fit in" x="' + (l + 6).toFixed(1) + '" y="' + yy + '">' + txt + '</text>'; // se jobbra, se balra nem fér: a sávba írjuk
      return '<text class="fit" x="' + (right ? r + 5 : l - 5).toFixed(1) + '" y="' + yy + '"' + (right ? '' : ' text-anchor="end"') + '>' + txt + '</text>'; };
    h += '<text class="eqsec" x="' + x0 + '" y="' + (y + 10) + '">' + T('eq_map_zones') + '</text>'; y += 16;
    E.ZONES.forEach(function (z, i) { h += '<g class="fz" data-fz="' + i + '"><rect class="fih" x="' + x0 + '" y="' + y + '" width="' + w + '" height="22"/>' + bar(z[1], z[2], y + 3, 16, 'fzb', '', '') + lbl(z[1], z[2], y + 15, T('eqz_' + z[0])) + '</g>'; y += 24; });
    y += 10;
    h += '<text class="eqsec" x="' + x0 + '" y="' + (y + 10) + '">' + T('eq_map_instr') + '</text>'; y += 16;
    E.INSTR.forEach(function (n) {
      h += '<g class="fi" data-fi="' + n[0] + '"><rect class="fih" x="' + x0 + '" y="' + y + '" width="' + w + '" height="22"/>' + bar(n[1], n[2], y + 3, 16, 'fib', '', '') + bar(n[2], n[3], y + 3, 16, 'fio', '', '') +
        lbl(n[1], n[3], y + 15, T('eqi_' + n[0])) + '</g>';
      y += 24;
    });
    var sp = eqSpk();
    if (sp.length) { y += 6; h += '<text class="eqsec" x="' + x0 + '" y="' + (y + 10) + '">' + T('eq_map_spk') + '</text>'; y += 16; sp.forEach(function (q) { h += bar(q[1], q[2], y, 18, 'fs', '', T('eqs_' + q[0])); y += 22; }); }
    var bs = eqFreqs(s);
    y += 4; h += bs.map(function (f) { var xx = fx_(f, x0, w).toFixed(1); return '<line class="fbm" x1="' + xx + '" y1="20" x2="' + xx + '" y2="' + y + '"/><text class="fbt" x="' + xx + '" y="' + (y + 11) + '">' + fLbl(f) + '</text>'; }).join('');
    y += 16;
    h += eqAxis(x0, w, y, y + 2);
    return '<svg class="eqmap" viewBox="0 0 ' + W + ' ' + (y + 16) + '">' + h + '</svg>';
  }
  function eqRtaHTML() { return '<div class="rta" id="eqrta">' + window.TEQ.THIRD.map(function () { return '<i></i>'; }).join('') + '</div>'; }
  function eqLvl(d) { return T(d < 60 ? 'eqm_l1' : d < 75 ? 'eqm_l2' : d < 85 ? 'eqm_l3' : d < 95 ? 'eqm_l4' : 'eqm_l5'); }
  function eqTick(t) {
    EQ_LIVE = t; if (curId !== 'eq') return;
    var d = $('#eqdba'); if (d) d.textContent = fmt(t.dba, 0) + ' dB(A)';
    var l = $('#eqlvl'); if (l) l.textContent = eqLvl(t.dba);
    var r = $('#eqrta'); if (!r) return;
    var mx = Math.max.apply(null, t.bands);
    $$('i', r).forEach(function (el, i) { el.style.height = Math.max(2, Math.min(100, 100 + (t.bands[i] - mx) * 2.5)) + '%'; });
  }
  function eqOff() { if (window.TMeter && window.TMeter.running()) window.TMeter.stop(); EQ_LIVE = null; }
  /* előtte–utána: elmentett mérések egymásra rajzolva, és hogy melyik van közelebb a célgörbéhez */
  var EQC_COL = ['#3b82f6', '#22c55e', '#e879f9', '#f43f5e', '#14b8a6', '#eab308'];
  function eqScore(lv, tfn) {
    // csak az alakja számít: a mérés és a célgörbe különbségének szórása 80 Hz – 12,5 kHz között
    var E = window.TEQ, dev = E.deviation(lv), d = [];
    E.THIRD.forEach(function (f, i) { if (f >= 80 && f <= 12500 && isFinite(dev[i])) d.push(dev[i] - tfn(f)); });
    if (!d.length) return null;
    var m = d.reduce(function (x, y) { return x + y; }, 0) / d.length;
    return Math.sqrt(d.reduce(function (x, y) { return x + (y - m) * (y - m); }, 0) / d.length);
  }
  function eqCompare(s, tv, fx) {
    var E = window.TEQ, sv = s.saved || [], hid = String(s.hid || '').split(','), tfn = E.target(tv, fx);
    var lines = sv.map(function (m, i) { return { id: m.id, name: m.name, date: m.date, lv: m.lv, col: EQC_COL[i % EQC_COL.length], on: hid.indexOf(m.id) < 0 }; });
    if (s.meas && s.meas.length === E.THIRD.length && !s.msaved) lines.push({ id: '_now', name: T('eqc_now'), date: s.mdate, lv: s.meas, col: '#9ca3af', on: hid.indexOf('_now') < 0, now: true });
    if (!lines.length) return '';
    lines.forEach(function (l) { l.sc = eqScore(l.lv, tfn); });
    // grafikon: ±12 dB, a megbízhatatlan szélek szürkén
    var W = 340, H = 170, x0 = 26, w = 304, yc = 80, k = 5.5;
    var y = function (d) { return (yc - Math.max(-12, Math.min(12, d)) * k).toFixed(1); };
    var g = '<svg class="eqsvg" viewBox="0 0 ' + W + ' ' + H + '">' +
      '<rect class="equnrel" x="' + x0 + '" y="12" width="' + (fx_(80, x0, w) - x0).toFixed(1) + '" height="136"/><rect class="equnrel" x="' + fx_(12500, x0, w).toFixed(1) + '" y="12" width="' + (x0 + w - fx_(12500, x0, w)).toFixed(1) + '" height="136"/>';
    [-12, -6, 0, 6, 12].forEach(function (d) { g += '<line class="eqg' + (d ? '' : ' z') + '" x1="' + x0 + '" y1="' + y(d) + '" x2="' + (x0 + w) + '" y2="' + y(d) + '"/><text class="eqay" x="' + (x0 - 4) + '" y="' + (+y(d) + 3) + '">' + (d > 0 ? '+' : '') + d + '</text>'; });
    g += eqAxis(x0, w, 12, 148);
    var tp = ''; for (var i = 0; i <= 60; i++) { var f = 20 * Math.pow(1000, i / 60); tp += (i ? 'L' : 'M') + fx_(f, x0, w).toFixed(1) + ' ' + y(tfn(f)); }
    g += '<path class="eqtgt" d="' + tp + '"/>';
    lines.forEach(function (l) {
      if (!l.on) return;
      var dv = E.deviation(l.lv), pd = '';
      E.THIRD.forEach(function (f, j) { pd += (j ? 'L' : 'M') + fx_(f, x0, w).toFixed(1) + ' ' + y(dv[j]); });
      g += '<path fill="none" stroke="' + l.col + '" stroke-width="2"' + (l.now ? ' stroke-dasharray="4 3"' : '') + ' d="' + pd + '"/>';
    });
    g += '</svg>';
    var h = '<div class="card"><h3>' + T('eqc_h') + '</h3><p class="hint" style="margin-top:0">' + T('eqc_txt') + '</p>' + g +
      '<div class="eqleg"><span><i class="lt"></i>' + T('eqc_tgt') + '</span><span><i class="lu"></i>' + T('eqc_unrel') + '</span></div>' +
      '<div class="eqclist">' + lines.map(function (l) {
        return '<div class="eqc' + (l.on ? '' : ' off') + '"><button class="eqcv" data-eqcv="' + l.id + '" aria-label="' + T('eqc_toggle') + '"><i style="background:' + l.col + '"></i></button>' +
          '<div class="eqcn"><b>' + esc(l.name) + '</b><small>' + esc(l.date || '') + (l.sc != null ? ' · ' + T('eqc_score', { d: fmt(l.sc, 1) }) : '') + '</small></div>' +
          (l.now ? '' : '<button class="btn sm" data-eqcd="' + l.id + '">' + T('eqc_del') + '</button>') + '</div>';
      }).join('') + '</div>';
    var sc = lines.filter(function (l) { return l.sc != null && !l.now; });
    if (sc.length >= 2) {
      var a0 = sc[0], b0 = sc[sc.length - 1], dd = a0.sc - b0.sc;
      h += MSG(dd > 0.3 ? 'ok' : dd < -0.3 ? 'warn' : 'info', T(dd > 0.3 ? 'eqc_better' : dd < -0.3 ? 'eqc_worse' : 'eqc_same', { a: esc(b0.name), b: esc(a0.name), d: fmt(Math.abs(dd), 1) }));
    }
    return h + '<p class="hint">' + T('eqc_note') + '</p></div>';
  }
  function eqSaveForm(s) {
    if (!s.meas || s.msaved) return '';
    return '<div class="card"><h3>' + T('eqc_save_h') + '</h3><p class="hint" style="margin-top:0">' + T('eqc_save_txt') + '</p>' +
      '<div class="chips">' + T('eqc_quick').map(function (q) { return '<button class="chip" data-eqsn="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') + '</div>' +
      '<div class="fld wide mt"><label>' + T('eqc_name') + '</label><div class="inp"><input data-mname maxlength="30" autocomplete="off" placeholder="' + esc(T('eqc_quick')[0]) + '"></div></div>' +
      '<div class="row mt"><button class="btn ac" data-eqm="save">' + T('eqc_save') + '</button></div>' + ((s.saved || []).length >= 6 ? '<div class="hint">' + T('eqc_full') + '</div>' : '') + '</div>';
  }
  CALCS.eq = {
    ic: 'eq', hidden: true,
    form: function (s) {
      var E = window.TEQ;
      if (!E) return info(T('loading'));
      var tab = ['taste', 'fix', 'meas', 'map'].indexOf(s.tab) > -1 ? s.tab : 'taste';
      var h = '<p class="intro">' + T('eq_intro') + '</p><div class="card">' + SEG('tab', [['taste', T('eq_t_taste')], ['fix', T('eq_t_fix')], ['meas', T('eq_t_meas')], ['map', T('eq_t_map')]]) +
        '<div class="fld wide mt"><label>' + T('eq_bands') + '</label>' + SEG('bands', [['3', T('eq_b3')], ['5', '5'], ['7', '7'], ['10', '10'], ['own', T('eq_b_own')]]) + '<div class="hint">' + T('eq_bands_hint') + '</div></div>' +
        (s.bands === 'own' ? '<div class="fields">' + F('ownf', T('eq_own_f'), '', { wide: true, ph: '20, 25, 31, 40, 50, 62, 70, 80, 90, …' }) +
          '<div class="fld"><label>' + T('eq_own_per') + '</label>' + CHIPS('per', [['5', '5'], ['7', '7'], ['9', '9'], ['10', '10']]) + '</div>' +
          '<div class="fld"><label>' + T('eq_own_step') + '</label>' + SEG('step', [['0.5', '0,5 dB'], ['1', '1 dB']]) + '</div></div><div class="hint" id="eqownn">' + eqOwnInfo(s) + '</div>' : '') + '</div>';
      if (tab === 'taste') {
        var tv = eqTaste(s);
        h += '<div class="card"><h3>' + T('eq_pre_h') + '</h3><div class="chips eqpre">' + EQP.map(function (k) {
          var pr = E.PRESETS[k], on = E.TASTE.every(function (q) { return pr[q] === tv[q]; });
          return '<button class="chip' + (on ? ' on' : '') + '" data-eqp="' + k + '">' + T('eqp_' + k) + '</button>'; }).join('') + '</div><div class="hint" id="eqpd">' + T('eqp_d_' + (EQP.filter(function (k) { return E.TASTE.every(function (q) { return E.PRESETS[k][q] === tv[q]; }); })[0] || 'own')) + '</div></div>';
        h += '<div class="card"><h3>' + T('eq_taste_h') + '</h3><p class="intro" style="margin:0 0 6px">' + T('eq_taste_txt') + '</p>' + E.TASTE.map(function (k) {
          return '<div class="fld wide eqsl"><label>' + T('eqt_' + k) + ' · <b id="eqv_' + k + '">' + (tv[k] > 0 ? '+' : '') + tv[k] + '</b></label><input type="range" class="range" min="-3" max="3" step="1" data-k="' + k + '" value="' + tv[k] + '"><div class="eqends"><span>' + T('eqt_' + k + '_lo') + '</span><span>' + T('eqt_' + k + '_hi') + '</span></div></div>';
        }).join('') + '</div>';
      } else if (tab === 'fix') {
        var fx = eqFx(s);
        h += '<div class="card"><h3>' + T('eq_fix_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('eq_fix_txt') + '</p><div class="eqfix">' + EQFX.map(function (k) {
          return '<button class="eqf' + (fx[k] ? ' on' : '') + '" data-eqf="' + k + '"><b>' + T('eqf_' + k) + '</b><small>' + T('eqf_' + k + '_d') + '</small></button>'; }).join('') + '</div>' +
          (Object.keys(fx).length ? '<div class="row mt"><button class="btn sm" data-eqf="_clear">' + T('eq_fix_clear') + '</button></div>' : '') + '</div>';
      } else if (tab === 'meas') {
        var M = window.TMeter, run = M && M.running(), pink = TONE_ST && TONE_ST.id === 'eqpink';
        if (!M || !M.supported()) h += info(T('eqm_nosupport'));
        else {
          h += '<div class="card"><h3>' + T('eqm_h') + '</h3><ol class="eqsteps">' + T('eqm_steps').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' + MSG('warn', T('eqm_bt')) + '</div>';
          h += '<div class="card"><div class="lcd eqlcd"><div class="l1"><span>' + T('eqm_live') + '</span><span>' + (run ? 'MIC' : 'OFF') + '</span></div><div class="l2" id="eqdba">' + (run && EQ_LIVE ? fmt(EQ_LIVE.dba, 0) + ' dB(A)' : '— dB(A)') + '</div><div class="l3" id="eqlvl">' + (run && EQ_LIVE ? eqLvl(EQ_LIVE.dba) : T('eqm_off')) + '</div></div>' + eqRtaHTML() +
            '<div class="tgrid two mt"><button class="tbtn' + (run ? ' on' : '') + '" data-eqm="mic"><b>' + T(run ? 'eqm_mic_off' : 'eqm_mic_on') + '</b></button><button class="tbtn' + (pink ? ' on' : '') + '" data-eqm="pink"><b>' + T(pink ? 'eqm_pink_off' : 'eqm_pink_on') + '</b><small>' + T('eqm_pink_sub') + '</small></button></div>' +
            '<div class="row mt"><button class="btn sm" data-eqm="wav">' + T('eqm_wav') + '</button></div>' +
            '<button class="btn ac mt eqcap" data-eqm="cap"' + (run ? '' : ' disabled') + '>' + T('eqm_cap') + '</button><div id="eqcapmsg">' + (run ? '' : '<div class="hint">' + T('eqm_cap_hint') + '</div>') + '</div>' +
            '<details class="eqrules"><summary>' + T('eqm_cal_h') + '</summary><p class="hint">' + T('eqm_cal_txt') + '</p>' + F('cal', T('eqm_cal_f'), 'dB') + '</details></div>';
        }
      } else {
        h += '<div class="card"><h3>' + T('eq_map_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('eq_map_txt') + '</p>' + eqMap(s) + '<div id="eqtip">' + MSG('info', T('eq_map_tap')) + '</div></div>';
      }
      return h + '<div id="out"></div>';
    },
    out: function (s) {
      var E = window.TEQ, o = $('#out'); if (!E || !o) return;
      if (window.TMeter) window.TMeter.setCal(num(s.cal) || 105);
      var tab = ['taste', 'fix', 'meas', 'map'].indexOf(s.tab) > -1 ? s.tab : 'taste', tv = eqTaste(s), fx = eqFx(s);
      E.TASTE.forEach(function (k) { var v = $('#eqv_' + k); if (v) v.textContent = (tv[k] > 0 ? '+' : '') + tv[k]; });
      var on_ = $('#eqownn'); if (on_) on_.textContent = eqOwnInfo(s);
      if (tab === 'taste') {
        var match = EQP.filter(function (k) { return E.TASTE.every(function (q) { return E.PRESETS[k][q] === tv[q]; }); })[0];
        $$('[data-eqp]').forEach(function (b) { b.classList.toggle('on', b.dataset.eqp === match); });
        var pd = $('#eqpd'); if (pd) pd.textContent = T('eqp_d_' + (match || 'own'));
      }
      if (tab === 'map') { o.innerHTML = ''; return; }
      if (tab === 'meas') {
        if (!s.meas || s.meas.length !== E.THIRD.length) { o.innerHTML = eqCompare(s, tv, fx); return; }
        var r = E.fromMeasure(s.meas, tv, fx);
        o.innerHTML = '<div class="card">' + MSG('ok', T('eqm_done', { d: esc(s.mdate || '') })) + '<p class="hint">' + T('eqm_done_txt') + '</p><div class="row"><button class="btn sm" data-eqm="clear">' + T('eqm_clear') + '</button></div></div>' + eqResult(r.fn, s, r.dev) + eqSaveForm(s) + eqCompare(s, tv, fx);
        return;
      }
      var note = tab === 'fix' && !Object.keys(fx).length ? MSG('info', T('eq_fix_none')) : '';
      o.innerHTML = note + eqResult(E.target(tv, fx), s, null);
    }
  };
  function eqClick(b) {
    var s = cur(), E = window.TEQ, yy = window.scrollY, re = function () { save(); viewCalc('eq'); window.scrollTo(0, yy); };
    if (b.dataset.eqsn) { var mi = $('[data-mname]'); if (mi) mi.value = b.dataset.eqsn; return; }
    if (b.dataset.eqcv) { var hd = String(s.hid || '').split(',').filter(Boolean), ix = hd.indexOf(b.dataset.eqcv); if (ix > -1) hd.splice(ix, 1); else hd.push(b.dataset.eqcv); s.hid = hd.join(','); re(); return; }
    if (b.dataset.eqcd) { s.saved = (s.saved || []).filter(function (m) { return m.id !== b.dataset.eqcd; }); if (s.msaved === b.dataset.eqcd) s.msaved = ''; re(); return; }
    if (b.dataset.eqp) { var pr = E.PRESETS[b.dataset.eqp]; E.TASTE.forEach(function (k) { s[k] = String(pr[k]); }); re(); return; }
    if (b.dataset.eqf) {
      var fx = eqFx(s);
      if (b.dataset.eqf === '_clear') fx = {}; else if (fx[b.dataset.eqf]) delete fx[b.dataset.eqf]; else fx[b.dataset.eqf] = 1;
      s.fx = Object.keys(fx).join(','); re(); return;
    }
    if (b.dataset.fz !== undefined) {
      var z = E.ZONES[+b.dataset.fz]; $$('.eqmap .sel').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel');
      $('#eqtip').innerHTML = '<div class="wtip"><b>' + T('eqz_' + z[0]) + ' · ' + fLbl(z[1]) + '–' + fLbl(z[2]) + ' Hz</b><span>' + T('eqz_' + z[0] + '_d') + '</span></div>'; return;
    }
    if (b.dataset.fi) {
      var n = E.INSTR.filter(function (x) { return x[0] === b.dataset.fi; })[0], TT = window.TTone;
      $$('.eqmap .sel').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel');
      $('#eqtip').innerHTML = '<div class="wtip"><b>' + T('eqi_' + n[0]) + ' · ' + fLbl(n[1]) + '–' + fLbl(n[2]) + ' Hz</b><span>' + T('eqi_' + n[0] + '_d', { o: fLbl(n[3]) }) + '</span>' + (TT && TT.supported ? '<small>' + T('eq_map_play') + '</small>' : '') + '</div>';
      if (TT && TT.supported) {
        TT.setVol(num(S.c.tone.vol) || 0.25);
        if (n[4]) TT.sine(n[4], 0, 'eqi'); else TT.noise(0, false, 'eqi', 6000);
        clearTimeout(eqClick.t); eqClick.t = setTimeout(function () { if (TONE_ST && TONE_ST.id === 'eqi') TT.stop(); }, 1500);
      }
      return;
    }
    var m = b.dataset.eqm, M = window.TMeter;
    if (m === 'mic') {
      if (M.running()) { eqOff(); re(); return; }
      M.setCal(num(s.cal) || 105);
      M.start(eqTick).then(function () { if (curId === 'eq') re(); }).catch(function () { var c = $('#eqcapmsg'); if (c) c.innerHTML = MSG('err', T('eqm_denied')); });
      return;
    }
    if (m === 'pink') { var TT2 = window.TTone; if (!TT2) return; if (TONE_ST && TONE_ST.id === 'eqpink') TT2.stop(); else { TT2.setVol(num(S.c.tone.vol) || 0.25); TT2.noise(0, false, 'eqpink'); } setTimeout(re, 30); return; }
    if (m === 'wav') { var a = document.createElement('a'); a.href = URL.createObjectURL(M.pinkWav(60)); a.download = 'ohmtone_pink_noise_60s.wav'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); return; }
    if (m === 'clear') { s.meas = null; s.mdate = ''; s.msaved = ''; re(); return; }
    if (m === 'save' && s.meas) {
      var nm = ($('[data-mname]') || {}).value || T('eqc_quick')[0], id = 'm' + Date.now().toString(36);
      s.saved = (s.saved || []).concat([{ id: id, name: String(nm).trim().slice(0, 30) || T('eqc_quick')[0], date: s.mdate, lv: s.meas.slice() }]);
      if (s.saved.length > 6) s.saved = s.saved.slice(-6);
      s.msaved = id; re(); return;
    }
    if (m === 'cap' && M.running()) {
      b.disabled = true; var c = $('#eqcapmsg'), left = 8;
      if (c) c.innerHTML = MSG('info', T('eqm_capping', { s: left }));
      var iv = setInterval(function () { left--; var cc = $('#eqcapmsg'); if (cc && left > 0) cc.innerHTML = MSG('info', T('eqm_capping', { s: left })); if (left <= 0) clearInterval(iv); }, 1000);
      M.capture(8, function (lv) {
        clearInterval(iv);
        if (!lv) { var cc = $('#eqcapmsg'); if (cc) cc.innerHTML = MSG('err', T('eqm_fail')); return; }
        // ha alig van jel (nem szól a zaj), nem mentjük
        var mx = Math.max.apply(null, lv);
        if (mx < -95) { var c2 = $('#eqcapmsg'); if (c2) c2.innerHTML = MSG('err', T('eqm_quiet')); b.disabled = false; return; }
        s.meas = lv.map(function (x) { return Math.round(x * 10) / 10; }); s.msaved = ''; s.mdate = new Date().toLocaleString(T('_loc'), { dateStyle: 'short', timeStyle: 'short' });
        if (curId === 'eq') re(); else save();
      });
    }
  }

  /* ===== BEKÖTÉSI RAJZTÁR (részletrajzok) ===== */
  var DTOP = ['coil', 'bridge', 'xo', 'hl', 'power'];
  var DWATCH = { coil: [['warn', 1], ['tip', 2], ['tip', 3]], bridge: [['warn', 1], ['tip', 2], ['tip', 3]], xo: [['tip', 1], ['trick', 2], ['warn', 3]],
    hl: [['warn', 1], ['tip', 2], ['trick', 3]], power_big3: [['tip', 1], ['warn', 2]], power_cap: [['warn', 1], ['tip', 2]], power_batt2: [['warn', 1], ['tip', 2], ['tip', 3]] };
  CALCS.diag = {
    ic: 'plug', hidden: true,
    form: function (s) {
      if (!window.TDiag) return info(T('loading'));
      var tp = DTOP.indexOf(s.topic) > -1 ? s.topic : 'coil';
      var h = '<p class="intro">' + T('dg_intro') + '</p><div class="card"><div class="chips dtabs" data-seg="topic">' + DTOP.map(function (k) { return '<button class="chip' + (tp === k ? ' on' : '') + '" data-v="' + k + '">' + T('dg_t_' + k) + '</button>'; }).join('') + '</div></div>';
      h += '<div class="card"><h3>' + T('dg_t_' + tp) + '</h3><p class="intro" style="margin:0 0 10px">' + T('dg_d_' + tp) + '</p><div class="fields">';
      if (tp === 'coil') h += '<div class="fld wide"><label>' + T('f_nspk') + '</label>' + CHIPS('n', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_coil') + '</label>' + SEG('coils', [['1', T('svc')], ['2', T('dvc')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_ohm') + '</label>' + CHIPS('ohm', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω'], ['8', '8 Ω']]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_min') + '</label>' + CHIPS('min', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω']]) + '</div>';
      if (tp === 'bridge') h += '<div class="fld wide"><label>' + T('dg_amp_kind') + '</label>' + SEG('ch', [['2', T('dg_ch2')], ['4', T('dg_ch4')]]) + '</div>';
      if (tp === 'hl') h += '<div class="fld wide"><label>' + T('dg_hl_to') + '</label>' + SEG('to', [['loc', T('dg_loc')], ['amp', T('dg_amp_hl_o')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('dg_hl_ch') + '</label>' + SEG('hch', [['2', T('dg_front_only')], ['4', T('dg_front_rear')]]) + '</div>';
      if (tp === 'power') h += '<div class="fld wide"><label>' + T('dg_pw_kind') + '</label>' + SEG('kind', [['big3', 'Big 3'], ['cap', T('dg_cap')], ['batt2', T('dg_batt2')]]) + '</div>';
      return h + '</div></div><div id="out"></div>';
    },
    out: function (s) {
      if (!window.TDiag) return;
      var tp = DTOP.indexOf(s.topic) > -1 ? s.topic : 'coil', D = window.TDiag, h = '';
      if (tp === 'coil') h = impBlock(s);
      else h = '<div class="card"><div class="dbox">' + (tp === 'bridge' ? D.bridge({ ch: num(s.ch) }, T) : tp === 'xo' ? D.xo({}, T) : tp === 'hl' ? D.hl({ to: s.to, ch: num(s.hch) }, T) : D.power({ kind: s.kind }, T)) + '</div>' +
        '<div id="dtip">' + MSG('info', T('wr_tap')) + '</div>' + (tp === 'power' ? '<div class="hint">' + T('dg_pw_' + s.kind) + '</div>' : '') + (tp === 'hl' ? '<div class="hint">' + T('dg_iso_note') + '</div>' : '') + '</div>';
      var wk = tp === 'power' ? 'power_' + s.kind : tp;
      h += '<div class="card"><h3>' + T('dg_watch') + '</h3>' + (DWATCH[wk] || []).map(function (w) { return '<div class="gtip ' + w[0] + '"><span class="gk">' + ic(KIND_IC[w[0]]) + T('k_' + w[0]) + '</span><div>' + T('dg_w_' + wk + '_' + w[1]) + '</div></div>'; }).join('') + '</div>';
      $('#out').innerHTML = h;
    }
  };
  // részletrajz megnyitása a projekt adataival
  function diagFromProj(kind, p, car) {
    var d = S.c.diag, n = projNum(p), r = projEval(p, car);
    d.topic = kind;
    if (kind === 'coil') {
      d.n = String(Math.min(4, n.sub.n)); d.coils = String(n.sub.coils); d.ohm = String(n.sub.ohm); d.sel = -1;
      var c = r.checks.filter(function (x) { return x.k === 'pc_sub_wiring'; })[0];
      d.min = c && c.a.z >= 1 ? String(c.a.z >= 4 ? 4 : c.a.z >= 2 ? 2 : 1) : '2';
    }
    if (kind === 'hl') { d.to = 'loc'; d.hch = (n.rr.on && n.rr.src === 'amp') ? '4' : '2'; }
    if (kind === 'bridge') d.ch = n.amp1.ch >= 4 ? '4' : '2';
    if (kind === 'power') d.kind = r.I > 120 ? 'batt2' : 'big3';
    save(); openCalc('diag');
  }
  function diagLinks(p, car) {
    var n = projNum(p), r = projEval(p, car), m = wiringModel(p), out = [];
    if (n.sub.on) out.push('coil');
    if (n.fr.type === 'comp' || (n.rr.on && n.rr.type === 'comp')) out.push('xo');
    if (m.loc || (m.dsp && !n.hu.rca)) out.push('hl');
    if (m.amp1 && n.amp1.ch >= 4 && !(n.rr.on && n.rr.src === 'amp') && !(n.dsp.on && n.dsp.active)) out.push('bridge');
    if (r.I > 60) out.push('power');
    return out;
  }
  // gyors változtatás a rajz alatt: a projekt mezőit írja, a rajz azonnal frissül
  function quickHTML(p) {
    var n = projNum(p), rr = !n.rr.on ? 'off' : n.rr.src, chip = function (k, v, on, l) { return '<button class="chip' + (on ? ' on' : '') + '" data-pq="' + k + ':' + v + '">' + l + '</button>'; };
    return '<h4 class="mt">' + T('qk_h') + '</h4><div class="qk">' +
      '<div><small>' + T('qk_hu') + '</small><div class="chips">' + chip('hu', '0', !n.hu.rca, T('qk_hu_f')) + chip('hu', 'rca', !!n.hu.rca, T('qk_hu_rca')) + '</div></div>' +
      '<div><small>' + T('qk_rr') + '</small><div class="chips">' + chip('rr', 'off', rr === 'off', T('pj_none')) + chip('rr', 'hu', rr === 'hu', T('qk_from_hu')) + chip('rr', 'amp', rr === 'amp', T('qk_from_amp')) + '</div></div>' +
      '<div><small>' + T('qk_sub') + '</small><div class="chips">' + chip('sub', '0', !n.sub.on, T('pj_none')) + chip('sub', '1', n.sub.on, T('pj_yes')) + '</div></div>' +
      '<div><small>DSP</small><div class="chips">' + chip('dsp', '0', !n.dsp.on, T('pj_none')) + chip('dsp', '1', n.dsp.on, T('pj_yes')) + '</div></div></div>';
  }
  function quickSet(p, kv) {
    var k = kv.split(':')[0], v = kv.split(':')[1];
    if (k === 'hu') p.hu.rca = v === '0' ? '0' : (p.hu.rca && p.hu.rca !== '0' ? p.hu.rca : '2');
    if (k === 'rr') { if (v === 'off') p.rr.on = '0'; else { p.rr.on = '1'; p.rr.src = v; } }
    if (k === 'sub') { p.sub.on = v; p.amp2.on = v; }
    if (k === 'dsp') p.dsp.on = v;
  }

  /* ===== IMPEDANCIA ===== */
  function impDesc(o, n) {
    if (n === 1) return o.coil ? T(o.coil === 'ser' ? 'two_ser' : 'two_par') : T('single_coil');
    if (o.groups === 1) return T('all_ser');
    if (o.inGroup === 1) return T('all_par');
    return T('grp', { g: o.groups, k: o.inGroup });
  }
  CALCS.imp = {
    ic: 'ohm',
    form: function () {
      return '<p class="intro">' + T('imp_intro') + '</p>' +
        '<div class="card"><div class="fields">' +
        '<div class="fld wide"><label>' + T('f_nspk') + '</label>' + CHIPS('n', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['6', '6'], ['8', '8']]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_coil') + '</label>' + SEG('coils', [['1', T('svc')], ['2', T('dvc')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_ohm') + '</label>' + CHIPS('ohm', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω'], ['8', '8 Ω']]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_min') + '</label>' + CHIPS('min', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω']]) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) { $('#out').innerHTML = impBlock(s); }
  };
  // tekercs-/hangszóró-bekötési lista és rajz (az impedancia-kalkulátor és a rajztár közös része)
  function impBlock(s) {
    var n = num(s.n), r = C.impedance({ n: n, coils: num(s.coils), ohm: num(s.ohm) }), min = num(s.min);
    if (r.err) return MSG('err', T(r.err));
    var list = r.list, sel = s.sel;
    if (!(sel >= 0 && sel < list.length)) { sel = -1; list.forEach(function (o, i) { if (sel < 0 && o.z >= min) sel = i; }); if (sel < 0) sel = list.length - 1; }
    var h = '<div class="card"><h3>' + T('imp_list') + '</h3><table class="t"><tr><th>' + T('th_conn') + '</th><th class="n">' + T('th_load') + '</th></tr>' +
      list.map(function (o, i) {
        var ok = o.z >= min;
        return '<tr class="clk' + (i === sel ? ' sel' : '') + (ok ? '' : ' dim') + '" data-sel="' + i + '"><td>' + impDesc(o, n) + (o.coil && n > 1 ? '<br><small style="color:var(--mu)">' + T(o.coil === 'ser' ? 'in_ser' : 'in_par') + '</small>' : '') + '</td><td class="n"><b>' + fmt(o.z, 2) + ' Ω</b>' + (ok ? '<span class="tag">' + T('ok') + '</span>' : '<span class="tag no">' + T('low') + '</span>') + '</td></tr>';
      }).join('') + '</table><div class="hint">' + T('imp_tap') + '</div></div>';
    var o = list[sel];
    h += '<div class="card"><h3>' + T('imp_wire_h', { z: fmt(o.z, 2) + ' Ω' }) + '</h3>' + (window.TDiag && n <= 4 ? '<div class="dbox">' + window.TDiag.coil({ n: n, coils: num(s.coils), how: o.coil, groups: o.groups, inGroup: o.inGroup }, T) + '</div><div id="dtip">' + MSG('info', T('wr_tap')) + '</div><div class="hint">' + T('dg_coil_hint') + '</div>' : impDiag(o, n, num(s.coils), num(s.ohm))) + '</div>';
    return h;
  }
  function impDiag(o, n, coils, ohm) {
    var g = o.groups, k = o.inGroup, bw = 104, bh = 44, gap = 22, W = Math.max(320, 90 + k * (bw + gap)), rowH = bh + 26, H = 30 + g * rowH;
    var xL = 30, xR = W - 20, svg = '<svg class="diag" viewBox="0 0 ' + W + ' ' + H + '">';
    svg += '<line class="wire" x1="' + xL + '" y1="18" x2="' + xL + '" y2="' + (18 + (g - 1) * rowH + bh / 2 + 12) + '" style="stroke:var(--er)"/><text x="' + (xL - 4) + '" y="12" style="fill:var(--er);font-weight:700">+</text>';
    svg += '<line class="wire" x1="' + xR + '" y1="18" x2="' + xR + '" y2="' + (18 + (g - 1) * rowH + bh / 2 + 12) + '"/><text x="' + (xR - 4) + '" y="12" style="font-weight:700">−</text>';
    var cz = coils === 2 ? (o.coil === 'ser' ? 2 * ohm : ohm / 2) : ohm;
    for (var gi = 0; gi < g; gi++) {
      var y = 30 + gi * rowH, yc = y + bh / 2, x = xL + 22;
      svg += '<line class="wire" x1="' + xL + '" y1="' + yc + '" x2="' + x + '" y2="' + yc + '" style="stroke:var(--er)"/>';
      for (var ki = 0; ki < k; ki++) {
        svg += '<rect class="spk" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="10"/><text x="' + (x + bw / 2) + '" y="' + (yc - 3) + '" text-anchor="middle" style="font-weight:600">' + esc(T('spk_n', { n: gi * k + ki + 1 })) + '</text><text x="' + (x + bw / 2) + '" y="' + (yc + 13) + '" text-anchor="middle" style="fill:var(--mu)">' + fmt(cz, 2) + ' Ω</text>';
        svg += '<circle class="pos" cx="' + (x + 3) + '" cy="' + yc + '" r="3"/><circle class="neg" cx="' + (x + bw - 3) + '" cy="' + yc + '" r="3"/>';
        var nx = x + bw + gap, end = ki === k - 1 ? xR : nx;
        svg += '<line class="wire" x1="' + (x + bw) + '" y1="' + yc + '" x2="' + end + '" y2="' + yc + '"/>';
        x = nx;
      }
    }
    svg += '</svg>';
    var steps = [];
    if (coils === 2) steps.push(o.coil === 'ser' ? T('st_coil_ser', { z: fmt(2 * ohm, 2) + ' Ω' }) : T('st_coil_par', { z: fmt(ohm / 2, 2) + ' Ω' }));
    if (n > 1) {
      if (k > 1) steps.push(T(g > 1 ? 'st_ser_grp' : 'st_ser'));
      if (g > 1) steps.push(T(k > 1 ? 'st_par_grp' : 'st_par'));
    }
    steps.push(T('st_measure'));
    return svg + '<ol class="steps mt">' + steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
  }

  /* ===== ERŐSÍTŐ ===== */
  CALCS.amp = {
    ic: 'amp', example: { ampRms: 1000, spkRms: 500, n: 2 },
    form: function () {
      return '<p class="intro">' + T('amp_intro') + '</p>' +
        '<div class="card">' + CARDH(T('data_h'), true) + '<div class="fields">' +
        F('ampRms', T('f_amprms'), 'W', { wide: true }) + F('spkRms', T('f_spkrms'), T('u_wpc')) +
        '<div class="fld"><label>' + T('f_nspk') + '</label>' + CHIPS('n', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']], true) + '</div></div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.ampMatch({ ampRms: num(s.ampRms), spkRms: num(s.spkRms), n: num(s.n) });
      if (r.err) { $('#out').innerHTML = info(T('amp_enter')); return; }
      var pct = Math.min(r.ratio / 2.5, 1) * 100;
      $('#out').innerHTML = '<div class="card"><h3>' + T('res_h') + '</h3><div class="res">' + KV(T('r_ratio'), fmt(r.ratio * 100, 0), '%', true) + KV(T('r_tot'), fmt(r.tot, 0), 'W') + KV(T('r_per'), fmt(r.per, 0), 'W') + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i><u style="left:30%"></u><u style="left:60%"></u></div><div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--mu);margin-top:4px"><span>0%</span><span style="margin-left:22%">75%</span><span>150%</span><span>250%</span></div>' +
        MSG(r.lvl === 'warn' ? 'warn' : 'ok', T(r.txt)) + '<div class="hint">' + T('amp_hint') + '</div></div>';
    }
  };

  /* ===== TÁPKÁBEL ===== */
  CALCS.wire = {
    ic: 'cable', example: { watt: 1500, len: 5, gnd: 0.5 },
    form: function () {
      return '<p class="intro">' + T('wire_intro') + '</p>' +
        '<div class="card">' + CARDH(T('data_h'), true) + '<div class="fields">' +
        F('watt', T('f_watt'), 'W', { wide: true }) +
        '<div class="fld wide"><label>' + T('f_cls') + '</label>' + SEG('cls', [['d', T('cls_d')], ['ab', T('cls_ab')]]) + '</div>' +
        F('len', T('f_len'), 'm') + F('gnd', T('f_gnd'), 'm') +
        '<div class="fld wide"><label>' + T('f_mat') + '</label>' + SEG('mat', [['cu', T('mat_cu')], ['cca', T('mat_cca')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_volt') + '</label>' + SEG('volt', [['13.8', T('v_run')], ['12.6', T('v_off')]]) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.powerWire({ watt: num(s.watt), eff: s.cls === 'ab' ? 0.6 : 0.8, volt: num(s.volt), len: num(s.len), gnd: num(s.gnd), mat: s.mat, drop: 0.5 });
      if (r.err) { $('#out').innerHTML = info(T('wire_enter')); return; }
      var h = '<div class="card"><h3>' + T('res_h') + '</h3><div class="res">';
      if (r.cable) h += KV(T('r_cable'), fmt(r.cable.mm, 0) + ' mm²', r.cable.awg, true);
      h += KV(T('r_I'), fmt(r.I, 0), 'A') + KV(T('r_amin'), fmt(r.aMin, 1), 'mm²');
      if (r.cable) h += KV(T('r_fuse'), r.fuse ? fmt(r.fuse, 0) : '–', 'A') + KV(T('r_drop'), fmt(r.dropReal, 2), 'V');
      h += '</div>';
      if (!r.cable) h += MSG('err', T('e_nocable'));
      if (r.upsized) h += MSG('info', T('i_upsized'));
      if (s.mat === 'cca') h += MSG('warn', T('w_cca'));
      if (r.big3) h += MSG('warn', T('w_big3'));
      h += '<ol class="steps mt">' + T('wire_steps').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>';
      $('#out').innerHTML = h;
    }
  };

  /* ===== KERESZTVÁLTÓ ===== */
  CALCS.xo = {
    ic: 'xover',
    form: function () {
      return '<p class="intro">' + T('xo_intro') + '</p>' +
        '<div class="card"><div class="fields">' + F('f', T('f_f'), 'Hz') + F('r', T('f_r'), 'Ω') +
        '<div class="fld wide"><label>' + T('f_type') + '</label>' + SEG('type', [['1', T('xo1')], ['bw2', T('xo_bw')], ['lr2', T('xo_lr')]]) + '</div>' +
        '<div class="fld wide"><label>' + T('f_common') + '</label>' + CHIPS('f', [['80', '80 Hz'], ['2500', fmt(2.5, 1) + ' kHz'], ['3500', fmt(3.5, 1) + ' kHz'], ['5000', '5 kHz']], true) + '</div>' +
        '</div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.crossover({ f: num(s.f), r: num(s.r), type: s.type });
      if (r.err) { $('#out').innerHTML = info(T('xo_enter')); return; }
      var h = '<div class="card"><h3>' + T('r_parts') + '</h3><div class="res">' + KV(T('r_C'), fmt(r.C, 2), 'µF', true) + KV(T('r_Ce12'), fmt(r.Ce12, 1), 'µF') + KV(T('r_L'), fmt(r.L, 3), 'mH') + '</div>';
      h += '<table class="t mt"><tr><th>' + T('th_branch') + '</th><th>' + T('th_how') + '</th></tr>';
      var o = r.order === 1 ? '1' : '2';
      h += '<tr><td>' + T('br_hi') + '</td><td>' + T('xo' + o + '_hi') + '</td></tr><tr><td>' + T('br_lo') + '</td><td>' + T('xo' + o + '_lo') + '</td></tr></table>';
      if (r.polarity) h += MSG('info', T(r.polarity));
      h += '<div class="hint">' + T('xo_hint') + '</div></div>';
      $('#out').innerHTML = h;
    }
  };

  /* ===== DSP-késleltetés: felülnézeti rajz + hallgatási teszt ===== */
  // hangszórók helye a felülnézeti rajzon (balkormányos autó, a vezető feje a bal első ülésen)
  var TA_POS = [[48, 172], [60, 118], [252, 172], [240, 118], [48, 300], [252, 300], [150, 392]];
  var TA_HEAD = [112, 205];
  function taSVG(names, r) {
    var h = '<svg class="tasvg" viewBox="0 0 300 430">' +
      '<rect class="tacar" x="30" y="40" width="240" height="380" rx="70"/><path class="taglass" d="M62 128 Q150 92 238 128 L230 150 Q150 122 70 150Z"/>' +
      '<rect class="taseat" x="82" y="180" width="60" height="64" rx="12"/><rect class="taseat" x="158" y="180" width="60" height="64" rx="12"/><rect class="taseat" x="70" y="282" width="160" height="60" rx="14"/>' +
      '<text class="tafront" x="150" y="30">▲ ' + T('ta_front') + '</text>';
    (r && !r.err ? r.list : []).forEach(function (x) {
      var i = names.indexOf(x.name), p = TA_POS[i]; if (!p) return;
      var mx = (p[0] + TA_HEAD[0]) / 2, my = (p[1] + TA_HEAD[1]) / 2;
      h += '<line class="taln' + (x.ms ? '' : ' far') + '" x1="' + TA_HEAD[0] + '" y1="' + TA_HEAD[1] + '" x2="' + p[0] + '" y2="' + p[1] + '"/>' +
        '<text class="tacm" x="' + mx + '" y="' + (my - 3) + '">' + fmt(x.cm, 0) + ' cm</text>' +
        '<circle class="taspk" cx="' + p[0] + '" cy="' + p[1] + '" r="9"/><text class="tams" x="' + p[0] + '" y="' + (p[1] + (i === 6 ? 24 : i % 2 && i < 4 ? -14 : 24)) + '">' + (x.ms ? fmt(x.ms, 2) + ' ms' : '0 ms') + '</text>';
    });
    return h + '<circle class="tahead" cx="' + TA_HEAD[0] + '" cy="' + TA_HEAD[1] + '" r="12"/><text class="tahl" x="' + TA_HEAD[0] + '" y="' + (TA_HEAD[1] + 4) + '">' + T('ta_you') + '</text></svg>';
  }
  function taEval(s) {
    var names = T('dsp_rows');
    return C.timeAlign({ list: s.d.map(function (v, i) { return { name: names[i], cm: num(v) }; }), fsr: num(s.fsr) });
  }
  function taTest() {
    var on = TONE_ST && TONE_ST.id === 'tamono';
    return '<div class="card"><h3>' + T('ta_test_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('ta_test_txt') + '</p>' +
      '<div class="tgrid one"><button class="tbtn' + (on ? ' on' : '') + '" data-tam="1"><b>' + T('ta_mono') + '</b><small>' + T('ta_mono_sub') + '</small></button></div>' +
      '<ol class="eqsteps mt">' + T('ta_tune').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
      '<div class="row mt"><button class="btn sm" data-open="tone">' + T('ta_pol') + ' →</button><button class="btn sm" data-open="sheet">' + T('sheet_name') + ' →</button></div></div>';
  }

  /* ===== BEÁLLÍTÁSI LAP: minden beállítás egy helyen ===== */
  function eqCalc(s) {
    var E = window.TEQ; if (!E) return null;
    var own = eqOwn(s), fr = eqFreqs(s), tv = eqTaste(s), fx = eqFx(s);
    var fn = s.meas && s.meas.length === E.THIRD.length ? E.fromMeasure(s.meas, tv, fx).fn : E.target(tv, fx);
    var b = E.toBands(fn, fr, 3, own ? num(s.step) || 1 : 0.5), per = own ? Math.max(1, Math.round(num(s.per)) || 9) : fr.length;
    var match = EQP.filter(function (k) { return E.TASTE.every(function (q) { return E.PRESETS[k][q] === tv[q]; }); })[0];
    var lbl = (match ? T('eqp_' + match) : T('sh_own')) + (Object.keys(fx).length ? ' + ' + T('sh_fx', { n: Object.keys(fx).length }) : '') + (s.meas ? ' + ' + T('sh_meas') : '');
    return { b: b, per: per, pages: Math.ceil(fr.length / per), lbl: lbl, three: !own && s.bands === '3' };
  }
  function eqName(q, i, f) { return q.three ? [T('eq_b_bass'), T('eq_b_mid'), T('eq_b_treb')][i] : fLbl(f) + ' Hz'; }
  function sheetHTML() {
    var h = '', q = eqCalc(S.c.eq), ta = taEval(S.c.dsp), p = curProj();
    // hangszín
    h += '<div class="card"><h3>' + T('sh_eq') + '</h3><p class="hint" style="margin-top:0">' + esc(q ? q.lbl : '') + ' · ' + T('sh_loud') + '</p>';
    if (q) for (var pg = 0; pg < q.pages; pg++) {
      if (q.pages > 1) h += '<div class="eqpg">' + T('eq_page', { n: pg + 1, m: q.pages }) + '</div>';
      h += '<div class="shgrid">' + q.b.f.slice(pg * q.per, (pg + 1) * q.per).map(function (f, j) { var i = pg * q.per + j, d = q.b.db[i]; return '<div class="' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') + '"><small>' + eqName(q, i, f) + '</small><b>' + (d > 0 ? '+' : '') + fmt(d, 1) + '</b></div>'; }).join('') + '</div>';
    }
    h += '<div class="row mt noprint"><button class="btn sm" data-open="eq">' + T('eq_name') + ' →</button></div></div>';
    // időkorrekció
    h += '<div class="card"><h3>' + T('sh_ta') + '</h3>';
    if (ta.err) h += MSG('info', T('sh_ta_none'));
    else h += '<table class="t"><tr><th>' + T('th_spk') + '</th><th class="n">ms</th><th class="n">cm</th></tr>' + ta.list.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td class="n"><b>' + fmt(x.ms, 2) + '</b></td><td class="n">' + fmt(x.dcm, 0) + '</td></tr>'; }).join('') + '</table><div class="hint">' + T('sh_ta_note') + '</div>';
    h += '<div class="row mt noprint"><button class="btn sm" data-open="dsp">' + T('dsp_name') + ' →</button></div></div>';
    // projekt
    h += '<div class="card"><h3>' + T('sh_proj') + '</h3>';
    if (!p) h += MSG('info', T('sh_proj_none'));
    else {
      var car = projCar(p), r = projEval(p, car);
      if (r.blocked) h += MSG('err', T('sn_blocked'));
      h += '<p class="hint" style="margin-top:0">' + esc(p.name || T('pj_untitled')) + (car ? ' · ' + esc(carName(car)) : '') + '</p>';
      if (r.set.length) h += '<table class="t">' + r.set.map(function (x) { return '<tr><td>' + T(x.k) + '</td><td class="n"><b>' + (typeof x.v === 'number' ? fmt(x.v, x.u === 'V AC' ? 1 : 0) : String(x.v).replace(',', dec())) + '</b> ' + x.u + '</td></tr>'; }).join('') + '</table>';
      if (r.dsp) h += '<h4>' + T('ps_dsp') + '</h4><table class="t">' + r.dsp.map(function (c) { return '<tr><td><b>' + c.n + '</b></td><td>' + dspRole(c) + '</td><td class="n">' + dspFilt(c) + '</td></tr>'; }).join('') + '</table>';
      if (!r.set.length && !r.dsp && !r.blocked) h += MSG('info', T('sh_proj_empty'));
    }
    h += '<div class="row mt noprint"><button class="btn sm" data-open="proj">' + T('pj_name_h') + ' →</button></div></div>';
    return h;
  }
  function sheetText() {
    var L = ['OhmTone – ' + T('sheet_name') + ' · ' + new Date().toLocaleDateString(T('_loc')), ''], q = eqCalc(S.c.eq), ta = taEval(S.c.dsp), p = curProj();
    if (q) {
      L.push(T('sh_eq') + ' (' + q.lbl + ')');
      for (var pg = 0; pg < q.pages; pg++) L.push((q.pages > 1 ? T('eq_page', { n: pg + 1, m: q.pages }) + ': ' : '') + q.b.f.slice(pg * q.per, (pg + 1) * q.per).map(function (f, j) { var i = pg * q.per + j, d = q.b.db[i]; return eqName(q, i, f) + ' ' + (d > 0 ? '+' : '') + fmt(d, 1); }).join(', '));
      L.push('');
    }
    if (!ta.err) { L.push(T('sh_ta')); ta.list.forEach(function (x) { L.push('- ' + x.name + ': ' + fmt(x.ms, 2) + ' ms / ' + fmt(x.dcm, 0) + ' cm'); }); L.push(''); }
    if (p) {
      var r = projEval(p, projCar(p));
      L.push(T('sh_proj') + ': ' + (p.name || T('pj_untitled')));
      r.set.forEach(function (x) { L.push('- ' + T(x.k) + ': ' + (typeof x.v === 'number' ? fmt(x.v, x.u === 'V AC' ? 1 : 0) : x.v) + ' ' + x.u); });
      (r.dsp || []).forEach(function (c) { L.push('- ' + c.n + ' ' + dspRole(c).replace(/<[^>]+>/g, '') + ': ' + dspFilt(c).replace(/<[^>]+>/g, '')); });
    }
    return L.join('\n');
  }
  CALCS.sheet = {
    ic: 'sheet', hidden: true,
    form: function () {
      return '<p class="intro">' + T('sh_intro') + '</p><div id="shbody">' + sheetHTML() + '</div>' +
        '<div class="card noprint"><div class="row"><button class="btn ac" data-act="shprint">' + T('sh_print') + '</button><button class="btn" data-act="shcopy">' + T('ps_copy') + '</button></div><div id="shmsg"></div></div>';
    },
    out: function () {}
  };
  function printSheet() {
    var el = $('#printArea');
    if (!el) { el = document.createElement('div'); el.id = 'printArea'; document.body.appendChild(el); }
    el.innerHTML = '<h1>OhmTone – ' + T('sheet_name') + '</h1><p>' + new Date().toLocaleDateString(T('_loc')) + '</p>' + sheetHTML() + '<p class="pfoot">hoohanyo.github.io/OhmTone</p>';
    try { window.print(); } catch (e) { /* a böngésző nem enged nyomtatást */ }
  }

  /* ===== DSP ===== */
  CALCS.dsp = {
    ic: 'clock',
    form: function (s) {
      var names = T('dsp_rows');
      return '<p class="intro">' + T('dsp_intro') + '</p>' +
        '<div class="card">' + CARDH(T('dist_h'), true) + '<div class="fields">' +
        names.map(function (nm, i) { return '<div class="fld"><label>' + esc(nm) + '</label><div class="inp"><input data-row="' + i + '" inputmode="decimal" autocomplete="off" value="' + esc(showVal(s.d[i])) + '"><span class="u">cm</span></div></div>'; }).join('') +
        '<div class="fld wide"><label>' + T('f_fsr') + '</label>' + CHIPS('fsr', [['44100', fmt(44.1, 1) + ' kHz'], ['48000', '48 kHz'], ['96000', '96 kHz']]) + '</div></div></div><div id="out"></div>' + taTest();
    },
    exampleFn: function (s) { s.d = ['112', '98', '138', '125', '', '', '170']; },
    out: function (s) {
      var names = T('dsp_rows'), r = taEval(s);
      if (r.err) { $('#out').innerHTML = info(T(r.err)) + '<div class="card">' + taSVG(names, null) + '</div>'; return; }
      $('#out').innerHTML = '<div class="card"><h3>' + T('dsp_h') + '</h3>' + taSVG(names, r) + '<table class="t"><tr><th>' + T('th_spk') + '</th><th class="n">' + T('th_dist') + '</th><th class="n">' + T('th_delay') + '</th><th class="n">' + T('ta_th_cm') + '</th><th class="n">' + T('th_smp') + '</th></tr>' +
        r.list.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td class="n">' + fmt(x.cm, 0) + '</td><td class="n"><b>' + fmt(x.ms, 2) + ' ms</b></td><td class="n">' + fmt(x.dcm, 0) + '</td><td class="n">' + x.smp + '</td></tr>'; }).join('') +
        '</table><div class="hint">' + T('dsp_hint') + ' ' + T('ta_units') + '</div></div>';
    }
  };

  /* ===== GAIN ===== */
  CALCS.gain = {
    ic: 'gauge', example: { watt: 500, ohm: 2 },
    form: function () {
      return '<p class="intro">' + T('gain_intro') + '</p>' +
        '<div class="card">' + CARDH(T('data_h'), true) + '<div class="fields">' + F('watt', T('f_gw'), 'W', { wide: true }) +
        '<div class="fld wide"><label>' + T('f_load') + '</label>' + CHIPS('ohm', [['1', '1 Ω'], ['2', '2 Ω'], ['4', '4 Ω'], ['8', '8 Ω']], true) + '</div></div></div><div id="out"></div>';
    },
    out: function (s) {
      var r = C.gain({ watt: num(s.watt), ohm: num(s.ohm) });
      if (r.err) { $('#out').innerHTML = info(T('gain_enter')); return; }
      // ha a csúcsteljesítményt írták be RMS helyett, a gain túl magasra kerülne
      var gw = num(s.watt) > 3000 ? MSG('warn', T('sn_gain_hi', { v: fmt(num(s.watt), 0) })) : '';
      $('#out').innerHTML = gw + '<div class="card"><h3>' + T('gain_h') + '</h3><div class="res">' + KV(T('r_full'), fmt(r.v, 1), 'V AC', true) + KV(T('r_80'), fmt(r.v80, 1), 'V AC') + '</div>' +
        '<ol class="steps mt">' + T('gain_steps').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>';
    }
  };


  /* ---------- AUTÓIM: saját autók + közösségi adatbázis ---------- */
  var CFG = window.TUNIFY_CONFIG || {};
  var MAKES = ['Alfa Romeo', 'Audi', 'BMW', 'Citroën', 'Dacia', 'Fiat', 'Ford', 'Honda', 'Hyundai', 'Jeep', 'Kia', 'Lada', 'Mazda', 'Mercedes-Benz', 'Mini', 'Mitsubishi', 'Nissan', 'Opel', 'Peugeot', 'Renault', 'Seat', 'Škoda', 'Smart', 'Subaru', 'Suzuki', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo'];
  var MODELS = {
    'Alfa Romeo': ['145', '146', '147', '156', '159', '166', 'Brera', 'Giulia', 'Giulietta', 'GT', 'MiTo', 'Stelvio', 'Tonale'],
    'Audi': ['80', '100', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q2', 'Q3', 'Q5', 'Q7', 'Q8', 'TT', 'e-tron'],
    'BMW': ['1 Series', '2 Series', '3 Series', '4 Series', '5 Series', '6 Series', '7 Series', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'Z3', 'Z4', 'i3'],
    'Citroën': ['Berlingo', 'C1', 'C2', 'C3', 'C3 Aircross', 'C4', 'C4 Picasso', 'C5', 'C5 Aircross', 'Jumpy', 'Saxo', 'Xsara', 'Xsara Picasso'],
    'Dacia': ['Dokker', 'Duster', 'Jogger', 'Lodgy', 'Logan', 'Sandero', 'Spring'],
    'Fiat': ['500', '500X', 'Bravo', 'Doblo', 'Ducato', 'Grande Punto', 'Multipla', 'Panda', 'Punto', 'Seicento', 'Stilo', 'Tipo'],
    'Ford': ['B-Max', 'C-Max', 'EcoSport', 'Fiesta', 'Focus', 'Fusion', 'Galaxy', 'Ka', 'Kuga', 'Mondeo Mk1', 'Mondeo Mk2', 'Mondeo Mk3', 'Mondeo Mk4', 'Mondeo Mk5', 'Puma', 'S-Max', 'Tourneo', 'Transit'],
    'Honda': ['Accord', 'City', 'Civic', 'CR-V', 'HR-V', 'Jazz'],
    'Hyundai': ['Accent', 'Getz', 'i10', 'i20', 'i30', 'i40', 'ix20', 'ix35', 'Kona', 'Santa Fe', 'Tucson'],
    'Jeep': ['Cherokee', 'Compass', 'Grand Cherokee', 'Renegade', 'Wrangler'],
    'Kia': ['Ceed', 'Niro', 'Picanto', 'Rio', 'Sorento', 'Soul', 'Sportage', 'Stonic', 'Venga', 'XCeed'],
    'Lada': ['2107', 'Kalina', 'Niva', 'Samara', 'Vesta'],
    'Mazda': ['2', '3', '5', '6', '323', '626', 'CX-3', 'CX-30', 'CX-5', 'MX-5', 'Premacy'],
    'Mercedes-Benz': ['A-Class', 'B-Class', 'C-Class', 'E-Class', 'S-Class', 'CLA', 'CLK', 'GLA', 'GLC', 'ML', 'Sprinter', 'Vaneo', 'Vito'],
    'Mini': ['Clubman', 'Cooper', 'Countryman', 'One'],
    'Mitsubishi': ['ASX', 'Colt', 'Lancer', 'Outlander', 'Pajero', 'Space Star'],
    'Nissan': ['Almera', 'Juke', 'Leaf', 'Micra', 'Navara', 'Note', 'Primera', 'Qashqai', 'X-Trail'],
    'Opel': ['Adam', 'Agila', 'Astra F', 'Astra G', 'Astra H', 'Astra J', 'Astra K', 'Astra L', 'Combo', 'Corsa B', 'Corsa C', 'Corsa D', 'Corsa E', 'Corsa F', 'Crossland', 'Grandland', 'Insignia', 'Meriva', 'Mokka', 'Omega', 'Signum', 'Vectra B', 'Vectra C', 'Zafira'],
    'Peugeot': ['106', '107', '108', '206', '207', '208', '2008', '306', '307', '308', '3008', '406', '407', '508', '5008', 'Expert', 'Partner'],
    'Renault': ['Captur', 'Clio', 'Espace', 'Kangoo', 'Laguna', 'Megane', 'Modus', 'Scenic', 'Thalia', 'Trafic', 'Twingo', 'Zoe'],
    'Seat': ['Alhambra', 'Altea', 'Arona', 'Ateca', 'Cordoba', 'Ibiza', 'Leon', 'Toledo'],
    'Škoda': ['Citigo', 'Enyaq', 'Fabia I', 'Fabia II', 'Fabia III', 'Fabia IV', 'Felicia', 'Kamiq', 'Karoq', 'Kodiaq', 'Octavia I', 'Octavia II', 'Octavia III', 'Octavia IV', 'Rapid', 'Roomster', 'Scala', 'Superb I', 'Superb II', 'Superb III', 'Yeti'],
    'Smart': ['ForFour', 'ForTwo'],
    'Subaru': ['Forester', 'Impreza', 'Legacy', 'Outback', 'XV'],
    'Suzuki': ['Alto', 'Baleno', 'Ignis', 'Jimny', 'Liana', 'S-Cross', 'Splash', 'Swift', 'SX4', 'Vitara', 'Wagon R+'],
    'Tesla': ['Model 3', 'Model S', 'Model X', 'Model Y'],
    'Toyota': ['Auris', 'Avensis', 'Aygo', 'C-HR', 'Corolla', 'Land Cruiser', 'Prius', 'RAV4', 'Yaris'],
    'Volkswagen': ['Arteon', 'Bora', 'Caddy', 'Golf III', 'Golf IV', 'Golf V', 'Golf VI', 'Golf VII', 'Golf VIII', 'Jetta', 'Passat B5', 'Passat B6', 'Passat B7', 'Passat B8', 'Polo', 'Sharan', 'T-Roc', 'Tiguan', 'Touareg', 'Touran', 'Transporter', 'Up'],
    'Volvo': ['C30', 'S40', 'S60', 'S80', 'V40', 'V50', 'V60', 'V70', 'XC40', 'XC60', 'XC90']
  };
  // modellek a választott márkához: beépített lista + amit a közösség már felvett
  function modelList(make) {
    var m = String(make || '').trim().toLowerCase(), list = [];
    Object.keys(MODELS).forEach(function (k) { if (k.toLowerCase() === m) list = MODELS[k].slice(); });
    ((S.comm && S.comm.cars) || []).concat(S.cars || []).forEach(function (c) { if (String(c.make).toLowerCase() === m && list.indexOf(c.model) < 0) list.push(c.model); });
    return list.sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
  }
  function makeList() {
    var list = MAKES.slice();
    ((S.comm && S.comm.cars) || []).concat(S.cars || []).forEach(function (c) { if (c.make && !list.some(function (x) { return x.toLowerCase() === String(c.make).toLowerCase(); })) list.push(c.make); });
    return list.sort(function (a, b) { return a.localeCompare(b); });
  }
  // saját legördülő: gépelésre szűr, a nyílra koppintva a teljes listát mutatja
  function comboShow(kind, all) {
    var box = $('#sugg-' + kind), inp = $('[data-combo="' + kind + '"]'); if (!box || !inp) return;
    var q = all ? '' : inp.value.trim().toLowerCase(), src = kind === 'make' ? makeList() : modelList(G.edit && G.edit.make);
    var a = src.filter(function (x) { return x.toLowerCase().indexOf(q) === 0; }), b = src.filter(function (x) { var i = x.toLowerCase().indexOf(q); return i > 0; });
    var list = a.concat(b).slice(0, 80);
    if (!list.length || (list.length === 1 && list[0].toLowerCase() === q)) { box.hidden = true; return; }
    box.innerHTML = list.map(function (x) { return '<button type="button" data-pick="' + kind + '" data-v="' + esc(x) + '">' + esc(x) + '</button>'; }).join('');
    box.hidden = false;
  }
  // gyári méretek kitöltése a közösségi adatbázisból (a legtöbbször megerősített, illő bejegyzés), amíg a felhasználó maga nem írta át
  var SIZE_F = ['front', 'rear', 'fAlt', 'rAlt', 'fRing', 'rRing', 'fDepth', 'rDepth'];
  function autofill() {
    var e = G.edit; if (!e || e._manual) return false;
    var mk = String(e.make || '').trim().toLowerCase(), md = String(e.model || '').trim().toLowerCase(), y = parseInt(e.yFrom, 10);
    if (!mk || !md) return false;
    var hit = ((S.comm && S.comm.cars) || []).filter(function (c) {
      return String(c.make).toLowerCase() === mk && String(c.model).toLowerCase() === md && (!(y > 0) || (+c.yFrom <= y && y <= +(c.yTo || c.yFrom)));
    }).sort(function (a, b) { return (b.confirms + b.exps) - (a.confirms + a.exps); })[0];
    if (hit) {
      SIZE_F.forEach(function (k) { e[k] = hit[k] === undefined || hit[k] === null ? '' : String(hit[k]); });
      if (!e.front) e.front = '-'; if (!e.rear) e.rear = '-';
      if (!y && hit.yFrom) { e.yFrom = String(hit.yFrom); e.yTo = String(hit.yTo || hit.yFrom); }
      e._filled = { n: hit.confirms };
      return true;
    }
    // tartalék: a beépített, kutatott induló lista (ellenőrizetlen)
    var bl = window.TCARS ? window.TCARS.find(mk, md, y) : [];
    if (bl.length > 1 && y > 0) bl = [bl.slice().sort(function (a, b) { return b.y[0] - a.y[0]; })[0]];
    if (bl.length > 1) { e._filled = { multi: true, gens: bl.map(function (c) { return c.y[0] + '–' + c.y[1]; }).join(', ') }; return true; }
    if (bl.length === 1) {
      var b = bl[0];
      SIZE_F.forEach(function (k) { e[k] = ''; });
      e.front = b.f || '-'; e.rear = b.r || '-';
      if (b.fa) e.fAlt = b.fa; if (b.ra) e.rAlt = b.ra;
      if (!y) { e.yFrom = String(b.y[0]); e.yTo = String(b.y[1]); }
      e._filled = { builtin: true, src: window.TCARS.SRC[b.s] || b.s, norear: !b.r };
      return true;
    }
    e._filled = null; return true;
  }
  function comboHide() { $$('.sugg').forEach(function (b) { b.hidden = true; }); }
  function GC(k, label) {
    var v = G.edit[k] === undefined ? '' : G.edit[k];
    return '<div class="fld combo-f"><label>' + label + '</label><div class="inp combo"><input data-g="' + k + '" data-combo="' + k + '" autocomplete="off" autocapitalize="words" placeholder="' + T('ph_pick') + '" value="' + esc(v) + '"><button type="button" class="cbtn" data-cbtn="' + k + '" aria-label="' + T('ph_pick') + '"></button></div><div class="sugg" id="sugg-' + k + '" hidden></div></div>';
  }
  function GY(k, label, opt) {
    var cur = String(G.edit[k] || ''), yNow = new Date().getFullYear() + 1, o = '<option value="">' + (opt ? T('ph_opt') : '–') + '</option>';
    for (var y = yNow; y >= 1960; y--) o += '<option value="' + y + '"' + (cur === String(y) ? ' selected' : '') + '>' + y + '</option>';
    return '<div class="fld"><label>' + label + '</label><div class="inp"><select data-g="' + k + '">' + o + '</select></div></div>';
  }
  var TAGS = ['fit_direct', 'needs_adapter', 'needs_spacer', 'window_hit', 'rattle', 'deaden', 'hu_enough', 'needs_amp', 'tweeter_apillar', 'easy', 'hard', 'fast_rings', 'foam_strip'];
  var G = { edit: null, q: '', exp: null, busy: false, msg: null, fMake: '', fModel: '', fYear: '' };
  function okName(s, min) { s = String(s || '').trim(); return s.length >= min && s.length <= 40 && /^[0-9A-Za-zÀ-ž .\-\/+()]*$/.test(s); }
  function carName(c) { return c.make + ' ' + c.model + ' (' + c.yFrom + (c.yTo && c.yTo != c.yFrom ? '–' + c.yTo : '') + ')'; }
  function posTxt(c, f) { var sz = f ? c.front : c.rear, alt = f ? c.fAlt : c.rAlt, dp = f ? c.fDepth : c.rDepth, rg = f ? c.fRing : c.rRing; return '<b>' + sizeTxt(sz) + '</b>' + (dp ? ' · ' + dp + ' mm' : '') + (alt ? ' <span class="alt">(' + T('with_adapter') + ': <b>' + sizeTxt(alt) + '</b>' + (rg ? ', ' + T('ring_short') + ' ' + rg + ' mm' : '') + ')</span>' : ''); }
  function sizeTxt(id) { if (!id || id === '-') return T('sz_none'); var z = C.SPK.filter(function (x) { return x.id === id; })[0]; return z ? z.cm.replace(',', dec()) + ' cm' : id; }
  function activeCar() { return (S.cars || []).filter(function (c) { return c.id === S.activeCar; })[0] || null; }
  function sizeOpts(cur) { return '<option value="-"' + (cur === '-' ? ' selected' : '') + '>' + T('sz_none') + '</option>' + C.SPK.map(function (z) { return '<option value="' + z.id + '"' + (cur === z.id ? ' selected' : '') + '>' + esc(z.cm.replace(',', dec()) + ' cm · ' + z.inch.replace(',', dec())) + '</option>'; }).join(''); }
  function GF(k, label, unit, o) {
    o = o || {}; var v = G.edit[k] === undefined ? '' : G.edit[k];
    return '<div class="fld' + (o.wide ? ' wide' : '') + '"><label>' + label + '</label><div class="inp"><input data-g="' + k + '" ' + (o.text ? 'autocomplete="off"' : 'inputmode="numeric" autocomplete="off"') + (o.list ? ' list="' + o.list + '"' : '') + ' placeholder="' + (o.ph || '') + '" value="' + esc(v) + '">' + (unit ? '<span class="u">' + unit + '</span>' : '') + '</div></div>';
  }
  function GS(k, label) { return '<div class="fld"><label>' + label + '</label><div class="inp"><select data-g="' + k + '">' + sizeOpts(G.edit[k] || '-') + '</select></div></div>'; }
  function api(method, body) {
    if (!CFG.api) return Promise.reject(new Error('noapi'));
    var o = method === 'GET' ? {} : { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ device: S.device }, body)) };
    return fetch(CFG.api, o).then(function (r) { return r.json(); });
  }
  function loadComm(force) {
    if (!CFG.api || G.busy) return;
    if (!force && S.comm && Date.now() - S.comm.at < 5 * 60000) return;
    G.busy = true;
    api('GET').then(function (d) { if (d && d.ok) { S.comm = { at: Date.now(), cars: d.cars, texts: d.texts || [], tips: d.tips || [] }; save(); } })
      .catch(function () { G.msg = ['warn', T('c_offline')]; })
      .then(function () { G.busy = false; if ((tab === 'garage' && !curId) || curId === 'guide') reRender(); });
  }
  function send(body, okMsg) {
    G.busy = true; viewGarage(true);
    api('POST', body).then(function (d) {
      if (d && d.ok) { G.msg = d.pending ? ['info', pendingTxt(d)] : ['ok', T(okMsg)]; S.comm = null; G.busy = false; loadComm(true); }
      else G.msg = ['err', errTxt(d)];
    }).catch(function () { G.msg = ['err', T('c_offline')]; })
      .then(function () { G.busy = false; viewGarage(true); });
  }
  function tagLbl(t) { return T('tag_' + t); }
  function shareBody(car) { return { action: 'addCar', make: car.make, model: car.model, yFrom: car.yFrom, yTo: car.yTo, front: car.front, rear: car.rear, fDepth: car.fDepth, rDepth: car.rDepth, fAlt: car.fAlt || '-', rAlt: car.rAlt || '-', fRing: car.fRing, rRing: car.rRing }; }
  // megosztás: ha már megosztottuk, javítjuk (updateCar), különben új bejegyzés; a kapott azonosítót megjegyezzük
  function shareCar(car) {
    var body = shareBody(car); if (car.remoteId) { body.action = 'updateCar'; body.id = car.remoteId; }
    return api('POST', body).then(function (d) { if (d && d.ok && d.id) { car.remoteId = d.id; save(); } return d; });
  }
  // saját autó tapasztalata: az autót megosztja (ha már bent van, megerősítésnek számít), majd a kapott azonosítóhoz küldi a tapasztalatot
  function sendOwnExp(ex) {
    var car = (S.cars || []).filter(function (c) { return c.id === ex.own; })[0]; if (!car) return;
    G.busy = true; viewGarage(true);
    shareCar(car).then(function (d) {
      if (!(d && d.ok)) throw d || {};
      return api('POST', { action: 'addExp', carId: d.id, stars: ex.stars, tags: ex.tags, pos: ex.pos, text: ex.text || '', product: ex.product || '', lang: S.lang });
    }).then(function (d) {
      if (d && d.ok) { G.msg = d.pending ? ['info', pendingTxt(d)] : ['ok', T('c_own_exp_ok')]; S.comm = null; G.busy = false; loadComm(true); }
      else throw d || {};
    }).catch(function (d) { var ek = 'c_err_' + ((d && d.err) || 'x'); G.msg = ['err', d && d.err ? T(ek in L.hu ? ek : 'c_err_x') : T('c_offline')]; })
      .then(function () { G.busy = false; viewGarage(true); });
  }

  /* ===== KÖZÖSSÉGI SZÖVEGEK: vélemények (autónként) és tippek (kalauz-szakaszonként) ===== */
  var UT = { form: null, text: '', product: '', more: {} }; // a kalauz tippűrlapja – csak a képernyőn él
  var URL_RX = /(?:https?:\/\/)?(?:www\.)?((?:[a-z0-9-]+\.)+(?:hu|com|de|at|ch|eu|net|org|shop|store|uk|io|info|ro|sk|pl|cz|it|fr|nl|be|es|ly|gl|me|tv|to))(?![a-z0-9-])(?:\/[^\s<]*)?/gi;
  // a már escape-elt szövegben a webcímeket kattinthatóvá teszi (felhasználói tartalom: nofollow ugc)
  function linkify(h) { return h.replace(URL_RX, function (m) { return '<a href="' + (/^https?:/i.test(m) ? m : 'https://' + m) + '" target="_blank" rel="nofollow ugc noopener">' + m + '</a>'; }); }
  function shopUrl(p) { return S.lang === 'hu' ? 'https://www.arukereso.hu/CategorySearch.php?st=' + encodeURIComponent(p) : 'https://www.google.com/search?tbm=shop&q=' + encodeURIComponent(p); }
  function uSort(a) { return a.slice().sort(function (x, y) { return ((x.lang === S.lang ? 0 : 1) - (y.lang === S.lang ? 0 : 1)) || (y.helpful - x.helpful) || String(y.d).localeCompare(String(x.d)); }); }
  function uItem(x, kind) {
    var key = kind + ':' + x.id, voted = (S.voted || {})[key];
    return '<div class="utxt"><div class="uh">' + (kind === 'exp' ? '<span class="stars">' + '★★★★★'.slice(0, x.stars) + '</span> · ' + T(x.pos === 'rear' ? 'pos_rear' : 'pos_front') + ' · ' : '') + esc(x.d || '') +
      (x.lang !== S.lang ? ' · <span class="lbadge">' + esc(String(x.lang).toUpperCase()) + '</span>' : '') + '</div>' +
      (x.text ? '<p>' + linkify(esc(x.text)) + '</p>' : '') +
      (x.product ? '<div class="uprod"><span class="up">' + ic('spk') + '<b>' + esc(x.product) + '</b></span><a class="btn sm" href="' + esc(shopUrl(x.product)) + '" target="_blank" rel="nofollow noopener">' + T('u_where') + ' →</a></div>' : '') +
      '<div class="row"><button class="btn sm' + (voted ? ' on' : '') + '" data-uhelp="' + key + '"' + (voted ? ' disabled' : '') + '>' + T('u_helpful') + (x.helpful ? ' · ' + x.helpful : '') + '</button><button class="btn sm" data-urep="' + key + '">' + T('u_report') + '</button></div></div>';
  }
  function uForm(kind) {
    var o = kind === 'tip' ? UT : G.exp, n = String(o.text || '').length;
    return '<div class="uform mt"><div class="fld"><label>' + T(kind === 'tip' ? 'u_tip_lbl' : 'u_exp_lbl') + '</label><div class="inp"><textarea data-ux="text" rows="4" maxlength="500" placeholder="' + T(kind === 'tip' ? 'u_tip_ph' : 'u_exp_ph') + '">' + esc(o.text || '') + '</textarea></div><small class="ucnt" id="ucnt">' + n + '/500</small></div>' +
      '<div class="fld mt"><label>' + T('u_prod_lbl') + '</label><div class="inp"><input data-ux="product" maxlength="60" autocomplete="off" placeholder="' + T('u_prod_ph') + '" value="' + esc(o.product || '') + '"></div></div>' +
      '<div class="hint">' + T('u_rules') + '</div>' +
      (kind === 'tip' ? '<div class="row mt"><button class="btn ac" data-act="utsend">' + T('send') + '</button><button class="btn" data-act="utcancel">' + T('cancel') + '</button></div><div id="utmsg"></div>' : '') + '</div>';
  }
  // gyors ellenőrzés beküldés előtt (a végső szűrés a szerveren van)
  function uCheck(text, req) {
    var t = String(text || '').trim();
    if (!t) return req ? 'm_short' : null;
    if (t.length < 15) return 'm_short';
    if (/[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t)) return 'm_email';
    return null;
  }
  function errTxt(d) { var ek = 'c_err_' + ((d && d.err) || 'x'); return T(ek in L.hu ? ek : 'c_err_x'); }
  function pendingTxt(d) { return T('u_pending') + ((d.reasons || []).some(function (r) { return /^link/.test(r); }) ? ' ' + T('u_pending_link') : ''); }
  function guideTips(i) {
    if (!CFG.api) return '';
    var all = uSort(((S.comm && S.comm.tips) || []).filter(function (t) { return t.s === i; })), more = UT.more['g' + i], shown = more ? all : all.slice(0, 3);
    var h = '<div class="utips"><h4>' + T('u_tips_h') + (all.length ? ' <span class="tag">' + all.length + '</span>' : '') + '</h4>';
    if (!S.comm) h += '<div class="hint">' + T(G.busy ? 'loading' : 'c_offline') + '</div>';
    else if (!all.length) h += '<div class="hint">' + T('u_tips_none') + '</div>';
    h += shown.map(function (x) { return uItem(x, 'tip'); }).join('');
    if (all.length > 3 && !more) h += '<button class="btn sm mt" data-umore="g' + i + '">' + T('u_more', { n: all.length - 3 }) + '</button>';
    h += UT.form === i ? uForm('tip') : '<div class="row mt"><button class="btn sm ac" data-utip="' + i + '">+ ' + T('u_tip_add') + '</button></div>';
    return h + '</div>';
  }
  function carTexts(c) {
    var all = uSort(((S.comm && S.comm.texts) || []).filter(function (x) { return x.carId === c.id; }));
    if (!all.length) return '';
    var more = UT.more['c' + c.id], shown = more ? all : all.slice(0, 3);
    return '<div class="utips"><h4>' + T('u_exps_h') + ' <span class="tag">' + all.length + '</span></h4>' + shown.map(function (x) { return uItem(x, 'exp'); }).join('') +
      (all.length > 3 && !more ? '<button class="btn sm mt" data-umore="c' + c.id + '">' + T('u_more', { n: all.length - 3 }) + '</button>' : '') + '</div>';
  }
  function reRender() { var y = window.scrollY; if (curId === 'guide') viewCalc('guide'); else if (tab === 'garage' && !curId) viewGarage(true); window.scrollTo(0, y); }
  function uAct(b) {
    var isHelp = !!b.dataset.uhelp, kv = (b.dataset.uhelp || b.dataset.urep).split(':'), kind = kv[0], id = kv[1];
    if (!isHelp && !b.dataset.armed) { b.dataset.armed = '1'; b.textContent = T('report_sure'); b.classList.add('ac'); return; }
    b.disabled = true;
    api('POST', { action: isHelp ? 'helpful' : 'report', kind: kind, id: id }).then(function (d) {
      if (d && d.ok) {
        if (isHelp) {
          S.voted = S.voted || {}; S.voted[kind + ':' + id] = 1;
          ((S.comm && S.comm[kind === 'tip' ? 'tips' : 'texts']) || []).forEach(function (x) { if (x.id === id && d.helpful) x.helpful = d.helpful; });
          save(); toast(T(d.already ? 'u_voted_already' : 'u_voted'), 'ok'); reRender();
        } else { toast(T('c_reported'), 'ok'); S.comm = null; loadComm(true); }
      } else { toast(errTxt(d), 'err'); b.disabled = false; }
    }).catch(function () { toast(T('c_offline'), 'err'); b.disabled = false; });
  }
  function sendTip() {
    var e = uCheck(UT.text, true), m = $('#utmsg');
    if (e) { if (m) m.innerHTML = MSG('err', T('c_err_' + e)); return; }
    var b = $('[data-act=utsend]'); if (b) b.disabled = true;
    api('POST', { action: 'addTip', section: UT.form, text: UT.text, product: UT.product, lang: S.lang }).then(function (d) {
      if (d && d.ok) {
        UT.form = null; UT.text = ''; UT.product = '';
        toast(d.pending ? pendingTxt(d) : T('u_tip_ok'), d.pending ? 'info' : 'ok');
        S.comm = null; loadComm(true); reRender();
      } else { if (m) m.innerHTML = MSG('err', errTxt(d)); if (b) b.disabled = false; }
    }).catch(function () { if (m) m.innerHTML = MSG('err', T('c_offline')); if (b) b.disabled = false; });
  }
  function toast(msg, lvl) {
    var el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.className = 'toast ' + (lvl || 'ok'); el.innerHTML = msg;
    void el.offsetWidth; el.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 5000);
  }

  function viewGarage(keep) {
    curId = null; setHeader(T('nav_garage'), T('garage_sub'), false);
    var y = window.scrollY, h = '';
    // saját autók
    h += '<div class="card"><h3>' + T('my_cars') + '<span class="h-act"><button class="btn sm ac" data-gact="new">+ ' + T('add_car') + '</button></span></h3>';
    if (!(S.cars && S.cars.length) && !G.edit) h += MSG('info', T('no_cars'));
    (S.cars || []).forEach(function (c) {
      var on = c.id === S.activeCar;
      h += '<div class="car' + (on ? ' on' : '') + '"><div class="car-t"><b>' + esc(carName(c)) + '</b>' + (on ? '<span class="tag">' + T('active') + '</span>' : '') + '</div>' +
        '<div class="car-s">' + T('sh_front') + ': ' + posTxt(c, true) + '<br>' + T('sh_rear') + ': ' + posTxt(c, false) + (c.huW ? ' &nbsp;|&nbsp; ' + T('src_hu') + ': ' + c.huW + ' W' : '') + '</div>' +
        (c.note ? '<div class="note">' + esc(c.note) + '</div>' : '') +
        '<div class="row mt">' + (on ? '' : '<button class="btn sm" data-gact="act" data-id="' + c.id + '">' + T('make_active') + '</button>') +
        '<button class="btn sm" data-gact="edit" data-id="' + c.id + '">' + T('edit') + '</button>' +
        (CFG.api ? '<button class="btn sm" data-gact="share" data-id="' + c.id + '">' + T('share') + '</button><button class="btn sm" data-gact="ownexp" data-id="' + c.id + '">' + T('experience') + '</button>' : '') +
        '<button class="btn sm" data-gact="del" data-id="' + c.id + '">' + T('delete') + '</button></div>' +
        (G.exp && G.exp.own === c.id ? expForm() : '') + '</div>';
    });
    if (G.edit) {
      h += '<div class="car edit"><div class="fields">' +
        GC('make', T('f_make')) + GC('model', T('f_model')) +
        GY('yFrom', T('f_yfrom')) + GY('yTo', T('f_yto'), true) +
        GS('front', T('f_front')) + GF('fDepth', T('f_fdepth'), 'mm', { ph: T('ph_opt') }) +
        GS('fAlt', T('f_falt')) + GF('fRing', T('f_ring'), 'mm', { ph: T('ph_opt') }) +
        GS('rear', T('f_rear')) + GF('rDepth', T('f_rdepth'), 'mm', { ph: T('ph_opt') }) +
        GS('rAlt', T('f_ralt')) + GF('rRing', T('f_ring'), 'mm', { ph: T('ph_opt') }) +
        GF('huW', T('f_huw'), 'W', { ph: '18', wide: true }) +
        '<div class="fld wide"><label>' + T('f_note') + '</label><div class="inp"><textarea data-g="note" rows="3" maxlength="500" placeholder="' + T('ph_note') + '">' + esc(G.edit.note || '') + '</textarea></div></div>' +
        '</div><div class="row mt"><button class="btn ac" data-gact="save">' + T('save') + '</button><button class="btn" data-gact="cancel">' + T('cancel') + '</button></div>' +
        (G.edit.err ? MSG('err', T(G.edit.err)) : '') + (G.edit._filled ? (G.edit._filled.multi ? MSG('info', T('af_multi', { g: G.edit._filled.gens })) : G.edit._filled.builtin ? MSG('warn', T('af_builtin', { s: esc(G.edit._filled.src) }) + (G.edit._filled.norear ? ' ' + T('af_norear') : '')) : MSG('info', T('af_filled', { n: G.edit._filled.n }))) : (G.edit.model && !G.edit._manual && S.comm && CFG.api ? MSG('info', T('af_none')) : '')) + '<div class="hint">' + T('car_hint') + '</div></div>';
    }
    h += '</div>';
    // közösség
    h += '<div class="card"><h3>' + T('comm_h') + (CFG.api ? '<span class="h-act"><button class="btn sm" data-gact="reload">' + T('reload') + '</button></span>' : '') + '</h3>';
    if (G.msg) h += MSG(G.msg[0], G.msg[1]);
    if (!CFG.api) h += MSG('info', T('comm_off'));
    else {
      var all = (S.comm && S.comm.cars) || [], q = G.q.trim().toLowerCase();
      var cnt = function (arr, f) { var o = {}; arr.forEach(function (c) { var k = f(c); o[k] = (o[k] || 0) + 1; }); return o; };
      var byMake = cnt(all, function (c) { return c.make; });
      var inMake = G.fMake ? all.filter(function (c) { return c.make === G.fMake; }) : [];
      var byModel = cnt(inMake, function (c) { return c.model; });
      var inModel = G.fModel ? inMake.filter(function (c) { return c.model === G.fModel; }) : [];
      var yMin = 9999, yMax = 0; inModel.forEach(function (c) { yMin = Math.min(yMin, +c.yFrom); yMax = Math.max(yMax, +(c.yTo || c.yFrom)); });
      var sel = function (k, ph, opts, cur, dis) { return '<div class="fld"><div class="inp"><select data-gf="' + k + '"' + (dis ? ' disabled' : '') + '><option value="">' + ph + '</option>' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div></div>'; };
      var withCounts = function (names, cnts) {
        Object.keys(cnts).forEach(function (k) { if (names.indexOf(k) < 0) names = names.concat([k]); });
        var has = names.filter(function (k) { return cnts[k]; }).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
        var rest = names.filter(function (k) { return !cnts[k]; });
        return has.map(function (k) { return [k, k + ' (' + cnts[k] + ')']; }).concat(rest.map(function (k) { return [k, k]; }));
      };
      var srt = function (o) { return Object.keys(o).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); }); };
      if (!inModel.length) { yMin = 1960; yMax = new Date().getFullYear() + 1; }
      var years = []; if (G.fModel) for (var yy = yMax; yy >= yMin; yy--) years.push([yy, String(yy)]);
      var ac = activeCar();
      h += '<div class="filters"><div class="fields f3">' +
        sel('fMake', T('all_makes'), withCounts(makeList(), byMake), G.fMake) +
        sel('fModel', T('all_models'), withCounts(G.fMake ? modelList(G.fMake) : [], byModel), G.fModel, !G.fMake) +
        sel('fYear', T('all_years'), years, G.fYear, !G.fModel) + '</div>' +
        '<div class="row mt">' + (ac ? '<button class="btn sm" data-gact="fmine">' + T('f_mine') + '</button>' : '') + ((G.fMake || q) ? '<button class="btn sm" data-gact="fclear">' + T('f_clear') + '</button>' : '') + '</div>' +
        '<div class="inp mt"><input data-gq="1" autocomplete="off" placeholder="' + T('search_ph') + '" value="' + esc(G.q) + '"></div></div>';
      if (G.busy && !S.comm) h += MSG('info', T('loading'));
      var list = all;
      if (G.fMake) list = inMake;
      if (G.fModel) list = inModel;
      if (G.fYear) list = list.filter(function (c) { return +c.yFrom <= +G.fYear && +G.fYear <= +(c.yTo || c.yFrom); });
      if (q) list = list.filter(function (c) { return (c.make + ' ' + c.model + ' ' + c.yFrom).toLowerCase().indexOf(q) > -1; });
      var total = list.length, filtered = !!(G.fMake || q);
      list = list.slice().sort(function (a, b) { return (b.confirms + b.exps) - (a.confirms + a.exps); }).slice(0, filtered ? 60 : 15);
      if (S.comm && all.length) h += '<div class="hint">' + T(filtered ? 'n_found' : 'n_popular', { n: total, k: list.length }) + '</div>';
      // beépített, kutatott lista: márkára szűrve megjelenik, ha a közösségben még nincs ugyanilyen
      var bis = [];
      if (window.TCARS && G.fMake) {
        window.TCARS.CARS.forEach(function (b, i) {
          if (b.mk !== G.fMake || (G.fModel && b.md !== G.fModel) || (G.fYear && !(b.y[0] <= +G.fYear && +G.fYear <= b.y[1]))) return;
          if (q && (b.mk + ' ' + b.md + ' ' + b.y[0]).toLowerCase().indexOf(q) < 0) return;
          if (all.some(function (c) { return c.make === b.mk && c.model === b.md && +c.yFrom <= b.y[1] && b.y[0] <= +(c.yTo || c.yFrom); })) return;
          bis.push([b, i]);
        });
      }
      if (S.comm && !list.length && !bis.length) h += MSG('info', T(filtered ? 'no_match' : 'comm_empty'));
      list.forEach(function (c) {
        var tags = Object.keys(c.tags || {}).sort(function (a, b) { return c.tags[b] - c.tags[a]; }).slice(0, 4), open = G.copen === c.id;
        h += '<div class="car comm' + (open ? ' open' : '') + '"><button class="chead" data-copen="' + c.id + '" aria-expanded="' + open + '"><span class="ctt"><b>' + esc(carName(c)) + '</b>' +
          '<small>' + T('sh_front') + ' ' + sizeTxt(c.front) + (c.fAlt ? ' (' + sizeTxt(c.fAlt) + ')' : '') + ' · ' + T('sh_rear') + ' ' + sizeTxt(c.rear) + (c.exps ? ' · <span class="stars">★</span> ' + fmt(c.stars, 1) : '') + (function () { var n = ((S.comm && S.comm.texts) || []).filter(function (x) { return x.carId === c.id; }).length; return n ? ' · ' + T('u_n', { n: n }) : ''; })() + '</small></span>' +
          '<span class="tag">✓ ' + c.confirms + '</span><span class="gchev"></span></button>';
        if (open) h += '<div class="car-s">' + T('sh_front') + ': ' + posTxt(c, true) + '<br>' + T('sh_rear') + ': ' + posTxt(c, false) + '</div>' +
          (c.exps ? '<div class="car-s">' + stars(c.stars) + ' <span>' + T('n_exps', { n: c.exps }) + '</span></div>' : '') +
          (tags.length ? '<div class="chips mt">' + tags.map(function (t) { return '<span class="chip sm">' + tagLbl(t) + ' · ' + c.tags[t] + '</span>'; }).join('') + '</div>' : '') + carTexts(c) +
          '<div class="row mt"><button class="btn sm" data-gact="take" data-id="' + c.id + '">' + T('take') + '</button><button class="btn sm" data-gact="confirm" data-id="' + c.id + '">' + T('confirm') + '</button><button class="btn sm" data-gact="exp" data-id="' + c.id + '">' + T('experience') + '</button><button class="btn sm" data-gact="report" data-id="' + c.id + '">' + T('report') + '</button></div>' +
          (G.exp && !G.exp.own && G.exp.id === c.id ? expForm() : '');
        h += '</div>';
      });
      if (bis.length) {
        h += '<h4 class="mt">' + T('bi_h') + '</h4><div class="hint" style="margin-top:0">' + T('bi_txt') + '</div>';
        bis.forEach(function (x) {
          var b = x[0], k = 'bi' + x[1], open = G.copen === k, nm = b.mk + ' ' + b.md + ' (' + b.y[0] + '–' + b.y[1] + ')';
          h += '<div class="car comm blt' + (open ? ' open' : '') + '"><button class="chead" data-copen="' + k + '" aria-expanded="' + open + '"><span class="ctt"><b>' + esc(nm) + '</b>' +
            '<small>' + T('sh_front') + ' ' + sizeTxt(b.f) + (b.fa ? ' (' + sizeTxt(b.fa) + ')' : '') + ' · ' + T('sh_rear') + ' ' + (b.r ? sizeTxt(b.r) : '?') + '</small></span><span class="tag warnt">' + T('bi_tag') + '</span><span class="gchev"></span></button>';
          if (open) h += '<div class="car-s">' + T('sh_front') + ': <b>' + sizeTxt(b.f) + '</b>' + (b.fa ? ' <span class="alt">(' + T('with_adapter') + ': <b>' + sizeTxt(b.fa) + '</b>)</span>' : '') + '<br>' + T('sh_rear') + ': ' + (b.r ? '<b>' + sizeTxt(b.r) + '</b>' + (b.ra ? ' <span class="alt">(' + T('with_adapter') + ': <b>' + sizeTxt(b.ra) + '</b>)</span>' : '') : T('bi_norear')) + '</div>' +
            '<div class="hint">' + T('bi_src', { s: esc(window.TCARS.SRC[b.s] || b.s) }) + '</div>' +
            '<div class="row mt"><button class="btn sm ac" data-gact="btake" data-i="' + x[1] + '">' + T('bi_take') + '</button></div>';
          h += '</div>';
        });
      }
      h += '<div class="hint">' + T('comm_rules') + '</div>';
    }
    if (CFG.forum) h += '<div class="row mt"><a class="btn" href="' + esc(CFG.forum) + '" target="_blank" rel="noopener">' + T('forum') + ' →</a></div>';
    h += '</div>';
    if (keep) { $('#view').innerHTML = h; window.scrollTo(0, y); } else mount(h);
    loadComm(false);
  }
  function stars(v) { var n = Math.round(v || 0), s = ''; for (var i = 1; i <= 5; i++) s += i <= n ? '★' : '☆'; return '<span class="stars">' + s + '</span> ' + fmt(v, 1) + ' ·'; }
  function expForm() {
    var e = G.exp;
    return '<div class="exp mt"><div class="fld"><label>' + T('spk_pos') + '</label><div class="seg" data-gseg="pos"><button data-v="front"' + (e.pos === 'front' ? ' class="on"' : '') + '>' + T('pos_front') + '</button><button data-v="rear"' + (e.pos === 'rear' ? ' class="on"' : '') + '>' + T('pos_rear') + '</button></div></div>' +
      '<div class="fld mt"><label>' + T('rating') + '</label><div class="starpick">' + [1, 2, 3, 4, 5].map(function (n) { return '<button data-star="' + n + '" aria-label="' + n + '"' + (e.stars >= n ? ' class="on"' : '') + '>★</button>'; }).join('') + '</div></div>' +
      '<div class="fld mt"><label>' + T('what_happened') + '</label><div class="chips">' + TAGS.map(function (t) { return '<button class="chip' + (e.tags.indexOf(t) > -1 ? ' on' : '') + '" data-tag="' + t + '">' + tagLbl(t) + '</button>'; }).join('') + '</div></div>' +
      uForm('exp') +
      '<div class="row mt"><button class="btn ac" data-gact="sendexp">' + T('send') + '</button><button class="btn" data-gact="cancelexp">' + T('cancel') + '</button></div></div>';
  }
  function saveCar() {
    var e = G.edit, yNow = new Date().getFullYear() + 1, yF = parseInt(e.yFrom, 10), yT = parseInt(e.yTo, 10);
    if (!okName(e.make, 2) || !okName(e.model, 1)) { e.err = 'e_carname'; return false; }
    if (!(yF >= 1960 && yF <= yNow)) { e.err = 'e_year'; return false; }
    if (!(yT >= yF && yT <= yNow)) yT = yF;
    if ((e.front || '-') === '-' && (e.rear || '-') === '-') { e.err = 'e_nosize'; return false; }
    var dep = function (v) { var n = parseInt(v, 10); return n >= 20 && n <= 200 ? n : ''; };
    var ring = function (v) { var n = parseInt(v, 10); return n >= 1 && n <= 60 ? n : ''; };
    var c = { id: e.id || ('m' + Date.now().toString(36)), make: e.make.trim(), model: e.model.trim(), yFrom: yF, yTo: yT, front: e.front || '-', rear: e.rear || '-', fDepth: dep(e.fDepth), rDepth: dep(e.rDepth), fAlt: e.fAlt && e.fAlt !== '-' ? e.fAlt : '', rAlt: e.rAlt && e.rAlt !== '-' ? e.rAlt : '', fRing: ring(e.fRing), rRing: ring(e.rRing), huW: parseInt(e.huW, 10) > 0 ? parseInt(e.huW, 10) : '', note: String(e.note || '').slice(0, 500), remoteId: e.remoteId || '' };
    S.cars = S.cars || [];
    var i = S.cars.map(function (x) { return x.id; }).indexOf(c.id);
    if (i > -1) S.cars[i] = c; else S.cars.push(c);
    if (!S.activeCar) S.activeCar = c.id;
    save(); return true;
  }
  function garageClick(t) {
    var a = t.dataset.gact, id = t.dataset.id, car = (S.cars || []).filter(function (c) { return c.id === id; })[0], comm = ((S.comm && S.comm.cars) || []).filter(function (c) { return c.id === id; })[0];
    G.msg = null;
    if (a === 'new') { G.edit = { front: '-', rear: '-' }; loadComm(false); }
    else if (a === 'edit') G.edit = Object.assign({}, car);
    else if (a === 'cancel') G.edit = null;
    else if (a === 'save') { if (saveCar()) G.edit = null; }
    else if (a === 'act') { S.activeCar = id; save(); }
    else if (a === 'del') {
      if (!t.dataset.armed) { t.dataset.armed = '1'; t.textContent = T('reset_sure'); t.classList.add('ac'); return; }
      S.cars = S.cars.filter(function (c) { return c.id !== id; }); if (S.activeCar === id) S.activeCar = S.cars[0] ? S.cars[0].id : null; save();
    }
    else if (a === 'share') {
      G.busy = true; viewGarage(true);
      shareCar(car).then(function (d) {
        if (d && d.ok) { G.msg = ['ok', T(d.updated ? 'c_updated' : 'c_shared')]; S.comm = null; G.busy = false; loadComm(true); }
        else { var ek = 'c_err_' + ((d && d.err) || 'x'); G.msg = ['err', T(ek in L.hu ? ek : 'c_err_x')]; }
      }).catch(function () { G.msg = ['err', T('c_offline')]; }).then(function () { G.busy = false; viewGarage(true); });
      return;
    }
    else if (a === 'btake') {
      var b = window.TCARS.CARS[+t.dataset.i];
      G.edit = { make: b.mk, model: b.md, yFrom: String(b.y[0]), yTo: String(b.y[1]), front: b.f || '-', rear: b.r || '-', fAlt: b.fa || '', rAlt: b.ra || '', _filled: { builtin: true, src: window.TCARS.SRC[b.s] || b.s, norear: !b.r } };
      viewGarage(true); var ed = $('.car.edit'); if (ed) ed.scrollIntoView({ block: 'start' }); return;
    }
    else if (a === 'take') {
      S.cars = S.cars || []; var nc = { id: 'm' + Date.now().toString(36), make: comm.make, model: comm.model, yFrom: comm.yFrom, yTo: comm.yTo, front: comm.front, rear: comm.rear, fDepth: comm.fDepth || '', rDepth: comm.rDepth || '', fAlt: comm.fAlt || '', rAlt: comm.rAlt || '', fRing: comm.fRing || '', rRing: comm.rRing || '', huW: '' };
      S.cars.push(nc); S.activeCar = nc.id; save(); G.msg = ['ok', T('c_taken')];
    }
    else if (a === 'confirm') { send({ action: 'confirm', id: id }, 'c_confirmed'); return; }
    else if (a === 'report') {
      if (!t.dataset.armed) { t.dataset.armed = '1'; t.textContent = T('report_sure'); t.classList.add('ac'); return; }
      send({ action: 'report', id: id, kind: 'car' }, 'c_reported'); return;
    }
    else if (a === 'ownexp') G.exp = G.exp && G.exp.own === id ? null : { own: id, pos: 'front', stars: 0, tags: [] };
    else if (a === 'exp') G.exp = G.exp && G.exp.id === id ? null : { id: id, pos: 'front', stars: 0, tags: [] };
    else if (a === 'cancelexp') G.exp = null;
    else if (a === 'sendexp') {
      if (!G.exp.stars) { G.msg = ['err', T('e_stars')]; viewGarage(true); return; }
      var ue = uCheck(G.exp.text, false); if (ue) { G.msg = ['err', T('c_err_' + ue)]; viewGarage(true); return; }
      var ex = G.exp; G.exp = null;
      if (ex.own) { sendOwnExp(ex); return; }
      send({ action: 'addExp', carId: ex.id, stars: ex.stars, tags: ex.tags, pos: ex.pos, text: ex.text || '', product: ex.product || '', lang: S.lang }, 'c_exp_ok'); return;
    }
    else if (a === 'reload') { S.comm = null; loadComm(true); }
    else if (a === 'fclear') { G.fMake = G.fModel = G.fYear = G.q = ''; }
    else if (a === 'fmine') { var mc = activeCar(); if (mc) { G.fMake = mc.make; G.fModel = mc.model; G.fYear = String(mc.yFrom); G.q = ''; } }
    viewGarage(true);
  }


  /* ---------- biztonsági mentés fájlba / visszatöltés ---------- */
  function backupData() { return { app: 'OhmTone', v: APP_VERSION, at: new Date().toISOString(), data: { cars: S.cars || [], projects: S.projects || [], activeCar: S.activeCar, device: S.device, c: S.c } }; }
  function doBackup() {
    var json = JSON.stringify(backupData(), null, 1), name = 'ohmtone-mentes-' + new Date().toISOString().slice(0, 10) + '.json';
    var blob = new Blob([json], { type: 'application/json' });
    var done = function () { S.lastBackup = Date.now(); save(); viewSettings(); $('#bkmsg').innerHTML = MSG('ok', T('bk_saved', { f: name })); };
    try {
      var file = typeof File === 'function' ? new File([blob], name, { type: 'application/json' }) : null;
      if (file && navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
        navigator.share({ files: [file], title: name }).then(done).catch(function () { download(); });
        return;
      }
    } catch (e) { /* megosztás nem elérhető */ }
    download();
    function download() { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); done(); }
  }
  // visszatöltés: összefésül, semmit nem töröl (az azonos autót a fájlban lévő írja felül)
  function doRestore(file) {
    var rd = new FileReader();
    rd.onload = function () {
      var b; try { b = JSON.parse(rd.result); } catch (e) { b = null; }
      if (!b || (b.app !== 'OhmTone' && b.app !== 'OhmTone') || !b.data) { $('#bkmsg').innerHTML = MSG('err', T('bk_bad')); return; }
      var d = b.data, added = 0, updated = 0;
      S.cars = S.cars || [];
      (d.cars || []).forEach(function (c) {
        if (!c || !c.id || !c.make) return;
        var i = S.cars.map(function (x) { return x.id; }).indexOf(c.id);
        if (i > -1) { S.cars[i] = c; updated++; } else { S.cars.push(c); added++; }
      });
      S.projects = S.projects || []; (d.projects || []).forEach(function (x) { if (!x || !x.id) return; var j = S.projects.map(function (y) { return y.id; }).indexOf(x.id); if (j > -1) S.projects[j] = x; else S.projects.push(x); });
      if (!S.activeCar && d.activeCar) S.activeCar = d.activeCar;
      if (d.device && /^[a-z0-9]{12,40}$/.test(d.device)) S.device = d.device; // így a saját közösségi bejegyzéseidet továbbra is javíthatod
      if (d.c) Object.keys(DEF).forEach(function (k) {
        if (!d.c[k]) return;
        if (k === 'guide') { var g = S.c.guide; Object.keys(d.c.guide.done || {}).forEach(function (x) { g.done[x] = 1; }); }
        else S.c[k] = Object.assign(clone(DEF[k]), d.c[k]);
      });
      save(); viewSettings();
      $('#bkmsg').innerHTML = MSG('ok', T('bk_restored', { a: added, u: updated }));
    };
    rd.readAsText(file);
  }

  function printProj() {
    var p = curProj(), sm = projSummary(p), car = projCar(p), el = $('#printArea');
    if (!el) { el = document.createElement('div'); el.id = 'printArea'; document.body.appendChild(el); }
    el.innerHTML = '<h1>OhmTone – ' + esc(p.name || T('pj_untitled')) + '</h1>' + (car ? '<p>' + esc(carName(car)) + '</p>' : '') + '<p>' + new Date().toLocaleDateString(T('_loc')) + '</p>' + sm.html.split('<div class="row mt">')[0] + (function () { var w = wiringSVG(p); return w ? '<h4>' + T('wr_h') + '</h4><div class="wbox">' + w.svg + '</div>' : ''; })() + '<p class="pfoot">Powered by Claude</p>';
    try { window.print(); } catch (e) { /* a böngésző nem enged nyomtatást */ }
  }
  /* ---------- nézetek ---------- */
  var tab = 'tools';
  function setHeader(t, sub, back) { $('#title').textContent = t; $('#subtitle').textContent = sub || ''; $('#back').hidden = !back; $('#today').hidden = !!back; }
  function mount(html) { var v = $('#view'); v.innerHTML = html; v.classList.remove('view-in'); void v.offsetWidth; v.classList.add('view-in'); window.scrollTo(0, 0); }

  // az LCD jobb felső sarka: az aktív autó gyári hangszóróméretei, ennek hiányában rádiós sztereójelzés
  function lcdRight() {
    var c = activeCar(), z = function (id) { var x = C.SPK.filter(function (q) { return q.id === id; })[0]; return x ? x.cm.replace(',', dec()) : ''; };
    if (c && ((c.front && c.front !== '-') || (c.rear && c.rear !== '-'))) {
      var f = c.front && c.front !== '-' ? z(c.front) : '–', r = c.rear && c.rear !== '-' ? z(c.rear) : '–';
      return esc(f + ' / ' + r + ' cm');
    }
    return '<i class="stdot"></i>ST';
  }
  function viewTools() {
    curId = null; setHeader('OhmTone', T('app_sub'), false);
    var bars = [38, 62, 80, 92, 85, 70, 76, 60, 52, 58, 66, 48, 40, 46, 36, 30, 26, 22];
    mount('<div class="hu" aria-hidden="false"><div class="knob" aria-hidden="true"><span class="mini-woofer"><b></b><i></i><i></i></span><small>BASS</small><u></u></div><div class="lcd"><div class="l1"><span>' + T('app_sub') + '</span><span class="lcdr">' + lcdRight() + '</span></div><div class="l2">OHMTONE</div><div class="l3">' + (activeCar() ? esc(carName(activeCar())) : '') + '</div><div class="spec" aria-hidden="true">' +
      bars.map(function (h, i) { return '<u style="height:' + h + '%;animation-duration:' + (0.45 + (i % 5) * 0.13).toFixed(2) + 's;animation-delay:-' + (i * 0.11).toFixed(2) + 's"></u>'; }).join('') + '</div></div></div>' + '<h2 class="sect">' + T('home_plan') + '</h2><div class="banners">' +
      '<button class="tool gbanner" data-open="proj"><span class="ti">' + ic('project') + '</span><span class="tt"><b>' + T('pj_name_h') + '</b><span>' + T('pj_desc') + '</span></span><span class="tag">' + ((S.projects || []).length) + '</span></button>' +
      (function () { var pr = guideProg(); return '<button class="tool gbanner" data-open="guide"><span class="ti">' + ic('route') + '</span><span class="tt"><b>' + T('guide_name') + '</b><span>' + T('guide_desc') + '</span><span class="bar"><i style="width:' + pr.pct + '%"></i></span></span><span class="tag">' + pr.pct + '%</span></button>'; })() +
      '<button class="tool gbanner" data-open="diag"><span class="ti">' + ic('plug') + '</span><span class="tt"><b>' + T('diag_name') + '</b><span>' + T('diag_desc') + '</span></span></button>' +
      '<button class="tool gbanner" data-open="tone"><span class="ti">' + ic('wave') + '</span><span class="tt"><b>' + T('tone_name') + '</b><span>' + T('tone_desc') + '</span></span></button>' +
      '<button class="tool gbanner" data-open="eq"><span class="ti">' + ic('eq') + '</span><span class="tt"><b>' + T('eq_name') + '</b><span>' + T('eq_desc') + '</span></span></button>' +
      '<button class="tool gbanner" data-open="sheet"><span class="ti">' + ic('sheet') + '</span><span class="tt"><b>' + T('sheet_name') + '</b><span>' + T('sheet_desc') + '</span></span></button></div>' +
      '<h2 class="sect">' + T('home_calc') + '</h2><div class="grid">' +
      Object.keys(CALCS).filter(function (k) { return !CALCS[k].hidden; }).map(function (k) { var c = CALCS[k]; return '<button class="tool" data-open="' + k + '">' + (c.isNew ? '<i class="badge">' + T('new') + '</i>' : '') + '<span class="ti">' + ic(c.ic) + '</span><span class="tt"><b>' + T(k + '_name') + '</b><span>' + T(k + '_desc') + '</span></span></button>'; }).join('') +
      '</div><div class="ver">OhmTone ' + APP_VERSION + ' · Powered by Claude</div>');
  }
  function viewCalc(id) {
    // a hangolásnál a zaj és a mikrofon átrajzoláskor is szól tovább, csak elhagyáskor áll le
    if (curId === 'eq' && id !== 'eq') eqOff();
    if (!(id === curId && (id === 'tone' || id === 'eq' || id === 'dsp'))) toneOff();
    if (id !== 'proj') WZ = null;
    curId = id; var c = CALCS[id]; document.body.classList.remove('home');
    setHeader(T(id + '_name'), 'OhmTone', true);
    mount(c.form(cur()));
    c.out(cur());
  }
  // a nyelvnek megfelelő PDF-útmutató (a repó docs mappájában)
  function manualHTML() {
    var f = { hu: 'OhmTone_utmutato_HU.pdf', de: 'OhmTone_Handbuch_DE.pdf', en: 'OhmTone_guide_EN.pdf' }[S.lang] || 'OhmTone_guide_EN.pdf';
    return '<a class="tool gbanner manual" href="docs/' + f + '" target="_blank" rel="noopener"><span class="ti">' + ic('book') + '</span><span class="tt"><b>' + T('man_name') + '</b><span>' + T('man_desc') + '</span></span></a>';
  }
  function viewHelp() {
    curId = null; setHeader(T('help_title'), T('help_sub'), false);
    mount(manualHTML() + '<div class="card"><dl class="gl">' + T('gloss').map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div>');
  }
  function viewSettings() {
    curId = null; setHeader(T('set_title'), '', false);
    mount('<div class="card"><h3>' + T('set_look') + '</h3><div class="seg" data-theme-seg><button data-v="light"' + (S.theme === 'light' ? ' class="on"' : '') + '>' + T('light') + '</button><button data-v="dark"' + (S.theme === 'dark' ? ' class="on"' : '') + '>' + T('dark') + '</button></div></div>' +
      '<div class="card"><h3>' + T('set_data') + '</h3><p class="intro" style="margin:0 0 10px">' + T('set_data_txt') + '</p><button class="btn" data-act="reset"><span style="display:inline-block;width:16px;vertical-align:-3px">' + ic('trash') + '</span> ' + T('btn_reset') + '</button></div>' +
      '<div class="card"><h3>' + T('bk_h') + '</h3><p class="intro" style="margin:0 0 10px">' + T('bk_txt') + '</p>' +
      '<div class="row"><button class="btn ac" data-act="bksave">' + T('bk_save') + '</button><label class="btn" for="bkfile">' + T('bk_load') + '</label><input type="file" id="bkfile" accept=".json,application/json" hidden></div>' +
      (S.lastBackup ? '<div class="hint">' + T('bk_last', { d: new Date(S.lastBackup).toLocaleDateString(T('_loc')) }) + '</div>' : '<div class="hint">' + T('bk_never') + '</div>') +
      '<div id="bkmsg"></div></div>' +
      '<div class="card"><h3>' + T('set_about') + '</h3><p class="intro" style="margin:0 0 10px">' + T('about_txt') + '</p><button class="btn" data-act="tour">' + T('set_tour') + '</button></div>' + manualHTML() +
      '<div class="ver">OhmTone ' + APP_VERSION + '<br>Powered by Claude</div>');
  }
  function go(t) {
    tab = t; toneOff(); eqOff(); WZ = null; CST = []; PDIRECT = false;
    $$('#bnav button').forEach(function (b, i) { b.classList.toggle('on', b.dataset.tab === t); if (b.dataset.tab === t) $('.bn-ind').style.left = (i * 25) + '%'; });
    document.body.classList.toggle('home', t === 'tools');
    if (t === 'tools') viewTools(); else if (t === 'garage') { viewGarage(); loadComm(true); } else if (t === 'help') viewHelp(); else viewSettings();
  }

  /* ---------- téma, nyelv ---------- */
  function applyTheme() {
    document.documentElement.dataset.theme = S.theme;
    $('#themeBtn').innerHTML = ic(S.theme === 'dark' ? 'sun' : 'moon'); // azt mutatja, amire vált
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = S.theme === 'dark' ? '#0e1116' : '#f3f4f6';
  }
  function applyLang() {
    document.documentElement.lang = S.lang;
    document.title = 'OhmTone – ' + T('app_sub');
    $$('#bnav [data-tab]').forEach(function (b) { b.querySelector('.nl').textContent = T({ tools: 'nav_tools', garage: 'nav_garage', help: 'nav_help', settings: 'nav_set' }[b.dataset.tab]); });
    var sp = $('#splash .sp-sub'); if (sp) sp.textContent = T('app_sub');
    $('#langBtn').textContent = S.lang.toUpperCase();
    $('#langMenu').innerHTML = LANGS.map(function (l) { return '<button data-lang="' + l + '"' + (S.lang === l ? ' class="on"' : '') + '><b>' + l.toUpperCase() + '</b>' + L[l]._name + '</button>'; }).join('');
    showDate();
  }
  function showDate() {
    var d = new Date(), loc = T('_loc');
    var wd = d.toLocaleDateString(loc, { weekday: 'long' });
    var dt = S.lang === 'hu' ? d.getFullYear() + '. ' + d.toLocaleDateString(loc, { month: 'long' }) + ' ' + d.getDate() + '.'
      : d.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
    $('#today').innerHTML = '<span>' + esc(wd) + '</span><span>' + esc(dt) + '</span>';
  }
  function setLang(l) {
    S.lang = l; save(); applyLang(); closeLang();
    if (curId) { var y = window.scrollY; viewCalc(curId); window.scrollTo(0, y); } else go(tab);
  }
  function closeLang() { $('#langMenu').hidden = true; $('#langBtn').setAttribute('aria-expanded', 'false'); }

  /* ---------- események ---------- */

  /* ---------- üdvözlő bemutató (első indításkor, és a Beállításokból bármikor) ---------- */
  var TOUR = -1, TOUR_N = 4;
  function tourHTML() {
    var i = TOUR, last = i === TOUR_N - 1, art = ['', 'project', 'eq', 'sheet'][i];
    var h = '<div class="trcard" role="dialog" aria-modal="true" aria-labelledby="trh"><button class="trskip" data-tr="skip">' + T('tr_skip') + '</button>' +
      '<div class="trart">' + (i === 0 ? '<div class="lcd trlcd"><div class="l1"><span>OHMTONE</span><span>ST</span></div><div class="l2">♪ ♫ ♪</div></div>' : '<span class="trico">' + ic(art) + '</span>') + '</div>' +
      '<h2 id="trh">' + T('tr_' + (i + 1) + '_h') + '</h2><p>' + T('tr_' + (i + 1) + '_t') + '</p>';
    if (i === 0) h += '<div class="trlang">' + LANGS.map(function (l) { return '<button class="chip' + (S.lang === l ? ' on' : '') + '" data-trl="' + l + '">' + ((window.HI18N[l] || {})._name || l.toUpperCase()) + '</button>'; }).join('') + '</div>';
    if (i === 3) h += '<ul class="trlist">' + T('tr_4_list').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    h += '<div class="trdots">' + [0, 1, 2, 3].map(function (k) { return '<i' + (k === i ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
      '<div class="trbtns">' + (i > 0 ? '<button class="btn" data-tr="prev">' + T('tr_prev') + '</button>' : '<span></span>') +
      (last ? '<button class="btn ac" data-tr="plan">' + T('tr_plan') + '</button>' : '<button class="btn ac" data-tr="next">' + T('tr_next') + '</button>') + '</div>' +
      (last ? '<button class="trlook" data-tr="skip">' + T('tr_look') + '</button>' : '') + '</div>';
    return h;
  }
  function tourShow(i) {
    var el = $('#tour');
    if (!el) {
      el = document.createElement('div'); el.id = 'tour'; document.body.appendChild(el);
      var x0 = null;
      el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      el.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) tourShow(Math.max(0, Math.min(TOUR_N - 1, TOUR + (dx < 0 ? 1 : -1)))); });
    }
    TOUR = i; el.innerHTML = tourHTML(); el.hidden = false; document.body.classList.add('tropen');
    var f = $('[data-tr=next],[data-tr=plan]', el); if (f) try { f.focus({ preventScroll: true }); } catch (e) { /* régi böngésző */ }
  }
  function tourClose() {
    var el = $('#tour'); if (el) el.hidden = true;
    TOUR = -1; document.body.classList.remove('tropen'); S.tourDone = 1; save();
  }
  function tourClick(b) {
    if (b.dataset.trl) { S.lang = b.dataset.trl; save(); applyLang(); go(tab); tourShow(TOUR); return; }
    var a = b.dataset.tr;
    if (a === 'next') tourShow(TOUR + 1);
    else if (a === 'prev') tourShow(TOUR - 1);
    else if (a === 'skip') { tourClose(); syncNav(); }
    else if (a === 'plan') { tourClose(); openCalc('proj'); }
  }

  /* ---------- navigáció: belső verem + egyetlen „őr” bejegyzés a böngésző előzményeiben ----------
     A telefon Vissza gombja mindig egy lépést lép vissza az appon belül (varázsló kérdése, projekt → lista, nézet → előző nézet,
     fül → főoldal), és csak a főoldalon lép ki. Így az előzmények nem tudnak elcsúszni a fülváltásoktól. */
  var CST = [], ARMED = false, SKIPPOP = false, PDIRECT = false;
  function atRoot() { return !curId && tab === 'tools' && TOUR < 0; }
  function syncNav() {
    if (atRoot()) { if (ARMED) { ARMED = false; SKIPPOP = true; try { history.back(); } catch (e) { SKIPPOP = false; } } }
    else if (!ARMED) { try { history.pushState({ tunify: 1 }, ''); ARMED = true; } catch (e) { /* régi böngésző */ } }
  }
  function openCalc(id) { if (CST[CST.length - 1] !== id) CST.push(id); if (id === 'proj') PDIRECT = false; viewCalc(id); syncNav(); }
  // egy lépés vissza; false, ha már a főoldalon vagyunk
  function appBack() {
    if (TOUR >= 0) { if (TOUR > 0) tourShow(TOUR - 1); else tourClose(); return true; }
    if (!$('#langMenu').hidden) { closeLang(); return true; }
    if (curId === 'proj' && WZ) { if (WZ.step > 0) WZ.step--; else WZ = null; viewCalc('proj'); return true; }
    if (curId === 'proj' && S.c.proj.cur && !PDIRECT && !SHARED) { S.c.proj.cur = null; save(); viewCalc('proj'); return true; }
    if (curId) {
      CST.pop(); PDIRECT = false;
      if (CST.length && CALCS[CST[CST.length - 1]]) viewCalc(CST[CST.length - 1]); else { CST = []; go(tab); }
      return true;
    }
    if (tab === 'garage' && G.edit) { G.edit = null; viewGarage(true); return true; }
    if (tab !== 'tools') { go('tools'); return true; }
    return false;
  }
  function toIn(v) { return typeof v === 'number' ? String(v) : v; }
  document.addEventListener('click', function (e) {
    var pk = e.target.closest('[data-pick],[data-cbtn]');
    if (pk && G.edit) {
      if (pk.dataset.cbtn) { var bx = $('#sugg-' + pk.dataset.cbtn), wasOpen = bx && !bx.hidden; comboHide(); if (!wasOpen) comboShow(pk.dataset.cbtn, true); return; }
      var kd = pk.dataset.pick, iv = $('[data-combo="' + kd + '"]');
      G.edit[kd] = pk.dataset.v; if (iv) iv.value = pk.dataset.v; comboHide();
      if (kd === 'model') { if (autofill()) viewGarage(true); return; }
      if (kd === 'make') { var mi = $('[data-combo="model"]'); if (mi && mi.value && modelList(pk.dataset.v).indexOf(mi.value) < 0) { mi.value = ''; G.edit.model = ''; } setTimeout(function () { comboShow('model', true); }, 0); }
      return;
    }
    if (!e.target.closest('.combo-f')) comboHide();
    var co = e.target.closest('[data-copen]');
    if (co && tab === 'garage' && !curId) { G.copen = G.copen === co.dataset.copen ? null : co.dataset.copen; viewGarage(true); return; }
    var gt = e.target.closest('[data-gact],[data-gseg] [data-v],[data-star],[data-tag]');
    if (gt && tab === 'garage' && !curId) {
      if (gt.dataset.gact) garageClick(gt);
      else if (gt.dataset.star) { G.exp.stars = +gt.dataset.star; viewGarage(true); }
      else if (gt.dataset.tag) { var i = G.exp.tags.indexOf(gt.dataset.tag); if (i > -1) G.exp.tags.splice(i, 1); else if (G.exp.tags.length < 6) G.exp.tags.push(gt.dataset.tag); viewGarage(true); }
      else { G.exp[gt.parentNode.dataset.gseg] = gt.dataset.v; viewGarage(true); }
      return;
    }
    var pso = e.target.closest('[data-popen],[data-pseg] [data-v]');
    if (pso && curId === 'proj' && curProj()) {
      var yy2 = window.scrollY;
      if (pso.dataset.popen !== undefined) { var oi = +pso.dataset.popen; S.c.proj.open = S.c.proj.open === oi ? -1 : oi; }
      else pset(curProj(), pso.parentNode.dataset.pseg, pso.dataset.v);
      save(); viewCalc('proj'); window.scrollTo(0, yy2); return;
    }
    var go_ = e.target.closest('[data-gopen]');
    if (go_ && curId === 'guide') { var gs = cur(), gi = +go_.dataset.gopen; gs.open = gs.open === gi ? -1 : gi; save(); var yy0 = window.scrollY; viewCalc('guide'); window.scrollTo(0, yy0); var el0 = $('.gstep.open'); if (el0 && el0.getBoundingClientRect().top < 60) el0.scrollIntoView({ block: 'start' }); return; }
    var dw = e.target.closest('[data-dw]');
    if (dw) {
      var da = {}; try { da = JSON.parse(dw.dataset.da || '{}'); } catch (e4) { da = {}; }
      if (da.pos) da.pos = T('wp_' + da.pos); if (da.col) da.col = T(da.col);
      $$('.dwg.sel').forEach(function (x) { x.classList.remove('sel'); }); dw.classList.add('sel');
      var dt = $('#dtip'); if (dt) dt.innerHTML = '<div class="wtip ' + (dw.querySelector('.dw.pw') ? 'pw' : dw.querySelector('.dw.gn') ? 'gn' : dw.querySelector('.dw.rm') ? 'rm' : dw.querySelector('.dw.sg') ? 'sg' : 'sp') + '"><b>' + T('dw_' + dw.dataset.dw + '_t', da) + '</b><div>' + T('dw_' + dw.dataset.dw, da) + '</div></div>';
      return;
    }
    var dg = e.target.closest('[data-dgo]');
    if (dg && WIRE) { diagFromProj(dg.dataset.dgo, WIRE.p, WIRE.car); return; }
    var pq = e.target.closest('[data-pq]');
    if (pq && curId === 'proj' && curProj()) { quickSet(curProj(), pq.dataset.pq); save(); var yq = window.scrollY; viewCalc('proj'); window.scrollTo(0, yq); return; }
    var ub = e.target.closest('[data-uhelp],[data-urep]');
    if (ub) { uAct(ub); return; }
    var um = e.target.closest('[data-umore]');
    if (um) { UT.more[um.dataset.umore] = 1; reRender(); return; }
    var utp = e.target.closest('[data-utip]');
    if (utp) { UT.form = +utp.dataset.utip; reRender(); var ta = $('[data-ux=text]'); if (ta) ta.focus(); return; }
    var trb = e.target.closest('#tour [data-tr],#tour [data-trl]');
    if (trb) { tourClick(trb); return; }
    if (TOUR >= 0) return;
    var tam = e.target.closest('[data-tam]');
    if (tam && curId === 'dsp' && window.TTone) { var TTm = window.TTone; if (TONE_ST && TONE_ST.id === 'tamono') { TTm.stop(); tam.classList.remove('on'); } else { TTm.setVol(num(S.c.tone.vol) || 0.25); TTm.noise(0, false, 'tamono'); tam.classList.add('on'); } return; }
    var eqb = e.target.closest('[data-eqp],[data-eqf],[data-eqm],[data-fz],[data-fi],[data-eqsn],[data-eqcv],[data-eqcd]');
    if (eqb && curId === 'eq') { eqClick(eqb); return; }
    var tn = e.target.closest('[data-tn],[data-tnhold]');
    if (tn && curId === 'tone') { toneClick(tn); return; }
    var wz = e.target.closest('[data-wz]');
    if (wz && curId === 'proj' && WZ) { WZ.a[window.TTPL.QUESTIONS[WZ.step].k] = wz.dataset.wz; WZ.step++; viewCalc('proj'); return; }
    var wg = e.target.closest('[data-w]');
    if (wg && WIRE) { $$('.wiring .w.sel').forEach(function (x) { x.classList.remove('sel'); }); wg.classList.add('sel'); var wt = $('#wtip'); if (wt) wt.innerHTML = wireTip(+wg.dataset.w); return; }
    var lb = e.target.closest('#langBtn,[data-lang]');
    if (lb) { if (lb.id === 'langBtn') { var m = $('#langMenu'); m.hidden = !m.hidden; lb.setAttribute('aria-expanded', String(!m.hidden)); } else setLang(lb.dataset.lang); return; }
    if (!$('#langMenu').hidden) closeLang();
    var t = e.target.closest('[data-open],[data-goto],[data-tab],[data-seg] [data-v],[data-theme-seg] [data-v],[data-act],[data-sel],#back,#themeBtn');
    if (!t) return;
    if (t.dataset.open) { openCalc(t.dataset.open); return; }
    if (t.dataset.goto) { if (CST.length) CST[CST.length - 1] = t.dataset.goto; else CST.push(t.dataset.goto); viewCalc(t.dataset.goto); syncNav(); return; }
    if (t.dataset.tab) { go(t.dataset.tab); syncNav(); return; }
    if (t.id === 'back') { appBack(); syncNav(); return; }
    if (t.id === 'themeBtn') { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); if (tab === 'settings' && !curId) viewSettings(); else if (curId === 'box') CALCS.box.out(cur()); return; }
    if (t.parentNode.hasAttribute('data-theme-seg')) { S.theme = t.dataset.v; save(); applyTheme(); viewSettings(); return; }
        if (t.dataset.sel !== undefined) { cur().sel = +t.dataset.sel; save(); CALCS[curId].out(cur()); return; }
    if (t.dataset.act === 'example') {
      var c = CALCS[curId];
      if (c.exampleFn) c.exampleFn(cur()); else Object.keys(c.example).forEach(function (k) { cur()[k] = toIn(c.example[k]); });
      save(); viewCalc(curId); return;
    }
    if (t.dataset.act === 'bksave') { doBackup(); return; }
    if (t.dataset.act === 'pnew') { WZ = window.TTPL ? { step: 0, a: {}, mode: null } : null; if (!WZ) projNew(); viewCalc('proj'); return; }
    if (t.dataset.act === 'wzback') { if (WZ.mode === 'tpl') WZ.mode = null; else if (WZ.step > 0) WZ.step--; viewCalc('proj'); return; }
    if (t.dataset.act === 'wztpl') { WZ.mode = 'tpl'; viewCalc('proj'); return; }
    if (t.dataset.act === 'wzstart') { WZ = { step: 0, a: {}, mode: null }; viewCalc('proj'); return; }
    if (t.dataset.act === 'wzcancel') { WZ = null; viewCalc('proj'); return; }
    if (t.dataset.act === 'wzempty') { WZ = null; projNew(); viewCalc('proj'); return; }
    if (t.dataset.act === 'wzmake') { var TP = window.TTPL, ov = t.dataset.rec ? TP.recommend(WZ.a).ov : TP.byId(t.dataset.tpl).ov; var bud = t.dataset.rec && WZ.a.budget && WZ.a.budget !== 'high' ? T('wz_bv_' + WZ.a.budget) : ''; WZ = null; projNew(null, ov, t.dataset.tpl); if (bud) { curProj().cost.budget = bud; curProj().cost.cur = T('cur'); } S.c.proj.open = -1; save(); viewCalc('proj'); return; }
    if (t.dataset.act === 'tplok') { delete curProj().tpl; save(); var yt = window.scrollY; viewCalc('proj'); window.scrollTo(0, yt); return; }
    if (t.dataset.act === 'shimport') { importShared(); return; }
    if (t.dataset.act === 'utsend') { sendTip(); return; }
    if (t.dataset.act === 'utcancel') { UT.form = null; UT.text = ''; UT.product = ''; reRender(); return; }
    if (t.dataset.act === 'pshare') {
      var url = shareURL(curProj()), pm = $('#pmsg'), show = function (ok) { pm.innerHTML = MSG(ok ? 'ok' : 'info', T(ok ? 'sh_copied' : 'sh_manual')) + '<input class="shurl" readonly value="' + esc(url) + '">'; };
      if (navigator.share) { navigator.share({ title: 'OhmTone – ' + (curProj().name || T('pj_untitled')), url: url }).then(function () { show(true); }, function () { show(false); }); return; }
      try { navigator.clipboard.writeText(url).then(function () { show(true); }, function () { show(false); }); } catch (e3) { show(false); }
      return;
    }
    if (t.dataset.act === 'box2proj') {
      var bs = cur(), tp = (S.projects || []).filter(function (x) { return x.id === t.dataset.id; })[0], rb = CALCS.box.calc(bs);
      if (!tp || !(rb.vb > 0)) return;
      tp.sub.on = '1'; tp.sub.box = bs.type; tp.sub.vb = String(Math.round(rb.vb * 10) / 10); tp.sub.fb = bs.type === 'vented' ? String(bs.fbV) : ''; tp.sub.n = String(bs.n || '1');
      save(); $('#b2p').innerHTML = MSG('ok', T('bx_done', { n: esc(tp.name || T('pj_untitled')) })) + '<div class="row mt"><button class="btn sm ac" data-act="b2popen" data-id="' + tp.id + '">' + T('pj_open') + ' →</button></div>'; return;
    }
    if (t.dataset.act === 'b2popen') { S.c.proj.cur = t.dataset.id; S.c.proj.open = 3; save(); openCalc('proj'); PDIRECT = true; return; }
    if (t.dataset.act === 'popen') { S.c.proj.cur = t.dataset.id; S.c.proj.open = -1; save(); viewCalc('proj'); return; }
    if (t.dataset.act === 'pdup') { projNew((S.projects || []).filter(function (x) { return x.id === t.dataset.id; })[0]); viewCalc('proj'); return; }
    if (t.dataset.act === 'pdel') {
      if (!t.dataset.armed) { t.dataset.armed = '1'; t.textContent = T('reset_sure'); t.classList.add('ac'); return; }
      S.projects = S.projects.filter(function (x) { return x.id !== t.dataset.id; }); save(); viewCalc('proj'); return;
    }
    if (t.dataset.act === 'pback') { S.c.proj.cur = null; save(); viewCalc('proj'); return; }
    if (t.dataset.act === 'pcopy') {
      var txt = projText(curProj());
      try { navigator.clipboard.writeText(txt).then(function () { $('#pmsg').innerHTML = MSG('ok', T('ps_copied')); }, function () { $('#pmsg').innerHTML = MSG('err', T('ps_copy_fail')); }); } catch (e2) { $('#pmsg').innerHTML = MSG('err', T('ps_copy_fail')); }
      return;
    }
    if (t.dataset.act === 'pprint') { printProj(); return; }
    if (t.dataset.act === 'shprint') { printSheet(); return; }
    if (t.dataset.act === 'tour') { tourShow(0); syncNav(); return; }
    if (t.dataset.act === 'shcopy') {
      try { navigator.clipboard.writeText(sheetText()).then(function () { $('#shmsg').innerHTML = MSG('ok', T('ps_copied')); }, function () { $('#shmsg').innerHTML = MSG('err', T('ps_copy_fail')); }); } catch (e3) { $('#shmsg').innerHTML = MSG('err', T('ps_copy_fail')); }
      return;
    }
    if (t.dataset.act === 'greset') {
      if (!t.dataset.armed) { t.dataset.armed = '1'; t.textContent = T('reset_sure'); t.classList.add('ac'); return; }
      S.c.guide = { done: {}, open: 0 }; save(); viewCalc('guide'); return;
    }
    if (t.dataset.act === 'fillcar') {
      var ac = activeCar(), sp = cur(); if (!ac) return;
      var front = sp.pos !== 'rear', useAlt = !!t.dataset.alt, sz = useAlt ? (front ? ac.fAlt : ac.rAlt) : (front ? ac.front : ac.rear), dp = front ? ac.fDepth : ac.rDepth;
      if (sz && sz !== '-') sp.size = sz;
      sp.ring = useAlt ? String((front ? ac.fRing : ac.rRing) || '') : '';
      sp.depth = dp ? String(dp) : sp.depth; if (ac.huW) { sp.pw = String(ac.huW); sp.src = 'hu'; }
      save(); var yy = window.scrollY; viewCalc(curId); window.scrollTo(0, yy); return;
    }
    if (t.dataset.act === 'suggest') {
      var s = cur(), v = C.ventedSuggest({ fs: num(s.fs), qts: num(s.qts), vas: num(s.vas), n: num(s.n) || 1 });
      if (v.err) { var o = $('#out'); if (o) o.innerHTML = '<div class="card">' + MSG('err', T(v.err)) + '</div>'; return; }
      s.vbV = String(Math.round(v.vb * 10) / 10); s.fbV = String(Math.round(v.fb * 10) / 10); save(); viewCalc(curId); return;
    }
    if (t.dataset.act === 'reset') {
      if (!t.dataset.armed) { t.dataset.armed = '1'; t.textContent = T('reset_sure'); t.classList.add('ac'); return; }
      Object.keys(DEF).forEach(function (k) { if (k !== 'guide' && k !== 'proj') S.c[k] = clone(DEF[k]); }); save(); viewSettings(); return;
    }
    var seg = t.parentNode.dataset.seg;
    if (seg && curId) {
      cur()[seg] = t.dataset.v; if (curId === 'imp' || (curId === 'diag' && seg !== 'topic')) cur().sel = -1; save();
      var scroll = window.scrollY; viewCalc(curId); window.scrollTo(0, scroll);
    }
  });
  document.addEventListener('change', function (e) { var t = e.target; if (t.dataset.psel && curProj()) { pset(curProj(), t.dataset.psel, t.value); save(); var yy3 = window.scrollY; viewCalc('proj'); window.scrollTo(0, yy3); return; } if (t.id === 'bkfile' && t.files && t.files[0]) { doRestore(t.files[0]); t.value = ''; return; } if (t.dataset.gf) { G[t.dataset.gf] = t.value; if (t.dataset.gf === 'fMake') { G.fModel = ''; G.fYear = ''; } if (t.dataset.gf === 'fModel') G.fYear = ''; viewGarage(true); return; } if (t.dataset.gk && curId === 'guide') { var gd = cur().done; if (t.checked) gd[t.dataset.gk] = 1; else delete gd[t.dataset.gk]; save(); var yy1 = window.scrollY; viewCalc('guide'); window.scrollTo(0, yy1); return; } if (t.tagName === 'SELECT' && t.dataset.g && G.edit) { G.edit[t.dataset.g] = t.value; if (SIZE_F.indexOf(t.dataset.g) > -1) G.edit._manual = true; else if (t.dataset.g === 'yFrom' && autofill()) viewGarage(true); } });
  document.addEventListener('focusin', function (e) { if (e.target.dataset && e.target.dataset.combo && G.edit) comboShow(e.target.dataset.combo, !e.target.value); });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset.ux) { var uo = curId === 'guide' ? UT : G.exp; if (uo) uo[t.dataset.ux] = t.value; if (t.dataset.ux === 'text') { var uc = $('#ucnt'); if (uc) uc.textContent = t.value.length + '/500'; } return; }
    if (t.dataset.tnvol !== undefined && curId === 'tone') { cur().vol = t.value; save(); if (window.TTone) window.TTone.setVol(num(t.value)); var vv = $('#tnvolv'); if (vv) vv.textContent = Math.round(num(t.value) * 100) + '%'; return; }
    if (t.dataset.p && curId === 'proj' && curProj()) { pset(curProj(), t.dataset.p, t.value); if (t.dataset.p.indexOf('cost.') === 0 && !curProj().cost.cur) curProj().cost.cur = T('cur'); save(); projRefresh(); return; }
    if (t.dataset.g && G.edit) { G.edit[t.dataset.g] = t.value; if (SIZE_F.indexOf(t.dataset.g) > -1) G.edit._manual = true; if (t.dataset.combo) comboShow(t.dataset.combo);
      if (t.dataset.combo === 'model' && modelList(G.edit.make).some(function (m) { return m.toLowerCase() === t.value.trim().toLowerCase(); })) { clearTimeout(G.aft); G.aft = setTimeout(function () { if (autofill()) { viewGarage(true); } }, 600); }
      return; }
    if (t.dataset.gq) { G.q = t.value; clearTimeout(G.qt); G.qt = setTimeout(function () { viewGarage(true); var q = $('[data-gq]'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250); return; }
    if (!curId) return;
    if (t.dataset.k) { cur()[t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value; }
    else if (t.dataset.row !== undefined) { cur().d[+t.dataset.row] = t.value; }
    else return;
    save();
    // a chipek kijelölése kövesse a kézzel beírt értéket
    if (t.dataset.k) $$('[data-seg="' + t.dataset.k + '"] [data-v]').forEach(function (b) { b.classList.toggle('on', num(b.dataset.v) === num(t.value)); });
    CALCS[curId].out(cur());
  });
  // 3D döntés az eszközcsempéken (egér és ujj)
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tilt(e) {
    if (reduce || e.pointerType !== 'mouse') return; // érintésnél nem dönt (görgetésnél beragadt)
    var el = e.target.closest && e.target.closest('.tool'); if (!el) return;
    var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = 'rotateX(' + ((0.5 - y) * 14).toFixed(1) + 'deg) rotateY(' + ((x - 0.5) * 16).toFixed(1) + 'deg) translateZ(6px)';
    el.style.setProperty('--mx', (x * 100) + '%'); el.style.setProperty('--my', (y * 100) + '%'); el.style.setProperty('--glare', '1');
  }
  function untilt(e) { var el = e.target.closest && e.target.closest('.tool'); if (el) { el.style.transform = ''; el.style.setProperty('--glare', '0'); } }
  document.addEventListener('pointermove', tilt);
  document.addEventListener('pointerout', untilt);
  document.addEventListener('pointercancel', untilt);
  window.addEventListener('scroll', function () { $$('.tool').forEach(function (el) { el.style.transform = ''; el.style.setProperty('--glare', '0'); }); }, { passive: true });
  document.addEventListener('keydown', function (e) { if (TOUR >= 0 && e.key === 'Escape') { tourClose(); syncNav(); } });
  window.addEventListener('popstate', function () { if (SKIPPOP) { SKIPPOP = false; return; } ARMED = false; appBack(); syncNav(); });

  /* ---------- indulás ---------- */
  load(); applyTheme(); applyLang();
  $('#back').innerHTML = ic('back');
  $$('#bnav .ni').forEach(function (n) { n.innerHTML = ic(n.dataset.ic); });
  // megosztott terv a címben (#p=…): betöltés után a címből eltávolítjuk, hogy újratöltésre ne nyíljon meg újra
  function readHash() {
    var hm = /^#p=([^&]*)$/.exec(location.hash);
    if (!hm) return false;
    try { SHARED = /^[A-Za-z0-9_-]+$/.test(hm[1]) ? cleanShared(JSON.parse(b64d(hm[1]))) : null; } catch (e) { SHARED = null; }
    SHARED_BAD = !SHARED;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* régi böngésző */ }
    return true;
  }
  // ha egy régi index.html maradt fent, a később bevezetett modulokat magunk töltjük be
  [['TCARS', 'cars.js'], ['TTPL', 'templates.js'], ['TWire', 'wiring.js'], ['TTone', 'tone.js'], ['TDiag', 'diagrams.js'], ['TEQ', 'eq.js'], ['TMeter', 'meter.js']].forEach(function (m) {
    if (window[m[0]]) return;
    var sc = document.createElement('script'); sc.src = m[1] + '?v=' + APP_VERSION;
    sc.onload = function () { if (m[0] === 'TTone' && window.TTone) window.TTone.on(function (st) { TONE_ST = st; if (curId !== 'tone') return; $$('[data-tn]').forEach(function (b) { b.classList.toggle('on', !!st && b.dataset.tn === st.id); }); var f = $('#tnf'); if (f) f.textContent = toneLbl(st); }); };
    document.head.appendChild(sc);
  });
  var fromLink = readHash();
  go('tools');
  if (fromLink) openCalc('shared');
  else if (FRESH && !S.tourDone) setTimeout(function () { tourShow(0); syncNav(); }, 750);
  window.addEventListener('hashchange', function () { if (readHash()) { go('tools'); openCalc('shared'); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { toneOff(); if (window.TMeter && window.TMeter.running()) { eqOff(); if (curId === 'eq') viewCalc('eq'); } } });
  setInterval(showDate, 60000);
  setTimeout(function () { $('#splash').classList.add('out'); setTimeout(function () { $('#splash').remove(); }, 400); }, 700);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
  window.__tunify = { CALCS: CALCS, S: function () { return S; } };
})();
