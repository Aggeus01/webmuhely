// Nyelvtan gyakorlo: egy tema kulon (pl. csak Present Perfect, csak 2. tipusu feltetel, csak muveltetes) vagy vegyesen.
// A feladatokat a js/data/gramgen.js allitja elo szabalyokbol, AI nelkul: mindig ujak, ingyen, vegtelenul.
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { logActivity } from '../activity.js';
import { GRAM_TOPICS, TOPIC_NAME, makeExercises } from '../data/gramgen.js';
import { ExercisesHtml, CheckExercises, OrderClicks } from './learn.js';

const STATS_KEY = 'lp_gram_stats';
const Stats = () => { try { return JSON.parse(localStorage.getItem(STATS_KEY)) || {}; } catch (e) { return {}; } };

export function viewGram(main, topicArg) {
    const topic = TOPIC_NAME[topicArg] ? topicArg : null;
    if (!topic) return Picker(main);
    setAiContext(`Nyelvtan gyakorló: ${TOPIC_NAME[topic]}`);
    let exs = [], checked = false;
    const group = GRAM_TOPICS.find(g => g.items.some(i => i.id === topic));
    const item = group.items.find(i => i.id === topic);
    main.innerHTML = `<div class="lp-page" style="max-width:900px">
        <a href="#/gram" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Minden téma</a>
        <div class="lp-section-title mt-2"><i class="fa-solid fa-spell-check"></i>${esc(TOPIC_NAME[topic])}</div>
        <div class="lp-box">
            <div class="d-flex flex-wrap gap-2 mb-2">${group.items.map(i => `<a class="btn btn-sm ${i.id === topic ? 'btn-ink' : 'btn-outline-secondary'}" href="#/gram/${i.id}">${esc(i.name)}</a>`).join('')}</div>
            ${item.hu ? `<div class="small text-muted mb-2"><i class="fa-solid fa-lightbulb me-1 text-warning"></i>${esc(item.hu)}</div>` : ''}
            <div class="small text-muted mb-3" id="lp_gram_stat"></div>
            <div id="lp_gram_ex"></div>
            <div class="d-flex flex-wrap gap-2 mt-2">
                <button class="btn btn-lp" id="lp_gram_check">Ellenőrzés</button>
                <button class="btn btn-outline-secondary" id="lp_gram_new"><i class="fa-solid fa-rotate me-1"></i>Újabb 10</button>
            </div>
            <div id="lp_gram_res" class="mt-2"></div>
        </div></div>`;
    const box = document.getElementById('lp_gram_ex');
    const ShowStat = () => {
        const s = Stats()[topic];
        document.getElementById('lp_gram_stat').innerHTML = s ? `Eddig ebből a témából: <b>${s.n}</b> feladat, <b>${Math.round(s.ok / s.n * 100)}%</b> helyes.` : 'A feladatok mindig újak: annyiszor kérhetsz újabb 10-et, ahányszor csak akarsz.';
    };
    const New = () => {
        exs = makeExercises(topic, 10);
        checked = false;
        box.innerHTML = ExercisesHtml(exs);
        document.getElementById('lp_gram_res').innerHTML = '';
        ShowStat();
    };
    OrderClicks(box);
    document.getElementById('lp_gram_new').addEventListener('click', () => { New(); main.scrollIntoView({ behavior: 'smooth' }); });
    document.getElementById('lp_gram_check').addEventListener('click', async () => {
        const r = await CheckExercises(box, exs, 'nyelvtan: ' + TOPIC_NAME[topic], null, { skipEmpty: true });
        const res = document.getElementById('lp_gram_res');
        if (!r.total) { res.innerHTML = '<div class="lp-tip">Előbb oldj meg legalább egy feladatot.</div>'; return; }
        if (!checked) {
            const all = Stats(); const s = all[topic] || { n: 0, ok: 0 };
            s.n += r.total; s.ok += r.ok; all[topic] = s;
            localStorage.setItem(STATS_KEY, JSON.stringify(all));
            checked = true;
            logActivity('grammar', Math.max(3, r.ok));
        }
        ShowStat();
        res.innerHTML = `<div class="lp-tip"><b>${r.ok} / ${r.total}</b> helyes (${r.score}%). ${r.score === 100 ? 'Szuper! 🎉' : 'A hibák a „Hibáim” közé kerültek.'}
            <button class="btn btn-sm btn-ink ms-2" id="lp_gram_next">Újabb 10</button></div>`;
        document.getElementById('lp_gram_next').addEventListener('click', () => { New(); main.scrollIntoView({ behavior: 'smooth' }); });
    });
    New();
}

function Picker(main) {
    setAiContext('Nyelvtan gyakorló');
    const st = Stats();
    main.innerHTML = `<div class="lp-page" style="max-width:1000px">
        <div class="lp-section-title"><i class="fa-solid fa-spell-check"></i>Nyelvtan gyakorló</div>
        <div class="lp-box mb-3"><div class="small text-muted">Válassz egy témát, és gyakorold külön, vagy vegyesen. Minden kör 10 új, véletlen feladat:
            kitöltős, választós, átalakítós (tagadóba, kérdőbe, szenvedőbe) és szavak sorba rakása. A feladatok szabályokból készülnek,
            így témánként sok ezer különböző jön, és mindig újat kapsz.</div></div>
        ${GRAM_TOPICS.map(g => `<h3 class="h6 mt-3 mb-2" style="font-weight:700">${esc(g.group)}</h3>
            <div class="lp-tiles">${g.items.map(i => {
                const s = st[i.id];
                return `<a class="lp-tile" href="#/gram/${i.id}"><b>${esc(i.name)}</b>
                    ${i.hu ? `<div class="small text-muted">${esc(i.hu)}</div>` : ''}
                    ${s ? `<div class="small mt-1"><i class="fa-solid fa-chart-simple me-1 text-success"></i>${s.n} feladat, ${Math.round(s.ok / s.n * 100)}%</div>` : ''}</a>`;
            }).join('')}</div>`).join('')}
    </div>`;
}
