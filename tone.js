/* OhmTone – tesztjel-generátor (Web Audio). Felület nélkül: az app.js hívja.
   Minden hang finoman indul és áll le (nincs kattanás), a hangerő felső korláttal. */
(function (root) {
  var AC = root.AudioContext || root.webkitAudioContext;
  var ctx = null, master = null, vol = 0.25, live = [], timer = null, sweep = null, listener = null;

  function ensure() {
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = vol * vol; master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function notify(st) { if (listener) try { listener(st); } catch (e) { /* felület hiba ne állítsa meg a hangot */ } }

  // kimenet: pan = -1 (bal), 1 (jobb), 0 (mindkettő); visszaad egy bemeneti csomópontot
  function output(pan) {
    var g = ctx.createGain(), t = ctx.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.06);
    if (pan === -1 || pan === 1) {
      var m = ctx.createChannelMerger(2);
      g.connect(m, 0, pan < 0 ? 0 : 1); m.connect(master);
      live.push(m);
    } else g.connect(master);
    live.push(g);
    return g;
  }
  var pinkBuf = null;
  function pink() {
    if (pinkBuf) return pinkBuf;
    var n = ctx.sampleRate * 3, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (var i = 0; i < n; i++) { // Paul Kellet-féle rózsaszín zaj
      var w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
    }
    pinkBuf = buf; return buf;
  }
  function noiseSrc() { var s = ctx.createBufferSource(); s.buffer = pink(); s.loop = true; live.push(s); return s; }

  function stop(silent) {
    clearInterval(timer); timer = null; sweep = null;
    var old = live; live = [];
    if (ctx && old.length) {
      var t = ctx.currentTime;
      old.forEach(function (n) { if (n.gain && n !== master) { try { n.gain.cancelScheduledValues(t); n.gain.setValueAtTime(n.gain.value, t); n.gain.linearRampToValueAtTime(0, t + 0.05); } catch (e) { /* már leállt */ } } });
      setTimeout(function () { old.forEach(function (n) { try { if (n.stop) n.stop(); } catch (e) { /* már leállt */ } try { n.disconnect(); } catch (e) { /* már leválasztva */ } }); }, 80);
    }
    if (!silent) notify(null);
  }

  // szinuszhang adott frekvencián
  function sine(f, pan, id) {
    stop(true); ensure();
    var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    var g = ctx.createGain(); g.gain.value = 0.9; o.connect(g); g.connect(output(pan || 0)); live.push(o, g);
    o.start(); notify({ id: id || 'sine', f: f });
  }
  // rózsaszín zaj (teljes sáv vagy mély sáv) egy vagy két csatornán
  function noise(pan, low, id, hp) {
    stop(true); ensure();
    var s = noiseSrc(), node = s;
    if (low) { var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 160; lp.Q.value = 0.7; s.connect(lp); node = lp; live.push(lp); }
    if (hp) { var hf = ctx.createBiquadFilter(); hf.type = 'highpass'; hf.frequency.value = hp; hf.Q.value = 0.7; node.connect(hf); node = hf; live.push(hf); }
    node.connect(output(pan || 0)); s.start(); notify({ id: id || 'noise' });
  }
  // polaritásteszt: ugyanaz a mély zaj mindkét oldalon, a jobb oldal megfordítva, ha inv
  function polarity(inv) {
    stop(true); ensure();
    var s = noiseSrc(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 200; lp.Q.value = 0.7; s.connect(lp);
    var m = ctx.createChannelMerger(2), gl = ctx.createGain(), gr = ctx.createGain(), out = ctx.createGain(), t = ctx.currentTime;
    gr.gain.value = inv ? -1 : 1;
    lp.connect(gl); lp.connect(gr); gl.connect(m, 0, 0); gr.connect(m, 0, 1); m.connect(out); out.connect(master);
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(1, t + 0.06);
    live.push(lp, m, gl, gr, out); s.start(); notify({ id: inv ? 'pol_b' : 'pol_a' });
  }
  // lassú, logaritmikus csúszóhang (zörgéskereséshez); onTick(frekvencia) kb. 10×/s
  function startSweep(f0, f1, dur, onTick) {
    stop(true); ensure();
    var o = ctx.createOscillator(); o.type = 'sine';
    var t = ctx.currentTime; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    o.connect(output(0)); live.push(o); o.start(t); o.stop(t + dur + 0.05);
    sweep = { f0: f0, f1: f1, dur: dur, t0: t };
    notify({ id: 'sweep', f: f0 });
    timer = setInterval(function () {
      var f = freq();
      if (f === null) { stop(); return; }
      if (onTick) onTick(f);
    }, 100);
  }
  function freq() {
    if (!sweep || !ctx) return null;
    var x = (ctx.currentTime - sweep.t0) / sweep.dur;
    if (x >= 1) return null;
    return sweep.f0 * Math.pow(sweep.f1 / sweep.f0, Math.max(0, x));
  }
  function setVol(v) {
    vol = Math.max(0, Math.min(1, v));
    if (master) master.gain.setTargetAtTime(vol * vol, ctx.currentTime, 0.03);
  }

  root.TTone = {
    supported: !!AC, sine: sine, noise: noise, polarity: polarity, sweep: startSweep, freq: freq, stop: stop,
    setVol: setVol, vol: function () { return vol; }, on: function (fn) { listener = fn; }
  };
})(this);
