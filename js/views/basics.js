// Alapok gyorsan (#/course/basics): a meglevo tudas atnezese a modszerrel, 3 alkalom alatt. A szintfelmero ajanlja masodik utkent.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { methodOfferHtml, methodOfferStart } from '../methodoffer.js';
import { BASICS, nextBasics } from '../data/basics.js';
import { lastPlacement, choosePath } from '../placement.js';
import { eqState, eqDone } from './equation.js';

export async function viewBasics(main) {
    setAiContext('Alapok gyorsan, 3 alkalom alatt', BASICS.map(b => `${b.title}. ${b.about}`).join(' '));
    const user = store.currentUser();
    const state = await eqState();
    const Done = e => eqDone(state, e);
    const next = nextBasics(Done);
    const begun = BASICS.some(b => b.steps.some(e => state[e.id]));
    const placed = lastPlacement(user);
    main.innerHTML = `<div class="lp-page lp-gr">
        <h1>Alapok gyorsan, 3 alkalom alatt</h1>
        <p class="lp-gr-lead">Amit már tudsz, most a helyére kerül. Ugyanazokat az igeidőket nézzük át, de egyetlen egyenletként, így olyan összefüggést is láthatsz, amit eddig nem mondtak el.</p>
        ${next ? `<a class="btn btn-lp btn-lg mb-3" href="#/course/${next.id}"><i class="fa-solid fa-play me-2"></i>${begun ? 'Folytatom' : 'Kezdjük'}: ${esc(next.title)}</a>`
            : `<p class="lp-tip"><b>Végeztél az alapokkal!</b> ${placed?.start ? `Innen a szinteden folytasd: <a href="#/course/${placed.start}">a neked ajánlott gyakorló</a>.` : 'Folytasd a <a href="#/course">nyelvtani gyakorlókkal</a>.'}</p>`}
        ${begun ? '' : methodOfferHtml()}
        ${BASICS.map(b => `<section class="mt-3"><h2>${esc(b.title)}</h2><p class="lp-gr-p">${esc(b.about)}</p>
            <ul class="co-list">${b.steps.map(e => `<li class="${Done(e) ? 'done' : e === next ? 'now' : ''}"><a href="#/course/${e.id}"><span class="t">${esc(e.title)}</span>
                <span class="s">${Done(e) ? '<i class="fa-solid fa-check me-1" aria-hidden="true"></i>Kész' : e === next ? 'Itt tartasz' : ''}</span></a></li>`).join('')}</ul></section>`).join('')}
        <p class="lp-gr-p mt-3">Csak rá szeretnél nézni valamire? <a href="#/summary">Nyelvtan röviden, egy lapon</a>.</p></div>`;
    if (!begun) methodOfferStart();
    // ha minden megvan, a napi terv innentol a szintfelmeron ajanlott leckevel megy tovabb
    if (!next && placed?.path === 'basics') choosePath(user, 'level');
}
