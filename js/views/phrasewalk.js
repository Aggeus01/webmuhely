// A tanar vegigvezetese a kifejezesek tablajan (szoveg: js/data/phrases/walk.js): rajzolt tanar, tabla, lepesenkent
// ugyanaz a szoveg olvashato, amit mond. Csak gombnyomasra indul, es barmikor ki lehet lepni belole.
import { esc } from '../ui.js';
import { createTeacher } from '../teacher.js';
import { createSpeaker } from '../talk.js';
import { askButton, askTeacher, plainTalk } from '../askteacher.js';
import { WALKS, walkLines, walkVoice } from '../data/phrases/walk.js';
import { askResume, keepPlace, savedPlace } from '../resume.js';
import { mountPace } from '../teachpace.js';

const Text = (s) => esc(s.replace(/\[\[[^\]]*\]\]/g, '').trim()).replace(/\{([^}]*)\}/g, '<b lang="en">$1</b>');

// a gondolkodasi szunet ([[3]]) utani resz a megoldas: takarva van, amig a tanar ki nem mondja, vagy ra nem koppintanak
const Paragraph = (s) => {
    const [ask, answer] = s.split(/\[\[\d+\]\]/);
    return `<p>${Text(ask)}</p>${answer ? `<button type="button" class="btn btn-outline-secondary pw-show" data-walk="show">Mutasd a megoldást</button><p class="pw-answer" hidden>${Text(answer)}</p>` : ''}`;
};

export const walkOffer = (id) => (WALKS[id] ? `<button type="button" class="btn btn-ink pw-offer" data-act="walk"><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i>
    <span><b>Nézzük végig a tanárral</b>Mik ezek, és miért jó tudni őket?</span></button>` : '');

// box: ide rajzol; onStep(key): a tablan ezt emelje ki; onExit(key): vege, vagy kileptek
// walk, voice, endLabel: mas oldal sajat vegigvezetesehez (pl. kepleiras, js/views/picture.js)
export function startWalk(box, id, { onStep, onExit, walk = WALKS[id], voice: stepId = walkVoice(id), endLabel = 'Kész, megnézem a többit' }) {
    const { board, steps } = walk;
    box.innerHTML = `<div class="pw-stage"></div><div class="pw-text" aria-live="polite"></div><div class="pw-next"></div><div class="pw-c"></div><div class="pw-pace"></div>
        <p class="pw-note">A magyarázat hangja mesterséges intelligenciával készült.</p>`;
    const $ = (s) => box.querySelector(s), stage = $('.pw-stage');
    const Reveal = () => { const a = $('.pw-answer'); if (a?.hidden) { a.hidden = false; $('.pw-show').remove(); } };
    const caption = (said) => { if (said && $('.pw-answer')?.textContent.startsWith(said)) Reveal(); };
    const speaker = createSpeaker(createTeacher(stage, { title: board }), walkLines(walk), { stepId, caption });
    mountPace($('.pw-pace'), $('.pw-next'));
    let i = 0, run = 0, talking = false, key = '';

    const Controls = () => {
        const last = i === steps.length - 1;
        $('.pw-c').innerHTML = `<button type="button" class="btn btn-outline-secondary" data-walk="prev" aria-label="Előző" ${i ? '' : 'disabled'}><i class="fa-solid fa-arrow-left"></i></button>
            <button type="button" class="btn btn-lp" data-walk="talk">${talking ? '<i class="fa-solid fa-stop me-2"></i>Állj' : '<i class="fa-solid fa-play me-2"></i>Mondd el'}</button>
            <button type="button" class="btn btn-outline-secondary" data-walk="next" aria-label="Tovább" ${last ? 'disabled' : ''}><i class="fa-solid fa-arrow-right"></i></button>${askButton('data-walk="ask"')}${last ? '<button type="button" class="btn btn-ink pw-end" data-walk="exit">${esc(endLabel)}</button>' : ''}`;
    };
    const Go = async (k, voice) => {
        const my = ++run, s = steps[k];
        i = k; talking = voice;
        keepPlace('walk:' + id, k);
        if (s.key) key = s.key;
        $('.pw-text').innerHTML = `<div class="pw-head"><small>${k + 1} / ${steps.length}</small><button type="button" class="btn btn-link" data-walk="exit">Kilépek</button></div><h2>${esc(s.h)}</h2>${s.say.map(Paragraph).join('')}`;
        Controls(); onStep(s.key);
        const t0 = Date.now();
        await speaker.play(k, k, voice);
        if (my !== run || !voice || !document.contains(stage)) return;
        // ha nincs hang a keszuleken, nem pereg vegig magatol
        if (k < steps.length - 1 && Date.now() - t0 > 1500) Go(k + 1, true); else { talking = false; Controls(); }
    };
    const Halt = () => { run++; talking = false; speaker.stop(); };
    const Click = (e) => {
        const act = e.target.closest('[data-walk]')?.dataset.walk;
        if (!act) return;
        if (act === 'exit') { Close(); onExit(key); return; }
        if (act === 'show') { Reveal(); return; }
        if (act === 'ask') { askTeacher({ topic: `walk:${id}:${i}`, title: steps[i].h, page: plainTalk(steps[i].say.join(' ')), speakers: [speaker], talking }); return; }
        if (act === 'talk') { if (talking) { Halt(); Controls(); } else Go(i, true); }
        else Go(i + (act === 'next' ? 1 : -1), talking);
        ($(`[data-walk="${act}"]:not(:disabled)`) || $('[data-walk="talk"]')).focus({ preventScroll: true });
    };
    const Close = () => { Halt(); box.removeEventListener('click', Click); box.innerHTML = ''; };
    box.addEventListener('click', Click);
    // a felbehagyott magyarazatnal elobb megkerdezi, folytathatjuk-e; a vegignezett elolrol indul
    const at = savedPlace('walk:' + id) || 0;
    if (at > 0 && at < steps.length - 1) {
        Go(at, false);
        askResume(stage, { where: `${at + 1} / ${steps.length}, ${steps[at].h}`, go: () => Go(at, true), again: () => Go(0, true) });
    } else Go(0, true);
    return { close: Close };
}
