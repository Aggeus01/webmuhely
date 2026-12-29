// Kep, PDF vagy mas fajl csatolasa a keresekhez (Kapcsolat es Beerkezett keresek oldal), es a csatolmanyok megjelenitese.
// A fajlokat csak a kerdezo es a kezelok latjak (supabase/ugyfelszolgalat.sql); a kepek kisebbre meretezve mennek fel.
import * as store from './store.js';
import { esc, toast } from './ui.js';

const MAX_FILES = 5, MAX_MB = 10, MAX_PIXELS = 2000;
const TYPES = { pdf: 'application/pdf', txt: 'text/plain', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
const isImage = (type) => String(type).startsWith('image/');
const size = (b) => b >= 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;
const picked = new WeakMap();       // urlap -> [{ name, type, blob, preview, path }]

// az urlapba kerulo gombok; on: a szerver mar tud-e fajlt fogadni
export const attachField = (on) => !on ? '' : `<div class="lp-att-pick mt-2" data-attach>
    <label class="btn btn-sm btn-outline-secondary"><i class="fa-solid fa-paperclip me-1"></i>Kép vagy fájl csatolása<input type="file" multiple accept="image/*,.pdf,.txt,.doc,.docx" hidden></label>
    <label class="btn btn-sm btn-outline-secondary lp-att-cam"><i class="fa-solid fa-camera me-1"></i>Fotózok<input type="file" accept="image/*" capture="environment" hidden></label>
    <div class="lp-att" data-picked></div></div>`;

// ujrakodolva a foto helyadata is kikerul a kepbol
function shrink(file) {
    return new Promise((resolve, reject) => {
        const img = new Image(), url = URL.createObjectURL(file);
        const fail = () => { URL.revokeObjectURL(url); reject(new Error(`Ezt a képet nem tudom megnyitni: ${file.name}. Próbáld JPG vagy PNG formátumban.`)); };
        img.onload = () => {
            const k = Math.min(1, MAX_PIXELS / Math.max(img.width, img.height)), c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
            const g = c.getContext('2d');
            g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
            c.toBlob(b => { if (!b) return fail(); URL.revokeObjectURL(url); resolve(b); }, 'image/jpeg', 0.85);
        };
        img.onerror = fail;
        img.src = url;
    });
}

// rogton beolvassuk: az app a kovetkezo fotoval felulirja az elozo fajljat
async function read(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (isImage(file.type)) { const blob = await shrink(file); return { name: file.name.replace(/\.\w+$/, '') + '.jpg', type: 'image/jpeg', ext: 'jpg', blob, preview: URL.createObjectURL(blob) }; }
    if (!TYPES[ext]) throw new Error(`Ezt a fájlt nem lehet csatolni: ${file.name}. Képet, PDF-et, Word- vagy szövegfájlt küldhetsz.`);
    if (file.size > MAX_MB * 1048576) throw new Error(`Túl nagy fájl: ${file.name}. Legfeljebb ${MAX_MB} MB lehet.`);
    return { name: file.name, type: TYPES[ext], ext, blob: new Blob([await file.arrayBuffer()], { type: TYPES[ext] }) };
}

function drawPicked(form) {
    const box = form.querySelector('[data-picked]');
    if (box) box.innerHTML = (picked.get(form) || []).map((f, i) => `<span class="lp-att-i">${f.preview ? `<img src="${f.preview}" alt="">` : '<i class="fa-solid fa-file-lines"></i>'}<span class="lp-att-n">${esc(f.name)}<small>${size(f.blob.size)}</small></span><button type="button" class="btn-close" data-drop="${i}" aria-label="${esc(f.name)} elvétele"></button></span>`).join('');
}

async function add(form, files) {
    const list = picked.get(form) || [];
    picked.set(form, list);
    for (const file of files) {
        if (list.length >= MAX_FILES) { toast(`Egyszerre legfeljebb ${MAX_FILES} fájlt csatolhatsz.`, 4000); break; }
        try { list.push(await read(file)); } catch (e) { toast(e.message, 5000); }
    }
    drawPicked(form);
}

// a root alatti osszes urlap gombjait figyeli; kepet beilleszteni (Ctrl+V) is lehet
export function attachListen(root) {
    root.addEventListener('change', (e) => {
        if (!e.target.matches('[data-attach] input[type=file]')) return;
        const files = [...e.target.files];
        add(e.target.closest('form'), files).finally(() => { e.target.value = ''; });
    });
    root.addEventListener('click', (e) => {
        const b = e.target.closest('[data-drop]');
        if (!b) return;
        const form = b.closest('form'), [f] = picked.get(form).splice(Number(b.dataset.drop), 1);
        if (f?.preview) URL.revokeObjectURL(f.preview);
        drawPicked(form);
    });
    root.addEventListener('paste', (e) => {
        const form = e.target.closest('form'), files = [...(e.clipboardData?.files || [])];
        if (!files.length || !form?.querySelector('[data-attach]')) return;
        e.preventDefault();
        add(form, files);
    });
}

// feltolti, amit kivalasztott; ha a kuldes kozben elakad, ujraprobalaskor a mar fent levot nem kuldi ujra
export async function attachUpload(form) {
    const list = picked.get(form) || [];
    for (const f of list) f.path ||= await store.supportUpload(f.blob, f.ext, f.type);
    return list.map(f => ({ path: f.path, name: f.name.slice(-120) }));
}
export function attachClear(form) {
    (picked.get(form) || []).forEach(f => f.preview && URL.revokeObjectURL(f.preview));
    picked.delete(form);
    drawPicked(form);
}

// ---------- a mar elkuldott csatolmanyok ----------
export const attachList = (files) => files?.length ? `<div class="lp-att">${files.map(f => `<a class="lp-att-i" target="_blank" rel="noopener" data-file="${esc(f.path)}" data-type="${esc(f.type)}"><i class="fa-solid ${isImage(f.type) ? 'fa-image' : 'fa-file-lines'}"></i><span class="lp-att-n">${esc(f.name)}<small>${size(f.size || 0)}</small></span></a>`).join('')}</div>` : '';

// a fajlok csak ideiglenes, egy oraig elo cimmel nyithatok meg
export async function attachShow(root) {
    const links = [...root.querySelectorAll('[data-file]:not([href])')];
    if (!links.length) return;
    const urls = await store.supportFileUrls(links.map(a => a.dataset.file)).catch(() => ({}));
    for (const a of links) {
        const url = urls[a.dataset.file];
        if (!url) { a.title = 'Most nem tölthető be.'; continue; }
        a.href = url;
        if (isImage(a.dataset.type)) a.querySelector('i').outerHTML = `<img src="${esc(url)}" alt="${esc(a.textContent)}" loading="lazy">`;
    }
}
