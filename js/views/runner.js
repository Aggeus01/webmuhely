// Szofutar (#/runner): futos szojatek. Maga a jatek kulon lap (szofutar/index.html) egy teljes kepernyos keretben,
// hogy a sajat stilusa es a 3D programja csak itt toltodjon be. A jatek a window.lpRunner objektumon at eri el az oldalt.
// Ranglista: supabase/szofutar.sql (szintenkent es temponkent a legjobb pont). A szavak a szotar ismetlesebe is beszamitanak.
import * as store from '../store.js';
import { toast } from '../ui.js';
import { setAiContext, setAiVisible } from '../ai.js';
import { featureOn } from '../features.js';
import { logActivity } from '../activity.js';
import { gameEvent } from '../cup.js';
import { VOCAB_LEVELS, loadTopic } from '../data/vocab/index.js';
import { SrsMark } from './vocab.js';

const FULL_ROUND = 12;      // ennyi jo valasz kell a teljes bajnoki ponthoz

// jatek kozben nincs AI segito; kilepve visszajon, ha a felhasznalonak be van kapcsolva
function AiHelp(on) {
    const { app, mine } = store.settingsNow();
    setAiVisible(on && featureOn('ai', store.currentUser(), app, mine));
}

// a megvalaszolt szavak az ismetlesbe, a teljes szotari tetellel
async function MarkWords(log) {
    for (const { topic, en, ok } of log) {
        try {
            const w = (await loadTopic(topic)).find(x => x.en.replace(/^to /, '') === en);
            if (w) SrsMark(w, ok);
        } catch (e) { /* a tema most nem toltheto be */ }
    }
}

export function viewRunner(main) {
    setAiContext('Szófutár játék');
    AiHelp(false);
    const user = store.currentUser() || {};
    let server = null;      // Promise: a futas azonositoja a szerveren
    const host = window.lpRunner = {
        uid: user.id || '-',
        level: VOCAB_LEVELS.includes(user.level) ? user.level : 'A1',
        start(level, pace) {
            gameEvent('runner', 'start');
            server = store.isDemo() ? null : store.cupCall('runs_start', { p_level: level, p_pace: pace }).catch(() => null);
        },
        async end({ score, good, total, log }) {
            const run = server;
            server = null;
            gameEvent('runner', 'end', total ? Math.round(100 * good / total * Math.min(1, good / FULL_ROUND)) : 0);
            if (good >= 3) logActivity('vocab', Math.min(10, good));
            MarkWords(log);
            const id = await run;
            if (!id || !score) return;
            const ok = await store.cupCall('runs_finish', { p_id: id, p_score: score, p_good: good, p_total: total }).catch(() => false);
            if (!ok) toast('Ezt az eredményt most nem sikerült a ranglistára küldeni.', 4000);
        },
        top: (level, pace, week) => store.cupCall('runs_top', { p_level: level, p_pace: pace, p_week: week }),
        join: (nick) => store.cupCall('cup_join', { p_nick: nick, p_avatar: '🏃' }),
        // amig a ranglista SQL-je nem futott le, az admin ezt latja
        why(e) {
            if (store.isDemo()) return 'Bemutató módban nincs ranglista.';
            const missing = /runs_top|schema cache|does not exist/i.test(e.message || '');
            return missing && user.role === 'admin' ? 'Futtasd le a szofutar.sql fájlt a Supabase SQL Editorban, és itt megjelenik a ranglista.' : 'A ranglista most nem érhető el.';
        },
        quit() { location.hash = '#/'; },
    };
    main.innerHTML = '<div class="lp-run" data-noai data-noword><iframe src="szofutar/index.html" title="Szófutár játék" allow="autoplay; fullscreen"></iframe></div>';
    const frame = main.querySelector('iframe');
    frame.addEventListener('load', () => {
        const w = frame.contentWindow;
        if (!w) return;
        w.focus();
        // a keretben tortent erintes es gepeles is hasznalat, kulonben jatek kozben kileptetne (js/idle.js)
        for (const t of ['pointerdown', 'keydown']) w.addEventListener(t, () => window.dispatchEvent(new CustomEvent('lp:touch')), { passive: true });
    });
    const Locked = () => host.pause?.();
    document.addEventListener('lp:locked', Locked);
    window.addEventListener('hashchange', () => { document.removeEventListener('lp:locked', Locked); if (window.lpRunner === host) delete window.lpRunner; AiHelp(true); }, { once: true });
}
