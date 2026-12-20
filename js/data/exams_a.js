// A1 es A2 szintu probavizsgak (sajat szovegek, a vizsgak feladattipusai szerint). Formatum: lasd exams.js.
// Csak azok a vizsgak, amelyeknek van ilyen szintje: LanguageCert A1 Preliminary, A2 Access, ECL A2, Cambridge A2 Key.
export const EXAMS_A = [
// ======================================================================
{
    id: 'x-lc-a1', exam: 'LanguageCert', level: 'A1', minutes: 75,
    title: 'LanguageCert A1 próbavizsga',
    intro: 'A1 (Preliminary) szint: rövid hallás, két olvasás, két rövid írás és szóbeli gyakorlás. Lassan, nyugodtan: minden feladat a mindennapi életről szól.',
    parts: [
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 8,
            title: 'Listening – rövid párbeszédek',
            instructions: 'Hallgasd meg a rövid párbeszédeket, és válaszd ki a helyes választ.',
            script: [
                ['Woman', 'Excuse me, what time is it?'],
                ['Man', 'It\'s half past three.'],
                ['Boy', 'Mum, where is my bag?'],
                ['Mum', 'It\'s on the chair in the kitchen.'],
                ['Man', 'How much is this T-shirt?'],
                ['Assistant', 'It\'s twelve pounds.'],
                ['Girl', 'What\'s your brother\'s name?'],
                ['Boy', 'His name is Leo. He\'s eight.'],
                ['Woman', 'Can I have a tea, please?'],
                ['Waiter', 'With milk?'],
                ['Woman', 'No, with lemon, please.'],
            ],
            items: [
                { q: 'What time is it?', o: ['3:00', '3:30', '4:30'], a: 1 },
                { q: 'Where is the bag?', o: ['On the table', 'On the chair', 'Under the bed'], a: 1 },
                { q: 'How much is the T-shirt?', o: ['£2', '£12', '£20'], a: 1 },
                { q: 'How old is Leo?', o: ['Six', 'Eight', 'Ten'], a: 1 },
                { q: 'What does the woman want in her tea?', o: ['Milk', 'Sugar', 'Lemon'], a: 2 },
            ],
        },
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 10,
            title: 'Reading – táblák és feliratok',
            instructions: 'Hol látod ezeket a feliratokat? Válaszd ki a helyet (A–E) minden felirathoz.',
            text: `1. PLEASE TAKE OFF YOUR SHOES
2. PLATFORM 4 – TRAIN TO OXFORD
3. TODAY'S SOUP: TOMATO £3.50
4. QUIET PLEASE – PEOPLE ARE READING
5. OPEN 9–5, MONDAY TO FRIDAY. CLOSED AT WEEKENDS.`,
            bank: [['A', 'at a station'], ['B', 'in a library'], ['C', 'at the door of a house or a gym'], ['D', 'in a café'], ['E', 'on the door of an office or shop']],
            items: [{ q: '1', a: 'C' }, { q: '2', a: 'A' }, { q: '3', a: 'D' }, { q: '4', a: 'B' }, { q: '5', a: 'E' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'choice', minutes: 10,
            title: 'Reading – rövid e-mail',
            instructions: 'Olvasd el az e-mailt, és válaszd ki a helyes választ.',
            text: `Hi Maria,

I'm in Budapest with my family. Our hotel is near the river. It's big and very nice. Today it is sunny and warm. In the morning we visited the castle, and in the afternoon we went on a boat. Tomorrow we are going to the zoo. My little sister loves animals!

We go home on Sunday.

Love,
Sara`,
            items: [
                { q: 'Where is Sara?', o: ['In Vienna', 'In Budapest', 'At home'], a: 1 },
                { q: 'Where is the hotel?', o: ['Near the river', 'Near the zoo', 'Near the station'], a: 0 },
                { q: 'What is the weather like?', o: ['Rainy', 'Cold', 'Sunny and warm'], a: 2 },
                { q: 'What did they do in the afternoon?', o: ['They went on a boat.', 'They visited the castle.', 'They went to the zoo.'], a: 0 },
                { q: 'When do they go home?', o: ['On Friday', 'On Saturday', 'On Sunday'], a: 2 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 10, min: 20, max: 35,
            title: 'Writing 1 – űrlap helyett rövid bemutatkozás',
            task: 'You are joining an English club. Write about yourself: your name, your age, where you live, your job or school, and one thing you like doing.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 15, min: 30, max: 45,
            title: 'Writing 2 – képeslap',
            task: 'You are on holiday. Write a postcard to your friend Tom. Write: where you are, what the weather is like, and what you do every day.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 8,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'What is your name? Where are you from?',
                'Tell me about your family.',
                'What do you do in the morning? Tell me about your day.',
                'What is your favourite food? Why?',
                'You are in a café. Order a drink and something to eat.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-lc-a2', exam: 'LanguageCert', level: 'A2', minutes: 95,
    title: 'LanguageCert A2 próbavizsga',
    intro: 'A2 (Access) szint: hallás, két olvasás, két írásfeladat és szóbeli gyakorlás. A hallott szöveget legfeljebb kétszer hallgathatod meg.',
    parts: [
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 10,
            title: 'Listening – telefonbeszélgetés',
            instructions: 'Két barát telefonon beszél a hétvégéről. Hallgasd meg, és válaszd ki a helyes választ.',
            script: [
                ['Amy', 'Hi Josh, it\'s Amy. Are you free on Saturday?'],
                ['Josh', 'Saturday morning I have to help my dad in the garden. But I\'m free after lunch. Why?'],
                ['Amy', 'There\'s a food festival in the park. I want to go with Lucy. Do you want to come?'],
                ['Josh', 'Sounds great! What time?'],
                ['Amy', 'Let\'s meet at two o\'clock at the park gate, next to the museum.'],
                ['Josh', 'OK. Is it expensive?'],
                ['Amy', 'The ticket is five pounds, and the food is about three or four pounds for each plate.'],
                ['Josh', 'Fine. Should I bring anything?'],
                ['Amy', 'Bring an umbrella. They say it might rain in the afternoon.'],
            ],
            items: [
                { q: 'What does Josh do on Saturday morning?', o: ['He works in a shop.', 'He helps his dad in the garden.', 'He plays football.'], a: 1 },
                { q: 'Where is the festival?', o: ['In the park', 'At the museum', 'At school'], a: 0 },
                { q: 'Who is going with Amy?', o: ['Her dad', 'Lucy', 'Nobody'], a: 1 },
                { q: 'Where will they meet?', o: ['At Amy\'s house', 'At the park gate', 'In the museum'], a: 1 },
                { q: 'How much is the ticket?', o: ['£3', '£4', '£5'], a: 2 },
                { q: 'Why should Josh bring an umbrella?', o: ['It might rain.', 'It will be very sunny.', 'Amy hasn\'t got one.'], a: 0 },
            ],
        },
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 12,
            title: 'Reading – hiányzó mondatok',
            instructions: 'Négy mondat hiányzik a szövegből. Melyik mondat (A–E) illik a helyekre? Egy mondat felesleges.',
            text: `My new hobby

Last year I started rock climbing. My friend Dávid took me to a climbing centre in our town. [1]

At first I was very nervous, because I don't like high places. But the teacher was very patient. [2]

Now I go climbing twice a week, on Tuesday and Friday evenings. [3] It's a great way to meet people, and everybody helps each other.

Climbing is good for your body and your mind. [4] I think everybody should try it at least once!`,
            bank: [
                ['A', 'He showed me how to use the ropes and how to fall safely.'],
                ['B', 'You have to think carefully about every step.'],
                ['C', 'There are walls for beginners and for experts.'],
                ['D', 'I usually go with a group of friends from work.'],
                ['E', 'It was very expensive, so I stopped after a month.'],
            ],
            items: [{ q: '[1]', a: 'C' }, { q: '[2]', a: 'A' }, { q: '[3]', a: 'D' }, { q: '[4]', a: 'B' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'choice', minutes: 12,
            title: 'Reading – hirdetés',
            instructions: 'Olvasd el a hirdetést, és válaszd ki a helyes választ.',
            text: `GREENWOOD SPORTS CENTRE – SUMMER OFFER

Swimming pool: open every day, 7 am – 9 pm
Tennis courts: book online, £8 per hour
Yoga classes: Monday and Wednesday, 6 pm (beginners welcome)
Children's football camp: 15–19 July, ages 7–12, £50 for the week

Special offer: buy a summer card for £40 and swim for free all summer!
Free parking for members. Café on the first floor.`,
            items: [
                { q: 'When can you swim?', o: ['Only at weekends', 'Every day', 'Only in the evening'], a: 1 },
                { q: 'How can you book a tennis court?', o: ['By phone', 'Online', 'At the café'], a: 1 },
                { q: 'Who can go to the yoga classes?', o: ['Only experts', 'Beginners too', 'Only children'], a: 1 },
                { q: 'How long is the football camp?', o: ['One day', 'Five days', 'Two weeks'], a: 1 },
                { q: 'What do you get with a summer card?', o: ['Free tennis', 'Free swimming', 'Free coffee'], a: 1 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 15, min: 40, max: 60,
            title: 'Writing 1 – rövid üzenet',
            task: 'You can\'t go to your English class tomorrow. Write an email to your teacher, Ms Clark. Say: that you can\'t come, why, and ask what the homework is.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 20, min: 60, max: 80,
            title: 'Writing 2 – e-mail barátnak',
            task: 'Your friend Ella wants to know about your last weekend. Write an email to her. Tell her: where you went, who you were with, what you did, and what was the best part.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 10,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'Where do you live? What do you like about your town?',
                'What did you do last weekend?',
                'Tell me about your job or your school.',
                'You want to buy a train ticket. Ask about the time, the platform and the price.',
                'Describe your favourite place in your home for one minute.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-ecl-a2', exam: 'ECL', level: 'A2', minutes: 105,
    title: 'ECL A2 próbavizsga',
    intro: 'Az ECL négy készséget mér külön: olvasás, hallás, írás, beszéd. A2 szinten két-két feladat van, a szövegek rövidek és a mindennapi életről szólnak.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 15,
            title: 'Olvasás 1 – szövegrészek párosítása',
            instructions: 'Öt ember keres programot a hétvégére. Melyik program (A–F) a legjobb nekik? Egy program felesleges.',
            text: `1. Gábor loves animals and wants to spend the day outside with his two small children.
2. Nóra wants to learn something new and practical for her home.
3. Péter is a student with very little money. He wants to listen to live music.
4. Kati and her husband want a quiet, romantic evening with good food.
5. Zoli wants to do some sport, but he doesn't like running.`,
            bank: [
                ['A', 'Jazz in the Square – free concert every Saturday at 8 pm.'],
                ['B', 'Candlelight dinner at Riverside Restaurant – three courses, piano music.'],
                ['C', 'Happy Farm – feed the goats and ride a pony. Family tickets available.'],
                ['D', 'Saturday workshop: repair your own bike or fix a dripping tap!'],
                ['E', 'City Swimming Pool – new water polo club for adults. First lesson free.'],
                ['F', 'Shopping centre – 50% off all shoes this weekend.'],
            ],
            items: [{ q: '1 Gábor', a: 'C' }, { q: '2 Nóra', a: 'D' }, { q: '3 Péter', a: 'A' }, { q: '4 Kati', a: 'B' }, { q: '5 Zoli', a: 'E' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'choice', minutes: 15,
            title: 'Olvasás 2 – kérdések egy szövegről',
            instructions: 'Olvasd el a szöveget, és válaszd ki a helyes választ.',
            text: `A Café with a Difference

In a small street in Szeged there is a café where all the waiters are students with hearing problems. When you go in, you can see a big menu on the wall with pictures and simple signs. You point to what you want, or you write it on a small piece of paper.

The café opened two years ago. The idea came from Eszter, a young teacher. "Many deaf young people can't find a job," she says. "Here they work, earn money and meet a lot of people."

At first, some guests were nervous. Now the café is so popular that you often have to wait for a table. Many guests learn a few signs, like "thank you" and "delicious". Every Friday there is a free sign language lesson for anybody who is interested.`,
            items: [
                { q: 'Who are the waiters?', o: ['Teachers', 'Students with hearing problems', 'Eszter\'s family'], a: 1 },
                { q: 'How do guests order?', o: ['By phone', 'They point or write', 'They shout'], a: 1 },
                { q: 'Why did Eszter start the café?', o: ['To help young deaf people find work', 'To become rich', 'Because she loves coffee'], a: 0 },
                { q: 'What is true about the café now?', o: ['It is often full.', 'It is closed.', 'Guests are nervous.'], a: 0 },
                { q: 'What happens on Fridays?', o: ['Free coffee', 'A sign language lesson', 'A concert'], a: 1 },
            ],
        },
        {
            id: 'l1', skill: 'listening', kind: 'gap', minutes: 10,
            title: 'Hallás 1 – üzenet a rögzítőn',
            instructions: 'Hallgasd meg az üzenetet, és írj egy szót vagy számot a hiányokba.',
            script: [
                ['Message', 'Hello, this is Anna from Bright Smile Dental Clinic. I\'m calling about your appointment. Unfortunately, Doctor Fisher is ill on Tuesday.'],
                ['Message', 'We can offer you a new appointment on Thursday at a quarter past four. Please bring your health card with you.'],
                ['Message', 'If Thursday is not good for you, please call us on three two one, five eight nine. Thank you, goodbye!'],
            ],
            items: [
                { q: 'Name of the clinic: Bright ___ Dental Clinic', a: ['smile'] },
                { q: 'Doctor Fisher is ill on ___', a: ['tuesday'] },
                { q: 'New day: ___', a: ['thursday'] },
                { q: 'Time: a quarter past ___', a: ['four', '4'] },
                { q: 'Bring your health ___', a: ['card'] },
            ],
        },
        {
            id: 'l2', skill: 'listening', kind: 'choice', minutes: 10,
            title: 'Hallás 2 – beszélgetés',
            instructions: 'Két kolléga beszélget. Hallgasd meg, és válaszd ki a helyes választ.',
            script: [
                ['Mark', 'Hi Julia! You look tired. Are you OK?'],
                ['Julia', 'I\'m fine, but I didn\'t sleep well. We moved to a new flat last week, and the street is very noisy.'],
                ['Mark', 'Oh no. Is the flat nice?'],
                ['Julia', 'Yes, it\'s bigger than the old one, and it has a balcony. And it\'s only ten minutes from the office, so I can walk.'],
                ['Mark', 'That\'s great. Have you got all your furniture?'],
                ['Julia', 'Not yet. We need a new sofa. We\'re going to look for one at the weekend.'],
                ['Mark', 'You should try the second-hand shop near the station. I bought my table there.'],
            ],
            items: [
                { q: 'Why is Julia tired?', o: ['She worked late.', 'Her new street is noisy.', 'She was ill.'], a: 1 },
                { q: 'What is good about the new flat?', o: ['It is cheaper.', 'It is quieter.', 'It is bigger and has a balcony.'], a: 2 },
                { q: 'How does Julia get to work now?', o: ['She walks.', 'She drives.', 'She takes the bus.'], a: 0 },
                { q: 'What do they need?', o: ['A table', 'A sofa', 'A bed'], a: 1 },
                { q: 'Where did Mark buy his table?', o: ['Online', 'In a second-hand shop', 'In a big furniture store'], a: 1 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 20, min: 50, max: 70,
            title: 'Írás 1 – baráti e-mail',
            task: 'Your English friend, Chris, is coming to visit you next month. Write an email to him. Write about: where you will meet, what you will do together, what the weather is usually like, and what he should bring.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 20, min: 50, max: 70,
            title: 'Írás 2 – hivatalos e-mail',
            task: 'You saw an advertisement for a summer job at a hotel by Lake Balaton. Write an email to the hotel manager. Say: who you are, why you want the job, what languages you speak, and ask about the working hours.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 12,
            title: 'Beszéd – szóbeli gyakorlás',
            prompts: [
                'Please introduce yourself: your name, age, family and job or school.',
                'What do you usually do in your free time?',
                'Tell me about a nice day you had recently.',
                'Szituáció: You are at a hotel reception. Your room is too noisy. Ask for another room.',
                'Képleírás helyett: Describe your street or your neighbourhood. What can you see there?',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-key-a2', exam: 'Cambridge', level: 'A2', minutes: 110,
    title: 'Cambridge A2 Key próbavizsga',
    intro: 'A2 Key: olvasás és írás egy részben, hallás, és szóbeli gyakorlás. A Key-ben sok a rövid szöveg, üzenet és hirdetés.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 10,
            title: 'Reading – rövid üzenetek',
            instructions: 'Mit jelent az üzenet? Válaszd ki a helyes választ.',
            items: [
                { q: '"Tom – Football practice is at 5 tomorrow, not 4. Bring your boots! – Coach" What should Tom do?', o: ['Go to practice later than usual', 'Go to practice earlier than usual', 'Buy new boots'], a: 0 },
                { q: '"SALE – All books half price. Today only!" ', o: ['Books are free today.', 'Books are cheaper today.', 'The shop is closed tomorrow.'], a: 1 },
                { q: '"Lisa, I\'ve taken your blue jacket to the dry cleaner\'s. You can get it on Friday. – Mum" ', o: ['Lisa\'s jacket is lost.', 'Lisa can get her jacket on Friday.', 'Mum wants a new jacket.'], a: 1 },
                { q: '"Students must not use phones in the exam room." ', o: ['You can call during the exam.', 'Phones are not allowed in the exam room.', 'Bring your phone to the exam.'], a: 1 },
                { q: '"Hi Ben, the cinema was full, so I\'ve booked tickets for Saturday instead. Is that OK? – Sam" ', o: ['Sam wants to change the day.', 'Sam doesn\'t want to go.', 'The film is on Saturday only.'], a: 0 },
            ],
        },
        {
            id: 'u1', skill: 'use', kind: 'choice', minutes: 10,
            title: 'Reading – feleletválasztós szövegkiegészítés',
            instructions: 'Válaszd ki a hiányzó szót.',
            text: `Mountain Bike Holidays

Every summer, hundreds of young people (1) ___ to the Alps for a cycling holiday. They ride (2) ___ forests and up high mountains. It's hard work, (3) ___ the views are amazing. In the evening they stay in small hotels, (4) ___ they eat big dinners. Most people say it is the (5) ___ holiday of their life.`,
            items: [
                { q: '(1)', o: ['go', 'goes', 'going'], a: 0 },
                { q: '(2)', o: ['at', 'through', 'on'], a: 1 },
                { q: '(3)', o: ['so', 'because', 'but'], a: 2 },
                { q: '(4)', o: ['where', 'when', 'who'], a: 0 },
                { q: '(5)', o: ['good', 'better', 'best'], a: 2 },
            ],
        },
        {
            id: 'u2', skill: 'use', kind: 'gap', minutes: 10,
            title: 'Reading – nyitott szövegkiegészítés',
            instructions: 'Írj egy szót minden hiányba.',
            items: [
                { q: 'Hi Jo! I\'m writing ___ tell you about my new job.', a: ['to'] },
                { q: 'I work ___ a big hotel in the city centre.', a: ['in', 'at'] },
                { q: 'I started ___ Monday.', a: ['on', 'last'] },
                { q: 'My boss is very nice and ___ colleagues are friendly too.', a: ['my', 'the'] },
                { q: 'Would you like ___ meet for coffee next week?', a: ['to'] },
                { q: 'Let me know ___ you are free!', a: ['if', 'when'] },
            ],
        },
        {
            id: 'l1', skill: 'listening', kind: 'gap', minutes: 10,
            title: 'Listening – jegyzet kiegészítése',
            instructions: 'Hallgasd meg a tájékoztatót egy iskolai kirándulásról, és írj egy szót vagy számot a hiányokba.',
            script: [
                ['Teacher', 'OK everyone, listen please. Our trip to the science museum is next Wednesday. We are going by coach, and it leaves from the school car park at half past eight.'],
                ['Teacher', 'The ticket costs fourteen pounds, and please give the money to Mr Davies by Friday.'],
                ['Teacher', 'Bring a packed lunch and a notebook, because you have to answer some questions in the museum. We will be back at school at about four o\'clock.'],
            ],
            items: [
                { q: 'Place: the ___ museum', a: ['science'] },
                { q: 'Day: next ___', a: ['wednesday'] },
                { q: 'The coach leaves at ___ past eight', a: ['half'] },
                { q: 'Ticket price: £___', a: ['14', 'fourteen'] },
                { q: 'Give money to Mr ___', a: ['davies'] },
                { q: 'Bring a packed lunch and a ___', a: ['notebook'] },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 15, min: 25, max: 40,
            title: 'Writing 1 – rövid e-mail',
            task: 'You want to go to the cinema with your English friend Alex this weekend. Write an email to Alex. Say: which film you want to see, when you can go, and where you can meet.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 20, min: 35, max: 50,
            title: 'Writing 2 – történet képek helyett',
            task: 'Write a short story (35 words or more) that begins: "Yesterday Anna found a small dog in the park." Write what happened next.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 10,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'What\'s your name? How do you spell it? Where do you live?',
                'Tell me about your best friend.',
                'What do you like doing at the weekend? Why?',
                'Do you prefer holidays by the sea or in the mountains? Why?',
                'Talk about a present you got that you really liked.',
            ],
        },
    ],
},
];
