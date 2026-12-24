// Felugro szokartya: kijelolt / megerintett szo jelentese, magyaros kiejtese, felolvasas, szoszedetbe teves.
import { wordsLocked } from './fairplay.js';
import * as store from './store.js';
import { lookupWord } from './data/words.js';
import { phoneticHu } from './phonetic.js';
import { esc, speak, toast } from './ui.js';
import { remindTomorrow } from './srs.js';
import { verbOf } from './views/verbs.js';

const pop = () => document.getElementById('lp_word_pop');
let current = null, told = 0;
// jatek kozben (data-noai) a szokartya csak a szotarbol dolgozik, AI nelkul
const AiOk = () => !store.isDemo() && !document.querySelector('[data-noai]');

export function hideWordPop() { pop().classList.remove('on'); current = null; }

// word: a szo vagy kifejezes, context: a mondat amibol jott, rect: hova tegyuk
export async function showWordPop(word, context = '', rect = null, source = '') {
    word = String(word).trim().replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, '');
    if (!word) return;
    if (wordsLocked()) {
        if (Date.now() - told > 60000) { told = Date.now(); toast('Vizsga és verseny közben a szófordító pihen. Utána újra működik.', 4000); }
        return;
    }
    const hit = lookupWord(word);
    const ph = phoneticHu(word);
    current = {
        word, context, source,
        meaning: hit ? hit.hu : '',
        phonetic: hit && hit.ph ? hit.ph : ph.phon,
        exact: !!(hit && hit.ph) || ph.exact,
        example: context,
    };
    // rendhagyo ige (barmelyik alakjara kattintva): mutassuk mind a harmat, es az alapalakot mentsuk
    const v = verbOf(word);
    if (v) {
        current.verbNote = `Rendhagyó ige: ${v.v1} – ${v.v2} – ${v.v3}  (${v.p1} – ${v.p2} – ${v.p3})`;
        if (!current.meaning) current.meaning = v.hu;
        if (word.toLowerCase() !== v.v1) { current.word = v.v1; current.phonetic = v.p1; current.exact = true; }
    }
    Render(rect);
    if (!current.meaning && AiOk()) AskAi();
}

function Render(rect) {
    const c = current;
    const el = pop();
    el.innerHTML = `
        <div class="d-flex align-items-start">
            <div class="flex-grow-1">
                <div class="wp-word">${esc(c.word)} <button class="btn btn-sm btn-light" data-act="speak" title="Felolvasás"><i class="fa-solid fa-volume-high"></i></button></div>
                <div class="wp-phon lp-phon">${esc(c.phonetic)} ${c.exact ? '' : '<small class="text-muted fw-normal">(kb.)</small>'}</div>
            </div>
            <button class="btn-close" data-act="close" aria-label="Bezár"></button>
        </div>
        <div class="wp-hu">${c.meaning ? esc(c.meaning) : (c.loading ? '<i class="fa-solid fa-spinner fa-spin"></i> AI keresi a jelentést…' : '<span class="text-muted">Nincs az alapszótárban.</span>')}</div>
        ${c.verbNote ? `<div class="small mb-1 lp-en"><b>${esc(c.verbNote)}</b></div>` : ''}
        ${c.note ? `<div class="small text-muted mb-1">${esc(c.note)}</div>` : ''}
        ${c.example ? `<div class="wp-ex">„${esc(c.example.length > 160 ? c.example.slice(0, 160) + '…' : c.example)}”</div>` : ''}
        <div class="d-flex flex-wrap gap-2 mt-2">
            <button class="btn btn-sm btn-lp" data-act="add"><i class="fa-solid fa-plus"></i> Szószedetbe</button>
            <button class="btn btn-sm btn-outline-secondary" data-act="remind"><i class="fa-regular fa-bell"></i> Emlékeztess</button>
            ${!c.meaning && AiOk() && !c.loading ? '<button class="btn btn-sm btn-outline-secondary" data-act="ai"><i class="fa-solid fa-robot"></i> AI</button>' : ''}
        </div>`;
    el.classList.add('on');
    if (rect && window.innerWidth > 767) {
        const top = Math.min(rect.bottom + 8, window.innerHeight - el.offsetHeight - 10);
        const left = Math.min(Math.max(10, rect.left), window.innerWidth - el.offsetWidth - 10);
        el.style.top = top + 'px';
        el.style.left = left + 'px';
    }
}

async function AskAi() {
    current.loading = true;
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
    mine.loading = false;
    if (current === mine) Render();
}

async function Save(remind) {
    const c = current;
    try {
        const { row, existed } = await store.glossaryAdd({ word: c.word, meaning: c.meaning, phonetic: c.phonetic, example: c.example, source: c.source, remind });
        if (remind) await store.glossaryUpdate(row.id, { remind: true, due_at: remindTomorrow() });
        toast(existed ? (remind ? 'Holnap emlékeztetlek rá.' : 'Már benne van a szószedetedben.') : (remind ? 'Elmentve, holnap emlékeztetlek.' : 'Bekerült a szószedetbe.'));
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        document.querySelectorAll(`.lp-reading .w[data-w="${CSS.escape(c.word.toLowerCase())}"]`).forEach(w => w.classList.add('known'));
        hideWordPop();
    } catch (e) {
        toast('Hiba: ' + e.message);
    }
}

export function initWordPop() {
    pop().addEventListener('click', (e) => {
        const b = e.target.closest('[data-act]');
        if (!b || !current) return;
        const act = b.dataset.act;
        if (act === 'close') hideWordPop();
        if (act === 'speak') speak(current.word);
        if (act === 'add') Save(false);
        if (act === 'remind') Save(true);
        if (act === 'ai') AskAi();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideWordPop(); });
    // kijelolt tobb szavas kifejezes barhol az oldalon (olvasoban)
    document.addEventListener('mouseup', OnSelect);
    document.addEventListener('touchend', () => setTimeout(OnSelect, 300));
    // barmelyik angol szora kattintva (lecke, level, vizsga, feladat, AI valasz) felugrik a szokartya
    document.addEventListener('click', OnAnyClick);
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
