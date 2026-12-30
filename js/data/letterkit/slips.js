// Az összerakás lépés kérdései és tipikus rossz válaszai alapmondatonként. A rossz választ a jó mondatból képezzük:
// SLIPS: alapmondat -> [[mit cserélünk, mire, miért nem jó]…]; így egy szabály minden levélfajtában ugyanúgy működik.
import { plain } from './sentences.js';
import { GENRE_QUESTIONS, GENRE_SLIPS, GENRE_TITLES } from './genres/slips.js';

const ORDER = 'A kérdés már a mondat elején megtörtént. Utána sima szórend jön, do és does nélkül.';
const MADE = /^I had (.+?) (checked|cleaned)/;

export const QUESTIONS = {
    conn: 'Miről írok?', notice: 'Mit vettem észre?', checked: 'Kivel nézettem meg?', solved: 'Mit kérek, és mikorra?', still: 'Mit tettem már, és mi tart még most is?', told: 'Mit mondtak nekem?', comp: 'Milyen volt a többihez képest?',
    cond3: 'Mit tettem volna, ha tudom?', wonder: 'Hogyan kérek udvariasan?', cond2: 'Pontosan mit szeretnék?', look: 'Mi az utolsó mondat?', grat: 'Hogyan köszönöm meg?', thanks: 'Mivel kezdem?',
    like: 'Mit szeretnék?', group: 'Hányan leszünk?', interest: 'Miért érdekel?', tried: 'Mit próbáltam?', feel: 'Mit érzek, és miért?', sup: 'Hogyan mondom, hogy ez volt a legjobb?',
    tell: 'Hogyan kérdezek udvariasan?', possible: 'Hogyan kérdezem meg, hogy lehet-e?', way: 'Mire a legjobb?', used: 'Mi változott meg régen óta?', ifwere: 'Mit tennék a helyében?', whydont: 'Hogyan javasolok valamit?', cant: 'Hogyan mondom le?', ...GENRE_QUESTIONS,
};

const SLIPS = {
    conn: [[/ about /, ' ', 'Kimaradt az about. Írsz valamiről: a -ról, -ről ragot is kitesszük.'], [/ with /, ' ', 'Kimaradt a with. Magyarul a -val, -vel ragot is kitesszük: kapcsolatban valamivel.'], [/^(I am|I’m) writing/, 'I write', 'Most írod a levelet, éppen ezt csinálod. Ezért kell az am és az -ing.']],
    notice: [[/ had (not )?been /, ' had $1', 'Így ő csinált volna valamit. Vele történt, ezért kell a been.'], [/ had (not )?been /, ' had $1be ', 'A had a harmadik alakot kéri: be, was, been.']],
    checked: [[MADE, 'I $2 $1', 'Ez azt jelenti, hogy te magad csináltad. Mással csináltattad, ezért had, aztán a dolog.'], [MADE, 'I had $2 $1', 'Itt a sorrend dönt. Ha a harmadik alak rögtön a had után áll, te csináltad. Előbb a dolog kell.']],
    still: [[/(I am|I’m) still (\w+)ing/, 'I still $2', 'Ez most is tart. Ezért am és -ing kell.'], [/^(I have|I’ve) /, 'I had ', 'A had egy másik múltbeli dolog elé tenné. Itt a mostani eredmény számít, ezért have.']],
    solved: [[/could be/, 'could', 'Nem a dolog csinálja, hanem vele csinálják. Ezért kell a be.'], [/I would be/, 'I will be', 'Ez csak akkor lesz így, ha megteszik. Kérésnél hátralépsz egyet: would.']],
    told: [[/^I was told/, 'I told', 'Ez azt jelenti: én mondtam. Neked mondták, ezért kell a was.'], [/^I was told/, 'I was said', 'Ha ott van, kinek mondták, akkor tell kell, nem say. Annak a harmadik alakja told.']],
    comp: [[/ than /, ' as ', 'Ha a kettő különbözik, a mint angolul than. Az as akkor kell, ha egyformák.'], [/more (\w+) than/, '$1er than', 'Hosszú szó végére már nem fér -er. Ezért elé kerül a more.'], [/(\w+er) than/, 'more $1 than', 'Rövid szónál az -er már elég. A more csak a hosszú szavak elé kell.']],
    cond3: [[/^If I had known/, 'If I would have known', 'Az if mellé nem kerül would. Ott csak hátralépünk: had known.'], [/, I would have /, ', I had ', 'A másik felébe would have kell. Ez mondja azt, hogy végül nem így történt.']],
    wonder: [[/ if you could /, ' can you ', 'Nem kérdezel, csak gondolkodsz, ezért nincs fordított szórend. Az -e szócska: if you could.'], [/ if you could /, ' you could ', 'Kimaradt az if. Magyarul is ott van az -e: tudna-e.']],
    cond2: [[/I (would|’d) be|I’d be/, 'I will be', 'Az if mellett hátraléptél az időben, a másik fele is hátralép: would.'], [/^If /, 'When ', 'A when azt jelenti: amikor. Itt nem biztos, hogy megtörténik, ezért if.']],
    look: [[/to (\w+)ing/, 'to $1', 'A to itt a -ra, -re ragot adja: várok valamire. Utána -ing kell.'], [/forward to /, 'forward ', 'Kimaradt a to. Ez adja a -ra, -re ragot: várok valamire.']],
    grat: [[/ for /, ' about ', 'Hálás vagyok valamiért: az -ért itt for.'], [/gratitude/, 'grateful', 'A grateful azt jelenti: hálás. A hálát fejezed ki, az főnév: gratitude.']],
    thanks: [[/ for /, ' ', 'Kimaradt a for. Az angol valamiért mond köszönetet.'], [/^Thanks/, 'Thank', 'Egyedül mindig s-sel: Thanks. Ha s nélkül írod, kell mellé a you.']],
    like: [[/ like to /, ' like ', 'Két ige áll egymás mellett, ezért kell közéjük a to.'], [/^(I would|I’d) like/, 'I like', 'Az I like azt jelenti: szeretem. A szeretnék: I would like.']],
    group: [[/^There will be/, 'We will be', 'Az angol azt mondja: lesz ott belőlünk ennyi. Ezért there will be.'], [/ of us/, ' us', 'Ennyi közülünk: ezt a közül szót az of adja.']],
    interest: [[/interested/, 'interesting', 'Ez azt jelenti: érdekes vagyok. Téged érdekel, ezért -ed.'], [/ in /, ' for ', 'Az angol úgy mondja: érdekelve vagyok valamiben. Ezért in.']],
    tried: [[/ tried to /, ' tried ', 'Két ige áll egymás mellett, ezért kell közéjük a to.'], [/, but /, ', because ', 'A because okot mond: mert. Itt fordulat van: próbáltam, de nem sikerült. Az but.']],
    feel: [[/ because /, ' why ', 'A why kérdez: miért? Te az okot mondod: because.'], [/ very /, ' much ', 'Melléknév elé very kell. A much a mennyiséghez tartozik.']],
    sup: [[/the best/, 'best', 'A legjobbból csak egy van, ezért kell elé a the.'], [/the best/, 'the most good', 'A good rendhagyó: good, better, best.'],
        [/the longest/, 'longest', 'A leghosszabból csak egy van, ezért kell elé a the.'], [/the longest/, 'the most long', 'Rövid szó végére -est kerül. A most csak a hosszú szavak elé kell.']],
    tell: [[/tell me/, 'say me', 'Ha ott van, kinek, akkor tell kell, nem say.'], [/how much the rooms cost/, 'how much do the rooms cost', ORDER], [/how long a (\w+) is/, 'how long is a $1', ORDER], [/how much the food costs/, 'how much does the food cost', ORDER], [/what the working hours are/, 'what are the working hours', ORDER], [/when the next exam is/, 'when is the next exam', ORDER], [/when your train arrives/, 'when does your train arrive', ORDER]],
    possible: [[/^Is it/, 'It is', 'Így ez állítás. Kérdésben a két szó helyet cserél: Is it.'], [/possible to/, 'possible', 'Kimaradt a to. Ez kapcsolja hozzá, amit szeretnél.']],
    way: [[/the best way/, 'best way', 'A legjobbból csak egy van, ezért kell elé a the.'], [/way to /, 'way ', 'Kimaradt a to. Ez köti hozzá, mire jó.']],
    used: [[/used to be/, 'use to be', 'Ez régen volt, ezért múlt idő: used.'], [/crazy about /, 'crazy about the ', 'Általában beszélsz róla, nem egy bizonyosról, ezért nincs the.']],
    ifwere: [[/I were/, 'I am', 'Nem vagy ő, csak elképzeled. Ezért hátralépsz: were.'], [/I’d/, 'I’ll', 'Az első felében hátraléptél, a másik fele is hátralép: I’d, vagyis I would.']],
    whydont: [[/don’t (we|you)/, '$1 don’t', 'Ez kérdés alakú, ezért előbb a don’t jön, utána az, hogy ki.'], [/^Why don’t (we|you)/, 'Why not $1', 'Ha megmondod, ki csinálja, kell a don’t.']],
    cant: [[/can’t come/, 'can’t to come', 'A can után nincs to, rögtön az ige jön.'], [/ because /, ' so ', 'A so azt jelenti: ezért. Te az okot mondod: because.']],
    ...GENRE_SLIPS,
};

const HELLO = {
    unknown: [['Hi guys,', 'Ez barátoknak szól. Idegennek írsz, ott ez túl laza.'], ['Dear Sir and Madam,', 'Egy ember olvassa, csak nem tudod, férfi vagy nő. Ezért or: vagy.']],
    named: [['Dear Brown,', 'Kimaradt a Ms. Vezetéknév elé kell a megszólítás.'], ['Dear Sir or Madam,', 'Ez akkor jó, ha nem tudod a nevét. Itt tudod: Ms Brown.']],
    friend: [['Dear Sir or Madam,', 'Ez idegennek szól. A barátodat a keresztnevén szólítod.'], ['Hi Mr Tom,', 'A Mr vezetéknévvel jár. Barátnak elég: Hi Tom.']],
};
const BYE = {
    unknown: [['Your faithfully,', 'Kimaradt az s. A yours azt jelenti: az Öné.'], ['Yours sincerely,', 'Ez akkor jó, ha név szerint szólítottad meg. A Sir or Madam párja a faithfully.']],
    named: [['Your sincerely,', 'Kimaradt az s. A yours azt jelenti: az Öné.'], ['Yours faithfully,', 'Ez a Sir or Madam párja. Névvel szólítottad meg, ezért sincerely.']],
    friend: [['Yours faithfully,', 'Ez idegennek szól. Barátnak ez túl hideg.'], ['Best wish,', 'Többet kívánsz, nem egyet: wishes.']],
};

const wrongOf = ([id, en]) => {
    const good = plain(en);
    return SLIPS[id].filter(([find]) => find.test(good)).slice(0, 2).map(([find, to, why]) => [good.replace(find, to), why]);
};
// a levél összerakása soronként: [kérdés, [[rossz válasz, miért]…]]
const TITLE = (type) => [['Dear Sir or Madam,', 'Ez nem levél, ezért nincs megszólítás. Cím kell.'], [GENRE_TITLES[type.who], 'Ebből nem derül ki, miről szól. A cím a témát mutatja meg.']];
export const buildOf = (type) => (GENRE_TITLES[type.who] ? [['Milyen cím illik rá?', TITLE(type)], ...type.lines.map(l => [QUESTIONS[l[0]], wrongOf(l)])] : [['Hogyan szólítom meg?', HELLO[type.who]], ...type.lines.map(l => [QUESTIONS[l[0]], wrongOf(l)]), ['Hogyan köszönök el?', BYE[type.who]]]);
