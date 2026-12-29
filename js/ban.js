// Kitiltott felhasznalo (Admin > Felhasznalok > Kitiltas): ha nyitva van nala az oldal vagy az app, kileptetjuk, es megmondjuk, meddig tart.
// A tiltast a szerver tartatja be (supabase/felhasznalok.sql), ez csak az uzenet. A belepo oldal hibauzenetet a store.js signIn adja.
import * as store from './store.js';
import { CONFIG } from './config.js';
import { esc } from './ui.js';

const CHECK_MS = 2 * 60e3;
let shown = false;

function ShowBan(until) {
    if (shown) return;
    shown = true;
    const mail = CONFIG.CONTACT_EMAIL, box = document.createElement('dialog');
    box.className = 'lp-idle warn';
    box.setAttribute('aria-labelledby', 'lp_ban_h');
    box.innerHTML = `<div class="lp-idle-box"><h3 id="lp_ban_h"><i class="fa-solid fa-ban text-danger me-2"></i>A fiókod ki van tiltva</h3>
        <p>Az admin kitiltotta a fiókodat <b>${esc(store.banText(until))}</b>. ${store.banText(until) === 'visszavonásig' ? '' : 'Utána újra beléphetsz, és ott folytathatod, ahol abbahagytad.'}</p>
        ${mail ? `<p class="small text-muted">Ha szerinted tévedés történt, írj nekünk: <a href="mailto:${esc(mail)}">${esc(mail)}</a></p>` : ''}
        <button type="button" class="btn btn-lp" autofocus>Rendben</button></div>`;
    box.addEventListener('cancel', (e) => e.preventDefault());
    box.querySelector('button').addEventListener('click', () => { location.hash = '#/'; location.reload(); });
    document.body.append(box);
    box.showModal();
}

async function Check() {
    const user = store.currentUser();
    if (!user || document.hidden || !navigator.onLine) return;
    const until = await store.banCheck(user.email).catch(() => null);
    if (!until) return;
    store.dropSession();
    ShowBan(until);
}

// az oldal inditasakor derult ki (js/store.js init)
document.addEventListener('lp:banned', (e) => ShowBan(e.detail));

export function initBan() {
    setInterval(Check, CHECK_MS);
    document.addEventListener('visibilitychange', Check);
}
