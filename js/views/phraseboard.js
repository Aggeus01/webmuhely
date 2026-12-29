// Attekinto tabla kifejezesekhez: fent kis fulek, jobbra minden valtozat egyszerre, balra a kivalasztott
// egyenlete (get + up = felkel), magyarazata es peldaja. Ugyanaz az elrendezes, mint a Nyelvtan roviden oldalon.
// Ful: { id, label, lang, lead, quiz, walk, groups: [{ name, items }] }, elem: Item() az alabbi fajtakkal.
import { esc, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { FREQ_NAMES } from '../data/phrases/freq.js';
import { VERB_HU, SMALL_HU } from '../data/phrases/gloss.js';
import { useOf, pairOf } from '../data/phrases/use.js';
import { Plain, Rich, SayBtn, SaveBtn, Wire } from './phrasekit.js';
import { walkOffer, startWalk } from './phrasewalk.js';

const Slug = (s) => Plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const Box = (x, cap = '', on = false) => ({ x, cap, on });

// on: melyik szo a valtozo resz: 'small' (a kis szo) vagy 'verb' (kis szo szerinti fulon az ige)
export function Item(p, on = 'small') {
    const [v, ...rest] = p.en.split(' ');
    const boxes = p.kind === 'verbs' ? [Box(v, VERB_HU[v], on === 'verb'), ...rest.map(w => Box(w, SMALL_HU[w], on === 'small'))]
        : p.group === 'v' && VERB_HU[v] ? [Box(v, VERB_HU[v]), Box(rest.join(' '), '', true)]
        : p.group === 'd' ? [Box([v, ...rest.slice(0, -1)].join(' ')), Box(rest.at(-1), '', true)] : null;
    return { key: Slug(p.en), en: p.en, hu: p.hu, boxes, why: p.why, lit: p.lit, ex: p.ex, exHu: p.exHu, level: p.level, ph: p.ph, freq: p.freq, p,
        use: p.kind === 'verbs' ? useOf.get(p.en) : p.where ? p : null, pair: p.kind === 'verbs' ? pairOf(p.en) : null };
}
// az ige onallo jelentese
export const Sense = (v, s, i) => ({ key: `${v}-${i + 1}`, en: v, hu: s.hu, own: true, boxes: [Box(v, '', true)], why: s.why, ex: s.ex, exHu: s.exHu, level: s.level });

export const byFreq = (items) => Object.entries(FREQ_NAMES).map(([b, name]) => ({ name, items: items.filter(x => x.freq === +b) })).filter(g => g.items.length);

export function Board(main, { title, lead, nav = '', rows, base, tab, key, saved, search, onMissing }) {
    const tabs = rows.flatMap(r => r.tabs), all = (t) => t.groups.flatMap(g => g.items);
    let now = tabs.find(t => t.id === tab) || tabs[0], list = all(now), i = Math.max(0, list.findIndex(x => x.key === key)), found = null;
    main.innerHTML = `<div class="lp-page ph pb"><div class="pb-head"><div><h1>${title}</h1><p class="ph-lead">${lead}</p></div>
            <input class="form-control" type="search" placeholder="Keresés angolul vagy magyarul" aria-label="Keresés" autocapitalize="off"></div>${nav}
        ${rows.map(r => `<div class="pb-tabs" role="group" aria-label="${esc(r.name)}">${r.show ? `<span>${esc(r.name)}</span>` : ''}${r.tabs.map(t => `<button type="button" data-tab="${t.id}"${t.lang ? ` lang="${t.lang}"` : ''}>${esc(t.label)}</button>`).join('')}</div>`).join('')}
        <div class="pb-g"><div class="pb-l"><div class="pw-open"></div><section class="pw" aria-label="Végigvezetés a tanárral" hidden></section><section class="pb-now" aria-live="polite"></section></div><section class="pb-tb"></section></div></div>`;
    const $ = (s) => main.querySelector(s), root = $('.pb'), narrow = () => matchMedia('(max-width: 899px)').matches;
    const Cell = (x) => `<button type="button" data-key="${x.key}"><b lang="en">${x.boxes && !x.own ? x.boxes.map(b => (b.on ? `<em>${esc(b.x)}</em>` : esc(b.x))).join(' ') : esc(x.own ? x.hu : x.en)}</b>${x.own ? '' : `<span>${esc(x.hu)}</span>`}${x.level === 'C1' ? '<small>C1</small>' : ''}</button>`;
    const Ex = (s) => `<b lang="en">${esc(s.ex)}${SayBtn(s.ex)}</b><span>${esc(s.exHu)}</span>`;
    // a hasonlok egymas mellett, alatta a tipikus hiba
    const Pair = ({ pair: q, en }) => (q ? `<h3>Ne keverd össze!</h3><dl class="pb-pair">${q.rows.map(([a, hu]) => `<div${a.startsWith(en) ? ' class="on"' : ''}><dt lang="en">${esc(a)}</dt><dd>${esc(hu)}</dd></div>`).join('')}</dl>${q.tip ? `<p>${esc(q.tip)}</p>` : ''}${q.bad ? `<p class="pb-bad"><span><i class="fa-solid fa-xmark" aria-label="Hibás"></i> <s lang="en">${esc(q.bad[0])}</s></span><span><i class="fa-solid fa-check" aria-label="Helyes"></i> <b lang="en">${esc(q.bad[1])}</b></span>${esc(q.bad[2])}</p>` : ''}` : '');
    const Center = (n, a) => { n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; };
    const Short = (x) => (x.boxes && !x.own && x.p?.group !== 'd' ? x.boxes.filter(b => b.on).map(b => b.x).join(' ') : x.own ? x.hu : x.en);
    // a tanar vegigvezetese: amig tart, a kivalasztott elem lapja helyen all
    let walk = null;
    const Mark = (key) => root.querySelectorAll('[data-key]').forEach(b => b.setAttribute('aria-pressed', b.dataset.key === key));
    const WalkEnd = () => {
        walk?.close(); walk = null;
        $('.pw').hidden = true; $('.pb-now').hidden = !list.length;
        $('.pw-open').innerHTML = found ? '' : walkOffer(now.walk);
    };
    const WalkStart = () => {
        $('.pw-open').innerHTML = ''; $('.pb-now').hidden = true; $('.pw').hidden = false;
        walk = startWalk($('.pw'), now.walk, { onStep: Mark, onExit: (key) => {
            i = Math.max(0, list.findIndex(x => x.key === key));
            WalkEnd(); Draw(); Url(); $('[data-act="walk"]').focus({ preventScroll: true });
        } });
        $('[data-walk="talk"]').focus({ preventScroll: true });
        if (narrow()) $('.pw').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const Table = () => {
        WalkEnd();
        const groups = found ? [{ name: `${found.length} találat`, items: found }] : now.groups;
        root.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', !found && b.dataset.tab === now.id));
        $('.pb-tb').innerHTML = (!found && now.lead ? `<p class="pb-lead">${Rich(now.lead)}</p>` : '')
            + groups.map(g => `<h2>${g.html || esc(g.name)}</h2><div class="pb-cells">${g.items.map(Cell).join('')}</div>`).join('')
            + (found && !found.length ? '<p>Ez nincs a gyűjteményben.</p><button type="button" class="btn btn-lp" data-act="add">Felveszem a sajátjaim közé</button>' : '');
        // telefonon a fulsor oldalra gorgetheto: az aktiv ful latszodjon
        const a = $('[data-tab][aria-pressed=true]'), n = a?.parentElement;
        if (n && n.scrollWidth > n.clientWidth) Center(n, a);
    };
    const Draw = () => {
        const x = list[i];
        Mark(x?.key);
        $('.pb-now').hidden = !x;
        if (!x) return;
        const eq = x.boxes
            ? `<div class="eq-line">${x.boxes.map(b => `<span class="eq-b${b.on ? ' new' : ''}"><b lang="en">${esc(b.x)}</b>${b.cap ? `<small>${esc(b.cap)}</small>` : ''}</span>`).join('<i aria-hidden="true">+</i>')}</div><p class="pb-hu"><i aria-hidden="true">=</i> ${esc(x.hu)}</p>`
            : `<h3 lang="en">${esc(x.en)}</h3><p class="pb-hu">${esc(x.hu)}</p>`;
        $('.pb-now').innerHTML = `<div class="pb-chips" role="group" aria-label="Változatok">${list.map(y => `<button type="button" data-key="${y.key}" aria-pressed="${y === x}"${y.own ? '' : ' lang="en"'}>${esc(Short(y))}</button>`).join('')}</div>
            <div class="pb-eq">${eq}<p class="pb-ph">${x.ph ? `<span class="lp-phon">${esc(x.ph)}</span>` : ''}${SayBtn(x.en)}</p></div>
            <div class="pb-t"><p>${Rich(x.why)}</p>${x.lit ? `<p class="ph-lit">Szó szerint: ${esc(x.lit)}</p>` : ''}
            <div class="gs-ex">${x.use ? `<small>${esc(x.use.where)}</small>${Ex(x.use)}` : Ex(x)}</div>${Pair(x)}
            <p class="pb-meta">${levelBadge(x.level)}${x.freq ? ` <span class="ph-fr">${FREQ_NAMES[x.freq].toLowerCase()}</span>` : ''}${x.p ? SaveBtn(x.p, saved) : ''}</p></div>
            <div class="pb-c"><button type="button" class="btn btn-outline-secondary" data-act="prev" aria-label="Előző" ${i ? '' : 'disabled'}><i class="fa-solid fa-arrow-left"></i></button>
            <a class="btn btn-lp" href="#/phrases/quiz/${now.quiz}">${now.lang && !found ? `Gyakorlom: ${esc(now.label)}` : 'Gyakorlom'}</a>
            <button type="button" class="btn btn-outline-secondary" data-act="next" aria-label="Tovább" ${i < list.length - 1 ? '' : 'disabled'}><i class="fa-solid fa-arrow-right"></i></button></div>`;
        // telefonon a kis gombsor a tabla helyett: egy koppintas, es itt a jelentes
        const n = $('.pb-chips'); if (n.clientWidth) Center(n, n.querySelector('[aria-pressed=true]'));
        setAiContext(`${title}: ${x.en}`, `${x.en} = ${x.hu}. ${x.why} ${x.ex} ${x.exHu}`.replace(/\*/g, ''));
    };
    // a cim koveti a kivalasztott elemet, igy a gyakorlasbol visszalepve ugyanide jut
    const Url = () => { if (!found) history.replaceState(history.state, '', `${base}/${now.id}/${list[i].key}`); };
    const Up = () => { if (narrow()) $('.pb-now').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const input = $('input[type=search]');
    root.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const act = b.dataset.act;
        if (b.dataset.tab) {
            now = tabs.find(t => t.id === b.dataset.tab); found = null; input.value = ''; list = all(now); i = 0;
            Table(); Draw(); Url();
        } else if (b.dataset.key) { if (walk) WalkEnd(); i = list.findIndex(x => x.key === b.dataset.key); Draw(); Url(); if (!b.closest('.pb-chips')) Up(); }
        else if (act === 'prev' || act === 'next') {
            i += act === 'next' ? 1 : -1; Draw(); Url();
            ($(`[data-act="${act}"]:not(:disabled)`) || $('.pb-c button:not(:disabled)'))?.focus({ preventScroll: true });
        } else if (act === 'walk') WalkStart();
        else if (act === 'add') onMissing(input.value.trim());
    });
    input.addEventListener('input', () => {
        const q = Plain(input.value.trim());
        found = q ? search.filter(x => Plain(`${x.en} ${x.hu}`).includes(q)) : null;
        list = found || all(now); i = 0;
        Table(); Draw();
    });
    Wire(root, (en) => search.find(x => x.en === en)?.p, saved);
    Table(); Draw();
}
