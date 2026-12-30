// Hangos magyarazo lejatszo: a magyar reszt magyar hang, a {kapcsos} angol peldakat angol hang olvassa fel.
// Lejatszas / szunet, vissza es elore mondatonkent, sebesseg, kattinthato atirat. A bongeszo sajat hangjait hasznalja,
// es a legtermeszetesebbet valasztja (Edge: "Natural" / "Online" hangok, Android: Google hangok).
import { esc } from './ui.js';
import { createTeacher } from './teacher.js';
import * as store from './store.js';
import { askResume, dropPlace, keepPlace, savedPlace } from './resume.js';
import { Parse, Plain, segKey, spoken } from './talkparse.js';
import { voicesReady } from './voice.js';
import { endWait, stepButtons, stopsBySentence, teachRate, waitForStudent } from './teachpace.js';
export { segKey };

const NICE = /natural|neural|online|premium|enhanced|google/i;
function pickVoice(langRe, prefer) {
    if (!('speechSynthesis' in window)) return null;
    const vs = speechSynthesis.getVoices().filter(v => langRe.test(v.lang));
    if (!vs.length) return null;
    const score = v => (NICE.test(v.name) ? 10 : 0) + (prefer && prefer.test(v.name) ? 3 : 0) + (v.localService ? 0 : 1);
    return [...vs].sort((a, b) => score(b) - score(a))[0];
}

const Html = s => esc(s).replace(/\{([^}]*)\}/g, '<b class="lp-talk-en">$1</b>').replace(/\[\[\d+\]\]/g, '<span class="lp-talk-think">gondolkodj…</span>').replace(/\[\[[^\]]*\]\]/g, '');

// kozos hangmotor: egy mondatot mond ki (felvett vagy gepi hang), kozben mozgatja a tanar szajat es ir a tablara.
// tch: a rajzolt tanar vagy null; rate(): sebesseg; token(): ha megvaltozik, a futo mondat abbamarad; note: a gondolkodasi szunet helye
function Engine({ tch, rate, token, note, warn }) {
    const can = 'speechSynthesis' in window;
    let hu = null, en = null;
    // sajat hangfelvetelek: ahol van, az szol a gepi hang helyett
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.preload = 'auto';
    audio.addEventListener('timeupdate', () => document.dispatchEvent(new CustomEvent('lp:alive')));
    let actx = null, analyser = null, ampTimer = 0;
    const AmpStart = () => {
        try {
            if (!actx) {
                actx = new (window.AudioContext || window.webkitAudioContext)();
                const src = actx.createMediaElementSource(audio);
                analyser = actx.createAnalyser(); analyser.fftSize = 512;
                src.connect(analyser); analyser.connect(actx.destination);
            }
            if (actx.state === 'suspended') actx.resume();
        } catch (e) { analyser = null; }
        const buf = new Uint8Array(256);
        const tick = () => {
            if (audio.paused || audio.ended) { tch && tch.quiet(); return; }
            let v = 0.15 + 0.12 * Math.sin(performance.now() / 70);
            if (analyser) { analyser.getByteTimeDomainData(buf); let sum = 0; for (const b of buf) { const d = (b - 128) / 128; sum += d * d; } v = Math.sqrt(sum / buf.length); }
            tch && tch.level(v);
            ampTimer = requestAnimationFrame(tick);
        };
        cancelAnimationFrame(ampTimer); tick();
    };
    // felfuggesztes: a diak kozbekerdezett, utana ugyanott folytatjuk (Hold, Release)
    let held = false, waiting = [], replay = null, cut = null;   // cut: a futo mondat azonnali lezarasa
    const Free = () => (held ? new Promise(r => waiting.push(r)) : Promise.resolve());
    const PlayRec = (url, my) => new Promise(res => {
        if (my !== token()) return res();
        let done = false;
        const end = () => { if (!done) { done = true; replay = null; audio.onended = audio.onerror = null; cancelAnimationFrame(ampTimer); tch && tch.quiet(); res(); } };
        audio.onended = end; audio.onerror = end; cut = end;
        audio.src = url; audio.playbackRate = rate();
        replay = () => audio.play().then(AmpStart).catch(() => { if (!held) end(); });      // a felfuggesztes nem hiba
        replay();
    });
    const Speak = (part, my) => new Promise(res => {
        if (!can) return res();
        const u = new SpeechSynthesisUtterance(part.text);
        const v = part.lang === 'hu' ? hu : en;
        u.lang = v ? v.lang : (part.lang === 'hu' ? 'hu-HU' : 'en-GB');
        if (v) u.voice = v;
        u.rate = part.lang === 'en' ? rate() * 0.92 : rate();
        let done = false;
        const end = () => { if (!done) { done = true; clearTimeout(t); tch && tch.quiet(); res(); } };
        const t = setTimeout(end, 3000 + part.text.length * 110 / rate());
        cut = end;
        u.onstart = () => tch && tch.speak(part.text, u.rate);
        u.onboundary = (e) => tch && tch.word(e.charIndex);
        u.onend = () => { tch && tch.quiet(); end(); }; u.onerror = u.onend;
        if (my !== token()) return res();
        speechSynthesis.speak(u);
    });
    // gondolkodasi szunet: a tanar kerdez, a tanulo fejben valaszol, kozben fogy a visszaszamlalo
    const Think = (ms, my) => new Promise(res => {
        let end = Date.now() + ms / Math.min(rate(), 1);
        tch && tch.think(true);
        const tick = () => {
            if (my !== token()) { note.textContent = ''; tch && tch.think(false); return res(); }
            if (held) end += 200;
            const left = Math.ceil((end - Date.now()) / 1000);
            if (left <= 0) { note.textContent = ''; tch && tch.think(false); return res(); }
            note.innerHTML = `<span class="lp-talk-think">Gondolkodj… ${left}</span>`;
            setTimeout(tick, 200);
        };
        tick();
    });
    const Voices = async () => {
        if (can) await voicesReady();
        hu = hu || pickVoice(/^hu/i, /no[eé]mi|tam[aá]s/i);
        en = en || pickVoice(/en[-_]GB/i, /sonia|ryan|libby/i) || pickVoice(/^en/i);
        if (!hu && warn) warn();
    };
    const Draw = (p) => {
        if (!tch) return;
        if (p.lang === 'board') tch.write(p.text, p.text.length * 85 / rate());
        else if (p.lang === 'point') tch.point(p.n);
        else if (p.lang === 'clr') tch.clear();
        else if (p.lang === 'cup') tch.cup(p.level, p.text, 1800 / rate());
    };
    // egy mondat: rec = a felvetel, ha van
    const Say = async (seg, rec, my) => {
        await Free();
        if (my !== token()) return;
        if (rec) {
            // felvett mondat: elobb a tabla, aztan a felvetel, a vegen a gondolkodasi szunet
            seg.parts.forEach(Draw);
            await PlayRec(rec.url, my);
            for (const p of seg.parts) if (p.lang === 'pause' && my === token()) await Think(p.ms, my);
            return;
        }
        for (const p of seg.parts) {
            await Free();
            if (my !== token()) return;
            if (p.lang === 'pause') { await Think(p.ms, my); continue; }
            if (p.lang !== 'hu' && p.lang !== 'en') {
                Draw(p);
                const nx = seg.parts[seg.parts.indexOf(p) + 1];
                if (p.lang === 'point' && nx && nx.lang === 'point') await new Promise(r => setTimeout(r, 1300 / rate()));
                continue;
            }
            await Speak(p, my);
        }
    };
    const Wake = () => { held = false; if (can) speechSynthesis.resume(); waiting.splice(0).forEach(r => r()); };
    const Halt = () => { replay = null; if (can) speechSynthesis.cancel(); if (!audio.paused) audio.pause(); if (held) Wake(); };
    // a mondat felbehagyasa ugy, hogy a lejatszo utana tovabbmegy (nyelvvaltas)
    const Cut = () => { replay = null; if (can) speechSynthesis.cancel(); if (!audio.paused) audio.pause(); cut?.(); cut = null; };
    const Hold = () => { held = true; audio.pause(); if (can) speechSynthesis.pause(); };
    const Release = () => { if (!held) return; Wake(); if (replay) replay(); };
    return { can, audio, Voices, Say, Draw, Halt, Cut, Hold, Release, held: () => held };
}
// a tabla tartalma a k. mondat elott
function BoardOf(segs, k) {
    const list = [];
    segs.slice(0, k).forEach(sg => sg.parts.forEach(p => { if (p.lang === 'board') list.push({ text: p.text }); if (p.lang === 'clr') list.push({ clr: true }); if (p.lang === 'cup') list.push({ cup: p.level, text: p.text }); }));
    return list;
}

// gepi hang (tools/lecke-hang.py gyartja, audio/lecke/<lepes>/<kulcs>.mp3); a sajat felvetel mindig elobbre valo
const aiCache = {};
function AiRecs(stepId) {
    if (!stepId) return Promise.resolve(new Map());
    return aiCache[stepId] || (aiCache[stepId] = import('./data/talk_ai.js')
        .then(m => new Map((m.TALK_AI[stepId] || '').split(',').filter(Boolean).map(k => [k, { url: `audio/lecke/${stepId}/${k}.mp3`, ai: true }])))
        .catch(() => new Map()));
}

// egy kiírt mondat gépi hangja (pl. a hangszóró gomb a példamondat mellett); null, ha nincs
export function aiSentence(stepId, text) {
    return AiRecs(stepId).then(m => m.get(segKey({ text }))?.url || null);
}

// van-e már gépi hang ehhez a magyarázathoz
export const hasVoice = (stepId) => AiRecs(stepId).then(m => m.size > 0);

let active = null; // egyszerre csak egy lejatszo szol
export function stopTalk() { if (active) active.stop(); }
window.addEventListener('hashchange', () => stopTalk());
document.addEventListener('lp:locked', () => stopTalk());
document.addEventListener('lp:pace', () => active?.tempo?.());     // a diak menet kozben tempot valtott (js/teachpace.js)

// box: ide rajzolja a lejatszot; lines: a magyarazat sorai
// stage: ide kerul a rajzolt tanar a tablaval; board: a tabla cime
export function mountTalk(box, lines, { title = 'Hallgasd meg: mit jelent, és miért fontos', stage = null, board = '', stepId = '' } = {}) {
    if (!box || !lines || !lines.length) return;
    const segs = Parse(lines), placeId = 'talk:' + (stepId || title);
    const words = Plain(lines.join(' ')).split(/\s+/).length;
    let rate = Number(localStorage.getItem('lp_talk_rate')) || 1;
    let i = 0, playing = false, token = 0;
    const can = 'speechSynthesis' in window;
    const isAdmin = store.currentUser()?.role === 'admin' && !!stepId;
    const mins = Math.max(1, Math.round(words / 130 / rate));

    box.innerHTML = `<div class="lp-talk">
        <div class="d-flex align-items-center gap-2 flex-wrap">
            <button class="btn btn-lp lp-talk-play" title="Lejátszás / szünet (szóköz)"><i class="fa-solid fa-play"></i></button>
            <div class="flex-grow-1" style="min-width:150px"><div class="fw-bold" style="line-height:1.2"><i class="fa-solid fa-headphones me-1 text-danger"></i>${esc(title)}</div>
                <div class="small text-muted"><span class="lp-talk-pos">kb. ${mins} perc · magyarul, angol példákkal</span></div></div>
            <div class="btn-group btn-group-sm">
                <button class="btn btn-outline-secondary lp-talk-back" title="Vissza egy mondatot"><i class="fa-solid fa-backward-step"></i></button>
                <button class="btn btn-outline-secondary lp-talk-rew" title="Előről"><i class="fa-solid fa-rotate-left"></i></button>
                <button class="btn btn-outline-secondary lp-talk-fwd" title="Előre egy mondatot"><i class="fa-solid fa-forward-step"></i></button>
            </div>
            <select class="form-select form-select-sm lp-talk-rate" style="width:auto" title="Sebesség">
                ${[0.8, 0.9, 1, 1.1, 1.25].map(r => `<option value="${r}" ${r === rate ? 'selected' : ''}>${String(r).replace('.', ',')}×</option>`).join('')}
            </select>
        </div>
        <div class="progress mt-2" style="height:6px;cursor:pointer" title="Ugrás"><div class="progress-bar bg-danger lp-talk-bar" style="width:0%"></div></div>
        <details class="mt-2"><summary class="small text-muted">Szöveg mutatása</summary>
            <div class="lp-talk-text small mt-2">${segs.map((s, k) => `<span class="lp-talk-s" data-k="${k}">${Html(s.text)}</span>${segs[k + 1] && segs[k + 1].line !== s.line ? '<br><br>' : ' '}`).join('')}</div></details>
        <div class="small mt-1 lp-talk-note"></div><div class="small text-muted mt-1 lp-talk-warn"></div>
        <div class="small text-muted mt-1 lp-talk-recinfo"></div>
        ${isAdmin ? '<button class="btn btn-sm btn-outline-danger mt-2 lp-talk-recbtn"><i class="fa-solid fa-microphone me-1"></i>Saját hang felvétele</button><div class="lp-talk-rec mt-2" style="display:none"></div>' : ''}
    </div>`;
    const $ = s => box.querySelector(s);
    const tch = stage ? createTeacher(stage, { title: board }) : null;
    let recs = new Map(), rec = null, ai = new Map();
    const Voice = (sg) => recs.get(segKey(sg)) || ai.get(segKey(sg));
    const eng = Engine({ tch, rate: () => rate, token: () => token, note: $('.lp-talk-note'), warn: () => { if (segs.every(Voice)) return; $('.lp-talk-warn').textContent = 'A készülékeden nincs magyar felolvasó hang, ezért furcsán szólhat. Edge böngészőben vagy Androidon a legszebb.'; } });
    const audio = eng.audio;
    const LoadRecs = () => stepId ? store.voiceList(stepId).then(m => { recs = m; RecInfo(); }).catch(() => {}) : Promise.resolve();
    AiRecs(stepId).then(m => {
        ai = m;
        if (!ai.size) return;
        $('.lp-talk-warn').textContent = 'A magyarázat hangja mesterséges intelligenciával készült.';
    });
    const BoardUpTo = (k) => BoardOf(segs, k);
    const playBtn = $('.lp-talk-play'), bar = $('.lp-talk-bar'), pos = $('.lp-talk-pos');
    if (!can) { box.querySelector('.lp-talk-warn').textContent = 'Ez a böngésző nem tud felolvasni. A szöveget alább elolvashatod.'; }

    const Show = () => {
        playBtn.innerHTML = `<i class="fa-solid fa-${playing ? 'pause' : 'play'}"></i>`;
        bar.style.width = Math.round(100 * i / segs.length) + '%';
        if (playing || i > 0) pos.textContent = `${Math.min(i + 1, segs.length)}. mondat / ${segs.length}`;
        box.querySelectorAll('.lp-talk-s').forEach(el => el.classList.toggle('cur', Number(el.dataset.k) === i && (playing || i > 0)));
    };
    const Run = async () => {
        const my = ++token;
        if (!can && !recs.size && !ai.size) return;
        await eng.Voices();
        while (playing && my === token && i < segs.length) {
            Show(); keepPlace(placeId, i);
            const el = box.querySelector(`.lp-talk-s[data-k="${i}"]`);
            if (el && box.querySelector('details').open) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            await eng.Say(segs[i], Voice(segs[i]), my);
            if (my !== token) return;
            await new Promise(r => setTimeout(r, segs[i + 1] && segs[i + 1].line !== segs[i].line ? 550 : 200));
            if (my !== token) return;
            i++;
        }
        if (i >= segs.length) { dropPlace(placeId); playing = false; i = 0; Show(); tch && tch.quiet(); pos.textContent = 'Vége. Újra meghallgathatod.'; bar.style.width = '100%'; if (active === ctl) active = null; }
    };
    const Halt = () => { token++; eng.Halt(); };
    const Play = () => {
        if (active && active !== ctl) active.stop();
        active = ctl; playing = true; Halt(); Show();
        if (tch) { tch.restore(BoardUpTo(i)); tch.freeze(false); tch.enter(); }
        Run();
    };
    const Pause = () => { playing = false; Halt(); Show(); tch && tch.freeze(true); };
    const Jump = (k) => { i = Math.max(0, Math.min(segs.length - 1, k)); if (playing) Play(); else { Show(); tch && tch.restore(BoardUpTo(i)); } };
    const ctl = { stop: () => { if (playing) Pause(); } };

    playBtn.addEventListener('click', () => playing ? Pause() : Play());
    $('.lp-talk-back').addEventListener('click', () => Jump(i - 1));
    $('.lp-talk-fwd').addEventListener('click', () => Jump(i + 1));
    $('.lp-talk-rew').addEventListener('click', () => Jump(0));
    $('.lp-talk-rate').addEventListener('change', e => { rate = Number(e.target.value); localStorage.setItem('lp_talk_rate', rate); if (playing) Play(); });
    $('.progress').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); Jump(Math.floor(segs.length * (e.clientX - r.left) / r.width)); });
    box.querySelectorAll('.lp-talk-s').forEach(el => el.addEventListener('click', () => { i = Number(el.dataset.k); Play(); }));

    function RecInfo() {
        const n = segs.filter(sg => recs.has(segKey(sg))).length;
        $('.lp-talk-recinfo').innerHTML = n ? `<i class="fa-solid fa-user me-1"></i>Emberi hang: ${n}/${segs.length} mondat felvéve${n < segs.length ? ', a többit a gép olvassa' : ''}.` : '';
        rec?.draw();
    }
    const at = Math.min(savedPlace(placeId) || 0, segs.length - 1);
    if (at > 0) { Jump(at); askResume(box.firstElementChild, { where: `${at + 1}. mondat, összesen ${segs.length}`, go: Play, again: () => { i = 0; Play(); } }); }
    LoadRecs();
    if (!isAdmin) return;

    // ---------- felvevo (csak admin) ----------
    const panel = $('.lp-talk-rec');
    rec = createRecorder(panel, segs, { stepId, recs: () => recs, reload: LoadRecs, changed: RecInfo, pause: Pause, audio });
    $('.lp-talk-recbtn').addEventListener('click', () => {
        const open = panel.style.display === 'none';
        panel.style.display = open ? '' : 'none';
        if (open) rec.open(); else rec.close();
    });
}

// felvevo: mondatonkent, Szokoz = inditas / kesz. panel: ide rajzol; segs: a mondatok; recs(): a meglevo felvetelek;
// reload(): ujratolti oket; changed(): valtozott a lista; pause(): hallgasson el a lejatszo; next: { label, go } a kovetkezo tema, ha minden mondat kesz; all: az egesz lista mondatai, az osszesitett szamhoz
let mic = null; // a mikrofon nyitva marad, amig a felvevo nyitva van
export function createRecorder(panel, segs, { stepId, recs, reload, changed, pause, audio, next = null, all = null }) {
    let on = false, dead = false;
    let mr = null, chunks = [], recIdx = -1, cursor = 0, busy = false;
    const recRow = (sg, k) => {
        const has = recs().has(segKey(sg));
        return `<div class="lp-rec-row d-flex align-items-start gap-2 py-1 ${k === cursor ? 'cur' : ''}" data-k="${k}">
            <span class="lp-rec-dot ${has ? 'ok' : ''}" title="${has ? 'felvéve' : 'még nincs felvéve'}"></span>
            <span class="flex-grow-1 small">${sg.who ? `<b>${esc(sg.who)}:</b> ` : ''}${Html(sg.text)}</span>
            <span class="btn-group btn-group-sm flex-shrink-0">
              <button class="btn btn-outline-danger" data-a="rec" title="Felvétel (Szóköz)"><i class="fa-solid fa-${recIdx === k ? 'stop' : 'microphone'}"></i></button>
              ${has ? '<button class="btn btn-outline-secondary" data-a="play" title="Meghallgatom"><i class="fa-solid fa-play"></i></button><button class="btn btn-outline-secondary" data-a="del" title="Törlés"><i class="fa-solid fa-trash"></i></button>' : ''}
            </span></div>`;
    };
    function RecList() {
        if (!on) return;
        const n = segs.filter(sg => recs().has(segKey(sg))).length;
        panel.innerHTML = `<div class="lp-tip small mb-2"><b>Így megy:</b> nyomd meg a <b>Szóközt</b>, mondd fel a kiemelt mondatot, aztán újra <b>Szóköz</b>: elmenti, és jön a következő. A <span class="lp-talk-en">kék</span> részt angolul mondd. A gondolkodási szünetet nem kell kivárnod, azt a lejátszó magától beteszi. ${n}/${segs.length} kész${all ? `, ezen a fülön összesen ${all.filter(sg => recs().has(segKey(sg))).length}/${all.length}` : ''}.</div>
            <div class="lp-rec-list">${segs.map(recRow).join('')}</div>
            <div class="small text-muted mt-2 lp-rec-msg" aria-live="polite"></div>${next && n === segs.length ? `<button type="button" class="btn btn-sm btn-ink mt-2" data-a="next">${esc(next.label)}<i class="fa-solid fa-arrow-right ms-2"></i></button>` : ''}`;
        panel.querySelector('[data-a=next]')?.addEventListener('click', () => next.go());
        panel.querySelectorAll('.lp-rec-row').forEach(row => {
            const k = Number(row.dataset.k);
            row.querySelector('[data-a=rec]').addEventListener('click', () => { cursor = k; Toggle(); });
            row.querySelector('[data-a=play]')?.addEventListener('click', () => { pause(); const r = recs().get(segKey(segs[k])); if (r) { audio.src = r.url; audio.playbackRate = 1; audio.play(); } });
            row.querySelector('[data-a=del]')?.addEventListener('click', async () => {
                const r = recs().get(segKey(segs[k])); if (!r) return;
                try { await store.voiceRemove(r.name); recs().delete(segKey(segs[k])); changed(); } catch (e) { Msg('A törlés nem sikerült: ' + (e.message || e)); }
            });
        });
        panel.querySelector('.lp-rec-row.cur')?.scrollIntoView({ block: 'nearest' });
    }
    const Msg = (t) => { const m = panel.querySelector('.lp-rec-msg'); if (m) m.textContent = t; };
    async function Toggle() {
        if (busy) return;
        if (mr && mr.state === 'recording') { mr.stop(); return; }
        pause();
        try {
            mic = mic || await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
        } catch (e) { Msg('Nem kaptam hozzáférést a mikrofonhoz. Engedélyezd a böngészőben, aztán próbáld újra.'); return; }
        if (!on) return;
        const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
        mr = new MediaRecorder(mic, type ? { mimeType: type } : undefined);
        chunks = []; recIdx = cursor;
        mr.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        mr.onstop = async () => {
            const k = recIdx; recIdx = -1;
            if (!on) return; // kozben bezartak vagy tovabbleptek
            const blob = new Blob(chunks, { type: (mr.mimeType || 'audio/webm').split(';')[0] });
            if (blob.size < 2000) { RecList(); Msg('Túl rövid lett, próbáld újra.'); return; }
            busy = true; Msg('Mentés…');
            try {
                await store.voiceSave(stepId, segKey(segs[k]), blob);
                await reload();
                const nx = segs.findIndex((sg, j) => j > k && !recs().has(segKey(sg)));
                cursor = nx >= 0 ? nx : k; RecList(); Msg(nx >= 0 ? 'Elmentve. Jöhet a következő: Szóköz.' : 'Elmentve.');
            } catch (e) { RecList(); Msg('A mentés nem sikerült: ' + (e.message || e)); }
            busy = false;
        };
        mr.start();
        RecList(); Msg('Felvétel… mondd fel a mondatot, aztán Szóköz.');
    }
    const Keys = (e) => {
        if (!document.body.contains(panel)) { Close(); return; }
        if (!on || e.code !== 'Space' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        e.preventDefault(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); Toggle();
    };
    // keep: csak masik temara lepunk, a mikrofon maradhat
    const Close = (keep) => {
        on = false; dead = true;
        if (mr && mr.state === 'recording') mr.stop();
        if (mic && keep !== true) { mic.getTracks().forEach(t => t.stop()); mic = null; }
        if (!audio.paused) audio.pause();
        document.removeEventListener('keydown', Keys); window.removeEventListener('hashchange', Close);
    };
    return {
        draw: RecList, close: Close, dead: () => dead,
        open() {
            if (on) return;
            on = true;
            document.addEventListener('keydown', Keys); window.addEventListener('hashchange', Close);
            const nx = segs.findIndex(sg => !recs().has(segKey(sg)));
            cursor = nx >= 0 ? nx : 0; RecList();
        },
    };
}

// ennyi ido alatt olvashato el a mondat; kozben jelzi, hogy a diak itt van (kileptetes)
async function ReadTime(seg, on, held) {
    const rate = teachRate();
    let end = Date.now() + (900 + Plain(seg.text).length * 62) / rate;
    document.dispatchEvent(new CustomEvent('lp:alive'));
    while (on() && Date.now() < end) { await new Promise(r => setTimeout(r, 100)); if (held()) end += 100; }
}

// Kepernyonkenti lecke hangja: a magyarazat from..to sorait mondja el a tanar. Hang nelkul csak felirja a tablara a lenyeget.
// caption(szoveg): a most mondott mondat (ures, ha vege)
// silent: ahol nincs felvetel vagy AI-hang, ott a bongeszo hangja helyett csendben, olvasasi tempoban megy tovabb
// english: { of(magyar mondat) -> angol parja, '' ha angolul kimarad, undefined ha meg nincs; on(): angolul beszeljen-e, ready(): betoltotte-e a szoveget }; hang: audio/lecke/en-<lepes>. shared: tobb lepes kozos angol hangjanak mappaja. caption(szoveg, magyar): angolnal a magyar mondat is
export function createSpeaker(tch, lines, { stepId = '', caption = () => {}, note = null, silent = false, english = null } = {}) {
    // egy mondat angolul; amihez meg nincs angol hang, az magyarul hangzik el
    const EnglishOf = (s) => { const en = english?.of(spoken(s)); return en && !aiEn.has(segKey({ text: en })) ? undefined : en; };
    const segs = Parse(lines), InEnglish = (s) => (english?.on() ? EnglishOf(s) : undefined);
    let again = false, talking = false, waiting = false, aiEn = new Map();
    let token = 0, recs = new Map(), ai = new Map();
    const rate = teachRate;
    const eng = Engine({ tch, rate, token: () => token, note: note || document.createElement('span') });
    const Load = () => store.voiceList(stepId).then(m => { recs = m; }).catch(() => {});
    const ready = Promise.all([stepId ? Load() : null, AiRecs(stepId).then(m => { ai = m; }), english && Promise.all(['en-' + stepId, english.shared].filter(Boolean).map(AiRecs)).then(all => { aiEn = new Map(all.flatMap(m => [...m])); })]);
    const Stop = () => { token++; talking = false; eng.Halt(); if (waiting) endWait('next'); if (active === ctl) stepButtons(false); tch.quiet(); tch.think(false); caption(''); };
    const ctl = { stop: Stop, tempo: () => { eng.audio.playbackRate = rate(); stepButtons(talking); } };
    // egy mondat a diak nyelven; again: nyelvvaltas miatt ugyanaz a mondat ujra, a tablara ilyenkor mar nem ir
    const SayOne = async (s, my, repeated) => {
        const parts = repeated ? s.parts.filter(p => p.lang === 'hu' || p.lang === 'en') : s.parts, en = InEnglish(s);
        if (en === '') { parts.filter(p => p.lang !== 'hu' && p.lang !== 'en').forEach(eng.Draw); return; }
        const said = en ? { text: en, parts: [...parts.filter(p => p.lang !== 'hu' && p.lang !== 'en'), { lang: 'en', text: en }] } : { ...s, parts };
        caption(en || Plain(s.text), en ? spoken(s) : '');
        const rec = en ? aiEn.get(segKey(said)) : recs.get(segKey(s)) || ai.get(segKey(s));
        if (silent && !rec) await ReadTime(said, () => my === token && !again, eng.held); else await eng.Say(said, rec, my);
    };
    // egy mondat, es ha kozben a diak nyelvet valtott, ugyanaz a masik nyelven is
    const Tell = async (s, my, repeated) => {
        again = false;
        await SayOne(s, my, repeated);
        while (again && my === token) { again = false; await SayOne(s, my, true); }
    };
    // ha a diak mondatonkent keri: megvarja, amig tovabbkuldi, vagy ujra elmondja
    const Wait = async (s, my) => {
        while (my === token && stopsBySentence() && InEnglish(s) !== '' && spoken(s)) {
            waiting = true;
            const what = await waitForStudent();
            waiting = false;
            if (what === 'next') return;
            await Tell(s, my, true);
        }
    };
    return {
        stop: Stop,
        ready,
        // van-e angolul is az egesz sor
        hasEnglish: (line) => !!english && segs.filter(s => s.line === line).every(s => EnglishOf(s) !== undefined),
        // nyelvvaltas kozben: ugyanazt a mondatot mondja el a masik nyelven, es onnan megy tovabb
        switchLanguage() { if (waiting) endWait('again'); else if (talking) { again = true; eng.Cut(); } },
        // egy sor angol mondatai
        english: (line) => segs.filter(s => s.line === line).map(s => english.of(spoken(s))).filter(Boolean),
        // a diak kozbekerdez vagy egy szot nez: a mondat kozepen is megall, es a release-tol ugyanonnan megy tovabb
        hold() { eng.Hold(); tch.freeze(true); },
        release() { tch.freeze(false); eng.Release(); },
        // a tanar kozbeszolo kerdesre valaszol: a szaja a kulon szolo hanggal mozog; null: vege, ujra all
        mouth(v) { if (v === null) { tch.quiet(); tch.freeze(true); } else { tch.freeze(false); tch.level(v); } },
        // felvevo a line. sor mondataihoz (csak admin latja)
        recorder(panel, line, next) {
            const own = segs.filter(s => s.line === line);
            const r = createRecorder(panel, own, { stepId, recs: () => recs, reload: Load, changed: () => r.draw(), pause: Stop, audio: eng.audio, next, all: segs });
            ready.then(() => { if (!r.dead()) r.open(); });
            return r;
        },
        async play(from, to, voice, extra = null) {
            if (active && active !== ctl) active.stop();
            Stop();
            active = ctl;
            const my = token, k0 = segs.findIndex(s => s.line >= from), part = segs.filter(s => s.line >= from && s.line <= to);
            tch.restore(BoardOf(segs, Math.max(0, k0)));
            tch.freeze(false); tch.enter();
            if (extra) { tch.clear(); extra.forEach(t => eng.Draw({ lang: 'board', text: t })); }
            if (!voice) { part.forEach(s => s.parts.forEach(eng.Draw)); return; }
            await Promise.all([silent ? null : eng.Voices(), ready, english?.ready()]);
            for (const s of part) {
                if (my !== token) return;
                talking = true; stepButtons(true);
                await Tell(s, my, false);
                await Wait(s, my);
                if (my !== token) return;
                await new Promise(r => setTimeout(r, rate() < 1 ? 700 : 250));
            }
            if (my === token) { talking = false; stepButtons(false); caption(''); tch.quiet(); }
        },
    };
}
