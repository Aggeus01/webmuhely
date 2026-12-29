// Nyomtatás és újratöltés gomb: <button data-page="print"> vagy <button data-page="reload">.
// (Az oldal biztonsági szabálya az onclick="..." kódot nem engedi lefutni.)
const ACTIONS = { print: () => window.print(), reload: () => location.reload() };
document.addEventListener('click', e => {
    const button = e.target.closest?.('button[data-page]');
    if (button) ACTIONS[button.dataset.page]?.();
});
