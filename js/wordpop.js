// Felugro szokartya: kijelolt / megerintett szo jelentese, magyaros kiejtese, felolvasas, szoszedetbe teves.
import { wordsLocked } from './fairplay.js';
import * as store from './store.js';
import { lookupWord, lookupWordFull } from './data/words.js';
import { phoneticHu } from './phonetic.js';
import { esc, speak, toast } from './ui.js';
import { remindTomorrow } from './srs.js';
import { teachesInEnglish } from './teachlang.js';
import { stepOf } from './data/vocab/top/index.js';
import { verbOf } from './views/verbs.js';

const pop = () => document.getElementById('lp_word_pop');
let current = null, told = 0, saved = null;
const Saved = () => (saved ||= store.glossaryList().then(l => new Map(l.map(g => [g.word, g]))).catch(() => { saved = null; return new Map(); }));
// jatek kozben (data-noai) a szokartya csak a szotarbol dolgozik, AI nelkul
const AiOk = () => !store.isDemo() && !document.querySelector('[data-noai]');

// ha a kartya kinyilik vagy bezarul, a tanar errol tudja, hogy varjon (js/views/gramsum.js)
const Tell = (open) => document.dispatchEvent(new CustomEvent('lp:wordpop', { detail: { open } }));
export function hideWordPop() { Tell(false); pop().classList.remove('on', 'ask'); document.getElementById('lp_word_pick')?.remove(); current = null; }

// word: a szo vagy kifejezes, context: a mondat amibol jott, rect: hova tegyuk
export async function showWordPop(word, context = '', rect = null, source = '') {
    word = String(word).trim().replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, '');
    if (!word) return;
    if (wordsLocked()) {
        if (Date.now() - told > 60000) { told = Date.now(); toast('Vizsga és verseny közben a szófordító pihen. Utána újra működik.', 4000); }
        return;
    }
    Tell(true);
    const ph = phoneticHu(word);
    // az alapszotar azonnal valaszol, a nagy szotar betujet az elso alkalommal le kell tolteni
    let hit = lookupWord(word);
    const v = verbOf(word);
    current = {
        word, context, source,
        meaning: hit ? hit.hu : '',
        phonetic: hit && hit.ph ? hit.ph : ph.phon,
        exact: !!(hit && hit.ph) || ph.exact,
        example: context,
    };
    if ((!hit || hit.base) && !v) {
        const mine = current;
        mine.loading = 'Keresem a jelentését…';
        mine.asking = new Promise(r => { mine.found = r; });
        Render(rect);
        hit = await lookupWordFull(word);
        mine.loading = '';
        if (hit) {
            mine.meaning = hit.hu;
            if (hit.ph) { mine.phonetic = hit.ph; mine.exact = true; }
        }
        if (current !== mine) { mine.found(); return; }
    }
    // ragozott alaknal (teachers, worked) a szotari alakot tanuljuk
    if (hit && hit.base && !v) { current.word = hit.base.toLowerCase(); current.note = `Itt így áll: ${word}`; }
    // rendhagyo ige (barmelyik alakjara kattintva): mutassuk mind a harmat, es az alapalakot mentsuk
    if (v) {
        current.verbNote = `Rendhagyó ige: ${v.v1} – ${v.v2} – ${v.v3}  (${v.p1} – ${v.p2} – ${v.p3})`;
        if (!current.meaning) current.meaning = v.hu;
        if (word.toLowerCase() !== v.v1) { current.word = v.v1; current.phonetic = v.p1; current.exact = true; }
    }
    Render(rect);
    const mine = current;
    // a mentes megvarja a keresest: az AI valaszat is, ha a szotarban nincs meg
    const ai = !mine.meaning && AiOk() ? AskAi() : null;
    if (mine.found) mine.found(ai);
    if (teachesInEnglish() && AiOk()) ExplainInEnglish(mine);
    // a 3000 legfontosabb szo egyike: szoljunk, hogy ezt erdemes megtanulni
    const [have, step] = await Promise.all([Saved(), stepOf(mine.word).catch(() => -1)]);
    mine.important = step >= 0;
    if (current !== mine) return;
    if (!have.has(mine.word.toLowerCase())) { if (mine.important) Render(); return; }
    mine.have = true;
    if (!mine.meaning) mine.meaning = have.get(mine.word.toLowerCase()).meaning || '';
    Render();
}

function Render(rect) {
    const c = current;
    const el = pop();
    const own = el.querySelector('#wp_own')?.value || '';
    el.classList.remove('ask');
    el.innerHTML = `
        <div class="d-flex align-items-start">
            <div class="flex-grow-1">
                <div class="wp-word">${esc(c.word)} <button class="btn btn-sm btn-light" data-act="speak" title="Felolvasás"><i class="fa-solid fa-volume-high"></i></button></div>
                <div class="wp-phon lp-phon">${esc(c.phonetic)} ${c.exact ? '' : '<small class="text-muted fw-normal">(kb.)</small>'}</div>
            </div>
            <button class="btn-close" data-act="close" aria-label="Bezár"></button>
        </div>
        <div class="wp-hu">${c.meaning ? esc(c.meaning) : (c.loading ? '<i class="fa-solid fa-spinner fa-spin"></i> ' + esc(c.loading) : '<input class="form-control form-control-sm" id="wp_own" maxlength="120" placeholder="Nincs a szótárban. Írd be, mit jelent" aria-label="Saját jelentés">')}</div>
        ${c.explain ? `<div class="wp-en" lang="en">${esc(c.explain)}</div>` : c.explaining ? '<div class="small text-muted"><i class="fa-solid fa-spinner fa-spin"></i> Angol magyarázatot keresek…</div>' : ''}
        ${c.important ? '<div class="wp-top"><i class="fa-solid fa-star"></i> Gyakori szó, érdemes megtanulni</div>' : ''}
        ${c.verbNote ? `<div class="small mb-1 lp-en"><b>${esc(c.verbNote)}</b></div>` : ''}
        ${c.note ? `<div class="small text-muted mb-1">${esc(c.note)}</div>` : ''}
        ${c.example ? `<div class="wp-ex">„${esc(c.example.length > 160 ? c.example.slice(0, 160) + '…' : c.example)}”</div>` : ''}
        <div class="d-flex flex-wrap gap-2 mt-2">
            ${c.have ? '<span class="wp-have"><i class="fa-solid fa-check"></i> Benne van a szótárfüzetedben</span>' : '<button class="btn btn-sm btn-lp" data-act="add"><i class="fa-solid fa-plus"></i> Szótárfüzetbe</button>'}
            <button class="btn btn-sm btn-outline-secondary" data-act="remind"><i class="fa-regular fa-bell"></i> Emlékeztess</button>
            ${!c.meaning && AiOk() && !c.loading ? '<button class="btn btn-sm btn-outline-secondary" data-act="ai"><i class="fa-solid fa-robot"></i> AI</button>' : ''}
        </div>`;
    el.classList.add('on');
    if (own && el.querySelector('#wp_own')) el.querySelector('#wp_own').value = own;
    if (rect && window.innerWidth > 767) {
        const top = Math.min(rect.bottom + 8, window.innerHeight - el.offsetHeight - 10);
        const left = Math.min(Math.max(10, rect.left), window.innerWidth - el.offsetWidth - 10);
        el.style.top = top + 'px';
        el.style.left = left + 'px';
    }
}

// ha a diak angolul keri a magyarazatot (js/teachlang.js): egyszeru angol mondat a magyar jelentes melle.
// A szoszedetbe tovabbra is a magyar jelentes kerul, mert a jatekok es az ismetles abbol dolgoznak
async function ExplainInEnglish(mine) {
    mine.explaining = true;
    if (current === mine) Render();
    const r = await store.aiCall('word', { word: mine.word, context: mine.context, lang: 'en' }).catch(() => null);
    mine.explaining = false;
    mine.explain = r?.explain || '';
    if (r?.example && !mine.example) mine.example = r.example;
    if (current === mine) Render();
}

function AskAi() { const p = Ask(); if (!current.found) current.asking = p; return p; }
async function Ask() {
    current.loading = 'AI keresi a jelentést…';
    Render();
    const mine = current;
    try {
        const r = await store.aiCall('word', { word: mine.word, context: mine.context });
        if (current !== mine) return;
        mine.meaning = r.meaning || mine.meaning;
        if (r.phonetic_hu) { mine.phonetic = r.phonetic_hu; mine.exact = true; }
        mine.note = r.note || '';
        if (r.example && !mine.example) mine.example = r.example;
    } catch (e) {
        mine.note = e.message;
    }
    mine.loading = '';
    if (current === mine) Render();
}

async function Save(remind) {
    const c = current;
    const own = pop().querySelector('#wp_own')?.value.trim();
    try {
        // ha a jelentes meg uton van, megvarjuk, hogy ne ures szo keruljon a szoszedetbe
        if (c.asking) { pop().querySelectorAll('[data-act=add], [data-act=remind]').forEach(b => { b.disabled = true; }); await c.asking; }
        if (!c.meaning) c.meaning = own || '';
        const { row, existed } = await store.glossaryAdd({ word: c.word, meaning: c.meaning, phonetic: c.phonetic, example: c.example, source: c.source, remind });
        if (existed && !row.meaning && c.meaning) await store.glossaryUpdate(row.id, { meaning: c.meaning });
        if (remind) await store.glossaryUpdate(row.id, { remind: true, due_at: remindTomorrow() });
        toast(existed ? (remind ? 'Holnap emlékeztetlek rá.' : 'Már benne van a szótárfüzetedben.') : (remind ? 'Elmentve, holnap emlékeztetlek.' : 'Bekerült a szótárfüzetbe.'));
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        document.querySelectorAll(`.lp-reading .w[data-w="${CSS.escape(c.word.toLowerCase())}"]`).forEach(w => w.classList.add('known'));
        if (current === c) hideWordPop();
    } catch (e) {
        toast('Hiba: ' + e.message);
    }
}

export function initWordPop() {
    pop().addEventListener('click', (e) => {
        const b = e.target.closest('[data-act]');
        const act = b && b.dataset.act;
        if (act === 'close') hideWordPop();
        if (!b || !current) return;
        if (act === 'speak') speak(current.word);
        if (act === 'add') Save(false);
        if (act === 'remind') Save(true);
        if (act === 'ai') AskAi();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideWordPop(); });
    pop().addEventListener('submit', (e) => {
        e.preventDefault();
        const w = e.target.word.value.trim();
        if (HU.test(w) || !/[A-Za-z]/.test(w)) { toast('Ide az angol szót írd.'); return; }
        showWordPop(w, '', null, location.hash);
    });
    document.getElementById('lp_word_btn').addEventListener('click', () => (document.getElementById('lp_word_pick') ? hideWordPop() : AskWord()));
    const Forget = () => { saved = null; };
    document.addEventListener('lp:glossary-changed', Forget);
    document.addEventListener('lp:auth-changed', Forget);
    // kijelolt tobb szavas kifejezes barhol az oldalon (olvasoban)
    document.addEventListener('mouseup', OnSelect);
    document.addEventListener('touchend', () => setTimeout(OnSelect, 300));
    // barmelyik angol szora kattintva (lecke, level, vizsga, feladat, AI valasz) felugrik a szokartya
    document.addEventListener('click', OnAnyClick);
}

// a „Mit jelent?” gomb: szintfelmeron nem latszik (jatekban, vizsgan a css rejti el)
export function setWordBtn(on) { document.getElementById('lp_word_btn').hidden = !on; }

// szokereso mod: a lap fole atlatszo reteg kerul, igy barmelyik szora ra lehet koppintani (gombon, valaszon, hivatkozason is),
// es a koppintas csak a szokartyat nyitja, a feladatot nem oldja meg
function AskWord() {
    if (wordsLocked()) return;
    hideWordPop();
    const el = pop();
    el.style.top = el.style.left = '';
    el.innerHTML = `<div class="d-flex align-items-start"><b class="flex-grow-1">Melyik szót nem érted?</b><button class="btn-close" data-act="close" aria-label="Bezár"></button></div>
        <p class="wp-how">Koppints rá az oldalon, vagy írd be:</p>
        <form class="d-flex gap-2"><input class="form-control" name="word" maxlength="60" placeholder="angol szó" aria-label="Angol szó" autocapitalize="off" autocomplete="off" spellcheck="false" lang="en"><button class="btn btn-lp">Mutasd</button></form>`;
    el.classList.add('on', 'ask');
    const layer = document.createElement('div');
    layer.id = 'lp_word_pick';
    layer.addEventListener('click', (e) => {
        layer.style.pointerEvents = 'none';
        const under = document.elementFromPoint(e.clientX, e.clientY);
        layer.style.pointerEvents = '';
        if (!under || !under.closest('main')) return;
        if (under.closest('[data-noword]') && !under.closest('.tv')) { toast('Ez most kérdés. Előbb válaszolj, utána megnézheted.'); return; }
        const hit = WordUnder(under, e.clientX, e.clientY);
        if (hit) showWordPop(hit.word, hit.sentence, hit.rect, location.hash);
        else toast('Koppints pontosan egy angol szóra.');
    });
    document.body.append(layer);
    if (matchMedia('(hover: hover)').matches) el.querySelector('input').focus();
}

// a pont alatti szo a szovegdobozok helye alapjan (gombok szovegen a caret-lekerdezes nem megbizhato)
function WordUnder(el, x, y) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const Hit = () => [...range.getClientRects()].find(r => x >= r.left - 3 && x <= r.right + 3 && y >= r.top - 3 && y <= r.bottom + 3);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        range.selectNodeContents(n);
        if (!Hit()) continue;
        for (const m of n.data.matchAll(/[\p{L}'’-]+/gu)) {
            range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
            const rect = Hit();
            if (!rect) continue;
            const word = m[0].replace(/^['’-]+|['’-]+$/g, '');
            return word && !/[^A-Za-z'’-]/.test(word) ? { word, rect, sentence: Context(n.parentElement, word, n.data) } : null;
        }
    }
    return null;
}

// a mondat, amiben a szo van; data-en: ahol a mondat kulon dobozokban all, ott a teljes angol mondat
function Context(el, word, text) {
    const whole = el.closest('[data-en]');
    if (whole) return whole.dataset.en;
    const block = el.closest('button, p, li, td, th, h1, h2, h3, h4, h5, h6, .ai-msg, div') || el;
    const s = SentenceOf(block.textContent, word) || text.trim();
    // magyar mondat nem pelda, es egy magaban allo szo sem az
    return HU.test(s) || s.length > 300 || !/\s/.test(s.trim()) ? '' : s.trim();
}

// ahol a kattintas mast jelent, ott nem nyitunk szokartyat
const SKIP = 'a, button, input, textarea, select, option, label, summary, .w, .lp-nav, .lp-tabbar, .dropdown-menu, #lp_word_pop, .ai-head, .ai-quick, .ai-foot, .lp-phon, [data-noword], [contenteditable]';
const HU = /[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]/;
const WCH = /[A-Za-z'’-]/;

function OnAnyClick(e) {
    if (!store.currentUser() || e.defaultPrevented) return;
    const t = e.target;
    if (!(t instanceof Element) || t.closest(SKIP) || !t.closest('main, #ai_panel')) return;
    if (window.getSelection().toString().trim()) return;
    const hit = WordAt(e.clientX, e.clientY);
    if (hit) showWordPop(hit.word, hit.sentence, hit.rect, location.hash);
}

function WordAt(x, y) {
    let node, off;
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (!p) return null; node = p.offsetNode; off = p.offset; }
    else if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (!r) return null; node = r.startContainer; off = r.startOffset; }
    if (!node || node.nodeType !== 3) return null;
    const text = node.data;
    let a = off, b = off;
    while (a > 0 && WCH.test(text[a - 1])) a--;
    while (b < text.length && WCH.test(text[b])) b++;
    // magyar szo resze (pl. "tanár" -> "tan")? akkor nem angol
    if ((a > 0 && HU.test(text[a - 1])) || (b < text.length && HU.test(text[b]))) return null;
    const raw = text.slice(a, b);
    const word = raw.replace(/^['’-]+|['’-]+$/g, '');
    if (!word || (word.length < 2 && !/^[aAI]$/.test(word))) return null;
    const range = document.createRange();
    range.setStart(node, a); range.setEnd(node, b);
    const rect = range.getBoundingClientRect();
    if (x < rect.left - 2 || x > rect.right + 2 || y < rect.top - 2 || y > rect.bottom + 2) return null;
    // a mondat, amiben van: ha magyar (ekezetes), csak lang="en" jelolesu helyen vesszuk angolnak
    const el = node.parentElement;
    const whole = el.closest('[data-en]');
    if (whole) return { word, rect, sentence: whole.dataset.en };
    const block = el.closest('p, li, td, th, h1, h2, h3, h4, h5, h6, .ai-msg, div') || el;
    const sentence = SentenceOf(block.textContent, word) || text.trim();
    if (HU.test(sentence) && !el.closest('[lang="en"], .lp-en')) return null;
    return { word, rect, sentence: sentence.length > 300 ? '' : sentence };
}

function OnSelect() {
    const sel = window.getSelection();
    const txt = sel ? sel.toString().trim() : '';
    if (!txt || txt.length > 60 || !/[A-Za-z]/.test(txt)) return;
    const node = sel.anchorNode && sel.anchorNode.parentElement;
    if (!node || !node.closest('.lp-selectable, main, #ai_panel') || node.closest('input, textarea, button, a, #lp_word_pop, .ai-foot')) return;
    if (!/\s/.test(txt) || HU.test(txt)) return; // egy szot a kattintas kezel; magyar kijeloles nem kell
    const rect = sel.getRangeAt(0).getBoundingClientRect();
    const ctx = node.closest('p, .lp-selectable').textContent;
    showWordPop(txt, SentenceOf(ctx, txt), rect, location.hash);
}

export function SentenceOf(text, word) {
    const sentences = String(text).split(/(?<=[.!?])\s+/);
    return sentences.find(s => s.toLowerCase().includes(word.toLowerCase())) || '';
}

// szoveg -> kattinthato szavak
export function clickableText(text, knownSet = new Set()) {
    return String(text).split(/\n\s*\n/).map(par =>
        '<p>' + par.split(/([A-Za-z][A-Za-z'’-]*[A-Za-z]|[A-Za-z])/).map((part, i) => {
            if (i % 2 === 0) return esc(part);
            const k = part.toLowerCase().replace(/’/g, "'");
            return `<span class="w${knownSet.has(k) ? ' known' : ''}" data-w="${esc(k)}">${esc(part)}</span>`;
        }).join('') + '</p>'
    ).join('');
}
