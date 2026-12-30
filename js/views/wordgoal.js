// „Hol tartasz a célodhoz képest?”: a doboz az 5 perces kör oldalán (quick.js) és a próbavizsga ajánlása a napi szavak végén (dailywords.js).
import * as store from '../store.js';
import { featureOn } from '../features.js';
import { esc } from '../ui.js';
import { READY, aiAnalysis, goalState } from '../wordgoal.js';

const num = (n) => n.toLocaleString('hu-HU');
const Allowed = (id) => { const { app, mine } = store.settingsNow(); return featureOn(id, store.currentUser(), app, mine); };
const row = (name, text, pct, href) => `<li><a href="${href}">${name}</a><span>${text}</span><span class="vt-bar" aria-hidden="true"><i style="width:${Math.min(100, pct)}%"></i></span></li>`;

export function examOfferHtml({ goal, offer }) {
    if (!offer || !Allowed('exams')) return '';
    return `<div class="wp-offer"><p><b>${goal.talk ? 'Vizsgát nem kértél, de már van értelme kipróbálni magad! 😃' : 'Már van értelme kipróbálnod egy próbavizsgát! 😃'}</b>
        A szavaid, a nyelvtanod és az írásod is elég jól áll hozzá. Nézd meg, mit érnél el ma ${offer.level === 'B2' ? 'egy középfokon (B2)' : 'egy alapfokon (B1)'}.</p>
        <a class="btn btn-lp" href="#/exam/${offer.exam.id}">${esc(offer.exam.title)}</a></div>`;
}
// ennyi szót tud helyesen, és ennyi kell a céljához
export const wordsLine = ({ goal, now }) => `<b>${num(now.right)}</b> szót tudsz helyesen a szükséges <b>${num(now.need)}</b> közül (${goal.talk ? 'a hétköznapi társalgáshoz' : esc(goal.level === 'B2' ? 'középfok, B2' : 'alapfok, B1')})`;

export async function goalBoxHtml() {
    const state = await goalState(store.currentUser()), { goal, own, now, offer } = state;
    const html = `<section class="lp-box wp-status"><h2>Hol tartasz a célodhoz képest?</h2>
        <p>A célod: <b>${esc(goal.name)}</b>. <a href="#/start">Módosítom</a></p>
        <ul>${own ? row(`Szavak a célodhoz: ${esc(own.name)}`, `${num(own.right)} helyes, ${num(own.total)} kell`, own.right / own.total * 100, '#/quick/3') : ''}
            ${row(own ? 'Általános szavak' : 'Szavak', `${num(now.right)} helyes, ${num(now.need)} kell`, now.words, '#/quick/3')}
            ${Allowed('course') ? row('Nyelvtan', `${now.grammar}%`, now.grammar, '#/course') : ''}
            ${Allowed('letterkit') ? row('Levélírás', now.letters ? `${now.letters} megírva` : 'még nincs', now.letters * 50, '#/letterkit') : ''}</ul>
        ${examOfferHtml(state) || (goal.talk ? '<p>Ezekkel a szavakkal a hétköznapi társalgás már megy. Vizsgát nem sürgetünk, de szólunk, ha már menne.</p>'
            : `<p>Ha a szavak és a nyelvtan is ${READY}% fölött van, és írtál két levelet, ajánlunk egy próbavizsgát.</p>`)}
        ${Allowed('ai') && !store.isDemo() ? '<button type="button" class="btn btn-ink" id="wp_ai">Az AI elemezze, mi van még hátra</button><div id="wp_ai_text" aria-live="polite"></div>' : ''}</section>`;
    return { html, state };
}
export function bindGoalBox(main, state) {
    const button = main.querySelector('#wp_ai'), box = main.querySelector('#wp_ai_text');
    button?.addEventListener('click', async () => {
        button.disabled = true;
        box.innerHTML = '<p class="text-muted mt-3">Átnézem az eredményeidet…</p>';
        try { box.innerHTML = `<div class="lp-tip mt-3">${(await aiAnalysis(state, store.currentUser())).split(/\n+/).map(p => `<p>${esc(p)}</p>`).join('')}</div>`; button.hidden = true; }
        catch (e) { box.innerHTML = `<p class="mt-3">${esc(e.message)}</p>`; button.disabled = false; }
    });
}
