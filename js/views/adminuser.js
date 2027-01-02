// Egy felhasznalo adatlapja az Admin oldalon: gepen oldalt, telefonon alulrol nyilik.
// Szerepkor, szint, tanar, telefonszam: Modositas gombbal, zarral (js/modify.js). Csomagok, kitiltas es torles: kulon gombok, azonnal ervenyesek.
// Aki nem admin, csak azt latja, amihez a szerepkore jogot ad (js/rights.js); a szerver is ezt ellenorzi.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { LEVELS } from '../data/content.js';
import { modifyGate } from '../modify.js';
import { ROLE_HU, userPicker } from '../userpicker.js';
import { PHONE_HELP, normalPhone } from '../phone.js';
import { drawUserPackages } from '../groups/usergroups.js';

export const BAN_DAYS = [[1, '1 nap'], [3, '3 nap'], [5, '5 nap'], [10, '10 nap'], [30, '1 hónap'], [36500, 'Visszavonásig']];

export function seenText(at) {
    if (!at) return '–';
    const day = store.localDay(new Date(at));
    return day === store.localDay() ? 'ma' : day === store.localDay(new Date(Date.now() - 864e5)) ? 'tegnap' : new Date(at).toLocaleDateString('hu-HU');
}

// megerosito ablak; typed: be is kell irni, hogy TÖRLÉS. Igaz, ha megerositette.
export function confirmAction({ title, text, button, people = [], typed = false, danger = true }) {
    return new Promise((resolve) => {
        const d = document.createElement('dialog');
        const names = people.slice(0, 8).map(u => esc(u.full_name || u.email)).join(', ') + (people.length > 8 ? ` és még ${people.length - 8}` : '');
        d.className = 'adm-ask';
        d.innerHTML = `<form method="dialog"><h3>${esc(title)}</h3>${names ? `<p><b>${names}</b></p>` : ''}<p>${esc(text)}</p>
            ${typed ? '<label class="small">Írd be, hogy <b>TÖRLÉS</b>:<input class="form-control" data-typed autocomplete="off"></label>' : ''}
            <div><button class="btn btn-outline-secondary" value="no">Mégse</button><button class="btn ${danger ? 'btn-danger' : 'btn-lp'}" value="yes" ${typed ? 'disabled' : ''}>${esc(button)}</button></div></form>`;
        d.querySelector('[data-typed]')?.addEventListener('input', (e) => { d.querySelector('[value=yes]').disabled = e.target.value.trim().toUpperCase() !== 'TÖRLÉS'; });
        d.addEventListener('close', () => { d.remove(); resolve(d.returnValue === 'yes'); });
        document.body.append(d);
        d.showModal();
    });
}

const isAdmin = () => store.currentUser().role === 'admin';
const Form = (u, self) => `<div class="adm-form" id="lp_au_form"><h3>Adatok</h3>
    <label>Szerepkör<select class="form-select" data-f="role" ${self ? 'data-free disabled title="A saját szerepkörödet nem veheted el"' : isAdmin() ? '' : 'data-free disabled title="Szerepkört csak admin adhat"'}>${Object.entries(ROLE_HU).map(([v, name]) => `<option value="${v}" ${!u.role_group && u.role === v ? 'selected' : ''}>${name}</option>`).join('')}${u.role_group ? `<option value="${esc(u.role_group.id)}" selected>${esc(u.role_group.name)}</option>` : ''}</select></label>
    <label>Szint<select class="form-select" data-f="level">${LEVELS.map(l => `<option ${u.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    ${store.hasRight('users.phone') ? `<label class="wide">Telefonszám<input class="form-control" type="tel" data-phone maxlength="30" ${isAdmin() ? '' : 'data-free disabled'} placeholder="nem adta meg"></label>` : ''}
    ${u.role === 'student' ? `<div class="wide"><span>Tanár: <b data-tname>${esc(u.teacher_name || 'nincs')}</b></span><div data-tpick></div></div>
    <label class="wide check"><input type="checkbox" class="form-check-input" data-f="only_assigned" ${u.only_assigned ? 'checked' : ''}> Csak a kiosztott leckéket látja</label>` : ''}</div>`;

const Ban = (u) => !store.hasRight('users.ban') ? '' : `<section><h3>Kitiltás</h3>${u.banned_until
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
    let gate = null, phone = null;      // phone: a mentett telefonszam; null = meg nem toltodott be
    let stale = false;      // csomagot adtunk vagy vettunk el: bezaraskor frissul a lista
    const Close = () => box.close();
    box.addEventListener('close', () => { if (stale) changed(); if (gate?.dirty && gate.editing) toast('A módosítás nem lett elmentve.', 4000); gate?.end(gate.dirty ? 'leave' : 'cancel'); box.remove(); window.removeEventListener('hashchange', Close); });
    window.addEventListener('hashchange', Close);

    // csomagok es a felvett szerepkorok: kulon toltodnek be, hogy az adatlap rogton latszodjon
    const Extras = async () => {
        const host = box.querySelector('[data-groups]'), roles = box.querySelector('[data-f=role]');
        let groups;
        try { groups = await store.groupList(); } catch (e) { return; }
        if (isAdmin()) groups.filter(g => g.kind === 'right' && g.id !== u.role_group?.id).forEach(g => roles.add(new Option(g.name, g.id)));
        if (!host || u.role === 'admin') return;
        host.hidden = false;
        await drawUserPackages(host, u, groups, () => { stale = true; });
    };
    const Draw = () => {
        const patch = {};
        box.innerHTML = `<header><div><h2 id="lp_au_name">${esc(u.full_name || u.email)}</h2><p>${esc(u.email || '')}</p></div><button type="button" class="btn-close" data-x aria-label="Bezárás"></button></header>
            <p class="small text-muted">Regisztrált: ${new Date(u.created_at || Date.now()).toLocaleDateString('hu-HU')} · Utoljára itt: ${seenText(u.last_seen)}${u.role === 'student' ? ` · <a href="#/teacher/${esc(u.id)}">Haladása, írásai</a>` : ''}</p>
            ${Form(u, self)}
            ${self && !isAdmin() ? '' : '<section data-groups hidden></section>'}
            ${u.role === 'admin' ? `<p class="small text-muted">${self ? 'Saját magadat nem tilthatod ki és nem törölheted.' : 'Admint nem lehet kitiltani vagy törölni. Előbb vedd el az admin szerepkörét.'}</p>`
                : `${Ban(u)}${!store.hasRight('users.delete') ? '' : `<section><h3>Törlés</h3><p class="small text-muted">Végleges, minden adata elvész. ${u.banned_until ? 'Törlés után ugyanezzel az e-mail címmel újra regisztrálhat, a kitiltás is megszűnik.' : 'Próbafiókokhoz való; ha csak szabályt szegett, inkább tiltsd ki.'}</p><button type="button" class="btn btn-outline-danger" data-delete>Törlöm a felhasználót</button></section>`}`}`;
        Extras();
        const form = box.querySelector('#lp_au_form'), pick = form.querySelector('[data-tpick]');
        const Mark = (el, key, value) => { patch[key] = value; el.closest('label, .wide').classList.add('lp-changed'); };
        form.addEventListener('change', (e) => { const el = e.target.closest('[data-f]'); if (el) Mark(el, el.dataset.f, el.type === 'checkbox' ? el.checked : el.value); });
        if (pick) userPicker(pick, { roles: ['teacher', 'admin'], label: 'Másik tanár keresése', none: 'Ne legyen tanára', onPick: (t) => {
            form.querySelector('[data-tname]').textContent = t ? t.full_name || t.email : 'nincs';
            Mark(pick, 'teacher_id', t?.id || null);
            pick.dispatchEvent(new Event('change', { bubbles: true }));
        } });
        const tel = form.querySelector('[data-phone]');
        if (tel) {
            const show = () => { tel.value = phone || ''; };
            if (phone !== null) show(); else store.phoneGet(u.id).then(p => { phone = p; if (!tel.closest('.lp-changed')) show(); }).catch(() => { tel.placeholder = 'most nem olvasható'; });
            tel.addEventListener('input', () => tel.closest('label').classList.add('lp-changed'));
        }
        if (!store.hasRight('users.edit') || (!isAdmin() && u.role !== 'student')) { form.querySelectorAll('input, select').forEach(i => { i.disabled = true; }); pick?.remove(); gate = null; return; }
        gate = modifyGate(form, { resource: 'user:' + u.id, label: 'Admin › Felhasználók › ' + (u.full_name || u.email), onCancel: () => { Object.assign(u, user); Draw(); }, onSave: async () => {
            const number = tel?.closest('.lp-changed') ? normalPhone(tel.value) : undefined;
            if (number === null) throw new Error(PHONE_HELP);
            if (Object.keys(patch).length) await store.adminUserSave(u.id, patch);
            if (number !== undefined) await store.phoneSave(number, u.id);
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
