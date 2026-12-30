// A tanár hangja a „Kérdezek” ablakban: a szöveg azonnal látszik, a felolvasás utána indul, és közben a rajzolt tanár szája is mozog.
// A hangot a hyper-processor adja (teacher_voice mód): a már felolvasott válasz kész fájl, csak az újhoz kell AI.
import * as store from './store.js';
import { esc } from './ui.js';

const MUTE = 'lp_answer_voice';        // 'off': magától nem szólal meg, csak ha a diák megnyomja a „Meghallgatom” gombot
const SILENCE = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAgD4AAIA+AAABAAgAZGF0YQIAAACAgA==';
const quiet = () => localStorage.getItem(MUTE) === 'off';

// teacher: a magyarázat lejátszója (createSpeaker), vagy üres, ha nincs rajzolt tanár; button: a fejléc hang gombja
export function answerVoice(teacher, button) {
    const audio = new Audio(), rows = new Map();        // válasz -> { row, url }
    let now = '', unlocked = false, closed = false, frame = 0;

    const Head = () => {
        const off = quiet();
        button.innerHTML = `<i class="fa-solid fa-${off ? 'volume-xmark' : 'volume-high'}" aria-hidden="true"></i>`;
        button.setAttribute('aria-label', 'A tanár hangja');
        button.setAttribute('aria-pressed', !off);
        button.title = off ? 'Mondja is el a választ' : 'Csak írja le a választ';
    };
    const Row = (id, state, note = '') => {
        const look = { ready: ['volume-high', 'Meghallgatom'], load: ['spinner fa-spin', 'Mindjárt mondom…'], play: ['stop', 'Állj'] }[state];
        rows.get(id).row.innerHTML = `<button type="button" class="btn btn-outline-secondary" data-voice="${esc(id)}"><i class="fa-solid fa-${look[0]} me-2" aria-hidden="true"></i>${look[1]}</button>${note ? `<small role="status">${esc(note)}</small>` : ''}`;
    };
    const Mouth = () => {
        if (audio.paused || !now) return;
        const t = performance.now();
        teacher?.mouth(0.12 + 0.1 * Math.sin(t / 70) * Math.sin(t / 310));
        frame = requestAnimationFrame(Mouth);
    };
    const Stop = () => {
        const was = now;
        now = '';
        cancelAnimationFrame(frame);
        audio.pause();
        if (was) { teacher?.mouth(null); Row(was, 'ready'); }
    };
    const Play = async (id) => {
        Stop();
        now = id;
        const r = rows.get(id);
        Row(id, 'load');
        try {
            if (!r.url) {
                const v = await store.aiCall('teacher_voice', { id }, { log: false });
                r.url = v.url || `data:audio/wav;base64,${v.audio}`;
            }
            if (now !== id || closed) return;
            audio.src = r.url;
            audio.playbackRate = Number(localStorage.getItem('lp_talk_rate')) || 1;
            await audio.play();
            if (now !== id) return;
            Row(id, 'play');
            Mouth();
        } catch (e) {
            if (now !== id || closed) return;
            Stop();
            // a böngésző nem engedte magától megszólalni: a gomb ott van, hiba nélkül
            Row(id, 'ready', e.name === 'NotAllowedError' ? '' : e.code ? e.message : 'A hangot most nem sikerült lejátszani.');
        }
    };
    audio.addEventListener('ended', () => { if (audio.src !== SILENCE) Stop(); });
    audio.addEventListener('timeupdate', () => document.dispatchEvent(new CustomEvent('lp:alive')));
    Head();
    return {
        // új válasz: item a buborék, ennek az aljára kerül a gomb
        answer(id, item) {
            const row = document.createElement('div');
            row.className = 'at-voice';
            (item.querySelector('.at-rate') || item.lastElementChild).before(row);
            rows.set(id, { row, url: rows.get(id)?.url });
            Row(id, 'ready');
            if (!quiet()) Play(id);
        },
        press(id) { if (now === id) Stop(); else Play(id); },
        toggle() { localStorage.setItem(MUTE, quiet() ? 'on' : 'off'); if (quiet()) Stop(); Head(); },
        // iPhone-on csak koppintás közben megszólaltatott lejátszó szólhat később is
        unlock() { if (unlocked) return; unlocked = true; audio.src = SILENCE; audio.play().catch(() => {}); },
        close() { closed = true; Stop(); },
    };
}
