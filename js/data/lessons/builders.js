// Az uj leckek kepernyoi (there is, tobbes szam, good/well, utokerdes, En is / En sem). Jelolesek: kit.js
import { S, Q, O } from './kit.js';

export const BUILD = {
    thereis: {
        screens: [
            S(1, 2, 'Van egy bank ebben az utcában', 'Ha most hozod szóba, mi van ott, a mondat elejére there kerül.'),
            S(3, 3, 'Egy dolog: is. Több dolog: are', 'Csak a be cserélődik, a többi marad.'),
            Q('Két szék van a konyhában.', 'There ___ two chairs in the kitchen.', ['are', 'is'], 'Igen: two chairs több dolog, ezért are.', 'Két szék több dolog, ezért are.'),
            S(4, 4, 'Amit nem számolsz, az egyes szám', 'Tej, víz, kenyér, pénz: there is.'),
            Q('Van tej a hűtőben.', 'There ___ some milk in the fridge.', ['is', 'are'], 'Pontosan, a tejet nem számoljuk.', 'A tejet nem darabra mérjük, ezért is.'),
            S(5, 6, 'Kérdés és tagadás', 'A be előre ugrik, tagadásnál mögé kerül a not.'),
            O('Rakd össze: Van a közelben bank?', 'Is there a bank near here?', ['it'], 'Szuper! Az is ugrik előre.', 'Is there a bank near here? Kérdésnél a be az első.'),
            S(7, 8, 'Volt, lesz, és mikor kell it', 'There was, there will be. Ha már tudjuk, miről beszélünk: it is.'),
            Q('Van egy bank ebben az utcában.', 'Melyik a jó?', ['There is a bank in this street.', 'In this street is a bank.'], 'Így van, a there elől áll.', 'Az angol mondat elejére there is kell.'),
        ],
        crib: [['Állítás', 'There *is* a bank.|There *are* two banks.'], ['Tagadás', 'There *isn’t* a bank.|There *aren’t* any banks.'], ['Kérdés', '*Is there* a bank?|*Are there* any banks?'], ['Múlt, jövő', 'There *was*, there *were*, there *will be*'], ['Vigyázz', '~In this street is a bank.~ → There is a bank in this street.']],
    },
    plural: {
        screens: [
            S(1, 2, 'Egy autó, két autó', 'Magyarul a szám után nem változik a szó. Angolul igen: two cars.'),
            Q('Három könyvem van.', 'I have three ___.', ['books', 'book'], 'Igen, szám után is kell az -s.', 'Angolul szám után is többes szám kell: books.'),
            S(3, 5, 'Kis változások a szó végén', 'Buses, cities, knives: így könnyebb kimondani.'),
            Q('Két nagy város', 'two big ___', ['cities', 'citys', 'cityes'], 'Pontosan: az y-ból ie lesz.', 'Mássalhangzó után az y-ból ie lesz: cities.'),
            S(6, 7, 'A különcök', 'Child, man, woman, person: a leggyakoribb szavak változnak meg egészen.'),
            Q('Két gyerekem van.', 'I have two ___.', ['children', 'childs', 'childrens'], 'Így van, children.', 'A child többes száma children.'),
            Q('Sok ember vár.', 'Many ___ are waiting.', ['people', 'persons', 'peoples'], 'Igen: people, és utána are.', 'Ember, emberek: person, people.'),
            S(8, 8, 'Amit az angol nem számol', 'Information, advice, money, furniture: nincs többes számuk.'),
            O('Rakd össze: Hány gyereked van?', 'How many children do you have?', ['childs'], 'Szuper!', 'How many children do you have?'),
        ],
        crib: [['Többnyire', 'car, car*s*'], ['Sziszegő hang után', 'bus, bus*es* · box, box*es* · watch, watch*es*'], ['y a végén', 'city, cit*ies*, de key, key*s*'], ['Különcök', 'child, *children* · man, *men* · woman, *women*|person, *people* · foot, *feet* · tooth, *teeth*'], ['Vigyázz', '~two child~ → two children']],
    },
    adverb: {
        screens: [
            S(1, 2, 'Jó énekes, de jól énekel', 'Milyen? melléknév. Hogyan? határozó.'),
            Q('Anna jól énekel.', 'Anna sings ___.', ['well', 'good'], 'Igen: hogyan énekel? Jól: well.', 'Azt mondod el, hogyan énekel: well.'),
            S(3, 4, 'A legtöbbnél elég egy -ly', 'Slow, slowly. Ez a magyar -an, -en.'),
            Q('Óvatosan vezet.', 'He drives ___.', ['carefully', 'careful'], 'Pontosan: hogyan? carefully.', 'Hogyan vezet? Óvatosan: carefully.'),
            Q('Óvatos sofőr.', 'He is a ___ driver.', ['careful', 'carefully'], 'Így van: milyen sofőr? careful.', 'Milyen sofőr? Óvatos: careful.'),
            S(5, 6, 'Négy kivétel', 'Good, well. A fast, a hard és a late nem változik.'),
            Q('Keményen dolgozik.', 'She works ___.', ['hard', 'hardly'], 'Igen! A hardly azt jelentené: alig.', 'A hardly azt jelenti: alig. Keményen: hard.'),
            S(7, 7, 'It smells good', 'A look, smell, feel után azt mondod el, milyen valami.'),
            O('Rakd össze: Nagyon jól beszél angolul.', 'She speaks English very well.', ['good'], 'Szuper!', 'She speaks English very well. Hogyan beszél? Jól.'),
        ],
        crib: [['Milyen?', 'a *slow* car · a *good* singer'], ['Hogyan?', 'drives slow*ly* · sings *well*'], ['Kivételek', 'good, *well* · fast, *fast* · hard, *hard* · late, *late*'], ['look, smell, feel', 'It smells *good*.'], ['Vigyázz', '~She speaks very good.~ → She speaks very well.']],
    },
    tags: {
        screens: [
            S(1, 2, 'Hideg van ma, ugye?', 'Az angol ugye a mondat segítőjéből készül.'),
            S(3, 3, 'Mint egy mérleg', 'Ha a mondat állít, a vége tagad. Ha a mondat tagad, a vége állít.'),
            Q('Tudsz úszni, ugye?', 'You can swim, ___?', ['can’t you', 'can you', 'don’t you'], 'Igen: can, megfordítva can’t.', 'A can segítőt fordítod meg: can’t you?'),
            Q('Nem vagy fáradt, ugye?', 'You aren’t tired, ___?', ['are you', 'aren’t you'], 'Pontosan: tagadás után állító vége van.', 'A mondat már tagad, ezért a vége állít: are you?'),
            S(4, 5, 'Ha nincs segítő: do, does, did', 'A rejtett do itt is előjön, mint a kérdésnél.'),
            Q('Itt dolgozik, ugye?', 'She works here, ___?', ['doesn’t she', 'isn’t she', 'don’t she'], 'Így van: works mögött a does rejtőzik.', 'A works mögött a does rejtőzik: doesn’t she?'),
            S(6, 7, 'A végén névmás', 'Anna helyett she. És a különc: I’m late, aren’t I?'),
            O('Rakd össze: Hazamentek, ugye?', 'They went home, didn’t they?', ['don’t'], 'Szuper! A múlthoz did kell.', 'They went home, didn’t they? A went múlt idő, ezért did.'),
        ],
        crib: [['Állítás után', 'You *are* tired, *aren’t you*?'], ['Tagadás után', 'You *aren’t* tired, *are you*?'], ['Segítő nélkül', 'You like it, *don’t you*?|She works, *doesn’t she*?|They went, *didn’t they*?'], ['Különc', 'I’m late, *aren’t I*?'], ['Vigyázz', '~Anna is nice, isn’t Anna?~ → isn’t she?']],
    },
    sodoi: {
        screens: [
            S(1, 2, 'Fáradt vagyok. Én is.', 'Három szó: So, a segítő, és te.'),
            S(3, 4, 'A segítő a másik mondatából jön', 'Ha ott nincs, előjön a do vagy a did.'),
            Q('I like tea. Én is.', 'So ___ I.', ['do', 'am', 'like'], 'Igen: a like mögött a do rejtőzik.', 'A like sima ige, a segítője a do.'),
            Q('I was at home. Én is.', 'So ___ I.', ['was', 'did', 'am'], 'Pontosan: was után was.', 'A segítő a mondatból jön: was.'),
            S(5, 5, 'Én sem: Neither', 'A neither már magában tagad, a segítő állító marad.'),
            Q('I can’t drive. Én sem.', 'Melyik a jó?', ['Neither can I.', 'Neither can’t I.', 'So can’t I.'], 'Így van, egy tagadás elég.', 'A neither már tagad: Neither can I.'),
            S(6, 7, 'Másról is, és röviden', 'So does my brother. Vagy egyszerűen: Me too. Me neither.'),
            O('I love pizza. Rakd össze: A bátyám is.', 'So does my brother.', ['do'], 'Szuper! My brother = he, ezért does.', 'So does my brother. A my brother helyett he állhatna, ezért does.'),
        ],
        crib: [['Én is', 'I’m tired. → *So am I.*|I like tea. → *So do I.*'], ['Én sem', 'I can’t swim. → *Neither can I.*|I didn’t go. → *Neither did I.*'], ['Más is', 'So *does* my brother.'], ['Röviden', 'Me too. · Me neither.'], ['Vigyázz', '~So I do.~ → So do I.']],
    },
};
