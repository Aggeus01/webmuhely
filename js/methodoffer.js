// A modszer bemutatoja belepve is feltuno helyen: nagy kep lejatszogombbal a kezdolap tetejen es az elso kerdesek utan.
// Aki mar vegignezte (method.js jegyzi fel), annak kisebb kartya lesz belole, de sosem tunik el.
import { CONFIG } from './config.js';

export const methodOfferHtml = () => {
    const n = CONFIG.APP_NAME, seen = localStorage.getItem('lp_method_seen');
    return `<a class="lp-mo ${seen ? 'seen' : ''}" id="lp_method" href="#/method">
        <span class="lp-mo-txt"><span class="lp-mo-over">${seen ? 'Bármikor újranézheted' : 'Ezzel kezdd!'}</span>
            <b>${seen ? `A ${n} módszer bemutatása` : `Nézd meg, hogyan működik a ${n} módszer!`}</b>
            <span class="lp-mo-sub">${seen ? '2 és fél perc, és újra összeáll az egész rendszer.' : '2 és fél perc alatt megérted, hogyan épül fel az angol mondat. Utána minden lecke könnyebb lesz.'}</span>
            <span class="btn btn-light"><i class="fa-solid fa-play me-2"></i>${seen ? 'Megnézem újra' : 'Megnézem a bemutatót'}</span></span>
        <span class="lp-intro-pic"><div></div><span class="lp-intro-play"><i class="fa-solid fa-play"></i></span></span>
    </a>`;
};

// a kep es a hang kulon toltodik, hogy a kezdolap ne varjon ra; a hangot a kattintasban kell elinditani
export function methodOfferStart() {
    const a = document.getElementById('lp_method');
    if (!a) return;
    Promise.all([import('./methodstage.js'), import('./views/method.js')]).then(([st, me]) => {
        if (!a.isConnected) return;
        a.addEventListener('click', () => me.armMethod());
        st.createStage(a.querySelector('.lp-intro-pic > div'), { poster: true }).render(st.T('c4') + 0.6);
    }).catch(e => console.error(e));
}
