// Olvasmanyok, irasi es beszed feladatok, szintfelmero. Minden szoveg sajat, a vizsgatemakorokhoz igazodva
// (szemelyes adatok, otthon, szabadido, utazas, mindennapi elet, kornyezet, vasarlas).

export const READINGS = [
{
    id: 'r-a1-my-family', level: 'A1', topic: 'Személyes adatok, család', icon: 'fa-people-roof',
    title: 'My family', sub: 'Bemutatkozás',
    text: `Hello! My name is Kata and I am twenty-five years old. I live in Pécs with my husband, Bence. He is a teacher and I am a nurse. We have a small flat near the city centre. We have got a cat, but we haven't got a dog.

My parents live in a village near Pécs. My father is fifty-eight and my mother is fifty-five. I have one brother. His name is Máté and he lives in Budapest. He is a student at the university. We often talk on the phone and he visits us at the weekend.`,
    questions: [
        { q: 'How old is Kata?', options: ['22', '25', '28'], a: '25' },
        { q: 'What is Bence\'s job?', options: ['nurse', 'student', 'teacher'], a: 'teacher' },
        { q: 'Where does Máté live?', options: ['in Pécs', 'in a village', 'in Budapest'], a: 'in Budapest' },
        { q: 'Kata has got a dog.', options: ['True', 'False'], a: 'False' },
    ],
},
{
    id: 'r-a2-weekend', level: 'A2', topic: 'Szabadidő', icon: 'fa-person-hiking',
    title: 'A weekend in the hills', sub: 'Múlt idős elbeszélés',
    text: `Last Saturday my friends and I went hiking in the Mátra hills. We got up very early because the bus left at six o'clock. It was cold in the morning, but the sun came out at about nine.

We walked for about four hours and stopped for lunch at a small wooden hut. We had sandwiches, hot tea and some chocolate. In the afternoon we climbed to the top of Kékes, which is the highest point in Hungary. The view was amazing, so we took a lot of photos.

On the way back, it started to rain and we got wet, although we had our raincoats with us. We arrived home tired but very happy. Next month we are going to visit the Bükk hills.`,
    questions: [
        { q: 'Why did they get up early?', options: ['Because it was cold.', 'Because the bus left at six.', 'Because they wanted to see the sunrise.'], a: 'Because the bus left at six.' },
        { q: 'What did they have for lunch?', options: ['soup and bread', 'sandwiches and tea', 'pizza'], a: 'sandwiches and tea' },
        { q: 'What is Kékes?', options: ['a hut', 'a village', 'the highest point in Hungary'], a: 'the highest point in Hungary' },
        { q: 'What are they going to do next month?', options: ['visit the Bükk hills', 'go to the Mátra again', 'stay at home'], a: 'visit the Bükk hills' },
    ],
},
{
    id: 'r-b1-remote-work', level: 'B1', topic: 'Munka, mindennapi élet', icon: 'fa-laptop-house',
    title: 'Working from home: dream or nightmare?', sub: 'Vélemények',
    text: `Since 2020, millions of people have started working from home, at least for part of the week. For many, it has been a positive change. "I used to spend two hours a day commuting," says Zsófi, an accountant from Győr. "Now I can use that time to go for a run or cook a proper breakfast."

However, not everyone is so enthusiastic. Péter, a software developer, explains that he finds it difficult to separate his job from his private life. "My office is also my living room. In the evening I still see my laptop on the table, and I often end up answering emails at ten o'clock at night."

Experts say that the key is to create clear routines. They recommend having a separate workspace, taking regular breaks and switching off notifications after working hours. Many companies now offer a "hybrid" model, where employees spend two or three days in the office and the rest at home, which seems to combine the advantages of both.`,
    questions: [
        { q: 'What is the main advantage for Zsófi?', options: ['She earns more money.', 'She does not have to commute.', 'She can work at night.'], a: 'She does not have to commute.' },
        { q: 'What is Péter\'s problem?', options: ['His internet is slow.', 'He misses his colleagues.', 'He cannot separate work and private life.'], a: 'He cannot separate work and private life.' },
        { q: 'What do experts recommend?', options: ['clear routines', 'working longer hours', 'going back to the office every day'], a: 'clear routines' },
        { q: 'In the hybrid model employees…', options: ['work only at home', 'work partly at home and partly in the office', 'work only in the office'], a: 'work partly at home and partly in the office' },
    ],
},
{
    id: 'r-b2-plastic', level: 'B2', topic: 'Környezet', icon: 'fa-recycle',
    title: 'Can we live without plastic?', sub: 'Vizsga típusú olvasmány',
    text: `It is hard to imagine modern life without plastic. It keeps our food fresh, makes cars lighter and saves lives in hospitals. Yet the very qualities that make plastic so useful – it is cheap, light and extremely durable – are also what make it such a serious environmental problem. A plastic bottle that is used for a few minutes may remain in the environment for hundreds of years.

Over the past decade, governments have introduced a range of measures to reduce plastic waste. Several countries, including those of the European Union, have banned certain single-use items such as straws and cotton buds, while others have introduced deposit schemes, in which customers pay a small extra charge for a bottle and get it back when they return it. Where such schemes have been introduced, return rates have often risen above ninety per cent.

Critics argue, however, that bans alone will not solve the problem. Some alternatives, such as paper bags, require more energy and water to produce, and if they are only used once, their overall environmental impact may actually be greater. According to many researchers, the real solution lies not in replacing one material with another, but in changing our habits: reusing what we already have, buying less, and designing products that can easily be repaired or recycled.`,
    questions: [
        { q: 'According to the first paragraph, plastic is a problem because…', options: ['it is expensive to produce', 'it lasts for a very long time', 'it is used in hospitals'], a: 'it lasts for a very long time' },
        { q: 'What happens in a deposit scheme?', options: ['Plastic bottles are banned.', 'Customers get money back when they return bottles.', 'Shops pay a tax on plastic.'], a: 'Customers get money back when they return bottles.' },
        { q: 'Why might paper bags not be a better solution?', options: ['They are too expensive.', 'They can have a greater overall impact if used only once.', 'Customers do not like them.'], a: 'They can have a greater overall impact if used only once.' },
        { q: 'What is the writer\'s main conclusion?', options: ['We should replace plastic with paper.', 'Bans are the only solution.', 'We need to change our habits.'], a: 'We need to change our habits.' },
    ],
},
{
    id: 'r-b2-travel', level: 'B2', topic: 'Utazás, helyek', icon: 'fa-plane-departure',
    title: 'Slow travel', sub: 'Vizsga típusú olvasmány',
    text: `For decades, the typical holiday meant squeezing as many sights as possible into a single week: five cities, ten museums and a thousand photos. Increasingly, however, travellers are turning to what has become known as "slow travel". Rather than rushing from one attraction to the next, slow travellers stay longer in one place, use local transport and try to experience everyday life as the locals do.

Supporters of slow travel point out that it is not only more relaxing, but often cheaper as well. Renting a flat for two weeks usually costs less per night than staying in a hotel for three, and travelling by train or bus allows visitors to see the countryside that they would otherwise fly over. It is also seen as a more sustainable way to travel, since a single long trip produces far fewer emissions than several short flights.

Of course, slow travel is not for everyone. Not many people can take three or four weeks off work at a time, and families with young children may find that a fixed plan is simply more practical. Nevertheless, even those with limited time can adopt some of its principles – for example by visiting fewer places, spending a day without a fixed programme, or simply sitting in a café and watching the world go by.`,
    questions: [
        { q: 'What is typical of slow travel?', options: ['visiting as many cities as possible', 'staying longer in one place', 'travelling only by plane'], a: 'staying longer in one place' },
        { q: 'Why can slow travel be cheaper?', options: ['Flats cost less per night for long stays.', 'Museums are free.', 'Trains are always free.'], a: 'Flats cost less per night for long stays.' },
        { q: 'Who might find slow travel difficult?', options: ['students', 'people who cannot take long holidays', 'people who like trains'], a: 'people who cannot take long holidays' },
        { q: 'The last paragraph suggests that…', options: ['slow travel is only for the rich', 'anyone can use some ideas of slow travel', 'fixed plans are always better'], a: 'anyone can use some ideas of slow travel' },
    ],
},
{
    id: 'r-c1-ai-learning', level: 'C1', topic: 'Tudomány, technológia', icon: 'fa-microchip',
    title: 'Will machines make language learning obsolete?', sub: 'Érvelő cikk',
    text: `With real-time translation now available on almost every smartphone, it is tempting to ask whether learning a foreign language is still worth the considerable effort it demands. Why spend years mastering irregular verbs when a device can render a conversation into one's mother tongue in a fraction of a second?

The answer, most linguists would argue, depends on what we believe language learning is for. If its sole purpose were the exchange of information – ordering a meal, asking for directions – then machines might indeed render it largely redundant. Yet language is inextricably bound up with culture, humour and identity. A translated joke rarely survives the journey intact, and the subtle signals of politeness, irony or affection that native speakers exchange effortlessly are precisely what algorithms find hardest to capture.

There is also mounting evidence that learning a language benefits the learner in ways that have little to do with communication. Studies have linked bilingualism to improved concentration, greater cognitive flexibility and even a delay in the onset of age-related decline. Far from making language learning obsolete, then, technology may simply change its emphasis: away from memorising lists and towards the kind of meaningful, culturally rich interaction that no machine can yet replicate.`,
    questions: [
        { q: 'What question does the first paragraph raise?', options: ['whether translation apps are accurate', 'whether learning languages is still worthwhile', 'how smartphones work'], a: 'whether learning languages is still worthwhile' },
        { q: 'According to the text, what do machines find hardest?', options: ['ordering a meal', 'subtle signals like irony or politeness', 'translating verbs'], a: 'subtle signals like irony or politeness' },
        { q: '"Inextricably bound up with" most nearly means…', options: ['closely connected to', 'separate from', 'in conflict with'], a: 'closely connected to' },
        { q: 'What is the writer\'s conclusion?', options: ['Technology will replace language learning.', 'Technology will change the focus of language learning.', 'Language learning has no benefits.'], a: 'Technology will change the focus of language learning.' },
    ],
},
];

export const WRITINGS = [
{
    id: 'w-a2-email-friend', level: 'A2', icon: 'fa-envelope-open-text', type: 'informális e-mail',
    title: 'E-mail egy barátnak', sub: 'Meghívás hétvégére (60–80 szó)',
    taskEn: "Write an email to your English friend, Tom. Invite him to your home for the weekend. Write about:\n• when he should come\n• what you are going to do\n• what he should bring",
    input: { kind: "E-mail Tomtól", text: "Hi!\nI've got a free weekend at the end of the month and I'm bored! Any ideas? Maybe I can visit you?\nTom" },
    task: 'Írj e-mailt egy angol barátodnak, Tomnak. Hívd meg hozzátok a hétvégére. Írd le: (1) mikor jöjjön, (2) mit fogtok csinálni, (3) mit hozzon magával.',
    min: 60, max: 90,
    phrases: [
        ['Hi Tom, / Dear Tom,', 'Szia Tom! / Kedves Tom!'],
        ['How are you? I hope you are well.', 'Hogy vagy? Remélem, jól vagy.'],
        ['Would you like to come to…?', 'Lenne kedved eljönni…?'],
        ['We could… / Let\'s…', 'Csinálhatnánk… / …-junk!'],
        ['Don\'t forget to bring…', 'Ne felejtsd el hozni…'],
        ['I can\'t wait to see you!', 'Alig várom, hogy lássalak!'],
        ['Write back soon! / Best wishes,', 'Írj hamar! / Üdv,'],
    ],
},
{
    id: 'w-b1-complaint', level: 'B1', icon: 'fa-envelope', type: 'panaszlevél',
    title: 'Panaszlevél egy webáruháznak', sub: 'Hibás termék (100–150 szó)',
    taskEn: "You ordered a coat from an English online shop, but you received the wrong size and the coat was damaged. Write to customer service. In your letter:\n• say what you ordered and when\n• describe the problem\n• say what you want (an exchange or a refund)",
    input: { kind: "Az online bolt visszaigazolása", text: "Order confirmation – StyleHub Online\nItem: Women's winter coat, navy blue, size M\nPrice: £89.99 · Delivery: 3–5 working days\nQuestions? Reply to this email or write to customerservice@stylehub.co.uk" },
    task: 'Rendeltél egy kabátot egy angol webáruházból, de rossz méretet és sérült terméket kaptál. Írj levelet az ügyfélszolgálatnak: (1) mit rendeltél és mikor, (2) mi a probléma, (3) mit kérsz (csere vagy visszatérítés).',
    min: 100, max: 160,
    phrases: [
        ['Dear Sir or Madam,', 'Tisztelt Hölgyem/Uram! (ha nem tudod a nevet)'],
        ['I am writing to complain about…', 'Azért írok, hogy panaszt tegyek… miatt'],
        ['On 3 March I ordered…', 'Március 3-án rendeltem…'],
        ['Unfortunately, when the parcel arrived, …', 'Sajnos, amikor a csomag megérkezett, …'],
        ['I would be grateful if you could…', 'Hálás lennék, ha…'],
        ['I look forward to hearing from you.', 'Várom válaszukat.'],
        ['Yours faithfully, (név nélküli megszólításnál) / Yours sincerely, (névvel)', 'Tisztelettel,'],
    ],
},
{
    id: 'w-b2-formal', level: 'B2', icon: 'fa-file-signature', type: 'hivatalos levél',
    title: 'Jelentkezés önkéntes munkára', sub: 'LanguageCert típusú hivatalos levél (150–200 szó)',
    taskEn: "An international summer festival is looking for volunteers. Write a letter of application to the organiser, Ms Taylor. In your letter:\n• introduce yourself briefly\n• explain why you would like to be a volunteer\n• describe your experience and language skills\n• ask about accommodation and working hours",
    input: { kind: "Hirdetés", text: "SUNFEST INTERNATIONAL MUSIC FESTIVAL – VOLUNTEERS WANTED!\nWe need friendly, reliable people to help with information desks, ticket checking and artist support, 1–10 August.\nFree festival pass · Meals provided\nApply to Ms Rachel Taylor, Volunteer Coordinator: volunteers@sunfest.org" },
    task: 'Egy nemzetközi nyári fesztivál önkénteseket keres. Írj jelentkező levelet a szervezőnek, Ms Taylornak: (1) mutatkozz be röviden, (2) miért szeretnél önkéntes lenni, (3) milyen tapasztalatod és nyelvtudásod van, (4) kérdezz rá a szállásra és a munkaidőre.',
    min: 150, max: 210,
    phrases: [
        ['Dear Ms Taylor,', 'Kedves Taylor asszony! (névvel → Yours sincerely)'],
        ['I am writing to apply for the position of volunteer at…', 'Azért írok, hogy jelentkezzem önkéntesnek…'],
        ['I saw your advertisement on…', 'Láttam a hirdetésüket…'],
        ['I have considerable experience in…', 'Jelentős tapasztalatom van…'],
        ['I believe I would be a suitable candidate because…', 'Úgy gondolom, alkalmas jelölt lennék, mert…'],
        ['Furthermore, … / In addition, …', 'Továbbá… / Ezen kívül…'],
        ['Could you please let me know whether…?', 'Tájékoztatnának arról, hogy…?'],
        ['Please find my CV attached.', 'Mellékelem az önéletrajzomat.'],
        ['I look forward to hearing from you. Yours sincerely,', 'Várom válaszát. Tisztelettel,'],
    ],
},
{
    id: 'w-b2-opinion', level: 'B2', icon: 'fa-pen-nib', type: 'véleménykifejtő esszé',
    title: 'Esszé: közösségi média', sub: 'Érvelő esszé (150–200 szó)',
    taskEn: "Write an essay on the following statement: \"Social media does young people more harm than good.\" Give your opinion, present arguments for both sides and finish with a conclusion.",
    task: 'Írj esszét a következő állításról: „A közösségi média több kárt okoz a fiataloknak, mint hasznot.” Fejtsd ki a véleményed, hozz érveket mindkét oldalra, és zárd le összegzéssel.',
    min: 150, max: 210,
    phrases: [
        ['It is often argued that…', 'Gyakran mondják, hogy…'],
        ['On the one hand, … On the other hand, …', 'Egyrészt… Másrészt…'],
        ['One of the main advantages is that…', 'Az egyik legfőbb előny, hogy…'],
        ['However, it cannot be denied that…', 'Ugyanakkor nem tagadható, hogy…'],
        ['For instance, … / For example, …', 'Például…'],
        ['In my opinion, … / I strongly believe that…', 'Véleményem szerint… / Meggyőződésem, hogy…'],
        ['To sum up, … / In conclusion, …', 'Összegezve… / Végül…'],
    ],
},
{
    id: 'w-c1-report', level: 'C1', icon: 'fa-chart-line', type: 'jelentés',
    title: 'Jelentés: a város közlekedése', sub: 'Report (220–260 szó)',
    taskEn: "The city council has asked for a report on local public transport. Describe the current situation and the main problems, and make specific recommendations. Use headings.",
    task: 'A városi önkormányzat jelentést kér a helyi közösségi közlekedésről. Írd le a jelenlegi helyzetet, a fő problémákat, és tegyél konkrét javaslatokat. Használj címsorokat.',
    min: 220, max: 280,
    phrases: [
        ['The aim of this report is to…', 'E jelentés célja, hogy…'],
        ['This report is based on…', 'A jelentés … alapján készült'],
        ['It was found that… / It appears that…', 'Kiderült, hogy… / Úgy tűnik, hogy…'],
        ['A significant number of residents…', 'A lakosok jelentős része…'],
        ['It is therefore recommended that…', 'Ezért javasolt, hogy…'],
        ['Should these measures be implemented, …', 'Amennyiben ezeket bevezetik, …'],
    ],
},
];

export const SPEAKING = [
{ id: 's-a1-intro', level: 'A1', icon: 'fa-microphone', title: 'Mutatkozz be!', sub: '30 másodperc',
  prompts: ['What is your name?', 'Where are you from?', 'Where do you live?', 'What do you do?', 'What do you like doing in your free time?'] },
{ id: 's-a2-daily', level: 'A2', icon: 'fa-microphone', title: 'A napod', sub: 'Mindennapi rutin',
  prompts: ['What time do you usually get up?', 'How do you get to work or school?', 'What did you do last weekend?', 'What are you going to do tomorrow?'] },
{ id: 's-b1-opinion', level: 'B1', icon: 'fa-microphone', title: 'Véleményed', sub: 'Indokolj!',
  prompts: ['Do you prefer living in a city or in the countryside? Why?', 'What is the best way to learn a language?', 'Tell me about a trip you really enjoyed.'] },
{ id: 's-b2-discussion', level: 'B2', icon: 'fa-microphone', title: 'Vizsga: beszélgetés', sub: 'LanguageCert típusú kérdések',
  prompts: ['Some people think that children should learn a foreign language from the age of three. What is your opinion?', 'How has technology changed the way people communicate?', 'What can individuals do to protect the environment?'] },
{ id: 's-c1-debate', level: 'C1', icon: 'fa-microphone', title: 'Vita', sub: 'Érvelés és ellenérvek',
  prompts: ['To what extent should governments regulate social media?', 'Is economic growth compatible with protecting the environment?'] },
];

// Szintfelmero: nehezedo kerdesek, a helyes valaszok szamabol adunk szintet
export const PLACEMENT = [
    { level: 'A1', q: 'She ___ a teacher.', options: ['am', 'is', 'are'], a: 'is' },
    { level: 'A1', q: '___ you like coffee?', options: ['Does', 'Are', 'Do'], a: 'Do' },
    { level: 'A1', q: 'There ___ two books on the table.', options: ['is', 'are', 'be'], a: 'are' },
    { level: 'A2', q: 'I ___ to London last year.', options: ['go', 'went', 'have gone'], a: 'went' },
    { level: 'A2', q: 'He is ___ than his brother.', options: ['tall', 'taller', 'tallest'], a: 'taller' },
    { level: 'A2', q: 'I\'m waiting ___ the bus.', options: ['to', 'for', 'on'], a: 'for' },
    { level: 'B1', q: 'I have lived here ___ 2015.', options: ['for', 'since', 'from'], a: 'since' },
    { level: 'B1', q: 'If it rains, we ___ at home.', options: ['stay', 'will stay', 'would stay'], a: 'will stay' },
    { level: 'B1', q: 'I enjoy ___ in the mountains.', options: ['to walk', 'walking', 'walk'], a: 'walking' },
    { level: 'B2', q: 'The bridge ___ in 1849.', options: ['built', 'was built', 'has built'], a: 'was built' },
    { level: 'B2', q: 'She told me that she ___ tired.', options: ['is', 'was', 'be'], a: 'was' },
    { level: 'B2', q: 'You ___ have told me! Why didn\'t you?', options: ['must', 'should', 'can'], a: 'should' },
    { level: 'C1', q: 'Never ___ such a beautiful place.', options: ['I have seen', 'have I seen', 'I saw'], a: 'have I seen' },
    { level: 'C1', q: '___ I known, I would have helped.', options: ['If', 'Had', 'Have'], a: 'Had' },
    { level: 'C1', q: 'The plan was abandoned ___ widespread opposition.', options: ['in spite', 'owing to', 'although'], a: 'owing to' },
];

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const LEVEL_NAMES = { A1: 'Kezdő', A2: 'Alapszint', B1: 'Küszöbszint', B2: 'Középfok', C1: 'Felsőfok' };
