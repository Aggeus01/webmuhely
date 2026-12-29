// Admin > Beallitasok: ejszakai tartalomgyartas AI-val.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { modifyGate } from '../modify.js';
import { AI_DEFAULTS, Est, Usd } from './aimodes.js';

// Ejszakai gyartas: mit keszitsen. [azonosito, nev, leiras, javasolt szam, egyseg, egy darab becsult tokenszama [be, ki], az ellenorzessel egyutt]
const AUTO_TYPES = [
    ['reading', 'Olvasmány', 'szöveg kérdésekkel', 3, 'nap', [2600, 4500]],
    ['listening', 'Hallás utáni értés', 'párbeszéd kérdésekkel', 2, 'nap', [2600, 4500]],
    ['grammar', 'Nyelvtan', 'feladatsor egy témából', 2, 'nap', [2200, 4500]],
    ['words', 'Új szavak', 'a szótárba és a szójátékokba', 1, 'nap', [3500, 3500]],
    ['letter', 'Levélírás', 'feladat mintalevéllel', 1, 'nap', [600, 2200]],
    ['exam_part', 'Vizsgafeladat', 'egy vizsgarész gyakorlásra', 2, 'nap', [2600, 4500]],
    ['exam', 'Teljes próbavizsga', 'minden vizsgarésszel', 3, 'every', [40000, 55000]],
    ['book', 'Könyv', 'fejezetenként, több éjjel alatt', 2, 'every', [47500, 48800]],
];
const AUTO_DEFAULT = { on: false, per_day: { reading: 3, letter: 1, exam_part: 2, listening: 2, grammar: 0, words: 0 }, exam_every: 0, book_every: 2, levels: ['A1', 'A2', 'B1', 'B2', 'C1'] };

export function autogenBox({ app, usage }) {
    const auto = { ...AUTO_DEFAULT, ...(app.autogen || {}), per_day: { ...AUTO_DEFAULT.per_day, ...(app.autogen?.per_day || {}) } };
    // az ejszakai gyartas utolso napja (barmelyik automatikus hivas), hogy latszodjon, ha be van kapcsolva, de nem fut
    const autoLast = usage.filter(r => Object.keys(r.modes || {}).some(k => k.startsWith('auto_') && k !== 'auto_error')).map(r => r.day).sort().pop() || '';
    const autoIdle = auto.on && autoLast < new Date(Date.now() - 864e5).toISOString().slice(0, 10);

    return `<div class="lp-box" id="lp_g_auto"><h3 class="h6 fw-bold"><i class="fa-solid fa-moon text-danger me-1"></i>Automatikus tartalomgyártás (éjszakánként)</h3>
        <p class="small text-muted mb-2">Ha be van kapcsolva, az AI minden éjjel új anyagot ír, oda, ahol a tanulóknak a legkevesebb megoldatlan feladat maradt. A megoldásokat egy második AI-hívás ellenőrzi, és ami nem egyezik, azt kihagyja. Ami átmegy, rögtön megjelenik. A költsége a te AI-használatodhoz számít, és a havi plafon 85%-a felett leáll.</p>
        <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" id="lp_auto_on" ${auto.on ? 'checked' : ''}><label class="form-check-label fw-bold" for="lp_auto_on">Bekapcsolva</label></div>
        ${autoIdle ? '<div class="alert alert-warning small py-2 mb-2">Az elmúlt éjszaka nem készült új anyag. Ha most kapcsoltad be, holnap reggelre lesz. Ha már régebben, nézd meg, nem fogyott-e el a havi plafon, különben szólj az oldal fejlesztőjének.</div>' : auto.on ? `<div class="small text-success mb-2"><i class="fa-solid fa-circle-check me-1"></i>Működik, utoljára ekkor készült új anyag: ${autoLast.replaceAll('-', '. ')}.</div>` : ''}
        <div class="row g-2 mb-2">
            <div class="col-12"><div class="small fw-bold">Mit gyártson?</div><div class="lp-auto-rows">${AUTO_TYPES.map(([k, n, sub, def, unit]) => {
                const v = unit === 'nap' ? auto.per_day[k] : auto[k + '_every'], on = Number(v) > 0;
                return `<div data-autorow="${k}"><label class="small"><input type="checkbox" class="form-check-input me-2" data-autoon="${k}" ${on ? 'checked' : ''}><b>${n}</b> <span class="text-muted">${sub}</span></label>
                    <input type="number" min="1" max="${unit === 'nap' ? 50 : 60}" class="form-control form-control-sm" data-auto="${k}" aria-label="${n}: ${unit === 'nap' ? 'db naponta' : 'hány naponta'}" value="${esc(on ? v : auto.keep?.[k] || def)}">
                    <span class="small text-muted">${unit === 'nap' ? 'db / nap' : 'naponta 1'}</span><span class="small text-end cost" data-autocost="${k}"></span></div>`;
            }).join('')}</div></div>
            <div class="col-12"><label class="small text-muted d-block">Szintek</label>${['A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<label class="me-3 small"><input type="checkbox" class="form-check-input me-1" data-autolv="${l}" ${auto.levels.includes(l) ? 'checked' : ''}>${l}</label>`).join('')}</div>
        </div>
        <div class="small text-muted mb-2" id="lp_auto_est"></div>
    </div>`;
}

export function wireAutogen(main, { ai, again, done }) {
    const AutoOn = k => main.querySelector(`[data-autoon="${k}"]`).checked;
    const AutoNum = k => { const i = main.querySelector(`[data-auto="${k}"]`); return Math.max(1, Math.min(Number(i.max), Math.round(Number(i.value) || 1))); };
    const AutoRead = () => ({
        on: main.querySelector('#lp_auto_on').checked,
        // ami nincs bepipalva, az 0; a szamat megjegyezzuk (keep), hogy visszakapcsolaskor megmaradjon
        per_day: Object.fromEntries(AUTO_TYPES.filter(t => t[4] === 'nap').map(([k]) => [k, AutoOn(k) ? AutoNum(k) : 0])),
        exam_every: AutoOn('exam') ? AutoNum('exam') : 0,
        book_every: AutoOn('book') ? AutoNum('book') : 0,
        keep: Object.fromEntries(AUTO_TYPES.map(([k]) => [k, AutoNum(k)])),
        levels: [...main.querySelectorAll('[data-autolv]:checked')].map(i => i.dataset.autolv),
    });
    const AutoEst = () => {
        // 2027 januarjaban duplazodik a Gemini ara: mar elotte is azzal szamolunk
        const soon = new Date() < new Date('2027-01-01'), when = soon ? new Date('2027-01-02') : new Date();
        let sum = 0;
        for (const [k, , , , unit, tok] of AUTO_TYPES) {
            const on = AutoOn(k), m = Est(tok, when) * (unit === 'nap' ? 30 * AutoNum(k) : 30 / AutoNum(k));
            if (on) sum += m;
            main.querySelector(`[data-autorow="${k}"]`).classList.toggle('off', !on);
            main.querySelector(`[data-autocost="${k}"]`).textContent = on ? `${Usd(m)} / hó` : 'nem készül';
        }
        const cap = Number(ai.budget_usd) * 0.85;
        main.querySelector('#lp_auto_est').innerHTML = `Becsült költség: kb. <b>${Usd(sum)}</b> havonta, <b>${Usd(sum / 30)}</b> naponta${soon ? ' (a 2027. január 1-jétől érvényes árral; addig a fele)' : ''}. Magasabb szinteken és C1-es könyvnél több lehet.${cap > 0 && sum > cap ? ` <b class="text-danger">Ez több, mint amennyit a havi plafon enged (${Usd(cap)}), ezért hónap közben leállna.</b>` : ''}`;
    };
    main.querySelectorAll('[data-auto], [data-autoon]').forEach(i => i.addEventListener('input', AutoEst));
    AutoEst();
    modifyGate(main.querySelector('#lp_g_auto'), { resource: 'settings.autogen', label: 'Beállítások › Automatikus tartalomgyártás', onCancel: again, onSave: async () => {
        const a = AutoRead();
        if (!a.levels.length) throw new Error('Jelölj be legalább egy szintet.');
        if (a.on && !a.exam_every && !a.book_every && !Object.values(a.per_day).some(Boolean)) throw new Error('Pipálj be legalább egy feladattípust, vagy kapcsold ki a gyártást.');
        await store.appSettingsPatch({ autogen: a }, { ai: AI_DEFAULTS });
        done(a.on ? 'Elmentve. Az éjszakai gyártás be van kapcsolva.' : 'Elmentve.');
    } });
}
