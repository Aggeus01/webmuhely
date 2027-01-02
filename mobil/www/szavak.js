// Szavak: témaválasztó, lapozható szókártyák, napi ismétlés.
// Kétféle szó van: a témák szavai (ismétlésük ezen a telefonon, lp_vocab_srs) és a saját szótárfüzet (a közös adatbázisban).
import * as store from '../../js/store.js';
import { VOCAB_GROUPS, VOCAB_LEVELS, topicById, loadTopic } from '../../js/data/vocab/index.js';
import { SrsMark } from '../../js/views/vocab.js';
import { nextReview, isDue } from '../../js/srs.js';
import { logActivity } from '../../js/activity.js';
import { speak, toast } from '../../js/ui.js';
import { lookupWord } from '../../js/data/words.js';
import { $, $$, esc, ic, mix, fejlec, csik, szintSor, varunk, SZINTEK } from './kozos.js';

const LV = 'lp_vocab_lv', DB = 10;
const srs = () => { try { return JSON.parse(localStorage.getItem('lp_vocab_srs')) || {}; } catch (e) { return {}; } };
const kulcs = w => w.topic + ':' + w.en.toLowerCase();
const szintem = () => { const l = localStorage.getItem(LV); return SZINTEK.includes(l) ? l : SZINTEK.includes(store.currentUser()?.level) ? store.currentUser().level : 'A1'; };

// ma esedékes szavak: a saját szótárfüzetből és a témákból; ugyanaz a szó csak egyszer
export async function esedekes() {
    const lista = await store.glossaryList().catch(() => []);
    const sajat = lista.filter(isDue).map(g => { const h = lookupWord(g.word); return { en: g.word, hu: g.meaning, ph: g.phonetic, ex: g.example, emoji: h?.emoji || '', g }; }).filter(w => w.hu);
    const van = new Set(sajat.map(w => w.en.toLowerCase())), most = new Date();
    const temas = Object.values(srs()).filter(s => s.w && new Date(s.d) <= most && !van.has(s.w.en.toLowerCase())).map(s => s.w);
    return [...sajat, ...temas];
}

export function temak(main) {
    let lv = szintem(), q = '';
    main.innerHTML = fejlec('Szavak témánként') + `<div class="belso"><div id="sz"></div><label class="kerm">${ic('fa-magnifying-glass')}<input type="search" placeholder="Téma keresése" autocomplete="off" aria-label="Téma keresése"></label><div id="tl"></div></div>`;
    const s = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const rajz = () => {
        const all = srs(), megy = id => Object.entries(all).filter(([k]) => k.startsWith(id + ':')).length;
        $('#sz').innerHTML = szintSor(lv, VOCAB_LEVELS.filter(l => SZINTEK.includes(l)));
        $$('#sz [data-szint]').forEach(b => { b.onclick = () => { lv = b.dataset.szint; localStorage.setItem(LV, lv); rajz(); }; });
        const cs = VOCAB_GROUPS.map(g => [g.group, g.items.map(x => [topicById(x.id), topicById(x.id).counts[lv] || 0]).filter(([t, n]) => n > 4 && s(t.name + ' ' + g.group).includes(s(q)))]).filter(x => x[1].length);
        $('#tl').innerHTML = cs.map(([nev, l]) => `<h2>${esc(nev)}</h2><div class="temaracs">${l.map(([t, n]) => { const m = megy(t.id); return `<a href="#/kartya/${t.id}/${lv}"><span>${t.emoji}</span><b>${esc(t.name)}</b><small>${n} szó${m ? `, ${m} gyakorolt` : ''}</small></a>`; }).join('')}</div>`).join('') || '<p class="halk">Ezen a szinten nincs ilyen téma. Próbálj másik szintet.</p>';
    };
    rajz();
    $('.kerm input', main).oninput = e => { q = e.target.value.trim(); rajz(); };
}

export async function ismetles(main) {
    main.innerHTML = varunk();
    const l = await esedekes(), sajat = l.filter(w => w.g).length;
    if (!main.isConnected) return;
    main.innerHTML = `<section class="focim"><h1>Ismétlés</h1><p>${l.length ? 'Ezeket a szavakat ma érdemes átnézni.' : 'Mára mindent átnéztél.'}</p></section><div class="belso">${l.length
        ? `<a class="nagygomb" href="#/kartya/ismetles"><b>${l.length}</b><span>szó vár rád<small>körülbelül ${Math.max(1, Math.ceil(l.length / 5))} perc</small></span>${ic('fa-play')}</a>
           ${sajat ? `<a class="gomb vil" href="#/review">${ic('fa-keyboard')} Írd le vagy mondd ki</a>` : ''}
           <div class="szolista">${l.slice(0, 40).map(w => `<p>${w.emoji ? `<span>${w.emoji}</span>` : ''}<b lang="en">${esc(w.en)}</b><em>${esc(w.ph || '')}</em><span>${esc(w.hu)}</span></p>`).join('')}</div>${l.length > 40 ? `<p class="halk">és még ${l.length - 40} szó</p>` : ''}`
        : `<p>Tanulj új szavakat. Amit nem tudsz, holnap itt vár.</p><a class="gomb" href="#/vocab">Új szavak</a>`}<a class="gomb vil" href="#/glossary">${ic('fa-book')} Szótárfüzetem</a></div>`;
}

export async function kartya(main, id, szint) {
    const ism = id === 'ismetles', t = ism ? { name: 'Ismétlés' } : topicById(id);
    if (!t) { location.replace('#/vocab'); return; }
    main.innerHTML = varunk(t.name);
    const lv = szint || szintem();
    let mind;
    if (ism) mind = mix(await esedekes()).slice(0, 20);
    else {
        // elöl az esedékes, utána a még nem látott, végül a már jól menő szavak
        const all = srs(), most = new Date(), rang = w => { const s = all[kulcs(w)]; return !s ? 1 : new Date(s.d) <= most ? 0 : 2 + (s.b || 0); };
        mind = mix((await loadTopic(id)).filter(w => w.level === lv)).sort((a, b) => rang(a) - rang(b)).slice(0, DB);
    }
    if (!main.isConnected) return;
    if (!mind.length) { location.replace(ism ? '#/ismetles' : '#/vocab'); return; }
    let i = 0, jo = 0;
    const nem = [];
    const jelol = async (w, ok) => {
        if (!w.g) return SrsMark(w, ok);
        try { await store.glossaryUpdate(w.g.id, { ...nextReview(w.g.box || 0, ok), correct: (w.g.correct || 0) + (ok ? 1 : 0), wrong: (w.g.wrong || 0) + (ok ? 0 : 1), remind: ok ? false : w.g.remind }); }
        catch (e) { toast(e.message, 4000); }
    };
    const vege = () => {
        const temas = mind.filter(w => !w.g).length;
        if (temas) logActivity('vocab', Math.max(3, Math.min(jo, temas)));
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        const uj = nem.filter(w => !w.g);
        main.innerHTML = fejlec('Kész') + `<div class="eredmeny"><div class="nagy">${jo}<small> / ${mind.length}</small></div><h2>${nem.length ? 'Amit nem tudtál, holnap visszajön az ismétlésben' : 'Mindet tudtad'}</h2>
            <div class="szolista">${nem.map(w => `<p><b lang="en">${esc(w.en)}</b> ${esc(w.hu)}</p>`).join('')}</div>
            ${uj.length ? `<button class="gomb vil" id="ment">${ic('fa-book')} Ezeket a saját szótárfüzetembe</button>` : ''}
            ${ism ? '' : `<button class="gomb" id="ujra">Következő ${DB} szó</button><a class="gomb vil" href="#/vocab/${id}?${lv}">Más gyakorlatok ezekkel</a>`}<a class="${ism ? 'gomb' : 'link'}" href="#/">Vissza a kezdőre</a></div>`;
        if ($('#ujra')) $('#ujra').onclick = () => kartya(main, id, szint);
        if ($('#ment')) $('#ment').onclick = async (e) => {
            const b = e.currentTarget; b.disabled = true;
            try { for (const w of uj) await store.glossaryAdd({ word: w.en, meaning: w.hu, phonetic: w.ph, example: w.ex, source: 'téma: ' + t.name }); b.textContent = 'Bekerült a szótárfüzetedbe'; }
            catch (ex) { b.disabled = false; toast(ex.message, 4000); }
        };
    };
    const rajz = () => {
        if (i >= mind.length) return vege();
        const w = mind[i];
        main.innerHTML = fejlec(t.name, `<span class="szam">${i + 1} / ${mind.length}</span>`) + csik(i, mind.length) + `
            <div class="pakli">${mind[i + 1] ? '<div class="lapka hatso"></div>' : ''}<div class="lapka" id="lapka" tabindex="0" role="button" aria-label="Kártya megfordítása" data-noword><span class="jel tudom">Tudom</span><span class="jel nemt">Még nem</span>${w.emoji ? `<span class="kepe">${w.emoji}</span>` : ''}<b lang="en" class="${w.en.length > 16 ? 'hosszu' : ''}">${esc(w.en)}</b><span class="kiejt">${esc(w.ph || '')}</span><div class="felelet" hidden><strong>${esc(w.hu)}</strong>${w.ex ? `<p lang="en">${esc(w.ex)}</p>` : ''}</div><span class="tipp">Koppints a jelentésért</span></div></div>
            <div class="dontes"><button class="nem" data-d="0" aria-label="Még nem tudom">${ic('fa-xmark')}</button><button class="hang" aria-label="Meghallgatom">${ic('fa-volume-high')}</button><button class="igen" data-d="1" aria-label="Tudom">${ic('fa-check')}</button></div>`;
        const L = $('#lapka');
        let x0 = null, dx = 0, huzta = false, zart = false;
        const dont = ok => {
            if (zart) return;
            zart = true; jelol(w, ok);
            if (ok) jo++; else nem.push(w);
            L.style.transition = 'transform .22s ease-in'; L.style.transform = `translateX(${ok ? 130 : -130}%) rotate(${ok ? 18 : -18}deg)`;
            setTimeout(() => { if (L.isConnected) { i++; rajz(); } }, 210);
        };
        const fordit = () => { $('.felelet', L).hidden = false; $('.tipp', L).textContent = 'Húzd jobbra, ha tudtad, balra, ha nem'; };
        L.onpointerdown = e => { x0 = e.clientX; dx = 0; huzta = false; L.setPointerCapture(e.pointerId); L.style.transition = 'none'; };
        L.onpointermove = e => { if (x0 === null || zart) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) huzta = true; L.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; L.style.setProperty('--j', Math.max(0, Math.min(1, dx / 90))); L.style.setProperty('--b', Math.max(0, Math.min(1, -dx / 90))); };
        L.onpointerup = L.onpointercancel = e => { if (x0 === null) return; x0 = null; if (e.type === 'pointerup' && Math.abs(dx) > 90) return dont(dx > 0); L.style.transition = 'transform .2s'; L.style.transform = ''; L.style.setProperty('--j', 0); L.style.setProperty('--b', 0); if (!huzta && e.type === 'pointerup') fordit(); };
        L.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fordit(); } if (e.key === 'ArrowRight') dont(true); if (e.key === 'ArrowLeft') dont(false); };
        $$('[data-d]', main).forEach(b => { b.onclick = () => dont(b.dataset.d === '1'); });
        $('.hang', main).onclick = () => speak(w.en);
    };
    rajz();
}
