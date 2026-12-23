// Vizsgastressz-trener: rovid feladatok idonyomas alatt, valaszthato hatterzajjal (kavezo, utca, vizsgaterem),
// elotte opcionalis 1 perces legzogyakorlattal. A cel: a vizsgan ne a stressz vigye el a pontokat.
// A zajt a bongeszo maga allitja elo (Web Audio), nincs hangfajl.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { LEVELS } from '../data/content.js';
import { HM_TOPICS } from '../data/hunmistakes.js';
import { GRAMMAR } from '../data/grammar.js';
import { PLACEMENT_BANK } from '../data/placement.js';
import { say, stopVoice, voicesReady } from '../voice.js';
import { logActivity } from '../activity.js';
import { gameEvent } from '../cup.js';
import { levelIndex } from '../modules.js';

const NOISES = {
    none: { name: 'Csend', icon: 'fa-volume-xmark' },
    room: { name: 'Vizsgaterem', icon: 'fa-clock', sub: 'óraketyegés, köhögés, székcsikorgás' },
    cafe: { name: 'Kávézó', icon: 'fa-mug-hot', sub: 'zsongás, csörömpölés' },
    street: { name: 'Utca', icon: 'fa-car', sub: 'forgalom, duda, szirénák' },
};
const PACE = { calm: { name: 'Laza', s: 20 }, exam: { name: 'Vizsgatempó', s: 12 }, panic: { name: 'Pánik', s: 7 } };
const N_Q = 15;
const BEST = 'lp_stress_best';

// ---------- kerdesek a meglevo bankokbol ----------
function Pool(level) {
    const li = levelIndex(level);
    const out = [];
    HM_TOPICS.filter(t => levelIndex(t.level) <= li).forEach(t => t.items.forEach(x => out.push({ q: x.q, o: x.o, a: x.a, why: x.why })));
    GRAMMAR.filter(g => levelIndex(g.level) <= li).forEach(g => g.exercises.filter(e => e.type === 'choice' && e.options).forEach(e => {
        const a = e.options.indexOf(e.a);
        if (a >= 0) out.push({ q: e.q, o: e.options, a, why: g.title });
    }));
    LEVELS.filter(lv => levelIndex(lv) <= li).forEach(lv => (PLACEMENT_BANK[lv] || []).forEach(x => {
        if (x.skill === 'grammar' || x.skill === 'vocab') out.push({ q: x.q, o: x.o, a: x.a });
        if (x.skill === 'listening') out.push({ q: x.q, o: x.o, a: x.a, say: x.say });
    }));
    return out;
}
const Shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- zajgenerator ----------
function NoiseEngine(kind) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || kind === 'none') return { level() {}, stop() {} };
    const ctx = new AC();
    const master = ctx.createGain(); master.gain.value = 0.25; master.connect(ctx.destination);
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buf.getChannelData(0); let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } // barna zaj
    const Bed = (freq, q, gain) => {
        const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
        const g = ctx.createGain(); g.gain.value = gain;
        src.connect(f); f.connect(g); g.connect(master); src.start();
        return g;
    };
    const Burst = (freq, dur, gain, type = 'bandpass') => {
        const src = ctx.createBufferSource(); src.buffer = buf;
        const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = 2;
        const g = ctx.createGain(); const t = ctx.currentTime;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        src.connect(f); f.connect(g); g.connect(master); src.start(t, Math.random()); src.stop(t + dur + 0.05);
    };
    const Tone = (freq, dur, gain, type = 'sine', slide = 0) => {
        const o = ctx.createOscillator(); o.type = type; const g = ctx.createGain(); const t = ctx.currentTime;
        o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.linearRampToValueAtTime(freq + slide, t + dur);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
    };
    const timers = [];
    const Every = (ms, fn, jitter = 0) => { const run = () => { fn(); timers.push(setTimeout(run, ms + Math.random() * jitter)); }; timers.push(setTimeout(run, Math.random() * ms)); };
    if (kind === 'room') {
        Bed(300, 0.5, 0.15);
        Every(1000, () => Tone(2400, 0.03, 0.25, 'square'));                      // ora ketyeg
        Every(6000, () => { Burst(900, 0.18, 0.9); setTimeout(() => Burst(800, 0.2, 0.7), 220); }, 9000); // kohoges
        Every(11000, () => Tone(180, 0.5, 0.25, 'sawtooth', 60), 10000);           // szekcsikorgas
    } else if (kind === 'cafe') {
        const a = Bed(500, 1.2, 0.6), b = Bed(1100, 2, 0.35);
        Every(400, () => { a.gain.value = 0.4 + Math.random() * 0.5; b.gain.value = 0.2 + Math.random() * 0.35; });
        Every(2500, () => Tone(2800 + Math.random() * 1500, 0.25, 0.12, 'triangle'), 4000);  // csorompoles
        Every(9000, () => Burst(4000, 0.9, 0.35, 'highpass'), 8000);                        // kavegep
    } else if (kind === 'street') {
        const a = Bed(120, 0.7, 0.9);
        Every(700, () => { a.gain.value = 0.5 + Math.random() * 0.6; });
        Every(9000, () => { Tone(420, 0.35, 0.25, 'square'); setTimeout(() => Tone(420, 0.5, 0.25, 'square'), 450); }, 9000); // duda
        Every(20000, () => { for (let i = 0; i < 4; i++) setTimeout(() => Tone(700, 0.7, 0.12, 'sine', 300), i * 800); }, 15000); // sziréna
    }
    return {
        level(x) { master.gain.value = 0.18 + 0.35 * Math.max(0, Math.min(1, x)); }, // a vegen hangosodik
        stop() { timers.forEach(clearTimeout); try { ctx.close(); } catch (e) { /* */ } },
    };
}

// ---------- oldal ----------
export async function viewStress(main) {
    setAiContext('Vizsgastressz-tréner');
    const user = store.currentUser();
    const best = JSON.parse(localStorage.getItem(BEST) || '{}');
    let level = sessionStorage.getItem('lp_stress_lv') || (LEVELS.includes(user.level) ? user.level : 'A2');
    let noise = localStorage.getItem('lp_stress_noise') || 'room';
    let pace = localStorage.getItem('lp_stress_pace') || 'exam';
    let breathe = localStorage.getItem('lp_stress_breathe') !== '0';
    let engine = null, timer = null;
    const Clean = () => { if (engine) engine.stop(); engine = null; clearInterval(timer); stopVoice(); };
    const off = () => { Clean(); window.removeEventListener('hashchange', off); };
    window.addEventListener('hashchange', off);

    function Setup() {
        Clean();
        main.innerHTML = `<div class="lp-page" style="max-width:760px">
            <div class="lp-section-title"><i class="fa-solid fa-heart-pulse"></i>Vizsgastressz-tréner</div>
            <p class="text-muted">A vizsgán sokan nem a tudás miatt veszítenek pontot, hanem mert izgulnak, zajos a terem és fogy az idő. Itt ezt lehet begyakorolni: ${N_Q} gyors kérdés időnyomás alatt, háttérzajjal. Ha a zajban és sietve is megy, a vizsgán is menni fog. 💪</p>
            <div class="lp-box">
                <div class="fw-bold mb-1">Szint</div>
                <div class="btn-group mb-3 flex-wrap">${LEVELS.map(x => `<button class="btn btn-sm ${x === level ? 'btn-ink' : 'btn-outline-secondary'}" data-slv="${x}">${x}</button>`).join('')}</div>
                <div class="fw-bold mb-1">Háttérzaj <span class="small text-muted fw-normal">(fülhallgatóval a legjobb)</span></div>
                <div class="lp-stress-opts mb-3">${Object.entries(NOISES).map(([k, n]) => `<button class="lp-stress-opt ${k === noise ? 'on' : ''}" data-noise="${k}"><i class="fa-solid ${n.icon}"></i><b>${n.name}</b>${n.sub ? `<small>${n.sub}</small>` : ''}</button>`).join('')}</div>
                <div class="fw-bold mb-1">Tempó</div>
                <div class="lp-stress-opts mb-3">${Object.entries(PACE).map(([k, p]) => `<button class="lp-stress-opt ${k === pace ? 'on' : ''}" data-pace="${k}"><b>${p.name}</b><small>${p.s} mp / kérdés</small></button>`).join('')}</div>
                <label class="form-check mb-3"><input class="form-check-input" type="checkbox" id="lp_st_br" ${breathe ? 'checked' : ''}> Előtte 1 perc légzőgyakorlat (4 mp be, 4 tart, 6 ki)</label>
                <button class="btn btn-lp btn-lg" id="lp_st_go"><i class="fa-solid fa-play me-2"></i>Indulás</button>
                ${best[`${level}-${pace}`] != null ? `<span class="ms-3 small text-muted">Eddigi legjobb (${level}, ${PACE[pace].name}): <b>${best[`${level}-${pace}`]}%</b></span>` : ''}
            </div>
            <div class="lp-box small"><b>Tippek vizsgára:</b> lassú kilégzés (hosszabb, mint a belégzés) 1 perc alatt lecsillapítja a pulzust. Ha elakadsz egy kérdésnél, jelöld meg és lépj tovább, ne ragadj le. A zajt ne akard kizárni: tudatosítsd („ez csak köhögés”), és térj vissza a szöveghez.</div>
        </div>`;
        main.querySelectorAll('[data-slv]').forEach(b => b.addEventListener('click', () => { level = b.dataset.slv; sessionStorage.setItem('lp_stress_lv', level); Setup(); }));
        main.querySelectorAll('[data-noise]').forEach(b => b.addEventListener('click', () => { noise = b.dataset.noise; localStorage.setItem('lp_stress_noise', noise); Setup(); }));
        main.querySelectorAll('[data-pace]').forEach(b => b.addEventListener('click', () => { pace = b.dataset.pace; localStorage.setItem('lp_stress_pace', pace); Setup(); }));
        document.getElementById('lp_st_br').addEventListener('change', e => { breathe = e.target.checked; localStorage.setItem('lp_stress_breathe', breathe ? '1' : '0'); });
        document.getElementById('lp_st_go').addEventListener('click', () => breathe ? Breathe() : Run());
    }

    function Breathe() {
        const steps = [['Lélegezz be…', 4, 'in'], ['Tartsd bent…', 4, 'hold'], ['Fújd ki lassan…', 6, 'out']];
        let round = 0, si = 0, left = steps[0][1];
        main.innerHTML = `<div class="lp-page" style="max-width:560px"><div class="lp-box text-center">
            <div class="lp-breath in" id="lp_br_c"></div>
            <h3 id="lp_br_t" class="mt-3">${steps[0][0]}</h3><div class="text-muted" id="lp_br_n"></div>
            <button class="btn btn-link text-muted mt-2" id="lp_br_skip">Kihagyom, indulhat</button></div></div>`;
        const Show = () => {
            const [t, , cls] = steps[si];
            document.getElementById('lp_br_t').textContent = t;
            document.getElementById('lp_br_n').textContent = `${left} · ${round + 1}/4. kör`;
            const c = document.getElementById('lp_br_c'); c.className = 'lp-breath ' + cls; c.style.transitionDuration = steps[si][1] + 's';
        };
        Show();
        timer = setInterval(() => {
            left--;
            if (left <= 0) { si++; if (si >= steps.length) { si = 0; round++; } if (round >= 4) { clearInterval(timer); Run(); return; } left = steps[si][1]; }
            Show();
        }, 1000);
        document.getElementById('lp_br_skip').addEventListener('click', () => { clearInterval(timer); Run(); });
    }

    async function Run() {
        clearInterval(timer);
        await voicesReady();
        const qs = Shuffle(Pool(level)).slice(0, N_Q);
        const sec = PACE[pace].s;
        const res = [];
        gameEvent('stress', 'start');
        engine = NoiseEngine(noise);
        let i = 0;
        const Next = () => {
            clearInterval(timer); stopVoice();
            if (i >= qs.length) return Done();
            const q = qs[i];
            const tq = q.say ? sec + 6 : sec; // a hallasnal ido kell a meghallgatasra
            let left = tq * 10, answered = false;
            main.innerHTML = `<div class="lp-page" style="max-width:700px"><div class="lp-box lp-stress-q">
                <div class="d-flex justify-content-between small text-muted mb-1"><span>${i + 1}/${qs.length}</span><span>${NOISES[noise].name} · ${PACE[pace].name}</span><button class="btn btn-link btn-sm p-0 text-muted" id="lp_st_quit">Kilépés</button></div>
                <div class="lp-stress-bar"><i id="lp_st_bar"></i></div>
                ${q.say ? '<div class="mt-3"><button class="btn btn-ink btn-sm" id="lp_st_say"><i class="fa-solid fa-volume-high me-1"></i>Még egyszer</button> <span class="small text-muted">Figyelj, a zajban is!</span></div>' : ''}
                <div class="fw-bold lp-en mt-3 mb-2" style="font-size:19px">${esc(q.q)}</div>
                <div class="d-grid gap-2">${q.o.map((o, j) => `<button class="btn btn-outline-secondary text-start lp-en" data-so="${j}">${esc(o)}</button>`).join('')}</div>
                <div id="lp_st_fb" class="mt-2 small"></div></div></div>`;
            document.getElementById('lp_st_quit').addEventListener('click', () => { gameEvent('stress', 'stop'); Setup(); });
            if (q.say) { const S = () => say(q.say, { rate: 0.95 }); S(); document.getElementById('lp_st_say').addEventListener('click', S); }
            const Answer = j => {
                if (answered) return; answered = true; clearInterval(timer);
                const ok = j === q.a;
                res.push({ q, ok, timeout: j == null, t: tq - left / 10 });
                main.querySelectorAll('[data-so]').forEach(b => { b.disabled = true; const k = Number(b.dataset.so); if (k === q.a) b.className = 'btn btn-success text-start lp-en'; else if (k === j) b.className = 'btn btn-danger text-start lp-en'; });
                document.getElementById('lp_st_fb').innerHTML = j == null ? '<b class="text-danger">Lejárt az idő!</b>' : ok ? '<b class="text-success">Jó! ✓</b>' : `<b class="text-danger">Nem jó.</b> ${q.why ? esc(q.why) : ''}`;
                i++; setTimeout(Next, ok ? 600 : 1600);
            };
            main.querySelectorAll('[data-so]').forEach(b => b.addEventListener('click', () => Answer(Number(b.dataset.so))));
            const bar = document.getElementById('lp_st_bar');
            timer = setInterval(() => {
                left--;
                const frac = left / (tq * 10);
                bar.style.width = (frac * 100) + '%';
                bar.className = frac < 0.25 ? 'red' : frac < 0.5 ? 'yellow' : '';
                engine.level(1 - frac);
                if (left <= 0) Answer(null);
            }, 100);
        };
        Next();

        function Done() {
            Clean();
            const ok = res.filter(r => r.ok).length, to = res.filter(r => r.timeout).length;
            const pct = Math.round(ok / res.length * 100);
            const avg = res.filter(r => !r.timeout).reduce((a, r) => a + r.t, 0) / Math.max(1, res.length - to);
            const key = `${level}-${pace}`;
            const prev = best[key];
            if (prev == null || pct > prev) { best[key] = pct; localStorage.setItem(BEST, JSON.stringify(best)); }
            logActivity('drill', Math.max(3, Math.round(ok / 2)));
            gameEvent('stress', 'end', pct);
            const nextPace = pace === 'calm' ? 'exam' : pace === 'exam' ? 'panic' : null;
            main.innerHTML = `<div class="lp-page" style="max-width:700px"><div class="lp-box lp-result">
                <h3>${ok}/${res.length} jó · ${pct}% ${prev != null && pct > prev ? '<span class="badge text-bg-success">új rekord!</span>' : ''}</h3>
                <p class="mb-1">Átlagos válaszidő: <b>${avg.toFixed(1)} mp</b> · lejárt idő: <b>${to}</b></p>
                <p>${pct >= 85 ? `Nyugodt maradtál nyomás alatt is. 🧘 ${nextPace ? `Próbáld meg „${PACE[nextPace].name}” tempóval!` : 'Ennél gyorsabb tempó nincs: vizsgára készen állsz.'}` : pct >= 60 ? 'Jó alap! A hibáknál nézd meg, hogy tudás vagy kapkodás volt-e. Ha kapkodás, maradj még ennél a tempónál.' : 'A stressz most elvitt pár pontot. Ez gyakorlással gyorsan javul: próbáld lazább tempóval vagy csendben, aztán emeld.'}</p>
                <div class="d-flex flex-wrap gap-2"><button class="btn btn-lp" id="lp_st_again"><i class="fa-solid fa-rotate me-1"></i>Még egy kör</button>
                    ${nextPace && pct >= 85 ? `<button class="btn btn-ink" id="lp_st_up">${PACE[nextPace].name} tempó</button>` : ''}
                    <button class="btn btn-outline-secondary" id="lp_st_set">Beállítások</button></div>
                ${res.some(r => !r.ok) ? `<h3 class="mt-3" style="font-size:16px">Amit elrontottál</h3>${res.filter(r => !r.ok).map(r => `<div class="lp-ex bad"><div class="lp-en">${esc(r.q.q)}</div><div class="small">Helyes: <b class="lp-en">${esc(r.q.o[r.q.a])}</b>${r.q.why ? ' · ' + esc(r.q.why) : ''}</div></div>`).join('')}` : ''}
            </div></div>`;
            document.getElementById('lp_st_again').addEventListener('click', Run);
            document.getElementById('lp_st_set').addEventListener('click', Setup);
            const up = document.getElementById('lp_st_up');
            if (up) up.addEventListener('click', () => { pace = nextPace; localStorage.setItem('lp_stress_pace', pace); Run(); });
        }
    }

    Setup();
}
