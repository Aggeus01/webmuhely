// A konyvtar (~350 fajl, tobb MB) csak akkor toltodik be, amikor tenyleg kell (konyvtar, olvaso, szokartya).
// Igy egy-egy konyvfajl betoltesi hibaja (pl. GitHub Pages 503) nem teszi feherre az egesz oldalt,
// csak a konyvtar ir ki hibat, ujraprobalasi lehetoseggel.
let pending = null;
let tries = 0;

export function loadBooks() {
    if (!pending) {
        const url = './index.js' + (tries ? '?retry=' + tries : '');
        tries++;
        pending = import(url).catch(e => { pending = null; throw e; });
    }
    return pending;
}

// hibauzenet a konyvtar helyen (nem az egesz oldalon)
export function booksError(el, e) {
    el.innerHTML = `<div class="lp-page"><div class="lp-box">
        <div class="mb-2"><i class="fa-solid fa-triangle-exclamation text-warning me-1"></i>A könyvtárat most nem sikerült betölteni (a szerver átmenetileg nem válaszolt). Próbáld újra pár másodperc múlva.</div>
        <div class="small text-muted mb-2">${String(e?.message || e || '').replace(/[<>&]/g, '')}</div>
        <button class="btn btn-lp btn-sm" type="button"><i class="fa-solid fa-rotate-right me-1"></i>Újrapróbálás</button></div></div>`;
    el.querySelector('button').onclick = () => location.reload();
}
