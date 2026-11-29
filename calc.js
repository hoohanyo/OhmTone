/* Tunify – autóhifi tervező · számítási motor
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
    { id: '5x7', cm: '13×18', inch: '5×7"', cut: [115, 165], depth: [55, 65], hpf: [90, 70] },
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
    gain: gain, SPK: SPK, spkFit: spkFit, spkPower: spkPower, doorKit: doorKit, CABLES: CABLES, FUSES: FUSES, round: round };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HCalc = api;
})(this);
