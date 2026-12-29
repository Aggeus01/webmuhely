// Melyik nyelvvizsga illik a diakhoz (kepernyo nelkul; az oldal: js/views/examfit.js, a vizsgak adatai: js/data/examfit.js).
// Keszsegenkent becsul egy szazalekot (szintfelmeres + onismeret + mert feladatok), es megnezi, melyik vizsga sikerhatara a legkedvezobb hozza.
import * as store from './store.js';
import { LEVELS } from './data/content.js';
import { PRACTICE } from './data/exams.js';
import { EXAM_FACTS, FIT_SKILLS, FIT_NAMES, atLevel } from './data/examfit.js';
import { MODULES } from './modules.js';
import { lastPlacement } from './placement.js';
import { activeGoal } from './goal.js';
import { Knows } from './placementtest.js';
import { readJson, writeJson } from './util.js';

export const FIT_LEVELS = ['B1', 'B2', 'C1'];
const BASE = 60;                 // ha semmit nem tudunk egy keszsegrol, a sikerhatar korul indulunk
const FLOOR = 58;                // aki meg messze van a szinttol, annal is az erossegek aranya dont
const SELF = { jo: 12, kozepes: 0, nehez: -14 };
const LEVEL_STEP = 15;           // egy szinttel nehezebb feladat ennyivel tobbet er
const SPREAD = 6.5;              // mennyire bizonytalan egy vizsganap
const SAME = 0.12;               // ennel kisebb kulonbsegnel ket vizsga egyforman jo
const KEEP = 10;                 // keszsegenkent ennyi friss eredmeny szamit

const Chance = (score, limit) => 1 / (1 + Math.exp(-(score - limit) / SPREAD));

// ---------- a diak valaszai (js/sync.js masik keszulekre is atviszi) ----------
const Key = () => 'lp_examfit_' + store.currentUser()?.id;
export const fitState = () => readJson(Key()) || { answers: {} };
export const fitSave = (st) => writeJson(Key(), st);

export function targetOf(user, level = user?.level) {
    const goal = activeGoal(user);
    if (goal && FIT_LEVELS.includes(goal.level)) return goal.level;
    return level === 'C1' ? 'C1' : 'B2';
}

// ---------- szintfelmeres: melyik keszseg ment jobban a vartnal ----------
// { use: -1..1, ... }: a tenyleges es a szintje alapjan vart jo valaszok kulonbsege; keves kerdesnel ovatosan
const SKILL_OF = { grammar: 'use', vocab: 'reading', reading: 'reading', listening: 'listening' };
export function placementStrengths(answers, points) {
    const ability = points / 20 - 0.5, sum = {};
    for (const { q, ok } of answers) {
        const s = sum[SKILL_OF[q.skill]] ||= { diff: 0, n: 0 };
        s.diff += (ok ? 1 : 0) - Knows(ability, q.li);
        s.n++;
    }
    return Object.fromEntries(Object.entries(sum).map(([k, { diff, n }]) => [k, Math.round(diff / (n + 2) * 100) / 100]));
}

// ---------- mert eredmenyek ----------
// [{ skill, level, score, weight, date }]
function fromProgress(progress) {
    return progress.map(({ module_id, score, completed_at }) => {
        const id = String(module_id), oral = /^oral-\w+-(\w\d)$/.exec(id);
        if (oral) return { skill: 'speaking', level: oral[1].toUpperCase(), score, weight: 2, date: completed_at };
        const hearing = /^xl-\w+-(\w\d)-/.exec(id);
        if (hearing) return { skill: 'listening', level: hearing[1].toUpperCase(), score, weight: 2, date: completed_at };
        const x = PRACTICE.find(p => p.id === id);
        if (x) return { skill: x.skill, level: x.level, score, weight: 1, date: completed_at };
        const m = MODULES.find(p => p.id === id);
        const skill = { grammar: 'use', reading: 'reading', listening: 'listening' }[m?.type];
        return skill ? { skill, level: m.level, score, weight: 0.5, date: completed_at } : null;
    }).filter(r => r && FIT_SKILLS.includes(r.skill) && r.score != null);
}

export async function gatherResults() {
    const [progress, essays, { mockRuns }] = await Promise.all([
        store.progressList().catch(() => []),
        import('./views/essay.js').then(m => m.essayResults()).catch(() => []),
        import('./views/predict.js'),
    ]);
    const letters = essays.map(w => ({ skill: 'writing', level: String(w.module_id).split(':').pop(), score: w.feedback.total_pct, weight: 1, date: w.created_at }));
    const mocks = EXAM_FACTS.filter(e => e.mocks).flatMap(e => LEVELS.flatMap(level => mockRuns(e.id, level).slice(0, 3).flatMap(r =>
        r.sc.skills.filter(([k]) => FIT_SKILLS.includes(k)).map(([skill, score]) => ({ skill, level, score, weight: 2, date: new Date(r.at).toISOString(), mock: true })))));
    return [...fromProgress(progress), ...letters, ...mocks].filter(r => LEVELS.includes(r.level)).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

// ---------- profil es ajanlas ----------
// [{ id, score, n: hany meres van mogotte, told: valaszolt-e ra }]
function profile({ strengths = {}, answers = {}, results = [], target }) {
    return FIT_SKILLS.map(id => {
        let start = BASE + (SELF[answers[id]] || 0) + (strengths[id] || 0) * 40;
        if (answers.failed && answers.failedSkill === id) start -= 8;
        const own = results.filter(r => r.skill === id).slice(0, KEEP);
        const Shift = r => (LEVELS.indexOf(r.level) - LEVELS.indexOf(target)) * LEVEL_STEP;
        const sum = own.reduce((a, r) => a + r.weight * Math.max(0, Math.min(100, r.score + Shift(r))), start);
        const all = own.reduce((a, r) => a + r.weight, 1);
        return { id, score: Math.round(Math.max(5, Math.min(98, sum / all))), n: own.length, told: !!answers[id] };
    });
}

function rate(exam, score, answers, target) {
    const s = { ...score };
    if (answers.dict === 'igen') for (const k of exam.dict) s[k] += (k === 'writing' ? 5 : k === 'reading' ? 3 : 0) * (exam.dictOne ? 0.5 : 1);
    if (atLevel(exam.hear, target) === 1) s.listening -= 4;
    if (atLevel(exam.prep, target) >= 10 && answers.speaking === 'nehez') s.speaking += 2;
    if ((answers.partner === 'par' && exam.pair === false) || (answers.partner === 'egyedul' && exam.pair === true)) s.speaking -= 5;
    const parts = Object.entries(exam.weights), sum = parts.reduce((a, [, w]) => a + w, 0);
    const total = parts.reduce((a, [k, w]) => a + w * s[k], 0) / sum;
    const { total: pass, min } = exam.rule;
    let fit = pass === min ? 0 : Math.log(Chance(total, pass));
    if (min) for (const k of ['reading', 'writing', 'listening', 'speaking']) fit += Math.log(Chance(s[k], min));
    // a nyelvtani resz jol tanulhato, biztos pont annak, akinek ez az erosebb oldala (es forditva)
    const mean = FIT_SKILLS.reduce((a, k) => a + score[k], 0) / FIT_SKILLS.length;
    if (exam.grammar) fit += (score.use - mean) * 0.025;
    // reszenkenti minimum nelkul a keplet tul jonak mutatna
    if (!min) fit -= 0.3;
    if (!exam.mocks) fit -= 0.03;
    return { exam, fit };
}

function reasons(exam, skills, answers, target) {
    const prep = atLevel(exam.prep, target);
    const of = Object.fromEntries(skills.map(s => [s.id, s.score]));
    const sorted = skills.filter(s => s.id !== 'use').sort((a, b) => a.score - b.score);
    const weak = sorted[0], strong = sorted.at(-1), uneven = strong.score - weak.score >= 10;
    const mean = skills.reduce((a, s) => a + s.score, 0) / skills.length;
    const Name = s => FIT_NAMES[s.id].toLowerCase();
    const why = [], watch = [];
    if (exam.grammar && of.use > mean + 2) why.push('Külön nyelvtan és szókincs rész van benne, és neked a nyelvtan az erősebb oldalad.');
    if (!exam.grammar && of.use < mean - 2) why.push('Nincs benne külön nyelvtani teszt, pedig neked most az a nehezebb.');
    if (exam.rule.min === 50) {
        why.push('Részenként 50% elég, nem kell összesen 60%.');
        watch.push(`Minden részből kell az 50%, a gyengébbet nem húzza fel a többi.${uneven ? ` Nálad most ez a leggyengébb: ${Name(weak)}.` : ''}`);
    } else if (exam.rule.min === 40 && uneven) why.push(`Egy részből 40% is elég, ha összesen megvan a 60%. Így ami most gyengébb (${Name(weak)}), azt az erősebb oldalad (${Name(strong)}) behozhatja.`);
    else if (exam.rule.min === 40) why.push('Összesen 60% kell, és részenként 40%: egy rosszabbul sikerült rész még belefér.');
    if (answers.dict === 'igen' && exam.dict.length) why.push(exam.dictOne ? 'Egynyelvű (angol–angol) nyomtatott szótárat használhatsz.' : exam.dict.includes('reading') ? 'Nyomtatott szótárat az olvasásnál és az írásnál is használhatsz.' : 'Az írásnál nyomtatott szótárat használhatsz.');
    if (answers.partner === 'par' && exam.pair) why.push('A szóbeli párban van, ahogy szeretnéd.');
    if (answers.partner === 'egyedul' && exam.pair === false) why.push('A szóbelin egyedül vagy a vizsgáztatóval, ahogy szeretnéd.');
    if (prep >= 10 && answers.speaking === 'nehez') why.push(`A szóbeli előtt ${prep} perc felkészülési időt kapsz.`);
    if (exam.abroad) { why.push('Világszerte ismert vizsga.'); watch.push('A díját itthon nem lehet visszaigényelni.'); }
    if (!exam.dict.length) watch.push('Szótárat nem használhatsz.');
    if (atLevel(exam.hear, target) === 1) watch.push('A hallás felvételeit csak egyszer játsszák le.');
    if (!exam.mocks) watch.push('Ehhez a vizsgához még nincs saját próbavizsgánk, a készségeket viszont itt is gyakorolhatod.');
    return { why: why.slice(0, 4), watch };
}

// mennyire megalapozott: 0 = elso tipp, 1 = alakul, 2 = megalapozott
function stageOf(skills, results) {
    const measured = skills.filter(s => s.n > 0).length;
    if ((measured === FIT_SKILLS.length && results.length >= 10) || (measured >= 4 && results.some(r => r.mock))) return 2;
    return measured >= 2 ? 1 : 0;
}

// { target, skills, ranking: [{ exam, why, watch }], known: tudunk-e barmit a diakrol, ties: a gyoztessel egyforman jok, stage, missing: [meg nem mert keszsegek] }
export function recommend({ target, strengths, answers = {}, results = [] }) {
    const skills = profile({ strengths, answers, results, target });
    const lift = Math.max(0, FLOOR - skills.reduce((a, s) => a + s.score, 0) / skills.length);
    const score = Object.fromEntries(skills.map(s => [s.id, s.score + lift]));
    const ranking = EXAM_FACTS.filter(e => !e.abroad || answers.abroad === 'kulfold').map(e => rate(e, score, answers, target))
        .sort((a, b) => b.fit - a.fit).map(({ exam, fit }) => ({ exam, fit, ...reasons(exam, skills, answers, target) }));
    return {
        target, skills, ranking, known: results.length > 0 || !!strengths || Object.keys(answers).length > 0, ties: ranking.slice(1).filter(r => ranking[0].fit - r.fit < SAME).map(r => r.exam.id),
        stage: stageOf(skills, results), missing: skills.filter(s => !s.n).map(s => s.id),
    };
}

// a belepett diak ajanlasa minden eddigi adatabol
export function recommendFor(user, results, st = fitState()) {
    return recommend({ target: FIT_LEVELS.includes(st.target) ? st.target : targetOf(user), strengths: lastPlacement(user)?.strengths, answers: st.answers, results });
}

// az irasbeli es a szobeli kulon is leteheto: ha az egyik fele joval erosebb, azzal erdemes kezdeni
export function strongerHalf(skills) {
    const of = Object.fromEntries(skills.map(s => [s.id, s.score]));
    const diff = (of.reading + of.writing - of.listening - of.speaking) / 2;
    return Math.abs(diff) < 8 ? null : diff > 0 ? 'írásbeli' : 'szóbeli';
}
