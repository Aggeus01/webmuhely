// Az angol mondat mint egyenlet: ki + ido + (have) + (be) + ige + tobbi. Egy helyen cserelunk, a tobbi marad.
// Egy allapot: { voice: be|act|pass|caus, t: ido vagy segedige, a: simple|cont|perf|pc, w: szemely, v: ige (vagy nevszo), op: 0 allitas, 1 tagadas, 2 kerdes }
// A sorrend vezerfonala: hol van a cselekves hozzam (a mostani pillanathoz) kepest.
const WHO = ['I', 'you', 'she', 'we', 'they'];
const WHO_HU = ['én', 'te', 'ő (nő)', 'mi', 'ők'];
const Cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// angol alakok: alapalak, -s, mult, -ing, 3. alak
const HAVE = { base: 'have', s: 'has', past: 'had', ing: 'having', pp: 'had' };
const BE = { base: 'be', ing: 'being', pp: 'been' };
const VERBS = [
    { en: { base: 'cook', s: 'cooks', past: 'cooked', ing: 'cooking', pp: 'cooked' }, obj: 'dinner', o: 'a vacsorát', pf: 'meg',
        act: { inf: 'főzni', infp: 'főznöm főznöd főznie főznünk főzniük', p: 'főzöm főzöd főzi főzzük főzik', m: 'főztem főzted főzte főztük főzték', c: 'főzném főznéd főzné főznénk főznék' },
        caus: { inf: 'főzetni', p: 'főzetem főzeted főzeti főzetjük főzetik', m: 'főzettem főzetted főzette főzettük főzették', c: 'főzetném főzetnéd főzetné főzetnénk főzetnék' } },
    { en: { base: 'write', s: 'writes', past: 'wrote', ing: 'writing', pp: 'written' }, obj: 'the report', o: 'a jelentést', pf: 'meg',
        act: { inf: 'írni', infp: 'írnom írnod írnia írnunk írniuk', p: 'írom írod írja írjuk írják', m: 'írtam írtad írta írtuk írták', c: 'írnám írnád írná írnánk írnák' },
        caus: { inf: 'íratni', p: 'íratom íratod íratja íratjuk íratják', m: 'írattam írattad íratta írattuk íratták', c: 'íratnám íratnád íratná íratnánk íratnák' } },
    { en: { base: 'clean', s: 'cleans', past: 'cleaned', ing: 'cleaning', pp: 'cleaned' }, obj: 'the kitchen', o: 'a konyhát', pf: 'ki',
        act: { inf: 'takarítani', infp: 'takarítanom takarítanod takarítania takarítanunk takarítaniuk', p: 'takarítom takarítod takarítja takarítjuk takarítják', m: 'takarítottam takarítottad takarította takarítottuk takarították', c: 'takarítanám takarítanád takarítaná takarítanánk takarítanák' },
        caus: { inf: 'takaríttatni', p: 'takaríttatom takaríttatod takaríttatja takaríttatjuk takaríttatják', m: 'takaríttattam takaríttattad takaríttatta takaríttattuk takaríttatták', c: 'takaríttatnám takaríttatnád takaríttatná takaríttatnánk takaríttatnák' } },
];
// ami a BE utan all: egyes, tobbes szam angolul es magyarul
const NOUNS = [['a teacher', 'teachers', 'tanár', 'tanárok'], ['tired', 'tired', 'fáradt', 'fáradtak'], ['at home', 'at home', 'itthon', 'itthon']];
const VAGYOK = { pres: 'vagyok vagy van vagyunk vannak', past: 'voltam voltál volt voltunk voltak', will: 'leszek leszel lesz leszünk lesznek', would: 'lennék lennél lenne lennénk lennének' };
const FOGOM = 'fogom fogod fogja fogjuk fogják'.split(' '), TUDOM = 'tudom tudod tudja tudjuk tudják'.split(' ');

export const T_ALL = ['past', 'pres', 'will', 'would'];
const MODAL = ['will', 'would', 'can', 'should', 'must', 'might'];

// letezik-e (es ertelmes-e) ez az osszeallitas
export function valid(s) {
    const timeOk = T_ALL.includes(s.t);
    if (s.voice === 'be') return timeOk && s.a === 'simple';
    if (s.voice !== 'act' && (s.a === 'pc' || (s.a === 'cont' && !['past', 'pres'].includes(s.t)) || !timeOk)) return s.voice === 'pass' && s.a === 'simple' && ['can', 'must'].includes(s.t) && s.op < 2;
    if (timeOk) return true;
    if (s.a === 'cont' || s.a === 'pc') return false;
    if (s.t === 'can') return s.a === 'simple';
    if (s.t === 'might') return s.op < 2;
    if (s.t === 'must') return s.op === 0 || (s.op === 1 && s.a === 'simple');
    return true;
}

// ---------- angol: a mondat darabjai, oszloponkent ----------
export const COLS = ['Q', 'W', 'F', 'N', 'H', 'B', 'P', 'V', 'R', 'X'];
const FORM_HU = { base: 'alapalak', s: 'alapalak + s', past: 'múlt idejű alak', ing: '-ing alak', pp: '3. alak', pres: 'alapalak' };
function Finite(lex, t, s3, w) {
    if (lex === BE) return t === 'past' ? (s3 || w === 0 ? 'was' : 'were') : s3 ? 'is' : w === 0 ? 'am' : 'are';
    return t === 'past' ? lex.past : s3 ? lex.s : lex.base;
}
export function tokens(s) {
    const verb = VERBS[s.v], pass = s.voice === 'pass', s3 = pass || s.w === 2, w = pass ? 2 : s.w;
    const main = s.voice === 'be' ? BE : s.voice === 'caus' ? HAVE : verb.en;
    const chain = [];
    if (MODAL.includes(s.t)) chain.push({ col: 'F', word: s.t, next: 'base', cap: s.t === 'will' ? 'jövő' : 'segédige' });
    if (s.a === 'perf' || s.a === 'pc') chain.push({ col: 'H', lex: HAVE, next: 'pp', cap: 'megvan' });
    if (s.a === 'cont' || s.a === 'pc') chain.push({ col: 'B', lex: BE, next: 'ing', cap: 'zajlik' });
    if (pass) chain.push({ col: 'P', lex: BE, next: 'pp', cap: 'vele történik' });
    chain.push({ col: 'V', lex: main, main: true, cap: s.voice === 'be' ? 'egyenlő' : '' });
    if (chain[0].main && main !== BE && s.op) chain.unshift({ col: 'F', word: s.t === 'past' ? 'did' : s3 ? 'does' : 'do', next: 'base', cap: 'segítő' });
    const list = chain.map((c, i) => {
        const form = i ? chain[i - 1].next : null;
        const x = c.word || (form ? c.lex[form] : Finite(c.lex, s.t, s3, w));
        const f = form || (s.t === 'past' ? 'past' : s3 ? 's' : 'base');
        // az elso darab (ha nem maga a fo ige) mindig az F oszlopba kerul: igy egymas ala esik am / was / will
        const col = i === 0 && !(c.main && main !== BE) ? 'F' : c.col;
        return { col, x, cap: c.main && main !== BE ? FORM_HU[f] : c.cap, form: f };
    });
    const obj = pass ? '' : s.voice === 'be' ? NOUNS[s.v][s.w > 2 ? 1 : 0] : verb.obj;
    const who = { col: 'W', x: pass ? verb.obj : WHO[s.w], cap: pass ? 'amivel történik' : 'ki' };
    let out;
    if (s.op === 2) out = [{ ...list[0], col: 'Q' }, who, ...list.slice(1)];
    else out = [who, list[0], ...(s.op === 1 && list[0].col === 'F' ? [{ col: 'N', x: 'not', cap: 'tagadás' }] : []), ...list.slice(1)];
    if (obj) out.push({ col: 'R', x: obj, cap: s.voice === 'be' ? 'mi, milyen, hol' : 'mit' });
    if (s.voice === 'caus') out.push({ col: 'X', x: verb.en.pp, cap: '3. alak' });
    out[0] = { ...out[0], x: Cap(out[0].x) };
    return out;
}
export const english = (s) => tokens(s).map(t => t.x).join(' ').replace(' can not ', ' cannot ') + (s.op === 2 ? '?' : '.');
// a hetkoznapi, osszevont tagadas
const SHORT = { 'is not': 'isn’t', 'are not': 'aren’t', 'was not': 'wasn’t', 'were not': 'weren’t', 'do not': 'don’t', 'does not': 'doesn’t', 'did not': 'didn’t', 'have not': 'haven’t', 'has not': 'hasn’t', 'had not': 'hadn’t', 'will not': 'won’t', 'would not': 'wouldn’t', 'cannot': 'can’t', 'should not': 'shouldn’t', 'must not': 'mustn’t' };
export function shortForm(s) {
    if (s.op !== 1) return '';
    const e = english(s);
    if (e.startsWith('I am not')) return e.replace('I am not', 'I’m not');
    const k = Object.keys(SHORT).find(x => e.includes(' ' + x + ' '));
    return k ? e.replace(k, SHORT[k]) : '';
}

// ---------- magyar ----------
export function hungarian(s) {
    const q = s.op === 2 ? '?' : '.', neg = s.op === 1;
    if (s.voice === 'be') {
        const n = NOUNS[s.v], pl = s.w > 2, word = n[pl ? 3 : 2], pr = ['', '', 'ő ', '', 'ők '][s.w];
        // magyarul jelen idoben, 3. szemelyben elbujik a "van" (kiveve: hol van)
        const hide = s.t === 'pres' && (s.w === 2 || s.w === 4) && s.v !== 2;
        const v = VAGYOK[s.t].split(' ')[s.w], nincs = s.v === 2 && s.t === 'pres' && (s.w === 2 || s.w === 4);
        if (neg) return Cap(nincs ? `${pr}${s.w === 2 ? 'nincs' : 'nincsenek'} ${word}` : `${pr}nem ${hide ? '' : v + ' '}${word}`) + q;
        return Cap(`${pr}${word}${hide ? '' : ' ' + v}`) + q;
    }
    const V = VERBS[s.v], g = s.voice === 'caus' ? V.caus : V.act, w = s.voice === 'pass' ? 4 : s.w;
    const f = (k) => g[k].split(' ')[w], { pf, o } = V, inf = g.inf;
    const pr = s.voice === 'pass' ? '' : ['', '', 'ő ', '', 'ők '][w], nek = s.voice === 'pass' ? '' : ['', '', 'neki ', '', 'nekik '][w];
    const fog = FOGOM[w], ask = s.op === 2;
    const T = {
        'pres simple': [`${pr}${f('p')} ${o}`, `${pr}nem ${f('p')} ${o}`],
        'past simple': [`${pr}${pf}${f('m')} ${o}`, `${pr}nem ${f('m')} ${pf} ${o}`],
        'will simple': [`${pr}${pf} ${fog} ${inf} ${o}`, `${pr}nem ${fog} ${pf}${inf} ${o}`],
        'would simple': [`${pr}${pf}${f('c')} ${o}`, `${pr}nem ${f('c')} ${pf} ${o}`],
        'pres cont': [`${pr}éppen ${f('p')} ${o}`, `${pr}most nem ${f('p')} ${o}`],
        'past cont': [`${pr}éppen ${f('m')} ${o}`, `${pr}akkor nem ${f('m')} ${o}`],
        'will cont': [`akkor ${pr}éppen ${inf} ${fog} ${o}`, `akkor ${pr}nem ${fog} ${inf} ${o}`],
        'would cont': [`most ${pr}éppen ${f('c')} ${o}`, `most ${pr}nem ${f('c')} ${o}`],
        'pres perf': [ask ? `${pr}${pf}${f('m')} már ${o}` : `${pr}már ${pf}${f('m')} ${o}`, `${pr}még nem ${f('m')} ${pf} ${o}`],
        'past perf': [`addigra ${pr}már ${pf}${f('m')} ${o}`, `addig ${pr}még nem ${f('m')} ${pf} ${o}`],
        'will perf': [`addigra ${pr}${pf}${f('p')} ${o}`, `addigra ${pr}nem ${fog} ${pf}${inf} ${o}`],
        'would perf': [`${pr}${pf}${f('m')} volna ${o}`, `${pr}nem ${f('m')} volna ${pf} ${o}`],
        'pres pc': [`${pr}egy ideje ${f('p')} ${o}`, `${pr}egy ideje nem ${f('p')} ${o}`],
        'past pc': [`akkor ${pr}már egy ideje ${f('m')} ${o}`, `akkor ${pr}már egy ideje nem ${f('m')} ${o}`],
        'will pc': [`akkor ${pr}már egy ideje ${inf} ${fog} ${o}`, `akkor ${pr}még nem ${fog} ${inf} ${o}`],
        'would pc': [`${pr}már egy ideje ${f('m')} volna ${o}`, `${pr}akkor nem ${f('m')} volna ${o}`],
        'can simple': s.voice === 'pass' ? [`${pf} lehet ${inf} ${o}`, `nem lehet ${pf}${inf} ${o}`] : [`${pr}${pf} ${TUDOM[w]} ${inf} ${o}`, `${pr}nem ${TUDOM[w]} ${pf}${inf} ${o}`],
        'might simple': [`lehet, hogy ${pr}${pf}${f('p')} ${o}`, `lehet, hogy ${pr}nem ${f('p')} ${pf} ${o}`],
        'might perf': [`lehet, hogy ${pr}${pf}${f('m')} ${o}`, `lehet, hogy ${pr}nem ${f('m')} ${pf} ${o}`],
        'must perf': [`${pr}biztosan ${pf}${f('m')} ${o}`, ''],
    };
    if (g.infp || s.voice === 'pass') {
        const ip = s.voice === 'pass' ? inf : f('infp');
        T['must simple'] = [`${nek}${pf} kell ${ip} ${o}`, `${nek}nem szabad ${pf}${ip} ${o}`];
        T['should simple'] = [`${nek}${pf} kellene ${ip} ${o}`, `${nek}nem kellene ${pf}${ip} ${o}`];
        T['should perf'] = [`${nek}${pf} kellett volna ${ip} ${o}`, `${nek}nem kellett volna ${pf}${ip} ${o}`];
    }
    return Cap(T[`${s.t} ${s.a}`][neg ? 1 : 0]) + q;
}

// ---------- hol van hozzam kepest? ----------
export function meaning(s) {
    if (s.op && T_ALL.includes(s.t) && s.t !== 'would') return s.op === 1 ? 'Ugyanaz a hely, csak tagadod.' : 'Ugyanaz a hely, csak rákérdezel.';
    if (s.t === 'would') return { simple: 'Nincs az idővonalon: csak elképzelem.', cont: 'Elképzelem, hogy most éppen zajlik.', perf: 'Elképzelem, de már lemaradtunk róla: nem így történt.', pc: 'Elképzelem, hogy hosszabb ideje zajlott volna.' }[s.a];
    if (s.t === 'can') return s.op === 1 ? 'Nincs rá mód.' : 'Van rá mód: képes rá, lehet.';
    if (s.t === 'must') return s.a === 'perf' ? 'Következtetés: minden arra utal, hogy így történt.' : s.op === 1 ? 'Tilos.' : 'Muszáj.';
    if (s.t === 'should') return s.a === 'perf' ? 'Jobb lett volna, de nem így történt.' : 'Tanács: így lenne jó.';
    if (s.t === 'might') return s.a === 'perf' ? 'Talán így történt, nem tudom biztosan.' : 'Talán. Nem tudom biztosan.';
    if (s.voice === 'be') return { past: 'Mögöttem van: régen volt igaz.', pres: 'Itt van nálam: most igaz.', will: 'Előttem van: majd ezután lesz igaz.' }[s.t];
    return {
        'past simple': 'Mögöttem van, lezárva.', 'pres simple': 'Körülöttem van: szokás, újra és újra megtörténik.', 'will simple': 'Előttem van: még nem történt meg.',
        'past cont': 'Mögöttem van, de a közepét nézem: akkor éppen zajlott.', 'pres cont': 'Pont nálam van: most zajlik, még nincs vége.', 'will cont': 'Előttem van, és a közepét nézem: akkor éppen zajlani fog.',
        'past perf': 'Egy mögöttem lévő pillanatnál is korábbi: akkorra már kész volt.', 'pres perf': 'Mögöttem történt, de az eredménye itt van nálam.', 'will perf': 'Előttem van egy pillanat, és addigra kész lesz.',
        'past pc': 'Korábban indult, és egy mögöttem lévő pillanatig tartott.', 'pres pc': 'Mögöttem indult, és egészen idáig tart.', 'will pc': 'Egy előttem lévő pillanatig fog tartani.',
    }[`${s.t} ${s.a}`];
}
const T_HU = { past: 'múlt', pres: 'jelen', will: 'jövő' };
const A_HU = { simple: ['egyszerű', 'Simple'], cont: ['folyamatos', 'Continuous'], perf: ['befejezett', 'Perfect'], pc: ['befejezett folyamatos', 'Perfect Continuous'] };
// az igeido neve: ['folyamatos múlt', 'Past Continuous']; segedigeknel es a BE-nel ures
export function tenseName(s) {
    if (s.voice === 'be' || !T_HU[s.t]) return null;
    return [`${A_HU[s.a][0]} ${T_HU[s.t]}`, `${{ past: 'Past', pres: 'Present', will: 'Future' }[s.t]} ${A_HU[s.a][1]}`];
}

// ---------- mit lehet cserelni ----------
export const AXES = {
    t: { name: 'Idő', label: (o) => ({ past: 'mögöttem', pres: 'nálam', will: 'előttem', would: 'elképzelem', can: 'képes rá', should: 'tanács', must: 'muszáj', might: 'talán' }[o]) },
    a: { name: 'Összerakás', label: (o) => ({ simple: 'sima ige', cont: 'be + -ing', perf: 'have + 3. alak', pc: 'have been + -ing' }[o]) },
    w: { name: 'Ki', label: (o) => WHO_HU[o] },
    op: { name: 'Tagadás, kérdés', label: (o) => ['állítás', 'tagadás', 'kérdés'][o] },
    v: { name: 'Szó', label: (o, s) => (s.voice === 'be' ? ['mi', 'milyen', 'hol'][o] : ['főz', 'ír', 'takarít'][o]) },
    voice: { name: 'Ki csinálja', label: (o) => ({ act: 'én magam', pass: 'mindegy, ki', caus: 'mással' }[o]) },
};
export const rowsOf = (axis, opts, s) => opts[axis].map(o => ({ o, s: { ...s, [axis]: o } })).filter(r => valid(r.s));

const W = [0, 1, 2, 3, 4], OP = [0, 1, 2], N3 = [0, 1, 2], T3 = ['past', 'pres', 'will'], A4 = ['simple', 'cont', 'perf', 'pc'];
const Act = (x) => ({ voice: 'act', t: 'pres', a: 'simple', w: 0, v: 0, op: 0, ...x });
const Be = (x) => Act({ voice: 'be', ...x });

// A lepesek. text: rovid magyarazat; rule: a szabaly egyenletkent; board: a cserelheto tabla; more: a reszletes leckek (data/course.js)
export const EQ = [
    { id: 'eq1', title: 'Hol van hozzám képest?', ex: 'I am a teacher.', goal: 6,
        text: ['Képzeld el, hogy egy úton állsz. Ami mögötted van, az a múlt. Ahol állsz, az a jelen. Ami előtted van, az a jövő.', 'A BE olyan, mint az egyenlőségjel: I = a teacher. Ha máshol van az időben, csak a BE-t cseréled. Az összes többi a helyén marad.'],
        rule: ['mögöttem: was', 'nálam: am', 'előttem: will be'], board: { start: Be({}), opts: { t: T3, v: N3 }, axis: 't' }, more: ['be'] },
    { id: 'eq2', title: 'Ki? A BE hozzá igazodik', ex: 'She is a teacher.', goal: 6,
        text: ['Most az egyenlet elejét cseréljük: ki. A BE ehhez igazodik, ezért jelenben három alakja van, múltban kettő.', 'A will be senkinél nem változik. A magyarral ellentétben az angol ő-nél sem hagyja el a BE-t: Ő tanár = She is a teacher.'],
        rule: ['I am · she is · you, we, they are', 'I, she was · you, we, they were', 'mindenki: will be'], board: { start: Be({ w: 2 }), opts: { w: W, t: T3, v: N3 }, axis: 'w' }, more: ['be', 'this'] },
    { id: 'eq3', title: 'Tagadás és kérdés', ex: 'Are you a teacher?', goal: 6,
        text: ['Két művelet van. A tagadás hozzáadás: a BE után beteszel egy not szót.', 'A kérdés helycsere: az első két tag helyet cserél. You are → Are you.'],
        rule: ['tagadás: She is + not', 'kérdés: She is → Is she', 'jövőben a will cserél helyet: Will she be'], board: { start: Be({ w: 1 }), opts: { op: OP, t: T3, w: W, v: N3 }, axis: 'op' }, more: ['be'] },
    { id: 'eq4', title: 'be + ige + -ing: benne vagyok', ex: 'I am cooking dinner.', goal: 8,
        text: ['Az I am már megvan. Tegyél utána egy igét, és ragassz rá -ing-et: I am cooking dinner. Kész a folyamatos jelen: most csinálom, még nincs vége.', 'Most cseréld ki az am-et was-ra. Más nem változik, és máris múltban van az egész mondat.'],
        rule: ['be + ige + ing', 'was cooking · am cooking · will be cooking', 'hibás: I am cook. Az -ing nem maradhat le.'], board: { start: Act({ a: 'cont' }), opts: { t: T3, w: W, op: OP, v: N3 }, axis: 't' }, more: ['pc', 'pastc'] },
    { id: 'eq5', title: 'Két csere: have + 3. alak', ex: 'I have cooked dinner.', goal: 8,
        text: ['Az előző mondatban két dolgot cserélsz: am → have, cooking → cooked. Kész a befejezett jelen: már megfőztem a vacsorát.', 'A főzés mögöttem van, de az eredménye itt van nálam. Az időt most a have mutatja, tehát megint csak egy szót cserélsz: had, have, will have.'],
        rule: ['have + 3. alak', 'had cooked · have cooked · will have cooked', 'ő: has cooked'], board: { start: Act({ a: 'perf' }), opts: { a: ['cont', 'perf'], t: T3, w: W, op: OP, v: N3 }, axis: 'a' }, more: ['pp', 'pastp'] },
    { id: 'eq6', title: 'A kettő összeadva: have been + -ing', ex: 'I have been cooking dinner.', goal: 8,
        text: ['Összeadod, amit már tudsz: have + be + ige-ing. Mögöttem kezdődött, és egészen idáig tart.', 'Minden tag megszabja, milyen alak jön utána. A have után 3. alak kell, ezért a be-ből been lesz. A been után pedig -ing jön.'],
        rule: ['have → been → cooking', 'had been · have been · will have been'], board: { start: Act({ a: 'pc' }), opts: { a: ['cont', 'perf', 'pc'], t: T3, w: W, v: N3 }, axis: 'a' }, more: ['ppc', 'future2'] },
    { id: 'eq7', title: 'Sima ige, be nélkül', ex: 'I cook dinner.', goal: 8,
        text: ['Ez egy külön képlet: itt nincs sem be, sem have, az ige egyedül áll. Az I cook dinner azt jelenti, hogy szoktam főzni, az I cooked dinner pedig lezárt múlt.', 'Az időt maga az ige mutatja: cooked, cook, will cook. Ne keverd a kettőt: vagy I cook, vagy I am cooking.'],
        rule: ['mögöttem: cooked', 'nálam: cook, ő: cooks', 'előttem: will + alapalak'], board: { start: Act({}), opts: { t: T3, a: ['simple', 'cont'], w: W, v: N3 }, axis: 't' }, more: ['ps', 'past', 'future'] },
    { id: 'eq8', title: 'A rejtett segítő: do', ex: 'Do you cook dinner?', goal: 8,
        text: ['A sima igében elbújik egy segítő: cook = do + cook, cooks = does + cook, cooked = did + cook.', 'Állításnál nem látszik. Tagadásnál és kérdésnél előjön, magával viszi az -s-t és a múltat, az ige pedig visszaáll alapalakra.'],
        rule: ['She cooks → Does she cook?', 'She cooked → Did she cook?', 'a will maga is segítő, mellé nem kell do'], board: { start: Act({ w: 2 }), opts: { op: OP, t: T3, w: W, v: N3 }, axis: 'op' }, more: ['ps', 'past'] },
    { id: 'eq9', title: 'A will helyén: would, can, must…', ex: 'I would cook dinner.', goal: 8,
        text: ['A will helye cserélhető. Ide jön a would, a can, a should, a must és a might, és utánuk mindig alapalak áll.', 'Ezek nem az úton vannak, hanem a fejedben: elképzeled, tudod, tanácsolod, sejted. Ha hozzáadod a have-et, a múltról beszélsz: I would have cooked, megfőztem volna.'],
        rule: ['would / can / should / must / might + alapalak', '+ have + 3. alak = ugyanez a múltra'], board: { start: Act({ t: 'would' }), opts: { t: ['will', 'would', 'can', 'should', 'must', 'might'], a: ['simple', 'perf'], op: OP, w: W, v: N3 }, axis: 't' }, more: ['can', 'must', 'modals', 'cond1', 'cond2'] },
    { id: 'eq10', title: 'A teljes egyenlet', ex: 'She will have been cooking dinner.', goal: 12,
        text: ['Ez volt a végcél. Bármelyik helyen cserélhetsz, és mindig ugyanaz a rend marad.', 'Olyan, mint az egyszeregy: három idő szorozva négy összerakással, az tizenkét igeidő. Nem kell külön megtanulnod őket, mert mindet ki tudod számolni.'],
        rule: ['ki + will / would + have + be + ige + többi', 'will → alapalak · have → 3. alak · be → -ing'], board: { start: Act({ t: 'will', a: 'pc', w: 2 }), opts: { t: T_ALL, a: A4, op: OP, w: W, v: N3 }, axis: 'a' }, more: ['order', 'all'] },
];
export const EXTRA = [
    { id: 'eqk', title: 'Kivételek', ex: 'go · went · gone', goal: 8, text: ['Az egyenlet majdnem mindig működik. Itt van egymás alatt az a néhány hely, ahol figyelni kell.'], more: ['gerund', 'someany', 'cond1'] },
    { id: 'eqp', title: 'Szenvedő: a tárgy előre kerül', ex: 'Dinner is cooked.', goal: 8,
        text: ['Akkor kell, ha nem az a fontos, ki csinálta. A tárgy az egyenlet elejére kerül, és hozzáadsz egy be + 3. alak párost.', 'Az időt a BE hordozza, tehát minden cserét ismersz már: is, was, will be, has been. Magyarul többnyire így mondjuk: megfőzik, megfőzték.'],
        rule: ['be + 3. alak = vele történik', 'is written · was written · will be written · has been written'], board: { start: Act({ voice: 'pass', v: 1 }), opts: { t: [...T_ALL, 'can', 'must'], a: ['simple', 'cont', 'perf'], op: OP, v: N3 }, axis: 't' }, more: ['passive'] },
    { id: 'eqm', title: 'Műveltetés: mással csináltatom', ex: 'I have the kitchen cleaned.', goal: 8,
        text: ['Magyarul egy toldalék: takarítom, takaríttatom. Angolul egy egyenlet: have + a dolog + 3. alak.', 'A have itt rendes ige, ezért az időt ő mutatja, tagadásnál és kérdésnél pedig kell mellé a do.'],
        rule: ['have + the kitchen + cleaned', 'I cleaned the kitchen = én magam', 'I had the kitchen cleaned = valaki más, az én kérésemre'], board: { start: Act({ voice: 'caus', t: 'past', v: 2 }), opts: { t: T_ALL, voice: ['act', 'pass', 'caus'], a: ['simple', 'cont', 'perf'], op: OP, w: W, v: N3 }, axis: 't' }, more: ['caus'] },
];
export const eqById = (id) => [...EQ, ...EXTRA].find(e => e.id === id);

// kivetelek: rossz -> jo, magyarul, miert
export const EXCEPTIONS = [
    { h: 'Rendhagyó igék', p: 'A múlt idejű és a 3. alak nem -ed. Ezeket külön kell megtanulni.', link: ['#/verbs', 'Mind a rendhagyó ige, gyakorlóval'], table: [['go', 'went', 'gone', 'megy'], ['write', 'wrote', 'written', 'ír'], ['see', 'saw', 'seen', 'lát'], ['buy', 'bought', 'bought', 'vesz'], ['take', 'took', 'taken', 'visz']],
        rows: [['I goed home.', 'I went home.', 'Hazamentem.'], ['I have wrote the report.', 'I have written the report.', 'Már megírtam a jelentést.']] },
    { h: 'Állapotok: nem kapnak -ing végződést', p: 'know, like, love, want, need, understand. Ezeket nem lehet „éppen csinálni”.', rows: [['I am knowing the answer.', 'I know the answer.', 'Tudom a választ.'], ['She is wanting a coffee.', 'She wants a coffee.', 'Kér egy kávét.']] },
    { h: 'can, must, will: se -s, se to', p: 'Senkinél sem változnak, és utánuk alapalak jön.', rows: [['She cans drive.', 'She can drive.', 'Tud vezetni.'], ['I must to go.', 'I must go.', 'Mennem kell.']] },
    { h: 'have to: kivétel a kivétel alól', p: 'Ez is „kell”, de rendes ige: van -s alakja, kell hozzá a to és a do. A múltja had to.', rows: [['She have to work.', 'She has to work.', 'Dolgoznia kell.'], ['I musted work.', 'I had to work.', 'Dolgoznom kellett.']] },
    { h: 'Ha a who vagy a what az alany', p: 'Ilyenkor nem kell do, mert a kérdőszó az egyenlet elején, a „ki” helyén áll.', rows: [['Who did cook dinner?', 'Who cooked dinner?', 'Ki főzte a vacsorát?'], ['What did happen?', 'What happened?', 'Mi történt?']] },
    { h: 'if és when után nincs will', p: 'Hiába van előttem, az if és a when utáni részben jelen idő áll. A will a másik felébe kerül.', rows: [['If it will rain, I will stay at home.', 'If it rains, I will stay at home.', 'Ha esik, otthon maradok.'], ['I will call you when I will arrive.', 'I will call you when I arrive.', 'Felhívlak, amikor megérkezem.']] },
    { h: 'Ha megmondod, mikor történt', p: 'A yesterday, a last week és az in 2020 lezárt múlt. Ilyenkor sima múlt kell, nem have.', rows: [['I have seen him yesterday.', 'I saw him yesterday.', 'Tegnap láttam őt.'], ['I have moved here in 2020.', 'I moved here in 2020.', '2020-ban költöztem ide.']] },
];

// ---------- attekinto kep: tizenket mondat egymas alatt, csak ket hely cserelodik ----------
// a sorrend a tanitas menete: elobb a be + -ing, aztan a have, vegul a sima ige. text: ezt mondjuk hozza ({...} = angol)
export const PICTURE = [
    { h: 'be + ige + -ing: éppen zajlik', a: 'cont', rows: [
        ['pres', 'Ebből a mondatból indulunk: {I am cooking dinner.} Éppen főzöm a vacsorát. Figyeld a két dobozt. Végig csak ezekben fogunk cserélni, az eleje és a vége marad.'],
        ['past', 'Egy csere: {am} helyett {was}. Más nem változott, és már múltban vagyunk. Éppen főztem a vacsorát.'],
        ['will', 'Megint egy csere: {am} helyett {will be}. Ez a jövő. Akkor éppen főzni fogom a vacsorát.']] },
    { h: 'have + 3. alak: már megvan', a: 'perf', rows: [
        ['pres', 'Most két dolgot cserélünk. {am} helyett {have}, {cooking} helyett {cooked}. Kész a befejezett jelen: már megfőztem a vacsorát.'],
        ['past', 'Innen megint egy csere: {have} helyett {had}. Addigra már megfőztem a vacsorát.'],
        ['will', 'Egy csere: {will have}. Addigra megfőzöm a vacsorát. Látod, ugyanaz a három lépés, mint az előbb.']] },
    { h: 'have been + -ing: egy ideje tart', a: 'pc', rows: [
        ['pres', 'Itt a kettőt összeadjuk: {have} és {been}, utána pedig visszajön a {cooking}. Egy ideje főzöm a vacsorát.'],
        ['past', 'Egy csere: {had been}. Akkor már egy ideje főztem a vacsorát.'],
        ['will', 'Egy csere: {will have been}. Akkor már egy ideje főzni fogom a vacsorát.']] },
    { h: 'sima ige: az első doboz üres', a: 'simple', rows: [
        ['pres', 'Most kivesszük a segítőt, és marad a puszta ige: {I cook dinner.} Ez a szokás: én szoktam főzni.'],
        ['past', 'Itt magát az igét cseréljük: {cook} helyett {cooked}. Lezárt múlt: megfőztem a vacsorát.'],
        ['will', 'Az üres dobozba bekerül a {will}. Meg fogom főzni a vacsorát. Kész, ez mind a tizenkét igeidő, és mindig csak egy vagy két dolgot cseréltünk.']] },
];
export function pictureRows() {
    const Row = (a, t, text) => {
        const s = { voice: 'act', t, a, w: 0, v: 0, op: 0 }, ts = tokens(s);
        return { s, text, aux: ts.filter(x => ['F', 'H', 'B'].includes(x.col)).map(x => x.x).join(' '), verb: ts.find(x => x.col === 'V').x };
    };
    const first = Row('cont', 'pres');
    // mihez kepest csere: a csoport elso sora az indulo mondathoz, a tobbi a csoport elso sorahoz
    return PICTURE.map(g => { const rs = g.rows.map(([t, text]) => Row(g.a, t, text)); return { h: g.h, rows: rs.map((r, i) => { const ref = i ? rs[0] : first; return { ...r, cAux: r.aux !== ref.aux, cVerb: r.verb !== ref.verb }; }) }; });
}

// ---------- feladatok ----------
const Rnd = (a) => a[Math.floor(Math.random() * a.length)];
const Mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// csere-jatek: egyforma felepitesu ket mondat; csak a kulonbozo helyek kattinthatok, mindegyiken par lehetoseg
const POOL = { F: ['am', 'is', 'are', 'was', 'were', 'have', 'has', 'had', 'will'], Q: ['Are', 'Is', 'Were', 'Have', 'Has', 'Had', 'Will'] };
function SwapTask(from, target) {
    const a = tokens(from), b = tokens(target);
    if (a.length !== b.length || a.some((t, i) => t.col !== b[i].col)) return null;
    const diff = a.map((t, i) => i).filter(i => a[i].x !== b[i].x);
    if (!diff.length || diff.some(i => !['F', 'Q', 'V', 'W'].includes(a[i].col))) return null;
    const lex = VERBS[target.v].en;
    const slots = a.map((t, i) => {
        if (!diff.includes(i)) return { x: t.x };
        const more = (t.col === 'V' && target.voice !== 'be' ? [lex.base, lex.ing, lex.pp, lex.past] : POOL[t.col] || (i ? WHO : WHO.map(Cap))).filter(x => x !== t.x && x !== b[i].x);
        return { x: t.x, opts: Mix([...new Set([t.x, b[i].x, ...Mix([...new Set(more)]).slice(0, 2)])]) };
    });
    return { kind: 'swap', from: { en: english(from), hu: hungarian(from) }, ask: hungarian(target), slots, end: target.op === 2 ? '?' : '.', good: english(target), count: diff.length, why: meaning(target), target };
}
// melyik ervenyes mondat all most a tablan (vagy null)
export function recognize(text, like) {
    for (const t of [...T_ALL]) for (const a of A4) for (const w of W) { const s = { ...like, t, a, w }; if (valid(s) && english(s) === text) return s; }
    return null;
}
export function makeTask(step) {
    if (step.id === 'eqk') { const g = Rnd(EXCEPTIONS), r = Rnd(g.rows); return { kind: 'pick', ask: r[2], opts: Mix([{ en: r[1], good: true }, { en: r[0] }]), good: r[1], why: g.p }; }
    const { opts, start } = step.board, keys = Object.keys(opts);
    const Any = () => { let s; do { s = { ...start }; keys.forEach(k => { s[k] = Rnd(opts[k]); }); } while (!valid(s)); return s; };
    for (;;) {
        const s = Any(), axis = Math.random() < 0.4 ? step.board.axis : Rnd(keys.filter(k => k !== 'v' || keys.length < 3));
        const rows = rowsOf(axis, opts, s).filter(r => r.o !== s[axis]);
        if (!rows.length) continue;
        const target = Rnd(rows).s, good = english(target), used = new Set([good]);
        if (Math.random() < 0.45) { const sw = SwapTask(s, target); if (sw) return sw; }
        if (Math.random() < 0.4 && good.split(' ').length > 3) {
            const words = tokens(target).map(t => t.x), extra = [];
            for (const r of Mix([...rows, { s }])) for (const t of tokens(r.s)) if (extra.length < 2 && !words.some(w => w.toLowerCase() === t.x.toLowerCase()) && !extra.some(e => e.toLowerCase() === t.x.toLowerCase())) extra.push(t.x);
            return { kind: 'order', ask: hungarian(target), words, tiles: Mix([...words, ...extra]).map(x => (WHO.includes(x.toLowerCase()) && x !== 'I' ? x.toLowerCase() : x)), end: target.op === 2 ? '?' : '.', good, why: meaning(target), target };
        }
        const others = [];
        // rossz valaszok: mas helyes mondatok, igy meg lehet mondani, mit jelentenek
        for (const k of Mix([axis, axis, ...keys.filter(x => x !== 'v')])) for (const r of Mix(rowsOf(k, opts, target))) { const en = english(r.s); if (others.length < 2 && !used.has(en) && hungarian(r.s) !== hungarian(target)) { used.add(en); others.push({ en, hu: hungarian(r.s) }); break; } }
        if (!others.length) continue;
        return { kind: 'pick', from: { en: english(s), hu: hungarian(s) }, swap: [AXES[axis].name, AXES[axis].label(s[axis], s), AXES[axis].label(target[axis], target)], ask: hungarian(target), opts: Mix([{ en: good, good: true }, ...others]), good, why: meaning(target), target };
    }
}
