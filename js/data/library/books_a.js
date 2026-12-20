// Sajat, tobb fejezetes konyvek (graded readers) A1–A2 szinten. Minden szoveg eredeti.
// { id, level, icon, title, chapters: [[fejezetcim, szoveg], ...], questions, vocab }

export const BOOKS_A = [
// ---------------------------------------------------------------- A1
{
    id: 'bk-a1-the-little-cafe', level: 'A1', icon: 'fa-mug-hot',
    title: 'The Little Café on Rose Street',
    chapters: [
        ['A New Job', `Mira is twenty-two. She lives in a small town. She has not got a job.

One day she walks down Rose Street. There is a little café there. It is old and quiet. In the window there is a sign: "Help wanted".

Mira opens the door. A woman is behind the counter. She is about seventy. She has got white hair and blue glasses.

"Hello," says Mira. "I want the job."

"Can you make coffee?" asks the woman.

"No," says Mira. "But I can learn."

The woman smiles. "Good answer. I am Rosa. You can start tomorrow at seven."`],
        ['Coffee, Coffee, Coffee', `On Monday Mira starts at seven o'clock. Rosa shows her the big coffee machine. It is old and red.

"This is Bella," says Rosa. "Be nice to her."

The first coffee is terrible. The second coffee is bad. The third coffee is OK. On Wednesday Mira's coffee is good.

Every day the same people come. An old man reads the newspaper. Two students drink tea and study. A young father comes with a baby. The baby always laughs at Mira.

Mira learns their names. She learns their drinks. Mr Kovács drinks black coffee with no sugar. The students drink green tea. Mira is happy. She likes the café, and she likes Rosa.`],
        ['Bad News', `One Friday Rosa is sad. She sits at a table with a letter in her hand.

"What is wrong?" asks Mira.

"The building is for sale," says Rosa. "A big company wants it. They want to open a phone shop here. In two months the café must close."

Mira reads the letter. She is very sad too. The café is not just a café. It is a home for a lot of people.

In the evening Mira cannot sleep. She thinks and thinks. Then she has an idea.`],
        ['The Big Party', `On Saturday Mira talks to all the customers. Mr Kovács, the students, the young father. Everybody wants to help.

The students make a website. Mr Kovács writes to the newspaper. The young father is a musician. He plays the guitar in the café every evening. A lot of people come. They drink coffee, eat cake and listen to music. They put money in a big jar.

After eight weeks there is a lot of money in the jar. It is not enough to buy the building. But the newspaper story is famous now, and the company changes its plan. The phone shop goes to another street.

Rosa cries – but now she is happy. "Thank you, Mira," she says. "This café is yours too now."

Today there is a new sign in the window: "Rosa and Mira's Café". And Bella, the old red coffee machine, makes the best coffee on Rose Street.`],
    ],
    questions: [
        { q: 'Why does Mira go into the café?', options: ['She wants a coffee.', 'She wants the job.', 'She is meeting a friend.'], a: 'She wants the job.' },
        { q: 'Who is Bella?', options: ['Rosa\'s daughter', 'A customer', 'The coffee machine'], a: 'The coffee machine' },
        { q: 'What does Mr Kovács drink?', options: ['Green tea', 'Black coffee with no sugar', 'Hot chocolate'], a: 'Black coffee with no sugar' },
        { q: 'What does the company want to open?', options: ['A phone shop', 'A bank', 'A restaurant'], a: 'A phone shop' },
        { q: 'What does the young father do to help?', options: ['He makes a website.', 'He writes to the newspaper.', 'He plays the guitar.'], a: 'He plays the guitar.' },
        { q: 'How does the story end?', options: ['The café closes.', 'The café stays open.', 'Rosa sells the café.'], a: 'The café stays open.' },
    ],
    vocab: `sign|tábla, felirat|SZÁJN
counter|pult|KAUNTER
customer|vendég, vásárló|KASZTOMER
for sale|eladó|FOR SZÉJL
jar|befőttesüveg|DZSÁR
enough|elég|INAF`,
},
{
    id: 'bk-a1-the-lost-key', level: 'A1', icon: 'fa-key',
    title: 'Where Is the Key?',
    chapters: [
        ['A Long Day', `Dani is eleven. He lives with his mum in a flat on the fourth floor. His mum works in a hospital. She comes home late.

Every day after school Dani opens the door with his key. The key is on a blue string. He wears it under his T-shirt.

Today is Tuesday. School finishes at three. It is cold and dark. Dani is hungry. He wants to go home, eat a sandwich and play a game.

He stops at the door of the flat. He puts his hand under his T-shirt. There is no key. There is no blue string.

"Oh no," says Dani.`],
        ['Looking Everywhere', `Dani looks in his bag. He finds books, a pencil case and an old banana. He does not find the key.

He looks in his coat pockets. Nothing. He looks on the stairs. Nothing.

He thinks. "Where was I today? School. The library. The park."

Dani walks back to the park. It is nearly dark. He looks under the bench. He looks near the football goal. He finds a glove, a ball and a lot of leaves. No key.

He is cold now, and a little scared. His mum's phone is off at work. What can he do?`],
        ['Mrs Pap', `Dani goes back to the building. On the second floor lives Mrs Pap. She is very old. Dani says hello to her on the stairs, but he does not know her well.

He knocks on her door. Mrs Pap opens it. She has got a cat in her arms.

"Hello, Dani. Is everything OK?"

"I can't find my key," says Dani. "And my mum is at work."

"Come in, come in," says Mrs Pap. "It is cold. Do you like hot chocolate?"

Her flat is warm. There are photos everywhere and a lot of books. The cat sits on Dani's knee. Mrs Pap makes hot chocolate and pancakes. She tells Dani stories about the city fifty years ago. Dani listens. He is not scared now.`],
        ['A New Friend', `At eight o'clock there is a knock at the door. It is Dani's mum.

"Dani! I called you. Where were you?"

"I was here, with Mrs Pap. I lost my key."

Mum laughs. Then she takes something out of her pocket. It is a blue string with a key on it.

"You left it on the kitchen table this morning," she says.

Dani's face is red. Mrs Pap laughs too. "It is not a problem. Now I have got a new friend."

After that day, Dani visits Mrs Pap every Thursday. He helps her with her shopping, and she helps him with his history homework. And now Dani has got two keys – one for his flat, and one for Mrs Pap's.`],
    ],
    questions: [
        { q: 'Where does Dani\'s mum work?', options: ['In a school', 'In a hospital', 'In a shop'], a: 'In a hospital' },
        { q: 'Where does Dani usually keep his key?', options: ['In his bag', 'In his coat pocket', 'On a string under his T-shirt'], a: 'On a string under his T-shirt' },
        { q: 'What does Dani find in the park?', options: ['His key', 'A glove and a ball', 'His phone'], a: 'A glove and a ball' },
        { q: 'What does Mrs Pap give Dani?', options: ['Hot chocolate and pancakes', 'A sandwich', 'Soup'], a: 'Hot chocolate and pancakes' },
        { q: 'Where is the key?', options: ['In the park', 'At school', 'On the kitchen table'], a: 'On the kitchen table' },
        { q: 'What does Dani do every Thursday now?', options: ['He plays football.', 'He visits Mrs Pap.', 'He goes to the library.'], a: 'He visits Mrs Pap.' },
    ],
    vocab: `string|zsinór, madzag|SZTRING
pocket|zseb|POKIT
stairs|lépcső|SZTEÖRZ
bench|pad|BENCS
scared|ijedt, megijedt|SZKEÖRD
knock|kopogni; kopogás|NOK`,
},
{
    id: 'bk-a1-summer-at-the-lake', level: 'A1', icon: 'fa-sun',
    title: 'Summer at the Lake',
    chapters: [
        ['The Holiday House', `It is July. Eszter and her family are on holiday at Lake Balaton. Eszter is fourteen. Her brother Bence is eight.

The holiday house is small and white. It has got a garden with an apple tree. From the garden you can see the lake.

"I don't like this place," says Eszter. "There is no Wi-Fi here!"

"Good," says Dad. "Now you can swim, read and talk to us."

Eszter is not happy. All her friends are in the city. She sits under the apple tree with her phone. There is no signal.`],
        ['The Girl Next Door', `The next morning Eszter goes to the shop. She buys bread, milk and an ice cream.

Near the shop there is a girl with a bike. The bike has got a flat tyre. The girl is about fourteen too.

"Can I help?" asks Eszter.

"Yes, please! I have got a pump, but I can't do it alone."

Together they fix the tyre. The girl's name is Lili. She lives in the house next to Eszter's. She comes to the lake every summer.

"Do you want to go to the beach this afternoon?" asks Lili.

Eszter smiles. "Yes, I do."`],
        ['A Storm', `Every day the girls go to the beach. They swim, play cards and eat lángos. Eszter forgets her phone.

On Friday they take a small boat on the lake. The sky is blue. The water is calm.

After an hour the sky is dark. The wind is strong. There are big waves. A storm is coming!

"We must go back – now!" says Lili.

The girls row and row. The rain is very heavy. They are wet and cold. At last they are near the beach. Eszter's dad is there. He helps them out of the boat.

"Are you OK?" he asks.

"Yes," says Eszter. "We are OK. But I am very, very hungry."`],
        ['Goodbye, Lake', `On the last evening the two families eat dinner together in the garden. Dad makes fish soup. Lili's mum brings a cake.

Bence is sad. "I don't want to go home."

"Me neither," says Eszter. Her dad looks at her and smiles.

The next morning Eszter and Lili say goodbye. They write their phone numbers on a piece of paper.

"See you next summer," says Lili.

"See you next summer," says Eszter. "And next time, no boats in a storm!"

In the car Eszter looks back at the lake. It is blue and beautiful. This summer was her best summer – and she was not on her phone at all.`],
    ],
    questions: [
        { q: 'Why is Eszter unhappy at first?', options: ['The house is very small.', 'There is no Wi-Fi.', 'She can\'t swim.'], a: 'There is no Wi-Fi.' },
        { q: 'What is wrong with Lili\'s bike?', options: ['It has got a flat tyre.', 'It has got no lights.', 'It is too small.'], a: 'It has got a flat tyre.' },
        { q: 'Where does Lili live in the summer?', options: ['In a hotel', 'Next to Eszter\'s house', 'In a tent'], a: 'Next to Eszter\'s house' },
        { q: 'What happens on Friday?', options: ['There is a party.', 'There is a storm.', 'Lili goes home.'], a: 'There is a storm.' },
        { q: 'What does Dad cook on the last evening?', options: ['Fish soup', 'Pizza', 'Lángos'], a: 'Fish soup' },
    ],
    vocab: `signal|térerő, jel|SZIGNÖL
flat tyre|defektes kerék|FLET TÁJER
pump|pumpa|PAMP
fix|megjavítani|FIKSZ
wave|hullám|VÉJV
row|evezni|ROU`,
},
// ---------------------------------------------------------------- A2
{
    id: 'bk-a2-the-night-bus', level: 'A2', icon: 'fa-bus',
    title: 'The Night Bus',
    chapters: [
        ['The Last Bus', `Kristóf works in a hotel kitchen in Budapest. His shift finishes at midnight, and every night he takes the night bus home to the edge of the city. The journey takes forty minutes.

He usually listens to music and looks out of the window. The bus is always quiet at that time. There is a nurse who sleeps with her head on the window, a young man in a security guard's uniform, and an old woman with a big shopping bag. They never talk to each other.

One Wednesday night the old woman is not on the bus. Kristóf notices it, but he doesn't think about it much. On Thursday she isn't there either. On Friday Kristóf starts to worry.`],
        ['A Bag on the Seat', `On Saturday night something strange happens. When Kristóf gets on the bus, he sees the old woman's shopping bag on her usual seat. But the woman isn't there.

"Excuse me," he says to the driver. "Whose bag is that?"

The driver shrugs. "Somebody left it here on Tuesday. Nobody came back for it. I'll take it to the lost property office on Monday."

Kristóf looks inside. There are some knitting needles, a red scarf that isn't finished, a library book and an envelope. On the envelope there is an address and a name: Mrs Ilona Szabó.

"I know her," Kristóf says. "Well, I know her face. Can I take it to her?"

The driver looks at him for a long time. "OK," he says at last. "But be careful."`],
        ['The Address', `On Sunday morning Kristóf finds the address. It is an old grey building near the bus station. He rings the bell, but nobody answers. A neighbour opens her window.

"Are you looking for Ilona? She's in hospital. She fell on the stairs last week and broke her leg."

Kristóf goes to the hospital that afternoon. He finds Mrs Szabó in a room with five other women. She looks small and tired, but when she sees the bag, her face lights up.

"My scarf! I thought it was gone forever," she says. "I'm knitting it for my grandson. He's coming from Canada next month."

"I'm Kristóf," he says. "From the night bus."

"I know who you are," she smiles. "You always help people with their bags when they get off. I've watched you for two years."`],
        ['Something Changes', `Kristóf visits Mrs Szabó twice more in the hospital. He brings her the newspaper and some grapes, and she tells him about her life. She worked as a cleaner at the railway station for thirty years, which is why she still takes the night bus – she likes the quiet city at night.

When she leaves the hospital, she can't walk well, so Kristóf helps her with her shopping on Sundays.

Then, one night, the nurse on the bus speaks to him. "How is the old lady? I heard what you did. The driver told me."

The security guard joins in. "My grandmother lives alone too," he says. "It's hard."

For the first time, the people on the night bus are talking to each other. By the end of the month they know each other's names. And in December, when Mrs Szabó comes back on the bus, she gives each of them a small present: a red scarf she knitted herself.`],
    ],
    questions: [
        { q: 'Where does Kristóf work?', options: ['In a hospital', 'In a hotel kitchen', 'At the bus station'], a: 'In a hotel kitchen' },
        { q: 'What does Kristóf notice on Wednesday?', options: ['The bus is late.', 'The old woman isn\'t on the bus.', 'The driver is new.'], a: 'The old woman isn\'t on the bus.' },
        { q: 'What is in the bag?', options: ['Money and a phone', 'Knitting, a book and an envelope', 'Food and drinks'], a: 'Knitting, a book and an envelope' },
        { q: 'Why is Mrs Szabó in hospital?', options: ['She fell and broke her leg.', 'She had a heart attack.', 'She had a car accident.'], a: 'She fell and broke her leg.' },
        { q: 'Why does Mrs Szabó take the night bus?', options: ['She works at night.', 'She likes the quiet city at night.', 'It is cheaper.'], a: 'She likes the quiet city at night.' },
        { q: 'What present does she give the passengers?', options: ['A cake', 'A book', 'A red scarf'], a: 'A red scarf' },
    ],
    vocab: `shift|műszak|SIFT
edge|szél, széle valaminek|EDZS
notice|észrevenni|NÓTISZ
shrug|vállat vonni|SRAG
lost property office|talált tárgyak osztálya|LOSZT PROPERTI OFISZ
knit|kötni (fonalból)|NIT`,
},
{
    id: 'bk-a2-the-food-truck', level: 'A2', icon: 'fa-truck',
    title: 'The Yellow Food Truck',
    chapters: [
        ['A Crazy Idea', `Gergő was thirty and he hated his job. He worked in an office, he sat at a computer all day and he wrote reports that nobody read. But he loved cooking. At the weekends he cooked for his friends, and they always said the same thing: "You should open a restaurant!"

A restaurant was too expensive. But one evening Gergő saw an advert online: "Old food truck for sale. Needs some work." The price was low. The photo showed a sad yellow van with a broken window.

He called the number that same evening. "I'll take it," he said.

His girlfriend, Dóri, thought he was crazy. "You don't know anything about cars," she said.

"I know," said Gergő. "But I can learn."`],
        ['Hard Work', `For three months Gergő worked on the truck every evening and every weekend. His neighbour, an old mechanic called Laci bácsi, helped him with the engine. Dóri painted the outside a bright sunny yellow, and she drew a big smiling sandwich on the side.

Gergő also had to plan the menu. He wanted to cook simple food, but very good food. He tried hundreds of recipes. In the end he chose three: a pulled pork sandwich with red cabbage, a vegetable wrap with goat's cheese, and homemade lemonade.

He also needed a licence from the city. That took six weeks and a lot of paperwork. "This is worse than my office job," he joked.

Finally, on a warm Saturday in May, the Yellow Truck was ready.`],
        ['The First Day', `Gergő parked the truck near a park where there was a weekend market. He opened the window at eleven o'clock and waited.

Nobody came.

At twelve, two teenagers bought lemonade. At one, an office worker bought a wrap. By three o'clock Gergő had sold only eleven sandwiches. He was tired and disappointed.

Then a woman with a camera stopped in front of the truck. She ordered a pork sandwich, took a photo of it and ate it slowly.

"This is fantastic," she said. "I write a food blog. Can I write about you?"

"Of course," said Gergő. He didn't think much about it.`],
        ['A Long Queue', `The next Saturday Gergő came back to the market. When he arrived, there were already twenty people standing in a queue.

"We read the blog!" a man said. "Is this the famous sandwich?"

By two o'clock all the food was gone. Gergő had to put up a sign: "Sorry – sold out!"

The following months were busy. Dóri left her job and started working with him. They went to festivals and concerts, and in the autumn a big company asked them to cook at its summer party.

One year later, Gergő stood in front of his old office building with the truck. His old boss was in the queue.

"Gergő? Is this yours?" he asked, surprised.

"Yes," said Gergő with a smile. "One pork sandwich? It's on the house."`],
    ],
    questions: [
        { q: 'Why didn\'t Gergő like his office job?', options: ['The pay was bad.', 'He wrote reports nobody read.', 'His boss shouted at him.'], a: 'He wrote reports nobody read.' },
        { q: 'Who helped Gergő with the engine?', options: ['Dóri', 'His father', 'His neighbour Laci bácsi'], a: 'His neighbour Laci bácsi' },
        { q: 'How many things were on the menu?', options: ['Three', 'Five', 'Ten'], a: 'Three' },
        { q: 'How did the first day go?', options: ['It was very busy.', 'It was slow and disappointing.', 'The truck broke down.'], a: 'It was slow and disappointing.' },
        { q: 'Why was there a queue the next Saturday?', options: ['It was a holiday.', 'People read the food blog.', 'The food was free.'], a: 'People read the food blog.' },
        { q: 'What does "it\'s on the house" mean at the end?', options: ['It is free.', 'It is expensive.', 'It is sold out.'], a: 'It is free.' },
    ],
    vocab: `advert|hirdetés|EDVÖRT
van|kisbusz, furgon|VEN
engine|motor|ENDZSIN
licence|engedély|LÁJSZENSZ
queue|sor (várakozó)|KJÚ
sold out|elfogyott|SZÓLD AUT`,
},
{
    id: 'bk-a2-the-exchange-student', level: 'A2', icon: 'fa-plane-departure',
    title: 'Ten Months in Dublin',
    chapters: [
        ['Arrival', `When Noémi landed in Dublin in September, it was raining. She was sixteen, and she was going to spend the whole school year with an Irish family, the Murphys.

At the airport a tall woman held a sign with her name on it. "You must be Noémi! I'm Siobhan. Welcome to Ireland!" She hugged Noémi like an old friend.

In the car Siobhan talked and talked. Noémi understood about half of it. The Irish accent was very different from the English in her school books.

The Murphys lived in a red-brick house with a small garden. There were two children, Aoife, who was fifteen, and Ciarán, who was ten, and a very big, very friendly dog called Biscuit.`],
        ['Difficult Weeks', `The first weeks were hard. At school Noémi didn't understand the jokes, and she was too shy to speak in class. In the evenings she called her mum and cried.

Aoife was polite but not very friendly. She spent most of her time in her room with her music.

Food was a problem too. Breakfast was huge – eggs, sausages, beans and toast – and dinner was at six o'clock, which was very early for Noémi.

"Give it time," her mum said on the phone. "It's normal to feel homesick."

Then one evening Siobhan knocked on her door. "Noémi, Ciarán has a project about Europe for school. Could you help him with Hungary?"`],
        ['The Project', `Noémi and Ciarán worked on the project together for a week. They made a big poster with a map, photos of Budapest and the Danube, and a list of Hungarian words.

Ciarán was fascinated. "You really say 'szia' for hello AND goodbye?" he laughed.

Noémi also cooked paprika chicken for the family. She called her grandmother three times for the recipe. Everybody loved it, even Aoife, who asked for a second plate.

Ciarán's project won a prize at school. The next day Aoife knocked on Noémi's door. "Do you want to come to my drama club on Thursday? We need people for the Christmas play."

Noémi said yes, although she was nervous.`],
        ['Home', `The drama club changed everything. Noémi made friends, and her English improved fast because she had to learn her lines. In the Christmas play she was a ghost with only three sentences, but the audience laughed and clapped.

After Christmas the months passed quickly. Noémi went hiking in the mountains, saw her first Irish dancing show and learned to love the rain – well, almost.

In June it was time to go home. At the airport everybody cried, even Biscuit seemed sad. Aoife gave her a photo book of the year.

"You're my sister now," she said. "You have to come back."

On the plane Noémi looked at the photos. She remembered the girl who cried every night in September. She was not that girl any more. And this time she was sure: she wasn't going home – she was leaving one home for another.`],
    ],
    questions: [
        { q: 'How old was Noémi?', options: ['Fifteen', 'Sixteen', 'Eighteen'], a: 'Sixteen' },
        { q: 'Why was English difficult at first?', options: ['The Irish accent was different.', 'Nobody spoke English.', 'She didn\'t learn English at school.'], a: 'The Irish accent was different.' },
        { q: 'What helped Noémi feel better?', options: ['A trip to London', 'Helping Ciarán with his project', 'A new phone'], a: 'Helping Ciarán with his project' },
        { q: 'What did Noémi cook for the family?', options: ['Goulash', 'Paprika chicken', 'Pancakes'], a: 'Paprika chicken' },
        { q: 'What was Noémi in the Christmas play?', options: ['A queen', 'A ghost', 'A dog'], a: 'A ghost' },
        { q: 'What did Aoife give Noémi at the airport?', options: ['A scarf', 'A photo book', 'A ticket'], a: 'A photo book' },
    ],
    vocab: `land|leszállni (repülővel)|LEND
accent|akcentus, kiejtés|EKSZENT
homesick|honvágyas|HÓMSZIK
fascinated|elbűvölt, lenyűgözött|FESZINÉJTID
lines|szöveg (szerepé)|LÁJNZ
audience|közönség|ÓDIENSZ`,
},
];
