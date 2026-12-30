// Megallo a Nyelvtan roviden vegigvezeteseben: par feladat az imenti reszbol, a vegen latszik, mi megy mar es mi nem meg.
// A feladatok: data/gramsum_practice.js; a kinezet az egyenlet-gyakorloe (css/grammar.css, .eq-*).
import { esc } from '../ui.js';
import { logActivity } from '../activity.js';
import { anotherOf, tasksOf } from '../data/gramsum_practice.js';
import { compareHtml } from '../sentencediff.js';
import { MISTAKES } from '../data/gramsum_mistakes.js';
import { askButton } from '../askteacher.js';
import { noteAnswers } from '../weakgrammar.js';

// entries: a resz cellai; results: kulcs -> jol ment-e (a hivo orzi, megallokon at); last: ez volt az utolso resz; following: a kovetkezo ful neve, ha van; only: csak ezt az egy reszt kerte a diak;
// next(): johet a kovetkezo resz; done(): eleg ennyi; explain(hiba): a tanar mondja el, mi volt a baj (data/gramsum_mistakes.js); review(kulcs): ezt a cellat nezzuk meg ujra; replay(): az egesz reszt elolrol;
// ask(kulcs, feladat): a diak kerdez a tanartol errol a feladatrol
// retry(kulcsok, hol tartunk): csak keresre! A tanar ujra elmondja, ami nem ment, aztan ugyanott folytatjuk, vagy (a vegen) masfajta feladatok jonnek
// tip: { html, say() }: az eredmeny alatt emlekeztet a szavakra; again: ez mar az a kor; resume: { tasks, n, weak }, ha egy magyarazatbol jovunk vissza a feladatok kozepere
export function mountPractice(box, { tb, entries, results, nameOf, last, only, following, tip, again, rich, done, next, review, explain, hush, ask, replay, retry, resume }) {
    let tasks, n, weak, own = [];     // weak: amit ketszer egymas utan elrontott
    const Onward = only || (last && !following) ? done : next;
    const Start = () => { tasks = tasksOf(tb, entries, again); n = 0; weak = new Set(); tasks.forEach(t => results.delete(t.key)); Ask(); };
    const Frame = (body, buttons = '') => { box.innerHTML = `<div class="gs-ph"><h2>Most te jössz!</h2>${buttons}</div>${body}`; };
    const AGAIN = '<i class="fa-solid fa-rotate-left me-2"></i>Ezt a részt újra';
    function Ask() {
        const t = tasks[n];
        t.got = []; t.closed = false;
        Frame(`<p class="gs-pn">${n + 1}. feladat, összesen ${tasks.length}${t.misses ? ', másik mondat, ugyanaz a szabály' : ''}${t.kind === 'order' ? ', ez már nehezebb' : ''}</p>
            <p class="eq-ask">${t.label || (t.kind === 'order' ? 'Rakd össze angolul:' : 'Melyik a helyes?')}<b${t.askLang ? ` lang="${t.askLang}"` : ''}>${esc(t.ask)}</b></p>${t.help ? `<p class="gs-help"><b>Segítség:</b> ${esc(t.help)}</p>` : ''}<div class="eq-a"></div><div class="eq-fb" aria-live="polite"></div>`,
            `<span>${askButton('data-p="ask"', 'btn-link')}<button type="button" class="btn btn-link" data-p="replay">${AGAIN}</button><button type="button" class="btn btn-link" data-p="onward">Kihagyom</button></span>`);
        Answers();
    }
    function Answers() {
        const t = tasks[n];
        box.querySelector('.eq-a').innerHTML = t.kind === 'pick'
            ? `<div class="eq-opts">${t.options.map((o, k) => `<button type="button" lang="${t.optionLang || 'en'}" data-option="${k}">${esc(o)}</button>`).join('')}</div>`
            : `<div class="eq-slot">${t.before ? `<span lang="en">${esc(t.before)}</span>` : ''}${t.got.map((k, at) => `<button type="button" lang="en" data-back="${at}">${esc(t.tiles[k])}</button>`).join('')}${t.after ? `<span lang="en">${esc(t.after)}</span>` : ''}</div>
                <div class="eq-tiles">${t.tiles.map((w, k) => `<button type="button" lang="en" data-tile="${k}" ${t.got.includes(k) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`;
    }
    // mistake: a felismert hiba neve, ha van; ilyenkor arrol szol a magyarazat, nem altalaban a mondatrol
    // said: amit a diak valaszolt. Egy hiba utan csak a hiba oka jon es egy masik mondat; masodszorra a teljes magyarazatot is felajanljuk.
    function Judge(ok, mistake, said) {
        const t = tasks[n], fb = box.querySelector('.eq-fb');
        noteAnswers(t.key, ok);
        t.closed = true; t.said = said; t.why = mistake ? MISTAKES[mistake][1] : t.why;
        box.querySelector('.eq-tiles')?.remove();
        if (!ok) t.misses = (t.misses || 0) + 1;
        if (t.misses > 1) weak.add(t.key);
        results.set(t.key, ok && !weak.has(t.key));   // egy hiba utan magatol eltalalta: az mar megy
        fb.className = `eq-fb ${ok ? 'ok' : 'bad'}`;
        const Button = (p, text, look = 'btn-lp') => `<button type="button" class="btn ${look}" data-p="${p}">${text}</button>`;
        fb.innerHTML = ok
            ? `<b>Így van!</b> <b lang="${t.optionLang || 'en'}">${esc(t.good)}</b><p>${rich(t.why)}</p><div class="b">${Button('next', n < tasks.length - 1 ? 'Következő' : 'Lássuk, mi megy már')}</div>`
            : `${compareHtml(said, t.good, t.optionLang || 'en', !t.optionLang)}<p>${rich(MISTAKES[mistake][1])}</p>${t.misses > 1 ? '<p>Ez most nehezebben megy, és ezzel nincs semmi baj. Ha szeretnéd, nézzük át újra együtt!</p>' : ''}<div class="b">${Button('another', 'Próbálom egy másik mondattal')}${t.misses > 1 ? Button('explain', 'Nézzük át újra', 'btn-outline-secondary') : ''}</div>`;
        if (mistake) explain(mistake);
        fb.querySelector('button').focus({ preventScroll: true });
        fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    // az utolso megallonal az egesz ful eredmenye latszik, kozben csak az imenti resze
    function Summary() {
        logActivity('grammar', 5);
        const list = last ? [...results.keys()] : [...new Set(tasks.map(t => t.key))];
        const good = list.filter(k => results.get(k)), poor = list.filter(k => !results.get(k));
        own = poor.filter(k => entries.some(e => e.key === k));   // amit ennel a resznel lehet ujra elmondani
        Frame(`<p class="eq-ask"><b>${poor.length ? 'Majdnem megvan, ezt még gyakoroljuk egy kicsit!' : 'Ez szépen megy, mehetünk tovább!'}</b></p>
            ${good.length ? `<div class="gs-pl"><b>Ez már megy</b><ul>${good.map(k => `<li><i class="fa-solid fa-check"></i>${esc(nameOf(k))}</li>`).join('')}</ul></div>` : ''}
            ${poor.length ? `<div class="gs-pl"><b>Ez még nem megy szépen</b><div>${poor.map(k => `<button type="button" class="btn btn-outline-secondary" data-again="${k}">${esc(nameOf(k))}</button>`).join('')}</div></div>` : ''}
            ${tip ? `<div class="gs-tip">${tip.html}</div>` : ''}
            <div class="gs-go gs-even">${own.length ? '<button type="button" class="btn gs-on" data-p="more">Más mondatokat kérek ebből</button><button type="button" class="btn btn-outline-secondary" data-p="retry">Magyarázd el újra</button>' : ''}<button type="button" class="btn ${own.length ? 'btn-outline-secondary' : 'gs-on'}" data-p="onward">${Onward === done ? 'Kész vagyok' : following ? `Jöhet: ${esc(following)}` : 'Folytassuk'}</button><button type="button" class="btn btn-outline-secondary" data-p="replay">${AGAIN}</button>${own.length ? '' : '<button type="button" class="btn btn-outline-secondary" data-p="start">Más feladatokat kérek</button>'}${only && (!last || following) ? `<button type="button" class="btn btn-outline-secondary" data-p="next-part">Jöhet${following ? `: ${esc(following)}` : ' a következő rész'}</button>` : ''}</div>`);
        box.querySelector('.gs-go button').focus({ preventScroll: true });
        tip?.say();
    }
    box.onclick = (ev) => {
        const b = ev.target.closest('button');
        if (!b) return;
        ev.stopPropagation();
        const t = tasks[n], d = b.dataset;
        if (d.p === 'start' || d.p === 'more') hush();
        if (d.p === 'onward') return Onward();
        if (d.p === 'next-part') return next();
        if (d.p === 'replay') return replay();
        if (d.p === 'start') return Start();
        if (d.p === 'retry') return retry(own);
        if (d.p === 'more') { entries = entries.filter(e => own.includes(e.key)); again = true; return Start(); }
        if (d.p === 'ask') return ask(t.key, { ask: `${t.label || (t.kind === 'order' ? 'Rakd össze angolul:' : 'Melyik a helyes?')} ${t.ask}`, good: t.good, said: t.closed ? t.said : '', why: t.why });
        if (d.p === 'explain') { weak.delete(t.key); tasks[n] = anotherOf(t); return entries.some(e => e.key === t.key) ? retry([t.key], { tasks, n, weak }) : review(t.key); }
        if (d.p === 'another' || d.p === 'next') hush();     // uj feladatnal mar ne a regirol beszeljen
        if (d.p === 'another') { tasks[n] = { ...anotherOf(t), misses: t.misses }; return Ask(); }   // addig jon uj mondat, amig egyet magatol el nem talal
        if (d.p === 'next') { if (++n < tasks.length) Ask(); else Summary(); return; }
        if (d.again) return review(d.again);
        if (t.closed) return;
        if (d.option) {
            const ok = t.options[d.option] === t.good;
            box.querySelectorAll('[data-option]').forEach((x, k) => { if (t.options[k] === t.good) x.classList.add('good'); });
            if (!ok) b.classList.add('wrong');
            Judge(ok, ok ? '' : t.mistake(Number(d.option)), t.options[d.option]);
        } else {
            if (d.tile) t.got.push(Number(d.tile)); else t.got.splice(Number(d.back), 1);
            Answers();
            if (t.got.length < t.words.length) return;
            const said = t.got.map(k => t.tiles[k]), ok = said.join(' ') === t.words.join(' ');
            Judge(ok, ok ? '' : t.mistake(said), [t.before, ...said, t.after].filter(Boolean).join(' ') + t.good.match(/[.!?]*$/)[0]);
        }
    };
    if (resume) { ({ tasks, n, weak } = resume); Ask(); } else Start();
}
