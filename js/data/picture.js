// Kepleiras vazlattal: hat lepes, amely minden kepnel ugyanaz (OUTLINE), es a tanar vegigvezetese a sajat kepunkon (PICTURE_WALK).
// A vegigvezetes formatuma: js/data/phrases/walk.js. A lepes eleme itt a kep egy resze (js/picturescene.js, data-part).
// Ha a tanar szovege valtozik, a hangot ujra kell gyartani: python tools/lecke-hang.py kepleiras
import { parseWalks } from './phrases/walk.js';

export const PICTURE_VOICE = 'kepleiras';

// a kep, amit a tanar vegigmond; a harmadik mezo segito szavak (mint a SCENES-nel, js/data/speaking.js)
export const PARK = ['A picture of a family in the park by a lake. In the background there are mountains and a boat on the lake. On the left a girl is playing with a dog. In the foreground a couple are having a picnic on a blanket. On the right an old man is reading a newspaper on a bench. It is sunny.',
    'Délután a parkban', 'lake, boat, mountains, girl, dog, ball, couple, picnic, blanket, basket, old man, bench, newspaper, sunny'];

// [mit csinalok, kerdes, amire felelek, mondatkezdesek]
export const OUTLINE = [
    ['Az egész kép', 'Kik vannak rajta, és hol?', ['This picture shows …', 'In this picture, I can see …']],
    ['Hol és mikor készült', 'Mi árulja el a helyet és az időt?', ['It was taken in …', 'It must have been taken in summer, because …']],
    ['Mi hol van', 'Merre induljak el a képen?', ['In the background, there is …', 'On the left, …', 'In the foreground, …', 'On the right, …']],
    ['Ki mit csinál', 'Mi történik éppen?', ['She is playing with …', 'They are having …']],
    ['Mire gondolok', 'Látom, vagy csak gondolom?', ['He looks …', 'They must be …', 'She might be …']],
    ['Vélemény', 'Tetszik, és miért?', ['I like this picture, because …', 'It reminds me of …']],
];

export const PICTURE_WALK = parseWalks([String.raw`
# park | Így írok le egy képet
=  | Miért kell vázlat?
Ha megmutatnak egy képet, nem a szavak hiányoznak először, hanem az, hogy mivel kezdjem. [[b:1. egész kép]][[b:2. hol, mikor]][[b:3. mi hol van, ki mit csinál]][[b:4. mire gondolok, tetszik-e]] Ezért mindig ugyanazon az úton megyünk végig.
Messziről indulunk, közelebb megyünk, és a végén elmondjuk, mit gondolunk. Ha ezt tudod, bármilyen képpel elboldogulsz.
= whole | Az egész kép egy mondatban
[[clr]][[b:*This picture shows* a family in the park.]]Az első mondat csak annyi, hogy kik vannak rajta, és hol. {This picture shows a family in the park.} A képen egy család van a parkban.
Így is kezdheted. [[b:*In this picture, I can see* a family.]]{In this picture, I can see a family.} Ezen a képen egy családot látok.
Vigyázz, magyarul azt mondjuk, a képen, az angol viszont belenéz a képbe! [[b:in the picture, ~on the picture~]] Ezért {in the picture,} és nem {on.}
= sky | Hol és mikor készült?
[[clr]][[b:*It was taken* in a park.]]A képet valaki készítette, de nem tudjuk, ki. Ezért így mondjuk: {It was taken in a park.} Egy parkban készült.
Most nézz az égre, és a ruhákra! Nem voltam ott, csak kikövetkeztetem, hogy nyár volt. Erre való a {must have been taken.}
[[b:*It must have been taken* in summer,]][[b:*because* the sun is shining.]]{It must have been taken in summer, because the sun is shining.} Biztosan nyáron készült, mert süt a nap.
Mondd meg mindig azt is, miből gondolod! A {because} után egy egész mondat jön, és máris többet beszéltél.
= background | Elindulok hátulról
[[clr]][[b:*In the* background, there is a lake.]]Ha ide-oda ugrálsz, a másik elveszti a fonalat, és te is. Ezért válassz egy irányt! Mi hátulról jövünk előre.
Mi van ott hátul? {In the background, there is a lake.} A háttérben egy tó van.
Ha több dolog van, {there are} kell. [[b:In the background, there *are* mountains.]]{In the background, there are mountains.} A háttérben hegyek vannak.
= left | Bal oldalon
[[clr]][[b:*On the* left, a girl is playing with a dog.]]Most jöjjön a bal oldal! {On the left, a girl is playing with a dog.} Bal oldalon egy lány játszik egy kutyával.
Figyeld meg az elejét! A háttérnek van mélysége, abban benne vagy, ezért {in.} [[b:*in the* background, *in the* foreground]][[b:*on the* left, *on the* right]]A bal és a jobb oldal csak egy oldal, ahhoz {on} kell.
= foreground | Elöl, vagyis az előtérben
[[clr]][[b:*In the* foreground, a couple]][[b:*are having* a picnic.]]Ami hozzád a legközelebb van, az az előtér. {In the foreground, a couple are having a picnic.} Az előtérben egy pár piknikezik.
Miért kell ide {-ing?} Mert a kép egyetlen pillanatot kapott el, és mi azt mondjuk el, ami akkor éppen történik.
Ha azt mondod, {they have a picnic,} az azt jelenti, hogy szoktak piknikezni. Azt pedig egy képről nem tudhatod.
= right | Most te jössz: jobb oldalon
[[clr]][[b:*On the* right, an old man …]]Nézd meg a jobb oldalt! Egy idős férfi újságot olvas egy padon. Hogyan mondanád? [[5]] {On the right, an old man is reading a newspaper on a bench.} [[b:*is reading* a newspaper on a bench.]]
= foreground | Látom, vagy csak gondolom?
[[clr]][[b:látom: They *are* sitting on the grass.]]Amit látok, azt egyszerűen kimondom. {They are sitting on the grass.} A fűben ülnek.
Amit csak gondolok, ahhoz más szó kell. [[b:biztos vagyok benne: They *must be* married.]]Ha majdnem biztos vagyok benne: {They must be married.} Biztosan házasok.
Ha csak lehet, hogy úgy van: [[b:lehet: They *might be* on holiday.]]{They might be on holiday.} Lehet, hogy nyaralnak.
Az arcokról is beszélhetsz. [[b:They *look* happy.]]{They look happy.} Boldognak tűnnek. Itt nem kell {are,} mert a {look} már az ige.
= whole | A végén: mit gondolok róla?
[[clr]][[b:*I like this picture, because*]][[b:*it reminds me of* my holiday.]]Ne hagyd abba félúton! Egy véleménnyel szépen lezárod. {I like this picture, because it reminds me of my holiday.} Tetszik ez a kép, mert a nyaralásomra emlékeztet.
Azt is mondhatod, hogy szívesen ott lennél. [[b:*I would like to be* there.]]{I would like to be there.} Szeretnék ott lenni.
=  | Ha nem jut eszedbe egy szó
[[clr]][[b:*It is something* you sit on.]]Ilyenkor ne állj meg, írd körül! {It is something you sit on.} Ez olyasmi, amin ülni lehet.
Embernél {somebody} kell. [[b:*It is somebody* who works in a park.]]{It is somebody who works in a park.} Ez valaki, aki egy parkban dolgozik.
A vizsgán ez nem hiba, hanem ügyesség. A legrosszabb a csend.
=  | Most mondd el te!
Ugyanezt a képet kapod meg, mellette a vázlattal. Nem kell szóról szóra úgy mondanod, ahogy én. Menj végig a lépéseken, és mindegyikhez mondj egy vagy két mondatot!
`]).park;
