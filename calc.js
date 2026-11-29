/* Hangtér – autóhifi tervező · számítási motor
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
    if (!(p.fs > 0 && p.qts > 0 && vas > 0)) return { err: 'Hiányzó paraméter (Fs, Qts, Vas).' };
    if (qtc <= p.qts) return { err: 'A cél Qtc nagyobb kell legyen, mint a hangszóró Qts értéke (' + p.qts + ').' };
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
    if (!(p.fs > 0 && p.qts > 0 && vas > 0)) return { err: 'Hiányzó paraméter (Fs, Qts, Vas).' };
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
    if (!(p.fs > 0 && p.qts > 0 && vasT > 0 && p.vb > 0 && p.fb > 0)) return { err: 'Hiányzó paraméter.' };
    var fn = function (f) { return ventedResp(p.fs, p.qts, vasT, p.vb, p.fb, f); };
    return { vb: p.vb, fb: p.fb, f3: findF3(fn, 5, 300) };
  }

  /* ---------- REFLEXCSŐ ---------- */
  // p: vb (L, nettó), fb (Hz), shape 'round'|'slot', d (cm) vagy w,h (cm), np (db), flare: 0 normál, 1 mindkét vég peremes
  function port(p) {
    var np = p.np || 1, area, de;
    if (p.shape === 'slot') { area = p.w * p.h; de = 2 * Math.sqrt(area / Math.PI); }
    else { area = Math.PI * p.d * p.d / 4; de = p.d; }
    if (!(area > 0 && p.vb > 0 && p.fb > 0)) return { err: 'Hiányzó adat a csőhöz.' };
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
    if (len <= 0) res.warn = 'A cső túl rövid lett: kisebb keresztmetszet vagy nagyobb láda kell.';
    return res;
  }

  /* ---------- LÁDA MÉRETEI ---------- */
  // p: net (L, kívánt nettó), disp (L hangszóró kiszorítás/db), n, portVol (L), brace (L), t (mm), H, D (külső mm) → W
  function boxDims(p) {
    var t = p.t || 18, n = p.n || 1;
    var gross = p.net + (p.disp || 0) * n + (p.portVol || 0) + (p.brace || 0);
    var hi = p.H - 2 * t, di = p.D - 2 * t;
    if (!(hi > 0 && di > 0 && gross > 0)) return { err: 'Adj meg érvényes magasságot és mélységet.' };
    var wi = gross * 1e6 / (hi * di);
    var W = wi + 2 * t;
    var res = { gross: gross, W: W, wi: wi, hi: hi, di: di, t: t,
      ext: p.H * p.D * W / 1e6 };
    res.cut = [
      { name: 'Előlap és hátlap', db: 2, a: W, b: p.H },
      { name: 'Teteje és alja', db: 2, a: W, b: p.D - 2 * t },
      { name: 'Oldallapok', db: 2, a: p.D - 2 * t, b: p.H - 2 * t }
    ];
    if (p.dblFront) res.cut.push({ name: 'Dupla előlap (rétegelt)', db: 1, a: W, b: p.H });
    if (p.dblFront) res.note = 'A dupla előlap kifelé vastagít, a belső térfogatot nem változtatja.';
    return res;
  }

  /* ---------- IMPEDANCIA ---------- */
  function ser(arr) { return arr.reduce(function (a, b) { return a + b; }, 0); }
  function par(arr) { return 1 / arr.reduce(function (a, b) { return a + 1 / b; }, 0); }
  // p: n (hangszóró db), coils (1|2), ohm (tekercsenként)
  function impedance(p) {
    var n = p.n, coils = p.coils, r = p.ohm, out = [];
    if (!(n >= 1 && r > 0)) return { err: 'Hiányzó adat.' };
    var per = coils === 2
      ? [{ z: 2 * r, how: 'tekercsek sorosan' }, { z: r / 2, how: 'tekercsek párhuzamosan' }]
      : [{ z: r, how: '' }];
    per.forEach(function (pc) {
      if (n === 1) { out.push({ z: pc.z, desc: coils === 2 ? 'A két tekercs ' + (pc.how.indexOf('soros') > -1 ? 'sorosan' : 'párhuzamosan') : 'Egyetlen tekercs', coil: pc.how, groups: 1, inGroup: 1 }); return; }
      // csoportok: g csoport, csoportonként k hangszóró sorosan, a csoportok párhuzamosan
      for (var g = 1; g <= n; g++) {
        if (n % g) continue;
        var k = n / g;
        var z = par(new Array(g).fill(ser(new Array(k).fill(pc.z))));
        var d;
        if (g === 1) d = 'Mind sorosan';
        else if (k === 1) d = 'Mind párhuzamosan';
        else d = g + ' csoport párhuzamosan, csoportonként ' + k + ' sorosan';
        out.push({ z: z, desc: d, coil: pc.how, groups: g, inGroup: k });
      }
    });
    out.forEach(function (o) { o.z = round(o.z, 3); });
    out.sort(function (a, b) { return a.z - b.z; });
    // azonos ohm + leírás duplikátum szűrés
    var seen = {}, uniq = [];
    out.forEach(function (o) { var key = o.z + '|' + o.desc + '|' + o.coil; if (!seen[key]) { seen[key] = 1; uniq.push(o); } });
    return { list: uniq, coilZ: per.map(function (x) { return x.z; }) };
  }

  /* ---------- ERŐSÍTŐ ILLESZTÉS ---------- */
  // p: ampRms (W, a végső terhelésen), spkRms (W/db), n
  function ampMatch(p) {
    if (!(p.ampRms > 0 && p.spkRms > 0 && p.n >= 1)) return { err: 'Hiányzó adat.' };
    var tot = p.spkRms * p.n, ratio = p.ampRms / tot, per = p.ampRms / p.n, lvl, txt;
    if (ratio < 0.5) { lvl = 'warn'; txt = 'Kevés teljesítmény. Nagy hangerőn az erősítő hamar torzít (klippel), ez a hangszórót is veszélyezteti.'; }
    else if (ratio < 0.75) { lvl = 'ok2'; txt = 'Használható, de az erősítő a határán fog járni. Óvatosan a gainnel.'; }
    else if (ratio <= 1.5) { lvl = 'ok'; txt = 'Jó párosítás. Van tartalék, és a hangszóró sem kap túl sokat.'; }
    else if (ratio <= 2) { lvl = 'ok2'; txt = 'Bőven van teljesítmény. Akkor rendben van, ha a gaint pontosan állítod be.'; }
    else { lvl = 'warn'; txt = 'Túl erős az erősítő. Rossz gain-állásnál könnyen leég a tekercs.'; }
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
    if (!(p.watt > 0 && p.eff > 0 && p.len > 0)) return { err: 'Hiányzó adat.' };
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
    if (!(p.f > 0 && p.r > 0)) return { err: 'Hiányzó adat.' };
    var w = 2 * Math.PI * p.f, C, L;
    if (p.type === '1') { C = 1 / (w * p.r); L = p.r / w; }
    else if (p.type === 'lr2') { C = 1 / (2 * w * p.r); L = 2 * p.r / w; }
    else { C = 1 / (Math.SQRT2 * w * p.r); L = Math.SQRT2 * p.r / w; }
    var cuF = C * 1e6, lmH = L * 1e3;
    return { C: cuF, L: lmH, Ce12: nearestE12(cuF), order: p.type === '1' ? 1 : 2,
      slope: p.type === '1' ? 6 : 12, polarity: p.type === 'lr2' ? 'A magassugárzót fordított polaritással kösd be (LR2-nél ez a szokásos).' : (p.type === 'bw2' ? 'BW2-nél a magassugárzót általában fordított polaritással kötik, hallgasd meg mindkét módon.' : '') };
  }

  /* ---------- DSP KÉSLELTETÉS ---------- */
  // p: list [{name, cm}], fsr (mintavétel Hz)
  function timeAlign(p) {
    var arr = p.list.filter(function (x) { return x.cm > 0; });
    if (!arr.length) return { err: 'Adj meg legalább egy távolságot.' };
    var max = Math.max.apply(null, arr.map(function (x) { return x.cm; }));
    return { max: max, list: arr.map(function (x) {
      var dcm = max - x.cm, ms = dcm / 100 / C_SOUND * 1000;
      return { name: x.name, cm: x.cm, dcm: dcm, ms: ms, smp: Math.round(ms / 1000 * (p.fsr || 48000)) };
    }) };
  }

  /* ---------- GAIN BEÁLLÍTÁS ---------- */
  // p: watt (W, csatornánként/terhelésen), ohm
  function gain(p) {
    if (!(p.watt > 0 && p.ohm > 0)) return { err: 'Hiányzó adat.' };
    var v = Math.sqrt(p.watt * p.ohm);
    return { v: v, v80: Math.sqrt(p.watt * 0.8 * p.ohm) };
  }

  var api = { sealed: sealed, sealedFromVb: sealedFromVb, sealedResp: sealedResp, ventedSuggest: ventedSuggest,
    ventedResp: ventedResp, vented: vented, findF3: findF3, port: port, boxDims: boxDims, impedance: impedance,
    ampMatch: ampMatch, powerWire: powerWire, crossover: crossover, nearestE12: nearestE12, timeAlign: timeAlign,
    gain: gain, CABLES: CABLES, FUSES: FUSES, round: round };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HCalc = api;
})(this);
