// Mondatgepek: gombokkal atvalthato mondat. groups: a gombsorok; make(valasztas) -> [angol, magyar], *szo* = kiemeles.
import { capitalize } from '../../util.js';
const WHO = ['I', 'you', 'she', 'we', 'they'];
const FORM = ['Állítás', 'Tagadás', 'Kérdés'];
const HAS = [0, 0, 1, 0, 0];
const be = (w) => (w === 0 ? 'am' : w === 2 ? 'is' : 'are');
const was = (w) => (w === 0 || w === 2 ? 'was' : 'were');
const have = (w) => (HAS[w] ? 'has' : 'have');
// segedige + maradek: allitas, tagadas, kerdes. neg: a tagado alak
const Aux = (w, f, aux, neg, rest) => f === 2 ? `*${capitalize(aux)}* ${WHO[w]} ${rest}?` : `${capitalize(WHO[w])} *${f ? neg : aux}* ${rest}.`;
const N = { am: '’m not', is: 'isn’t', are: 'aren’t', was: 'wasn’t', were: 'weren’t', have: 'haven’t', has: 'hasn’t', had: 'hadn’t', will: 'won’t', can: 'can’t', would: 'wouldn’t' };
const A = (w, f, aux, rest) => Aux(w, f, aux, N[aux], rest).replace(' *’m not*', '*’m not*');
// magyar mondat: szemelyenkent ragozott alak, tagadas, kerdes
const PRON = ['', '', 'Ő ', '', 'Ők '];
const Hu = (w, f, verb, pre = '', post = '') => {
    const core = `${pre}${f === 1 ? 'nem ' : ''}${verb}${post}`;
    return capitalize(`${PRON[w]}${core}`) + (f === 2 ? '?' : '.');
};
const FOZ = ['főzök', 'főzöl', 'főz', 'főzünk', 'főznek'];
const FOZT = ['főztem', 'főztél', 'főzött', 'főztünk', 'főztek'];
const MENT = ['mentem', 'mentél', 'ment', 'mentünk', 'mentek'];
const FOG = ['fogok', 'fogsz', 'fog', 'fogunk', 'fognak'];
const TUD = ['tudok', 'tudsz', 'tud', 'tudunk', 'tudnak'];
const VARO = ['várok', 'vársz', 'vár', 'várunk', 'várnak'];
const T = (rows) => (s) => s.reduce((a, k) => a[k], rows); // egyszeru tablazat: rows[elso][masodik]...

export const MACHINES = {
    ps: { groups: [WHO, FORM], start: [2, 0], make: ([w, f]) => {
        const s = w === 2;
        const en = f === 0 ? `${capitalize(WHO[w])} cook${s ? '*s*' : ''}.` : Aux(w, f, s ? 'does' : 'do', s ? 'doesn’t' : 'don’t', 'cook');
        return [en, Hu(w, f, FOZ[w])];
    } },
    be: { groups: [WHO, FORM], start: [2, 0], make: ([w, f]) => {
        const v = [['Fáradt vagyok', 'Fáradt vagy', 'Ő fáradt', 'Fáradtak vagyunk', 'Ők fáradtak'], ['Nem vagyok fáradt', 'Nem vagy fáradt', 'Ő nem fáradt', 'Nem vagyunk fáradtak', 'Ők nem fáradtak']][f === 1 ? 1 : 0][w];
        return [A(w, f, be(w), 'tired'), v + (f === 2 ? '?' : '.')];
    } },
    this: { groups: [['Közel', 'Távol'], ['Egy', 'Több']], start: [0, 0], make: T([
        [['*This* shoe is new.', 'Ez a cipő új.'], ['*These* shoes are new.', 'Ezek a cipők újak.']],
        [['*That* shoe is new.', 'Az a cipő új.'], ['*Those* shoes are new.', 'Azok a cipők újak.']]]) },
    havegot: { groups: [WHO, FORM], start: [0, 0], make: ([w, f]) => {
        const k = ['kutyám', 'kutyád', 'kutyája', 'kutyánk', 'kutyájuk'][w];
        return [A(w, f, have(w), 'got a dog'), `${f === 1 ? 'Nincs' : 'Van'} ${k}${f === 2 ? '?' : '.'}`];
    } },
    articles: { groups: [['Új szereplő', 'Már ismerjük', 'Általában'], ['kutya', 'alma']], start: [0, 0], make: T([
        [['I saw *a* dog.', 'Láttam egy kutyát.'], ['I saw *an* apple.', 'Láttam egy almát.']],
        [['*The* dog was cute.', 'A kutya aranyos volt.'], ['*The* apple was sweet.', 'Az alma édes volt.']],
        [['I like dogs.', 'Szeretem a kutyákat (mindet).'], ['I like apples.', 'Szeretem az almát (általában).']]]) },
    pc: { groups: [['Szokás', 'Most, éppen'], WHO, FORM], start: [1, 0, 0], make: ([t, w, f]) => {
        const hu = Hu(w, f, FOZ[w]) + (t ? ' (most, éppen)' : ' (szokásból)');
        return t ? [A(w, f, be(w), 'cook*ing*'), hu] : [MACHINES.ps.make([w, f])[0], hu];
    } },
    someany: { groups: [['alma (számolható)', 'víz (nem számolható)'], ['Van', 'Nincs', 'Van?', 'Sok van', 'Mennyi?']], start: [0, 0], make: T([
        [['I’ve got *some* apples.', 'Van néhány almám.'], ['I haven’t got *any* apples.', 'Nincs almám.'], ['Have you got *any* apples?', 'Van almád?'], ['I’ve got *a lot of* apples.', 'Sok almám van.'], ['How *many* apples have you got?', 'Hány almád van?']],
        [['I’ve got *some* water.', 'Van egy kis vizem.'], ['I haven’t got *any* water.', 'Nincs vizem.'], ['Have you got *any* water?', 'Van vized?'], ['I’ve got *a lot of* water.', 'Sok vizem van.'], ['How *much* water have you got?', 'Mennyi vized van?']]]) },
    can: { groups: [WHO, FORM], start: [2, 0], make: ([w, f]) => [A(w, f, 'can', 'cook'), Hu(w, f, `${TUD[w]} főzni`)] },
    prep: { groups: [['óra', 'nap', 'hónap', 'évszak', 'év', 'szülinap']], start: [0], make: T([
        ['We meet *at* seven.', 'Hétkor találkozunk. (egy pont)'], ['We meet *on* Monday.', 'Hétfőn találkozunk. (egy nap)'], ['We meet *in* May.', 'Májusban találkozunk. (nagy idő)'],
        ['We meet *in* summer.', 'Nyáron találkozunk. (nagy idő)'], ['We met *in* 2025.', '2025-ben találkoztunk. (nagy idő)'], ['We meet *on* my birthday.', 'A születésnapomon találkozunk. (egy nap)']]) },

    past: { groups: [WHO, FORM], start: [0, 0], make: ([w, f]) => [
        f === 0 ? `${capitalize(WHO[w])} *went* home.` : Aux(w, f, 'did', 'didn’t', 'go home'),
        f === 1 ? Hu(w, 1, MENT[w], '', ' haza') : Hu(w, f, 'haza' + MENT[w])] },
    pastc: { groups: [WHO, FORM], start: [0, 0], make: ([w, f]) => [A(w, f, was(w), 'cook*ing*'), Hu(w, f, FOZT[w], 'éppen ')] },
    future: { groups: [['Most döntöm el', 'Kész terv'], WHO, FORM], start: [0, 0, 0], make: ([t, w, f]) => [
        t ? A(w, f, be(w), '*going to* cook') : A(w, f, 'will', 'cook'),
        (f === 1 ? Hu(w, 1, `${FOG[w]} főzni`) : Hu(w, f, `főzni ${FOG[w]}`)) + (t ? ' (már eltervezve)' : ' (most dőlt el)')] },
    comp: { groups: [['tall', 'cheap', 'beautiful', 'good', 'bad'], ['alap', '-abb', 'leg-', 'mint te', 'olyan, mint te']], start: [0, 1], make: ([a, d]) => {
        const [x, c, s, h, hc] = [['tall', 'tall*er*', 'tall*est*', 'magas', 'magasabb'], ['cheap', 'cheap*er*', 'cheap*est*', 'olcsó', 'olcsóbb'], ['beautiful', '*more* beautiful', '*most* beautiful', 'szép', 'szebb'], ['good', '*better*', '*best*', 'jó', 'jobb'], ['bad', '*worse*', '*worst*', 'rossz', 'rosszabb']][a];
        if (a === 1) return [[`This is ${x}.`, `Ez ${h}.`], [`This is ${c}.`, `Ez ${hc}.`], [`This is the ${s}.`, `Ez a leg${hc}.`], [`This is ${c} *than* that.`, `Ez ${hc}, mint az.`], [`This is *as* ${x} *as* that.`, `Ez olyan ${h}, mint az.`]][d];
        return [[`She is ${x}.`, `Ő ${h}.`], [`She is ${c}.`, `Ő ${hc}.`], [`She is the ${s}.`, `Ő a leg${hc}.`], [`She is ${c} *than* you.`, `Ő ${hc}, mint te.`], [`She is *as* ${x} *as* you.`, `Ő olyan ${h}, mint te.`]][d];
    } },
    must: { groups: [['Kötelező', 'Tilos', 'Nem muszáj', 'Tegnap kellett']], start: [1], make: T([
        ['You *have to* stay.', 'Maradnod kell.'], ['You *mustn’t* stay.', 'Tilos maradnod!'], ['You *don’t have to* stay.', 'Nem muszáj maradnod. (ahogy akarod)'], ['You *had to* stay.', 'Maradnod kellett.']]) },
    linking: { groups: [['mert', 'ezért', 'de', 'bár', 'amikor']], start: [0], make: T([
        ['I went to bed *because* I was tired.', 'Lefeküdtem, mert fáradt voltam.'], ['I was tired, *so* I went to bed.', 'Fáradt voltam, ezért lefeküdtem.'], ['I was tired, *but* I didn’t go to bed.', 'Fáradt voltam, de nem feküdtem le.'],
        ['*Although* I was tired, I didn’t go to bed.', 'Bár fáradt voltam, nem feküdtem le.'], ['I went to bed *when* I got home.', 'Lefeküdtem, amikor hazaértem.']]) },
    tofor: { groups: [['kenyeret venni', 'egy sétára', 'a barátommal találkozni', 'egy kávéra']], start: [0], make: T([
        ['I went out *to* buy bread.', 'Kimentem kenyeret venni. (cselekvés)'], ['I went out *for* a walk.', 'Kimentem egy sétára. (dolog)'], ['I went out *to* meet my friend.', 'Kimentem találkozni a barátommal. (cselekvés)'], ['I went out *for* a coffee.', 'Kimentem egy kávéra. (dolog)']]) },
    domake: { groups: [['torta', 'házi', 'hiba', 'mosogatás', 'döntés', 'sport']], start: [0], make: T([
        ['I *make* a cake.', 'Tortát sütök. (lesz belőle valami)'], ['I *do* my homework.', 'Megírom a házimat. (elvégzem)'], ['I *make* a mistake.', 'Hibázom. (lesz egy hiba)'],
        ['I *do* the dishes.', 'Elmosogatok. (elvégzem)'], ['I *make* a decision.', 'Döntést hozok. (lesz egy döntés)'], ['I *do* sport.', 'Sportolok. (elvégzem)']]) },
    gerund: { groups: [['want', 'decide', 'hope', 'enjoy', 'finish', 'be interested in']], start: [0], make: T([
        ['I want *to learn*.', 'Tanulni akarok.'], ['I decided *to learn*.', 'Elhatároztam, hogy tanulok.'], ['I hope *to learn* a lot.', 'Remélem, sokat tanulok.'],
        ['I enjoy *learning*.', 'Élvezem a tanulást.'], ['I finished *learning*.', 'Befejeztem a tanulást.'], ['I’m interested in *learning*.', 'Érdekel a tanulás.']]) },

    pp: { groups: [['Most számít', 'Lezárt múlt'], WHO, FORM], start: [0, 0, 0], make: ([t, w, f]) => {
        const v = ['ettem', 'ettél', 'evett', 'ettünk', 'ettek'][w];
        if (!t) return [A(w, f, have(w), 'eaten'), f === 2 ? Hu(w, 2, v, '', ' már') : Hu(w, f, v, f ? 'még ' : 'már ')];
        return [f === 0 ? `${capitalize(WHO[w])} *ate* at two.` : Aux(w, f, 'did', 'didn’t', 'eat at two'), Hu(w, f, v, 'kettőkor ')];
    } },
    ppc: { groups: [WHO, FORM.slice(0, 1).concat(FORM[2]), ['egy órája', 'reggel óta']], start: [0, 0, 0], make: ([w, f, k]) => [
        A(w, f ? 2 : 0, have(w), `*been* wait*ing* ${['for an hour', 'since this morning'][k]}`), Hu(w, f ? 2 : 0, VARO[w], ['egy órája ', 'reggel óta '][k])] },
    pastp: { groups: [['Előbb elment', 'Akkor ment el']], start: [0], make: T([
        ['When I arrived, the train *had left*.', 'Mire odaértem, a vonat már elment. (lekésted)'], ['When I arrived, the train *left*.', 'Amikor odaértem, a vonat elindult. (az orrod előtt)']]) },
    usedto: { groups: [WHO, FORM], start: [2, 0], make: ([w, f]) => [
        f === 0 ? `${capitalize(WHO[w])} *used to* smoke.` : Aux(w, f, 'did', 'didn’t', '*use to* smoke'),
        Hu(w, f, ['dohányoztam', 'dohányoztál', 'dohányzott', 'dohányoztunk', 'dohányoztak'][w], 'régen ')] },
    cond1: { groups: [['Mindig igaz', 'Lehet', 'Csak álom'], ['eső', 'pénz']], start: [1, 0], make: T([
        [['If it *rains*, the street *gets* wet.', 'Ha esik, vizes lesz az utca. (mindig)'], ['If you *have* money, you *can* buy things.', 'Ha van pénzed, tudsz vásárolni. (mindig)']],
        [['If it *rains*, I’*ll* stay at home.', 'Ha esik, otthon maradok. (lehet)'], ['If I *have* money, I’*ll* buy a car.', 'Ha lesz pénzem, veszek egy autót. (lehet)']],
        [['If it *rained*, I *would* stay at home.', 'Ha esne, otthon maradnék. (de nem esik)'], ['If I *had* money, I *would* buy a car.', 'Ha lenne pénzem, vennék egy autót. (de nincs)']]]) },
    relative: { groups: [['ember', 'dolog', 'hely', 'akinek a']], start: [0], make: T([
        ['the man *who* helped me', 'a férfi, aki segített nekem'], ['the book *which* I read', 'a könyv, amit olvastam (that is jó)'], ['the house *where* I was born', 'a ház, ahol születtem'], ['the girl *whose* father is a pilot', 'a lány, akinek az apja pilóta']]) },
    passive: { groups: [['ma', 'tegnap', 'már kész', 'holnap'], FORM], start: [1, 0], make: ([t, f]) => {
        const en = [['The letter *is* sent today.', 'The letter *isn’t* sent today.', '*Is* the letter sent today?'], ['The letter *was* sent yesterday.', 'The letter *wasn’t* sent yesterday.', '*Was* the letter sent yesterday?'],
            ['The letter *has been* sent.', 'The letter *hasn’t been* sent.', '*Has* the letter *been* sent?'], ['The letter *will be* sent tomorrow.', 'The letter *won’t be* sent tomorrow.', '*Will* the letter *be* sent tomorrow?']][t][f];
        const hu = [['Ma küldik el a levelet.', 'Ma nem küldik el a levelet.', 'Ma küldik el a levelet?'], ['Tegnap küldték el a levelet.', 'Tegnap nem küldték el a levelet.', 'Tegnap küldték el a levelet?'],
            ['A levelet már elküldték.', 'A levelet még nem küldték el.', 'Elküldték már a levelet?'], ['Holnap fogják elküldeni a levelet.', 'Holnap nem fogják elküldeni a levelet.', 'Holnap fogják elküldeni a levelet?']][t][f];
        return [en, hu];
    } },
    reported: { groups: [['Ő mondja', 'Te továbbadod'], ['jelen', 'múlt', 'jövő', 'kérdés']], start: [0, 0], make: T([
        [['“I *am* tired.”', '„Fáradt vagyok.”'], ['“I *saw* the film.”', '„Láttam a filmet.”'], ['“I *will* come.”', '„Jönni fogok.”'], ['“Where *do you live*?”', '„Hol laksz?”']],
        [['She said she *was* tired.', 'Azt mondta, hogy fáradt.'], ['She said she *had seen* the film.', 'Azt mondta, hogy látta a filmet.'], ['She said she *would* come.', 'Azt mondta, hogy jönni fog.'], ['She asked where *I lived*.', 'Megkérdezte, hol lakom.']]]) },

    cond2: { groups: [['Akkor (régen)', 'Most'], ['tanulás', 'munka']], start: [0, 0], make: T([
        [['If I *had studied*, I *would have passed*.', 'Ha tanultam volna, átmentem volna.'], ['If I *had taken* the job, I *would have moved* to London.', 'Ha elfogadtam volna az állást, Londonba költöztem volna.']],
        [['If I *had studied*, I *would be* a doctor now.', 'Ha tanultam volna, most orvos lennék.'], ['If I *had taken* the job, I *would be* rich now.', 'Ha elfogadtam volna az állást, most gazdag lennék.']]]) },
    wish: { groups: [['Most vágyom rá', 'Megbántam', 'Idegesít']], start: [0], make: T([
        ['I wish I *had* more time.', 'Bárcsak több időm lenne! (most nincs)'], ['I wish I *hadn’t said* that.', 'Bárcsak ne mondtam volna azt! (múlt)'], ['I wish you *would* stop talking.', 'Bárcsak abbahagynád a beszédet! (idegesít)']]) },
    modals: { groups: [['Biztosan', 'Talán', 'Lehetetlen'], ['most', 'múlt']], start: [0, 0], make: T([
        [['He *must* be at home.', 'Biztosan otthon van.'], ['He *must have been* at home.', 'Biztosan otthon volt.']],
        [['He *might* be at home.', 'Lehet, hogy otthon van.'], ['He *might have been* at home.', 'Lehet, hogy otthon volt.']],
        [['He *can’t* be at home.', 'Az nem lehet, hogy otthon van.'], ['He *can’t have been* at home.', 'Az nem lehet, hogy otthon volt.']]]) },
    future2: { groups: [['Éppen zajlik majd', 'Addigra kész'], FORM], start: [0, 0], make: T([
        [['At six I’*ll be* cook*ing*.', 'Hatkor éppen főzni fogok.'], ['At six I *won’t be* cook*ing*.', 'Hatkor nem fogok főzni.'], ['*Will* you *be* cook*ing* at six?', 'Hatkor főzni fogsz?']],
        [['By six I’*ll have cooked* dinner.', 'Hatra megfőzöm a vacsorát.'], ['By six I *won’t have cooked* dinner.', 'Hatra nem leszek kész a vacsorával.'], ['*Will* you *have cooked* dinner by six?', 'Hatra megfőzöd a vacsorát?']]]) },
    caus: { groups: [['Én magam', 'Mással'], ['haj', 'autó', 'ház']], start: [1, 0], make: T([
        [['I cut my hair.', 'Levágtam a hajam. (én, ollóval)'], ['I repaired my car.', 'Megjavítottam az autómat.'], ['I painted my house.', 'Kifestettem a házamat.']],
        [['I *had* my hair *cut*.', 'Levágattam a hajam. (a fodrásszal)'], ['I *had* my car *repaired*.', 'Megjavíttattam az autómat.'], ['I *had* my house *painted*.', 'Kifestettem a házamat valakivel.']]]) },
    order: { groups: [['szokás', 'most', 'tegnap', 'már kész', 'holnap'], ['Állítás', 'Kérdés']], start: [2, 0], make: T([
        [['She calls me every day.', 'Minden nap felhív.'], ['*Does* she call you every day?', 'Minden nap felhív?']],
        [['She *is* calling me now.', 'Most hív.'], ['*Is* she calling you now?', 'Most hív?']],
        [['She called me yesterday.', 'Tegnap felhívott.'], ['*Did* she call you yesterday?', 'Felhívott tegnap?']],
        [['She *has* called me.', 'Már felhívott.'], ['*Has* she called you?', 'Felhívott már?']],
        [['She *will* call me tomorrow.', 'Holnap felhív.'], ['*Will* she call you tomorrow?', 'Holnap felhív?']]]) },
    inversion: { groups: [['Egyszerűen', 'Reflektorral'], ['soha', 'ritkán', 'nemcsak']], start: [1, 0], make: T([
        [['I have never seen this.', 'Soha nem láttam ilyet.'], ['We rarely see this.', 'Ritkán látunk ilyet.'], ['He lied and he also stole.', 'Hazudott, és lopott is.']],
        [['*Never have I* seen this.', 'Soha nem láttam még ilyet!'], ['*Rarely do we* see this.', 'Ritkán látni ilyet!'], ['*Not only did he* lie, but he also stole.', 'Nemcsak hazudott, hanem lopott is!']]]) },
    all: { groups: [['szokás', 'most', 'tegnap', 'akkor éppen', 'kész', 'előbb kész', 'holnap', 'ha lenne']], start: [1], make: T([
        ['I *cook*.', 'Főzök. (szokásból)'], ['I *am cooking*.', 'Éppen főzök.'], ['I *cooked*.', 'Főztem. (tegnap)'], ['I *was cooking*.', 'Éppen főztem. (akkor)'],
        ['I *have cooked*.', 'Megfőztem. (és most kész)'], ['I *had cooked*.', 'Már megfőztem. (mire megjöttek)'], ['I *will cook*.', 'Főzni fogok.'], ['I *would cook*.', 'Főznék. (ha lenne időm)']]) },
};
