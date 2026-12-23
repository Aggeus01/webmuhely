// Szintfelmero: alkalmazkodo teszt. Szintenkent 5 kerdes (2 nyelvtan, 1 szokincs, 1 olvasas, 1 hallas).
// Ha egy szinten legalabb 3 jo, feljebb lep, kulonben lejjebb; ott all meg, ahol mar jart.
// A vegen beallitja a diak szintjet, es megmutatja, melyik keszsegben eros vagy gyenge.
import * as store from '../store.js';
import { esc, toast, levelBadge, speak } from '../ui.js';
import { setAiContext } from '../ai.js';
import { LEVELS, LEVEL_NAMES } from '../data/content.js';
import { PLACEMENT_BANK, SKILL_NAMES } from '../data/placement.js';

const PASS = 3;
export const START_LEVELS = [['A1', 'Teljesen kezdő vagyok', 'Most kezdem, vagy csak pár szót tudok.'], ['A2', 'Tanultam egy kicsit', 'Bemutatkozni, vásárolni már tudok.'],
    ['B1', 'Elboldogulok', 'Egyszerű beszélgetés, levél, utazás megy.'], ['B2', 'Elég jól tudok', 'Filmet, cikket nagyjából értek, folyékonyan beszélek.'],
    ['C1', 'Nagyon jól tudok', 'Nehéz szövegeket is értek, árnyaltan fogalmazok.']];
const LEVEL_CAN = {
    A1: 'Egyszerű mondatokkal bemutatkozol, számokat, időpontokat értesz. Kezdjük az alapokkal: to be, jelen idő, szórend.',
    A2: 'Hétköznapi helyzetekben (vásárlás, utazás, munka) elboldogulsz, rövid szövegeket értesz. Jön a múlt idő, a jövő, a fokozás.',
    B1: 'Ismerős témákról beszélgetsz, levelet írsz, a lényeget érted. Ez a küszöbszint: present perfect, feltételes mód, vonatkozó névmások.',
    B2: 'Folyékonyan beszélsz, cikket, filmet nagyrészt értesz. Ez a középfokú nyelvvizsga szintje: szenvedő szerkezet, függő beszéd, kifejezések.',
    C1: 'Összetett szövegeket, rejtett jelentést is értesz, árnyaltan fogalmazol. Felsőfok: inverzió, haladó szókincs, stílus.',
};
const HIST_KEY = 'lp_placement';

const Shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

function Block(lv) {
    const bank = Shuffle(PLACEMENT_BANK[lv]);
    const take = (skill, n) => bank.filter(q => q.skill === skill).slice(0, n);
    // olvasas a hallas elott, a nyelvtan az elejen: konnyebb ritmus
    return [...take('grammar', 2), ...take('vocab', 1), ...take('reading', 1), ...take('listening', 1)].map(q => ({ ...q, level: lv }));
}

export function lastPlacement() {
    try { return JSON.parse(localStorage.getItem(HIST_KEY)) || null; } catch (e) { return null; }
}

export async function viewPlacement(main) {
    setAiContext('Szintfelmérő');
    const user = store.currentUser();
    const last = lastPlacement();
    main.innerHTML = `<div class="lp-page" style="max-width:760px">
        <div class="lp-section-title"><i class="fa-solid fa-ruler"></i>Szintfelmérő</div>
        <div class="lp-box">
            <p class="mb-2">Kb. <b>10 perc, 10–20 kérdés</b>: nyelvtan, szókincs, rövid olvasás és hallás utáni értés. A teszt alkalmazkodik hozzád: ha jól megy, nehezebb kérdéseket kapsz, ha nem, könnyebbeket.</p>
            <div class="lp-tip mb-3"><i class="fa-solid fa-lightbulb me-1"></i>Ha nem tudod a választ, nyomd meg a <b>Nem tudom</b> gombot, ne tippelj: így pontosabb lesz az eredmény. A hallás feladatnál kapcsold be a hangot.</div>
            ${last ? `<p class="small text-muted">Legutóbbi eredményed: ${levelBadge(last.level)} (${new Date(last.date).toLocaleDateString('hu-HU')})</p>` : ''}
            <div class="fw-bold mb-2">Honnan induljunk? Mit gondolsz magadról?</div>
            <div class="lp-pl-start">${START_LEVELS.map(([lv, t, d]) => `<button class="lp-pl-opt" data-start="${lv}"><b>${t}</b><small>${d}</small></button>`).join('')}</div>
            ${user.role === 'student' && user.only_assigned ? '<p class="small text-muted mt-3 mb-0">A szintedet a tanárod állítja be, de a teszt eredményét ő is látja.</p>' : ''}
        </div></div>`;
    main.querySelectorAll('[data-start]').forEach(b => b.addEventListener('click', () => Run(main, b.dataset.start)));
}

function Run(main, startLv) {
    let idx = LEVELS.indexOf(startLv);
    const visited = {}; // szint -> {ok, n}
    const answers = [];  // {q, pick}
    let block = Block(LEVELS[idx]), pos = 0, asked = 0;
    const maxQ = 5 * LEVELS.length;

    function Draw() {
        const q = block[pos];
        const est = Math.min(maxQ, asked + 1);
        main.innerHTML = `<div class="lp-page" style="max-width:760px">
            <div class="lp-section-title"><i class="fa-solid fa-ruler"></i>Szintfelmérő</div>
            <div class="lp-box" data-noword>
                <div class="d-flex justify-content-between small text-muted mb-1"><span>${est}. kérdés · ${SKILL_NAMES[q.skill]}</span><span>${Object.keys(visited).length + 1}. kör</span></div>
                <div class="progress mb-3" style="height:6px"><div class="progress-bar bg-danger" style="width:${Math.round((pos) / block.length * 100)}%"></div></div>
                ${q.skill === 'reading' ? `<div class="lp-exam-text lp-en mb-3" style="max-height:none">${esc(q.text)}</div>` : ''}
                ${q.skill === 'listening' ? `<div class="text-center mb-3"><button class="btn btn-ink btn-lg" id="lp_pl_play"><i class="fa-solid fa-volume-high me-2"></i>Meghallgatom</button>
                    <div class="small text-muted mt-1">Többször is meghallgathatod.</div></div>` : ''}
                <div class="lp-pl-q lp-en">${esc(q.q)}</div>
                <div class="lp-pl-answers">${Shuffle(q.o.map((o, i) => ({ o, i }))).map(x => `<button class="lp-pl-opt" data-pick="${x.i}"><span class="lp-en">${esc(x.o)}</span></button>`).join('')}</div>
                <button class="btn btn-link text-muted mt-2" data-pick="-1"><i class="fa-regular fa-circle-question me-1"></i>Nem tudom</button>
            </div></div>`;
        if (q.skill === 'listening') {
            const play = () => speak(q.say, 0.9);
            document.getElementById('lp_pl_play').addEventListener('click', play);
            setTimeout(play, 300);
        }
        main.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => Pick(Number(b.dataset.pick))));
    }

    function Pick(i) {
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        const q = block[pos];
        answers.push({ q, pick: i });
        asked++;
        pos++;
        if (pos < block.length) { Draw(); return; }
        // kor vege
        const lv = LEVELS[idx];
        const ok = answers.filter(a => a.q.level === lv && a.pick === a.q.a).length;
        visited[lv] = { ok, n: block.length };
        const next = ok >= PASS ? idx + 1 : idx - 1;
        if (next < 0 || next >= LEVELS.length || visited[LEVELS[next]]) { Finish(); return; }
        idx = next; block = Block(LEVELS[idx]); pos = 0;
        Draw();
    }

    async function Finish() {
        const passed = LEVELS.filter(lv => visited[lv] && visited[lv].ok >= PASS);
        const level = passed.length ? passed[passed.length - 1] : 'A1';
        const skills = {};
        for (const a of answers) { const s = skills[a.q.skill] = skills[a.q.skill] || { ok: 0, n: 0 }; s.n++; if (a.pick === a.q.a) s.ok++; }
        const okAll = answers.filter(a => a.pick === a.q.a).length;
        const rec = { level, date: new Date().toISOString(), ok: okAll, n: answers.length, skills, start: startLv };
        localStorage.setItem(HIST_KEY, JSON.stringify(rec));
        const user = store.currentUser();
        let setMsg = '';
        try { await store.progressSet('placement', LEVELS.indexOf(level) * 20 + 20); } catch (e) { /* nem kritikus */ }
        if (user.level !== level) {
            try { await store.userUpdate(user.id, { level }); setMsg = `A szintedet beállítottam: ${levelBadge(level)}. A tananyag és a napi terv ehhez igazodik.`; document.dispatchEvent(new CustomEvent('lp:glossary-changed')); }
            catch (e) { setMsg = 'A szintedet a tanárod állítja be, de ő is látja ezt az eredményt.'; }
        } else setMsg = `Maradsz a(z) ${levelBadge(level)} szinten, ez illik hozzád.`;
        const weak = Object.entries(skills).filter(([, s]) => s.ok / s.n < 0.6).map(([k]) => k);
        const wrong = answers.filter(a => a.pick !== a.q.a);
        const tips = { grammar: ['#/learn/grammar', 'Nyelvtani leckék'], vocab: ['#/glossary', 'Szószedet és ismétlés'], reading: ['#/learn/reading', 'Olvasmányok'], listening: ['#/listening', 'Hallás utáni értés'] };
        main.innerHTML = `<div class="lp-page" style="max-width:760px">
            <div class="lp-section-title"><i class="fa-solid fa-ruler"></i>Az eredményed</div>
            <div class="lp-box lp-result text-center">
                <div class="small text-muted text-uppercase">A szinted</div>
                <div class="lp-pl-level">${levelBadge(level)} <span>${LEVEL_NAMES[level]}</span></div>
                <p class="mt-2">${LEVEL_CAN[level]}</p>
                <div class="lp-tip">${setMsg}</div>
                <div class="row g-2 text-start mt-2">${Object.entries(skills).map(([k, s]) => { const p = Math.round(s.ok / s.n * 100); return `<div class="col-6"><div class="small fw-bold">${SKILL_NAMES[k]} <span class="text-muted fw-normal">${s.ok}/${s.n}</span></div>
                    <div class="progress" style="height:8px"><div class="progress-bar ${p >= 60 ? 'bg-success' : 'bg-danger'}" style="width:${p}%"></div></div></div>`; }).join('')}</div>
                ${weak.length ? `<p class="small mt-3 mb-1">Ezt érdemes gyakorolnod: ${weak.map(k => `<a class="btn btn-sm btn-outline-secondary ms-1" href="${tips[k][0]}">${tips[k][1]}</a>`).join('')}</p>` : ''}
                <div class="d-flex flex-wrap gap-2 justify-content-center mt-3">
                    <a class="btn btn-lp" href="#/"><i class="fa-solid fa-play me-1"></i>Ma ezt csináld</a>
                    <a class="btn btn-ink" href="#/learn"><i class="fa-solid fa-graduation-cap me-1"></i>Tananyag</a>
                    <button class="btn btn-outline-secondary" id="lp_pl_again"><i class="fa-solid fa-rotate me-1"></i>Újra</button>
                </div>
            </div>
            ${wrong.length ? `<div class="lp-box"><h3>Ahol hibáztál</h3><p class="small text-muted">Bármelyik szóra kattintva látod a jelentését.</p>
                ${wrong.map(a => `<div class="lp-ex bad"><div class="small text-muted">${levelBadge(a.q.level)} ${SKILL_NAMES[a.q.skill]}</div>
                    ${a.q.text ? `<div class="small lp-en mb-1">${esc(a.q.text)}</div>` : ''}${a.q.say ? `<div class="small lp-en mb-1"><i class="fa-solid fa-volume-high me-1"></i>„${esc(a.q.say)}”</div>` : ''}
                    <div class="lp-en">${esc(a.q.q)}</div>
                    <div class="small">${a.pick >= 0 ? `Te: <span class="text-danger">${esc(a.q.o[a.pick])}</span> · ` : ''}Helyes: <b class="text-success">${esc(a.q.o[a.q.a])}</b></div></div>`).join('')}</div>` : ''}
        </div>`;
        document.getElementById('lp_pl_again').addEventListener('click', () => viewPlacement(main));
        toast('Kész a szintfelmérés!');
    }

    Draw();
}
