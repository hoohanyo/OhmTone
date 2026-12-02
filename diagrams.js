/* OhmTone – részletes bekötési rajzok (SVG), felület nélkül. Az app.js hívja, a feliratokat L(kulcs) adja.
   coil(o, L)   – mélysugárzó-tekercsek: o = { n, coils, how: 'ser'|'par'|'', groups, inGroup }
   bridge(o, L) – erősítő hidalása: o = { ch: 2|4 }
   xo(o, L)     – passzív váltó (komponens szett)
   hl(o, L)     – gyári fejegység: hangszórószintű jel levétele (ISO színek): o = { to: 'loc'|'amp', ch: 2|4 }
   power(o, L)  – nagy áramú rendszer: o = { kind: 'big3'|'cap'|'batt2' } */
(function (root) {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function P(pts) { return 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
  // vezeték; ha key van, koppintható (data-dw = magyarázat kulcsa, data-da = paraméterek)
  function line(pts, cls, key, a) {
    var d = P(pts), v = '<path class="dw ' + (cls || 'sp') + '" d="' + d + '"/>';
    return key ? grp(key, a, v + '<path class="dh" d="' + d + '"/>') : v;
  }
  function grp(key, a, inner) { return '<g class="dwg" data-dw="' + key + '"' + (a ? ' data-da="' + esc(JSON.stringify(a)) + '"' : '') + '>' + inner + '</g>'; }
  function dot(x, y, cls) { return '<circle class="dt ' + (cls || '') + '" cx="' + x + '" cy="' + y + '" r="3.6"/>'; }
  function txt(x, y, s, cls, anchor) { return '<text class="' + (cls || '') + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '">' + esc(s) + '</text>'; }
  function box(x, y, w, h, cls) { return '<rect class="db ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7"/>'; }
  function svg(w, h, body, label) { return '<svg class="dgm" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || '') + '">' + body + '</svg>'; }
  function term(x, y, plus) { return dot(x, y, plus ? 'pl' : 'mi') + txt(x + (plus ? -9 : -9), y + 4, plus ? '+' : '−', 'tm', 'middle'); }

  /* ---------- mélysugárzó-tekercsek ---------- */
  function coil(o, L) {
    var n = Math.max(1, Math.min(4, o.n | 0)), C = o.coils === 2 ? 2 : 1, k = Math.max(1, o.inGroup | 0), how = C === 2 ? (o.how === 'ser' ? 'ser' : 'par') : '';
    var X0 = 120, CG = 46, SG = 80, YP = 95, YM = 155, b = '', coils = [], spk = [];
    var x = X0;
    for (var i = 0; i < n; i++) {
      var cs = [];
      for (var c = 0; c < C; c++) { cs.push(x); x += c < C - 1 ? CG : 0; }
      spk.push({ xs: cs, plus: cs[0], minus: how === 'ser' ? cs[cs.length - 1] : (how === 'par' ? cs[cs.length - 1] : cs[0]) });
      x += SG;
      coils = coils.concat(cs);
    }
    var W = x - SG + 70, H = 250;
    // hangszórók körvonala és tekercsek
    spk.forEach(function (s, i) {
      var x1 = s.xs[0] - 24, x2 = s.xs[s.xs.length - 1] + 24;
      b += '<rect class="dspk" x="' + x1 + '" y="86" width="' + (x2 - x1) + '" height="78" rx="12"/>' + txt((x1 + x2) / 2, 236, L('dg_spk', { n: i + 1 }), 'lb');
      s.xs.forEach(function (cx, j) {
        b += '<rect class="dcoil" x="' + (cx - 13) + '" y="104" width="26" height="42" rx="5"/>' +
          '<path class="dzz" d="M' + cx + ' 108 l-7 5 l14 6 l-14 6 l14 6 l-14 6 l7 4"/>' +
          (C === 2 ? txt(j ? cx + 20 : cx - 20, 129, j ? 'B' : 'A', 'sm') : '');
      });
    });
    // tekercsek a hangszórón belül
    spk.forEach(function (s) {
      if (how === 'par') {
        b += line([[s.xs[0], YP], [s.xs[0], 85], [s.xs[1], 85], [s.xs[1], YP]], 'sp', 'c_par');
        b += line([[s.xs[0], YM], [s.xs[0], 165], [s.xs[1], 165], [s.xs[1], YM]], 'sp', 'c_par');
      } else if (how === 'ser') {
        var xm = s.xs[0] + CG / 2;
        b += line([[s.xs[0], YM], [s.xs[0], 172], [xm, 172], [xm, 78], [s.xs[1], 78], [s.xs[1], YP]], 'sp lk', 'c_ser');
      }
    });
    // hangszórók sorosan a csoporton belül
    for (var g = 0; g < n; g += k) {
      for (var j = g; j < g + k - 1; j++) {
        var a = spk[j], nb = spk[j + 1], xm2 = a.xs[a.xs.length - 1] + SG / 2 + 12;
        b += line([[a.minus, YM], [a.minus, 192], [xm2, 192], [xm2, 66], [nb.plus, 66], [nb.plus, YP]], 'sp lk', 'c_spk');
      }
    }
    // gyűjtősínek az erősítőhöz: a csoportok párhuzamosan
    var gp = [], gm = [];
    for (g = 0; g < n; g += k) { gp.push(spk[g].plus); gm.push(spk[g + k - 1].minus); }
    b += line([[60, YP], [78, YP], [78, 42], [Math.max.apply(null, gp), 42]], 'sp pos', 'c_pos');
    gp.forEach(function (px) { b += line([[px, 42], [px, YP]], 'sp pos', 'c_pos') + (gp.length > 1 ? dot(px, 42, 'jn') : ''); });
    b += line([[60, YM], [78, YM], [78, 210], [Math.max.apply(null, gm), 210]], 'sp neg', 'c_neg');
    gm.forEach(function (mx) { b += line([[mx, YM], [mx, 210]], 'sp neg', 'c_neg') + (gm.length > 1 ? dot(mx, 210, 'jn') : ''); });
    // erősítő
    b += box(8, 70, 52, 110, 'amp') + txt(34, 128, L('dg_amp_s'), 'bt') + txt(34, 142, 'OUT', 'sm');
    b += term(60, YP, true) + term(60, YM, false);
    coils.forEach(function (cx) { b += dot(cx, YP, 'pl') + dot(cx, YM, 'mi'); });
    return svg(W, H, b, L('dg_coil'));
  }

  /* ---------- erősítő hidalása ---------- */
  function bridge(o, L) {
    var four = o.ch === 4, b = '', W = four ? 420 : 300, H = 250;
    var chs = four ? ['CH1', 'CH2', 'CH3', 'CH4'] : ['L', 'R'], tx = [];
    var ax = 30, aw = W - 60;
    b += box(ax, 24, aw, 66, 'amp') + txt(W / 2, 44, L(four ? 'dg_amp4' : 'dg_amp2'), 'bt');
    chs.forEach(function (c, i) {
      var cx = ax + 30 + i * ((aw - 60) / (chs.length - 1 || 1));
      tx.push({ p: cx - 13, m: cx + 13 });
      b += txt(cx, 64, c, 'sm') + txt(cx - 13, 82, '+', 'tm') + txt(cx + 13, 82, '−', 'tm') + dot(cx - 13, 90, 'pl') + dot(cx + 13, 90, 'mi');
    });
    if (four) {
      // CH1/CH2: első hangszórók normálisan
      [0, 1].forEach(function (i) {
        var sx = tx[i].p + 13;
        b += line([[tx[i].p, 90], [tx[i].p, 150]], 'sp pos', 'b_norm') + line([[tx[i].m, 90], [tx[i].m, 150]], 'sp neg', 'b_norm');
        b += box(sx - 32, 150, 64, 40, 'spk') + txt(sx, 175, L(i ? 'dg_fr' : 'dg_fl'), 'bt');
      });
      // CH3+ és CH4− → mélyláda (hidalva)
      var sxs = (tx[2].p + tx[3].m) / 2;
      b += line([[tx[2].p, 90], [tx[2].p, 140], [sxs - 16, 140], [sxs - 16, 168]], 'sp pos', 'b_pos') + line([[tx[3].m, 90], [tx[3].m, 140], [sxs + 16, 140], [sxs + 16, 168]], 'sp neg', 'b_neg');
      b += dot(tx[2].m, 90, 'off') + dot(tx[3].p, 90, 'off');
      b += box(sxs - 50, 168, 100, 50, 'sub') + txt(sxs, 198, L('dg_sub_br'), 'bt');
      b += '<path class="brk" d="M' + (tx[2].p - 8) + ' 116 H' + (tx[3].m + 8) + '"/>' + txt(sxs, 132, 'BRIDGE', 'sm acc');
    } else {
      var sx2 = W / 2;
      b += line([[tx[0].p, 90], [tx[0].p, 150], [sx2 - 16, 150], [sx2 - 16, 168]], 'sp pos', 'b_pos') + line([[tx[1].m, 90], [tx[1].m, 150], [sx2 + 16, 150], [sx2 + 16, 168]], 'sp neg', 'b_neg');
      b += dot(tx[0].m, 90, 'off') + dot(tx[1].p, 90, 'off');
      b += box(sx2 - 60, 168, 120, 50, 'sub') + txt(sx2, 198, L('dg_spk_br'), 'bt');
      b += txt(sx2, 128, 'BRIDGE', 'sm acc');
    }
    return svg(W, H, b, L('dg_bridge'));
  }

  /* ---------- passzív váltó ---------- */
  function xo(o, L) {
    var b = '', W = 440, H = 230;
    b += box(10, 80, 70, 70, 'amp') + txt(45, 112, L('dg_src'), 'bt') + txt(45, 128, L('dg_src2'), 'sm');
    b += box(150, 50, 120, 130, 'xo') + txt(210, 72, L('dg_xo'), 'bt');
    // bemenet
    b += line([[80, 105], [150, 105]], 'sp pos', 'x_in') + line([[80, 125], [150, 125]], 'sp neg', 'x_in') + txt(160, 109, 'IN +', 'sm', 'start') + txt(160, 129, 'IN −', 'sm', 'start');
    // mélyközép
    b += txt(262, 100, 'WOOFER', 'sm', 'end') + line([[270, 92], [330, 92], [330, 70], [345, 70]], 'sp pos', 'x_woof') + line([[270, 104], [336, 104], [336, 84], [345, 84]], 'sp neg', 'x_woof');
    b += box(345, 50, 86, 50, 'spk') + txt(388, 74, L('dg_woofer'), 'bt') + txt(388, 89, L('dg_door'), 'sm');
    // magas
    b += txt(262, 156, 'TWEETER', 'sm', 'end') + line([[270, 148], [345, 148]], 'sp pos', 'x_tw') + line([[270, 160], [345, 160]], 'sp neg', 'x_tw');
    b += box(345, 130, 86, 46, 'spk') + txt(388, 150, L('dg_tweeter'), 'bt') + txt(388, 166, L('dg_pillar'), 'sm');
    // szintállító
    b += '<rect class="jmp" x="188" y="186" width="44" height="18" rx="4"/>' + txt(210, 199, '0 / −3 dB', 'sm') + txt(210, 222, L('dg_level'), 'sm');
    b += dot(150, 105, 'pl') + dot(150, 125, 'mi') + dot(345, 70, 'pl') + dot(345, 84, 'mi') + dot(345, 148, 'pl') + dot(345, 160, 'mi');
    return svg(W, H, b, L('dg_xo'));
  }

  /* ---------- hangszórószintű jel (ISO 10487 színek) ---------- */
  var ISO = [
    ['fl', '#f5f5f5', 'dg_iso_w'], ['fr', '#9e9e9e', 'dg_iso_g'], ['rl', '#43a047', 'dg_iso_gr'], ['rr', '#8e24aa', 'dg_iso_v']
  ];
  function hl(o, L) {
    var four = o.ch === 4, b = '', W = 430, H = four ? 330 : 230, rows = four ? ISO : ISO.slice(0, 2);
    b += box(8, 20, 92, H - 40, 'hu') + txt(54, 42, L('dg_hu_f'), 'bt') + txt(54, 57, 'ISO', 'sm');
    var tx = 300;
    b += box(tx, 20, 120, H - 90, o.to === 'amp' ? 'amp' : 'loc') + txt(tx + 60, 42, L(o.to === 'amp' ? 'dg_amp_hl' : 'dg_loc'), 'bt') + txt(tx + 60, 57, o.to === 'amp' ? 'HIGH LEVEL IN' : 'SPEAKER IN', 'sm');
    rows.forEach(function (r, i) {
      var y = 80 + i * 50;
      // + (egyszínű) és − (fekete csíkos) vezeték a gyári hangszóróig, megcsapolva
      b += txt(104, y - 6, L('wp_' + r[0]) + ': ' + L(r[2]), 'sm', 'start');
      var ia = { pos: r[0], col: r[2] };
      b += grp('h_iso', ia, '<path class="iso" stroke="' + r[1] + '" d="M100 ' + y + ' H250"/>' + '<path class="iso" stroke="' + r[1] + '" d="M100 ' + (y + 14) + ' H250"/><path class="iso st" d="M100 ' + (y + 14) + ' H250"/><path class="dh" d="M100 ' + y + ' H250M100 ' + (y + 14) + ' H250"/>');
      b += txt(262, y + 11, '→ ' + L('dg_tospk'), 'sm', 'start');
      b += dot(200, y, 'jn') + dot(215, y + 14, 'jn');
      var td = 'M200 ' + y + ' V' + (y + 24) + ' H' + tx, td2 = 'M215 ' + (y + 14) + ' V' + (y + 32) + ' H' + tx;
      b += grp('h_tap', ia, '<path class="iso" stroke="' + r[1] + '" d="' + td + '"/><path class="iso" stroke="' + r[1] + '" d="' + td2 + '"/><path class="iso st" d="' + td2 + '"/><path class="dh" d="' + td + td2 + '"/>');
    });
    var oy = H - 52;
    if (o.to === 'amp') b += txt(tx + 60, oy + 8, L('dg_amp_hl2'), 'sm');
    else {
      b += line([[tx + 40, H - 70], [tx + 40, oy + 22]], 'sg', 'h_rca') + line([[tx + 80, H - 70], [tx + 80, oy + 22]], 'sg', 'h_rca');
      b += box(tx, oy + 22, 120, 22, 'amp') + txt(tx + 60, oy + 37, L('dg_to_amp'), 'sm');
      b += txt(tx + 60, H - 76, 'RCA OUT', 'sm');
    }
    b += txt(54, H - 30, L('dg_rem_auto'), 'sm');
    return svg(W, H, b, L('dg_hl'));
  }

  /* ---------- nagy áramú rendszer ---------- */
  function power(o, L) {
    var b = '', W = 430, H = 256, k = o.kind;
    if (k === 'big3') {
      b += box(20, 30, 100, 50, 'alt') + txt(70, 60, L('dg_alt'), 'bt');
      b += box(170, 30, 100, 50, 'bat') + txt(220, 60, L('dg_bat'), 'bt');
      b += box(20, 150, 100, 50, 'eng') + txt(70, 180, L('dg_engine'), 'bt');
      b += box(300, 150, 110, 50, 'chs') + txt(355, 180, L('dg_chassis'), 'bt');
      b += line([[120, 45], [170, 45]], 'pw big', 'p_b1') + txt(145, 38, '1', 'num');
      b += line([[240, 80], [240, 115], [330, 115], [330, 150]], 'gn big', 'p_b2') + txt(285, 108, '2', 'num');
      b += line([[120, 175], [300, 175]], 'gn big', 'p_b3') + txt(210, 168, '3', 'num');
      b += dot(150, 45, 'fz');
    } else if (k === 'cap') {
      b += box(15, 40, 80, 50, 'bat') + txt(55, 70, L('dg_bat'), 'bt');
      b += box(130, 52, 40, 26, 'fz') + txt(150, 69, L('dg_fuse_s'), 'sm');
      b += line([[95, 65], [130, 65]], 'pw', 'p_main') + line([[170, 65], [270, 65], [270, 100]], 'pw', 'p_main');
      b += box(240, 100, 60, 70, 'cap') + txt(270, 132, L('dg_cap'), 'bt') + txt(270, 148, '1 F', 'sm');
      b += line([[300, 112], [330, 112]], 'pw', 'p_cap') + box(330, 90, 90, 90, 'amp') + txt(375, 138, L('dg_amp_s'), 'bt');
      b += line([[270, 170], [270, 205], [375, 205], [375, 180]], 'gn', 'p_gnd') + line([[270, 205], [215, 205], [215, 215]], 'gn', 'p_gnd');
      b += '<path class="gsym" d="M200 215h30M205 221h20M210 227h10"/>' + txt(215, 246, L('dg_chassis'), 'sm');
      b += txt(232, 140, L('dg_cap_near'), 'sm acc', 'end');
    } else {
      b += box(15, 40, 80, 50, 'bat') + txt(55, 62, L('dg_bat'), 'bt') + txt(55, 77, L('dg_front'), 'sm');
      b += box(110, 52, 34, 26, 'fz') + txt(127, 69, L('dg_fuse_s'), 'sm');
      b += box(170, 45, 76, 40, 'rel') + txt(208, 64, L('dg_iso_rel'), 'bt') + txt(208, 78, 'VSR', 'sm');
      b += box(272, 52, 34, 26, 'fz') + txt(289, 69, L('dg_fuse_s'), 'sm');
      b += box(330, 40, 90, 50, 'bat') + txt(375, 62, L('dg_bat'), 'bt') + txt(375, 77, L('dg_rear'), 'sm');
      b += line([[95, 65], [110, 65]], 'pw', 'p_main') + line([[144, 65], [170, 65]], 'pw', 'p_link') + line([[246, 65], [272, 65]], 'pw', 'p_link') + line([[306, 65], [330, 65]], 'pw', 'p_link');
      b += line([[375, 90], [375, 125]], 'pw', 'p_rear') + box(340, 125, 70, 50, 'amp') + txt(375, 155, L('dg_amps'), 'bt');
      b += line([[355, 175], [355, 205], [250, 205]], 'gn', 'p_gnd') + line([[330, 75], [318, 75], [318, 205]], 'gn', 'p_gnd');
      b += line([[250, 205], [235, 205], [235, 212]], 'gn', 'p_gnd') + '<path class="gsym" d="M220 212h30M225 218h20M230 224h10"/>' + txt(235, 244, L('dg_chassis'), 'sm');
      b += line([[208, 85], [208, 120]], 'rm', 'p_ign') + txt(208, 134, L('dg_ign'), 'sm');
    }
    return svg(W, H, b, L('dg_power'));
  }

  var api = { coil: coil, bridge: bridge, xo: xo, hl: hl, power: power };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TDiag = api;
})(this);
