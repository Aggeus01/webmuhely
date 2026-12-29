// Kiejtesjavito mikrofonnal (#/pron): kimondod a mondatot, a gep megmutatja, melyik szot ertette felre,
// es melyik hangot ejtetted valoszinuleg magyarosan (th, w, r, æ, rovid/hosszu i, -ed). Nagybetus magyaros atirassal.
// A beszedfelismeres a bongeszoe: ha egy szot rosszul ert, az jo jel arra, hogy egy angol is felreertene.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { say, stopVoice } from '../voice.js';
import { canDictate, hearOnce, recordAudio, alignWords, Words } from '../mic.js';
import { phoneticHu } from '../phonetic.js';
import { logActivity } from '../activity.js';
import { mountHear } from '../hear.js';
import { QUICK_QUESTIONS } from '../data/speaking.js';

const STATS_KEY = 'lp_pron_stats';
const VOICED_TH = new Set(['the', 'this', 'that', 'these', 'those', 'they', 'them', 'their', 'there', 'then', 'than', 'though', 'with', 'mother', 'father', 'brother', 'other', 'weather', 'together', 'without', 'clothes', 'breathe', 'smooth', 'rather', 'either', 'neither', 'whether']);

// hang: nev, mi a baj magyarul, hogyan kell, felismero minta, magyaros "rossz" atiras + helyes atiras peldai, mondatok
export const SOUNDS = [
    { id: 'th', name: 'th (zöngétlen) – think', icon: '👅', test: w => /th/.test(w) && !VOICED_TH.has(w),
      bad: 'A magyar fül SZ-nek vagy T-nek hallja, és a magyar szájból „SZINK” vagy „TINK” lesz.',
      how: 'Tedd a nyelved hegyét lazán a felső és alsó fogaid közé (kicsit kilóghat), és fújj ki levegőt, mint egy halk sziszegés, de a nyelv a fogak között marad.',
      pairs: [['think', 'SZINK ✗', '(TH)INK ✓'], ['three', 'SZRÍ / TRÍ ✗', '(TH)RÍ ✓'], ['thank you', 'SZENK JÚ ✗', '(TH)ENK JÚ ✓']],
      sents: ['I think three is enough.', 'Thank you for the birthday present.', 'Thirty thousand people thought it was healthy.', 'Both of my teeth hurt on Thursday.', 'He threw the ball through the window.', 'Maths is my third favourite subject.'],
      sub: { sink: 'think', tink: 'think', tree: 'three', free: 'three', tank: 'thank', sank: 'thank', mouse: 'mouth', first: 'thirst', fought: 'thought', taught: 'thought', tin: 'thin', sin: 'thin', fourth: 'forth' } },
    { id: 'dh', name: 'th (zöngés) – the, this', icon: '👄', test: w => VOICED_TH.has(w),
      bad: 'Magyarosan D vagy Z lesz belőle: „DÖ”, „DISZ”, „ZÁT”.',
      how: 'Ugyanaz a nyelvtartás, mint a think-nél (nyelvhegy a fogak között), de most zümmögjön is a torkod, mint a Z-nél.',
      pairs: [['the', 'DÖ ✗', '(DH)Ö ✓'], ['this', 'DISZ / ZISZ ✗', '(DH)ISZ ✓'], ['mother', 'MADÖR ✗', 'MA(DH)Ö ✓']],
      sents: ['This is the weather they like.', 'My mother and father live together.', 'There are those other things over there.', 'I would rather go with them.', 'Is this their brother?'],
      sub: { day: 'they', dare: 'there', dis: 'this', dat: 'that', den: 'then', zen: 'then', breed: 'breathe', udder: 'other' } },
    { id: 'w', name: 'w – we, west', icon: '😗', test: w => /^w|^wh|qu/.test(w) && !/^wr/.test(w),
      bad: 'A magyarban nincs w hang, ezért V lesz belőle: „VÍ VENT” – így a west-ből vest (trikó), a wine-ból vine (szőlőtő).',
      how: 'Csücsörítsd a szádat, mintha U-t mondanál, a fogaid NE érjenek az alsó ajkadhoz, és a csücsörből nyisd ki a hangot: „U-ESZT”.',
      pairs: [['we', 'VÍ ✗', 'UÍ ✓'], ['west', 'VESZT ✗', 'UESZT ✓'], ['wine', 'VÁJN ✗', 'UÁJN ✓']],
      sents: ['We went west on Wednesday.', 'Why would William wait for the weather?', 'What a wonderful white wine!', 'Will you walk with me to work?', 'The queen was quite quiet.'],
      sub: { vest: 'west', vine: 'wine', verse: 'worse', vet: 'wet', vow: 'wow', vale: 'whale', veil: 'whale', vent: 'went', viper: 'wiper' } },
    { id: 'r', name: 'r – red, really', icon: '🌀', test: w => /^r|[^aeiou]r/.test(w) && !/[^aeiou]r$/.test(w),
      bad: 'A magyar r pörgetett (a nyelv rezeg). Az angol r-nél a nyelv semmihez nem ér. A brit kiejtésben a szó végi és mássalhangzó előtti r néma: car = KÁ, park = PÁK.',
      how: 'Húzd hátra kicsit a nyelved hegyét, ne érintse a szájpadlást, és ne rezegjen. Az ajkad kicsit csücsörödik. Szó végén (brit kiejtés) egyszerűen hagyd el.',
      pairs: [['red', 'RRED (pörgetve) ✗', 'UÖED, lágyan ✓'], ['car', 'KÁRR ✗', 'KÁ ✓ (brit)'], ['really', 'RRÍLI ✗', 'RÍLI, lágy r ✓']],
      sents: ['Red roses are really rare.', 'Rachel ran around the river.', 'The car park is near the art centre.', 'I really prefer reading in the morning.', 'Three brown rabbits ran right round the garden.'],
      sub: { led: 'red', light: 'right', lead: 'read', long: 'wrong', law: 'raw', lice: 'rice', collect: 'correct', fly: 'fry' } },
    { id: 'ae', name: 'æ – cat, bad', icon: '😬', test: w => /^[^aeiou]*a[^aeiouwyrl]/.test(w) && !/^(was|what|want|watch|water|wash|swan|quality|any|many|father|car|art|park|class|half|path|after|ask|fast|last|past|grass|dance|can't|banana|plant)$/.test(w),
      bad: 'A magyar szájban E vagy A lesz: a bad (rossz) és a bed (ágy), a man és a men összemosódik.',
      how: 'Nyisd ki nagyon a szádat, mintha A-t mondanál, de közben mondj E-t. A hang a kettő között van: „Ä”.',
      pairs: [['bad', 'BED ✗', 'BÄD ✓'], ['man', 'MEN ✗', 'MÄN ✓'], ['cat', 'KET ✗', 'KÄT ✓']],
      sents: ['The black cat sat on my bag.', 'That man has a bad back.', 'Pack your bag and catch the cab.', 'Sam had a happy family.', 'Jack sang a sad song.'],
      sub: { bed: 'bad', men: 'man', pen: 'pan', ket: 'cat', said: 'sad', bet: 'bat', set: 'sat', ten: 'tan', beg: 'bag', hed: 'had', head: 'had' } },
    { id: 'ii', name: 'i / í – ship, sheep', icon: '🐑', test: w => /ee|ea|ie|^[^aeiou]*i[^aeiou]+e?$/.test(w),
      bad: 'Magyarul a rövid és hosszú i csak hosszban más. Angolul a rövid i lazább, nyitottabb (majdnem É), a hosszú í feszes. Ha rosszul mondod, a ship (hajó) sheep (birka) lesz.',
      how: 'Rövid i: lazítsd el az ajkadat, rövid, „É felé hajló” I. Hosszú í: mosolyogj, feszítsd az ajkad, és nyújtsd.',
      pairs: [['ship', 'SÍP ✗', 'SIP (laza) ✓'], ['sheep', 'SIP ✗', 'SÍÍP (mosolygós) ✓'], ['live', 'LÍV ✗', 'LIV ✓']],
      sents: ['The sheep is on the ship.', 'Please sit in this seat.', 'I feel I should fill the glass.', 'Did you leave or do you live here?', 'We eat beans with a big spoon.'],
      sub: { sheep: 'ship', ship: 'sheep', seat: 'sit', sit: 'seat', leave: 'live', live: 'leave', feel: 'fill', fill: 'feel', beach: 'bitch', heat: 'hit', hit: 'heat' } },
    { id: 'ed', name: '-ed a múlt idő végén', icon: '⏪', test: w => /ed$/.test(w) && w.length > 3,
      bad: 'Magyarul minden betűt kiejtünk, így „VÖRKED”, „PLÉJED” lesz belőle. Angolul az -ed legtöbbször csak egy T vagy D hang!',
      how: 'Zöngétlen hang után (k, p, s, sh, ch, f) → T: worked = VÖKT. Zöngés után → D: played = PLÉJD. Csak t vagy d után lesz külön szótag: wanted = VONTID.',
      pairs: [['worked', 'VÖRKED ✗', 'VÖKT ✓'], ['played', 'PLÉJED ✗', 'PLÉJD ✓'], ['wanted', 'VONTED ✓', 'VONTID ✓ (itt külön szótag)']],
      sents: ['I worked late and walked home.', 'She played the piano and laughed.', 'We needed help, so we asked a friend.', 'They watched a film and talked about it.', 'He finished his homework and relaxed.'],
      sub: {} },
];

function Stats() { try { return JSON.parse(localStorage.getItem(STATS_KEY)) || {}; } catch (e) { return {}; } }

export async function viewPron(main, sid) {
    setAiContext('Kiejtésjavító mikrofonnal');
    const accent = localStorage.getItem('lp_accent') === 'US' ? 'US' : 'GB';
    if (sid === 'hear') return Hear(main);
    const sound = SOUNDS.find(s => s.id === sid);
    if (!sound) return Hub(main);
    let k = 0, rec = null, busy = false;
    main.innerHTML = `<div class="lp-page"><div style="max-width:820px;margin:0 auto">
        <a href="#/pron" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Kiejtésjavító</a>
        <h2 class="mt-2" style="font-size:22px;font-weight:700">${sound.icon} ${esc(sound.name)}</h2>
        <div class="lp-box"><div class="lp-fix mb-2"><b>A magyar csapda:</b> ${esc(sound.bad)}</div>
            <div class="lp-tip mb-2"><b>Így csináld:</b> ${esc(sound.how)}</div>
            <table class="table table-sm mb-0"><thead><tr><th>Szó</th><th>Magyarosan</th><th>Helyesen</th><th></th></tr></thead><tbody>
            ${sound.pairs.map(p => `<tr><td><b>${esc(p[0])}</b></td><td class="text-danger">${esc(p[1])}</td><td class="text-success fw-bold">${esc(p[2])}</td><td><button class="btn btn-sm btn-light" data-sayw="${esc(p[0])}"><i class="fa-solid fa-volume-high"></i></button></td></tr>`).join('')}</tbody></table></div>
        <div class="lp-box text-center" id="lp_pn_card"></div></div></div>`;
    main.querySelectorAll('[data-sayw]').forEach(b => b.addEventListener('click', () => { stopVoice(); say(b.dataset.sayw, { accent, rate: 0.7 }); }));
    function Card() {
        const s = sound.sents[k % sound.sents.length];
        const ph = phoneticHu(s.replace(/[.,!?]/g, ''));
        document.getElementById('lp_pn_card').innerHTML = `<div class="small text-muted mb-1">${k % sound.sents.length + 1}. mondat / ${sound.sents.length}</div>
            <div class="lp-pn-sent">${HighlightSent(s, sound)}</div>
            <div class="lp-ph mb-3">${esc(ph.phon)}${ph.exact ? '' : ' <span class="small text-muted">(kb.)</span>'}</div>
            <div class="d-flex flex-wrap gap-2 justify-content-center">
                <button class="btn btn-ink" id="lp_pn_play"><i class="fa-solid fa-volume-high me-1"></i>Minta</button>
                <button class="btn btn-light" id="lp_pn_slow">Lassan</button>
                <button class="btn btn-lp btn-lg" id="lp_pn_mic" ${canDictate() ? '' : 'disabled'}><i class="fa-solid fa-microphone me-1"></i>Mondom</button>
                <button class="btn btn-outline-secondary" id="lp_pn_next">Következő</button></div>
            ${canDictate() ? '' : '<div class="small text-danger mt-2">Ehhez beszédfelismerés kell (Chrome vagy Android).</div>'}
            <div id="lp_pn_res" class="mt-3"></div>`;
        document.getElementById('lp_pn_play').addEventListener('click', () => { stopVoice(); say(s, { accent, rate: 0.92 }); });
        document.getElementById('lp_pn_slow').addEventListener('click', () => { stopVoice(); say(s, { accent, rate: 0.65 }); });
        document.getElementById('lp_pn_next').addEventListener('click', () => { k++; Card(); });
        const mic = document.getElementById('lp_pn_mic');
        mic.addEventListener('click', async () => {
            if (busy) return; busy = true;
            stopVoice();
            mic.classList.add('mic-on'); mic.innerHTML = '<i class="fa-solid fa-ear-listen me-1"></i>Hallgatlak…';
            rec = localStorage.getItem('lp_pron_rec') === '0' ? null : await recordAudio();
            let alts = [];
            try { alts = await hearOnce({ lang: accent === 'US' ? 'en-US' : 'en-GB' }); } catch (e) { toast(e.message, 4000); }
            const url = rec ? await rec.stop() : null;
            mic.classList.remove('mic-on'); mic.innerHTML = '<i class="fa-solid fa-microphone me-1"></i>Újra';
            busy = false;
            if (alts.length) Analyse(s, alts, url);
        });
    }
    function Analyse(s, alts, url) {
        // a legjobban illeszkedo alternativa
        const scored = alts.map(a => { const al = alignWords(s, a.text); return { a, al, ok: al.filter(x => x.ok).length }; }).sort((p, q) => q.ok - p.ok);
        const best = scored[0];
        const total = best.al.length, good = best.ok;
        const pct = Math.round(good / Math.max(1, total) * 100);
        const st = Stats();
        const misses = best.al.filter(x => !x.ok);
        const notes = [];
        // a cel-hang szavai: ezekbol szamoljuk a hang statisztikajat
        for (const w of best.al.filter(x => sound.test(x.word))) {
            const r = st[sound.id] || (st[sound.id] = { ok: 0, n: 0 }); r.n++; if (w.ok) r.ok++;
        }
        for (const m of misses) {
            const hits = SOUNDS.filter(x => x.test(m.word));
            const subHit = SOUNDS.find(x => x.sub[m.heard] === m.word);
            const main = subHit || hits.find(x => x.id === sound.id) || hits[0];
            if (main && main.id !== sound.id) { const r = st[main.id] || (st[main.id] = { ok: 0, n: 0 }); r.n++; }
            notes.push({ m, main, subHit });
        }
        localStorage.setItem(STATS_KEY, JSON.stringify(st));
        logActivity('pron', 2);
        if (misses.length) store.mistakeAdd({ category: 'kiejtés', wrong: best.a.text, correct: s, note: `Hang: ${sound.name}` }).catch(() => {});
        document.getElementById('lp_pn_res').innerHTML = `<div class="lp-pn-score ${pct >= 90 ? 'ok' : pct >= 60 ? 'mid' : 'bad'}">${pct}%</div>
            <div class="small text-muted mb-2">Ezt értettem: „${esc(best.a.text)}”${best.a.confidence ? ` · biztosság: ${Math.round(best.a.confidence * 100)}%` : ''}</div>
            <div class="lp-pn-words">${best.al.map(x => `<span class="${x.ok ? 'ok' : 'bad'}" title="${x.ok ? 'érthető' : x.heard ? `ezt hallottam: ${esc(x.heard)}` : 'nem hallottam'}">${esc(x.word)}</span>`).join(' ')}</div>
            ${!misses.length ? '<div class="text-success fw-bold mt-2">✓ Minden szót értettem. Egy angol is értené!</div>' : `<div class="text-start mt-3">${notes.map(({ m, main, subHit }) => `<div class="lp-fix"><b>${esc(m.word)}</b>${m.heard ? ` → ezt hallottam: <span class="wrong">${esc(m.heard)}</span>` : ' → nem hallottam tisztán'}
                ${main ? `<div class="small mt-1">${subHit ? `<b>Ez a tipikus magyaros ${esc(main.name.split(' ')[0])} hiba!</b> ` : `Valószínű ok: <b>${esc(main.name)}</b>. `}${esc(main.how)}</div>` : '<div class="small mt-1">Mondd lassabban, tisztán, a szó végét is.</div>'}
                <div class="small"><span class="lp-ph">${esc(phoneticHu(m.word).phon)}</span> <button class="btn btn-sm btn-light py-0" data-sw="${esc(m.word)}"><i class="fa-solid fa-volume-high"></i></button></div></div>`).join('')}</div>`}
            ${url ? `<div class="mt-2 small">Így hangzottál: <audio controls src="${url}" style="height:32px;vertical-align:middle"></audio> <button class="btn btn-sm btn-light" id="lp_pn_cmp">Minta</button></div>` : ''}`;
        document.querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', () => { stopVoice(); say(b.dataset.sw, { accent, rate: 0.7 }); }));
        const cmp = document.getElementById('lp_pn_cmp'); if (cmp) cmp.addEventListener('click', () => { stopVoice(); say(s, { accent, rate: 0.92 }); });
    }
    Card();
}

function HighlightSent(s, sound) {
    return s.split(/(\s+)/).map(t => { const w = Words(t)[0]; return w && sound.test(w) ? `<b class="lp-pn-target">${esc(t)}</b>` : esc(t); }).join('');
}

// szabad felvétel: felolvasás vagy válasz egy kérdésre, az AI a hangot értékeli
function Hear(main) {
    const user = store.currentUser() || {}, level = QUICK_QUESTIONS[user.level] ? user.level : 'B1';
    const sents = SOUNDS.flatMap(s => s.sents), R = a => a[Math.floor(Math.random() * a.length)];
    let mode = 'read';
    const Draw = () => {
        main.innerHTML = `<div class="lp-page"><div style="max-width:820px;margin:0 auto">
            <a href="#/pron" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Kiejtésjavító</a>
            <div class="lp-section-title mt-2"><i class="fa-solid fa-ear-listen"></i>Az AI meghallgat</div>
            <div class="d-flex flex-wrap gap-2 mb-3">${[['read', 'Felolvasok'], ['free', 'Válaszolok egy kérdésre']].map(([k, t]) => `<button class="btn btn-sm ${k === mode ? 'btn-ink' : 'btn-outline-secondary'}" data-mode="${k}">${t}</button>`).join('')}
                <button class="btn btn-sm btn-light ms-auto" id="lp_hear_new"><i class="fa-solid fa-shuffle me-1"></i>Másik</button></div>
            <div class="lp-box" id="lp_hear"></div></div></div>`;
        const pick = new Set(); while (pick.size < 4) pick.add(R(sents));
        mountHear(document.getElementById('lp_hear'), mode === 'read' ? { target: [...pick].join(' '), level } : { question: R(QUICK_QUESTIONS[level]), level });
        main.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.mode; Draw(); }));
        document.getElementById('lp_hear_new').addEventListener('click', Draw);
    };
    Draw();
}

function Hub(main) {
    const st = Stats();
    const rated = SOUNDS.map(s => ({ s, r: st[s.id] })).filter(x => x.r && x.r.n >= 3).sort((a, b) => a.r.ok / a.r.n - b.r.ok / b.r.n);
    main.innerHTML = `<div class="lp-page"><div style="max-width:900px;margin:0 auto">
        <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
        <div class="lp-section-title mt-2"><i class="fa-solid fa-microphone-lines"></i>Kiejtésjavító</div>
        <p class="text-muted">Kimondod a mondatot, a gép megmutatja, melyik szavadat értette félre, és melyik hangot ejtetted valószínűleg magyarosan. Mindegyik hangnál látod a magyaros és a helyes átírást nagybetűvel, meghallgathatod a mintát és a saját hangodat is. Ha a gép félreérti a szót, egy angol is félreértené.</p>
        <div class="lp-box d-flex flex-wrap align-items-center gap-2"><div class="me-auto"><b>Az AI meghallgat</b><div class="small text-muted">Felveszel pár mondatot, és megmondja, mennyire vagy érthető, és mit ejts másképp.</div></div><a class="btn btn-lp" href="#/pron/hear"><i class="fa-solid fa-ear-listen me-1"></i>Kipróbálom</a></div>
        ${rated.length ? `<div class="lp-box"><h3 class="h6">A kiejtésprofilod</h3><div class="lp-skillbars">${rated.map(({ s, r }) => { const p = Math.round(r.ok / r.n * 100); return `<a href="#/pron/${s.id}" class="text-reset text-decoration-none"><div class="d-flex justify-content-between small"><span>${s.icon} ${esc(s.name)}</span><b>${p}%</b></div><div class="progress" style="height:8px"><div class="progress-bar ${p >= 85 ? 'bg-success' : p >= 60 ? 'bg-warning' : 'bg-danger'}" style="width:${p}%"></div></div></a>`; }).join('')}</div>
            <div class="small text-muted mt-2">A leggyengébb hangod: <b>${esc(rated[0].s.name)}</b>. Kezdd azzal!</div></div>` : ''}
        <div class="lp-tiles">${SOUNDS.map(s => `<a class="lp-tile" href="#/pron/${s.id}"><div class="lp-tile-icon" style="font-size:22px">${s.icon}</div><div class="lp-tile-title">${esc(s.name)}</div><p class="lp-tile-text">${esc(s.pairs.map(p => `${p[0]}: ${p[1].replace(' ✗', '')} helyett ${p[2].replace(' ✓', '')}`)[0])}</p></a>`).join('')}</div>
        <div class="lp-box mt-3"><label class="form-check"><input class="form-check-input" type="checkbox" id="lp_pn_rec" ${localStorage.getItem('lp_pron_rec') === '0' ? '' : 'checked'}> <span class="form-check-label small">Vegye fel a hangomat is, hogy visszahallgathassam (ha a telefonod ezzel együtt nem ismeri fel a beszédet, kapcsold ki)</span></label></div>
    </div></div>`;
    document.getElementById('lp_pn_rec').addEventListener('change', e => localStorage.setItem('lp_pron_rec', e.target.checked ? '1' : '0'));
}
