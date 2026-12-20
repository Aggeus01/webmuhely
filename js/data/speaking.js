// Beszedgyakorlo kozpont adatai: sajat, eredeti tartalom (temak, kepek emojibol, szerepjatekok, gyors kerdesek).

// vizsgaszeru temak szintenkent: [tema, magyar cim, kerdesek...]
export const TALK_TOPICS = {
    A1: [
        ['Myself', 'Bemutatkozás', 'What is your name and where are you from?', 'How old are you?', 'What do you do?', 'What do you like doing at the weekend?'],
        ['My family', 'A családom', 'Tell me about your family.', 'Do you have brothers or sisters?', 'What does your mother do?', 'Who do you live with?'],
        ['My home', 'Az otthonom', 'Where do you live?', 'Describe your flat or house.', 'What is your favourite room? Why?', 'What is in your kitchen?'],
        ['Food', 'Ételek', 'What do you usually eat for breakfast?', 'What is your favourite food?', 'Can you cook?', 'What do you drink in the morning?'],
        ['My day', 'Egy napom', 'What time do you get up?', 'What do you do in the morning?', 'What do you do in the evening?', 'When do you go to bed?'],
        ['Shopping', 'Vásárlás', 'Where do you buy food?', 'What did you buy last week?', 'Do you like shopping for clothes?', 'How much is a coffee in your town?'],
    ],
    A2: [
        ['Free time', 'Szabadidő', 'What do you do in your free time?', 'How often do you do sport?', 'What did you do last weekend?', 'What would you like to try?'],
        ['Holidays', 'Nyaralás', 'Where did you go on your last holiday?', 'Do you prefer the sea or the mountains? Why?', 'What do you usually pack?', 'Where would you like to travel next?'],
        ['Work and school', 'Munka, iskola', 'What do you do every day at work or school?', 'What do you like about it?', 'What is difficult for you?', 'How do you get there?'],
        ['My town', 'A városom', 'Describe your town.', 'What can tourists do there?', 'What is missing from your town?', 'Would you like to live somewhere else?'],
        ['Weather and seasons', 'Időjárás, évszakok', 'What is your favourite season? Why?', 'What do you do when it rains?', 'What was the weather like yesterday?', 'Is the weather changing where you live?'],
        ['Friends', 'Barátok', 'Tell me about your best friend.', 'How did you meet?', 'What do you do together?', 'What makes a good friend?'],
    ],
    B1: [
        ['Technology', 'Technológia', 'How much time do you spend on your phone every day?', 'What are the advantages of social media?', 'What are the dangers?', 'Could you live without the internet for a week?'],
        ['Health', 'Egészség', 'What do you do to stay healthy?', 'Is it easy to eat healthily in your country?', 'How important is sleep?', 'What advice would you give to someone who is always tired?'],
        ['Environment', 'Környezet', 'What do you do to protect the environment?', 'Is recycling popular where you live?', 'Should cars be banned from city centres?', 'What will our cities look like in 30 years?'],
        ['Learning languages', 'Nyelvtanulás', 'Why are you learning English?', 'What is the most difficult part for you?', 'What is the best way to learn new words?', 'Should children start learning languages early?'],
        ['Travel', 'Utazás', 'What was the best trip of your life?', 'Do you prefer travelling alone or with others?', 'What can go wrong on a holiday?', 'Is it better to plan everything or be spontaneous?'],
        ['Jobs', 'Munka világa', 'What makes a job a good job?', 'Would you prefer a high salary or more free time?', 'Is working from home a good idea?', 'What job would you like to do in ten years?'],
    ],
    B2: [
        ['Work-life balance', 'Munka és magánélet', 'Do people work too much nowadays?', 'How can companies help their employees avoid stress?', 'Is a four-day working week realistic?', 'What would you change about the way people work?'],
        ['Education', 'Oktatás', 'What makes a good teacher?', 'Should university be free for everyone?', 'Is online learning as effective as classroom learning?', 'What skills will young people need in the future?'],
        ['Consumerism', 'Fogyasztói társadalom', 'Do we buy too many things?', 'How does advertising influence young people?', 'Is second-hand shopping the future?', 'What was the last thing you bought that you did not need?'],
        ['Cities vs countryside', 'Város vagy vidék', 'What are the pros and cons of living in a big city?', 'Why do many young people leave villages?', 'How could life in the countryside be made more attractive?', 'Where would you like to live when you are older?'],
        ['Media and news', 'Média, hírek', 'Where do you get your news from?', 'How can we recognise fake news?', 'Should social media companies control what people post?', 'Is traditional TV dying?'],
        ['Tourism', 'Turizmus', 'Is mass tourism a problem?', 'How can tourism help local communities?', 'Should popular cities limit the number of visitors?', 'What is responsible travel?'],
    ],
    C1: [
        ['Artificial intelligence', 'Mesterséges intelligencia', 'In what ways could AI change the job market?', 'Should there be strict rules for AI?', 'Can a machine ever be creative?', 'What are the ethical risks of AI in education?'],
        ['Ageing society', 'Idősödő társadalom', 'What challenges does an ageing population bring?', 'Should the retirement age be raised?', 'How can older people stay active in society?', 'Whose responsibility is it to care for the elderly?'],
        ['Success and happiness', 'Siker és boldogság', 'Is success the same as happiness?', 'Does money buy happiness to some extent?', 'How has the idea of success changed over generations?', 'What role does luck play in success?'],
        ['Globalisation', 'Globalizáció', 'Has globalisation done more good than harm?', 'Is local culture disappearing?', 'How does global trade affect small businesses?', 'What would a less globalised world look like?'],
        ['Privacy', 'Magánszféra', 'Are we giving away too much personal data?', 'Is surveillance justified for public safety?', 'Should children have smartphones?', 'How can individuals protect their privacy online?'],
        ['Science and responsibility', 'Tudomány és felelősség', 'Should scientists be responsible for how their discoveries are used?', 'Is space exploration worth the money?', 'How should governments fund research?', 'What scientific breakthrough do you hope to see?'],
    ],
};

// kepleiras emojikbol: [jelenet, cim, segito szavak]
export const SCENES = [
    ['🏖️ ☀️ 👨‍👩‍👧 🍦 🌊 ⛱️', 'A tengerparton', 'beach, sunny, family, ice cream, waves, umbrella, relax'],
    ['🏙️ 🚗 🚕 🚦 🚶‍♀️ ☔', 'Esős nap a városban', 'traffic, rain, umbrella, taxi, crossing, busy, in a hurry'],
    ['🍳 🥞 ☕ 👩‍🍳 🕖', 'Reggeli a konyhában', 'breakfast, pancakes, coffee, cooking, early morning'],
    ['🏔️ ⛷️ ❄️ 🧣 ☕ 🏠', 'Téli kirándulás', 'mountains, skiing, snow, scarf, hot drink, cabin'],
    ['🎂 🎈 🎁 👧 👦 🎉', 'Születésnapi buli', 'birthday, party, balloons, presents, celebrate, cake'],
    ['🏥 🤒 👨‍⚕️ 💊 🛏️', 'Orvosnál', 'doctor, ill, fever, medicine, hospital bed, check-up'],
    ['✈️ 🧳 🛂 ⏰ 😟', 'A reptéren', 'airport, luggage, passport control, delay, worried'],
    ['🛒 🍎 🥖 🧀 💳 🧾', 'Bevásárlás', 'supermarket, fruit, bread, cheese, pay by card, receipt'],
    ['🏕️ 🔥 🌲 🌙 🎸 🌭', 'Kemping este', 'camping, campfire, forest, night, guitar, sausages'],
    ['💻 👩‍💼 📊 ☕ 📞 🗓️', 'Az irodában', 'office, laptop, presentation, meeting, phone call, busy schedule'],
    ['🚲 🌳 🐕 🧒 🌷 ☀️', 'Vasárnap a parkban', 'cycling, park, dog, children, flowers, sunny afternoon'],
    ['🎭 🎟️ 👫 🍿 🎬', 'Este moziban vagy színházban', 'tickets, cinema, theatre, couple, popcorn, film'],
    ['🏋️ 🏃‍♂️ 💦 🎧 🕕', 'Edzőteremben', 'gym, running machine, sweating, headphones, workout'],
    ['🚂 🌄 📖 🎒 🥪', 'Vonatút', 'train journey, landscape, reading, backpack, sandwich'],
    ['🌧️ 🏠 🛋️ 📺 🍵 🐈', 'Lusta esős délután', 'rainy afternoon, sofa, TV, tea, cat, cosy'],
    ['🎓 👨‍👩‍👦 📸 🎉 🏫', 'Diplomaosztó', 'graduation, proud parents, photos, ceremony, university'],
    ['🚧 🚗 🚗 🚗 😠 ⏱️', 'Dugó', 'traffic jam, road works, angry drivers, late for work'],
    ['🌍 ♻️ 🧤 🗑️ 👩‍👧‍👦', 'Szemétszedés', 'volunteers, rubbish, recycling, gloves, environment'],
];

// szerepjatekok az AI-val: [id, cim, szint, AI szerepe, a te szereped / celod, nyito mondat, hasznos kifejezesek]
export const ROLEPLAYS = [
    ['cafe', 'Rendelés egy kávézóban', 'A1', 'a friendly waiter in a London café', 'Rendelj egy italt és egy süteményt, kérdezd meg az árat, és fizess.', 'Hi there! What can I get you today?', ["Can I have…, please?", "How much is it?", "Can I pay by card?", "That's all, thank you."]],
    ['hotel', 'Bejelentkezés a szállodába', 'A2', 'a hotel receptionist', 'Mondd, hogy foglalásod van, kérdezz a reggeliről és a wifiről.', 'Good evening, welcome to the Riverside Hotel. How can I help you?', ['I have a reservation for…', 'What time is breakfast?', "What's the wifi password?", 'Could I have a room with a view?']],
    ['directions', 'Útbaigazítás', 'A2', 'a local person in Edinburgh', 'Kérdezd meg, hogyan jutsz el a vasútállomásra, és mennyi idő gyalog.', 'Hello! You look a bit lost. Can I help you?', ['Excuse me, how do I get to…?', 'Is it far from here?', 'Should I take a bus?', 'Thank you so much!']],
    ['doctor', 'Orvosnál', 'B1', 'a GP (family doctor)', 'Mondd el a tüneteidet (fejfájás, láz 2 napja), és kérdezz a gyógyszerről.', 'Good morning. Please take a seat. What seems to be the problem?', ["I've had a headache since…", 'I feel…', 'How often should I take it?', 'Do I need to stay at home?']],
    ['shop-complaint', 'Panasz az üzletben', 'B1', 'a shop assistant in an electronics shop', 'A tegnap vett fülhallgató nem működik: kérj cserét vagy visszatérítést.', 'Hi, how can I help you today?', ['I bought this yesterday, but…', "It doesn't work.", "I'd like a refund, please.", 'Could I exchange it?']],
    ['flat', 'Albérlet megtekintése', 'B1', 'a landlord showing a flat', 'Kérdezz a lakbérről, rezsiről, a költözés idejéről és a háziállatokról.', "Hello, come in! So, this is the flat. What would you like to know?", ['How much is the rent?', 'Are bills included?', 'When can I move in?', 'Are pets allowed?']],
    ['interview', 'Állásinterjú', 'B2', 'an HR manager interviewing for a customer service job', 'Mutatkozz be, beszélj az erősségeidről, és kérdezz a munkaidőről.', "Thanks for coming in today. Could you start by telling me a little about yourself?", ['I have experience in…', 'One of my strengths is…', "I'm good at working under pressure.", 'Could you tell me more about the working hours?']],
    ['flatmate', 'Vita a lakótárssal', 'B2', 'your flatmate who never cleans the kitchen', 'Udvariasan, de határozottan beszéld meg a takarítás beosztását.', "Hey, you wanted to talk to me about something?", ["I've noticed that…", 'Would you mind…?', 'How about we make a rota?', "Let's try it for a month."]],
    ['airline', 'Elveszett poggyász', 'B2', 'an airline lost-luggage officer', 'Írd le a bőröndödet, add meg a szállásod címét, és kérdezd meg, mikor kapod vissza.', 'Hello, I understand your luggage did not arrive?', ["It's a large blue suitcase with…", "I'm staying at…", 'When can I expect it?', 'Will I be compensated?']],
    ['negotiation', 'Fizetésemelés kérése', 'C1', 'your manager', 'Érvelj a fizetésemelés mellett az eredményeiddel, és tárgyalj, ha visszautasít.', "You asked for a meeting. What's on your mind?", ["Over the past year, I've…", "I'd like to discuss my salary.", 'I believe my contribution…', 'Would you consider…?']],
    ['debate', 'Vita: városi autómentes zónák', 'C1', 'a local politician who opposes car-free zones', 'Érvelj az autómentes belváros mellett, reagálj az ellenérvekre.', "I'll be honest: I think banning cars from the centre would destroy local businesses. Convince me otherwise.", ['That may be true, but…', 'Evidence from other cities shows…', 'What about…?', 'A compromise could be…']],
    ['exam-partner', 'Vizsgapár (szóbeli közös feladat)', 'B2', 'your partner in a speaking exam; you must choose together the best gift for a retiring colleague from: a watch, a weekend trip, a cooking class, a plant', 'Beszéljétek meg az opciókat, érveljetek, és jussatok közös döntésre.', "OK, so we need to choose a present for our colleague who is retiring. What do you think about the watch?", ['What about…?', "I'm not sure that's a good idea because…", "That's a good point.", "So, shall we go for…?"]],
];

// gyors kerdesek (20 mp-es valaszhoz), szint szerint
export const QUICK_QUESTIONS = {
    A1: ['What is your favourite colour?', 'What did you eat today?', 'Do you have a pet?', 'What is the weather like today?', 'What time is it now?', 'Where do you live?', 'What is your favourite day of the week?', 'Can you swim?', 'What do you drink in the morning?', 'What is in your bag?'],
    A2: ['What did you do yesterday evening?', 'What is your favourite film?', 'How do you get to work or school?', 'What would you like to eat tonight?', 'Describe your best friend in three sentences.', 'What is the best place in your town?', 'What do you usually do on Sunday?', 'What was your last holiday like?'],
    B1: ['What is something you would like to learn this year?', 'What is the best advice you have ever received?', 'Describe a person who has influenced you.', 'What do you think about fast food?', 'If you could live anywhere, where would you live?', 'What is a habit you would like to change?', 'Tell me about a mistake you learned from.'],
    B2: ['Should smartphones be banned in schools?', 'What makes a city a good place to live?', 'Is it better to be a specialist or a generalist?', 'How has the pandemic changed the way people work?', 'What is the role of art in society?', 'Would you rather have more time or more money? Why?'],
    C1: ['To what extent should governments influence what people eat?', 'Is it ever acceptable to break a rule?', 'How do you think education will look in 2050?', 'Can social media strengthen democracy?', 'What does it mean to be a global citizen?', 'Is ambition always a positive trait?'],
};
