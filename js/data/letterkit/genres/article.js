// A cikk végigvezetése. A mezők leírása: ../complaint.js; title: a másik téma címe. Megszólítás helyett cím van.
import { skip } from '../gaps.js';
import { CHILD } from './shared.js';

const ALTHOUGH = ['but', 'Mi volt a nehézség?', 'Although', ', we had a great time.', 'Ez a nehézség, és mégis jó lett a vége.', 'Sima mondat, but nélkül. A you helyett we.'];
const WORTH = ['tip', 'Mit tanácsolok?', 'It is worth', '.', 'Ez a tanács, ezzel ad valamit a cikk az olvasónak.', 'A worth után -ing végződés kell.'];

export const article = {
    id: 'article', base: 'Túrázás', optional: ['child', 'such', 'cond3', 'makesure'],
    task: ['A magazine is looking for [articles] about [free time].', 'Many people [feel tired all the time].', 'You think [hiking] helps.', 'You [hated walking] as a child.', 'You [climbed your first mountain] in [the rain], but you [had a great time].', 'Your brother works in a bank.', '[Write an article] and [give the readers some advice].', 'Say [who should try it].'],
    from: { hello: 0, nowadays: 1, way: 2, child: 3, forget: 4, although: 4, worth: 6, recommend: 7 },
    clues: [
        ['Hol jelenik meg, kinek írok?', 0, 'Kinek?', 'egy újság olvasóinak', 'cím, ami felkelti a figyelmet', 'Az olvasó nem kérte, hogy írj neki. A cím dönti el, elkezdi-e.'],
        ['Mi az olvasó gondja?', 1, 'Mi a gond?', 'mindenki fáradt', 'Nowadays more and more people feel tired', 'Azzal kezdesz, ami az olvasóval is megesik. Így magára ismer.'],
        ['Mit ajánlok rá?', 2, 'Mit ajánlok?', 'túrázást', 'Hiking is the best way to …', 'Ez a cikk lényege, ezért rögtön az elejére kerül.'],
        ['Milyen voltam régen?', 3, 'Régen', 'utáltam gyalogolni', 'When I was a child, I used to hate walking', 'Aki maga is utálta, annak jobban elhiszik.'],
        ['Mi az élményem?', 4, 'Élmény', 'az első hegy, esőben', 'I will never forget the day when I …', 'Egy konkrét nap többet ér, mint tíz általános mondat.'],
        ['Mit tanácsolok?', 6, 'Tanács', 'rövid séta, jó cipő', 'It is worth starting … Make sure you …', 'A jó cikk ad is valamit: mit csináljon az olvasó holnap.'],
        ['Kinek ajánlom?', 7, 'Kinek?', 'akinek pihenés kell', 'I would highly recommend hiking to anyone who …', 'Ezzel zárod, és az olvasó eldöntheti, neki szól-e.'],
        skip(5, 'a testvér a bankban'),
    ],
    cases: [
        { id: 'cooking', task: ['A website is looking for [articles] about [everyday life].', 'Many people [buy ready-made food].', 'You think [cooking] is a better idea.', 'You [ate pizza every day] as a student.', 'You [made your first soup]. It was [too salty], but you [ate it all].', 'Your kitchen has two windows.', '[Write an article] and [give the readers some advice].', 'Say [who should try it].'],
            name: 'Főzés', title: '[Cook It Yourself!]', words: 'ready-made food = készétel, burn = odaéget, recipe = recept', note: 'Hiking helyett cooking. A tanács és az élmény is a konyhából jön.', lines: [
            ['nowadays', 'Nowadays more and more people [buy ready-made food].', 'Manapság egyre többen vesznek készételt.', ''],
            ['way', '[Cooking] is the best way to get away from the rat race and everyday life.', 'A főzés a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
            ['child', 'When I was [a student], I used to [eat pizza every day].', 'Diákkoromban minden nap pizzát ettem.', ''],
            ['forget', 'I will never forget the day when I [made my first soup].', 'Sosem felejtem el azt a napot, amikor megfőztem az első levesemet.'],
            ['although', 'Although [it was too salty], we [ate it all].', 'Bár túl sós volt, az egészet megettük.'],
            ['such', 'It was such [a good feeling] that I [cooked again the next day].', 'Olyan jó érzés volt, hogy másnap megint főztem.'],
            ['cond3', 'If I had known about [this], I would have [learned to cook earlier].', 'Ha tudtam volna erről, korábban megtanultam volna főzni.'],
            ['worth', 'It is worth [trying an easy recipe first].', 'Érdemes először egy könnyű receptet kipróbálni.', ''],
            ['makesure', 'Make sure you [have everything at home].', 'Nézd meg, hogy minden megvan-e otthon.'],
            ['recommend', 'I would highly recommend [cooking] to anyone who [likes good food].', 'Nagyon ajánlom a főzést mindenkinek, aki szereti a jó ételeket.', '']] },
        { id: 'reading', task: ['A school magazine is looking for [articles] about [the evenings].', 'Many people [look at a screen before bed].', 'You think [reading] is better.', 'You [found books boring] at school.', 'You and a friend [finished your first novel]. It was [late], but you [talked about it for hours].', 'The library is next to the post office.', '[Write an article] and [give the readers some advice].', 'Say [who should try it].'],
            name: 'Olvasás', title: '[Put Your Phone Down and Read!]', words: 'screen = képernyő, novel = regény, page = oldal', note: 'A tevékenység neve itt is -ing: reading.', lines: [
            ['nowadays', 'Nowadays more and more people [look at a screen before bed].', 'Manapság egyre többen néznek képernyőt lefekvés előtt.', ''],
            ['way', '[Reading] is the best way to get away from the rat race and everyday life.', 'Az olvasás a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
            ['child', 'When I was [at school], I used to [find books boring].', 'Iskolás koromban unalmasnak találtam a könyveket.', ''],
            ['forget', 'I will never forget the day when I [finished my first novel].', 'Sosem felejtem el azt a napot, amikor kiolvastam az első regényemet.'],
            ['although', 'Although [it was late], we [talked about it for hours].', 'Bár késő volt, órákig beszéltünk róla.'],
            ['such', 'It was such [an exciting story] that I [read it twice].', 'Olyan izgalmas történet volt, hogy kétszer is elolvastam.'],
            ['cond3', 'If I had known about [this], I would have [turned off my phone earlier].', 'Ha tudtam volna erről, korábban kikapcsoltam volna a telefonomat.'],
            ['worth', 'It is worth [reading ten pages a day].', 'Érdemes napi tíz oldalt olvasni.', ''],
            ['makesure', 'Make sure you [choose a topic you like].', 'Mindenképp olyan témát válassz, amelyet szeretsz.'],
            ['recommend', 'I would highly recommend [reading] to anyone who [cannot sleep well].', 'Nagyon ajánlom az olvasást mindenkinek, aki nem alszik jól.', '']] },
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
