// A Hallas oldal doboza: az adott szint hallasvizsgai vizsgankent, a diak sajat vizsgaja elol.
import { esc } from '../ui.js';
import { setsOfLevel } from '../data/listenexam/sets.js';
import { passRule } from '../data/exams.js';

export function examBox(level, score, user) {
    const mine = user?.goal?.family;
    const rows = setsOfLevel(level).sort((a, b) => (b.family === mine) - (a.family === mine));
    if (!rows.length) return '';
    const button = (family, id, i) => {
        const done = score.get(id), pass = done >= passRule({ exam: family, level }).total;
        return `<a class="btn btn-sm ${done == null ? 'btn-lp' : pass ? 'btn-success' : 'btn-ink'}" href="#/listening/${id}">${i + 1}. hallásvizsga${done != null ? ` · ${done}%` : ''}</a>`;
    };
    return `<div class="lp-box"><h3><i class="fa-solid fa-award me-2"></i>Hallásvizsga, mint az igazi</h3>
        <p class="small text-muted mb-2">Csak a hallás rész, a vizsgád felépítésével. Előbb elolvasod a kérdéseket, a felvétel kétszer szól, megállítani és lassítani nem lehet.</p>
        ${rows.map(r => `<div class="lp-le-row"><b>${esc(r.family)}${r.family === mine ? ' <span class="badge text-bg-light">a te vizsgád</span>' : ''}</b>
            <span class="small text-muted">${r.parts} rész · ${r.questions} kérdés</span>
            <div class="d-flex flex-wrap gap-1">${r.sets.map((id, i) => button(r.family, id, i)).join('')}</div></div>`).join('')}</div>`;
}
