// Elforditott telefonon a tabla kitolti a kepernyot, mint egy video (kinezete: css/turnedboard.css). A tabla fajtaja menet kozben valthato:
// az uj tabla megkapja, ami a regin mar kint volt, a tanar pedig ugyanott beszel tovabb.
export const TURNED = matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');

// make: megrajzolja az eppen kello tablat (js/tenseboard.js vagy js/phoneboard.js)
export function switchingBoard(make) {
    let board = make(), cell = 0, written = [], entered = false, frozen = true;
    const remember = {
        show(i) { cell = i; written = []; },
        write(text) { written.push(text); },
        clear() { written.push(null); },
        enter() { entered = true; frozen = false; },
        freeze(on) { frozen = on; },
    };
    const same = Object.fromEntries(Object.keys(board).map(name => [name, (...args) => { remember[name]?.(...args); return board[name](...args); }]));
    return {
        ...same,
        swap() {
            board.destroy();
            board = make();
            board.show(cell);
            if (entered) { board.enter(); board.stand(); }
            written.forEach(text => (text === null ? board.clear() : board.write(text, 0)));
            board.freeze(frozen);
        },
    };
}

// ahol a bongeszo engedi, elforditaskor a cimsor is eltunik
export function fillScreen(on) {
    const page = document.documentElement;
    if (on && document.fullscreenEnabled && !document.fullscreenElement) page.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    if (!on && document.fullscreenElement === page) document.exitFullscreen().catch(() => {});
}
