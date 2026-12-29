// Lebego gomb athelyezese huzassal (eger, ujj). A helyet a bongeszo jegyzi meg, a legkozelebbi sarokhoz merve,
// igy mas ablakmeretnel is ott marad, es sosem csuszik a kepernyon kivulre, a fejlec vagy az also sav ala.
const GAP = 8;

// others: masik lebego gombok, amiket nem takarhat el; onPlace(moved): minden athelyezes utan
export function makeDraggable(btn, key, { others = '', onPlace = () => {} } = {}) {
    let pos = Load(), start = null, dragged = false;

    function Load() {
        try {
            const p = JSON.parse(localStorage.getItem(key));
            return p && Number.isFinite(p.x) && Number.isFinite(p.y) ? p : null;
        } catch (e) { return null; }
    }
    // rejtett gombnal is jo meret kell
    const Size = () => parseFloat(getComputedStyle(btn).width) || 54;
    const High = (sel) => document.querySelector(sel)?.offsetHeight || 0;

    function Clamp(left, top) {
        // lenyitott menunel a fejlec az egesz kepernyot kitoltheti: akkor se kerulhessen a gomb a lap aljan kivulre
        const s = Size(), min = Math.min(High('.lp-nav'), 90) + GAP;
        return {
            left: Math.max(GAP, Math.min(left, document.documentElement.clientWidth - s - GAP)),
            top: Math.max(min, Math.min(top, window.innerHeight - High('.lp-tabbar') - s - GAP)),
        };
    }

    function Set(left, top) {
        const p = Clamp(left, top);
        Object.assign(btn.style, { left: p.left + 'px', top: p.top + 'px', right: 'auto', bottom: 'auto' });
        return p;
    }

    // ha egy masik gombra kerulne, fole (ha ott nincs hely, ala) tesszuk
    function Avoid(p) {
        const s = Size();
        for (const o of others ? document.querySelectorAll(others) : []) {
            const r = o.getBoundingClientRect();
            if (!r.width || p.left >= r.right || p.left + s <= r.left || p.top >= r.bottom || p.top + s <= r.top) continue;
            const up = r.top - s - GAP;
            p = Set(p.left, Clamp(p.left, up).top === up ? up : r.bottom + GAP);
        }
        return p;
    }

    function Place() {
        if (!pos || start) return;
        const s = Size();
        Avoid(Set(pos.right ? document.documentElement.clientWidth - s - pos.x : pos.x, pos.bottom ? window.innerHeight - s - pos.y : pos.y));
        onPlace(true);
    }

    function Save() {
        const r = Avoid({ left: parseFloat(btn.style.left), top: parseFloat(btn.style.top) });
        const s = Size(), w = document.documentElement.clientWidth, h = window.innerHeight;
        const right = r.left + s / 2 > w / 2, bottom = r.top + s / 2 > h / 2;
        pos = { right, bottom, x: right ? w - s - r.left : r.left, y: bottom ? h - s - r.top : r.top };
        try { localStorage.setItem(key, JSON.stringify(pos)); } catch (e) { /* privat mod: csak most marad ott */ }
    }

    function End(e) {
        if (!start || e.pointerId !== start.id) return;
        start = null;
        btn.classList.remove('dragging');
        if (!dragged) return;
        Save();
        onPlace(true);
        // a huzas vegi kattintas mar lefutott, a kovetkezo ujra megnyithat
        setTimeout(() => { dragged = false; }, 50);
    }

    btn.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        const r = btn.getBoundingClientRect(), s = Size();
        // a kozepponttol merunk, mert ramutataskor a gomb kicsit megno
        start = { id: e.pointerId, x: e.clientX, y: e.clientY, left: r.left + (r.width - s) / 2, top: r.top + (r.height - s) / 2 };
        dragged = false;
        btn.setPointerCapture(e.pointerId);
    });
    btn.addEventListener('pointermove', (e) => {
        if (!start || e.pointerId !== start.id) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (!dragged && Math.hypot(dx, dy) < 8) return;
        dragged = true;
        btn.classList.add('dragging');
        Set(start.left + dx, start.top + dy);
        onPlace(true);
    });
    btn.addEventListener('pointerup', End);
    btn.addEventListener('pointercancel', End);
    // a gomb alatt levo hivatkozast vagy kepet a bongeszo kulon el akarna huzni, es az megszakitana a mozgatast
    document.addEventListener('dragstart', (e) => { if (start) e.preventDefault(); }, true);
    btn.addEventListener('click', (e) => { if (dragged) { dragged = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    // erintesnel a bongeszo huzas utan neha elnyeli a kattintast, ezert azt a koppintasbol mi inditjuk
    btn.addEventListener('touchend', (e) => {
        if (!e.cancelable) return;
        e.preventDefault();
        if (!dragged) btn.click();
    });
    window.addEventListener('resize', Place);
    Place();
    return Place;
}
