// Egy reel lejatszoja (js/views/reels.js): a jelenet hattere, a lepesek kirajzolasa es kimondasa, a vegen egy kerdes.
import { esc } from './ui.js';
import { REELS } from './data/reels.js';
import { castVoices, say, stopVoice } from './voice.js';
import { randomItem, shuffle } from './util.js';

const wait = (ms) => new Promise(r => setTimeout(r, ms));
const nameOf = (who) => who.replace(/_/g, ' ');

// ---------- a jelenet hattere ----------
// a jelenet hatterehez kellekek: a helyszin emojija + kulcsszavak alapjan nehany targy
const SCENE_PROPS = [
    [/autó|car|showroom/i, ['🚗', '🚙', '💡', '🏷️']], [/kávé|café|cafe/i, ['☕', '🍰', '🪑', '🥐']], [/iroda|office|tárgyal|értekezlet|interjú/i, ['💼', '🖥️', '🪴', '📊']],
    [/étterem|restaurant/i, ['🍷', '🕯️', '🍽️', '🥂']], [/otthon|home|ház|lakás/i, ['🛋️', '🖼️', '🪴', '📺']], [/bolt|shop|store/i, ['🛒', '🍎', '🥖', '🧾']],
    [/iskola|school/i, ['📚', '✏️', '🎒', '🏫']], [/raktár|warehouse/i, ['📦', '📦', '🚚', '🏗️']], [/vonat|train/i, ['🚆', '🛤️', '🧳', '🕰️']],
    [/taxi/i, ['🚕', '🏙️', '🚦', '🧳']], [/repül|osztály|felszáll|plane|flight/i, ['✈️', '☁️', '🧳', '🛫']], [/telefon|phone/i, ['📱', '☎️', '💬', '📞']],
    [/folyosó|corridor/i, ['🚪', '🖼️', '💡', '🪴']], [/reggel|morning/i, ['🌅', '☀️', '🐦']], [/este|night|késő/i, ['🌙', '✨', '🌃']], [/nap később|szombat|hétfő|péntek/i, ['📅']],
];
const TYPE_PROPS = { mistakes: ['❌', '✅', '🇭🇺', '🇬🇧', '💬', '🤔'], word: ['💡', '📚', '✨', '🔤', '📝', '⭐'], idiom: ['🗣️', '💬', '😄', '✨', '🎯', '🧩'], drama: ['🎬', '✨', '🎭'] };
const EMOJI = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*/gu;
export function propsFor(text, type) {
    const out = [...(String(text || '').match(EMOJI) || [])];
    for (const [re, em] of SCENE_PROPS) if (re.test(text || '')) out.push(...em);
    for (const e of TYPE_PROPS[type] || []) if (out.length < 7) out.push(e);
    return [...new Set(out)].slice(0, 8);
}
const SPOTS = [[6, 10, 84], [72, 6, 70], [38, 16, 56], [84, 36, 60], [14, 40, 50], [58, 30, 46], [28, 58, 40], [80, 60, 44]];
export function sceneHtml(props) {
    return props.map((e, i) => { const [x, y, z] = SPOTS[i % SPOTS.length]; return `<span style="left:${x}%;top:${y}%;font-size:${z}px;animation-delay:-${(i * 1.7).toFixed(1)}s">${e}</span>`; }).join('');
}

// ---------- a lepesek: fuggvenyek, amelyek kirajzolnak es kimondanak valamit; koztuk lehet megallitani ----------
function dramaSteps(r, ui) {
    const steps = [];
    const actors = Object.entries(r.cast).filter(([k]) => k !== 'Narrator');
    const Cast = who => `<div class="lp-reel-cast">${actors.map(([k, c], i) => `<div class="${k === who ? 'on' : ''}" style="animation-delay:-${i * 0.7}s"><span>${c.e}</span><small>${esc(nameOf(k))}</small></div>`).join('')}</div>`;
    for (const sc of r.scenes) {
        steps.push(async () => {
            ui.scene().innerHTML = sceneHtml(propsFor(sc.set, 'drama'));
            ui.stage().innerHTML = `<div class="lp-reel-set">${esc(sc.set)}</div><div class="lp-reel-gap"></div>${Cast('')}`;
            ui.logScene(sc.set);
            await wait(1300);
        });
        for (const [who, text] of sc.lines) steps.push(async () => {
            const narr = who === 'Narrator';
            ui.stage().innerHTML = `<div class="lp-reel-cap">${esc(sc.set)}</div>
                ${narr ? `<div class="lp-reel-sub narr"><span class="lp-en">${esc(text)}</span></div><div class="lp-reel-gap"></div>` : `<div class="lp-reel-gap"></div><div class="lp-reel-bubble" style="--x:${(actors.findIndex(([k]) => k === who) + 0.5) / actors.length * 100}%"><b>${esc(nameOf(who))}</b><span class="lp-en">${esc(text)}</span></div>`}
                ${Cast(narr ? '' : who)}`;
            ui.log(narr ? '' : who, text);
            await ui.speak(text, who); await wait(250);
        });
    }
    steps.push(async () => {
        ui.scene().innerHTML = sceneHtml(['🤯', '✨', '💥', '⭐', '🎬', '✨']);
        ui.stage().innerHTML = `<div class="lp-reel-gap"></div><div class="lp-reel-twist"><div class="lp-reel-twist-h">🤯 A csavar</div><span class="lp-en">${esc(r.twist)}</span></div><div class="lp-reel-gap"></div>`;
        ui.log('', '🤯 ' + r.twist);
        await ui.speak(r.twist, 'Narrator'); await wait(400);
    });
    return steps;
}

function mistakeSteps(r, ui) {
    const steps = [];
    steps.push(async () => { ui.stage().innerHTML = `<div class="lp-reel-set big">${esc(r.title)}</div>`; await wait(1800); });
    r.items.forEach(([bad, good, why], k) => steps.push(async () => {
        ui.stage().innerHTML = `<div class="lp-reel-num">${k + 1}/${r.items.length}</div><div class="lp-reel-bad">❌ <span class="lp-en">${esc(bad)}</span></div>`;
        await wait(1600);
        ui.stage().insertAdjacentHTML('beforeend', `<div class="lp-reel-good">✅ <span class="lp-en">${esc(good)}</span></div><div class="lp-reel-why">${esc(why)}</div>`);
        ui.log('', `❌ ${bad}  →  ✅ ${good}`);
        await ui.speak(good); await wait(1200);
    }));
    return steps;
}

// a nap szava vagy egy kifejezes
function wordSteps(r, ui) {
    const steps = [];
    steps.push(async () => {
        ui.stage().innerHTML = `<div class="lp-reel-word"><div class="lp-reel-wtag">${r.type === 'word' ? 'A nap szava' : 'Kifejezés'}</div><div class="w lp-en">${esc(r.word)}</div>${r.ph ? `<div class="lp-phon">${esc(r.ph)}</div>` : ''}</div>`;
        ui.log('', `${r.word} = ${r.hu}`);
        await ui.speak(r.word); await wait(500);
        await say(r.word, { rate: Math.max(0.6, ui.sound.rate - 0.25), accent: ui.sound.accent }); await wait(300);
    });
    steps.push(async () => { ui.stage().querySelector('.lp-reel-word').insertAdjacentHTML('beforeend', `<div class="hu">= ${esc(r.hu)}</div>`); await wait(1600); });
    r.ex.forEach(x => steps.push(async () => {
        const old = ui.stage().querySelector('.lp-reel-ex'); if (old) old.remove();
        ui.stage().insertAdjacentHTML('beforeend', `<div class="lp-reel-ex lp-en">${esc(x)}</div>`);
        ui.log('', x);
        await ui.speak(x); await wait(700);
    }));
    if (r.note) steps.push(async () => { ui.stage().insertAdjacentHTML('beforeend', `<div class="lp-reel-why">💡 ${esc(r.note)}</div>`); await wait(2200); });
    return steps;
}

// zaro kerdes: a reel sajat kerdese, vagy a tartalmabol keszul
function showQuiz(r, ui, onAnswer) {
    let q = r.quiz;
    if (!q && r.type === 'mistakes') { const it = randomItem(r.items); q = { q: 'Melyik a helyes?', o: [it[1], it[0].replace(/\s*\(=.*\)$/, '')], a: 0, en: true }; }
    if (!q) { const others = shuffle(REELS.filter(x => (x.type === 'word' || x.type === 'idiom') && x.id !== r.id)).slice(0, 2).map(x => x.hu); q = { q: `Mit jelent: „${r.word}”?`, o: [r.hu, ...others], a: 0 }; }
    const opts = shuffle(q.o.map((o, i) => ({ o, i })));
    ui.stage().innerHTML = `<div class="lp-reel-quiz"><div class="lp-reel-twist-h">❓ Gyors kérdés</div><div class="qq ${r.quiz || q.en ? 'lp-en' : ''}">${esc(q.q)}</div>
        ${opts.map(x => `<button class="lp-reel-opt" data-o="${x.i}" data-noword><span>${esc(x.o)}</span></button>`).join('')}<div class="lp-reel-after"></div></div>`;
    ui.stage().querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
        const right = Number(b.dataset.o) === q.a;
        ui.stage().querySelectorAll('[data-o]').forEach(x => { x.disabled = true; x.classList.add(Number(x.dataset.o) === q.a ? 'right' : (x === b ? 'wrong' : 'dim')); });
        if (right) say(randomItem(['Great!', 'Well done!', 'Correct!', 'Nice one!']), { accent: ui.sound.accent, rate: 1 });
        const vocab = String(r.vocab || '').split('\n').map(l => l.split('|')).filter(l => l[1]);
        ui.stage().querySelector('.lp-reel-after').innerHTML = `<div class="mt-2 fw-bold">${right ? '✓ Szuper!' : '✗ Majdnem!'}</div>
            ${vocab.length ? `<div class="lp-reel-vocab">${vocab.map(([e, h]) => `<span><b class="lp-en">${esc(e)}</b> ${esc(h)}</span>`).join('')}</div>` : ''}
            <button class="btn btn-light btn-sm mt-2" data-next><i class="fa-solid fa-arrow-down me-1"></i>Következő</button>`;
        ui.stage().querySelector('[data-next]').addEventListener('click', () => { const nx = ui.sec.nextElementSibling; if (nx) nx.scrollIntoView({ behavior: 'smooth' }); });
        onAnswer(right);
    }));
}

// sound: { accent, rate }, menet kozben valtozhat; onAnswer(jo): a zaro kerdes megvalaszolasakor
export function reelPlayer(sec, r, sound, onAnswer) {
    let idx = 0, token = 0, paused = false, finished = false;
    const cast = r.type === 'drama' ? castVoices(Object.fromEntries(Object.entries(r.cast).map(([k, v]) => [k, v.g])), sound.accent) : null;
    const bar = () => sec.querySelector('.lp-reel-bar span'), subtitles = () => sec.querySelector('.lp-reel-log');
    const ui = {
        sec, sound,
        stage: () => sec.querySelector('.lp-reel-stage'),
        scene: () => sec.querySelector('.lp-reel-scene'),
        speak: (text, who) => say(text, { ...(cast && who ? cast[who] : {}), rate: sound.rate, accent: sound.accent }),
        log(who, text) {
            const l = subtitles();
            if (!l) return;
            l.insertAdjacentHTML('beforeend', `<div class="${who ? '' : 'narr'}">${who ? `<b>${esc(nameOf(who))}:</b> ` : ''}<span class="lp-en">${esc(text)}</span></div>`);
            l.scrollTop = l.scrollHeight;
        },
        logScene(text) { subtitles()?.insertAdjacentHTML('beforeend', `<div class="set">${esc(text)}</div>`); },
    };
    const middle = r.type === 'drama' ? dramaSteps : r.type === 'mistakes' ? mistakeSteps : wordSteps;
    const steps = [
        async () => { const l = subtitles(); if (l) l.innerHTML = ''; },
        ...middle(r, ui),
        async () => { finished = true; showQuiz(r, ui, onAnswer); },
    ];

    async function Run() {
        const my = ++token;
        while (idx < steps.length) {
            if (my !== token || paused) return;
            const n = idx;
            bar().style.width = Math.round(n / steps.length * 100) + '%';
            await steps[n]();
            if (my !== token || paused) return;
            idx = n + 1;
        }
        bar().style.width = '100%';
    }
    return {
        start() { if (finished && idx >= steps.length) return; paused = false; Run(); Icon(); },
        stop() { paused = true; token++; stopVoice(); Icon(); },
        toggle() { if (paused) { this.start(); } else { this.stop(); } },
        restart() { token++; stopVoice(); idx = 0; finished = false; paused = false; Run(); Icon(); },
        get paused() { return paused; },
    };
    function Icon() { const b = sec.querySelector('[data-act=play] i'); if (b) b.className = `fa-solid ${paused ? 'fa-play' : 'fa-pause'}`; }
}
