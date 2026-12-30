// A megszólítás vagy a cím darabonként: a típus oka (why_*.js, hello) után hangzik el. Egy darab: [amit mond, ami eközben a lapra kerül].
export const HELLO_PIECES = {
    unknown: [
        ['Azt sem tudod, férfi vagy nő fogja olvasni. Ezért mindkettőt megszólítod: {Dear Sir or Madam}.', 'Dear Sir or Madam,'],
        ['Az {or} azt jelenti: vagy. Innentől végig hivatalos a hang, és semmit nem rövidítünk.'],
    ],
    named: [
        ['Néven szólítod: {Dear Ms Brown}. Csak a vezetéknév kell, és elé a {Ms}.', 'Dear Ms Brown,'],
        ['A {Ms} minden nőnél jó, mert nem árulja el, férjnél van-e. A hang hivatalos, ezért semmit nem rövidítünk.'],
    ],
    friend: [
        ['Barátnak elég a keresztneve: {Hi Tom}.', 'Hi Tom,'],
        ['Innentől úgy írsz, ahogy beszélsz. Rövidíthetsz is, sőt, kell is, mert ettől lesz baráti a levél.'],
    ],
    article: [
        ['A cím szólítsa meg az olvasót: {Time to Go Hiking!} Ideje túrázni menni.', '[Time to Go Hiking!]'],
        ['Más témánál csak a tevékenységet cseréled.'],
    ],
    report: [
        ['A cím csak ennyi: {Report on the School Canteen}. Itt nem kell ötletesnek lenned, a tárgyszerű a jó.', '[Report on the School Canteen]'],
        ['Más témánál csak a helyet cseréled. A hang hivatalos, ezért semmit nem rövidítünk.'],
    ],
    story: [
        ['A cím legyen rövid, és ne árulja el a végét: {The Last Bus}. Az utolsó busz.', '[The Last Bus]'],
    ],
};
