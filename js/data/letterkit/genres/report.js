// A beszámoló végigvezetése. A mezők leírása: ../complaint.js; title: a másik téma címe. Megszólítás helyett cím van.
import { BAD, skip } from '../gaps.js';

const MOST = ['best', 'Mi tetszett a legjobban?', 'What I liked most was', '.', 'Ez volt a legjobb benne.', 'Csak a dolog kell, nem egész mondat.'];
const DELAY = ['because', 'Mi okozta a gondot?', 'Because of', ', we had to wait.', 'Ez az oka, hogy várni kellett.', 'A because of után csak egy dolog jön, ige nélkül.'];
const FIX = ['fix', 'Mit javaslok?', 'In my opinion,', 'is the best solution.', 'Ez a javaslat, ezért írod a beszámolót.', 'A javaslat itt egy dolog neve, ezért az ige -ing végződést kap.'];

export const report = {
    id: 'report', base: 'Menza', optional: ['told', 'liked', 'add', 'imagine'],
    task: ['Your school wants to know [what students think about the canteen].', 'People say it is [not very popular].', 'When you arrived, [the walls were freshly painted].', '[The staff were friendly].', '[The food was fresh], but there was [a long queue] and [the tables were not clean].', 'You had a maths lesson before lunch.', '[Write a report] and say [what the school should change].'],
    from: { hello: 6, aim: 0, told: 1, notice: 2, liked: 3, although: 4, becauseof: 4, add: 4, opinion: 6 },
    clues: [
        ['Miről és kinek kell beszámolnom?', 0, 'Miről?', 'a menzáról, az iskolának', 'The aim of this report is to …', 'A beszámoló első mondata kimondja a célt. Aki olvassa, dönteni akar belőle.'],
        ['Mit mondanak róla mások?', 1, 'Mit mondanak?', 'nem népszerű', 'I was told that the canteen was not very popular', 'Mindegy, ki mondta. Itt a szenvedő a legtermészetesebb.'],
        ['Mit vettem észre, amikor odaértem?', 2, 'Mit láttam?', 'kifestették a falakat', 'I noticed that the walls had been painted', 'A Findings részben azt írod le, amit láttál, nem azt, amit gondolsz.'],
        ['Mi volt jó?', 3, 'Mi volt jó?', 'a személyzet', 'What I liked most was the friendly staff', 'Egy jó beszámoló nem csak panaszkodik.'],
        ['Mi volt a baj?', 4, 'Mi volt a baj?', 'sor, piszkos asztalok', 'Because of the long queue, … In addition, …', 'Két baj van, mindkettőre kell egy mondat.'],
        ['Mit kell javasolnom?', 6, 'Javaslat', 'korábbi nyitás', 'In my opinion, opening earlier is …', 'Ezért kérték a beszámolót. A végére kerül, külön alcím alá.'],
        skip(5, 'a matekóra'),
    ],
    cases: [
        { id: 'library', task: ['Your town wants to know [what people think about the library].', 'People say it is [too quiet for young people].', 'When you arrived, [the old lamps were working again].', 'You loved [the reading room].', '[There were many books], but [no new ones]. [The internet was slow], and [the library closes too early].', 'You have a blue library card.', '[Write a report] and say [what the library should change].'],
            name: 'Könyvtár', title: '[Report on the Town Library]', words: 'shelf = polc, repair = megjavít, close = bezár', note: 'Más a hely, de a három alcím és a sorrend marad.', lines: [
            ['aim', 'The aim of this report is to [describe the town library].', 'A beszámoló célja, hogy bemutassa a városi könyvtárat.', 'Introduction'],
            ['told', 'I was told that [the library] was [too quiet for young people].', 'Azt mondták nekem, hogy a könyvtár túl csendes a fiataloknak.'],
            ['notice', 'When I arrived at [the library], I noticed that [the old lamps] had been [repaired].', 'Amikor a könyvtárba értem, észrevettem, hogy a régi lámpákat megjavították.', 'Findings'],
            ['liked', 'What I liked most was [the reading room].', 'A legjobban az olvasóterem tetszett.'],
            ['although', 'Although [there were many books], we [could not find any new ones].', 'Bár sok könyv volt, újat nem találtunk.'],
            ['becauseof', 'Because of [the slow internet], we had to [use our own phones].', 'A lassú internet miatt a saját telefonunkat kellett használnunk.'],
            ['add', 'In addition, [the library closes too early].', 'Ezenkívül a könyvtár túl korán zár.'],
            ['imagine', 'If [there were more computers], I would be [more satisfied].', 'Ha több számítógép lenne, elégedettebb lennék.', 'Recommendation'],
            ['opinion', 'In my opinion, [staying open until eight] is [the best solution].', 'Szerintem a nyolcig tartó nyitvatartás a legjobb megoldás.']] },
        { id: 'gym', task: ['A sports centre wants to know [what visitors think about it].', 'People say [the prices are too high].', 'When you arrived, [the car park was closed].', 'You loved [the swimming pool].', '[The machines were new], but you [could not use all of them]. [The changing rooms were crowded], and [there was no café].', 'Your trainers are blue.', '[Write a report] and say [what the centre should change].'],
            name: 'Sportközpont', title: '[Report on the Sports Centre]', words: 'changing room = öltöző, machine = gép, crowded = zsúfolt', note: 'A baj itt az öltöző, a javaslat pedig több óra este.', lines: [
            ['aim', 'The aim of this report is to [describe the new sports centre].', 'A beszámoló célja, hogy bemutassa az új sportközpontot.', 'Introduction'],
            ['told', 'I was told that [the prices] were [too high].', 'Azt mondták nekem, hogy túl magasak az árak.'],
            ['notice', 'When I arrived at [the centre], I noticed that [the car park] had been [closed].', 'Amikor a központba értem, észrevettem, hogy a parkolót lezárták.', 'Findings'],
            ['liked', 'What I liked most was [the swimming pool].', 'A legjobban az uszoda tetszett.'],
            ['although', 'Although [the machines were new], we [could not use all of them].', 'Bár a gépek újak voltak, nem tudtuk mindet használni.'],
            ['becauseof', 'Because of [the crowded changing rooms], we had to [wait outside].', 'A zsúfolt öltözők miatt kint kellett várnunk.'],
            ['add', 'In addition, [there was no café].', 'Ezenkívül nem volt kávézó.'],
            ['imagine', 'If [the prices were lower], I would be [a regular visitor].', 'Ha alacsonyabbak lennének az árak, rendszeres látogató lennék.', 'Recommendation'],
            ['opinion', 'In my opinion, [offering more evening classes] is [the best solution].', 'Szerintem a több esti óra a legjobb megoldás.']] },
    ],
    gaps: [[...BAD.slice(0, 4), 'Ezt láttad, amikor odaértél.', 'A szövegben was vagy were áll. A beszámolóban egy lépéssel hátrébb: had been.'], MOST, DELAY, FIX],
    texts: [
        { id: 'museum', text: [['The entrance was closed.', 'bad'], ['You liked the old photos the most.', 'best'], ['There was a long queue.', 'because'], ['They should sell tickets online.', 'fix'], ['Your ticket was blue.', 'extra']],
            answers: { bad: ['the entrance had been closed'], best: ['the old photos'], because: ['the long queue', 'a long queue'], fix: ['selling tickets online'] } },
        { id: 'park', text: [['You had an ice cream.', 'extra'], ['The benches were repaired.', 'bad'], ['There was heavy rain.', 'because'], ['You liked the playground the most.', 'best'], ['They should plant more trees.', 'fix']],
            answers: { bad: ['the benches had been repaired'], best: ['the playground'], because: ['the heavy rain', 'heavy rain'], fix: ['planting more trees'] } },
        { id: 'station', text: [['You liked the new café the most.', 'best'], ['The clock was removed.', 'bad'], ['They should open a second ticket office.', 'fix'], ['Your train was red.', 'extra'], ['There was a technical problem.', 'because']],
            answers: { bad: ['the clock had been removed'], best: ['the new café', 'the new cafe'], because: ['a technical problem', 'the technical problem'], fix: ['opening a second ticket office'] } },
        { id: 'cinema', text: [['The seats were changed.', 'bad'], ['There was a power cut.', 'because'], ['You saw a comedy.', 'extra'], ['They should start the films earlier.', 'fix'], ['You liked the sound the most.', 'best']],
            answers: { bad: ['the seats had been changed'], best: ['the sound'], because: ['a power cut', 'the power cut'], fix: ['starting the films earlier'] } },
    ],
};
