// Szófutár: háromsávos futós szójáték. Külön lapként, keretben fut (js/views/runner.js); a kerettel a HOST objektumon át beszél.
// Szavak: words.json (készíti: tools/szofutar-szavak.py), mondatok: sentences.js, 3D világ és pályák: world.js.
{
const HOST = (() => { try { return window.parent !== window ? window.parent.lpRunner : null; } catch (e) { return null; } })() || null;
const { T, scene, LANE, SKINS, PARTS, ME } = World;
const OPEN = 5000; // ennyi összegyűjtött ponttól lehet a saját figurával futni
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const $ = i => document.getElementById(i), rnd = n => Math.floor(Math.random() * n), one = a => a[rnd(a.length)];
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NS = `lp_run_${HOST?.uid || '-'}_`; // tanulónként külön mentés
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(NS + k)) ?? d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ICON = {
  heart: '<svg viewBox="0 0 24 24" fill="#ff5a6e"><path d="M12 21C3 14 2 10 2 7.500A5.300 5.300 0 0 1 12 5a5.300 5.300 0 0 1 10 2.500C22 10 21 14 12 21z"/></svg>',
  lost: '<svg viewBox="0 0 24 24" fill="none" stroke="#8fa0bd" stroke-width="2"><path d="M12 21C3 14 2 10 2 7.500A5.300 5.300 0 0 1 12 5a5.300 5.300 0 0 1 10 2.500C22 10 21 14 12 21z"/></svg>',
  coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffcf33"/><circle cx="12" cy="12" r="6.500" fill="#f2a900"/></svg>',
  say: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  mute: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};

/* ---- mentett adatok ---- */
let W = {}, lv = get('szf_lv', HOST?.level || 'A1'), sound = get('szf_snd', true), purse = get('szf_coins', 0), own = get('szf_own', [0]), skin = get('szf_skin', 0), best = get('szf_best', {});
if (!LV.includes(lv)) lv = 'A1'; 
let total = get('szf_total', null) ?? Object.values(best).reduce((a, b) => a + b, 0); // minden futás pontja összeadódik, nem fogy el
const partsOk = o => { const r = { ...ME }; for (const { rows } of PARTS) for (const [k, , list] of rows) if (list.some(x => x[0] === o?.[k])) r[k] = o[k]; return r; };
const priceOf = o => Math.max(OPEN, ...PARTS.flatMap(p => p.rows).map(([k, , list]) => list.find(x => x[0] === o[k])[2]));
let me = partsOk(get('szf_me', ME)), draft = partsOk(get('szf_draft', me)), tab = 0;
if (skin === 'own' ? total < priceOf(me) : !own.includes(skin)) skin = 0;
const learnAll = get('szf_learn', {});
const learn = () => learnAll[lv] ??= { n: 0, seen: [], ret: [] }; // ret: { id, at, c } – ennyiedik kérdésnél jön vissza, c: hányszor tudta azóta

/* ---- hang, zene, felolvasás ---- */
let ac = null, duck = 0;
const tone = (f, d = .1, t = 0, v = .12, type = 'triangle', to = 0) => {
  if (!sound || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
  g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d);
};
const wake = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} };
const TUNE = [0, 4, 7, 12, 7, 4, 9, 7, 5, 9, 12, 17, 12, 9, 7, 5, -3, 0, 4, 9, 4, 0, 7, 4, -5, 2, 7, 11, 14, 11, 7, 2], BASS = [0, 5, -3, -5];
let beatT = 0, beatN = 0;
const music = dt => { beatT -= dt; if (beatT > 0) return; beatT += .165; const v = duck > 0 ? .012 : .035, n = beatN++ % 32; tone(262 * 2 ** (TUNE[n] / 12), .15, 0, v, 'square'); if (n % 4 === 0) tone(131 * 2 ** (BASS[n >> 3] / 12), .28, 0, v * 2.6); if (n % 4 === 2) tone(1900, .03, 0, v * .7, 'square'); };
const synth = window.speechSynthesis;
const voice = () => { try { return synth?.getVoices().find(v => /^en[-_]GB/i.test(v.lang)) || synth?.getVoices().find(v => /^en/i.test(v.lang)); } catch (e) { return null; } };
try { synth?.getVoices(); } catch (e) {}
const speak = t => { try { const u = new SpeechSynthesisUtterance(t), v = voice(); u.lang = 'en-GB'; if (v) u.voice = v; u.rate = .9; synth.cancel(); synth.speak(u); duck = 1.6; } catch (e) {} };
const buzz = p => { try { navigator.vibrate?.(p); } catch (e) {} };

/* ---- kérdések ---- */
const ALIKE = ['bicikli kerékpár', 'autó kocsi', 'lakás ház otthon lakóhely', 'ruha öltözet viselet ruhák', 'kedves barátságos', 'okos értelmes', 'gyors fürge', 'szép csinos jóképű', 'üzlet bolt', 'munka állás', 'kicsi apró', 'nagy óriási', 'boldog vidám elégedett', 'fizetés bér', 'hiba tévedés', 'kirándulás túra utazás út', 'beszélget cseveg beszél', 'erdő dzsungel', 'út sáv ösvény', 'fél megrémült rémisztő', 'fogalom gondolat', 'gerinc derék', 'emberek szülők barát', 'mérgező méreg', 'gyógyszer tabletta', 'zaj hang', 'díszítés dekoráció', 'gazda munkás', 'orvos ápoló', 'bútor szekrény', 'vagyon nyereség', 'ételek étel', 'rendszer keret', 'lelkes rajongó', 'pénz készpénz bankjegy érmék', 'tábla címke', 'elbocsátott elbocsátás', 'határozott határozatlan'].map(s => s.split(' '));
const near = (a, b) => a[0].toLowerCase() === b[0].toLowerCase() || a[1].toLowerCase().split(' ').some(t => b[1].toLowerCase().split(' ').some(u => t === u || (t.length > 4 && u.length > 4 && t.slice(0, 5) === u.slice(0, 5)) || ALIKE.some(g => g.includes(t) && g.includes(u))));
// azonosító: 'bridge' vagy '#3' a saját szintről, 'A2:bridge' vagy '#A2:3' a következő szintről
const ref = id => { const s = id[0] === '#', [a, b] = (s ? id.slice(1) : id).split(':'); return { s, l: b ? a : lv, key: b || a }; };
const wordOf = id => { const r = ref(id); return W[r.l]?.find(w => w[0] === r.key); };
const sent = id => { const r = ref(id); return SENTENCES[r.l]?.[+r.key]; };
// nehezedés: R.heat a jó válaszokkal nő, hibánál visszalép; half-ig a szint könnyebb fele jön, next fölött a következő szintből is
const RISE = () => lv === 'A1' ? { half: 9, next: 20, max: .2 } : { half: 5, next: 11, max: .5 };
const stage = () => { const r = RISE(); return R.heat >= r.next ? 2 : R.heat >= r.half ? 1 : 0; };
const choose = gap => { // a listák könnyűtől nehézig vannak sorba rakva
  const L = learn(), r = RISE(), up = LV[LV.indexOf(lv) + 1], busy = new Set(L.ret.map(x => x.id)), done = new Set(L.seen);
  const over = R.heat - r.next, plus = up && over >= 0 && Math.random() < Math.min(r.max, r.max * .5 + over * .025);
  const l = plus ? up : lv, ids = (gap ? SENTENCES[l].map((_, i) => '#' + (plus ? up + ':' : '') + i) : W[l].map(w => (plus ? up + ':' : '') + w[0])), n = ids.length;
  const hi = plus ? Math.min(1, .3 + over * .02) : Math.min(1, .4 + .6 * R.heat / r.next), lo = plus ? 0 : Math.max(0, hi - .55);
  const open = ids.filter(i => !done.has(i) && !busy.has(i)), free = new Set(open), near = ids.slice(Math.floor(lo * n), Math.ceil(hi * n)).filter(i => free.has(i));
  if (near.length) return one(near);
  if (open.length) return hi < .7 ? open[0] : one(open);
  const all = new Set(ids); L.seen = L.seen.filter(i => !all.has(i)); return one(ids.filter(i => !busy.has(i))) || one(ids);
};
// melyik sorszámú kérdés legyen hiányos mondat (ezekre több olvasási idő jár)
const isGap = n => n % 5 === 3 || (n > 0 && n % 5 === 0 && LV.indexOf(lv) > 1);
const nextQuestion = () => {
  const L = learn(), gap = isGap(R.asked); L.n++; R.asked++;
  const back = L.ret.filter(r => r.at <= L.n && (r.id[0] === '#') === gap).sort((a, b) => a.at - b.at)[0];
  let id, kind;
  if (back) { id = back.id; kind = id[0] === '#' ? 'gap' : back.c ? (voice() && sound ? 'hear' : 'en') : 'hu'; }
  else if (gap) { id = choose(true); kind = 'gap'; }
  else { id = choose(false); kind = R.asked % 5 === 3 && voice() && sound ? 'hear' : 'en'; }
  const l = ref(id).l, plus = l !== lv && l;
  if (kind === 'gap') { const [text, a, b, c, why] = sent(id); return { id, kind, plus, back: !!back, o: mix([a, b, c]), a, text, full: text.replace('___', a), why }; }
  const w = wordOf(id), pick = kind === 'hu' ? 0 : 1, bad = [];
  for (const x of [...mix(W[l].filter(x => x[4] === w[4])), ...mix(W[l])]) if (bad.length < 2 && !near(x, w) && !bad.some(y => near(x, y))) bad.push(x);
  return { id, kind, plus, back: !!back, w, a: w[pick], o: mix([w, ...bad]).map(x => x[pick]) };
};
const learned = (q, ok) => {
  const L = learn(), r = L.ret.find(r => r.id === q.id);
  if (!ok) { if (r) { r.c = 0; r.at = L.n + 4; } else L.ret.push({ id: q.id, at: L.n + 4, c: 0 }); }
  else if (r && r.c < 1) { r.c++; r.at = L.n + 10; } else { L.ret = L.ret.filter(x => x !== r); if (!L.seen.includes(q.id)) L.seen.push(q.id); }
  put('szf_learn', learnAll);
};

/* ---- játékállapot ---- */
// tempók: v0 kezdősebesség, up kérdésenkénti gyorsulás, max; word és gap: olvasási idő mp-ben
const TEMPO = { calm: { v0: 9, up: .12, max: 12.5, word: 8, gap: 11.5 }, fast: { v0: 13, up: .42, max: 25, word: 4.7, gap: 7 } };
let pace = get('szf_pace', 'calm'); if (!TEMPO[pace]) pace = 'calm';
const easy = () => R?.pace !== 'fast', tempo = () => TEMPO[easy() ? 'calm' : 'fast'], speedAt = n => { const t = tempo(), k = lv === 'A1' ? .6 : 1; return Math.min(t.v0 + (t.max - t.v0) * k, t.v0 + n * t.up * k); };
const bestKey = () => lv + (pace === 'calm' ? '-nyugodt' : '');
let R = null, mode = 'menu', D = 0, end = 0, things = [], hero = null, heroId = -1, phase = 0, time = 0;
const P = { lane: 1, x: 0, y: 0, vy: 0, slide: 0, inv: 0, fly: 0, trip: 0, lock: false, ry: 0 };
let slow = 1, shake = 0, q = null, doneT = 0;
const speed = () => (R ? speedAt(R.asked) : 0);
const drop = t => { scene.remove(t.o); t.o.free?.(); };
const add = (type, o, lane, p, y = 0, len = .5) => { o.position.set((lane - 1) * LANE, y, D - p); scene.add(o); const t = { type, o, lane, p, y, len }; things.push(t); return t; };
const coins = (lane, p, n = 5, arc = false, y = .9) => { for (let i = 0; i < n; i++) add('coin', World.coin(), lane, p + i * 1.7, y + (arc ? 1.35 * Math.sin(Math.PI * (i + .5) / n) : 0)); };
const EASY = ['X..', '..X', '.X.', 'c..', '..c', 'c.b'], MID = ['X.X', 'XX.', '.XX', 'cXc', 'b.X', 'X.b', 'Xc.', '.cX', 'bcb'], HARD = ['ccc', 'bbb', 'XcX', 'XbX', 'XXc', 'bXX', 'cbX', 'Xcb', 'bXb', 'XX.', '.XX'];
const extend = () => {
  while (end < D + 150) {
    const n = R.blocks++, v = speedAt(n), slowly = easy(), gap = v * (slowly ? 1.7 : Math.max(.84, 1.2 - n * .025)), rows = slowly ? (n < 6 ? 2 : 3) : n ? 3 + Math.min(3, n >> 1) : 2;
    for (let i = 0; i < rows; i++) {
      end += Math.max(15, gap);
      const r = Math.random(), row = n < 1 ? ['X..', 'c..'][i] : one(n < 3 || slowly ? EASY : r < .25 ? EASY : r < (n < 7 ? .85 : .6) ? MID : HARD);
      [...row].forEach((ch, l) => { if (ch === 'X') add('X', World.cont(), l, end, 0, 5); if (ch === 'c') add('c', World.low(), l, end, 0, 1); if (ch === 'b') add('b', World.beam(), l, end, 0, .3); });
      const free = [0, 1, 2].filter(l => row[l] !== 'X'), l = one(free), roll = Math.random();
      if (row[l] === '.' && n > 1 && roll < .09) add('magnet', World.magnet(), l, end, 1);
      else if (row[l] === '.' && n > 2 && R.lives < 3 && roll < .2) add('heart', World.heart(), l, end, 1);
      else if (roll < .8) coins(l, end - 3.4, 5, row[l] === 'c', row[l] === 'b' ? .55 : .9);
    }
    const span = v * (isGap(n) ? tempo().gap : tempo().word) + 8;
    coins(rnd(3), end + 12, 6);
    end += span; add('gate', World.gate(), 1, end, 0, .5);
    end += v * 2.1;
  }
};

const say = (t, cls = '') => { const e = $('say'); e.textContent = t; e.className = cls; void e.offsetWidth; e.classList.add('go'); };
const pic = n => n.toFixed(0);
const hud = () => {
  $('pts').textContent = pic(R.pts); $('lives').innerHTML = [0, 1, 2].map(i => i < R.lives ? ICON.heart : ICON.lost).join(''); $('lives').setAttribute('aria-label', R.lives + ' élet');
  $('coins').innerHTML = ICON.coin + R.coins;
};
const marks = () => { [...$('ops').children].forEach((b, i) => b.classList.toggle('at', i === P.lane)); };
const showQ = () => {
  const lab = { en: 'Mit jelent?', hu: 'Visszatérő szó. Hogy van angolul?', hear: 'Mit hallasz?', gap: 'Melyik illik a mondatba?' }[q.kind];
  $('q').className = ''; $('q').hidden = false;
  $('qt').innerHTML = `<small>${q.plus ? `<strong>Bónusz ${q.plus}:</strong> ` : ''}${q.back && q.kind !== 'hu' ? 'Visszatérő kérdés. ' : ''}${lab}</small>` + (q.kind === 'hear' ? `<button id="hear">${ICON.say} Újra</button>` : `<b class="${q.kind === 'gap' ? 'long' : ''}" lang="${q.kind === 'hu' ? 'hu' : 'en'}">${esc(q.kind === 'gap' ? q.text : q.kind === 'hu' ? q.w[1] : q.w[0])}</b>`);
  $('ops').className = ''; $('ops').hidden = false;
  $('ops').innerHTML = q.o.map((t, i) => `<button data-l="${i}">${esc(t)}</button>`).join(''); for (const b of $('ops').children) { let z = parseFloat(getComputedStyle(b).fontSize); const long = Math.max(...b.textContent.split(' ').map(w => w.length)); b.style.fontSize = Math.max(15, Math.min(z, (b.clientWidth - 12) / (long * .5))) + 'px'; } marks();
  if (sound && (q.kind === 'en' || q.kind === 'hear')) speak(q.w[0]);
};
const hurt = (life = true) => { if (life) R.lives--; P.inv = 2; P.trip = .7; slow = .35; shake = calm ? 0 : .5; buzz([60, 40, 90]); tone(200, .35, 0, .2, 'sawtooth', 60); const h = $('hurt'); h.classList.remove('go'); void h.offsetWidth; h.classList.add('go'); hud(); if (R.lives <= 0) { mode = 'dying'; doneT = 1.7; } };
const reveal = g => { // a kapu előtt már nem lehet sávot váltani, kiderül a válasz
  P.lock = true; const ok = q.o[P.lane] === q.a; q.ok = ok; q.pick = P.lane;
  q.o.forEach((t, i) => { if (t === q.a) g.o.signs[i].set(t, '#1f8a45', '#ffffff'); else if (i === P.lane) g.o.signs[i].set(t, '#cf2433', '#ffffff'); });
  $('ops').className = 'done'; [...$('ops').children].forEach((b, i) => { b.className = q.o[i] === q.a ? 'ok' : i === P.lane ? 'no' : ''; });
};
const pass = g => {
  P.lock = false; g.used = true; R.all++; learned(q, q.ok); if (q.w) R.log.push({ topic: q.w[4], en: q.w[0], ok: q.ok }); const was = stage(); R.heat = Math.max(0, R.heat + (q.ok ? 1 : -3)); if (q.ok && stage() > was) R.news = stage();
  const door = g.o.doors[P.lane];
  if (q.ok) {
    R.ok++; R.streak++; const m = Math.min(5, R.streak), pts = (q.plus ? 100 : 50) * m; R.pts += pts; R.coins += 5; door.visible = false; World.burst(P.x, 2, -.5);
    tone(660, .1); tone(880, .1, .08); tone(1320, .2, .16); buzz(20);
    if (R.streak % 5 === 0) { P.fly = 3.6; P.vy = 0; if (R.lives < 3) R.lives++; say('Szuperugrás! +' + pts); for (let i = 0; i < 3; i++) coins(one([0, 1, 2]), D + speed() * (.9 + i * .8), 7, false, 5.1); tone(300, .7, .1, .14, 'triangle', 1500); }
    else say((m > 1 ? m + '× ' : '') + '+' + pts);
  } else {
    R.streak = 0; const pts = Math.min(50, Math.floor(R.pts)); R.pts -= pts; if (!R.miss.includes(q.id)) R.miss.push(q.id);
    door.visible = false; World.burst(P.x, 1.5, -.5); hurt(!q.plus); say(pts ? '−' + pts : 'Nem jó', 'minus');
  }
  $('q').className = q.ok ? 'good' : 'wrong'; $('bar').firstChild.style.transform = 'scaleX(0)';
  $('qt').innerHTML = q.kind === 'gap' ? `<b class="long" lang="en">${esc(q.full)}</b><div class="ex">${esc(q.why)}</div>` : `<b class="long"><span lang="en">${esc(q.w[0])}</span> = ${esc(q.w[1])}</b><div class="ex" lang="en">${esc(q.w[3])}</div>`;
  if (sound && (!q.ok || q.kind === 'hu' || q.kind === 'gap')) speak(q.kind === 'gap' ? q.full : q.w[0]);
  doneT = mode === 'dying' ? doneT : q.ok ? 2.2 : 3.4; q.done = true; hud();
};

/* ---- irányítás ---- */
const go = d => { if (mode !== 'run' || P.lock) return; const n = Math.max(0, Math.min(2, P.lane + d)); if (n !== P.lane) { P.lane = n; tone(420, .06, 0, .05); marks(); } };
const jump = () => { if (mode !== 'run' || P.fly > 0 || P.y > .05) return; P.vy = 9.8; P.slide = 0; tone(280, .18, 0, .09, 'triangle', 620); };
const slide = () => { if (mode !== 'run' || P.fly > 0) return; if (P.y > .05) P.vy = -16; P.slide = .75; tone(300, .16, 0, .07, 'triangle', 140); };
let sw = null;
$('c').addEventListener('pointerdown', e => { sw = { id: e.pointerId, x: e.clientX, y: e.clientY, n: 0 }; });
addEventListener('pointermove', e => {
  if (!sw || e.pointerId !== sw.id) return; const x = e.clientX - sw.x, y = e.clientY - sw.y, ax = Math.abs(x), ay = Math.abs(y);
  if (Math.max(ax, ay) < (sw.n ? 75 : 22)) return;
  ax > ay ? go(Math.sign(x)) : y < 0 ? jump() : slide(); sw.x = e.clientX; sw.y = e.clientY; sw.n++;
});
// koppintás a pálya bal, középső vagy jobb részére: oda fut
addEventListener('pointerup', e => { if (sw && e.pointerId === sw.id && !sw.n) { const w = Math.min(innerWidth, 620), k = (e.clientX - (innerWidth - w) / 2) / w; go((k < 1 / 3 ? 0 : k < 2 / 3 ? 1 : 2) - P.lane); } sw = null; });
addEventListener('pointercancel', () => { sw = null; });
$('ops').addEventListener('pointerdown', e => { const b = e.target.closest('[data-l]'); if (b) go(+b.dataset.l - P.lane); });
$('ops').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b && !e.detail) go(+b.dataset.l - P.lane); });
$('qt').addEventListener('click', e => { if (e.target.closest('#hear') && q) speak(q.w[0]); });
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape' || e.key === 'p') { if (mode === 'run') pause(); else if (mode === 'pause') resume(); return; }
  if (mode !== 'run') return;
  const f = { ArrowLeft: () => go(-1), a: () => go(-1), ArrowRight: () => go(1), d: () => go(1), ArrowUp: jump, w: jump, ' ': jump, ArrowDown: slide, s: slide, 1: () => go(-P.lane), 2: () => go(1 - P.lane), 3: () => go(2 - P.lane) }[e.key];
  if (f) { e.preventDefault(); if (!e.repeat) f(); }
});

/* ---- egy lépés ---- */
const setHero = (id, look = me) => { const key = id === 'own' ? JSON.stringify(look) : id; if (heroId === key) return; const ry = hero ? hero.g.rotation.y : 0; if (hero) { scene.remove(hero.g); hero.g.traverse(o => o.geometry?.dispose()); } hero = World.runner(id === 'own' ? look : id); hero.g.rotation.y = ry; heroId = key; scene.add(hero.g); };
const pose = dt => {
  const h = hero, s = Math.sin(phase), run = mode === 'run' || mode === 'dying';
  const air = P.y > .05, sl = P.slide > 0 && !air;
  let a = run ? .95 : .06;
  if (mode === 'dying') a *= Math.max(0, slow);
  h.ll.rotation.x = air ? -.9 : s * a; h.rl.rotation.x = air ? .7 : -s * a; h.la.rotation.x = air ? -2.6 : -s * a; h.ra.rotation.x = air ? (P.fly > 0 ? -2.9 : .8) : s * a;
  h.la.rotation.z = -.12; h.ra.rotation.z = .12;
  if (!run) h.ra.rotation.set(0, 0, 2.6 + Math.sin(time * 7) * .28);
  h.inner.position.y = run && !air ? Math.abs(Math.cos(phase)) * .1 : Math.sin(time * 2.4) * .015;
  h.inner.rotation.set(run ? .13 : 0, 0, 0);
  if (sl) { h.inner.rotation.x = -1.25; h.inner.position.set(0, .3, .5); h.ll.rotation.x = -.25; h.rl.rotation.x = .1; h.la.rotation.x = h.ra.rotation.x = -2.6; } else h.inner.position.z = 0;
  if (P.trip > 0) h.inner.rotation.x = .75 * Math.sin(P.trip / .7 * Math.PI);
  if (P.fly > 0) h.inner.rotation.x = .9;
  if (mode === 'dying') { const k = Math.min(1, (1.7 - doneT) * 2.4); h.inner.rotation.x = 1.45 * k; h.inner.position.y = .3 * k; }
  h.g.position.set(P.x, P.y, 0); h.g.rotation.y += ((run ? Math.PI : P.ry) - h.g.rotation.y) * Math.min(1, dt * 9);
  h.g.rotation.z = ((P.lane - 1) * LANE - P.x) * (run ? -.1 : 0);
  h.g.visible = !(P.inv > 0 && mode === 'run' && P.fly <= 0 && Math.floor(time * 11) % 2);
  World.shade.position.x = P.x; World.shade.scale.setScalar(Math.max(.35, 1 - P.y * .14));
};
const tick = dt => {
  time += dt;
  if (mode === 'pause') return;
  if (mode === 'menu' || mode === 'over' || mode === 'shop' || mode === 'make') { if (mode === 'shop') P.ry += dt * .8; else if (mode === 'make') P.ry = (PARTS[tab].back ? Math.PI : 0) + Math.sin(time * .9) * .75; else P.ry = .25; if (mode !== 'over') pose(dt); World.moveBits(dt); return; }
  if (duck > 0) duck -= dt; music(dt);
  slow += ((mode === 'dying' ? 0 : 1) - slow) * Math.min(1, dt * (mode === 'dying' ? 4 : 1.6));
  const v = speed() * slow, d = v * dt; D += d; phase += dt * (6 + v * .52); if (mode === 'run') R.pts += d * .5;
  P.x += Math.max(-dt * 15, Math.min(dt * 15, (P.lane - 1) * LANE - P.x));
  if (P.fly > 0) { P.fly -= dt; P.y += (4.4 - P.y) * Math.min(1, dt * 5); P.vy = 0; if (P.fly <= 0) P.inv = 1.3; }
  else if (P.y > 0 || P.vy > 0) { P.y += P.vy * dt; P.vy -= 27 * dt; if (P.y <= 0) { P.y = 0; P.vy = 0; } }
  if (P.y <= .05) P.slide -= dt; P.inv -= dt; P.trip -= dt; if (R.mag > 0) R.mag -= dt;
  World.bend.value.x = calm ? 0 : Math.sin(D / 260) * .0011;
  if (mode === 'run') extend();
  for (const t of things) {
    const z = D - t.p; t.z = z; t.o.position.z = z;
    if (t.fall) { t.vy -= 20 * dt; t.o.position.y += t.vy * dt; t.o.position.x += t.vx * dt; t.o.position.z -= 7 * (t.k = (t.k || 0) + dt); t.o.rotation.x -= 5 * dt; t.o.rotation.z += 4 * dt; continue; }
    if (t.type === 'coin' || t.type === 'heart' || t.type === 'magnet') {
      t.o.rotation.y = time * 3.2 + t.p * .2;
      if (R.mag > 0 && t.type === 'coin' && z > -13 && z < 1) { const k = Math.min(1, dt * 9); t.o.position.x += (P.x - t.o.position.x) * k; t.o.position.y += (P.y + 1 - t.o.position.y) * k; }
      if (mode === 'run' && z > -.8 && z < .8 && Math.abs(t.o.position.x - P.x) < 1.05 && t.o.position.y > P.y - .1 && t.o.position.y < P.y + 2.2) {
        t.dead = true;
        if (t.type === 'coin') { R.coins++; R.pts += 2; tone(980 + (R.coins % 6) * 70, .08, 0, .05, 'square'); }
        else if (t.type === 'heart') { R.lives = Math.min(3, R.lives + 1); say('+1 élet'); tone(520, .1); tone(780, .2, .1); }
        else { R.mag = 9; say('Érmemágnes!'); tone(400, .3, 0, .12, 'triangle', 1200); }
        hud();
      }
    } else if (t.type === 'gate') {
      if (!t.used) {
        const left = -z / Math.max(1, speed());
        if (!t.asked && left <= (isGap(R.asked) ? tempo().gap : tempo().word) && (!q || q.done)) { q = nextQuestion(); t.asked = left; q.g = t; q.o.forEach((x, i) => t.o.signs[i].set(x)); showQ(); }
        if (t.asked) { $('bar').firstChild.style.transform = `scaleX(${Math.max(0, left / t.asked)})`; if (!P.lock && z > -4.5) reveal(t); if (z >= -.2 && mode === 'run') pass(t); }
      } else { t.up = (t.up || 0) + dt; t.o.position.y = 26 * t.up * t.up + 5 * t.up; }
    } else if (mode === 'run' && P.inv <= 0 && z > -t.len / 2 - .35 && z < t.len / 2 + .35 && Math.abs((t.lane - 1) * LANE - P.x) < 1.25) {
      const hit = t.type === 'c' ? P.y < .75 : t.type === 'b' ? P.slide <= 0 && P.y < 2.4 : P.y < 2.2;
      if (hit) { t.fall = true; t.vy = 7; t.vx = (Math.random() - .5) * 8; World.burst(P.x, 1, -1, 16); const lose = easy() ? Math.min(3, R.coins) : 0; R.coins -= lose; hurt(!easy()); if (mode === 'run') say(lose ? '−' + lose + ' érme' : 'Hoppá!', 'minus'); }
    }
    if (z > 14) t.dead = true;
  }
  if (things.some(t => t.dead)) { things.forEach(t => t.dead && drop(t)); things = things.filter(t => !t.dead); }
  World.scenery(D); World.moveBits(dt); pose(dt);
  if (mode === 'run') {
    if (q && q.done) { doneT -= dt; if (doneT <= 0) { $('q').hidden = $('ops').hidden = true; q = null; if (R.news) { say(R.news === 2 && LV.indexOf(lv) < 4 ? 'Bónusz kérdések jönnek!' : 'Nehezebb szavak jönnek!'); R.news = 0; } } }
    $('pts').textContent = pic(R.pts);
    const b = $('boost'); b.hidden = !(R.mag > 0); if (R.mag > 0) b.textContent = 'Érmemágnes: ' + Math.ceil(R.mag);
  } else { doneT -= dt; if (doneT <= 0) over(); }
};

/* ---- kép ---- */
const gl = new T.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
const cam = new T.PerspectiveCamera(60, 1, .1, 420), look = new T.Vector3(0, 1, 0), aim = new T.Vector3(), off = { x: 0, y: 0 };
let VW = 0, VH = 0, wide = false, scale = Math.min(devicePixelRatio || 1, 2);
const size = () => { VW = innerWidth; VH = innerHeight; wide = VW >= VH; gl.setPixelRatio(scale); gl.setSize(VW, VH, false); cam.aspect = VW / VH; };
addEventListener('resize', size); size();
const view = dt => {
  const run = mode === 'run' || mode === 'dying' || (mode === 'pause'), k = dt < 0 ? 1 : Math.min(1, dt * 5);
  const to = run ? [P.x * .6, 4.5 + P.y * .5, 7.4] : [.5, 1.7, 5.4], at = run ? [P.x * .5, 1.7 + P.y * .4, -7] : [0, 1.1, 0];
  aim.set(...to); cam.position.lerp(aim, k); aim.set(...at); look.lerp(aim, k);
  const ph = $('panel').offsetHeight || 0;
  const ox = !run && wide ? VW * .22 : 0, oy = run ? (wide ? -.03 : -.13) * VH : wide ? 0 : ph * .5;
  off.x += (ox - off.x) * k; off.y += (oy - off.y) * k;
  cam.fov = run ? (wide ? 56 : 66) : wide ? 42 : 2 * Math.atan(1.95 / Math.max(.2, 1 - ph / VH) / 5.4) * 180 / Math.PI;
  cam.lookAt(look);
  if (shake > 0) { shake -= Math.max(0, dt); cam.position.x += Math.sin(time * 70) * shake * .22; cam.position.y += Math.cos(time * 83) * shake * .16; }
  World.sky.position.x = cam.position.x; cam.setViewOffset(VW, VH, off.x, off.y, VW, VH); cam.updateProjectionMatrix();
  gl.render(scene, cam);
};
let last = 0, slowN = 0;
const frame = t => {
  const raw = (t - last) / 1000 || 0, dt = Math.min(.05, raw); last = t; tick(dt); view(dt);
  // gyengébb telefonon kisebb felbontás, hogy folyamatos maradjon
  if (mode === 'run' && raw < .5) { slowN = raw > .027 ? slowN + 1 : Math.max(0, slowN - 1); if (slowN > 50 && scale > 1) { scale = Math.max(1, scale - .5); slowN = 0; size(); } }
  requestAnimationFrame(frame);
};

/* ---- lapok ---- */
const keys = matchMedia('(hover:hover) and (pointer:fine)').matches;
const HOW = [[keys ? 'Bal és jobb nyíl: sávot váltasz' : 'Koppints a válaszra vagy húzd oldalra', '<svg viewBox="0 0 60 46"><path d="M16 12L5 23l11 11M44 12l11 11-11 11M6 23h48" fill="none" stroke="#2457c5" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'],
  [keys ? 'Fel és le nyíl: ugrasz, csúszol' : 'Húzd fel vagy le: ugrasz, csúszol', '<svg viewBox="0 0 60 46"><path d="M18 42V8M8 17L18 6l10 11M42 4v34M32 29l10 11 10-11" fill="none" stroke="#e0701a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'],
  ['Fuss át a jó válasz kapuján', '<svg viewBox="0 0 60 46"><path d="M4 44V4h52v40" fill="none" stroke="#13294b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 26l9 9 16-18" fill="none" stroke="#1f8a45" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>']];
const levels = () => `<div class="lv" role="group" aria-label="Szint">${LV.map(l => `<button data-lv="${l}" class="${l === lv ? 'on' : ''}" aria-pressed="${l === lv}">${l}</button>`).join('')}</div>`;
const paces = () => `<div class="lv two" role="group" aria-label="Tempó">${[['calm', 'Nyugodt'], ['fast', 'Gyors']].map(([k, t]) => `<button data-pace="${k}" class="${k === pace ? 'on' : ''}" aria-pressed="${k === pace}">${t}</button>`).join('')}</div>`;
const extra = () => `<div class="row"><button data-do="shop">Figurák</button><button data-do="make">Saját figura</button><button data-do="snd" aria-pressed="${sound}">Hang: ${sound ? 'be' : 'ki'}</button></div>${HOST ? '<div class="row"><button data-do="board">Ranglista</button><button data-do="quit">Kilépés</button></div>' : ''}`;
const card = h => { card.n = (card.n || 0) + 1; $('card').innerHTML = h; $('panel').hidden = false; };
const menu = () => { mode = 'menu'; clear(); $('hud').hidden = true; setHero(skin); card(`<h1>Szófutár</h1><p>Fuss, ugorj, és tanulj közben angolul! Minden futás más pályán vár.</p><div class="how">${HOW.map(([t, s]) => `<div>${s}${t}</div>`).join('')}</div>${levels()}${paces()}<button class="big" data-do="start">Futás!</button>${extra()}`); };
const clear = () => { things.forEach(drop); things = []; q = null; D = 0; end = 0; $('q').hidden = $('ops').hidden = $('boost').hidden = true; Object.assign(P, { lane: 1, x: 0, y: 0, vy: 0, slide: 0, inv: 0, fly: 0, trip: 0, lock: false }); slow = 1; shake = 0; World.bend.value.x = 0; World.scenery(0); hero && (hero.g.visible = true); };
// a gép sorsol pályát: mindegyik sorra kerül, mielőtt bármelyik újra jönne
let trackId = 0, bag = get('szf_tracks', []);
const track = id => { if (!(id >= 0)) { if (!bag.length) bag = mix(World.THEMES.map((_, i) => i).filter(i => i !== trackId)); id = bag.pop(); put('szf_tracks', bag); } trackId = id; const n = World.setTheme(id); World.scenery(0); return n; };
const start = () => { wake(); setHero(skin); clear(); const L = learn(); L.ret = L.ret.filter(r => r.id[0] === '#' ? sent(r.id) : wordOf(r.id)); R = { lv, pace, pts: 0, coins: 0, lives: 3, streak: 0, heat: 0, asked: 0, blocks: 0, ok: 0, all: 0, mag: 0, miss: [], log: [] }; HOST?.start(lv, R.pace); put('szf_lv', lv); const name = track(); R.track = trackId; end = 12; mode = 'run'; $('panel').hidden = true; $('hud').hidden = false; hud(); say(name); };
const pause = () => { if (mode !== 'run') return; mode = 'pause'; try { synth?.cancel(); } catch (e) {} card(`<h2>Szünet</h2><p>${R.ok} jó válasz eddig.</p><button class="big" data-do="resume">Folytatom</button><div class="row"><button data-do="end">Befejezem</button><button data-do="snd">Hang: ${sound ? 'be' : 'ki'}</button></div>`); };
const resume = () => { wake(); $('panel').hidden = true; mode = 'run'; P.inv = Math.max(P.inv, 1); };
const over = () => {
  mode = 'over'; const pts = Math.floor(R.pts), key = bestKey(), rec = pts > (best[key] || 0); if (rec) { best[key] = pts; put('szf_best', best); } purse += R.coins; put('szf_coins', purse); const before = total; total += pts; put('szf_total', total); const run = R; R = null; HOST?.end({ level: lv, pace: run.pace, score: pts, good: run.ok, total: run.all, log: run.log });
  $('hud').hidden = true;
  const miss = run.miss.map(id => id[0] === '#' ? [sent(id)[0].replace('___', sent(id)[1]), sent(id)[4]] : wordOf(id));
  card(`<h2>${pts} pont</h2><p>${rec ? 'Új rekord ezen a szinten!' : 'Rekordod: ' + (best[key] || 0)}</p><div class="stats"><div><b>${run.ok}/${run.all}</b>jó válasz</div><div><b>${run.coins}</b>új érme</div><div><b>${num(total)}</b>összes pont</div></div>${before < OPEN && total >= OPEN ? '<p><b>Megnyílt a saját figurád!</b> Rakd össze lent.</p>' : ''}${miss.length ? `<div>Ezek még visszajönnek. Koppints, és meghallgathatod:</div><div class="words">${miss.map(m => `<button data-say="${esc(m[0])}"><b lang="en">${esc(m[0])}</b><span>${esc(m[1])}</span></button>`).join('')}</div>` : ''}${levels()}${paces()}<button class="big" data-do="start">Még egy futás</button>${extra()}`);
  clear(); setHero(skin); hero.g.rotation.y = .25; hero.inner.rotation.x = 0; mode = 'menu';
};
const num = n => String(Math.floor(n)).replace(/\B(?=(\d{3})+$)/g, ' ');
const LOCK = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="4" y="11" width="16" height="11" rx="2" fill="currentColor"/></svg>';
const make = () => {
  mode = 'make'; setHero('own', draft); const need = priceOf(draft), ok = total >= need, mine = skin === 'own' && JSON.stringify(me) === JSON.stringify(draft), at = [...$('card').querySelectorAll('.pick')].map(e => e.scrollLeft), was = $('card').dataset.tab;
  card(`<div class="tabs" role="group" aria-label="Mit változtatsz?">${PARTS.map((p, i) => `<button data-tab="${i}" class="${i === tab ? 'on' : ''}" aria-pressed="${i === tab}">${p.tab}</button>`).join('')}</div>${PARTS[tab].rows.map(([k, name, list]) => `<div class="cap">${name}</div><div class="pick" role="group" aria-label="${name}">${list.map(([id, v, n], i) => { const c = v[0] === '#', shut = n > total; return `<button data-k="${k}" data-v="${id}" class="${c ? 'dot' : ''}${draft[k] === id ? ' on' : ''}" aria-pressed="${draft[k] === id}" ${c ? `style="background:${v}" aria-label="${i + 1}. szín${shut ? ', ' + num(n) + ' pont kell' : ''}"` : ''}>${c ? (shut ? LOCK : '') : v + (shut ? `<small>${LOCK}${num(n)} pont</small>` : '')}</button>`; }).join('')}</div>`).join('')}
  <button class="big" data-do="wear" ${ok && !mine ? '' : 'disabled'}>${!ok ? `Még ${num(need - total)} pont kell` : mine ? 'Ezzel futsz' : 'Kész, ezzel futok!'}</button><div class="row"><div class="name" style="font-size:20px">${num(total)} pontod van</div><button data-do="menu">Vissza</button></div>`);
  if (was === String(tab)) $('card').querySelectorAll('.pick').forEach((e, i) => { e.scrollLeft = at[i] || 0; }); $('card').dataset.tab = tab;
};
// ranglista: szintenként és tempónként, a becenév a heti bajnokságé
const board = async (week = false) => {
  mode = 'menu'; const id = card.n = (card.n || 0) + 1, back = '<div class="row"><button data-do="menu">Vissza</button></div>';
  $('card').innerHTML = `<h2>Ranglista</h2><p>${lv}, ${pace === 'calm' ? 'nyugodt' : 'gyors'} tempó</p><p>Betöltés…</p>${back}`;
  let top; try { top = await HOST.top(lv, pace, week); } catch (e) { if (id === card.n) $('card').innerHTML = `<h2>Ranglista</h2><p>${esc(HOST.why(e))}</p>${back}`; return; }
  if (id !== card.n) return;
  $('card').innerHTML = `<h2>Ranglista</h2><p>${lv}, ${pace === 'calm' ? 'nyugodt' : 'gyors'} tempó</p><div class="lv two" role="group" aria-label="Időszak">${[['', 'Mindenkori'], ['1', 'Ezen a héten']].map(([k, t]) => `<button data-week="${k}" class="${!!k === week ? 'on' : ''}" aria-pressed="${!!k === week}">${t}</button>`).join('')}</div>
  ${top.rows.length ? `<ol class="top">${top.rows.map(x => `<li class="${x.me ? 'me' : ''}"><b>${+x.place}.</b><span>${esc(x.avatar)} ${esc(x.nick)}${x.me ? ' (te)' : ''}</span><b>${num(x.score)}</b></li>`).join('')}</ol>` : '<p>Itt még nincs eredmény. Legyél te az első!</p>'}
  ${top.joined ? '' : `<form id="join"><label for="nick">Válassz becenevet, és te is felkerülsz!</label><div class="row"><input id="nick" maxlength="20" autocomplete="off"><button>Felkerülök</button></div><small id="nickmsg">3–20 betű vagy szám. A többi játékos ezt látja. Ezzel a heti bajnokságba is beszállsz.</small></form>`}${back}`;
  $('join')?.addEventListener('submit', async e => { e.preventDefault(); try { await HOST.join($('nick').value); board(week); } catch (x) { $('nickmsg').textContent = x.message; } });
};
let seen = 0;
const shop = () => { mode = 'shop'; const s = SKINS[seen], has = own.includes(seen); setHero(seen);
  card(`<div class="row" style="margin:0 0 10px"><button class="side" data-do="prev" aria-label="Előző figura">‹</button><div class="name">${s.name}</div><button class="side" data-do="next" aria-label="Következő figura">›</button></div><button class="big" data-do="buy" ${!has && purse < s.price ? 'disabled' : ''}>${has ? (seen === skin ? 'Ezzel futsz' : 'Ezzel futok') : purse < s.price ? `Még ${s.price - purse} érme kell` : `Megveszem: ${s.price} érme`}</button><div class="row"><div class="name" style="font-size:20px">${purse} érméd van</div><button data-do="menu">Vissza</button></div>`); };
$('card').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; wake();
  if (b.dataset.lv) { lv = b.dataset.lv; put('szf_lv', lv); $('card').querySelectorAll('[data-lv]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); return; }
  if (b.dataset.pace) { pace = b.dataset.pace; put('szf_pace', pace); $('card').querySelectorAll('[data-pace]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); return; }
  if (b.dataset.week != null) return board(!!b.dataset.week);
  if (b.dataset.tab) { tab = +b.dataset.tab; make(); $('card').querySelector(`[data-tab="${tab}"]`).focus({ preventScroll: true }); return; }
  if (b.dataset.k) { const { k, v } = b.dataset; draft[k] = v; put('szf_draft', draft); make(); $('card').querySelector(`[data-k="${k}"][data-v="${v}"]`).focus({ preventScroll: true }); tone(620, .06, 0, .05); return; }
  if (b.dataset.say) return speak(b.dataset.say);
  ({ start, resume, board: () => board(), quit: () => HOST?.quit(), menu, make, wear: () => { if (total < priceOf(draft)) return; me = { ...draft }; skin = 'own'; put('szf_me', me); put('szf_skin', skin); World.burst(0, 2, 0); tone(660, .1); tone(990, .25, .1); make(); }, shop: () => { seen = skin === 'own' ? 0 : skin; shop(); }, prev: () => { seen = (seen + SKINS.length - 1) % SKINS.length; shop(); }, next: () => { seen = (seen + 1) % SKINS.length; shop(); },
    end: () => { over(); }, snd: () => { sound = !sound; put('szf_snd', sound); if (!sound) try { synth?.cancel(); } catch (e) {} b.textContent = 'Hang: ' + (sound ? 'be' : 'ki'); },
    buy: () => { if (!own.includes(seen)) { if (purse < SKINS[seen].price) return; purse -= SKINS[seen].price; own.push(seen); put('szf_coins', purse); put('szf_own', own); World.burst(0, 2, 0); tone(660, .1); tone(990, .25, .1); } skin = seen; put('szf_skin', skin); shop(); } })[b.dataset.do]?.();
});
$('pause').addEventListener('click', pause);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
if (HOST) HOST.pause = pause; // automatikus kiléptetéskor megáll a futás

/* ---- indulás ---- */
const boot = async () => {
  setHero(skin); World.scenery(0);
  try {
    const rows = await (await fetch('words.json')).json(); for (const [l, ...w] of rows) (W[l] ??= []).push(w);
  } catch (e) { $('load').textContent = 'Nem sikerült betölteni a szavakat. Frissítsd az oldalt!'; return; }
  try { await Promise.race([document.fonts.load("800 40px 'Saira Condensed'", 'őűA'), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  menu();
  view(-1); requestAnimationFrame(frame);
};
boot();
}
