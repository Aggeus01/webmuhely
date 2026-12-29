// A heti jelentés címzettjének válasza (level.html): elfogadja a heti levelet, vagy letiltja a címét.
// A választ a gomb küldi el, nem a link megnyitása, mert a levelezők a linkeket maguktól is megnyitják.
import { CONFIG } from './config.js';

const ANSWERS = {
    yes: { text: 'Egy londiniumos tanuló azt szeretné, hogy hetente egyszer megkapd, hogyan halad az angollal. Bármikor leiratkozhatsz.', button: 'Elfogadom, jöhet a heti levél', done: 'Köszönjük! A következő összefoglaló vasárnap este érkezik.' },
    no: { text: 'Ha letiltod, erre a címre többé nem küldünk heti jelentést, és felkérést sem.', button: 'Ne írjatok többet', done: 'Rendben, erre a címre nem írunk többet.' },
};
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const answer = params.get('a');
const texts = Object.hasOwn(ANSWERS, answer) ? ANSWERS[answer] : null;

async function SendAnswer() {
    $('send').disabled = true;
    $('result').textContent = 'Küldöm…';
    try {
        const r = await fetch(`${CONFIG.SUPABASE_URL}/functions/v1/${CONFIG.REPORT_FUNCTION}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', apikey: CONFIG.SUPABASE_ANON_KEY },
            body: JSON.stringify({ answer, id: params.get('id'), sig: params.get('sig') }),
        });
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.error || 'Most nem sikerült. Próbáld újra később.');
        $('send').hidden = true;
        $('result').textContent = texts.done;
    } catch (e) {
        $('result').textContent = e instanceof TypeError ? 'Nincs kapcsolat. Próbáld újra.' : e.message;
        $('send').disabled = false;
    }
}

if (texts) {
    $('text').textContent = texts.text;
    $('send').textContent = texts.button;
    $('send').hidden = false;
    $('send').addEventListener('click', SendAnswer);
} else $('text').textContent = 'Hibás vagy hiányos link. Nyisd meg újra a levélből.';
