// A belepett diak csomagjai: melyik nyelvtani tema az ove, es mit irunk ki egy zarolt reszen. A szabalyok: packages.js
import * as store from './store.js';
import { esc } from './ui.js';
import { STEPS } from './data/course.js';
import { partNode, plansWith, priceOf, priceRange, stepsOfGram, termsOf, topicInPlans, topicKey } from './packages.js';

export function myTopic(step) { const { app, mine } = store.settingsNow(); return topicInPlans(step, store.currentUser(), app, mine); }
export const myGram = (gram) => stepsOfGram(gram).some(myTopic);
export const mySteps = () => STEPS.filter(s => myTopic(s.id));

// key: a zarolt resz a faban ('f:books', 'g:pp')
export function lockedHtml(key, back = '#/') {
    const inside = plansWith(key, store.settingsNow().app).map(p => `<b>${esc(p.name)}</b>${termsOf(p).some(([n]) => priceOf(p, n)) ? ` (${priceRange(p)})` : ''}`);
    return `<div class="lp-box"><h2 class="h5"><i class="fa-solid fa-lock me-2" aria-hidden="true"></i>${esc(partNode(key)?.label || 'Ez a rész')}: nincs a csomagodban</h2>
        <p>${inside.length ? `Ebben a csomagban van benne: ${inside.join(', ')}.` : 'Ez a rész most egyik csomagban sincs benne.'} Ha szeretnéd megkapni, írj nekünk.</p>
        <a class="btn btn-ink" href="#/contact">Írok nektek</a> <a class="btn btn-outline-secondary" href="${back}">Vissza</a></div>`;
}
// igaz, ha a tema zarolt; ekkor a helyen mar az uzenet all
export function topicLocked(main, step, back) {
    if (myTopic(step)) return false;
    main.innerHTML = `<div class="lp-page">${lockedHtml(topicKey(step), back)}</div>`;
    return true;
}
// ugyanez felugro ablakban, ha a lap maga nem zarolt (pl. a nagy tabla egy masik igeideje)
export function lockedNotice(key) {
    const d = document.createElement('dialog');
    d.className = 'grp-locked';
    d.innerHTML = `<button type="button" class="btn-close" aria-label="Bezárás"></button>${lockedHtml(key)}`;
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.btn-close, a')) d.close(); });
    d.addEventListener('close', () => d.remove());
    document.body.append(d);
    d.showModal();
}
