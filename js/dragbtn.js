// Lebego gomb athelyezese huzassal (eger, ujj). A helyet a bongeszo jegyzi meg, a legkozelebbi sarokhoz merve,
// igy mas ablakmeretnel is ott marad, es sosem csuszik a kepernyon kivulre, a fejlec vagy az also sav ala.
// Ha a kepernyo bal vagy jobb szelen tul engedik el, vekony full huzodik vissza (tuck osztaly); a fulre koppintva visszajon.
const GAP = 8;

// onPlace(tucked): minden athelyezes utan. Visszaadja: place() ujraszamolja a helyet, tuck() a kozelebbi szelre rejti.
export function makeDraggable(btn, key, { onPlace = () => {} } = {}) {
    let pos = Load(), start = null, dragged = false, edge = '';

    function Load() {
        try {
            const p = JSON.parse(localStorage.getItem(key));
            return p && Number.isFinite(p.x) && Number.isFinite(p.y) ? p : null;
        } catch (e) { return null; }
    }
    function Store() { try { localStorage.setItem(key, JSON.stringify(pos)); } catch (e) { /* privat mod: csak most marad ott */ } }
    const Width = () => document.documentElement.clientWidth;
    // rejtett gombnal is jo meret kell; a ful keskenyebb, mint a gomb
    const Size = () => parseFloat(getComputedStyle(btn).width) || 54;
    const High = (sel) => document.querySelector(sel)?.offsetHeight || 0;

    function Set(left, top) {
        // lenyitott menunel a fejlec az egesz kepernyot kitoltheti: akkor se kerulhessen a gomb a lap aljan kivulre
        const s = Size(), tall = parseFloat(getComputedStyle(btn).height) || s, min = Math.min(High('.lp-nav'), 90) + GAP;
        const y = Math.max(min, Math.min(top, window.innerHeight - High('.lp-tabbar') - tall - GAP));
        const x = pos && pos.tuck && !start ? (pos.tuck === 'r' ? Width() - s : 0) : Math.max(GAP, Math.min(left, Width() - s - GAP));
        Object.assign(btn.style, { left: x + 'px', top: y + 'px', right: 'auto', bottom: 'auto' });
    }

    function Look() {
        const t = pos && pos.tuck || '';
        btn.classList.toggle('tuck', !!t);
        btn.classList.toggle('left', t === 'l');
    }

    function Place() {
        if (!pos || start) return;
        Look();
        const s = Size(), tall = parseFloat(getComputedStyle(btn).height) || s;
        Set(pos.right ? Width() - s - pos.x : pos.x, pos.bottom ? window.innerHeight - tall - pos.y : pos.y);
        onPlace(!!pos.tuck);
    }

    function Save(tuck) {
        const r = btn.getBoundingClientRect(), s = Size(), h = window.innerHeight;
        const left = r.left + (r.width - s) / 2, top = r.top + (r.height - s) / 2;
        const right = left + s / 2 > Width() / 2, bottom = top + s / 2 > h / 2;
        pos = { right, bottom, x: right ? Width() - s - left : left, y: bottom ? h - s - top : top, tuck };
        Store();
        Place();
    }

    function End(e) {
        if (!start || e.pointerId !== start.id) return;
        start = null;
        btn.classList.remove('dragging', 'edge');
        if (!dragged) return;
        Save(edge);
        // a huzas vegi kattintas mar lefutott, a kovetkezo ujra megnyithat
        setTimeout(() => { dragged = false; }, 50);
    }

    btn.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        const r = btn.getBoundingClientRect(), s = Size();
        // a kozepponttol merunk, mert ramutataskor a gomb kicsit megno
        start = { id: e.pointerId, x: e.clientX, y: e.clientY, left: r.left + (r.width - s) / 2, top: r.top + (r.height - s) / 2 };
        dragged = false;
        edge = '';
        btn.setPointerCapture(e.pointerId);
    });
    btn.addEventListener('pointermove', (e) => {
        if (!start || e.pointerId !== start.id) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (!dragged && Math.hypot(dx, dy) < 8) return;
        if (!dragged) {
            dragged = true;
            btn.classList.add('dragging');
            if (btn.classList.contains('tuck')) {
                btn.classList.remove('tuck', 'left');
                start.left = start.x - Size() / 2;
                start.top = start.y - Size() / 2;
            }
        }
        const left = start.left + dx;
        edge = left < -GAP ? 'l' : left > Width() - Size() + GAP ? 'r' : '';
        btn.classList.toggle('edge', !!edge);
        Set(left, start.top + dy);
        onPlace(false);
    });
    btn.addEventListener('pointerup', End);
    btn.addEventListener('pointercancel', End);
    // a gomb alatt levo hivatkozast vagy kepet a bongeszo kulon el akarna huzni, es az megszakitana a mozgatast
    document.addEventListener('dragstart', (e) => { if (start) e.preventDefault(); }, true);
    btn.addEventListener('click', (e) => {
        if (!dragged && !(pos && pos.tuck)) return;
        e.stopImmediatePropagation();
        e.preventDefault();
        if (!dragged) { pos.tuck = ''; Store(); Place(); }
        dragged = false;
    }, true);
    // erintesnel a bongeszo huzas utan neha elnyeli a kattintast, ezert azt a koppintasbol mi inditjuk
    btn.addEventListener('touchend', (e) => {
        if (!e.cancelable) return;
        e.preventDefault();
        if (!dragged) btn.click();
    });
    window.addEventListener('resize', Place);
    Place();
    return { place: Place, tuck: () => Save(btn.getBoundingClientRect().left + Size() / 2 > Width() / 2 ? 'r' : 'l') };
}
