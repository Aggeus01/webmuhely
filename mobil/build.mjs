// Az app webes részének összerakása: node mobil/build.mjs [--demo] [--ki <mappa>]
// A felület a mobil/www mappából jön, a tananyag és az adatréteg a weboldal js/ mappájából.
// A weboldal fájljait nem módosítja: ami az appban másképp kell, azt a másolaton cseréli (CSERE),
// és hibával megáll, ha a cserélendő sor közben megváltozott az oldalon.
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ITT = path.dirname(fileURLToPath(import.meta.url)), OLDAL = path.dirname(ITT);
const demo = process.argv.includes('--demo');
const kiArg = process.argv.indexOf('--ki');
const KI = kiArg > 0 ? path.resolve(process.argv[kiArg + 1]) : path.join(ITT, demo ? 'kesz-demo' : 'android/app/src/main/assets/www');
const GEN = path.join(ITT, 'gen');
const WEB = 'https://aggeus01.github.io/webmuhely/';
const o = (...p) => path.join(OLDAL, ...p), i = (...p) => path.join(ITT, ...p);

// ---------- könyvek: listafájl, könyvenként egy szövegfájl, kész borítóképek ----------
async function konyvek() {
    const { BOOKS, BOOK_VOCAB } = await import(pathToFileURL(o('js/data/books/index.js')));
    const { ART } = await import(pathToFileURL(o('js/data/books/art.js')));
    const { cover } = await import(pathToFileURL(o('js/bookart.js')));
    fs.rmSync(GEN, { recursive: true, force: true });
    fs.mkdirSync(path.join(GEN, 'konyv'), { recursive: true });
    fs.mkdirSync(path.join(KI, 'boritok'), { recursive: true });
    const lista = BOOKS.map(b => {
        const { src, vocab, pages, ...adat } = b;
        fs.writeFileSync(path.join(GEN, 'konyv', b.id + '.js'), 'export default ' + JSON.stringify({ ...adat, pages }));
        let svg = cover(b, ART[b.id] || b.art || {});
        if (!/xmlns=/.test(svg.slice(0, 300))) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
        fs.writeFileSync(path.join(KI, 'boritok', b.id + '.svg'), svg);
        return { ...adat, chapters: adat.chapters.length, pages: { length: pages.length } };
    });
    fs.writeFileSync(path.join(GEN, 'lista.js'), `export const BOOKS = ${JSON.stringify(lista)};\nexport const BOOK_VOCAB = ${JSON.stringify(BOOK_VOCAB)};\n`);
    fs.writeFileSync(path.join(GEN, 'tolto.js'), `export const TOLTO = {\n${BOOKS.map(b => `${JSON.stringify(b.id)}: () => import('./konyv/${b.id}.js'),`).join('\n')}\n};\n`);
    return BOOKS.length;
}

// ---------- cserék a weboldal moduljainak másolatán: [fájl, [[mit, mire], ...]] ----------
const TELJES = { 'js/help.js': 'help.js', 'js/reminder.js': 'reminder.js', 'js/data/books/load.js': 'load.js' };
const CSERE = {
    'js/store.js': [[null, "export { syncNow, reloadProfile, clearLocal } from './store/core.js';"]],
    'js/store/core.js': [
        ["import('../../lib/supabase.js')", "import('@supabase/supabase-js')"],
        ['function RedirectUrl() { return location.origin + location.pathname; }', `function RedirectUrl() { return '${WEB}'; }`],
        ['async function LoadProfile() {\n    const { data: u } = await sb.auth.getUser();', 'async function LoadProfile0() {\n    const { data: u, error: ue } = await sb.auth.getUser();\n    if (ue && sor.halozati(ue)) throw ue;'],
        ['    const { data } = await sb.auth.getSession();', '    if (!navigator.onLine && sor.profil() && localStorage.getItem(SessionKey())) { me = sor.profil(); return me; }\n    const { data } = await sb.auth.getSession();'],
        ['    if (data.session) await LoadProfile();\n    if (me) DailyOpen();', '    if (data.session || localStorage.getItem(SessionKey())) await LoadProfile();\n    if (me) DailyOpen();'],
        ['async function Select(', 'async function Select0('],
        ['async function Insert(', 'async function Insert0('],
        ['async function Update(', 'async function Update0('],
        [null, fs.readFileSync(i('www/csere/store-core.js'), 'utf8')],
    ],
    'js/store/learning.js': [
        ['async function ProgressWrite(', 'async function ProgressWrite0('],
        [null, fs.readFileSync(i('www/csere/store-learning.js'), 'utf8')],
    ],
    'js/store/settings.js': [
        ['export async function loadSettings(', 'async function loadSettings0('],
        [null, fs.readFileSync(i('www/csere/store-settings.js'), 'utf8')],
    ],
    'js/store/log.js': [["'Megnyitotta az oldalt'", "'Megnyitotta az appot'"]],
    // az app mindig saját telefonon fut: az admin „app” kiléptetési ideje érvényes rá
    'js/idle.js': [["const inApp = () => matchMedia('(display-mode: standalone)').matches;", 'const inApp = () => true;']],
    'js/views/books.js': [
        ["import { loadBooks, booksError } from", "import { loadBooks, loadBook, booksError } from"],
        ['b = BOOKS.find(x => x.id === id);', 'b = await loadBook(id);'],
    ],
    'js/views/duel.js': [["location.origin + location.pathname + '#/duel/'", `'${WEB}#/duel/'`], ['${esc(location.origin + location.pathname)}#/duel/', `${WEB}#/duel/`]],
    'js/views/misc.js': [
        ['href="adatvedelem.html"', `href="${WEB}adatvedelem.html"`],
        [/\s*<p class="small text-muted mt-3 mb-0"><i class="fa-solid fa-mobile-screen[^\n]*<\/p>/, ''],
    ],
    // elfordított telefonon is a nagy tábla látszik (elrendezése: bor.css)
    'js/views/gramsum.js': [["matchMedia('(min-width: 900px)')", "matchMedia('(min-width: 900px), (orientation: landscape) and (max-height: 500px)')"],
        ['Koppints arra, amelyikben nem vagy biztos.</p>', 'Koppints arra, amelyikben nem vagy biztos.<span class="fordit"><i class="fa-solid fa-mobile-screen me-2" aria-hidden="true"></i>Fordítsd el a telefont, és nagy táblán látod.</span></p>']],
    'js/talk.js': [['/${k}.mp3`', '/${k}.ogg`']],
    'js/teacher.js': [["    l.href = 'lib/caveat.css';", "    l.href = 'data:text/css,';"]],
    'js/views/method.js': [['audio.src = METHOD_TIME.file;', 'audio.src = window.lpModszerHang || METHOD_TIME.file;'],
        ["['#/', 'Tovább a kezdőlapra'] : ['#/login', 'Kezdjük! Belépés, regisztráció']", "['#/', 'Tovább a tanuláshoz'] : ['#/login?uj', 'Kezdjük! Regisztrálok']"]],
};
if (demo) CSERE['js/config.js'] = [[/SUPABASE_URL: '[^']*'/, "SUPABASE_URL: ''"], [/SUPABASE_ANON_KEY: '[^']*'/, "SUPABASE_ANON_KEY: ''"]];
// a böngészőről szóló mondatok az appban az appról szóljanak
const SZOVEG = [
    [/Egy ideje nem használtad az oldalt/g, 'Egy ideje nem használtad az appot'],
    [/Engedélyezd a mikrofont a böngészőben\./g, 'Engedélyezd a mikrofont a telefon beállításaiban: Alkalmazások, Londinium, Engedélyek.'],
    [/Ez a böngésző nem tud felolvasni\./g, 'Ezen a telefonon nincs bekapcsolt felolvasó.'],
    [/Ez a böngésző nem támogatja a beszédfelismerést \(Chrome vagy Android ajánlott\)\./g, 'Ezen a telefonon nincs beszédfelismerés.'],
    [/Ez a böngésző nem ismeri fel a beszédet \(Chrome vagy Android ajánlott\)\./g, 'Ezen a telefonon nincs beszédfelismerés.'],
];
const STILUS = ['app', 'exam', 'teacher', 'home', 'reels', 'library', 'grammar', 'structure', 'letterkit', 'askteacher', 'words', 'plus', 'escape', 'travel', 'quick', 'examfit', 'blocks', 'method', 'forum', 'admin'];
const hibak = [], hasznalt = new Set();
const cserelo = {
    name: 'csere',
    setup(b) {
        b.onResolve({ filter: /^#sor$/ }, () => ({ path: i('www/sor.js') }));
        b.onResolve({ filter: /^#gen\// }, a => ({ path: path.join(GEN, a.path.slice(5)) }));
        b.onResolve({ filter: /^\.\.?\// }, a => {
            const f = path.resolve(a.resolveDir, a.path), rel = path.relative(OLDAL, f).split(path.sep).join('/');
            if (TELJES[rel]) { hasznalt.add(rel); return { path: i('www/csere', TELJES[rel]) }; }
        });
        b.onLoad({ filter: /[\\/]js[\\/].*\.js$/ }, a => {
            const rel = path.relative(OLDAL, a.path).split(path.sep).join('/');
            if (!rel.startsWith('js/')) return;
            let s = fs.readFileSync(a.path, 'utf8');
            for (const [mit, mire] of CSERE[rel] || []) {
                if (mit === null) { s += '\n' + mire; continue; }
                const uj = s.replace(mit, () => mire);
                if (uj === s) hibak.push(`${rel}: nincs meg ez a rész: ${String(mit).slice(0, 90)}`);
                s = uj;
            }
            if (CSERE[rel]) hasznalt.add(rel);
            for (const [mit, mire] of SZOVEG) s = s.replace(mit, mire);
            return { contents: s, loader: 'js', resolveDir: path.dirname(a.path) };
        });
    },
};

// ---------- a tanár hangja: az mp3 helyett feleakkora Opus fájl kerül az appba (ffmpeg kell hozzá) ----------
// a kész fájlok a gen-hang mappában maradnak, így legközelebb csak az új mondatokat kell átalakítani
async function hangok() {
    const fut = promisify(execFile), innen = o('audio/lecke'), tar = i('gen-hang');
    const sor = fs.readdirSync(innen, { recursive: true }).map(String).filter(f => f.endsWith('.mp3'));
    const egy = async f => {
        const be = path.join(innen, f), ki = path.join(tar, f.replace(/mp3$/, 'ogg'));
        if (!fs.existsSync(ki) || fs.statSync(ki).mtimeMs < fs.statSync(be).mtimeMs) {
            fs.mkdirSync(path.dirname(ki), { recursive: true });
            await fut('ffmpeg', ['-v', 'error', '-y', '-i', be, '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', '24k', '-application', 'voip', '-f', 'ogg', ki + '.tmp']);
            fs.renameSync(ki + '.tmp', ki);
        }
        const cel = path.join(KI, 'audio/lecke', path.relative(tar, ki));
        fs.mkdirSync(path.dirname(cel), { recursive: true });
        fs.copyFileSync(ki, cel);
    };
    await Promise.all(Array.from({ length: os.cpus().length }, async () => { while (sor.length) await egy(sor.pop()); }));
}

// ---------- az oldal minden útvonala legyen meg az appban is ----------
function utvonalak() {
    const re = f => new Set([...fs.readFileSync(f, 'utf8').matchAll(/re: (\/\^.*?\$\/), /g)].map(m => m[1]));
    const app = re(i('www/utak.js'));
    return [...re(o('js/app.js'))].filter(r => !app.has(r));
}

const masol = (honnan, hova) => fs.cpSync(honnan, path.join(KI, hova), { recursive: true });

fs.rmSync(KI, { recursive: true, force: true });
fs.mkdirSync(KI, { recursive: true });
const db = await konyvek();
const NM = [i('node_modules'), ...(process.env.MOBIL_MODULES ? [process.env.MOBIL_MODULES] : [])];
const nm = p => NM.map(d => path.join(d, p)).find(f => fs.existsSync(f)) || (() => { throw new Error('Hiányzik: ' + p + ' (npm install a mobil mappában)'); })();
await build({
    entryPoints: { app: i('www/app.js') }, outdir: KI, bundle: true, splitting: true, format: 'esm', target: ['chrome89'],
    minify: true, charset: 'utf8', chunkNames: 'r/[name]-[hash]', nodePaths: NM, plugins: [cserelo], logLevel: 'warning', legalComments: 'none',
});
await build({ entryPoints: [i('www/hid.js')], outdir: KI, minify: true, charset: 'utf8', target: ['chrome89'], logLevel: 'warning' });
await build({
    stdin: { contents: STILUS.map(n => `@import "${o('css', n + '.css')}";`).concat(['bor', 'app'].map(n => `@import "${i('www', n + '.css')}";`)).join('\n'), resolveDir: ITT, loader: 'css' },
    outfile: path.join(KI, 'app.css'), bundle: true, minify: true, charset: 'utf8', target: ['chrome89'], external: ['font/*'], logLevel: 'warning',
});
// a közös részek (szókártya, AI segítő) gombjai a weboldal keretéből: újat az app keretébe is fel kell venni
for (const [, x] of fs.readFileSync(o('index.html'), 'utf8').matchAll(/id="((?:lp_word|ai_)\w*)"/g)) if (!fs.readFileSync(i('www/index.html'), 'utf8').includes(`id="${x}"`)) hibak.push(`#${x}: a weboldal keretében van, az appéban nincs (mobil/www/index.html)`);
for (const f of ['js/store.js', 'js/store/core.js', 'js/store/learning.js', 'js/store/settings.js', 'js/store/log.js', ...Object.keys(TELJES), 'js/views/books.js', 'js/teacher.js', 'js/views/method.js']) if (!hasznalt.has(f)) hibak.push(`${f}: nem került az appba, pedig csere tartozik hozzá`);
// a weboldal minden stíluslapja legyen meg az appban is (a londinium.css helyett az app saját ruhája van)
for (const [, x] of fs.readFileSync(o('index.html'), 'utf8').matchAll(/href="css\/(\w+)\.css/g)) if (x !== 'londinium' && !STILUS.includes(x)) hibak.push(`css/${x}.css: a weboldalon van, az appban nincs (mobil/build.mjs, STILUS)`);
// az app saját osztálynevei nem egyezhetnek a weboldaléival: a két stíluslap egy képernyőn él (lp-: szándékos felülírás)
const osztalyok = (f) => new Set([...fs.readFileSync(f, 'utf8').replace(/url\([^)]*\)|\/\*[^]*?\*\//g, '').matchAll(/\.([a-zA-Z_][\w-]*)/g)].map(m => m[1]));
const appOsztaly = osztalyok(i('www/app.css'));
for (const n of STILUS) for (const x of osztalyok(o('css', n + '.css'))) if (!x.startsWith('lp-') && appOsztaly.has(x)) hibak.push(`.${x}: a css/${n}.css és a mobil/www/app.css is használja, nevezd át az appban`);
for (const r of utvonalak()) hibak.push(`Az oldalon van, az appban nincs: ${r} (mobil/www/utak.js)`);
if (hibak.length) { console.error('HIBA:\n' + hibak.join('\n')); process.exit(1); }

masol(i('www/index.html'), 'index.html');
fs.mkdirSync(path.join(KI, 'img'), { recursive: true });
masol(o('img/london.webp'), 'img/london.webp');     // a módszer színpadának háttere
masol(i('www/logo.webp'), 'logo.webp');
masol(i('www/foto'), 'foto');
masol(i('www/font'), 'font');
masol(nm('bootstrap/dist/css/bootstrap.min.css'), 'bootstrap.css');
masol(nm('bootstrap/dist/js/bootstrap.bundle.min.js'), 'bootstrap.js');
fs.writeFileSync(path.join(KI, 'fa.css'), fs.readFileSync(nm('@fortawesome/fontawesome-free/css/all.min.css'), 'utf8').replace(/url\(\.\.\/webfonts\/([\w-]+)\.woff2\) format\("woff2"\),url\([^)]*\) format\("truetype"\)/g, 'url(font/$1.woff2)'));
for (const f of ['fa-solid-900', 'fa-regular-400', 'fa-brands-400']) masol(nm(`@fortawesome/fontawesome-free/webfonts/${f}.woff2`), `font/${f}.woff2`);
for (const f of ['latin', 'latin-ext']) masol(nm(`@fontsource/caveat/files/caveat-${f}-600-normal.woff2`), `font/caveat-${f}.woff2`);
masol(o('szofutar'), 'szofutar');
masol(o('audio/modszer.mp3'), 'audio/modszer.mp3');
await hangok();
for (const f of ['logo.webp', 'logo-96.png', 'icon-64.png', 'icon-192.png']) masol(o('icons', f), 'icons/' + f);
// a futós játék külön keretben fut: a felolvasást a szülőtől kapja
const sz = path.join(KI, 'szofutar/index.html'), html = fs.readFileSync(sz, 'utf8');
if (!html.includes('<script src="three.min.js">')) throw new Error('szofutar/index.html megváltozott');
fs.writeFileSync(sz, html.replace('<script src="three.min.js">', '<script src="../hid.js"></script><script src="three.min.js">'));

const meret = d => fs.readdirSync(d, { withFileTypes: true }).reduce((a, e) => a + (e.isDirectory() ? meret(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0);
console.log(`Kész${demo ? ' (bemutató mód)' : ''}: ${KI}\n${db} könyv, ${(meret(KI) / 1048576).toFixed(1)} MB`);
