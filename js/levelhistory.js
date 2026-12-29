// Mennyit haladt a diak MERESEK szerint (nem a gyakorlas mennyisege): a szintfelmeresek es a beadott probavizsgak egyutt.
// Kozos skala: 0-100 pont, szintenkent 20 (A1: 0-20, A2: 20-40, ... C1: 80-100).
// Egy megirt probavizsga csak felfele mozdit: aki egy konnyebb vizsgan megy at, attol meg nem lett gyengebb.
import { esc, levelBadge } from './ui.js';
import { LEVELS } from './data/content.js';
import { EXAMS, passRule } from './data/exams.js';
import { placements } from './placement.js';
import { syncAiExams } from './aiexams.js';
import * as store from './store.js';

const BAND = 100 / LEVELS.length;
const SAME = 5;        // ennel kisebb kulonbseg egy rovid tesztnel meg a meres pontatlansaga
export const DateHu = (d) => new Date(d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'short', day: 'numeric' });

// szintfelmeresek, a legregebbi elol. Aki meg a regi tesztet irta meg, annak csak a haladasi listaban van nyoma.
function tests(user, progress) {
    const own = placements(user).map(({ level, date, points }) => ({ level, date, points })).reverse();
    if (own.length) return own;
    const old = progress.find(p => p.module_id === 'placement');
    const level = old && LEVELS[Math.round(old.score / BAND) - 1];
    return level ? [{ level, date: old.completed_at }] : [];
}

// az elso beadasok (results: store.examResults); az ismetelt es a megoldas lattan irt vizsga nem meres
function exams(results) {
    return results.filter(r => r.counted !== false && !r.seen).map(r => {
        const exam = EXAMS.find(e => e.id === r.exam_id);
        if (!exam) return null;
        const pass = passRule(exam).total;
        const passed = r.score >= pass;
        const inBand = passed ? (r.score - pass) / (100 - pass) : 0;
        return { exam, level: exam.level, date: r.created_at, score: r.score, passed, points: (LEVELS.indexOf(exam.level) + inBand) * BAND };
    }).filter(Boolean);
}

// a sajat vizsgaeredmenyek; az ejszaka keszult vizsgak listajat csak akkor toltjuk be, ha volt kozte ilyen
export async function examResults() {
    const list = await store.examResults().catch(() => []);
    if (list.some(r => !EXAMS.some(e => e.id === r.exam_id))) await syncAiExams().catch(() => {});
    return list;
}

// { tests, exams, first, now, gain } – first: az elso felmeres; now: hol tart (level, date, exam?); gain: pont, vagy null, ha nem merheto
export function levelHistory(user, progress, results) {
    const t = tests(user, progress), e = exams(results);
    const first = t[0] || null, last = t[t.length - 1] || null;
    const Points = m => m.points ?? (LEVELS.indexOf(m.level) + 0.5) * BAND;
    const better = e.filter(x => x.passed && (!last || (x.date > last.date && Points(x) > Points(last)))).sort((a, b) => b.points - a.points)[0];
    const now = better || last;
    const exact = first && now && first !== now && first.points != null && now.points != null;
    return { tests: t, exams: e, first, now, gain: exact ? Math.round(now.points - first.points) : null };
}

// egy mondat a haladasrol; '' ha meg csak egy meres van
export function changeText({ first, now, gain }) {
    if (!first || !now || first === now) return '';
    const up = LEVELS.indexOf(now.level) - LEVELS.indexOf(first.level);
    if (up > 0 && now.exam) return `Próbavizsgán már a ${now.level} szintet is teljesítetted`;
    if (up > 0) return `${first.level} szintről ${now.level} szintre léptél`;
    if (up < 0) return `Most ${now.level} jött ki, először ${first.level}`;
    if (gain != null && gain >= SAME) return `${gain} ponttal jobb, mint az első felmérésed`;
    if (gain != null && gain <= -SAME) return `${-gain} ponttal gyengébb, mint az első felmérésed`;
    return 'Nagyjából ott tartasz, ahol az első felméréskor';
}

// a szintfelmero oldalan: minden meres, es vizsgankent az elso es a legutobbi eredmeny
export function historyHtml(h) {
    const change = changeText(h);
    const arrow = ' <i class="fa-solid fa-arrow-right small text-muted" aria-hidden="true"></i> ';
    const groups = new Map();
    for (const x of h.exams) {
        const key = `${x.exam.exam} ${x.level}`;
        groups.set(key, [...(groups.get(key) || []), x]);
    }
    const Exam = ([name, list]) => {
        const a = list[0], b = list[list.length - 1];
        return `<li><span><b>${esc(name)}</b> <small>${list.length} próbavizsga</small></span>
            <span>${a === b ? '' : `${a.score}%${arrow}`}<b>${b.score}%</b> <small class="${b.passed ? 'text-success' : 'text-muted'}">${b.passed ? 'átmentél' : `${passRule(b.exam).total}% kell`}</small></span></li>`;
    };
    return `<h3 class="mt-3">Mit mutatnak a mérések?</h3>
        ${change ? `<p class="lp-lv-change mb-2">${esc(change)}.</p>` : ''}
        ${h.tests.length ? `<p class="mb-2">${h.tests.map(t => `<span class="text-nowrap">${levelBadge(t.level)} ${t.points != null ? `<b>${Math.round(t.points)} pont</b> ` : ''}<small class="text-muted">${DateHu(t.date)}</small></span>`).join(arrow)}</p>` : ''}
        ${groups.size ? `<ul class="lp-lv-exams">${[...groups].map(Exam).join('')}</ul>` : '<p class="small mb-2">A próbavizsgáid eredménye is itt jelenik meg. <a href="#/exams">Próbavizsgák</a></p>'}
        <p class="small text-muted mb-2">A pontszám 0-tól 100-ig mutatja, hol tartasz A1 és C1 között, egy szint 20 pont. Próbavizsgánál az első beadás számít.</p>`;
}
