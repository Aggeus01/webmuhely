// Megallo a Nyelvtan roviden vegigvezeteseben: par feladat az imenti reszbol, a vegen latszik, mi megy mar es mi nem meg.
// A feladatok: data/gramsum_practice.js; a kinezet az egyenlet-gyakorloe (css/grammar.css, .eq-*).
import { esc } from '../ui.js';
import { logActivity } from '../activity.js';
import { tasksOf } from '../data/gramsum_practice.js';

// entries: a resz cellai; results: kulcs -> jol ment-e (a hivo orzi, megallokon at); last: ez volt az utolso resz;
// done(): menjunk tovabb; review(kulcs): ezt a cellat nezzuk meg ujra
export function mountPractice(box, { tb, entries, results, nameOf, last, rich, done, review }) {
    let tasks, n;
    const Start = () => { tasks = tasksOf(tb, entries); n = 0; entries.forEach(e => results.delete(e.key)); Ask(); };
    const Frame = (body) => { box.innerHTML = `<div class="gs-ph"><h2>Most te jössz!</h2><button type="button" class="btn btn-link" data-p="done">${last ? 'Kihagyom' : 'Gyakorlás nélkül továbbmegyek'}</button></div>${body}`; };
    function Ask() {
        const t = tasks[n];
        t.got = [];
        Frame(`<p class="gs-pn">${n + 1}. feladat, összesen ${tasks.length}${t.kind === 'order' ? ', ez már nehezebb' : ''}</p>
            <p class="eq-ask">${t.kind === 'order' ? 'Rakd össze angolul:' : 'Melyik a helyes?'}<b>${esc(t.ask)}</b></p><div class="eq-a"></div><div class="eq-fb" aria-live="polite"></div>`);
        Answers();
    }
    function Answers() {
        const t = tasks[n];
        box.querySelector('.eq-a').innerHTML = t.kind === 'pick'
            ? `<div class="eq-opts">${t.options.map((o, k) => `<button type="button" lang="en" data-option="${k}">${esc(o)}</button>`).join('')}</div>`
            : `<div class="eq-slot">${t.got.map((k, at) => `<button type="button" lang="en" data-back="${at}">${esc(t.tiles[k])}</button>`).join('')}</div>
                <div class="eq-tiles">${t.tiles.map((w, k) => `<button type="button" lang="en" data-tile="${k}" ${t.got.includes(k) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`;
    }
    function Judge(ok) {
        const t = tasks[n], fb = box.querySelector('.eq-fb');
        t.closed = true;
        results.set(t.key, ok && results.get(t.key) !== false);
        fb.className = `eq-fb ${ok ? 'ok' : 'bad'}`;
        fb.innerHTML = `<b>${ok ? 'Így van!' : 'Még nem. A jó megoldás:'}</b> <b lang="en">${esc(t.good)}</b><p>${rich(t.why)}</p><div class="b"><button type="button" class="btn btn-lp" data-p="next">${n < tasks.length - 1 ? 'Következő' : 'Lássuk, mi megy már'}</button></div>`;
        fb.querySelector('button').focus({ preventScroll: true });
        fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    // az utolso megallonal az egesz ful eredmenye latszik, kozben csak az imenti resze
    function Summary() {
        logActivity('grammar', 5);
        const list = last ? [...results.keys()] : entries.map(e => e.key).filter(k => results.has(k));
        const good = list.filter(k => results.get(k)), weak = list.filter(k => !results.get(k));
        Frame(`<p class="eq-ask"><b>${weak.length ? 'Jó, hogy megálltunk! Most már látszik, mit nézzünk meg újra.' : 'Ez szépen megy, mehetünk tovább!'}</b></p>
            ${good.length ? `<div class="gs-pl"><b>Ez már megy</b><ul>${good.map(k => `<li><i class="fa-solid fa-check"></i>${esc(nameOf(k))}</li>`).join('')}</ul></div>` : ''}
            ${weak.length ? `<div class="gs-pl"><b>Ez még nem megy szépen</b><div>${weak.map(k => `<button type="button" class="btn btn-outline-secondary" data-again="${k}">${esc(nameOf(k))}: elmondom újra</button>`).join('')}</div></div>` : ''}
            <div class="gs-go"><button type="button" class="btn btn-lp" data-p="done">${last ? 'Kész vagyok' : 'Folytassuk'}</button><button type="button" class="btn btn-outline-secondary" data-p="start">Még egyszer gyakorlom</button></div>`);
        box.querySelector('.gs-go button').focus({ preventScroll: true });
    }
    box.onclick = (ev) => {
        const b = ev.target.closest('button');
        if (!b) return;
        ev.stopPropagation();
        const t = tasks[n], d = b.dataset;
        if (d.p === 'done') return done();
        if (d.p === 'start') return Start();
        if (d.p === 'next') { if (++n < tasks.length) Ask(); else Summary(); return; }
        if (d.again) return review(d.again);
        if (t.closed) return;
        if (d.option) {
            const ok = t.options[d.option] === t.good;
            box.querySelectorAll('[data-option]').forEach((x, k) => { if (t.options[k] === t.good) x.classList.add('good'); });
            if (!ok) b.classList.add('wrong');
            Judge(ok);
        } else {
            if (d.tile) t.got.push(Number(d.tile)); else t.got.splice(Number(d.back), 1);
            Answers();
            if (t.got.length === t.words.length) Judge(t.got.map(k => t.tiles[k]).join(' ') === t.words.join(' '));
        }
    };
    Start();
}
