// Hangos magyarazo lejatszo: a magyar reszt magyar hang, a {kapcsos} angol peldakat angol hang olvassa fel.
// Lejatszas / szunet, vissza es elore mondatonkent, sebesseg, kattinthato atirat. A bongeszo sajat hangjait hasznalja,
// es a legtermeszetesebbet valasztja (Edge: "Natural" / "Online" hangok, Android: Google hangok).
import { esc } from './ui.js';
import { createTeacher } from './teacher.js';

const NICE = /natural|neural|online|premium|enhanced|google/i;
function pickVoice(langRe, prefer) {
    if (!('speechSynthesis' in window)) return null;
    const vs = speechSynthesis.getVoices().filter(v => langRe.test(v.lang));
    if (!vs.length) return null;
    const score = v => (NICE.test(v.name) ? 10 : 0) + (prefer && prefer.test(v.name) ? 3 : 0) + (v.localService ? 0 : 1);
    return [...vs].sort((a, b) => score(b) - score(a))[0];
}
function voicesReady() {
    return new Promise(res => {
        if (!('speechSynthesis' in window)) return res();
        if (speechSynthesis.getVoices().length) return res();
        const h = () => { speechSynthesis.removeEventListener('voiceschanged', h); res(); };
        speechSynthesis.addEventListener('voiceschanged', h);
        setTimeout(res, 1500);
    });
}

// egy sor -> mondatok -> [{lang, text}] darabok
function Parse(lines) {
    const out = [];
    lines.forEach((line, li) => {
        // mondatokra vagas, de a {…} angol reszen belul nem
        const joined = [];
        let buf = '', depth = 0;
        for (let k = 0; k < line.length; k++) {
            const c = line[k], nx = line[k + 1];
            buf += c;
            if (c === '{' || c === '[') depth++;
            if (c === '}' || c === ']') depth--;
            const endHere = (nx === undefined || nx === ' ') && ((depth === 0 && /[.!?]/.test(c)) || (c === '}' && /[.!?]/.test(line[k - 1])));
            if (endHere) { joined.push(buf.trim()); buf = ''; }
        }
        if (buf.trim()) joined.push(buf.trim());
        joined.filter(Boolean).forEach(s => {
            const parts = [];
            s.split(/(\{[^}]*\}|\[\[[^\]]*\]\])/).forEach(p => {
                if (/^\[\[\d+\]\]$/.test(p)) { parts.push({ lang: 'pause', ms: Number(p.slice(2, -2)) * 1000 }); return; }
                // tabla: [[b:szoveg]] felir, [[p:2]] ramutat a 2. sorra, [[clr]] letorli
                let m;
                if ((m = p.match(/^\[\[b:(.*)\]\]$/))) { parts.push({ lang: 'board', text: m[1].trim() }); return; }
                if ((m = p.match(/^\[\[p:(\d+)\]\]$/))) { parts.push({ lang: 'point', n: Number(m[1]) }); return; }
                if (p === '[[clr]]') { parts.push({ lang: 'clr' }); return; }
                // [[c:full:I do]] bogre rajz (full / half / empty) felirattal
                if ((m = p.match(/^\[\[c:(full|half|empty):(.*)\]\]$/))) { parts.push({ lang: 'cup', level: m[1], text: m[2].trim() }); return; }
                if (!/[\p{L}\d]/u.test(p)) return;
                if (p.startsWith('{')) parts.push({ lang: 'en', text: p.slice(1, -1).trim() });
                else parts.push({ lang: 'hu', text: p.trim() });
            });
            // a gondolkodasi szunet a kerdes vegere tartozik, ne a valasz elejere
            const prev = out[out.length - 1];
            while (parts[0] && parts[0].lang === 'pause' && prev && prev.line === li) { prev.parts.push(parts.shift()); const m = s.match(/^\s*\[\[\d+\]\]\s*/); if (m) { prev.text += ' ' + m[0].trim(); s = s.slice(m[0].length); } }
            if (parts.length) out.push({ line: li, text: s, parts });
        });
    });
    return out;
}
const Plain = s => s.replace(/\[\[[^\]]*\]\]/g, '').replace(/[{}]/g, '');
const Html = s => esc(s).replace(/\{([^}]*)\}/g, '<b class="lp-talk-en">$1</b>').replace(/\[\[\d+\]\]/g, '<span class="lp-talk-think">gondolkodj…</span>').replace(/\[\[[^\]]*\]\]/g, '');

let active = null; // egyszerre csak egy lejatszo szol
export function stopTalk() { if (active) active.stop(); }
window.addEventListener('hashchange', () => stopTalk());

// box: ide rajzolja a lejatszot; lines: a magyarazat sorai
// stage: ide kerul a rajzolt tanar a tablaval; board: a tabla cime
export function mountTalk(box, lines, { title = 'Hallgasd meg: mit jelent, és miért fontos', stage = null, board = '' } = {}) {
    if (!box || !lines || !lines.length) return;
    const segs = Parse(lines);
    const words = Plain(lines.join(' ')).split(/\s+/).length;
    let rate = Number(localStorage.getItem('lp_talk_rate')) || 1;
    let i = 0, playing = false, token = 0, hu = null, en = null;
    const can = 'speechSynthesis' in window;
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
    </div>`;
    const $ = s => box.querySelector(s);
    const tch = stage ? createTeacher(stage, { title: board }) : null;
    // a tabla allapota a k. mondat elott: a cim es az addig felirt sorok
    const BoardUpTo = (k) => {
        const list = [];
        segs.slice(0, k).forEach(sg => sg.parts.forEach(p => { if (p.lang === 'board') list.push({ text: p.text }); if (p.lang === 'clr') list.push({ clr: true }); if (p.lang === 'cup') list.push({ cup: p.level, text: p.text }); }));
        return list;
    };
    const playBtn = $('.lp-talk-play'), bar = $('.lp-talk-bar'), pos = $('.lp-talk-pos'), note = $('.lp-talk-note');
    if (!can) { playBtn.disabled = true; box.querySelector('.lp-talk-warn').textContent = 'Ez a böngésző nem tud felolvasni. A szöveget alább elolvashatod.'; }

    const Show = () => {
        playBtn.innerHTML = `<i class="fa-solid fa-${playing ? 'pause' : 'play'}"></i>`;
        bar.style.width = Math.round(100 * i / segs.length) + '%';
        if (playing || i > 0) pos.textContent = `${Math.min(i + 1, segs.length)}. mondat / ${segs.length}`;
        box.querySelectorAll('.lp-talk-s').forEach(el => el.classList.toggle('cur', Number(el.dataset.k) === i && (playing || i > 0)));
    };
    const Speak = (part, my) => new Promise(res => {
        const u = new SpeechSynthesisUtterance(part.text);
        const v = part.lang === 'hu' ? hu : en;
        u.lang = v ? v.lang : (part.lang === 'hu' ? 'hu-HU' : 'en-GB');
        if (v) u.voice = v;
        u.rate = part.lang === 'en' ? rate * 0.92 : rate;
        let done = false;
        const end = () => { if (!done) { done = true; clearTimeout(t); tch && tch.quiet(); res(); } };
        const t = setTimeout(end, 3000 + part.text.length * 110 / rate);
        u.onstart = () => tch && tch.speak(part.text, u.rate);
        u.onboundary = (e) => tch && tch.word(e.charIndex);
        u.onend = () => { tch && tch.quiet(); end(); }; u.onerror = u.onend;
        if (my !== token) return res();
        speechSynthesis.speak(u);
    });
    // gondolkodasi szunet: a tanar kerdez, a tanulo fejben valaszol, kozben fogy a visszaszamlalo
    const Think = (ms, my) => new Promise(res => {
        const end = Date.now() + ms / Math.min(rate, 1);
        tch && tch.think(true);
        const tick = () => {
            if (my !== token) { note.textContent = ''; tch && tch.think(false); return res(); }
            const left = Math.ceil((end - Date.now()) / 1000);
            if (left <= 0) { note.textContent = ''; tch && tch.think(false); return res(); }
            note.innerHTML = `<span class="lp-talk-think">Gondolkodj… ${left}</span>`;
            setTimeout(tick, 200);
        };
        tick();
    });
    const Run = async () => {
        const my = ++token;
        await voicesReady();
        hu = hu || pickVoice(/^hu/i, /no[eé]mi|tam[aá]s/i);
        en = en || pickVoice(/en[-_]GB/i, /sonia|ryan|libby/i) || pickVoice(/^en/i);
        if (!hu) box.querySelector('.lp-talk-warn').textContent = 'A készülékeden nincs magyar felolvasó hang, ezért furcsán szólhat. Edge böngészőben vagy Androidon a legszebb.';
        while (playing && my === token && i < segs.length) {
            Show();
            const el = box.querySelector(`.lp-talk-s[data-k="${i}"]`);
            if (el && box.querySelector('details').open) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            for (const p of segs[i].parts) {
                if (my !== token) return;
                if (p.lang === 'pause') { await Think(p.ms, my); continue; }
                if (p.lang === 'board') { tch && tch.write(p.text, p.text.length * 85 / rate); continue; }
                if (p.lang === 'point') {
                    tch && tch.point(p.n);
                    const nx = segs[i].parts[segs[i].parts.indexOf(p) + 1];
                    if (nx && nx.lang === 'point') await new Promise(r => setTimeout(r, 1300 / rate));
                    continue;
                }
                if (p.lang === 'clr') { tch && tch.clear(); continue; }
                if (p.lang === 'cup') { tch && tch.cup(p.level, p.text, 1800 / rate); continue; }
                await Speak(p, my);
            }
            if (my !== token) return;
            await new Promise(r => setTimeout(r, segs[i + 1] && segs[i + 1].line !== segs[i].line ? 550 : 200));
            if (my !== token) return;
            i++;
        }
        if (i >= segs.length) { playing = false; i = 0; Show(); tch && tch.quiet(); pos.textContent = 'Vége. Újra meghallgathatod.'; bar.style.width = '100%'; if (active === ctl) active = null; }
    };
    const Halt = () => { token++; if (can) speechSynthesis.cancel(); };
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
}
