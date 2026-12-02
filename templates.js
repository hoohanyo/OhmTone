/* OhmTone – mintarendszerek és indító kérdőív (tiszta adat + döntési logika, felület nélkül).
   A minták a projekt alapértékeire (PDEF) írt mezők, szövegként – ugyanúgy, ahogy a felület tárolja.
   Az értékek jellemző, középkategóriás alkatrészadatok; a felhasználó átírja a sajátjaira. */
(function (root) {
  var TPL = [
    { id: 'basic', ic: 'spk', ov: {
      hu: { w: '18', rca: '0' }, fr: { type: 'comp', sens: '92', rms: '50', ohm: '4', src: 'hu' },
      rr: { on: '0' }, sub: { on: '0' }, amp2: { on: '0' }, damp: { level: 'basic' } } },
    { id: 'sub', ic: 'box', ov: {
      hu: { w: '18', rca: '0' }, fr: { type: 'comp', sens: '92', rms: '50', ohm: '4', src: 'hu' },
      rr: { on: '0' }, sub: { on: '1', n: '1', coils: '2', ohm: '4', rms: '250', sens: '86', box: 'sealed', vb: '25', fb: '' },
      amp2: { on: '1', r1: '', r2: '300', r4: '180', cls: 'd' }, damp: { level: 'basic' } } },
    { id: 'quad', ic: 'amp', ov: {
      hu: { w: '18', rca: '2' }, fr: { type: 'comp', sens: '90', rms: '75', ohm: '4', src: 'amp' },
      rr: { on: '1', type: 'coax', sens: '90', rms: '60', ohm: '4', src: 'amp' },
      amp1: { ch: '4', r4: '75', r2: '110', cls: 'd' }, sub: { on: '0' }, amp2: { on: '0' }, damp: { level: 'mid' } } },
    { id: 'full', ic: 'project', ov: {
      hu: { w: '20', rca: '3' }, fr: { type: 'comp', sens: '90', rms: '80', ohm: '4', src: 'amp' },
      rr: { on: '1', type: 'coax', sens: '90', rms: '60', ohm: '4', src: 'amp' },
      amp1: { ch: '4', r4: '80', r2: '120', cls: 'd' },
      sub: { on: '1', n: '1', coils: '2', ohm: '2', rms: '500', sens: '87', box: 'vented', vb: '50', fb: '33' },
      amp2: { on: '1', r1: '600', r2: '400', r4: '250', cls: 'd' }, damp: { level: 'full' } } }
  ];

  // Kérdőív: kérdések és válaszlehetőségek (a feliratok az i18n-ben: wz_q_<kérdés>, wz_a_<kérdés>_<válasz>)
  var QUESTIONS = [
    { k: 'goal', a: ['clear', 'bass', 'both', 'loud'] },
    { k: 'budget', a: ['low', 'mid', 'high'] },
    { k: 'hu', a: ['factory', 'after'] },
    { k: 'trunk', a: ['no', 'small', 'yes'] }
  ];

  function byId(id) { return TPL.filter(function (t) { return t.id === id; })[0] || null; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  // a: { goal, budget, hu, trunk } → { tpl, ov (mintán felüli módosítások), notes: [i18n kulcsok] }
  function recommend(a) {
    var wantsBass = a.goal !== 'clear', room = a.trunk !== 'no', id, notes = [];
    if (a.budget === 'low') id = wantsBass && room ? 'sub' : 'basic';
    else if (a.budget === 'mid') id = wantsBass && room ? 'sub' : 'quad';
    else id = wantsBass && room ? 'full' : 'quad';
    if (a.goal === 'loud' && room && a.budget !== 'low') id = 'full';
    if (wantsBass && !room) notes.push('wz_n_notrunk');
    var ov = clone(byId(id).ov);
    var usesAmp = ov.fr.src === 'amp' || (ov.rr && ov.rr.on === '1' && ov.rr.src === 'amp') || (ov.sub && ov.sub.on === '1');
    if (a.hu === 'factory') {
      ov.hu.rca = '0';
      if (usesAmp) notes.push('wz_n_loc');
      if (a.budget === 'high') { notes.push('wz_n_dsp'); if (usesAmp) ov.dsp = { on: '1', out: '8', front: 'passive' }; }
    } else {
      ov.hu.rca = id === 'full' ? '3' : '2';
      ov.hu.w = '20';
    }
    if (a.trunk === 'small' && ov.sub && ov.sub.on === '1') {
      ov.sub.box = 'sealed'; ov.sub.vb = '20'; ov.sub.fb = '';
      notes.push('wz_n_small');
    }
    if (a.goal === 'clear') notes.push('wz_n_clear');
    notes.push('wz_n_values');
    return { tpl: id, ov: ov, notes: notes };
  }

  // mély összefésülés: a mintát ráírja egy projekt-objektumra (csak meglévő szakaszokra)
  function apply(p, ov) {
    Object.keys(ov || {}).forEach(function (sec) {
      if (typeof ov[sec] === 'object' && p[sec] && typeof p[sec] === 'object') Object.keys(ov[sec]).forEach(function (f) { p[sec][f] = String(ov[sec][f]); });
    });
    return p;
  }

  var api = { TPL: TPL, QUESTIONS: QUESTIONS, byId: byId, recommend: recommend, apply: apply };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TTPL = api;
})(this);
