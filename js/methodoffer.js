// A modszer bemutatoja belepve is kint van a kezdolapon: kis kep lejatszogombbal a „Ma ezt csináld” kartya mellett.
// Mindig ott marad, mert van, aki csak a regisztracio utan keresi.
import { CONFIG } from './config.js';
import { METHOD_TIME } from './data/method_time.js';

// a kiirt hossz a hangfajl tenyleges hosszabol jon, igy uj felvetel utan is igaz marad
export const methodLength = () => { const s = Math.floor(METHOD_TIME.dur); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

export const methodOfferHtml = () => `<a class="lp-mo" id="lp_method" href="#/method">
        <span class="lp-intro-pic"><div></div><span class="lp-intro-play"><i class="fa-solid fa-play"></i></span></span>
        <span class="lp-mo-txt"><b>Így működik a ${CONFIG.APP_NAME} módszer</b><span>Bemutató (${methodLength()} perc)<span class="lp-mo-more">: így épül fel az angol mondat, lépésről lépésre.</span></span></span></a>`;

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
