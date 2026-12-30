// Hogyan épül fel egy alapmondat darabonként: a tanár ezt mondja, miután elmagyarázta, miért kell a mondat (why_*.js).
// Egy darab: [amit mond, ami eközben a lapra kerül]. A darabok a sor […] közti szavaiból (w) készülnek, így bármilyen témával jók.
// A {…} részeket angolul mondja. A lapra csak az kerülhet, ami épp el is hangzik.
const past = (was) => (was === 'were' ? '{are} helyett {were}' : '{is} helyett {was}');
const isIng = (text) => /^\w+ing\b/i.test(text);

export const PIECES = {
    conn: (w, { friend }) => (friend ? [
        ['Most írod, éppen ezt csinálod, ezért folyamatos jelen: {I’m writing}. Barátnak rövidítve.', 'I’m writing'],
        [`Miről? {About ${w[0]}}. Magyarul ragot tennél a szó végére, az angol elé teszi, hogy {about}.`, `about [${w[0]}]`],
        [`De melyikről? {I ${w[1]} ${w[2]}}. Kimondod, mikor volt, ezért sima múlt kell.`, `I [${w[1]}] [${w[2]}].`],
        ['Három helyet cserélsz: miről írsz, mit csináltál, és mikor.'],
    ] : [
        ['Most írod, éppen ezt csinálod, ezért folyamatos jelen: {I am writing to you}.', 'I am writing to you'],
        [`Mivel kapcsolatban? {In connection with ${w[0]}}. Magyarul ragot tennél a szó végére, az angol elé teszi, hogy {with}.`, `in connection with [${w[0]}]`],
        [`De melyikkel? {I ${w[1]} ${w[2]}}. Kimondod, mikor volt, ezért sima múlt kell.`, `I [${w[1]}] [${w[2]}].`],
        ['Három helyet cserélsz: mi az a dolog, mit csináltál vele, és mikor.'],
    ]),
    notice: (w, { en }) => {
        const start = en.match(/^When I (opened|arrived at)/)[0], had = en.includes('had not been') ? 'had not been' : 'had been';
        return [
            [`Előbb azt mondod meg, mikor vetted észre: {${start} ${w[0]}}.`, `${start} [${w[0]}],`],
            ['Aztán jön, hogy észrevettem: {I noticed that}.', 'I noticed that'],
            [`És mit? {${w[1]} ${had} ${w[2]}}. Ez már előbb megtörtént, te csak később láttad meg. Ami előbb volt, az egy lépéssel hátrébb áll, ezért {had}.`, `[${w[1]}] ${had} [${w[2]}].`],
            ['A {been} azért kell, mert nem ő csinálta, hanem vele történt. Ez a szenvedő.'],
            [`Három helyet cserélsz: ${start.endsWith('at') ? 'hová értél' : 'mit nyitottál ki'}, mi az a dolog, és mi történt vele.`],
        ];
    },
    checked: (w) => [
        [`Nem te nézted meg, hanem mással nézetted meg. Ezért {I had it checked}: előbb a dolog, és csak utána a harmadik alak.`, `I had [${w[0]}] [${w[1]}]`],
        [`Hol? {${w[2]}}.`, `[${w[2]}],`],
        [`De nem segített: {but ${w[3]}}.`, `but [${w[3]}].`],
        ['Ez a műveltetés. Csak akkor írd bele, ha tényleg mással csináltattál meg valamit.'],
    ],
    still: (w, { friend }) => {
        const have = friend ? 'I’ve' : 'I have', am = friend ? 'I’m' : 'I am';
        return [
            [`Az első fele már megvan, az eredménye számít: {${have} ${w[0]}}. Ezért {have}, és a harmadik alak.`, `${have} [${w[0]}],`],
            [`A másik fele viszont most is tart: {but ${am} still ${w[1]}}. A még mindig a {still}, és ami tart, az {ing} végződést kap.`, `but ${am} still [${w[1]}].`],
            ['Két helyet cserélsz: mi van már meg, és mi tart még most is.'],
        ];
    },
    told: (w, { en }) => {
        const was = en.includes('] were [') ? 'were' : 'was';
        return [
            ['Hogy ki mondta, az nem fontos, ezért magaddal kezded: {I was told that}. Azt mondták nekem. Ha csak {I told} áll ott, akkor te mondtad valakinek.', 'I was told that'],
            [`Mit mondtak? {${w[0]} ${was} ${w[1]}}. Akkor mondták, nem most, ezért hátralép egyet: ${past(was)}.`, `[${w[0]}] ${was} [${w[1]}].`],
            ['Két helyet cserélsz: miről beszéltek, és mit mondtak róla.'],
        ];
    },
    comp: (w, { en }) => {
        const was = en.includes('] were [') ? 'were' : 'was', long = w[1].startsWith('more ');
        return [
            [`Két dolgot mérsz össze: {${w[0]} ${was} ${w[1]} than ${w[2]}}. A mint itt {than}.`, `[${w[0]}] ${was} [${w[1]}] than [${w[2]}],`],
            [long ? `Hosszú szó végére már nem fér semmi, ezért kerül elé, hogy {more}: {${w[1]}}.` : `Rövid szó végére {er} kerül: {${w[1]}}. A {more} itt már sok lenne.`],
            [`És mi lett belőle? {So I ${w[3]}}. A {so} azt jelenti: ezért.`, `so I [${w[3]}].`],
            ['Azt cseréled, mit mivel mérsz össze, milyen volt, és mi lett belőle.'],
        ];
    },
    cond3: (w) => [
        [`Akkor nem tudtál róla, és ezen már nem lehet változtatni. Ezért kettőt lépsz hátra: {If I had known about ${w[0]}}.`, `If I had known about [${w[0]}],`],
        [`És mit tettél volna? {I would have ${w[1]}}. A {would have} mondja meg, hogy végül nem így lett. Utána a harmadik alak jön.`, `I would have [${w[1]}].`],
        ['Ez a 3-as {if} mondat. Két helyet cserélsz: miről nem tudtál, és mit tettél volna.'],
    ],
    wonder: (w) => [
        ['Azon gondolkodtam: {I was wondering}. Nem parancsolsz, csak hangosan gondolkodsz, ettől udvarias.', 'I was wondering'],
        ['Hogy tudna-e: {if you could}. Az {if} itt nem feltétel, hanem az a kis kérdő szócska: tudna-e.', 'if you could'],
        [`És amit kérsz: {${w[0]}}. A {could} után az ige alapalakban marad.`, `[${w[0]}].`],
        ['Csak a végét cseréled: mit kérsz.'],
    ],
    cond2: (w, { friend }) => [
        [`Nem biztos, hogy megtörténik, ezért egyet hátralépsz, múlt időbe: {If you ${w[0]}}.`, `If you [${w[0]}],`],
        friend ? ['A másik fele is hátralép: {I’d be very happy}. Nagyon örülnék. Az {I’d} itt az {I would} rövidítése.', 'I’d be very happy.']
            : ['A másik fele is hátralép: {I would be very grateful}. Nagyon hálás lennék. Így kérés lesz belőle, nem parancs.', 'I would be very grateful.'],
        [`Ez a 2-es {if} mondat. Egy helyet cserélsz: ${friend ? 'minek örülnél' : 'mit tegyenek meg érted'}.`],
    ],
    solved: (w) => [
        ['Hálás lennék, ha: {I would be grateful if}.', 'I would be grateful if'],
        [`Ha mi történne? {${w[0]} could be ${w[1]}}. Mindegy, melyikük intézi el, ezért szenvedő: {could be}, és a harmadik alak.`, `[${w[0]}] could be [${w[1]}].`],
        ['Két helyet cserélsz: mire van szükséged, és mi történjen vele.'],
    ],
    look: (w, { friend }) => {
        const mark = friend ? '!' : '.';
        return [
            ['Előre nézek valamire, vagyis várom: {I look forward to}.', 'I look forward to'],
            [`Mit vársz? {${w[0]}${mark}} Itt a {to} után egy dolog neve áll, ezért kap az ige {ing} végződést.`, `[${w[0]}]${mark}`],
        ];
    },
    grat: (w) => [
        ['Szeretném kifejezni: {I would like to express}. A {would} teszi udvariassá.', 'I would like to express'],
        ['Őszinte hálámat: {my sincere gratitude}. Itt főnév kell, mert a hálát fejezed ki. A {grateful} azt jelentené: hálás.', 'my sincere gratitude'],
        [`Valamiért: {for ${w[0]}}. A {for} mondja meg, miért vagy hálás.`, `for [${w[0]}].`],
        ['Csak a végét cseréled: mit köszönsz meg.'],
    ],
    thanks: (w) => [
        [`Köszi valamiért: {Thanks for ${w[0]}}. A {for} mindig kell, mert valamiért mondasz köszönetet.`, `Thanks for [${w[0]}].`],
        ['Csak azt cseréled, mit köszönsz meg.'],
    ],
    like: (w, { friend }) => {
        const would = friend ? 'I’d like to' : 'I would like to';
        return [
            [`Szeretném: {${would}}. Az {I want} követelőző lenne, a {would} teszi udvariassá.`, would],
            [`Mit szeretnél? {${w[0]}}. A {to} után az ige alapalakja jön.`, `[${w[0]}].`],
            ['Csak a végét cseréled: mit szeretnél.'],
        ];
    },
    group: (w) => [
        [`Az angol úgy mondja: lesz ott belőlünk ennyi. {There will be ${w[0]} of us}. A belőlünk az {of us}.`, `There will be [${w[0]}] of us.`],
        ['Csak a számot cseréled. Magadat is számold bele!'],
    ],
    interest: (w) => [
        [`Téged érdekel, ezért {interested}: {I am interested in ${w[0]}}. Ami érdekes, az {interesting}.`, `I am interested in [${w[0]}]`],
        [`Miért? {Because ${w[1]}}. A {because} után sima mondat jön.`, `because [${w[1]}].`],
        ['Két helyet cserélsz: mi érdekel, és miért.'],
    ],
    tried: (w) => [
        [`Megpróbáltam: {I tried to ${w[0]}}. Két ige áll egymás mellett, ezért kell közéjük a {to}.`, `I tried to [${w[0]}],`],
        [`De nem sikerült: {but ${w[1]}}.`, `but [${w[1]}].`],
        ['Két helyet cserélsz: mit próbáltál, és miért nem ment.'],
    ],
    feel: (w, { friend }) => {
        const am = friend ? 'I’m very' : 'I am very';
        return [
            [`Kimondod, mit érzel: {${am} ${w[0]}}. Magyarul nem mondjuk ki, hogy vagyok, az angolban kell.`, `${am} [${w[0]}]`],
            [`És rögtön az okát is: {because ${w[1]}}.`, `because [${w[1]}].`],
            ['Két helyet cserélsz: mit érzel, és miért.'],
        ];
    },
    sup: (w) => [
        [`Ez felsőfok: {It was ${w[0]}}. Ilyenből mindig csak egy van, ezért kell elé a {the}.`, `It was [${w[0]}]`],
        ['Életemnek: {of my life}. Magyarul ragot teszel a végére, az angolban az {of} adja.', 'of my life.'],
        ['Csak a közepét cseréled: mi volt az, és milyen.'],
    ],
    tell: (w, { friend }) => {
        const ask = friend ? 'Can you tell me' : 'Could you please tell me';
        return [
            [friend ? `Meg tudod mondani: {${ask}}. Barátnak a {can} is elég udvarias.` : `Meg tudná mondani: {${ask}}. A {could} udvariasabb, mint a {can}.`, ask],
            [`Mit? {${w[0]}?} A kérdés már az elején megtörtént. Ezért itt sima szórend jön, mint egy állításban.`, `[${w[0]}]?`],
            ['Csak a végét cseréled: mire vagy kíváncsi.'],
        ];
    },
    possible: (w) => [
        ['Lehetséges? {Is it possible to}. Kérdezel, ezért az {is} kerül előre.', 'Is it possible to'],
        [`Mi? {${w[0]}?} A {to} után az ige alapalakja jön.`, `[${w[0]}]?`],
        ['Csak a végét cseréled: mit szeretnél, amiről nem tudod, hogy lehet-e.'],
    ],
    way: (w) => [
        [`Miről beszélsz? {${w[0]}}.${isIng(w[0]) ? ' Ez itt egy dolog neve, ezért kap az ige {ing} végződést.' : ''}`, `[${w[0]}]`],
        ['És milyen dolog ez? {Is the best way to get away from the rat race and everyday life}. A {rat race} a mókuskerék. Ezt a felét tanuld meg egyben, mert mindig ugyanaz.', 'is the best way to get away from the rat race and everyday life.'],
        ['Csak az elejét cseréled.'],
    ],
    used: (w) => [
        [`Régen odavoltam érte: {I used to be crazy about ${w[0]}}. A {used to} mondja meg, hogy ennek vége.`, `I used to be crazy about [${w[0]}],`],
        [`De mostanában mást szeretek: {but nowadays I prefer ${w[1]}}. Ez most igaz, ezért sima jelen.`, `but nowadays I prefer [${w[1]}].`],
        ['Két helyet cserélsz: mit szerettél régen, és mit szeretsz most.'],
    ],
    ifwere: (w) => [
        ['Ha én lennék te: {If I were you}. De nem vagy ő, csak elképzeled, ezért hátralépsz: {am} helyett {were}.', 'If I were you,'],
        [`Akkor mit tennél? {I’d ${w[0]}}. Az {I’d} itt az {I would} rövidítése, és utána az ige alapalakja jön.`, `I’d [${w[0]}].`],
        ['Csak a tanácsot cseréled.'],
    ],
    whydont: (w, { en }) => {
        const start = en.match(/^Why don’t (we|you)/)[0];
        return [
            [`Szó szerint: miért nem? {${start}}. Ez itt nem számonkérés, hanem ötlet. ${start.endsWith('we') ? 'Együtt csinálnátok, ezért {we}.' : 'Ő csinálná, ezért {you}.'}`, start],
            [`Mit? {${w[0]}?} Rögtön az ige jön, {to} nélkül.`, `[${w[0]}]?`],
            ['Csak a végét cseréled: mit ajánlasz.'],
        ];
    },
    cant: (w) => [
        ['Sajnálom, de: {I’m sorry, but}. Így nem hangzik ridegen a nem.', 'I’m sorry, but'],
        ['Nem tudok menni: {I can’t come}. A {can’t} után rögtön az ige jön, {to} nélkül.', 'I can’t come'],
        [`És az ok: {because ${w[0]}}.`, `because [${w[0]}].`],
        ['Csak az okot cseréled, az eleje mindig ez.'],
    ],
    add: (w) => [
        ['Előre jelzed, hogy ugyanahhoz teszel hozzá valamit: {In addition}. Utána vessző, mert beszédben is megállsz ott.', 'In addition,'],
        [`És jön maga a dolog, sima mondatként: {${w[0]}}.`, `[${w[0]}].`],
        ['Csak a mondat végét cseréled.'],
    ],
    liked: (w) => [
        ['Ami a legjobban tetszett: {What I liked most was}. A {what} itt nem kérdez, azt jelenti: ami.', 'What I liked most was'],
        [`Mi volt az? {${w[0]}}. Elég megnevezned.`, `[${w[0]}].`],
        ['Csak a végét cseréled: mi tetszett.'],
    ],
    forget: (w) => [
        ['Sosem felejtem el: {I will never forget}. Ez ezután is igaz lesz, ezért {will}.', 'I will never forget'],
        ['Mit? A napot, amikor: {the day when}.', 'the day when'],
        [`És mi történt aznap? {I ${w[0]}}. Az a nap már elmúlt, ezért itt sima múlt kell, nem {will}.`, `I [${w[0]}].`],
        ['Csak azt cseréled, mi történt azon a napon.'],
    ],
    wish: (w) => [
        ['Bárcsak: {I wish}. Olyat kívánsz, ami már nem változhat meg.', 'I wish'],
        [`Ezért hátralépsz egyet: {I had ${w[0]}}. A {had} után a harmadik alak jön, és {would} nem kell ide.`, `I had [${w[0]}].`],
        ['Csak a végét cseréled: mit csinálnál utólag másképp.'],
    ],
    makesure: (w) => [
        [`Figyelj rá, hogy: {Make sure you ${w[0]}}. Felszólítasz, de barátságosan. A {you} után rögtön az ige jön, {to} nélkül.`, `Make sure you [${w[0]}].`],
        ['Csak a tanácsot cseréled.'],
    ],
    nowadays: (w) => [
        ['Elé tesszük, hogy manapság: {Nowadays}.', 'Nowadays'],
        ['Egyre több ember: {more and more people}. Az angol kétszer mondja, hogy több, mert a számuk folyamatosan nő.', 'more and more people'],
        [`Mit csinálnak? {${w[0]}}. Ez általában igaz, nem csak ebben a percben, ezért sima jelen.`, `[${w[0]}].`],
        ['Csak azt cseréled, mit csinálnak egyre többen.'],
    ],
    child: (w) => [
        [`Először megmondod, mikor volt: {When I was ${w[0]}}.`, `When I was [${w[0]}],`],
        [`Aztán azt, mi volt akkor: {I used to ${w[1]}}. A {used to} azt is megmondja, hogy ma már nem. Utána az ige alapalakja jön.`, `I used to [${w[1]}].`],
        ['Két helyet cserélsz: mikor volt, és mit csináltál.'],
    ],
    although: (w) => [
        [`Bár: {Although ${w[0]}}. Az {although} már az elején jelzi, hogy ellentét jön.`, `Although [${w[0]}],`],
        [`És mégis mi lett? {We ${w[1]}}. Ne tegyél elé {but} szót, mert az ellentétet az {although} már kimondta.`, `we [${w[1]}].`],
        ['Két helyet cserélsz: mi volt az egyik oldalon, és mi a másikon.'],
    ],
    becauseof: (w) => [
        [`Mi miatt? {Because of ${w[0]}}. A {because} után egész mondat jönne. Itt csak egy dolog áll, ezért kell mellé az {of}.`, `Because of [${w[0]}],`],
        [`Mit kellett emiatt? {We had to ${w[1]}}. A {must} csak a mostról szól, ezért a múltban {had to} áll helyette.`, `we had to [${w[1]}].`],
        ['Két helyet cserélsz: mi volt az ok, és mit kellett miatta csinálni.'],
    ],
    such: (w) => [
        [`Olyan volt: {It was such ${w[0]}}. Azért {such}, és nem {so}, mert ott áll mellette a dolog is.`, `It was such [${w[0]}]`],
        [`Hogy mi lett belőle? {That I ${w[1]}}.`, `that I [${w[1]}].`],
        ['Két helyet cserélsz: milyen volt, és mi lett belőle.'],
    ],
    worth: (w) => [
        [`Megéri, érdemes: {It is worth ${w[0]}}. Amit megér, az egy dolog, ezért kap az ige {ing} végződést.`, `It is worth [${w[0]}].`],
        ['Csak a végét cseréled: mit érdemes megtenni.'],
    ],
    recommend: (w) => [
        [`Nagyon ajánlom: {I would highly recommend ${w[0]}}. A {would} itt udvariassá teszi.`, `I would highly recommend [${w[0]}]`],
        [`Kinek? {To anyone who ${w[1]}}. Az {anyone} egy emberre gondol, ezért kerül {s} az ige végére.`, `to anyone who [${w[1]}].`],
        ['Két helyet cserélsz: mit ajánlasz, és kinek való.'],
    ],
    opinion: (w) => [
        ['Szerintem: {In my opinion}. Utána vessző.', 'In my opinion,'],
        [`Miről mondasz véleményt? {${w[0]}}.${isIng(w[0]) ? ' Ez itt egy dolog neve, ezért kap az ige {ing} végződést.' : ''}`, `[${w[0]}]`],
        [`És milyen dolog ez? {Is ${w[1]}}. Ez felsőfok. Ilyenből csak egy van, ezért kell elé a {the}.`, `is [${w[1]}].`],
        ['Két helyet cserélsz: miről beszélsz, és milyennek tartod.'],
    ],
    reason: (w) => [
        ['Ez az oka, hogy: {That is the reason why}. A {that} visszamutat arra, amit eddig írtál.', 'That is the reason why'],
        [`És mi következik belőle? {I ${w[0]}}.`, `I [${w[0]}].`],
        ['A végét cseréled: mi következik mindebből.'],
    ],
    imagine: (w) => [
        [`Most nincs így, csak elképzeled. Ezért egyet hátralépsz, múlt időbe: {If ${w[0]}}.`, `If [${w[0]}],`],
        [`És mi lenne akkor? {I would be ${w[1]}}. A lenne az angolban {would be}, és csak ebbe a felébe kerül.`, `I would be [${w[1]}].`],
        ['Ez a 2-es {if} mondat. Két helyet cserélsz: mi lenne más, és te milyen lennél tőle.'],
    ],
    aim: (w) => [
        ['A beszámoló célja: {The aim of this report}. A birtokost itt az {of} adja.', 'The aim of this report'],
        [`Hogy bemutassa: {is to describe ${w[0]}}. A {to} mondja azt, hogy azért, hogy.`, `is to describe [${w[0]}].`],
        ['Csak a végét cseréled: miről számolsz be.'],
    ],
    waiting: (w) => [
        [`Ami már egy ideje tartott: {We had been ${w[0]}}. Előbb kezdődött, ezért {had}, és közben tartott, ezért {ing}.`, `We had been [${w[0]}]`],
        [`Amikor közbejött valami: {when ${w[1]}}. Ez egyszer történt meg, ezért sima múlt.`, `when [${w[1]}].`],
        ['Két helyet cserélsz: mi tartott és mióta, és mi jött közbe.'],
    ],
};
