// A1 – Kezdo olvasmanyok. Jelen ido, can, there is/are, have got, nehol was/were.
export const A1 = [
{
    id: 'lib-a1-new-flat', level: 'A1', kind: 'Történet', icon: 'fa-house',
    title: 'Kati\'s New Flat',
    text: `Kati has got a new flat. It is in a tall building in the centre of Szeged. The flat is on the fourth floor. There is a lift, but Kati usually walks up the stairs.

The flat is small, but it is very nice. There is a living room, a bedroom, a kitchen and a bathroom. The living room has got a big window. From the window Kati can see the river.

In the kitchen there is a white table and two green chairs. There is a small fridge and a cooker. Kati likes cooking, so the kitchen is her favourite room.

There are no pictures on the walls yet. There is no sofa in the living room. Kati sits on the floor and drinks her tea.

"It is OK," she says. "Next week my mum and dad are coming with a sofa. And my brother has got some old pictures for me."

Kati is happy. It is her first flat, and it is her home.`,
    questions: [
        { q: 'Where is Kati\'s flat?', options: ['In a small village', 'In the centre of Szeged', 'Near the airport'], a: 'In the centre of Szeged' },
        { q: 'What can Kati see from the window?', options: ['The river', 'A park', 'The station'], a: 'The river' },
        { q: 'What is Kati\'s favourite room?', options: ['The bedroom', 'The living room', 'The kitchen'], a: 'The kitchen' },
        { q: 'Kati has got a sofa now.', options: ['True', 'False'], a: 'False' },
    ],
    vocab: `flat|lakás|FLET
floor|emelet; padló|FLÓR
lift|lift|LIFT
stairs|lépcső|SZTERZ
cooker|tűzhely|KUKER
sofa|kanapé|SZÓUFA`,
},
{
    id: 'lib-a1-busy-monday', level: 'A1', kind: 'Történet', icon: 'fa-clock',
    title: 'A Busy Monday',
    text: `Gábor is a postman. He gets up at five o'clock every day. On Monday he is very busy, because there are a lot of letters and parcels after the weekend.

At half past five he has breakfast: bread, cheese and a big cup of coffee. Then he rides his bike to the post office. He starts work at six.

Gábor works in a small town. He knows all the streets and all the people. Mrs Horváth always says, "Good morning, Gábor! Have you got a letter for me?" Mr Kiss has got a big black dog. The dog is friendly, but it is very loud.

At twelve o'clock Gábor has lunch in a small café. He usually has soup and a sandwich. In the afternoon he takes the parcels to the houses. Some parcels are very heavy!

He finishes work at three o'clock. Then he goes home, has a shower and sleeps for an hour. In the evening he plays football with his friends. On Monday evening Gábor is always very tired, but he is happy.`,
    questions: [
        { q: 'What time does Gábor get up?', options: ['At five o\'clock', 'At six o\'clock', 'At half past five'], a: 'At five o\'clock' },
        { q: 'Why is Monday busy?', options: ['Because he plays football', 'Because there are a lot of letters after the weekend', 'Because his bike is broken'], a: 'Because there are a lot of letters after the weekend' },
        { q: 'What is Mr Kiss\'s dog like?', options: ['Small and quiet', 'Friendly but loud', 'Angry and dangerous'], a: 'Friendly but loud' },
        { q: 'What does Gábor do in the evening?', options: ['He watches TV.', 'He plays football.', 'He works.'], a: 'He plays football.' },
    ],
    vocab: `postman|postás|PÓUSZTMEN
parcel|csomag|PÁRSZEL
post office|posta|PÓUSZT OFISZ
heavy|nehéz (súlyú)|HEVI
shower|zuhany|SÁUER
tired|fáradt|TÁJERD`,
},
{
    id: 'lib-a1-market', level: 'A1', kind: 'Történet', icon: 'fa-apple-whole',
    title: 'At the Market',
    text: `It is Saturday morning. Eszter and her son, Bálint, are at the market. Bálint is seven years old. He has got a small basket.

"What do we need, Mum?" he asks.

"We need potatoes, onions, tomatoes and some apples," says Eszter.

They go to a big table with vegetables. An old man is there. He has got a white hat.

"Good morning! A kilo of potatoes, please," says Eszter. "And two onions."

"Here you are. Anything else?"

"Yes, half a kilo of tomatoes, please. How much is that?"

"That is nine hundred forints."

Then they go to the fruit table. There are red apples, green apples, pears and big yellow bananas.

"Mum, can I have a banana, please?" asks Bálint.

"Yes, you can. But first, let's buy the apples."

Eszter buys a kilo of red apples and two bananas. Bálint puts the apples in his basket. It is heavy now, but he is a strong boy.

At the end, the old man gives Bálint a small orange. "This is for you. You are a good helper!"

Bálint smiles. "Thank you!"`,
    questions: [
        { q: 'How old is Bálint?', options: ['Five', 'Seven', 'Nine'], a: 'Seven' },
        { q: 'How much are the vegetables?', options: ['900 forints', '1900 forints', '500 forints'], a: '900 forints' },
        { q: 'What does Bálint want?', options: ['An apple', 'A banana', 'An orange'], a: 'A banana' },
        { q: 'What does the old man give Bálint?', options: ['A small orange', 'A pear', 'A hat'], a: 'A small orange' },
    ],
    vocab: `market|piac|MÁRKIT
basket|kosár|BÁSZKIT
onion|hagyma|ANJON
pear|körte|PER
helper|segítő|HELPER
strong|erős|SZTRONG`,
},
{
    id: 'lib-a1-birthday', level: 'A1', kind: 'Történet', icon: 'fa-cake-candles',
    title: 'A Birthday Surprise',
    text: `Today is Zoli's birthday. He is thirty years old. It is Thursday, and Zoli is at work. He is not very happy, because his friends are busy and his family lives far away.

At five o'clock Zoli goes home. He opens the door. The flat is dark and very quiet.

"Hello?" he says. Nobody answers.

He turns on the light. "SURPRISE!" There are fifteen people in his living room! His friends, his sister and his mum and dad are all there. There are balloons on the walls and a big chocolate cake on the table.

"Happy birthday, Zoli!" says his sister, Dóra. "Mum and Dad are here by train. It is a four-hour journey!"

Zoli laughs. "Thank you! This is wonderful!"

His friends have got presents for him: a book, a blue shirt and two tickets for a concert. His mum has got a photo album with old family pictures.

They eat cake, drink lemonade and listen to music. At eleven o'clock the friends go home. Zoli is tired, but he is very, very happy.`,
    questions: [
        { q: 'How old is Zoli today?', options: ['Twenty', 'Thirty', 'Forty'], a: 'Thirty' },
        { q: 'Why is Zoli not happy in the morning?', options: ['He is ill.', 'His friends are busy and his family is far away.', 'He has got a lot of work.'], a: 'His friends are busy and his family is far away.' },
        { q: 'How many people are in the living room?', options: ['Five', 'Ten', 'Fifteen'], a: 'Fifteen' },
        { q: 'What is his mum\'s present?', options: ['A blue shirt', 'Concert tickets', 'A photo album'], a: 'A photo album' },
    ],
    vocab: `birthday|születésnap|BÖRSZDÉJ
surprise|meglepetés|SZÖRPRÁJZ
balloon|lufi|BELÚN
present|ajándék|PREZENT
journey|utazás|DZSÖRNI
wonderful|csodálatos|VANDERFUL`,
},
{
    id: 'lib-a1-cat-garden', level: 'A1', kind: 'Történet', icon: 'fa-cat',
    title: 'The Cat in the Garden',
    text: `Every morning a grey cat sits in Mrs Tóth's garden. It sits under the apple tree and looks at the house.

Mrs Tóth is seventy-five years old. She lives alone. She has got a big garden with flowers and an apple tree.

"Hello, cat," she says. "Are you hungry?" The cat does not answer, of course. But it looks at her with big yellow eyes.

Mrs Tóth puts some milk and a little fish on a plate. The cat comes and eats. Then it runs away.

The next day the cat is there again. And the next day. After a week, the cat comes into the kitchen. After two weeks, it sleeps on the chair next to the window.

"You need a name," says Mrs Tóth. "Your name is Felhő, because you are grey like a cloud."

Now Felhő lives with Mrs Tóth. In the morning they sit in the garden together. In the evening Felhő sleeps on the sofa, and Mrs Tóth reads a book. The house is not quiet now. Felhő is very talkative!`,
    questions: [
        { q: 'Where does the cat sit every morning?', options: ['On the roof', 'Under the apple tree', 'In the kitchen'], a: 'Under the apple tree' },
        { q: 'What does Mrs Tóth give the cat?', options: ['Milk and fish', 'Bread and cheese', 'Meat and water'], a: 'Milk and fish' },
        { q: 'Why is the cat\'s name Felhő?', options: ['Because it is fast', 'Because it is grey like a cloud', 'Because it likes the sky'], a: 'Because it is grey like a cloud' },
        { q: 'The house is very quiet now.', options: ['True', 'False'], a: 'False' },
    ],
    vocab: `alone|egyedül|ELÓUN
hungry|éhes|HANGRI
plate|tányér|PLÉJT
cloud|felhő|KLÁUD
together|együtt|TUGEDZSER
talkative|beszédes|TÓKATIV`,
},
{
    id: 'lib-a1-school-bag', level: 'A1', kind: 'Történet', icon: 'fa-school',
    title: 'Lili\'s First Day at School',
    text: `Lili is six years old. Today is her first day at school. She has got a new pink school bag. In the bag there are three books, a pencil case and an apple.

Her mum walks with her to the school. Lili is a little nervous.

"Mum, what is my teacher's name?"

"Her name is Mrs Varga. She is very nice."

The school is big and yellow. There are a lot of children in the playground. Some children are happy and some children are crying.

Mrs Varga is at the door. She has got long brown hair and glasses. "Hello! You are Lili, yes? Come in. Your desk is next to the window."

Next to Lili there is a girl with red hair. "Hi! I'm Panni," she says. "Do you like drawing?"

"Yes, I love drawing!" says Lili.

In the first lesson the children draw their families. Lili draws her mum, her dad, her baby brother and her dog. Panni draws her grandmother and three cats.

At twelve o'clock Lili's mum is at the door again. "How is school?" she asks.

"It's great, Mum! And I have got a new friend!"`,
    questions: [
        { q: 'What colour is Lili\'s school bag?', options: ['Pink', 'Yellow', 'Blue'], a: 'Pink' },
        { q: 'Where is Lili\'s desk?', options: ['Next to the door', 'Next to the window', 'In the playground'], a: 'Next to the window' },
        { q: 'What does Panni like?', options: ['Singing', 'Drawing', 'Football'], a: 'Drawing' },
        { q: 'What do the children draw in the first lesson?', options: ['Animals', 'Their families', 'The school'], a: 'Their families' },
    ],
    vocab: `pencil case|tolltartó|PENSZIL KÉJSZ
nervous|ideges, izgul|NÖRVÖSZ
playground|játszótér, udvar|PLÉJGRÁUND
glasses|szemüveg|GLÁSZIZ
desk|pad, íróasztal|DESZK
drawing|rajzolás|DRÓING`,
},
{
    id: 'lib-a1-weather', level: 'A1', kind: 'Cikk', icon: 'fa-cloud-sun',
    title: 'Four Seasons in Hungary',
    text: `There are four seasons in Hungary: spring, summer, autumn and winter. Every season is different.

In spring the weather is warm, but it is sometimes rainy. The trees are green and there are a lot of flowers. People like walking in the parks. Easter is in spring.

Summer is hot. In July and August it is often thirty degrees or more. Children have got a long holiday from school. A lot of people go to Lake Balaton. They swim, eat ice cream and relax on the beach.

In autumn the weather is cool and windy. The leaves on the trees are red, orange and brown. It is the season of grapes and wine. Children go back to school in September.

Winter is cold. In January it is often below zero. Sometimes there is snow, and children make snowmen. People drink hot tea and stay at home. Christmas is in December, and it is a very important family holiday.

What is your favourite season? Why?`,
    questions: [
        { q: 'How many seasons are there in Hungary?', options: ['Two', 'Three', 'Four'], a: 'Four' },
        { q: 'Where do a lot of people go in summer?', options: ['To the mountains', 'To Lake Balaton', 'To school'], a: 'To Lake Balaton' },
        { q: 'What colour are the leaves in autumn?', options: ['Green and white', 'Red, orange and brown', 'Blue and yellow'], a: 'Red, orange and brown' },
        { q: 'When do children go back to school?', options: ['In September', 'In January', 'In July'], a: 'In September' },
    ],
    vocab: `season|évszak|SZÍZON
spring|tavasz|SZPRING
autumn|ősz|ÓTUM
degree|fok|DIGRÍ
leaf (leaves)|levél (fán)|LÍF (LÍVZ)
grape|szőlő|GRÉJP`,
},
{
    id: 'lib-a1-cafe', level: 'A1', kind: 'Párbeszéd', icon: 'fa-mug-hot',
    title: 'In a Café in London',
    text: `Réka is on holiday in London. It is cold and rainy, so she goes into a small café.

Waiter: Hello! What would you like?
Réka: Hello. A hot chocolate, please.
Waiter: Small, medium or large?
Réka: Large, please. It is very cold today!
Waiter: Yes, it is. Anything to eat?
Réka: Hmm. What is that?
Waiter: That is a scone. It is a small English cake. We eat it with cream and jam.
Réka: OK, one scone, please.
Waiter: Is that to eat here or to take away?
Réka: To eat here, please.
Waiter: That's seven pounds fifty, please.
Réka: Can I pay by card?
Waiter: Yes, of course.

Réka sits at a table by the window. Outside, people walk fast with their umbrellas. The hot chocolate is very good, and the scone is delicious.

A woman at the next table smiles at her. "Is this your first scone?" she asks.

"Yes, it is," says Réka. "It's lovely!"

"Welcome to London!" says the woman.`,
    questions: [
        { q: 'Why does Réka go into the café?', options: ['She is hungry.', 'It is cold and rainy.', 'She has got a meeting.'], a: 'It is cold and rainy.' },
        { q: 'What does she drink?', options: ['A coffee', 'A tea', 'A hot chocolate'], a: 'A hot chocolate' },
        { q: 'What is a scone?', options: ['A small English cake', 'A sandwich', 'A type of tea'], a: 'A small English cake' },
        { q: 'How much does Réka pay?', options: ['£5.50', '£7.50', '£9'], a: '£7.50' },
    ],
    vocab: `waiter|pincér|VÉJTER
medium|közepes|MÍDIUM
large|nagy|LÁRDZS
jam|lekvár|DZSEM
take away|elvitelre|TÉJK EVÉJ
delicious|finom, ízletes|DILISÖSZ`,
},
{
    id: 'lib-a1-sports-day', level: 'A1', kind: 'Történet', icon: 'fa-person-running',
    title: 'Sports Day',
    text: `Today is Sports Day at Dani's school. All the children are on the sports field. The sun is shining and the parents are sitting on the grass.

Dani is nine. He is not very fast, but he loves sport. His best friend, Bence, is very fast. He is the fastest boy in the class.

The first race is the running race. Bence wins, of course! Dani is fourth.

The second race is the egg-and-spoon race. The children run with an egg on a spoon. Bence runs very fast, but his egg falls. Dani walks slowly and carefully. His egg does not fall. He is second!

The last race is the three-legged race. Two children run together, and one leg of each child is tied together. Dani and Bence run together.

"One, two, one, two," says Dani. They are not fast, but they are careful. The other children fall over. Dani and Bence don't fall over. They win!

Dani's mum and dad are very proud. "Two medals!" says his dad. "Fantastic!"

"Slow and careful is good sometimes," says Dani with a smile.`,
    questions: [
        { q: 'Who is the fastest boy in the class?', options: ['Dani', 'Bence', 'Dani\'s dad'], a: 'Bence' },
        { q: 'What happens to Bence in the egg-and-spoon race?', options: ['He wins.', 'His egg falls.', 'He stops.'], a: 'His egg falls.' },
        { q: 'Who wins the three-legged race?', options: ['Dani and Bence', 'Two girls', 'Nobody'], a: 'Dani and Bence' },
        { q: 'How many medals has Dani got?', options: ['One', 'Two', 'Three'], a: 'Two' },
    ],
    vocab: `race|verseny (futó)|RÉJSZ
spoon|kanál|SZPÚN
carefully|óvatosan|KERFULI
tied|össze van kötve|TÁJD
fall over|elesik|FÓL ÓUVER
proud|büszke|PRÁUD`,
},
{
    id: 'lib-a1-doctor', level: 'A1', kind: 'Párbeszéd', icon: 'fa-user-doctor',
    title: 'At the Doctor\'s',
    text: `Ádám is ill. He has got a headache and a sore throat. He goes to the doctor.

Doctor: Good morning. Please sit down. What's the matter?
Ádám: Good morning. I've got a headache and a sore throat.
Doctor: I see. Have you got a temperature?
Ádám: Yes. It's thirty-eight degrees this morning.
Doctor: Open your mouth, please. Say "aaah".
Ádám: Aaah.
Doctor: Hmm. Your throat is very red. You've got a cold. It's not serious.
Ádám: Can I go to work?
Doctor: No, you can't. Stay at home for three days. Drink a lot of water and hot tea with honey. And sleep a lot.
Ádám: Do I need medicine?
Doctor: Yes. Take one of these tablets three times a day, after meals.
Ádám: Thank you, doctor.
Doctor: You're welcome. Get well soon!

Ádám goes home. He makes a cup of tea with honey and lemon. Then he goes to bed with a good book. Three days at home is not so bad!`,
    questions: [
        { q: 'What is wrong with Ádám?', options: ['He has got a stomach ache.', 'He has got a headache and a sore throat.', 'His leg hurts.'], a: 'He has got a headache and a sore throat.' },
        { q: 'What is his temperature?', options: ['36 degrees', '37 degrees', '38 degrees'], a: '38 degrees' },
        { q: 'How many days must he stay at home?', options: ['One', 'Three', 'Seven'], a: 'Three' },
        { q: 'When does he take the tablets?', options: ['Before breakfast', 'After meals', 'At night'], a: 'After meals' },
    ],
    vocab: `headache|fejfájás|HEDÉJK
sore throat|torokfájás|SZÓR SZRÓUT
temperature|láz; hőmérséklet|TEMPRICSER
serious|komoly|SZÍRIÖSZ
honey|méz|HANI
medicine|gyógyszer|MEDSZIN`,
},
{
    id: 'lib-a1-my-job', level: 'A1', kind: 'Bemutatkozás', icon: 'fa-bread-slice',
    title: 'I Am a Baker',
    text: `Hello! My name is Feri. I am forty-two years old and I am a baker. I have got a small bakery in Eger.

My day is different from your day. I get up at two o'clock in the night! I go to the bakery at half past two. It is dark and quiet in the street.

First, I make the bread. I need flour, water, salt and yeast. I make white bread, brown bread and bread rolls. Then I make cakes and pastries. My favourite is the cheese scone. It is very popular.

At six o'clock the shop opens. My wife, Mari, works in the shop. She sells the bread and cakes. A lot of people come before work. They want fresh bread for breakfast.

I finish work at one o'clock in the afternoon. Then I eat lunch and sleep for four hours. In the evening I play with my children and go to bed at nine.

My job is hard, but I love it. The smell of fresh bread in the morning is wonderful!`,
    questions: [
        { q: 'Where is Feri\'s bakery?', options: ['In Eger', 'In Pécs', 'In Budapest'], a: 'In Eger' },
        { q: 'When does Feri get up?', options: ['At two o\'clock in the night', 'At six o\'clock', 'At half past two in the afternoon'], a: 'At two o\'clock in the night' },
        { q: 'Who works in the shop?', options: ['His children', 'His wife', 'His brother'], a: 'His wife' },
        { q: 'What time does the shop open?', options: ['At four', 'At six', 'At eight'], a: 'At six' },
    ],
    vocab: `baker|pék|BÉJKER
bakery|pékség|BÉJKERI
flour|liszt|FLÁUER
yeast|élesztő|JÍSZT
bread roll|zsemle|BRED RÓUL
smell|illat, szag|SZMEL`,
},
{
    id: 'lib-a1-lost-key', level: 'A1', kind: 'Történet', icon: 'fa-key',
    title: 'Where Is My Key?',
    text: `It is eight o'clock in the morning. Bori is late for work. She has got her bag, her phone and her coffee. But where is her key?

"Is it in my bag?" she says. She looks in her bag. There is a wallet, a lipstick, a book and an umbrella. There is no key.

"Is it on the kitchen table?" She looks. There are plates and cups, but there is no key.

"Is it in my coat?" No, it isn't.

"Is it under the sofa?" She looks under the sofa. There is a sock, a pen and a lot of dust. But there is no key!

Bori is angry now. She calls her husband, Levente. "Levi, where is my key? I'm late!"

"Hmm. Look in the fridge," says Levente.

"In the fridge? That's silly!" But she opens the fridge. And there it is! Her key is next to the milk.

"Oh no. Yesterday I had my key and the shopping in my hand…" she says.

Levente laughs. "Have a nice day, Bori!"

Bori runs to the bus stop. She is late, but she is laughing too.`,
    questions: [
        { q: 'Why is Bori in a hurry?', options: ['She is late for work.', 'She is hungry.', 'Her bus is early.'], a: 'She is late for work.' },
        { q: 'What is under the sofa?', options: ['The key', 'A sock, a pen and dust', 'Her phone'], a: 'A sock, a pen and dust' },
        { q: 'Where is the key?', options: ['In her coat', 'In the fridge', 'In her bag'], a: 'In the fridge' },
        { q: 'Who helps her?', options: ['Her husband', 'Her mother', 'Her neighbour'], a: 'Her husband' },
    ],
    vocab: `key|kulcs|KÍ
wallet|pénztárca|VOLIT
lipstick|rúzs|LIPSZTIK
dust|por|DASZT
fridge|hűtő|FRIDZS
silly|butaság, buta|SZILI`,
},
{
    id: 'lib-a1-shopping-clothes', level: 'A1', kind: 'Párbeszéd', icon: 'fa-shirt',
    title: 'A Jacket for Winter',
    text: `Norbi needs a new jacket for winter. His old jacket is too small. He goes to a clothes shop with his girlfriend, Vivi.

Shop assistant: Hello, can I help you?
Norbi: Yes, please. I'm looking for a winter jacket.
Shop assistant: What size are you?
Norbi: Large, I think.
Shop assistant: What colour do you like?
Norbi: Black or dark blue.
Shop assistant: Here is a black jacket. It's very warm.
Norbi: Can I try it on?
Shop assistant: Of course. The changing rooms are over there.

Norbi tries on the jacket.

Vivi: Hmm. It's too big, Norbi. Look at the sleeves!
Norbi: You're right. Have you got this jacket in medium?
Shop assistant: Sorry, not in black. But we have got it in dark blue.
Norbi: OK, the dark blue one, please.

He tries on the dark blue jacket. It is perfect.

Norbi: How much is it?
Shop assistant: It's thirty-two thousand forints. But today there is a sale, so it's twenty-five thousand.
Norbi: Great! I'll take it.

Vivi smiles. "It looks really good on you."`,
    questions: [
        { q: 'Why does Norbi need a new jacket?', options: ['His old jacket is too small.', 'His old jacket is dirty.', 'He has got no jacket.'], a: 'His old jacket is too small.' },
        { q: 'What is the problem with the black jacket?', options: ['It is too big.', 'It is too expensive.', 'It is too small.'], a: 'It is too big.' },
        { q: 'What colour is the new jacket?', options: ['Black', 'Dark blue', 'Grey'], a: 'Dark blue' },
        { q: 'How much does Norbi pay?', options: ['32,000 forints', '25,000 forints', '20,000 forints'], a: '25,000 forints' },
    ],
    vocab: `jacket|dzseki, kabát|DZSEKIT
size|méret|SZÁJZ
try on|felpróbál|TRÁJ ON
changing room|próbafülke|CSÉJNDZSING RÚM
sleeve|ujj (ruháé)|SZLÍV
sale|kiárusítás, akció|SZÉJL`,
},
{
    id: 'lib-a1-grandpa-garden', level: 'A1', kind: 'Történet', icon: 'fa-seedling',
    title: 'Grandpa\'s Vegetables',
    text: `My grandpa is eighty years old, but he is very active. He lives in a village near Kecskemét. He has got a big garden behind his house.

In his garden there are a lot of vegetables: tomatoes, peppers, carrots, beans and potatoes. There are also two cherry trees and an old walnut tree.

Every summer I visit Grandpa for two weeks. We get up early, at six o'clock, because it is cool in the morning. We water the plants together. Grandpa says, "Plants are like people. They need water, sun and love."

At eleven o'clock it is very hot, so we sit under the walnut tree. Grandpa tells me stories about his life. When he was young, he was a train driver!

In the afternoon we pick tomatoes and peppers. Grandma makes lecsó for dinner. It is my favourite food.

In the evening we sit in the garden and look at the stars. There are a lot of stars in the village. In the city I can't see them.

I love summer at Grandpa's house.`,
    questions: [
        { q: 'Where does Grandpa live?', options: ['In Kecskemét', 'In a village near Kecskemét', 'In Budapest'], a: 'In a village near Kecskemét' },
        { q: 'Why do they get up early?', options: ['It is cool in the morning.', 'Grandpa goes to work.', 'The bus leaves early.'], a: 'It is cool in the morning.' },
        { q: 'What was Grandpa\'s job?', options: ['Farmer', 'Teacher', 'Train driver'], a: 'Train driver' },
        { q: 'What can the writer see in the village at night?', options: ['A lot of stars', 'A lot of cars', 'The city lights'], a: 'A lot of stars' },
    ],
    vocab: `active|aktív, tevékeny|EKTIV
pepper|paprika; bors|PEPER
bean|bab|BÍN
walnut|dió|VÓLNAT
water (the plants)|megöntöz|VÓTER
pick|szed, leszed|PIK`,
},
{
    id: 'lib-a1-bus-driver', level: 'A1', kind: 'Történet', icon: 'fa-bus',
    title: 'The Number 7 Bus',
    text: `Jóska is a bus driver. He drives the number 7 bus in Debrecen. He works from Monday to Friday.

Every day he sees the same people. At seven o'clock a young woman gets on. She is a nurse. She always says, "Good morning, Jóska!" At eight o'clock there are a lot of children with school bags. They are very loud, but Jóska likes them.

At ten o'clock an old man gets on with a small dog. The dog's name is Pötyi. The old man goes to the park every day. Pötyi sits on his knee and looks out of the window.

One day the old man is not on the bus. The next day he is not there again. Jóska is worried.

On Friday the old man is at the bus stop again. He has got a bandage on his arm.

"Hello! Where are you this week?" asks Jóska.

"I'm OK, I fell in the kitchen," says the old man. "But Pötyi wants to go to the park. And I want to see my favourite bus driver!"

Jóska laughs. "Welcome back! Sit down, please."`,
    questions: [
        { q: 'Where does Jóska work?', options: ['In Debrecen', 'In Győr', 'In Budapest'], a: 'In Debrecen' },
        { q: 'Who gets on at seven o\'clock?', options: ['A nurse', 'An old man', 'Children'], a: 'A nurse' },
        { q: 'Why is Jóska worried?', options: ['The bus is late.', 'The old man is not on the bus.', 'The dog is ill.'], a: 'The old man is not on the bus.' },
        { q: 'What happened to the old man?', options: ['He was on holiday.', 'He fell in the kitchen.', 'He lost his dog.'], a: 'He fell in the kitchen.' },
    ],
    vocab: `driver|sofőr, vezető|DRÁJVER
nurse|ápoló(nő)|NÖRSZ
knee|térd|NÍ
worried|aggódó, aggódik|VÁRID
bandage|kötés (sebre)|BENDIDZS
arm|kar|ÁRM`,
},
{
    id: 'lib-a1-pen-friend', level: 'A1', kind: 'E-mail', icon: 'fa-envelope',
    title: 'An Email from Canada',
    text: `Hi Dorka,

My name is Emily and I am your new pen friend. I am fourteen years old and I live in Toronto, in Canada.

I live with my mum, my dad and my two brothers, Jack and Ryan. Jack is sixteen and Ryan is eleven. We have got a big house and a garden. We have got a dog, too. His name is Biscuit and he is very funny.

My school is near my house, so I walk to school every day. My favourite subjects are art and biology. I don't like maths – it is very difficult for me!

In my free time I play ice hockey. It is very popular in Canada. In winter it is very cold here, sometimes minus twenty degrees! I also like reading and making videos.

What about you? What do you like doing? Is Hungary cold in winter? What is your favourite food? My favourite food is pancakes with maple syrup.

Please write soon!

Best wishes,
Emily`,
    questions: [
        { q: 'Where does Emily live?', options: ['In the USA', 'In Canada', 'In England'], a: 'In Canada' },
        { q: 'How many brothers has she got?', options: ['One', 'Two', 'Three'], a: 'Two' },
        { q: 'Which subject doesn\'t she like?', options: ['Art', 'Biology', 'Maths'], a: 'Maths' },
        { q: 'What sport does Emily play?', options: ['Football', 'Ice hockey', 'Tennis'], a: 'Ice hockey' },
    ],
    vocab: `pen friend|levelezőtárs|PEN FREND
subject|tantárgy|SZABDZSEKT
difficult|nehéz (bonyolult)|DIFIKALT
ice hockey|jégkorong|ÁJSZ HOKI
pancake|palacsinta|PENKÉJK
maple syrup|juharszirup|MÉJPL SZIRAP`,
},
{
    id: 'lib-a1-supermarket', level: 'A1', kind: 'Történet', icon: 'fa-cart-shopping',
    title: 'Dinner for Six',
    text: `It is Friday afternoon. Tomi's friends are coming for dinner at seven o'clock. There are six people. Tomi wants to make spaghetti.

He goes to the supermarket. He has got a shopping list: spaghetti, tomatoes, onions, garlic, cheese, and a cake for dessert.

The supermarket is very busy. There are a lot of people. Tomi takes a trolley.

First he finds the spaghetti. Then he goes to the vegetables. He takes six tomatoes, two onions and some garlic. The cheese is next to the milk. He takes a big piece of parmesan.

Then he looks for the cakes. Oh no! There are no cakes. It is Friday afternoon, and all the cakes are sold out.

"What can I do?" thinks Tomi. Then he sees strawberries and cream. "Perfect! Strawberries and cream is an easy dessert."

At the checkout he pays twelve thousand forints. Then he goes home and starts cooking.

At seven o'clock his friends arrive. The spaghetti is delicious and everybody loves the strawberries. "This is better than cake!" says his friend Kinga.`,
    questions: [
        { q: 'How many people are at the dinner?', options: ['Four', 'Six', 'Eight'], a: 'Six' },
        { q: 'What does Tomi want to cook?', options: ['Pizza', 'Soup', 'Spaghetti'], a: 'Spaghetti' },
        { q: 'What is the problem in the supermarket?', options: ['There are no cakes.', 'There is no cheese.', 'It is closed.'], a: 'There are no cakes.' },
        { q: 'What is the dessert?', options: ['Ice cream', 'Strawberries and cream', 'Chocolate cake'], a: 'Strawberries and cream' },
    ],
    vocab: `shopping list|bevásárlólista|SOPING LISZT
garlic|fokhagyma|GÁRLIK
dessert|desszert|DIZÖRT
trolley|bevásárlókocsi|TROLI
sold out|elfogyott|SZÓULD ÁUT
checkout|pénztár (boltban)|CSEKÁUT`,
},
{
    id: 'lib-a1-hobbies', level: 'A1', kind: 'Cikk', icon: 'fa-guitar',
    title: 'What Do You Do in Your Free Time?',
    text: `We asked four people about their hobbies.

Petra, 16: "I love music. I play the guitar every day after school. I am in a band with three friends. We play rock music. On Saturdays we practise in my friend's garage. His parents are very patient!"

Mr Balogh, 67: "I'm retired, so I have got a lot of free time. I go fishing three times a week. I sit by the lake and wait. Sometimes I catch a big fish, sometimes nothing. But it is always relaxing."

Laura, 29: "I work in an office all day, so in the evening I need exercise. I go to a dance class on Tuesdays and Thursdays. It's salsa. It's fun and I meet new people there."

Kristóf, 10: "I like building things with LEGO. I have got a lot of LEGO boxes. Now I am building a big castle with my dad. It has got four towers and a bridge!"

And you? What do you do in your free time?`,
    questions: [
        { q: 'What does Petra play?', options: ['The piano', 'The guitar', 'The drums'], a: 'The guitar' },
        { q: 'How often does Mr Balogh go fishing?', options: ['Every day', 'Three times a week', 'Once a month'], a: 'Three times a week' },
        { q: 'Why does Laura go to a dance class?', options: ['She needs exercise after work.', 'She is a dance teacher.', 'Her friends want it.'], a: 'She needs exercise after work.' },
        { q: 'What is Kristóf building?', options: ['A car', 'A ship', 'A castle'], a: 'A castle' },
    ],
    vocab: `free time|szabadidő|FRÍ TÁJM
practise|gyakorol|PREKTISZ
patient|türelmes|PÉJSENT
retired|nyugdíjas|RITÁJERD
relaxing|pihentető|RILEKSZING
castle|vár, kastély|KÁSZL`,
},
{
    id: 'lib-a1-train-ticket', level: 'A1', kind: 'Párbeszéd', icon: 'fa-ticket',
    title: 'A Ticket to Brighton',
    text: `Ákos is in London. He wants to visit Brighton, a town by the sea. He goes to the ticket office at Victoria Station.

Ákos: Hello. A ticket to Brighton, please.
Clerk: Single or return?
Ákos: Return, please. I want to come back this evening.
Clerk: OK. That's twenty-nine pounds.
Ákos: What time is the next train?
Clerk: At ten fifteen. It's from platform twelve.
Ákos: How long is the journey?
Clerk: About one hour.
Ákos: And what time is the last train back from Brighton?
Clerk: At eleven thirty in the evening.
Ákos: Great. Here you are.
Clerk: Thank you. Here's your ticket and your change. Have a nice day!

Ákos goes to platform twelve. He buys a coffee and a newspaper. The train leaves at ten fifteen. At eleven fifteen he is in Brighton. The sun is shining and the sea is blue. He walks on the beach and eats fish and chips. It is a perfect day.`,
    questions: [
        { q: 'What kind of ticket does Ákos buy?', options: ['A single ticket', 'A return ticket', 'A weekly ticket'], a: 'A return ticket' },
        { q: 'Which platform is the train from?', options: ['Platform 2', 'Platform 10', 'Platform 12'], a: 'Platform 12' },
        { q: 'How long is the journey?', options: ['About thirty minutes', 'About one hour', 'About two hours'], a: 'About one hour' },
        { q: 'What does Ákos eat in Brighton?', options: ['Pizza', 'Fish and chips', 'A sandwich'], a: 'Fish and chips' },
    ],
    vocab: `ticket office|jegypénztár|TIKIT OFISZ
single|egy útra szóló (jegy)|SZINGL
return|retúr (jegy)|RITÖRN
platform|vágány, peron|PLETFÓRM
change|visszajáró|CSÉJNDZS
beach|strand, tengerpart|BÍCS`,
},
{
    id: 'lib-a1-twins', level: 'A1', kind: 'Történet', icon: 'fa-people-arrows',
    title: 'Two Sisters, Two Worlds',
    text: `Klára and Kitti are twins. They are twenty years old. They look the same: they have got long dark hair, brown eyes and a small nose. But they are very different.

Klára is quiet. She likes books, museums and classical music. She studies medicine at the university in Pécs. She gets up early and goes to bed at ten o'clock. Her room is always tidy.

Kitti is very loud and funny. She loves parties, pop music and dancing. She is a hairdresser in Budapest. She gets up late and goes to bed after midnight. Her room is never tidy!

Klára likes tea. Kitti likes coffee. Klára has got a cat. Kitti has got a parrot that can say "Hello, darling!"

But the sisters love each other very much. They talk on the phone every evening. Once a month Kitti visits Klára in Pécs, or Klára visits Kitti in Budapest.

Sometimes they play a game. Klára wears Kitti's clothes and Kitti wears Klára's clothes. Their friends never know who is who!`,
    questions: [
        { q: 'How old are the twins?', options: ['Eighteen', 'Twenty', 'Twenty-two'], a: 'Twenty' },
        { q: 'What does Klára study?', options: ['Music', 'Medicine', 'Art'], a: 'Medicine' },
        { q: 'What is Kitti\'s job?', options: ['Doctor', 'Teacher', 'Hairdresser'], a: 'Hairdresser' },
        { q: 'What can Kitti\'s parrot say?', options: ['"Good morning!"', '"Hello, darling!"', '"I love you!"'], a: '"Hello, darling!"' },
    ],
    vocab: `twins|ikrek|TVINZ
the same|ugyanolyan|DZSÖ SZÉJM
tidy|rendes, rendezett|TÁJDI
hairdresser|fodrász|HERDRESZER
parrot|papagáj|PEROT
each other|egymást|ÍCS ADZSER`,
},
{
    id: 'lib-a1-restaurant', level: 'A1', kind: 'Párbeszéd', icon: 'fa-utensils',
    title: 'A Table for Two',
    text: `Gergő and Hanna are at a restaurant. It is Hanna's birthday.

Waitress: Good evening. Have you got a reservation?
Gergő: Yes. A table for two, for Gergő Szabó.
Waitress: Ah, yes. Please follow me. Here is the menu.
Hanna: Thank you.

(Five minutes later)

Waitress: Are you ready to order?
Hanna: Yes. For starter, I'd like the mushroom soup, please.
Gergő: And I'd like the salad.
Waitress: And for the main course?
Hanna: The chicken with rice, please.
Gergő: I'd like the fish with potatoes.
Waitress: And to drink?
Gergő: A bottle of water and two glasses of red wine, please.

(Later)

Waitress: Is everything OK?
Hanna: Yes, the food is delicious, thank you!
Waitress: Would you like a dessert?
Gergő: Yes… one chocolate cake, please. With a candle. It's my girlfriend's birthday.

The waitress brings the cake with a candle. All the waiters sing "Happy Birthday". Hanna is red, but she is very happy.`,
    questions: [
        { q: 'Why are Gergő and Hanna at the restaurant?', options: ['It is Gergő\'s birthday.', 'It is Hanna\'s birthday.', 'It is their wedding day.'], a: 'It is Hanna\'s birthday.' },
        { q: 'What does Hanna have for the main course?', options: ['Fish with potatoes', 'Chicken with rice', 'Mushroom soup'], a: 'Chicken with rice' },
        { q: 'What do they drink?', options: ['Beer and water', 'Water and red wine', 'Cola'], a: 'Water and red wine' },
        { q: 'What do the waiters do?', options: ['They dance.', 'They sing "Happy Birthday".', 'They give her flowers.'], a: 'They sing "Happy Birthday".' },
    ],
    vocab: `reservation|foglalás|REZERVÉJSÖN
menu|étlap|MENJÚ
order|rendel|ÓRDER
starter|előétel|SZTÁRTER
main course|főétel|MÉJN KÓRSZ
candle|gyertya|KENDL`,
},
{
    id: 'lib-a1-cleaning-day', level: 'A1', kind: 'Történet', icon: 'fa-broom',
    title: 'Cleaning Day',
    text: `It is Saturday. In the Fehér family, Saturday is cleaning day. Everybody has got a job.

Dad cleans the kitchen. He washes the dishes, cleans the cooker and takes out the rubbish. He does not like cleaning, so he listens to the radio and sings.

Mum cleans the bathroom. It is a hard job, but she is very quick.

Sára is twelve. She vacuums the living room and the bedrooms. She also waters the plants.

Marci is eight. His job is easy: he cleans his room and feeds the fish. But Marci is not in his room. Where is he?

Mum looks for him. Marci is in the garden. He is playing with the neighbour's dog.

"Marci! What about your room?" says Mum.

"Sorry, Mum! I'm coming!"

His room is a mess. There are toys, books and clothes on the floor. It takes him one hour!

At twelve o'clock the house is clean. Dad makes pancakes for lunch. "Good work, everybody," he says. "Now the house is clean… until next Saturday!"`,
    questions: [
        { q: 'Who cleans the kitchen?', options: ['Mum', 'Dad', 'Sára'], a: 'Dad' },
        { q: 'What does Sára do?', options: ['She cleans the bathroom.', 'She vacuums and waters the plants.', 'She feeds the fish.'], a: 'She vacuums and waters the plants.' },
        { q: 'Where is Marci?', options: ['In his room', 'In the garden', 'At school'], a: 'In the garden' },
        { q: 'What do they have for lunch?', options: ['Pizza', 'Soup', 'Pancakes'], a: 'Pancakes' },
    ],
    vocab: `wash the dishes|elmosogat|VOS DZSÖ DISIZ
rubbish|szemét|RABIS
vacuum|porszívóz|VEKJÚM
feed|etet|FÍD
neighbour|szomszéd|NÉJBÖR
mess|rendetlenség|MESZ`,
},
{
    id: 'lib-a1-holiday-postcard', level: 'A1', kind: 'Képeslap', icon: 'fa-umbrella-beach',
    title: 'A Postcard from Croatia',
    text: `Dear Grandma and Grandpa,

Greetings from Croatia! We are in a small town by the sea. The weather is beautiful – it is sunny and hot every day. The sea is warm and very clean.

Our apartment is near the beach. It has got a balcony, and in the morning we have breakfast there. We can see the sea and the boats.

Every day we swim and play on the beach. Dad reads books under an umbrella. Mum takes a lot of photos. My little sister, Emma, collects shells. She has got a hundred shells now!

Yesterday we were on a boat trip. We saw dolphins! There were five dolphins next to our boat. It was amazing.

In the evening we walk in the old town and eat ice cream. My favourite is lemon ice cream.

We are coming home on Saturday. See you soon!

Lots of love,
Bálint`,
    questions: [
        { q: 'Where is the family?', options: ['In Italy', 'In Croatia', 'In Greece'], a: 'In Croatia' },
        { q: 'Where do they have breakfast?', options: ['On the balcony', 'In a café', 'On the beach'], a: 'On the balcony' },
        { q: 'What does Emma collect?', options: ['Stones', 'Shells', 'Postcards'], a: 'Shells' },
        { q: 'What did they see on the boat trip?', options: ['Whales', 'Dolphins', 'Sharks'], a: 'Dolphins' },
    ],
    vocab: `greetings|üdvözlet|GRÍTINGZ
balcony|erkély|BELKONI
collect|gyűjt|KOLEKT
shell|kagyló(héj)|SEL
boat trip|hajókirándulás|BÓUT TRIP
amazing|csodálatos, elképesztő|EMÉJZING`,
},
{
    id: 'lib-a1-new-neighbour', level: 'A1', kind: 'Történet', icon: 'fa-door-open',
    title: 'The New Neighbour',
    text: `There is a new family in the flat next to Ilona's. Ilona is curious. Who are they?

On Sunday she hears a knock at the door. It is a young woman with a little boy.

"Hello! I'm Yuki, and this is my son, Kenji. We are your new neighbours."

"Hello! I'm Ilona. Nice to meet you. Please come in!"

Yuki is from Japan. Her husband works for a car company in Hungary. They are in Hungary for three years. Yuki speaks English, but she does not speak Hungarian.

"Hungarian is very difficult!" she says.

"Yes, it is," laughs Ilona. "But I can help you. And can you teach me some Japanese?"

"Of course!"

Now Ilona and Yuki meet every Wednesday. Ilona teaches Yuki Hungarian words: kenyér, víz, köszönöm. Yuki teaches Ilona Japanese words: pan, mizu, arigatō. They drink tea and eat cake, and Kenji plays with Ilona's old toys.

Ilona is seventy, and her children live far away. Now she has got a new friend – and a new "grandson".`,
    questions: [
        { q: 'Where is Yuki from?', options: ['China', 'Japan', 'Korea'], a: 'Japan' },
        { q: 'Why is Yuki\'s family in Hungary?', options: ['Her husband works for a car company.', 'They are on holiday.', 'Yuki is a student.'], a: 'Her husband works for a car company.' },
        { q: 'When do Ilona and Yuki meet?', options: ['Every Monday', 'Every Wednesday', 'Every Sunday'], a: 'Every Wednesday' },
        { q: 'What does "arigatō" mean?', options: ['Bread', 'Water', 'Thank you'], a: 'Thank you' },
    ],
    vocab: `curious|kíváncsi|KJÚRIÖSZ
knock|kopogás|NOK
company|cég|KAMPÖNI
teach|tanít|TÍCS
toy|játék (tárgy)|TOJ
grandson|unoka (fiú)|GRENDSZAN`,
},
{
    id: 'lib-a1-morning-routine', level: 'A1', kind: 'Cikk', icon: 'fa-sun',
    title: 'Good Morning, Good Day',
    text: `How do you start your day? A good morning can make a good day. Here are some simple ideas.

Get up at the same time every day. Your body likes a routine. Don't stay in bed with your phone. Open the window and let the fresh air in.

Drink a glass of water. You don't drink anything at night, so your body needs water in the morning.

Move a little. You don't need a gym. Five minutes of stretching or a short walk is enough.

Eat a good breakfast. Eggs, bread, yoghurt, fruit or porridge are good. Don't eat only a biscuit with your coffee!

Plan your day. Write three important things on a piece of paper. What do you want to do today?

Smile! Say "good morning" to your family, your neighbours or the people on the bus. It's free, and it makes people happy.

Try these ideas for one week. Do you feel better?`,
    questions: [
        { q: 'Why is it good to get up at the same time every day?', options: ['Because your body likes a routine', 'Because the bus is early', 'Because it is cheaper'], a: 'Because your body likes a routine' },
        { q: 'Why does your body need water in the morning?', options: ['Because you don\'t drink at night', 'Because you are hot', 'Because coffee is bad'], a: 'Because you don\'t drink at night' },
        { q: 'How much exercise is enough in the morning?', options: ['One hour in the gym', 'Five minutes of stretching or a short walk', 'A long run'], a: 'Five minutes of stretching or a short walk' },
        { q: 'How many important things should you write down?', options: ['One', 'Three', 'Ten'], a: 'Three' },
    ],
    vocab: `routine|napirend, rutin|RÚTÍN
fresh air|friss levegő|FRES ER
gym|edzőterem|DZSIM
stretching|nyújtás|SZTRECSING
porridge|zabkása|PORIDZS
biscuit|keksz|BISZKIT`,
},
{
    id: 'lib-a1-zoo', level: 'A1', kind: 'Történet', icon: 'fa-hippo',
    title: 'A Day at the Zoo',
    text: `Today Mrs Nagy's class is at the zoo in Budapest. There are twenty-four children and two teachers.

First they see the elephants. The elephants are very big and grey. One elephant is taking a shower with its trunk! The children laugh.

Then they go to the monkeys. The monkeys are very funny. They jump and play and eat bananas. A small monkey looks at Gergő and makes a funny face. Gergő makes a funny face too.

At twelve o'clock they have lunch in the park. Everybody has got sandwiches and fruit.

After lunch they see the lions. The lions are sleeping in the sun. "They are lazy," says Zsófi.

"No," says Mrs Nagy. "Lions sleep about twenty hours a day. It's normal."

The last animals are the giraffes. They have got very long necks. A giraffe eats leaves from a tall tree.

At three o'clock the children go back to school on the bus. They are tired, and some of them are sleeping – like the lions!`,
    questions: [
        { q: 'How many children are at the zoo?', options: ['Twenty', 'Twenty-four', 'Thirty'], a: 'Twenty-four' },
        { q: 'What is the elephant doing?', options: ['Eating', 'Sleeping', 'Taking a shower'], a: 'Taking a shower' },
        { q: 'How many hours a day do lions sleep?', options: ['About ten', 'About fifteen', 'About twenty'], a: 'About twenty' },
        { q: 'What do the giraffes eat?', options: ['Bananas', 'Leaves', 'Grass'], a: 'Leaves' },
    ],
    vocab: `elephant|elefánt|ELEFÁNT
trunk|ormány; csomagtartó|TRANK
monkey|majom|MANKI
lion|oroszlán|LÁJON
lazy|lusta|LÉJZI
neck|nyak|NEK`,
},
{
    id: 'lib-a1-phone-call', level: 'A1', kind: 'Párbeszéd', icon: 'fa-phone',
    title: 'Can You Come on Saturday?',
    text: `Fanni: Hi, Luca! It's Fanni.
Luca: Hi, Fanni! How are you?
Fanni: I'm fine, thanks. Listen, are you free on Saturday?
Luca: Saturday? Hmm, in the morning I've got a piano lesson. But I'm free in the afternoon. Why?
Fanni: It's my sister's wedding on Sunday, and on Saturday afternoon we are making decorations. Flowers, cards, things like that. Can you help us?
Luca: Of course! I love making things. What time?
Fanni: At two o'clock, at my house.
Luca: Where is your house? I don't remember.
Fanni: It's in Rózsa Street, number 15. It's near the swimming pool.
Luca: Oh yes, I know. Can I bring something?
Fanni: Yes, please – some scissors and some glue.
Luca: No problem. And can my brother come too? He's very good at art.
Fanni: Great idea! See you on Saturday at two!
Luca: Bye, Fanni!`,
    questions: [
        { q: 'What does Luca do on Saturday morning?', options: ['She goes swimming.', 'She has a piano lesson.', 'She works.'], a: 'She has a piano lesson.' },
        { q: 'Why does Fanni need help?', options: ['For her birthday party', 'To make decorations for a wedding', 'To clean the house'], a: 'To make decorations for a wedding' },
        { q: 'Where is Fanni\'s house?', options: ['Near the school', 'Near the swimming pool', 'Near the station'], a: 'Near the swimming pool' },
        { q: 'What does Luca bring?', options: ['Flowers and cards', 'Scissors and glue', 'A cake'], a: 'Scissors and glue' },
    ],
    vocab: `free|szabad; ingyenes|FRÍ
wedding|esküvő|VEDING
decoration|díszítés, dekoráció|DEKORÉJSÖN
remember|emlékszik|RIMEMBER
scissors|olló|SZIZÖRZ
glue|ragasztó|GLÚ`,
},
{
    id: 'lib-a1-robot', level: 'A1', kind: 'Történet', icon: 'fa-robot',
    title: 'Robi the Robot',
    text: `Professor Kovács has got a new robot. Its name is Robi. Robi can cook, clean and wash the clothes. It can speak English, Hungarian and German. It is a very clever robot.

On Monday Robi cleans the house. The house is very clean – but Robi puts the professor's books in the rubbish bin!

"No, Robi! Books are not rubbish!"

On Tuesday Robi cooks dinner. The soup looks very nice. But there is a lot of salt in it – a whole kilo!

"No, Robi! That is too much salt!"

On Wednesday Robi washes the clothes. Now the professor's white shirts are pink.

"Oh, Robi…"

On Thursday the professor is ill. He has got a cold and he stays in bed. Robi brings him hot tea with lemon. It reads him the newspaper. It plays his favourite music. In the evening it says, "Good night, Professor. Sleep well."

On Friday the professor is better. "Robi," he says, "you are not a very good cook. But you are a very good friend."

Robi's lights go pink. Maybe robots can be happy too.`,
    questions: [
        { q: 'How many languages can Robi speak?', options: ['Two', 'Three', 'Four'], a: 'Three' },
        { q: 'What is wrong with the soup?', options: ['It is cold.', 'There is too much salt in it.', 'It is pink.'], a: 'There is too much salt in it.' },
        { q: 'What happens to the white shirts?', options: ['They are pink now.', 'They are in the bin.', 'They are very clean.'], a: 'They are pink now.' },
        { q: 'What does Robi do on Thursday?', options: ['It cooks soup.', 'It looks after the professor.', 'It goes shopping.'], a: 'It looks after the professor.' },
    ],
    vocab: `clever|okos|KLEVER
rubbish bin|szemetes|RABIS BIN
salt|só|SZÓLT
whole|egész|HÓUL
newspaper|újság|NJÚZPÉJPER
maybe|talán|MÉJBI`,
},
];
