// Az Admin kozos kerete: egy cim, alatta a fulek (Felhasznalok, Keresek, Kerdesek a tanarnak, Beallitasok, Naplo, Feladatbank), es a ful tartalma.
// Minden fulnek sajat cime van (#/admin, #/support, …), ezert a regi linkek a megfelelo fulet nyitjak.
// Hasznalat: export const viewLog = inAdmin('log', drawLog); a drawLog(host) mar csak a sajat tartalmat rajzolja.
import * as store from '../store.js';
import { esc } from '../ui.js';

const TABS = [
    ['users', '#/admin', 'fa-users', 'Felhasználók', 'Felhasználók'],
    ['support', '#/support', 'fa-inbox', 'Beérkezett kérések', 'Kérések'],
    ['questions', '#/questions', 'fa-hand', 'Kérdések a tanárnak', 'Tanár'],
    ['settings', '#/settings', 'fa-sliders', 'Beállítások', 'Beállítások'],
    ['log', '#/log', 'fa-clock-rotate-left', 'Tevékenységnapló', 'Napló'],
    ['bank', '#/bank', 'fa-layer-group', 'Közös feladatbank', 'Feladatbank'],
];
let overview = null;        // az utolso ismert szamok: fulvaltaskor rogton latszanak, kozben frissulnek
const Num = (n) => Number(n).toLocaleString('hu-HU');

function DrawHead(head, current) {
    const o = overview, budget = Number(store.settingsNow().app?.ai?.budget_usd) || 0;
    const waiting = o ? { support: o.open, bank: Object.values(o.pending).reduce((a, n) => a + n, 0) } : {};
    // a feladatbank azt a tipust nyitja, amelyikben a legtobb anyag var jovahagyasra
    const [kind] = Object.entries(o?.pending || {}).sort((a, b) => b[1] - a[1])[0] || [];
    head.innerHTML = `<div class="adm-title"><h1>Admin</h1>${o ? `<p><b>${Num(o.users)}</b> felhasználó · ma <b>${Num(o.today)}</b> aktív${o.banned ? ` · <b>${Num(o.banned)}</b> kitiltva` : ''} · e havi AI-költség <b>$${Number(o.ai_cost).toFixed(2)}</b>${budget ? ` / $${budget}` : ''}</p>` : ''}</div>
        <nav class="adm-tabs" aria-label="Admin részei">${TABS.map(([id, href, icon, name, short]) => `<a href="${id === 'bank' && kind ? `${href}/${esc(kind)}` : href}" ${id === current ? 'aria-current="page"' : ''}>
            <i class="fa-solid ${icon}"></i><span class="long">${name}${id === 'users' && o ? ` (${Num(o.users)})` : ''}</span><span class="short">${short}</span>${waiting[id] ? `<em title="Teendő">${waiting[id] > 99 ? '99+' : waiting[id]}</em>` : ''}</a>`).join('')}</nav>`;
}

// friss szamok a fejben (pl. torles utan is ezt hivjuk)
export async function refreshAdminHead() {
    const head = document.querySelector('.adm-head');
    if (!head) return;
    try { overview = await store.adminOverview(); } catch (e) { return; }       // a hibat a Felhasznalok ful irja ki
    if (head.isConnected) DrawHead(head, head.dataset.tab);
}

export const inAdmin = (tab, draw) => (main, ...args) => {
    if (store.currentUser()?.role !== 'admin') return draw(main, ...args);      // pl. a feladatbank a diakoknak is megvan
    main.innerHTML = `<div class="adm"><header class="adm-head" data-tab="${tab}"></header><div class="adm-body"></div></div>`;
    DrawHead(main.querySelector('.adm-head'), tab);
    refreshAdminHead();
    return draw(main.querySelector('.adm-body'), ...args);
};
