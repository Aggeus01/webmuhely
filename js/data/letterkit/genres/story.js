// A történet végigvezetése. A mezők leírása: ../complaint.js; title: a másik téma címe. Megszólítás helyett cím van.
import { BAD, skip } from '../gaps.js';

const FIRST = ['first', 'Mi történt azon a napon?', 'I will never forget the day when I', '.', 'Ezzel indul a történet.', 'Magadról írsz, és már elmúlt: sima múlt.'];
const LONG = ['long', 'Mióta tartott már?', 'We had been', 'when the door opened.', 'Ez tartott már egy ideje, amikor történt valami.', 'A had been után -ing, a végén pedig for, mennyi ideje.'];
const TRY = ['tried', 'Mit próbáltam?', 'I tried to', ', but it was too late.', 'Ezt próbáltad.', 'A to után az ige sima alakja jön.'];

export const story = {
    id: 'story', base: 'Az utolsó busz', optional: ['becauseof', 'such', 'sup', 'wish'],
    task: ['One winter evening you [missed the last bus].', 'You [waited for an hour], and then [an old man stopped his car].', 'You [were afraid], but you [got in].', 'There was [a lot of snow], so he [drove very slowly].', 'When you opened your bag, [your phone was not there].', 'You like hot chocolate.', '[Write a story] for your English teacher.', 'Say what you would have done [if you had known about the snow].'],
    from: { hello: 6, forget: 0, waiting: 1, although: 2, becauseof: 3, notice: 4, cond3: 7 },
    clues: [
        ['Mit kell írnom?', 6, 'Mit?', 'történetet', 'cím, kezdet, baj, vége', 'A történetnek íve van: valami elindul, baj lesz, és a végén kiderül, mi lett belőle.'],
        ['Mivel indul?', 0, 'Kezdet', 'lekéstem az utolsó buszt', 'I will never forget the day when I …', 'Ez az első mondat rögtön jelzi, hogy valami emlékezetes jön.'],
        ['Mi tartott már egy ideje, amikor történt valami?', 1, 'Fordulat', 'egy óra várás, majd egy autó', 'We had been waiting for an hour when …', 'Két dolog fut össze: ami már tartott, és ami közbejött.'],
        ['Mit tettünk, bár féltünk?', 2, 'Bátorság', 'beszálltunk', 'Although we were afraid, we got in', 'Az ellentét teszi izgalmassá.'],
        ['Mi nehezítette az utat?', 3, 'Akadály', 'a hó', 'Because of the snow, we had to …', 'Az ok a történetet is tovább viszi.'],
        ['Mi volt a baj?', 4, 'Baj', 'nem volt meg a telefon', 'I noticed that my phone had been left …', 'Mire kinyitottad a táskát, a telefon már rég a megállóban volt. Ezért had been.'],
        ['Mit tettem volna, ha tudom?', 7, 'Tanulság', 'otthon maradok', 'If I had known about the snow, …', 'A történet végén visszanézel. Tipikus helye a 3-as if mondatnak.'],
        skip(5, 'a forró csoki'),
    ],
    cases: [
        { id: 'camping', task: ['One summer night you [slept in the forest].', 'You [walked for five hours], and then you [found a quiet place].', 'You [were tired], but you [put up the tent].', 'There was [a storm], so you [stayed inside].', 'When you opened the tent, [your food was not there].', 'Your tent is orange.', '[Write a story] for your English teacher.', 'Say what you would have done [if you had known about the animals].'],
            name: 'Sátorozás', title: '[A Night in the Forest]', words: 'tent = sátor, storm = vihar, torch = zseblámpa', note: 'Más a hely és a baj, de az ív ugyanaz: kezdet, fordulat, baj, tanulság.', lines: [
            ['forget', 'I will never forget the day when I [slept in the forest].', 'Sosem felejtem el azt a napot, amikor az erdőben aludtam.', ''],
            ['waiting', 'We had been [walking for five hours] when [we found a quiet place].', 'Már öt órája gyalogoltunk, amikor találtunk egy csendes helyet.'],
            ['although', 'Although [we were tired], we [put up the tent].', 'Bár fáradtak voltunk, felállítottuk a sátrat.', ''],
            ['becauseof', 'Because of [the storm], we had to [stay inside].', 'A vihar miatt bent kellett maradnunk.'],
            ['such', 'It was such [a loud noise] that I [woke up at midnight].', 'Olyan hangos zaj volt, hogy éjfélkor felébredtem.'],
            ['notice', 'When I opened [the tent], I noticed that [our food] had been [eaten].', 'Amikor kinyitottam a sátrat, észrevettem, hogy megették az ételünket.', ''],
            ['tried', 'I tried to [find my torch], but [it did not work].', 'Próbáltam megkeresni a zseblámpámat, de nem működött.'],
            ['cond3', 'If I had known about [the animals], I would have [booked a hotel].', 'Ha tudtam volna az állatokról, szállodát foglaltam volna.', ''],
            ['sup', 'It was [the strangest night] of my life.', 'Ez volt életem legfurcsább éjszakája.'],
            ['wish', 'I wish I had [taken a photo].', 'Bárcsak csináltam volna egy képet.']] },
        { id: 'airport', task: ['Last year you [flew to Rome].', 'You [waited for two hours], and then [your suitcase arrived].', 'It [looked different], but you [took it to the hotel].', 'There was [a lot of traffic], so you [took the underground].', 'When you opened it, [it was the wrong suitcase].', 'Your hotel had a blue door.', '[Write a story] for your English teacher.', 'Say what you would have done [if you had known about this].'],
            name: 'A rossz bőrönd', title: '[The Wrong Suitcase]', words: 'suitcase = bőrönd, airport = repülőtér, fog = köd', note: 'Itt a baj a bőröndben van. A mondat ugyanaz: When I opened …', lines: [
            ['forget', 'I will never forget the day when I [flew to Rome].', 'Sosem felejtem el azt a napot, amikor Rómába repültem.', ''],
            ['waiting', 'We had been [waiting for two hours] when [my suitcase arrived].', 'Már két órája vártunk, amikor megérkezett a bőröndöm.'],
            ['although', 'Although [it looked different], we [took it to the hotel].', 'Bár másképp nézett ki, elvittük a szállodába.', ''],
            ['becauseof', 'Because of [the traffic], we had to [take the underground].', 'A forgalom miatt metróval kellett mennünk.'],
            ['such', 'It was such [a hot day] that I [wanted to change my clothes].', 'Olyan meleg nap volt, hogy át akartam öltözni.'],
            ['notice', 'When I opened [the suitcase], I noticed that [the wrong one] had been [given to me].', 'Amikor kinyitottam a bőröndöt, észrevettem, hogy rosszat adtak nekem.', ''],
            ['tried', 'I tried to [call the airport], but [nobody answered].', 'Próbáltam felhívni a repülőteret, de senki nem vette fel.'],
            ['cond3', 'If I had known about [this], I would have [checked the name].', 'Ha tudtam volna erről, megnéztem volna a nevet.', ''],
            ['sup', 'It was [the funniest holiday] of my life.', 'Ez volt életem legviccesebb nyaralása.'],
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
