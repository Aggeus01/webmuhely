// A Szotarfuzet (wordbook.js) es az Ismetles (glossary.js) kozos reszei: valto a ket oldal kozt, es egy szo alakjai kiirva (a js/wordforms.js adja).
import { esc } from '../ui.js';
import { phoneticHu } from '../phonetic.js';

// a szotarfuzet kisbetuvel menti a szavakat; ha a pelda maga a mondat, azt mutatjuk (nagybetu, irasjel)
export const shownWord = (g) => ((g.example || '').toLowerCase() === g.word ? g.example : g.word);

// a fuzet es az ismetles kozti valto, mindket oldal tetejen
export const wordTabs = (active) => `<nav class="lp-wb-tabs" aria-label="Szavaim">${[['glossary', 'fa-book', 'Szótárfüzet'], ['review', 'fa-repeat', 'Ismétlés']].map(([id, icon, name]) =>
    `<a href="#/${id}" ${id === active ? 'aria-current="page"' : ''}><i class="fa-solid ${icon}"></i>${name}</a>`).join('')}</nav>`;

// a mentett es a gyakorolt szavak egy listaban; ami mindkettoben megvan, az a mentett szerint latszik
export function wordbookEntries(saved, practised, wordForms) {
    const own = saved.map(g => ({ key: 'g' + g.id, own: g, word: shownWord(g), meaning: g.meaning || '', phonetic: g.phonetic || phoneticHu(g.word).phon, example: g.example || '', box: g.box, due_at: g.due_at }));
    const have = new Set(saved.map(g => g.word));
    const learned = [];
    for (const { w, b, d } of practised) {
        const word = w.en.toLowerCase();
        if (have.has(word)) continue;
        have.add(word);
        learned.push({ key: 'w' + word, word: w.en, meaning: w.hu || '', phonetic: w.ph || phoneticHu(w.en).phon, example: w.ex || '', box: b, due_at: d });
    }
    return [...own, ...learned].map(e => ({ ...e, forms: wordForms(e.word, e.phonetic) }))
        .sort((a, b) => a.word.localeCompare(b.word, 'en', { sensitivity: 'base' }));
}

const VERB_KINDS = ['irregular', 'regular'];
export const isVerb = (forms) => forms.some(f => VERB_KINDS.includes(f.kind));
export const isAdjective = (forms) => forms.some(f => !VERB_KINDS.includes(f.kind));

function labelOf({ kind, also, ending, forms }) {
    const same = forms.every(f => f[0] === forms[0][0]);
    if (kind === 'irregular') return (also ? 'Igeként rendhagyó: ' : 'Rendhagyó ige: ') + (same ? 'mindhárom alakja egyforma' : '3 alakja van');
    if (kind === 'regular') return `${also ? 'Igeként szabályos' : 'Szabályos ige'}: a múlt ideje csak ${ending}`;
    if (kind === 'odd') return 'Rendhagyó fokozás';
    return `${also ? 'Melléknévként fokozva' : 'Fokozás'}: ${kind === 'more' ? 'more, most' : '-er, -est'}`;
}

// data-say: koppintasra ezt mondja ki, mindegyik alakot egymas utan
export function formsHtml(list) {
    return list.map(f => `<div class="lp-wf lp-wf-${f.kind}"><div class="lp-wf-label">${labelOf(f)}</div>
        <button type="button" class="lp-wf-forms" data-say="${esc(f.forms.map(x => x[0].replace(/ \/ /g, ', or ')).join('. '))}" title="Meghallgatom">${f.forms.map(([form, ph, name]) =>
            `<span><b class="lp-en" lang="en">${esc(form)}</b>${ph ? `<i class="lp-phon">${esc(ph)}</i>` : ''}<small>${name}</small></span>`).join('')}</button></div>`).join('');
}
