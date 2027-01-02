// Elofizetesi csomagok szabalyai: a tananyag faja, mi van egy csomagban, es mit lat egy diak. Felulet es adatbazis nelkul.
//
// Egy csomag: { id, name, parts, ai }. A parts a fa kulcsaibol all: '*' = minden, 't:words' = egy egesz mappa, 'f:books' = egy funkcio,
// 'g:ps' = egy nyelvtani tema (data/course.js). Aki egy mappat kap, a kesobb belekerulo ujdonsagot is megkapja.
// Egyedul a csomag donti el, ki mit lat: mindenkinek legalabb egy van, es az jar neki, ami barmelyik csomagjaban benne van.
// Az elofizetes vege es modja (egyszeri, rendszeres) a tagsagnal van (store/groups.js); a lejart csomag nem szamit.
// Akinek megsem lenne, annak az alapcsomag (is_default) jar. Az admin mindent lat. Ha nincs egyetlen csomag sem, mindenki mindent lat.
import { FEATURES, MENU_GROUPS } from './features.js';
import { COURSE_LEVELS, STEPS } from './data/course.js';

// a nyelvtani temak ezekben a funkciokban latszanak (magyarazat, gyakorlo, szabad gyakorlas): barmelyik tema megnyitja oket
export const GRAMMAR_FEATURES = ['gramsum', 'course', 'gram'];
// ami nem egy lepeshez tartozik: a mondat felepitese, alapok, apro kiegeszitesek
export const BASICS = 'basics';

// Ugyanaz a csomag tobb idore is kiadhato. Az idotartam jele a hetek szama (a szerveren is: supabase/csoportok.sql, term_time).
// Az arak: group.prices = { idotartam: Ft }; ami hianyzik belole, az annal a csomagnal nem valaszthato
export const TERMS = [[1, '1 hét'], [2, '2 hét'], [3, '3 hét'], [4, '4 hét (havi)'], [13, 'negyedév'], [26, 'fél év'], [52, '1 év']];
const MONTHS = { 13: 3, 26: 6, 52: 12 };
export const termsOf = (g) => TERMS.filter(([n]) => g.prices?.[n] != null);
export const priceOf = (g, weeks) => Number(g.prices?.[weeks] || 0);
// mikor jar le, ami ekkor kezdodik
export function termEnd(from, weeks) {
    const d = new Date(from);
    if (MONTHS[weeks]) d.setMonth(d.getMonth() + MONTHS[weeks]); else d.setDate(d.getDate() + weeks * 7);
    return d.toISOString();
}
const Ft = (n) => `${n.toLocaleString('hu-HU')} Ft`;
export const priceText = (g, weeks) => Ft(priceOf(g, weeks));
// a tanarok es az admin csomagja a szerepkorrel jar, ezert idotartama es ara nincs; minden masnak van, az alapcsomagnak is
export const isTimed = (g) => g.kind === 'package' && !g.for_teachers && !g.for_admins;
// '0 Ft, 1 hét – 1 év' vagy '100–300 Ft, 1 hét – fél év'
export function priceRange(g) {
    const terms = termsOf(g), all = terms.map(([n]) => priceOf(g, n)), low = Math.min(...all), high = Math.max(...all);
    if (!terms.length) return 'nem jár le';
    return `${low === high ? Ft(low) : `${low.toLocaleString('hu-HU')}–${Ft(high)}`}, ${terms.length > 1 ? `${terms[0][1]} – ${terms.at(-1)[1]}` : terms[0][1]}`;
}
// ervenyes-e meg egy tagsag; a rendszeres magatol megujul
export const stillValid = (m) => !m.expires_at || !!m.renews || new Date(m.expires_at) > new Date();
// 'lejár: 2027. 01. 30.'; a magatol megujulot majd a fizetes allitja be, az Adminban nem valaszthato
export const untilText = (m) => (m?.expires_at ? `${m.renews ? 'megújul' : 'lejár'}: ${new Date(m.expires_at).toLocaleDateString('hu-HU')}` : '');

let root = null, nodes = null;
function Build() {
    const byId = Object.fromEntries(FEATURES.map(f => [f.id, f])), used = new Set([...GRAMMAR_FEATURES, 'learn']);
    const Leaf = (id) => { used.add(id); return { key: 'f:' + id, label: byId[id].label, icon: byId[id].icon }; };
    const sold = (id) => typeof id === 'string' && byId[id] && !byId[id].roles && !used.has(id);
    const grammar = [
        { key: 'g:' + BASICS, label: 'A mondat felépítése, alapok', icon: 'fa-table-cells' },
        ...COURSE_LEVELS.map(level => ({ key: 't:gram-' + level, label: `${level} nyelvtan`, kids: STEPS.filter(s => s.level === level).map(s => ({ key: 'g:' + s.id, label: s.title, en: s.en, icon: 'fa-spell-check' })) })),
    ];
    const folders = MENU_GROUPS.map(g => ({ key: 't:' + g.id, label: g.label, kids: [...(g.id === 'grammar' ? grammar : []),
        ...g.sections.flatMap(s => s.items).filter(sold).map(Leaf), ...(typeof g.foot === 'string' && sold(g.foot) ? [Leaf(g.foot)] : []),
        ...(g.id === 'read' ? [{ key: 'f:learn', label: 'Rövid olvasmányok, mintalevelek, leckék', icon: byId.learn.icon }] : [])] }));
    const rest = FEATURES.filter(f => sold(f.id)).map(f => Leaf(f.id));
    if (rest.length) folders.push({ key: 't:other', label: 'Egyéb', kids: rest });
    root = { key: '*', label: 'A teljes tananyag', kids: folders.filter(f => f.kids.length) };
    nodes = new Map();
    const Walk = (n, parent) => { n.parent = parent; nodes.set(n.key, n); n.kids?.forEach(k => Walk(k, n)); };
    Walk(root, null);
}
export function partTree() { if (!root) Build(); return root; }
export function partNode(key) { partTree(); return nodes.get(key); }
const Leaves = (n) => (n.kids ? n.kids.flatMap(Leaves) : [n]);
const Path = (key) => { const out = []; for (let n = partNode(key); n; n = n.parent) out.push(n.key); return out; };       // onmaga es a folotte levo mappak

// benne van-e a resz (maga vagy egy folotte levo mappa)
export const hasPart = (parts, key) => Path(key).some(k => parts.includes(k));
// hany level van meg a mappabol: { on, all }
export function partCount(parts, key) { const all = Leaves(partNode(key)); return { on: all.filter(n => hasPart(parts, n.key)).length, all: all.length }; }

// hozzaadas vagy kivetel; uj tombot ad vissza
export function setPart(parts, key, on) {
    const inside = new Set(), Mark = (n) => { inside.add(n.key); n.kids?.forEach(Mark); };
    Mark(partNode(key));
    let out = parts.filter(k => partNode(k));
    if (on) {
        if (hasPart(out, key)) return out;
        out = [...out.filter(k => !inside.has(k)), key];
        // ha egy mappa minden resze megvan, maga a mappa all helyettuk
        for (let n = partNode(key).parent; n && n.kids.every(k => out.includes(k.key)); n = n.parent) out = [...out.filter(k => !n.kids.some(x => x.key === k)), n.key];
        return out;
    }
    // ha egy folotte levo mappa adta, a mappa helyere a tobbi resze kerul
    const path = Path(key), top = path.findLastIndex(k => out.includes(k));
    out = out.filter(k => !inside.has(k) && !path.includes(k));
    for (let i = top; i > 0; i--) out.push(...partNode(path[i]).kids.map(k => k.key).filter(k => k !== path[i - 1]));
    return out;
}

// legacy: regi beallitasbol atvett kivetelek ({ reels: false }), amelyek a parts-bol megsem jarnak; az elso mentes beepiti oket
export function partsOf(plan) {
    const off = Object.entries(plan.legacy || {}).filter(([, v]) => v === false).map(([id]) => id);
    let parts = plan.parts || ['*'];
    off.forEach(id => { if (partNode('f:' + id) && hasPart(parts, 'f:' + id)) parts = setPart(parts, 'f:' + id, false); });
    if (GRAMMAR_FEATURES.every(id => off.includes(id))) ['g:' + BASICS, ...COURSE_LEVELS.map(l => 't:gram-' + l)].forEach(k => { parts = setPart(parts, k, false); });
    return parts;
}

// a felhasznalo csomagjai; null = nincs korlatozas
export function plansOf(user, settings, mine) {
    const plans = settings?.plans || [];
    if (!plans.length || !user || user.role === 'admin') return null;
    const own = plans.filter(p => mine?.packages?.includes(p.id));
    return own.length ? own : plans.filter(p => p.is_default);
}
const Allowed = (key, user, settings, mine) => { const list = plansOf(user, settings, mine); return !list || list.some(p => hasPart(partsOf(p), key)); };

// benne van-e a funkcio a felhasznalo csomagjaiban
export function featureInPlans(id, user, settings, mine) {
    if (GRAMMAR_FEATURES.includes(id)) { const list = plansOf(user, settings, mine); return !list || [BASICS, ...STEPS.map(s => s.id)].some(s => list.some(p => hasPart(partsOf(p), 'g:' + s))); }
    return !partNode('f:' + id) || Allowed('f:' + id, user, settings, mine);
}
// egy nyelvtani tema (a data/course.js lepese; ami nem az, az alapokhoz tartozik)
const SAME_AS = { eq6: 'ppc' };      // az egyenletes lepesek kozul ez egy teljes igeidorol szol
const TopicKey = (step) => (partNode('g:' + (SAME_AS[step] || step)) ? 'g:' + (SAME_AS[step] || step) : 'g:' + BASICS);
export const topicInPlans = (step, user, settings, mine) => Allowed(TopicKey(step), user, settings, mine);
// a szabad gyakorlas temaja (data/gramgen.js) melyik lepesekhez tartozik: barmelyik eleg hozza
export const stepsOfGram = (gram) => { const own = STEPS.filter(s => s.topics?.includes(gram)).map(s => s.id); return own.length ? own : gram === 'mix-cond' ? ['cond2'] : [BASICS]; };

// melyik csomagokban van benne: ezt mondjuk annak, aki zarolt reszt nyit meg
export const plansWith = (key, settings) => (settings?.plans || []).filter(p => !p.for_teachers && !p.for_admins && hasPart(partsOf(p), key));
export const featureKey = (id) => (GRAMMAR_FEATURES.includes(id) ? 't:grammar' : 'f:' + id);
export const topicKey = TopicKey;
