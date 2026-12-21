// Módosítás gomb zárral (mint a céges PLM-ben): egy űrlap alapból csak olvasható. A Módosítás gomb lefoglalja
// (10 perces zár, visszaszámlálóval), ilyenkor más nem szerkesztheti; a mezők szerkeszthetők, és megjelenik a
// Mentés és a Mégse. Csak a Mentés ment. Amíg dolgozol, a zár magától hosszabbodik; ha lejár, a változás elvész.
// Minden lépés (megkezdve, mentve, elvetve, lejárt, félbehagyva) bekerül a tevékenységnaplóba.
//
// modifyGate(doboz, { resource: 'settings.ai', label: 'AI-keretek', onSave: async () => {...}, onCancel: () => újrarajzolás })
//  - onSave: ment; ha hibát dob, a szerkesztés nyitva marad, a hiba a naplóba kerül
//  - a dobozon belül a [data-free] elemek (pl. keresőmező) mindig használhatók
import * as store from './store.js';
import { esc, toast } from './ui.js';

const CTRL = 'input, select, textarea, button';
const MINUTES = 10;
const live = new Set(); // éppen szerkesztett űrlapok

window.addEventListener('beforeunload', (e) => {
    if ([...live].some(g => g.box.isConnected && g.dirty)) { e.preventDefault(); e.returnValue = ''; }
});
window.addEventListener('pagehide', () => { [...live].forEach(g => g.end(g.dirty ? 'leave' : 'cancel')); });
window.addEventListener('hashchange', () => {
    [...live].forEach(g => {
        if (g.dirty) toast(`A(z) „${g.label}” módosítása nem lett elmentve.`, 4000);
        g.end(g.dirty ? 'leave' : 'cancel');
    });
});

const Mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const Hm = (t) => t ? new Date(t).toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' }) : '';

export function modifyGate(box, { resource, label = 'Űrlap', onSave, onCancel = null, onStart = null, onEnd = null } = {}) {
    if (!box || box.dataset.gated) return null;
    box.dataset.gated = '1';
    const Lbl = () => (typeof label === 'function' ? label() : label);
    const g = { box, label: Lbl(), editing: false, dirty: false, until: 0, busy: false, lastInput: 0, timer: null, res: '' };
    const bar = document.createElement('div');
    bar.className = 'lp-modbar';
    const head = box.querySelector(':scope > h3, :scope > .h6, :scope > h2');
    if (head) head.after(bar); else box.prepend(bar);

    const Controls = () => [...box.querySelectorAll(CTRL)].filter(el => !bar.contains(el) && !el.closest('[data-free]'));
    const Apply = () => {
        Controls().forEach(el => {
            if (!g.editing) { if (!el.disabled) { el.disabled = true; el.dataset.lpRo = '1'; } }
            else if (el.dataset.lpRo) { el.disabled = false; delete el.dataset.lpRo; }
        });
        box.classList.toggle('lp-readonly', !g.editing);
        box.classList.toggle('lp-editing', g.editing);
    };
    const Left = () => Math.max(0, Math.round((g.until - Date.now()) / 1000));
    const Draw = (note = '') => {
        bar.innerHTML = g.editing
            ? `<span class="lp-modclock ${Left() < 60 ? 'text-danger' : ''}" title="Eddig a tiéd a szerkesztés; amíg dolgozol, magától hosszabbodik"><i class="fa-solid fa-lock me-1"></i><span data-clock>${Mmss(Left())}</span></span>
               <button type="button" class="btn btn-sm btn-dark" data-mod="save" ${g.busy ? 'disabled' : ''}><i class="fa-solid fa-floppy-disk me-1"></i>Mentés</button>
               <button type="button" class="btn btn-sm btn-dark" data-mod="cancel" ${g.busy ? 'disabled' : ''}><i class="fa-solid fa-right-from-bracket me-1"></i>Mégse</button>`
            : `${note}<button type="button" class="btn btn-sm btn-dark" data-mod="edit" ${g.busy ? 'disabled' : ''}><i class="fa-solid fa-wrench me-1"></i>Módosítás</button>`;
    };
    const Tick = async () => {
        if (!g.editing) return;
        if (!box.isConnected) { g.end(g.dirty ? 'leave' : 'cancel'); return; }
        const left = Left();
        if (left <= 0) {
            toast(`Lejárt a szerkesztési idő: a(z) „${g.label}” változásai nem lettek elmentve.`, 5000);
            g.end('expired');
            if (onCancel) onCancel(); else { Draw(); Apply(); }
            return;
        }
        const c = bar.querySelector('[data-clock]');
        if (c) { c.textContent = Mmss(left); c.parentElement.classList.toggle('text-danger', left < 60); }
        // amíg dolgozik (az utolsó 2 percben gépelt / kattintott), 5 perc alatt meghosszabbítjuk
        if (left < 300 && Date.now() - g.lastInput < 120e3 && !g.extending) {
            g.extending = true;
            try { const r = await store.lockTake(g.res, g.label, MINUTES); if (r?.ok) g.until = Date.parse(r.until) || Date.now() + MINUTES * 60e3; } catch (e) { /* */ }
            g.extending = false;
        }
    };
    g.end = (how) => {
        if (!g.editing) return;
        g.editing = false; live.delete(g); clearInterval(g.timer);
        store.lockRelease(g.res, how, g.label);
        if (onEnd) onEnd(how);
    };
    g.start = async () => {
        g.res = typeof resource === 'function' ? resource() : resource;
        g.label = Lbl();
        if (!g.res) return;
        g.busy = true; Draw();
        let r;
        try { r = await store.lockTake(g.res, g.label, MINUTES); }
        catch (e) { g.busy = false; Draw(); toast('Nem sikerült lefoglalni: ' + e.message, 5000); return; }
        g.busy = false;
        if (!r?.ok) {
            const who = r?.user_name || 'Valaki más';
            Draw(`<span class="small text-danger"><i class="fa-solid fa-lock me-1"></i>${esc(who)} szerkeszti${r?.until ? ` (legkésőbb ${esc(Hm(r.until))}-ig)` : ''}</span>`);
            toast(`${who} éppen szerkeszti. Próbáld újra, ha végzett${r?.until ? ` (legkésőbb ${Hm(r.until)})` : ''}.`, 5000);
            return;
        }
        g.until = Date.parse(r.until) || Date.now() + MINUTES * 60e3;
        g.editing = true; g.dirty = false; g.lastInput = Date.now(); live.add(g);
        if (onStart) onStart();
        Draw(); Apply();
        g.timer = setInterval(Tick, 1000);
        Controls().find(el => !el.disabled && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName))?.focus();
    };
    g.save = async () => {
        if (!g.editing || g.busy) return;
        g.busy = true; Draw();
        try {
            await onSave();
            g.busy = false;
            g.end('save');
        } catch (e) {
            g.busy = false; Draw();
            const msg = e?.message || String(e);
            toast(msg, 5000);
            store.logFail('szerkesztes', 'Mentés nem sikerült', g.label, msg);
        }
    };
    bar.addEventListener('click', (e) => {
        const b = e.target.closest('[data-mod]');
        if (!b) return;
        if (b.dataset.mod === 'edit') g.start();
        else if (b.dataset.mod === 'save') g.save();
        else { g.end('cancel'); if (onCancel) onCancel(); else { Draw(); Apply(); } }
    });
    const Touch = (e) => { if (g.editing && !bar.contains(e.target)) { g.dirty = true; g.lastInput = Date.now(); } };
    box.addEventListener('input', Touch);
    box.addEventListener('change', Touch);
    box.addEventListener('click', (e) => { if (g.editing && !bar.contains(e.target)) g.lastInput = Date.now(); });
    // a dobozban utólag megjelenő mezők (pl. felhasználó kiválasztása után) is zárva legyenek
    new MutationObserver(() => { if (!g.editing) Apply(); }).observe(box, { childList: true, subtree: true });
    Draw(); Apply();
    return g;
}
