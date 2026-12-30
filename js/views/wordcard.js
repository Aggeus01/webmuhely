// Egy szó bemutatása mondatban: a szókártya és a válasz utáni magyarázat. A napi szavak (dailywords.js) és az 5-10 perces kör (quick.js) közös része.
import { esc } from '../ui.js';
import { Blank } from './vocab.js';

export const Say = (en) => `<button type="button" class="lp-qk-say" data-say="${esc(en)}" aria-label="Meghallgatom"><i class="fa-solid fa-volume-high"></i></button>`;
export const En = (html, tag = 'b') => `<${tag} class="lp-en" lang="en">${html}</${tag}>`;
// miért így van: egy helyen dől el, milyen nyelven jelenik meg a magyarázat
const reason = (w) => w.why || '';
// a példamondat, benne kiemelve a szó
export function marked(w) {
    const gap = w.gap || Blank(w);
    return gap ? esc(gap.text).replace('_____', () => `<mark>${esc(gap.hit)}</mark>`) : esc(w.ex);
}

export const cardHtml = (w) => `<p class="lp-qk-over">Új szó</p>${reason(w) || !w.emoji ? '' : `<div class="lp-qk-emoji">${w.emoji}</div>`}<h2 class="lp-en" lang="en">${esc(w.en)} ${Say(w.en)}</h2>
    <p class="lp-phon">${esc(w.ph)}</p><p class="lp-qk-hu">${esc(w.hu)}</p>
    ${w.ex ? `<p class="lp-qk-ex">${En(marked(w), 'span')} ${Say(w.ex)}${w.exHu ? `<br><small>${esc(w.exHu)}</small>` : ''}</p>` : ''}
    ${reason(w) ? `<p class="wp-why"><b>Miért így?</b> ${esc(reason(w))}</p>` : ''}
    ${w.mates ? `<ul class="wp-mates" aria-label="Így szokott állni">${w.mates.map(([en, hu]) => `<li>${En(esc(en))}<span>${esc(hu)}</span></li>`).join('')}</ul>` : ''}`;

export const aboutWord = (w) => `${En(esc(w.en))} <span class="lp-phon">${esc(w.ph)}</span> = ${esc(w.hu)}${w.ex ? `<div>${En(marked(w), 'span')}${w.exHu ? `<br><small>${esc(w.exHu)}</small>` : ''}</div>` : ''}${reason(w) ? `<div class="wp-why">${esc(reason(w))}</div>` : ''}`;
