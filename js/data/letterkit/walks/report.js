// A beszámoló végigvezetése. A mezők leírása: ../walks.js.
import { BAD } from '../gaps.js';

const MOST = ['best', 'Mi tetszett a legjobban?', 'What I liked most was', '.', 'Ez volt a legjobb benne.', 'Csak a dolog kell, nem egész mondat.'];
const DELAY = ['because', 'Mi okozta a gondot?', 'Because of', ', we had to wait.', 'Ez az oka, hogy várni kellett.', 'A because of után csak egy dolog jön, ige nélkül.'];
const FIX = ['fix', 'Mit javaslok?', 'In my opinion,', 'is the best solution.', 'Ez a javaslat, ezért írod a beszámolót.', 'A javaslat itt egy dolog neve, ezért az ige -ing végződést kap.'];

export const report = {
    id: 'report', base: 'Menza', optional: ['told', 'comp', 'liked', 'waiting', 'add', 'imagine', 'worth'],
    task: ['Your school wants to know [what students think about the canteen].', 'You had lunch there last week and [looked around].', '[Write a report] of about [150 words] for the school. Include these points:', '– [the aim] of your report', '– [what was good]', '– [what the problems were]', '– [what the school should change]'],
    from: { hello: 2, aim: 3, told: 0, notice: 4, liked: 4, comp: 4, although: 5, waiting: 5, becauseof: 5, add: 5, imagine: 6, opinion: 6, reason: 6, worth: 6 },
    clues: [
        ['Mit kell írnom, és milyen hosszan?', 2, 'Mit?', 'beszámolót, százötven szót', 'Introduction, Findings, Recommendation', 'A beszámolónak címe és alcímei vannak. Megszólítás nincs.'],
        ['Ki kíváncsi rá, és mire?', 0, 'Ki, mire?', 'az iskola, a menzára', 'Report on the School Canteen', 'Aki olvassa, dönteni akar belőle.'],
        ['Honnan tudom, milyen?', 1, 'Honnan tudom?', 'ott ebédeltem, és körülnéztem', 'When I arrived at the canteen, …', 'Azt írod le, amit láttál, nem azt, amit képzelsz.'],
        ['Mi a célom?', 3, '1. pont', 'bemutatni a menzát', 'The aim of this report is to …', 'A beszámoló első mondata kimondja a célt.', [['Mire céloztam?', 'Az aim itt nem célzást jelent, hanem célt: miért íródott.'], ['Kié a beszámoló?', 'Az aim azt jelenti: cél.']]],
        ['Mi volt jó?', 4, '2. pont', 'kifestett falak, kedves személyzet, jó ár', 'I noticed that … What I liked most was …', 'Ezt te találod ki. Egy jó beszámoló nem csak panaszkodik.', [['Ki volt jó?', 'A what azt jelenti: mi. A ki who lenne.'], ['Mi lesz jó?', 'A was múlt idő: mi volt jó.']]],
        ['Mik voltak a gondok?', 5, '3. pont', 'várakozás, sor, piszkos asztalok', 'Because of the long queue, … In addition, …', 'Többes számban kérdezi, tehát egy gond kevés. Ezt is te találod ki.', [['Milyen feladatokat kaptam?', 'A problems itt gondokat jelent.'], ['Kinek volt gondja?', 'A what azt jelenti: mi. A ki who lenne.']]],
        ['Min változtasson az iskola?', 6, '4. pont', 'nyissanak korábban', 'In my opinion, opening earlier is …', 'Ezért kérték a beszámolót. A végére kerül, külön alcím alá.', [['Mi változott meg?', 'A should change azt jelenti: min kellene változtatni.'], ['Melyik iskolába menjek át?', 'Az iskola változtat, nem te váltasz iskolát.']]],
    ],
    cases: [
        { id: 'library', name: 'Könyvtár', title: '[Report on the Town Library]', words: 'shelf = polc, repair = megjavít, close = bezár',
            note: 'Más a hely, de a három alcím és a sorrend marad.',
            task: ['Your town wants to know [what people think about the library].', 'You spent an afternoon there and [looked around].', '[Write a report] of about [150 words] for the town. Include these points:', '– [the aim] of your report', '– [what was good]', '– [what the problems were]', '– [what the library should change]'],
            lines: [
                ['aim', 'The aim of this report is to describe [the town library].', 'A beszámoló célja, hogy bemutassa a városi könyvtárat.', 'Introduction'],
                ['told', 'I was told that [the library] was [too quiet for young people].', 'Azt mondták nekem, hogy a könyvtár túl csendes a fiataloknak.'],
                ['notice', 'When I arrived at [the library], I noticed that [the old lamps] had been [repaired].', 'Amikor a könyvtárba értem, észrevettem, hogy a régi lámpákat megjavították.', 'Findings'],
                ['liked', 'What I liked most was [the reading room].', 'A legjobban az olvasóterem tetszett.'],
                ['comp', '[It] was [warmer] than [my flat], so I [stayed until closing time].', 'Melegebb volt, mint a lakásom, ezért zárásig maradtam.'],
                ['although', 'Although [there were many books], we [could not find any new ones].', 'Bár sok könyv volt, újat nem találtunk.'],
                ['waiting', 'We had been [working for an hour] when [the internet stopped].', 'Már egy órája dolgoztunk, amikor leállt az internet.'],
                ['becauseof', 'Because of [the slow internet], we had to [use our own phones].', 'A lassú internet miatt a saját telefonunkat kellett használnunk.'],
                ['add', 'In addition, [the library closes too early].', 'Ezenkívül a könyvtár túl korán zár.'],
                ['imagine', 'If [there were more computers], I would be [more satisfied].', 'Ha több számítógép lenne, elégedettebb lennék.', 'Recommendation'],
                ['opinion', 'In my opinion, [staying open until eight] is [the best solution].', 'Szerintem a nyolcig tartó nyitvatartás a legjobb megoldás.'],
                ['reason', 'That is the reason why I [suggest longer opening hours].', 'Ez az oka, hogy hosszabb nyitvatartást javaslok.'],
                ['worth', 'It is worth [asking young people too].', 'Érdemes a fiatalokat is megkérdezni.']] },
        { id: 'gym', name: 'Sportközpont', title: '[Report on the Sports Centre]', words: 'changing room = öltöző, machine = gép, crowded = zsúfolt',
            note: 'A baj itt az öltöző, a javaslat pedig több óra este.',
            task: ['A sports centre wants to know [what visitors think about it].', 'You tried it last week and [looked around].', '[Write a report] of about [150 words] for the centre. Include these points:', '– [the aim] of your report', '– [what was good]', '– [what the problems were]', '– [what the centre should change]'],
            lines: [
                ['aim', 'The aim of this report is to describe [the new sports centre].', 'A beszámoló célja, hogy bemutassa az új sportközpontot.', 'Introduction'],
                ['told', 'I was told that [the prices] were [too high].', 'Azt mondták nekem, hogy túl magasak az árak.'],
                ['notice', 'When I arrived at [the centre], I noticed that [the car park] had been [closed].', 'Amikor a központba értem, észrevettem, hogy a parkolót lezárták.', 'Findings'],
                ['liked', 'What I liked most was [the swimming pool].', 'A legjobban az uszoda tetszett.'],
                ['comp', '[It] was [bigger] than [the old one], so I [had enough space].', 'Nagyobb volt, mint a régi, ezért elég helyem volt.'],
                ['although', 'Although [the machines were new], we [could not use all of them].', 'Bár a gépek újak voltak, nem tudtuk mindet használni.'],
                ['waiting', 'We had been [swimming for ten minutes] when [the lights went out].', 'Már tíz perce úsztunk, amikor kialudtak a fények.'],
                ['becauseof', 'Because of [the crowded changing rooms], we had to [wait outside].', 'A zsúfolt öltözők miatt kint kellett várnunk.'],
                ['add', 'In addition, [there was no café].', 'Ezenkívül nem volt kávézó.'],
                ['imagine', 'If [the prices were lower], I would be [a regular visitor].', 'Ha alacsonyabbak lennének az árak, rendszeres látogató lennék.', 'Recommendation'],
                ['opinion', 'In my opinion, [offering more evening classes] is [the best solution].', 'Szerintem a több esti óra a legjobb megoldás.'],
                ['reason', 'That is the reason why I [suggest more classes after six].', 'Ez az oka, hogy több órát javaslok hat után.'],
                ['worth', 'It is worth [asking older visitors too].', 'Érdemes az idősebb látogatókat is megkérdezni.']] },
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
