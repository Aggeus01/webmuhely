// A 3D világ: formák, figurák, kikötő. A game.js a window.World függvényeit használja.
window.World = (() => {
const T = THREE;
const LANE = 2.3, COL = [0xe0701a, 0x2457c5, 0xa3327f];
const bend = { value: new T.Vector2(0, .0011) };
// a távoli pálya enyhén lefelé és oldalra hajlik
const curve = m => { m.onBeforeCompile = s => {
  s.uniforms.uBend = bend;
  s.vertexShader = 'uniform vec2 uBend;\n' + s.vertexShader.replace('#include <project_vertex>',
    '#include <project_vertex>\n float bd=max(0.,-mvPosition.z-8.); mvPosition.y-=bd*bd*uBend.y; mvPosition.x+=bd*bd*uBend.x; gl_Position=projectionMatrix*mvPosition;');
}; return m; };
const MAT = curve(new T.MeshLambertMaterial({ vertexColors: true }));

// részekből egyetlen alakzat: [forma, szél, mag, mély, x, y, z, szín, rx, ry, rz]
const unit = {
  b: new T.BoxGeometry(1, 1, 1), c: new T.CylinderGeometry(.5, .5, 1, 10), s: new T.IcosahedronGeometry(.5, 1),
  k: new T.ConeGeometry(.5, 1, 4, 1).rotateY(Math.PI / 4), n: new T.ConeGeometry(.5, 1, 10), t: new T.CylinderGeometry(.32, .5, 1, 10),
  o: new T.TorusGeometry(.5, .13, 6, 14)
};
for (const k in unit) if (unit[k].index) unit[k] = unit[k].toNonIndexed();
const geo = parts => {
  const P = [], N = [], C = [], m = new T.Matrix4(), q = new T.Quaternion(), c = new T.Color();
  for (const [f, w, h, d, x, y, z, col, rx = 0, ry = 0, rz = 0] of parts) {
    const g = unit[f].clone();
    g.applyMatrix4(m.compose(new T.Vector3(x, y, z), q.setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(w, h, d)));
    c.set(col);
    P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) C.push(c.r, c.g, c.b);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
  return g;
};
const mesh = parts => new T.Mesh(geo(parts), MAT);
const rnd = n => Math.floor(Math.random() * n), one = a => a[rnd(a.length)];

/* ---- figurák ---- */
const SKINS = [
  { name: 'Futár', price: 0, kind: 'man', skin: '#f0b48a', top: '#cf2433', leg: '#13294b', shoe: '#ffffff', hat: '#cf2433', bag: '#ffcf33' },
  { name: 'Matróz', price: 150, kind: 'sailor', skin: '#c98556', top: '#ffffff', leg: '#2457c5', shoe: '#13294b', hat: '#ffffff', bag: '#2457c5' },
  { name: 'Róka', price: 300, kind: 'fox', skin: '#ee7a22', top: '#1f8a45', leg: '#ee7a22', shoe: '#3a2418', hat: '#ffffff', bag: '#7a4a24' },
  { name: 'Robot', price: 500, kind: 'robot', skin: '#b9c6d6', top: '#7f93ab', leg: '#56687f', shoe: '#2b3a4f', hat: '#cf2433', bag: '#ffcf33' },
  { name: 'Arany futár', price: 1000, kind: 'man', skin: '#ffd75a', top: '#f2a900', leg: '#c97f00', shoe: '#fff3b8', hat: '#fff3b8', bag: '#cf2433' }
];
/* ---- saját figura: választható darabok; [azonosító, név vagy szín, hány összegyűjtött pont kell hozzá] ---- */
const col = (...a) => a.map(c => Array.isArray(c) ? [c[0], c[0], c[1]] : [c, c, 0]);
const CLOTH = col('#cf2433', '#e0701a', '#ffcf33', '#1f8a45', '#1a7f7a', '#2457c5', '#a3327f', '#ff8fb0', '#ffffff', '#13294b', ['#f2a900', 20000]);
const PARTS = [
  { tab: 'Arc', rows: [['skin', 'Bőrszín', col('#ffd9bd', '#f0b48a', '#d99a68', '#b87444', '#8a5230', '#5c3520')], ['face', 'Arc', [['none', 'Sima', 0], ['glasses', 'Szemüveg', 0], ['shades', 'Napszemüveg', 0], ['must', 'Bajusz', 0], ['beard', 'Szakáll', 0], ['patch', 'Kalózkendő', 10000]]]] },
  { tab: 'Haj', rows: [['hair', 'Frizura', [['short', 'Rövid', 0], ['long', 'Hosszú', 0], ['tail', 'Lófarok', 0], ['bun', 'Konty', 0], ['bald', 'Kopasz', 0], ['spike', 'Tüskés', 10000]]], ['hairC', 'Hajszín', col('#1d1715', '#4a2b1b', '#8a5a2e', '#f0c35a', '#c44a1c', '#b9bcc4', ['#2f7fe0', 10000], ['#ff5fa2', 10000])]] },
  { tab: 'Fejfedő', rows: [['hat', 'Fejfedő', [['none', 'Nincs', 0], ['cap', 'Sapka', 0], ['straw', 'Kalap', 0], ['helm', 'Sisak', 10000], ['cat', 'Macskafül', 20000], ['crown', 'Korona', 40000]]], ['hatC', 'Színe', CLOTH]] },
  { tab: 'Felső', rows: [['top', 'Színe', CLOTH], ['pat', 'Minta', [['plain', 'Sima', 0], ['stripe', 'Csíkos', 0], ['band', 'Mellcsík', 0], ['heart', 'Szív', 10000]]]] },
  { tab: 'Alsó', rows: [['leg', 'Fazon', [['short', 'Rövidnadrág', 0], ['long', 'Hosszúnadrág', 0], ['skirt', 'Szoknya', 0]]], ['legC', 'Színe', CLOTH], ['shoe', 'Cipő', CLOTH]] },
  { tab: 'Hát', back: true, rows: [['bag', 'Hátul', [['bag', 'Futártáska', 0], ['pack', 'Hátizsák', 0], ['none', 'Semmi', 0], ['cape', 'Köpeny', 10000], ['wing', 'Szárny', 40000]]], ['bagC', 'Színe', CLOTH]] }
];
const ME = { skin: '#f0b48a', face: 'none', hair: 'short', hairC: '#4a2b1b', hat: 'none', hatC: '#cf2433', top: '#2457c5', pat: 'plain', leg: 'short', legC: '#13294b', shoe: '#ffffff', bag: 'bag', bagC: '#ffcf33' };
const ownHead = (s, base) => {
  const h = s.hairC, o = [...base.slice(0, -1)], bare = s.hat === 'none' || s.hat === 'cat', H = s.hatC;
  if (s.hair !== 'bald') { o.push(['b', .46, .12, .46, 0, .5, -.01, h], ['b', .46, .3, .12, 0, .35, -.18, h], ['b', .04, .2, .26, -.225, .4, -.08, h], ['b', .04, .2, .26, .225, .4, -.08, h], ['b', .44, .07, .05, 0, .46, .21, h]); }
  if (s.hair === 'long') o.push(['b', .5, .62, .14, 0, .14, -.21, h], ['b', .08, .5, .2, -.24, .2, -.1, h], ['b', .08, .5, .2, .24, .2, -.1, h]);
  if (s.hair === 'tail') o.push(['s', .16, .16, .16, 0, .42, -.29, '#cf2433'], ['b', .16, .5, .14, 0, .2, -.36, h, .25]);
  if (s.hair === 'bun') o.push(['s', .3, .3, .3, 0, bare ? .66 : .4, bare ? -.1 : -.32, h]);
  if (s.hair === 'spike' && bare) for (const x of [-.15, 0, .15]) for (const z of [-.14, .02, .16]) o.push(['k', .17, .26, .17, x, .64, z, h, z * 1.2, 0, -x * 1.6]);
  if (s.face === 'glasses' || s.face === 'shades') { const c = s.face === 'shades' ? '#0c1626' : '#13294b'; for (const x of [-.11, .11]) s.face === 'shades' ? o.push(['b', .17, .13, .04, x, .31, .235, c]) : o.push(['b', .17, .025, .03, x, .385, .24, c], ['b', .17, .025, .03, x, .235, .24, c], ['b', .025, .17, .03, x - .08, .31, .24, c], ['b', .025, .17, .03, x + .08, .31, .24, c]); o.push(['b', .06, .03, .04, 0, .33, .24, c], ['b', .02, .03, .3, -.22, .33, .1, c], ['b', .02, .03, .3, .22, .33, .1, c]); }
  if (s.face === 'must') o.push(['b', .13, .05, .05, -.065, .165, .23, h, 0, 0, .2], ['b', .13, .05, .05, .065, .165, .23, h, 0, 0, -.2]);
  if (s.face === 'beard') o.push(['b', .44, .1, .1, 0, .05, .19, h], ['b', .05, .22, .3, -.215, .14, .09, h], ['b', .05, .22, .3, .215, .14, .09, h], ['b', .26, .05, .05, 0, .18, .225, h]);
  if (s.face === 'patch') o.push(['b', .15, .14, .04, .11, .31, .235, '#0c1626'], ['b', .46, .03, .46, 0, .39, .01, '#0c1626']);
  if (s.hat === 'cap') o.push(['b', .5, .17, .5, 0, .555, 0, H], ['b', .42, .05, .26, 0, .49, .33, H], ['b', .14, .1, .02, 0, .57, .26, '#ffffff']);
  if (s.hat === 'straw') o.push(['c', .86, .05, .86, 0, .54, 0, '#f0cf7e'], ['t', .54, .26, .54, 0, .68, 0, '#f0cf7e'], ['c', .53, .07, .53, 0, .6, 0, H]);
  if (s.hat === 'helm') o.push(['s', .68, .56, .7, 0, .48, -.03, H], ['b', .1, .1, .6, 0, .74, -.04, '#ffffff']);
  if (s.hat === 'cat') for (const x of [-.15, .15]) o.push(['k', .22, .26, .14, x, .66, 0, H], ['k', .12, .16, .05, x, .64, .06, '#ffb3c4']);
  if (s.hat === 'crown') { o.push(['c', .5, .14, .5, 0, .6, 0, '#ffcf33']); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; o.push(['k', .16, .2, .1, Math.sin(a) * .21, .74, Math.cos(a) * .21, '#ffcf33', 0, a], ['s', .07, .07, .07, Math.sin(a) * .25, .61, Math.cos(a) * .25, H]); } }
  return o;
};
const ownTorso = s => {
  const o = [['b', .56, .62, .32, 0, 1.18, 0, s.top], ['b', .5, .16, .3, 0, .84, 0, s.legC]], B = s.bagC, mark = s.top === '#ffffff' ? '#cf2433' : '#ffffff';
  if (s.pat === 'stripe') for (const y of [1, 1.16, 1.32]) o.push(['b', .57, .06, .33, 0, y, 0, mark]);
  if (s.pat === 'band') o.push(['b', .57, .15, .33, 0, 1.24, 0, mark]);
  if (s.pat === 'heart') { const c = s.top === '#cf2433' ? '#ffffff' : '#ff3b57'; o.push(['s', .14, .14, .06, -.055, 1.26, .17, c], ['s', .14, .14, .06, .055, 1.26, .17, c], ['b', .125, .125, .05, 0, 1.2, .17, c, 0, 0, .785]); }
  if (s.leg === 'skirt') o.push(['t', .92, .42, .74, 0, .76, 0, s.legC]);
  if (s.bag === 'bag') o.push(['b', .1, .76, .35, .02, 1.18, 0, B, 0, 0, .62], ['b', .5, .4, .2, -.02, 1.08, -.27, B], ['b', .3, .2, .03, -.02, 1.1, -.385, '#ffffff'], ['b', .1, .06, .02, -.02, 1.12, -.405, '#cf2433']);
  if (s.bag === 'pack') o.push(['b', .48, .56, .24, 0, 1.18, -.28, B], ['b', .36, .22, .08, 0, 1.05, -.43, B], ['b', .37, .03, .09, 0, 1.17, -.43, '#13294b'], ['b', .07, .58, .34, -.18, 1.2, .01, B], ['b', .07, .58, .34, .18, 1.2, .01, B]);
  if (s.bag === 'cape') o.push(['b', .6, .1, .38, 0, 1.47, -.01, B], ['b', .62, .94, .05, 0, 1.03, -.33, B, .16], ['b', .1, .1, .04, 0, 1.45, .19, '#ffcf33']);
  if (s.bag === 'wing') for (const x of [-1, 1]) for (let i = 0; i < 4; i++) o.push(['b', .52 - i * .07, .16, .06, x * (.42 - i * .04), 1.46 - i * .15, -.24, i % 2 ? B : '#ffffff', 0, x * .35, x * (.55 - i * .2)]);
  return o;
};
const head = s => {
  const eye = (y = .3, z = .235, c = '#13294b') => [['b', .07, .1, .03, -.11, y, z, c], ['b', .07, .1, .03, .11, y, z, c]];
  if (s.kind === 'fox') return [['b', .5, .42, .44, 0, .28, 0, s.skin], ['b', .26, .2, .24, 0, .19, .3, '#ffffff'], ['b', .1, .08, .06, 0, .27, .43, '#13294b'],
    ['k', .24, .32, .16, -.17, .62, 0, s.skin], ['k', .24, .32, .16, .17, .62, 0, s.skin], ...eye(.36, .225)];
  if (s.kind === 'robot') return [['b', .5, .4, .42, 0, .28, 0, s.skin], ['b', .4, .16, .04, 0, .32, .21, '#13294b'], ...eye(.32, .235, '#6ff0ff'),
    ['c', .04, .22, .04, 0, .58, 0, '#56687f'], ['s', .13, .13, .13, 0, .72, 0, s.hat], ['c', .14, .08, .14, -.28, .3, 0, s.hat, 0, 0, 1.57], ['c', .14, .08, .14, .28, .3, 0, s.hat, 0, 0, 1.57]];
  const base = [['b', .42, .44, .42, 0, .26, 0, s.skin], ['b', .09, .08, .08, 0, .23, .23, s.skin], ...eye(.31, .215), ['b', .16, .035, .02, 0, .12, .215, '#8c2f2a'], ['b', .035, .05, .02, -.09, .14, .215, '#8c2f2a'], ['b', .035, .05, .02, .09, .14, .215, '#8c2f2a'],
    ['b', .46, .16, .2, 0, .36, -.14, '#4a2b1b']];
  if (s.kind === 'own') return ownHead(s, base);
  if (s.kind === 'sailor') return [...base, ['c', .5, .1, .5, 0, .5, 0, '#2457c5'], ['c', .6, .12, .6, 0, .6, 0, s.hat], ['s', .1, .1, .1, 0, .69, 0, '#cf2433']];
  return [...base, ['b', .46, .17, .46, 0, .53, 0, s.hat], ['b', .4, .05, .24, 0, .47, .32, s.hat], ['b', .14, .1, .02, 0, .55, .235, '#ffffff']];
};
const runner = id => {
  const s = typeof id === 'object' ? { ...id, kind: 'own' } : SKINS[id] || SKINS[0], g = new T.Group(), inner = new T.Group(), R = { g, inner, limbs: [] };
  g.add(inner);
  const torso = s.kind === 'own' ? ownTorso(s) : [['b', .56, .62, .32, 0, 1.18, 0, s.top], ['b', .5, .16, .3, 0, .84, 0, s.leg],
    ['b', .1, .76, .35, .02, 1.18, 0, s.bag, 0, 0, .62], ['b', .5, .4, .2, -.02, 1.08, -.27, s.bag], ['b', .3, .2, .03, -.02, 1.1, -.385, '#ffffff'], ['b', .1, .06, .02, -.02, 1.12, -.405, '#cf2433']];
  if (s.kind === 'sailor') torso.push(['b', .57, .06, .33, 0, 1.1, 0, '#2457c5'], ['b', .57, .06, .33, 0, 1.28, 0, '#2457c5']);
  if (s.kind === 'fox') torso.push(['s', .26, .26, .8, .18, .86, -.5, s.skin, .5], ['s', .2, .2, .3, .18, 1.03, -.84, '#ffffff', .5]);
  if (s.kind === 'robot') torso.push(['b', .3, .2, .03, 0, 1.25, .17, '#6ff0ff']);
  inner.add(mesh(torso));
  R.head = mesh(head(s)); R.head.position.y = 1.5; R.head.scale.setScalar(1.18); inner.add(R.head);
  const limb = (x, y, parts) => { const o = new T.Group(); o.add(mesh(parts)); o.position.set(x, y, 0); inner.add(o); R.limbs.push(o); return o; };
  const arm = [['b', .17, .36, .2, 0, -.14, 0, s.top], ['b', .14, .3, .15, 0, -.42, .06, s.skin, -.45], ['b', .15, .14, .16, 0, -.56, .14, s.skin]];
  const leg = s.kind === 'own' ? [['b', .22, .42, .25, 0, -.18, 0, s.leg === 'skirt' ? s.skin : s.legC], ['b', s.leg === 'long' ? .2 : .15, .36, s.leg === 'long' ? .23 : .17, 0, -.52, -.02, s.leg === 'long' ? s.legC : s.skin], ['b', .21, .15, .38, 0, -.72, .06, s.shoe]] : [['b', .22, .42, .25, 0, -.18, 0, s.leg], ['b', .15, .36, .17, 0, -.52, -.02, s.skin], ['b', .21, .15, .38, 0, -.72, .06, s.shoe]];
  R.la = limb(-.37, 1.42, arm); R.ra = limb(.37, 1.42, arm); R.ll = limb(-.15, .8, leg); R.rl = limb(.15, .8, leg);
  return R;
};

/* ---- kikötői tárgyak ---- */
const once = f => { let g; return () => new T.Mesh(g || (g = geo(f())), MAT); };
const crates = once(() => [['b', 1.7, .8, .9, 0, .4, 0, '#c4813d'], ['b', 1.76, .1, .96, 0, .74, 0, '#8a5424'], ['b', 1.76, .1, .96, 0, .06, 0, '#8a5424'],
  ['b', .12, .8, .96, -.82, .4, 0, '#8a5424'], ['b', .12, .8, .96, .82, .4, 0, '#8a5424'], ['b', .1, 1.5, .02, 0, .4, .46, '#8a5424', 0, 0, 1.2], ['b', .5, .3, .02, .1, .42, .475, '#fff6e3'], ['b', 1, .14, .7, 0, .85, 0, '#e9b25c']]);
const barrels = once(() => [-.55, .55].flatMap(x => [['c', .84, .84, .84, x, .44, 0, '#1a7f7a'], ['c', .88, .08, .88, x, .2, 0, '#ffcf33'], ['c', .88, .08, .88, x, .68, 0, '#ffcf33'], ['c', .7, .02, .7, x, .87, 0, '#0f5a57']]));
const beam = once(() => [['b', .16, 2.7, .16, -1.02, 1.35, 0, '#13294b'], ['b', .16, 2.7, .16, 1.02, 1.35, 0, '#13294b'], ['b', 2, .85, .2, 0, 1.75, 0, '#ffcf33'],
  ...[-.75, -.25, .25, .75].map(x => ['b', .2, .84, .23, x, 1.75, 0, '#13294b', 0, 0, -.35]), ['s', .2, .2, .2, -1.02, 2.76, 0, '#cf2433'], ['s', .2, .2, .2, 1.02, 2.76, 0, '#cf2433']]);
const box = (col, dark, x = 0, y = 0, z = 0) => [['b', 2.05, 2.3, 5, x, y + 1.2, z, col], ...[-2, -1.2, -.4, .4, 1.2, 2].map(k => ['b', 2.12, 2.1, .22, x, y + 1.2, z + k, dark]),
  ['b', 2.14, .14, 5.06, x, y + 2.32, z, dark], ['b', 2.14, .14, 5.06, x, y + .08, z, dark], ['b', .05, 2, .06, x - .3, y + 1.2, z + 2.53, '#ffffff'], ['b', .05, 2, .06, x + .3, y + 1.2, z + 2.53, '#ffffff'], ['b', .05, 2.1, .04, x, y + 1.2, z + 2.52, dark]];
const PAINT = [['#cf2433', '#a51926'], ['#1a7f7a', '#125e5a'], ['#ffb629', '#d89210'], ['#2457c5', '#1a4197']];
const conts = PAINT.map(p => once(() => box(...p)));
const lamp = once(() => [['c', .12, 4.2, .12, 0, 2.1, 0, '#13294b'], ['b', 1, .1, .1, .4, 4.2, 0, '#13294b'], ['s', .42, .42, .42, .85, 4.05, 0, '#fff3b8'], ['c', .4, .3, .4, 0, .15, 0, '#13294b']]);
const bollard = once(() => [['c', .42, .6, .42, 0, .3, 0, '#13294b'], ['c', .6, .14, .6, 0, .62, 0, '#13294b'], ['c', .44, .12, .44, 0, .36, 0, '#ffffff']]);
const WALL = ['#e8543f', '#ffc23d', '#f58fa0', '#3f9fc9', '#fff0d0', '#f08a3c', '#8fc7a4'];
const houses = WALL.map((w, i) => once(() => {
  const h = 6 + (i * 37 % 4) * 1.3, p = [['b', 5, h, 6, 0, h / 2, 0, w], ['k', 7.8, 2.6, 9, 0, h + 1.3, 0, i % 2 ? '#a8402c' : '#5b3a57'], ['b', .8, 1.6, .8, 1, h + 2, 1.4, '#8a3b2a'],
    ['b', .1, 2.3, 1.3, 2.52, 1.15, 1.6, '#13294b'], ['b', 1.2, .16, 3, 3, 2.75, -1.1, '#ffffff'], ['b', 1.2, .17, .5, 3.02, 2.76, -2, '#cf2433'], ['b', 1.2, .17, .5, 3.02, 2.76, -1.1, '#cf2433'], ['b', 1.2, .17, .5, 3.02, 2.76, -.2, '#cf2433'], ['b', .1, 1.6, 2.4, 2.52, 1.5, -1.1, '#cdeeff']];
  for (let y = 4; y < h - .6; y += 1.9) for (const z of [-1.9, 0, 1.9]) p.push(['b', .12, 1.2, .9, 2.5, y, z, '#ffffff'], ['b', .14, 1, .7, 2.52, y, z, '#2d5577']);
  for (const x of [-1.3, 1.3]) for (let y = 4; y < h - .6; y += 1.9) p.push(['b', .9, 1.2, .12, x, y, 3, '#ffffff'], ['b', .7, 1, .14, x, y, 3.02, '#2d5577']);
  return p;
}));
const boats = [['#cf2433', '#ffffff'], ['#13294b', '#ffcf33'], ['#ffffff', '#1a7f7a']].map(([a, b]) => once(() => [['b', 2.2, 1, 5, 0, .4, 0, a], ['k', 3.1, 2.4, 1, 0, .4, -3.6, a, -1.57], ['b', 2.3, .16, 5.1, 0, .95, 0, b],
  ['b', 1.5, 1.3, 1.8, 0, 1.6, .8, '#fff6e3'], ['b', 1.7, .14, 2.1, 0, 2.3, .8, b], ['b', 1.52, .5, 1.2, 0, 1.75, .8, '#2d5577'], ['c', .1, 4, .1, 0, 3, -.8, '#7a4a24'], ['b', .04, .6, 1, 0, 4.6, -.3, '#cf2433']]));
const sail = once(() => [['b', 1.6, .7, 4.2, 0, .3, 0, '#ffffff'], ['c', .1, 6.5, .1, 0, 3.5, 0, '#7a4a24'], ['b', .06, 4.4, 2, 0, 3.6, 1.1, '#fff6e3', -.18], ['b', .06, 3.4, 1.3, 0, 3, -1, '#ff9d5c', .3]]);
const crane = once(() => [['b', .6, 13, .6, -3, 6.5, -2, '#cf2433'], ['b', .6, 13, .6, 3, 6.5, -2, '#cf2433'], ['b', .6, 13, .6, -3, 6.5, 2, '#cf2433'], ['b', .6, 13, .6, 3, 6.5, 2, '#cf2433'],
  ['b', 6.6, .5, .5, 0, 7, -2, '#ffffff'], ['b', 6.6, .5, .5, 0, 7, 2, '#ffffff'], ['b', 20, .9, 1.4, -1, 13.2, 0, '#cf2433'], ['b', 2, 1.8, 2.2, 3, 14.4, 0, '#13294b'], ['b', .08, 4, .08, -7, 11, 0, '#13294b'], ['b', 2.2, 1.6, 3.4, -7, 8.4, 0, '#ffb629'], ['b', 9, 1.4, 6, 0, -.6, 0, '#8f8a86']]);
const stack = once(() => [...box(...PAINT[0]), ...box(...PAINT[1], 2.4), ...box(...PAINT[2], 1.2, 2.45), ...box(...PAINT[3], 0, 0, -5.6)]);
const light = once(() => [['s', 8, 3, 8, 0, -.6, 0, '#8f8a86'], ['t', 3, 9, 3, 0, 5, 0, '#ffffff'], ['t', 2.66, 1.6, 2.66, 0, 3.4, 0, '#cf2433'], ['t', 2, 1.6, 2, 0, 7.4, 0, '#cf2433'], ['c', 1.4, 1.2, 1.4, 0, 10, 0, '#fff3b8'], ['c', 2.1, .2, 2.1, 0, 9.4, 0, '#13294b'], ['n', 1.8, 1.1, 1.8, 0, 11.1, 0, '#13294b']]);
const coin = once(() => [['c', .72, .12, .72, 0, 0, 0, '#ffcf33', 1.57], ['c', .5, .15, .5, 0, 0, 0, '#f2a900', 1.57], ['b', .1, .3, .18, 0, 0, 0, '#fff3b8']]);
const heart = once(() => [['s', .5, .5, .34, -.2, .15, 0, '#ff3b57'], ['s', .5, .5, .34, .2, .15, 0, '#ff3b57'], ['k', .56, .56, .22, 0, -.2, 0, '#ff3b57', Math.PI]]);
const magnet = once(() => [['b', .22, .6, .22, -.27, .1, 0, '#cf2433'], ['b', .22, .6, .22, .27, .1, 0, '#cf2433'], ['b', .76, .24, .22, 0, -.25, 0, '#cf2433'], ['b', .23, .2, .23, -.27, .45, 0, '#ffffff'], ['b', .23, .2, .23, .27, .45, 0, '#ffffff']]);

/* ---- feliratos kapu ---- */
const FONT = "'Saira Condensed','Arial Narrow',sans-serif";
const sign = (ctx, text, bg, fg) => {
  const W = 512, H = 208; ctx.fillStyle = '#13294b'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = bg; ctx.fillRect(12, 12, W - 24, H - 24); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const set = z => { ctx.font = `800 ${z}px ${FONT}`; };
  const words = String(text).split(' '); let lines = [text], best = 0;
  const size = ls => { let z = ls.length > 1 ? 88 : 128; set(z); while (z > 30 && ls.some(l => ctx.measureText(l).width > W - 54)) set(z -= 4); return z; };
  for (let i = words.length; i > 0; i--) { const ls = i === words.length ? [text] : [words.slice(0, i).join(' '), words.slice(i).join(' ')], z = size(ls); if (z > best) { best = z; lines = ls; } }
  set(best); lines.forEach((l, i) => ctx.fillText(l, W / 2, H / 2 + 6 + (i - (lines.length - 1) / 2) * best * .95));
};
const doorGeo = COL.map(c => { const d = '#' + new T.Color(c).multiplyScalar(.72).getHexString(); return geo([['b', 2.1, 2.6, .14, 0, 1.3, 0, c], ...[-.75, -.25, .25, .75].map(x => ['b', .12, 2.6, .2, x, 1.3, 0, d]), ['b', .9, .6, .22, 0, 1.4, .02, '#fff6e3'], ['b', .62, .06, .24, 0, 1.5, .02, '#13294b', 0, 0, .5], ['b', .62, .06, .24, 0, 1.5, .02, '#13294b', 0, 0, -.5]]); });
const frameGeo = geo([...[-1.5, -.5, .5, 1.5].flatMap(i => [['b', .2, 4.2, .34, i * LANE, 2.1, 0, '#13294b'], ['s', .4, .4, .4, i * LANE, 4.3, 0, '#ffcf33']]), ['b', LANE * 3 + .2, .2, .34, 0, 2.7, 0, '#13294b'], ['b', LANE * 3 + .2, .2, .34, 0, 4.1, 0, '#13294b']]);
const gate = () => {
  const g = new T.Group(); g.add(new T.Mesh(frameGeo, MAT));
  g.doors = []; g.signs = [];
  for (let i = 0; i < 3; i++) {
    const d = new T.Mesh(doorGeo[i], MAT); d.position.x = (i - 1) * LANE; g.add(d); g.doors.push(d);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 208;
    const tex = new T.CanvasTexture(cv), m = new T.Mesh(new T.PlaneGeometry(2.24, 1.2), curve(new T.MeshBasicMaterial({ map: tex })));
    m.position.set((i - 1) * LANE, 3.4, .2); g.add(m);
    g.signs.push({ set: (t, bg = '#fff6e3', fg = '#13294b') => { sign(cv.getContext('2d'), t, bg, fg); tex.needsUpdate = true; }, free: () => { tex.dispose(); m.material.dispose(); m.geometry.dispose(); } });
    g.signs[i].set('?');
  }
  g.free = () => g.signs.forEach(s => s.free());
  return g;
};

/* ---- új pályák tárgyai ---- */
const SNOW = '#ffffff', W1 = '#7a4a24', W2 = '#5e3718';
const win = (x, y, z, c, side) => side ? ['b', .12, 1, .9, x, y, z, c] : ['b', .9, 1, .12, x, y, z, c];
const cabin = ['#a8623a', '#c4813d', '#8a4a34'].map((w, i) => once(() => [['b', 5, 3.4, 6, 0, 1.7, 0, w], ...[.5, 1.3, 2.1, 2.9].map(y => ['b', 5.1, .1, 6.1, 0, y, 0, W2]), ['k', 8.2, 3, 9.6, 0, 4.9, 0, SNOW], ['k', 7.6, 2.6, 9, 0, 4.5, 0, '#6b3f3a'],
  ['b', .9, 2, .9, 1.2, 5.5, 1.2, '#8a5a50'], ['b', 1, .25, 1, 1.2, 6.6, 1.2, SNOW], ['b', .14, 2.2, 1.2, 2.52, 1.1, 1.6, i === 1 ? '#1f8a45' : '#cf2433'], win(2.52, 1.8, -.4, '#ffe27a', 1), win(2.52, 1.8, -2, '#ffe27a', 1), win(-1, 1.8, 3.02, '#ffe27a'), win(1.1, 1.8, 3.02, '#ffe27a'), ['b', 7, .3, 8, 0, .1, 0, SNOW]]));
const pine = snow => once(() => [['c', .5, 1.4, .5, 0, .7, 0, W1], ...[[3.4, 2.4, 2], [2.7, 2.2, 3.3], [1.9, 2, 4.6]].flatMap(([w, h, y]) => [['n', w, h, w, 0, y, 0, snow ? '#2f7a5f' : '#2f8a4a'], ...(snow ? [['n', w * .62, h * .5, w * .62, 0, y + h * .29, 0, SNOW]] : [])])]);
const pineS = pine(true), pineG = pine(false);
const snowman = once(() => [['s', 1.7, 1.6, 1.7, 0, .7, 0, SNOW], ['s', 1.2, 1.15, 1.2, 0, 1.9, 0, SNOW], ['s', .85, .85, .85, 0, 2.75, 0, SNOW], ['n', .16, .6, .16, 0, 2.75, .6, '#f08a3c', 1.57], ['b', .1, .1, .06, -.15, 2.95, .38, '#13294b'], ['b', .1, .1, .06, .15, 2.95, .38, '#13294b'], ['c', .9, .08, .9, 0, 3.1, 0, '#13294b'], ['c', .6, .6, .6, 0, 3.4, 0, '#13294b'], ['b', 1, .22, 1, 0, 2.38, 0, '#cf2433']]);
const snowpile = once(() => [['s', 1.1, .9, .9, -.45, .36, 0, SNOW], ['s', 1.2, 1, .9, .3, .4, 0, '#eaf4fc'], ['s', .7, .8, .7, .7, .3, .1, SNOW], ['b', 1.2, .16, .2, 0, .82, .2, W1, 0, .3]]);
const sled = once(() => [['b', 1.6, .14, .9, 0, .62, 0, '#cf2433'], ['b', 1.7, .1, .1, 0, .2, .35, W1], ['b', 1.7, .1, .1, 0, .2, -.35, W1], ...[-.55, .55].map(x => ['b', .1, .4, .8, x, .4, 0, W1]), ['b', .7, .4, .6, -.2, .85, 0, '#1f8a45'], ['b', .72, .42, .12, -.2, .85, 0, '#ffcf33']]);
const wagon = once(() => [['b', 2.05, 1.7, 5, 0, 1.25, 0, '#1f6f8a'], ['b', 2.1, .5, 5.05, 0, .75, 0, '#cf2433'], ['b', 2.2, .3, 5.2, 0, 2.2, 0, '#13294b'], ['b', 2.15, .2, 5.1, 0, 2.42, 0, SNOW], ['b', .7, .6, .1, -.5, 1.55, 2.5, '#ffe27a'], ['b', .7, .6, .1, .5, 1.55, 2.5, '#ffe27a'], ...[-1.6, 0, 1.6].flatMap(z => [-1.04, 1.04].map(x => ['b', .06, .6, 1, x, 1.5, z, '#ffe27a'])), ...[-1.7, 1.7].flatMap(z => [-.8, .8].map(x => ['c', .6, .25, .6, x, .3, z, '#13294b', 0, 0, 1.57]))]);
const cactus = once(() => [['c', .8, 3.6, .8, 0, 1.8, 0, '#3f8f4a'], ['s', .8, .7, .8, 0, 3.6, 0, '#3f8f4a'], ['c', .5, 1, .5, -.75, 1.6, 0, '#3f8f4a', 0, 0, 1.57], ['c', .5, 1.4, .5, -1.1, 2.2, 0, '#3f8f4a'], ['c', .5, .9, .5, .7, 2.2, 0, '#3f8f4a', 0, 0, 1.57], ['c', .5, 1.2, .5, 1.05, 2.7, 0, '#3f8f4a'], ['s', .4, .3, .4, 0, 4, 0, '#ff5fa2']]);
const palm = once(() => [...[0, 1, 2, 3, 4].map(i => ['c', .55 - i * .05, 1.15, .55 - i * .05, i * i * .06, .55 + i * 1.05, 0, i % 2 ? '#9c6a3a' : '#b07c46', 0, 0, -i * .07]), ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => { const a = i * .9; return [['b', .55, .1, 1.7, 1.1 + Math.sin(a) * .8, 5.6, Math.cos(a) * .8, '#3f9a4a', .15, a], ['b', .45, .1, 1.3, 1.1 + Math.sin(a) * 2, 5.15, Math.cos(a) * 2, '#2f8540', .6, a]]; }), ['s', .4, .4, .4, .9, 5.3, .3, W1], ['s', .4, .4, .4, 1.3, 5.3, -.2, W1]]);
const pyramid = once(() => [['k', 48, 24, 48, 0, 12, 0, '#e3ae62'], ['k', 9, 4.6, 9, 0, 21.9, 0, '#ffcf33']]);
const pillar = once(() => [['b', 1.8, .5, 1.8, 0, .25, 0, '#c98f4e'], ['c', 1.1, 4.4, 1.1, 0, 2.6, 0, '#eec688'], ...[1.2, 2.6, 4].map(y => ['c', 1.2, .2, 1.2, 0, y, 0, '#2f9fc4']), ['b', 1.8, .5, 1.8, 0, 5, 0, '#c98f4e']]);
const tent = ['#cf2433', '#2457c5', '#1a7f7a'].map(c => once(() => [['k', 6.4, 3, 6.4, 0, 3.6, 0, c], ['b', 4.4, 2.2, 4.4, 0, 1.1, 0, '#fff0d0'], ...[-1.6, 0, 1.6].map(z => ['b', 4.46, 2.2, .6, 0, 1.1, z, c]), ['b', .1, 1.9, 1.2, 2.25, .95, .8, '#5b3a26'], ['s', .4, .4, .4, 0, 5.1, 0, '#ffcf33']]));
const jars = once(() => [-.55, .05, .6].flatMap((x, i) => { const c = ['#c8553a', '#e08a3c', '#a8402c'][i]; return [['s', .62, .72, .62, x, .4, 0, c], ['c', .3, .3, .3, x, .78, 0, c], ['c', .42, .08, .42, x, .92, 0, '#fff0d0'], ['c', .64, .08, .64, x, .44, 0, '#2f9fc4']]; }));
const rock = once(() => [['s', 1.2, .9, .9, -.3, .36, 0, '#c98f4e'], ['s', 1, 1.1, .8, .42, .4, 0, '#b67c40'], ['s', .5, .4, .5, .1, .8, .1, '#deaa68']]);
const temple = once(() => [['b', 2.05, 2.3, 5, 0, 1.15, 0, '#e0ac66'], ['b', 2.2, .25, 5.1, 0, 2.35, 0, '#b67c40'], ['b', 2.2, .25, 5.1, 0, .12, 0, '#b67c40'], ...[-1.6, 0, 1.6].flatMap(z => [['b', 2.12, 1.6, .2, 0, 1.2, z, '#c98f4e']]), ['s', .9, .5, .1, 0, 1.45, 2.52, '#fff0d0'], ['s', .32, .32, .16, 0, 1.45, 2.55, '#13294b'], ['b', 1, .1, .08, 0, 1.8, 2.54, '#13294b'], ['b', .1, .45, .08, -.1, .98, 2.54, '#13294b']]);
const TOWER = ['#343a78', '#4a2f7a', '#22406e', '#5b2f6b', '#2b2f5e'];
const tower = TOWER.map((w, i) => once(() => { const h = 11 + (i * 53 % 5) * 3.2, o = [['b', 5.4, h, 6.6, 0, h / 2, 0, w], ['b', 3.4, 1.6, 4, 0, h + .8, 0, '#20234a'], ['c', .1, 3, .1, 0, h + 3, 0, '#8f95c9'], ['s', .3, .3, .3, 0, h + 4.6, 0, '#ff4f6a'], ['b', .2, 1, 5.6, 2.75, 2.9, 0, ['#ff5fa2', '#45e0e8', '#ffcf33', '#8dff9a', '#ff8a4a'][i]], ['b', .1, 2, 5, 2.72, 1.2, 0, '#ffe9a8']];
  for (let y = 4.6, r = 0; y < h - .8; y += 1.7, r++) { for (let k = 0; k < 4; k++) if ((r * 7 + k * 5 + i) % 4) o.push(['b', .1, .95, .9, 2.72, y, -2.4 + k * 1.6, (r + k) % 3 ? '#ffe27a' : '#9fd8ff']); for (let k = 0; k < 3; k++) if ((r * 5 + k * 3 + i) % 3) o.push(['b', .9, .95, .1, -1.6 + k * 1.6, y, 3.32, '#ffe27a']); } return o; }));
const car = ['#cf2433', '#ffcf33', '#45e0e8'].map(c => once(() => [['b', 1.9, .6, 4, 0, .65, 0, c], ['b', 1.6, .6, 2, 0, 1.2, -.2, '#9fd8ff'], ['b', 1.62, .14, 2, 0, 1.55, -.2, c], ['b', .4, .2, .1, -.6, .7, 2.02, '#fff3b8'], ['b', .4, .2, .1, .6, .7, 2.02, '#fff3b8'], ...[-1.2, 1.2].flatMap(z => [-.85, .85].map(x => ['c', .7, .3, .7, x, .35, z, '#13142c', 0, 0, 1.57]))]));
const cones = once(() => [-.6, 0, .6].flatMap(x => [['b', .5, .08, .5, x, .04, 0, '#e0701a'], ['n', .42, .85, .42, x, .46, 0, '#ff7a2a'], ['t', .3, .16, .3, x, .48, 0, SNOW]]));
const bins = once(() => [['b', .8, .8, .7, -.45, .42, 0, '#1f8a45'], ['b', .86, .1, .76, -.45, .86, 0, '#156534'], ['b', .8, .7, .7, .45, .37, 0, '#2457c5'], ['b', .86, .1, .76, .45, .76, 0, '#1a4197'], ['b', .3, .2, .02, -.45, .5, .36, SNOW], ['b', .3, .2, .02, .45, .45, .36, SNOW]]);
const bus = once(() => [['b', 2.05, 2, 5, 0, 1.35, 0, '#d8262f'], ['b', 2.1, .16, 5.05, 0, 1.3, 0, '#ffcf33'], ['b', 1.8, .7, .1, 0, 1.85, 2.5, '#9fd8ff'], ['b', 1.1, .24, .1, 0, 2.28, 2.52, '#13142c'], ['b', .8, .1, .12, 0, 2.28, 2.53, '#ffcf33'], ['b', .35, .25, .1, -.7, .75, 2.52, '#fff3b8'], ['b', .35, .25, .1, .7, .75, 2.52, '#fff3b8'], ...[-1.8, -.6, .6, 1.8].flatMap(z => [-1.04, 1.04].map(x => ['b', .06, .65, 1, x, 1.85, z, '#ffe9a8'])), ...[-1.6, 1.6].flatMap(z => [-.85, .85].map(x => ['c', .75, .3, .75, x, .38, z, '#13142c', 0, 0, 1.57])), ['b', 1.9, .2, 4.8, 0, 2.42, 0, '#a51926']]);
const oak = ['#4fa04a', '#7db548', '#e08a3c'].map(c => once(() => [['c', .9, 3, .9, 0, 1.5, 0, W1], ['s', 4, 3.2, 4, 0, 4.2, 0, c], ['s', 2.8, 2.4, 2.8, 1.2, 5.4, .4, c], ['s', 2.6, 2.2, 2.6, -1.3, 5, -.5, c]]));
const shroom = ['#cf2433', '#a3327f'].map(c => once(() => [['t', 1.3, 2.4, 1.3, 0, 1.2, 0, '#fff0d0'], ['s', 3.6, 2, 3.6, 0, 2.7, 0, c], ...[[0, 3.65, .3], [-.9, 3.2, .9], [1, 3.2, .8], [.3, 3, 1.5], [-1.4, 2.9, -.2]].map(([x, y, z]) => ['s', .6, .35, .6, x, y, z, SNOW]), ['b', .5, .8, .1, 0, .7, .55, W1]]));
const bush = once(() => [['s', 1.8, 1.4, 1.6, 0, .6, 0, '#3f8f4a'], ['s', 1.2, 1, 1.2, .9, .4, .2, '#5aa84a'], ['s', .22, .22, .22, -.3, 1.1, .6, '#ff5a6e'], ['s', .22, .22, .22, .5, .9, .7, '#ff5a6e'], ['s', .22, .22, .22, -.6, .6, .7, '#ff5a6e']]);
const logs = once(() => [['c', .42, 1.8, .42, 0, .22, .24, W1, 0, 0, 1.57], ['c', .42, 1.8, .42, 0, .22, -.24, '#8a5a2e', 0, 0, 1.57], ['c', .42, 1.8, .42, 0, .6, 0, '#94602f', 0, 0, 1.57], ...[[.22, .24], [.22, -.24], [.6, 0]].flatMap(([y, z]) => [-.91, .91].map(x => ['c', .3, .02, .3, x, y, z, '#e9c48a', 0, 0, 1.57]))]);
const stump = once(() => [['t', 1.5, .85, 1.1, 0, .42, 0, W1], ['c', .98, .06, .74, 0, .86, 0, '#e9c48a'], ['s', .4, .24, .4, .55, .62, .3, '#cf2433'], ['c', .14, .3, .14, .55, .48, .3, '#fff0d0'], ['b', .3, .2, .5, -.6, .1, .3, W2]]);
const trunk = once(() => [['c', 2.2, 5, 2.2, 0, 1.12, 0, W1, 1.57], ['c', 1.7, .06, 1.7, 0, 1.12, 2.5, '#e9c48a', 1.57], ['c', 1.1, .08, 1.1, 0, 1.12, 2.51, '#c99a5c', 1.57], ['c', .5, .1, .5, 0, 1.12, 2.52, '#e9c48a', 1.57], ['s', 2, .5, 3.6, 0, 2.15, -.3, '#5aa84a'], ['s', .5, .3, .5, .3, 2.45, 1.4, '#cf2433']]);
const beamOf = (post, a, b) => once(() => [['b', .16, 2.7, .16, -1.02, 1.35, 0, post], ['b', .16, 2.7, .16, 1.02, 1.35, 0, post], ['b', 2, .85, .2, 0, 1.75, 0, a], ...[-.75, -.25, .25, .75].map(x => ['b', .2, .84, .23, x, 1.75, 0, b, 0, 0, -.35]), ['s', .22, .22, .22, -1.02, 2.76, 0, b], ['s', .22, .22, .22, 1.02, 2.76, 0, b]]);

/* ---- talaj és ég ---- */
const paint = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t; };
const strip = (w, x, y, tex, len, rx = 1) => { // len: ennyi egység egy minta
  const g = new T.PlaneGeometry(w, 200, 1, 80).rotateX(-Math.PI / 2), m = new T.Mesh(g, curve(new T.MeshLambertMaterial({ map: tex })));
  tex.repeat.set(rx, 200 / len); m.position.set(x, y, -80); m.scroll = d => { tex.offset.y = (d / len) % 1; }; return m;
};
const planks = (cols, gap, line) => paint(256, 512, c => {
  for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(0, i * 64, 256, 64); c.fillStyle = gap; c.fillRect(0, i * 64, 256, 4); for (let k = 0; k < 5; k++) { c.globalAlpha = .35; c.fillRect((i * 71 + k * 57) % 230, i * 64 + 14 + k * 9, 34, 2); c.globalAlpha = 1; } }
  c.fillStyle = line; for (const x of [88, 164]) for (let i = 0; i < 4; i++) c.fillRect(x, i * 128 + 10, 5, 70);
});
const slabs = (a, b, gap, line) => paint(256, 512, c => {
  c.fillStyle = gap; c.fillRect(0, 0, 256, 512); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { c.fillStyle = (x + y * 3) % 2 ? a : b; c.fillRect(x * 85 + (y % 2) * 42 + 2, y * 64 + 2, 81, 60); }
  c.fillStyle = line; for (const x of [84, 167]) for (let i = 0; i < 4; i++) c.fillRect(x, i * 128 + 10, 5, 70);
});
const tar = (a, spot, line) => paint(256, 512, c => { c.fillStyle = a; c.fillRect(0, 0, 256, 512); c.fillStyle = spot; for (let i = 0; i < 160; i++) c.fillRect(i * 97 % 256, i * 211 % 512, 4, 4); c.fillStyle = line; for (const x of [84, 167]) for (let i = 0; i < 4; i++) c.fillRect(x, i * 128 + 10, 5, 76); });
const dots = (a, cols, w = 16, h = 6) => paint(512, 512, c => { c.fillStyle = a; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 90; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(i * 97 % 512, i * 173 % 512, w + i % 14, h); } });
const tiles = (a, gap) => paint(512, 128, c => { c.fillStyle = a; c.fillRect(0, 0, 512, 128); c.fillStyle = gap; for (let y = 0; y < 4; y++) { c.fillRect(0, y * 32, 512, 2); for (let x = 0; x < 13; x++) c.fillRect(x * 42 + (y % 2) * 20, y * 32, 2, 32); } });
const kerb = (a, b) => paint(8, 64, c => { c.fillStyle = a; c.fillRect(0, 0, 8, 64); c.fillStyle = b; c.fillRect(0, 0, 8, 32); });
const skyPic = t => paint(1024, 512, c => {
  const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, t.sky[0]); g.addColorStop(.32, t.sky[1]); g.addColorStop(.55, t.fog); g.addColorStop(1, t.fog); c.fillStyle = g; c.fillRect(0, 0, 1024, 512);
  if (t.stars) { c.fillStyle = '#ffffff'; for (let i = 0; i < 130; i++) { const z = 1 + i % 3; c.globalAlpha = .4 + i % 4 * .2; c.fillRect(i * 137 % 1024, i * 71 % 250, z, z); } c.globalAlpha = 1; }
  c.fillStyle = t.sun; c.beginPath(); c.arc(640, 170, 30, 0, 7); c.fill();
  if (t.stars) { c.fillStyle = t.sky[1]; c.beginPath(); c.arc(652, 162, 26, 0, 7); c.fill(); }
  c.fillStyle = t.cloud; for (const [x, y, r] of [[400, 110, 17], [425, 102, 23], [452, 112, 16], [590, 66, 12], [610, 60, 18], [632, 67, 12], [300, 190, 11], [320, 184, 16], [342, 191, 11], [800, 130, 15], [824, 122, 21], [850, 132, 14]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  c.fillStyle = t.hill; c.beginPath(); c.moveTo(0, 300); for (let x = 0; x <= 1024; x += 16) c.lineTo(x, t.sharp ? 268 - 34 * Math.abs((x / 64) % 2 - 1) - 14 * Math.abs((x / 27) % 2 - 1) : 262 - 16 * Math.sin(x / 61) - 11 * Math.sin(x / 23 + 1)); c.lineTo(1024, 300); c.fill();
  const f = c.createLinearGradient(0, 240, 0, 300); f.addColorStop(0, t.fog + '00'); f.addColorStop(1, t.fog); c.fillStyle = f; c.fillRect(0, 240, 1024, 60);
});

/* ---- pályák: a gép sorsolja ki, melyiken fut a játékos ---- */
const E = LANE * 1.5, GROUND = -.1;
const THEMES = [
  { name: 'Kikötő', fog: '#ffd49a', sky: ['#2f9fc4', '#8fd0cf'], sun: '#fff6e3', cloud: '#ffffffcc', hill: '#e9ad86', light: [0xfff4e0, 0x9a7f8f, .82, 0xffe2b0, .72],
    road: () => planks(['#d99a5b', '#cf8f50', '#e0a566', '#d29557'], '#9c6230', '#fff6e3'), edge: ['#ffffff', '#cf2433'], left: () => [tiles('#d9b58c', '#bd946a'), 8], right: () => [dots('#12929b', ['#bdeee6', '#2cabb0', '#2cabb0'], 10, 5), 26, 6], water: true,
    low: [crates, barrels], high: beam, block: conts,
    deco: put => {
      for (let i = 0; i < 18; i++) put(houses[i * 5 % houses.length](), -11.5 - (i % 3) * .5, 12 - i * 8, 144, 0, -.1);
      for (let i = 0; i < 9; i++) put(lamp(), -4.7, 4 - i * 16, 144);
      for (let i = 0; i < 12; i++) put(bollard(), 4.45, 8 - i * 12, 144);
      for (let i = 0; i < 6; i++) put(i % 3 === 2 ? sail() : boats[i % 3 === 0 ? i / 3 : 2](), 8.5 + i * 37 % 9, 2 - i * 24, 144, -.9, .12 * (i % 3 - 1));
      for (let i = 0; i < 4; i++) put(sail(), 26 + i * 11 % 17, -8 - i * 40, 160, -.9, .5);
      put(crane(), 16, -52, 288, -.4); put(crane(), 17, -190, 288, -.4); put(light(), 25, -120, 288, -.9); put(stack(), -6.9, -30, 144, -.1);
    } },
  { name: 'Havas falu', fog: '#dbeaf6', sky: ['#4d93d6', '#a9d0ee'], sun: '#fffbe6', cloud: '#ffffffdd', hill: '#b4cfe6', sharp: true, light: [0xffffff, 0x8fa9c9, .84, 0xfff0d8, .55],
    road: () => slabs('#a9c4da', '#b8d0e3', '#8fb0ca', '#ffffff'), edge: ['#ffffff', '#1f8a45'], left: () => [dots('#eef5fb', ['#d6e6f3', '#ffffff']), 26, 2], right: () => [dots('#eef5fb', ['#d6e6f3', '#ffffff']), 26, 6],
    low: [snowpile, sled], high: beamOf('#7a4a24', '#ffffff', '#cf2433'), block: [wagon],
    deco: put => {
      for (let i = 0; i < 9; i++) { put(cabin[i % 3](), -10.5 - i % 2, 8 - i * 16, 144, 0, .05); put(pineS(), -7.4 - i % 3 * .8, 0 - i * 16, 144); }
      for (let i = 0; i < 16; i++) put(pineS(), 7.5 + i * 47 % 15, 10 - i * 9, 144, 0, i);
      for (let i = 0; i < 4; i++) { put(snowman(), i % 2 ? 6 : -5.8, -10 - i * 36, 144, 0, i % 2 ? -.6 : .6); put(cabin[i % 3](), 15, -30 - i * 36, 144, 0, 3); }
      for (let i = 0; i < 6; i++) put(lamp(), -4.6, -4 - i * 24, 144);
    } },
  { name: 'Sivatag', fog: '#ffe0ae', sky: ['#2a9ccf', '#9fdcdc'], sun: '#fff3b8', cloud: '#ffffff88', hill: '#e6b06c', light: [0xfff6dc, 0xb98a5a, .84, 0xffe0a0, .68],
    road: () => slabs('#cf9a5a', '#d9a767', '#a97642', '#fff0d0'), edge: ['#fff0d0', '#2f9fc4'], left: () => [dots('#e8bd78', ['#dcae66', '#f0ca8a'], 30, 4), 22, 2], right: () => [dots('#e8bd78', ['#dcae66', '#f0ca8a'], 30, 4), 22, 6],
    low: [jars, rock], high: beamOf('#b67c40', '#2f9fc4', '#ffcf33'), block: [temple],
    deco: put => {
      put(pyramid(), 46, -90, 320, -1); put(pyramid(), -50, -200, 320, -1); put(pyramid(), 52, -280, 320, -1);
      for (let i = 0; i < 9; i++) { put(i % 3 ? cactus() : palm(), -7 - i * 31 % 8, 6 - i * 16, 144, 0, i); put(i % 2 ? palm() : cactus(), 6.6 + i * 23 % 9, 0 - i * 16, 144, 0, i * 2); }
      for (let i = 0; i < 6; i++) put(tent[i % 3](), i % 2 ? 12.5 : -11.5, -4 - i * 24, 144, 0, i % 2 ? 2.9 : -.1);
      for (let i = 0; i < 8; i++) put(pillar(), i % 2 ? 5.1 : -5.1, -12 - (i >> 1) * 36, 144);
    } },
  { name: 'Éjszakai nagyváros', fog: '#46327e', sky: ['#0c1034', '#29206a'], sun: '#fff3c9', cloud: '#5a4a9a66', hill: '#38296e', stars: true, light: [0xe6e2ff, 0x5a4f90, .95, 0xd0d6ff, .55],
    road: () => tar('#3b3f66', '#4a4f7c', '#ffe27a'), edge: ['#45e0e8', '#ff5fa2'], left: () => [tiles('#4b4a7c', '#37366a'), 8], right: () => [tiles('#4b4a7c', '#37366a'), 8, 3],
    low: [cones, bins], high: beamOf('#8f95c9', '#ffcf33', '#13142c'), block: [bus],
    deco: put => {
      for (let i = 0; i < 16; i++) { put(tower[i * 3 % 5](), -11.5, 10 - i * 9, 144); put(tower[(i * 2 + 1) % 5](), 12.5, 6 - i * 9, 144, 0, Math.PI); }
      for (let i = 0; i < 6; i++) { put(car[i % 3](), 6.9, -6 - i * 24, 144, 0, i % 2 ? Math.PI : 0); put(lamp(), -4.7, -2 - i * 24, 144); put(car[(i + 1) % 3](), -7, -16 - i * 24, 144); }
    } },
  { name: 'Varázserdő', fog: '#d9efb9', sky: ['#3aa6b8', '#a4dcc0'], sun: '#fff9d6', cloud: '#ffffffaa', hill: '#93c48a', light: [0xf8ffe6, 0x6f8a5a, .84, 0xfff0b8, .62],
    road: () => planks(['#b98550', '#ad7a46', '#c08c57'], '#85582e', '#fff0d0'), edge: ['#7db548', '#4fa04a'], left: () => [dots('#6fae52', ['#5d9c45', '#86c261', '#ffe27a'], 8, 6), 22, 2], right: () => [dots('#6fae52', ['#5d9c45', '#86c261', '#ff9ac0'], 8, 6), 22, 6],
    low: [logs, stump], high: beamOf('#7a4a24', '#a3327f', '#ffcf33'), block: [trunk],
    deco: put => {
      for (let i = 0; i < 12; i++) { put(oak[i % 3](), -8 - i * 29 % 7, 10 - i * 12, 144, 0, i); put(i % 2 ? oak[(i + 1) % 3]() : pineG(), 8 + i * 41 % 10, 4 - i * 12, 144, 0, i * 2); }
      for (let i = 0; i < 8; i++) { put(shroom[i % 2](), i % 2 ? 6.2 : -6.2, -8 - i * 18, 144, 0, i % 2 ? -.4 : .4); put(bush(), i % 2 ? -5.2 : 5.2, 0 - i * 18, 144, 0, i); }
      for (let i = 0; i < 6; i++) put(pineG(), i % 2 ? 22 : -18, -10 - i * 24, 144);
    } }
];
const scene = new T.Scene(); scene.fog = new T.Fog(0xffffff, 45, 125);
const hemi = new T.HemisphereLight(0xffffff, 0xffffff, 1), sun = new T.DirectionalLight(0xffffff, 1); sun.position.set(6, 10, 7); scene.add(hemi, sun);
const sky = new T.Mesh(new T.PlaneGeometry(520, 260), new T.MeshBasicMaterial({ fog: false, depthWrite: false })); sky.renderOrder = -1; sky.position.set(0, -14, -190); scene.add(sky);
const shade = new T.Mesh(new T.CircleGeometry(.52, 18).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x3a1f10, transparent: true, opacity: .35, depthWrite: false })); shade.position.y = .03; scene.add(shade);
let deco = [], strips = [], theme = null;
const setTheme = i => {
  const t = THEMES[i] || THEMES[0]; if (t === theme) return t.name; theme = t;
  deco.forEach(d => scene.remove(d.o)); deco = [];
  strips.forEach(m => { scene.remove(m); m.material.map.dispose(); m.material.dispose(); m.geometry.dispose(); });
  sky.material.map?.dispose(); sky.material.map = skyPic(t); sky.material.needsUpdate = true;
  scene.fog.color.set(t.fog); const [a, b, k, c, m] = t.light; hemi.color.set(a); hemi.groundColor.set(b); hemi.intensity = k; sun.color.set(c); sun.intensity = m;
  const [l, ll, lx] = t.left(), [r, rl, rx] = t.right();
  strips = [strip(LANE * 3 + .5, 0, 0, t.road(), 9), strip(.35, -E - .3, .12, kerb(...t.edge), 3), strip(.35, E + .3, .12, kerb(...t.edge), 3), strip(t.water ? 40 : 90, -E - (t.water ? 20.4 : 45.4), GROUND, l, ll, t.water ? 1 : (lx || 2)), t.water ? strip(150, 78, -.9, r, rl, rx) : strip(90, E + 45.4, GROUND, r, rl, rx > 3 ? 4 : 2)];
  if (t.water) strips.push(strip(.5, E + .55, -.5, paint(8, 8, c => { c.fillStyle = '#7d4c22'; c.fillRect(0, 0, 8, 8); }), 4));
  scene.add(...strips);
  // díszlet: a játékos mögé kerülő elem előre ugrik
  t.deco((o, x, z, step, y = 0, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; scene.add(o); deco.push({ o, p: -z, step }); });
  return t.name;
};
const scenery = D => { for (const d of deco) { let z = D - d.p; while (z > 24) { d.p += d.step; z -= d.step; } while (z < 24 - d.step) { d.p -= d.step; z += d.step; } d.o.position.z = z; d.o.visible = z > -135; } for (const s of strips) s.scroll(D); };
setTheme(0);

const bits = []; const bitGeo = ['#ffcf33', '#ffffff', '#cf2433', '#1a7f7a'].map(c => geo([['b', .26, .18, .04, 0, 0, 0, c]]));
for (let i = 0; i < 44; i++) { const m = new T.Mesh(bitGeo[i % 4], MAT); m.visible = false; scene.add(m); bits.push({ m, t: 0, v: new T.Vector3() }); }
const burst = (x, y, z, n = 44) => bits.slice(0, n).forEach(b => { b.t = 1.1; b.m.visible = true; b.m.position.set(x, y, z); b.v.set((Math.random() - .5) * 9, 3 + Math.random() * 6, (Math.random() - .9) * 8); });
const moveBits = dt => { for (const b of bits) if (b.t > 0) { b.t -= dt; b.v.y -= 15 * dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += 9 * dt; b.m.rotation.z += 7 * dt; if (b.t <= 0) b.m.visible = false; } };
return { T, scene, LANE, SKINS, PARTS, ME, bend, sky, shade, runner, THEMES, setTheme, low: () => one(theme.low)(), beam: () => theme.high(), cont: () => one(theme.block)(), coin, heart, magnet, gate, scenery, burst, moveBits, geo };
})();
