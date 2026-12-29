// Szoba osszerakasa leirasbol. Egy szoba fajlja csak adat: rajz (scene), targyak (things), lepesek (steps), szovegek.
//
// things: { targy: [szabaly, szabaly, ...] } – koppintaskor az elso olyan szabaly fut, amelynek a feltetele (if) igaz.
//   if:   szokozzel elvalasztott feltetelek: 'chest' (mar megvan), '!chest' (meg nincs), 'has:key' (a taskaban van)
//   play: rejtveny (js/escape/puzzles.js), a tobbi csak a megoldas utan tortenik
//   read: uzenet a notes-bol, a jegyzetfuzetbe is bekerul      show: szoveg a felugro lapon
//   set:  jelzo, amelyre mas szabaly, a rajz (on/off) es a steps hivatkozhat
//   give / drop: targyak a taskaba / a taskabol                 say: egy mondat a kep alatt
//   why:  rovid magyar magyarazat a nyelvtanrol                 leave: ez az utolso ajto, ezzel a mondattal
// words: a zarokepernyo szavai; ami nincs a szotarban, annak a jelentese is itt all: 'turn left|fordulj balra'
// steps: [jelzo, targy, 'hol', 'magyarul', 'megoldas'] – a Segitseg az elso meg nem kesz lepeshez ad tippet.
import { esc } from '../ui.js';
import { capitalize } from '../util.js';
import { leave } from './kit.js';
import { play } from './puzzles.js';
import { icon } from './props.js';

export const holds = (cond, f, items) => !cond || cond.split(' ').every(c => { const no = c[0] === '!', k = no ? c.slice(1) : c; return no !== (k.startsWith('has:') ? items.includes(k.slice(4)) : !!f[k]); });
const list = x => (x ? [].concat(x) : []);

// a targy felirata a rajzbol, nagy kezdobetuvel: ez lesz a lap cime, ha a szabaly nem ad masikat
const label = (g, id) => capitalize(g.svg.querySelector(`[data-h="${id}"]`).getAttribute('aria-label'));
const listenHtml = id => `<button class="btn btn-lp esc-hear" data-read="${id}"><i class="fa-solid fa-volume-high"></i> <span lang="en">Listen</span></button>`;

function after(g, room, rule) {
    if (rule.set) g.s.f[rule.set] = true;
    for (const i of [...list(rule.drop), ...(rule.play && rule.play.kind === 'use' && !rule.keep ? [rule.play.item] : [])]) g.drop(i);
    for (const n of list(rule.read)) g.note(n);
    for (const i of list(rule.give)) g.add(i);
    if (rule.set) g.flag(rule.set);
    if (rule.leave) { leave(g, rule.leave); return; }
    const why = rule.why ? `<div class="esc-hint"><b>Miért?</b><p>${esc(rule.why)}</p></div>` : '';
    const papers = list(rule.read).map(n => g.paper(n)).join('');
    if (rule.show || papers || why) g.panel(rule.name || (rule.play && rule.play.title) || label(g, rule.at), (rule.show ? `<p lang="en">${esc(rule.show)}</p>` : '') + papers + why); else g.close();
    if (rule.say) g.cap(rule.say);
}

export function buildRoom(spec) {
    const items = Object.fromEntries(Object.entries(spec.items).map(([id, [name, kind, color, about]]) => [id, { name, svg: icon(kind, color), about }]));
    const room = {
        rate: .95, vocab: '', ...spec, items,
        hints: Object.fromEntries(spec.steps.map(([id, at, ...text]) => [id, { at, text }])),
        step: g => (spec.steps.find(([id]) => !g.s.f[id]) || spec.steps[spec.steps.length - 1])[0],
        tap(id, g) {
            const rule = spec.things[id].find(r => holds(r.if, g.s.f, g.s.items));
            if (!rule) return;
            if (!rule.play) { after(g, room, { at: id, ...rule }); return; }
            const p = rule.play, heard = p.listen ? { ...p, html: listenHtml(p.listen) + (p.html || '') } : p;
            play(g, heard, () => after(g, room, { at: id, ...rule }));
        },
        item: (id, g) => g.cap(items[id].about),
    };
    return room;
}
