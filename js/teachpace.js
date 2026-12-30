// A tanar tempoja, ahogy a diak kivalasztja: normal, lassabb vagy lassu beszed, es ha keri, minden mondat utan megall,
// hogy legyen ido elolvasni vagy egy szora rakoppintani. Egy beallitas van, minden rajzolt tanarra ervenyes (js/talk.js createSpeaker).
// Uj oldalon: mountPace(ide kerul a beallitas, ide a "Mondd ujra" es a "Kovetkezo mondat" gomb).
const RATE = 'lp_talk_rate', STEP = 'lp_teacher_step';      // masik keszulekre is atmennek (js/sync.js)
const TEMPOS = [[1, 'Normál'], [0.85, 'Lassabb'], [0.7, 'Lassú']];

export const teachRate = () => Number(localStorage.getItem(RATE)) || 1;
export const stopsBySentence = () => localStorage.getItem(STEP) === '1';
const nearest = () => TEMPOS.reduce((best, t) => (Math.abs(t[0] - teachRate()) < Math.abs(best[0] - teachRate()) ? t : best))[0];

let buttons = null, answer = null;
export function mountPace(settings, stepBox) {
    settings.classList.add('tp'); stepBox.classList.add('tp-step');
    stepBox.innerHTML = `<button type="button" class="btn btn-outline-secondary" data-step="again"><i class="fa-solid fa-rotate-left me-2" aria-hidden="true"></i>Mondd újra</button>
        <button type="button" class="btn btn-ink" data-step="next">Következő mondat<i class="fa-solid fa-arrow-right ms-2" aria-hidden="true"></i></button>`;
    stepBox.hidden = true;
    buttons = stepBox;
    const Draw = () => {
        settings.innerHTML = `<span class="tp-t" role="group" aria-label="A tanár tempója"><span>A tanár tempója:</span>${TEMPOS.map(([r, name]) => `<button type="button" data-rate="${r}" aria-pressed="${r === nearest()}">${name}</button>`).join('')}</span>
            <label><input type="checkbox" class="form-check-input" data-stop ${stopsBySentence() ? 'checked' : ''}> Mondatonként megáll</label>`;
    };
    Draw();
    settings.addEventListener('click', (e) => {
        const rate = e.target.closest('[data-rate]')?.dataset.rate;
        if (!rate) return;
        localStorage.setItem(RATE, rate);
        Draw(); settings.querySelector(`[data-rate="${rate}"]`).focus();
        document.dispatchEvent(new CustomEvent('lp:pace'));      // az eppen szolo mondat is azonnal valt
    });
    settings.addEventListener('change', (e) => {
        if (!e.target.matches('[data-stop]')) return;
        e.stopPropagation();
        localStorage.setItem(STEP, e.target.checked ? '1' : '0');
        if (e.target.checked) document.dispatchEvent(new CustomEvent('lp:pace')); else { stepBox.hidden = true; endWait('next'); }
    });
    stepBox.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) { e.stopPropagation(); endWait(b.dataset.step); } });
}
// a ket gomb addig latszik, amig a tanar beszel vagy var; csak varakozaskor nyomhato
const Ready = (on) => buttons.querySelectorAll('button').forEach(b => b.setAttribute('aria-disabled', String(!on)));
export function stepButtons(on) { if (buttons?.isConnected) { buttons.hidden = !(on && stopsBySentence()); Ready(!!answer); } }
// 'next': johet a kovetkezo mondat, 'again': ugyanaz ujra. Ahol nincs kint a ket gomb, ott nem all meg
export const waitForStudent = () => new Promise(res => {
    if (!stopsBySentence() || !buttons?.isConnected) { res('next'); return; }
    answer = res; stepButtons(true);
});
export function endWait(what) { const tell = answer; answer = null; if (buttons) Ready(false); tell?.(what); return !!tell; }
