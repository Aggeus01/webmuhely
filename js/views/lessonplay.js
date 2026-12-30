// Kepernyonkenti lecke: egyszerre egy gondolat. A rajzolt tanar magyaraz a tablanal, kozben gyors kerdesek es mondatgep, a vegen puska.
import { esc } from '../ui.js';
import { createTeacher } from '../teacher.js';
import { createSpeaker } from '../talk.js';
import { askButton, askTeacher, plainTalk } from '../askteacher.js';
import { talkOf } from '../data/talks.js';
import { lessonOf } from '../data/lessons/index.js';
import { MACHINES } from '../data/lessons/machines.js';
import { shuffle } from '../util.js';

const VOICE = 'lp_lesson_voice';
// *szo* = kiemeles, ~szo~ = athuzott hiba
export const Mark = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/~([^~]+)~/g, '<s>$1</s>');

export function cribHtml(id) {
    const L = lessonOf(id);
    if (!L) return '';
    return `<table class="lp-crib">${L.crib.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${v.split('|').map(Mark).join('<br>')}</td></tr>`).join('')}</table>`;
}

// host: ide kerul a teljes kepernyos lecke; start: hanyadik kepernyonel folytatjuk
// onStep(i, osszes): haladas; onDone(): vege, johet a gyakorlas; onExit(): kilepes; onTest(): "mar tudom" teszt
export function playLesson(host, step, { start = 0, onStep, onDone, onExit, onTest }) {
    const L = lessonOf(step.id), lines = talkOf(step.id);
    const list = [...L.screens, { t: 'crib', h: 'A puskád: egy pillantás, és megvan' }];
    let i = Math.max(0, Math.min(start, list.length - 1)), voice = false;
    try { voice = localStorage.getItem(VOICE) === '1'; } catch (e) { /* */ }

    const el = document.createElement('section');
    el.className = 'lp-ls';
    el.setAttribute('aria-label', 'Lecke: ' + step.title);
    el.innerHTML = `<div class="lp-ls-top"><button type="button" class="lp-ls-x" aria-label="Kilépés a leckéből"><i class="fa-solid fa-xmark"></i></button><div class="lp-ls-seg" role="progressbar" aria-valuemin="1" aria-valuemax="${list.length}"></div>
            ${askButton('data-ask')}<button type="button" class="lp-ls-voice"></button></div>
        <div class="lp-ls-stage"></div>
        <div class="lp-ls-body" aria-live="polite"></div>
        <div class="lp-ls-foot"><button type="button" class="lp-ls-back" aria-label="Előző képernyő"><i class="fa-solid fa-arrow-left"></i></button><span class="msg"></span><button type="button" class="btn btn-lp lp-ls-next">Tovább</button></div>`;
    host.appendChild(el);
    document.body.classList.add('lp-ls-open');
    const $ = (s) => el.querySelector(s);
    const body = $('.lp-ls-body'), foot = $('.lp-ls-foot'), msg = $('.lp-ls-foot .msg'), next = $('.lp-ls-next'), stage = $('.lp-ls-stage');
    const tch = createTeacher(stage, { title: step.en });
    const cap = document.createElement('div');
    const speaker = createSpeaker(tch, lines, { stepId: step.id, note: msg, caption: (t) => { cap.textContent = t; el.classList.toggle('speaking', !!t); } });

    const Close = () => { speaker.stop(); document.body.classList.remove('lp-ls-open'); window.removeEventListener('hashchange', Close); document.removeEventListener('keydown', Keys); el.remove(); };
    const Foot = (cls, text, on = true) => { foot.className = 'lp-ls-foot ' + cls; msg.textContent = text; next.disabled = !on; };
    const Voice = () => { const b = $('.lp-ls-voice'); b.setAttribute('aria-pressed', voice); b.innerHTML = `<i class="fa-solid fa-volume-${voice ? 'high' : 'xmark'} me-1"></i>Hang`; b.title = voice ? 'Hang ki' : 'Hang be: a tanár el is mondja'; };
    const Talk = (s) => { if (s.t === 'say') speaker.play(s.from, s.to, voice, s.b); };
    const Answer = (good, s) => Foot(good ? 'ok' : 'bad', good ? s.ok : s.no);

    function Quiz(s) {
        const d = document.createElement('div');
        d.className = 'lp-ls-ans';
        d.innerHTML = shuffle(s.opts).map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join('');
        body.append(d);
        d.addEventListener('click', (e) => {
            const b = e.target.closest('button');
            if (!b || d.dataset.done) return;
            d.dataset.done = 1;
            const good = b.dataset.o === s.opts[0];
            [...d.children].forEach(x => { if (x.dataset.o === s.opts[0]) x.classList.add('good'); });
            if (!good) b.classList.add('wrong');
            Answer(good, s);
        });
    }
    function Order(s) {
        const d = document.createElement('div'), tiles = shuffle([...s.words, ...s.extra]);
        let got = [];
        body.append(d);
        const Draw = () => {
            d.innerHTML = `<div class="lp-ls-slot lp-ls-words">${got.map((k, n) => `<button type="button" data-r="${n}">${esc(tiles[k])}</button>`).join('')}</div>
                <div class="lp-ls-words">${tiles.map((w, k) => `<button type="button" data-w="${k}" ${got.includes(k) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`;
        };
        Draw();
        d.addEventListener('click', (e) => {
            const b = e.target.closest('button');
            if (!b || d.dataset.done) return;
            if (b.dataset.w != null) got.push(Number(b.dataset.w)); else got.splice(Number(b.dataset.r), 1);
            Draw();
            if (got.length === s.words.length) { d.dataset.done = 1; Answer(got.map(k => tiles[k]).join(' ') === s.words.join(' '), s); }
        });
    }
    function Machine(s) {
        const m = MACHINES[s.id], d = document.createElement('div'), sel = [...m.start];
        body.append(d);
        d.innerHTML = `<div class="lp-ls-mach"><div class="en"></div><div class="hu"></div></div>${m.groups.map((g, a) => `<div class="lp-ls-pick">${g.map((x, b) => `<button type="button" data-g="${a}" data-j="${b}">${esc(x)}</button>`).join('')}</div>`).join('')}`;
        const Draw = () => {
            const [en, hu] = m.make(sel);
            d.querySelector('.en').innerHTML = Mark(en); d.querySelector('.hu').textContent = hu;
            d.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', sel[b.dataset.g] === Number(b.dataset.j)));
        };
        Draw();
        d.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) { sel[b.dataset.g] = Number(b.dataset.j); Draw(); } });
    }

    function Show() {
        const s = list[i];
        speaker.stop();
        if (onStep) onStep(i, list.length);
        el.scrollTop = 0;
        const seg = $('.lp-ls-seg');
        seg.setAttribute('aria-valuenow', i + 1);
        seg.innerHTML = list.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('');
        stage.hidden = s.t === 'machine' || s.t === 'crib' || s.t === 'order';
        body.innerHTML = `<h2>${esc(s.h)}</h2>${s.p ? `<p>${esc(s.p)}</p>` : ''}`;
        cap.className = 'lp-ls-cap'; cap.textContent = '';
        if (s.t === 'say') body.append(cap);
        next.textContent = s.t === 'crib' ? 'Jöhet a gyakorlás' : 'Tovább';
        $('.lp-ls-back').style.visibility = i ? '' : 'hidden';
        Foot('', '', !(s.t === 'quiz' || s.t === 'order'));
        if (s.t === 'quiz') { tch.clear(); tch.freeze(false); tch.enter(); tch.write(s.b, 900); Quiz(s); }
        if (s.t === 'order') Order(s);
        if (s.t === 'machine') Machine(s);
        if (s.t === 'crib') body.insertAdjacentHTML('beforeend', `<div class="lp-ls-crib">${cribHtml(step.id)}<p>Gyakorlás közben is előhúzhatod a „Puska” gombbal.</p></div>`);
        if (i === 0 && onTest) {
            body.insertAdjacentHTML('beforeend', '<button type="button" class="btn btn-link lp-ls-test">Ezt már tudom, jöhet a teszt</button>');
            body.querySelector('.lp-ls-test').addEventListener('click', () => { Close(); onTest(); });
        }
        Talk(s);
    }
    const Next = () => { if (next.disabled) return; if (i < list.length - 1) { i++; Show(); } else { Close(); onDone(); } };
    // Enter: tovabb (ha nem egy masik gombon all a fokusz)
    function Keys(e) { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') Next(); }
    next.addEventListener('click', Next);
    $('.lp-ls-back').addEventListener('click', () => { if (i) { i--; Show(); } });
    $('.lp-ls-x').addEventListener('click', () => { Close(); onExit(); });
    $('.lp-ls-voice').addEventListener('click', () => { voice = !voice; try { localStorage.setItem(VOICE, voice ? '1' : '0'); } catch (e) { /* */ } Voice(); speaker.stop(); Talk(list[i]); });
    $('[data-ask]')?.addEventListener('click', () => {
        const s = list[i], said = s.t === 'say' ? lines.slice(s.from, s.to + 1).join(' ') : '';
        askTeacher({ topic: `lesson:${step.id}:${i}`, title: `${step.title}: ${s.h}`, page: plainTalk([s.p, s.b, said].flat().filter(Boolean).join(' ')), speakers: [speaker], talking: voice && s.t === 'say' });
    });
    window.addEventListener('hashchange', Close);
    document.addEventListener('keydown', Keys);
    Voice(); Show();
    return { close: Close };
}
