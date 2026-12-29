// A könyvtár az appban: a lista kicsi, egy könyv szövege csak megnyitáskor töltődik be.
let pending = null;
export function loadBooks() { return pending ||= import('#gen/lista.js').catch(e => { pending = null; throw e; }); }
export async function loadBook(id) {
    const { TOLTO } = await import('#gen/tolto.js');
    return TOLTO[id] ? (await TOLTO[id]()).default : null;
}
export function booksError(el, e) {
    el.innerHTML = `<div class="lp-page"><div class="lp-box"><p>A könyvtár most nem nyílt meg.</p><p class="small text-muted">${String(e?.message || e || '').replace(/[<>&]/g, '')}</p>
        <button class="btn btn-lp" type="button">Újrapróbálás</button></div></div>`;
    el.querySelector('button').onclick = () => location.reload();
}
