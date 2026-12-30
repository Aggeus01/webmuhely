// Elso lepesek (#/start): rovid kerdessor az uj diaknak, a vegen egyetlen nagy gomb. Eloszor a cel (tarsalgas, utazas, munka, nyelvvizsga),
// utana csak az, ami ahhoz kell: munkanal a szakma, vizsganal a szint, a vizsga es az idopont, mindenkinel a mostani tudasa.
// Kesobb is megnyithato a Kezdolaprol es a Beallitasokbol, ha valtozik a cel.
import { methodOfferHtml, methodOfferStart } from '../methodoffer.js';
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { featureOn } from '../features.js';
import { activeGoal, goalText, leftText, paceNote, suggestExam } from '../goal.js';
import { JOB_AREAS, findJobs, jobById } from '../data/vocab/path/jobs.js';
import { goalAsked } from './goalask.js';
import { loadPlanCtx, nowCardHtml } from './today.js';
import { START_LEVELS } from './placement.js';
import { lastPlacement } from '../placement.js';
import { GivenName } from './home.js';

const FAMILIES = [
    ['ECL', 'Olvasás, írás, hallás, beszéd'],
    ['Origó', 'Hazai vizsga, a kétnyelvűben fordítás is van'],
    ['LanguageCert', 'Brit vizsga, írásbeli és szóbeli külön is'],
    ['BME', 'Hazai vizsga, szaknyelvi változata is van'],
    ['telc', 'Külön nyelvtan és szókincs rész is van'],
    ['Euroexam', 'Szinte végig használhatsz szótárat'],
    ['Cambridge', 'Nemzetközi vizsga, nem jár le'],
];
const GOALS = [['talk', 'Társalogni szeretnék', 'Hétköznapi beszélgetéshez, ismerkedéshez, magamnak.', 'fa-comments'], ['travel', 'Utazáshoz kell', 'Reptér, szálloda, étterem, útbaigazítás.', 'fa-plane'],
    ['work', 'A munkámhoz kell', 'A saját szakmád szavait kapod.', 'fa-briefcase'], ['exam', 'Nyelvvizsgát szeretnék', 'Alapfok, középfok vagy felsőfok.', 'fa-graduation-cap']];
const EXAM_LEVELS = [['B1', 'Alapfok (B1)', 'Egyszerű beszélgetés, levél, mindennapi témák.'], ['B2', 'Középfok (B2)', 'Ezt kéri a legtöbb munkahely és egyetem.'],
    ['C1', 'Felsőfok (C1)', 'Nehéz szövegek, árnyalt fogalmazás.'], ['?', 'Még nem tudom, segítsetek', 'A mostani tudásod alapján javasolunk egyet.']];
const EXAM_NAMES = { B1: 'az alapfokot (B1)', B2: 'a középfokot (B2)', C1: 'a felsőfokot (C1)' };
const WHEN = [[30, '1 hónapon belül', 'Naponta kapsz vizsgafeladatot is.'], [90, 'Kb. 3 hónap múlva', 'Kétnaponta jön vizsgafeladat.'],
    [180, 'Kb. fél év múlva', 'Nyugodt tempó, erős alapokkal.'], [365, 'Kb. egy év múlva', 'Bőven van idő, lépésről lépésre haladunk.'], [0, 'Még nem tudom', 'Később is megadhatod.']];

const AddDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return store.localDay(d); };

export async function viewStart(main) {
    setAiContext('Első lépések: szint, vizsga, időpont');
    const user = store.currentUser();
    const old = activeGoal(user);
    const { app, mine } = store.settingsNow();
    const canTest = featureOn('placement', user, app, mine);
    const lockedLevel = user.role === 'student' && user.only_assigned; // ilyenkor a szintet a tanar allitja be
    const a = { why: old?.why || null, job: old?.job || null, jobName: null, area: null, level: user.level, test: false, family: null, examLevel: old?.level || 'B2', auto: false, date: null, approx: false };
    const askLevel = !(lockedLevel || (!old && lastPlacement(user)));
    // a kovetkezo kerdesek a celtol fuggnek; amig nincs cel, a leghosszabb utat szamoljuk
    const Steps = () => ['why', ...({ exam: ['examlevel', 'exam'], work: ['area', 'job'] }[a.why] || []), ...(askLevel ? ['level'] : []), ...(a.why === 'exam' ? ['when'] : [])];
    let pos = 0;

    const Opt = (attr, title, sub, on = false) => `<button type="button" class="lp-pl-opt ${on ? 'on' : ''}" ${attr}><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;

    const JobOpt = (job) => Opt(`data-job="${job.id}"`, job.name, '', old?.job === job.id);
    const Areas = () => JOB_AREAS.map(x => Opt(`data-area="${x.id}"`, `<i class="fa-solid ${x.icon} me-2 text-danger"></i>${x.name}`, x.jobs.slice(0, 3).map(j => j.name.split(',')[0].toLowerCase()).join(', '))).join('');
    // gepeles kozben a talalatok; ha nincs ilyen szakma, a sajat szavaival is tovabbmehet
    function SearchJobs(text) {
        const found = findJobs(text), box = main.querySelector('#lp_st_jobs');
        box.innerHTML = text.trim().length < 2 ? Areas() : found.map(JobOpt).join('')
            || Opt('data-custom', `Tovább ezzel: ${esc(text.trim())}`, 'Ehhez még nincs saját csomagunk, ezért általános munkahelyi szavakkal indulsz.');
    }
    const Next = () => { if (pos + 1 < Steps().length) { pos++; Draw(); } else Finish(); };

    function Draw() {
        const steps = Steps(), st = steps[pos];
        const body = {
            why: () => `<h1 class="lp-st-q">Mi a célod az angollal?</h1>
                <div class="lp-pl-start">${GOALS.map(([id, t, d, icon]) => Opt(`data-why="${id}"`, `<i class="fa-solid ${icon} me-2 text-danger"></i>${t}`, d, old?.why === id)).join('')}</div>`,
            examlevel: () => `<h1 class="lp-st-q">Milyen szintű vizsgát szeretnél?</h1>
                <div class="lp-pl-start">${EXAM_LEVELS.map(([lv, t, d]) => Opt(`data-elv="${lv}"`, t, d, !!old?.plans && (old.auto ? '?' : old.level) === lv)).join('')}</div>
                <p class="small text-muted mt-3 mb-0">Kisebb vizsgára készülsz? <button type="button" class="btn btn-link btn-sm p-0" data-elv="A1">A1</button> vagy <button type="button" class="btn btn-link btn-sm p-0" data-elv="A2">A2</button></p>`,
            area: () => `<h1 class="lp-st-q">Mi a szakmád?</h1>
                <p>Más szavak kellenek egy mérnöknek, és mások egy szabónak. Írd be a szakmádat, vagy válassz területet.</p>
                <input class="form-control mb-3" id="lp_st_job" type="search" autocomplete="off" aria-label="Szakma keresése" placeholder="pl. mérnök, szabó, ápoló">
                <div class="lp-pl-start" id="lp_st_jobs" aria-live="polite">${Areas()}</div>`,
            job: () => { const area = JOB_AREAS.find(x => x.id === a.area); return `<h1 class="lp-st-q">${area.name}: pontosan mi a munkád?</h1>
                <div class="lp-pl-start">${area.jobs.map(JobOpt).join('')}${Opt('data-other', 'Egyik sem', 'Vissza a keresőhöz, ott beírhatod.')}</div>`; },
            level: () => `<h1 class="lp-st-q">Mennyire tudsz most angolul?</h1>
                <div class="lp-pl-start">${canTest ? Opt('data-level="?"', 'Nem tudom, mérjétek fel', '3 perces teszt: az AI megmondja a szintedet, és hogy mivel kezdj.') : ''}
                ${START_LEVELS.map(([lv, t, d]) => Opt(`data-level="${lv}"`, t, d, !!old && lv === user.level)).join('')}
</div>`,
            exam: () => `<h1 class="lp-st-q">Melyik vizsgára készülsz?</h1>
                <div class="lp-pl-start">${FAMILIES.map(([f, d]) => Opt(`data-family="${f}"`, f, d, old?.family === f)).join('')}
                ${Opt('data-family="?"', 'Még nem döntöttem el', 'A végén segítünk kiválasztani, melyik illik hozzád.')}</div>`,
            when: () => `<h1 class="lp-st-q">Mikor vizsgázol?</h1>
                <div class="lp-pl-start">${WHEN.map(([n, t, d]) => Opt(`data-when="${n}"`, t, d)).join('')}</div>
                <form id="lp_st_date" class="d-flex flex-wrap align-items-end gap-2 mt-3">
                    <div><label class="form-label small mb-1" for="lp_st_d">Tudod a pontos napot?</label>
                    <input class="form-control" type="date" id="lp_st_d" min="${store.localDay()}" value="${old?.date && !old.approx && old.date >= store.localDay() ? old.date : ''}" required></div>
                    <button class="btn btn-ink">Ez a nap</button></form>`,
        }[st]();
        main.innerHTML = `<div class="lp-page lp-st" data-noword>
            <div class="lp-box">
                <div class="d-flex align-items-center small text-muted mb-2"><span class="me-auto">${pos === 0 && !old ? `Szia, ${esc(GivenName(user))}! ` : ''}${pos + 1}. kérdés</span>
                    <button type="button" class="btn btn-link btn-sm text-muted p-0" id="lp_st_skip">${user.goal ? 'Mégse' : 'Most kihagyom'}</button></div>
                <div class="progress mb-4" style="height:6px"><div class="progress-bar bg-danger" style="width:${Math.round((pos + 1) / (a.why ? steps.length : 5) * 100)}%"></div></div>
                ${body}
                ${pos ? '<button type="button" class="btn btn-link text-muted px-0 mt-3" id="lp_st_back"><i class="fa-solid fa-arrow-left me-1"></i>Vissza</button>' : ''}
            </div></div>`;
        window.scrollTo(0, 0);
        const on = (sel, fn) => main.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
        on('#lp_st_back', () => { pos -= st !== 'why' && !a.area && Steps()[pos - 1] === 'job' ? 2 : 1; Draw(); });
        on('#lp_st_skip', Skip);
        on('[data-why]', b => { a.why = b.dataset.why; Next(); });
        on('[data-elv]', b => { a.auto = b.dataset.elv === '?'; if (!a.auto) a.examLevel = b.dataset.elv; Next(); });
        on('[data-family]', b => { a.family = b.dataset.family === '?' ? null : b.dataset.family; Next(); });
        on('[data-other]', () => { pos--; Draw(); main.querySelector('#lp_st_job').focus(); });
        const PickJob = (id, name = null) => { a.job = id; a.jobName = name; pos = Steps().indexOf('job'); Next(); };
        on('.lp-pl-start [data-job]', b => { if (st === 'job') PickJob(b.dataset.job); });
        const search = main.querySelector('#lp_st_job');
        search?.addEventListener('input', () => SearchJobs(search.value));
        main.querySelector('#lp_st_jobs')?.addEventListener('click', (e) => {
            const b = e.target.closest('button');
            if (!b) return;
            if (b.dataset.area) { a.area = b.dataset.area; Next(); } else if (b.dataset.job) PickJob(b.dataset.job); else PickJob('any', search.value.trim().slice(0, 60));
        });
        on('[data-level]', b => { a.test = b.dataset.level === '?'; a.level = a.test ? user.level : b.dataset.level; Next(); });
        on('[data-when]', b => { const n = Number(b.dataset.when); a.date = n ? AddDays(n) : null; a.approx = !!n; Finish(); });
        main.querySelector('#lp_st_date')?.addEventListener('submit', (e) => { e.preventDefault(); a.date = main.querySelector('#lp_st_d').value; a.approx = false; Finish(); });
    }

    async function Skip() {
        if (!user.goal) await store.goalSave({ skipped: true, set_at: new Date().toISOString() });
        else await goalAsked();
        location.hash = '#/';
    }

    async function Finish() {
        main.innerHTML = '<div class="lp-page lp-st"><div class="lp-box text-center text-muted"><i class="fa-solid fa-spinner fa-spin me-2"></i>Összeállítom a mai tervedet…</div></div>';
        if (!lockedLevel && !a.test && a.level !== user.level) {
            try { await store.userUpdate(user.id, { level: a.level }); document.dispatchEvent(new CustomEvent('lp:glossary-changed')); }
            catch (e) { toast('A szintedet nem sikerült elmenteni: ' + e.message, 4000); }
        }
        const plans = a.why === 'exam';
        if (a.auto) a.examLevel = suggestExam(a.level);
        const goal = { why: a.why, plans, family: a.family, level: a.examLevel, date: a.date, approx: a.approx, test: a.test, set_at: new Date().toISOString(),
            ...(a.auto && { auto: true }), ...(a.why === 'work' && { job: a.job, ...(a.jobName && { job_name: a.jobName }) }) };
        await store.goalSave(goal);
        if (plans) localStorage.setItem('lp_target_level', a.examLevel);
        const ctx = await loadPlanCtx();
        const note = a.test ? '' : paceNote(goal, user.level);
        const advice = !a.auto ? '' : a.test ? 'A szintfelmérő után megmondjuk, melyik vizsga való neked.' : `A mostani szinted (${a.level}) alapján ${EXAM_NAMES[a.examLevel]} javasoljuk. Bármikor módosíthatod.`;
        const words = !featureOn('quick', user, app, mine) || !featureOn('vocab', user, app, mine) ? ''
            : { work: a.jobName ? 'Az általános munkahelyi szavakkal indulsz.' : `Elkészült a szócsomagod: ${jobById(a.job).name}.`, travel: 'Az utazás szavaival indulsz.', talk: 'A társalgás szavaival indulsz.', exam: 'A szavaid is a vizsgához igazodnak.' }[a.why];
        const left = leftText(goal);
        main.innerHTML = `<div class="lp-page lp-st">
            <div class="text-center mb-3"><h1 class="lp-st-q mb-1">Kész is vagyunk!</h1>
                <p class="text-muted mb-0">A célod: <b>${esc(goalText(goal))}</b>${left ? ` · ${left}` : ''}</p></div>
            ${[advice, note].filter(Boolean).map(t => `<div class="lp-tip">${esc(t)}</div>`).join('')}
            <div class="lp-now-row">${nowCardHtml(ctx, { goalLine: false })}${methodOfferHtml()}</div>
            ${plans && !a.family && featureOn('examfit', user, app, mine) ? '<a class="lp-box lp-pl-alt" href="#/which"><span><b>Melyik nyelvvizsga való nekem?</b><small>Pár gyors kérdés, és ajánlunk egyet az erősségeid alapján.</small></span><i class="fa-solid fa-arrow-right"></i></a>' : ''}
            ${words ? `<a class="lp-box lp-pl-alt" href="#/quick"><span><b>${esc(words)}</b><small>Minden nap pár új szó, mondatokban. Te döntöd el, mennyi.</small></span><i class="fa-solid fa-arrow-right"></i></a>` : ''}
            <p class="text-center small text-muted">Ezt a gombot minden nap megtalálod a <a href="#/">Kezdőlapon</a>. Mindig a következő feladatodhoz visz.</p></div>`;
        methodOfferStart();
        window.scrollTo(0, 0);
    }

    Draw();
}
