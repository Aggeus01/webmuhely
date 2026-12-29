// Amit a tanár az esszéről, cikkről, beszámolóról és történetről mond (a mezők: ../talk.js és ../source.js). A {…} részeket angolul mondja.
export const GENRE_SAY = {
    nowadays: ['Ezzel a mondattal szinte bármilyen témát meg lehet nyitni: megmutatod, miért beszélünk most erről.', 'Az egyre több angolul több és több: {more and more}. Általában igaz, ezért egyszerű jelen.', 'Egy helyet cserélsz: mit csinálnak egyre többen.'],
    depends: ['Mielőtt döntenél, jelzed, hogy nem mindenkinek ugyanaz a jó.', 'Az angol valamin függ: {it depends on}. Utána sima szórend jön: {what you need}.'],
    hands: ['Itt mutatod meg egyszerre mindkét oldalt. Képzeld el, hogy mindkét kezedben van egy érv.', '{On the one hand}: egyrészt. {But on the other hand}: másrészt viszont. Mindkettő után egy egész mondat jön.', 'Két helyet cserélsz: mi szól mellette, és mi szól ellene.'],
    add: ['Van még egy dolgod ugyanarról. Ezt jelzed előre, hogy az olvasó tudja, nem új téma jön.', '{In addition}, utána vessző, és egy sima mondat.'],
    child: ['Itt jön a saját példád. Egy személyes emlék mindig hihetőbb, mint egy általános állítás.', 'Régen így volt, ma már nem: {I used to}, és utána a szótári alak.', 'Két helyet cserélsz: mikor volt, és mit csináltál.'],
    asfar: ['Itt két dolgot mérsz össze, és megmondod, neked melyik számít jobban.', '{As far as I am concerned}: ami engem illet. Tanuld meg egyben!', 'Ha a kettő nem egyforma: {not as important as}. Az elsőnek azt írod, ami kevésbé fontos.'],
    imagine: ['Itt elképzelsz valamit, ami most nincs így. Ettől lesz a szövegedben feltételes mód.', 'Mivel csak elképzeled, egyet hátralépsz: az {if} után múlt idő, a másik felében {would}.', 'Két helyet cserélsz: mi lenne másképp, és te milyen lennél tőle.'],
    opinion: ['Itt mondod ki, mit gondolsz. E nélkül a szöveg befejezetlen.', '{In my opinion}: szerintem. Ha utána egy tevékenység áll, {ing} végződést kap, mert így lesz belőle dolog.', 'Két helyet cserélsz: miről beszélsz, és milyennek tartod.'],
    reason: ['Az utolsó mondat visszaköt az érvekhez: ezért döntöttél így.', '{That is the reason why}: ez az oka, hogy. Utána egy sima mondat jön rólad.'],
    forget: ['Ezzel a mondattal rögtön felkelted a figyelmet: valami emlékezetes jön.', 'Két idő van benne. {I will never forget}: ezután sem felejtem el. A nap viszont már elmúlt, ezért utána sima múlt jön.', 'Csak azt cseréled, mi történt azon a napon.'],
    although: ['Itt valami nehéz volt, és mégis megtörtént. Ez a feszültség teszi érdekessé a szöveget.', 'Az {although} azt jelenti: bár. Már megmondja, hogy ellentét jön, ezért a másik felébe nem kell {but}.'],
    such: ['Megmondod, milyen volt, és rögtön azt is, mi lett belőle.', '{It was such a}: olyan volt. Aztán jön a dolog a jelzőjével, és a {that} után a következmény.'],
    worth: ['Itt adsz valamit az olvasónak: megmondod, mivel érdemes kezdenie.', 'A {worth} azt jelenti: megér valamit. Amit megér, az egy dolog, ezért az ige {ing} végződést kap.'],
    makesure: ['Még egy gyakorlati tanács. Ez felszólítás, de barátságos.', '{Make sure you}: mindenképp. Utána rögtön az ige jön, {to} nélkül.'],
    recommend: ['Ezzel zárod: megmondod, kinek ajánlod.', '{I would highly recommend}: nagyon ajánlom. Az {anyone who} egy emberre gondol, ezért utána az ige {s} végződést kap: {needs}.'],
    aim: ['Az első mondat kimondja, mire való ez a szöveg. Aki olvassa, ezt akarja tudni először.', '{The aim of this report is to}: a beszámoló célja, hogy. Utána a szótári alak jön.', 'Csak azt cseréled, miről írsz.'],
    liked: ['A jó dolgot is leírod, mert attól lesz igazságos a beszámoló.', '{What I liked most was}: ami a legjobban tetszett. A {what} itt nem kérdez.'],
    becauseof: ['Megmondod az okot, és hogy mi lett belőle.', 'Ha csak egy dolog az ok, {because of} kell. A kellett múltban {had to}.'],
    waiting: ['Két dolog fut össze: ami már tartott egy ideje, és ami közbejött.', 'Ami előbb kezdődött és tartott, az {had been}, és egy {ing} végű szó. Ami közbejött, az sima múlt.', 'Két helyet cserélsz: mit csináltatok és mióta, és mi történt akkor.'],
    wish: ['A legvégén visszanézel, és kimondod, mit sajnálsz.', '{I wish I had}: bárcsak. Már nem változtathatsz rajta, ezért hátralépsz: {had}, és a harmadik alak.'],
};

const OURS = 'Ezt ne keresd a feladatban, mi tesszük hozzá.';
// miből lett a cím és a sorok
export const GENRE_SOURCE = {
    essay: {
        hello: 'A feladatban ez áll: {Write an essay}. Utána ott a kérdés is, abból lesz a cím.',
        nowadays: 'A feladat első mondata: {More and more people move to the city}. Ezt szinte szó szerint átveszed.',
        depends: `${OURS} Bármelyik esszébe jó, mert jelzi, hogy két oldal jön.`,
        hands: 'A feladatban: {There are more jobs there}. Ez szól mellette. A következő mondatban ott van, mi szól ellene.',
        add: 'A feladatban: {the air is not clean}. Ez a második érv ellene, külön mondatot kap.',
        child: 'A feladatban: {You lived in a village as a child}. Neked volt ilyen, ezért {you} helyett {I}.',
        told: `${OURS} Így egy szenvedő is lesz az esszében.`,
        asfar: 'A feladatban: {You think health is more important than money}. Megfordítod: a pénz nem olyan fontos, mint az egészség.',
        imagine: `${OURS} Így egy 2-es if is lesz az esszében.`,
        opinion: 'A feladat vége: {Say which place you would choose}. Döntened kell, ez nem maradhat ki.',
        reason: `${OURS} Ez zárja le az esszét.`,
    },
    article: {
        hello: 'A feladatban ez áll: {A magazine is looking for articles about free time}. Ebből tudod, hogy cikk kell, és azt is, miről.',
        nowadays: 'A feladatban: {Many people feel tired all the time}. Ez az olvasó gondja, ezzel nyitsz.',
        way: 'A feladatban: {You think hiking helps}. Ezt ajánlod, és rögtön meg is mondod, mire jó.',
        child: 'A feladatban: {You hated walking as a child}. Régen így volt, ma már nem.',
        forget: 'A feladatban: {You climbed your first mountain}. Ez az élményed, ezt meséled el.',
        although: 'Ugyanebben a mondatban: {the rain, but you had a great time}. A {but} helyett most {although} kerül az elejére.',
        such: `${OURS} Egy kép arról, milyen volt ott.`,
        cond3: `${OURS} Így egy 3-as if is lesz a cikkben.`,
        worth: 'A feladatban: {give the readers some advice}. Tanácsot kérnek, ez az első.',
        makesure: `${OURS} Egy második, gyakorlati tanács.`,
        recommend: 'A feladat vége: {Say who should try it}. Meg kell mondanod, kinek való.',
    },
    report: {
        hello: 'A feladatban ez áll: {Write a report}. Beszámoló kell, a címe is ezzel kezdődik.',
        aim: 'A feladat első mondata: {Your school wants to know what students think about the canteen}. Ebből lesz a cél.',
        told: 'A feladatban: {People say it is not very popular}. Mások mondják, ezért szenvedő: {I was told}.',
        notice: 'A feladatban: {the walls were freshly painted}. Mire odaértél, már ki voltak festve.',
        liked: 'A feladatban: {The staff were friendly}. Ez volt a jó, tehát ez tetszett.',
        although: 'A feladatban: {The food was fresh, but there was a long queue}. Volt jó is, rossz is, ezért {although}.',
        becauseof: 'Ugyanott: {a long queue}. Ez volt az ok, és te mondod meg, mi lett belőle.',
        add: 'Ennek a mondatnak a vége: {the tables were not clean}. Ez a második baj, külön mondatot kap.',
        imagine: `${OURS} Így egy 2-es if is lesz a beszámolóban, és előkészíti a javaslatot.`,
        opinion: 'A feladat vége: {say what the school should change}. A javaslatot te találod ki, de nem maradhat ki.',
    },
    story: {
        hello: 'A feladatban ez áll: {Write a story}. Történet kell, ezért rövid, sejtelmes címet adsz neki.',
        forget: 'A feladat első mondata: {you missed the last bus}. Ezzel indul minden.',
        waiting: 'A feladatban: {You waited for an hour, and then an old man stopped his car}. Az egyik tartott, a másik közbejött.',
        although: 'A feladatban: {You were afraid, but you got in}. A {but} helyett most {although} kerül az elejére.',
        becauseof: 'A feladatban: {There was a lot of snow, so he drove very slowly}. A hó az ok.',
        such: `${OURS} Ettől az olvasó is érzi, milyen hosszú volt.`,
        notice: 'A feladatban: {When you opened your bag, your phone was not there}. Ez a baj. Hogy hol maradt, azt te találod ki.',
        tried: `${OURS} Egy történetben a szereplő mindig próbálkozik.`,
        cond3: 'A feladat vége: {Say what you would have done if you had known about the snow}. Ez már félig kész 3-as if.',
        sup: `${OURS} Egy felsőfok jól összefoglalja az éjszakát.`,
        wish: `${OURS} Így a legvégén visszanézel, és kimondod, mit sajnálsz.`,
    },
};
export const GENRE_DECIDE = {
    essay: [[0, 'Van egy kérdés, és két oldala van.'], [7, 'Érvelned kell, és a végén dönteni.'], 'Egy kérdés, két oldal, és a végén a te véleményed. Ez esszé.'],
    article: [[0, 'Egy újság írást keres az olvasóinak.'], [6, 'Kedvet csinálsz hozzá, és tanácsot adsz.'], 'Sok embernek írsz, akik nem ismernek, és fel kell keltened a figyelmüket. Ez cikk.'],
    report: [[2, 'Megnéztél egy helyet, és láttál jót is, rosszat is.'], [6, 'Leírod, és megmondod, min változtassanak.'], 'Mások a te leírásod alapján döntenek. Ez beszámoló.'],
    story: [[0, 'Lekésted az utolsó buszt, és ezzel elindult valami.'], [6, 'Elmeséled, mi lett belőle.'], 'Van eleje, van benne baj, és van vége. Ez történet.'],
};
// [mi a sorrend, [mi változik, ha más a téma]]
export const GENRE_ABOUT = {
    essay: ['A sorrend mindig ugyanaz: miért beszélünk erről, a két oldal, a saját példád, és a végén a döntésed. Négy bekezdés, mindegyiknek egy dolga van.',
        ['Város helyett most az online tanulás a kérdés. Más a két érv, más a saját példa, és más a döntés.', 'A mondatok eleje viszont meg sem mozdult.']],
    article: ['A sorrend: az olvasó gondja, amit ajánlasz rá, a saját élményed, a tanácsok, és kinek ajánlod. Így az olvasó végig úgy érzi, hogy hozzá beszélsz.',
        ['Túrázás helyett most a főzésről írsz. Más a gond, más az élmény, és más a tanács.', 'A tevékenység neve ugyanúgy {ing} végű: {hiking} helyett {cooking}.']],
    report: ['Három rész van, mindegyik alcímmel: {Introduction}, {Findings}, {Recommendation}. Vagyis mi a cél, mit láttál, és mit javasolsz.',
        ['Menza helyett most a könyvtárról írsz. Más, amit láttál, és más a javaslat.', 'Az alcímek és a sorrend maradnak.']],
    story: ['A történetnek íve van: elindul valami, baj lesz, és a végén visszanézel. Szinte végig múlt időben mesélsz.',
        ['Busz helyett most egy éjszaka az erdőben. Más a hely, más a baj, és más, amit utólag sajnálsz.', 'De ugyanúgy indul, és ugyanúgy a visszanézéssel ér véget.']],
};
export const GENRE_HELLO = {
    essay: ['Az első döntés: kinek írok? Itt nem egy embernek, ezért nincs megszólítás. Cím van helyette.', 'Az esszé címe a kérdés maga, röviden. A hang semleges, és semmit nem rövidítünk.'],
    article: ['Az első döntés: kinek írok? Itt sok olvasónak, ezért nincs megszólítás. Cím van helyette.', 'A cikk címe szólítsa meg az olvasót: {Time to Go Hiking!} Ettől kezdi el olvasni.'],
    report: ['Az első döntés: kinek írok? Itt azoknak, akik dönteni fognak, de levél nem kell, ezért megszólítás sincs.', 'A cím egyszerűen megmondja, miről szól: {Report on the School Canteen}. A hang tárgyszerű, és semmit nem rövidítünk.'],
    story: ['Az első döntés: kinek írok? Itt bárkinek, aki szereti a történeteket, ezért nincs megszólítás. Cím van helyette.', 'A történet címe ne árulja el a végét: {The Last Bus}.'],
};
export const GENRE_TOO_LONG = { h: 'Ha túl hosszú vagy túl rövid', say: ['A szöveg akkor jó, ha megvan benne a feladat minden pontja, és belefér a szószámba.', 'Ha sok, azt a mondatot vedd ki, amelyik egyik pontra sem felel. Ha kevés, írj még egy mondatot a saját példádhoz.'] };
