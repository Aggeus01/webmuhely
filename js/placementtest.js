// A gyors szintfelmero szamitasa (kepernyo nelkul): melyik kerdes jojjon, mikor eleg, es mi lett az eredmeny.
// Minden valasz utan ujraszamolja, mennyire valoszinu az egyes szint, es a kovetkezo kerdest ott teszi fel, ahol a diak tarthat.
import { LEVELS } from './data/content.js';
import { PLACEMENT_BANK } from './data/placement.js';
import { STEPS, stepById } from './data/course.js';
import { nextCourseStep } from './goal.js';
import { shuffle } from './util.js';
import { mySteps, myTopic } from './mypackages.js';

export const MAX_QUESTIONS = 14;
const MIN_QUESTIONS = 8;
const SURE_ENOUGH = 0.42;          // ennel kisebb bizonytalansagnal (szintben merve) mar nem kerdezunk tobbet
const SKILL_ORDER = ['grammar', 'vocab', 'grammar', 'reading', 'grammar', 'vocab', 'grammar', 'listening', 'grammar', 'vocab', 'grammar', 'reading', 'grammar', 'grammar'];

// tudas-skala: 0 = A1, 1 = A2, ... 4 = C1; -1 = meg az A1 sem megy
const GRID = Array.from({ length: 61 }, (_, i) => -1 + i * 0.1);
const START_GUESS = 1.6, START_SPREAD = 1.6;
export const Knows = (ability, questionLevel) => 1 / (1 + Math.exp(-3 * (ability - questionLevel + 0.4)));


// seenBefore: az elozo felmeres kerdesei (q szovegek); ezek csak akkor jonnek ujra, ha elfogyott a tobbi
export function createTest(seenBefore = []) {
    const old = new Set(seenBefore);
    const bank = LEVELS.flatMap((level, li) => shuffle(PLACEMENT_BANK[level]).map(q => ({ ...q, level, li })));
    bank.sort((a, b) => old.has(a.q) - old.has(b.q));
    const used = new Set();
    const answers = [];            // { q: kerdes, pick: a valasztott valasz indexe, -1 = nem tudom, ok }
    let weights = GRID.map(x => Math.exp(-((x - START_GUESS) ** 2) / (2 * START_SPREAD ** 2)));
    let noSound = false;

    const Estimate = () => {
        const sum = weights.reduce((a, b) => a + b, 0);
        const mean = GRID.reduce((a, x, i) => a + x * weights[i], 0) / sum;
        const spread = Math.sqrt(GRID.reduce((a, x, i) => a + (x - mean) ** 2 * weights[i], 0) / sum);
        return { mean, spread };
    };

    function next() {
        const { mean, spread } = Estimate();
        if (answers.length >= MAX_QUESTIONS || (answers.length >= MIN_QUESTIONS && spread < SURE_ENOUGH)) return null;
        const wanted = SKILL_ORDER[answers.length];
        const skill = noSound && wanted === 'listening' ? 'vocab' : wanted;
        const askedSteps = new Set(answers.map(a => a.q.step).filter(Boolean));
        const Far = q => Math.abs(q.li - (mean + 0.4)) + (askedSteps.has(q.step) ? 0.6 : 0) + (old.has(q.q) ? 0.5 : 0);
        const free = bank.filter(q => !used.has(q.q) && !(noSound && q.skill === 'listening'));
        const pool = free.filter(q => q.skill === skill);
        const q = (pool.length ? pool : free).reduce((best, x) => (Far(x) < Far(best) ? x : best));
        used.add(q.q);
        return q;
    }

    function answer(q, pick) {
        const ok = pick === q.a;
        const guess = pick < 0 ? 0 : 1 / q.o.length;
        weights = weights.map((w, i) => {
            const right = guess + (1 - guess) * Knows(GRID[i], q.li);
            return w * (ok ? right : 1 - right);
        });
        answers.push({ q, pick, ok });
    }

    // felbehagyott felmeres: a mar megadott valaszok ujra beszamitanak
    const save = () => ({ answers: answers.map(a => [a.q.q, a.pick]), noSound });
    function restore(state) {
        noSound = state.noSound;
        for (const [text, pick] of state.answers) {
            const q = bank.find(x => x.q === text);
            if (q) { used.add(text); answer(q, pick); }
        }
    }

    return {
        next, answer, answers, save, restore,
        skipSound() { noSound = true; },
        // 0-100 pont, szintenkent 20; a level() hatarai pontosan a 20-asokra esnek
        points() { return Math.max(0, Math.min(100, Math.round((Estimate().mean + 0.5) * 20))); },
        level() { return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, Math.round(Estimate().mean)))]; },
    };
}

// A tesztbol kovetkezo javaslat, AI nelkul is: hol kezdje (egy lepes), mit nezzen at (lepesek), mely keszseg gyengebb.
// Csak a szintjeig szamit hianynak, ami nem ment: ami folotte van, azt meg nem kell tudnia.
export function suggest(level, answers, course) {
    const li = LEVELS.indexOf(level);
    const missed = [...new Set(answers.filter(a => !a.ok && a.q.step).map(a => a.q.step))]
        .map(stepById).filter(s => s && LEVELS.indexOf(s.level) <= li)
        .sort((a, b) => STEPS.indexOf(a) - STEPS.indexOf(b));
    const start = missed.find(s => s.level === level && myTopic(s.id)) || nextCourseStep(level, course) || missed[0] || null;
    const skills = [...new Set(answers.filter(a => !a.ok && !a.q.step && a.q.li <= li).map(a => a.q.skill))];
    // ha alig hibazott a szintjen, a szint kovetkezo, meg nem kesz lepeseivel egeszitjuk ki
    const review = missed.filter(s => s !== start).slice(0, 4);
    const ahead = mySteps().filter(s => s.level === level && s !== start && !review.includes(s) && (course[s.id] || 0) < 100);
    while (review.length < 3 && ahead.length) review.push(ahead.shift());
    return { start, review, skills };
}
