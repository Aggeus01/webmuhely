// A2 – Alapfok. Mult ido, going to, osszehasonlitas, can/must/should, nehol present perfect.
export const A2 = [
{
    id: 'lib-a2-lost-phone', level: 'A2', kind: 'Történet', icon: 'fa-mobile-screen',
    title: 'The Phone in the Taxi',
    text: `Last Friday Kristóf went to a concert in the city centre with his friends. It was a great evening, and they didn't leave until midnight. Because the last tram had already gone, Kristóf took a taxi home.

The next morning he looked for his phone. It wasn't in his jacket. It wasn't in his bag. He looked everywhere, but he couldn't find it.

"It must be in the taxi," he thought. But he didn't know the name of the taxi company, and he didn't remember the driver's face.

He borrowed his sister's phone and called his own number. Nobody answered. He called again an hour later. This time a man answered.

"Hello? Is this your phone? I found it on the back seat of my taxi."

"Yes! Thank you so much!" said Kristóf.

The driver's name was Laci. He lived on the other side of the city, but he said, "No problem. I start work at four. I'll bring it to you."

At half past four Laci arrived with the phone. Kristóf wanted to give him some money, but Laci said no.

"Just give me five stars on the app," he laughed.

Kristóf gave him five stars – and he wrote a very long, very happy review.`,
    questions: [
        { q: 'Why did Kristóf take a taxi?', options: ['It was raining.', 'The last tram had gone.', 'His friends had a car.'], a: 'The last tram had gone.' },
        { q: 'How did he contact the driver?', options: ['He called the taxi company.', 'He called his own number from his sister\'s phone.', 'He went to the police.'], a: 'He called his own number from his sister\'s phone.' },
        { q: 'Where did the driver find the phone?', options: ['On the back seat', 'Under the front seat', 'In the street'], a: 'On the back seat' },
        { q: 'What did Laci want?', options: ['Some money', 'A concert ticket', 'Five stars on the app'], a: 'Five stars on the app' },
    ],
    vocab: `concert|koncert|KONSZERT
borrow|kölcsönkér|BOROU
answer|felvesz (telefont); válaszol|ÁNSZER
back seat|hátsó ülés|BEK SZÍT
review|értékelés, vélemény|RIVJÚ
look for|keres|LUK FÓR`,
},
{
    id: 'lib-a2-first-job', level: 'A2', kind: 'Történet', icon: 'fa-ice-cream',
    title: 'My First Summer Job',
    text: `When I was sixteen, I got my first summer job. I worked in an ice cream shop at Lake Balaton. I was very excited, because I wanted to earn some money for a new laptop.

The first day was terrible. There were thirty different flavours, and I didn't know their names. People wanted "two scoops of the green one and one scoop of the pink one", and I always took the wrong one. The ice cream was very hard, and after two hours my arm hurt.

My boss, Mrs Kardos, was strict but kind. "Don't worry," she said. "Everybody is slow on the first day."

After a week I was much faster. I knew all the flavours, and I learned some useful words in German and English, because a lot of tourists came to the shop. My favourite customers were the children. They always took a long time to choose, and they were so happy with their ice cream!

The worst thing was the heat. Some days it was thirty-five degrees, and there was no air conditioning in the shop.

At the end of the summer I had enough money for my laptop. But I also learned something more important: work is hard, but it can be fun if you like the people around you.`,
    questions: [
        { q: 'Why did the writer want a summer job?', options: ['To buy a laptop', 'To learn German', 'To meet tourists'], a: 'To buy a laptop' },
        { q: 'What was difficult on the first day?', options: ['The customers were rude.', 'There were too many flavours.', 'The shop was closed.'], a: 'There were too many flavours.' },
        { q: 'What was Mrs Kardos like?', options: ['Strict but kind', 'Lazy', 'Angry and unfriendly'], a: 'Strict but kind' },
        { q: 'What was the worst thing about the job?', options: ['The children', 'The heat', 'The money'], a: 'The heat' },
    ],
    vocab: `earn|keres (pénzt)|ÖRN
flavour|íz|FLÉJVÖR
scoop|gombóc|SZKÚP
strict|szigorú|SZTRIKT
customer|vásárló, ügyfél|KASZTOMER
air conditioning|légkondi|ER KONDISÖNING`,
},
{
    id: 'lib-a2-better-city-village', level: 'A2', kind: 'Cikk', icon: 'fa-tree-city',
    title: 'City or Village?',
    text: `Is it better to live in a city or in a village? We asked two people.

Szilvia, 34, lives in Budapest.
"I was born in a small village, but I moved to Budapest when I went to university. I love the city because there is always something to do. There are cinemas, theatres, concerts and hundreds of restaurants. Public transport is good, so I don't need a car. The bad things? Flats are expensive, the air is not very clean, and it's often noisy. But for me, the city is more exciting than the countryside."

Józsi, 52, lives in a village near Pécs.
"I lived in Budapest for ten years, but I wasn't happy there. Everything was too fast and too crowded. Five years ago we bought an old house with a big garden in a village. Now I grow vegetables and we have chickens. Life is quieter and slower, and people know each other. Of course, there are some problems. The nearest supermarket is fifteen kilometres away, and there is only one bus a day. But I sleep much better here than in the city."

So, what do you think? Where would you like to live?`,
    questions: [
        { q: 'Why did Szilvia move to Budapest?', options: ['For work', 'To go to university', 'To be near her family'], a: 'To go to university' },
        { q: 'Why doesn\'t Szilvia need a car?', options: ['Public transport is good.', 'She hasn\'t got a licence.', 'Cars are expensive.'], a: 'Public transport is good.' },
        { q: 'What did Józsi think about Budapest?', options: ['It was too quiet.', 'It was too fast and crowded.', 'It was cheap.'], a: 'It was too fast and crowded.' },
        { q: 'What is a problem in Józsi\'s village?', options: ['It is noisy.', 'There is only one bus a day.', 'The neighbours are unfriendly.'], a: 'There is only one bus a day.' },
    ],
    vocab: `countryside|vidék|KANTRISZÁJD
public transport|tömegközlekedés|PABLIK TRENSZPÓRT
noisy|zajos|NOJZI
crowded|zsúfolt|KRÁUDID
grow|termeszt; nő|GRÓU
chicken|csirke, tyúk|CSIKIN`,
},
{
    id: 'lib-a2-cooking-disaster', level: 'A2', kind: 'Történet', icon: 'fa-fire-burner',
    title: 'The Dinner Party',
    text: `Gábor wanted to impress his girlfriend's parents. They were coming to dinner on Saturday for the first time, and he decided to cook a special meal: chicken with mushrooms, rice and a chocolate cake.

On Saturday morning he went shopping and bought everything he needed. In the afternoon he started cooking. First he made the cake. He put it in the oven and set the timer for forty minutes. Then he started on the chicken.

While he was cutting the mushrooms, his phone rang. It was his brother, who wanted to talk about football. They talked for a long time. Suddenly Gábor smelled something. Smoke was coming out of the oven!

He ran to the kitchen. The cake was black. And the timer? He had forgotten to switch it on.

There was no time to make another cake. Gábor was very worried. Then he had an idea. He ran to the small shop on the corner and bought some ice cream, fresh strawberries and cream.

At seven o'clock his girlfriend, Dóra, arrived with her parents. The chicken was delicious, and everybody loved the strawberries with ice cream.

"This is my favourite dessert," said Dóra's father. "Much better than a heavy chocolate cake!"

Gábor smiled and didn't say anything.`,
    questions: [
        { q: 'Why did Gábor want to cook something special?', options: ['It was his birthday.', 'His girlfriend\'s parents were coming.', 'He wanted to practise.'], a: 'His girlfriend\'s parents were coming.' },
        { q: 'Why did the cake burn?', options: ['The oven was too hot.', 'He forgot to switch on the timer.', 'His brother turned up the oven.'], a: 'He forgot to switch on the timer.' },
        { q: 'What did he serve for dessert?', options: ['Chocolate cake', 'Strawberries with ice cream and cream', 'Fruit salad'], a: 'Strawberries with ice cream and cream' },
        { q: 'What did Dóra\'s father think of the dessert?', options: ['He didn\'t like it.', 'It was his favourite.', 'It was too sweet.'], a: 'It was his favourite.' },
    ],
    vocab: `impress|lenyűgöz, jó benyomást tesz|IMPRESZ
mushroom|gomba|MASRUM
oven|sütő|AVN
timer|időzítő|TÁJMER
smoke|füst|SZMÓUK
switch on|bekapcsol|SZVICS ON`,
},
{
    id: 'lib-a2-healthy-habits', level: 'A2', kind: 'Cikk', icon: 'fa-heart-pulse',
    title: 'Five Small Changes for a Healthier Life',
    text: `You don't need to change your whole life to be healthier. Small changes can make a big difference. Here are five ideas.

1. Take the stairs. If you work on the third or fourth floor, don't take the lift. Walking up the stairs every day is free exercise.

2. Drink more water. Many people don't drink enough. Try to drink six to eight glasses a day. Keep a bottle of water on your desk, and you will drink more without thinking about it.

3. Eat more slowly. When we eat fast, we often eat too much. Put your fork down between bites and enjoy your food. Don't eat in front of the TV or your phone.

4. Go to bed earlier. Most adults need seven to nine hours of sleep. If you go to bed thirty minutes earlier, you will feel better the next day. Switch off your phone an hour before you sleep.

5. Spend time outside. Even a short walk in the park can make you feel happier and less stressed. Try to go outside every day, even when the weather is bad.

Choose one change this week and try it. Next week, add another one. Good luck!`,
    questions: [
        { q: 'Why should you take the stairs?', options: ['It is faster.', 'It is free exercise.', 'The lift is dangerous.'], a: 'It is free exercise.' },
        { q: 'How can you drink more water?', options: ['Keep a bottle on your desk.', 'Drink only at lunch.', 'Drink coffee instead.'], a: 'Keep a bottle on your desk.' },
        { q: 'What happens when we eat fast?', options: ['We eat too much.', 'We feel hungry.', 'We sleep badly.'], a: 'We eat too much.' },
        { q: 'When should you switch off your phone?', options: ['At dinner', 'An hour before you sleep', 'In the morning'], a: 'An hour before you sleep' },
    ],
    vocab: `healthy|egészséges|HELSZI
difference|különbség|DIFRENSZ
bite|falat; harap|BÁJT
adult|felnőtt|EDALT
stressed|stresszes|SZTRESZT
add|hozzáad|ED`,
},
{
    id: 'lib-a2-grandmas-letters', level: 'A2', kind: 'Történet', icon: 'fa-box-open',
    title: 'The Box in the Attic',
    text: `Last summer Hanna helped her parents clean the attic of her grandmother's old house. It was hot and dusty up there, and there were boxes everywhere.

In a corner, under an old blanket, Hanna found a small wooden box. Inside there were about fifty letters, tied with a blue ribbon. They were all in English.

"Mum, look at this!" she called. "Who wrote these?"

Her mother looked at the letters. "I don't know. Grandma never talked about letters from England."

That evening Hanna started reading them. They were from a young man called Peter. He lived in Manchester, and he wrote to her grandmother, Ilona, from 1962 to 1965. They met when Ilona visited England with a student group. In his letters Peter talked about his job, his family and the weather – and how much he missed Ilona.

In the last letter Peter wrote: "I am coming to Budapest in June. I have a question for you."

Hanna was very curious. What happened? Did he come?

The next day she asked her grandmother. The old lady smiled.

"Yes, he came," she said. "He asked me to marry him and move to England. But I didn't want to leave my family. A year later I met your grandfather."

"Are you sorry?" asked Hanna.

"No," said her grandmother. "But I kept the letters. Some memories are too beautiful to throw away."`,
    questions: [
        { q: 'Where did Hanna find the letters?', options: ['In the garden', 'In the attic', 'In her grandmother\'s bedroom'], a: 'In the attic' },
        { q: 'Who wrote the letters?', options: ['Hanna\'s grandfather', 'A young man from Manchester', 'Hanna\'s mother'], a: 'A young man from Manchester' },
        { q: 'How did Ilona and Peter meet?', options: ['At work', 'On a student trip to England', 'At a wedding'], a: 'On a student trip to England' },
        { q: 'Why didn\'t Ilona go to England?', options: ['She didn\'t love Peter.', 'She didn\'t want to leave her family.', 'Peter didn\'t ask her.'], a: 'She didn\'t want to leave her family.' },
    ],
    vocab: `attic|padlás|ETIK
dusty|poros|DASZTI
blanket|takaró|BLENKIT
ribbon|szalag|RIBON
marry|feleségül vesz, férjhez megy|MERI
memory|emlék|MEMORI`,
},
{
    id: 'lib-a2-festival', level: 'A2', kind: 'Cikk', icon: 'fa-music',
    title: 'Summer Festivals in Hungary',
    text: `Every summer, thousands of people from all over Europe come to Hungary for its music festivals. Here are three very different ones.

Sziget Festival takes place on an island in the middle of the Danube in Budapest. It is one of the biggest music festivals in Europe. It lasts a week, and there are concerts on more than fifty stages. Many visitors sleep in tents on the island. It is loud, crowded and exciting – perfect for young people who love pop and rock music.

The Valley of Arts (Művészetek Völgye) is completely different. It takes place in small villages near Lake Balaton. There are concerts, but also theatre, art exhibitions and workshops for children. It is quieter and more relaxing than Sziget, and many families go there.

In Szeged, the open-air theatre festival happens in front of the beautiful cathedral. People watch operas, musicals and dance shows under the stars. Tickets can be expensive, but the atmosphere is magical.

Which festival is the best for you? If you want to dance all night, choose Sziget. If you prefer a quiet holiday with culture, go to the Valley of Arts. And if you love the theatre, Szeged is the place for you.`,
    questions: [
        { q: 'Where does Sziget Festival take place?', options: ['On an island in Budapest', 'Near Lake Balaton', 'In Szeged'], a: 'On an island in Budapest' },
        { q: 'Where do many Sziget visitors sleep?', options: ['In hotels', 'In tents', 'At home'], a: 'In tents' },
        { q: 'Who often goes to the Valley of Arts?', options: ['Only young people', 'Families', 'Opera singers'], a: 'Families' },
        { q: 'What can you see at the Szeged festival?', options: ['Football matches', 'Operas, musicals and dance shows', 'Car races'], a: 'Operas, musicals and dance shows' },
    ],
    vocab: `take place|zajlik, megrendezik|TÉJK PLÉJSZ
island|sziget|ÁJLEND
stage|színpad|SZTÉJDZS
tent|sátor|TENT
exhibition|kiállítás|EKSZIBISÖN
atmosphere|hangulat, légkör|ETMOSZFÍR`,
},
{
    id: 'lib-a2-wrong-address', level: 'A2', kind: 'Történet', icon: 'fa-envelope-open-text',
    title: 'The Wrong Address',
    text: `Every week, Mrs Szabó got letters for a man called Mr Victor Lane. She didn't know him. She lived alone at 14 Rose Street, and nobody called Victor Lane had ever lived there.

At first she wrote "Wrong address" on the envelopes and gave them back to the postman. But the letters kept coming. Then one day a big parcel arrived for Mr Lane.

Mrs Szabó was curious. The parcel came from Canada. She decided to find out who Victor Lane was.

She went to the post office. The woman there checked the computer. "There is a Victor Lane at 41 Rose Street," she said. "Someone is writing the numbers the wrong way round!"

Mrs Szabó took the parcel and walked to number 41. An old man opened the door. He used a walking stick.

"Mr Lane? I think this is for you. And I have some letters too."

The old man looked at the parcel and his eyes filled with tears. "It's from my daughter in Toronto. I haven't heard from her for months. I thought she had forgotten me."

Mrs Szabó stayed for a cup of tea. Mr Lane told her about his daughter and his life in England before he moved to Hungary. Since that day, they have met every Sunday for tea – and now all the letters go to the right address.`,
    questions: [
        { q: 'What did Mrs Szabó do at first with the letters?', options: ['She threw them away.', 'She gave them back to the postman.', 'She opened them.'], a: 'She gave them back to the postman.' },
        { q: 'What was the problem?', options: ['The numbers were the wrong way round.', 'Mr Lane had moved.', 'The street name was wrong.'], a: 'The numbers were the wrong way round.' },
        { q: 'Who sent the parcel?', options: ['Mr Lane\'s son', 'Mr Lane\'s daughter', 'A company in Canada'], a: 'Mr Lane\'s daughter' },
        { q: 'What do Mrs Szabó and Mr Lane do now?', options: ['They write letters.', 'They meet for tea every Sunday.', 'They work at the post office.'], a: 'They meet for tea every Sunday.' },
    ],
    vocab: `envelope|boríték|ENVELÓUP
keep coming|továbbra is jön|KÍP KAMING
find out|kiderít|FÁJND ÁUT
check|ellenőriz|CSEK
walking stick|sétabot|VÓKING SZTIK
tears|könnyek|TÍRZ`,
},
{
    id: 'lib-a2-online-shopping', level: 'A2', kind: 'Párbeszéd', icon: 'fa-box',
    title: 'The Wrong Size',
    text: `Nikolett ordered a pair of trainers online, but when the parcel arrived, they were too small. She called the shop's customer service.

Assistant: Good morning, ShoeStar customer service. How can I help you?
Nikolett: Hello. I ordered some trainers last week, but they're the wrong size.
Assistant: I'm sorry to hear that. Can I have your order number, please?
Nikolett: Yes, it's 4-5-8-2-1-7.
Assistant: Thank you. So, you ordered the white running shoes in size 38.
Nikolett: That's right. But I usually wear 39. I think I clicked the wrong button.
Assistant: No problem. Would you like to exchange them for size 39, or would you like your money back?
Nikolett: I'd like to exchange them, please.
Assistant: OK. Unfortunately, the white ones are sold out in size 39 at the moment. We have them in grey or black.
Nikolett: Hmm. The grey ones, please.
Assistant: Fine. Please put the shoes back in the box and take them to any post office. Returns are free. When we receive them, we'll send you the new pair.
Nikolett: How long will it take?
Assistant: About five working days.
Nikolett: Great. Thank you for your help!
Assistant: You're welcome. Have a nice day!`,
    questions: [
        { q: 'What was the problem with the trainers?', options: ['They were damaged.', 'They were too small.', 'They were the wrong colour.'], a: 'They were too small.' },
        { q: 'Why did she get the wrong size?', options: ['The shop made a mistake.', 'She clicked the wrong button.', 'Her friend ordered them.'], a: 'She clicked the wrong button.' },
        { q: 'What colour will her new trainers be?', options: ['White', 'Grey', 'Black'], a: 'Grey' },
        { q: 'How much does it cost to send the shoes back?', options: ['Nothing', '500 forints', 'The price of the shoes'], a: 'Nothing' },
    ],
    vocab: `trainers|sportcipő|TRÉJNERZ
order number|rendelésszám|ÓRDER NAMBER
exchange|kicserél|IKSZCSÉJNDZS
money back|pénz vissza|MANI BEK
receive|megkap|RISZÍV
working day|munkanap|VÖRKING DÉJ`,
},
{
    id: 'lib-a2-volunteer', level: 'A2', kind: 'Bemutatkozás', icon: 'fa-hand-holding-heart',
    title: 'Saturdays at the Animal Shelter',
    text: `My name is Luca and I'm a university student in Debrecen. Every Saturday morning I work as a volunteer at an animal shelter outside the city. I don't get any money, but I love it.

I started going there two years ago. I wanted a dog, but I live in a small student flat, and pets aren't allowed. A friend told me about the shelter, and I decided to help there.

The shelter has about eighty dogs and forty cats. Most of them were found on the streets, and some were left there by their owners. We clean the cages, give the animals food and water, and take the dogs for walks. The dogs love the walks – it's the best part of their week!

Some animals are scared of people at first, because they had a hard life. It takes a lot of patience. There was one black dog, Bogár, who didn't let anybody touch him for three months. Then one day he came to me and put his head on my knee. I almost cried.

The best moment is when a family adopts one of our animals. Last month an old couple took Bogár home. They send me photos of him every week.

If you love animals and have a free morning, why not become a volunteer?`,
    questions: [
        { q: 'Why hasn\'t Luca got a dog?', options: ['She doesn\'t like dogs.', 'Pets aren\'t allowed in her flat.', 'Dogs are too expensive.'], a: 'Pets aren\'t allowed in her flat.' },
        { q: 'What is the dogs\' favourite thing?', options: ['Food', 'Walks', 'Baths'], a: 'Walks' },
        { q: 'What was Bogár like at first?', options: ['Very friendly', 'He didn\'t let anybody touch him.', 'He was ill.'], a: 'He didn\'t let anybody touch him.' },
        { q: 'What happened to Bogár last month?', options: ['An old couple adopted him.', 'Luca took him home.', 'He ran away.'], a: 'An old couple adopted him.' },
    ],
    vocab: `volunteer|önkéntes|VOLONTÍR
animal shelter|állatmenhely|ENIMÖL SELTER
owner|gazdi, tulajdonos|ÓUNER
cage|ketrec|KÉJDZS
patience|türelem|PÉJSENSZ
adopt|örökbe fogad|ADOPT`,
},
{
    id: 'lib-a2-weather-trip', level: 'A2', kind: 'Történet', icon: 'fa-cloud-showers-heavy',
    title: 'A Walk in the Mountains',
    text: `On Sunday morning the sky was blue, so Márk and his friend Edit decided to walk up to a viewpoint in the Bükk Mountains. The weather forecast said there might be storms in the afternoon, but they didn't worry. "We'll be back by lunchtime," said Márk.

They started walking at nine. The path went through a beautiful forest, and they saw two deer. At eleven they reached the viewpoint. They could see villages and hills for many kilometres. They sat down, ate their sandwiches and took lots of photos.

Suddenly Edit pointed to the west. "Look at those clouds!" Big black clouds were coming towards them very fast. Then they heard thunder.

They started walking down quickly, but after ten minutes it began to rain very hard. The path became wet and slippery. Edit fell and hurt her ankle.

Márk helped her to a small wooden hut near the path. They waited there for an hour while the storm passed. Márk shared his chocolate, and Edit laughed. "This is the most exciting walk of my life!"

When the rain stopped, they walked slowly back to the car. Edit's ankle was OK. That evening Márk said, "Next time, I'll read the weather forecast more carefully."`,
    questions: [
        { q: 'What did the weather forecast say?', options: ['It would be sunny all day.', 'There might be storms in the afternoon.', 'It would snow.'], a: 'There might be storms in the afternoon.' },
        { q: 'What animals did they see?', options: ['Two deer', 'A bear', 'Some horses'], a: 'Two deer' },
        { q: 'What happened to Edit?', options: ['She got lost.', 'She hurt her ankle.', 'She lost her phone.'], a: 'She hurt her ankle.' },
        { q: 'Where did they wait for the storm to pass?', options: ['In the car', 'In a small wooden hut', 'Under a tree'], a: 'In a small wooden hut' },
    ],
    vocab: `viewpoint|kilátó|VJÚPOJNT
weather forecast|időjárás-jelentés|VEDZSER FÓRKÁSZT
deer|szarvas, őz|DÍR
thunder|mennydörgés|SZANDER
slippery|csúszós|SZLIPERI
ankle|boka|ENKL`,
},
{
    id: 'lib-a2-language-app', level: 'A2', kind: 'Vélemények', icon: 'fa-language',
    title: 'How Do You Learn English?',
    text: `We asked four learners how they practise English.

Dénes, 45, engineer:
"I haven't got much time, so I use an app on my phone. I do ten minutes every morning on the bus. It's like a game, and I've learned a lot of new words. But I can't really speak yet – I need to talk to real people."

Kinga, 19, student:
"I watch series in English with English subtitles. At first I understood only a few words, but now I understand most of it. I've also learned a lot of informal expressions that aren't in my textbook!"

Ferenc, 63, retired teacher:
"I joined a conversation club at the library. We meet every Thursday and talk about different topics. I was very shy at first, but the people are friendly and nobody laughs at your mistakes."

Rita, 28, nurse:
"I listen to podcasts when I go running. I chose podcasts for learners, because they speak slowly and clearly. I also write a short diary in English every evening – just three or four sentences about my day."

Which method do you think is the best? Maybe the answer is: use more than one!`,
    questions: [
        { q: 'What is Dénes\'s problem?', options: ['He can\'t read.', 'He can\'t really speak yet.', 'The app is expensive.'], a: 'He can\'t really speak yet.' },
        { q: 'How does Kinga practise?', options: ['She watches series with English subtitles.', 'She goes to a club.', 'She writes a diary.'], a: 'She watches series with English subtitles.' },
        { q: 'What does Ferenc like about the club?', options: ['It is free.', 'Nobody laughs at mistakes.', 'It is every day.'], a: 'Nobody laughs at mistakes.' },
        { q: 'When does Rita listen to podcasts?', options: ['At work', 'When she goes running', 'Before she sleeps'], a: 'When she goes running' },
    ],
    vocab: `subtitles|felirat (filmen)|SZABTÁJTLZ
series|sorozat|SZÍRIZ
expression|kifejezés|IKSZPRESÖN
shy|félénk|SÁJ
mistake|hiba|MISZTÉJK
diary|napló|DÁJERI`,
},
{
    id: 'lib-a2-moving-abroad', level: 'A2', kind: 'E-mail', icon: 'fa-earth-europe',
    title: 'An Email from Ireland',
    text: `Hi Zsófi,

Sorry I haven't written for so long! I've been really busy since I moved to Dublin, but I'm finally settled now.

My new job at the hotel is good. I work at the reception, so I speak English all day. In the first week I was really nervous on the phone, because Irish people speak so fast! But now I understand much more. My colleagues are very friendly, and they've taught me some funny Irish words.

I share a flat with two girls, one from Spain and one from Poland. It's quite small and expensive, but it's near the city centre, so I can walk to work. In the evenings we sometimes cook together. Last week I made goulash for them, and they loved it!

The weather is the worst thing. It rains almost every day, and it's never really hot. I miss the Hungarian summer! But when the sun comes out, Dublin is really beautiful, and the sea is only twenty minutes away by train.

Are you still coming to visit me in May? I'd love to show you around. We could go to the coast and visit a castle.

Write soon and tell me your news!

Love,
Eszter`,
    questions: [
        { q: 'Where does Eszter work?', options: ['In a restaurant', 'At a hotel reception', 'In a shop'], a: 'At a hotel reception' },
        { q: 'What was difficult in the first week?', options: ['Irish people speak fast.', 'The work was boring.', 'She got lost.'], a: 'Irish people speak fast.' },
        { q: 'What does Eszter say about her flat?', options: ['It\'s big and cheap.', 'It\'s small, expensive and central.', 'It\'s far from work.'], a: 'It\'s small, expensive and central.' },
        { q: 'What does she miss?', options: ['Hungarian food', 'Hungarian summer', 'Her job in Hungary'], a: 'Hungarian summer' },
    ],
    vocab: `settled|berendezkedett|SZETLD
reception|recepció|RISZEPSÖN
colleague|kolléga|KOLÍG
share|megoszt, közösen használ|SER
coast|tengerpart|KÓUSZT
show around|körbevezet|SÓU ERÁUND`,
},
{
    id: 'lib-a2-quiz-night', level: 'A2', kind: 'Történet', icon: 'fa-circle-question',
    title: 'Quiz Night',
    text: `Every Wednesday there is a quiz night at the Red Lion, a small pub near Bálint's office. Teams of four people answer questions about history, music, sport and many other things. The winners get a big box of chocolates and free drinks.

For months Bálint's team was always last. His colleagues, Kati, Robi and Anna, knew a lot about films and music, but nobody knew anything about sport or geography.

"We need a new player," said Kati one evening.

The next Wednesday Bálint brought his grandfather, Feri bácsi. He was eighty-one years old and he didn't speak English very well, but he read a lot of books and he watched every football match on TV.

The others weren't sure. "Can he answer the questions?" whispered Robi.

The first question was about the capital of Australia. Everybody said "Sydney" – but Feri bácsi shook his head and wrote "Canberra". He was right. Then there was a question about the 1954 World Cup. Feri bácsi knew all the answers. In the history round, he got every question right.

At the end of the evening the quiz master read the results. "And the winners are… the team from table six!"

Everybody cheered. Feri bácsi gave the chocolates to the other teams and said, "Next week, the same time?"`,
    questions: [
        { q: 'What do the winners get?', options: ['Money', 'Chocolates and free drinks', 'A holiday'], a: 'Chocolates and free drinks' },
        { q: 'What did Bálint\'s team not know about?', options: ['Films and music', 'Sport and geography', 'Food'], a: 'Sport and geography' },
        { q: 'What is the capital of Australia, according to the story?', options: ['Sydney', 'Melbourne', 'Canberra'], a: 'Canberra' },
        { q: 'What did Feri bácsi do with the chocolates?', options: ['He ate them.', 'He gave them to the other teams.', 'He took them home.'], a: 'He gave them to the other teams.' },
    ],
    vocab: `quiz|kvíz, vetélkedő|KVIZ
team|csapat|TÍM
whisper|suttog|VISZPER
capital|főváros|KEPITÖL
round|forduló|RÁUND
cheer|éljenez|CSÍR`,
},
{
    id: 'lib-a2-second-hand', level: 'A2', kind: 'Cikk', icon: 'fa-recycle',
    title: 'Why I Buy Second-Hand',
    text: `Two years ago I made a decision: I stopped buying new clothes. Now almost everything I wear is second-hand. Here's why.

First, it's much cheaper. Last month I bought a wool coat for four thousand forints. A new one in a shop costs about forty thousand! I also found a pair of leather boots that looked almost new.

Second, it's better for the planet. Making new clothes uses a lot of water and energy, and millions of clothes end up in rubbish bins every year. When I buy second-hand, I give old clothes a second life.

Third, it's fun! Shopping in a second-hand shop is like looking for treasure. You never know what you're going to find. My friends always ask me, "Where did you get that jacket?" because my clothes are different from everybody else's.

Of course, there are some disadvantages. It takes time, because you often have to look through a lot of things before you find something good. And sometimes you can't find your size.

My tips: go on weekdays, when the shops are quieter, and always check the clothes carefully for holes or stains. And remember – you can also sell or give away the clothes you don't wear any more!`,
    questions: [
        { q: 'How much did the writer pay for the wool coat?', options: ['4,000 forints', '14,000 forints', '40,000 forints'], a: '4,000 forints' },
        { q: 'Why is second-hand shopping better for the planet?', options: ['It uses less water and energy.', 'Shops are closer.', 'Clothes are made of wool.'], a: 'It uses less water and energy.' },
        { q: 'What is a disadvantage?', options: ['It is expensive.', 'It takes time.', 'The clothes are boring.'], a: 'It takes time.' },
        { q: 'When is it best to go to second-hand shops?', options: ['At weekends', 'On weekdays', 'In the evening'], a: 'On weekdays' },
    ],
    vocab: `second-hand|használt|SZEKOND HEND
wool|gyapjú|VUL
leather|bőr (anyag)|LEDZSER
treasure|kincs|TREZSER
disadvantage|hátrány|DISZEDVÁNTIDZS
stain|folt|SZTÉJN`,
},
{
    id: 'lib-a2-surprise-trip', level: 'A2', kind: 'Történet', icon: 'fa-suitcase',
    title: 'The Mystery Trip',
    text: `For their tenth wedding anniversary, Tamás wanted to surprise his wife, Judit. He booked a weekend trip, but he didn't tell her where they were going.

"Pack clothes for warm weather," he said. "And bring your swimsuit."

On Friday morning they drove to the airport. Judit tried to read the screens. "Rome? Barcelona? Athens?" she asked. Tamás only smiled.

At the gate she finally saw the name of the city: Valletta, Malta. "Malta! I've always wanted to go there!" she said.

They stayed in a small hotel in the old town. From the window they could see the harbour and colourful boats. On Saturday they took a boat to a beautiful blue lagoon and swam in the clear water. In the evening they ate fresh fish in a restaurant by the sea.

On Sunday it was Judit's turn to surprise Tamás. After breakfast she gave him a small box. Inside there was a key ring with a picture of a little house.

"What is this?" asked Tamás.

"I've been saving money for two years," said Judit. "I've found a small cottage near Lake Velence. We can buy it in the spring!"

Tamás was speechless. It was the best anniversary they had ever had.`,
    questions: [
        { q: 'Why did Tamás book the trip?', options: ['For Judit\'s birthday', 'For their wedding anniversary', 'For Christmas'], a: 'For their wedding anniversary' },
        { q: 'When did Judit find out where they were going?', options: ['At home', 'At the gate', 'On the plane'], a: 'At the gate' },
        { q: 'What did they do on Saturday?', options: ['They visited museums.', 'They took a boat and swam in a lagoon.', 'They went shopping.'], a: 'They took a boat and swam in a lagoon.' },
        { q: 'What was Judit\'s surprise?', options: ['A new car', 'A cottage near Lake Velence', 'A trip to Rome'], a: 'A cottage near Lake Velence' },
    ],
    vocab: `anniversary|évforduló|ENIVÖRSZERI
pack|bepakol|PEK
swimsuit|fürdőruha|SZVIMSZÚT
harbour|kikötő|HÁRBÖR
save|spórol; megment|SZÉJV
speechless|szóhoz sem jut|SZPÍCSLESZ`,
},
{
    id: 'lib-a2-smartphones-kids', level: 'A2', kind: 'Cikk', icon: 'fa-child',
    title: 'Should Children Have Smartphones?',
    text: `More and more children get their first smartphone before the age of ten. Is this a good idea? Parents have different opinions.

Some parents say a phone makes children safer. "My son walks to school alone," says Melinda, mother of a nine-year-old. "With a phone, he can call me if there is a problem, and I can see where he is." Others say that phones help children learn. There are lots of good apps for maths, languages and reading.

But many experts are worried. Children who spend a lot of time on screens often sleep less and move less. Some of them find it difficult to concentrate at school. There is also the danger of social media, where children can see things that are not for their age, or meet strangers online.

So what can parents do? Many families make simple rules. For example: no phones at the dinner table, no phones in the bedroom at night, and only one or two hours of screen time a day. Some parents give their children a simple phone that can only make calls and send messages.

"The important thing is to talk to your children," says Dr Péter Tóth, a child psychologist. "Explain the rules, and be a good example. If you're always on your phone, your children will be too!"`,
    questions: [
        { q: 'Why does Melinda\'s son have a phone?', options: ['To play games', 'To call her if there is a problem', 'To watch videos'], a: 'To call her if there is a problem' },
        { q: 'What problem do experts mention?', options: ['Children sleep less.', 'Phones are expensive.', 'Phones break easily.'], a: 'Children sleep less.' },
        { q: 'What is one family rule in the text?', options: ['No phones at the dinner table', 'No phones at weekends', 'No phones before age 15'], a: 'No phones at the dinner table' },
        { q: 'What does Dr Tóth say parents should do?', options: ['Buy expensive phones', 'Talk to their children and be a good example', 'Never use phones'], a: 'Talk to their children and be a good example' },
    ],
    vocab: `opinion|vélemény|OPINJON
expert|szakértő|EKSZPÖRT
concentrate|koncentrál, figyel|KONSZENTRÉJT
stranger|idegen|SZTRÉJNDZSER
screen time|képernyőidő|SZKRÍN TÁJM
example|példa|IGZÁMPL`,
},
{
    id: 'lib-a2-train-friend', level: 'A2', kind: 'Történet', icon: 'fa-train-subway',
    title: 'The Woman on the Train',
    text: `Every Monday morning, Bence took the 7:15 train from Vác to Budapest. And every Monday, an old woman sat opposite him. She always wore a green hat, and she always did a crossword in the newspaper.

For months they didn't speak. They just nodded and said "Good morning".

One Monday the woman looked worried. She was looking at her crossword and shaking her head.

"Can I help?" asked Bence.

"Oh, yes, please," she said. "Seven letters: 'a person who flies a plane'."

"Pilot? No, that's five… Aviator!" said Bence.

"Yes! Thank you, young man!"

From that day they did the crossword together every Monday. Her name was Margit. She was a retired music teacher, and she was going to Budapest to visit her sister in hospital. Bence told her about his job in a bank and his dream of becoming a photographer.

One Monday Margit wasn't on the train. She wasn't there the next week either. Bence was worried.

On the third Monday, she was back, with her green hat. "My sister is home now," she said happily. Then she gave Bence an envelope. Inside there was a newspaper article: a photography competition for young people.

"The first prize is a course in London," she said. "You should try."

Bence did. And three months later, he won.`,
    questions: [
        { q: 'What did the woman always do on the train?', options: ['She read a book.', 'She did a crossword.', 'She slept.'], a: 'She did a crossword.' },
        { q: 'Why did Margit go to Budapest every Monday?', options: ['To work', 'To visit her sister in hospital', 'To teach music'], a: 'To visit her sister in hospital' },
        { q: 'What was Bence\'s dream?', options: ['To be a pilot', 'To be a photographer', 'To be a teacher'], a: 'To be a photographer' },
        { q: 'What did Margit give Bence?', options: ['A camera', 'A newspaper article about a competition', 'A train ticket'], a: 'A newspaper article about a competition' },
    ],
    vocab: `opposite|szemben|OPOZIT
crossword|keresztrejtvény|KROSZVÖRD
nod|bólint|NOD
retired|nyugdíjas|RITÁJERD
competition|verseny, pályázat|KOMPETISÖN
prize|díj, nyeremény|PRÁJZ`,
},
{
    id: 'lib-a2-home-swap', level: 'A2', kind: 'Cikk', icon: 'fa-house-flag',
    title: 'Swap Your Home for a Holiday',
    text: `Would you let a stranger live in your home? More and more people say yes. With a home swap, two families exchange their homes for a holiday. Nobody pays for a hotel, so the holiday is much cheaper.

The Kovács family from Győr have done it three times. "The first time we were nervous," says Andrea Kovács. "A family from Denmark stayed in our flat, and we stayed in their house in Copenhagen. But it was fantastic. Their house had a garden and bikes for everybody, so we cycled everywhere like the Danes!"

How does it work? You put photos and information about your home on a special website. Then you look for families in places you want to visit. You write to each other, talk on video calls and agree on the dates.

There are a few rules. Clean your home before you leave, leave space in the cupboards for the guests, and write a list of useful information: how to use the washing machine, where the nearest shop is, and so on. Many families also leave a small present, like a bottle of local wine.

"The best thing is that you don't feel like a tourist," says Andrea. "You live like a local. And our neighbours always tell the visitors where the best restaurants are!"`,
    questions: [
        { q: 'Why is a home swap cheaper than a normal holiday?', options: ['You don\'t pay for a hotel.', 'Flights are free.', 'You stay at home.'], a: 'You don\'t pay for a hotel.' },
        { q: 'Where did the Kovács family stay the first time?', options: ['In Copenhagen', 'In Győr', 'In Oslo'], a: 'In Copenhagen' },
        { q: 'What should you do before you leave?', options: ['Clean your home', 'Lock all the cupboards', 'Take the bikes'], a: 'Clean your home' },
        { q: 'What is the best thing about home swaps for Andrea?', options: ['You live like a local.', 'You meet other tourists.', 'You can stay longer.'], a: 'You live like a local.' },
    ],
    vocab: `swap|csere; cserél|SZVOP
exchange|kicserél|IKSZCSÉJNDZS
agree on|megegyezik valamiben|EGRÍ ON
cupboard|szekrény|KABÖRD
washing machine|mosógép|VOSING MESÍN
local|helyi (lakos)|LÓUKÖL`,
},
{
    id: 'lib-a2-bad-haircut', level: 'A2', kind: 'Történet', icon: 'fa-scissors',
    title: 'A Very Bad Haircut',
    text: `It was the day before Panni's school photo, and her hair was too long. Her usual hairdresser was on holiday, so she went to a new salon in the shopping centre.

"Just a little shorter, please," she told the young hairdresser. "Only two or three centimetres."

The hairdresser nodded and started cutting. She was talking on the phone at the same time, and she didn't look very carefully. Panni closed her eyes and relaxed.

When she opened her eyes, she couldn't believe it. Her long brown hair was now very short – shorter than her brother's!

"What have you done?" she shouted.

"Oh… sorry," said the hairdresser. "I thought you said twenty centimetres."

Panni ran home and cried. "I can't go to school tomorrow! Everybody will laugh at me!"

Her mother looked at her for a long time. "You know," she said, "I think it looks really modern. You look like a film star."

The next morning Panni went to school, very nervous. But her friends didn't laugh. "Wow, Panni! You look amazing!" said her best friend, Laura. Even her teacher said, "What a great haircut!"

In the photo Panni is smiling. And two weeks later, Laura went to the hairdresser and asked for the same haircut.`,
    questions: [
        { q: 'Why did Panni go to a new salon?', options: ['It was cheaper.', 'Her usual hairdresser was on holiday.', 'Her friend recommended it.'], a: 'Her usual hairdresser was on holiday.' },
        { q: 'Why did the hairdresser make a mistake?', options: ['She was talking on the phone.', 'Her scissors were bad.', 'Panni asked for short hair.'], a: 'She was talking on the phone.' },
        { q: 'What did Panni\'s friends say?', options: ['They laughed at her.', 'They said she looked amazing.', 'They didn\'t notice.'], a: 'They said she looked amazing.' },
        { q: 'What did Laura do later?', options: ['She got the same haircut.', 'She went to the same school.', 'She took a photo.'], a: 'She got the same haircut.' },
    ],
    vocab: `haircut|frizura, hajvágás|HERKAT
salon|szalon|SZELON
shopping centre|bevásárlóközpont|SOPING SZENTER
believe|hisz|BILÍV
shout|kiabál|SÁUT
modern|modern|MODERN`,
},
{
    id: 'lib-a2-history-paprika', level: 'A2', kind: 'Cikk', icon: 'fa-pepper-hot',
    title: 'The Story of Paprika',
    text: `For many people around the world, paprika is the taste of Hungary. It is in goulash, in fish soup and in chicken paprikash. But did you know that paprika didn't come from Hungary?

Pepper plants first grew in Central and South America. Christopher Columbus and other explorers took them to Europe in the 15th and 16th centuries. Then the plants slowly travelled east. Historians think that they arrived in Hungary in the 1500s, maybe with the Turkish army.

At first, only poor people used paprika, because it was cheap and easy to grow. Rich people used expensive black pepper. But in the 19th century, Hungarian chefs started to use paprika in their dishes, and soon everybody loved it.

Today, the towns of Szeged and Kalocsa are famous for their paprika. In September, the fields there are red with peppers. People dry them in the sun and then make them into red powder.

There are different kinds of paprika: sweet, spicy and smoked. Each one gives food a different taste.

And here's an interesting fact: a Hungarian scientist, Albert Szent-Györgyi, got the Nobel Prize in 1937 for his work on vitamin C. He did a lot of his research with peppers from Szeged!`,
    questions: [
        { q: 'Where did pepper plants first grow?', options: ['In Hungary', 'In Central and South America', 'In Turkey'], a: 'In Central and South America' },
        { q: 'Who used paprika at first in Hungary?', options: ['Rich people', 'Poor people', 'Only chefs'], a: 'Poor people' },
        { q: 'Which towns are famous for paprika?', options: ['Szeged and Kalocsa', 'Pécs and Győr', 'Eger and Tokaj'], a: 'Szeged and Kalocsa' },
        { q: 'What did Albert Szent-Györgyi study?', options: ['Paprika recipes', 'Vitamin C', 'Plants in America'], a: 'Vitamin C' },
    ],
    vocab: `taste|íz; megkóstol|TÉJSZT
explorer|felfedező|IKSZPLÓRER
century|évszázad|SZENCSURI
dish|étel, fogás; tál|DIS
powder|por (őrlemény)|PÁUDER
research|kutatás|RISZÖRCS`,
},
{
    id: 'lib-a2-lost-in-london', level: 'A2', kind: 'Történet', icon: 'fa-map-location-dot',
    title: 'Lost in London',
    text: `Andrea was on her first trip to London with her school. On the second day, the group visited the British Museum. It was enormous, with thousands of people and hundreds of rooms.

Andrea stopped to look at the Egyptian mummies. When she turned around, her group wasn't there. She looked in the next room, and the room after that. Nothing. Her heart started to beat fast.

She took out her phone. The battery was almost dead – only two per cent. She tried to call her teacher, but the phone switched off.

"Don't panic," she told herself. She remembered what her teacher said on the first day: "If you get lost, go to the main entrance and wait there."

But where was the main entrance? She went to a guard in a dark uniform. "Excuse me," she said in her best English. "I've lost my group. How can I get to the main entrance?"

"Don't worry, love," said the guard with a smile. "Go down these stairs, turn left, and walk straight on. You can't miss it."

Andrea followed the directions. Five minutes later she was at the entrance. And there was her teacher, Mr Németh, looking very worried.

"Andrea! Thank goodness!" he said.

That evening Andrea bought a power bank. And she never stopped to look at mummies alone again.`,
    questions: [
        { q: 'What was Andrea looking at when she lost her group?', options: ['Paintings', 'Egyptian mummies', 'Old coins'], a: 'Egyptian mummies' },
        { q: 'Why couldn\'t she call her teacher?', options: ['She didn\'t have his number.', 'Her phone battery died.', 'There was no signal.'], a: 'Her phone battery died.' },
        { q: 'What did the teacher say to do if you get lost?', options: ['Call the police', 'Go to the main entrance and wait', 'Go back to the hotel'], a: 'Go to the main entrance and wait' },
        { q: 'What did Andrea buy that evening?', options: ['A new phone', 'A map', 'A power bank'], a: 'A power bank' },
    ],
    vocab: `enormous|hatalmas|INÓRMÖSZ
mummy|múmia|MAMI
battery|akkumulátor, elem|BETERI
entrance|bejárat|ENTRENSZ
guard|őr|GÁRD
directions|útbaigazítás|DIREKSÖNZ`,
},
{
    id: 'lib-a2-four-day-week', level: 'A2', kind: 'Cikk', icon: 'fa-calendar-week',
    title: 'A Four-Day Working Week',
    text: `Imagine working only four days a week and getting the same money. Sounds like a dream? For some workers, it is now reality.

In the last few years, companies in several countries have tried a four-day week. The workers work about 32 hours instead of 40, but their salary doesn't change.

What were the results? Most companies were happy. Workers felt less tired and less stressed. They had more time for their families, hobbies and sport. Many of them said they were happier at work, too. Surprisingly, the companies didn't lose money. People worked more efficiently: they had shorter meetings, spent less time on social media and took fewer sick days.

But the four-day week is not easy for every job. Hospitals, schools and shops need people every day. For these places, it can be difficult to organise, and they may need more workers.

Some people also say that four long days can be more tiring than five normal ones.

So, is the four-day week the future? Maybe not for everybody. But many experts think that in the future, we will work fewer hours than our parents and grandparents did.

What do you think? Would you like to work four days a week? What would you do with your extra day?`,
    questions: [
        { q: 'How many hours do people work in a four-day week, according to the text?', options: ['About 24', 'About 32', 'About 40'], a: 'About 32' },
        { q: 'What happened to the workers\' salary?', options: ['It went down.', 'It went up.', 'It didn\'t change.'], a: 'It didn\'t change.' },
        { q: 'Why didn\'t the companies lose money?', options: ['People worked more efficiently.', 'They had fewer workers.', 'They raised prices.'], a: 'People worked more efficiently.' },
        { q: 'Why is it difficult for hospitals?', options: ['They need people every day.', 'Doctors don\'t want it.', 'It is too expensive.'], a: 'They need people every day.' },
    ],
    vocab: `imagine|elképzel|IMEDZSIN
reality|valóság|RIELITI
salary|fizetés|SZELERI
efficiently|hatékonyan|IFISENTLI
sick day|betegnap|SZIK DÉJ
tiring|fárasztó|TÁJERING`,
},
{
    id: 'lib-a2-wedding-guest', level: 'A2', kind: 'Történet', icon: 'fa-ring',
    title: 'The Wrong Wedding',
    text: `Dani was late. His cousin's wedding started at three o'clock, and it was already ten past three. He ran into the church and sat down quietly at the back.

The church was beautiful, with white flowers everywhere. The bride looked lovely in her long dress. Dani tried to see his cousin, Péter, at the front, but there were too many people.

After the ceremony everyone went outside to take photos. Dani looked around. Where was Péter? And where was his family? He didn't recognise anybody.

An old woman smiled at him. "Are you a friend of Mark's?" she asked.

"Mark? No, I'm Péter's cousin," said Dani.

The old woman looked surprised. "Péter? There is no Péter here, dear. This is Mark and Julia's wedding."

Dani's face went red. He took out his phone and looked at the invitation again. "Saint Anne's Church"… He was in Saint Andrew's Church!

He said sorry to everybody and ran out. Saint Anne's was only five minutes away. When he arrived, Péter and his new wife were just coming out of the church.

"Dani! Where were you?" asked Péter.

"It's a long story," said Dani. "But congratulations – and you're not the only person who got married today!"`,
    questions: [
        { q: 'What time did the wedding start?', options: ['At two o\'clock', 'At three o\'clock', 'At ten past three'], a: 'At three o\'clock' },
        { q: 'Why didn\'t Dani recognise anybody?', options: ['He was in the wrong church.', 'He forgot his glasses.', 'It was dark.'], a: 'He was in the wrong church.' },
        { q: 'Whose wedding did he see first?', options: ['Péter\'s', 'Mark and Julia\'s', 'His sister\'s'], a: 'Mark and Julia\'s' },
        { q: 'When did Dani arrive at the right church?', options: ['At the start of the ceremony', 'When the couple were coming out', 'The next day'], a: 'When the couple were coming out' },
    ],
    vocab: `cousin|unokatestvér|KAZN
church|templom|CSÖRCS
bride|menyasszony|BRÁJD
ceremony|szertartás|SZERIMONI
recognise|felismer|REKOGNÁJZ
get married|összeházasodik|GET MERID`,
},
{
    id: 'lib-a2-plastic-free-month', level: 'A2', kind: 'Napló', icon: 'fa-bottle-water',
    title: 'My Plastic-Free Month',
    text: `Day 1
Today I started my challenge: one month without buying any plastic. I looked in my kitchen and bathroom. There's plastic everywhere – bottles, bags, boxes, even my toothbrush! This is going to be difficult.

Day 4
I went to the supermarket with my own cloth bags. Most fruit and vegetables were in plastic, but I found loose apples, potatoes and carrots. I couldn't buy cheese or meat because they were all in plastic packaging. I went to the market instead and asked them to put the cheese in my own box. The woman was surprised, but she did it.

Day 10
I bought a bamboo toothbrush and a bar of soap instead of shower gel. My skin feels fine! I'm also making my own coffee at home now instead of buying coffee in plastic cups. It's saving me a lot of money.

Day 18
Bad day. I forgot my water bottle and I was really thirsty, so I bought a bottle of water. I felt terrible. But nobody is perfect!

Day 30
I did it! (Well, almost.) I produced much less rubbish this month – only one small bag. I'm going to continue with most of the changes. The market is now my favourite place to shop.`,
    questions: [
        { q: 'What was the writer\'s challenge?', options: ['To eat no meat', 'To buy no plastic for a month', 'To go shopping every day'], a: 'To buy no plastic for a month' },
        { q: 'Where did the writer buy cheese?', options: ['At the supermarket', 'At the market', 'Online'], a: 'At the market' },
        { q: 'What happened on Day 18?', options: ['The writer bought a bottle of water.', 'The writer lost a bag.', 'The writer stopped the challenge.'], a: 'The writer bought a bottle of water.' },
        { q: 'How much rubbish did the writer produce in the month?', options: ['None', 'One small bag', 'Ten bags'], a: 'One small bag' },
    ],
    vocab: `challenge|kihívás|CSELINDZS
cloth bag|vászontáska|KLOSZ BEG
loose|kimért, ömlesztett; laza|LÚSZ
packaging|csomagolás|PEKIDZSING
soap|szappan|SZÓUP
thirsty|szomjas|SZÖRSZTI`,
},
{
    id: 'lib-a2-team-building', level: 'A2', kind: 'Történet', icon: 'fa-people-group',
    title: 'The Escape Room',
    text: `Every year Zsuzsa's company organises a team-building day. This year the boss booked an escape room for the whole team.

"What's an escape room?" asked Gyuri, the oldest person in the office.

"They lock you in a room, and you have one hour to find the key and get out," explained Zsuzsa. "You have to solve puzzles and find hidden clues."

The room looked like an old detective's office. There were books, a desk, a big clock and a locked box. The door closed behind them, and a timer on the wall started: 60:00.

At first everyone talked at the same time, and nobody listened. Tamás and Eszter argued about a number puzzle. Twenty minutes passed, and they had found nothing.

Then Gyuri, who was sitting quietly in the corner, said, "Look at the clock. It's stopped at 7:45. Maybe that's the code."

They tried 0745 on the box. It opened! Inside there was a map and another key. After that, everyone started working together. They shared ideas and listened to each other.

They escaped with two minutes left. Everybody cheered, and the boss said, "Gyuri, you're our hero!"

On Monday, the atmosphere in the office was different. People talked more, and they helped each other. Maybe the escape room really worked.`,
    questions: [
        { q: 'How much time do you have in the escape room?', options: ['Thirty minutes', 'One hour', 'Two hours'], a: 'One hour' },
        { q: 'What was the problem at first?', options: ['Nobody listened to each other.', 'The room was dark.', 'The door was open.'], a: 'Nobody listened to each other.' },
        { q: 'Who found the code?', options: ['Zsuzsa', 'Tamás', 'Gyuri'], a: 'Gyuri' },
        { q: 'What was different on Monday?', options: ['People talked more and helped each other.', 'Gyuri became the boss.', 'The office was closed.'], a: 'People talked more and helped each other.' },
    ],
    vocab: `escape|megszökik, kijut|ISZKÉJP
lock|bezár (kulccsal)|LOK
solve|megold|SZOLV
puzzle|rejtvény, fejtörő|PAZL
clue|nyom, segítség (rejtvényben)|KLÚ
argue|vitatkozik|ÁRGJÚ`,
},
{
    id: 'lib-a2-message-board', level: 'A2', kind: 'Hirdetések', icon: 'fa-thumbtack',
    title: 'The Notice Board',
    text: `NOTICE BOARD – Riverside Community Centre

FOR SALE
Children's bike, blue, for ages 6–9. Good condition, new brakes. 15,000 Ft. Please call Andrea after 5 pm: 06 30 123 4567.

LOST CAT
Have you seen our cat, Mazsola? She's orange with a white face and she's very friendly. She disappeared from Kossuth Street on Tuesday evening. Please contact the Varga family at flat 3, Kossuth St 12. Reward!

FREE ENGLISH CONVERSATION CLUB
Do you want to practise speaking English? Join our friendly group every Thursday from 6 to 7:30 pm in Room 2. All levels welcome. Tea and biscuits provided. No need to book – just come!

YOGA FOR BEGINNERS
New course starting on 3 March. Tuesdays at 9 am. Bring a mat and comfortable clothes. 8 lessons for 24,000 Ft. Places are limited – sign up at reception.

HELP WANTED
Retired lady (78) looking for a student to help with shopping twice a week. About 2 hours a week. Good pay. Ring the bell at Petőfi Street 5, ground floor.`,
    questions: [
        { q: 'When can you call Andrea about the bike?', options: ['In the morning', 'After 5 pm', 'At weekends only'], a: 'After 5 pm' },
        { q: 'What colour is the lost cat?', options: ['Black and white', 'Grey', 'Orange with a white face'], a: 'Orange with a white face' },
        { q: 'What do you need to do before the English club?', options: ['Book a place', 'Nothing – just come', 'Pay at reception'], a: 'Nothing – just come' },
        { q: 'What does the retired lady need?', options: ['Help with shopping', 'English lessons', 'A cat'], a: 'Help with shopping' },
    ],
    vocab: `notice board|hirdetőtábla|NÓUTISZ BÓRD
brake|fék|BRÉJK
disappear|eltűnik|DISZEPÍR
reward|jutalom|RIVÓRD
mat|szőnyeg, matrac (jógához)|MET
sign up|jelentkezik, feliratkozik|SZÁJN AP`,
},
];
