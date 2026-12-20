// Hallas utani ertes: sajat parbeszedek brit vagy amerikai hangon, allithato sebesseggel, kerdesekkel,
// utana kattinthato szoveg, mondatonkenti visszajatszas es diktalas.
import * as store from '../store.js';
import { esc, toast, norm, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { LEVELS, LEVEL_NAMES } from '../data/content.js';
import { LISTENING, listeningById } from '../data/listening.js';
import { ACCENTS, castVoices, playLines, stopVoice, voicesReady, say } from '../voice.js';
import { registerPlanSource } from '../activity.js';
import { levelIndex } from '../modules.js';

const Pref = () => ({ accent: localStorage.getItem('lp_accent') || 'GB', rate: Number(localStorage.getItem('lp_rate')) || 0.9 });
const Who = n => n.replace(/_/g, ' ');

// napi terv: egy meg meg nem hallgatott parbeszed a sajat szinten
registerPlanSource(({ user, progress }, kinds) => {
    const done = new Set(progress.map(p => p.module_id));
    const today = progress.find(p => String(p.module_id).startsWith('l-') && store.localDay(new Date(p.completed_at)) === store.localDay());
    const l = today ? listeningById(today.module_id) : (LISTENING.find(x => x.level === user.level && !done.has(x.id)) || LISTENING.find(x => levelIndex(x.level) <= levelIndex(user.level) && !done.has(x.id)));
    if (!l) return null;
    return { id: 'listening', icon: 'fa-headphones', title: 'Hallás utáni értés', sub: l.title, href: `#/listening/${l.id}`, min: 8, done: !!today || (kinds.listening || 0) > 0 };
});

export async function viewListeningList(main) {
    setAiContext('Hallás utáni értés');
    const user = store.currentUser();
    const progress = await store.progressList();
    const score = new Map(progress.map(p => [p.module_id, p.score]));
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-headphones"></i>Hallás utáni értés</div>
        <p class="text-muted">Saját párbeszédek a hétköznapokból és a vizsgák témáiból. Választhatsz <b>brit</b> vagy <b>amerikai</b> hangot, és lassíthatod is. Először csak hallgasd, utána olvasd el, és bármelyik szóra kattinthatsz.</p>
        ${LEVELS.map(lv => { const ls = LISTENING.filter(l => l.level === lv); return ls.length ? `<div class="lp-section-title mt-3">${levelBadge(lv)} ${LEVEL_NAMES[lv]}</div>
            <div class="lp-tiles">${ls.map(l => { const s = score.get(l.id); const locked = user.role === 'student' && levelIndex(lv) > levelIndex(user.level) + 1; return `<a class="lp-tile ${s != null ? 'done' : ''}" href="#/listening/${l.id}">
                ${s != null ? `<span class="lp-tile-flag done"><i class="fa-solid fa-check"></i> ${s}%</span>` : ''}
                <div class="lp-tile-icon"><i class="fa-solid ${locked ? 'fa-lock' : 'fa-headphones'}"></i></div><div class="lp-tile-title">${esc(l.title)}</div>
                <div class="lp-tile-sub">${levelBadge(l.level)} ${esc(l.topic)} · ${Object.keys(l.speakers).length} beszélő · ${l.questions.length} kérdés</div></a>`; }).join('')}</div>` : ''; }).join('')}
    </div>`;
}

export async function viewListening(main, id) {
    const l = listeningById(id);
    if (!l) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen hanganyag. <a href="#/listening">Vissza</a></div></div>'; return; }
    setAiContext(`Hallás: ${l.title}`, l.lines.map(([w, t]) => `${Who(w)}: ${t}`).join('\n'));
    await voicesReady();
    let { accent, rate } = Pref();
    let cast = castVoices(l.speakers, accent);
    let stop = null, checked = false, cur = -1, plays = 0;
    const picks = {};

    main.innerHTML = `<div class="lp-page" style="max-width:860px">
        <a href="#/listening" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Hallás utáni értés</a>
        <h2 class="mt-2 mb-1" style="font-weight:700">${esc(l.title)}</h2><div class="mb-3 text-muted">${levelBadge(l.level)} ${esc(l.topic)}</div>
        <div class="lp-box lp-player">
            <div class="d-flex flex-wrap align-items-center gap-3">
                <button class="btn btn-lp btn-lg" id="lp_lp_play"><i class="fa-solid fa-play me-2"></i>Lejátszás</button>
                <div class="btn-group btn-group-sm" role="group">${Object.entries(ACCENTS).map(([k, n]) => `<button class="btn ${k === accent ? 'btn-ink' : 'btn-outline-secondary'}" data-acc="${k}">${k === 'GB' ? '🇬🇧' : '🇺🇸'} ${n}</button>`).join('')}</div>
                <label class="d-flex align-items-center gap-2 small">Sebesség <input type="range" min="0.6" max="1.2" step="0.05" value="${rate}" id="lp_lp_rate" style="width:120px"> <b id="lp_lp_ratev">${rate.toFixed(2)}×</b></label>
            </div>
            <div class="lp-lines mt-3" id="lp_lp_lines"></div>
            <div class="small text-muted mt-2" id="lp_lp_info">Hallgasd meg, aztán válaszolj a kérdésekre. Annyiszor játszhatod le, ahányszor akarod (vizsgán általában kétszer hallod).</div>
        </div>
        <div class="lp-box" id="lp_lp_q"></div>
        <div id="lp_lp_after"></div>
    </div>`;

    function Lines() {
        document.getElementById('lp_lp_lines').innerHTML = l.lines.map(([w, t], i) => `<div class="lp-line ${i === cur ? 'on' : ''}" data-line="${i}">
            <span class="lp-line-who">${esc(Who(w))}</span>
            <span class="lp-line-text ${checked ? 'lp-en' : ''}" ${checked ? '' : 'data-noword'}>${checked ? esc(t) : t.split(/\s+/).map(() => '<i class="lp-dot"></i>').join(' ')}</span>
            ${checked ? `<button class="btn btn-sm btn-light" data-say="${i}" title="Ezt a mondatot"><i class="fa-solid fa-volume-high"></i></button>` : ''}</div>`).join('');
        document.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => { const [w, t] = l.lines[b.dataset.say]; stopVoice(); say(t, { ...cast[w], rate, accent }); }));
    }
    function Mark(i) {
        cur = i;
        document.querySelectorAll('.lp-line').forEach(x => x.classList.toggle('on', Number(x.dataset.line) === i));
        const el = document.querySelector(`.lp-line[data-line="${i}"]`);
        if (el && checked) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function PlayBtn(on) {
        document.getElementById('lp_lp_play').innerHTML = on ? '<i class="fa-solid fa-stop me-2"></i>Megállít' : `<i class="fa-solid fa-play me-2"></i>${plays ? 'Újra' : 'Lejátszás'}`;
    }
    function Play() {
        if (stop) { stop(); stop = null; PlayBtn(false); Mark(-1); return; }
        plays++;
        stop = playLines(l.lines, cast, { rate, accent, onLine: Mark, onEnd: () => { stop = null; PlayBtn(false); Mark(-1); } });
        PlayBtn(true);
    }
    document.getElementById('lp_lp_play').addEventListener('click', Play);
    main.querySelectorAll('[data-acc]').forEach(b => b.addEventListener('click', () => {
        accent = b.dataset.acc; localStorage.setItem('lp_accent', accent); cast = castVoices(l.speakers, accent);
        main.querySelectorAll('[data-acc]').forEach(x => x.className = `btn ${x === b ? 'btn-ink' : 'btn-outline-secondary'}`);
        if (stop) { stop(); stop = null; PlayBtn(false); }
    }));
    const rr = document.getElementById('lp_lp_rate');
    rr.addEventListener('input', () => { rate = Number(rr.value); localStorage.setItem('lp_rate', rate); document.getElementById('lp_lp_ratev').textContent = rate.toFixed(2) + '×'; });

    function Questions() {
        const box = document.getElementById('lp_lp_q');
        box.innerHTML = `<h3>Kérdések</h3>${l.questions.map((q, i) => `<div class="lp-ex ${checked ? (picks[i] === q.a ? 'ok' : 'bad') : ''}" ${checked ? '' : 'data-noword'}>
            <div class="fw-bold lp-en mb-1">${i + 1}. ${esc(q.q)}</div>
            ${q.o.map((o, j) => `<label class="lp-opt ${checked && j === q.a ? 'right' : ''}"><input type="radio" name="lq${i}" value="${j}" ${picks[i] === j ? 'checked' : ''} ${checked ? 'disabled' : ''}><span class="lp-en">${esc(o)}</span></label>`).join('')}</div>`).join('')}
            ${checked ? '' : '<button class="btn btn-lp" id="lp_lp_check">Ellenőrzés</button>'}`;
        box.querySelectorAll('input[type=radio]').forEach(r => r.addEventListener('change', () => { picks[Number(r.name.slice(2))] = Number(r.value); }));
        const c = document.getElementById('lp_lp_check');
        if (c) c.addEventListener('click', Check);
    }
    async function Check() {
        if (!plays) { toast('Előbb hallgasd meg! 🎧'); return; }
        if (Object.keys(picks).length < l.questions.length && !confirm('Nem válaszoltál minden kérdésre. Így ellenőrizzem?')) return;
        checked = true;
        const ok = l.questions.filter((q, i) => picks[i] === q.a).length;
        const pct = Math.round(ok / l.questions.length * 100);
        try { await store.progressSet(l.id, pct); } catch (e) { /* */ }
        Questions(); Lines();
        document.getElementById('lp_lp_info').textContent = 'Most már olvashatod is: kattints bármelyik szóra, vagy a hangszóróra egy mondat visszajátszásához.';
        After(ok, pct);
    }
    function After(ok, pct) {
        const vocab = String(l.vocab || '').split('\n').map(x => x.split('|')).filter(x => x[1]);
        document.getElementById('lp_lp_after').innerHTML = `<div class="lp-box lp-result">
            <h3>${ok}/${l.questions.length} jó válasz · ${pct}%</h3>
            <p class="mb-2">${pct === 100 ? 'Hibátlan! 🎉 Próbáld meg a másik akcentussal vagy gyorsabban.' : pct >= 60 ? 'Szép! Hallgasd meg újra a szöveget olvasva, és figyeld, hol csúszott el.' : 'Semmi baj: hallgasd meg lassabban, közben olvasd a szöveget, aztán próbáld újra.'}</p>
            <div class="d-flex flex-wrap gap-2"><button class="btn btn-ink btn-sm" id="lp_lp_dict"><i class="fa-solid fa-keyboard me-1"></i>Diktálás mondatonként</button>
                <button class="btn btn-outline-secondary btn-sm" id="lp_lp_again"><i class="fa-solid fa-rotate me-1"></i>Újra, szöveg nélkül</button>
                <a class="btn btn-outline-secondary btn-sm" href="#/listening">Másik párbeszéd</a></div>
            ${vocab.length ? `<h3 class="mt-3" style="font-size:16px">Hasznos kifejezések</h3><div class="lp-vocab">${vocab.map(([en, hu]) => `<div><span class="lp-en">${esc(en.trim())}</span> <span class="text-muted">– ${esc(hu.trim())}</span></div>`).join('')}</div>` : ''}
        </div><div id="lp_lp_dbox"></div>`;
        document.getElementById('lp_lp_again').addEventListener('click', () => viewListening(main, id));
        document.getElementById('lp_lp_dict').addEventListener('click', Dictation);
    }
    function Dictation() {
        let i = 0, good = 0;
        const box = document.getElementById('lp_lp_dbox');
        const Draw = () => {
            if (i >= l.lines.length) { box.innerHTML = `<div class="lp-box"><h3>Diktálás kész: ${good}/${l.lines.length} hibátlan mondat</h3></div>`; return; }
            const [w] = l.lines[i];
            box.innerHTML = `<div class="lp-box"><h3>Diktálás ${i + 1}/${l.lines.length}</h3>
                <p class="small text-muted">Hallgasd meg a mondatot, és írd le pontosan. A kis- és nagybetű, írásjel nem számít.</p>
                <div class="d-flex gap-2 mb-2"><button class="btn btn-ink" id="lp_d_play"><i class="fa-solid fa-volume-high me-1"></i>${esc(Who(w))} mondata</button>
                    <button class="btn btn-light" id="lp_d_slow" title="Lassan"><i class="fa-solid fa-person-walking"></i> Lassan</button></div>
                <input class="form-control mb-2" id="lp_d_in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ide írd…">
                <button class="btn btn-lp" id="lp_d_ok">Ellenőrzés</button> <button class="btn btn-link text-muted" id="lp_d_skip">Kihagy</button>
                <div id="lp_d_res" class="mt-2"></div></div>`;
            const [who, t] = l.lines[i];
            const P = r => { stopVoice(); say(t, { ...cast[who], rate: r, accent }); };
            document.getElementById('lp_d_play').addEventListener('click', () => P(rate));
            document.getElementById('lp_d_slow').addEventListener('click', () => P(0.65));
            P(rate);
            const inp = document.getElementById('lp_d_in'); inp.focus();
            let done = false;
            const Ok = () => {
                if (done) { i++; Draw(); return; }
                const clean = s => norm(s).replace(/[.,!?;:"]/g, '').replace(/\s+/g, ' ');
                const right = clean(inp.value) === clean(t);
                if (right) good++;
                done = true;
                document.getElementById('lp_d_res').innerHTML = right ? '<div class="text-success fw-bold">Hibátlan! ✓</div>' : `<div class="lp-fix"><span class="wrong">${esc(inp.value || '–')}</span><br><span class="right lp-en">${esc(t)}</span></div>`;
                document.getElementById('lp_d_ok').textContent = 'Következő';
            };
            document.getElementById('lp_d_ok').addEventListener('click', Ok);
            inp.addEventListener('keydown', e => { if (e.key === 'Enter') Ok(); });
            document.getElementById('lp_d_skip').addEventListener('click', () => { i++; Draw(); });
        };
        Draw();
        box.scrollIntoView({ behavior: 'smooth' });
    }

    Lines(); Questions();
    // ha elnavigal, alljon le a hang
    const off = () => { stopVoice(); window.removeEventListener('hashchange', off); };
    window.addEventListener('hashchange', off);
}
