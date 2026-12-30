// Fajtánként: [mi a sorrend és miért, [mi változik, ha más a téma (a végigvezetés első másik esete)]]. A {…} részeket a tanár angolul mondja.
export const ABOUT = {
    complaint: ['A sorrend mindig ugyanaz: miről írok, mi a baj, mit tettem eddig, és mit kérek. Előbb elhiszik neked, hogy baj van, és csak utána kérsz.',
        ['Laptop helyett most cipőt vettél. Nézd meg a levelet: a mondatok a helyükön maradtak, csak a színes szavak mások.', 'Egy dologra figyelj. A cipő angolul többes szám, ezért {it was} helyett {they were}.']],
    help: ['Elmondod, miről van szó, hol akadtál el, mit próbáltál, és mit kérsz. Így, aki olvassa, rögtön tud lépni.',
        ['Vizsga helyett most egy jegyről van szó, és a nevedet írták el. A mondat ugyanaz: {I noticed that my name had been written incorrectly}.', 'Csak azt kérdezd meg magadtól: mi az a dolog, mi történt vele, és mit kérek?']],
    info: ['Elmondod, mi érdekel és miért, aztán jönnek a kérdéseid. A feladat általában megmondja, miket kérdezz, és mindegyikre kell egy mondat.',
        ['Tanfolyam helyett most edzőterem érdekel. A váz ugyanaz, csak a kérdések mások: mikor nyit, milyen hosszú egy óra.', 'Figyeld a kérdések végét! Az ige hátul marad: {when the gym opens}.']],
    booking: ['Itt az adatok a legfontosabbak: mit, mikorra, hány embernek. Ha egy kimarad, nem tudnak foglalni, és a feladat egyik pontja is elveszik.',
        ['Szoba helyett most egy éttermi asztalt foglalsz. Változik, hogy mit, mikorra és hányan.', 'A mondatok közben meg sem mozdulnak.']],
    apply: ['Elmondod, hol láttad, miért érdekel, mit csináltál eddig, és a végén interjút kérsz. Mindegyik mondat egy kérdésre felel, ami a másik fejében van.',
        ['Recepciós helyett most szakács szeretnél lenni. Más a munka, más az ok, és más, mióta csinálod.', 'De az, hogy {I have worked as}, ugyanott marad, mert ezt is régen kezdted, és most is tart.']],
    thanks: ['Itt a hála a téma, ezért az jön először. Utána elmondod, mi volt benne olyan jó, mert ettől lesz őszinte.',
        ['Szálloda helyett most egy családnál laktál. Más, amit megköszönsz, és más a kedves meglepetés.', 'A legfelső fok ugyanúgy marad: {the best trip of my life}.']],
    sorry: ['Megmondod, miről van szó, mi volt az ok, mit próbáltál, és hogyan tovább. A sajnálom kevés, az ok és a javaslat teszi teljessé.',
        ['Vizsga helyett most egy állásinterjúról maradtál le, és nem a vonat, hanem az út volt a baj.', 'A mondat ugyanaz: {the road had been closed}. Szenvedő, mert nem te tehetsz róla.']],
    invite: ['Elmondod, mire hívod, hányan lesztek, és ajánlasz valamit, hogy könnyebben igent mondjon. A végén megkérdezed, amit tudnod kell.',
        ['Buli helyett most kirándulni hívod. Más a program, a létszám és az időpont.', 'Ez a váz minden meghíváshoz jó, csak ezt a hármat kell kitöltened.']],
    cancel: ['Előbb megköszönöd, csak utána mondasz nemet, és a végén ajánlasz valamit helyette. Így nem bántod meg.',
        ['Most vacsorára hívtak, és a lányod beteg. Csak az ok változott, és az, mit ajánlasz helyette.', 'Bármi miatt mondasz le valamit, ez a pár mondat elég hozzá.']],
    advice: ['Előbb megmutatod, hogy megértetted, aztán jön a saját példád, és csak utána a tanács. Ettől nem kioktatás lesz.',
        ['A főnök helyett most egy rossz vizsga a gond. Más a baj, más a példád, és más a tanács.', 'A tanács mondata közben ugyanaz marad: {If I were you, I’d make a plan}.']],
    news: ['Megmondod, miről mesélsz, mi volt a meglepetés, milyen volt a többihez képest, és mi maradt meg benned. A végén ötletet adsz, hogy legyen mire válaszolnia.',
        ['Nyaralás helyett most az új lakásodról mesélsz. A meglepetés a sárgára festett konyha.', 'A {big} rövid szó, ezért {bigger}. A {beautiful} hosszú, ezért {more beautiful}.']],
    essay: ['A sorrend mindig ugyanaz: miért beszélünk erről, a két oldal, a saját tapasztalatod, min múlik nálad, és a végén a döntésed. Öt bekezdés, mindegyiknek egy dolga van.',
        ['Város helyett most az online tanulás a kérdés. Más a két érv, más a saját példa, és más a döntés.', 'A mondatok eleje viszont meg sem mozdult.']],
    article: ['A sorrend: az olvasó gondja, amit ajánlasz rá, a saját élményed, a tanácsok, és kinek ajánlod. Így az olvasó végig úgy érzi, hogy hozzá beszélsz.',
        ['Túrázás helyett most a főzésről írsz. Más a gond, más az élmény, és más a tanács.', 'A tevékenység neve ugyanúgy {ing} végű: {hiking} helyett {cooking}.']],
    report: ['Három rész van, mindegyik alcímmel: {Introduction}, {Findings}, {Recommendation}. Vagyis mi a cél, mit láttál, és mit javasolsz.',
        ['Menza helyett most a könyvtárról írsz. Más, amit láttál, és más a javaslat.', 'Az alcímek és a sorrend maradnak.']],
    story: ['A történetnek íve van: elindul valami, baj lesz, és a végén visszanézel. Szinte végig múlt időben mesélsz.',
        ['Busz helyett most egy éjszaka az erdőben. Más a hely, más a baj, és más, amit utólag sajnálsz.', 'De ugyanúgy indul, és ugyanúgy a visszanézéssel ér véget.']],
};

export const tooLong = (letter) => ({ h: 'Ha túl hosszú vagy túl rövid', say: letter
    ? ['A levél akkor jó, ha megvan benne a feladat minden pontja, és belefér a szószámba.', 'Ha sok, azt a mondatot vedd ki, amelyik egyik pontra sem felel. Ha kevés, a feladat egyik pontjáról írj még egy mondatot a sajátoddal.']
    : ['A szöveg akkor jó, ha megvan benne a feladat minden pontja, és belefér a szószámba.', 'Ha sok, azt a mondatot vedd ki, amelyik egyik pontra sem felel. Ha kevés, írj még egy mondatot a saját példádhoz.'] });
