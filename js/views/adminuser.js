// Egy felhasznalo adatlapja az Admin oldalon: gepen oldalt, telefonon alulrol nyilik.
// Szerepkor, szint, tanar: Modositas gombbal, zarral (js/modify.js). Kitiltas es torles: kulon gombok, azonnal ervenyesek.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { LEVELS } from '../data/content.js';
import { modifyGate } from '../modify.js';
import { ROLE_HU, userPicker } from '../userpicker.js';

export const BAN_DAYS = [[1, '1 nap'], [3, '3 nap'], [5, '5 nap'], [10, '10 nap'], [30, '1 hónap'], [36500, 'Visszavonásig']];

export function seenText(at) {
    if (!at) return '–';
    const day = store.localDay(new Date(at));
    return day === store.localDay() ? 'ma' : day === store.localDay(new Date(Date.now() - 864e5)) ? 'tegnap' : new Date(at).toLocaleDateString('hu-HU');
}

// megerosito ablak; typed: be is kell irni, hogy TÖRLÉS. Igaz, ha megerositette.
export function confirmAction({ title, text, button, people = [], typed = false }) {
    return new Promise((resolve) => {
        const d = document.createElement('dialog');
        const names = people.slice(0, 8).map(u => esc(u.full_name || u.email)).join(', ') + (people.length > 8 ? ` és még ${people.length - 8}` : '');
        d.className = 'adm-ask';
        d.innerHTML = `<form method="dialog"><h3>${esc(title)}</h3>${names ? `<p><b>${names}</b></p>` : ''}<p>${esc(text)}</p>
            ${typed ? '<label class="small">Írd be, hogy <b>TÖRLÉS</b>:<input class="form-control" data-typed autocomplete="off"></label>' : ''}
            <div><button class="btn btn-outline-secondary" value="no">Mégse</button><button class="btn btn-danger" value="yes" ${typed ? 'disabled' : ''}>${esc(button)}</button></div></form>`;
        d.querySelector('[data-typed]')?.addEventListener('input', (e) => { d.querySelector('[value=yes]').disabled = e.target.value.trim().toUpperCase() !== 'TÖRLÉS'; });
        d.addEventListener('close', () => { d.remove(); resolve(d.returnValue === 'yes'); });
        document.body.append(d);
        d.showModal();
    });
}

const Form = (u, self) => `<div class="adm-form" id="lp_au_form"><h3>Adatok</h3>
    <label>Szerepkör<select class="form-select" data-f="role" ${self ? 'data-free disabled title="A saját szerepkörödet nem veheted el"' : ''}>${Object.entries(ROLE_HU).map(([v, name]) => `<option value="${v}" ${u.role === v ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
    <label>Szint<select class="form-select" data-f="level">${LEVELS.map(l => `<option ${u.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    ${u.role === 'student' ? `<div class="wide"><span>Tanár: <b data-tname>${esc(u.teacher_name || 'nincs')}</b></span><div data-tpick></div></div>
    <label class="wide check"><input type="checkbox" class="form-check-input" data-f="only_assigned" ${u.only_assigned ? 'checked' : ''}> Csak a kiosztott leckéket látja</label>` : ''}</div>`;

const Ban = (u) => `<section><h3>Kitiltás</h3>${u.banned_until
    ? `<p class="adm-ban"><i class="fa-solid fa-ban"></i> Kitiltva ${esc(store.banText(u.banned_until))}</p><button type="button" class="btn btn-outline-secondary" data-unban>Feloldom a kitiltást</button>`
    : `<p class="small text-muted">Addig nem tud belépni, és látja, meddig tart. Az adatai megmaradnak.</p>
        <div class="adm-days" role="radiogroup" aria-label="Meddig">${BAN_DAYS.map(([d, name]) => `<label><input type="radio" class="btn-check" name="lp_ban" value="${d}" ${d === 3 ? 'checked' : ''}><span>${name}</span></label>`).join('')}</div>
        <input class="form-control" data-reason maxlength="300" placeholder="Miért? (nem kötelező, csak a naplóban látszik)" aria-label="A kitiltás oka">
        <button type="button" class="btn btn-lp" data-ban>Kitiltom</button>`}</section>`;

// changed: a lista ujratoltese, ha valami valtozott
export function openUser(user, changed) {
    const u = { ...user }, self = u.id === store.currentUser().id, box = document.createElement('dialog');
    box.className = 'adm-sheet';
    box.setAttribute('aria-labelledby', 'lp_au_name');
    document.body.append(box);
    let gate = null;
    const Close = () => box.close();
    box.addEventListener('close', () => { if (gate?.dirty && gate.editing) toast('A módosítás nem lett elmentve.', 4000); gate?.end(gate.dirty ? 'leave' : 'cancel'); box.remove(); window.removeEventListener('hashchange', Close); });
    window.addEventListener('hashchange', Close);

    const Draw = () => {
        const patch = {};
        box.innerHTML = `<header><div><h2 id="lp_au_name">${esc(u.full_name || u.email)}</h2><p>${esc(u.email || '')}</p></div><button type="button" class="btn-close" data-x aria-label="Bezárás"></button></header>
            <p class="small text-muted">Regisztrált: ${new Date(u.created_at || Date.now()).toLocaleDateString('hu-HU')} · Utoljára itt: ${seenText(u.last_seen)}${u.role === 'student' ? ` · <a href="#/teacher/${esc(u.id)}">Haladása, írásai</a>` : ''}</p>
            ${Form(u, self)}
            ${u.role === 'admin' ? `<p class="small text-muted">${self ? 'Saját magadat nem tilthatod ki és nem törölheted.' : 'Admint nem lehet kitiltani vagy törölni. Előbb vedd el az admin szerepkörét.'}</p>`
                : `${Ban(u)}<section><h3>Törlés</h3><p class="small text-muted">Végleges, minden adata elvész. ${u.banned_until ? 'Törlés után ugyanezzel az e-mail címmel újra regisztrálhat, a kitiltás is megszűnik.' : 'Próbafiókokhoz való; ha csak szabályt szegett, inkább tiltsd ki.'}</p><button type="button" class="btn btn-outline-danger" data-delete>Törlöm a felhasználót</button></section>`}`;
        const form = box.querySelector('#lp_au_form'), pick = form.querySelector('[data-tpick]');
        const Mark = (el, key, value) => { patch[key] = value; el.closest('label, .wide').classList.add('lp-changed'); };
        form.addEventListener('change', (e) => { const el = e.target.closest('[data-f]'); if (el) Mark(el, el.dataset.f, el.type === 'checkbox' ? el.checked : el.value); });
        if (pick) userPicker(pick, { roles: ['teacher', 'admin'], label: 'Másik tanár keresése', none: 'Ne legyen tanára', onPick: (t) => {
            form.querySelector('[data-tname]').textContent = t ? t.full_name || t.email : 'nincs';
            Mark(pick, 'teacher_id', t?.id || null);
            pick.dispatchEvent(new Event('change', { bubbles: true }));
        } });
        gate = modifyGate(form, { resource: 'user:' + u.id, label: 'Admin › Felhasználók › ' + (u.full_name || u.email), onCancel: () => { Object.assign(u, user); Draw(); }, onSave: async () => {
            if (Object.keys(patch).length) await store.userUpdate(u.id, patch);
            toast('Mentve.');
            gate.dirty = false;
            changed();
            setTimeout(Close);      // a zar elengedese utan
        } });
    };
    // muvelet, utana bezar es ujratolt
    const Run = async (btn, work, done) => {
        btn.disabled = true;
        try { await work(); toast(done, 3500); Close(); changed(); } catch (e) { btn.disabled = false; toast(e.message, 5000); }
    };
    box.addEventListener('click', async (e) => {
        if (e.target === box || e.target.closest('[data-x]')) return Close();
        const b = e.target.closest('[data-ban], [data-unban], [data-delete]');
        if (!b) return;
        const name = u.full_name || u.email;
        if (b.matches('[data-ban]')) {
            const days = Number(box.querySelector('[name=lp_ban]:checked').value);
            Run(b, () => store.adminBan(u.id, days, box.querySelector('[data-reason]').value.trim()), `${name} kitiltva: ${BAN_DAYS.find(d => d[0] === days)[1].toLowerCase()}.`);
        } else if (b.matches('[data-unban]')) Run(b, () => store.adminBan(u.id, 0), `${name} újra beléphet.`);
        else if (await confirmAction({ title: 'Felhasználó törlése', people: [u], text: 'Minden adata végleg elvész: szavak, haladás, írások, fórumbejegyzések. Nem vonható vissza.', button: 'Végleg törlöm' })) Run(b, () => store.adminBulk([u.id], 'delete'), `${name} törölve.`);
    });
    Draw();
    box.showModal();
}
