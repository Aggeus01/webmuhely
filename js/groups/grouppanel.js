// Csoportok > egy csomag vagy egy jogkor tartalma (jobb oldali fa) es a csomag AI-kerete.
// A fa pipaival vagy a bal oldali csoportra huzva kerul bele egy resz; csak a Mentes gomb ment.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { modifyGate } from '../modify.js';
import { hasPart, partCount, partsOf, partTree, setPart } from '../packages.js';
import { RIGHTS, setRight } from '../rights.js';
import { confirmAction } from '../views/adminuser.js';
import { checkTree } from './tree.js';
import { limitTable, readLimits } from './limits.js';
import { roleLimits } from './rolepanel.js';

const packageKind = { kids: () => partTree().kids, has: hasPart, set: setPart, search: 'Keresés a tananyagban, pl. Present Perfect' };
const rightKind = { kids: () => RIGHTS, has: (rights, key) => rights.includes(key), set: setRight, search: 'Keresés a jogok között' };
export const kindOf = (group) => (group.kind === 'package' ? packageKind : rightKind);
// a jelenlegi tartalom; a regi csomagoknal azt taroltuk, mi nincs bennuk
export const contentOf = (group) => (group.kind === 'package' ? partsOf(group) : group.parts || []);

// rovid osszefoglalo a bal oldali fahoz: [{ key, label, on, all }]
export function summaryOf(group, parts = contentOf(group)) {
    return kindOf(group).kids().map(n => {
        if (group.kind === 'package') return { key: n.key, label: n.label, ...partCount(parts, n.key) };
        return { key: n.key, label: n.label, on: n.kids.filter(k => parts.includes(k.key)).length, all: n.kids.length };
    }).filter(s => s.on);
}

// live(parts): a szerkesztett tartalom valtozott, a bal oldal is frissul. Visszaadja, mit tegyen egy ide huzott resszel.
export function drawContent(box, group, { canEdit, live, again }) {
    const kind = kindOf(group), before = contentOf(group), isPackage = group.kind === 'package';
    let parts = before;
    box.innerHTML = `<div data-form class="grp-form"><div class="grp-fields"><label>Név<input class="form-control" data-name maxlength="60" value="${esc(group.name)}"></label>
            ${isPackage ? `<label class="grp-check"><input type="checkbox" class="form-check-input" data-default ${group.is_default ? 'checked' : ''}><span>Minden diáknak jár<small>Aki regisztrál, rögtön megkapja, és nem is lehet elvenni tőle.</small></span></label>` : ''}</div>
        <div data-tree></div></div>`;
    const form = box.querySelector('[data-form]');
    const tree = checkTree(form.querySelector('[data-tree]'), { id: group.kind, kids: kind.kids(), search: kind.search, isOn: (key) => kind.has(parts, key), onToggle: (key, on) => { parts = kind.set(parts, key, on); live(parts); } });
    if (!canEdit) { form.querySelectorAll('input:not([data-free])').forEach(i => { i.disabled = true; }); return null; }
    const gate = modifyGate(form, { resource: 'group:' + group.id, label: 'Csoportok › ' + group.name, onCancel: again, onSave: async () => {
        const name = form.querySelector('[data-name]').value.trim(), is_default = !!form.querySelector('[data-default]')?.checked;
        if (!name) throw new Error('Adj nevet a csoportnak.');
        const lost = group.is_default && (is_default ? partTree().kids.flatMap(f => leavesOf(f)).filter(k => hasPart(before, k) && !hasPart(parts, k)).length : 1);
        if (lost && !await confirmAction({ title: 'Ez minden diákot érint', button: 'Mentem', text: is_default
            ? `Most ${lost} részt veszel ki abból a csomagból, amely minden diáknak jár. Akinek nincs olyan csomagja, amelyikben ez benne van, annál a mentés után zárolva lesz. Ha a mostani diákjaidnak meghagynád, előbb adj nekik egy bővebb csomagot: Felhasználók fül, „Minden mostani diák kapja meg”.`
            : 'Ez a csomag mostantól nem jár mindenkinek. Akinek nincs másik csomagja, az csak az ingyenes részeket éri el: szintfelmérő, házi feladat, fórum, heti jelentés.' })) throw new Error('Nem mentettem el.');
        await store.groupSave({ id: group.id, kind: group.kind, name, parts, ai: group.ai || {}, is_default });
        toast('Elmentve.');
        again();
    } });
    return { editing: () => gate.editing, add: (key) => { parts = kind.set(parts, key, true); gate.dirty = true; gate.lastInput = Date.now(); tree.refresh(); live(parts); } };
}
const leavesOf = (n) => (n.kids ? n.kids.flatMap(leavesOf) : [n.key]);

export function drawPackageLimits(box, group, app, { canEdit, again }) {
    box.innerHTML = `<div data-form><p class="grp-hint">Mennyi AI-t használhat naponta, akinek ez a csomagja. Az üres mezőben a diák szerepkör kerete érvényes (halványan látszik). 0 = tiltva, -1 = korlátlan. Akinek több csomagja van, a legnagyobb keretet kapja.</p>${limitTable(group.ai, { base: roleLimits(app, 'student'), price: true })}</div>`;
    const form = box.querySelector('[data-form]');
    if (!canEdit) { form.querySelectorAll('input').forEach(i => { i.disabled = true; }); return; }
    modifyGate(form, { resource: 'group:' + group.id, label: 'Csoportok › AI-keret: ' + group.name, onCancel: again, onSave: async () => {
        await store.groupSave({ id: group.id, kind: group.kind, name: group.name, parts: contentOf(group), ai: readLimits(form), is_default: group.is_default });
        toast('AI-keret elmentve.');
        again();
    } });
}
