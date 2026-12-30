// A harom ido szine mindenhol ugyanaz: mult kek, jelen narancs, jovo zold (css/app.css: --t-past, --t-pres, --t-will).
// Az idovonalon, a nagy tablan, a tablazatban es a magyarazat szovegeben is; a piros csak kiemeles, idot nem jelent.
export const TIME_NAMES = { past: 'múlt', pres: 'jelen', will: 'jövő' };
export const timeColor = (t, other = '#c4262c') => (TIME_NAMES[t] ? `var(--t-${t})` : other);
export const timeMark = (t) => (TIME_NAMES[t] ? ` data-time="${t}"` : '');   // html jelolo: a css ebbol adja a --time szint
// ezeken a fuleken a mondatoknak idejuk van, ezert ott a szoveg is szines
export const TIMED_TABS = ['ido', 'pass', 'caus', 'kulon'];
// amirol a cella szol: az I'm going to cook jelen alaku, de a jovorol beszel
export const cellTime = ({ t, cell }) => (TIME_NAMES[cell.tl?.t] ? cell.tl.t : t || '');
// az igevegzodes kulon szinezheto: cook + ing
export const splitEnding = (word) => word.match(/^(.{3,})(ed|ing)$/)?.slice(1) || [word, ''];

const WHO = '(?:I|[Yy]ou|[Ww]e|[Tt]hey|[Hh]e|[Ss]he|[Ii]t|Anna|[Mm]y \\w+|The mechanic|Someone)';
const PAST_VERB = '(?:\\w{3,}ed|went|came|met|bought|left|wrote|got|knew|took|saw|gave|made|let|stole)';
const RULES = [      // sorrendben: az elso talalat dont
    ['', /\b(Present|Past|Future|Perfect|Passive|Causative|Continuous|Modal|Stative|Irregular|Make and let)\b|\b(cook, cooked, cooked|go, went, gone)\b/],   // a szerkezetek angol neve
    ['past', /\b(was|were) going to\b/],
    ['will', /\b(will|won’t)\b|’ll\b|\bgoing to\b(?! (the\b|[A-Z]))/],
    ['', /\b(would|should|must|can|could|mustn’t|can’t|couldn’t)\b|’d\b/],
    ['pres', new RegExp(`(^|\\s)${WHO} (have|has|haven’t|hasn’t)\\b|’ve\\b|^(have|has) (been|had)\\b`)],
    ['past', /\b([Ww]as|[Ww]ere|wasn’t|weren’t|[Hh]ad|hadn’t|[Dd]id|didn’t)\b/],
    ['pres', /\b(am|is|are|isn’t|aren’t|[Dd]o|does|don’t|doesn’t)\b|’m\b|’re\b|’s \w+/],
    ['past', new RegExp(`^${WHO} ${PAST_VERB}\\b|\\b(yesterday|ago)\\b|^(went|wanted)\\b`)],
    ['pres', new RegExp(`^${WHO} [a-z]+|^(has|s?he’s|it’s)\\b`)],
];
const FORMS = ['be', 'been', 'being', 'have', '-ing', '-ed'];
const Words = (text) => text.replace(/[.,?!:]/g, ' ').trim().split(/\s+/);
// melyik ido szinet kapja egy angol reszlet a magyarazatban: { t, cell } az epp tanult cella.
// Ami a cella sajat darabja (be, have, cooking), az a cellae, a tobbit a sajat szavai aruljak el; '' = nincs ideje (go, went, gone)
export function timeOf(en, entry) {
    const time = cellTime(entry), words = Words(en), own = entry.cell.parts.filter(p => !['W', 'R'].includes(p.col)).flatMap(p => Words(p.x));
    if (words.every(w => own.includes(w))) return time;
    const rule = RULES.find(([, pattern]) => pattern.test(en));
    if (rule) return rule[0] || (words.some(w => /^(can|could)$/.test(w) && own.includes(w)) ? time : '');
    if (words.length === 1 && words[0] === 'have' && time === 'past') return 'pres';     // a have mult ideju parja a had
    return words.some(w => FORMS.includes(w) || own.includes(w)) ? time : '';
}
