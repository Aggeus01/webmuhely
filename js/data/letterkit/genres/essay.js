// Az esszé végigvezetése. A mezők leírása: ../complaint.js; title: a másik téma címe;
// points: a feladat végén szempontok állnak, mint a vizsgán („– ” kezdetű sorok). Az ezekhez tartozó clue 7. mezője: rossz olvasatok [szöveg, miért nem].
// Megszólítás helyett cím van.
import { CHILD } from './shared.js';

const PLUS = ['plus', 'Mi szól mellette?', 'On the one hand,', ',', 'Ez az egyik oldal, egy érv mellette.', 'Egész mondat kell, ugyanúgy, ahogy a szövegben áll.'];
const MINUS = ['minus', 'Mi szól ellene?', 'but on the other hand,', '.', 'Ez a másik oldal, egy érv ellene.', 'Egész mondat kell, ugyanúgy, ahogy a szövegben áll.'];

export const essay = {
    id: 'essay', base: 'Városi élet', points: true, optional: ['depends', 'becauseof', 'told', 'although', 'used', 'imagine', 'way', 'recommend'],
    task: ['Your class has talked about [life in big cities].', '[More and more people] move to the city, but [not everybody is happy] there.', '[Write an essay] of about [200 words]: is it better to [live in a city]? Include these points:', '– [why people move] to the city', '– what [the disadvantages] are', '– [your own experience]', '– [where you would live] and why'],
    from: { hello: 2, nowadays: 1, hands: 3, becauseof: 4, add: 4, child: 5, told: 5, forget: 5, although: 5, used: 5, imagine: 6, way: 6, asfar: 6, opinion: 6, reason: 6, recommend: 6 },
    clues: [
        ['Mit kell írnom, és milyen hosszan?', 2, 'Mit?', 'esszét, körülbelül kétszáz szót', 'cím, bevezetés, érvek, vélemény', 'Az esszé nem levél: nincs megszólítás és nincs elköszönés. Egy kérdést jársz körül.'],
        ['Miről beszélgetett az osztály?', 0, 'Téma', 'a nagyvárosi életről', 'Living in a City', 'Ebből lesz a cím.'],
        ['Mi a helyzet általában?', 1, 'Mi a helyzet?', 'egyre többen költöznek városba', 'Nowadays more and more people move to the city', 'A bevezetés megmutatja, miért beszélünk erről.'],
        ['Miért költöznek az emberek városba?', 3, '1. pont', 'több a munka', 'On the one hand, there are more jobs', 'A feladat csak kérdez, a választ te találod ki. Elég egy egyszerű ok: több a munka.', [['Hogyan költöznek az emberek városba?', 'A why azt jelenti: miért. Nem azt kérdezi, hogyan.'], ['Hány ember él a városban?', 'Számot nem kér. A why azt jelenti: miért.']]],
        ['Mik a hátrányai?', 4, '2. pont', 'drága lakás, rossz levegő', 'flats are expensive, the air is not clean', 'Itt több hátrány kell, mert többes számban kérdezi. Gondolj a pénzre és a levegőre!', [['Mik az előnyei?', 'Az advantages lenne az előny. A dis- megfordítja: hátrány.'], ['Mi a távolság a várostól?', 'A disadvantage nem távolság, hanem hátrány.']]],
        ['Mi a saját tapasztalatom?', 5, '3. pont', 'faluban laktam, aztán Budapestre költöztem', 'When I was a child, I used to live in a village', 'Nem kell igaznak lennie, senki nem ellenőrzi. A nyelvtant nézik, ezért olyat írj, amit angolul is el tudsz mondani.', [['Mit gondolnak erről a szakértők?', 'A your own azt jelenti: a sajátod. Rólad kell írnod.'], ['Mi a kísérletem eredménye?', 'Az experience tapasztalat vagy élmény. A kísérlet experiment lenne.']]],
        ['Hol laknék, és miért?', 6, '4. pont', 'kisvárosban, mert az egészség fontosabb', 'In my opinion, living in a small town is …', 'Ez két kérdés egyben: hol, és miért. Ha csak az egyikre felelsz, a pont fele hiányzik.', [['Hol lakom most?', 'A would jelzi, hogy ez elképzelt: hol laknék.'], ['Hol laktam régen?', 'A would nem múlt idő. Azt kérdezi, hol laknék.']]],
    ],
    cases: [
        { id: 'online', task: ['Your class has talked about [learning languages].', '[More and more people] learn online, but [not everybody likes it].', '[Write an essay] of about [200 words]: is it better to [learn online]? Include these points:', '– [why people learn] online', '– what [the disadvantages] are', '– [your own experience]', '– [which way you would choose] and why'],
            name: 'Online tanulás', title: '[Learning Online]', words: 'attention = figyelem, face to face = személyesen, screen = képernyő', note: 'Más a kérdés, de ugyanúgy két oldal van, egy saját példa és a végén a véleményed.', lines: [
            ['nowadays', 'Nowadays more and more people [learn online].', 'Manapság egyre többen tanulnak az interneten.', ''],
            ['depends', 'It depends on [how old you are].', 'Attól függ, hány éves vagy.'],
            ['hands', 'On the one hand, [it saves time], but on the other hand, [you can feel lonely].', 'Egyrészt időt takarít meg, másrészt viszont magányosnak érezheted magad.', ''],
            ['becauseof', 'Because of [the slow internet], we had to [repeat some lessons].', 'A lassú internet miatt néhány órát meg kellett ismételnünk.'],
            ['add', 'In addition, [you look at a screen all day].', 'Ezenkívül egész nap egy képernyőt nézel.'],
            ['child', 'When I was [at school], I used to [learn from my friends].', 'Iskolás koromban a barátaimtól tanultam.', ''],
            ['told', 'I was told that [online courses] were [very easy].', 'Azt mondták nekem, hogy az online tanfolyamok nagyon könnyűek.'],
            ['forget', 'I will never forget the day when I [had my first online lesson].', 'Sosem felejtem el azt a napot, amikor az első online órám volt.'],
            ['although', 'Although [the teacher was kind], we [could not hear her well].', 'Bár kedves volt a tanár, nem hallottuk őt jól.'],
            ['used', 'I used to be crazy about [computers], but nowadays I prefer [real classrooms].', 'Régen odavoltam a számítógépekért, de mostanában jobban szeretem az igazi tantermeket.'],
            ['imagine', 'If [the groups were smaller], I would be [more interested].', 'Ha kisebbek lennének a csoportok, jobban érdekelne.', ''],
            ['way', '[Meeting other students] is the best way to get away from the rat race and everyday life.', 'Más diákokkal találkozni a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
            ['asfar', 'As far as I am concerned, [the price] is not as important as [the teacher].', 'Ami engem illet, az ár nem olyan fontos, mint a tanár.'],
            ['opinion', 'In my opinion, [learning face to face] is [more effective].', 'Szerintem személyesen tanulni hatékonyabb.', ''],
            ['reason', 'That is the reason why I [chose a language school].', 'Ez az oka, hogy nyelviskolát választottam.'],
            ['recommend', 'I would highly recommend [a language school] to anyone who [likes talking to people].', 'Nagyon ajánlok egy nyelviskolát mindenkinek, aki szeret beszélgetni.']] },
        { id: 'pets', task: ['Your class has talked about [pets].', '[More and more people] keep a dog in a flat, but [the neighbours do not always like it].', '[Write an essay] of about [200 words]: is it a good idea to [keep a dog in a flat]? Include these points:', '– [why people keep] a dog', '– what [the disadvantages] are', '– [your own experience]', '– [what you would do] and why'],
            name: 'Állat a lakásban', title: '[Keeping Pets in a Flat]', words: 'pet = háziállat, keep = tart, lonely = magányos', note: 'A keeping és a living is -ing, mert egy dolog neve lett belőle.', lines: [
            ['nowadays', 'Nowadays more and more people [keep a dog in a flat].', 'Manapság egyre többen tartanak kutyát lakásban.', ''],
            ['depends', 'It depends on [how big the flat is].', 'Attól függ, mekkora a lakás.'],
            ['hands', 'On the one hand, [a dog is a good friend], but on the other hand, [it needs a lot of time].', 'Egyrészt a kutya jó barát, másrészt viszont sok időt igényel.', ''],
            ['becauseof', 'Because of [our dog], we had to [get up at six every day].', 'A kutyánk miatt minden nap hatkor kellett kelnünk.'],
            ['add', 'In addition, [the neighbours can hear it].', 'Ezenkívül a szomszédok is hallják.'],
            ['child', 'When I was [ten], I used to [walk our dog every day].', 'Tízéves koromban minden nap megsétáltattam a kutyánkat.', ''],
            ['told', 'I was told that [small dogs] were [quieter].', 'Azt mondták nekem, hogy a kis kutyák csendesebbek.'],
            ['forget', 'I will never forget the day when I [brought my own dog home].', 'Sosem felejtem el azt a napot, amikor hazahoztam a saját kutyámat.'],
            ['although', 'Although [it was raining], we [went for a long walk].', 'Bár esett az eső, hosszú sétára mentünk.'],
            ['used', 'I used to be crazy about [big dogs], but nowadays I prefer [small ones].', 'Régen odavoltam a nagy kutyákért, de mostanában jobban szeretem a kicsiket.'],
            ['imagine', 'If [I had a garden], I would be [more relaxed].', 'Ha lenne kertem, nyugodtabb lennék.', ''],
            ['way', '[Walking a dog] is the best way to get away from the rat race and everyday life.', 'A kutyasétáltatás a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
            ['asfar', 'As far as I am concerned, [a clean flat] is not as important as [a good friend].', 'Ami engem illet, a tiszta lakás nem olyan fontos, mint egy jó barát.'],
            ['opinion', 'In my opinion, [keeping a dog] is [worth the effort].', 'Szerintem kutyát tartani megéri a fáradságot.', ''],
            ['reason', 'That is the reason why I [bought a small dog].', 'Ez az oka, hogy vettem egy kis kutyát.'],
            ['recommend', 'I would highly recommend [a small dog] to anyone who [has enough time].', 'Nagyon ajánlok egy kis kutyát mindenkinek, akinek van elég ideje.']] },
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
