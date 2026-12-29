// Tartalomszerkeszto, konyv: borito es fejezetkepek valasztasa, feltoltese.
import { esc, toast } from '../ui.js';
import { cover, scene, imageSvg, GENRE_SCENE, GENRE_COLOR, SCENE_PRESETS } from '../bookart.js';

export const SceneOpts = (sel = '') => `<option value="">Műfaj szerint (automatikus)</option>${SCENE_PRESETS.map(([n, v]) => `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(n)}</option>`).join('')}<option value="__custom">Saját kulcsszavak…</option>`;
export const Chapters = src => [...new Set(String(src || '').split('\n').filter(l => l.startsWith('# ')).map(l => l.slice(2).trim()).filter(Boolean))];
const Hex = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : null;

// kep -> kicsinyitett JPEG data URL (a kozos bankba igy kerul)
function Shrink(file, w, h, q = 0.78) {
    return new Promise((res, rej) => {
        if (!file || !/^image\//.test(file.type)) return rej(new Error('Ez nem kép.'));
        if (file.size > 15e6) return rej(new Error('A kép túl nagy (max. 15 MB).'));
        const url = URL.createObjectURL(file), img = new Image();
        img.onload = () => {
            const c = document.createElement('canvas'); c.width = w; c.height = h;
            const g = c.getContext('2d'), k = Math.max(w / img.width, h / img.height);
            const sw = w / k, sh = h / k;
            g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
            g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, w, h);
            URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', q));
        };
        img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('A képet nem sikerült beolvasni.')); };
        img.src = url;
    });
}

export function BookArt(f, item) {
    const d = item?.data || {}, m = d.meta?.art || {};
    const A = f._art = { cover: m.cover || '', colors: m.colors || null, img: m.img || '', imgTitle: !!m.imgTitle, ch: { ...(d.art?.ch || {}) }, chImg: { ...(d.art?.chImg || {}) } };
    const prev = document.getElementById('lp_ed_cv'), chBox = document.getElementById('lp_ed_chs');
    const Book = () => ({ id: item?.id || 'new', title: f.title.value.trim() || 'Your Book Title', genre: f.genre.value, level: f.level.value });
    const isPreset = v => SCENE_PRESETS.some(p => p[1] === v);
    // kezdo allapot
    f.cv_scene.value = !A.cover ? '' : isPreset(A.cover) ? A.cover : '__custom';
    if (f.cv_scene.value === '__custom') { f.cv_custom.style.display = ''; f.cv_custom.value = A.cover; }
    f.cv_title.checked = A.imgTitle;
    const Colors = () => { const [bg, ac] = A.colors || GENRE_COLOR[f.genre.value] || ['#23303f', '#f4d27a']; f.cv_bg.value = bg; f.cv_ac.value = ac; };
    const Cover = () => {
        prev.innerHTML = cover(Book(), A);
        document.getElementById('lp_ed_cv_del').style.display = A.img ? '' : 'none';
        document.getElementById('lp_ed_cv_tw').style.display = A.img ? '' : 'none';
        f.querySelectorAll('[name=cv_bg],[name=cv_ac],#lp_ed_cv_reset,[name=cv_scene]').forEach(x => { x.disabled = !!A.img; });
    };
    const Chs = () => {
        const list = Chapters(f.src.value), g = f.genre.value;
        if (!list.length) { chBox.innerHTML = '<div class="small text-muted">Írj legalább egy <code># Fejezetcím</code> sort a szövegbe, és itt megjelennek a fejezetek.</div>'; return; }
        chBox.innerHTML = list.map((c, i) => { const v = A.ch[c] || ''; return `<div class="lp-ed-ch" data-ch="${esc(c)}">
            <div class="lp-ed-ch-img">${A.chImg[c] ? imageSvg(A.chImg[c], 800, 450, c) : scene(v || GENRE_SCENE[g] || 'day hills', { seed: Book().id + c, label: c })}</div>
            <div class="flex-grow-1"><div class="fw-bold small mb-1">${i + 1}. ${esc(c)}</div>
                <select class="form-select form-select-sm mb-1" data-chs ${A.chImg[c] ? 'disabled' : ''}>${SceneOpts(v).replace('<option value="__custom">Saját kulcsszavak…</option>', v && !isPreset(v) ? `<option value="${esc(v)}" selected>${esc(v)}</option>` : '')}</select>
                <label class="btn btn-sm btn-outline-secondary mb-0"><i class="fa-solid fa-upload me-1"></i>Saját kép<input type="file" accept="image/*" data-chf hidden></label>
                ${A.chImg[c] ? '<button type="button" class="btn btn-sm btn-light text-danger" data-chx><i class="fa-solid fa-xmark me-1"></i>Kép törlése</button>' : ''}</div></div>`; }).join('');
        chBox.querySelectorAll('.lp-ed-ch').forEach(row => {
            const c = row.dataset.ch;
            row.querySelector('[data-chs]').addEventListener('change', e => { if (e.target.value) A.ch[c] = e.target.value; else delete A.ch[c]; Chs(); });
            row.querySelector('[data-chf]').addEventListener('change', async e => { try { A.chImg[c] = await Shrink(e.target.files[0], 800, 450, 0.72); Chs(); } catch (ex) { toast(ex.message, 4000); } });
            row.querySelector('[data-chx]')?.addEventListener('click', () => { delete A.chImg[c]; Chs(); });
        });
    };
    let t = 0;
    f.title.addEventListener('input', () => { clearTimeout(t); t = setTimeout(Cover, 250); });
    f.level.addEventListener('change', Cover);
    f.genre.addEventListener('change', () => { if (!A.colors) Colors(); Cover(); Chs(); });
    f.cv_scene.addEventListener('change', () => {
        const v = f.cv_scene.value; f.cv_custom.style.display = v === '__custom' ? '' : 'none';
        A.cover = v === '__custom' ? f.cv_custom.value.trim().toLowerCase() : v; Cover();
    });
    f.cv_custom.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { A.cover = f.cv_custom.value.trim().toLowerCase(); Cover(); }, 300); });
    const SetCol = () => { const bg = Hex(f.cv_bg.value), ac = Hex(f.cv_ac.value); if (bg && ac) A.colors = [bg, ac]; Cover(); };
    f.cv_bg.addEventListener('input', SetCol); f.cv_ac.addEventListener('input', SetCol);
    document.getElementById('lp_ed_cv_reset').addEventListener('click', () => { A.colors = null; Colors(); Cover(); });
    document.getElementById('lp_ed_cv_file').addEventListener('change', async e => { try { A.img = await Shrink(e.target.files[0], 400, 600, 0.8); Cover(); } catch (ex) { toast(ex.message, 4000); } e.target.value = ''; });
    document.getElementById('lp_ed_cv_del').addEventListener('click', () => { A.img = ''; Cover(); });
    f.cv_title.addEventListener('change', () => { A.imgTitle = f.cv_title.checked; Cover(); });
    f.src.addEventListener('input', () => { clearTimeout(f._cht); f._cht = setTimeout(Chs, 600); });
    Colors(); Cover(); Chs();
}
