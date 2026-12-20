// Vizsgagyakorlo: levelek es rovid szovegek 10 hiannyal (a/b/c), magyar magyarazattal. A1–B1. Sajat szovegek.
// Forma: ['HELYES|rossz|rossz', 'magyarazat'] – a helyes mindig elol all, a build.js keveri.
import { U } from './build.js';

const LC = 'LanguageCert', ECL = 'ECL', OR = 'Origó', BME = 'BME', CA = 'Cambridge';
const Lt = (level, exam, title, text, gaps) => U(level, exam, title, text, gaps.map(([o, why]) => [o, 0, why]));

export const LETTERS_CLOZE_1 = [
// ------------------------------------------------------------------ A1
Lt('A1', LC, 'Email: my new flat', `Hi Kate,

How (1) ___ you? I'm fine. I (2) ___ a new flat now! It is small (3) ___ very nice. There (4) ___ two rooms and a kitchen. My bedroom is next (5) ___ the bathroom. I can see the park from (6) ___ window. My neighbours are friendly. (7) ___ evening we have dinner together. (8) ___ you like to visit me on Saturday? Come at six o'clock. I (9) ___ make pizza!

See you (10) ___,
Anna`, [
    ['are|is|am', 'You mellett az "are" áll: How are you?'],
    ['have|has|having', 'I mellett "have": I have a new flat.'],
    ['but|or|because', 'Ellentét (kicsi, de szép): but = de.'],
    ['are|is|be', 'Two rooms többes szám: there are.'],
    ['to|of|at', 'Next to = mellett, mindig "to"-val.'],
    ['my|me|I', 'Birtokos névmás a főnév előtt: my window.'],
    ['Every|All|Each of', 'Every evening = minden este.'],
    ['Would|Do|Are', 'Meghívás udvariasan: Would you like…?'],
    ['will|am|do', 'Jövő idejű ígéret: I will make pizza.'],
    ['soon|late|after', 'See you soon = hamarosan találkozunk.'],
]),
Lt('A1', CA, 'Note: at the sports centre', `Dear Mr Lee,

My name (1) ___ Tom Black. I am twelve years old. I want (2) ___ join the swimming club. I can swim (3) ___ I am not very fast. I am free (4) ___ Tuesdays and Thursdays. I go to school (5) ___ eight to three o'clock. My mother can bring me (6) ___ car. How much (7) ___ it cost? Do I need (8) ___ special clothes? Please call (9) ___ on 07700 900 777.

Thank you (10) ___ your help,
Tom`, [
    ['is|are|am', 'Egyes szám harmadik személy: My name is…'],
    ['to|for|at', 'want + to + ige: want to join.'],
    ['but|and|so', 'Ellentét: tudok úszni, DE nem gyorsan.'],
    ['on|in|at', 'Napok előtt "on": on Tuesdays.'],
    ['from|since|for', 'from … to … = -tól -ig.'],
    ['by|with|in', 'Közlekedési eszköz: by car.'],
    ['does|do|is', 'How much does it cost? – it után does.'],
    ['any|some|a', 'Kérdésben általában "any": any special clothes.'],
    ['me|my|I', 'Ige után tárgyeset: call me.'],
    ['for|of|to', 'Thank you for = köszönöm a…'],
]),
Lt('A1', LC, 'Postcard from the seaside', `Dear Grandma,

We (1) ___ at the seaside in Croatia. The weather is (2) ___ – sunny and hot every day! Our hotel is (3) ___ the beach. Every morning I swim in the sea, and (4) ___ the afternoon I play with my brother. The food is good. I (5) ___ fish every day! Yesterday we (6) ___ a boat trip. We saw (7) ___ dolphins! Dad took a lot of photos. We (8) ___ home on Sunday. I (9) ___ you very much.

Love (10) ___ kisses,
Lili`, [
    ['are|is|be', 'We mellett "are": we are.'],
    ['great|greatly|greater', 'Melléknév kell (milyen az idő?): great.'],
    ['near|from|between', 'Near the beach = a strand közelében.'],
    ['in|on|at', 'Napszakok: in the afternoon.'],
    ['eat|eats|eating', 'I mellett nincs -s: I eat.'],
    ['had|have|has', 'Yesterday → múlt idő: had a boat trip.'],
    ['some|a|any', 'Állító mondat, többes szám: some dolphins.'],
    ['are going|go|went', 'Tervezett jövő: we are going home on Sunday.'],
    ['miss|lose|want', 'Miss someone = hiányzik valaki.'],
    ['and|or|but', 'Love and kisses = szeretettel és puszival (állandó fordulat).'],
]),
Lt('A1', CA, 'Message to a new classmate', `Hi Sam,

Welcome (1) ___ our class! I am Ben. I sit (2) ___ you, next to the window. Our teacher is Mrs Green. She is very nice, but she (3) ___ like mobile phones in class! Lessons start (4) ___ 8.30. At 10 o'clock we have a break. (5) ___ is a café near the gym. The sandwiches there are (6) ___ good. After school I play football in the park. (7) ___ you like football? You (8) ___ come with me on Friday. We play (9) ___ four o'clock.

See you tomorrow,
Ben

PS My phone number is 0777 123 456. (10) ___ me a message!`, [
    ['to|in|at', 'Welcome to = üdv a/az…'],
    ['behind|on|under', 'Hely: mögötted ülök (behind you).'],
    ['doesn\'t|don\'t|isn\'t', 'She mellett tagadás: doesn\'t like.'],
    ['at|on|in', 'Pontos idő: at 8.30.'],
    ['There|It|They', 'Van valahol valami: There is…'],
    ['very|much|many', 'Melléknév erősítése: very good.'],
    ['Do|Are|Does', 'You mellett kérdés: Do you like…?'],
    ['can|must|are', 'Lehetőség: you can come = jöhetsz.'],
    ['at|in|on', 'Pontos idő: at four o\'clock.'],
    ['Send|Say|Speak', 'Üzenetet küldeni: send a message.'],
]),
// ------------------------------------------------------------------ A2
Lt('A2', ECL, 'Email: thank you for the weekend', `Dear Mrs Taylor,

Thank you very much (1) ___ having me last weekend. I really (2) ___ my stay with your family. The dinner on Saturday was delicious – (3) ___ best lasagne I have ever eaten! I also loved the walk (4) ___ the river. Please say thank you to Emma (5) ___ showing me the town.

I'm sorry I forgot my umbrella at your house. (6) ___ you send it to me, or shall I pick it up next time? There is no hurry.

My mum says you are welcome to visit us (7) ___ the summer. Our house is not very big, (8) ___ we have a nice garden and the lake is only ten minutes away. I (9) ___ show you around.

Thank you again, and I hope to see you (10) ___.

Best wishes,
Dóra`, [
    ['for|of|to', 'Thank you for + -ing: thank you for having me.'],
    ['enjoyed|enjoy|was enjoying', 'Lezárt múltbeli esemény: enjoyed.'],
    ['the|a|-', 'Felsőfok előtt "the": the best.'],
    ['along|across|over', 'A folyó mentén sétálni: along the river.'],
    ['for|to|about', 'Thank someone for doing: for showing.'],
    ['Could|Should|Must', 'Udvarias kérés: Could you…?'],
    ['in|on|at', 'Évszakok előtt "in": in the summer.'],
    ['but|so|because', 'Ellentét: nem nagy, DE van kertünk.'],
    ['will|am|would to', 'Ígéret, ajánlat: I will show you around.'],
    ['soon|early|later', 'I hope to see you soon = remélem, hamarosan.'],
]),
Lt('A2', CA, 'Email: changing plans', `Hi Marco,

I'm (1) ___ to tell you that I can't come to the cinema on Saturday. I'm really sorry! My cousin is getting married and the wedding is (2) ___ Saturday afternoon. I didn't know (3) ___ it until yesterday. My parents say I (4) ___ go.

Are you free on Sunday instead? We could see the film at the (5) ___ cinema in the shopping centre. It's (6) ___ than the old one and the seats are more comfortable. The film starts (7) ___ 5 p.m. and 8 p.m. I think five o'clock is better, (8) ___ we can have a pizza after it.

Let me know (9) ___ Sunday is OK for you. I'll buy the tickets online.

(10) ___ soon,
Luca`, [
    ['writing|write|wrote', 'Folyamatban lévő cselekvés: I\'m writing.'],
    ['on|in|at', 'Nap + napszak: on Saturday afternoon.'],
    ['about|of|from', 'Know about = tud valamiről.'],
    ['must|can|may', 'Kötelesség (a szülők azt mondják): I must go.'],
    ['new|newly|news', 'Melléknév a főnév előtt: the new cinema.'],
    ['bigger|big|biggest', 'Összehasonlítás (than): bigger than.'],
    ['at|in|on', 'Időpontok: at 5 p.m. and 8 p.m.'],
    ['so|because|but', 'Következmény: ezért ehetünk pizzát.'],
    ['if|that|when', 'Let me know if = szólj, ha / hogy…-e.'],
    ['Speak|Talk|Say', 'Állandó levélzárás: Speak soon.'],
]),
Lt('A2', LC, 'Advert reply: a room to rent', `Dear Mr Brown,

I saw your advert (1) ___ the newspaper for a room to rent, and I am very interested. My name is Petra Kis and I am 22 years old. I am (2) ___ Hungary, but I am studying in London this year.

I (3) ___ a quiet person. I don't smoke and I don't have (4) ___ pets. I usually study in the evenings and go to bed early.

I have some questions. (5) ___ the room furnished? Is the price (6) ___ bills, or do I have to pay for electricity and the internet? Is there a place (7) ___ I can keep my bike?

I would like to see the room. I am free (8) ___ Monday to Wednesday after 4 p.m. Could you tell me (9) ___ time is good for you?

I look forward to (10) ___ from you.

Yours sincerely,
Petra Kis`, [
    ['in|on|at', 'Újságban: in the newspaper.'],
    ['from|of|at', 'Származás: I am from Hungary.'],
    ['am|have|do', 'Tulajdonság: I am a quiet person.'],
    ['any|some|no', 'Tagadó mondatban "any": don\'t have any pets.'],
    ['Is|Are|Does', 'The room egyes szám: Is the room furnished?'],
    ['including|include|included of', 'Price including bills = rezsivel együtt.'],
    ['where|which|what', 'Hely után vonatkozó névmás: a place where…'],
    ['from|since|between', 'from Monday to Wednesday = hétfőtől szerdáig.'],
    ['what|which of|how', 'What time = hány órakor.'],
    ['hearing|hear|heard', 'look forward to + -ing: hearing.'],
]),
Lt('A2', ECL, 'Email: my first week at work', `Hi Zsófi,

Sorry I didn't write last week – I (1) ___ really busy! As you know, I started my new job at the hotel (2) ___ Monday. It's hard work, but I like it.

I work at the reception desk. I (3) ___ to answer the phone, check guests in and give them information about the city. On the first day I was very nervous, and I gave a guest the (4) ___ key! Luckily he was very nice about it.

My colleagues are friendly. My manager, Mr Fox, is quite strict, (5) ___ he is fair. He says my English is good, but I need to speak more (6) ___.

The only problem is the hours. Sometimes I start at six in the morning, and sometimes I finish (7) ___ midnight. I'm always tired! But the money is better (8) ___ in my old job.

Why don't you visit me one weekend? I can get a (9) ___ for the hotel restaurant. The food is amazing.

Write back (10) ___!
Kati`, [
    ['was|were|am', 'Múlt idő, I mellett: I was.'],
    ['on|in|at', 'Napok: on Monday.'],
    ['have|must|should', 'Munkaköri kötelesség: I have to answer.'],
    ['wrong|bad|false', 'Rossz (nem az igazi) kulcs: the wrong key.'],
    ['but|so|and', 'Ellentét: szigorú, DE igazságos.'],
    ['slowly|slow|slower than', 'Határozószó (hogyan beszéljen?): slowly.'],
    ['at|in|on', 'Időpont: at midnight.'],
    ['than|that|as', 'Összehasonlítás: better than.'],
    ['discount|cost|money', 'Kedvezmény: a discount.'],
    ['soon|fast|quick', 'Write back soon = írj hamar.'],
]),
Lt('A2', CA, 'Story email: a strange day', `Hi Josh,

You won't believe what happened (1) ___ me yesterday!

I was walking home from school when it started (2) ___ rain. I didn't have an umbrella, so I ran into a small bookshop. I (3) ___ never been in it before. It was very old and dark, and there was nobody there – (4) ___ an old cat on the counter.

I started looking at the books. Suddenly I found a book with my name on the cover! I opened it, and inside there were photos of me (5) ___ I was a baby. I was really scared.

Just then an old woman came in. She smiled and said, "Ah, you found it (6) ___ last!" She told me she was my grandfather's sister. My family lost contact (7) ___ her forty years ago. She made the book for me (8) ___ she heard I was born.

We talked (9) ___ two hours. Next week she is coming to our house for dinner.

Strange, (10) ___?
Leo`, [
    ['to|with|for', 'happen to someone = történik valakivel.'],
    ['to|for|-ing', 'start to + ige: started to rain.'],
    ['had|have|was', 'Előidejűség a múltban: I had never been.'],
    ['except|only|without', 'Except = kivéve.'],
    ['when|while|during', 'Időpont a múltban: when I was a baby.'],
    ['at|in|on', 'Állandó kifejezés: at last = végre.'],
    ['with|to|from', 'lose contact with = elveszíti a kapcsolatot valakivel.'],
    ['when|while|during', 'Egyszeri esemény: when she heard.'],
    ['for|since|during', 'Időtartam: for two hours.'],
    ['isn\'t it|is it|doesn\'t it', 'Kérdőcímke (it is strange): isn\'t it?'],
]),
Lt('A2', LC, 'Notice reply: lost bag', `Dear Sir or Madam,

I am writing (1) ___ my bag, which I lost on the number 47 bus yesterday afternoon. I (2) ___ the bus at the train station at about 3.30 p.m. and got off at City Park.

The bag is black and quite small. It (3) ___ made of leather. Inside there is a red wallet with about 20 pounds, my student card and a blue notebook. The notebook is very important (4) ___ me, because it has all my notes for my exams next week.

I (5) ___ the bus station this morning, but they said nobody had (6) ___ the bag in. I hope someone has found it.

If you find my bag, please contact me (7) ___ 07700 900 321 or at petra.k@mail.com. I am free (8) ___ the evenings to collect it. Of course, I am happy to give a small reward to the person (9) ___ found it.

Thank you (10) ___ advance.

Yours faithfully,
Petra Kovács`, [
    ['about|for|of', 'Write about = valamivel kapcsolatban írok.'],
    ['got on|got in|went on', 'Buszra felszállni: get on the bus.'],
    ['is|has|does', 'Szenvedő szerkezet jelen időben: is made of.'],
    ['to|for|with', 'important to someone = fontos valakinek.'],
    ['called|talked|said', 'Telefonon hívni: I called the bus station.'],
    ['handed|given|brought', 'hand something in = leadni (talált tárgyat).'],
    ['on|at|in', 'Telefonszámon elérni: on 07700…'],
    ['in|on|at', 'in the evenings = esténként.'],
    ['who|which|what', 'Személyre vonatkozó névmás: who.'],
    ['in|for|by', 'Thank you in advance = előre is köszönöm.'],
]),
// ------------------------------------------------------------------ B1
Lt('B1', ECL, 'Complaint: a disappointing hotel', `Dear Sir or Madam,

I am writing to complain (1) ___ my recent stay at the Seaview Hotel from 4th to 9th July.

When I booked the room, your website promised a sea view and free Wi-Fi. (2) ___, my room looked out onto the car park, and the internet did not work for the (3) ___ week. When I complained to reception, the staff were polite (4) ___ unable to help.

Furthermore, the swimming pool was closed (5) ___ repairs, although there was no information about this on your website. As I had chosen your hotel mainly (6) ___ of the pool, this was very disappointing.

I (7) ___ be grateful if you could refund part of the cost of my stay. I believe a 30% refund would be fair, (8) ___ the problems I experienced.

I have attached copies of my booking confirmation and receipts. I look forward (9) ___ your reply.

Yours (10) ___,
Mária Szabó`, [
    ['about|for|of', 'complain about = panaszt tesz valami miatt.'],
    ['However|Although|Despite', 'Mondat eleji ellentét, vesszővel: However,'],
    ['whole|all|full', 'the whole week = az egész hét.'],
    ['but|and|so', 'Ellentét: udvariasak, de nem tudtak segíteni.'],
    ['for|because|by', 'closed for repairs = javítás miatt zárva.'],
    ['because|since|due', 'because of = miatt (főnév előtt).'],
    ['would|will|should', 'Udvarias kérés: I would be grateful if…'],
    ['considering|because|despite of', 'considering = tekintettel arra…'],
    ['to receiving|to receive|receiving', 'look forward to + -ing.'],
    ['faithfully|sincerely|truly faithful', 'Dear Sir or Madam → Yours faithfully.'],
]),
Lt('B1', OR, 'Email: advice for a friend', `Hi Ádám,

Thanks for your email. I'm sorry to (1) ___ that you're feeling stressed about your exams. I know exactly how you feel – I felt the same last year!

Here's my advice. First of all, don't try to learn everything (2) ___ the last minute. Make a timetable and study (3) ___ little every day. It's much more effective (4) ___ studying all night before the exam.

Secondly, take regular breaks. When I was studying, I used to go (5) ___ a walk every two hours. Fresh air really helps you concentrate.

Also, try not to compare yourself (6) ___ other people. Everyone learns in a different way.

(7) ___ you feel really nervous, talk to someone – your parents, a teacher or me! Talking about problems often (8) ___ them seem smaller.

Finally, get enough sleep. I know it sounds boring, but your brain needs rest to (9) ___ new information.

Good luck – I'm sure you'll do (10) ___!
Bence`, [
    ['hear|listen|know', 'I\'m sorry to hear = sajnálattal hallom.'],
    ['at|in|on', 'at the last minute = az utolsó pillanatban.'],
    ['a|-|the', 'a little every day = minden nap egy kicsit.'],
    ['than|that|as', 'Összehasonlítás: more effective than.'],
    ['for|on|to', 'go for a walk = sétálni megy.'],
    ['with|for|at', 'compare with/to = összehasonlít valakivel.'],
    ['If|Unless|So', 'Feltétel: If you feel nervous…'],
    ['makes|does|lets', 'make something seem = valaminek látszatot kelt.'],
    ['remember|remind|memory', 'Megjegyezni új információt: remember.'],
    ['well|good|fine', 'do well = jól teljesít (határozószó).'],
]),
Lt('B1', CA, 'Article: My favourite place', `My favourite place in the world isn't a beach or a famous city. It's my grandparents' old garden (1) ___ the edge of a small village.

When I was a child, I (2) ___ spend every summer there. My grandfather grew everything – tomatoes, peppers, beans and the (3) ___ strawberries I've ever tasted. I helped him water the plants every evening, (4) ___ the sun went down.

In the middle of the garden there is an enormous walnut tree. My grandmother used to sit under it and tell me stories (5) ___ her childhood. Some of them were funny, and some were (6) ___ sad.

My grandparents are too old to look (7) ___ the garden now, so my parents and I go there every weekend. We have planted new trees and (8) ___ the old fence.

The garden is (9) ___ special to me because it reminds me that the most important things in life are often the simplest ones. Whenever I feel stressed, I imagine (10) ___ under the walnut tree, and I immediately feel calmer.`, [
    ['at|in|on', 'at the edge of = valaminek a szélén.'],
    ['would|was|use to', 'Múltbeli ismétlődő szokás: I would spend.'],
    ['sweetest|sweeter|most sweet', 'Felsőfok (ever tasted): the sweetest.'],
    ['while|during|meanwhile', 'Egyidejűség: while the sun went down.'],
    ['about|of|from', 'stories about = történetek valamiről.'],
    ['quite|very much|enough', 'Fokozó melléknév előtt: quite sad.'],
    ['after|for|at', 'look after = gondoz.'],
    ['repaired|repairing|repair', 'Have planted … and (have) repaired – párhuzamos szerkezet.'],
    ['so|such|too', 'so + melléknév: so special.'],
    ['sitting|to sit|sit', 'imagine + -ing: imagine sitting.'],
]),
Lt('B1', LC, 'Email: asking a favour', `Dear Mr Novak,

I hope you are well. I am writing to ask you (1) ___ a favour.

As you may know, I am applying for a summer job at an international hotel in Vienna. The application asks for a reference from someone who (2) ___ me well, and I immediately thought of you. I worked in your café for two summers, and I learned so much (3) ___ you.

Would you (4) ___ writing a short reference for me? It would only need to say how long I worked for you, what my duties (5) ___, and perhaps a few words about my reliability and English.

The deadline for applications is 15th May, (6) ___ I would need the reference by 10th May at the latest. I know you are very busy, so I completely understand (7) ___ you don't have time.

If it would be helpful, I could send you a list of the tasks I did, to save you time. You can contact me by email or (8) ___ phone on 06 30 123 4567.

Thank you very much (9) ___ considering my request. I really appreciate everything you have done for me.

Best (10) ___,
Lilla Varga`, [
    ['for|about|of', 'ask someone for a favour = szívességet kér.'],
    ['knows|knew|is knowing', 'Jelen idejű állapot: someone who knows me.'],
    ['from|by|of', 'learn from someone = tanul valakitől.'],
    ['mind|like|want', 'Would you mind + -ing = lenne olyan kedves…'],
    ['were|was|are', 'Múlt idő, többes szám: my duties were.'],
    ['so|because|but', 'Következmény: ezért kellene május 10-ig.'],
    ['if|that|when', 'understand if = megértem, ha…'],
    ['by|on|with', 'by phone = telefonon.'],
    ['for|to|of', 'Thank you for + -ing.'],
    ['wishes|wishing|wished', 'Best wishes = üdvözlettel (félhivatalos).'],
]),
Lt('B1', BME, 'Letter to an editor: our town park', `Dear Editor,

I am writing in response (1) ___ your article "Park to become car park", which appeared in last Friday's newspaper.

I was shocked to read that the town council is planning to turn half of Liberty Park into a car park. The park is one of the (2) ___ green spaces left in the town centre, and it is used (3) ___ hundreds of people every day.

Parents bring their children to the playground, older people walk their dogs, and students study under the trees. (4) ___ the park, many people would have nowhere to relax.

I understand that parking is a problem in the town. (5) ___, I believe there are better solutions. The council (6) ___ improve public transport or build a car park on the old factory site near the station, which has been empty for years.

I would also like to point (7) ___ that trees help to reduce air pollution, (8) ___ is already a serious problem in our town.

I hope the council will think again (9) ___ it is too late. I would encourage all readers who agree with me to sign the online petition.

Yours faithfully,
Péter Molnár
(a resident of Liberty Street for (10) ___ twenty years)`, [
    ['to|for|of', 'in response to = válaszul valamire.'],
    ['few|little|less', 'Megszámlálható többes számmal: one of the few.'],
    ['by|from|with', 'Szenvedő szerkezetben a cselekvő: used by.'],
    ['Without|Except|Unless', 'Without the park = a park nélkül.'],
    ['However|Although|Despite', 'Ellentét új mondat elején: However,'],
    ['could|would|must', 'Javaslat: the council could…'],
    ['out|up|at', 'point out = rámutat.'],
    ['which|that|what', 'Vesszős vonatkozó mellékmondat: which.'],
    ['before|until|after', 'before it is too late = mielőtt túl késő.'],
    ['over|above|more', 'for over twenty years = több mint húsz éve.'],
]),
];
