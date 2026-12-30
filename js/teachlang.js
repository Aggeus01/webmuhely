// Milyen nyelven kapja a diak a magyarazatokat: magyarul vagy angolul. Egyetlen kapcsolo a fejlecben (HU / EN), weben es az appban is.
// Ezt nezi a tanar (Nyelvtan roviden) es a "Mit jelent?" szokartya. Uj magyarazatnal: teachesInEnglish() mondja meg a nyelvet, es
// valtaskor "lp:teachlang" esemeny jon a document-en. Ahol nincs angol szoveg, ott maradjon a magyar.
import { toast } from './ui.js';

const KEY = 'lp_teacher_lang';      // masik keszulekre is atmegy (js/sync.js)
export const teachesInEnglish = () => localStorage.getItem(KEY) === 'en';

const box = () => document.getElementById('lp_teachlang');
const Mark = () => box().querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.lang === 'en') === teachesInEnglish())));

export function initTeachLang() {
    box().innerHTML = '<button type="button" data-lang="hu" title="Magyarázat magyarul" aria-label="Magyarázat magyarul">HU</button><button type="button" data-lang="en" title="Magyarázat angolul" aria-label="Magyarázat angolul">EN</button>';
    Mark();
    box().addEventListener('click', (e) => {
        const lang = e.target.closest('[data-lang]')?.dataset.lang;
        if (!lang || (lang === 'en') === teachesInEnglish()) return;
        localStorage.setItem(KEY, lang);
        Mark();
        toast(lang === 'en' ? 'Mostantól angolul kapod a magyarázatot, ahol már van angolul.' : 'Mostantól magyarul kapod a magyarázatot.');
        document.dispatchEvent(new CustomEvent('lp:teachlang'));
    });
}
// csak belepve latszik; kepernyovaltaskor frissul, mert a beallitas masik keszulekrol is erkezhet
export function showTeachLang(on) { box().hidden = !on; Mark(); }
