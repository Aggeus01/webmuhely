// Az adatlap "Csomagok es jogkorok" resze: mit kapott a felhasznalo; adas es elvetel egy gombbal, azonnal.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';

// changed(): a lista ujratoltese. Visszaadja a csoportjai azonositoit.
export async function drawUserGroups(box, user, changed) {
    let groups, mine;
    try { [groups, mine] = await Promise.all([store.groupList(), store.userGroups(user.id)]); } catch (e) { box.innerHTML = `<p class="small text-danger">${esc(e.message)}</p>`; return []; }
    const admin = store.currentUser().role === 'admin';
    const May = (g) => (g.kind === 'package' ? user.role === 'student' && store.hasRight('groups.give') : admin);
    const draw = () => {
        const Block = (kind, title) => {
            const list = groups.filter(g => g.kind === kind), has = list.filter(g => mine.includes(g.id) || g.is_default), more = list.filter(g => !has.includes(g) && May(g));
            if (!has.length && !more.length) return '';
            return `<h3>${title}</h3><ul class="grp-own-list">${has.map(g => `<li><b>${esc(g.name)}</b>${g.is_default ? '<small>minden diáknak jár</small>' : ''}${mine.includes(g.id) && May(g) ? `<button type="button" class="btn btn-sm btn-outline-secondary" data-group="${esc(g.id)}">Elveszem</button>` : ''}</li>`).join('') || '<li class="text-muted">Nincs neki.</li>'}</ul>
                ${more.length ? `<div class="grp-give">${more.map(g => `<button type="button" class="btn btn-sm btn-outline-secondary" data-group="${esc(g.id)}"><i class="fa-solid fa-plus"></i> ${esc(g.name)}</button>`).join('')}</div>` : ''}`;
        };
        box.innerHTML = (user.role === 'student' ? Block('package', 'Csomagok') : '') + Block('right', 'Jogkörök');
    };
    box.onclick = async (e) => {
        const b = e.target.closest('[data-group]');
        if (!b) return;
        const g = groups.find(x => x.id === b.dataset.group), on = !mine.includes(g.id);
        b.disabled = true;
        try {
            await store.groupSet([user.id], g.id, on);
            if (on) mine.push(g.id); else mine.splice(mine.indexOf(g.id), 1);
            toast(on ? `Megkapta: ${g.name}.` : `${g.name} elvéve.`);
            draw(); changed();
        } catch (err) { b.disabled = false; toast(err.message, 5000); }
    };
    draw();
    return mine;
}
