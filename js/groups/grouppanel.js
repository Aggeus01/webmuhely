// Csoportok > egy csomag vagy egy szerepkor tartalma (jobb oldali fa) es a csomag AI-kerete.
// A fa pipaival vagy a bal oldali csoportra huzva kerul bele egy resz; csak a Mentes gomb ment.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { modifyGate } from '../modify.js';
import { TERMS, hasPart, isTimed, partCount, partsOf, partTree, setPart } from '../packages.js';
import { RIGHTS, setRight } from '../rights.js';
import { confirmAction } from '../views/adminuser.js';
import { checkTree } from './tree.js';
import { limitTable, packageLimits, readLimits } from './limits.js';
import { Est, Usd } from '../settings/aimodes.js';

const packageKind = { kids: () => partTree().kids, has: hasPart, set: setPart, search: 'Keresés a tananyagban, pl. Present Perfect' };
const rightKind = { kids: () => RIGHTS, has: (rights, key) => rights.includes(key), set: setRight, search: 'Keresés a jogok között' };
export const kindOf = (group) => (group.kind === 'package' ? packageKind : rightKind);
// a jelenlegi tartalom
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
            ${isPackage ? `${isTimed(group) ? `<div class="grp-prices" role="group" aria-label="Ár időtartamonként">${TERMS.map(([n, name]) => `<label>${name}<span><input class="form-control" type="number" min="0" max="1000000" inputmode="numeric" data-price="${n}" placeholder="nincs" value="${group.prices?.[n] ?? ''}"> Ft</span></label>`).join('')}</div>` : ''}
            <div class="grp-wide">${isTimed(group) ? '<p class="grp-hint">Ahol üres az ár, azt az időtartamot ennél a csomagnál nem lehet választani.</p>' : ''}<p class="grp-hint" data-nopay hidden>Fizetni még nem lehet az oldalon. Az árat elmentheted, de addig mindenki ingyen kapja a csomagot.</p>${group.for_teachers ? '<p class="grp-hint">A tanárok csomagja: az kapja meg, akit az admin tanárrá tesz. Külön nem adható, és nem jár le.</p>' : `<label class="grp-check"><input type="checkbox" class="form-check-input" data-default ${group.is_default ? 'checked disabled title="Ha másik csomag legyen az alapcsomag, azt annál jelöld be"' : ''}><span>Alapcsomag<small>Aki regisztrál, ezt kapja, és ide kerül vissza, akinek lejár a csomagja. ${group.is_default ? ' Mindig kell egy: ha másik legyen az, azt annál jelöld be.' : ' A mostani alapcsomag helyére lép.'}</small></span></label>`}</div>` : ''}</div>
        <div data-tree></div></div>`;
    const form = box.querySelector('[data-form]');
    const tree = checkTree(form.querySelector('[data-tree]'), { id: group.kind, kids: kind.kids(), search: kind.search, isOn: (key) => kind.has(parts, key), onToggle: (key, on) => { parts = kind.set(parts, key, on); live(parts); } });
    const prices = [...form.querySelectorAll('[data-price]')], warn = () => { form.querySelector('[data-nopay]')?.toggleAttribute('hidden', !prices.some(i => Number(i.value))); };
    prices.forEach(i => i.addEventListener('input', warn));
    warn();
    if (!canEdit) { form.querySelectorAll('input:not([data-free]), select').forEach(i => { i.disabled = true; }); return null; }
    const gate = modifyGate(form, { resource: 'group:' + group.id, label: 'Csoportok › ' + group.name, onCancel: again, onSave: async () => {
        const name = form.querySelector('[data-name]').value.trim(), is_default = !!form.querySelector('[data-default]')?.checked;
        if (!name) throw new Error('Adj nevet a csoportnak.');
        if (prices.some(i => !(i.value >= 0 && i.value <= 1e6))) throw new Error('Az ár 0 és 1 000 000 Ft között lehet.');
        const lost = isPackage && group.members ? partTree().kids.flatMap(leavesOf).filter(k => hasPart(before, k) && !hasPart(parts, k)).length : 0;
        if (lost && !await confirmAction({ title: `Ez ${group.members.toLocaleString('hu-HU')} felhasználót érint`, button: 'Mentem', text: `Most ${lost} részt veszel ki ebből a csomagból. Akinél nincs benne másik csomagjában, annál a mentés után zárolva lesz; a haladása megmarad. Ha a mostaniaknak meghagynád, inkább készíts új csomagot az újaknak, és azt jelöld be alapcsomagnak.` })) throw new Error('Nem mentettem el.');
        await store.groupSave({ id: group.id, kind: group.kind, name, parts, ai: group.ai || {}, is_default, prices: prices.length ? Object.fromEntries(prices.filter(i => i.value.trim() !== '').map(i => [i.dataset.price, Math.round(Number(i.value))])) : undefined });
        toast('Elmentve.');
        again();
    } });
    return { editing: () => gate.editing, add: (key) => { parts = kind.set(parts, key, true); gate.dirty = true; gate.lastInput = Date.now(); tree.refresh(); live(parts); } };
}
const leavesOf = (n) => (n.kids ? n.kids.flatMap(leavesOf) : [n.key]);

export function drawPackageLimits(box, group, { canEdit, again }) {
    box.innerHTML = `<div data-form><p class="grp-hint">Mennyi AI-t használhat naponta, akinek ez a csomagja. Üres mező = korlátlan, 0 = tiltva. Akinek több csomagja van, a legnagyobb keretet kapja. A havi költségplafon a <a href="#/settings">Beállításokban</a> van.</p>${limitTable(packageLimits(group.ai))}
        <p class="grp-hint">Egy AI-könyv A1-en (12 fejezet) kb. ${Usd(Est([700, 1800]) + 12 * Est([2200, 1700]))}, C1-en (26 fejezet) kb. ${Usd(Est([700, 2200]) + 26 * Est([3000, 3600]))}. Egy szó jelentése csak egyszer kerül pénzbe, utána a közös szótárból jön.</p></div>`;
    const form = box.querySelector('[data-form]');
    if (!canEdit) { form.querySelectorAll('input').forEach(i => { i.disabled = true; }); return; }
    modifyGate(form, { resource: 'group:' + group.id, label: 'Csoportok › AI-keret: ' + group.name, onCancel: again, onSave: async () => {
        await store.groupSave({ id: group.id, kind: group.kind, name: group.name, parts: contentOf(group), ai: readLimits(form), is_default: group.is_default });
        toast('AI-keret elmentve.');
        again();
    } });
}
