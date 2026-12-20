// B1 szintu probavizsgak (sajat szovegek, a vizsgak feladattipusai szerint). Formatum: lasd exams.js.
export const EXAMS_B1 = [
// ======================================================================
{
    id: 'x-lc-b1', exam: 'LanguageCert', level: 'B1', minutes: 120,
    title: 'LanguageCert B1 próbavizsga',
    intro: 'Hallás, két olvasás, két írásfeladat (hivatalos és baráti) és szóbeli gyakorlás, B1 (Achiever) szinten.',
    parts: [
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 12,
            title: 'Listening – beszélgetés egy új munkáról',
            instructions: 'Két barát beszélget. Hallgasd meg, és válaszd ki a helyes választ.',
            script: [
                ['Kate', 'Hi Ben! I heard you started a new job. How is it going?'],
                ['Ben', 'Hi Kate! It is going well, thanks. I work at a bike shop now, in the centre of town.'],
                ['Kate', 'A bike shop? But you worked in an office before.'],
                ['Ben', 'I know. I was bored there. I sat in front of a computer all day. Now I repair bikes and talk to customers, and I am never bored.'],
                ['Kate', 'Is the money good?'],
                ['Ben', 'Not really. I earn a bit less than before. But I cycle to work, so I do not pay for the bus any more.'],
                ['Kate', 'That is true. And what are the hours like?'],
                ['Ben', 'I start at nine and finish at five, but I work on Saturdays too. I have Mondays off instead.'],
                ['Kate', 'Mondays off sounds nice! We should go for a coffee one Monday.'],
                ['Ben', 'Good idea. How about next Monday at eleven, at the cafe near the station?'],
            ],
            items: [
                { q: 'Where does Ben work now?', o: ['In an office', 'In a bike shop', 'At a station'], a: 1 },
                { q: 'Why did Ben leave his old job?', o: ['It was boring.', 'The money was bad.', 'It was far from home.'], a: 0 },
                { q: 'What does Ben say about money?', o: ['He earns more now.', 'He earns a little less now.', 'He earns the same.'], a: 1 },
                { q: 'How does Ben save money?', o: ['He takes the bus.', 'He cycles to work.', 'He eats at home.'], a: 1 },
                { q: 'Which day does Ben not work?', o: ['Saturday', 'Sunday only', 'Monday'], a: 2 },
                { q: 'Where will they meet?', o: ['At the bike shop', 'At a cafe near the station', 'At Kate\'s house'], a: 1 },
            ],
        },
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 15,
            title: 'Reading – hiányzó mondatok',
            instructions: 'Öt mondat hiányzik. Melyik mondat (A–F) illik a helyekre? Egy mondat felesleges.',
            text: `My first week in Dublin

I moved to Dublin last month to study English for six months. I was a little nervous on the plane, because I did not know anyone in the city. [1]

The family I live with is very friendly. Mrs Murphy cooks dinner every evening, and her two children help me with my homework. [2] I usually understand about half of what they say!

My school is in the city centre, about twenty minutes by bus. There are twelve students in my class, from eight different countries. [3] We speak English all the time, even in the breaks, because it is the only language we all know.

At the weekend I visited a castle by the sea with two classmates. The weather was terrible, and we got completely wet. [4]

I miss my family and my friends, of course, but I am very happy here. [5] I am sure my English will be much better when I go home.`,
            bank: [
                ['A', 'But we laughed a lot and took some great photos.'],
                ['B', 'My teacher says I am making good progress.'],
                ['C', 'But on my first day everything was easier than I expected.'],
                ['D', 'They speak very fast, though, and they use a lot of local words.'],
                ['E', 'My best friend in the class is a girl from Brazil.'],
                ['F', 'The castle was closed because of the rain.'],
            ],
            items: [{ q: '[1]', a: 'C' }, { q: '[2]', a: 'D' }, { q: '[3]', a: 'E' }, { q: '[4]', a: 'A' }, { q: '[5]', a: 'B' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'pick', minutes: 15,
            title: 'Reading – hirdetések',
            instructions: 'Olvasd el a négy hirdetést (A–D). Melyik hirdetésre igaz az állítás?',
            text: `A – Summer Swimming Lessons
Lessons for children aged 5–12 at the city pool. Every morning in July, 9–10 a.m. Small groups of six. Price: £60 for the month. Book at the pool reception.

B – Bike for Sale
Red mountain bike, three years old, in very good condition. New tyres. £120 or best offer. Call Sam after 6 p.m.

C – Language Exchange
Want to practise your English? Meet friendly local people every Thursday evening at the Green Cafe. Free – just buy a drink! No need to book.

D – Room to Rent
Quiet room in a shared flat, ten minutes from the university. Bills included. Available from 1 September. Students only. Email Anna.`,
            bank: [['A', 'A – Swimming'], ['B', 'B – Bike'], ['C', 'C – Language exchange'], ['D', 'D – Room']],
            items: [
                { q: 'You do not have to pay for this, but you should buy something.', a: 'C' },
                { q: 'This is only for people who study.', a: 'D' },
                { q: 'You should phone in the evening.', a: 'B' },
                { q: 'This is for young people only.', a: 'A' },
                { q: 'You can go without booking.', a: 'C' },
                { q: 'The price may be lower.', a: 'B' },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 20, min: 70, max: 100,
            title: 'Writing 1 – hivatalos e-mail',
            task: 'You saw an advertisement for an evening cooking course at a local school. Write an email to the school. Say why you are interested, ask about the price and the days of the course, and ask if you need to bring anything.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 30, min: 100, max: 150,
            title: 'Writing 2 – baráti levél',
            task: 'Your English friend Jo wants to visit your town next month. Write a letter to Jo. Tell Jo: 1) the best time to come and why; 2) two places you will visit together; 3) what food Jo should try; 4) what clothes to bring.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 12,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'What is your name, and where are you from? Can you spell your surname?',
                'What do you usually do at the weekend?',
                'Tell me about your best friend. How did you meet?',
                'You want to buy a present for a friend. Ask the shop assistant for help.',
                'Talk about your favourite holiday for one minute: where you went, who with, and what you did.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-ecl-b1', exam: 'ECL', level: 'B1', minutes: 120,
    title: 'ECL B1 próbavizsga',
    intro: 'Két olvasás, két hallás, két rövid írásfeladat és szóbeli gyakorlás, B1 szinten.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 15,
            title: 'Olvasás 1 – címek a bekezdésekhez',
            instructions: 'Melyik cím (A–F) melyik bekezdéshez (1–4) illik? Két cím felesleges.',
            text: `A day in the life of a zookeeper

[1] My day starts very early, at six o'clock. Before the visitors arrive, I check all the animals and make sure they are healthy. If an animal looks ill, I call the vet immediately.

[2] Then it is time for breakfast – not mine, the animals'! Every animal eats something different. The penguins get fish, the monkeys get fruit and vegetables, and the lions eat meat only three times a week.

[3] In the afternoon I clean the cages and give talks to visitors. Children always ask the same question: "Does the lion bite?" I tell them that wild animals are not pets, and we must respect them.

[4] People think my job is fun, and it is, but it is also hard work. I work outside in all weather, even when it snows. I would not change it for anything, though.`,
            bank: [['A', 'Feeding time'], ['B', 'A difficult but happy job'], ['C', 'Health check first'], ['D', 'My favourite animal'], ['E', 'Meeting the public'], ['F', 'How I got the job']],
            items: [{ q: '[1]', a: 'C' }, { q: '[2]', a: 'A' }, { q: '[3]', a: 'E' }, { q: '[4]', a: 'B' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'pick', minutes: 15,
            title: 'Olvasás 2 – szavak a szövegbe',
            instructions: 'Melyik szó (A–H) illik a hiányokba (1–6)? Két szó felesleges.',
            text: `Last summer my family decided to [1] a holiday without cars. We took the train to the mountains and then walked from village to village. Every night we [2] in a different small hotel. Our bags were heavy at [3], but after a few days we got used to them. The best part was the [4]: green hills, quiet lakes and friendly people everywhere. We did not watch TV or use our phones very [5]. When we got home, we all agreed it was our [6] holiday ever.`,
            bank: [['A', 'try'], ['B', 'slept'], ['C', 'first'], ['D', 'views'], ['E', 'much'], ['F', 'best'], ['G', 'many'], ['H', 'worst']],
            items: [{ q: '[1]', a: 'A' }, { q: '[2]', a: 'B' }, { q: '[3]', a: 'C' }, { q: '[4]', a: 'D' }, { q: '[5]', a: 'E' }, { q: '[6]', a: 'F' }],
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 10,
            title: 'Hallás 1 – igaz vagy hamis?',
            instructions: 'Egy rövid beszélgetést hallasz egy étteremben. Igaz vagy hamis?',
            script: [
                ['Waiter', 'Good evening. Do you have a reservation?'],
                ['Woman', 'Yes, a table for three, for half past seven. The name is Novak.'],
                ['Waiter', 'Ah yes, Mrs Novak. Your table is by the window. Would you like something to drink first?'],
                ['Woman', 'Just water for now, please. Our friend is a bit late. He is stuck in traffic.'],
                ['Waiter', 'No problem. Today\'s special is fresh fish with potatoes and salad.'],
                ['Woman', 'That sounds lovely, but I am vegetarian. Do you have anything without meat or fish?'],
                ['Waiter', 'Of course. We have a mushroom risotto, and it is very popular.'],
            ],
            items: [
                { q: 'The woman booked a table for two people.', o: ['True', 'False'], a: 1 },
                { q: 'Their table is next to the window.', o: ['True', 'False'], a: 0 },
                { q: 'Their friend is late because of the traffic.', o: ['True', 'False'], a: 0 },
                { q: 'The woman orders wine first.', o: ['True', 'False'], a: 1 },
                { q: 'The woman does not eat fish.', o: ['True', 'False'], a: 0 },
            ],
        },
        {
            id: 'l2', skill: 'listening', kind: 'gap', minutes: 8,
            title: 'Hallás 2 – jegyzet kiegészítése',
            instructions: 'Hallgasd meg az üzenetet, és írj egy szót vagy számot a hiányokba.',
            script: [
                ['Message', 'Hello, this is Peter from Sunny Travel. Your trip to the lake is on Saturday. The bus leaves at eight o\'clock from the town hall.'],
                ['Message', 'Please bring a jacket, because it can be cold near the water. Lunch is included in the price.'],
                ['Message', 'We will be back at about six in the evening. If you have questions, call me on oh seven seven, four five two. Bye!'],
            ],
            items: [
                { q: 'Day of the trip: ___', a: ['saturday'] },
                { q: 'Bus leaves at ___ o\'clock', a: ['eight', '8'] },
                { q: 'Meeting point: the town ___', a: ['hall'] },
                { q: 'Bring a ___', a: ['jacket'] },
                { q: 'Back at about ___ p.m.', a: ['six', '6'] },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 25, min: 90, max: 120,
            title: 'Írás 1 – e-mail',
            task: 'You borrowed a book from an English friend, but you lost it. Write an email to your friend. Apologise, explain what happened, and say what you will do to solve the problem.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 25, min: 90, max: 120,
            title: 'Írás 2 – blogbejegyzés',
            task: 'Write a short blog post about your favourite place in your town. Describe the place, say why you like it, and say when is the best time to go there.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 12,
            title: 'Beszéd – szóbeli gyakorlás',
            prompts: [
                'Tell me something about yourself and your family.',
                'Do you prefer summer or winter? Why?',
                'Imagine a photo of a family having a picnic in a park. Describe it and say how you like to spend time outdoors.',
                'You are at the train station. You missed your train. Ask about the next train and the price of a new ticket.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-origo-b1', exam: 'Origó', level: 'B1', minutes: 120,
    title: 'Origó B1 próbavizsga (kétnyelvű)',
    intro: 'Olvasás magyar kérdésekkel, közvetítés angolból magyarra, hallás, levél és szóbeli gyakorlás, B1 szinten.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 20,
            title: 'Olvasáskészség – magyar kérdések',
            instructions: 'Olvasd el a szöveget, és válaszolj a magyar kérdésekre.',
            text: `The town that said no to plastic bags

Five years ago, the small town of Hollybrook decided to stop using plastic bags. The idea came from a group of schoolchildren, who saw plastic bags in the river near their school and wanted to do something about it.

At first, some shop owners were worried. They thought customers would be angry and go to shops in other towns. But the opposite happened. Many people liked the idea, and the town became famous. Tourists started to visit Hollybrook just to see the "plastic-free town".

Today, shops give customers paper bags or sell cotton bags with the town's name on them. These bags have become a popular souvenir. The river is much cleaner, and the children who started the project are now teenagers. They still meet every month to clean the river bank.`,
            items: [
                { q: 'Kiktől származott az ötlet?', o: ['A polgármestertől', 'Iskolás gyerekektől', 'A boltosoktól', 'Turistáktól'], a: 1 },
                { q: 'Miért aggódtak először a boltosok?', o: ['Mert drága a papírzacskó.', 'Mert attól féltek, hogy a vásárlók máshová mennek.', 'Mert nem volt elég zacskó.', 'Mert a turisták panaszkodtak.'], a: 1 },
                { q: 'Mi történt valójában?', o: ['A város híres lett.', 'Bezártak a boltok.', 'Visszatértek a műanyag zacskókhoz.', 'Csökkent a turisták száma.'], a: 0 },
                { q: 'Mi lett népszerű ajándéktárgy?', o: ['A papírzacskó', 'A város nevét viselő vászontáska', 'Egy képeslap a folyóról', 'Egy póló'], a: 1 },
                { q: 'Mit csinálnak ma is a projekt elindítói?', o: ['Havonta megtisztítják a folyópartot.', 'Boltot nyitottak.', 'Táskákat varrnak.', 'Turistákat vezetnek.'], a: 0 },
            ],
        },
        {
            id: 'm1', skill: 'mediation', kind: 'text', minutes: 20, min: 40, max: 80, lang: 'hu',
            title: 'Közvetítés – angolból magyarra',
            task: `A nagymamád Londonba utazik, és ezt az információt kapta a szállodától. Írd le neki MAGYARUL (kb. 50–70 szóban) a lényeget: mikor lehet bejelentkezni és kijelentkezni, mi a reggeli rendje, és mit kell tudni a wifiről és a parkolásról.

Source text:
"Welcome to the Riverside Hotel! Check-in is from 2 p.m., and check-out is by 11 a.m. Breakfast is served in the restaurant on the ground floor from 7 to 10 a.m. and is included in your room price. Free wifi is available in all rooms – the password is on the card in your room. We do not have our own car park, but there is a public car park opposite the hotel, which costs £15 per day."`,
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 12,
            title: 'Hallott szöveg értése – magyar kérdések',
            instructions: 'Egy rádiós időjárás-jelentést és hírt hallasz. Válaszolj a magyar kérdésekre.',
            script: [
                ['Radio', 'And now the weather. Tomorrow morning will be cloudy, with some rain in the north. In the afternoon the sun will come out, and it will be warmer, about twenty degrees.'],
                ['Radio', 'On Sunday it will be sunny all day, so it is a great day for the city marathon. The race starts at nine o\'clock in Central Park, and about five thousand runners are taking part.'],
                ['Radio', 'Please note that some streets in the city centre will be closed from seven in the morning until three in the afternoon. Bus number twelve will not run on Sunday morning.'],
            ],
            items: [
                { q: 'Milyen lesz az idő holnap délelőtt?', o: ['Napos', 'Felhős, északon esővel', 'Havas', 'Szeles és hideg'], a: 1 },
                { q: 'Hány fok lesz délután?', o: ['Kb. 12', 'Kb. 20', 'Kb. 25', 'Kb. 30'], a: 1 },
                { q: 'Hol kezdődik a maraton?', o: ['A Central Parkban', 'A pályaudvarnál', 'A városházánál', 'A folyóparton'], a: 0 },
                { q: 'Körülbelül hányan futnak?', o: ['Ötszázan', 'Ezren', 'Ötezren', 'Tízezren'], a: 2 },
                { q: 'Mi nem jár vasárnap reggel?', o: ['A villamos', 'A 12-es busz', 'A metró', 'A 2-es busz'], a: 1 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 35, min: 120, max: 150,
            title: 'Íráskészség – irányított levél',
            task: 'You have just moved to a new flat. Write an email to your English friend Chris. Write about ALL of these points: 1) where the new flat is; 2) what it is like; 3) what you like about the neighbourhood; 4) invite Chris to visit and suggest a date.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 12,
            title: 'Beszédkészség – szóbeli gyakorlás',
            prompts: [
                'What do you do in your free time?',
                'What is your favourite meal? Can you cook it?',
                'You are at a pharmacy. You have a headache and a cold. Ask for help.',
                'Talk about your town: what can visitors do there?',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-bme-b1', exam: 'BME', level: 'B1', minutes: 120,
    title: 'BME B1 próbavizsga (kétnyelvű)',
    intro: 'Olvasás, rövid fordítás magyarról angolra, hallás, levél és szóbeli gyakorlás, B1 szinten.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 15,
            title: 'Olvasás – igaz, hamis, nincs benne',
            instructions: 'Igaz (True), hamis (False), vagy nem derül ki (Not stated)?',
            text: `A new life on the farm

Two years ago, Lisa and Mark Taylor left their jobs in London and bought a small farm in Wales. Lisa was a teacher and Mark worked in a bank. "We wanted a quieter life," says Lisa, "and we wanted our children to grow up close to nature."

Life on the farm is not easy. They get up at five every morning to feed the animals: twenty sheep, a few goats and lots of chickens. They also grow vegetables, which they sell at the local market every Saturday.

The children love their new home. They walk to a small village school, where there are only thirty pupils. "In London we spent hours in traffic," says Mark. "Now we spend that time together."`,
            items: [
                { q: 'Lisa and Mark moved to the farm two years ago.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'Mark was a teacher in London.', o: ['True', 'False', 'Not stated'], a: 1 },
                { q: 'They have more than a hundred sheep.', o: ['True', 'False', 'Not stated'], a: 1 },
                { q: 'They sell vegetables every Saturday.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'The children go to school by bus.', o: ['True', 'False', 'Not stated'], a: 1 },
                { q: 'The family wants to return to London one day.', o: ['True', 'False', 'Not stated'], a: 2 },
            ],
        },
        {
            id: 'u1', skill: 'use', kind: 'gap', minutes: 12,
            title: 'Nyelvhelyesség – egy szó a hiányba',
            instructions: 'Írj egy-egy szót a hiányokba.',
            items: [
                { q: 'I have been learning English ___ three years.', a: ['for'] },
                { q: 'My sister is two years older ___ me.', a: ['than'] },
                { q: 'We stayed at home ___ it was raining.', a: ['because', 'as', 'since'] },
                { q: 'Have you ___ been to Scotland?', a: ['ever'] },
                { q: 'This is the man ___ helped me yesterday.', a: ['who', 'that'] },
                { q: 'If it is sunny tomorrow, we ___ go to the beach.', a: ['will', "'ll", 'can'] },
            ],
        },
        {
            id: 't1', skill: 'translation', kind: 'text', minutes: 20, min: 25, max: 80,
            title: 'Fordítás – magyarról angolra',
            task: `Fordítsd le angolra:

„Kedves Tom! Köszönöm a levelet. Jövő héten Londonba utazom a munkám miatt. Szerdán este szabad vagyok. Szeretnél velem vacsorázni? Ismersz egy jó éttermet a belvárosban? Várom a válaszodat!”`,
        },
        {
            id: 'l1', skill: 'listening', kind: 'gap', minutes: 10,
            title: 'Hallás – jegyzet kiegészítése',
            instructions: 'Hallgasd meg a bejelentést, és egészítsd ki a jegyzetet.',
            script: [
                ['Announcer', 'Attention please. The train to Manchester, which was due to leave at ten fifteen, is now delayed by twenty minutes.'],
                ['Announcer', 'It will leave from platform four, not platform two. Passengers for Manchester, please go to platform four.'],
                ['Announcer', 'There is a cafe on platform one, and hot drinks are half price for passengers on this train. We are sorry for the delay.'],
            ],
            items: [
                { q: 'Destination: ___', a: ['manchester'] },
                { q: 'Delay: ___ minutes', a: ['twenty', '20'] },
                { q: 'New platform: ___', a: ['four', '4'] },
                { q: 'The cafe is on platform ___', a: ['one', '1'] },
                { q: 'Hot drinks are ___ price.', a: ['half'] },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 30, min: 100, max: 120,
            title: 'Írás – levél',
            task: 'You stayed at a small hotel last weekend and you left your mobile phone charger in the room. Write an email to the hotel. Say when you stayed and in which room, describe the charger, and ask them to send it to you. Offer to pay for the post.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 12,
            title: 'Beszéd – szóbeli gyakorlás',
            prompts: [
                'How do you usually travel to work or school?',
                'What did you do last weekend?',
                'You want to join a gym. Ask about the opening hours and the price.',
                'Do you like living in a city or in the country? Why?',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-pet-b1', exam: 'Cambridge', level: 'B1', minutes: 130,
    title: 'Cambridge B1 Preliminary próbavizsga',
    intro: 'Olvasás (feleletválasztós és kitöltős szövegrészek), hallás, e-mail és történet írása, szóbeli gyakorlás.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 15,
            title: 'Reading – rövid szövegek',
            instructions: 'Mit jelent a felirat vagy az üzenet? Válaszd ki a helyes választ.',
            items: [
                { q: 'NOTICE ON A DOOR: "Library closed for painting until Monday. Books can be returned at the main reception."', o: ['You cannot return books until Monday.', 'You can return books at another place.', 'The library is open on Monday morning only.'], a: 1 },
                { q: 'TEXT MESSAGE: "Mum, the film finishes at 9.30. Can you pick me up 15 minutes later? – Lily"', o: ['Lily wants her mum to collect her at 9.45.', 'Lily will be late for the film.', 'The film starts at 9.15.'], a: 0 },
                { q: 'SIGN IN A SHOP: "Buy two T-shirts, get the third one free."', o: ['All T-shirts are free today.', 'If you buy three T-shirts, you pay for two.', 'You can only buy two T-shirts.'], a: 1 },
                { q: 'EMAIL: "Hi Tom, football practice is moved from Tuesday to Thursday this week, same time. – Coach"', o: ['Practice is cancelled this week.', 'Practice is on a different day this week.', 'Practice starts later on Tuesday.'], a: 1 },
                { q: 'NOTE: "Please do not feed the ducks bread. It makes them ill. Bird food is sold at the cafe."', o: ['You can buy food for the ducks.', 'The cafe sells bread for ducks.', 'Ducks like bread very much.'], a: 0 },
            ],
        },
        {
            id: 'u1', skill: 'use', kind: 'choice', minutes: 10,
            title: 'Reading – feleletválasztós szövegkiegészítés',
            instructions: 'Válaszd ki a mondatba illő szót.',
            items: [
                { q: 'My brother ___ a lot of money on computer games.', o: ['spends', 'pays', 'costs', 'buys'], a: 0 },
                { q: 'Could you ___ me your pen for a minute?', o: ['borrow', 'lend', 'take', 'bring'], a: 1 },
                { q: 'I am really looking ___ to the holidays.', o: ['up', 'after', 'forward', 'out'], a: 2 },
                { q: 'She ___ her keys, so she could not get into the house.', o: ['missed', 'lost', 'forgot', 'left'], a: 1 },
                { q: 'We had a great ___ at the party.', o: ['time', 'fun', 'day', 'hour'], a: 0 },
                { q: 'He is very good ___ playing the guitar.', o: ['in', 'on', 'at', 'with'], a: 2 },
            ],
        },
        {
            id: 'u2', skill: 'use', kind: 'gap', minutes: 10,
            title: 'Reading – nyitott szövegkiegészítés',
            instructions: 'Írj EGY szót minden hiányba.',
            items: [
                { q: 'There ___ a lot of people at the concert last night.', a: ['were'] },
                { q: 'I have never seen ___ a beautiful sunset.', a: ['such'] },
                { q: 'He did not go to work ___ he was ill.', a: ['because', 'as', 'since'] },
                { q: 'We arrived ___ the airport at six o\'clock.', a: ['at'] },
                { q: 'Is this bag yours or ___?', a: ['mine', 'hers', 'his', 'ours', 'theirs'] },
                { q: 'She asked me ___ I wanted tea or coffee.', a: ['if', 'whether'] },
            ],
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 12,
            title: 'Listening – rövid részletek',
            instructions: 'Hallgasd meg a részleteket, és válaszolj a kérdésekre.',
            script: [
                ['Girl', 'Number one. Dad, have you seen my blue scarf? It is not in my bag.'],
                ['Dad', 'I think you left it in the car yesterday, on the back seat.'],
                ['Man', 'Number two. Hello, I would like two tickets for the concert on Friday, please.'],
                ['Woman', 'I am sorry, Friday is sold out. We still have tickets for Saturday.'],
                ['Boy', 'Number three. How was your holiday in Spain?'],
                ['Girl', 'The hotel was lovely and the food was great, but it was too hot to go sightseeing in the afternoon.'],
            ],
            items: [
                { q: '1. Where is the scarf?', o: ['In her bag', 'In the car', 'In her bedroom'], a: 1 },
                { q: '2. What is the problem with the tickets?', o: ['They are too expensive.', 'There are none left for Friday.', 'The concert is cancelled.'], a: 1 },
                { q: '3. What did the girl NOT enjoy in Spain?', o: ['The hotel', 'The food', 'The heat in the afternoon'], a: 2 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 25, min: 90, max: 110,
            title: 'Writing 1 – e-mail',
            task: 'Read this email from your English friend Max and write your answer (about 100 words). "Hi! I am going to start a new hobby, but I can\'t decide between photography and playing the guitar. Which one do you think is better for me? How did you start your hobby? Write soon! Max"',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 25, min: 90, max: 110,
            title: 'Writing 2 – történet',
            task: 'Write a story (about 100 words) that begins with this sentence: "When I opened the door, I could not believe my eyes."',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 12,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'Where do you live? Who do you live with?',
                'What did you do on your last birthday?',
                'Imagine a photo of people shopping at a market. Describe what you can see.',
                'Your class wants to go on a trip. Compare a trip to a museum and a trip to the mountains. Which is better and why?',
            ],
        },
    ],
},
];
