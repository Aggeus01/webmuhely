// Hallas utani ertes: sajat parbeszedek brit vagy amerikai hangon, allithato sebesseggel, kerdesekkel,
// utana kattinthato szoveg, mondatonkenti visszajatszas es diktalas.
// Forrasok: kezzel irt parbeszedek (l-*), generalt feladatsorok szintenkent 100 (lg-a1-001 …) es vegtelen veletlen
// (lg-b1-1234-abcde), valamint AI-val keszult, a kozos bankba mentett feladatok (lx-<id>).
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { LEVELS, LEVEL_NAMES } from '../data/content.js';
import { LISTENING, listeningById } from '../data/listening.js';
import { LG_PER_LEVEL, makeListening, listeningGenById, randomListening } from '../data/listengen.js';
import { ACCENTS, castVoices, playLines, stopVoice, voicesReady, say } from '../voice.js';
import { IsRight, QType } from '../listening/answers.js';
import { sentenceDictation, speakerName } from '../listening/dictation.js';
import { examBox } from '../listening/exambox.js';
import { registerPlanSource, logActivity, EXAM_FAMILIES } from '../activity.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';

const Pref = () => ({ accent: localStorage.getItem('lp_accent') || 'GB', rate: Number(localStorage.getItem('lp_rate')) || 0.9 });
const PART = '_part';
const LvKey = 'lp_listen_lv';
const Fixed = id => /^l-/.test(id) || /^lg-[a-c][12]-\d+$/.test(id) || /^lx-/.test(id);

// napi terv: a kovetkezo meg meg nem hallgatott feladat a sajat szinten (eloszor a kezzel irtak, aztan a feladatsorok)
registerPlanSource(({ user, progress }, kinds) => {
    const done = new Set(progress.map(p => p.module_id));
    const isL = id => /^(l|lg|lx|xl)-/.test(String(id));
    const today = progress.find(p => isL(p.module_id) && store.localDay(new Date(p.completed_at)) === store.localDay());
    let href, sub;
    if (today) { href = `#/listening/${today.module_id}`; sub = 'Mai hallásfeladat kész'; }
    else {
        const l = LISTENING.find(x => x.level === user.level && !done.has(x.id));
        if (l) { href = `#/listening/${l.id}`; sub = l.title; }
        else {
            const n = NextN(user.level || 'A1', done);
            href = `#/listening/${GenId(user.level || 'A1', n)}`; sub = `${user.level || 'A1'} feladatsor ${n}`;
        }
    }
    return { id: 'listening', icon: 'fa-headphones', title: 'Hallás utáni értés', sub, href, min: 8, done: !!today || (kinds.listening || 0) > 0 };
});

const GenId = (lv, n) => `lg-${lv.toLowerCase()}-${String(n).padStart(3, '0')}`;
function NextN(lv, done) {
    for (let n = 1; n <= LG_PER_LEVEL; n++) if (!done.has(GenId(lv, n))) return n;
    return 1 + Math.floor(Math.random() * LG_PER_LEVEL);
}

// ---------- AI-val keszult feladat atalakitasa a lejatszo formatumara ----------
const FEMALE = /^(anna|emma|sarah|lucy|kate|mary|julia|laura|sophie|olivia|amy|emily|helen|rachel|jane|lisa|grace|chloe|mia|zoe|eva|nora|claire|hannah|alice|ella|ruth|ms|mrs|miss|woman|girl|mother|mum|receptionist)/i;
const MALE = /^(tom|john|james|david|peter|mark|paul|ben|sam|jack|daniel|michael|chris|alex|adam|george|harry|oliver|leo|max|robert|steve|mr|man|boy|father|dad)/i;
function listeningFromAi(row) {
    const d = row.data || {}, r = d.r || {};
    const script = (r.script || []).filter(x => x && x.line);
    const names = [...new Set(script.map(x => String(x.speaker || 'Speaker').trim() || 'Speaker'))];
    const speakers = {};
    names.forEach((n, i) => { speakers[n] = FEMALE.test(n) ? 'f' : MALE.test(n) ? 'm' : (i % 2 ? 'm' : 'f'); });
    const questions = (r.items || []).map(it => {
        const o = (it.options || []).filter(x => x != null && x !== '');
        if (o.length >= 2 && it.answer_index >= 0) return { type: 'mc', q: it.q, o, a: it.answer_index, why: it.explain_hu };
        const ans = (it.answers || []).filter(Boolean);
        return ans.length ? { type: 'gap', q: it.q, a: ans, why: it.explain_hu } : null;
    }).filter(Boolean);
    return { id: 'lx-' + row.id, level: row.level || 'B1', ai: true, title: r.title || row.title || 'AI hallásfeladat', topic: d.exam === 'Tanári' ? `Tanári anyag${row.topic && row.topic.split(' · ')[2] ? ' · ' + row.topic.split(' · ')[2] : ''}` : `${d.exam || 'AI'} · AI-val készült`,
        instructions: r.instructions_hu, speakers, lines: script.map(x => [String(x.speaker || 'Speaker').trim() || 'Speaker', String(x.line)]), questions };
}

async function Resolve(id) {
    if (/^l-/.test(id)) return listeningById(id);
    if (/^lg-/.test(id)) return listeningGenById(id);
    if (/^lx-/.test(id)) { try { const row = await store.contentGet(id.slice(3)); return row ? listeningFromAi(row) : null; } catch (e) { return null; } }
    return null;
}

// ---------- lista ----------
export async function viewListeningList(main) {
    setAiContext('Hallás utáni értés');
    const user = store.currentUser();
    const progress = await store.progressList();
    const score = new Map(progress.map(p => [p.module_id, p.score]));
    let lv = sessionStorage.getItem(LvKey) || (LEVELS.includes(user.level) ? user.level : 'A1');
    let bank = [];
    try { bank = (await store.contentList('exam_part')).filter(c => /listening/.test(c.topic || '')); } catch (e) { /* nincs bank tabla */ }

    const Draw = () => {
        const hand = LISTENING.filter(l => l.level === lv);
        const doneN = Array.from({ length: LG_PER_LEVEL }, (_, i) => score.has(GenId(lv, i + 1))).filter(Boolean).length;
        const next = NextN(lv, new Set(score.keys()));
        const nextL = makeListening(lv, next);
        const mine = bank.filter(c => c.level === lv);
        main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-headphones"></i>Hallás utáni értés</div>
        <p class="text-muted">Párbeszédek és vizsgaszerű feladatsorok <b>brit</b> vagy <b>amerikai</b> hangon, lassítható sebességgel. Ha vizsgára készülsz, a hallásvizsga a te vizsgád felépítését követi. Alatta gyakorolhatsz a saját tempódban.</p>
        <div class="btn-group mb-3 flex-wrap" role="group">${LEVELS.map(x => `<button class="btn ${x === lv ? 'btn-ink' : 'btn-outline-secondary'}" data-lv="${x}">${x}</button>`).join('')}</div>
        ${examBox(lv, score, user)}
        <div class="lp-box">
            <h3><i class="fa-solid fa-dumbbell me-2"></i>Gyakorlás a saját tempódban</h3>
            <div class="d-flex flex-wrap align-items-center gap-2">
                <a class="btn btn-lp btn-lg" href="#/listening/${GenId(lv, next)}"><i class="fa-solid fa-play me-2"></i>${doneN ? 'Folytatás' : 'Kezdés'}: ${next}. feladatsor</a>
                <button class="btn btn-ink" id="lp_lg_rand"><i class="fa-solid fa-shuffle me-1"></i>Véletlen új feladat</button>
                <span class="ms-auto small text-muted">${levelBadge(lv)} ${doneN}/${LG_PER_LEVEL} kész</span>
            </div>
            <div class="small text-muted mt-2 lp-en">${esc(nextL.topic)} · ${nextL.questions.length} kérdés${nextL.partTitles.length > 1 ? ` · ${nextL.partTitles.length} rész` : ''}</div>
            <div class="lp-lg-grid mt-3">${Array.from({ length: LG_PER_LEVEL }, (_, i) => { const id = GenId(lv, i + 1); const s = score.get(id); return `<a href="#/listening/${id}" class="${s != null ? (s >= 60 ? 'ok' : 'bad') : ''} ${i + 1 === next ? 'next' : ''}" title="${i + 1}. feladatsor${s != null ? ' · ' + s + '%' : ''}">${i + 1}</a>`; }).join('')}</div>
        </div>
        <div class="lp-box" id="lp_lg_ai">
            <h3 class="mb-1"><i class="fa-solid fa-wand-magic-sparkles me-2"></i>Új hallásfeladat AI-val</h3>
            <p class="small text-muted mb-2">Az AI egy új, eredeti párbeszédet ír a választott vizsga stílusában, kérdésekkel. A közös bankba is bekerül, hogy mások is gyakorolhassanak vele${user.role === 'admin' ? '' : ' (az admin jóváhagyása után)'}.</p>
            <div class="d-flex flex-wrap gap-2 align-items-center">
                <select class="form-select form-select-sm" id="lp_lg_exam" style="width:auto">${EXAM_FAMILIES.map(e => `<option>${esc(e)}</option>`).join('')}</select>
                <button class="btn btn-lp btn-sm" id="lp_lg_gen"><i class="fa-solid fa-plus me-1"></i>Új ${lv} hallásfeladat</button>
                <span id="lp_lg_msg" class="small"></span>
            </div>
            ${mine.length ? `<div class="lp-tiles mt-3">${mine.map(c => { const s = score.get('lx-' + c.id); return `<a class="lp-tile ${s != null ? 'done' : ''}" href="#/listening/lx-${esc(c.id)}">
                ${s != null ? `<span class="lp-tile-flag done"><i class="fa-solid fa-check"></i> ${s}%</span>` : c.status === 'pending' ? '<span class="lp-tile-flag">jóváhagyásra vár</span>' : ''}
                <div class="lp-tile-icon"><i class="fa-solid fa-robot"></i></div><div class="lp-tile-title">${esc(c.title || 'AI hallásfeladat')}</div>
                <div class="lp-tile-sub">${levelBadge(c.level)} ${esc(String(c.topic || '').split(' · ')[0])}</div></a>`; }).join('')}</div>` : ''}
        </div>
        ${hand.length ? `<div class="lp-section-title mt-3">${levelBadge(lv)} Kézzel írt párbeszédek · ${LEVEL_NAMES[lv]}</div>
            <div class="lp-tiles">${hand.map(l => { const s = score.get(l.id); return `<a class="lp-tile ${s != null ? 'done' : ''}" href="#/listening/${l.id}">
                ${s != null ? `<span class="lp-tile-flag done"><i class="fa-solid fa-check"></i> ${s}%</span>` : ''}
                <div class="lp-tile-icon"><i class="fa-solid fa-headphones"></i></div><div class="lp-tile-title">${esc(l.title)}</div>
                <div class="lp-tile-sub">${levelBadge(l.level)} ${esc(l.topic)} · ${Object.keys(l.speakers).length} beszélő · ${l.questions.length} kérdés</div></a>`; }).join('')}</div>` : ''}
        </div>`;
        main.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { lv = b.dataset.lv; sessionStorage.setItem(LvKey, lv); Draw(); }));
        document.getElementById('lp_lg_rand').addEventListener('click', () => { location.hash = '#/listening/' + randomListening(lv).id; });
        document.getElementById('lp_lg_gen').addEventListener('click', async e => {
            const btn = e.currentTarget, msg = document.getElementById('lp_lg_msg'), exam = document.getElementById('lp_lg_exam').value;
            if (store.isDemo()) { msg.innerHTML = '<span class="text-muted">Bemutató módban nincs AI. Addig ott a véletlen új feladat. 🙂</span>'; return; }
            btn.disabled = true; msg.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Az AI megírja a feladatot (fél perc is lehet)…';
            try {
                const r = await store.aiCall('mock_part', { exam, level: lv, skill: 'listening' });
                if (!r || !(r.script || []).length) throw new Error('Az AI most nem adott használható hanganyagot. Próbáld újra.');
                const item = { kind: 'exam_part', level: lv, topic: `${exam} · listening`, title: r.title || `${exam} hallás`, data: { exam, skill: 'listening', r } };
                let row = null;
                try { row = await store.contentAdd(item); } catch (e2) { /* a bank tabla meg nincs letrehozva */ }
                if (row) { location.hash = '#/listening/lx-' + row.id; return; }
                viewListening(main, 'lx-new', listeningFromAi({ id: 'new', level: lv, ...item }));
            } catch (ex) { msg.innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; btn.disabled = false; }
        });
    };
    Draw();
}

// ---------- lejatszo ----------
export async function viewListening(main, id, given) {
    if (/^xl-/.test(id)) { await (await import('./listenexam.js')).viewListenExam(main, id); return; }
    const at = location.hash;
    const l = given || await Resolve(id);
    if (!l || !l.lines.length) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen hanganyag. <a href="#/listening">Vissza</a></div></div>'; return; }
    setAiContext(`Hallás: ${l.title}`, l.lines.map(([w, t]) => w === PART ? `\n${t}` : `${speakerName(w)}: ${t}`).join('\n'));
    await voicesReady();
    if (location.hash !== at) return; // kozben maskova navigalt
    let { accent, rate } = Pref();
    const Cast = () => castVoices({ ...l.speakers, [PART]: 'm' }, accent);
    let cast = Cast();
    let stop = null, checked = false, cur = -1, plays = 0;
    // hol tart: a valaszai, es melyik sornal allt meg a felvetel (az AI-tol most kert feladat meg nincs mentve, azt nem lehet folytatni)
    const placeId = 'hear:' + id, old = id === 'lx-new' ? null : savedPlace(placeId);
    const picks = { ...old?.picks };
    let line = old?.line || 0;
    plays = old?.plays || 0;
    const Keep = () => { if (!checked && id !== 'lx-new') keepPlace(placeId, { picks, line, plays }); };
    const qs = l.questions;
    // reszek: a '_part' sorok kozti szakaszok (lejatszas reszenkent is)
    const parts = [];
    l.lines.forEach(([w, t], i) => { if (w === PART) parts.push({ title: t, from: i, to: l.lines.length }); });
    parts.forEach((p, i) => { if (parts[i + 1]) p.to = parts[i + 1].from; });
    const nm = /^lg-([a-c][12])-(\d+)$/.exec(id || '');
    const random = /^lg-.*-\w+$/.test(id || '') && !nm;

    main.innerHTML = `<div class="lp-page" style="max-width:860px">
        <a href="#/listening" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Hallás utáni értés</a>
        <h2 class="mt-2 mb-1" style="font-weight:700">${esc(l.title)}</h2><div class="mb-3 text-muted">${levelBadge(l.level)} ${esc(l.topic)}${random ? ' · véletlen feladat' : ''} · ${qs.length} kérdés</div>
        ${l.instructions ? `<div class="lp-box small">${esc(l.instructions)}</div>` : ''}
        <div class="lp-box lp-player">
            <div class="d-flex flex-wrap align-items-center gap-3">
                <button class="btn btn-lp btn-lg" id="lp_lp_play"><i class="fa-solid fa-play me-2"></i>Lejátszás</button><button class="btn btn-outline-secondary" id="lp_lp_first" hidden>Az elejéről</button>
                <div class="btn-group btn-group-sm" role="group">${Object.entries(ACCENTS).map(([k, n]) => `<button class="btn ${k === accent ? 'btn-ink' : 'btn-outline-secondary'}" data-acc="${k}">${k === 'GB' ? '🇬🇧' : '🇺🇸'} ${n}</button>`).join('')}</div>
                <label class="d-flex align-items-center gap-2 small">Sebesség <input type="range" min="0.6" max="1.2" step="0.05" value="${rate}" id="lp_lp_rate" style="width:120px"> <b id="lp_lp_ratev">${rate.toFixed(2)}×</b></label>
            </div>
            ${parts.length > 1 ? `<div class="d-flex flex-wrap gap-2 mt-2 small align-items-center"><span class="text-muted">Csak egy rész:</span>${parts.map((p, i) => `<button class="btn btn-sm btn-outline-secondary" data-part="${i}"><i class="fa-solid fa-play me-1"></i>${i + 1}. rész</button>`).join('')}</div>` : ''}
            <div class="lp-lines mt-3" id="lp_lp_lines"></div>
            <div class="small text-muted mt-2" id="lp_lp_info">Olvasd el lent a kérdéseket, aztán indítsd el a felvételt, és közben válaszolj. Annyiszor játszhatod le, ahányszor akarod (vizsgán csak kétszer hallod).</div>
        </div>
        <div class="lp-box" id="lp_lp_q"></div>
        <div id="lp_lp_after"></div>
    </div>`;

    // ellenorzes elott csak azt mutatjuk, hol tart a felvetel, igy a kerdesek kozvetlenul a lejatszo alatt vannak; utana olvashato a szoveg
    function Lines() {
        document.getElementById('lp_lp_lines').innerHTML = !checked ? NowPlaying() : l.lines.map(([w, t], i) => w === PART
            ? `<div class="lp-line lp-line-part ${i === cur ? 'on' : ''}" data-line="${i}"><b class="lp-en">${esc(t)}</b></div>`
            : `<div class="lp-line ${i === cur ? 'on' : ''}" data-line="${i}">
            <span class="lp-line-who">${esc(speakerName(w))}</span><span class="lp-line-text lp-en">${esc(t)}</span>
            <button class="btn btn-sm btn-light" data-say="${i}" title="Ezt a mondatot"><i class="fa-solid fa-volume-high"></i></button></div>`).join('');
        document.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => { const [w, t] = l.lines[b.dataset.say]; stopVoice(); say(t, { ...cast[w], rate, accent }); }));
    }
    function NowPlaying() {
        if (cur < 0) return '';
        const part = parts.findLast(p => p.from <= cur), who = l.lines[cur][0];
        return `<div><div class="progress" style="height:6px"><div class="progress-bar" style="width:${Math.round((cur + 1) / l.lines.length * 100)}%"></div></div>
            <div class="small mt-1">${part ? `<b class="lp-en">${esc(part.title)}</b>` : ''}${part && who !== PART ? ' · ' : ''}${who === PART ? '' : `most beszél: <b>${esc(speakerName(who))}</b>`}</div></div>`;
    }
    function Mark(i) {
        cur = i;
        if (!checked) { Lines(); return; }
        document.querySelectorAll('.lp-line').forEach(x => x.classList.toggle('on', Number(x.dataset.line) === i));
        const el = document.querySelector(`.lp-line[data-line="${i}"]`);
        if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function PlayBtn(on) {
        document.getElementById('lp_lp_play').innerHTML = on ? '<i class="fa-solid fa-stop me-2"></i>Megállít' : `<i class="fa-solid fa-play me-2"></i>${line ? 'Folytatás' : plays ? 'Újra' : 'Lejátszás'}`;
        document.getElementById('lp_lp_first').hidden = on || !line;
    }
    function Halt() { if (stop) { stop(); stop = null; } PlayBtn(false); Mark(-1); }
    function PlayRange(from, to) {
        plays++;
        const seg = l.lines.slice(from, to);
        stop = playLines(seg, cast, { rate, accent, onLine: i => { line = from + i; Keep(); Mark(line); }, onEnd: () => { stop = null; line = 0; Keep(); PlayBtn(false); Mark(-1); } });
        PlayBtn(true);
    }
    document.getElementById('lp_lp_play').addEventListener('click', () => { if (stop) { Halt(); return; } PlayRange(line, l.lines.length); });
    document.getElementById('lp_lp_first').addEventListener('click', () => PlayRange(0, l.lines.length));
    main.querySelectorAll('[data-part]').forEach(b => b.addEventListener('click', () => { Halt(); const p = parts[Number(b.dataset.part)]; PlayRange(p.from, p.to); }));
    main.querySelectorAll('[data-acc]').forEach(b => b.addEventListener('click', () => {
        accent = b.dataset.acc; localStorage.setItem('lp_accent', accent); cast = Cast();
        main.querySelectorAll('[data-acc]').forEach(x => x.className = `btn ${x === b ? 'btn-ink' : 'btn-outline-secondary'}`);
        Halt();
    }));
    const rr = document.getElementById('lp_lp_rate');
    rr.addEventListener('input', () => { rate = Number(rr.value); localStorage.setItem('lp_rate', rate); document.getElementById('lp_lp_ratev').textContent = rate.toFixed(2) + '×'; });

    function Q(q, i) {
        const t = QType(q), v = picks[i], ok = checked && IsRight(q, v);
        const head = `<div class="fw-bold lp-en mb-1">${i + 1}. ${t === 'tf' ? '<span class="badge text-bg-light me-1">True / False</span>' : ''}${esc(t === 'gap' ? q.q.replace(/_{2,}/, '…') : q.q)}</div>`;
        let body;
        if (t === 'gap') {
            body = `<input class="form-control lp-gap-in" data-gap="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Írd be, amit hallasz" value="${esc(v || '')}" ${checked ? 'disabled' : ''}>
                ${checked && !ok ? `<div class="small mt-1">Helyes: <b class="lp-en">${esc(q.a[0])}</b></div>` : ''}`;
        } else {
            const opts = t === 'tf' ? [['true', 'True (igaz)'], ['false', 'False (hamis)']] : q.o.map((o, j) => [String(j), o]);
            const right = t === 'tf' ? String(q.a) : String(q.a);
            body = opts.map(([val, txt]) => `<label class="lp-opt ${checked && val === right ? 'right' : ''}"><input type="radio" name="lq${i}" value="${val}" ${v != null && String(v) === val ? 'checked' : ''} ${checked ? 'disabled' : ''}><span class="lp-en">${esc(txt)}</span></label>`).join('');
        }
        const why = checked && q.why ? `<div class="hint mt-1">${esc(q.why)}</div>` : '';
        return `<div class="lp-ex ${checked ? (ok ? 'ok' : 'bad') : ''}" ${checked ? '' : 'data-noword'}>${head}${body}${why}</div>`;
    }
    function Questions() {
        const box = document.getElementById('lp_lp_q');
        let html = '<h3>Kérdések</h3>', part = null;
        qs.forEach((q, i) => {
            if (q.part && q.part !== part) { part = q.part; html += `<div class="lp-q-part">${esc(parts[part - 1] ? parts[part - 1].title : `Part ${part}`)}</div>`; }
            html += Q(q, i);
        });
        box.innerHTML = html + (checked ? '' : '<button class="btn btn-lp" id="lp_lp_check">Ellenőrzés</button>');
        box.querySelectorAll('input[type=radio]').forEach(r => r.addEventListener('change', () => {
            const i = Number(r.name.slice(2)), t = QType(qs[i]);
            picks[i] = t === 'tf' ? r.value === 'true' : Number(r.value);
            Keep();
        }));
        box.querySelectorAll('[data-gap]').forEach(inp => inp.addEventListener('input', () => { picks[Number(inp.dataset.gap)] = inp.value; Keep(); }));
        const c = document.getElementById('lp_lp_check');
        if (c) c.addEventListener('click', Check);
    }
    async function Check() {
        if (!plays) { toast('Előbb hallgasd meg! 🎧'); return; }
        const answered = qs.filter((q, i) => picks[i] != null && picks[i] !== '').length;
        if (answered < qs.length && !confirm('Nem válaszoltál minden kérdésre. Így ellenőrizzem?')) return;
        checked = true; line = 0; Halt();
        dropPlace(placeId);
        const ok = qs.filter((q, i) => IsRight(q, picks[i])).length;
        const pct = Math.round(ok / qs.length * 100);
        try { if (Fixed(id || l.id) && !/^lx-new/.test(id || '')) await store.progressSet(id || l.id, pct); else logActivity('listening', 8); } catch (e) { /* */ }
        Questions(); Lines();
        document.getElementById('lp_lp_info').textContent = 'Most már olvashatod is: kattints bármelyik szóra, vagy a hangszóróra egy mondat visszajátszásához.';
        After(ok, pct);
    }
    function After(ok, pct) {
        const vocab = String(l.vocab || '').split('\n').map(x => x.split('|')).filter(x => x[1]);
        const nextHref = nm ? (Number(nm[2]) < LG_PER_LEVEL ? `#/listening/${GenId(nm[1].toUpperCase(), Number(nm[2]) + 1)}` : null) : null;
        document.getElementById('lp_lp_after').innerHTML = `<div class="lp-box lp-result">
            <h3>${ok}/${qs.length} jó válasz · ${pct}%</h3>
            <p class="mb-2">${pct === 100 ? 'Hibátlan! 🎉 Próbáld meg a másik akcentussal vagy gyorsabban.' : pct >= 60 ? 'Szép! Hallgasd meg újra a szöveget olvasva, és figyeld, hol csúszott el.' : 'Semmi baj: hallgasd meg lassabban, közben olvasd a szöveget, aztán próbáld újra.'}</p>
            <div class="d-flex flex-wrap gap-2">
                ${nextHref ? `<a class="btn btn-lp btn-sm" href="${nextHref}"><i class="fa-solid fa-forward me-1"></i>Következő feladatsor</a>` : ''}
                ${random || l.generated ? `<button class="btn btn-lp btn-sm" id="lp_lp_rand"><i class="fa-solid fa-shuffle me-1"></i>Véletlen új feladat</button>` : ''}
                <button class="btn btn-ink btn-sm" id="lp_lp_dict"><i class="fa-solid fa-keyboard me-1"></i>Diktálás mondatonként</button>
                <button class="btn btn-outline-secondary btn-sm" id="lp_lp_again"><i class="fa-solid fa-rotate me-1"></i>Újra, szöveg nélkül</button>
                <a class="btn btn-outline-secondary btn-sm" href="#/listening">Másik feladat</a></div>
            ${vocab.length ? `<h3 class="mt-3" style="font-size:16px">Hasznos kifejezések</h3><div class="lp-vocab">${vocab.map(([en, hu]) => `<div><span class="lp-en">${esc(en.trim())}</span> <span class="text-muted">– ${esc(hu.trim())}</span></div>`).join('')}</div>` : ''}
        </div><div id="lp_lp_dbox"></div>`;
        document.getElementById('lp_lp_again').addEventListener('click', () => viewListening(main, id, l));
        document.getElementById('lp_lp_dict').addEventListener('click', () => sentenceDictation(
            document.getElementById('lp_lp_dbox'), l.lines.filter(([w]) => w !== PART), () => ({ cast, accent, rate })));
        const rb = document.getElementById('lp_lp_rand');
        if (rb) rb.addEventListener('click', () => { location.hash = '#/listening/' + randomListening(l.level).id; });
    }
    Lines(); Questions(); PlayBtn(false);
    const answered = Object.values(picks).filter(v => v !== '').length;
    if (line || answered) askResume(main.querySelector('.lp-player'), {
        where: [line && `a felvétel ${Math.round(line / l.lines.length * 100)}%-ánál`, answered && `${answered} válaszod már megvan`].filter(Boolean).join(', '),
        go: () => { if (line) PlayRange(line, l.lines.length); }, again: () => { dropPlace(placeId); viewListening(main, id, l); } });
    // ha elnavigal, alljon le a hang
    const off = () => { stopVoice(); window.removeEventListener('hashchange', off); };
    window.addEventListener('hashchange', off);
}
