// Tipikus magyar hibak: temankent rovid szabaly + vegtelen gyakorlas (a rossz valasz hamarosan visszajon),
// es kiejtesi parok (a gep kimondja az egyiket, te kitalalod). A hibak a Hibaim kozott is megjelennek.
import * as store from '../store.js';
import { esc, toast, levelBadge, canListen, listen, norm } from '../ui.js';
import { setAiContext } from '../ai.js';
import { HM_TOPICS, MINIMAL_PAIRS } from '../data/hunmistakes.js';
import { say, stopVoice, voicesReady } from '../voice.js';
import { registerPlanSource } from '../activity.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { shuffle } from '../util.js';

const Accent = () => localStorage.getItem('lp_accent') || 'GB';
let INST = 0;

// napi terv: naponta mas tema, a legtobbet hibazott elol
registerPlanSource(({ mistakes }, kinds) => {
    const names = new Map(HM_TOPICS.map(t => [t.name, t]));
    const counts = {};
    for (const m of mistakes || []) if (names.has(m.category)) counts[m.category] = (counts[m.category] || 0) + 1;
    const worst = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const day = Math.floor(Date.now() / 86400000);
    const t = worst ? names.get(worst[0]) : HM_TOPICS[day % HM_TOPICS.length];
    return { id: 'hm', icon: 'fa-flag', title: 'Tipikus magyar hiba', sub: t.name.replace(/<[^>]+>/g, ''), href: `#/hm/${t.id}`, min: 5, done: (kinds.hunmistakes || 0) > 0 };
});

export async function viewHmList(main) {
    setAiContext('Tipikus magyar hibák');
    const progress = await store.progressList();
    const score = new Map(progress.map(p => [p.module_id, p.score]));
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-flag"></i>Tipikus magyar hibák</div>
        <p class="text-muted">Azok a csapdák, amikbe szinte minden magyar beleesik, mert a magyar nyelv máshogy gondolkodik. Minden témánál egy rövid szabály, aztán <b>végtelen gyakorlás</b>: amit elrontasz, hamarosan újra előjön.</p>
        <div class="lp-tiles">
            <a class="lp-tile" href="#/hm/mix"><div class="lp-tile-icon"><i class="fa-solid fa-shuffle"></i></div><div class="lp-tile-title">Minden keverve</div><div class="lp-tile-sub">az összes téma vegyesen</div></a>
            <a class="lp-tile" href="#/hm/pron"><div class="lp-tile-icon"><i class="fa-solid fa-ear-listen"></i></div><div class="lp-tile-title">Kiejtési párok</div><div class="lp-tile-sub">ship / sheep, think / sink, west / vest…</div>
                ${score.has('hm-pron') ? `<span class="lp-tile-flag done">${score.get('hm-pron')}%</span>` : ''}</a>
            ${HM_TOPICS.map(t => `<a class="lp-tile ${score.has('hm-' + t.id) ? 'done' : ''}" href="#/hm/${t.id}">${score.has('hm-' + t.id) ? `<span class="lp-tile-flag done">${score.get('hm-' + t.id)}%</span>` : ''}
                <div class="lp-tile-icon"><i class="fa-solid ${t.icon}"></i></div><div class="lp-tile-title">${esc(t.name)}</div><div class="lp-tile-sub">${levelBadge(t.level)} ${t.items.length} alapmondat, végtelen</div></a>`).join('')}
        </div></div>`;
}

export async function viewHm(main, id) {
    if (id === 'pron') return Pron(main);
    const me = ++INST;
    const topics = id === 'mix' ? HM_TOPICS : HM_TOPICS.filter(t => t.id === id);
    if (!topics.length) { location.hash = '#/hm'; return; }
    const t0 = topics[0];
    setAiContext(`Magyar hibák: ${id === 'mix' ? 'vegyes' : t0.name}`);
    const all = topics.flatMap(t => t.items.map(it => ({ ...it, t })));
    let queue = shuffle(all), n = 0, ok = 0, streak = 0, cur = null, answered = false, showHu = localStorage.getItem('lp_hm_hu') === '1';
    const retry = []; // [ennyi kerdes mulva, item]
    // hol hagyta abba: a szamlalok, es ami meg hatra van a sorbol
    const placeId = 'hm:' + id, old = savedPlace(placeId), At = (k) => all[k];
    if (old) { ({ n, ok, streak } = old); queue = old.queue.map(At).filter(Boolean); retry.push(...old.retry.filter(r => At(r[1])).map(([k, at]) => [k, At(at)])); }
    const Keep = () => keepPlace(placeId, { n, ok, streak, queue: queue.map(x => all.indexOf(x)), retry: retry.map(([k, x]) => [k, all.indexOf(x)]) });
    main.innerHTML = `<div class="lp-page" style="max-width:820px">
        <a href="#/hm" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Tipikus magyar hibák</a>
        <h2 class="mt-2 mb-2" style="font-weight:700">${id === 'mix' ? 'Minden keverve' : esc(t0.name)}</h2>
        ${id !== 'mix' ? `<details class="lp-box" ${localStorage.getItem('lp_hm_seen_' + id) ? '' : 'open'}><summary class="fw-bold"><i class="fa-solid fa-book-open me-1 text-danger"></i>A szabály röviden</summary><div class="mt-2">${t0.rule}</div></details>` : ''}
        <div class="lp-drill-stats c3" id="lp_hm_stats"></div>
        <div class="lp-box" id="lp_hm_card"></div>
        <p class="small text-muted text-center">Tipp: <b>1, 2, 3</b> = válasz, <b>Enter</b> = következő.</p>
    </div>`;
    if (id !== 'mix') localStorage.setItem('lp_hm_seen_' + id, '1');

    function Stats() {
        document.getElementById('lp_hm_stats').innerHTML = `<div><b>${n}</b><span>megoldva</span></div><div><b>${n ? Math.round(ok / n * 100) : 0}%</b><span>pontosság</span></div><div><b>${streak}</b><span>sorozat <i class="fa-solid fa-fire text-danger"></i></span></div>`;
    }
    function Next() {
        retry.forEach(r => r[0]--);
        const ri = retry.findIndex(r => r[0] <= 0);
        if (ri >= 0) cur = retry.splice(ri, 1)[0][1];
        else { if (!queue.length) queue = shuffle(all); cur = queue.pop(); }
        answered = false;
        const opts = cur.o.map((o, i) => ({ o, i }));
        const card = document.getElementById('lp_hm_card');
        card.innerHTML = `${id === 'mix' ? `<div class="small text-muted mb-1">${esc(cur.t.name)}</div>` : ''}
            <div class="lp-pl-q lp-en" data-noword>${esc(cur.q).replace('___', '<span class="lp-hm-gap">___</span>')}</div>
            <div class="small mb-3"><button class="btn btn-link btn-sm p-0 text-muted" id="lp_hm_hutog">${showHu ? '<i class="fa-regular fa-eye-slash me-1"></i>Magyarul elrejt' : '<i class="fa-regular fa-eye me-1"></i>Mit jelent magyarul?'}</button>
                <span class="${showHu ? '' : 'd-none'}" id="lp_hm_hu"> ${esc(cur.hu)}</span></div>
            <div class="lp-pl-answers">${opts.map((x, k) => `<button class="lp-pl-opt" data-o="${x.i}"><small>${k + 1}</small><span class="lp-en">${esc(x.o)}</span></button>`).join('')}</div>
            <div id="lp_hm_res" class="mt-3"></div>`;
        document.getElementById('lp_hm_hutog').addEventListener('click', () => { showHu = !showHu; localStorage.setItem('lp_hm_hu', showHu ? '1' : '0'); document.getElementById('lp_hm_hu').classList.toggle('d-none', !showHu); document.getElementById('lp_hm_hutog').innerHTML = showHu ? '<i class="fa-regular fa-eye-slash me-1"></i>Magyarul elrejt' : '<i class="fa-regular fa-eye me-1"></i>Mit jelent magyarul?'; });
        card.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => Answer(Number(b.dataset.o))));
        Stats();
    }
    async function Answer(i) {
        if (answered) return;
        answered = true; n++;
        const right = i === cur.a;
        const full = cur.q.replace('___', cur.o[cur.a]);
        if (right) { ok++; streak++; } else {
            streak = 0;
            retry.push([3, cur]);
            store.mistakeAdd({ category: cur.t.name, wrong: cur.q.replace('___', cur.o[i]), correct: full, note: cur.why }).catch(() => {});
        }
        Keep();
        document.querySelectorAll('#lp_hm_card [data-o]').forEach(b => { const k = Number(b.dataset.o); b.classList.add(k === cur.a ? 'right' : (k === i ? 'wrong' : 'dim')); b.disabled = true; });
        document.getElementById('lp_hm_res').innerHTML = `<div class="${right ? 'lp-ex ok' : 'lp-ex bad'}"><b>${right ? '✓ Helyes!' : '✗ Nem egészen.'}</b> <span class="lp-en">${esc(full)}</span>
            <button class="btn btn-sm btn-light ms-1" id="lp_hm_say"><i class="fa-solid fa-volume-high"></i></button>
            <div class="small mt-1">${esc(cur.why)}</div>${right ? '' : '<div class="small text-muted">Hamarosan újra előjön.</div>'}</div>
            <button class="btn btn-lp mt-2" id="lp_hm_next">Következő <i class="fa-solid fa-arrow-right ms-1"></i></button>`;
        document.getElementById('lp_hm_say').addEventListener('click', () => say(full, { accent: Accent() }));
        document.getElementById('lp_hm_next').addEventListener('click', Next);
        document.getElementById('lp_hm_next').focus();
        Stats();
        if (n % 10 === 0) { try { await store.progressSet('hm-' + id, Math.round(ok / n * 100)); } catch (e) { /* */ } toast(`${n} mondat kész, ${Math.round(ok / n * 100)}% pontosság. Csak így tovább!`); }
    }
    const Key = e => {
        if (me !== INST || !document.getElementById('lp_hm_card')) { document.removeEventListener('keydown', Key); return; }
        if (e.target.closest && e.target.closest('input, textarea')) return;
        if (!answered && /^[1-4]$/.test(e.key)) { const b = document.querySelectorAll('#lp_hm_card [data-o]')[Number(e.key) - 1]; if (b) b.click(); }
        else if (answered && e.key === 'Enter') { e.preventDefault(); Next(); }
    };
    document.addEventListener('keydown', Key);
    Next();
    if (old) askResume(document.getElementById('lp_hm_stats'), { where: `${n} mondat már megvan`, again: () => { dropPlace(placeId); viewHm(main, id); } });
}

// ---------- kiejtesi parok ----------
async function Pron(main) {
    setAiContext('Kiejtési párok');
    await voicesReady();
    let accent = Accent(), n = 0, ok = 0, cur = null, target = 0, answered = false;
    main.innerHTML = `<div class="lp-page" style="max-width:820px">
        <a href="#/hm" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Tipikus magyar hibák</a>
        <h2 class="mt-2 mb-2" style="font-weight:700">Kiejtési párok</h2>
        <p class="text-muted">A magyar fülnek ezek a párok szinte egyformák, pedig mást jelentenek. A gép kimondja az egyiket: melyiket hallottad? ${canListen() ? 'Utána te is kimondhatod, és a telefon megmondja, melyiket értette.' : ''}</p>
        <div class="btn-group btn-group-sm mb-3">${[['GB', '🇬🇧 Brit'], ['US', '🇺🇸 Amerikai']].map(([k, l]) => `<button class="btn ${k === accent ? 'btn-ink' : 'btn-outline-secondary'}" data-acc="${k}">${l}</button>`).join('')}</div>
        <div class="lp-drill-stats c2" id="lp_pr_stats"></div>
        <div class="lp-box text-center" id="lp_pr_card"></div></div>`;
    main.querySelectorAll('[data-acc]').forEach(b => b.addEventListener('click', () => { accent = b.dataset.acc; localStorage.setItem('lp_accent', accent); main.querySelectorAll('[data-acc]').forEach(x => x.className = `btn ${x === b ? 'btn-ink' : 'btn-outline-secondary'}`); }));
    const Play = (w, rate = 0.8) => { stopVoice(); say(w, { accent, rate }); };
    function Next() {
        cur = MINIMAL_PAIRS[Math.floor(Math.random() * MINIMAL_PAIRS.length)];
        target = Math.random() < 0.5 ? 0 : 1; answered = false;
        document.getElementById('lp_pr_stats').innerHTML = `<div><b>${n}</b><span>megoldva</span></div><div><b>${n ? Math.round(ok / n * 100) : 0}%</b><span>pontosság</span></div>`;
        document.getElementById('lp_pr_card').innerHTML = `<button class="btn btn-ink btn-lg mb-3" id="lp_pr_play"><i class="fa-solid fa-volume-high me-2"></i>Meghallgatom</button>
            <div class="small text-muted mb-2">Melyiket hallottad? <span class="badge text-bg-light">${esc(cur[4])}</span></div>
            <div class="d-flex gap-3 justify-content-center">${[0, 1].map(k => `<button class="lp-pr-word" data-w="${k}" data-noword><b>${cur[k]}</b><small>${cur[k + 2]}</small></button>`).join('')}</div>
            <div id="lp_pr_res" class="mt-3"></div>`;
        document.getElementById('lp_pr_play').addEventListener('click', () => Play(cur[target]));
        document.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => Pick(Number(b.dataset.w))));
        setTimeout(() => Play(cur[target]), 250);
    }
    async function Pick(k) {
        if (answered) return;
        answered = true; n++;
        const right = k === target; if (right) ok++;
        else store.mistakeAdd({ category: 'kiejtés', wrong: cur[k], correct: cur[target], note: `${cur[0]} / ${cur[1]}: ${cur[4]}` }).catch(() => {});
        document.querySelectorAll('[data-w]').forEach(b => b.classList.add(Number(b.dataset.w) === target ? 'right' : 'wrong'));
        document.getElementById('lp_pr_res').innerHTML = `<div class="${right ? 'text-success' : 'text-danger'} fw-bold mb-2">${right ? '✓ Jó füled van!' : `✗ Ez a(z) „${cur[target]}” volt.`}</div>
            <div class="d-flex flex-wrap gap-2 justify-content-center">
                <button class="btn btn-sm btn-light" data-p="0"><i class="fa-solid fa-volume-high me-1"></i>${cur[0]}</button><button class="btn btn-sm btn-light" data-p="1"><i class="fa-solid fa-volume-high me-1"></i>${cur[1]}</button>
                ${canListen() ? `<button class="btn btn-sm btn-outline-secondary" id="lp_pr_mic"><i class="fa-solid fa-microphone me-1"></i>Mondd ki: ${cur[target]}</button>` : ''}
                <button class="btn btn-sm btn-lp" id="lp_pr_next">Következő</button></div><div id="lp_pr_mres" class="small mt-2"></div>`;
        document.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => Play(cur[Number(b.dataset.p)], 0.75)));
        document.getElementById('lp_pr_next').addEventListener('click', Next);
        const mic = document.getElementById('lp_pr_mic');
        if (mic) mic.addEventListener('click', async () => {
            mic.classList.add('mic-on');
            try {
                const heard = await listen({ lang: accent === 'US' ? 'en-US' : 'en-GB' });
                const got = heard.map(norm);
                const w = cur[target], other = cur[1 - target];
                document.getElementById('lp_pr_mres').innerHTML = got.some(h => h.split(' ').includes(w)) ? `<span class="text-success">✓ „${w}”-nak hallottam. Szuper!</span>`
                    : got.some(h => h.split(' ').includes(other)) ? `<span class="text-danger">„${other}”-nak hallottam. Próbáld újra!</span>` : `Ezt hallottam: „${esc(heard[0] || '–')}”. Próbáld újra.`;
            } catch (e) { toast(e.message); } finally { mic.classList.remove('mic-on'); }
        });
        if (n % 10 === 0) { try { await store.progressSet('hm-pron', Math.round(ok / n * 100)); } catch (e) { /* */ } }
    }
    Next();
}
