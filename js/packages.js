// Elofizetesi csomagok szabalyai: a tananyag faja, mi van egy csomagban, es mit lat egy diak. Felulet es adatbazis nelkul.
//
// Egy csomag: { id, name, parts, ai }. A parts a fa kulcsaibol all: '*' = minden, 't:words' = egy egesz mappa, 'f:books' = egy funkcio,
// 'g:ps' = egy nyelvtani tema (data/course.js). Aki egy mappat kap, a kesobb belekerulo ujdonsagot is megkapja.
// A diaknak az jar, ami a mindenkinek jaro csomagban (is_default) vagy barmelyik sajat csomagjaban benne van.
// A tanarra es az adminra a csomagok nem vonatkoznak. Ha nincs egyetlen csomag sem, mindenki mindent lat.
import { FEATURES, MENU_GROUPS } from './features.js';
import { COURSE_LEVELS, STEPS } from './data/course.js';

// ezekhez nem kell csomag: a tanulas kerete, nem tananyag
export const FREE = ['placement', 'homework', 'forum', 'report'];
// a nyelvtani temak ezekben a funkciokban latszanak (magyarazat, gyakorlo, szabad gyakorlas): barmelyik tema megnyitja oket
export const GRAMMAR_FEATURES = ['gramsum', 'course', 'gram'];
// ami nem egy lepeshez tartozik: a mondat felepitese, alapok, apro kiegeszitesek
export const BASICS = 'basics';

let root = null, nodes = null;
function Build() {
    const byId = Object.fromEntries(FEATURES.map(f => [f.id, f])), used = new Set([...FREE, ...GRAMMAR_FEATURES, 'learn']);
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

// a regi csomagok azt taroltak, mi NINCS bennuk (modules: { reels: false })
export function partsOf(plan) {
    if (Array.isArray(plan.parts)) return plan.parts;
    const off = Object.entries(plan.legacy || plan.modules || {}).filter(([, v]) => v === false).map(([id]) => id);
    let parts = ['*'];
    off.forEach(id => { if (partNode('f:' + id)) parts = setPart(parts, 'f:' + id, false); });
    if (GRAMMAR_FEATURES.every(id => off.includes(id))) ['g:' + BASICS, ...COURSE_LEVELS.map(l => 't:gram-' + l)].forEach(k => { parts = setPart(parts, k, false); });
    return parts;
}

// a diaknak jaro csomagok; null = nincs korlatozas
export function plansOf(user, settings, mine) {
    const plans = settings?.plans || [];
    if (!plans.length || user?.role !== 'student') return null;
    const own = mine?.packages || (mine?.plan ? [mine.plan] : []);
    return plans.filter(p => isDefault(p, settings) || own.includes(p.id));
}
const isDefault = (p, settings) => p.is_default ?? p.id === settings.default_plan;
const Allowed = (key, user, settings, mine) => { const list = plansOf(user, settings, mine); return !list || list.some(p => hasPart(partsOf(p), key)); };

// benne van-e a funkcio a diak csomagjaiban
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
export const plansWith = (key, settings) => (settings?.plans || []).filter(p => !isDefault(p, settings) && hasPart(partsOf(p), key));
export const featureKey = (id) => (GRAMMAR_FEATURES.includes(id) ? 't:grammar' : 'f:' + id);
export const topicKey = TopicKey;
