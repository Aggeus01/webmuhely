// Hallasfeladat: diktalas mondatonkent a meghallgatott szovegbol.
import { esc, norm } from '../ui.js';
import { say, stopVoice } from '../voice.js';

export const speakerName = n => n.replace(/_/g, ' ');

// lines = [[beszelo, mondat], …], voice() = a pillanatnyi hangbeallitas
export function sentenceDictation(box, lines, voice) {
    let i = 0, good = 0;
    const Draw = () => {
        if (i >= lines.length) { box.innerHTML = `<div class="lp-box"><h3>Diktálás kész: ${good}/${lines.length} hibátlan mondat</h3></div>`; return; }
        const [who, t] = lines[i];
        box.innerHTML = `<div class="lp-box"><h3>Diktálás ${i + 1}/${lines.length}</h3>
            <p class="small text-muted">Hallgasd meg a mondatot, és írd le pontosan. A kis- és nagybetű, írásjel nem számít.</p>
            <div class="d-flex gap-2 mb-2"><button class="btn btn-ink" id="lp_d_play"><i class="fa-solid fa-volume-high me-1"></i>${esc(speakerName(who))} mondata</button>
                <button class="btn btn-light" id="lp_d_slow" title="Lassan"><i class="fa-solid fa-person-walking"></i> Lassan</button></div>
            <input class="form-control mb-2" id="lp_d_in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ide írd…">
            <button class="btn btn-lp" id="lp_d_ok">Ellenőrzés</button> <button class="btn btn-link text-muted" id="lp_d_skip">Kihagy</button>
            <div id="lp_d_res" class="mt-2"></div></div>`;
        const P = r => { const { cast, accent, rate } = voice(); stopVoice(); say(t, { ...cast[who], rate: r || rate, accent }); };
        document.getElementById('lp_d_play').addEventListener('click', () => P());
        document.getElementById('lp_d_slow').addEventListener('click', () => P(0.65));
        P();
        const inp = document.getElementById('lp_d_in'); inp.focus();
        let done = false;
        const Ok = () => {
            if (done) { i++; Draw(); return; }
            const clean = s => norm(s).replace(/[.,!?;:"]/g, '').replace(/\s+/g, ' ');
            const right = clean(inp.value) === clean(t);
            if (right) good++;
            done = true;
            document.getElementById('lp_d_res').innerHTML = right ? '<div class="text-success fw-bold">Hibátlan! ✓</div>' : `<div class="lp-fix"><span class="wrong">${esc(inp.value || '–')}</span><br><span class="right lp-en">${esc(t)}</span></div>`;
            document.getElementById('lp_d_ok').textContent = 'Következő';
        };
        document.getElementById('lp_d_ok').addEventListener('click', Ok);
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') Ok(); });
        document.getElementById('lp_d_skip').addEventListener('click', () => { i++; Draw(); });
    };
    Draw();
    box.scrollIntoView({ behavior: 'smooth' });
}
