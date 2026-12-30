// Mondatok leírása egymás után: látom és leírom, csak a kezdőbetűket látom, végül csak a magyart.
// Hiba után: az ok, a két mondat egymás alatt, majd ugyanaz a mondat más szavakkal, és csak utána megyünk tovább.
import { esc } from '../ui.js';
import { ownWords } from '../ownwords.js';
import { compareHtml } from '../sentencediff.js';
import { sentenceMistake, firstLetters } from '../lettercheck.js';
import { sentenceById, plain } from '../data/letterkit/sentences.js';
import { countWritten } from '../letterkitprogress.js';
import { randomItem } from '../util.js';

export const ROUNDS = [
    { id: 'copy', name: 'Látom', lead: 'Másold le a mondatot. Közben figyeld, hogyan épül fel.' },
    { id: 'start', name: 'Csak a kezdőbetűk', lead: 'Csak a szavak első betűjét látod. A többit te írod.' },
    { id: 'none', name: 'Fejből', lead: 'Csak a magyar mondatot látod. Írd le angolul!' },
];

// lines: [alapmondat, angolul, magyarul]; others(id, angol): ugyanaz más szavakkal; onLine(k): a k. sor kész; done(hibák száma); start: hányadik sornál kezdjen
export function mountWriter(box, { lines, round, words = '', others, onLine, done, start = 0 }) {
    let k = start, extra = null, mistakes = 0;
    const Show = () => {
        const [id, en, hu] = extra || lines[k], good = plain(en), see = extra ? 'start' : round;
        box.innerHTML = `<p class="lk-count">${extra ? 'Ugyanaz a mondat, más szavakkal' : `${k + 1} / ${lines.length}`}</p>
            <p class="lk-hu">${esc(hu)}</p>
            ${see === 'copy' ? `<p class="lk-model" lang="en">${esc(good)}</p>` : see === 'start' ? `<p class="lk-model lk-mask" lang="en">${esc(firstLetters(good))}</p>` : ''}
            ${words && see === 'none' ? `<p class="lk-words" lang="en">${esc(words)}</p>` : ''}
            <form><textarea class="form-control" rows="2" lang="en" autocapitalize="sentences" autocomplete="off" spellcheck="false" aria-label="Írd ide angolul: ${esc(hu)}"></textarea>
            <div class="lk-btns"><button class="btn btn-lp">Kész</button>${see === 'copy' ? '' : '<button type="button" class="btn btn-outline-secondary" data-peek>Megnézem</button>'}</div></form>
            <div role="status"></div>`;
        const area = box.querySelector('textarea'), status = box.querySelector('[role=status]');
        ownWords(area);
        area.focus({ preventScroll: true });
        area.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); box.querySelector('form').requestSubmit(); } });
        let peeked = false;
        box.querySelector('[data-peek]')?.addEventListener('click', () => { peeked = true; status.innerHTML = `<p class="lk-model" lang="en">${esc(good)}</p>`; area.focus(); });
        box.querySelector('form').addEventListener('submit', e => {
            e.preventDefault();
            const wrong = sentenceMistake(area.value, good), why = sentenceById(id).why;
            if (!wrong) {
                if (!peeked && see !== 'copy') countWritten(id);
                if (extra) extra = null; else onLine(k);
                return Next(true);
            }
            if (!area.value.trim()) { status.innerHTML = `<p>${esc(wrong)}</p>`; return; }
            mistakes++;
            box.querySelector('form').hidden = true;
            const more = extra ? [] : others(id, en);
            status.innerHTML = `<p class="lk-no"><b>${esc(wrong)}</b></p>${compareHtml(area.value.trim(), good, 'en', true)}<p data-hear>${esc(why)}</p>
                <button type="button" class="btn btn-lp">${more.length ? 'Megpróbálom más szavakkal' : 'Tovább'}</button>`;
            const go = status.querySelector('button');
            go.focus({ preventScroll: true });
            go.addEventListener('click', () => { if (!extra) onLine(k); extra = more.length ? randomItem(more) : null; Next(!extra); });
        });
    };
    const Next = (forward) => {
        if (forward && !extra) k++;
        if (k < lines.length) Show(); else done(mistakes);
    };
    Show();
}
