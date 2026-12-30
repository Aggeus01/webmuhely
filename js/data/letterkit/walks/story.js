// A történet végigvezetése. A mezők leírása: ../walks.js.
import { BAD } from '../gaps.js';

const FIRST = ['first', 'Mi történt azon a napon?', 'I will never forget the day when I', '.', 'Ezzel indul a történet.', 'Magadról írsz, és már elmúlt: sima múlt.'];
const LONG = ['long', 'Mióta tartott már?', 'We had been', 'when the door opened.', 'Ez tartott már egy ideje, amikor történt valami.', 'A had been után -ing, a végén pedig for, mennyi ideje.'];
const TRY = ['tried', 'Mit próbáltam?', 'I tried to', ', but it was too late.', 'Ezt próbáltad.', 'A to után az ige sima alakja jön.'];

export const story = {
    id: 'story', base: 'Az utolsó busz', optional: ['becauseof', 'such', 'liked', 'told', 'tried', 'sup', 'used'],
    task: ['One winter evening you [missed the last bus].', 'Your teacher wants to read [what happened that night].', '[Write a story] of about [150 words]. Include these points:', '– [how it started]', '– [who helped you]', '– [what went wrong]', '– [how it ended]'],
    from: { hello: 2, forget: 3, waiting: 4, although: 4, becauseof: 4, liked: 4, notice: 5, told: 5, tried: 5, cond3: 6, sup: 6, used: 6, wish: 6 },
    clues: [
        ['Mit kell írnom, és milyen hosszan?', 2, 'Mit?', 'történetet, százötven szót', 'cím, kezdet, baj, vége', 'A történetnek íve van: valami elindul, baj lesz, és a végén kiderül, mi lett belőle.'],
        ['Mi a helyzet?', 0, 'Helyzet', 'lekéstem az utolsó buszt', 'The Last Bus', 'Ezt a feladat adja, ebből lesz a cím is.'],
        ['Mire kíváncsi a tanár?', 1, 'Mire kíváncsi?', 'mi történt azon az éjszakán', 'I will never forget the day when I …', 'Mesélned kell. Ebből derül ki, hogy történet kell.'],
        ['Hogyan kezdődött?', 3, '1. pont', 'lekéstem az utolsó buszt', 'I will never forget the day when I missed …', 'Az első mondat rögtön jelzi, hogy valami emlékezetes jön.', [['Ki kezdte?', 'A how azt jelenti: hogyan. A ki who lenne.'], ['Hogyan ért véget?', 'A started azt jelenti: elkezdődött.']]],
        ['Ki segített?', 4, '2. pont', 'egy idős férfi, autóval', 'when an old man stopped his car', 'A szereplőt te találod ki. Írj róla annyit, hogy lássuk: mit tett, és milyen volt vele az út!', [['Kinek segítettem?', 'A who helped you azt jelenti: ki segített neked.'], ['Miért segített?', 'A who azt jelenti: ki. A miért why lenne.']]],
        ['Mi romlott el?', 5, '3. pont', 'a megállóban maradt a telefonom', 'I noticed that my phone had been left …', 'Baj nélkül nincs történet. Elég egy egyszerű baj.', [['Merre mentem rossz irányba?', 'A went wrong itt nem irány. Azt jelenti: elromlott valami.'], ['Mit rontottam el a feladatban?', 'A történetben kell egy baj, nem a feladatban.']]],
        ['Hogyan végződött?', 6, '4. pont', 'jól, de azóta a nyarat szeretem', 'It was the longest night of my life', 'A végén visszanézel: mit tettél volna másképp, és mi lett belőled.', [['Mikor végződött?', 'A how azt jelenti: hogyan. A mikor when lenne.'], ['Hogyan folytatódik?', 'Az ended azt jelenti: véget ért.']]],
    ],
    cases: [
        { id: 'camping', name: 'Sátorozás', title: '[A Night in the Forest]', words: 'tent = sátor, storm = vihar, torch = zseblámpa',
            note: 'Más a hely és a baj, de az ív ugyanaz: kezdet, fordulat, baj, tanulság.',
            task: ['One summer night you [slept in the forest].', 'Your teacher wants to read [what happened that night].', '[Write a story] of about [150 words]. Include these points:', '– [how it started]', '– [what the forest was like]', '– [what went wrong]', '– [how it ended]'],
            lines: [
                ['forget', 'I will never forget the day when I [slept in the forest].', 'Sosem felejtem el azt a napot, amikor az erdőben aludtam.', ''],
                ['waiting', 'We had been [walking for five hours] when [we found a quiet place].', 'Már öt órája gyalogoltunk, amikor találtunk egy csendes helyet.', ''],
                ['although', 'Although [we were tired], we [put up the tent].', 'Bár fáradtak voltunk, felállítottuk a sátrat.'],
                ['becauseof', 'Because of [the storm], we had to [stay inside].', 'A vihar miatt bent kellett maradnunk.'],
                ['such', 'It was such [a loud noise] that I [woke up at midnight].', 'Olyan hangos zaj volt, hogy éjfélkor felébredtem.'],
                ['liked', 'What I liked most was [the sound of the rain].', 'A legjobban az eső hangja tetszett.'],
                ['notice', 'When I opened [the tent], I noticed that [our food] had been [eaten].', 'Amikor kinyitottam a sátrat, észrevettem, hogy megették az ételünket.', ''],
                ['told', 'I was told that [the animals] were [always hungry].', 'Azt mondták nekem, hogy az állatok mindig éhesek.'],
                ['tried', 'I tried to [find my torch], but [it did not work].', 'Próbáltam megkeresni a zseblámpámat, de nem működött.'],
                ['cond3', 'If I had known about [the animals], I would have [booked a hotel].', 'Ha tudtam volna az állatokról, szállodát foglaltam volna.', ''],
                ['sup', 'It was [the strangest night] of my life.', 'Ez volt életem legfurcsább éjszakája.'],
                ['used', 'I used to be crazy about [camping], but nowadays I prefer [hotels].', 'Régen odavoltam a sátorozásért, de mostanában jobban szeretem a szállodákat.'],
                ['wish', 'I wish I had [taken a photo].', 'Bárcsak csináltam volna egy képet.']] },
        { id: 'airport', name: 'A rossz bőrönd', title: '[The Wrong Suitcase]', words: 'suitcase = bőrönd, airport = repülőtér, fog = köd',
            note: 'Itt a baj a bőröndben van. A mondat ugyanaz: When I opened …',
            task: ['Last year you [flew to Rome].', 'Your teacher wants to read [what happened there].', '[Write a story] of about [150 words]. Include these points:', '– [how it started]', '– [how you got to the hotel]', '– [what went wrong]', '– [how it ended]'],
            lines: [
                ['forget', 'I will never forget the day when I [flew to Rome].', 'Sosem felejtem el azt a napot, amikor Rómába repültem.', ''],
                ['waiting', 'We had been [waiting for two hours] when [my suitcase arrived].', 'Már két órája vártunk, amikor megérkezett a bőröndöm.', ''],
                ['although', 'Although [it looked different], we [took it to the hotel].', 'Bár másképp nézett ki, elvittük a szállodába.'],
                ['becauseof', 'Because of [the traffic], we had to [take the underground].', 'A forgalom miatt metróval kellett mennünk.'],
                ['such', 'It was such [a hot day] that I [wanted to change my clothes].', 'Olyan meleg nap volt, hogy át akartam öltözni.'],
                ['liked', 'What I liked most was [the view of the old town].', 'A legjobban a kilátás tetszett az óvárosra.'],
                ['notice', 'When I opened [the suitcase], I noticed that [the wrong one] had been [given to me].', 'Amikor kinyitottam a bőröndöt, észrevettem, hogy rosszat adtak nekem.', ''],
                ['told', 'I was told that [my suitcase] was [still at the airport].', 'Azt mondták nekem, hogy a bőröndöm még a repülőtéren van.'],
                ['tried', 'I tried to [call the airport], but [nobody answered].', 'Próbáltam felhívni a repülőteret, de senki nem vette fel.'],
                ['cond3', 'If I had known about [this], I would have [checked the name].', 'Ha tudtam volna erről, megnéztem volna a nevet.', ''],
                ['sup', 'It was [the funniest holiday] of my life.', 'Ez volt életem legviccesebb nyaralása.'],
                ['used', 'I used to be crazy about [big suitcases], but nowadays I prefer [small bags].', 'Régen odavoltam a nagy bőröndökért, de mostanában jobban szeretem a kis táskákat.'],
                ['wish', 'I wish I had [looked more carefully].', 'Bárcsak figyelmesebben megnéztem volna.']] },
    ],
    gaps: [FIRST, LONG, BAD, TRY],
    texts: [
        { id: 'keys', text: [['You lost your keys.', 'first'], ['You were waiting. It took an hour.', 'long'], ['The window was broken.', 'bad'], ['You tried to call your sister.', 'tried'], ['Your door is brown.', 'extra']],
            answers: { first: ['lost my keys'], long: ['waiting for an hour'], bad: ['the window had been broken'], tried: ['call my sister'] } },
        { id: 'party', text: [['Your cake was chocolate.', 'extra'], ['You met your best friend.', 'first'], ['You were dancing. It took three hours.', 'long'], ['You tried to say goodbye.', 'tried'], ['Your coat was stolen.', 'bad']],
            answers: { first: ['met my best friend'], long: ['dancing for three hours'], bad: ['my coat had been stolen'], tried: ['say goodbye'] } },
        { id: 'boat', text: [['You were swimming. It took ten minutes.', 'long'], ['You saw a dolphin.', 'first'], ['The boat was moved.', 'bad'], ['You had a sandwich.', 'extra'], ['You tried to take a photo.', 'tried']],
            answers: { first: ['saw a dolphin'], long: ['swimming for ten minutes'], bad: ['the boat had been moved'], tried: ['take a photo'] } },
        { id: 'lift', text: [['You started your new job.', 'first'], ['You tried to open the door.', 'tried'], ['The lift was switched off.', 'bad'], ['You were talking. It took half an hour.', 'long'], ['Your desk is small.', 'extra']],
            answers: { first: ['started my new job'], long: ['talking for half an hour'], bad: ['the lift had been switched off'], tried: ['open the door'] } },
    ],
};
