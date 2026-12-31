// Nyelvtan roviden (#/summary): fulek, mindegyik sajat tablaval. Az elso a mondat felepitese (gramsum_structure.js), aztan az Alapok (gramsum_start.js). Utana a 12 igeido ("ido"): a felepites itt van, a dontő kerdes a gramsum_when.js-ben. 
// Utana: szenvedo es muveltetes (gramsum_voice.js), kulon esetek (going to, kivetelek, tudok, kell),
// feltetelesek (if), osszekeverheto parok (gramsum_pairs.js), mondatepitok (gramsum_build.js), B2 es C1 szint (gramsum_c1.js), a vegen keveres (gramsum_mix.js).
// Egy cella: swap = mit cserelek; ask = a magyar kerdes, ami dont; yes = [angol, magyar], ha a valasz igen;
// no = [a masik cella kulcsa vagy '', "nem, …", angol, magyar]; why = miert van igy; test = [magyar mondat, jo angol, rossz angol].
// Ezt olvassa el es mondja el a tanar is (a test kivetelevel).
// irregular = { title, board, text }: ahol eloszor kerul elo a mult vagy a harmadik alak, ott szolunk a rendhagyo igekrol (gomb is visz hozzajuk).
// form = { board, text }: miert pont az az alak all ott (will utan be, have utan been).
// Az alapszabalyok (gramsum_basics.js) a miert utan jonnek, ott, ahol eloszor kellenek.
// A vegen kulon figyelmeztetunk arra, amit konnyu elrontani (gramsum_care.js); elotte a kis tabla letorlodik, hogy a ket sor egymas ala ferjen.
// A szovegben a {…} resz angol (angol hang mondja, ezert magyar toldalek ne tapadjon hozza).
// lesson: a reszletes lecke lepese (data/course.js), gram: a szabad gyakorlas temaja (data/gramgen.js), to: mas gyakorlo oldal [cim, felirat, funkcio]
import { tenseName } from './equation.js';
import { threeLine } from './gramsum_three.js';
import { deriveLine, placeLine } from './gramsum_be.js';
import { englishName } from './gramsum_names.js';
import { movesLine } from './gramsum_moves.js';
import { BARE } from './gramsum_bare.js';
import { futureLine } from './gramsum_future.js';
import { SPAN, SPAN_CARE, drawSpan } from './gramsum_span.js';
import { basicsOf } from './gramsum_basics.js';
import { careOf } from './gramsum_care.js';
import { withNotes } from './gramsum_notes.js';
import { SIGNS, signLine } from './gramsum_signs.js';
import { Act, Be, FromEq, Own } from './gramsum_cells.js';
import { BUILD_GROUPS } from './gramsum_build.js';
import { STRUCTURE_GROUPS } from './gramsum_structure.js';
import { START_GROUPS } from './gramsum_start.js';
import { pairGroups } from './gramsum_pairs.js';
import { WHEN } from './gramsum_when.js';
import { B2_GROUPS, C1_GROUPS } from './gramsum_c1.js';
import { PASSIVE_GROUPS, CAUSATIVE_GROUPS } from './gramsum_voice.js';
import { MIX_GROUPS } from './gramsum_mix.js';

const Groups = (id, label, level, groups) => ({ id, label, level, board: label, list: groups.flatMap(g => g.rows), groups });

const TENSE = {
    simple: {
        pres: { lesson: 'ps', gram: 'ps', swap: 'Innen indulunk. Csak én vagyok, és az ige: {I cook.}' },
        past: { lesson: 'past', gram: 'past', swap: 'Egyetlen dolgot teszek hozzá, a végére: {cook, cooked.} Az -ed teszi múlttá.',
            irregular: { title: 'Mik azok a rendhagyó igék?', board: 'go → *went*', text: 'Vigyázz, sok ige nem kap -ed végződést, hanem saját alakja van: {go} helyett {went}. Ezek a rendhagyó igék. Erre nincs szabály, ezeket meg kell tanulni. Az egész listát megtalálod itt a tábla alatt, a Rendhagyó igék gombnál. Ott a magyar jelentés is, és gyakorolhatod őket.' } },
        will: { lesson: 'future', gram: 'will', swap: 'Az ige elé odateszem: {will}. Ez már megmutatta, hogy a dolog előttem van. Az igének nem kell még egyszer mutatnia, ezért szótári alakban marad.', irregular: BARE },
    },
    cont: {
        pres: { lesson: 'pc', gram: 'pc', swap: 'Most két dolgot adok hozzá: az ige elé {am}, a végére -ing.',
            form: { chain: true, board: 'be → *-ing*', text: 'Miért kell az {am?} Az -ing azt mondja, miben vagyok éppen benne: a főzésben. Hogy valamiben vagyok, ahhoz kell a létige, vagyis a {be.} Ez csak kapaszkodó, de jól működik. Röviden: {be} és -ing.' } },
        past: { lesson: 'pastc', gram: 'pastc', swap: 'Látod, csak egy szót cserélek: {am} helyett {was}.' },
        will: { lesson: 'future2', gram: 'futc', swap: 'Megint csak ugyanazt cserélem: {will be}.',
            form: { chain: true, board: 'will → *be* → *-ing*', text: 'Miért kell ide a {be?} Rakjuk össze együtt! Azt már megtanultuk, hogy a {will} szótári alakot kér maga után. De te azt akarod mondani, hogy a jövőben éppen folyik majd a dolog. Mi hozza a folyamatosságot? Ugyanaz a {be,} mint itt: {I am cooking.} {We are cooking.} Csak a {will} után szótári alakban áll, vagyis így: {be.} És ez a {be} is -ing alakot kér maga után: {cooking.} A szabály egyszerű: ha valami éppen folyik, az -ing elé mindig kell a {be} valamelyik alakja. Jelenben {am, is, are,} múltban {was, were,} a {will} után {be,} a {have} után pedig {been.}' } },
    },
    perf: {
        pres: { lesson: 'pp', gram: 'pp', swap: 'Az ige elé {have} kerül. A {have} azt jelenti: megvan nekem. A harmadik alak, a {cooked} pedig azt: megfőzve. Együtt: megvan, megfőzve, vagyis kész.',
            irregular: { title: 'Mi az a harmadik alak?', board: 'go → *gone*', text: 'Mi az a harmadik alak? Minden igének három alakja van. A legtöbbnél könnyű: {cook, cooked, cooked.} A rendhagyó igéknél viszont külön szavak: {go, went, gone.} {She has gone home.} Már hazament. A listájukat itt találod a tábla alatt, a Rendhagyó igék gombnál. Ott a harmadik alak oszlopát nézd!' } },
        past: { lesson: 'pastp', gram: 'pastp', swap: 'Egyetlen csere: {have} helyett {had}.' },
        will: { lesson: 'future2', gram: 'futp', swap: 'A {have} elé odateszem: {will}.',
            form: { chain: true, board: 'will → *have* → *3. alak*', text: 'Nézd a láncot! A {will} már megmutatta, hogy ez a jövő, ezért a {have} szótári alakban marad. A {have} azt mondja, hogy meglesz, a {cooked} pedig azt, hogy megfőzve.' } },
    },
    pc: {
        pres: { lesson: 'ppc', gram: 'ppc', swap: 'Most összeadom a két előzőt: {have been}, és utána {cooking}.',
            form: { chain: true, board: 'have → *been* → *-ing*', text: 'Miért pont {been?} Két dolgot mondok egyszerre. A {have} azt mondja, hogy ebből már megvan valamennyi. A {be} azt, hogy benne vagyok. A {have} után harmadik alak jön, és a {be} harmadik alakja {been.} Utána az, amiben benne vagyok: {cooking.}' } },
        past: { lesson: 'eq6', gram: '', swap: 'Egy csere: {have} helyett {had}.' },
        will: { lesson: 'eq6', gram: '', swap: 'Elé kerül a {will}, és kész a leghosszabb.',
            form: { chain: true, board: 'will → *have* → *been* → *-ing*', text: 'Hosszú, de minden darabjának megvan a dolga. A {will} mutatja a jövőt, ezért utána szótári alak jön: {have.} A {have} mondja, hogy addigra már megvan belőle valamennyi, ezért utána harmadik alak jön: {been.} A {be} pedig azt, hogy még benne vagyok: {cooking.}' } },
    },
};
// ugyanaz a tortenet az idovonalon: [mikor, mi tortent]. at: a megjelolt idopont, from: ami elotte volt
const STORY = {
    'cont-past': { at: ['6 óra', 'hívtál'] }, 'cont-will': { at: ['6 óra', 'éppen főzök'] },
    'perf-past': { from: ['5 óra', 'megfőztem'], at: ['6 óra', 'Anna hazaért'] }, 'perf-will': { from: ['5 óra', 'kész leszek'], at: ['6 óra', 'Anna hazaér'] },
    'pc-pres': { from: ['12 óra', 'elkezdtem'] },
    'pc-past': { from: ['4 óra', 'elkezdtem'], at: ['6 óra', 'Anna hazaért'] }, 'pc-will': { from: ['4 óra', 'elkezdem'], at: ['6 óra', 'Anna hazaér'] },
};
const TITLE = { cont: 'be + -ing', perf: 'have + 3. alak', pc: 'have been + -ing', simple: 'sima ige' };

const W = ['W', 'I', 'ki'], V = ['V', 'cook', 'alapalak'], R = ['R', 'dinner', 'mit'];
const GO = (x, cap) => ['V', x, cap, 1], HOME = ['R', 'home', 'hova'], KNOW = (x, cap) => ['V', x, cap, 1], ANS = ['R', 'the answer', 'mit'];
export const VERBS_PAGE = ['#/verbs', 'Rendhagyó igék', 'verbs'];
const OTHER = {
    going: {
        pres: { ...Own([W, ['F', 'am', 'most', 1], ['B', 'going to', 'készülök'], V, R], 'Vacsorát fogok főzni, már eldöntöttem.', Act('simple', 'will')), name: ['going to, terv', 'be going to'], lesson: 'future', gram: 'going', swap: 'Az ige elé odateszem: {am going to}. Ez már megmutatta, hogy előttem van, ezért utána szótári alak jön.',
            ask: 'Már előre elterveztem?',
            yes: ['I’m going to cook tonight, I’ve bought everything.', 'Ma este főzni fogok, már mindent megvettem.'],
            no: ['simple-will', 'nem, most jut eszembe', 'I’ll cook tonight.', 'Jó, akkor ma este én főzök.'],
            why: 'A {going to} szó szerint: megyek felé. Már elindultam a terv felé, csak még nem értem oda. Akkor is ez kell, ha már látszik, mi lesz: {It’s going to rain.} Mindjárt esni fog.',
            test: ['Nézd azt a felhőt, esni fog!', 'Look at that cloud, it’s going to rain!', 'Look at that cloud, it rains!'] },
        past: { ...Own([W, ['F', 'was', 'akkor', 1], ['B', 'going to', 'készültem'], V, R], 'Vacsorát készültem főzni.', Act('perf', 'would')), name: ['going to, múlt', 'was going to'], lesson: 'future', gram: 'going', swap: 'Csak a be cserélődik: {am} helyett {was}.',
            ask: 'Készültem rá, de nem lett belőle semmi?',
            yes: ['I was going to cook, but I fell asleep.', 'Főzni készültem, de elaludtam.'],
            no: ['simple-past', 'nem, meg is csináltam', 'I cooked last night.', 'Tegnap este főztem.'],
            why: 'Ugyanaz a terv, csak régebben volt. Ezért elég az {am} helyére {was}. A mondat többnyire azzal folytatódik, hogy {but}, vagyis de.',
            test: ['Fel akartalak hívni, de lemerült a telefonom.', 'I was going to call you, but my phone died.', 'I called you, but my phone died.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], V, R], 'Meg fogom főzni a vacsorát.', Act('simple', 'will')), name: ['will vagy going to?', 'will or going to'], lesson: 'future', gram: 'will', swap: 'Itt az egész helyett csak egy szó áll: {will}.',
            ask: 'Most, beszéd közben döntöm el?',
            yes: ['Someone’s at the door. I’ll get it.', 'Csengettek. Majd én kinyitom.'],
            no: ['going-pres', 'nem, ez már régi terv', 'I’m going to visit my mum on Sunday.', 'Vasárnap meglátogatom anyukámat.'],
            why: 'Magyarul a kettő egyforma: kinyitom, meglátogatom. Az angolból az is kiderül, hogy terveztem, vagy most jutott eszembe. Ígérni és felajánlani is így szoktam.',
            test: ['Nehéz az a táska? Várj, segítek!', 'Is that bag heavy? I’ll help you!', 'Is that bag heavy? I’m going to help you!'] },
    },
    irr: {
        pres: { ...Own([W, GO('go', 'alapalak'), HOME], 'Hazamegyek.', Act('simple', 'pres')), name: ['rendhagyó ige, jelen', 'Irregular verb: go'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Jelenben még semmi különös, csak az ige: {I go home.}',
            ask: 'Szokás, vagy mindig így van?',
            yes: ['I go home at five.', 'Ötkor megyek haza.'],
            no: ['irr-past', 'nem, már megtörtént', 'I went home at five.', 'Ötkor hazamentem.'],
            why: 'Jelenben a rendhagyó ige is szabályos. Csak akkor vigyázz, ha ő csinálja: {she goes.} A különbség a múltnál kezdődik.',
            test: ['A nővérem busszal jár dolgozni.', 'My sister goes to work by bus.', 'My sister go to work by bus.'] },
        past: { ...Own([W, GO('went', 'múlt idejű alak'), HOME], 'Hazamentem.', Act('simple', 'past')), name: ['rendhagyó ige, múlt', 'go, went, gone'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Itt nem a végére teszek valamit, hanem az egész szót cserélem: {go} helyett {went}.',
            ask: 'Már megtörtént, és ez az ige nem kap -ed végződést?',
            yes: ['I went home at five.', 'Ötkor hazamentem.'],
            no: ['simple-past', 'nem, ez szabályos ige', 'I walked home at five.', 'Ötkor hazagyalogoltam.'],
            why: 'A leggyakoribb igék a legrégebbiek, ezért megtartották a saját alakjukat. Nincs rájuk szabály, hármasban tanuljuk meg őket: {go, went, gone.} A harmadik a {have} mellé kell.',
            test: ['Tegnap láttam Annát.', 'I saw Anna yesterday.', 'I seed Anna yesterday.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], ['V', 'go', 'alapalak'], HOME], 'Haza fogok menni.', Act('simple', 'will')), name: ['rendhagyó ige, jövő', 'will + go'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Elé kerül: {will}, és visszajön az alapalak: {go}.',
            ask: 'Ezután fog megtörténni?',
            yes: ['I’ll go home soon.', 'Nemsokára hazamegyek.'],
            no: ['irr-past', 'nem, már megtörtént', 'I went home early.', 'Korán hazamentem.'],
            why: 'A {will} már megmondta, hogy ez a jövő, ezért az igének nem kell változnia. Jövőben nincs kivétel, minden ige egyforma.',
            test: ['Holnap elhozom a könyvedet.', 'I’ll bring your book tomorrow.', 'I’ll brought your book tomorrow.'] },
    },
    state: {
        pres: { ...Own([W, KNOW('know', 'nincs -ing'), ANS], 'Tudom a választ.', Be('pres')), name: ['állapot, jelen', 'know, like, want, need'], lesson: 'eqk', swap: 'Itt nem cserélek: hiába van most, sima ige marad.',
            ask: 'Ez állapot, amit nem lehet éppen csinálni?',
            yes: ['I want a coffee.', 'Kérek egy kávét.'],
            no: ['cont-pres', 'nem, ezt éppen csinálom', 'I’m drinking a coffee.', 'Éppen kávét iszom.'],
            why: 'Amit tudok, szeretek vagy akarok, az bennem van. Nem cselekvés, aminek a közepén tartok, ezért nem kap se {be} szót, se -ing végződést. Ilyen még: {like, need, understand.} Egy kérdés dönt: ez csak így van, vagy most történik? {I have a car.} Van egy autóm, ez csak így van. {I’m having dinner.} Éppen vacsorázom, ez most történik.',
            test: ['Most már értem!', 'Now I understand!', 'Now I am understanding!'] },
        past: { ...Own([W, KNOW('knew', 'nincs -ing'), ANS], 'Tudtam a választ.', Be('past')), name: ['állapot, múlt', 'knew, liked, wanted'], lesson: 'eqk', swap: 'Csak az igét cserélem: {know} helyett {knew}.',
            ask: 'Régen ilyen volt az állapot?',
            yes: ['I knew the answer yesterday.', 'Tegnap még tudtam a választ.'],
            no: ['cont-past', 'nem, akkor éppen csináltam valamit', 'I was looking for the answer.', 'Éppen a választ kerestem.'],
            why: 'Múltban sem lesz belőle folyamat, mert akkor is csak bennem volt. Ezért elég magát az igét cserélni.',
            test: ['Gyerekkoromban szerettem a spenótot.', 'I liked spinach as a child.', 'I was liking spinach as a child.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], ['V', 'know', 'nincs -ing'], ANS], 'Tudni fogom a választ.', Be('will')), name: ['állapot, jövő', 'will know'], lesson: 'eqk', swap: 'Elé kerül: {will}, az ige marad sima.',
            ask: 'Később lesz így?',
            yes: ['You’ll like this film.', 'Tetszeni fog neked ez a film.'],
            no: ['cont-will', 'nem, akkor éppen csinálok majd valamit', 'I’ll be watching a film at eight.', 'Nyolckor éppen filmet fogok nézni.'],
            why: 'A {will} után sima ige jön. A {be} és az -ing itt is kimarad, mert ez állapot.',
            test: ['Holnapra tudni fogom a választ.', 'I’ll know the answer by tomorrow.', 'I’ll be knowing the answer by tomorrow.'] },
    },
    can: {
        pres: { ...Own([W, ['F', 'can', 'tudok', 1], V, R], 'Meg tudom főzni a vacsorát.', Be('pres')), name: ['tudok, jelen', 'can'], lesson: 'can', gram: 'can', swap: 'Az ige elé odateszem: {can}.',
            ask: 'Képes vagyok rá, vagy szabad?',
            yes: ['I can cook, but I can’t bake.', 'Főzni tudok, de sütni nem.'],
            no: ['state-pres', 'nem, ez olyasmi, amit fejből tudok', 'I know the answer.', 'Tudom a választ.'],
            why: 'Magyarul mindkettő tud: tudok főzni, tudom a választ. Az angolban a képesség {can}, az ismeret {know}. A {can} után sima ige jön, {to} nélkül.',
            test: ['Tudsz úszni?', 'Can you swim?', 'Do you know swim?'] },
        past: { ...Own([W, ['F', 'could', 'tudtam', 1], V, R], 'Meg tudtam főzni a vacsorát.', Be('past')), name: ['tudtam, múlt', 'could'], lesson: 'can', gram: 'can', swap: 'Egy csere: {can} helyett {could}.',
            ask: 'Régen képes voltam rá?',
            yes: ['I could swim when I was five.', 'Ötévesen már tudtam úszni.'],
            no: ['', 'nem, egyetlen alkalommal sikerült', 'I was able to open the door.', 'Sikerült kinyitnom az ajtót.'],
            why: 'A {could} az, ami akkor bármikor ment. Ha egyszer sikerült valami, {was able to} kell. Tagadni mindkettőt így lehet: {I couldn’t.}',
            test: ['Gyerekként jól tudtam énekelni.', 'I could sing well as a child.', 'I can sing well as a child.'] },
        will: { ...Own([W, ['F', 'will be able to', 'tudni fogok', 1], V, R], 'Meg fogom tudni főzni a vacsorát.', Be('will')), name: ['tudni fogok, jövő', 'will be able to'], lesson: 'can', gram: 'can', swap: 'A {can} nem állhat a {will} mellett, ezért így mondom: {will be able to}.',
            ask: 'Később leszek rá képes?',
            yes: ['Soon you’ll be able to speak English.', 'Hamarosan tudsz majd angolul beszélni.'],
            no: ['can-pres', 'nem, már most is megy', 'You can speak English.', 'Tudsz angolul beszélni.'],
            why: 'A {will} után szótári alak kell, a {can} szónak viszont olyan nincs. Ezért a helyére a hosszabb párja lép, annak már van: {be able to}.',
            test: ['Jövőre már tudni fogok vezetni.', 'I’ll be able to drive next year.', 'I’ll can drive next year.'] },
    },
    must: {
        pres: { ...Own([W, ['F', 'have to', 'kell', 1], V, R], 'Meg kell főznöm a vacsorát.', Be('pres')), name: ['kell, jelen', 'have to'], lesson: 'must', gram: 'must', swap: 'Az ige elé odateszem: {have to}.',
            ask: 'A helyzet vagy egy szabály kívánja?',
            yes: ['I have to work tomorrow.', 'Holnap dolgoznom kell.'],
            no: ['', 'nem, csak tanácsolom', 'You should rest.', 'Pihenned kellene.'],
            why: 'A {must} majdnem ugyanez, azt többnyire én magam érzem így. Tagadva viszont nagy a különbség. {You mustn’t come.} Tilos eljönnöd. {You don’t have to come.} Nem muszáj eljönnöd.',
            test: ['Nem muszáj megvárnod.', 'You don’t have to wait for me.', 'You mustn’t wait for me.'] },
        past: { ...Own([W, ['F', 'had to', 'kellett', 1], V, R], 'Meg kellett főznöm a vacsorát.', Be('past')), name: ['kellett, múlt', 'had to'], lesson: 'must', gram: 'must', swap: 'Egy csere: {have} helyett {had}.',
            ask: 'Meg kellett tennem, és meg is tettem?',
            yes: ['I had to wait an hour.', 'Egy órát kellett várnom.'],
            no: ['shave', 'nem, kellett volna, de nem tettem meg', 'I should have waited.', 'Várnom kellett volna.'],
            why: 'A {must} szónak nincs múltja, ezért múltban mindig {had to} kell. Magyarul egyetlen szó a különbség: kellett, kellett volna.',
            test: ['Tegnap korán kellett kelnem.', 'I had to get up early yesterday.', 'I must get up early yesterday.'] },
        will: { ...Own([W, ['F', 'will have to', 'kell majd', 1], V, R], 'Meg kell majd főznöm a vacsorát.', Be('will')), name: ['kell majd, jövő', 'will have to'], lesson: 'must', gram: 'must', swap: 'Elé kerül: {will}.',
            ask: 'Később lesz kötelező?',
            yes: ['You’ll have to pay a deposit.', 'Foglalót kell majd fizetned.'],
            no: ['must-pres', 'nem, már most kell', 'You have to pay now.', 'Most kell fizetned.'],
            why: 'A {will} után szótári alak kell, a {must} szónak viszont olyan nincs. Ezért itt is a {have to} segít ki.',
            test: ['Holnap várnod kell majd.', 'You’ll have to wait tomorrow.', 'You’ll must wait tomorrow.'] },
    },
};

// feltetelesek: ugyanaz a mondat haromszor, soronkent egy tipus
const If = (verb, cap, end, hu, tl) => Own([['Q', 'If I', 'ha én'], ['A', verb, cap, 1], ['D', 'early,', 'korán'], ['W', 'I', 'ki'], ...end], hu, tl);
const COND = [
    { id: 'if1', t: 'will', label: '1-es típus', sub: 'előttem', cell: { ...If('finish', 'sima jelen', [['F', 'will', 'jövő', 1], ['V', 'cook', 'alapalak']], 'Ha korán végzek, főzök.', Act('simple', 'will')),
        board: 'If I *finish*, I *will* cook', name: ['1-es típus: tényleg megtörténhet', 'First Conditional'], lesson: 'cond1', gram: 'c1', swap: 'Az {if} után sima jelen idő áll: {finish}. A {will} csak a mondat másik felébe kerül.',
        ask: 'Tényleg megtörténhet?',
        yes: ['If it rains, I’ll stay at home.', 'Ha esik, otthon maradok.'],
        no: ['if2', 'nem, csak elképzelem', 'If it rained, I’d stay at home.', 'Ha esne, otthon maradnék.'],
        why: 'Magyarul is jelen időt mondok: ha esik. Az {if} már megmondja, hogy ez még csak lehetőség, ezért mögé nem kell {will}.',
        test: ['Ha ráérek, felhívlak.', 'If I have time, I’ll call you.', 'If I will have time, I’ll call you.'] } },
    { id: 'if2', t: 'pres', label: '2-es típus', sub: 'nálam', cell: { ...If('finished', 'múlt idejű alak', [['F', 'would', '-na, -ne', 1], ['V', 'cook', 'alapalak']], 'Ha korán végeznék, főznék.', Act('simple', 'would')),
        board: 'If I *finished*, I *would* cook', name: ['2-es típus: csak elképzelem', 'Second Conditional'], lesson: 'cond1', gram: 'c2', swap: 'Két dolgot cserélek: {finish} helyett {finished}, és {will} helyett {would}.',
        ask: 'Csak elképzelem, most nincs így?',
        yes: ['If I had more money, I would travel.', 'Ha több pénzem lenne, utaznék.'],
        no: ['if1', 'nem, ez tényleg meglehet', 'If I get the job, I’ll travel.', 'Ha megkapom az állást, utazni fogok.'],
        why: 'Az alak múlt idejű, de a mostani helyzetről beszélek. Nem az időben lépek hátra, hanem a valóságtól. Magyarul ez a -na, -ne: utaznék.',
        test: ['Ha gazdag lennék, vennék egy hajót.', 'If I were rich, I would buy a boat.', 'If I am rich, I will buy a boat.'] } },
    { id: 'if3', t: 'past', label: '3-as típus', sub: 'mögöttem', cell: { ...If('had finished', 'had + 3. alak', [['F', 'would', 'volna', 1], ['H', 'have', 'megvan', 1], ['V', 'cooked', '3. alak', 1]], 'Ha korán végeztem volna, főztem volna.', Act('perf', 'would')),
        board: 'If I *had finished*, I *would have cooked*', name: ['3-as típus: ezen már nem változtatok', 'Third Conditional'], lesson: 'cond2', gram: 'c3', swap: 'Mindkét fél egy lépéssel hátrébb kerül: {had finished}, és {would have cooked}.',
        ask: 'Elmúlt, és már nem lehet rajta változtatni?',
        yes: ['If I had left earlier, I would have caught the train.', 'Ha korábban indultam volna, elértem volna a vonatot.'],
        no: ['if2', 'nem, a mostani helyzetet képzelem másképp', 'If I left now, I would catch the train.', 'Ha most indulnék, elérném a vonatot.'],
        why: 'Magyarul a volna szó mutatja, hogy nem így történt. Az angol két elemmel mondja: az egyik felében {had}, a másikban {would have}.',
        test: ['Ha tudtam volna, szóltam volna.', 'If I had known, I would have told you.', 'If I knew, I would tell you.'] } },
];

const Row = (id, label, src, make) => ({ id, label, cells: Object.fromEntries(['past', 'pres', 'will'].map(t => [t, make(src[t], t)])) });
// a tablaban a sorok sorrendje rogzitett; a tanar a sima igevel kezd (walk), onnan egy-egy hozzaadassal vagy cserevel jut tovabb
const TENSES = ['simple', 'cont', 'perf', 'pc'].map(a => Row(a, TITLE[a], TENSE[a], (c, t) => { const s = Act(a, t); return { ...FromEq(s), tl: { ...s, story: STORY[`${a}-${t}`] }, name: tenseName(s), ...c, ...WHEN[`${a}-${t}`] }; }));
export const TABLES = [
    Groups('szerk', 'A mondat felépítése', 'itt kezdd', STRUCTURE_GROUPS),
    Groups('alap', 'Alapok', 'A1', START_GROUPS),
    { id: 'ido', label: '12 igeidő', level: 'A1–B2', board: 'Csak kicserélek', walk: ['simple', 'cont', 'perf', 'pc'], partNames: ['Sima ige', 'Éppen folyik', 'Kész van', 'Egy ideje tart'], rows: TENSES },
    Groups('pass', 'Szenvedő', 'B1–B2', PASSIVE_GROUPS),
    Groups('caus', 'Műveltetés', 'B2', CAUSATIVE_GROUPS),
    { id: 'ha', label: 'Ha… (if)', level: 'B1–B2', board: 'Ha…', list: COND },
    { id: 'kulon', label: 'Külön esetek', level: 'A2–B1', board: 'Ezekre figyelek', walk: ['going', 'irr', 'state', 'can', 'must'],
        partNames: ['going to', 'Rendhagyó igék', 'Nincs -ing', 'Tudok', 'Kell'],
        rows: [['going', 'going to'], ['irr', 'rendhagyó ige'], ['state', 'nincs -ing'], ['can', 'tudok'], ['must', 'kell']].map(([id, label]) => Row(id, label, OTHER[id], c => c)) },
    Groups('par', 'Melyiket mondjam?', 'A2–B1', pairGroups(OTHER.going.will)),
    Groups('mondat', 'Mondatépítők', 'A1–B1', BUILD_GROUPS),
    Groups('b2', 'További B2', 'B2', B2_GROUPS),
    Groups('c1', 'C1 szint', 'C1', C1_GROUPS),
    Groups('keveres', 'Keverés', 'a végén', MIX_GROUPS),
];
const Entry = (tb, key, first) => { const [row, t] = key.split('-'); return { key, t, first, cell: tb.rows.find(r => r.id === row).cells[t] }; };
// a tanar utja egy tablan: { key, t, first, cell }
export function walkOf(tb) {
    if (tb.list) return tb.list.map((r, i) => ({ key: r.id, t: r.t, first: !i || !!tb.groups, cell: r.cell }));
    return tb.walk.flatMap(r => ['pres', 'past', 'will'].map((t, i) => Entry(tb, `${r}-${t}`, i === 0 || tb.id === 'ido')));
}
export const sentence = (c) => c.parts.map(p => p.x).join(' ').replace(/ ’/g, '’').replace(/([^.?!])$/, '$1.');

const BoardText = (c) => c.board || c.parts.filter(p => p.col !== 'R' || c.tl?.voice === 'caus' || c.to) // a targy csak ott kell, ahol az ige ele kerul
    .map(p => (p.on ? `*${p.x}*` : p.x)).join(' ').replace(/\* \*/g, ' ').replace(/ \*’/g, '*’');
// a tanar sora: elobb mit cserelek, aztan a dontő kerdes ket aggal es a miert; ugyanaz, ami a lapon is olvashato.
// big: a nagy tabla (js/tenseboard.js) maga tudja a mondatokat, oda csak jelek mennek: "#" a sor, "?" a kerdes, "+" es "-" a ket ag, "!" az angol nev, "~" az idohatarozok, "^" a szenvedo levezetese, ">>" a lanc: melyik szo milyen alakot ker
export function talkLine(entry, big = false) {
    const { cell: c, first } = entry, name = englishName(entry), warn = careOf(entry.key);
    const naming = name ? ` [[b:${big ? '!' + name : `*${name}*`}]] Angolul így hívják: {${name}.}` : '';
    const sign = SIGNS[entry.key], signs = sign ? ` [[b:${big ? `~${sign.title ? sign.title + '|' : ''}` : ''}${sign.words.join(', ')}]] ${signLine(sign)}` : '';
    const [row, t] = c.no[0].split('-'), other = c.use && (row === 'going' ? OTHER.going.pres : FromEq(Act(row, t)));   // a 12 igeidonel a kis tablara a masik alak is felkerul
    const board = big ? '[[b:#]]' : `${first || warn ? '[[clr]]' : ''}${c.from ? `[[b:${c.from}]]` : ''}[[b:${BoardText(c)}]]`;
    const note = c.irregular || c.form, aside = note ? ` [[b:${big && note.chain ? '>>' : note.board}]] ${big ? withNotes(note.text, `${sentence(c)} ${note.board}`) : note.text}` : '', use = c.use ? ` {${sentence(c)}} ${c.hu}${aside} ${c.use}` : '';
    const Aside = ({ board, text }) => ` [[clr]][[b:${board}]] ${big ? withNotes(text, board, true) : text}`, basics = basicsOf(entry.key).map(Aside).join('');
    const care = warn ? Aside(warn) : '', Mark = (big_, small) => (big ? `[[b:${big_}]]` : small);
    // a nagy tablan minden kimondott angol pelda is megjelenik; a szabaly utani resz tiszta helyre ir
    const rowText = sentence(c), Notes = (text, clean = '') => { const noted = big ? withNotes(text, rowText) : text; return noted === text ? text : clean + noted; };
    return `${entry.key === 'pass-pres' ? placeLine(big) : ''}${board}${big && entry.key === 'sincef' ? drawSpan(c.swap) : Notes(c.swap)}${movesLine(entry.key, big)}${use}${entry.key === 'simple-will' ? futureLine(big) : ''}${deriveLine(entry.key, big, rowText)} ${Mark('?', other ? `[[b:${BoardText(other)}]]` : '')}${c.ask} ${Mark('+', '')}Ha igen: {${c.yes[0]}} ${c.yes[1]} ${Mark('-', '')}Ha ${c.no[1]}: {${c.no[2]}} ${c.no[3]} ${Notes(c.why, '[[b:@]] ')}${basics}${care}${naming}${Notes(signs, ' [[b:@]]')}${entry.key === 'pc-pres' ? ` ${big ? '[[b:@]] ' : '[[clr]][[b:for + mennyi ideje]][[b:since + mikortól]] '}${big ? drawSpan(SPAN) : SPAN} ${Notes(SPAN_CARE, '[[b:@]] ')}` : ''}${c.three ? ' ' + threeLine(big) : ''}`;
}

// egy gyakorlohoz elobb a reszletesebb fulek cellait keressuk, az elso ketto csak akkor jon, ha mashol nincs rola szo
const FIRST = ['alap', 'szerk'];
const EXPLAINING = [...TABLES.filter(t => ![...FIRST, 'keveres'].includes(t.id)), ...FIRST.map(id => TABLES.find(t => t.id === id))];
// melyik cella magyarazza el a gyakorlo egy lepeset (data/course.js); '' = a nagy tablan meg nincs rola szo
export function boardKeyOf(stepId) {
    if (stepId === 'all') return walkOf(TABLES.find(t => t.id === 'keveres'))[0].key;
    return EXPLAINING.flatMap(walkOf).find(w => w.cell.lesson === stepId)?.key || '';
}

// egy cella a kulcsa szerint, es az a cella, amelyik a szabad gyakorlas egy temajat (data/gramgen.js) magyarazza
export const cellOf = (key) => TABLES.flatMap(walkOf).find(w => w.key === key);
export const boardKeyOfTopic = (gram) => (gram && EXPLAINING.flatMap(walkOf).find(w => w.cell.gram === gram)?.key) || '';
