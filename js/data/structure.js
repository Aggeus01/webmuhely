// Az angol mondatok felepitese (#/summary, elso ful): csak olvashato attekinto. Minden pont egy cellara visz a nagy tablan, ott magyaraz a tanar.
// Egy pont: [a cella kulcsa, felirat]. Egy kocsi: [szerep, szo, elmaradhat-e, a szerep neve, ha itt mas]. A **...** kozti resz felkover.
export const INTRO = [
    'Az angol nyelvben a szavak sorrendje alapvetően meghatározza a mondat jelentését és hangsúlyát. A magyar nyelvvel ellentétben nem helyezhetjük el szabadon a szavakat, mert egy rossz pozíció akár a mondat értelmét és a szavak jelentését is megváltoztathatja.',
    'A Londinium módszer első lépése, hogy megtanítja felismerni a mondatok típusait és azok logikus felépítését.',
];
export const INTRO_POINTS = [['wordo', 'Szórend']];

const MAIN = 'FŐIGE', MORE = 'BŐVÍTMÉNYEK';
export const SECTIONS = [
    { title: 'Kijelentő mondatok', points: [['alwhat', 'Kijelentő mondat'], ['alfront', 'Mi álljon a mondat elején?'], ['albook', 'BOOK: ige vagy főnév?']], blocks: [
        { train: [['who', 'We'], ['act', 'cook'], ['what', 'dinner', 1], ['more', 'every day', 1, MORE]], hu: 'Minden nap vacsorát főzünk.' },
        { text: 'A legfontosabb elem az **IGE**, vagyis maga a cselekvés. Az **ALANY** megmutatja, ki vagy mi végzi azt, a **TÁRGY** pedig azt, mire irányul a cselekvés.' },
        { text: 'Ha azt a mondatot szeretnénk lefordítani, hogy „Minden nap 06:00-kor kelek”, akkor alapesetben, a magyar mondattal ellentétben, az **I** személyes névmással kezdjük a mondatot, nem pedig az **Every day** kifejezéssel!' },
        { examples: [['I wake up at 06:00 every day.', 'Minden nap 06:00-kor kelek.'], ['Every day I wake up at 06:00.', 'MINDEN NAP 06:00-kor kelek.']] },
        { text: 'A szavak áthelyezése a mondat hangsúlyát is megváltoztathatja. Fontos továbbá, hogy egy szó, például a **BOOK**, lehet **IGE** (lefoglalni) vagy **FŐNÉV** (könyv) is, attól függően, milyen pozícióban szerepel a mondatban. Nekünk kell eldönteni, hogy melyik jelentést szeretnénk használni, és az alapján kell a mondatban a megfelelő pozícióba helyeznünk!' },
    ] },
    { title: 'Kérdő mondatok', points: [['alwh', 'Kifejtendő kérdés'], ['quest', 'Eldöntendő kérdés'], ['whoq', 'Who called you? Kérdés segédige nélkül']], blocks: [
        { text: 'A kérdések képzésében kiemelt szerepük van a **SEGÉDIGÉKNEK**. Két alapvető típust különböztetünk meg:' },
        { text: '**Kifejtendő kérdés:** kérdőszóval kezdődik, és részletesebb választ várunk.' },
        { train: [['ask', 'Why'], ['help', 'do'], ['who', 'you'], ['act', 'cook', 0, MAIN], ['what', 'dinner', 1], ['more', 'every day?', 1, MORE]], hu: 'Miért főzöl minden nap vacsorát?' },
        { text: '**Eldöntendő kérdés:** igen vagy nem választ várunk.' },
        { train: [['help', 'Do'], ['who', 'you'], ['act', 'cook', 1, MAIN], ['what', 'dinner', 1], ['more', 'every day?', 1, MORE]], hu: 'Főzöl minden nap vacsorát?' },
        { note: 'Ha az alanyra kérdezünk, nem kell új segédige: **Who called you?** Ki hívott téged?' },
    ] },
    { title: 'Tagadó mondatok', points: [['neg', 'Tagadó mondat'], ['alneg', 'Tagadás az am, is, are mellett']], blocks: [
        { train: [['who', 'We'], ['help', 'do'], ['not', 'not'], ['act', 'cook', 0, MAIN], ['what', 'dinner', 1], ['more', 'every day.', 1, MORE]], hu: 'Nem főzünk minden nap vacsorát.' },
        { text: 'A tagadásnál a **NOT** szóval tagadjuk az igét, amelynek helyes elhelyezéséhez **SEGÉDIGÉRE** van szükségünk. Mivel az angol mondatokban elhelyezett szavak nagyrészt a mögöttük levő szóra fejtenek ki hatást, nagyon fontos, hogy a tagadó szónak, vagyis a **NOT**-nak közvetlenül az ige előtt kell állnia, hogy a hatását ki tudja fejteni! Ehhez viszont egy kis „segítségre” van szükségünk, vagyis egy **SEGÉDIGE** hozza be a mondatszerkezetbe!' },
        { note: 'Ha a mondatban már van **am, is, are, can** vagy **will**, nem kell új segédige, a **NOT** ezek mögé kerül: **I am not tired.** Nem vagyok fáradt.' },
    ] },
    { title: 'Szenvedő szerkezetű mondatok', points: [['pass-pres', 'Szenvedő szerkezet']], blocks: [
        { text: 'A mondatok másik nagy csoportját a **SZENVEDŐ** szerkezetek alkotják, amelyek eltérő logika és szabályok szerint épülnek fel.' },
        { train: [['who', 'Dinner'], ['help', 'is', 0, 'BE'], ['act', 'cooked', 0, 'IGE 3. ALAKJA'], ['more', 'every day.', 1, MORE]], hu: 'Minden nap készül vacsora.' },
        { note: 'A vacsora eddig **TÁRGY** volt, most előrekerült, és **ALANY** lett belőle.' },
    ] },
];
export const CLOSING = ['A Londinium módszer lényege', 'Először értsd meg a mondat felépítését, ismerd fel az egyes elemek szerepét, és csak utána alkalmazd a szabályokat!', 'Ha megérted a szórendet, megérted az angol mondatok működését is.'];
