// Sajat szavakkal: a level- es vizsgairo mezokbe kivulrol nem lehet kesz szoveget bemasolni (billentyu, jobb gomb, behuzas,
// telefonos vagolap-javaslat). Amit a diak ugyanitt irt, azt kivaghatja, masolhatja es athelyezheti.
import { toast } from './ui.js';

const MSG = 'Ide nem lehet máshonnan szöveget bemásolni. Írd meg a saját szavaiddal, ebből tanulsz a legtöbbet!';
const JUMP = 60;                 // egyszerre ennyinel tobb uj betu mar nem gepeles (a telefon billentyuzete is be tud illeszteni)
const own = [];                  // az ezekbol a mezokbol kimasolt szovegek
const Same = t => String(t || '').replace(/\s+/g, ' ').trim();
const Mine = t => { const s = Same(t); return !s || own.includes(s); };
let toldAt = 0;
function Tell() { if (Date.now() - toldAt > 1500) { toldAt = Date.now(); toast(MSG, 4500); } }

export function ownWords(ta) {
    let prev = ta.value, okAt = 0, dragging = false;
    const Keep = () => { const s = Same(ta.value.slice(ta.selectionStart, ta.selectionEnd)); if (s && !own.includes(s)) { own.push(s); if (own.length > 50) own.shift(); } };
    const Allowed = () => Date.now() - okAt < 1000;
    ta.addEventListener('copy', Keep);
    ta.addEventListener('cut', Keep);
    ta.addEventListener('dragstart', () => { dragging = true; });
    ta.addEventListener('dragend', () => { dragging = false; });
    ta.addEventListener('paste', e => {
        if (Mine(e.clipboardData?.getData('text/plain'))) { okAt = Date.now(); return; }
        e.preventDefault(); Tell();
    });
    ta.addEventListener('drop', e => {
        if (dragging) { okAt = Date.now(); return; }
        e.preventDefault(); Tell();
    });
    ta.addEventListener('beforeinput', e => {
        prev = ta.value;
        if (/^insertFrom(Paste|Drop|Yank)/.test(e.inputType) && !Allowed() && !dragging) { e.preventDefault(); Tell(); }
    });
    // elso helyen fusson (capture), hogy a visszavont szoveg ne mentodjon el
    ta.addEventListener('input', e => {
        const jump = ta.value.length - prev.length;
        if (e.isTrusted && jump > JUMP && !/^(history|delete)|dictation/i.test(e.inputType || '') && !Allowed() && !Mine(e.data)) {
            ta.value = prev;
            ta.setSelectionRange(prev.length, prev.length);
            Tell();
        }
    }, true);
}
