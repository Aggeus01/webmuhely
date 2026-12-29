// Közös darabok az app saját képernyőihez.
import { esc } from '../../js/ui.js';
export { esc };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const ic = n => `<i class="fa-solid ${n}" aria-hidden="true"></i>`;
export const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const SZINTEK = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const fejlec = (cim, jobb = '') => `<header class="fej"><button class="vissza" data-vissza aria-label="Vissza">${ic('fa-arrow-left')}</button><b>${esc(cim)}</b>${jobb}</header>`;
export const csik = (i, n) => `<div class="csik"><i style="width:${i / n * 100}%"></i></div>`;
export const sor = x => `<a class="sor" href="#${x.href}">${ic(x.icon)}<span><b>${esc(x.nev)}</b><small>${esc(x.le || '')}</small></span>${ic('fa-chevron-right')}</a>`;
export const szintSor = (aktiv, lista = SZINTEK) => `<div class="szintek" role="group" aria-label="Szint">${lista.map(s => `<button data-szint="${s}" aria-pressed="${s === aktiv}">${s}</button>`).join('')}</div>`;
export const varunk = (cim) => `${cim ? fejlec(cim) : ''}<div class="varunk" role="status">${ic('fa-spinner fa-spin')} Egy pillanat…</div>`;

// ---------- lap alulról ----------
let elozo = null;
export const lapNyitva = () => !$('#lap').hidden;
export function lap(html) {
    if (!lapNyitva()) elozo = document.activeElement;
    $('#lap .benne').innerHTML = html;
    $('#lap').hidden = false;
    requestAnimationFrame(() => $('#lap').classList.add('fent'));
    $('#lap .benne').focus();
    return $('#lap .benne');
}
export function lapZar() { $('#lap').classList.remove('fent'); $('#lap').hidden = true; elozo?.focus?.(); }

// külső cím a telefon böngészőjében
export const kint = url => window.open(url, '_blank', 'noopener');
export const WEB = 'https://aggeus01.github.io/webmuhely/';
