// Magyar tukor doboz a nyelvtani leckek aljan: hogyan mondjuk magyarul, miben mas az angol,
// es egy rovid kviz a tukorforditas-csapdakrol (melyik a jo angol mondat?).
import { esc } from '../ui.js';
import { MIRROR } from '../data/grammirror.js';
import { logActivity } from '../activity.js';
import * as store from '../store.js';

export function renderGrammarMirror(el, lessonId, tag) {
    const m = MIRROR[lessonId];
    if (!el || !m) return;
    const picks = {};
    // a ket valasz sorrendje mondatonkent mas, de leckenkent mindig ugyanaz
    const flip = m.pairs.map((p, i) => (p[0].length + i) % 2 === 1);
    el.innerHTML = `<div class="lp-mirror">
        <h3><i class="fa-solid fa-arrows-left-right me-2"></i>Magyar tükör</h3>
        <div class="lp-mirror-cols">
            <div><span class="lp-mirror-flag">🇭🇺 Magyarul</span><p>${esc(m.hu)}</p></div>
            <div><span class="lp-mirror-flag">🇬🇧 Angolul</span><p>${esc(m.en)}</p></div>
        </div>
        <div class="fw-bold mt-2 mb-1">Tükörfordítás-csapda: melyik a jó angol mondat?</div>
        ${m.pairs.map(([hu, bad, good], i) => { const opts = flip[i] ? [good, bad] : [bad, good]; return `<div class="lp-mirror-q" data-mq="${i}">
            <div class="lp-mirror-hu">„${esc(hu)}”</div>
            <div class="d-flex flex-column gap-1">${opts.map(o => `<button class="btn btn-sm btn-light text-start lp-en" data-mo="${esc(o)}">${esc(o)}</button>`).join('')}</div>
            <div class="lp-mirror-why small mt-1"></div></div>`; }).join('')}
    </div>`;
    el.querySelectorAll('[data-mq]').forEach(box => {
        const i = Number(box.dataset.mq), [, bad, good, why] = m.pairs[i];
        box.querySelectorAll('[data-mo]').forEach(b => b.addEventListener('click', () => {
            if (picks[i] != null) return;
            const ok = b.dataset.mo === good;
            picks[i] = ok;
            box.querySelectorAll('[data-mo]').forEach(x => { x.disabled = true; x.classList.toggle('btn-success', x.dataset.mo === good); x.classList.toggle('btn-danger', x.dataset.mo === b.dataset.mo && !ok); x.classList.remove('btn-light'); });
            box.querySelector('.lp-mirror-why').innerHTML = `${ok ? '✓ ' : '✗ Tükörfordítás! '}${esc(why)}`;
            if (!ok) store.mistakeAdd({ category: tag || 'magyaros', wrong: bad, correct: good, note: `${m.pairs[i][0]} – ${why}` }).catch(() => {});
            if (Object.keys(picks).length === m.pairs.length) logActivity('grammar', 2);
        }));
    });
}
