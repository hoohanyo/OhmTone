/* OhmTone – autóhifi tervező · számítási motor
   Minden függvény tiszta: bemenet → eredmény objektum. Mértékegységek: metrikus. */
(function (root) {
  'use strict';
  var C_SOUND = 343;          // m/s, hangsebesség (20 °C) – időzítéshez
  var C_PORT = 344;           // m/s – reflexcső-számításhoz (Helmholtz)
  var RHO = { cu: 0.0175, cca: 0.028 };   // Ω·mm²/m

  function round(x, d) { var p = Math.pow(10, d || 0); return Math.round(x * p) / p; }

  /* ---------- LÁDA: zárt ---------- */
  // p: fs (Hz), qts, vas (L), n (db), qtc (cél)
  function sealed(p) {
    var n = p.n || 1, vas = p.vas * n, qtc = p.qtc;
    if (!(p.fs > 0 && p.qts > 0 && vas > 0)) return { err: 'e_ts' };
    if (qtc <= p.qts) return { err: 'e_qtc', ep: { qts: p.qts } };
    var alpha = Math.pow(qtc / p.qts, 2) - 1;
    var vb = vas / alpha;
    var fc = p.fs * qtc / p.qts;
    var a = 1 / (qtc * qtc) - 2;
    var f3 = fc * Math.sqrt((a + Math.sqrt(a * a + 4)) / 2);
    return { vb: vb, fc: fc, f3: f3, qtc: qtc, alpha: alpha };
  }
  function sealedFromVb(p) { // adott Vb → Qtc, Fc, F3
    var n = p.n || 1, vas = p.vas * n;
    var alpha = vas / p.vb;
    var qtc = p.qts * Math.sqrt(alpha + 1);
    var fc = p.fs * Math.sqrt(alpha + 1);
    var a = 1 / (qtc * qtc) - 2;
    var f3 = fc * Math.sqrt((a + Math.sqrt(a * a + 4)) / 2);
    return { vb: p.vb, fc: fc, f3: f3, qtc: qtc, alpha: alpha };
  }
  function sealedResp(fc, qtc, f) {
    var x = f / fc, re = 1 - x * x, im = x / qtc;
    return 20 * Math.log10((x * x) / Math.sqrt(re * re + im * im));
  }

  /* ---------- LÁDA: reflex ---------- */
  // Javasolt hangolás (Keele-féle közelítés, autóban jellemzően kicsit mélyebbre hangolnak)
  function ventedSuggest(p) {
    var n = p.n || 1, vas = p.vas * n;
    if (!(p.fs > 0 && p.qts > 0 && vas > 0)) return { err: 'e_ts' };
    var vb = 20 * Math.pow(p.qts, 3.3) * vas;
    var fb = 0.42 * p.fs * Math.pow(p.qts, -0.96);
    return { vb: vb, fb: fb };
  }
  // 4. rendű felüláteresztő, Ql veszteséggel (Small)
  function ventedResp(fs, qts, vasTot, vb, fb, f, ql) {
    ql = ql || 7;
    var h = fb / fs, al = vasTot / vb, sh = Math.sqrt(h);
    var a1 = (ql + h * qts) / (sh * ql * qts);
    var a2 = (h + (al + 1 + h * h) * qts * ql) / (h * ql * qts);
    var a3 = (h * ql + qts) / (sh * ql * qts);
    var x = f / Math.sqrt(fs * fb);           // normált frekvencia
    var x2 = x * x, x4 = x2 * x2;
    var re = x4 - a2 * x2 + 1, im = -a1 * x2 * x + a3 * x;
    return 20 * Math.log10(x4 / Math.sqrt(re * re + im * im));
  }
  function findF3(fn, lo, hi) {
    // ahol a görbe először eléri a -3 dB-t alulról (log skálán keres)
    var prev = lo, pv = fn(lo);
    if (pv >= -3) return lo;
    for (var f = lo * 1.01; f <= hi; f *= 1.01) {
      var v = fn(f);
      if (v >= -3) {
        var t = (-3 - pv) / (v - pv);
        return prev + t * (f - prev);
      }
      prev = f; pv = v;
    }
    return null;
  }
  function vented(p) {
    var n = p.n || 1, vasT = p.vas * n;
    if (!(p.fs > 0 && p.qts > 0 && vasT > 0 && p.vb > 0 && p.fb > 0)) return { err: 'e_missing' };
    var fn = function (f) { return ventedResp(p.fs, p.qts, vasT, p.vb, p.fb, f); };
    return { vb: p.vb, fb: p.fb, f3: findF3(fn, 5, 300) };
  }

  /* ---------- REFLEXCSŐ ---------- */
  // p: vb (L, nettó), fb (Hz), shape 'round'|'slot', d (cm) vagy w,h (cm), np (db), flare: 0 normál, 1 mindkét vég peremes
  function port(p) {
    var np = p.np || 1, area, de;
    if (p.shape === 'slot') { area = p.w * p.h; de = 2 * Math.sqrt(area / Math.PI); }
    else { area = Math.PI * p.d * p.d / 4; de = p.d; }
    if (!(area > 0 && p.vb > 0 && p.fb > 0)) return { err: 'e_port' };
    var k = p.shape === 'slot' ? (p.wallSlot ? 0.85 : 0.732) : 0.732;  // végkorrekció × egyenértékű átmérő
    var c2 = Math.pow(C_PORT * 100, 2) / (4 * Math.PI * Math.PI) / 1000; // cm, liter
    var len = c2 * area * np / (p.fb * p.fb * p.vb) - k * de;
    var vol = area * Math.max(len, 0) * np / 1000; // L
    var res = { area: area, areaTot: area * np, len: len, vol: vol, de: de };
    // ajánlott keresztmetszet (autóhifis ökölszabály ~ 12–16 in²/ft³ → kb. 2,7–3,6 cm²/L)
    res.areaMin = 2.7 * p.vb; res.areaGood = 3.6 * p.vb;
    if (p.sd > 0 && p.xmax > 0) {
      var vd = (p.sd / 1e4) * (p.xmax / 1000) * (p.ndrv || 1); // m³
      res.vel = vd * 2 * Math.PI * p.fb / (area * np / 1e4);  // m/s, becsült csúcs
    }
    if (len <= 0) res.warn = 'w_port_short';
    return res;
  }

  /* ---------- LÁDA MÉRETEI ---------- */
  // p: net (L, kívánt nettó), disp (L hangszóró kiszorítás/db), n, portVol (L), brace (L), t (mm), H, D (külső mm) → W
  function boxDims(p) {
    var t = p.t || 18, n = p.n || 1;
    var gross = p.net + (p.disp || 0) * n + (p.portVol || 0) + (p.brace || 0);
    var hi = p.H - 2 * t, di = p.D - 2 * t;
    if (!(hi > 0 && di > 0 && gross > 0)) return { err: 'e_dims' };
    var wi = gross * 1e6 / (hi * di);
    var W = wi + 2 * t;
    var res = { gross: gross, W: W, wi: wi, hi: hi, di: di, t: t,
      ext: p.H * p.D * W / 1e6 };
    res.cut = [
      { name: 'cut_fb', db: 2, a: W, b: p.H },
      { name: 'cut_tb', db: 2, a: W, b: p.D - 2 * t },
      { name: 'cut_sd', db: 2, a: p.D - 2 * t, b: p.H - 2 * t }
    ];
    if (p.dblFront) res.cut.push({ name: 'cut_dbl', db: 1, a: W, b: p.H });
    if (p.dblFront) res.note = 'n_dbl';
    return res;
  }


  /* ---------- HANGSZÓRÓK ---------- */
  // jellemző (tájékoztató) méretek: kivágás mm, beépítési mélység mm, ajánlott felüláteresztő Hz (mélyládával / nélküle)
  var SPK = [
    { id: '87', cm: '8,7', inch: '3,5"', cut: [78], depth: [35, 45], hpf: [150, 120] },
    { id: '100', cm: '10', inch: '4"', cut: [93], depth: [40, 55], hpf: [120, 100] },
    { id: '130', cm: '13', inch: '5,25"', cut: [118], depth: [45, 60], hpf: [90, 70] },
    { id: '165', cm: '16,5', inch: '6,5"', cut: [142], depth: [55, 70], hpf: [80, 50] },
    { id: '200', cm: '20', inch: '8"', cut: [184], depth: [75, 95], hpf: [60, 40] },
    { id: '4x6', cm: '10×15', inch: '4×6"', cut: [90, 140], depth: [45, 55], hpf: [120, 100] },
    { id: '5x7', cm: '13×18', inch: '5×7" / 6×8"', cut: [115, 165], depth: [55, 65], hpf: [90, 70] },
    { id: '6x9', cm: '15×23', inch: '6×9"', cut: [150, 222], depth: [75, 95], hpf: [70, 45] }
  ];
  function spkById(id) { for (var i = 0; i < SPK.length; i++) if (SPK[i].id === id) return SPK[i]; return null; }
  // p: size, depth (szabad mélység mm), hole (mért kerek lyuk mm)
  function spkFit(p) {
    var z = spkById(p.size); if (!z) return { err: 'e_missing' };
    var r = { z: z };
    if (p.depth > 0 && p.ring > 0) { p.depth += p.ring; r.withRing = p.depth; }
    if (p.depth > 0) {
      if (p.depth >= z.depth[1]) r.fit = 'ok';
      else if (p.depth >= z.depth[0]) r.fit = 'slim';
      else { r.fit = 'no'; r.spacer = Math.ceil((z.depth[0] - p.depth) / 5) * 5; }
    }
    if (p.hole > 0) {
      var c = z.cut[0];
      r.holeOk = z.cut.length === 1 ? p.hole >= c - 3 && p.hole <= c + 12 : null;
      r.holeBig = z.cut.length === 1 && p.hole > c + 12;
      r.fits = SPK.filter(function (q) { return q.cut.length === 1 && q.cut[0] <= p.hole + 3 && q.cut[0] >= p.hole - 30; }).map(function (q) { return q.id; });
    }
    return r;
  }
  // p: sens (dB/1W/1m), rms (W, hangszóró), pw (W, csatornánként), size, sub (bool), src 'hu'|'amp'
  function spkPower(p) {
    var z = spkById(p.size); if (!z) return { err: 'e_missing' };
    var r = { z: z, hpf: p.sub ? z.hpf[0] : z.hpf[1] };
    if (p.sens > 0 && p.pw > 0) {
      var pe = p.rms > 0 ? Math.min(p.pw, p.rms) : p.pw;
      r.spl1 = p.sens + 10 * Math.log10(pe);
      r.spl2 = r.spl1 + 3;
    }
    if (p.rms > 0 && p.pw > 0) r.ratio = p.pw / p.rms;
    if (p.src === 'hu' && p.sens > 0) r.quiet = p.sens < 88;
    return r;
  }


  /* ---------- AJTÓHANGOLÁS (csillapítás) ---------- */
  // jellemző felületek ajtónként (m²): külső lemez belső oldala, belső lemez, kárpit belső oldala
  var DOOR = { small: { outer: 0.35, inner: 0.30 }, mid: { outer: 0.45, inner: 0.38 }, large: { outer: 0.55, inner: 0.46 } };
  var LEVEL = { basic: { outer: 0.25, inner: 0, foam: 0 }, mid: { outer: 0.5, inner: 0.5, foam: 1 }, full: { outer: 0.75, inner: 1, foam: 1 } };
  // p: doors (db), size 'small'|'mid'|'large', level 'basic'|'mid'|'full', spk (hangszóróméret-azonosító)
  function doorKit(p) {
    var d = DOOR[p.size], l = LEVEL[p.level], n = p.doors;
    if (!d || !l || !(n > 0)) return { err: 'e_missing' };
    var waste = 1.15;
    var butyl = n * (d.outer * l.outer + d.inner * l.inner) * waste;
    var foam = n * d.inner * 0.9 * l.foam * waste;
    var z = spkById(p.spk) || spkById('165'), cut = z.cut.length === 1 ? Math.PI * (z.cut[0] + 12) : Math.PI * ((z.cut[0] + z.cut[1]) / 2 + 12);
    var strip = n * cut / 1000 * 1.1;
    return { butyl: butyl, sheets: Math.ceil(butyl / 0.25), foam: foam, strip: strip, rings: n, outerPct: l.outer * 100, innerPct: l.inner * 100 };
  }


  /* ---------- PROJEKT: egész rendszer kiértékelése ---------- */
  // amp: { r1, r2, r4 } névleges RMS 1/2/4 Ω-on (csatornánként vagy monóban); teljesítmény adott terhelésen (közelítés)
  function ampAt(amp, z) {
    var rated = [[1, amp.r1], [2, amp.r2], [4, amp.r4]].filter(function (x) { return x[1] > 0; });
    if (!rated.length || !(z > 0)) return 0;
    var lo = rated[0][0]; if (z < lo * 0.9) return -1; // a legkisebb névleges terhelés alatt: nem stabil
    var best = rated.filter(function (x) { return x[0] <= z * 1.1; }).pop() || rated[0];
    return best[1] * best[0] / Math.max(z, best[0]);
  }
  // p: projekt (számokká alakítva), car: aktív autó vagy null → { checks:[{lvl,k,a}], set:[{k,v,u}], parts:[{k,a}], ... }
  // józansági ellenőrzés: tipikus RMS-tartomány hangszóróméretenként (W)
  var RMS_RANGE = { '87': [10, 50], '100': [10, 60], '130': [20, 90], '165': [30, 150], '200': [50, 250], '4x6': [15, 60], '5x7': [25, 120], '6x9': [35, 200] };
  // p: a projectEval bemenete. Elírásokat és szélsőséges (pl. MAX/PEAK helyett beírt) értékeket keres.
  // err = lehetetlen érték (amíg ilyen van, nem adunk beállítási értéket), warn = szokatlan, ellenőrizni kell.
  function sanity(p) {
    var o = [];
    function bad(v, lo, hi) { return v < lo || v > hi; }
    function E(a) { o.push({ lvl: 'err', k: 'sn_bad', a: a }); }
    ['fr', 'rr'].forEach(function (pos) {
      var sp = p[pos]; if (!sp || (pos === 'rr' && !sp.on)) return;
      var rg = RMS_RANGE[sp.size];
      if (bad(sp.rms, 0, 5000)) E({ pos: pos, fk: 'f_srms', v: sp.rms });
      else if (rg && sp.rms > rg[1] * 1.2) o.push({ lvl: 'warn', k: 'sn_rms_hi', a: { pos: pos, v: sp.rms, hi: rg[1], size: sp.size } });
      else if (rg && sp.rms > 0 && sp.rms < rg[0] * 0.5) o.push({ lvl: 'warn', k: 'sn_rms_lo', a: { pos: pos, v: sp.rms, lo: rg[0], size: sp.size } });
      if (bad(sp.sens, 0, 130)) E({ pos: pos, fk: 'f_sens', v: sp.sens });
      else if (sp.sens > 0 && (sp.sens < 80 || sp.sens > 98)) o.push({ lvl: 'warn', k: 'sn_sens', a: { pos: pos, v: sp.sens } });
    });
    if (bad(p.hu.w, 0, 500)) E({ sec: 'hu', fk: 'f_huw', v: p.hu.w });
    else if (p.hu.w > 30) o.push({ lvl: 'warn', k: 'sn_hu_w', a: { v: p.hu.w } });
    if (p.sub && p.sub.on) {
      var n = p.sub.n || 1;
      if (bad(p.sub.rms, 0, 20000)) E({ sec: 'sub', fk: 'f_spkrms', v: p.sub.rms });
      else if (p.sub.rms > 3000) o.push({ lvl: 'warn', k: 'sn_sub_rms', a: { v: p.sub.rms } });
      else if (p.sub.rms > 0 && p.sub.rms < 50) o.push({ lvl: 'warn', k: 'sn_sub_rms_lo', a: { v: p.sub.rms } });
      if (bad(p.sub.sens, 0, 130)) E({ sec: 'sub', fk: 'f_sens', v: p.sub.sens });
      else if (p.sub.sens > 0 && (p.sub.sens < 75 || p.sub.sens > 98)) o.push({ lvl: 'warn', k: 'sn_sens', a: { sec: 'sub', v: p.sub.sens } });
      if (bad(p.sub.vb, 0, 2000)) E({ sec: 'sub', fk: 'f_vbnet', v: p.sub.vb });
      else if (p.sub.vb > 0 && (p.sub.vb / n < 5 || p.sub.vb / n > 250)) o.push({ lvl: 'warn', k: 'sn_vb', a: { v: p.sub.vb, n: n } });
      if (bad(p.sub.fb, 0, 500)) E({ sec: 'sub', fk: 'f_fb', v: p.sub.fb });
      else if (p.sub.box === 'vented' && p.sub.fb > 0 && (p.sub.fb < 20 || p.sub.fb > 70)) o.push({ lvl: 'warn', k: 'sn_fb', a: { v: p.sub.fb } });
    }
    [['amp1', ['r4', 'r2'], 600], ['amp2', ['r1', 'r2', 'r4'], 6000]].forEach(function (q) {
      var a = p[q[0]]; if (!a || (q[0] === 'amp2' && !a.on)) return;
      q[1].forEach(function (k) {
        var o2 = +k.slice(1);
        if (bad(a[k], 0, 50000)) E({ sec: q[0], fk: 'pj_rms_at', o: o2, v: a[k] });
        else if (a[k] > q[2]) o.push({ lvl: 'warn', k: q[0] === 'amp1' ? 'sn_amp1_hi' : 'sn_amp2_hi', a: { v: a[k], o: o2, hi: q[2] } });
      });
      // kisebb ohmon az erősítő többet ad – ha fordítva van, valószínűleg felcserélt mezők
      if (a.r2 > 0 && a.r4 > 0 && a.r2 < a.r4) o.push({ lvl: 'warn', k: 'sn_amp_ohm', a: { sec: q[0] } });
      if (a.r1 > 0 && a.r2 > 0 && a.r1 < a.r2) o.push({ lvl: 'warn', k: 'sn_amp_ohm', a: { sec: q[0] } });
    });
    if (bad(p.wire.len, 0, 50)) E({ sec: 'wire', fk: 'f_len', v: p.wire.len });
    else if (p.wire.len > 10) o.push({ lvl: 'warn', k: 'sn_len', a: { v: p.wire.len } });
    if (bad(p.wire.gnd, 0, 20)) E({ sec: 'wire', fk: 'f_gnd', v: p.wire.gnd });
    else if (p.wire.gnd > 1.5) o.push({ lvl: 'warn', k: 'sn_gnd', a: { v: p.wire.gnd } });
    return o;
  }
  function projectEval(p, car) {
    var ck = [], set = [], parts = [], outW = 0, ampsW = 0;
    function add(lvl, k, a) { ck.push({ lvl: lvl, k: k, a: a || {} }); }
    var san = sanity(p);
    san.forEach(function (c) { ck.push(c); });
    var spl = {}, sub = p.sub.on, need = 0, dsp = p.dsp || { on: false }, act = dsp.on && dsp.active && p.fr.type === 'comp', hp = {};
    // hangszórók (első, hátsó)
    ['fr', 'rr'].forEach(function (pos) {
      var sp = p[pos]; if (pos === 'rr' && !sp.on) return;
      var z = spkById(sp.size); if (!z) return;
      var front = pos === 'fr', P = front ? 'f' : 'r';
      parts.push({ k: front ? 'pt_front' : 'pt_rear', a: { n: sp.brand || '', s: sp.size, t: sp.type } });
      if (car) {
        var cSize = front ? car.front : car.rear, cAlt = front ? car.fAlt : car.rAlt, dep = front ? car.fDepth : car.rDepth, ring = front ? car.fRing : car.rRing;
        var viaAlt = cAlt && sp.size === cAlt;
        if (cSize && cSize !== '-' && sp.size !== cSize && !viaAlt) add('warn', 'pc_size_mismatch', { pos: pos, car: cSize, alt: cAlt || '' });
        if (viaAlt) { add('info', 'pc_adapter', { pos: pos, ring: ring || '' }); parts.push({ k: 'pt_adapter', a: { s: sp.size } }); }
        if (dep > 0) {
          var f = spkFit({ size: sp.size, depth: dep, ring: viaAlt ? ring : 0 });
          add(f.fit === 'ok' ? 'ok' : f.fit === 'slim' ? 'warn' : 'err', 'pc_fit_' + f.fit, { pos: pos, mm: f.spacer || '' });
        }
      }
      var pw = sp.src === 'amp' ? Math.max(ampAt(p.amp1, sp.ohm), 0) : p.hu.w;
      if (sp.src === 'amp') { need += front && act ? 4 : 2; outW += pw * 2; }
      var r = spkPower({ size: sp.size, sens: sp.sens, rms: sp.rms, pw: pw, sub: sub, src: sp.src });
      if (sp.src === 'amp' && !(p.amp1.r4 > 0 || p.amp1.r2 > 0)) add('todo', 'pc_amp_missing', { pos: pos });
      else if (sp.src === 'amp' && !(pw > 0)) add('err', 'pc_amp_unstable', { pos: pos, o: sp.ohm });
      else if (!(sp.rms > 0) || !(sp.sens > 0)) add('todo', 'pc_spk_missing', { pos: pos });
      else if (r.quiet) add('warn', 'pc_quiet', { pos: pos });
      else if (r.ratio > 1.5) add('warn', 'pc_over', { pos: pos, w: Math.round(pw), r: sp.rms });
      else if (r.ratio && sp.src === 'amp' && r.ratio < 0.5) add('warn', 'pc_under', { pos: pos, w: Math.round(pw), r: sp.rms });
      else if (r.ratio) add('ok', 'pc_pow_ok', { pos: pos, w: Math.round(pw), r: sp.rms });
      hp[pos] = r.hpf;
      // várható legnagyobb hangerő elöl: érzékenység + teljesítmény (a hangszóró RMS-éig) + 3 dB a két hangszóróra
      if (front && sp.sens > 0 && pw > 0) spl.front = Math.round(sp.sens + 10 * Math.log10(sp.rms > 0 ? Math.min(pw, sp.rms) : pw) + 3);
      set.push({ k: front ? 'st_hpf_front' : 'st_hpf_rear', v: r.hpf, u: 'Hz' });
      if (sp.src === 'amp' && pw > 0) set.push({ k: front ? 'st_gain_front' : 'st_gain_rear', v: Math.sqrt(pw * sp.ohm), u: 'V AC' });
      if (sp.type === 'comp' && !(front && act)) set.push({ k: front ? 'st_tw_front' : 'st_tw_rear', v: '3–3,5', u: 'kHz' });
    });
    if (need && p.amp1.ch < need) add('err', 'pc_channels', { need: need, have: p.amp1.ch });
    if (need) { parts.push({ k: 'pt_amp1', a: { n: p.amp1.name || '', ch: p.amp1.ch } }); ampsW += outW / p.amp1.eff; }
    // mélyláda
    var subW = 0;
    if (sub) {
      var imp = impedance({ n: p.sub.n, coils: p.sub.coils, ohm: p.sub.ohm }), best = null;
      (imp.list || []).forEach(function (o) { var w = ampAt(p.amp2, o.z); if (w > 0 && (!best || w > best.w)) best = { z: o.z, w: w, o: o }; });
      parts.push({ k: 'pt_sub', a: { n: p.sub.brand || '', c: p.sub.n } });
      parts.push({ k: p.sub.box === 'vented' ? 'pt_box_v' : 'pt_box_s', a: { vb: p.sub.vb || '', fb: p.sub.fb || '' } });
      if (!(p.amp2.r1 > 0 || p.amp2.r2 > 0 || p.amp2.r4 > 0)) add('todo', 'pc_sub_amp_missing', {});
      else if (!best) add('err', 'pc_sub_noamp', {});
      else {
        subW = best.w; ampsW += subW / p.amp2.eff;
        // mélyláda: érzékenység (ha nincs megadva, jellemző 86 dB) + teljesítmény + több hangszóró + az utastér mélyerősítése (~10 dB 40 Hz körül)
        var sPw = p.sub.rms > 0 ? Math.min(subW, p.sub.rms * p.sub.n) : subW;
        spl.sub = Math.round((p.sub.sens > 0 ? p.sub.sens : 86) + 10 * Math.log10(sPw) + 10 * Math.log10(p.sub.n) + 10);
        spl.subAssumed = !(p.sub.sens > 0);
        parts.push({ k: 'pt_amp2', a: { n: p.amp2.name || '' } });
        add('info', 'pc_sub_wiring', { z: best.z, g: best.o.groups, k: best.o.inGroup, coil: best.o.coil || '', n: p.sub.n });
        var m = ampMatch({ ampRms: best.w, spkRms: p.sub.rms, n: p.sub.n });
        if (m.err) add('todo', 'pc_sub_rms_missing', {});
        if (!m.err) add(m.lvl === 'warn' ? 'warn' : 'ok', 'pc_sub_' + (m.ratio < 0.75 ? 'low' : m.ratio > 1.5 ? 'high' : 'ok'), { w: Math.round(best.w), r: Math.round(m.tot), pct: Math.round(m.ratio * 100) });
        set.push({ k: 'st_lpf', v: 80, u: 'Hz' });
        if (p.sub.box === 'vented' && p.sub.fb > 0) set.push({ k: 'st_subsonic', v: Math.round(p.sub.fb - 6), u: 'Hz' });
        set.push({ k: 'st_gain_sub', v: Math.sqrt(best.w * best.z), u: 'V AC' });
      }
      if (!(p.sub.vb > 0)) add('todo', 'pc_box_tip', {});
    }
    // bemenetek
    var inputs = (need ? need / 2 : 0) + (sub && subW ? 1 : 0);
    if (inputs && dsp.on) add('info', 'pc_dsp_in', {});
    else if (inputs && !p.hu.rca) { add('info', 'pc_loc', { need: inputs }); parts.push({ k: 'pt_loc', a: {} }); }
    else if (inputs > p.hu.rca) add('warn', 'pc_rca', { need: inputs, have: p.hu.rca });
    if (inputs) parts.push({ k: 'pt_rca', a: { n: inputs } });
    // áram, kábel, biztosíték
    var I = 0, wire = null;
    if (ampsW > 0) {
      wire = powerWire({ watt: ampsW, eff: 1, volt: 13.8, len: p.wire.len, gnd: p.wire.gnd, mat: p.wire.mat, drop: 0.5 });
      I = wire.I;
      if (wire.cable) { parts.push({ k: 'pt_power', a: { mm: wire.cable.mm, awg: wire.cable.awg, len: p.wire.len, mat: p.wire.mat } }); parts.push({ k: 'pt_fuse', a: { a: wire.fuse } }); parts.push({ k: 'pt_ground', a: { mm: wire.cable.mm } }); parts.push({ k: 'pt_remote', a: {} }); }
      else add('err', 'pc_wire_big', {});
      if (wire.big3) add('warn', 'pc_big3', { i: Math.round(I) });
      if (p.amp1.ch && need && p.amp2.on && sub) parts.push({ k: 'pt_dist', a: {} });
    }
    // csillapítás
    var dk = doorKit({ doors: p.damp.doors, size: p.damp.size || 'mid', level: p.damp.level, spk: p.fr.size });
    if (p.damp.level !== 'none' && !dk.err) parts.push({ k: 'pt_damp', a: { b: Math.round(dk.butyl * 100) / 100, s: dk.sheets, st: Math.round(dk.strip * 10) / 10, r: dk.rings } });
    else if (p.damp.level === 'none') add('info', 'pc_nodamp', {});
    // DSP: csatornakiosztás (kimenetenként egy hangszóró vagy a mélyláda)
    var dch = null;
    if (dsp.on) {
      dch = [];
      var subsonic = p.sub.box === 'vented' && p.sub.fb > 0 ? Math.round(p.sub.fb - 6) : 0;
      if (act) {
        dch.push({ pos: 'fl', role: 'mid', hp: hp.fr || 80, lp: 3500 }, { pos: 'fr', role: 'mid', hp: hp.fr || 80, lp: 3500 },
          { pos: 'fl', role: 'tw', hp: 3500, lp: 0 }, { pos: 'fr', role: 'tw', hp: 3500, lp: 0 });
      } else dch.push({ pos: 'fl', role: 'full', hp: hp.fr || 80, lp: 0 }, { pos: 'fr', role: 'full', hp: hp.fr || 80, lp: 0 });
      if (p.rr.on) dch.push({ pos: 'rl', role: 'full', hp: hp.rr || 80, lp: 0 }, { pos: 'rr', role: 'full', hp: hp.rr || 80, lp: 0 });
      if (sub) dch.push({ pos: 'sub', role: 'sub', hp: subsonic, lp: 80 });
      dch.forEach(function (c, i) { c.n = i + 1; });
      if (dch.length > dsp.out) add('err', 'pc_dsp_out', { need: dch.length, have: dsp.out });
      else add('ok', 'pc_dsp_ok', { need: dch.length, have: dsp.out });
      if (act && p.fr.src !== 'amp') add('err', 'pc_dsp_act_hu', {});
      parts.push({ k: 'pt_dsp', a: { n: dsp.out } });
    }
    // költségkeret
    var cost = null, ck2 = p.cost || {};
    var CK = ['hu', 'fr', 'rr', 'sub', 'box', 'amp1', 'amp2', 'dsp', 'wire', 'damp', 'other'], tot = 0, any = false;
    CK.forEach(function (k) { var v = ck2[k]; if (v > 0) { tot += v; any = true; } });
    if (any || ck2.budget > 0) {
      cost = { total: tot, budget: ck2.budget > 0 ? ck2.budget : 0 };
      if (cost.budget && tot > cost.budget) add('warn', 'pc_cost_over', { t: tot, b: cost.budget, d: tot - cost.budget });
      else if (cost.budget && any) add('ok', 'pc_cost_ok', { t: tot, b: cost.budget, r: cost.budget - tot });
    }
    var lv = { err: 0, warn: 1, todo: 2, info: 3, ok: 4 };
    ck.sort(function (a, b) { return lv[a.lvl] - lv[b.lvl]; });
    // piros (lehetetlen) érték esetén nem adunk beállítási értéket, mert azok hibás alapra épülnének
    var blocked = san.some(function (c) { return c.lvl === 'err'; });
    if (blocked) { set = []; dch = null; }
    return { checks: ck, set: set, parts: parts, I: I, wire: wire, outW: outW + subW, damp: dk, dsp: dch, cost: cost, spl: blocked ? {} : spl, blocked: blocked };
  }

  /* ---------- IMPEDANCIA ---------- */
  function ser(arr) { return arr.reduce(function (a, b) { return a + b; }, 0); }
  function par(arr) { return 1 / arr.reduce(function (a, b) { return a + 1 / b; }, 0); }
  // p: n (hangszóró db), coils (1|2), ohm (tekercsenként)
  function impedance(p) {
    var n = p.n, coils = p.coils, r = p.ohm, out = [];
    if (!(n >= 1 && r > 0)) return { err: 'e_missing' };
    var per = coils === 2
      ? [{ z: 2 * r, how: 'ser' }, { z: r / 2, how: 'par' }]
      : [{ z: r, how: '' }];
    per.forEach(function (pc) {
      if (n === 1) { out.push({ z: pc.z, coil: pc.how, groups: 1, inGroup: 1 }); return; }
      // csoportok: g csoport, csoportonként k hangszóró sorosan, a csoportok párhuzamosan
      for (var g = 1; g <= n; g++) {
        if (n % g) continue;
        var k = n / g;
        var z = par(new Array(g).fill(ser(new Array(k).fill(pc.z))));
        out.push({ z: z, coil: pc.how, groups: g, inGroup: k });
      }
    });
    out.forEach(function (o) { o.z = round(o.z, 3); });
    out.sort(function (a, b) { return a.z - b.z; });
    // azonos ohm + leírás duplikátum szűrés
    var seen = {}, uniq = [];
    out.forEach(function (o) { var key = o.z + '|' + o.groups + '|' + o.coil; if (!seen[key]) { seen[key] = 1; uniq.push(o); } });
    return { list: uniq, coilZ: per.map(function (x) { return x.z; }) };
  }

  /* ---------- ERŐSÍTŐ ILLESZTÉS ---------- */
  // p: ampRms (W, a végső terhelésen), spkRms (W/db), n
  function ampMatch(p) {
    if (!(p.ampRms > 0 && p.spkRms > 0 && p.n >= 1)) return { err: 'e_missing' };
    var tot = p.spkRms * p.n, ratio = p.ampRms / tot, per = p.ampRms / p.n, lvl, txt;
    if (ratio < 0.5) { lvl = 'warn'; txt = 'am_low'; }
    else if (ratio < 0.75) { lvl = 'ok2'; txt = 'am_edge'; }
    else if (ratio <= 1.5) { lvl = 'ok'; txt = 'am_good'; }
    else if (ratio <= 2) { lvl = 'ok2'; txt = 'am_plenty'; }
    else { lvl = 'warn'; txt = 'am_over'; }
    return { tot: tot, ratio: ratio, per: per, lvl: lvl, txt: txt };
  }

  /* ---------- TÁPKÁBEL ÉS BIZTOSÍTÉK ---------- */
  var CABLES = [ // mm², AWG megfelelő, terhelhetőség autós vezetékre (közelítő, A)
    { mm: 6, awg: '10 AWG', amp: 40 }, { mm: 10, awg: '8 AWG', amp: 60 }, { mm: 16, awg: '6 AWG', amp: 80 },
    { mm: 20, awg: '4 AWG', amp: 100 }, { mm: 25, awg: '4 AWG', amp: 120 }, { mm: 35, awg: '2 AWG', amp: 150 },
    { mm: 50, awg: '1/0 AWG', amp: 200 }, { mm: 70, awg: '2/0 AWG', amp: 250 }, { mm: 95, awg: '3/0 AWG', amp: 300 }
  ];
  var FUSES = [20, 25, 30, 40, 50, 60, 80, 100, 125, 150, 175, 200, 250, 300, 400];
  // p: watt (összes RMS kimenet), eff (0-1), volt, len (m, tápkábel), gnd (m, testkábel), mat 'cu'|'cca', drop (V megengedett)
  function powerWire(p) {
    if (!(p.watt > 0 && p.eff > 0 && p.len > 0)) return { err: 'e_missing' };
    var v = p.volt || 13.8, I = p.watt / (p.eff * v);
    var rho = RHO[p.mat] || RHO.cu, ltot = p.len + (p.gnd || 0.5), drop = p.drop || 0.5;
    var aMin = I * rho * ltot / drop;
    var cab = null, i;
    for (i = 0; i < CABLES.length; i++) {
      var c = CABLES[i], cap = c.amp * (p.mat === 'cca' ? 0.75 : 1);
      if (c.mm >= aMin && cap >= I) { cab = c; break; }
    }
    var res = { I: I, aMin: aMin, cable: cab, ltot: ltot };
    if (cab) {
      res.dropReal = I * rho * ltot / cab.mm;
      res.capReal = cab.amp * (p.mat === 'cca' ? 0.75 : 1);
      // biztosíték: ≥ áramfelvétel, de ≤ a kábel terhelhetősége
      var fuse = null;
      for (i = 0; i < FUSES.length; i++) if (FUSES[i] >= I * 1.1) { fuse = FUSES[i]; break; }
      if (fuse && fuse > res.capReal) {
        // ha a kábel nem bírja a szükséges biztosítékot, lépj egy kábellel feljebb
        for (var j = CABLES.indexOf(cab) + 1; j < CABLES.length; j++) {
          var cc = CABLES[j], cp = cc.amp * (p.mat === 'cca' ? 0.75 : 1);
          if (cp >= fuse) { cab = cc; res.cable = cc; res.capReal = cp; res.dropReal = I * rho * ltot / cc.mm; res.upsized = true; break; }
        }
      }
      res.fuse = fuse;
    }
    res.big3 = I > 100;
    return res;
  }

  /* ---------- PASSZÍV KERESZTVÁLTÓ ---------- */
  var E12 = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  function nearestE12(x) {
    if (!(x > 0)) return x;
    var dec = Math.pow(10, Math.floor(Math.log10(x))), best = null;
    [dec / 10, dec, dec * 10].forEach(function (d) { E12.forEach(function (e) { var v = e * d; if (best === null || Math.abs(Math.log(v / x)) < Math.abs(Math.log(best / x))) best = v; }); });
    return best;
  }
  // p: f (Hz), r (Ω), type '1'|'bw2'|'lr2'
  function crossover(p) {
    if (!(p.f > 0 && p.r > 0)) return { err: 'e_missing' };
    var w = 2 * Math.PI * p.f, C, L;
    if (p.type === '1') { C = 1 / (w * p.r); L = p.r / w; }
    else if (p.type === 'lr2') { C = 1 / (2 * w * p.r); L = 2 * p.r / w; }
    else { C = 1 / (Math.SQRT2 * w * p.r); L = Math.SQRT2 * p.r / w; }
    var cuF = C * 1e6, lmH = L * 1e3;
    return { C: cuF, L: lmH, Ce12: nearestE12(cuF), order: p.type === '1' ? 1 : 2,
      slope: p.type === '1' ? 6 : 12, polarity: p.type === 'lr2' ? 'xo_pol_lr2' : (p.type === 'bw2' ? 'xo_pol_bw2' : '') };
  }

  /* ---------- DSP KÉSLELTETÉS ---------- */
  // p: list [{name, cm}], fsr (mintavétel Hz)
  function timeAlign(p) {
    var arr = p.list.filter(function (x) { return x.cm > 0; });
    if (!arr.length) return { err: 'e_dist' };
    var max = Math.max.apply(null, arr.map(function (x) { return x.cm; }));
    return { max: max, list: arr.map(function (x) {
      var dcm = max - x.cm, ms = dcm / 100 / C_SOUND * 1000;
      return { name: x.name, cm: x.cm, dcm: dcm, ms: ms, smp: Math.round(ms / 1000 * (p.fsr || 48000)) };
    }) };
  }

  /* ---------- GAIN BEÁLLÍTÁS ---------- */
  // p: watt (W, csatornánként/terhelésen), ohm
  function gain(p) {
    if (!(p.watt > 0 && p.ohm > 0)) return { err: 'e_missing' };
    var v = Math.sqrt(p.watt * p.ohm);
    return { v: v, v80: Math.sqrt(p.watt * 0.8 * p.ohm) };
  }

  var api = { sealed: sealed, sealedFromVb: sealedFromVb, sealedResp: sealedResp, ventedSuggest: ventedSuggest,
    ventedResp: ventedResp, vented: vented, findF3: findF3, port: port, boxDims: boxDims, impedance: impedance,
    ampMatch: ampMatch, powerWire: powerWire, crossover: crossover, nearestE12: nearestE12, timeAlign: timeAlign,
    gain: gain, SPK: SPK, spkFit: spkFit, spkPower: spkPower, doorKit: doorKit, projectEval: projectEval, sanity: sanity, ampAt: ampAt, CABLES: CABLES, FUSES: FUSES, round: round };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HCalc = api;
})(this);
