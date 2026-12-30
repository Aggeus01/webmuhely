// „Mi a célod?” annak, aki még a kérdés előtt adta meg a célját: egyszer felajánljuk a kezdőlapon és a szavaknál, aztán nem zavarjuk többet.
import { needsWhy, activeGoal } from '../goal.js';
import * as store from '../store.js';

export const goalAskHtml = () => !needsWhy(store.currentUser()) ? '' : `<section class="lp-box wp-ask"><p><b>Mi a célod az angollal?</b>
    Társalgás, utazás, munka vagy nyelvvizsga? Ha elmondod, a szavaid is ahhoz igazodnak.</p>
    <a class="btn btn-lp" href="#/start">Elmondom</a><button type="button" class="btn btn-link" data-goal-later>Most nem</button></section>`;

export const goalAsked = () => { const goal = activeGoal(store.currentUser()); return goal && !goal.why ? store.goalSave({ ...goal, why_asked: true }) : null; };
export function bindGoalAsk(main) {
    main.querySelector('[data-goal-later]')?.addEventListener('click', async (e) => { e.target.closest('.wp-ask').remove(); await goalAsked(); });
}
