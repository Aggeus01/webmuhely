// A kifejezes-oldalak kozos darabjai: felolvasas, mentes a gyujtemenybe, magyarazat megjelenitese.
import * as store from '../store.js';
import { esc, toast, speak } from '../ui.js';
import { phraseKey } from '../data/phrases/index.js';

export const Plain = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
// a magyarazatban a *csillagok* kozti resz angol
export const Rich = (t) => esc(t).replace(/\*([^*]+)\*/g, '<b class="lp-en" lang="en">$1</b>');
export const SayBtn = (t) => `<button class="ph-say" data-say="${esc(t)}" aria-label="Meghallgatom: ${esc(t)}"><i class="fa-solid fa-volume-high"></i></button>`;

export async function SavedKeys() { return new Set((await store.glossaryList()).map(g => phraseKey(g.word))); }

export const SaveBtn = (p, saved) => saved.has(phraseKey(p.en))
    ? '<button class="ph-save on" disabled><i class="fa-solid fa-check me-1"></i>A gyűjteményedben</button>'
    : `<button class="ph-save" data-save="${esc(p.en)}"><i class="fa-solid fa-plus me-1"></i>Gyűjteménybe</button>`;

// felolvasas es mentes egy helyen, minden listahoz
export function Wire(root, find, saved) {
    root.addEventListener('click', async (e) => {
        const say = e.target.closest('[data-say]');
        if (say) { speak(say.dataset.say); return; }
        const b = e.target.closest('[data-save]');
        if (!b) return;
        const p = find(b.dataset.save);
        if (!p) return;
        b.disabled = true;
        try {
            await store.glossaryAdd({ word: p.en, meaning: p.hu, phonetic: p.ph, example: p.ex, source: 'kifejezések' });
            saved.add(phraseKey(p.en));
            b.outerHTML = SaveBtn(p, saved);
            toast('Bekerült a gyűjteményedbe, az ismétlésben is elő fog jönni.');
            document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        } catch (ex) { b.disabled = false; toast(ex.message); }
    });
}
