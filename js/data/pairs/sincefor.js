// since vagy for? Egy kerdes dont: mikor kezdodott, vagy mennyi ideje tart?
import { S, Q, O, M } from '../lessons/kit.js';

export const sincefor = {
    name: 'since vagy for',
    options: ['since', 'for'],
    ask: 'Mikor kezdődött, vagy mennyi ideje tart?',
    talk: [
        'Szia! Azt szeretném mondani, hogy hétfő óta itt vagyok. Vagy azt, hogy három napja vagyok itt. Mindkettő igaz, de az angolban két külön szó kell hozzá.',
        'Egyetlen kérdés dönt: mikor kezdődött, vagy mennyi ideje tart? [[b:mikor kezdődött → *since*]] [[b:mennyi ideje → *for*]]',
        'Hétfő óta itt vagyok. A hétfő a kezdet, ezért {since} kell. Magyarul is ott van benne az óta. [[b:I’ve been here *since* Monday.]] {I have been here since Monday.}',
        'Három napja itt vagyok. A három nap egy hossz, meg tudom számolni a napokat. Ezért {for} kell. [[b:I’ve been here *for* three days.]] {I have been here for three days.}',
        '[[clr]] Vigyázz, mert az óta szó néha becsap! Azt mondom: évek óta itt lakom. Az évek nem kezdőpont, hanem hossz. [[b:I’ve lived here *for* years.]] {I have lived here for years.}',
        'A kapaszkodó: ha oda tudsz bökni a naptárban, {since} kell. Ha számolod, {for} kell. [[b:naptár → *since*]] [[b:számolom → *for*]]',
        '[[clr]] Magyarul jelen időt mondok: itt lakom. Az angolban ide {have} kell, mert régen kezdődött, és még most is tart. [[b:I *have lived* here for ten years.]] {I have lived here for ten years.}',
        '[[clr]] És van egy nagy csapda. Három éve itt lakom. Három éve költöztem ide. [[2]] Hallod? Mindkettő úgy kezdődik: három éve!',
        'Az első még most is tart: [[b:I’ve lived here *for* three years.]] {I have lived here for three years.} A második egyszer megtörtént, és vége. Oda {ago} kell, a mondat végére. [[b:I moved here three years *ago*.]] {I moved here three years ago.}',
        '[[clr]] Összefoglalva: mikor kezdődött? {Since Monday.} [[b:*since* Monday]] Mennyi ideje tart? {For three days.} [[b:*for* three days]] Egyszer történt, és vége? {Three days ago.} [[b:three days *ago*]] Jöhet a gyakorlás!',
    ],
    screens: [
        S(0, 3, 'Mikor kezdődött, vagy mennyi ideje tart?', 'Hétfő óta: since Monday. Három napja: for three days.'),
        Q('Május óta itt dolgozom.', 'I’ve worked here ___ May.', ['since', 'for'], 'Igen: májusban kezdődött.', 'A május a kezdet: since May.'),
        Q('Két órája várok.', 'I’ve been waiting ___ two hours.', ['for', 'since'], 'Igen: két óra, ez egy hossz.', 'A két óra a hossza, számolom: for two hours.'),
        S(4, 5, 'Kapaszkodó: naptár vagy számolás?', 'Oda tudsz bökni a naptárban: since. Számolod: for. Az „évek óta” is számolás.'),
        Q('Évek óta nem láttam.', 'I haven’t seen her ___ years.', ['for', 'since'], 'Igen: az évek hosszt jelentenek.', 'Ne az óta szó döntsön! Az évek hossz: for years.'),
        M('sincefor', 'Mondatgép: cseréld az időt'),
        S(6, 6, 'Itt lakom, mégis have', 'Régen kezdődött, és most is tart: I have lived here.'),
        S(7, 8, 'Három éve: kétféle lehet', 'Még most is tart: for three years. Egyszer megtörtént: three years ago.'),
        Q('Két éve vettem ezt az autót.', 'I bought this car two years ___.', ['ago', 'for', 'since'], 'Igen: egyszer megvettem, és kész.', 'Egyszer történt, és vége: two years ago.'),
        O('Rakd össze: Hétfő óta beteg vagyok.', 'I’ve been ill since Monday.', ['for'], 'Szuper! Hétfőn kezdődött: since.', 'I’ve been ill since Monday. A hétfő a kezdet.'),
        S(9, 9, 'Három kérdés, és megvan', 'Mikor kezdődött: since. Mennyi ideje: for. Egyszer volt: ago.'),
    ],
    crib: [
        ['Mikor kezdődött', '*since* Monday, *since* 2015|*since* we met = amióta ismerjük egymást'],
        ['Mennyi ideje', '*for* three days, *for* ten years'],
        ['Évek óta', '*for* years (hossz)'],
        ['Még most is tart', 'I *have lived* here for ten years.|~I live here for ten years.~'],
        ['Egyszer volt', 'I moved here three years *ago*.'],
    ],
    machine: [
        ['hétfő óta', 'I’ve been here *since* Monday.', 'Hétfő óta itt vagyok. (kezdet)'],
        ['három napja', 'I’ve been here *for* three days.', 'Három napja itt vagyok. (hossz)'],
        ['reggel óta', 'I’ve been here *since* this morning.', 'Reggel óta itt vagyok. (kezdet)'],
        ['órák óta', 'I’ve been here *for* hours.', 'Órák óta itt vagyok. (hossz)'],
        ['három napja jöttem', 'I came here three days *ago*.', 'Három napja jöttem. (egyszer történt)'],
    ],
    practice: {
        'Ez a kezdete, oda tudsz bökni a naptárban vagy az órán: since.': [
            ['I’ve lived in this town ___ 2015.', 'since', '2015 óta élek ebben a városban.'],
            ['She has been ill ___ Friday.', 'since', 'Péntek óta beteg.'],
            ['We’ve been waiting ___ six o’clock.', 'since', 'Hat óra óta várunk.'],
            ['He has worked here ___ last summer.', 'since', 'Tavaly nyár óta dolgozik itt.'],
            ['I haven’t eaten anything ___ breakfast.', 'since', 'Reggeli óta nem ettem semmit.'],
            ['I’ve been awake ___ five in the morning.', 'since', 'Hajnali öt óta ébren vagyok.'],
            ['The shop has been closed ___ January.', 'since', 'Január óta zárva van a bolt.'],
            ['He hasn’t called me ___ yesterday.', 'since', 'Tegnap óta nem hívott.'],
            ['They have known each other ___ childhood.', 'since', 'Gyerekkoruk óta ismerik egymást.'],
        ],
        'Egész mondat is lehet a kezdete, amióta magyarul: since.': [
            ['I’ve felt better ___ I stopped smoking.', 'since', 'Jobban vagyok, amióta leszoktam a dohányzásról.'],
            ['We’ve been friends ___ we were six.', 'since', 'Hatéves korunk óta barátok vagyunk.'],
            ['I’ve wanted a dog ___ I was a child.', 'since', 'Gyerekkorom óta szeretnék egy kutyát.'],
            ['He has changed a lot ___ I last saw him.', 'since', 'Sokat változott, amióta utoljára láttam.'],
            ['She has called twice ___ she left.', 'since', 'Kétszer telefonált, amióta elment.'],
        ],
        'Ez a hossza, meg tudod számolni: for.': [
            ['I’ve lived in this town ___ ten years.', 'for', 'Tíz éve élek ebben a városban.'],
            ['She has been ill ___ a week.', 'for', 'Egy hete beteg.'],
            ['We’ve been waiting ___ half an hour.', 'for', 'Fél órája várunk.'],
            ['He has worked here ___ six months.', 'for', 'Hat hónapja dolgozik itt.'],
            ['They have been married ___ twenty years.', 'for', 'Húsz éve házasok.'],
            ['I’ve had this phone ___ two months.', 'for', 'Két hónapja van meg ez a telefonom.'],
            ['We’ve known Anna ___ a few days.', 'for', 'Néhány napja ismerjük Annát.'],
            ['She has been on the phone ___ an hour.', 'for', 'Egy órája telefonál.'],
            ['I haven’t seen Tom ___ three weeks.', 'for', 'Három hete nem láttam Tomot.'],
        ],
        'Magyarul óta, de ez hossz, nem kezdet: for.': [
            ['I haven’t been to the cinema ___ years.', 'for', 'Évek óta nem voltam moziban.'],
            ['I’ve been waiting ___ hours.', 'for', 'Órák óta várok.'],
            ['Nobody has lived here ___ months.', 'for', 'Hónapok óta nem lakik itt senki.'],
            ['It has been raining ___ days.', 'for', 'Napok óta esik.'],
            ['We haven’t talked ___ a long time.', 'for', 'Régóta nem beszéltünk.'],
        ],
        'Egyszer megtörtént, és vége: ago, az idő mögött.': [
            ['I moved here three years ___.', 'ago', 'Három éve költöztem ide.', ['ago', 'for', 'since']],
            ['Anna called ten minutes ___.', 'ago', 'Anna tíz perce telefonált.', ['ago', 'for', 'since']],
            ['The train left five minutes ___.', 'ago', 'Öt perce ment el a vonat.', ['ago', 'for', 'since']],
            ['I bought this coat two winters ___.', 'ago', 'Két téllel ezelőtt vettem ezt a kabátot.', ['ago', 'for', 'since']],
            ['They got married a month ___.', 'ago', 'Egy hónapja házasodtak össze.', ['ago', 'for', 'since']],
        ],
    },
    grammar: {
        id: 'g-since-for', level: 'B1', icon: 'fa-hourglass-half', tag: 'since / for', title: 'since vagy for?', sub: 'Hétfő óta, három napja',
        html: `
<p class="lp-tip"><b>Mikor kezdődött?</b> → <b>since</b> (<span class="lp-en">since Monday</span>). <b>Mennyi ideje tart?</b> → <b>for</b> (<span class="lp-en">for three days</span>).</p>
<ul><li><b>since</b> + kezdőpont: <span class="lp-en">since 2015, since breakfast, since we met</span></li>
<li><b>for</b> + hossz: <span class="lp-en">for ten years, for a week, for a long time</span></li>
<li><b>ago</b>, ha egyszer történt, és vége: <span class="lp-en">I moved here three years ago.</span></li></ul>
<p>Ha most is tart, befejezett jelen kell: <s>I live here for ten years.</s> → <b>I have lived here for ten years.</b><br>
Az „évek óta” hossz, ezért <span class="lp-en">for years</span>.</p>`,
        exercises: [
            { type: 'fill', q: 'I have known her ___ 2010.', a: ['since'] },
            { type: 'fill', q: 'I have known her ___ ten years.', a: ['for'] },
            { type: 'fill', q: 'We met five years ___.', a: ['ago'] },
            { type: 'choice', q: 'Melyik a helyes?', options: ['I live here since 2015.', 'I have lived here since 2015.', 'I have lived here for 2015.'], a: 'I have lived here since 2015.' },
        ],
    },
};
