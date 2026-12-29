// Ha az oldal indító fájlja nem töltődött le (pl. átmeneti szerverhiba), ne maradjon fehér az oldal.
document.addEventListener('error', e => {
    if (e.target.id !== 'lp_app') return;
    const main = document.getElementById('lp_main');
    if (!main || main.children.length) return;
    main.innerHTML = '<div class="lp-page"><div class="lp-box"><p class="mb-2">Az oldalt most nem sikerült teljesen betölteni (a szerver átmenetileg nem válaszolt).</p><button class="btn btn-lp">Újratöltés</button></div></div>';
    main.querySelector('button').addEventListener('click', () => location.reload());
}, true);
