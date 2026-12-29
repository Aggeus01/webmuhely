// Haztomb: a kerdesek: szavak betoltese, a kovetkezo szo es a valaszlehetosegek kivalasztasa.
import * as store from '../store.js';
import { topicById, VOCAB_TOPICS, loadTopic } from '../data/vocab/index.js';
import { loadSentences } from '../data/sentences.js';
import { ShortHu, Playable } from '../data/vocab/playable.js';
import { readJson, shuffle, writeJson } from '../util.js';

export const Read = (key, fallback) => readJson(key) ?? fallback;
export const Uid = () => (store.currentUser() || {}).id || '-';

const SeenKey = () => `lp_blocks_seen_${Uid()}`;    // { szint: [mar kerdezett szavak] }

// a gombokon a rovid jelentes all: zarojel es a pontosvesszo utani resz nelkul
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
export async function MoreWords(S) {
    if (S.kind === 'sentences') {
        if (S.used.length) return false;
        const all = await loadSentences(S.level), seen = new Set(SeenOf(S));
        if (S.used.length) return false;
        S.used.push('all');
        S.late = S.late || [];
        for (const s of shuffle(all)) (seen.has(s.en.toLowerCase()) ? S.late : S.deck).push(S.words.push({ ...s, hu2: s.hu, whole: true }) - 1);
        return all.length > 0;
    }
    const left = (S.topic ? [topicById(S.topic)] : shuffle(VOCAB_TOPICS.filter(t => t.counts[S.level]))).filter(t => t && !S.used.includes(t.id));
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
    S.deck = shuffle(S.deck);
    if (!added && failed) throw failed;
    return added > 0 || left.length > take.length;
}
// a kovetkezo szo: eloszor a meg sosem latottak, utana a korabbi jatekokbol ismertek; ugyanaz csak akkor jon ujra, ha minden elfogyott
export function NextWord(S) {
    const seen = Read(SeenKey(), {});
    if (!S.deck.length) {
        S.deck = shuffle(S.late?.length ? S.late : S.words.map((_, j) => j));
        S.late = [];
        seen[SeenId(S)] = [];
    }
    const i = S.deck.pop(), en = S.words[i].en.toLowerCase();
    seen[SeenId(S)] = [...(seen[SeenId(S)] || []).filter(x => x !== en), en];
    writeJson(SeenKey(), seen);
    return i;
}
export function Options(S, i) {
    const w = S.words[i];
    let pool = shuffle(S.words.filter(x => x !== w && !Alike(x, w)));
    if (w.whole) {
        // mondatnal a legjobban hasonlo kezdetu, hosszu es irasjelu mondatok kozul valasztunk, kulonben a kerdojel elarulna
        const Start = (x) => x.en.toLowerCase().split(' ').slice(0, 2);
        const Far = (x) => (x.hu.slice(-1) === w.hu.slice(-1) ? 0 : 40) + Math.abs(x.hu.length - w.hu.length) - Start(x).filter((t, k) => t === Start(w)[k]).length * 8;
        pool = pool.map(x => [Far(x), x]).sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => x[1]);
        pool = shuffle(pool);
    }
    const out = [];
    for (const x of [...pool.filter(x => !w.whole && x.topic === w.topic), ...pool]) if (out.length < 2 && !out.some(o => o === x || Alike(o, x))) out.push(x);
    return shuffle([w, ...out]).map(x => S.words.indexOf(x));
}
