// Megnyitott oldalak naplozasa: ki mit nyitott meg, es mennyi ideig hasznalta (Admin > Tevekenysegnaplo).
// Az utvalaszto hivja: pageLeft(ut) mielott uj oldalt rajzol, pageOpened(ut, nev) amikor az oldal megjelent.
// Csak a hasznalat ideje szamit: a hatterben levo lap es a magara hagyott gep nem.
import * as store from './store.js';

const STEP_S = 1;
const IDLE_MS = 5 * 60e3;       // ennyi mozdulatlansag utan mar nem szamoljuk
let open = null;                // { path, user, id: Promise, seconds, sent }
let touched = Date.now();

function SendTime(page) {
    if (!page || page.seconds === page.sent) return;
    page.sent = page.seconds;
    page.id.then(id => id && store.pageTime(id, page.sent));
}

export function pageLeft(nextPath) {
    if (!open || (open.path === nextPath && open.user === store.currentUser()?.id)) return;
    SendTime(open);
    open = null;
}

export function pageOpened(path, name) {
    const user = store.currentUser()?.id;
    if (!user || open) return;      // ugyanazt az oldalt rajzoltuk ujra
    touched = Date.now();
    open = { path, user, id: store.pageOpen(path, name), seconds: 0, sent: 0 };
}

export function initPageLog() {
    const touch = () => { touched = Date.now(); };
    for (const ev of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchmove', 'lp:touch']) window.addEventListener(ev, touch, { capture: true, passive: true });
    document.addEventListener('lp:alive', touch);       // felolvasas, hangfelvetel, AI-valasz
    document.addEventListener('visibilitychange', () => { if (document.hidden) SendTime(open); });
    setInterval(() => { if (open && !document.hidden && Date.now() - touched < IDLE_MS) open.seconds += STEP_S; }, STEP_S * 1000);
}
