// Hol tart a diák a célja felé (#/quick alján): hány szót tud helyesen, és mennyi kell; mellette a nyelvtan és a levélírás.
// Ha mindhárom elég jól áll, egy próbavizsgát ajánlunk. A cél a kezdő kérdésekből jön (js/goal.js): alap- vagy középfok, vagy társalgás vizsga nélkül.
import * as store from './store.js';
import { targetLevel } from './activity.js';
import { EXAMS } from './data/exams.js';
import { LEVELS } from './data/content.js';
import { STAGES } from './data/vocab/path/index.js';
import { activeGoal, goalText } from './goal.js';
import { writtenLetters } from './letterkitprogress.js';
import { moduleById } from './modules.js';
import { levelProgress } from './placement.js';
import { pathProgress, pathState } from './wordpath.js';
import { wordProgress } from './views/vocab.js';

export const READY = 60;            // ennyi százaléktól van értelme próbavizsgát írni: a vizsgákon is nagyjából ennyi kell
const LETTERS = 2;                  // legalább ennyi megírt levél vagy fogalmazás
const WAIT_MS = 40000;
const NAMES = { B1: 'alapfok (B1)', B2: 'középfok (B2)', C1: 'felsőfok (C1)' };

// { talk: vizsga nélkül tanul (társalgás, utazás, munka), level: melyik vizsgaszintet nézzük, name }
export function wordGoal(user) {
    const goal = activeGoal(user);
    if (goal && !goal.plans) return { talk: true, level: 'B1', name: goalText(goal) };
    const target = targetLevel(user), level = LEVELS.indexOf(target) <= LEVELS.indexOf('B1') ? 'B1' : 'B2';      // felsőfokhoz is előbb a középfok szavai kellenek
    return { talk: false, level, name: target === 'C1' && goal ? NAMES.C1 : NAMES[level] };
}

// egy szint állása három részből; a kezdő szakasz előtti szavakat ismertnek vesszük
function levelState(level, { user, stages, from, course, letters }) {
    const at = (id) => STAGES.findIndex(s => s.id === id);
    const part = stages.slice(at(from), at(level.toLowerCase()) + 1);
    const need = part.reduce((sum, s) => sum + s.total, 0), right = part.reduce((sum, s) => sum + s.right, 0);
    const grammar = LEVELS.indexOf(user.level) > LEVELS.indexOf(level) ? 100 : levelProgress(user, course, level).pct;
    const words = need ? Math.floor(right / need * 100) : 100;
    return { level, need, right, words, grammar, letters, ready: need > 0 && words >= READY && grammar >= READY && letters >= LETTERS };
}

// { goal, own: a célhoz tartozó szócsomag állása | null, now: a célszint állása, offer: { level, exam } | null }
export async function goalState(user) {
    const { from } = pathState();
    const [{ stages, own }, course, progress] = await Promise.all([pathProgress(from), store.courseList().catch(() => ({})), store.progressList().catch(() => [])]);
    const essays = progress.filter(p => p.score >= READY && moduleById(p.module_id)?.type === 'writing').length;
    const data = { user, stages, from, course, letters: writtenLetters() + essays };
    const goal = wordGoal(user), states = ['B1', 'B2'].map(l => levelState(l, data));
    // a legmagasabb szint, amelyre már van értelme próbavizsgát írni
    const best = states.findLast(s => s.ready), done = new Set(progress.map(p => p.module_id)), family = activeGoal(user)?.family;
    const open = best ? EXAMS.filter(e => e.level === best.level && e.full && !done.has(e.id)) : [];
    const exam = open.find(e => e.exam === family) || open[0];
    return { goal, own, now: states.find(s => s.level === goal.level), offer: exam ? { level: best.level, exam } : null };
}

// ---------- AI-elemzés ----------
// a legutóbb elrontott szavak: ezeket érdemes átnézni
const hardWords = () => wordProgress().filter(s => s.b === 0).slice(-12).map(s => `${s.w.en} = ${s.w.hu}`);

export function goalPrompt({ goal, own, now, offer }, { level, pace, left, hard }) {
    return `Most NE beszélgess, hanem elemezd egy magyar angoltanuló állását, magyarul, tegezve, egyszerű szavakkal. Legfeljebb 110 szó, három rövid bekezdés, címek és felsorolás nélkül:
1. Mi megy már jól, és mennyi van hátra a céljáig. 2. Mi a leggyengébb része, és mit tegyen ezen a héten (egy vagy két konkrét dolog). 3. Ha nehéz szavai is vannak, adj kettőhöz egy-egy rövid, hibátlan angol mondatot magyar jelentéssel.
Csak a lenti adatokból dolgozz. Ne ígérj sikeres vizsgát, ne írj esélyt százalékban, és ne ajánlj másik oldalt vagy könyvet.
${goal.talk ? 'Vizsgát nem kért: ne sürgesd vizsgára, legfeljebb említsd meg, ha már van értelme kipróbálnia.' : ''}

A célja: ${goal.name}. A mostani szintje: ${level}.
Szavak: ${now.right} szót tud helyesen, ${now.need} kell (${now.words}%), napi ${pace} új szót vállalt, ${left} új szó van hátra.
${own ? `A céljához tartozó szócsomag (${own.name}): ${own.right} szó megvan, összesen ${own.total}.\n` : ''}Nyelvtan: ${now.grammar}%. Megírt levelek, fogalmazások: ${now.letters}.
Próbavizsga: ${offer ? `már van értelme kipróbálni ${offer.level} szinten` : 'még korai'}.
Nehéz szavai: ${hard.join('; ') || 'nincs adat'}`;
}
export async function aiAnalysis(state, user) {
    const { pace } = pathState(), { left } = await pathProgress();
    let timer;
    const late = new Promise((_, no) => { timer = setTimeout(() => no(new Error('Az AI most lassan válaszol. Próbáld újra.')), WAIT_MS); });
    try {
        const content = goalPrompt(state, { level: user.level, pace, left, hard: hardWords() });
        const r = await Promise.race([late, store.aiCall('chat', { messages: [{ role: 'user', content }], context: { title: 'Hol tartok a célom felé' }, level: user.level }, { title: 'Hol tartok a célom felé' })]);
        const text = String(r.text || '').replace(/\*\*/g, '').trim();
        if (!text) throw new Error('Az AI nem adott választ. Próbáld újra.');
        return text;
    } finally { clearTimeout(timer); }
}
