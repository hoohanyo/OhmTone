/* OhmTone – hangolási segéd (EQ): ízlésmodell, profilok, panaszok, mérés → javaslat. Felület nélkül, az app.js hívja.
   A görbéket dB-ben, logaritmikus frekvenciatengelyen számoljuk: polc (shelf) és harang (bell) szűrők összegeként. */
(function (root) {
  var BANDS = {
    '3': [80, 1000, 10000],
    '5': [60, 250, 1000, 4000, 12000],
    '7': [63, 160, 400, 1000, 2500, 6300, 16000],
    '10': [31, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000]
  };
  var THIRD = [25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000, 20000];
  // ízlés-csúszkák (−3…+3): mély, melegség, ének/közép, lágyság (élesség ellen), csillogás
  var TASTE = ['bass', 'warm', 'vocal', 'soft', 'air'];
  var PRESETS = {
    soft_dyn: { bass: 2, warm: 1, vocal: 1, soft: 2, air: 1 },
    neutral: { bass: 0, warm: 0, vocal: 0, soft: 0, air: 0 },
    bassy: { bass: 3, warm: 1, vocal: 0, soft: 1, air: 1 },
    bright: { bass: 0, warm: 0, vocal: 1, soft: -1, air: 2 },
    vocal: { bass: -1, warm: -1, vocal: 2, soft: 1, air: 0 },
    quiet: { bass: 3, warm: 0, vocal: 0, soft: 0, air: 2 }
  };
  // panasz → javító szűrők [típus, frekvencia, dB, sávszélesség oktávban]
  var FIX = {
    boomy: [['bell', 80, -3, 1.2]], thin: [['ls', 100, 2]], muddy: [['bell', 250, -2, 1.2]], boxy: [['bell', 500, -2, 1]],
    nasal: [['bell', 1000, -2, 1]], harsh: [['bell', 3150, -2.5, 1]], sibilant: [['bell', 7000, -2, 1]], dull: [['hs', 6000, 2.5]],
    vback: [['bell', 2000, 1.5, 1.2]], nopunch: [['bell', 100, 1.5, 1]]
  };
  // hangzás-szótár: frekvenciazónák (a térképhez és a magyarázatokhoz)
  var ZONES = [['rumble', 20, 50], ['boom', 50, 100], ['warmth', 150, 400], ['box', 400, 800], ['nasal', 800, 1500], ['presence', 2000, 4000], ['harsh', 5000, 8000], ['air', 10000, 16000]];
  // hangszerek: [kulcs, alaphang tól–ig, felhangok –ig, jellemző hang a meghallgatáshoz]
  var INSTR = [['kick', 40, 100, 5000, 55], ['bassg', 41, 400, 2500, 82], ['male', 85, 700, 8000, 140], ['female', 165, 1100, 10000, 330],
    ['guitar', 82, 1200, 6000, 196], ['piano', 27, 4200, 10000, 440], ['violin', 196, 3500, 12000, 880], ['cymbal', 300, 3000, 16000, 0]];

  function sig(x) { return 1 / (1 + Math.exp(-x)); }
  function oct(f, f0) { return Math.log(f / f0) / Math.LN2; }
  function gainAt(filters, f) {
    var g = 0;
    filters.forEach(function (x) {
      var t = x[0], f0 = x[1], db = x[2];
      if (!db) return;
      if (t === 'ls') g += db * (1 - sig(oct(f, f0) * 2.2));
      else if (t === 'hs') g += db * sig(oct(f, f0) * 2.2);
      else { var s = (x[3] || 1) / 2.355; g += db * Math.exp(-Math.pow(oct(f, f0), 2) / (2 * s * s)); }
    });
    return g;
  }
  function tasteFilters(t) {
    t = t || {}; var v = function (k) { var n = parseFloat(t[k]); return isFinite(n) ? Math.max(-3, Math.min(3, n)) : 0; };
    return [['ls', 90, 1.5 * v('bass')], ['bell', 220, v('warm'), 1.3], ['bell', 1200, v('vocal'), 1.5], ['bell', 3300, -v('soft'), 1.2], ['hs', 9000, 1.5 * v('air')]];
  }
  function fixFilters(fx) { var out = []; Object.keys(fx || {}).forEach(function (k) { if (fx[k] && FIX[k]) out = out.concat(FIX[k]); }); return out; }
  // a célgörbe: ízlés + panaszok
  function target(t, fx) { var fl = tasteFilters(t).concat(fixFilters(fx)); return function (f) { return gainAt(fl, f); }; }
  // görbe → csúszkaállások; ha valahol túl sok az emelés, minden sávot ugyanannyival lejjebb vesz (a hangkép marad, nem torzít)
  // set: a fenti sávkészlet kulcsa, vagy saját frekvencialista (tömb); step: kerekítés dB-ben (alap 0,5)
  function toBands(fn, set, cap, step) {
    var fr = Array.isArray(set) ? set : (BANDS[set] || BANDS['10']), v = fr.map(function (f) { return fn(f); }), st = step > 0 ? step : 0.5;
    var mx = Math.max.apply(null, v), shift = mx > (cap == null ? 3 : cap) ? mx - (cap == null ? 3 : cap) : 0;
    return { f: fr, db: v.map(function (x) { var r = Math.round((x - shift) / st) * st; return Math.abs(r) < 1e-9 ? 0 : r; }), shift: Math.round(shift * 2) / 2 };
  }
  // saját frekvencialista szövegből ("20, 25, 31 …"): 15 Hz – 22 kHz, növekvő, ismétlés nélkül
  function parseFreqs(txt) {
    var out = [];
    // tizedes csak „k”-val együtt (1,25k), különben a vessző elválasztó: „50,62” = 50 és 62
    String(txt || '').replace(/(\d+[.,]\d+)\s*k|(\d+)\s*(k)?/gi, function (m, d, n, k) { var f = d ? parseFloat(d.replace(',', '.')) * 1000 : parseFloat(n) * (k ? 1000 : 1); if (f >= 15 && f <= 22000 && out.indexOf(f) < 0) out.push(f); return m; });
    return out.sort(function (a, b) { return a - b; });
  }
  // mérés: 1/3 oktávos szintek (dB) → eltérés a középértéktől (125 Hz – 8 kHz átlaga)
  function deviation(levels) {
    var ref = [], i;
    for (i = 0; i < THIRD.length; i++) if (THIRD[i] >= 125 && THIRD[i] <= 8000 && isFinite(levels[i])) ref.push(levels[i]);
    var m = ref.reduce(function (a, b) { return a + b; }, 0) / (ref.length || 1);
    // 1/3 oktávos simítás (szomszédokkal), hogy egy-egy véletlen csúcs ne vigye el
    return levels.map(function (x, j) {
      var a = [levels[j - 1], x, levels[j + 1]].filter(isFinite);
      return a.length ? a.reduce(function (p, q) { return p + q; }, 0) / a.length - m : 0;
    });
  }
  function interp(dev, f) {
    if (f <= THIRD[0]) return dev[0];
    for (var i = 1; i < THIRD.length; i++) if (f <= THIRD[i]) { var t = oct(f, THIRD[i - 1]) / oct(THIRD[i], THIRD[i - 1]); return dev[i - 1] + (dev[i] - dev[i - 1]) * t; }
    return dev[dev.length - 1];
  }
  // mérés + ízlés → javasolt beállítás. 80 Hz alatt és 12,5 kHz fölött a telefon mikrofonja megbízhatatlan: ott csak az ízlés számít.
  function fromMeasure(levels, t, fx) {
    var dev = deviation(levels), tg = target(t, fx);
    return {
      dev: dev,
      fn: function (f) {
        var c = tg(f);
        if (f >= 80 && f <= 12500) c -= interp(dev, f);
        return Math.max(-6, Math.min(4, c));
      }
    };
  }
  // A-súlyozás (dB) – a hallás érzékenysége szerint
  function aWeight(f) {
    var f2 = f * f, ra = (148693636 * f2 * f2) / ((f2 + 424.36) * Math.sqrt((f2 + 11599.29) * (f2 + 544496.41)) * (f2 + 148693636));
    return 20 * Math.log10(ra) + 2.0;
  }
  // gyári hangszínszabályzó lépései: ha nem dB-ben jelöl, egy lépés jellemzően 1–2 dB
  var api = { BANDS: BANDS, THIRD: THIRD, TASTE: TASTE, PRESETS: PRESETS, FIX: FIX, ZONES: ZONES, INSTR: INSTR,
    gainAt: gainAt, target: target, toBands: toBands, parseFreqs: parseFreqs, deviation: deviation, fromMeasure: fromMeasure, aWeight: aWeight };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TEQ = api;
})(this);
