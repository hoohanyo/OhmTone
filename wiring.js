/* OhmTone – bekötési rajz (SVG) a projekt adataiból. Felület nélkül: az app.js hívja.
   build(m, L) → { svg, wires }  ·  m: { loc, amp1, amp2, dist, fr:{src,comp}, rr:{src,comp}|null, sub:{n}|null }
   L(kulcs) adja a feliratokat. Minden vezeték koppintható: data-w = index a wires tömbben,
   a magyarázó szöveget az app.js írja ki a wires[i].k kulcs alapján. */
(function (root) {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function build(m, L) {
    var wires = [], body = '', boxes = '';
    function wire(pts, cls, k, a) {
      var d = 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L');
      var i = wires.length; wires.push({ k: k, a: a || {}, cls: cls });
      body += '<g class="w ' + cls + '" data-w="' + i + '"><path class="wl" d="' + d + '"/><path class="wh" d="' + d + '"/></g>';
    }
    function box(x, y, w, h, title, sub, cls) {
      boxes += '<g class="bx' + (cls ? ' ' + cls : '') + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7"/>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + (sub ? -2 : 4)) + '" text-anchor="middle">' + esc(title) + '</text>' +
        (sub ? '<text class="s" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 11) + '" text-anchor="middle">' + esc(sub) + '</text>' : '') + '</g>';
    }

    var A1 = m.amp1, A2 = m.amp2, mid = m.loc || m.dsp, src = mid ? 88 : 50;
    // dobozok
    box(10, 10, 74, 40, L('wb_bat'), '12 V', 'bat');
    box(100, 20, 34, 20, L('wb_fuse'), '', 'fuse');
    box(200, 10, 150, 40, L('wb_hu'), '', 'hu');
    if (mid) box(240, 64, 110, 24, L(m.dsp ? 'wb_dsp' : 'wb_loc'), '', 'loc');
    box(10, 110, 70, 34, L('wb_fl'), m.fr.comp ? L('wb_tw') : '');
    box(280, 110, 70, 34, L('wb_fr'), m.fr.comp ? L('wb_tw') : '');
    if (m.rr) { box(10, 200, 70, 34, L('wb_rl'), m.rr.comp ? L('wb_tw') : ''); box(280, 200, 70, 34, L('wb_rr'), m.rr.comp ? L('wb_tw') : ''); }
    if (m.dist) box(89, 300, 56, 24, L('wb_dist'), '', 'dist');
    if (A1) box(180, 250, 120, 40, L('wb_amp1'), '', 'amp');
    if (A2) box(180, 320, 120, 40, L('wb_amp2'), '', 'amp');
    if (m.sub) box(250, 392, 100, 40, L('wb_sub') + (m.sub.n > 1 ? ' ×' + m.sub.n : ''), '', 'sub');
    // test (karosszéria) jel
    var gnd = '';
    if (A1 || A2) gnd = '<g class="gnd"><path d="M130 412h20M134 418h12M138 424h4"/><text class="s" x="140" y="436" text-anchor="middle">' + esc(L('wb_chassis')) + '</text></g>';

    // táp: akku → biztosíték → (elosztó) → erősítők
    if (A1 || A2) {
      wire([[84, 30], [100, 30]], 'pw', 'wr_bat');
      if (m.dist) {
        wire([[117, 40], [117, 300]], 'pw', 'wr_power');
        if (A1) wire([[145, 306], [152, 306], [152, 262], [180, 262]], 'pw', 'wr_power_br');
        if (A2) wire([[145, 318], [152, 318], [152, 332], [180, 332]], 'pw', 'wr_power_br');
      } else {
        var y = A1 ? 262 : 332;
        wire([[117, 40], [117, y], [180, y]], 'pw', 'wr_power');
      }
      // test: rövid, a karosszériához
      if (A1) wire([[180, 282], [165, 282], [165, 412], [150, 412]], 'gn', 'wr_ground');
      if (A2) wire([[180, 352], [165, 352], [165, 412], [150, 412]], 'gn', 'wr_ground');
      // remote
      if (A1) wire([[215, 50], [215, 250]], 'rm', 'wr_remote');
      if (A2) wire(A1 ? [[240, 290], [240, 320]] : [[215, 50], [215, 320]], 'rm', A1 ? 'wr_remote2' : 'wr_remote');
      // jel (RCA vagy átalakító után)
      if (mid) wire([[300, 50], [300, 64]], m.dsp ? 'sg' : 'sp', m.dsp ? 'wr_dsp_in' : 'wr_loc_in');
      var rk = m.dsp ? 'wr_rca_dsp' : m.loc ? 'wr_rca_loc' : null;
      if (A1) wire([[258, src], [258, 250]], 'sg', rk || 'wr_rca');
      if (A2) wire(A1 ? [[350, src - 12], [354, src - 12], [354, 340], [300, 340]] : [[258, src], [258, 320]], 'sg', rk || 'wr_rca_sub');
    }
    // hangszórók
    function spk(pos, from) {
      var fromAmp = from === 'amp' && A1, P = {
        fl: { amp: [[198, 250], [198, 127], [80, 127]], hu: [[203, 50], [203, 127], [80, 127]] },
        rl: { amp: [[190, 250], [190, 217], [80, 217]], hu: [[207, 50], [207, 217], [80, 217]] },
        fr: { amp: [[268, 250], [268, 127], [280, 127]], hu: [[234, 50], [234, 127], [280, 127]] },
        rr: { amp: [[276, 250], [276, 217], [280, 217]], hu: [[228, 50], [228, 217], [280, 217]] }
      }[pos];
      wire(fromAmp ? P.amp : P.hu, 'sp', fromAmp ? 'wr_spk_amp' : 'wr_spk_hu', { pos: pos });
    }
    spk('fl', m.fr.src); spk('fr', m.fr.src);
    if (m.rr) { spk('rl', m.rr.src); spk('rr', m.rr.src); }
    if (m.sub && A2) wire([[280, 360], [280, 392]], 'sp', 'wr_sub');

    var legend = [['pw', 'wl_pw'], ['gn', 'wl_gn'], ['rm', 'wl_rm'], ['sg', 'wl_sg'], ['sp', 'wl_sp']].map(function (x, i) {
      var lx = 10 + (i % 3) * 118, ly = 456 + Math.floor(i / 3) * 18;
      return '<g class="w ' + x[0] + '"><path class="wl" d="M' + lx + ' ' + ly + 'h22"/></g><text class="s lg" x="' + (lx + 28) + '" y="' + (ly + 4) + '">' + esc(L(x[1])) + '</text>';
    }).join('');

    var svg = '<svg class="wiring" viewBox="0 0 360 490" role="img" aria-label="' + esc(L('wr_h')) + '">' + body + boxes + gnd + legend + '</svg>';
    return { svg: svg, wires: wires };
  }

  var api = { build: build };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TWire = api;
})(this);
