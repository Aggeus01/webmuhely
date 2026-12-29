// Heti bajnoksag: a jatekok pontgyujtese es a kezdolapi sor. Az oldal: js/views/cup.js, szerver: supabase/bajnoksag.sql.
// Uj jatek bekotese: a jatek ket esemenyt kuld, mast nem kell tudnia a bajnoksagrol:
//   indulaskor  new CustomEvent('lp:game', { detail: { game: '<azonosito>', phase: 'start' } })
//   (abbahagyva: phase: 'stop')
//   a vegen     new CustomEvent('lp:game', { detail: { game: '<azonosito>', phase: 'end', pct: 0-100 } })
// es a bajnoksag.sql cup_game_rule fuggvenyebe kell egy sor (pont, legrovidebb ido).
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { fairStart, fairEnd } from './fairplay.js';

// a Haztomb es a Szofutar a Szokirako szabalyaval pontozodik (max. 15 pont, legalabb 20 mp), igy a szerveren nem kell uj sor
const RULE_OF = { blocks: 'wordbuild', runner: 'wordbuild' };
const LOCK_MIN = { escape: 60, blocks: 45, runner: 45 };    // ennyi perc mulva magatol lejar a segitok zarja

export const gameEvent = (game, phase, pct) => document.dispatchEvent(new CustomEvent('lp:game', { detail: { game, phase, pct } }));

export function initCup() {
    let round = null; // { game, id: Promise<azonosito | null> }
    document.addEventListener('lp:game', async (e) => {
        const { game, phase, pct } = e.detail || {};
        if (store.isDemo() || !store.currentUser()) return;
        if (phase === 'start') {
            const r = round = { game, id: store.cupCall('cup_round_start', { p_game: RULE_OF[game] || game }).catch(() => null) };
            // csak annak zarjuk le a segitoket, aki tenyleg bajnoki pontert jatszik
            if (await r.id && round === r) fairStart((LOCK_MIN[game] || 15) * 60000, { dictionary: game === 'escape' });
        } else if (phase === 'stop') { // a jatekos ugyanazon az oldalon maradva abbahagyta
            round = null; fairEnd();
        } else if (phase === 'end' && round && round.game === game) {
            const r = round; round = null;
            fairEnd();
            const id = await r.id;
            if (!id) return;
            try {
                const res = await store.cupCall('cup_round_finish', { p_id: id, p_pct: Math.round(pct || 0) });
                if (res.pts > 0) toast(`🏆 +${res.pts} bajnoki pont! (ma játékból: ${res.today}/${res.cap})`, 4000);
                else if (res.today >= res.cap) toast('🏆 A mai játékpontjaid már megvannak, holnap újra gyűjthetsz.', 4000);
            } catch (ex) { toast('A bajnoki pontot most nem sikerült elmenteni.', 4000); }
        }
    });
    // aki kozben elnavigal, annak a kore elveszik, de a segitok visszajonnek
    window.addEventListener('hashchange', () => { round = null; fairEnd(); });
}

// egy szint ranglistaja (alapbol a sajat). Gepi iramdiktalo csak ott van, ahol 8-nal kevesebben jatszanak
export function levelBoard(st, level = st.level) {
    if (!st.by_level) return { board: st.board, bots: st.bots || [] };
    return { board: st.board.filter(x => x.level === level), bots: (st.counts[level] || 0) < 8 ? st.bots : [] };
}
// a sajat es a kovetkezo hely tavolsaga; a gepi iramdiktalok is lehetnek "kovetkezok"
export function chase(st) {
    const mates = levelBoard(st);
    const me = mates.board.find(x => x.me);
    const pts = me ? me.pts : 0;
    const next = [...mates.board, ...mates.bots].filter(x => !x.me && x.pts >= pts).sort((a, b) => a.pts - b.pts)[0];
    return { me, pts, next, gap: next ? next.pts - pts + 1 : 0 };
}
export function timeLeft(iso) {
    const m = Math.max(0, Math.floor((new Date(iso) - Date.now()) / 60000));
    const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
    return d ? `${d} nap ${h} óra` : h ? `${h} óra ${m % 60} perc` : `${m} perc`;
}

// egy sor a kezdolapon; ha a bajnoksag nincs bekapcsolva, nem latszik semmi
// invite: hivjuk-e azt is, aki meg nem jatszik (az elso napokban nem, ne terelje el a figyelmet)
export async function cupHome(el, invite = true) {
    if (!el || store.isDemo()) return;
    let st;
    try { st = await store.cupCall('cup_state'); } catch (e) { return; }
    if (!el.isConnected || (!st.joined && !invite)) return;
    const left = st.daily.total - st.daily.answered;
    const c = chase(st);
    const text = !st.joined ? '<b>Heti bajnokság:</b> napi 10 kérdés a saját szinteden, ranglistával. Beszállsz?'
        : `${c.me ? `<b>Heti bajnokság: ${c.me.place}. hely</b> · ${c.pts} bajnoki pont` : '<b>Heti bajnokság</b>'}${c.next ? ` · még ${c.gap} pont, és megelőzöd: ${esc(c.next.nick)}` : c.me ? ' · te vezetsz! 👑' : ''}${left ? '' : ' · a mai kihívás kész ✓'}`;
    el.innerHTML = `<div class="lp-banner lp-cup-home"><span class="ico">🏆</span><div class="flex-grow-1">${text}</div>
        <a href="${st.joined && left ? '#/cup/play' : '#/cup'}" class="btn btn-sm btn-ink">${!st.joined ? 'Megnézem' : left ? 'Mai kihívás' : 'Ranglista'}</a></div>`;
}
