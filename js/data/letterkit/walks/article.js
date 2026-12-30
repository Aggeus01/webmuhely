// A cikk végigvezetése. A mezők leírása: ../walks.js.
import { CHILD } from './shared.js';

const ALTHOUGH = ['but', 'Mi volt a nehézség?', 'Although', ', we had a great time.', 'Ez a nehézség, és mégis jó lett a vége.', 'Sima mondat, but nélkül. A you helyett we.'];
const WORTH = ['tip', 'Mit tanácsolok?', 'It is worth', '.', 'Ez a tanács, ezzel ad valamit a cikk az olvasónak.', 'A worth után -ing végződés kell.'];

export const article = {
    id: 'article', base: 'Túrázás', optional: ['child', 'becauseof', 'such', 'liked', 'cond3', 'makesure', 'add', 'opinion'],
    task: ['A magazine is looking for [articles about free time].', 'Many readers [feel tired all the time].', '[Write an article] of about [150 words] for the magazine. Include these points:', '– [what you do] to relax', '– [how you started] it', '– [what the readers should do] first', '– [who should try it]'],
    from: { hello: 0, nowadays: 1, way: 3, child: 4, forget: 4, becauseof: 4, although: 4, such: 4, liked: 4, worth: 5, makesure: 5, add: 5, opinion: 6, recommend: 6 },
    clues: [
        ['Mit kell írnom, és milyen hosszan?', 2, 'Mit?', 'cikket, százötven szót', 'cím, élmény, tanács, ajánlás', 'A cikk nem levél: nincs megszólítás és nincs elköszönés. Cím van helyette.'],
        ['Hol jelenik meg, és miről szól?', 0, 'Hol, miről?', 'egy újságban, a szabadidőről', 'Time to Go Hiking!', 'Az olvasó nem kérte, hogy írj neki. A cím dönti el, elkezdi-e.'],
        ['Mi az olvasó gondja?', 1, 'Mi a gond?', 'állandóan fáradt', 'Nowadays more and more people feel tired', 'Azzal kezdesz, ami az olvasóval is megesik. Így magára ismer.'],
        ['Mit csinálok, hogy kikapcsolódjak?', 3, '1. pont', 'túrázom', 'Hiking is the best way to …', 'Te választod ki, miről írsz. Olyat válassz, amihez tudod az angol szavakat!', [['Mi a munkám?', 'A to relax azt jelenti: hogy pihenj. Nem a munkádat kéri.'], ['Miért vagyok fáradt?', 'A what you do azt jelenti: mit csinálsz.']]],
        ['Hogyan kezdtem el?', 4, '2. pont', 'régen utáltam, aztán megmásztam egy hegyet', 'When I was a child, … I will never forget …', 'Ezt te találod ki. Egy konkrét nap többet ér, mint tíz általános mondat.', [['Mikor hagytam abba?', 'A started azt jelenti: elkezdted.'], ['Ki kezdte el velem?', 'A how azt jelenti: hogyan. A ki who lenne.']]],
        ['Mit tegyen először az olvasó?', 5, '3. pont', 'rövid séta, jó cipő', 'It is worth starting … Make sure you …', 'A jó cikk ad is valamit: mit csináljon az olvasó holnap.', [['Ki olvassa a cikket?', 'A what azt jelenti: mit. A ki who lenne.'], ['Mit tett az első olvasó?', 'A first itt azt jelenti: először.']]],
        ['Kinek ajánlom?', 6, '4. pont', 'akinek pihenés kell', 'I would highly recommend hiking to anyone who …', 'Ezzel zárod, és az olvasó eldöntheti, neki szól-e.', [['Ki próbálta már?', 'A should try azt jelenti: ki próbálja ki.'], ['Ki próbáljon meg megállítani?', 'A try it azt jelenti: kipróbálni.']]],
    ],
    cases: [
        { id: 'cooking', name: 'Főzés', title: '[Cook It Yourself!]', words: 'ready-made food = készétel, burn = odaéget, recipe = recept',
            note: 'Hiking helyett cooking. A tanács és az élmény is a konyhából jön.',
            task: ['A website is looking for [articles about everyday life].', 'Many readers [buy ready-made food].', '[Write an article] of about [150 words] for the website. Include these points:', '– [what you do] instead', '– [how you started] it', '– [what the readers should do] first', '– [who should try it]'],
            lines: [
                ['nowadays', 'Nowadays more and more people [buy ready-made food].', 'Manapság egyre többen vesznek készételt.', ''],
                ['way', '[Cooking] is the best way to get away from the rat race and everyday life.', 'A főzés a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
                ['child', 'When I was [a student], I used to [eat pizza every day].', 'Diákkoromban minden nap pizzát ettem.', ''],
                ['forget', 'I will never forget the day when I [made my first soup].', 'Sosem felejtem el azt a napot, amikor megfőztem az első levesemet.'],
                ['becauseof', 'Because of [the smoke], we had to [open all the windows].', 'A füst miatt az összes ablakot ki kellett nyitnunk.'],
                ['although', 'Although [it was too salty], we [ate it all].', 'Bár túl sós volt, az egészet megettük.'],
                ['such', 'It was such [a good feeling] that I [cooked again the next day].', 'Olyan jó érzés volt, hogy másnap megint főztem.'],
                ['liked', 'What I liked most was [the smell in the kitchen].', 'A legjobban a konyhai illat tetszett.'],
                ['cond3', 'If I had known about [this], I would have [learned to cook earlier].', 'Ha tudtam volna erről, korábban megtanultam volna főzni.'],
                ['worth', 'It is worth [trying an easy recipe first].', 'Érdemes először egy könnyű receptet kipróbálni.', ''],
                ['makesure', 'Make sure you [have everything at home].', 'Nézd meg, hogy minden megvan-e otthon.'],
                ['add', 'In addition, [expensive tools are not necessary].', 'Ezenkívül drága eszközök sem kellenek hozzá.'],
                ['opinion', 'In my opinion, [cooking at home] is [the best hobby].', 'Szerintem az otthoni főzés a legjobb hobbi.', ''],
                ['recommend', 'I would highly recommend [cooking] to anyone who [likes good food].', 'Nagyon ajánlom a főzést mindenkinek, aki szereti a jó ételeket.']] },
        { id: 'reading', name: 'Olvasás', title: '[Put Your Phone Down and Read!]', words: 'screen = képernyő, novel = regény, page = oldal',
            note: 'A tevékenység neve itt is -ing: reading.',
            task: ['A school magazine is looking for [articles about the evenings].', 'Many readers [look at a screen before bed].', '[Write an article] of about [150 words] for the magazine. Include these points:', '– [what you do] to relax', '– [how you started] it', '– [what the readers should do] first', '– [who should try it]'],
            lines: [
                ['nowadays', 'Nowadays more and more people [look at a screen before bed].', 'Manapság egyre többen néznek képernyőt lefekvés előtt.', ''],
                ['way', '[Reading] is the best way to get away from the rat race and everyday life.', 'Az olvasás a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
                ['child', 'When I was [at school], I used to [find books boring].', 'Iskolás koromban unalmasnak találtam a könyveket.', ''],
                ['forget', 'I will never forget the day when I [finished my first novel].', 'Sosem felejtem el azt a napot, amikor kiolvastam az első regényemet.'],
                ['becauseof', 'Because of [the noise in the street], we had to [close the windows].', 'Az utcai zaj miatt be kellett csuknunk az ablakokat.'],
                ['although', 'Although [it was late], we [talked about it for hours].', 'Bár késő volt, órákig beszéltünk róla.'],
                ['such', 'It was such [an exciting story] that I [read it twice].', 'Olyan izgalmas történet volt, hogy kétszer is elolvastam.'],
                ['liked', 'What I liked most was [the surprising end].', 'A legjobban a meglepő befejezés tetszett.'],
                ['cond3', 'If I had known about [this], I would have [turned off my phone earlier].', 'Ha tudtam volna erről, korábban kikapcsoltam volna a telefonomat.'],
                ['worth', 'It is worth [reading ten pages a day].', 'Érdemes napi tíz oldalt olvasni.', ''],
                ['makesure', 'Make sure you [choose a topic you like].', 'Mindenképp olyan témát válassz, amelyet szeretsz.'],
                ['add', 'In addition, [library books are not expensive].', 'Ezenkívül a könyvtári könyvek sem drágák.'],
                ['opinion', 'In my opinion, [a good book] is [the best friend].', 'Szerintem egy jó könyv a legjobb barát.', ''],
                ['recommend', 'I would highly recommend [reading] to anyone who [cannot sleep well].', 'Nagyon ajánlom az olvasást mindenkinek, aki nem alszik jól.']] },
    ],
    gaps: [CHILD, ALTHOUGH, WORTH],
    texts: [
        { id: 'swim', text: [['You hated water as a child.', 'me'], ['The water was cold.', 'but'], ['Your towel is green.', 'extra'], ['People should start with short lessons.', 'tip']],
            answers: { me: ['hate water'], but: ['the water was cold'], tip: ['starting with short lessons'] } },
        { id: 'camp', text: [['It was windy.', 'but'], ['You slept in a tent as a child.', 'me'], ['People should buy a good tent.', 'tip'], ['Your uncle is a teacher.', 'extra']],
            answers: { me: ['sleep in a tent'], but: ['it was windy'], tip: ['buying a good tent'] } },
        { id: 'music', text: [['The hall is near the station.', 'extra'], ['People should listen to live music.', 'tip'], ['You sang at home as a child.', 'me'], ['The tickets were expensive.', 'but']],
            answers: { me: ['sing at home'], but: ['the tickets were expensive'], tip: ['listening to live music'] } },
        { id: 'garden', text: [['You helped in the garden as a child.', 'me'], ['It is Friday.', 'extra'], ['The work was hard.', 'but'], ['People should grow their own vegetables.', 'tip']],
            answers: { me: ['help in the garden'], but: ['the work was hard'], tip: ['growing your own vegetables', 'growing their own vegetables'] } },
    ],
};
