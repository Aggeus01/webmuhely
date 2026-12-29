// Az esszé végigvezetése. A mezők leírása: ../complaint.js; title: a másik téma címe. Megszólítás helyett cím van.
import { skip } from '../gaps.js';
import { CHILD } from './shared.js';

const PLUS = ['plus', 'Mi szól mellette?', 'On the one hand,', ',', 'Ez az egyik oldal, egy érv mellette.', 'Egész mondat kell, ugyanúgy, ahogy a szövegben áll.'];
const MINUS = ['minus', 'Mi szól ellene?', 'but on the other hand,', '.', 'Ez a másik oldal, egy érv ellene.', 'Egész mondat kell, ugyanúgy, ahogy a szövegben áll.'];

export const essay = {
    id: 'essay', base: 'Városi élet', optional: ['depends', 'add', 'told', 'imagine'],
    task: ['[More and more people] move to the city.', '[There are more jobs] there.', '[Flats are expensive], and [the air is not clean].', 'You [lived in a village] as a child.', 'You think [health] is more important than [money].', 'Your cousin has a red car.', '[Write an essay]: is it better to [live in a city]?', 'Say [which place] you would choose.'],
    from: { hello: 6, nowadays: 0, hands: 1, add: 2, child: 3, asfar: 4, opinion: 7 },
    clues: [
        ['Mit kell írnom?', 6, 'Mit?', 'esszét, egy kérdésről', 'cím, bevezetés, érvek, vélemény', 'Az esszé nem levél: nincs megszólítás és nincs elköszönés. Egy kérdést jársz körül.'],
        ['Mi a helyzet általában?', 0, 'Mi a helyzet?', 'egyre többen költöznek városba', 'Nowadays more and more people move to the city', 'A bevezetés megmutatja, miért beszélünk erről.'],
        ['Mi szól mellette?', 1, 'Mellette', 'több a munka', 'On the one hand, there are more jobs', 'Mindkét oldalt meg kell mutatnod. Ez az egyik kezed.'],
        ['Mi szól ellene?', 2, 'Ellene', 'drága lakás, rossz levegő', 'but on the other hand, flats are expensive', 'Ez a másik kezed. A második érv az in addition után jön.'],
        ['Mi a saját példám?', 3, 'Saját példa', 'gyerekként faluban laktam', 'When I was a child, I used to live in a village', 'Egy saját példa hihetőbbé teszi az érvet, és jön vele a used to.'],
        ['Mi fontosabb nekem?', 4, 'Mi fontosabb?', 'az egészség, nem a pénz', 'money is not as important as health', 'Itt jön az összehasonlítás.'],
        ['Mit választanék?', 7, 'A véleményem', 'kisváros', 'In my opinion, living in a small town is …', 'A végén döntesz. Válasz nélkül az esszé befejezetlen.'],
        skip(5, 'a piros autó'),
    ],
    cases: [
        { id: 'online', task: ['[More and more people] learn online.', '[It saves time].', '[You can feel lonely], and [you look at a screen all day].', 'You [learned from your friends] at school.', 'You think [the teacher] is more important than [the price].', 'Your laptop is grey.', '[Write an essay]: is it better to [learn online]?', 'Say [which way] you would choose.'],
            name: 'Online tanulás', title: '[Learning Online]', words: 'attention = figyelem, face to face = személyesen, screen = képernyő', note: 'Más a kérdés, de ugyanúgy két oldal van, egy saját példa és a végén a véleményed.', lines: [
            ['nowadays', 'Nowadays more and more people [learn online].', 'Manapság egyre többen tanulnak az interneten.', ''],
            ['depends', 'It depends on [how old you are].', 'Attól függ, hány éves vagy.'],
            ['hands', 'On the one hand, [it saves time], but on the other hand, [you can feel lonely].', 'Egyrészt időt takarít meg, másrészt viszont magányosnak érezheted magad.', ''],
            ['add', 'In addition, [you look at a screen all day].', 'Ezenkívül egész nap egy képernyőt nézel.'],
            ['child', 'When I was [at school], I used to [learn from my friends].', 'Iskolás koromban a barátaimtól tanultam.', ''],
            ['told', 'I was told that [online courses] were [very easy].', 'Azt mondták nekem, hogy az online tanfolyamok nagyon könnyűek.'],
            ['asfar', 'As far as I am concerned, [the price] is not as important as [the teacher].', 'Ami engem illet, az ár nem olyan fontos, mint a tanár.'],
            ['imagine', 'If [the groups were smaller], I would be [more interested].', 'Ha kisebbek lennének a csoportok, jobban érdekelne.'],
            ['opinion', 'In my opinion, [learning face to face] is [more effective].', 'Szerintem személyesen tanulni hatékonyabb.', ''],
            ['reason', 'That is the reason why I [chose a language school].', 'Ez az oka, hogy nyelviskolát választottam.']] },
        { id: 'pets', task: ['[More and more people] keep a dog in a flat.', '[A dog is a good friend].', '[It needs a lot of time], and [the neighbours can hear it].', 'You [walked your dog every day] when you were ten.', 'You think [a good friend] is more important than [a clean flat].', 'Your neighbour is a painter.', '[Write an essay]: is it a good idea to [keep a dog in a flat]?', 'Say [what you would do].'],
            name: 'Állat a lakásban', title: '[Keeping Pets in a Flat]', words: 'pet = háziállat, keep = tart, lonely = magányos', note: 'A keeping és a living is -ing, mert egy dolog neve lett belőle.', lines: [
            ['nowadays', 'Nowadays more and more people [keep a dog in a flat].', 'Manapság egyre többen tartanak kutyát lakásban.', ''],
            ['depends', 'It depends on [how big the flat is].', 'Attól függ, mekkora a lakás.'],
            ['hands', 'On the one hand, [a dog is a good friend], but on the other hand, [it needs a lot of time].', 'Egyrészt a kutya jó barát, másrészt viszont sok időt igényel.', ''],
            ['add', 'In addition, [the neighbours can hear it].', 'Ezenkívül a szomszédok is hallják.'],
            ['child', 'When I was [ten], I used to [walk our dog every day].', 'Tízéves koromban minden nap megsétáltattam a kutyánkat.', ''],
            ['told', 'I was told that [small dogs] were [quieter].', 'Azt mondták nekem, hogy a kis kutyák csendesebbek.'],
            ['asfar', 'As far as I am concerned, [a clean flat] is not as important as [a good friend].', 'Ami engem illet, a tiszta lakás nem olyan fontos, mint egy jó barát.'],
            ['imagine', 'If [I had a garden], I would be [more relaxed].', 'Ha lenne kertem, nyugodtabb lennék.'],
            ['opinion', 'In my opinion, [keeping a dog] is [worth the effort].', 'Szerintem kutyát tartani megéri a fáradságot.', ''],
            ['reason', 'That is the reason why I [bought a small dog].', 'Ez az oka, hogy vettem egy kis kutyát.']] },
    ],
    gaps: [PLUS, MINUS, CHILD],
    texts: [
        { id: 'car', text: [['Cars are fast.', 'plus'], ['Petrol is expensive.', 'minus'], ['You cycled to school as a child.', 'me'], ['Your neighbour is a painter.', 'extra']],
            answers: { plus: ['cars are fast'], minus: ['petrol is expensive'], me: ['cycle to school'] } },
        { id: 'home', text: [['The kitchen is yellow.', 'extra'], ['You can get up later.', 'plus'], ['You can feel lonely.', 'minus'], ['You studied in your bedroom as a child.', 'me']],
            answers: { plus: ['you can get up later'], minus: ['you can feel lonely'], me: ['study in my bedroom'] } },
        { id: 'sport', text: [['You played football as a child.', 'me'], ['Sport is good for your health.', 'plus'], ['The ball is white.', 'extra'], ['It takes a lot of time.', 'minus']],
            answers: { plus: ['sport is good for your health'], minus: ['it takes a lot of time'], me: ['play football'] } },
        { id: 'phone', text: [['Phones are useful.', 'plus'], ['It is Monday.', 'extra'], ['You wrote letters as a child.', 'me'], ['People talk less.', 'minus']],
            answers: { plus: ['phones are useful'], minus: ['people talk less'], me: ['write letters'] } },
    ],
};
