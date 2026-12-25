// Haztomb (#/blocks): 8x8-as tablara hazakat (formakat) huzunk, a teli sor vagy oszlop kivilagosodik es eltunik.
// Minden harom uj forma elott egy szot kell eltalalni a tematikus szotarbol (js/data/vocab). Harom jo valasz egy bomba,
// rossz valasz pontlevonas, romos haz esik a tablara, es nehezebb forma jon. Ha egyik forma sem fer el es bomba sincs, vege a jateknak.
// Mindig uj szo jon, az uj jatek is a meg nem latottakkal kezd. Csak az elrontott szo ter vissza, ritkan, amig ketszer el nem talalta.
// Harom jatekmod: szavak, kifejezesek, mondatok (js/data/sentences.js); a nehezebb tobb pontot er.
// Ranglista: supabase/haztomb.sql (szintenkent a legjobb pont, csak vegyes szavakkal). A valasz a szotar ismetlesebe is beszamit.
import * as store from '../store.js';
import { esc, speak, toast, levelBadge } from '../ui.js';
import { setAiContext, setAiVisible } from '../ai.js';
import { featureOn } from '../features.js';
import { logActivity } from '../activity.js';
import { gameEvent } from '../cup.js';
import { VOCAB_GROUPS, VOCAB_TOPICS, VOCAB_LEVELS, topicById, loadTopic } from '../data/vocab/index.js';
import { loadSentences } from '../data/sentences.js';
import { SrsMark } from './vocab.js';

const NEED = 3;             // ennyi jo valasz egy bomba
const KINDS = {              // pts: a jo valasz pontja
    words: { name: 'Szavak', eg: 'bridge', pts: 10, of: 'a szavak' },
    phrases: { name: 'Kifejezések', eg: 'on purpose', pts: 15, of: 'a kifejezések' },
    sentences: { name: 'Mondatok', eg: 'It’s up to you.', pts: 20, of: 'a mondatok' },
};
const BAD_PTS = 10;         // levonas a rossz valaszert
const REVERSE = .3;         // ennyi esellyel magyarrol angolra kerdez
const RETURN_AT = [6, 14];  // az elrontott szo ennyi kerdes mulva jon vissza: hiba utan / az elso jo valasz utan (a masodikkal megtanulta)
const FULL_ROUND = 12;      // ennyi jo valasz kell a teljes bajnoki ponthoz
const SOUND_KEY = 'lp_blocks_sound';
const SET_KEY = 'lp_blocks_set';        // utoljara valasztott { level, topic, kind }

const EASY = ['X', 'XX', 'X/X', 'XXX', 'XXX', 'X/X/X', 'XX/XX', 'XX/XX', 'XX/X.', 'XX/.X', 'X./XX', '.X/XX'];
const MID = ['XXX/.X.', '.X./XXX', 'X./XX/X.', '.X/XX/.X', 'XX./.XX', '.XX/XX.', 'X../XXX', 'XXX/X..', 'XX/X./X.', '.X/.X/XX', 'XXXX', 'X/X/X/X', 'XXX/XXX', 'XX/XX/XX'];
const HARD = ['XXXXX', 'X/X/X/X/X', 'XXX/XXX/XXX', 'X../X../XXX', 'XXX/..X/..X', '.X./XXX/.X.'];

const Rnd = (n) => Math.floor(Math.random() * n);
const One = (a) => a[Rnd(a.length)];
const Shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const Read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const Write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* tele */ } };
const Uid = () => (store.currentUser() || {}).id || '-';
const GameKey = () => `lp_blocks_game_${Uid()}`;
const BestKey = () => `lp_blocks_best_${Uid()}`;    // { szint: legtobb pont }

const SeenKey = () => `lp_blocks_seen_${Uid()}`;    // { szint: [mar kerdezett szavak] }

// ---------- a tabla szabalyai (b: 64 mezo, 0 = ures, 1-6 = szin, 7 = romos haz) ----------
const Cells = (s) => s.split('/').flatMap((r, y) => [...r].flatMap((c, x) => (c === 'X' ? [[y, x]] : [])));
const Size = (s) => [s.split('/').length, s.split('/')[0].length];
const Fits = (b, s, y, x) => Cells(s).every(([r, c]) => y + r >= 0 && y + r < 8 && x + c >= 0 && x + c < 8 && !b[(y + r) * 8 + x + c]);
const Spots = (b, s) => { const o = []; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (Fits(b, s, y, x)) o.push([y, x]); return o; };
const Lay = (b, s, y, x, k) => { b = [...b]; Cells(s).forEach(([r, c]) => { b[(y + r) * 8 + x + c] = k; }); return b; };
function FullLines(b) {
    const out = [];
    for (let i = 0; i < 8; i++) {
        const row = Array.from({ length: 8 }, (_, j) => i * 8 + j), col = Array.from({ length: 8 }, (_, j) => j * 8 + i);
        if (row.every(k => b[k])) out.push(row);
        if (col.every(k => b[k])) out.push(col);
    }
    return out;
}
const Wipe = (b) => { const l = FullLines(b); b = [...b]; l.flat().forEach(k => { b[k] = 0; }); return b; };
const Zone = (y, x) => { const o = []; for (let r = y - 1; r < y + 2; r++) for (let c = x - 1; c < x + 2; c++) if (r >= 0 && r < 8 && c >= 0 && c < 8) o.push(r * 8 + c); return o; };
// romos haz helye: veletlen ures mezo, ami nem tolt ki sort (-1, ha nincs ilyen)
const RUIN = 7;
const RuinSpot = (b) => { const free = b.map((v, k) => (v ? -1 : k)).filter(k => k >= 0 && !FullLines(b.map((v, j) => (j === k ? RUIN : v))).length); return free.length ? One(free) : -1; };
// lerakhato-e mind a harom valamilyen sorrendben (nehany veletlen probaval)
function CanPlaceAll(b, shapes) {
    for (let t = 0; t < 12; t++) {
        let d = b, ok = true;
        for (const s of Shuffle(shapes)) {
            const p = Spots(d, s);
            if (!p.length) { ok = false; break; }
            d = Wipe(Lay(d, s, ...One(p), 1));
        }
        if (ok) return true;
    }
    return false;
}
// jo valasz utan a harom forma biztosan lerakhato; rossz utan az egyik nehez, de legalabb egy elfer
function Deal(b, good) {
    const tight = b.filter(Boolean).length > 34;
    const Draw = () => (Math.random() < (tight ? .75 : .5) ? One(EASY) : Math.random() < .85 ? One(MID) : One(HARD));
    let shapes = null;
    for (let t = 0; t < 60 && !shapes; t++) {
        const a = good ? [Draw(), Draw(), Draw()] : Shuffle([One(HARD), Draw(), Draw()]);
        if (good ? CanPlaceAll(b, a) : a.some(s => Spots(b, s).length)) shapes = a;
    }
    const colors = Shuffle([1, 2, 3, 4, 5, 6]);
    return (shapes || [One(EASY), 'XX', 'X']).map((s, i) => ({ s, k: colors[i] }));
}

// ---------- szavak ----------
// a gombokon a rovid jelentes all: zarojel es a pontosvesszo utani resz nelkul
const ShortHu = (hu) => hu.replace(/\([^)]*\)/g, '').split(/[;/]/)[0].replace(/\s+/g, ' ').replace(/ ,/g, ',').trim();
const Playable = (w, kind) => (kind === 'phrases' ? /^[A-Za-z][A-Za-z' -]{3,27}$/.test(w.en) && w.en.includes(' ') : /^[A-Za-z][A-Za-z'-]{1,17}$/.test(w.en)) && w.hu2.length > 1 && w.hu2.length <= (kind === 'phrases' ? 34 : 22) && !/[…?!]|\.\./.test(w.hu2) && !/ vs /.test(w.en)
    && !w.hu2.toLowerCase().split(/[ ,]+/).includes(w.en.toLowerCase());
// rokon ertelmu magyar szavak: ha ketto egy kerdesbe kerulne, mindketto jo valasz lenne
const ALIKE = ['bicikli kerékpár', 'autó kocsi gépkocsi', 'lakás ház otthon lakóhely lakhely rezidencia', 'ruha öltözet viselet öltözék ruházat', 'kedves barátságos szívélyes', 'okos intelligens értelmes eszes',
    'gyors sebes fürge', 'szép gyönyörű csinos csodaszép', 'orvos doktor', 'üzlet bolt áruház', 'munka állás foglalkozás hivatás', 'pici kicsi apró', 'nagy hatalmas óriási', 'boldog vidám derűs', 'szomorú bánatos', 'mérges dühös',
    'félelem rémület rettegés ijedtség', 'fizetés bér kereset jövedelem', 'hiba tévedés', 'szemét hulladék', 'kirándulás túra utazás út', 'beszélget cseveg beszél', 'néz bámul figyel', 'kiabál ordít üvölt', 'sült pirított', 'erdő dzsungel',
    'ellop lop elrabol', 'befejez abbahagy', 'kezd elkezd', 'fontos lényeges jelentős', 'furcsa különös szokatlan', 'finom ízletes', 'unalmas egyhangú', 'cél célpont', 'vita vitatkozás veszekedés', 'száraz kietlen', 'ijesztő félelmetes rémisztő']
    .map(s => s.split(' '));
const Tokens = (hu) => hu.toLowerCase().split(/[ ,]+/).filter(t => t.length > 1);
// ket mondat akkor hasonlit tulsagosan, ha a szavaik (rag nelkul, elso ot betu) harmada kozos
const Stems = (hu) => new Set(hu.toLowerCase().replace(/[.,?!]/g, '').split(' ').filter(t => t.length > 3).map(t => t.slice(0, 5)));
function AlikeSentence(a, b) {
    const x = Stems(a.hu), y = Stems(b.hu), n = [...x].filter(t => y.has(t)).length;
    return a.hu.toLowerCase() === b.hu.toLowerCase() || n > 0 && n >= Math.min(x.size, y.size) / 3;
}
function Alike(a, b) {
    if (a.whole) return AlikeSentence(a, b);
    // a teljes jelentest nezzuk: a gombrol lemaradt masodik jelentes is lehet jo valasz (get out = kiszall; kimegy)
    const x = Tokens(a.hu.replace(/[;()]/g, ' ')), y = Tokens(b.hu.replace(/[;()]/g, ' '));
    return a.en.toLowerCase() === b.en.toLowerCase()
        || x.some(t => y.some(u => t === u || (t.length > 4 && u.length > 4 && t.slice(0, 5) === u.slice(0, 5)) || ALIKE.some(g => g.includes(t) && g.includes(u))));
}
const SeenId = (S) => S.level + (S.kind && S.kind !== 'words' ? ':' + S.kind : '');
const SeenOf = (S) => Read(SeenKey(), {})[SeenId(S)] || [];
// hianyzo szavak behozasa: egy tema, vagy vegyesen hat ujabb veletlen tema; igaz, ha jott uj szo, vagy van meg betoltetlen tema
async function MoreWords(S) {
    if (S.kind === 'sentences') {
        if (S.used.length) return false;
        const all = await loadSentences(S.level), seen = new Set(SeenOf(S));
        if (S.used.length) return false;
        S.used.push('all');
        S.late = S.late || [];
        for (const s of Shuffle(all)) (seen.has(s.en.toLowerCase()) ? S.late : S.deck).push(S.words.push({ ...s, hu2: s.hu, whole: true }) - 1);
        return all.length > 0;
    }
    const left = (S.topic ? [topicById(S.topic)] : Shuffle(VOCAB_TOPICS.filter(t => t.counts[S.level]))).filter(t => t && !S.used.includes(t.id));
    const take = left.slice(0, 6);
    let failed = null, added = 0;
    const lists = await Promise.all(take.map(t => loadTopic(t.id).then(l => { S.used.push(t.id); return l; }, e => { failed = e; return []; })));
    const have = new Set(S.words.map(w => w.en.toLowerCase()));
    const seen = new Set(SeenOf(S));
    S.late = S.late || [];
    for (const l of lists) for (const x of l) {
        const w = { en: x.en, hu: x.hu, hu2: ShortHu(x.hu), ph: x.ph, ex: x.ex, level: x.level, emoji: x.emoji, opp: x.opp, topic: x.topic };
        if (w.level !== S.level || have.has(w.en.toLowerCase()) || !Playable(w, S.kind)) continue;
        have.add(w.en.toLowerCase());
        (seen.has(w.en.toLowerCase()) ? S.late : S.deck).push(S.words.push(w) - 1);   // amit korabbi jatekban mar latott, hatrebb kerul
        added++;
    }
    S.deck = Shuffle(S.deck);
    if (!added && failed) throw failed;
    return added > 0 || left.length > take.length;
}
// a kovetkezo szo: eloszor a meg sosem latottak, utana a korabbi jatekokbol ismertek; ugyanaz csak akkor jon ujra, ha minden elfogyott
function NextWord(S) {
    const seen = Read(SeenKey(), {});
    if (!S.deck.length) {
        S.deck = Shuffle(S.late?.length ? S.late : S.words.map((_, j) => j));
        S.late = [];
        seen[SeenId(S)] = [];
    }
    const i = S.deck.pop(), en = S.words[i].en.toLowerCase();
    seen[SeenId(S)] = [...(seen[SeenId(S)] || []).filter(x => x !== en), en];
    Write(SeenKey(), seen);
    return i;
}
function Options(S, i) {
    const w = S.words[i];
    let pool = Shuffle(S.words.filter(x => x !== w && !Alike(x, w)));
    if (w.whole) {
        // mondatnal a legjobban hasonlo kezdetu, hosszu es irasjelu mondatok kozul valasztunk, kulonben a kerdojel elarulna
        const Start = (x) => x.en.toLowerCase().split(' ').slice(0, 2);
        const Far = (x) => (x.hu.slice(-1) === w.hu.slice(-1) ? 0 : 40) + Math.abs(x.hu.length - w.hu.length) - Start(x).filter((t, k) => t === Start(w)[k]).length * 8;
        pool = pool.map(x => [Far(x), x]).sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => x[1]);
        pool = Shuffle(pool);
    }
    const out = [];
    for (const x of [...pool.filter(x => !w.whole && x.topic === w.topic), ...pool]) if (out.length < 2 && !out.some(o => o === x || Alike(o, x))) out.push(x);
    return Shuffle([w, ...out]).map(x => S.words.indexOf(x));
}

// ---------- rajzok ----------
const BOMB = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M25 12q3-9 10-6" fill="none" stroke="#f3e6cf" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="6" r="4" fill="#ffe9a8"/><circle cx="18" cy="24" r="14" fill="#0a1d20"/><path d="M9 21a10 10 0 0 1 7-7" fill="none" stroke="#7fa5a6" stroke-width="3" stroke-linecap="round"/></svg>';
const TOWN = `<svg class="lp-ht-town" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="610" cy="120" r="46" fill="#ffe9c9"/>
    <path fill="#4d8583" d="M0 400V250l40-30 40 30v-40h50v30l35-28 35 28v-70h16V90l12-50 12 50v50h16v110l40-34 40 34v-60h60v50l44-36 44 36v-80l30-24 30 24v90h60v-40l36-30 36 30v-60h50v70l37-30 37 30v150z"/><circle cx="228" cy="116" r="9" fill="#ffe9a8"/>
    <path fill="#2b666b" d="M0 400V310l50-40 50 40v-26h70v36l45-36 45 36v-50h16v-16h14v16h50v30l50-40 50 40v24h60v-50h70v30l45-36 45 36v-20h16v-16h14v16h40v60l35-28 35 28v90z"/>
    <path fill="#ffe9a8" d="M44 320h12v16H44zM124 306h10v14h-10zM206 324h12v16h-12zM330 300h12v16h-12zM384 298h12v16h-12zM520 296h10v14h-10zM606 308h12v16h-12zM700 312h10v14h-10z"/></svg>`;
const Shape = (p, size) => {
    const [h, w] = Size(p.s);
    return `<div class="lp-ht-shape" style="grid-template:repeat(${h},${size})/repeat(${w},${size})">${Cells(p.s).map(([r, c]) => `<div class="lp-ht-c full k${p.k}" style="grid-area:${r + 1}/${c + 1}"></div>`).join('')}</div>`;
};

// ---------- rovid hangok, hangfajl nelkul ----------
let audio = null;
function Beep(freq, len = .09, at = 0) {
    if (!Read(SOUND_KEY, true)) return;
    try {
        audio = audio || new (window.AudioContext || window.webkitAudioContext)();
        audio.resume();
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
        o.type = 'triangle'; o.frequency.value = freq;
        g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
    } catch (e) { /* nincs hang */ }
}

// jatek kozben nincs AI segito (verseny, nem csalunk); utana visszajon, ha a felhasznalonak be van kapcsolva
function AiHelp(on) {
    const { app, mine } = store.settingsNow();
    setAiVisible(on && featureOn('ai', store.currentUser(), app, mine));
}

// ---------- ranglista: szintenkent a legjobb eredmenyek, e heten vagy osszesen; a becenev a heti bajnoksage ----------
const NICK_RULE = '3–20 betű vagy szám. A többi játékos ezt a nevet látja.';
async function TopList(el, level, week = false) {
    if (!el || store.isDemo()) return;
    const mark = el.dataset.at = String(Math.random());
    let top;
    try { top = await store.cupCall('blocks_top', { p_level: level, p_week: week }); } catch (e) {
        // amig a ranglista SQL-je nem futott le, csak az admin lat errol egy sort
        const missing = /blocks_top|schema cache|does not exist/i.test(e.message || '');
        if (el.isConnected && el.dataset.at === mark) el.innerHTML = missing && store.currentUser()?.role === 'admin' ? '<div class="lp-box small text-muted">Ranglista: futtasd le a Háztömb SQL-fájlját a Supabase SQL Editorban, és itt megjelenik.</div>' : '';
        return;
    }
    if (!el.isConnected || el.dataset.at !== mark) return;
    const medal = ['🥇', '🥈', '🥉'];
    el.innerHTML = `<div class="lp-box lp-cup"><h3><i class="fa-solid fa-ranking-star me-2 text-warning"></i>Ranglista ${levelBadge(level)}</h3>
        <div class="btn-group btn-group-sm w-100 mb-2" role="group" aria-label="Időszak"><button type="button" class="btn ${week ? 'btn-outline-secondary' : 'btn-ink'}" data-w="" aria-pressed="${!week}">Mindenkori</button><button type="button" class="btn ${week ? 'btn-ink' : 'btn-outline-secondary'}" data-w="1" aria-pressed="${week}">Ezen a héten</button></div>
        ${top.rows.length ? `<ol class="lp-cup-board">${top.rows.map(x => `<li class="${x.me ? 'me' : ''}"><span class="pl">${medal[x.place - 1] || x.place + '.'}</span><span class="av">${esc(x.avatar)}</span><span class="nm">${esc(x.nick)}${x.me ? ' <em>(te)</em>' : ''}</span><b>${x.score}</b></li>`).join('')}</ol>`
            : '<p class="text-muted mb-2">Itt még nincs eredmény. Legyél te az első!</p>'}
        ${top.joined ? '' : `<form class="mt-3"><label class="fw-bold mb-1 d-block" for="lp_ht_nick">Válassz becenevet, és te is felkerülsz!</label><div class="d-flex gap-2"><input class="form-control" id="lp_ht_nick" maxlength="20" autocomplete="off"><button class="btn btn-lp">Felkerülök</button></div>
            <div class="small text-muted mt-1">${NICK_RULE} Ezzel a heti bajnokságba is beszállsz.</div></form>`}</div>`;
    el.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => TopList(el, level, !!b.dataset.w)));
    el.querySelector('form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        try { await store.cupCall('cup_join', { p_nick: el.querySelector('input').value, p_avatar: '🏠' }); TopList(el, level, week); } catch (x) { toast(x.message, 4000); }
    });
}

export async function viewBlocks(main) {
    setAiContext('Háztömb játék');
    const saved = Read(SET_KEY, {});
    const own = (store.currentUser() || {}).level;
    let level = [saved.level, own].find(l => VOCAB_LEVELS.includes(l)) || 'A1';
    let kind = KINDS[saved.kind] ? saved.kind : 'words';
    let topic = topicById(saved.topic)?.counts[level] ? saved.topic : '';

    const Menu = () => {
        AiHelp(true);
        const best = Read(BestKey(), {});
        const old = Read(GameKey(), null);
        // aki mar jatszott, annak a szabalyok lejjebb kerulnek, hogy a Kezdjuk gomb elol legyen
        const played = Object.keys(best).length > 0, rules = `<ul class="lp-ht-how">
                    <li>${Shape({ s: 'X./XX', k: 1 }, '21px')}<span>Húzd a házakat a táblára, ahová beférnek.</span></li>
                    <li class="lit">${Shape({ s: 'XX', k: 3 }, '21px')}<span>A teli sor vagy oszlop kivilágosodik, és eltűnik.</span></li>
                    <li>${BOMB}<span>Új házakért válaszolj egy kérdésre. ${NEED} jó válasz egy bomba.</span></li>
                    <li>${Shape({ s: 'X', k: RUIN }, '34px')}<span>Rossz válasz: −${BAD_PTS} pont, és egy romos ház esik a táblára. Teli sorral vagy bombával tünteted el.</span></li>
                </ul>`;
        main.innerHTML = `<div class="lp-page lp-lt">
            <div class="lp-section-title"><i class="fa-solid fa-city"></i>Háztömb</div>
            ${old ? `<button type="button" class="btn btn-ink btn-lg w-100 mb-3" id="lp_ht_go_on"><i class="fa-solid fa-play me-1"></i>Folytatom a játékot <span class="fw-normal">(${esc(old.level)} ${KINDS[old.kind || 'words'].name.toLowerCase()}, ${old.score} pont)</span></button>` : ''}
            <div class="lp-box">
                ${played ? '' : rules}
                <div class="fw-bold mb-2">Mit gyakorolsz?</div>
                <div class="lp-ht-kinds">${Object.entries(KINDS).map(([id, k]) => `<button type="button" class="lp-lt-level ${id === kind ? 'on' : ''}" data-k="${id}" aria-pressed="${id === kind}"><b>${k.name}</b><small class="lp-en">${k.eg}</small><small>+${k.pts} pont</small></button>`).join('')}</div>
                <div class="fw-bold mb-2 mt-3">Melyik szinten játszol?</div>
                <div class="lp-lt-levels">${VOCAB_LEVELS.map(l => `<button type="button" class="lp-lt-level ${l === level ? 'on' : ''}" data-l="${l}" aria-pressed="${l === level}"><b>${l}</b><small>${best[l] ? `${best[l]} pont` : 'új'}</small></button>`).join('')}</div>
                ${kind !== 'words' ? '' : `<label class="fw-bold mt-3 mb-2 d-block" for="lp_ht_topic">Miről legyenek a szavak?</label>
                <select class="form-select" id="lp_ht_topic"><option value="">🌈 Vegyesen, minden témából</option>
                    ${VOCAB_GROUPS.map(g => {
                        const items = g.items.filter(i => topicById(i.id).counts[level] >= 8);
                        return items.length ? `<optgroup label="${esc(g.group)}">${items.map(i => `<option value="${i.id}" ${i.id === topic ? 'selected' : ''}>${i.emoji} ${esc(i.name)}</option>`).join('')}</optgroup>` : '';
                    }).join('')}</select>`}
                <button type="button" class="btn btn-lp btn-lg w-100 mt-3" id="lp_ht_go"><i class="fa-solid fa-play me-1"></i>${old ? 'Új játék' : 'Kezdjük!'}</button>
                ${played ? `<div class="mt-4">${rules}</div>` : ''}
                <div class="small text-muted mt-3">Amit elrontasz, később visszajön, hogy megtanuld. Ha már egyik forma sem fér el, és bombád sincs, vége a játéknak. Nincs idő, gondolkodhatsz nyugodtan. Ha kilépsz, később folytathatod, de bajnoki pontot csak az egyben végigjátszott játék ér. Játék közben az AI segítő nem elérhető.</div>
            </div><div id="lp_ht_top"></div></div>`;
        TopList(main.querySelector('#lp_ht_top'), level);
        const $ = (id) => main.querySelector('#' + id);
        main.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
            level = b.dataset.l;
            if (topic && !(topicById(topic).counts[level] >= 8)) topic = '';
            Menu();
            main.querySelector(`[data-l="${level}"]`).focus();
        }));
        main.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { kind = b.dataset.k; Menu(); main.querySelector(`[data-k="${kind}"]`).focus(); }));
        $('lp_ht_topic')?.addEventListener('change', (e) => { topic = e.target.value; });
        $('lp_ht_go').addEventListener('click', () => NewGame());
        $('lp_ht_go_on')?.addEventListener('click', () => Play(main, old, { fresh: false, onMenu: Menu, onNew: NewGame }));
    };

    const NewGame = async (lv) => {
        if (VOCAB_LEVELS.includes(lv)) { level = lv; if (topic && !(topicById(topic).counts[level] >= 8)) topic = ''; }
        Write(SET_KEY, { level, topic, kind });
        main.innerHTML = '<div class="lp-page lp-lt"><div class="text-muted p-4">Épül a város…</div></div>';
        const page = main.firstElementChild;
        const S = { level, kind, topic: kind === 'words' ? topic : '', words: [], deck: [], used: [], b: Array(64).fill(0), tray: [null, null, null], q: null, n: 0, meter: 0, bombs: 0, score: 0, ok: 0, all: 0, logged: 0, run: 0, over: false, missed: [], learned: [], back: [], late: [], server: null };
        let err = '';
        // a legelejen mar sok temabol legyen szo; ha a legtobbet latta mar, par kor utan a regiek is johetnek
        try { for (let i = 0; i < (kind === 'phrases' ? 10 : 5) && S.deck.length < 80 && await MoreWords(S); i++); } catch (e) { err = 'A szavak most nem tölthetők be. Próbáld újra egy kicsit később.'; }
        if (!page.isConnected) return;   // kozben masik oldalra lepett
        if (S.words.length < 6 || Options(S, 0).length < 3) {
            page.innerHTML = `<div class="lp-box"><p>${err || 'Ebben a témában ezen a szinten kevés a játszható szó. Válassz másik témát vagy szintet.'}</p><button type="button" class="btn btn-lp" id="lp_ht_back">Vissza</button></div>`;
            page.querySelector('#lp_ht_back').addEventListener('click', Menu);
            return;
        }
        // a ranglistahoz a szerver is tudja, mikor indult a jatek; ha nem erheto el, ranglista nelkul megy
        if (!S.topic && !store.isDemo()) store.cupCall('blocks_start', { p_level: level }).then(id => { S.server = id; }, () => {});
        Play(main, S, { fresh: true, onMenu: Menu, onNew: NewGame });
    };

    Menu();
}

function Play(main, S, { fresh, onMenu, onNew }) {
    AiHelp(false);
    if (fresh) gameEvent('blocks', 'start');
    const best = Read(BestKey(), {}), points = KINDS[S.kind || 'words'].pts;
    main.innerHTML = `<div class="lp-ht" data-noai data-noword>${TOWN}<div class="lp-ht-in">
        <div class="lp-ht-head"><button type="button" class="lp-ht-chip" data-a="quit" aria-label="Kilépés"><i class="fa-solid fa-xmark"></i></button>
            <div class="lp-ht-score"><b></b><small></small></div>
            <button type="button" class="lp-ht-chip" data-a="sound" aria-label="Hang"></button></div>
        <div class="lp-ht-wrap"><div class="lp-ht-board" aria-label="Játéktábla, 8-szor 8 mező">${'<div class="lp-ht-c"></div>'.repeat(64)}</div><div class="lp-ht-say" aria-live="polite"></div></div>
        <div class="lp-ht-bar"><div class="lp-ht-meter"></div><button type="button" class="lp-ht-bomb" aria-label="Bomba"></button></div>
        <div class="lp-ht-low"><div class="lp-ht-tray"></div><section class="lp-ht-ask" aria-live="polite" hidden></section></div>
    </div></div>`;
    const root = main.firstElementChild;
    const $ = (c) => root.querySelector('.lp-ht-' + c);
    const board = $('board'), cells = [...board.children], tray = $('tray'), bomb = $('bomb'), ask = $('ask');
    let picked = null;      // koppintassal kivalasztott forma indexe, vagy 'bomb'
    let drag = null, timer = 0, sweep = 0;

    const Later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(() => { if (root.isConnected) fn(); }, ms); };
    const Sound = () => { const on = Read(SOUND_KEY, true), b = root.querySelector('[data-a="sound"]'); b.innerHTML = `<i class="fa-solid ${on ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>`; b.setAttribute('aria-pressed', on); };
    const Save = () => { if (S.over) localStorage.removeItem(GameKey()); else Write(GameKey(), S); };
    const Say = (t, bad = false) => { const e = $('say'); e.textContent = t; e.classList.toggle('bad', bad); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); };
    // a jo valaszok a napi pontokba is beszamitanak, kilepeskor is
    const Log = () => { const n = S.ok - S.logged; if (n >= 3) { S.logged = S.ok; logActivity('vocab', Math.min(10, n)); } };

    const Paint = () => cells.forEach((e, k) => { e.className = 'lp-ht-c' + (S.b[k] ? ` full k${S.b[k]}` : ''); });
    const Draw = () => {
        Save(); Paint();
        root.querySelector('.lp-ht-score b').textContent = S.score;
        root.querySelector('.lp-ht-score small').textContent = S.level + (best[S.level] ? ` · rekord: ${best[S.level]}` : '');
        $('meter').innerHTML = Array.from({ length: NEED }, (_, i) => `<i class="${i < S.meter ? 'on' : ''}"></i>`).join('') + `<span>${NEED} jó válasz<br>= 1 bomba</span>`;
        bomb.disabled = !S.bombs;
        bomb.innerHTML = BOMB + (S.bombs ? `<b>${S.bombs}</b>` : '');
        bomb.classList.toggle('sel', picked === 'bomb');
        tray.innerHTML = S.tray.map((p, i) => (p ? `<button type="button" class="lp-ht-slot ${Spots(S.b, p.s).length ? '' : 'no'} ${picked === i ? 'sel' : ''}" data-i="${i}" aria-label="${i + 1}. forma, ${Cells(p.s).length} ház">${Shape(p, 'min(22px,6vw)')}</button>` : '<div class="lp-ht-slot empty"></div>')).join('');
        DrawAsk();
    };
    const DrawAsk = () => {
        const q = S.q;
        ask.hidden = !q;
        if (!q) return;
        const w = S.words[q.i], done = q.pick !== null, good = q.pick === q.i;
        const why = (q.back ? 'Ezt gyakoroljuk még. ' : '') + (q.rev ? 'Hogy van angolul?' : 'Mit jelent?');
        // hosszu szovegnel a valaszok egymas alatt allnak
        const label = (j) => (q.rev ? S.words[j].en : S.words[j].hu2), rows = q.opts.some(j => label(j).length > 22);
        ask.classList.toggle('rows', rows);
        const en = !q.rev || done;      // forditott kerdesnel az angol szo csak a valasz utan latszik
        ask.innerHTML = `<div class="top">${en ? '<button type="button" class="hear" data-a="hear" aria-label="Meghallgatom"><i class="fa-solid fa-volume-high"></i></button>' : ''}
                <div><div class="word ${(q.rev ? w.hu2 : w.en).length > 26 ? 'xlong' : (q.rev ? w.hu2 : w.en).length > 13 ? 'long' : ''}">${esc(q.rev ? w.hu2 : w.en)}</div>${en && !w.whole ? `<div class="ph">${q.rev ? esc(w.en) + ' · ' : ''}${esc(w.ph)}</div>` : ''}</div>
                ${done && !good ? '<button type="button" class="next" data-a="next">Tovább</button>' : `<div class="why">${done ? (q.won ? `+${points} pont, és bombát kaptál!` : S.learned?.includes(q.i) ? `Megtanultad! +${points} pont` : `Jó! +${points} pont`) : why}</div>`}</div>
            ${done && w.ex ? `<div class="ex">${esc(w.ex)}</div>` : ''}
            <div class="ops">${q.opts.map(j => `<button type="button" data-o="${j}" ${done ? 'disabled' : ''} class="${done ? (j === q.i ? 'good' : j === q.pick ? 'bad' : 'dim') : ''}">${esc(label(j))}</button>`).join('')}</div>`;
    };

    // ---------- kerdes ----------
    let loading = false;
    const Ask = () => {
        S.n++;
        S.back = S.back || []; S.learned = S.learned || [];
        // elrontott szo csak uj szo utan johet, igy ket ismetles sosem all egymas mellett
        const r = S.wasBack ? -1 : S.back.findIndex(x => x.at <= S.n);
        const old = r >= 0 ? S.back.splice(r, 1)[0] : null;
        S.wasBack = !!old;
        const i = old ? old.i : NextWord(S), rev = Math.random() < (old ? .5 : REVERSE);
        // idoben hozunk uj szavakat, hogy ne kelljen ismetelni
        if (S.deck.length < 30 && !loading) { loading = true; MoreWords(S).catch(() => {}).then(() => { loading = false; }); }
        S.q = { i, rev, back: old ? { good: old.good || 0 } : null, opts: Options(S, i), pick: null };
        Draw();
        if (!rev && Read(SOUND_KEY, true)) speak(S.words[i].en);
    };
    const Answer = (j) => {
        const q = S.q;
        if (!q || q.pick !== null) return;
        q.pick = j;
        const w = S.words[q.i], good = j === q.i;
        let ruin = -1;
        S.all++;
        if ((!w.whole || w.own) && (!q.back || !good)) SrsMark(w, good);     // a jatekon beluli gyors ismetles nem lepteti elore a napokra szolo ismetlest
        if (good) {
            S.ok++; S.score += points;
            Beep(660); Beep(880, .14, .08);
            if (q.back?.good) S.learned.push(q.i);
            else if (q.back) S.back.push({ i: q.i, at: S.n + RETURN_AT[1], good: 1 });
            if (++S.meter >= NEED) { S.meter = 0; S.bombs++; q.won = true; }
            Later(Go, q.won ? 2100 : 1500);
        } else {
            Beep(190, .25); Beep(110, .4, .18);
            if (!S.missed.includes(q.i)) S.missed.push(q.i);
            S.back.push({ i: q.i, at: S.n + RETURN_AT[0], good: 0 });
            const lost = Math.min(BAD_PTS, S.score);
            S.score -= lost;
            ruin = RuinSpot(S.b);
            if (ruin >= 0) S.b = S.b.map((v, k) => (k === ruin ? RUIN : v));
            Say((lost ? `−${lost} pont` : 'Rossz válasz') + (ruin >= 0 ? '\nRomos ház esett a táblára!' : ''), true);
        }
        if (q.rev && Read(SOUND_KEY, true)) speak(w.en);
        Draw();
        if (ruin >= 0) cells[ruin].classList.add('drop');
        if (!good) { board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake'); }
        ask.querySelector('.next')?.focus({ preventScroll: true });
    };
    const Go = () => {
        const q = S.q;
        if (!q || q.pick === null) return;
        clearTimeout(timer);
        const good = q.pick === q.i;
        S.q = null;
        S.tray = Deal(S.b, good);
        Draw();
        if (!good) Say('Nehezebb forma jött');
        Check();
    };

    // ---------- lepes ----------
    // a mar torolt hazak meg egyszer felvillannak
    const Vanish = (keys, old) => {
        keys.forEach((k, n) => { if (old[k]) { cells[k].className = `lp-ht-c full lit pop k${old[k]}`; cells[k].style.setProperty('--i', n % 8); } });
        clearTimeout(sweep);
        sweep = setTimeout(Paint, 720);
    };
    const Place = (i, y, x) => {
        const p = S.tray[i];
        if (!p || !Fits(S.b, p.s, y, x)) return false;
        const b = Lay(S.b, p.s, y, x, p.k), lines = FullLines(b), n = lines.length;
        S.tray[i] = null;
        S.b = Wipe(b);
        S.run = n ? S.run + 1 : 0;
        const pts = n ? 10 * n * n + (S.run > 1 ? 5 * S.run : 0) : 0;
        S.score += Cells(p.s).length + pts;
        Beep(300, .06);
        Draw();
        if (n) {
            lines.forEach((_, k) => Beep(520 + k * 130, .16, .05 + k * .08));
            Vanish([...new Set(lines.flat())], b);
            Say(`${n > 3 ? 'Hatalmas!' : n === 3 ? 'Tripla!' : n === 2 ? 'Dupla!' : S.run > 1 ? 'Sorozat!' : 'Szép!'} +${pts}`);
        }
        if (S.tray.every(t => !t)) Later(() => Ask(), n ? 650 : 200); else Check();
        return true;
    };
    const Boom = (y, x) => {
        const zone = Zone(y, x), old = S.b;
        if (!S.bombs || !zone.some(k => old[k])) return false;
        S.bombs--;
        S.b = old.map((v, k) => (zone.includes(k) ? 0 : v));
        Beep(90, .35); Beep(60, .4, .05);
        Draw(); Vanish(zone, old); Check();
        return true;
    };
    // elfer-e meg valamelyik forma; ha nem: bomba, vagy vege
    const Check = () => {
        if (S.q || S.over || S.tray.every(t => !t) || S.tray.some(t => t && Spots(S.b, t.s).length)) return;
        if (S.bombs) { Say('Egyik sem fér el: jöhet a bomba!'); return; }
        Say('Nincs több hely!');
        Later(End, 1200);
    };

    const End = () => {
        S.over = true;
        const record = S.score > (best[S.level] || 0);
        if (record) { best[S.level] = S.score; Write(BestKey(), best); }
        Save(); Log(); AiHelp(true);
        if (fresh) gameEvent('blocks', 'end', S.all ? Math.round(100 * S.ok / S.all * Math.min(1, S.ok / FULL_ROUND)) : 0);
        const sent = S.server ? store.cupCall('blocks_finish', { p_id: S.server, p_score: S.score, p_good: S.ok, p_total: S.all }).catch(() => false) : Promise.resolve(null);
        const bad = S.missed.map(i => ({ ...S.words[i], learned: S.learned?.includes(i) }));
        main.innerHTML = `<div class="lp-page lp-lt"><div class="lp-box">
            <div class="text-center"><div class="lp-lt-emoji">${record ? '🏆' : '🏠'}</div>
                <div class="fw-bold text-uppercase" style="letter-spacing:.06em">Játék vége</div>
                <div class="lp-ht-final">${S.score} pont</div>
                <div class="text-muted">${levelBadge(S.level)} ${record ? 'Új rekord ezen a szinten! ' : ''}${S.all} válaszból ${S.ok} volt jó.</div></div>
            <button type="button" class="btn btn-lp btn-lg w-100 mt-3" data-r="new"><i class="fa-solid fa-rotate-right me-1"></i>Újra ezen a szinten</button>
            <div class="text-center small text-muted mt-3 mb-2">vagy játssz másik szinten:</div>
            <div class="lp-ht-lv">${VOCAB_LEVELS.filter(l => l !== S.level).map(l => `<button type="button" class="btn btn-outline-secondary" data-lv="${l}">${l}</button>`).join('')}</div>
            <button type="button" class="btn btn-link w-100 mt-2" data-r="menu">Szavak, kifejezések vagy mondatok választása</button>
            ${bad.length ? `<div class="fw-bold mt-3">Ezeket nézd át:</div><div class="lp-lt-list">${bad.map(w => `<div><span><b class="lp-en">${esc(w.en)}</b> <button type="button" class="btn btn-sm btn-link p-0" data-say="${esc(w.en)}" aria-label="Meghallgatom"><i class="fa-solid fa-volume-high"></i></button><small class="text-muted d-block">${esc(w.hu)}</small></span>${w.learned ? '<small class="text-success fw-bold">megtanultad</small>' : ''}</div>`).join('')}</div>`
                : '<div class="text-center mt-3">Egyet sem rontottál el.</div>'}
            </div><div id="lp_ht_top"></div></div>`;
        window.scrollTo(0, 0);
        main.firstElementChild.addEventListener('click', (e) => {
            const s = e.target.closest('[data-say]'), b = e.target.closest('[data-r]'), l = e.target.closest('[data-lv]');
            if (s) speak(s.dataset.say);
            else if (l) onNew(l.dataset.lv);
            else if (b) { if (b.dataset.r === 'new') onNew(S.level); else onMenu(); }
        });
        const top = main.querySelector('#lp_ht_top');
        sent.then(ok => {
            if (S.topic && !store.isDemo()) top.insertAdjacentHTML('beforebegin', '<div class="small text-muted mb-2">Választott témával játszottál. A ranglistára a „Vegyesen” játékok kerülnek fel.</div>');
            else if (ok === false) toast('Ezt az eredményt most nem sikerült a ranglistára küldeni.', 4000);
            TopList(top, S.level);
        });
    };

    root.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b || b.disabled) return;
        if (b.dataset.o) { Answer(+b.dataset.o); return; }
        switch (b.dataset.a) {
            case 'quit': clearTimeout(timer); Log(); Save(); if (fresh) gameEvent('blocks', 'stop'); onMenu(); break;
            case 'sound': Write(SOUND_KEY, !Read(SOUND_KEY, true)); Sound(); break;
            case 'hear': speak(S.words[S.q.i].en); break;
            case 'next': Go(); break;
        }
    });

    // ---------- huzas ujjal vagy egerrel; koppintassal is megy: elobb a forma, utana a tabla ----------
    const Preview = (what, y, x) => {
        Paint();
        if (what === 'bomb') { Zone(y, x).forEach(k => cells[k].classList.add('zap')); return; }
        const p = S.tray[what];
        Cells(p.s).forEach(([r, c]) => { cells[(y + r) * 8 + x + c].className = `lp-ht-c pre k${p.k}`; });
        FullLines(Lay(S.b, p.s, y, x, p.k)).flat().forEach(k => cells[k].classList.add('full', 'lit'));
    };
    const Grab = (e, what) => {
        if (drag || S.q || S.over || e.button) return;
        e.preventDefault();
        try { e.target.setPointerCapture(e.pointerId); } catch (x) { /* mar elengedte */ }
        const z = cells[1].getBoundingClientRect().left - cells[0].getBoundingClientRect().left;
        const [h, w] = what === 'bomb' ? [1, 1] : Size(S.tray[what].s);
        const ghost = document.createElement('div');
        ghost.className = 'lp-ht-ghost';
        ghost.innerHTML = what === 'bomb' ? `<div style="width:${z * 1.5}px;margin:${-z / 4}px">${BOMB}</div>` : Shape(S.tray[what], z + 'px');
        ghost.hidden = true;
        root.append(ghost);
        // ujjnal a forma az ujj folott lebeg, hogy latsszon
        drag = { what, ghost, z, w, id: e.pointerId, x0: e.clientX, y0: e.clientY, up: e.pointerType === 'mouse' ? h * z / 2 : h * z + 44, on: false, at: null, key: '' };
    };
    const Move = (e) => {
        const d = drag;
        if (!d || e.pointerId !== d.id) return;
        if (!d.on) {
            if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 6) return;
            d.on = true; d.ghost.hidden = false; picked = null;
            $('say').classList.remove('go');
        }
        const left = e.clientX - d.w * d.z / 2, top = e.clientY - d.up;
        d.ghost.style.transform = `translate(${left}px,${top}px)`;
        const o = cells[0].getBoundingClientRect(), y = Math.round((top - o.top) / d.z), x = Math.round((left - o.left) / d.z);
        if (d.key === `${y},${x}`) return;
        d.key = `${y},${x}`;
        d.at = (d.what === 'bomb' ? y >= 0 && y < 8 && x >= 0 && x < 8 : Fits(S.b, S.tray[d.what].s, y, x)) ? [y, x] : null;
        if (d.at) Preview(d.what, y, x); else Paint();
    };
    const Drop = (e, cancel) => {
        const d = drag;
        if (!d || e.pointerId !== d.id) return;
        drag = null;
        d.ghost.remove();
        if (!d.on) { if (!cancel) picked = picked === d.what ? null : d.what; Draw(); return; }
        if (!cancel && d.at && (d.what === 'bomb' ? Boom(...d.at) : Place(d.what, ...d.at))) return;
        Draw();
    };
    tray.addEventListener('pointerdown', (e) => { const s = e.target.closest('[data-i]'); if (s) Grab(e, +s.dataset.i); });
    bomb.addEventListener('pointerdown', (e) => { if (S.bombs) Grab(e, 'bomb'); });
    // a bongeszo ne kezelje gorgetesnek a huzast, mert akkor lenyelne az utana jovo elso koppintast
    for (const el of [tray, bomb]) el.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    root.addEventListener('pointermove', Move);
    root.addEventListener('pointerup', (e) => Drop(e, false));
    root.addEventListener('pointercancel', (e) => Drop(e, true));
    board.addEventListener('click', (e) => {
        const k = cells.indexOf(e.target.closest('.lp-ht-c')), what = picked;
        if (k < 0 || what === null || S.q || S.over) return;
        const y = k >> 3, x = k & 7;
        picked = null;
        if (what === 'bomb') { if (!Boom(y, x)) { picked = what; Say('Ott nincs mit robbantani'); } return; }
        // a koppintott mezore a forma barmelyik haza eshet: az elso jo helyzet nyer
        for (const [r, c] of Cells(S.tray[what].s)) if (Place(what, y - r, x - c)) return;
        picked = what;
        Say('Ide nem fér be');
    });

    Sound();
    // felbehagyott jatek: onnan folytatjuk, ahol abbamaradt
    if (S.q) { Draw(); if (S.q.pick !== null) Later(Go, 600); } else if (S.tray.every(t => !t)) Ask(); else { Draw(); Check(); }
}
