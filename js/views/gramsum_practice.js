// Megallo a Nyelvtan roviden vegigvezeteseben: par feladat az imenti reszbol, a vegen latszik, mi megy mar es mi nem meg.
// A feladatok: data/gramsum_practice.js; a kinezet az egyenlet-gyakorloe (css/grammar.css, .eq-*).
import { esc } from '../ui.js';
import { logActivity } from '../activity.js';
import { tasksOf } from '../data/gramsum_practice.js';
import { MISTAKES } from '../data/gramsum_mistakes.js';

// entries: a resz cellai; results: kulcs -> jol ment-e (a hivo orzi, megallokon at); last: ez volt az utolso resz; following: a kovetkezo ful neve, ha van; only: csak ezt az egy reszt kerte a diak;
// next(): johet a kovetkezo resz; done(): eleg ennyi; explain(hiba): a tanar mondja el, mi volt a baj (data/gramsum_mistakes.js); review(kulcs): ezt a cellat nezzuk meg ujra; replay(): az egesz reszt elolrol
export function mountPractice(box, { tb, entries, results, nameOf, last, only, following, rich, done, next, review, explain, replay }) {
    let tasks, n;
    const Onward = only || (last && !following) ? done : next;
    const Start = () => { tasks = tasksOf(tb, entries); n = 0; tasks.forEach(t => results.delete(t.key)); Ask(); };
    const Frame = (body, buttons = '') => { box.innerHTML = `<div class="gs-ph"><h2>Most te jössz!</h2>${buttons}</div>${body}`; };
    const AGAIN = '<i class="fa-solid fa-rotate-left me-2"></i>Ezt a részt újra';
    function Ask() {
        const t = tasks[n];
        t.got = [];
        Frame(`<p class="gs-pn">${n + 1}. feladat, összesen ${tasks.length}${t.kind === 'order' ? ', ez már nehezebb' : ''}</p>
            <p class="eq-ask">${t.label || (t.kind === 'order' ? 'Rakd össze angolul:' : 'Melyik a helyes?')}<b${t.askLang ? ` lang="${t.askLang}"` : ''}>${esc(t.ask)}</b></p>${t.help ? `<p class="gs-help"><b>Segítség:</b> ${esc(t.help)}</p>` : ''}<div class="eq-a"></div><div class="eq-fb" aria-live="polite"></div>`,
            `<span><button type="button" class="btn btn-link" data-p="replay">${AGAIN}</button><button type="button" class="btn btn-link" data-p="onward">Kihagyom</button></span>`);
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
    function Judge(ok, mistake) {
        const t = tasks[n], fb = box.querySelector('.eq-fb');
        t.closed = true;
        box.querySelector('.eq-tiles')?.remove();
        results.set(t.key, ok && results.get(t.key) !== false);
        fb.className = `eq-fb ${ok ? 'ok' : 'bad'}`;
        fb.innerHTML = `<b>${ok ? 'Így van!' : 'Még nem. A jó megoldás:'}</b> <b lang="${t.optionLang || 'en'}">${esc(t.good)}</b><p>${rich(mistake ? MISTAKES[mistake][1] : t.why)}</p><div class="b"><button type="button" class="btn btn-lp" data-p="next">${n < tasks.length - 1 ? 'Következő' : 'Lássuk, mi megy már'}</button></div>`;
        if (mistake) explain(mistake);
        fb.querySelector('button').focus({ preventScroll: true });
        fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    // az utolso megallonal az egesz ful eredmenye latszik, kozben csak az imenti resze
    function Summary() {
        logActivity('grammar', 5);
        const list = last ? [...results.keys()] : [...new Set(tasks.map(t => t.key))];
        const good = list.filter(k => results.get(k)), weak = list.filter(k => !results.get(k));
        Frame(`<p class="eq-ask"><b>${weak.length ? 'Jó, hogy megálltunk! Most már látszik, mit nézzünk meg újra.' : 'Ez szépen megy, mehetünk tovább!'}</b></p>
            ${good.length ? `<div class="gs-pl"><b>Ez már megy</b><ul>${good.map(k => `<li><i class="fa-solid fa-check"></i>${esc(nameOf(k))}</li>`).join('')}</ul></div>` : ''}
            ${weak.length ? `<div class="gs-pl"><b>Ez még nem megy szépen. Koppints rá, és elmondom újra!</b><div>${weak.map(k => `<button type="button" class="btn btn-outline-secondary" data-again="${k}">${esc(nameOf(k))}</button>`).join('')}</div></div>` : ''}
            <div class="gs-go gs-even"><button type="button" class="btn gs-on" data-p="onward">${Onward === done ? 'Kész vagyok' : following ? `Jöhet: ${esc(following)}` : 'Folytassuk'}</button><button type="button" class="btn btn-outline-secondary" data-p="replay">${AGAIN}</button><button type="button" class="btn btn-outline-secondary" data-p="start">Még egyszer gyakorlom</button>${only && (!last || following) ? `<button type="button" class="btn btn-outline-secondary" data-p="next-part">Jöhet${following ? `: ${esc(following)}` : ' a következő rész'}</button>` : ''}</div>`);
        box.querySelector('.gs-go button').focus({ preventScroll: true });
    }
    box.onclick = (ev) => {
        const b = ev.target.closest('button');
        if (!b) return;
        ev.stopPropagation();
        const t = tasks[n], d = b.dataset;
        if (d.p === 'onward') return Onward();
        if (d.p === 'next-part') return next();
        if (d.p === 'replay') return replay();
        if (d.p === 'start') return Start();
        if (d.p === 'next') { if (++n < tasks.length) Ask(); else Summary(); return; }
        if (d.again) return review(d.again);
        if (t.closed) return;
        if (d.option) {
            const ok = t.options[d.option] === t.good;
            box.querySelectorAll('[data-option]').forEach((x, k) => { if (t.options[k] === t.good) x.classList.add('good'); });
            if (!ok) b.classList.add('wrong');
            Judge(ok, ok ? '' : t.mistake(Number(d.option)));
        } else {
            if (d.tile) t.got.push(Number(d.tile)); else t.got.splice(Number(d.back), 1);
            Answers();
            if (t.got.length < t.words.length) return;
            const said = t.got.map(k => t.tiles[k]), ok = said.join(' ') === t.words.join(' ');
            Judge(ok, ok ? '' : t.mistake(said));
        }
    };
    Start();
}
