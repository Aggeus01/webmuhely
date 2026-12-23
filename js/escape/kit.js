// Kozos rejtvenyek es rajzseged a szabaduloszobakhoz. Mindegyik a g.panel ablakaba rajzol,
// a rossz probalkozast g.wrong-gal szamolja, jo megoldasnal az onOk fut le.
import { esc } from '../ui.js';

export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const hot = (id, name, body) => `<g data-h="${id}" tabindex="0" role="button" aria-label="${name}">${body}</g>`;
const En = t => (t ? `<p lang="en">${esc(t)}</p>` : '');
const MSG = '<p class="esc-msg" lang="en"></p>';
const Say = (body, t) => { body.querySelector('.esc-msg').textContent = t; };

// targy hasznalata: map = { targy: fuggveny }
export function useOn(g, title, text, map, bad = 'That does not work here.') {
    g.panel(title, En(text) + g.useBar() + MSG, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-use]'); if (!b) return;
            if (map[b.dataset.use]) map[b.dataset.use](); else { g.wrong(); Say(body, bad); }
        };
    });
}

// szamzar; html: ami a zar folott latszik (pl. cimke)
export function codeLock(g, { title, text, html = '', ans, btn = 'Open the lock', bad = 'The lock does not open.', onOk }) {
    const d = [...ans].map(() => 0);
    g.panel(title, `${En(text)}${html}<div class="esc-safe">${d.map((_, i) => `<span><button data-d="${i}" data-n="1" aria-label="${i + 1}. szám fel">▲</button><b>0</b><button data-d="${i}" data-n="9" aria-label="${i + 1}. szám le">▼</button></span>`).join('')}</div><button class="btn btn-lp" data-ok>${btn}</button>${MSG}`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-d]');
            if (b) { const i = Number(b.dataset.d); d[i] = (d[i] + Number(b.dataset.n)) % 10; body.querySelectorAll('.esc-safe b')[i].textContent = d[i]; g.sound('tap'); return; }
            if (!e.target.closest('[data-ok]')) return;
            if (d.join('') === ans) { g.sound('open'); onOk(); } else { g.wrong(); Say(body, bad); }
        };
    });
}

// egy jo valasz tobb kozul; opts: [{ id, html }]; bad: { id: uzenet } vagy egy kozos uzenet
export function pick(g, { title, text, html = '', opts, cls = 'esc-opts', ans, bad, onOk }) {
    g.panel(title, `${En(text)}${html}<div class="${cls}">${opts.map(o => `<button data-pick="${o.id}"${o.style ? ` style="${o.style}"` : ''}>${o.html}</button>`).join('')}</div>${MSG}`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-pick]'); if (!b) return;
            const id = b.dataset.pick;
            if (id === ans) { g.sound('open'); onOk(); return; }
            g.wrong(); Say(body, typeof bad === 'string' ? bad : bad[id]);
        };
    });
}

// sorrend: a gombokat a helyes sorrendben kell megnyomni; ans: azonositok (egy elem tobbszor is lehet)
export function order(g, { title, text, html = '', opts, cls = 'esc-opts', ans, btn, bad, onOk }) {
    let done = [];
    g.panel(title, `${En(text)}${html}<div class="${cls}">${opts.map(o => `<button data-step="${o.id}"${o.style ? ` style="${o.style}"` : ''}>${o.html}</button>`).join('')}</div>
        <ol class="esc-steps" lang="en"></ol><div class="d-flex gap-2"><button class="btn btn-lp" data-ok>${btn}</button><button class="btn btn-outline-secondary" data-clear>Start again</button></div>${MSG}`, body => {
        const Draw = () => { body.querySelector('.esc-steps').innerHTML = done.map(d => `<li>${esc(opts.find(o => o.id === d).name)}</li>`).join(''); };
        body.onclick = e => {
            const b = e.target.closest('[data-step]');
            if (b) { if (done.length < 9) done.push(b.dataset.step); g.sound('tap'); Say(body, ''); Draw(); return; }
            if (e.target.closest('[data-clear]')) { done = []; Say(body, ''); Draw(); return; }
            if (!e.target.closest('[data-ok]')) return;
            if (done.join() === ans.join()) { g.sound('open'); onOk(); return; }
            g.wrong(); done = []; Draw(); Say(body, bad);
        };
    });
}

// mondat osszerakasa szavakbol; ok: elfogadott valtozatok kisbetuvel; hint(mondat) -> uzenet
export function tiles(g, { title, html, words, ok, end = '.', btn, hint, onOk }) {
    let line = [];
    g.panel(title, `${html}<div class="esc-line" lang="en"></div><div class="esc-tiles"></div><button class="btn btn-lp" data-ok>${btn}</button>${MSG}`, body => {
        const Draw = () => {
            body.querySelector('.esc-line').innerHTML = line.length ? line.map((i, n) => `<button data-out="${n}">${words[i]}</button>`).join('') + `<i>${end}</i>` : '<span class="text-muted">Rakd össze a mondatot a szavakból.</span>';
            body.querySelector('.esc-tiles').innerHTML = words.map((t, i) => `<button data-in="${i}" ${line.includes(i) ? 'disabled' : ''}>${t}</button>`).join('');
        };
        Draw();
        body.onclick = e => {
            const a = e.target.closest('[data-in]'), b = e.target.closest('[data-out]');
            if (a) { line.push(Number(a.dataset.in)); Draw(); return; }
            if (b) { line.splice(Number(b.dataset.out), 1); Draw(); return; }
            if (!e.target.closest('[data-ok]')) return;
            const q = line.map(i => words[i]).join(' ').toLowerCase();
            if (ok.includes(q)) { g.sound('open'); onOk(); return; }
            g.wrong(); Say(body, hint(q));
        };
    });
}

// beirando szo
export function wordLock(g, { title, text, html = '', ans, btn = 'Open the lock', bad, onOk }) {
    g.panel(title, `${En(text)}${html}<form class="esc-word"><input class="form-control" maxlength="${ans.length + 4}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="A jelszó"><button class="btn btn-lp">${btn}</button></form>${MSG}`, body => {
        body.querySelector('form').onsubmit = e => {
            e.preventDefault();
            if (body.querySelector('input').value.trim().toLowerCase() === ans) { g.sound('open'); onOk(); } else { g.wrong(); Say(body, bad); }
        };
    });
}

// parbeszed: turns: [{ who, text, opts: [valasz, ...], ok: index, bad: uzenet }]; rossz valasznal elolrol kezdodik
export function dialog(g, { title, intro, turns, onOk }) {
    let at = 0;
    const Turn = (note = '') => {
        const t = turns[at];
        g.panel(title, `${at ? '' : En(intro)}<p class="esc-lion" lang="en">“${esc(t.text)}”</p><div class="esc-opts">${t.opts.map((o, i) => `<button data-a="${i}">${esc(o)}</button>`).join('')}</div>${MSG}`, body => {
            Say(body, note);
            body.onclick = e => {
                const b = e.target.closest('[data-a]'); if (!b) return;
                if (Number(b.dataset.a) !== t.ok) { g.wrong(); at = 0; Turn(t.bad); return; }
                g.sound('tap'); at++;
                if (at < turns.length) Turn(); else onOk();
            };
        });
    };
    Turn();
}

// a nyitott ajto utan rovid szunet, majd a zarokepernyo
export function leave(g, text) { g.close(); g.flag('open'); g.cap(text); setTimeout(() => { if (g.root.isConnected) g.finish(); }, 1700); }
