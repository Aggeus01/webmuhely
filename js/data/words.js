import { LIBRARY_VOCAB } from './library.js';
import { loadBooks } from './books/load.js';
// Alap szotar: angol | magyar jelentes | magyaros kiejtes | szint
// Ezekre azonnal (AI nelkul) van jelentes es pontos kiejtes. Bovitheto.
const RAW = `
I|én|ÁJ|A1
you|te, ti, maga|JÚ|A1
he|ő (férfi)|HÍ|A1
she|ő (nő)|SÍ|A1
it|az, ő (tárgy)|IT|A1
we|mi|VÍ|A1
they|ők|DZSÉJ|A1
me|engem|MÍ|A1
him|őt (férfit)|HIM|A1
her|őt (nőt), az ő …-je|HÖR|A1
us|minket|ASZ|A1
them|őket|DZSEM|A1
my|az én …-m|MÁJ|A1
your|a te …-d|JÓR|A1
his|az ő …-je (férfi)|HIZ|A1
our|a mi …-nk|ÁUER|A1
their|az ő …-jük|DZSER|A1
the|a, az|DZSÖ|A1
a|egy|Ö|A1
an|egy (magánhangzó előtt)|EN|A1
and|és|END|A1
but|de|BAT|A1
or|vagy|ÓR|A1
because|mert|BIKÓZ|A1
so|így, ezért|SZÓU|A1
if|ha|IF|A2
when|amikor, mikor|VEN|A1
what|mi, mit|VOT|A1
where|hol|VER|A1
who|ki|HÚ|A1
why|miért|VÁJ|A1
how|hogyan|HAU|A1
which|melyik|VICS|A1
yes|igen|JESZ|A1
no|nem|NÓU|A1
not|nem (tagadás)|NOT|A1
please|kérem, légyszi|PLÍZ|A1
thank you|köszönöm|SZENK JÚ|A1
sorry|bocsánat|SZORI|A1
hello|szia, helló|HELÓU|A1
goodbye|viszlát|GUD BÁJ|A1
morning|reggel, délelőtt|MÓRNING|A1
afternoon|délután|ÁFTERNÚN|A1
evening|este|ÍVNING|A1
night|éjszaka|NÁJT|A1
day|nap (időszak)|DÉJ|A1
week|hét|VÍK|A1
month|hónap|MANSZ|A1
year|év|JÍR|A1
today|ma|TUDÉJ|A1
tomorrow|holnap|TUMOROU|A1
yesterday|tegnap|JESZTERDÉJ|A1
now|most|NAU|A1
always|mindig|ÓLVÉJZ|A1
usually|általában|JÚZSUÖLI|A1
often|gyakran|OFN|A1
sometimes|néha|SZAMTÁJMZ|A1
never|soha|NEVER|A1
be|lenni|BÍ|A1
am|vagyok|EM|A1
is|van (ő)|IZ|A1
are|vagy, vagyunk, vannak|ÁR|A1
was|volt|VOZ|A2
were|voltak, voltál|VÖR|A2
have|van valamije, birtokol|HEV|A1
has|van neki|HEZ|A1
do|csinál, tesz|DÚ|A1
does|csinál (ő)|DAZ|A1
did|csinált|DID|A2
go|megy|GÓU|A1
come|jön|KAM|A1
get|kap, szerez, lesz|GET|A1
make|készít, csinál|MÉJK|A1
take|vesz, visz|TÉJK|A1
give|ad|GIV|A1
see|lát|SZÍ|A1
look|néz|LUK|A1
watch|néz (tévét), figyel|VOCS|A1
hear|hall|HÍR|A1
listen|hallgat|LISZN|A1
say|mond|SZÉJ|A1
tell|elmond, mesél|TEL|A1
speak|beszél|SZPÍK|A1
talk|beszélget|TÓK|A1
ask|kérdez, kér|ÁSZK|A1
answer|válasz, válaszol|ÁNSZER|A1
know|tud, ismer|NÓU|A1
think|gondol|SZINK|A1
understand|megért|ANDERSZTEND|A1
want|akar|VONT|A1
need|szüksége van|NÍD|A1
like|szeret, kedvel; mint|LÁJK|A1
love|szeret, szerelem|LAV|A1
eat|eszik|ÍT|A1
drink|iszik|DRINK|A1
sleep|alszik|SZLÍP|A1
work|dolgozik, munka|VÖRK|A1
live|él, lakik|LIV|A1
learn|tanul (megtanul)|LÖRN|A1
study|tanul (tanulmányoz)|SZTADI|A1
teach|tanít|TÍCS|A1
read|olvas|RÍD|A1
write|ír|RÁJT|A1
buy|vesz, vásárol|BÁJ|A1
pay|fizet|PÉJ|A1
open|kinyit, nyitva|ÓUPN|A1
close|bezár|KLÓUZ|A1
start|elkezd|SZTÁRT|A1
finish|befejez|FINIS|A1
help|segít, segítség|HELP|A1
wait|vár|VÉJT|A1
walk|sétál|VÓK|A1
run|fut|RAN|A1
drive|vezet (autót)|DRÁJV|A1
travel|utazik|TREVL|A1
stay|marad, megszáll|SZTÉJ|A2
leave|elmegy, elhagy|LÍV|A2
arrive|megérkezik|ERÁJV|A2
remember|emlékszik|RIMEMBER|A2
forget|elfelejt|FORGET|A2
try|próbál|TRÁJ|A2
use|használ|JÚZ|A1
find|talál|FÁJND|A1
lose|elveszít|LÚZ|A2
win|nyer|VIN|A2
feel|érez|FÍL|A2
become|válik valamivé|BIKAM|B1
can|tud (képes), -hat/-het|KEN|A1
could|tudott, -hatna|KUD|A2
will|fog (jövő idő)|VIL|A1
would|-na, -ne (feltételes)|VUD|A2
should|kellene|SUD|A2
must|kell (muszáj)|MASZT|A2
may|lehet, szabad|MÉJ|B1
might|lehet, hogy|MÁJT|B1
to|-ba, -hoz, felé; (főnévi igenév)|TU|A1
for|-ért, számára, -ig (időtartam)|FOR|A1
of|-nak a …-ja, -ból|OV|A1
in|-ban, -ben|IN|A1
on|-on, -en, -ön|ON|A1
at|-nál, -nél, -kor|ET|A1
from|-tól, -ból|FROM|A1
with|-val, -vel|VIDZS|A1
without|nélkül|VIDZSAUT|A2
about|-ról, körülbelül|EBAUT|A1
after|után|ÁFTER|A1
before|előtt|BIFÓR|A1
since|óta|SZINSZ|B1
until|-ig|ANTIL|A2
during|alatt, folyamán|DJÚRING|B1
between|között|BITVÍN|A2
under|alatt|ANDER|A1
behind|mögött|BIHÁJND|A1
next to|mellett|NEKSZT TU|A1
here|itt|HÍR|A1
there|ott|DZSER|A1
this|ez|DZSISZ|A1
that|az, hogy|DZSET|A1
these|ezek|DZSÍZ|A1
those|azok|DZSÓUZ|A1
some|néhány, valamennyi|SZAM|A1
any|bármilyen, semennyi|ENI|A1
many|sok (megszámlálható)|MENI|A1
much|sok (nem megszámlálható)|MACS|A1
more|több|MÓR|A1
most|legtöbb|MÓUSZT|A2
very|nagyon|VERI|A1
too|is; túl|TÚ|A1
also|is, szintén|ÓLSZÓU|A1
only|csak|ÓUNLI|A1
again|újra|EGEN|A1
already|már|ÓLREDI|A2
yet|még (nem), már (kérdésben)|JET|A2
still|még mindig|SZTIL|A2
good|jó|GUD|A1
bad|rossz|BED|A1
big|nagy|BIG|A1
small|kicsi|SZMÓL|A1
new|új|NJÚ|A1
old|régi, öreg|ÓULD|A1
young|fiatal|JANG|A1
long|hosszú|LONG|A1
short|rövid, alacsony|SÓRT|A1
beautiful|gyönyörű|BJÚTIFUL|A1
easy|könnyű (nem nehéz)|ÍZI|A1
difficult|nehéz (bonyolult)|DIFIKALT|A1
important|fontos|IMPÓRTENT|A2
happy|boldog|HEPI|A1
tired|fáradt|TÁJERD|A1
hungry|éhes|HANGRI|A1
cheap|olcsó|CSÍP|A1
expensive|drága|IKSZPENSZIV|A1
hot|forró, meleg|HOT|A1
cold|hideg|KÓULD|A1
man|férfi|MEN|A1
woman|nő|VUMEN|A1
women|nők|VIMIN|A1
child|gyerek|CSÁJLD|A1
children|gyerekek|CSILDREN|A1
people|emberek|PÍPL|A1
friend|barát|FRIEND|A1
family|család|FEMILI|A1
mother|anya|MADZSER|A1
father|apa|FÁDZSER|A1
house|ház|HAUSZ|A1
home|otthon|HÓUM|A1
room|szoba|RÚM|A1
school|iskola|SZKÚL|A1
job|munka (állás)|DZSOB|A1
money|pénz|MANI|A1
time|idő|TÁJM|A1
water|víz|VÓTER|A1
food|étel|FÚD|A1
car|autó|KÁR|A1
city|város|SZITI|A1
country|ország|KANTRI|A1
world|világ|VÖRLD|A1
word|szó|VÖRD|A1
language|nyelv|LENGVIDZS|A1
English|angol|INGLIS|A1
Hungarian|magyar|HANGERIEN|A1
question|kérdés|KVESCSÖN|A1
letter|levél, betű|LETER|A1
book|könyv|BUK|A1
phone|telefon|FÓUN|A1
weather|időjárás|VEDZSER|A1
health|egészség|HELSZ|A2
problem|probléma|PROBLEM|A1
because of|miatt|BIKÓZ OV|A2
enough|elég|INAF|A2
through|keresztül|SZRÚ|B1
though|bár, habár|DZSÓU|B1
thought|gondolat, gondolt|SZÓT|B1
although|habár|ÓLDZSÓU|B1
however|azonban|HAUEVER|B1
therefore|ezért|DZSERFÓR|B2
whether|vajon, hogy|VEDZSER|B1
though|bár|DZSÓU|B1
experience|tapasztalat, élmény|IKSZPÍRIENSZ|B1
environment|környezet|INVÁJRONMENT|B1
opportunity|lehetőség|OPORTJÚNITI|B1
knowledge|tudás|NOLIDZS|B1
education|oktatás|EDZSUKÉJSÖN|A2
advertisement|hirdetés|EDVÖRTISZMENT|B1
journey|utazás|DZSÖRNI|A2
receipt|nyugta|RISZÍT|B1
queue|sor (sorban állás)|KJÚ|B1
choose|választ|CSÚZ|A2
recommend|ajánl|REKOMEND|B1
suggest|javasol|SZADZSESZT|B1
complain|panaszkodik|KOMPLÉJN|B1
apologise|bocsánatot kér|EPOLODZSÁJZ|B1
achieve|elér (célt)|ECSÍV|B1
improve|fejleszt, javít|IMPRÚV|A2
although|habár|ÓLDZSÓU|B1
`;

const MAP = new Map();
for (const line of RAW.trim().split('\n')) {
    const [en, hu, ph, lv] = line.split('|');
    if (!en) continue;
    MAP.set(en.toLowerCase(), { en, hu, ph, level: lv });
}

// az olvasokonyvtar kulcsszavai (az alapszotarat nem irjak felul)
const AddVocab = list => { for (const v of list) if (!MAP.has(v.en.toLowerCase())) MAP.set(v.en.toLowerCase(), v); };
AddVocab(LIBRARY_VOCAB);
// a konyvek szoszedete a hatterben jon (nem tartja fel az oldal betolteset; ha nem sikerul, a szokartya enelkul is mukodik)
setTimeout(() => loadBooks().then(m => AddVocab(m.BOOK_VOCAB)).catch(() => {}), 1500);

// ragozott alakokbol is probal (books -> book, worked -> work, going -> go)
export function lookupWord(raw) {
    const w = String(raw || '').toLowerCase().replace(/[^a-z' ]/g, '').trim();
    if (!w) return null;
    if (LOCAL.has(w)) return LOCAL.get(w);
    if (MAP.has(w)) return MAP.get(w);
    for (const t of baseForms(w)) {
        const x = LOCAL.get(t) || MAP.get(t);
        if (x) return { ...x, base: x.en };
    }
    return null;
}

// a ragozott alak lehetseges alapalakjai; az e-re vegzodo alak elobb (uses -> use, nem us; hoping -> hope, nem hop)
function baseForms(w) {
    return [...new Set([
        w.replace(/'s$/, ''), w.replace(/ies$/, 'y'), w.replace(/s$/, ''), w.replace(/es$/, ''),
        w.replace(/ied$/, 'y'), w.replace(/d$/, ''), w.replace(/ed$/, ''), w.replace(/([a-z])\1ed$/, '$1'),
        ...(/^(be|do|go|see)ing$/.test(w) ? [] : [w.replace(/ing$/, 'e')]), w.replace(/ing$/, ''), w.replace(/([a-z])\1ing$/, '$1'),
        w.replace(/ves$/, 'f'), w.replace(/ie(r|st)$/, 'y'), w.replace(/([a-z])\1e(r|st)$/, '$1'),
    ])].filter(t => t.length > 1 && t !== w);
}

// a tematikus szotar szavai is (kb. 20 ezer), kezdobetunkent toltve: az elso ilyen betus szonal jon le egy kis fajl
const SHARDS = new Map();
function Shard(c) {
    if (!SHARDS.has(c)) SHARDS.set(c, import(`./vocab/dict/${c}.js`).then(m => new Map(m.RAW.split('\n').map(l => { const [en, hu, ph] = l.split('|'); return [en, { en, hu, ph, level: '' }]; })))
        .catch(() => { SHARDS.delete(c); return new Map(); }));
    return SHARDS.get(c);
}
export async function lookupWordFull(raw) {
    const near = lookupWord(raw);
    if (near && !near.base) return near;
    const w = String(raw || '').toLowerCase().replace(/’/g, "'").replace(/[^a-z' -]/g, '').replace(/\s+/g, ' ').trim();
    if (!/^[a-z]/.test(w)) return near;
    if (LOCAL.has(w)) return LOCAL.get(w); // kotojeles szo (twenty-one)
    const map = await Shard(w[0]);
    if (map.has(w)) return map.get(w);
    if (near) return near;
    for (const t of baseForms(w)) if (map.has(t)) return { ...map.get(t), base: t };
    return null;
}

// egy oldal sajat szavai (pl. egy szabaduloszobae): 'angol|magyar|KIEJTES' sorok. Amig az oldal nyitva van, ezek az elsok,
// mert ott mast is jelenthet egy szo (safe = szef). Uresen hivva torlodnek.
const LOCAL = new Map();
export function setLocalWords(raw = '') {
    LOCAL.clear();
    for (const line of raw.split('\n')) {
        const [en, hu, ph] = line.split('|');
        if (ph && !LOCAL.has(en.toLowerCase())) LOCAL.set(en.toLowerCase(), { en, hu, ph, level: '' });
    }
}

