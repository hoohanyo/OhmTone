/* OhmTone – mérés a telefon mikrofonjával: harmadoktávos spektrum (RTA) és becsült hangnyomás dB(A)-ban.
   Felület nélkül, az app.js hívja. A telefon mikrofonja nem mérőeszköz: az abszolút érték becslés (kalibrálható),
   az összehasonlításra (előtte/utána, sávok egymáshoz) viszont jól használható. */
(function (root) {
  var AC = root.AudioContext || root.webkitAudioContext;
  var ctx = null, an = null, stream = null, timer = null, fd = null, sm = null, cap = null, onTick = null, cal = 105;
  function E() { return root.TEQ; }
  function supported() { return !!(AC && root.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
  function bandIdx(c, sr, n) { var lo = c / Math.pow(2, 1 / 6), hi = c * Math.pow(2, 1 / 6), hz = sr / (2 * n); return [Math.max(1, Math.floor(lo / hz)), Math.min(n - 1, Math.ceil(hi / hz))]; }
  function start(cb) {
    if (!supported()) return Promise.reject(new Error('nosupport'));
    stop();
    onTick = cb;
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function (s) {
      stream = s; ctx = new AC();
      var src = ctx.createMediaStreamSource(s);
      an = ctx.createAnalyser(); an.fftSize = 16384; an.smoothingTimeConstant = 0; src.connect(an);
      fd = new Float32Array(an.frequencyBinCount); sm = null;
      timer = setInterval(tick, 120);
      return true;
    });
  }
  function tick() {
    if (!an) return;
    an.getFloatFrequencyData(fd);
    var T = E().THIRD, sr = ctx.sampleRate, n = fd.length, pw = T.map(function (c) {
      var r = bandIdx(c, sr, n), s = 0;
      for (var i = r[0]; i <= r[1]; i++) { var d = fd[i]; if (isFinite(d)) s += Math.pow(10, d / 10); }
      return s;
    });
    if (cap) { for (var i = 0; i < pw.length; i++) cap.acc[i] += pw[i]; cap.n++; }
    sm = sm ? sm.map(function (x, i) { return x * 0.7 + pw[i] * 0.3; }) : pw.slice();
    var lv = sm.map(function (x) { return x > 0 ? 10 * Math.log10(x) : -120; });
    var a = 0; lv.forEach(function (l, i) { a += Math.pow(10, (l + E().aWeight(T[i])) / 10); });
    var dba = a > 0 ? 10 * Math.log10(a) + cal : 0;
    if (onTick) try { onTick({ bands: lv, dba: dba }); } catch (e) { /* felület hiba ne állítsa meg a mérést */ }
  }
  // átlagolt mérés adott ideig (rózsaszín zajhoz): sávszintek dB-ben
  function capture(sec, done) {
    cap = { acc: E().THIRD.map(function () { return 0; }), n: 0 };
    setTimeout(function () {
      var c = cap; cap = null;
      if (!c || !c.n) { done(null); return; }
      done(c.acc.map(function (x) { return x > 0 ? 10 * Math.log10(x / c.n) : -120; }));
    }, sec * 1000);
  }
  function stop() {
    clearInterval(timer); timer = null; cap = null;
    if (stream) stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { /* már leállt */ } });
    stream = null;
    if (ctx) try { ctx.close(); } catch (e) { /* már lezárva */ }
    ctx = null; an = null; sm = null;
  }
  // rózsaszín zaj WAV-fájlként (pendrive-ra, hogy a telefon csak mérjen)
  function pinkWav(sec) {
    var sr = 44100, n = sr * sec, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), p = 0;
    function s(str) { for (var i = 0; i < str.length; i++) v.setUint8(p++, str.charCodeAt(i)); }
    function u32(x) { v.setUint32(p, x, true); p += 4; } function u16(x) { v.setUint16(p, x, true); p += 2; }
    s('RIFF'); u32(36 + n * 2); s('WAVE'); s('fmt '); u32(16); u16(1); u16(1); u32(sr); u32(sr * 2); u16(2); u16(16); s('data'); u32(n * 2);
    var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (var i = 0; i < n; i++) {
      var w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      var x = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
      var fade = Math.min(1, i / (sr * 0.5), (n - i) / (sr * 0.5));
      v.setInt16(p, Math.max(-1, Math.min(1, x * 0.5 * fade)) * 32767, true); p += 2;
    }
    return new Blob([buf], { type: 'audio/wav' });
  }
  root.TMeter = { supported: supported, start: start, stop: stop, capture: capture, running: function () { return !!an; },
    setCal: function (c) { var x = parseFloat(c); if (isFinite(x)) cal = x; }, cal: function () { return cal; }, pinkWav: pinkWav };
})(this);
