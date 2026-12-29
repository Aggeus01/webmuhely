// Megszólítás: vagy ez, vagy az. Balra a négy eset, jobbra a gyakorlás: megszólítás, majd a hozzá tartozó elköszönés.
// Hiba után másik helyzet jön ugyanarra az esetre.
import { esc } from '../ui.js';
import { shuffle, randomItem } from '../util.js';
import { RULES, ADDRESS_CASES, helloOptions, byeOptions, byeWhy } from '../data/letterkit/address.js';

export function mountAddress(box) {
    box.innerHTML = `<div class="lk-two"><div><h2>Tudom, kinek írok?</h2><p>Ez az első kérdés, mert ez dönti el az első és az utolsó sort. A kettő párban jár.</p>
        <div class="lk-facts">${RULES.map(([who, hello, bye, note]) => `<div><b>${esc(who)}</b><em lang="en">${esc(hello)} … ${esc(bye)}</em><span class="lk-note">${esc(note)}</span></div>`).join('')}</div>
        <p>Magánszemélytől is vehetsz valamit. Olyankor tudod a nevét, és a levélben is ő szerepel: <span lang="en">from your shop</span> helyett <b lang="en">from you</b>.</p></div>
        <div class="lk-drill"></div></div>`;
    const drill = box.querySelector('.lk-drill');
    let queue = shuffle(ADDRESS_CASES), n = 0;
    const Ask = (item, title, options, right, next) => {
        const list = shuffle(options);
        let slipped = false;
        drill.innerHTML = `<p class="lk-count">${n + 1}. helyzet</p><div class="lk-task" lang="en">${esc(item[1])}</div><h2>${title}</h2>
            <div class="lk-pick" lang="en">${list.map((o, i) => `<button type="button" data-o="${i}">${esc(o[0])}</button>`).join('')}</div><div role="status"></div>`;
        drill.onclick = (e) => {
            const b = e.target.closest('[data-o]');
            if (!b || drill.querySelector('.lk-next')) return;
            const why = list[b.dataset.o][1], status = drill.querySelector('[role=status]');
            if (why) { slipped = true; b.classList.add('bad'); b.disabled = true; status.innerHTML = `<p class="lk-no">${esc(why)}</p>`; return; }
            b.classList.add('good');
            status.innerHTML = `<p class="lk-yes">${esc(right)}</p><button type="button" class="btn btn-lp lk-next">Tovább</button>`;
            const go = status.querySelector('button');
            go.focus({ preventScroll: true });
            go.onclick = (ev) => { ev.stopPropagation(); next(slipped); };
        };
    };
    const Next = () => {
        if (!queue.length) queue = shuffle(ADDRESS_CASES);
        const item = queue.shift(), known = item[2];
        Ask(item, 'Hogyan szólítod meg?', helloOptions(item), known ? `Benne van a neve a feladatban, tehát használod: ${known}.` : 'Nincs név a feladatban, ezért férfit és nőt is megszólítasz.', (slip1) =>
            Ask(item, 'És hogyan köszönsz el?', byeOptions(item), byeWhy(item), (slip2) => {
                n++;
                // hiba után ugyanarra az esetre más helyzet
                if (slip1 || slip2) { const same = randomItem(ADDRESS_CASES.filter(c => c[0] === item[0] && c !== item)); queue = [same, ...queue.filter(c => c !== same)]; }
                Next();
            }));
    };
    Next();
}
