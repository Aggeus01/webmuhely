// AI szobeli vizsgaztato: a vizsgak szobeli reszeinek menete (tajekoztato, a vizsgakozpontok nyilvanos leirasai alapjan).
// A tartalom (temak, kepek, szerepjatekok) a beszedgyakorlo sajat anyagabol jon (speaking.js), a kozvetites szovegei sajatok.
// stage.kind: interview (kerdesek rolad) | topic (temas beszelgetes) | long (kepleiras, onallo temakifejtes)
//             compare (ket kep osszehasonlitasa) | role (szerepjatek a vizsgaztatoval) | discuss (vita, velemeny) | mediate (magyar szovegbol angolul)
// turns: ennyi kerdes / fordulo fer bele; scored: false = bemelegites, nem pontozzak

export const ORAL_FORMATS = {
    LanguageCert: {
        note: 'LanguageCert szóbeli (Speaking): egyéni vizsga egy vizsgáztatóval, négy rész.',
        stages: [
            { id: 'p1', name: 'Part 1 – Interjú', kind: 'interview', turns: 4, min: 2, intro: "Hello, my name is {E} and I'm your examiner today. In Part 1, I'm going to ask you some questions about yourself." },
            { id: 'p2', name: 'Part 2 – Szerepjáték', kind: 'role', turns: 5, min: 3, intro: "In Part 2, we are going to do a role-play. Please read the situation. I will start." },
            { id: 'p3', name: 'Part 3 – Önálló beszéd (long turn)', kind: 'long', turns: 2, min: 3, intro: "In Part 3, I'd like you to talk on your own for about one minute. Look at the picture and the topic." },
            { id: 'p4', name: 'Part 4 – Megbeszélés', kind: 'discuss', turns: 4, min: 3, intro: "In Part 4, let's discuss a topic together. I'd like to know your opinion." },
        ],
    },
    ECL: {
        note: 'ECL szóbeli: bemelegítő beszélgetés (nem pontozzák), irányított beszélgetés, önálló témakifejtés képek alapján, szituációs párbeszéd.',
        stages: [
            { id: 'w', name: 'Bemelegítés (nem pontozott)', kind: 'interview', turns: 2, min: 1, scored: false, intro: "Good morning. My name is {E}. Before we start the exam, let's have a little chat. Don't worry, this part is not marked." },
            { id: 'g', name: 'Irányított beszélgetés', kind: 'topic', turns: 4, min: 4, intro: "Now let's start the exam. I'm going to ask you some questions about a topic." },
            { id: 'k', name: 'Önálló témakifejtés képek alapján', kind: 'long', turns: 2, min: 3, intro: "In the next part, please look at the picture and talk about it. Then I will ask you a question." },
            { id: 's', name: 'Szituációs párbeszéd', kind: 'role', turns: 5, min: 4, intro: "Finally, we are going to act out a situation. Please read the task. I will play the other person." },
        ],
    },
    'Origó': {
        note: 'Origó szóbeli: beszélgetés, szerepjáték, önálló témakifejtés kép alapján, és a kétnyelvű vizsgán közvetítés magyar szövegből angolra.',
        stages: [
            { id: 'b', name: 'Beszélgetés', kind: 'interview', turns: 4, min: 3, intro: "Good afternoon. I'm {E}, your examiner. First, I'd like to ask you some questions about your life." },
            { id: 'r', name: 'Szerepjáték', kind: 'role', turns: 5, min: 4, intro: "Now let's do a role-play. Please read the situation card. I'll begin." },
            { id: 'k', name: 'Önálló témakifejtés kép alapján', kind: 'long', turns: 2, min: 3, intro: "Next, look at the picture. Please describe it and talk about the topic for a minute or two." },
            { id: 'm', name: 'Közvetítés (magyarból angolra)', kind: 'mediate', turns: 2, min: 3, intro: "In the last part, read the Hungarian text and tell me in English what it is about. Imagine I don't speak Hungarian." },
        ],
    },
    BME: {
        note: 'BME szóbeli: általános beszélgetés, önálló témakifejtés (kép vagy vázlat alapján), szituációs feladat.',
        stages: [
            { id: 'a', name: 'Általános beszélgetés', kind: 'interview', turns: 4, min: 4, intro: "Good morning. My name is {E}. Let's begin with a few questions about you." },
            { id: 't', name: 'Önálló témakifejtés', kind: 'long', turns: 2, min: 4, intro: "Now I'd like you to talk about a topic on your own. Look at the picture and the prompts." },
            { id: 'sz', name: 'Szituációs feladat', kind: 'role', turns: 5, min: 4, intro: "Finally, here is a situation. I'll play the other person. Please start when you're ready." },
        ],
    },
    Cambridge: {
        note: 'Cambridge Speaking: interjú, két kép összehasonlítása, közös feladat a vizsgatárssal (itt az AI a társad), megbeszélés.',
        stages: [
            { id: 'p1', name: 'Part 1 – Interview', kind: 'interview', turns: 4, min: 2, intro: "Good morning. My name is {E} and this is my colleague. In Part 1, I'd like to know something about you." },
            { id: 'p2', name: 'Part 2 – Két kép összehasonlítása', kind: 'compare', turns: 2, min: 3, intro: "In this part, I'm going to give you two photographs. I'd like you to compare them, and say what you think about them. You have about one minute." },
            { id: 'p3', name: 'Part 3 – Közös feladat (AI vizsgatárs)', kind: 'collab', turns: 5, min: 4, intro: "Now I'd like you to talk with your partner about something for about two minutes. Here are some ideas. Talk together and decide." },
            { id: 'p4', name: 'Part 4 – Megbeszélés', kind: 'discuss', turns: 3, min: 3, intro: "Now let's talk a little more about this topic in general." },
        ],
    },
};

export const EXAMINER_NAMES = ['Helen Carter', 'David Moore', 'Sarah Bennett', 'James Walsh', 'Emma Clarke', 'Peter Hughes'];

// kozvetites: rovid magyar szovegek szintenkent (sajat)
export const MEDIATION = {
    A1: ['Kedves Vendégeink! Az uszoda hétfőn zárva van. Kedden reggel 7 órától nyitunk. A belépő ára 2000 forint, diákoknak 1200 forint.',
         'Elveszett egy fekete kutya a parkban. A neve Bodri, kicsi és barátságos. Ha látod, hívd ezt a számot: 06 30 123 4567.'],
    A2: ['A könyvtár nyári nyitvatartása: hétköznap 10 és 18 óra között, szombaton 9-től 13 óráig. Vasárnap zárva. Augusztusban új olvasóterem nyílik az első emeleten.',
         'Szombaton főzőverseny lesz a falu főterén. Bárki jelentkezhet, aki szeret főzni. A győztes egy hétvégét nyer a Balatonnál. Jelentkezni péntekig lehet a polgármesteri hivatalban.'],
    B1: ['Egyre több magyar fiatal választja a vonatot repülő helyett, ha Európában utazik. A vonatjegy ugyan sokszor drágább, de a fiatalok szerint az utazás élménye és a kisebb környezeti terhelés megéri. Az éjszakai járatok különösen népszerűek.',
         'Egy budapesti iskolában kísérletképpen eltörölték a házi feladatot az alsó tagozaton. A tanárok szerint a gyerekek kipihentebbek és motiváltabbak lettek, a szülők egy része viszont attól tart, hogy a gyerekek lemaradnak.'],
    B2: ['Egy friss felmérés szerint a magyar munkavállalók több mint fele rugalmas munkaidőt választana magasabb fizetés helyett. A cégek egy része már négynapos munkahetet is kipróbál, és a tapasztalatok szerint a termelékenység nem csökkent, a betegszabadságok száma viszont igen.',
         'A városi kerékpáros közlekedés az elmúlt tíz évben megduplázódott. A szakértők szerint ehhez a közösségi bringarendszer és az új kerékpárutak járultak hozzá, ugyanakkor sokan panaszkodnak, hogy a kerékpárosok és a gyalogosok között egyre gyakoribbak a konfliktusok.'],
    C1: ['A mesterséges intelligencia oktatási felhasználása megosztja a pedagógusokat. Egyesek szerint személyre szabott tanulást tesz lehetővé, és felszabadítja a tanárok idejét, mások viszont attól tartanak, hogy a diákok elveszítik az önálló gondolkodás képességét, és a házi feladatok értelmüket vesztik.',
         'Bár a magyar vidéki települések népessége évtizedek óta csökken, a világjárvány után megfordult a trend: sok városi család költözött falura. A szociológusok szerint azonban a tartós változáshoz jobb internetre, iskolákra és egészségügyi ellátásra lenne szükség.'],
};

// Cambridge Part 3 jellegu kozos feladatok (sajat)
export const COLLAB = {
    A1: ['You and your partner want to give a present to a friend. Talk about these ideas: a book, a cake, a T-shirt, a plant, a cinema ticket. Which is the best?'],
    A2: ['Your class is planning a day trip. Talk about these places: a museum, a zoo, a lake, a castle, an adventure park. Which one would everyone enjoy?'],
    B1: ['A town wants to make life better for young people. Talk about these ideas: a new sports centre, free buses, a music club, more parks, a cheap café. Which two are the most useful?'],
    B2: ['A company wants to reduce stress at work. Talk about these ideas: a four-day week, a quiet room, free gym membership, working from home, team trips. Which would be the most effective, and why?'],
    C1: ['A city has money for one big project to improve quality of life. Discuss: car-free centre, affordable housing, green roofs, free public transport, a new hospital wing. Decide which would have the greatest long-term impact.'],
};

// Ket kep osszehasonlitasa (Cambridge Part 2): [kep1, kep2, kerdes]
export const COMPARE = {
    A1: [['🏖️ ☀️ 👨‍👩‍👧 🍦', '🏔️ ⛷️ ❄️ 🧣', 'Which holiday do you like more? Why?']],
    A2: [['🍳 👩‍🍳 🏠 🥗', '🍔 🍟 🥤 🏬', 'Which kind of meal is better for families? Why?']],
    B1: [['🚲 🌳 👫 ☀️', '🚗 🚦 🏙️ 😠', 'Why do people choose these ways of travelling?'], ['📚 🏫 👩‍🏫 ✏️', '💻 🏠 🎧 🐈', 'What are the good things about learning in these places?']],
    B2: [['💻 👩‍💼 📊 🏢', '🌾 🚜 🐄 🌅', 'What might be rewarding and difficult about these jobs?'], ['🏟️ ⚽ 👥 🎉', '🧘 🌲 🙂 🎧', 'Why do people choose to spend their free time in these ways?']],
    C1: [['🏙️ 🚇 🧑‍💻 ☕', '🏡 🐓 🌿 📶', 'What are the advantages of each lifestyle, and which might become more common in the future?'], ['🛍️ 💳 📦 🚚', '♻️ 👕 🧵 🔧', 'What do these pictures say about our attitude to consumption?']],
};
