// Probavizsgak. Minden szoveg es feladat sajat, eredeti anyag: csak a vizsgak FELADATTIPUSAIT
// kovetik (pl. Cambridge szoképzés, Origó közvetítés), a vizsgakozpontok anyagait nem.
//
// Feladat (part) mezoi:
//   skill: reading | listening | use | writing | speaking | translation | mediation
//   kind:  choice (feleletválasztós) | gap (beírós) | pick (közös listából választós) | text (szabad szöveg, AI értékeli) | speak
//   text:  olvasott szöveg; [1], [2] ... = hely, ahova a pick/gap elem tartozik
//   script: hallott szöveg [[beszélő, mondat], ...] (a böngésző olvassa fel, a megoldás után olvasható)
//   bank:  pick feladatnal a valaszthato elemek [[betu, szoveg], ...]
//   items: choice: {q, o:[...], a: index} | gap: {q, a:[elfogadott valaszok]} | pick: {q, a:'B'}
//   text feladat: task, min, max (szoszam) ; speak: prompts

export const EXAM_INFO = {
    LanguageCert: 'Brit vizsgaközpont, Magyarországon államilag elismert. Írásbeli (Listening, Reading, Writing) és szóbeli (Speaking) rész, külön is letehető.',
    ECL: 'Európai nyelvvizsga-rendszer A2–C1 szinten. Négy készség: olvasás, írás, hallás, beszéd, mindegyik külön pontozva.',
    'Origó': 'Hazai vizsga B1–C1 szinten. A kétnyelvű változatban a kérdések egy része magyarul van, és van közvetítés (angolból magyarra).',
    BME: 'Hazai vizsga, általános és szaknyelvi változatban. A kétnyelvű formában fordítás is van.',
    Cambridge: 'Nemzetközi vizsga (B1 Preliminary, B2 First, C1 Advanced). A Use of English rész sok nyelvtani-szókincs feladatot ad. Nem jár le.',
};

export const EXAMS = [
// ======================================================================
{
    id: 'x-lc-b2', exam: 'LanguageCert', level: 'B2', minutes: 140,
    title: 'LanguageCert B2 próbavizsga',
    intro: 'Négy rész: hallás, két olvasás, írás, és a végén szóbeli gyakorlás. A hallott szöveget legfeljebb kétszer hallgathatod meg.',
    parts: [
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 15,
            title: 'Listening – rádióinterjú',
            instructions: 'Hallgasd meg az interjút egy városi méhészről, és válaszd ki a helyes választ.',
            script: [
                ['Host', 'Welcome back. My guest today keeps bees on the roof of a hotel in the city centre. Laura, how did that start?'],
                ['Laura', 'Quite by accident, really. I was working in the hotel kitchen, and the manager wanted honey that was produced locally. Nobody else volunteered, so I said I would give it a try.'],
                ['Host', 'Had you ever kept bees before?'],
                ['Laura', 'Never. My grandfather had a few hives in the countryside, but I was only a child then, and I mostly remember being afraid of being stung. So I did a weekend course and read everything I could find.'],
                ['Host', 'People are often surprised that bees can survive in a city.'],
                ['Laura', 'They are, but cities can actually be better than farmland. Parks, gardens and balconies are full of different flowers, and there are fewer chemicals than on large farms. The biggest problem for us is not pollution, it is the wind on the roof. We had to build a wooden wall to protect the hives.'],
                ['Host', 'And how much honey do you get?'],
                ['Laura', 'In a good year about sixty kilos. That is enough for the breakfast buffet, but not enough to sell. Guests love it, though. Some of them ask to visit the roof, and on Fridays I take small groups up there.'],
                ['Host', 'What would you say to someone who would like to start?'],
                ['Laura', 'Join a local beekeepers club before you buy anything. Bees need regular attention, especially in spring, and it helps to have experienced people you can call when something goes wrong.'],
            ],
            items: [
                { q: 'How did Laura become a beekeeper?', o: ['She had planned it for years.', 'She offered to do it when nobody else wanted to.', 'The hotel hired her as a beekeeper.', 'Her grandfather asked her to continue his work.'], a: 1 },
                { q: 'What does Laura remember about her grandfather\'s bees?', o: ['She was frightened of them.', 'She helped him collect honey.', 'They lived in the city.', 'She attended a course with him.'], a: 0 },
                { q: 'According to Laura, cities can be good for bees because…', o: ['there is less wind.', 'the air is cleaner than in the country.', 'there is a wide variety of plants.', 'beekeepers there are more experienced.'], a: 2 },
                { q: 'What was the main difficulty on the roof?', o: ['Pollution from traffic.', 'Strong wind.', 'Lack of water.', 'Noise from the hotel.'], a: 1 },
                { q: 'What happens to the honey?', o: ['It is sold in the hotel shop.', 'It is given to local schools.', 'It is served to hotel guests.', 'It is sent to other hotels.'], a: 2 },
                { q: 'What is Laura\'s advice for beginners?', o: ['Buy good equipment first.', 'Start in spring.', 'Get help from an experienced group.', 'Keep only one hive.'], a: 2 },
            ],
        },
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 20,
            title: 'Reading – hiányzó mondatok',
            instructions: 'Öt mondat hiányzik a szövegből. Válaszd ki, melyik mondat (A–F) melyik helyre illik. Egy mondat felesleges.',
            text: `The return of the night train

For a few decades, night trains in Europe seemed to belong to the past. Cheap flights were faster, and many railway companies closed their sleeper services because they were losing money. [1]

Today, however, the picture is very different. New routes connect cities such as Vienna, Amsterdam, Paris and Prague, and tickets for popular dates sell out weeks in advance. [2] A flight may take only two hours, but when you add the journey to the airport, security checks and waiting time, the difference becomes much smaller.

Environmental concerns also play an important part. [3] For people who want to travel responsibly, this makes the train an attractive choice, even if it is not always the cheapest one.

Of course, the experience is not perfect. Old carriages can be noisy, and sharing a compartment with strangers is not everyone's idea of a relaxing evening. [4] Some companies now offer small private cabins with a shower, which are much closer to a hotel room than to a traditional sleeper.

Whether night trains will stay popular depends largely on prices and on investment in new carriages. [5] For now, though, many travellers are rediscovering the pleasure of falling asleep in one country and waking up in another.`,
            bank: [
                ['A', 'A train journey produces far less carbon dioxide per passenger than the same trip by plane.'],
                ['B', 'Passengers also point out that a night on the train saves them the cost of a hotel.'],
                ['C', 'Operators are aware of these problems and are trying to improve comfort.'],
                ['D', 'By the early 2010s, only a handful of international routes were left.'],
                ['E', 'If governments support the railways, the network could grow considerably.'],
                ['F', 'Most of the trains were built in the last two years.'],
            ],
            items: [
                { q: '[1]', a: 'D' }, { q: '[2]', a: 'B' }, { q: '[3]', a: 'A' }, { q: '[4]', a: 'C' }, { q: '[5]', a: 'E' },
            ],
        },
        {
            id: 'r2', skill: 'reading', kind: 'pick', minutes: 20,
            title: 'Reading – kinek a véleménye?',
            instructions: 'Négy ember ír az önkéntes munkájáról. Melyik személyre (A–D) igaz az állítás? Egy betű többször is szerepelhet.',
            text: `A – Marta
I spend every Saturday morning at an animal shelter. At first I only walked the dogs, but now I also help new owners choose the right pet. It can be sad when an animal stays with us for months, but the day it finally goes home makes everything worth it.

B – Daniel
I teach basic computer skills to older people at our local library. Some of my students had never sent an email before. I have learned a lot from them too, especially patience. I started because my company encourages employees to volunteer, but I would do it anyway now.

C – Sophie
I volunteer at a music festival every summer. The work is hard, with long shifts and very little sleep, but I get to see the concerts for free and I have made friends from all over the country. It is not exactly charity, but the festival could not happen without us.

D – Tom
I help at a food bank twice a month. We collect food that supermarkets would throw away and give it to families who need it. What shocked me most was how many working people come to us. It has completely changed the way I think about poverty.`,
            bank: [['A', 'Marta'], ['B', 'Daniel'], ['C', 'Sophie'], ['D', 'Tom']],
            items: [
                { q: 'This person admits that their work is not really helping people in need.', a: 'C' },
                { q: 'This person\'s employer supports volunteering.', a: 'B' },
                { q: 'This person\'s opinion about a social problem has changed.', a: 'D' },
                { q: 'This person\'s role has grown over time.', a: 'A' },
                { q: 'This person mentions physical tiredness.', a: 'C' },
                { q: 'This person says they have developed a personal quality.', a: 'B' },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 30, min: 100, max: 150,
            title: 'Writing 1 – hivatalos e-mail',
            task: 'You work for a company that is planning to introduce a four-day working week as a trial. Your manager has asked employees for their opinion. Write an email to your manager: say whether you support the idea, explain how it could affect your work, and suggest one way to make the trial successful.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 40, min: 150, max: 200,
            title: 'Writing 2 – baráti levél',
            task: 'Your English friend Alex has written to say that they want to learn a new skill this year but cannot decide what. Write a letter to Alex: 1) tell them about a skill you learned and how it helped you; 2) say how you learned it; 3) give Alex advice about choosing; 4) suggest something you could learn together.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'Tell me about the place where you live. What do you like about it?',
                'How do you usually spend your free time during the week?',
                'Your friend wants to start a new hobby but does not know what to choose. Give them some advice.',
                'Some people say that we spend too much time on our phones. What is your opinion?',
                'Should cities do more to encourage people to cycle? Why or why not?',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-ecl-b2', exam: 'ECL', level: 'B2', minutes: 135,
    title: 'ECL B2 próbavizsga',
    intro: 'Két olvasás, egy hallás (két résszel), két írásfeladat és szóbeli gyakorlás.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 20,
            title: 'Olvasás 1 – címek a bekezdésekhez',
            instructions: 'Melyik cím (A–G) melyik bekezdéshez (1–5) illik? Két cím felesleges.',
            text: `Switching off: what happened when I gave up my smartphone for a month

[1] It began as a bet with my sister. She claimed I could not last a week without my phone; I said I could manage a month. The next morning I put it in a drawer and bought the cheapest mobile I could find, one that could only make calls and send text messages.

[2] The first few days were harder than I had expected. I kept reaching into my pocket for no reason, and I felt anxious whenever I was waiting for a bus with nothing to look at. I had not realised how often I picked up my phone simply out of habit.

[3] Then, slowly, things changed. I started noticing my surroundings: the shops on my street, the faces of people on the tram, the trees changing colour in the park. I finished two novels, which I had not done in years.

[4] Not everything was easy, though. I got lost twice without a map, I missed a party because the invitation was only sent on a messaging app, and paying for parking became a small adventure. Modern life, I discovered, assumes that everyone has a smartphone.

[5] When the month was over, I took my phone out of the drawer, but I did not go back to my old ways. I deleted most of my social media apps, and I now leave my phone in another room in the evenings. I won the bet, but the real prize was getting some of my time back.`,
            bank: [
                ['A', 'A lasting change in behaviour'],
                ['B', 'Why I decided to try it'],
                ['C', 'Discovering the world around me'],
                ['D', 'My sister joins the experiment'],
                ['E', 'The practical problems'],
                ['F', 'A difficult start'],
                ['G', 'Choosing a new smartphone'],
            ],
            items: [{ q: '[1]', a: 'B' }, { q: '[2]', a: 'F' }, { q: '[3]', a: 'C' }, { q: '[4]', a: 'E' }, { q: '[5]', a: 'A' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'pick', minutes: 20,
            title: 'Olvasás 2 – szavak a szövegbe',
            instructions: 'Melyik szó (A–J) illik a szöveg hiányaiba (1–8)? Két szó felesleges.',
            text: `Community gardens are becoming increasingly [1] in European cities. On small pieces of land that would otherwise be [2], neighbours grow vegetables, herbs and flowers together. Most gardens are run by volunteers, and anyone can [3] for a small plot, usually for a yearly fee.

Supporters say that the benefits go far [4] fresh tomatoes. Gardening is good for both physical and mental health, and it gives people from different backgrounds a reason to meet and [5] to each other. In some areas, schools use the gardens to [6] children where their food comes from.

There are challenges, too. Land in cities is expensive, and some gardens have had to close when the [7] decided to build on the site. For this reason, many organisations are now asking local councils to [8] these green spaces permanently.`,
            bank: [['A', 'popular'], ['B', 'empty'], ['C', 'apply'], ['D', 'beyond'], ['E', 'talk'], ['F', 'teach'], ['G', 'owner'], ['H', 'protect'], ['I', 'expensive'], ['J', 'learn']],
            items: [{ q: '[1]', a: 'A' }, { q: '[2]', a: 'B' }, { q: '[3]', a: 'C' }, { q: '[4]', a: 'D' }, { q: '[5]', a: 'E' }, { q: '[6]', a: 'F' }, { q: '[7]', a: 'G' }, { q: '[8]', a: 'H' }],
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 10,
            title: 'Hallás 1 – igaz vagy hamis?',
            instructions: 'Egy telefonbeszélgetést hallasz egy nyelviskolával. Igaz (True) vagy hamis (False) az állítás?',
            script: [
                ['Receptionist', 'Good morning, City Language Centre, how can I help you?'],
                ['Caller', 'Hello, I am calling about the Spanish course for beginners. I saw on your website that it starts next week.'],
                ['Receptionist', 'That is right, it starts on Tuesday. There are two groups: one in the morning from nine to eleven, and one in the evening from six to eight.'],
                ['Caller', 'The evening group would be better for me, because I work during the day.'],
                ['Receptionist', 'I am afraid the evening group is already full. But we are opening a second evening group on Thursdays if we get at least eight students. At the moment we have six.'],
                ['Caller', 'Thursday would be fine. How much does the course cost?'],
                ['Receptionist', 'It is one hundred and twenty pounds for ten weeks, and the book is included. If you pay before Friday, you get a ten percent discount.'],
                ['Caller', 'Great. Can I pay online?'],
                ['Receptionist', 'Yes, I will send you a link by email. Could you spell your surname for me?'],
            ],
            items: [
                { q: 'The beginners course starts next Tuesday.', o: ['True', 'False'], a: 0 },
                { q: 'The morning group lasts three hours.', o: ['True', 'False'], a: 1 },
                { q: 'The caller cannot attend during the day because of work.', o: ['True', 'False'], a: 0 },
                { q: 'The Thursday group already has enough students.', o: ['True', 'False'], a: 1 },
                { q: 'The course book costs extra.', o: ['True', 'False'], a: 1 },
                { q: 'The caller will receive a payment link by email.', o: ['True', 'False'], a: 0 },
            ],
        },
        {
            id: 'l2', skill: 'listening', kind: 'gap', minutes: 10,
            title: 'Hallás 2 – jegyzet kiegészítése',
            instructions: 'Hallgasd meg a múzeumi bejelentést, és egészítsd ki a jegyzetet egy-egy szóval vagy számmal.',
            script: [
                ['Announcer', 'Good afternoon, visitors. We would like to remind you that the museum will close at half past five today, half an hour earlier than usual, because of a private event.'],
                ['Announcer', 'The new exhibition about ancient Egypt is on the second floor. Please note that photography is not allowed in this exhibition.'],
                ['Announcer', 'Guided tours in English start every hour from the main entrance, and the last tour today begins at four o\'clock.'],
                ['Announcer', 'The museum cafe on the ground floor is offering a free coffee to anyone who shows a ticket for the Egypt exhibition. Thank you, and enjoy your visit.'],
            ],
            items: [
                { q: 'Closing time today: half past ___', a: ['five', '5'] },
                { q: 'Reason for early closing: a private ___', a: ['event'] },
                { q: 'Egypt exhibition: on the ___ floor', a: ['second', '2nd', '2'] },
                { q: 'Not allowed in the exhibition: ___', a: ['photography', 'photos', 'taking photos'] },
                { q: 'Last guided tour starts at ___ o\'clock', a: ['four', '4'] },
                { q: 'With an Egypt ticket you get a free ___', a: ['coffee'] },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 35, min: 180, max: 220,
            title: 'Írás 1 – hivatalos levél',
            task: 'The local council is planning to turn a small park in your neighbourhood into a car park. Write a letter to the council. Explain what the park means to local people, describe the possible problems of the plan, and suggest an alternative solution.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 25, min: 130, max: 160,
            title: 'Írás 2 – blogbejegyzés',
            task: 'Write a blog post about a trip that did not go as planned. Describe what went wrong, how you solved the problem, and what you learned from it.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Beszéd – szóbeli gyakorlás',
            prompts: [
                'Introduce yourself briefly. What do you do, and what are your plans for the future?',
                'Describe a typical weekend in your family.',
                'Imagine a photo of people working in an open-plan office. What are the advantages and disadvantages of working like this?',
                'You want to return a jacket to a shop, but you have lost the receipt. Explain the situation to the shop assistant.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-origo-b2', exam: 'Origó', level: 'B2', minutes: 150,
    title: 'Origó B2 próbavizsga (kétnyelvű)',
    intro: 'A kétnyelvű változat mintájára: magyar kérdések angol szöveghez, közvetítés angolból magyarra, hallás, levél és szóbeli gyakorlás.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 25,
            title: 'Olvasáskészség – magyar kérdések',
            instructions: 'Olvasd el a szöveget, és válaszd ki a magyar kérdésekre a helyes választ.',
            text: `Why do we forget names?

Most of us have experienced it: you are introduced to someone, you shake hands, and ten seconds later you have no idea what their name was. Psychologists say this is perfectly normal and has little to do with intelligence.

One reason is that names are arbitrary. A word like "chair" is connected to many things we already know – what a chair looks like, how we use it, where we have seen one. A name such as "Mark" or "Helen" tells us nothing about the person, so our brain has nothing to attach it to.

Another reason is attention. When we meet someone new, we are often busy thinking about the impression we are making, or about what we are going to say next. As a result, the name never really enters our memory in the first place.

The good news is that there are simple ways to improve. Experts recommend repeating the name as soon as you hear it ("Nice to meet you, Helen"), and connecting it to something visual or to another person with the same name. Using the name once more at the end of the conversation also helps.

Interestingly, people rarely forget faces in the same way. We may not remember someone's name, but we usually know immediately that we have met them before. This is because the brain processes faces in a special area, which is much better at storing them than at storing words.`,
            items: [
                { q: 'Mit állítanak a pszichológusok a nevek elfelejtéséről?', o: ['Az alacsonyabb intelligencia jele.', 'Teljesen hétköznapi jelenség.', 'Csak idősebb korban fordul elő.', 'Gyógyítható betegség.'], a: 1 },
                { q: 'Miért nehezebb megjegyezni egy nevet, mint egy tárgy nevét?', o: ['Mert a nevek hosszabbak.', 'Mert a név nem kapcsolódik semmihez, amit már tudunk.', 'Mert a neveket ritkán halljuk.', 'Mert a nevek idegen nyelvűek.'], a: 1 },
                { q: 'Mi a figyelemmel kapcsolatos probléma?', o: ['Arra figyelünk, milyen benyomást keltünk.', 'Túl sok embert ismerünk meg egyszerre.', 'Zajos helyen mutatkozunk be.', 'Nem nézünk a másik szemébe.'], a: 0 },
                { q: 'Melyik NEM szerepel a szakértők tanácsai között?', o: ['A név azonnali megismétlése.', 'Egy kép vagy egy azonos nevű ismerős társítása.', 'A név leírása egy füzetbe.', 'A név használata a beszélgetés végén.'], a: 2 },
                { q: 'Miért emlékszünk jobban az arcokra?', o: ['Mert gyakrabban látjuk őket.', 'Mert az agy egy külön területen dolgozza fel őket.', 'Mert az arcok színesek.', 'Mert az arcokat fényképek segítik.'], a: 1 },
            ],
        },
        {
            id: 'm1', skill: 'mediation', kind: 'text', minutes: 25, min: 60, max: 120, lang: 'hu',
            title: 'Közvetítés – angolból magyarra',
            task: `Egy magyar barátod szeretne részt venni egy angliai önkéntes programban, de nem ért jól angolul. Foglald össze neki MAGYARUL (kb. 80–100 szóban) a hirdetés lényegét: mit kell csinálni, mikor, mit kapnak az önkéntesek, és hogyan lehet jelentkezni.

Source text:
"Volunteers wanted – Coastal Clean-up Week, 12–18 July. Join our team on the beaches of North Wales and help us remove plastic and other waste from the coastline. No experience is needed, but you must be over 18 and able to walk several kilometres a day. We provide free accommodation in a youth hostel, three meals a day and all the equipment. Travel costs are not covered. To apply, fill in the form on our website by 15 June and tell us in a few sentences why you would like to take part. Places are limited to 40 volunteers."`,
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 15,
            title: 'Hallott szöveg értése – magyar kérdések',
            instructions: 'Hallgasd meg a beszámolót egy új városi kerékpáros programról, és válaszolj a magyar kérdésekre.',
            script: [
                ['Reporter', 'Six months ago the city introduced a bike-sharing scheme with two hundred electric bicycles. So, has it been a success?'],
                ['Reporter', 'According to the city council, the bikes have been used more than ninety thousand times, which is almost twice as many as they expected. Most journeys are short, under fifteen minutes, and the busiest time is between eight and nine in the morning.'],
                ['Reporter', 'Not everyone is happy, however. Some residents complain that the bikes are left on pavements, where they block the way for pedestrians and people with prams.'],
                ['Reporter', 'The council has responded by creating fifty special parking zones. From next month, users who leave a bike outside these zones will have to pay a fine of five pounds.'],
                ['Reporter', 'There are also plans to extend the scheme to the suburbs next year, but only if the government provides additional funding.'],
            ],
            items: [
                { q: 'Hányszor használták a kerékpárokat az első hat hónapban?', o: ['Kb. kilencezerszer', 'Több mint kilencvenezerszer', 'Kétszázezerszer', 'Pontosan annyiszor, amennyire számítottak'], a: 1 },
                { q: 'Mikor a legnagyobb a forgalom?', o: ['Reggel 8 és 9 között', 'Délben', 'Este 6 után', 'Hétvégén'], a: 0 },
                { q: 'Mi a lakók fő panasza?', o: ['Túl drága a kölcsönzés.', 'A biciklik akadályozzák a gyalogosokat.', 'Kevés a kerékpár.', 'Az elektromos biciklik veszélyesek.'], a: 1 },
                { q: 'Mi történik a jövő hónaptól?', o: ['Megszűnik a program.', 'Bírságot kell fizetni, ha valaki rossz helyen hagyja a biciklit.', 'Ingyenes lesz a használat.', 'Száz új parkolózóna nyílik.'], a: 1 },
                { q: 'Mitől függ a program bővítése?', o: ['A lakók szavazásától', 'A kormány további támogatásától', 'Az időjárástól', 'A bírságokból befolyt pénztől'], a: 1 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 40, min: 180, max: 220,
            title: 'Íráskészség – irányított levél',
            task: 'Your English friend, Sam, is coming to Hungary for the first time next summer and has asked you for advice. Write an email to Sam. Cover ALL of these points: 1) which part of Hungary Sam should visit and why; 2) what kind of food Sam should try; 3) a useful tip about transport or money; 4) suggest meeting up and propose a programme you could do together.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Beszédkészség – szóbeli gyakorlás',
            prompts: [
                'What kind of job would you like to have in ten years? Why?',
                'How has technology changed the way people in your family communicate?',
                'Compare two ways of spending a holiday: a city break and a week in the mountains. Which would you choose?',
                'You are at a hotel reception. Your room is too noisy and you would like to change it. Talk to the receptionist.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-bme-b2', exam: 'BME', level: 'B2', minutes: 150,
    title: 'BME B2 próbavizsga (kétnyelvű)',
    intro: 'Olvasás két feladattal, fordítás magyarról angolra, hallás jegyzetkiegészítéssel, panaszlevél és szóbeli gyakorlás.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 20,
            title: 'Olvasás 1 – igaz, hamis, nincs benne',
            instructions: 'Olvasd el a szöveget. Igaz (True), hamis (False), vagy nem derül ki a szövegből (Not stated)?',
            text: `Repair cafés: fixing things together

The first repair café opened in Amsterdam in 2009. The idea was simple: once a month, people could bring broken household items – toasters, lamps, bicycles, clothes – and volunteers with technical skills would help them repair them for free. Today there are thousands of repair cafés around the world.

Visitors are not expected to just hand over their item and wait. Instead, they sit next to the volunteer and learn how the repair is done, so that next time they might be able to do it themselves. Coffee and cake are usually available while people wait, which is where the name comes from.

Organisers say that around two thirds of the items brought in can be fixed. The most common problems are loose wires, broken zips and worn-out parts that can be replaced cheaply. Electronic devices such as smartphones are more difficult, because manufacturers often make them hard to open.

Repair cafés are not only about saving money. Many volunteers are retired engineers or tailors who enjoy sharing their knowledge, and many visitors say they come back simply for the friendly atmosphere.`,
            items: [
                { q: 'The first repair café opened more than ten years ago.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'Visitors have to pay a small fee for each repair.', o: ['True', 'False', 'Not stated'], a: 1 },
                { q: 'Visitors are encouraged to watch and learn.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'Most repair cafés are open every weekend.', o: ['True', 'False', 'Not stated'], a: 2 },
                { q: 'About a third of the items cannot be repaired.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'Smartphones are the items repaired most often.', o: ['True', 'False', 'Not stated'], a: 1 },
                { q: 'Volunteers receive training from manufacturers.', o: ['True', 'False', 'Not stated'], a: 2 },
            ],
        },
        {
            id: 'r2', skill: 'use', kind: 'gap', minutes: 15,
            title: 'Olvasás 2 – szövegkiegészítés',
            instructions: 'Írj egy-egy szót a hiányok helyére.',
            items: [
                { q: 'Working from home has become common ___ many office workers since 2020.', a: ['for', 'among'] },
                { q: 'Some people find it hard to concentrate ___ their family is at home all day.', a: ['when', 'if', 'because', 'as', 'while'] },
                { q: 'Others say they are more productive ___ they do not have to travel to work.', a: ['because', 'as', 'since', 'now'] },
                { q: 'Companies have also realised that they can save money ___ renting smaller offices.', a: ['by'] },
                { q: 'However, many managers are worried ___ team spirit.', a: ['about'] },
                { q: 'That is ___ some firms now ask employees to come in two or three days a week.', a: ['why'] },
                { q: 'Experts believe that this mixed model is likely ___ become the norm.', a: ['to'] },
                { q: 'Whatever happens, the way we work has changed ___ ever.', a: ['forever', 'for'] },
            ],
        },
        {
            id: 't1', skill: 'translation', kind: 'text', minutes: 30, min: 50, max: 140,
            title: 'Fordítás – magyarról angolra',
            task: `Fordítsd le angolra az alábbi szöveget:

„A városi könyvtár a jövő hónaptól hétvégén is nyitva tart. Az olvasók szombaton 9 és 17 óra, vasárnap 10 és 14 óra között kölcsönözhetnek könyveket. A könyvtár új szolgáltatást is indít: a regisztrált olvasók az interneten keresztül is meghosszabbíthatják a kölcsönzési időt. A gyerekeknek minden szombat délelőtt mesedélutánt tartanak, amelyre nem kell előre jelentkezni.”`,
        },
        {
            id: 'l1', skill: 'listening', kind: 'gap', minutes: 15,
            title: 'Hallás – jegyzet kiegészítése',
            instructions: 'Hallgasd meg a telefonüzenetet, és egészítsd ki a jegyzetet egy-egy szóval vagy számmal.',
            script: [
                ['Message', 'Hi, this is Anna from Green Lake Sports Centre. I am calling about your booking for the tennis course.'],
                ['Message', 'Unfortunately, our coach is ill this week, so the first lesson on Monday has been cancelled. The course will now start on Wednesday instead, at the same time, seven in the evening.'],
                ['Message', 'The lessons will take place on court number three, which is next to the swimming pool.'],
                ['Message', 'Please remember to bring your own racket. If you do not have one, you can rent one at reception for two pounds.'],
                ['Message', 'If you have any questions, call us back on oh one six two, double four, nine eight. Thank you, bye.'],
            ],
            items: [
                { q: 'Caller\'s name: ___', a: ['anna'] },
                { q: 'The coach is ___ this week.', a: ['ill', 'sick'] },
                { q: 'New start day: ___', a: ['wednesday'] },
                { q: 'Time: ___ p.m.', a: ['seven', '7'] },
                { q: 'Court number: ___', a: ['three', '3'] },
                { q: 'Racket hire costs ___ pounds.', a: ['two', '2'] },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 35, min: 150, max: 200,
            title: 'Írás – panaszlevél',
            task: 'You ordered a coffee machine from an online shop. It arrived a week late, a part was missing, and nobody answered your emails. Write a formal letter of complaint to the company. Describe what happened, explain how it affected you, and say what you expect them to do.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Beszéd – szóbeli gyakorlás',
            prompts: [
                'What do you usually do to relax after a busy day?',
                'Do you prefer shopping online or in shops? Why?',
                'Some people think that repairing things is a waste of time because new products are cheap. What do you think?',
                'You and a friend are planning a weekend trip with a limited budget. Discuss the options and agree on a plan.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-fce-b2', exam: 'Cambridge', level: 'B2', minutes: 160,
    title: 'Cambridge B2 First próbavizsga',
    intro: 'A Use of English négy klasszikus feladata, egy olvasás, egy hallás, esszé és szóbeli gyakorlás.',
    parts: [
        {
            id: 'u1', skill: 'use', kind: 'choice', minutes: 10,
            title: 'Use of English 1 – feleletválasztós szövegkiegészítés',
            instructions: 'Válaszd ki a mondatba illő szót (A–D).',
            items: [
                { q: 'When I first moved to the city, it ___ me several months to make new friends.', o: ['took', 'spent', 'made', 'had'], a: 0 },
                { q: 'She finally ___ up her mind and accepted the job offer.', o: ['took', 'made', 'got', 'set'], a: 1 },
                { q: 'The concert was cancelled ___ to the bad weather.', o: ['because', 'due', 'thanks', 'owing for'], a: 1 },
                { q: 'I am not used to ___ up so early.', o: ['get', 'got', 'getting', 'have got'], a: 2 },
                { q: 'Could you ___ an eye on my bag while I buy a ticket?', o: ['keep', 'hold', 'put', 'look'], a: 0 },
                { q: 'He has a good ___ of humour.', o: ['feeling', 'sense', 'taste', 'mind'], a: 1 },
                { q: 'The museum is well worth ___ if you have time.', o: ['to visit', 'visit', 'visiting', 'visited'], a: 2 },
                { q: 'Prices have risen ___ in the last two years.', o: ['sharply', 'hardly', 'highly', 'deeply'], a: 0 },
            ],
        },
        {
            id: 'u2', skill: 'use', kind: 'gap', minutes: 10,
            title: 'Use of English 2 – nyitott szövegkiegészítés',
            instructions: 'Írj EGY szót minden hiányba.',
            items: [
                { q: 'I have lived in this town ___ I was five years old.', a: ['since'] },
                { q: 'She is the woman ___ car was stolen last week.', a: ['whose'] },
                { q: '___ it was raining, we decided to go for a walk.', a: ['although', 'though'] },
                { q: 'This is the best film I have ___ seen.', a: ['ever'] },
                { q: 'He did not come to the party, and ___ did his sister.', a: ['neither', 'nor'] },
                { q: 'You should take an umbrella in ___ it rains.', a: ['case'] },
                { q: 'The more you practise, the ___ you will become.', a: ['better'] },
                { q: 'It was ___ a beautiful day that we had lunch in the garden.', a: ['such'] },
            ],
        },
        {
            id: 'u3', skill: 'use', kind: 'gap', minutes: 10,
            title: 'Use of English 3 – szóképzés',
            instructions: 'A zárójelben lévő szóból képezd a mondatba illő alakot.',
            items: [
                { q: 'The ___ of the new bridge took three years. (CONSTRUCT)', a: ['construction'] },
                { q: 'It is ___ to drive so fast in the rain. (RESPONSIBLE)', a: ['irresponsible'] },
                { q: 'She gave a very ___ presentation. (IMPRESS)', a: ['impressive'] },
                { q: 'Many people suffer from ___ before exams. (ANXIOUS)', a: ['anxiety'] },
                { q: 'The hotel staff were extremely ___. (HELP)', a: ['helpful'] },
                { q: 'We were surprised by the ___ of the mountains. (HIGH)', a: ['height'] },
                { q: 'The film was ___ boring, so we left early. (INCREDIBLE)', a: ['incredibly'] },
                { q: 'There has been a sharp ___ in the number of tourists. (GROW)', a: ['growth'] },
            ],
        },
        {
            id: 'u4', skill: 'use', kind: 'gap', minutes: 15,
            title: 'Use of English 4 – átalakítás kulcsszóval',
            instructions: 'Fejezd be a második mondatot úgy, hogy ugyanazt jelentse, mint az első. Használd a NAGYBETŰS szót, ne változtasd meg, és 2–5 szót írj.',
            items: [
                { q: '"I\'m sorry I was late," said Tom. (APOLOGISED)\nTom ___ late.', a: ['apologised for being', 'apologised for coming', 'apologised for having been'] },
                { q: 'It\'s possible that she missed the train. (MIGHT)\nShe ___ the train.', a: ['might have missed'] },
                { q: 'I haven\'t been to the cinema for months. (LAST)\nThe ___ to the cinema was months ago.', a: ['last time i went', 'last time i was', 'last time that i went'] },
                { q: 'They are building a new school in our street. (BUILT)\nA new school ___ in our street.', a: ['is being built'] },
                { q: 'I regret not studying harder at school. (WISH)\nI ___ harder at school.', a: ['wish i had studied', "wish i'd studied"] },
                { q: 'He is too young to drive a car. (ENOUGH)\nHe is ___ to drive a car.', a: ['not old enough', "isn't old enough"] },
            ],
        },
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 20,
            title: 'Reading – feleletválasztós szövegértés',
            instructions: 'Olvasd el a szöveget, és válaszd ki a helyes választ.',
            text: `The year I learned to cook

When I left home to go to university, I could make exactly two things: toast and instant noodles. For the first few weeks I lived on sandwiches and takeaway pizza, and I told myself that cooking was simply not one of my talents.

Everything changed when I moved into a shared flat with three other students. One of them, Priya, cooked every evening, and the kitchen always smelled wonderful. One night, seeing me eat cold pizza again, she handed me a knife and an onion and said, "Right. Lesson one."

What surprised me most was not how difficult cooking was, but how easy it was once someone showed you the basics. Priya never used recipes. Instead, she taught me to taste the food as I went along and to trust my own judgement. "Recipes are like maps," she said. "Useful, but you still have to look at the road."

By the end of the year I was cooking for the whole flat twice a week. My dishes were not always successful – there was a famous incident involving too much chilli – but my flatmates ate everything politely. More importantly, I had discovered that cooking was not a chore but a way of looking after people, including myself.`,
            items: [
                { q: 'At the start of university, the writer believed that…', o: ['he would learn to cook quickly.', 'he did not have a natural ability to cook.', 'cooking was too expensive.', 'takeaway food was unhealthy.'], a: 1 },
                { q: 'Why did Priya start teaching the writer?', o: ['He asked her for help.', 'She saw him eating cold pizza again.', 'She needed help in the kitchen.', 'The other flatmates complained.'], a: 1 },
                { q: 'What surprised the writer most?', o: ['How hard cooking was.', 'How simple it became after learning the basics.', 'How many recipes Priya knew.', 'How much time cooking took.'], a: 1 },
                { q: 'What does Priya mean when she compares recipes to maps?', o: ['Recipes are always wrong.', 'You should follow recipes exactly.', 'Recipes help, but you must also use your own judgement.', 'Cooking is like travelling.'], a: 2 },
                { q: 'How did the writer\'s attitude to cooking change?', o: ['He saw it as a way of caring for people.', 'He decided to become a chef.', 'He started to find it boring.', 'He only cooked for special occasions.'], a: 0 },
            ],
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 15,
            title: 'Listening – rövid párbeszédek',
            instructions: 'Hallgasd meg a rövid részleteket, és válaszd ki a helyes választ.',
            script: [
                ['Woman', 'Number one. Did you enjoy the play last night?'],
                ['Man', 'The actors were brilliant, but honestly, it was far too long. I nearly fell asleep in the second half.'],
                ['Woman', 'Number two. Excuse me, is this the train to Oxford?'],
                ['Man', 'It does go to Oxford, but it stops everywhere. If you wait ten minutes, the fast train will get you there earlier.'],
                ['Man', 'Number three. So, why did you decide to leave your job at the bank?'],
                ['Woman', 'The money was good, and my colleagues were great, but I wanted to do something more creative. Now I design websites from home.'],
                ['Woman', 'Number four. Shall we eat out tonight?'],
                ['Man', 'I would love to, but I have spent too much this month. Why don\'t we cook something together instead?'],
            ],
            items: [
                { q: '1. What did the man think of the play?', o: ['The acting was poor.', 'It was too long.', 'The second half was the best part.', 'It was too short.'], a: 1 },
                { q: '2. What does the man suggest?', o: ['Taking the next train.', 'Taking a bus.', 'Getting on this train now.', 'Buying a ticket to Oxford.'], a: 0 },
                { q: '3. Why did the woman leave the bank?', o: ['The salary was low.', 'She did not like her colleagues.', 'She wanted more creative work.', 'She had to move house.'], a: 2 },
                { q: '4. Why doesn\'t the man want to eat out?', o: ['He is not hungry.', 'He wants to save money.', 'He does not like restaurants.', 'He has already eaten.'], a: 1 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 40, min: 140, max: 190,
            title: 'Writing – esszé',
            task: 'In your English class you have been talking about tourism. Your teacher has asked you to write an essay: "Does tourism do more harm than good to the places people visit?" Notes – write about: 1) the local economy; 2) the environment; 3) your own idea.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'Where did you go on your last holiday? Did you enjoy it?',
                'Is it important to learn a foreign language at school? Why?',
                'Compare learning something online with learning it in a classroom. Which is more effective?',
                'Some people say that young people today have more pressure on them than in the past. Do you agree?',
            ],
        },
    ],
},
];

import { EXAMS_B1 } from './exams_b1.js';
import { EXAMS_C1 } from './exams_c1.js';
import { EXAMS_A } from './exams_a.js';
import { EXAMS_A2 } from './exams_a2.js';
import { PRACTICE } from './practice/index.js';
export { PRACTICE };
EXAMS.push(...EXAMS_A, ...EXAMS_A2, ...EXAMS_B1, ...EXAMS_C1);

// a vizsgakozpontok hivatalos, ingyenes mintafeladatai
export const EXAM_LINKS = {
    LanguageCert: 'https://www.languagecert.org/en/language-exams/english/languagecert-international-esol/b2-communicator-2281',
    ECL: 'https://ecl.hu/mintafeladatok/',
    'Origó': 'https://www.onyc.hu/mintafeladatok',
    BME: 'http://www.bmenyelvvizsga.bme.hu/hu/letoltheto_feladatok/vizsga_elott',
    Cambridge: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/preparation/',
};

export const SKILL_HU = {
    reading: 'Olvasás', listening: 'Hallás', use: 'Nyelvhelyesség', writing: 'Írás',
    speaking: 'Beszéd', translation: 'Fordítás', mediation: 'Közvetítés',
};

export function examById(id) { return EXAMS.find(e => e.id === id) || PRACTICE.find(e => e.id === id); }
