// C1 – Felsofok. Ervelo es elemzo cikkek, irodalmi igenyu tortenetek, gazdag szokincs es osszetett szerkezetek.
export const C1 = [
{
    id: 'lib-c1-attention-economy', level: 'C1', kind: 'Érvelő cikk', icon: 'fa-eye',
    title: 'The Attention Economy',
    text: `There is an old saying in the technology industry: if you are not paying for the product, you are the product. Nowhere is this truer than on the social media platforms that billions of people use every day without spending a cent. What these companies sell is not a service but a commodity – our attention – and they have become extraordinarily skilled at harvesting it.

The business model is deceptively simple. Platforms earn money by showing advertisements; the longer users stay, the more advertisements they see and the more data is collected about their preferences, which in turn allows advertising to be targeted more precisely. Every design decision, from the infinite scroll to the red notification badge, is therefore optimised for one purpose: to maximise the time we spend looking at a screen.

Former employees of major technology firms have been remarkably candid about the methods involved. Many features exploit well-documented psychological vulnerabilities. The unpredictable rewards of a social media feed – sometimes a message from a friend, sometimes nothing of interest – operate on the same principle as a slot machine, a mechanism psychologists call variable reinforcement. "Likes" provide small, intermittent doses of social approval, encouraging users to return again and again to check for more.

The consequences are only beginning to be understood. Researchers have linked heavy social media use, particularly among adolescents, to increased anxiety, poorer sleep and diminished concentration, although the extent to which these associations are causal remains hotly debated. Less contested is the broader cultural shift: the capacity for sustained, uninterrupted attention, once considered a basic intellectual skill, is increasingly treated as a rare and valuable resource.

It would be simplistic, however, to cast users as helpless victims. People are not passive; they make choices, and many derive genuine value from online communities. Moreover, the same technologies that fragment attention also make knowledge more accessible than at any point in human history.

What seems clear is that the current arrangement is not inevitable. Regulators in the European Union have begun to scrutinise so-called "dark patterns" – design tricks that manipulate users into actions they did not intend. Some designers advocate "humane technology" that respects rather than exploits human psychology. And individuals can reclaim a measure of control: switching off notifications, removing apps from the home screen or simply leaving the phone in another room.

Attention, after all, is the raw material of every meaningful experience. How we choose to spend it may be one of the defining questions of our age.`,
    questions: [
        { q: 'What do social media platforms really sell, according to the writer?', options: ['Software', 'Users\' attention', 'Subscriptions'], a: 'Users\' attention' },
        { q: 'Why is a social media feed compared to a slot machine?', options: ['Both cost money.', 'Both offer unpredictable rewards.', 'Both are illegal.'], a: 'Both offer unpredictable rewards.' },
        { q: 'What does the writer say about the link between social media and anxiety?', options: ['It is definitely causal.', 'Whether it is causal is still debated.', 'There is no link.'], a: 'Whether it is causal is still debated.' },
        { q: 'What is the writer\'s overall position?', options: ['Users are helpless victims.', 'The current situation is not inevitable and can be changed.', 'Social media should be banned.'], a: 'The current situation is not inevitable and can be changed.' },
    ],
    vocab: `commodity|áru, árucikk|KOMODITI
deceptively|megtévesztően|DISZEPTIVLI
candid|őszinte, nyílt|KENDID
intermittent|időszakos, szakaszos|INTERMITENT
scrutinise|alaposan megvizsgál|SZKRÚTINÁJZ
reclaim|visszaszerez|RIKLÉJM`,
},
{
    id: 'lib-c1-the-archive', level: 'C1', kind: 'Történet', icon: 'fa-box-archive',
    title: 'The Archivist',
    text: `For thirty-one years, Mrs Ágnes Dévai had worked in the basement of the county archive, cataloguing documents that nobody else wanted to read: land registers, tax records, the minutes of long-forgotten committee meetings. Her colleagues regarded her as a pleasant but slightly eccentric woman who preferred the company of paper to that of people. She did not contradict them.

It was in the final month before her retirement that she found the ledger.

It had been misfiled, tucked inside a box of nineteenth-century railway correspondence, and at first glance it appeared unremarkable: a thick, cloth-bound volume recording the sale of agricultural land in the 1940s. But as she turned the pages, Ágnes noticed a recurring pattern. Plots of land belonging to certain families had been transferred, within a period of a few weeks in 1944, to a small number of local buyers, at prices that were barely a fraction of their value. The original owners' names were all Jewish.

Ágnes had grown up in the town. She recognised several of the buyers' surnames. One of them was her own grandfather's.

She spent the next three nights at her kitchen table with the ledger, a magnifying glass and a pot of strong coffee, cross-referencing every entry with population registers and deportation lists. By the end, she had reconstructed the fate of forty-three families and identified the land that had been taken from each of them – much of which, she realised, was now occupied by the town's most respected businesses and homes, including the house in which she had been born.

She knew that publishing her findings would cause pain, not least within her own family. Her elderly mother, when she showed her the evidence, wept and refused to speak to her for a week. Some of her neighbours would never forgive her.

Nevertheless, before she retired, Ágnes submitted a detailed report to the county historian and to the Jewish community's archive in Budapest. In it, she named every family who had lost their property, and every person who had acquired it.

At the end of the report, she added a short personal note. "History," she wrote, "is not only what happened to other people. Sometimes it is what our own families did, and chose not to remember. An archive exists so that forgetting is never complete."

Two years later, a memorial listing the names of the forty-three families was unveiled in the town square. Ágnes attended, standing quietly at the back of the crowd.`,
    questions: [
        { q: 'How did her colleagues see Ágnes?', options: ['As ambitious and sociable', 'As pleasant but slightly eccentric', 'As lazy'], a: 'As pleasant but slightly eccentric' },
        { q: 'What did the ledger reveal?', options: ['Railway accidents', 'Land taken from Jewish families at very low prices in 1944', 'Tax fraud by the railway'], a: 'Land taken from Jewish families at very low prices in 1944' },
        { q: 'Why was the discovery personally painful?', options: ['Her grandfather was one of the buyers.', 'She lost her job.', 'Her house was damaged.'], a: 'Her grandfather was one of the buyers.' },
        { q: 'What is the main idea of her personal note?', options: ['Archives should be closed.', 'An archive prevents complete forgetting.', 'History is only about other people.'], a: 'An archive prevents complete forgetting.' },
    ],
    vocab: `archivist|levéltáros|ÁRKIVISZT
catalogue|katalogizál|KETALOG
ledger|főkönyv|LEDZSER
misfile|rossz helyre iktat|MISZFÁJL
cross-reference|összevet, kereszthivatkozással ellenőriz|KROSZ REFERENSZ
unveil|felavat, leleplez|ANVÉJL`,
},
{
    id: 'lib-c1-meritocracy', level: 'C1', kind: 'Érvelő cikk', icon: 'fa-scale-unbalanced',
    title: 'The Myth of Meritocracy',
    text: `Few ideas are as deeply embedded in modern Western societies as meritocracy: the belief that success should be determined by talent and effort rather than by birth or privilege. It is an appealing principle, and in many respects a progressive one. It replaced systems in which positions of power were inherited, and it promises that anyone, regardless of background, can rise through hard work. Yet in recent years, a growing number of thinkers have begun to argue that meritocracy, as it actually operates, may be less fair – and more corrosive – than its defenders assume.

The first problem is empirical. Study after study shows that educational and professional success remains strongly correlated with parental income and education. Children of wealthy, well-educated parents benefit from better schools, private tutoring, cultural experiences, professional networks and the simple security of knowing that failure will not be catastrophic. By the time they compete for university places or jobs, the race has been running for years, and they began it several metres ahead. To describe their subsequent success purely as the product of merit is, critics argue, a comforting illusion.

The second problem is moral. If success is believed to be deserved, then failure must be deserved too. Meritocratic societies may therefore be less compassionate than openly hierarchical ones, because they encourage the successful to look down on those who have not succeeded, attributing their situation to a lack of ability or effort. The philosopher Michael Sandel has suggested that this "meritocratic hubris" has contributed to resentment and political polarisation, as those without university degrees feel not merely poorer but judged.

Defenders of meritocracy respond that the alternative is worse. Abandoning the principle of merit, they argue, would mean returning to nepotism and favouritism, or allocating positions on arbitrary criteria. Few people would wish to be operated on by a surgeon who had been appointed for any reason other than competence.

Perhaps the most persuasive position lies between these extremes. Merit, properly defined, remains a sensible basis for allocating many roles. But a genuinely fair society would need to do far more to equalise opportunities from early childhood, and its successful members would need to cultivate a certain humility – an awareness that talent is partly a matter of luck, and that circumstances beyond anyone's control shape who gets the chance to develop it.`,
    questions: [
        { q: 'What is meritocracy?', options: ['A system based on inheritance', 'The belief that success should depend on talent and effort', 'A type of democracy'], a: 'The belief that success should depend on talent and effort' },
        { q: 'What is the "empirical" problem with meritocracy?', options: ['Success is still strongly linked to family background.', 'Talented people don\'t work hard.', 'There are not enough jobs.'], a: 'Success is still strongly linked to family background.' },
        { q: 'What is the "moral" problem, according to the text?', options: ['People become lazy.', 'Failure is seen as deserved, reducing compassion.', 'It is too expensive.'], a: 'Failure is seen as deserved, reducing compassion.' },
        { q: 'Which position does the writer find most persuasive?', options: ['Abandon merit completely', 'Keep merit but equalise opportunities and encourage humility', 'Keep the system exactly as it is'], a: 'Keep merit but equalise opportunities and encourage humility' },
    ],
    vocab: `embedded|beágyazott, mélyen gyökerező|IMBEDID
corrosive|maró, romboló|KORÓUSZIV
correlated|összefügg|KORILÉJTID
hubris|gőg|HJÚBRISZ
nepotism|nepotizmus, rokonpártolás|NEPOTIZM
humility|alázat|HJÚMILITI`,
},
{
    id: 'lib-c1-river', level: 'C1', kind: 'Történet', icon: 'fa-water',
    title: 'What the River Took',
    text: `The flood came in the night, as floods in that valley always had, with a sound that the older villagers would later describe as a long exhalation, as if the mountains themselves had been holding their breath. By dawn, the river that usually meandered politely past the bottom of the gardens had swallowed the lower half of the village.

Teréz Bodó was eighty-four and had lived through three previous floods. She had refused to leave her house the evening before, despite the pleading of the mayor, her son on the telephone from Debrecen, and a young policeman who had looked, she thought, barely old enough to shave. "This house has survived worse than a bit of water," she had told them. Now she sat on the landing at the top of her stairs, watching brown water rise steadily towards her, and admitted to herself that she might have been mistaken.

She was not afraid, exactly. At her age, fear had long since given way to a kind of practical curiosity about the manner of one's departure. What troubled her was the photographs. They were in the sideboard in the dining room, which was now somewhere beneath the surface: sixty years of weddings, christenings, summers at the lake, her late husband's face at every age from nineteen to seventy-eight.

Shortly after midday, a small boat appeared at her window, steered by a man she vaguely recognised as the son of the family who had bought the old mill. He helped her out onto the roof of the porch and into the boat with a gentleness that surprised her.

"Is there anything you need to bring?" he asked.

She thought of the sideboard. "No," she said. "There's nothing that can be saved now."

It was not until three weeks later, when the water had receded and she returned with her son to survey the damage, that she discovered she had been wrong. The young man from the mill had come back on the second day, waded into the dining room and rescued what he could. Several hundred photographs, many of them damaged, had been carefully separated, dried on washing lines in his barn and placed in shoeboxes labelled in neat handwriting.

When she went to thank him, he shrugged. "My grandmother lost everything in the flood of 1970," he said. "She used to say the worst thing wasn't the house. It was having no faces left to remember."`,
    questions: [
        { q: 'Why didn\'t Teréz leave her house before the flood?', options: ['She was ill.', 'She believed the house would survive.', 'Nobody told her about it.'], a: 'She believed the house would survive.' },
        { q: 'What was Teréz most worried about?', options: ['Her own safety', 'Her photographs', 'Her furniture'], a: 'Her photographs' },
        { q: 'What did the young man do on the second day?', options: ['He rebuilt her house.', 'He rescued and dried her photographs.', 'He took her to Debrecen.'], a: 'He rescued and dried her photographs.' },
        { q: 'Why did he do it?', options: ['He was paid by the mayor.', 'His grandmother had lost all her photos in an earlier flood.', 'Teréz asked him to.'], a: 'His grandmother had lost all her photos in an earlier flood.' },
    ],
    vocab: `exhalation|kilégzés|EKSZHELÉJSÖN
meander|kanyarog|MIENDER
plead|könyörög|PLÍD
sideboard|tálaló(szekrény)|SZÁJDBÓRD
recede|visszahúzódik|RISZÍD
wade|gázol (vízben)|VÉJD`,
},
{
    id: 'lib-c1-language-death', level: 'C1', kind: 'Ismeretterjesztő', icon: 'fa-language',
    title: 'When a Language Dies',
    text: `Of the roughly seven thousand languages spoken in the world today, linguists estimate that around half may cease to be spoken by the end of this century. Many have only a handful of elderly speakers; some have just one. When the last fluent speaker of a language dies, something irreplaceable vanishes with them – not merely a set of words, but a way of perceiving and organising the world.

The causes of language death are rarely dramatic. Occasionally, languages have been deliberately suppressed: children punished for speaking their mother tongue at school, communities forcibly relocated. More often, the process is gradual and almost voluntary. Parents who see that economic opportunity lies in a dominant language – English, Spanish, Mandarin, Russian – choose to raise their children in it, hoping to give them a better future. Within two or three generations, the ancestral language survives only among grandparents.

Why should this matter to anyone beyond linguists? One argument concerns knowledge. Indigenous languages often encode detailed understanding of local ecosystems – the medicinal properties of plants, the behaviour of animals, patterns of weather – that has never been written down. When the language disappears, this knowledge often disappears with it.

A second argument concerns cognition. Languages differ in remarkable ways. Some have no words for left and right, describing space instead in absolute terms such as north and south, and their speakers maintain an astonishing sense of orientation. Others require speakers to indicate grammatically how they know something – whether they saw it themselves, heard it from someone else or inferred it. Each language is, in effect, a natural experiment in how the human mind can work, and every loss narrows our understanding of that diversity.

There are, however, reasons for cautious optimism. Hebrew, which for centuries was used almost exclusively in religious contexts, was revived as an everyday language and now has millions of native speakers. Welsh, once in steep decline, has stabilised thanks to bilingual education and broadcasting. Digital technology allows small communities to record elders, create dictionaries and teach the language online.

Revitalisation is difficult and requires sustained commitment, above all from the communities themselves. But it demonstrates that the decline of a language, unlike the extinction of a species, is not necessarily irreversible – as long as someone still remembers how to speak it.`,
    questions: [
        { q: 'How many of the world\'s languages may disappear this century?', options: ['About a tenth', 'Around half', 'Almost all'], a: 'Around half' },
        { q: 'What is usually the main cause of language death?', options: ['Wars', 'Parents choosing a dominant language for economic reasons', 'Natural disasters'], a: 'Parents choosing a dominant language for economic reasons' },
        { q: 'What example of cognitive difference is given?', options: ['Languages with no words for left and right', 'Languages with no verbs', 'Languages with no written form'], a: 'Languages with no words for left and right' },
        { q: 'Why does the writer mention Hebrew and Welsh?', options: ['As examples of dead languages', 'As examples of successful revival or stabilisation', 'As the oldest languages'], a: 'As examples of successful revival or stabilisation' },
    ],
    vocab: `cease|megszűnik|SZÍSZ
suppress|elnyom|SZAPRESZ
ancestral|ősi, ősöktől örökölt|ENSZESZTRÖL
indigenous|őshonos|INDIDZSINÖSZ
infer|következtet|INFÖR
irreversible|visszafordíthatatlan|IRIVÖRSZIBL`,
},
{
    id: 'lib-c1-imposter', level: 'C1', kind: 'Esszé', icon: 'fa-masks-theater',
    title: 'Confessions of an Impostor',
    text: `I have been a university lecturer for eleven years, I have published two books and I am regularly invited to speak at conferences. And every single time I walk into a lecture hall, a small voice in my head informs me, with complete conviction, that today is the day I will be found out.

I am not alone. The phenomenon now widely known as "impostor syndrome" was first described in 1978 by two American psychologists, Pauline Clance and Suzanne Imes, who noticed that many high-achieving women they worked with were convinced they had fooled everyone around them, attributing their accomplishments to luck, timing or other people's misjudgement rather than their own ability. Subsequent research has found that such feelings are remarkably common across genders, professions and cultures. Some estimates suggest that a majority of people experience them at some point in their working lives.

What makes impostor syndrome so insidious is that evidence of competence does nothing to dispel it. On the contrary, each new success merely raises the stakes: the higher one climbs, the further there is to fall when the inevitable exposure comes. Praise is dismissed as politeness; criticism, however minor, is seized upon as confirmation. Some sufferers respond by overworking obsessively, preparing three times as much as necessary to forestall any possibility of failure. Others procrastinate, unconsciously creating an excuse in advance.

It is worth noting, however, that the term itself has attracted criticism. Some argue that labelling these feelings as a "syndrome" pathologises what is often a reasonable response to genuinely unwelcoming environments. A first-generation university student in a room full of people from privileged backgrounds, or the only woman on an all-male board, may feel like an outsider not because of a personal psychological flaw but because the institution itself signals, in countless subtle ways, that they do not belong.

For my own part, I have found two things helpful. The first was discovering how many colleagues I admired confessed to the same fears; it is difficult to believe that everyone is an impostor except oneself. The second was a piece of advice from an elderly professor I once worked with. "The people who worry about being frauds," she told me, "are almost never the frauds. The real ones sleep perfectly well."

The voice in my head has not disappeared. But I have learned to listen to it with a certain affectionate scepticism – and then to walk into the lecture hall anyway.`,
    questions: [
        { q: 'What is impostor syndrome?', options: ['Pretending to be someone else', 'Feeling that one\'s success is undeserved and one will be found out', 'Fear of public speaking'], a: 'Feeling that one\'s success is undeserved and one will be found out' },
        { q: 'Why is it described as "insidious"?', options: ['Evidence of competence does not remove it.', 'It only affects lecturers.', 'It is easy to cure.'], a: 'Evidence of competence does not remove it.' },
        { q: 'What criticism of the term is mentioned?', options: ['It is too old.', 'It may treat a reasonable response to unwelcoming environments as a disorder.', 'It only applies to men.'], a: 'It may treat a reasonable response to unwelcoming environments as a disorder.' },
        { q: 'What did the elderly professor suggest?', options: ['Real frauds rarely worry about being frauds.', 'Everyone is a fraud.', 'Lecturers should sleep more.'], a: 'Real frauds rarely worry about being frauds.' },
    ],
    vocab: `conviction|meggyőződés|KONVIKSÖN
insidious|alattomos|INSZIDIÖSZ
dispel|eloszlat|DISZPEL
forestall|megelőz, elejét veszi|FÓRSZTÓL
procrastinate|halogat|PROKRESZTINÉJT
scepticism|kétkedés, szkepszis|SZKEPTISZIZM`,
},
{
    id: 'lib-c1-the-negotiation', level: 'C1', kind: 'Történet', icon: 'fa-handshake-simple',
    title: 'The Last Offer',
    text: `By the time the clock on the wall of the hotel conference room showed two in the morning, the negotiations had been going on for nineteen hours, and Krisztina Halász was beginning to suspect that her opponent had no intention of reaching an agreement at all.

She represented a consortium of Hungarian farmers whose land lay in the path of a proposed motorway. Across the table sat Gerald Ashworth, a silver-haired lawyer for the international construction company, whose reputation for exhausting his counterparts into submission was well deserved. Throughout the day, he had made a series of offers, each marginally better than the last, each accompanied by the warning that it would be withdrawn if not accepted immediately. Krisztina had rejected every one.

The farmers' position was not, in truth, especially strong. The government had already approved the route, and if negotiations failed, the land could be compulsorily purchased at a price set by an official valuer – almost certainly lower than anything on the table. Ashworth knew this. So did she. Her task was to extract as much as possible without ever revealing how much she feared a breakdown.

At a quarter past two, Ashworth leaned back in his chair and delivered what he described as his "final, final offer". It was eight per cent higher than his previous one. Then he looked at her with an expression of weary patience, as if they both knew that the game was over.

Krisztina did something she had never done in twenty years of practice. She closed her folder, stood up, thanked him courteously for his time and walked out of the room.

She did not go far: only to the hotel bar, where she ordered a mineral water and sat with her heart pounding, trying to look like a woman who had nothing left to lose. She had calculated that the company's project timeline could not absorb the delay that compulsory purchase would entail – months of legal procedures, potential appeals, damaging press coverage. But calculation was one thing; nerve was another.

Eleven minutes later, Ashworth's junior associate appeared at her elbow and asked, with careful politeness, whether she might be willing to return.

The agreement signed at four o'clock that morning gave the farmers thirty-one per cent more than the "final, final offer". As they shook hands, Ashworth regarded her with something that might almost have been admiration.

"I've been doing this for thirty-five years," he said. "Nobody has ever walked out on me before."

"I know," said Krisztina. "That's why it worked."`,
    questions: [
        { q: 'What was Ashworth known for?', options: ['Being generous', 'Exhausting his opponents into giving in', 'Losing cases'], a: 'Exhausting his opponents into giving in' },
        { q: 'Why was the farmers\' position weak?', options: ['They had no lawyer.', 'The land could be compulsorily purchased if talks failed.', 'They wanted to sell quickly.'], a: 'The land could be compulsorily purchased if talks failed.' },
        { q: 'What was Krisztina\'s calculation?', options: ['The company couldn\'t afford the delay of compulsory purchase.', 'The government would change the route.', 'Ashworth was about to retire.'], a: 'The company couldn\'t afford the delay of compulsory purchase.' },
        { q: 'Why did her strategy work, according to her last line?', options: ['Because nobody had ever done it to him before', 'Because she had more money', 'Because the farmers threatened him'], a: 'Because nobody had ever done it to him before' },
    ],
    vocab: `consortium|konzorcium|KONSZÓRCIUM
counterpart|tárgyalópartner, megfelelő|KÁUNTERPÁRT
compulsorily|kötelezően, kényszerrel|KOMPALSZERILI
extract|kicsikar, kinyer|IKSZTREKT
entail|maga után von|INTÉJL
nerve|bátorság, idegek|NÖRV`,
},
{
    id: 'lib-c1-placebo', level: 'C1', kind: 'Ismeretterjesztő', icon: 'fa-capsules',
    title: 'The Curious Power of the Placebo',
    text: `In clinical trials, the placebo is traditionally the villain of the piece – or at least the obstacle. A new drug, to be approved, must demonstrate that it performs better than an inert substance, typically a sugar pill, given to a control group that does not know which treatment it is receiving. That the placebo group frequently reports significant improvement has long been regarded as a nuisance: statistical noise to be subtracted from the real effect.

Over the past few decades, however, researchers have begun to take the placebo effect seriously as a phenomenon in its own right, and what they have discovered is both fascinating and unsettling.

The effect is far from imaginary. Brain imaging studies have shown that when patients receive a placebo they believe to be a painkiller, their brains release endorphins, the body's own natural opioids, producing measurable reductions in pain. In patients with Parkinson's disease, placebos have been shown to trigger the release of dopamine. The body, it appears, is capable of producing some of its own medicine when the mind expects it to.

Even more striking is the influence of context. Expensive placebos work better than cheap ones. Two pills are more effective than one. Capsules outperform tablets, and injections outperform capsules. Colour matters too: in some studies, blue pills were more effective as sedatives and red ones as stimulants. The warmth and confidence of the doctor administering the treatment has a measurable effect on outcomes.

Perhaps the most counterintuitive finding concerns so-called "open-label" placebos. In several trials, patients with conditions such as irritable bowel syndrome or chronic back pain were given pills and told explicitly that they contained no active ingredient – yet many still reported meaningful improvement. Researchers speculate that the ritual of taking a pill, combined with the explanation that the body can respond to such rituals, may be sufficient to activate healing mechanisms.

It is essential not to overstate these findings. Placebos cannot shrink tumours, cure infections or repair broken bones. Their effects are most pronounced for subjective symptoms such as pain, nausea and fatigue.

Nevertheless, the research raises profound questions about the nature of healing. If expectations, rituals and the quality of the relationship between doctor and patient can produce real physiological changes, then the humane, attentive aspects of medical care – so often squeezed out by time pressure – may be not a luxury but part of the treatment itself.`,
    questions: [
        { q: 'How was the placebo effect traditionally viewed in clinical trials?', options: ['As a cure', 'As a nuisance to be subtracted', 'As dangerous'], a: 'As a nuisance to be subtracted' },
        { q: 'What did brain imaging show?', options: ['Placebos release natural painkillers like endorphins.', 'Placebos have no effect on the brain.', 'Placebos damage the brain.'], a: 'Placebos release natural painkillers like endorphins.' },
        { q: 'What is surprising about "open-label" placebos?', options: ['They are very expensive.', 'They work even when patients know they are placebos.', 'They are always blue.'], a: 'They work even when patients know they are placebos.' },
        { q: 'What does the writer conclude?', options: ['Placebos should replace real medicine.', 'Humane aspects of care may be part of the treatment.', 'Doctors should prescribe more pills.'], a: 'Humane aspects of care may be part of the treatment.' },
    ],
    vocab: `inert|hatástalan, közömbös|INÖRT
nuisance|bosszúság, kellemetlenség|NJÚSZENSZ
unsettling|nyugtalanító|ANSZETLING
sedative|nyugtató|SZEDATIV
counterintuitive|a józan észnek ellentmondó|KÁUNTERINTJÚITIV
nausea|hányinger|NÓZIA`,
},
{
    id: 'lib-c1-the-bookshop', level: 'C1', kind: 'Történet', icon: 'fa-book',
    title: 'The Bookshop at the End of the Street',
    text: `The bookshop had been losing money for eleven years, a fact that Lőrinc Mészáros acknowledged to himself every January when he reviewed the accounts, and then carefully forgot for the remaining eleven months. It occupied a narrow building at the quiet end of a street in Szeged's old town, its windows crowded with faded cardboard displays and a sleeping tabby cat whose name, nobody could remember.

His customers were few but loyal: a retired physics teacher who came every Tuesday to argue about history; a group of students who used the back room, without buying anything, as an unofficial reading club; an elderly woman who ordered obscure Scandinavian crime novels and returned each one with annotated corrections of the translation. Lőrinc knew all of their names and most of their troubles.

His accountant, a brisk young woman named Dorottya, had been urging him for two years to sell the building to a developer who wanted to convert it into a boutique hotel. The offer was generous – enough, she pointed out, for him to retire comfortably at sixty-three and never worry about money again.

He finally agreed in March. He told himself it was the sensible thing to do.

He did not anticipate what happened next. Word spread, initially among the regular customers, then through the students' social media accounts, then to a local radio station. Within a fortnight, a petition to "save the bookshop" had gathered eleven thousand signatures. People Lőrinc had never seen before began arriving to buy books – not one or two, but armfuls. A retired architect offered to redesign the shop at no charge. The students organised a series of readings by local authors, which drew such crowds that people stood on the pavement outside, listening through the open door.

Lőrinc was bewildered and, to his own surprise, deeply moved. On the last day before the sale was due to be finalised, the physics teacher came in, as usual, on a Tuesday.

"You know," the old man said, "for years I've assumed that you were doing all this for us. It never occurred to me that we might need to do something for you."

Lőrinc phoned the developer the following morning and withdrew from the sale. The shop has now been profitable for three consecutive years – modestly, but enough. Dorottya, the accountant, has become one of its most regular customers. The cat, it has been decided, is called Tuesday.`,
    questions: [
        { q: 'What did Lőrinc do every January?', options: ['He closed the shop for a month.', 'He reviewed the accounts and saw the shop was losing money.', 'He bought new books.'], a: 'He reviewed the accounts and saw the shop was losing money.' },
        { q: 'Who wanted to buy the building?', options: ['A university', 'A developer planning a boutique hotel', 'The city council'], a: 'A developer planning a boutique hotel' },
        { q: 'What happened after people heard about the sale?', options: ['Nobody cared.', 'A large community campaign supported the shop.', 'The shop closed immediately.'], a: 'A large community campaign supported the shop.' },
        { q: 'What did the physics teacher realise?', options: ['That the community might need to help Lőrinc', 'That physics books were not selling', 'That the cat had no name'], a: 'That the community might need to help Lőrinc' },
    ],
    vocab: `acknowledge|elismer, beismer|EKNOLIDZS
annotate|jegyzetekkel ellát|ENOTÉJT
brisk|fürge, határozott|BRISZK
petition|petíció, aláírásgyűjtés|PETISÖN
bewildered|értetlen, megzavarodott|BIVILDERD
consecutive|egymást követő|KONSZEKJUTIV`,
},
{
    id: 'lib-c1-four-day-week-debate', level: 'C1', kind: 'Érvelő cikk', icon: 'fa-business-time',
    title: 'Should We Measure Work in Hours?',
    text: `The forty-hour working week, which most of us regard as a natural feature of economic life, is in fact a relatively recent invention. It was the product of decades of labour activism in the late nineteenth and early twentieth centuries, when it represented a dramatic improvement on the sixty or seventy hours that factory workers had previously been expected to endure. It was also, crucially, designed for an industrial economy, in which output was closely tied to the time workers spent at their machines.

For a large proportion of today's workforce, that link has become tenuous. The output of a software developer, a lawyer or a teacher depends far more on concentration, creativity and judgement than on the number of hours spent at a desk. Indeed, there is considerable evidence that productivity in cognitively demanding work declines sharply after a certain point, so that the final hours of a long day may contribute little or even be counterproductive, as tired workers make mistakes that must later be corrected.

This has prompted renewed interest in shorter working weeks. Large-scale trials in Iceland, the United Kingdom and elsewhere have found that many organisations were able to reduce working hours by around twenty per cent with no loss of productivity, while employees reported markedly lower levels of stress and burnout. Proponents argue that the benefits extend beyond the workplace: more time for family, community involvement and rest could have significant effects on public health and gender equality, since women continue to shoulder a disproportionate share of unpaid domestic work.

Sceptics raise legitimate objections. Productivity gains observed in trials may reflect the enthusiasm of self-selected participants rather than a sustainable change. In sectors such as healthcare, education and retail, where services must be provided for a fixed number of hours, reducing working time without reducing pay would require hiring additional staff, at considerable cost. There is also a risk that work simply becomes more intense, compressing the same pressures into fewer days.

Perhaps the most interesting implication of the debate lies not in the specific number of days but in the underlying question: why do we continue to measure work primarily in time at all? An economy that rewarded results rather than presence might allow for far greater flexibility – though it would also demand much clearer thinking about what, in any given job, a "result" actually is.`,
    questions: [
        { q: 'For what kind of economy was the forty-hour week designed?', options: ['A digital economy', 'An industrial economy', 'An agricultural economy'], a: 'An industrial economy' },
        { q: 'What happens to productivity in demanding work after a certain point?', options: ['It increases.', 'It declines sharply.', 'It stays the same.'], a: 'It declines sharply.' },
        { q: 'Which objection do sceptics raise?', options: ['Trial participants may have been unusually enthusiastic.', 'Workers don\'t want more free time.', 'It would reduce gender equality.'], a: 'Trial participants may have been unusually enthusiastic.' },
        { q: 'What underlying question does the writer find most interesting?', options: ['How many days we should work', 'Why we measure work primarily in time', 'Who should pay for extra staff'], a: 'Why we measure work primarily in time' },
    ],
    vocab: `endure|elvisel, kibír|INDJÚR
tenuous|gyenge, laza (kapcsolat)|TENJUÖSZ
counterproductive|kontraproduktív, ártalmas|KÁUNTERPRODAKTIV
proponent|támogató, szószóló|PROPÓUNENT
disproportionate|aránytalan|DISZPROPÓRSÖNIT
compress|összesűrít|KOMPRESZ`,
},
{
    id: 'lib-c1-the-violinist', level: 'C1', kind: 'Történet', icon: 'fa-music',
    title: 'The Audition',
    text: `Dóra had been preparing for the audition for four years, if one counted only the conscious preparation, and for twenty if one counted everything: the lessons that began when she was five, the weekends sacrificed, the competitions, the tendinitis in her left wrist that had cost her an entire year of study. The position on offer – second violin in one of Europe's most prestigious orchestras – was the kind that became vacant perhaps once a decade.

The audition was conducted behind a screen, a practice introduced decades earlier to eliminate bias. The panel would hear only the music; they would not know her name, her age, her nationality or her gender. She had been instructed to remove her shoes before walking onto the stage, so that the sound of her footsteps would not betray anything.

She played the required Mozart concerto movement cleanly, and then the orchestral excerpts: a passage from Strauss, another from Brahms. Her hands were cold, but her intonation was secure. She felt, as she lowered the bow, that she had played well – not brilliantly, perhaps, but well.

There was a long silence from behind the screen. Then a voice asked her to play the Brahms excerpt again, "a little more freely this time, as if you were not being judged".

She almost laughed. For twenty years, she had done nothing but be judged. Every note she had ever played in public had been measured, compared and scored. She realised, standing barefoot on the polished stage, that she no longer knew how to play any other way.

And so, for reasons she could never afterwards fully explain, she did not play the Brahms excerpt again. Instead, she played a slow Hungarian folk melody that her grandmother used to sing in the kitchen, a melody she had not touched since childhood. It was not on the list. It was, by any professional standard, an absurd thing to do.

When she finished, the silence was even longer than before.

She did not get the position. The letter, two weeks later, was polite and impersonal. But enclosed with it was a handwritten note, unsigned, which she has kept ever since. It said: "We could not offer you the chair. But please never stop playing like that."

Dóra now teaches at a music school in Kecskemét. She tells her students that technique is essential and that competitions matter. And then, at the end of every lesson, she asks them to play something purely for themselves.`,
    questions: [
        { q: 'Why was the audition conducted behind a screen?', options: ['To reduce nervousness', 'To eliminate bias', 'For better acoustics'], a: 'To eliminate bias' },
        { q: 'What did the panel ask her to do?', options: ['Play faster', 'Play the Brahms excerpt more freely', 'Play a folk song'], a: 'Play the Brahms excerpt more freely' },
        { q: 'What did Dóra play instead?', options: ['The Mozart concerto again', 'A Hungarian folk melody', 'Nothing'], a: 'A Hungarian folk melody' },
        { q: 'What does she now ask her students to do?', options: ['Play only competition pieces', 'Play something purely for themselves', 'Practise behind a screen'], a: 'Play something purely for themselves' },
    ],
    vocab: `audition|meghallgatás, próbajáték|ÓDISÖN
tendinitis|ínhüvelygyulladás|TENDINÁJTISZ
excerpt|részlet|EKSZÖRPT
intonation|intonáció, hangtisztaság|INTONÉJSÖN
bow|vonó|BÓU
absurd|abszurd, képtelen|EBZÖRD`,
},
{
    id: 'lib-c1-rewilding', level: 'C1', kind: 'Ismeretterjesztő', icon: 'fa-paw',
    title: 'Letting Nature Take Back Control',
    text: `For much of the twentieth century, conservation was essentially defensive. Its guiding principle was to protect what remained: to fence off nature reserves, to preserve particular species and habitats in roughly the state in which they had been found, and to manage them intensively to keep them that way. In recent years, a more ambitious and considerably more controversial philosophy has gained ground. It is known as rewilding.

At its core, rewilding seeks not to preserve landscapes in a fixed condition but to restore the natural processes that shape them, and then, as far as possible, to step back. In practice, this often involves reintroducing species that have disappeared from an area – particularly large herbivores and predators, whose influence on ecosystems is disproportionately great.

The most celebrated example is the return of wolves to Yellowstone National Park in the United States in 1995, after an absence of seventy years. Without wolves, the park's elk population had grown so large that it was overgrazing riverbanks, preventing young trees from becoming established. Once the wolves returned, the elk not only declined in number but changed their behaviour, avoiding open valleys where they were vulnerable. Willows and aspens began to recover; birds returned to nest in them; beavers, finding new building materials, constructed dams that created ponds for fish and amphibians. This cascade of effects, ecologists argue, demonstrates how a single species can transform an entire landscape – although some researchers have since cautioned that the story is more complex than its popular version suggests.

In Europe, rewilding projects have reintroduced bison to forests in Romania and the Netherlands, wild horses to former farmland and beavers to rivers in Britain, where they had been extinct for four hundred years.

Not everyone is enthusiastic. Farmers fear for their livestock when predators return; landowners object to the loss of productive land; and some conservationists worry that a hands-off approach may allow invasive species to flourish or rare habitats, which have been shaped by centuries of human activity, to disappear.

Proponents respond that rewilding need not exclude people. Many projects generate income through eco-tourism and create jobs in rural areas that have suffered from depopulation. More fundamentally, they argue that in an era of accelerating biodiversity loss and climate change, protecting fragments of nature is no longer sufficient. Ecosystems that are allowed to function fully, they contend, are more resilient – and, in the end, more capable of looking after themselves than we are of looking after them.`,
    questions: [
        { q: 'How does rewilding differ from traditional conservation?', options: ['It focuses on fencing reserves.', 'It aims to restore natural processes and then step back.', 'It only protects plants.'], a: 'It aims to restore natural processes and then step back.' },
        { q: 'What happened after wolves returned to Yellowstone?', options: ['Elk numbers increased.', 'A cascade of ecological recovery occurred.', 'The wolves left again.'], a: 'A cascade of ecological recovery occurred.' },
        { q: 'Which objection to rewilding is mentioned?', options: ['Farmers fear for their livestock.', 'It is too cheap.', 'Animals become too tame.'], a: 'Farmers fear for their livestock.' },
        { q: 'What do proponents argue?', options: ['Protecting fragments of nature is no longer enough.', 'People should leave rural areas.', 'Tourism should be banned.'], a: 'Protecting fragments of nature is no longer enough.' },
    ],
    vocab: `herbivore|növényevő|HÖRBIVÓR
predator|ragadozó|PREDATER
overgraze|túllegeltet|ÓUVERGRÉJZ
cascade|láncreakció, kaszkád|KESZKÉJD
livestock|haszonállatok|LÁJVSZTOK
depopulation|elnéptelenedés|DÍPOPJULÉJSÖN`,
},
{
    id: 'lib-c1-grief-letters', level: 'C1', kind: 'Történet', icon: 'fa-pen-fancy',
    title: 'Letters to No One',
    text: `After her husband died, Klára Pásztor began writing him letters.

She had not intended to. The grief counsellor her daughter had insisted she see – a soft-spoken young man with an irritating habit of nodding before she had finished her sentences – had suggested it as an "exercise", and Klára had dismissed the idea as sentimental nonsense. Then, at three o'clock one sleepless morning, about six weeks after the funeral, she found herself at the kitchen table with a pen and a pad of lined paper, writing: "Dear Imre, you have left the garage in a terrible state."

It was not the letter she would have expected to write. She had imagined, if she had imagined anything, eloquent declarations of love and loss. Instead, she found herself recording the trivial details that now filled her days: the boiler that made a strange noise which only he had known how to fix; the neighbour's new dog; a programme on television he would have hated. She told him that their granddaughter had passed her driving test, that the plum tree he had planted had produced its first serious harvest, and that she was still furious with him for not going to the doctor sooner.

She wrote almost every night for a year. Some letters were a single line; others ran to ten pages. She never reread them. She kept them in a shoebox at the bottom of the wardrobe.

What surprised her, she later reflected, was how much of the writing was not sad at all. Writing to Imre meant continuing a conversation that had lasted forty-six years, and conversations with Imre had always involved a great deal of laughter and a certain amount of bickering. In the letters, she argued with him about politics, mocked his taste in music and recounted gossip she knew he would enjoy. Gradually, almost imperceptibly, the letters became less frequent – not because she missed him less, but because she needed him less urgently to listen.

On the first anniversary of his death, she took the shoebox to the bottom of the garden, intending to burn its contents. She stood there for a long time with a box of matches in her hand.

Then she went back inside, put the shoebox on the top shelf of the wardrobe, made herself a cup of coffee and began, for the first time in a year, to write a letter to someone who could reply: an old friend she had lost touch with, who lived in a village near the lake.`,
    questions: [
        { q: 'Why did Klára start writing letters?', options: ['Her daughter asked her to.', 'A grief counsellor suggested it.', 'She found Imre\'s old letters.'], a: 'A grief counsellor suggested it.' },
        { q: 'What were her letters mostly about?', options: ['Declarations of love', 'Everyday details and conversation', 'Legal matters'], a: 'Everyday details and conversation' },
        { q: 'Why did the letters become less frequent?', options: ['She missed him less.', 'She needed him less urgently to listen.', 'She ran out of paper.'], a: 'She needed him less urgently to listen.' },
        { q: 'What did she do on the first anniversary?', options: ['She burned the letters.', 'She kept the letters and wrote to an old friend.', 'She moved house.'], a: 'She kept the letters and wrote to an old friend.' },
    ],
    vocab: `grief|gyász|GRÍF
counsellor|tanácsadó, terapeuta|KÁUNSZELER
eloquent|ékesszóló|ELOKVENT
trivial|jelentéktelen|TRIVIÖL
bicker|civakodik|BIKER
imperceptibly|észrevétlenül|IMPERSZEPTIBLI`,
},
{
    id: 'lib-c1-universal-income', level: 'C1', kind: 'Érvelő cikk', icon: 'fa-hand-holding-dollar',
    title: 'Money for Nothing? The Case for Universal Basic Income',
    text: `The idea that every citizen should receive a regular, unconditional payment from the state, regardless of whether they work, has a surprisingly long history. It was proposed in various forms by Thomas Paine in the eighteenth century and debated seriously by economists of both left and right in the twentieth. In recent years, however, universal basic income (UBI) has moved from the margins of political debate towards the mainstream, propelled by anxieties about automation and the precariousness of modern employment.

Advocates advance several arguments. The first is simplicity. Existing welfare systems are frequently complex, intrusive and expensive to administer, requiring claimants to prove their eligibility repeatedly and penalising them for taking on part-time or temporary work. A universal payment would eliminate much of this bureaucracy and the stigma associated with claiming benefits.

The second argument is security. If, as some forecasts suggest, artificial intelligence and robotics eliminate large numbers of jobs, a basic income could provide a floor beneath which no one would fall, allowing people to retrain, care for relatives or pursue socially valuable but unpaid activities.

Critics, however, raise formidable objections. The most obvious is cost: providing every adult with a meaningful income would require either enormous tax increases or the dismantling of other public services. A payment set too low would fail to lift people out of poverty; one set high enough to do so might be fiscally unsustainable. There are also concerns about incentives. Would a guaranteed income discourage people from working, particularly in unpleasant or poorly paid jobs?

The evidence from pilot schemes is suggestive but inconclusive. A two-year experiment in Finland, which gave a monthly payment to two thousand unemployed people, found that recipients reported better wellbeing and less stress, while their employment rates were slightly higher than those of a control group – though the effect was modest. Trials in Kenya, India and several North American cities have produced broadly similar findings: little evidence that people stop working, and considerable evidence of improved health and financial stability.

Yet these experiments have been limited in scale and duration, and their participants knew that the payments would end. Whether a permanent, nationwide scheme would produce the same results remains genuinely uncertain. UBI may prove to be either a visionary response to a transformed economy or an expensive answer to the wrong question. What is clear is that the debate it has provoked – about the purpose of work and the obligations of society – is unlikely to disappear.`,
    questions: [
        { q: 'What has brought UBI into the mainstream recently?', options: ['Rising birth rates', 'Anxieties about automation and insecure jobs', 'A decline in taxes'], a: 'Anxieties about automation and insecure jobs' },
        { q: 'Which advantage of UBI is mentioned?', options: ['It would reduce bureaucracy and stigma.', 'It would be very cheap.', 'It would replace all jobs.'], a: 'It would reduce bureaucracy and stigma.' },
        { q: 'What did the Finnish experiment find?', options: ['People stopped working.', 'Better wellbeing and slightly higher employment', 'No effect at all'], a: 'Better wellbeing and slightly higher employment' },
        { q: 'Why are the pilot results considered inconclusive?', options: ['They were limited in scale and duration.', 'They were not published.', 'Too many people took part.'], a: 'They were limited in scale and duration.' },
    ],
    vocab: `unconditional|feltétel nélküli|ANKONDISÖNÖL
propel|előrelendít|PROPEL
precariousness|bizonytalanság|PRIKERIÖSZNESZ
eligibility|jogosultság|ELIDZSIBILITI
formidable|komoly, félelmetes|FÓRMIDABL
fiscally|költségvetési szempontból|FISZKALI`,
},
{
    id: 'lib-c1-the-understudy', level: 'C1', kind: 'Történet', icon: 'fa-masks-theater',
    title: 'The Understudy',
    text: `For three seasons, Benedek Rácz had been the understudy for the leading role in the National Theatre's production of a celebrated Hungarian tragedy. In that time, he had learned every line, every movement and every pause of a part he had never once performed in front of an audience. The actor who played it, a beloved veteran named Zsigmond Kertész, had a constitution of iron and a fierce pride in never missing a performance.

Benedek attended every evening, sitting in a cramped dressing room with a cup of cold tea and a crossword, ready for a call that never came. He had come to regard himself, with a self-mockery that only partially concealed his bitterness, as an insurance policy that would never be claimed.

Then, on a Tuesday evening in November, twenty minutes before curtain-up, the stage manager burst into his dressing room. Kertész had collapsed in the wings with severe chest pain and had been taken to hospital. The performance was sold out. Benedek was going on.

What he remembered afterwards was not fear, exactly, but a strange, cold clarity. He put on a costume that was slightly too large, listened to an announcement informing the audience of the change, heard a ripple of disappointment pass through the auditorium, and walked onto the stage.

He did not attempt to imitate Kertész. Over three years of watching, he had developed his own understanding of the character – less monumental, more vulnerable, a man frightened by the very power he sought. In the second act, during the great monologue, he did something Kertész had never done: he delivered the final lines almost in a whisper. The silence in the auditorium was absolute.

At the curtain call, the applause went on for nearly ten minutes.

Kertész recovered, though his doctors advised him to retire. A week later, he asked Benedek to visit him in hospital. The old man was pale but alert, and he had heard about the performance from half a dozen friends.

"They tell me you whispered the monologue," he said.

"I'm sorry," said Benedek. "I know it wasn't how you played it."

Kertész studied him for a long moment. "For thirty years," he said, "I shouted those lines because I was afraid that if I didn't, nobody would listen. It never occurred to me that the opposite might be true." He paused. "The part is yours now. Don't waste it."`,
    questions: [
        { q: 'Why had Benedek never performed the role?', options: ['He wasn\'t good enough.', 'Kertész never missed a performance.', 'The play was cancelled.'], a: 'Kertész never missed a performance.' },
        { q: 'How did Benedek play the character?', options: ['Exactly like Kertész', 'In his own, more vulnerable way', 'As a comedy'], a: 'In his own, more vulnerable way' },
        { q: 'What did he do differently in the monologue?', options: ['He shouted it.', 'He delivered the final lines almost in a whisper.', 'He forgot the lines.'], a: 'He delivered the final lines almost in a whisper.' },
        { q: 'What did Kertész realise?', options: ['That being quiet could make people listen', 'That Benedek should leave the theatre', 'That he should return to the stage'], a: 'That being quiet could make people listen' },
    ],
    vocab: `understudy|beugró színész|ANDERSZTADI
constitution|szervezet, alkat|KONSZTITJÚSÖN
cramped|szűkös|KREMPT
wings|takarás (színpad oldala)|VINGZ
ripple|hullám, moraj|RIPL
monumental|monumentális, hatalmas|MONJUMENTÖL`,
},
{
    id: 'lib-c1-cities-heat', level: 'C1', kind: 'Ismeretterjesztő', icon: 'fa-temperature-high',
    title: 'Cooling the Overheated City',
    text: `On a hot summer afternoon, the centre of a large city can be as much as ten degrees warmer than the surrounding countryside. This phenomenon, known as the urban heat island effect, arises because cities are built from materials such as asphalt, concrete and brick that absorb solar radiation during the day and release it slowly at night. Dark roofs and roads, a scarcity of vegetation, heat emitted by vehicles and air-conditioning units, and the canyon-like arrangement of tall buildings that traps warm air all compound the problem.

As climate change makes heatwaves more frequent and more intense, the consequences are becoming increasingly serious. Extreme heat is already the deadliest form of weather-related disaster in Europe; tens of thousands of excess deaths were recorded during recent summers, disproportionately among the elderly, the chronically ill and people living alone in poorly ventilated flats. Heat also reduces labour productivity, strains electricity grids and damages infrastructure.

Cities are responding with a range of strategies, some ancient and some highly technological. The simplest and most effective is greenery. Trees provide shade and cool the surrounding air through evapotranspiration, the process by which plants release water vapour. A mature tree can have a cooling effect equivalent to several air-conditioning units, without consuming any electricity. Paris, Barcelona and Vienna have embarked on ambitious programmes to plant hundreds of thousands of trees and to convert car parks and school playgrounds into shaded green spaces.

Another approach involves changing the surfaces themselves. "Cool roofs" painted white or coated with reflective materials can remain significantly cooler than conventional dark roofs. Some cities are experimenting with lighter-coloured paving and permeable surfaces that allow rainwater to soak in and evaporate.

Water features, from fountains to restored urban rivers that had been buried beneath roads in the twentieth century, can also provide relief. And architects are rediscovering traditional techniques from hot climates: narrow, shaded streets, thick walls, courtyards and cross-ventilation.

None of these measures will, on its own, neutralise the effects of a warming planet. But taken together, they can make the difference between a city that is merely uncomfortable during a heatwave and one that is genuinely dangerous. As one urban planner has put it, the most important infrastructure of the coming century may not be made of steel and concrete at all, but of leaves and shade.`,
    questions: [
        { q: 'Why are city centres warmer than the countryside?', options: ['They are closer to the sun.', 'Their materials absorb and release heat, among other factors.', 'People produce body heat.'], a: 'Their materials absorb and release heat, among other factors.' },
        { q: 'Who is most at risk from extreme heat?', options: ['Young athletes', 'The elderly and chronically ill', 'Tourists'], a: 'The elderly and chronically ill' },
        { q: 'Why are trees so effective?', options: ['They provide shade and cool the air through evapotranspiration.', 'They block the wind.', 'They absorb noise.'], a: 'They provide shade and cool the air through evapotranspiration.' },
        { q: 'What does the urban planner\'s quote suggest?', options: ['Steel and concrete are most important.', 'Green infrastructure may be the most important.', 'Cities should be abandoned.'], a: 'Green infrastructure may be the most important.' },
    ],
    vocab: `radiation|sugárzás|RÉJDIÉJSÖN
compound|súlyosbít|KOMPÁUND
excess deaths|többlethalálozás|EKSZESZ DESZ
ventilated|szellőztetett|VENTILÉJTID
evapotranspiration|párolgás és kipárologtatás|IVEPÓTRENSZPIRÉJSÖN
permeable|áteresztő|PÖRMIABL`,
},
{
    id: 'lib-c1-the-diagnosis', level: 'C1', kind: 'Történet', icon: 'fa-stethoscope',
    title: 'Second Opinion',
    text: `Dr Anna Juhász had been a general practitioner in the same small town for twenty-two years, long enough to have treated three generations of some families and to have developed what she privately called her "radar" – an instinct, not always explicable, that something was wrong even when the symptoms suggested otherwise.

The radar went off on a grey Wednesday morning when Gergely Szűcs, a twenty-nine-year-old mechanic, came in complaining of tiredness and occasional headaches. He was apologetic about taking up her time. He had been working long hours, he said, and his girlfriend had made the appointment. His blood pressure was normal; his blood tests, which had come back the previous day, were unremarkable. Every indication pointed to stress and overwork.

And yet. There was something about the way he occasionally hesitated before finding a word, something about a slight asymmetry in his smile that she was not entirely sure she was not imagining. When she asked him to touch his nose with his eyes closed, he did so without difficulty. When she asked him to walk in a straight line, he managed that too, if perhaps a fraction less steadily than she would have liked.

She knew what the protocol suggested: rest, a follow-up appointment in a month, perhaps a referral to a psychologist for stress management. She also knew that requesting an urgent brain scan for a young man with normal test results would be regarded by the regional hospital, already overwhelmed with patients, as an overreaction. She would need to justify it, and her justification consisted of little more than an intuition she could not fully articulate.

She requested it anyway, and spent twenty minutes on the phone persuading a sceptical radiologist to schedule it within the week.

The scan revealed a slow-growing benign tumour pressing against the language centre of Gergely's brain. It was operable, the neurosurgeon said, and because it had been caught early, the prognosis was excellent. Another six months, and the outcome might have been very different.

Gergely made a full recovery. The following spring, he came into the surgery with a gift: a small, beautifully restored vintage clock he had repaired himself.

Dr Juhász keeps it on her desk. When younger colleagues ask her how she knew, she tells them honestly that she didn't. "Medicine is evidence," she says. "But sometimes the evidence is a feeling you've learned, over twenty years, not to ignore."`,
    questions: [
        { q: 'What did all the test results suggest?', options: ['A serious illness', 'Stress and overwork', 'High blood pressure'], a: 'Stress and overwork' },
        { q: 'What made Dr Juhász suspicious?', options: ['His blood tests', 'Small hesitations with words and a slight asymmetry in his smile', 'His girlfriend\'s comments'], a: 'Small hesitations with words and a slight asymmetry in his smile' },
        { q: 'Why was requesting a scan difficult?', options: ['It was too expensive for Gergely.', 'The hospital might see it as an overreaction.', 'There was no scanner in the region.'], a: 'The hospital might see it as an overreaction.' },
        { q: 'What does Dr Juhász tell younger colleagues?', options: ['Always follow the protocol.', 'Sometimes a learned feeling is evidence too.', 'Never trust test results.'], a: 'Sometimes a learned feeling is evidence too.' },
    ],
    vocab: `general practitioner|háziorvos|DZSENERÖL PREKTISÖNER
explicable|megmagyarázható|EKSZPLIKABL
asymmetry|aszimmetria|ÉJSZIMETRI
referral|beutaló|RIFÖRÖL
articulate|megfogalmaz|ÁRTIKJULÉJT
prognosis|kórjóslat, kilátás|PROGNÓUSZISZ`,
},
{
    id: 'lib-c1-tourism-authenticity', level: 'C1', kind: 'Esszé', icon: 'fa-camera-retro',
    title: 'The Search for the Authentic',
    text: `Few words are invoked as frequently in contemporary travel writing as "authentic". Guidebooks promise authentic local cuisine; websites advertise authentic experiences; travellers boast of having found an authentic village untouched by tourism. The word has become a kind of currency, conferring value on whatever it is attached to. Yet the more closely one examines it, the more elusive its meaning becomes.

What, precisely, makes an experience authentic? The implicit answer is usually that it is unaffected by tourism itself: that the meal, the festival or the craft would exist in exactly the same form if no visitor had ever arrived. The authentic traveller, in this view, is an invisible observer, glimpsing a culture as it "really" is.

There is an obvious paradox here. The moment a place is discovered and celebrated for its authenticity, it begins to change. Visitors arrive; locals open guesthouses; the traditional dance once performed at weddings is staged twice nightly for an audience. The authentic becomes, in the sociologist Dean MacCannell's phrase, "staged authenticity" – a performance designed to satisfy the visitor's desire for the genuine. Travellers then move on in search of somewhere more remote, and the cycle repeats.

But the paradox runs deeper. The notion that a culture has a single, fixed, "real" form that tourism corrupts is itself questionable. Cultures have always evolved through contact with outsiders – through trade, migration, conquest and exchange. The tomato, now considered essential to Italian cuisine, arrived from the Americas in the sixteenth century. Paprika, the very emblem of Hungarian cooking, has a similar history. To demand that a place remain frozen in some idealised past, for the benefit of visitors seeking escape from modernity, is to deny its inhabitants the right to change that the visitors themselves take for granted.

None of this means that all tourism is equally benign or that the commercialisation of culture raises no concerns. The issue is not whether a tradition has been adapted for visitors, but who controls that adaptation and who benefits from it.

Perhaps the more useful question is not whether an experience is authentic, but whether it is honest – whether it is offered openly, on terms set by the people who provide it, rather than consumed as a spectacle under the illusion that one is not there at all. The most authentic thing a traveller can do may be to acknowledge their own presence.`,
    questions: [
        { q: 'What is usually meant by an "authentic" experience?', options: ['One that is expensive', 'One unaffected by tourism', 'One recommended in a guidebook'], a: 'One unaffected by tourism' },
        { q: 'What is "staged authenticity"?', options: ['A performance designed to satisfy visitors\' desire for the genuine', 'A real wedding', 'A theatre review'], a: 'A performance designed to satisfy visitors\' desire for the genuine' },
        { q: 'Why does the writer mention tomatoes and paprika?', options: ['To recommend dishes', 'To show cultures have always changed through contact', 'To criticise Italian food'], a: 'To show cultures have always changed through contact' },
        { q: 'What question does the writer find more useful?', options: ['Whether an experience is cheap', 'Whether an experience is honest', 'Whether an experience is remote'], a: 'Whether an experience is honest' },
    ],
    vocab: `invoke|hivatkozik, felidéz|INVÓUK
confer|ráruház, ad|KONFÖR
elusive|megfoghatatlan|ILÚSZIV
paradox|paradoxon|PERADOKSZ
emblem|jelkép|EMBLEM
benign|jóindulatú, ártalmatlan|BINÁJN`,
},
{
    id: 'lib-c1-the-chess-machine', level: 'C1', kind: 'Ismeretterjesztő', icon: 'fa-chess-knight',
    title: 'The Mechanical Turk',
    text: `In 1770, a Hungarian inventor named Wolfgang von Kempelen presented a remarkable machine at the court of Empress Maria Theresa in Vienna. It consisted of a large wooden cabinet, on top of which sat a life-sized figure dressed in Ottoman robes and a turban. Before each demonstration, Kempelen would open the cabinet's doors one by one to reveal an intricate mechanism of gears, wheels and levers, apparently proving that nobody was hidden inside. Then the figure – soon known as "the Turk" – would play chess against any challenger, moving the pieces with its mechanical arm.

And it won. Over the following eighty years, the Turk toured Europe and America and defeated a long list of opponents, reputedly including Napoleon Bonaparte and Benjamin Franklin. It could even complete the "knight's tour", a puzzle in which a knight must visit every square on the board exactly once.

Audiences were divided. Some believed they were witnessing a genuine thinking machine; others were convinced there was a trick, but could not identify it. Numerous essays attempted to explain the mystery, among them one by Edgar Allan Poe.

The truth, confirmed only after the machine was destroyed by fire in 1854, was ingenious but simple. A skilled human chess player was concealed inside the cabinet, seated on a sliding stool that allowed him to move out of sight as each door was opened in sequence. Magnets beneath the board indicated where the opponent had moved, and the hidden player operated the Turk's arm by means of a system of levers. Over the years, several strong players had taken turns inside the box.

The Turk is often remembered as a mere hoax. Yet its significance is arguably greater. It provoked some of the earliest serious public debates about whether a machine could think – debates that anticipated, by nearly two centuries, the questions raised by modern computing and artificial intelligence. When a computer finally defeated the reigning world chess champion in 1997, commentators could not resist recalling Kempelen's automaton.

There is a further irony. Today, a well-known online platform that pays human workers to perform small tasks that computers still struggle with – identifying images, transcribing audio, moderating content – is named after the Turk. The name is a knowing acknowledgement that much of what appears to be artificial intelligence still depends, out of sight, on human beings hidden inside the machine.`,
    questions: [
        { q: 'What did Kempelen do before each demonstration?', options: ['He played a game himself.', 'He opened the cabinet\'s doors to show the mechanism.', 'He blindfolded the audience.'], a: 'He opened the cabinet\'s doors to show the mechanism.' },
        { q: 'How did the Turk really work?', options: ['It was a genuine thinking machine.', 'A human chess player was hidden inside.', 'It used magnets to guess moves.'], a: 'A human chess player was hidden inside.' },
        { q: 'Why does the writer think the Turk is significant?', options: ['It was very valuable.', 'It provoked early debates about whether machines could think.', 'It defeated Napoleon.'], a: 'It provoked early debates about whether machines could think.' },
        { q: 'What is the irony mentioned at the end?', options: ['A platform using hidden human workers is named after the Turk.', 'Computers still can\'t play chess.', 'The Turk was rebuilt.'], a: 'A platform using hidden human workers is named after the Turk.' },
    ],
    vocab: `intricate|bonyolult, aprólékos|INTRIKIT
reputedly|állítólag|RIPJÚTIDLI
ingenious|zseniális, ötletes|INDZSÍNIÖSZ
conceal|elrejt|KONSZÍL
hoax|átverés, kacsa|HÓUKSZ
automaton|automata (gépember)|ÓTOMATON`,
},
{
    id: 'lib-c1-the-translation', level: 'C1', kind: 'Történet', icon: 'fa-feather',
    title: 'The Untranslatable Word',
    text: `When the British publisher first approached Eszter Bánfi about translating the late poet Sándor Kovács into English, she had said no three times. It was not that she lacked the skill: she had translated a dozen Hungarian novels, two of which had won international prizes. It was that she had loved Kovács's poems since she was sixteen, and she was terrified of failing them.

She finally agreed on the condition that she be given two years and no interference. The publisher, who had expected something in six months, reluctantly consented.

The difficulties were formidable. Kovács wrote in dense, musical verse, full of internal rhyme, archaic rural vocabulary and puns that depended on the peculiar flexibility of Hungarian word formation. Eszter found herself spending entire days on a single stanza, filling notebooks with alternatives and crossing them out. She learned that it was impossible to preserve everything – sound, rhythm, meaning, ambiguity – and that every translation was, in effect, a series of losses chosen with care.

But one word defeated her completely. In his most famous poem, Kovács used an old dialect term – "hajnalhasadás" – which literally describes the moment when dawn "splits" the night, but which, in the region where he grew up, also carried connotations of a wound beginning to heal and of the first word spoken after a long silence between estranged lovers. No English word came close. "Daybreak" was flat; "dawn" lacked the violence of the splitting; any longer phrase destroyed the rhythm of the line.

For eight months, she left a blank space in her manuscript.

The solution came, as such things often do, from an unexpected direction. Visiting her elderly mother in the village where Kovács had been born, Eszter asked her, almost idly, what the word had meant to people when she was young. Her mother thought for a while.

"When your father and I quarrelled," she said, "and then he came into the kitchen in the morning and said 'Good morning' as if nothing had happened, that was hajnalhasadás."

Eszter went home and, in the space she had left blank, wrote a single English word: "mending". It was not literally accurate. It sacrificed the image of dawn entirely. But when she read the line aloud, it carried exactly the weight it needed.

The translation was published to considerable acclaim. In her afterword, Eszter thanked her mother – "who taught me, at last, what my favourite poem meant."`,
    questions: [
        { q: 'Why did Eszter refuse the job at first?', options: ['She was too busy.', 'She feared failing poems she loved.', 'The pay was too low.'], a: 'She feared failing poems she loved.' },
        { q: 'What did she learn about translation?', options: ['Everything can be preserved.', 'Every translation involves chosen losses.', 'Rhyme is unimportant.'], a: 'Every translation involves chosen losses.' },
        { q: 'What did "hajnalhasadás" also suggest in the poet\'s region?', options: ['A wound healing and reconciliation after silence', 'A harvest festival', 'A violent storm'], a: 'A wound healing and reconciliation after silence' },
        { q: 'Where did the solution come from?', options: ['A dictionary', 'Her mother\'s explanation', 'The publisher'], a: 'Her mother\'s explanation' },
    ],
    vocab: `interference|beavatkozás|INTERFÍRENSZ
consent|beleegyezik|KONSZENT
stanza|versszak|SZTENZA
connotation|mellékjelentés|KONOTÉJSÖN
estranged|elhidegült|ISZTRÉJNDZSD
acclaim|elismerés|EKLÉJM`,
},
{
    id: 'lib-c1-sleep-society', level: 'C1', kind: 'Érvelő cikk', icon: 'fa-moon',
    title: 'The Sleepless Society',
    text: `In many professional cultures, sleep has long been treated as a sign of weakness. Business leaders boast of thriving on four or five hours a night; junior doctors and lawyers wear their exhaustion as a badge of commitment; students compete over who has stayed up latest revising. The implicit message is clear: sleep is time stolen from productivity, an inconvenience to be minimised.

The scientific evidence points emphatically in the opposite direction. Over the past two decades, sleep research has established that chronic sleep deprivation is associated with a remarkable range of harms. In the short term, it impairs attention, memory, decision-making and emotional regulation. Studies have found that remaining awake for around eighteen to twenty hours produces cognitive impairment comparable to having a blood alcohol level above the legal limit for driving. In the longer term, insufficient sleep has been linked to obesity, type 2 diabetes, cardiovascular disease, weakened immunity and an increased risk of depression and dementia.

The economic costs are considerable. One frequently cited analysis estimated that insufficient sleep costs several of the world's largest economies the equivalent of one to three per cent of their gross domestic product each year, through lost productivity, absenteeism and accidents.

Why, then, does the culture of sleeplessness persist? Part of the explanation lies in a fundamental difficulty: sleep-deprived people are notoriously poor at recognising their own impairment. After a few days of restricted sleep, subjects in laboratory experiments report feeling only slightly tired, even as their performance on objective tests continues to deteriorate. In other words, we adapt to feeling tired long before we adapt to being tired.

Structural factors also play a role. Long commutes, shift work, early school start times, the pervasive presence of illuminated screens and the expectation that employees remain reachable by email at all hours all erode the time available for rest.

Addressing the problem will require more than individual willpower. Some employers have begun to recognise that well-rested staff are more productive and less error-prone, and have introduced policies limiting after-hours communication. Some healthcare systems are reconsidering the length of junior doctors' shifts, for the safety of patients as much as staff.

Perhaps the most important shift, however, is cultural. Until sleep is regarded not as a luxury or a weakness but as a biological necessity as fundamental as food, the sleepless society is likely to continue paying a high price for its misplaced pride.`,
    questions: [
        { q: 'How has sleep often been viewed in professional cultures?', options: ['As essential', 'As a sign of weakness', 'As a reward'], a: 'As a sign of weakness' },
        { q: 'What is 18–20 hours without sleep compared to?', options: ['A long holiday', 'Being over the legal alcohol limit for driving', 'A normal working day'], a: 'Being over the legal alcohol limit for driving' },
        { q: 'Why does the culture of sleeplessness persist, according to the text?', options: ['Sleep-deprived people don\'t recognise their own impairment.', 'Sleep is unhealthy.', 'People enjoy being tired.'], a: 'Sleep-deprived people don\'t recognise their own impairment.' },
        { q: 'What does the writer see as the most important change?', options: ['Better mattresses', 'A cultural shift in how sleep is regarded', 'More coffee breaks'], a: 'A cultural shift in how sleep is regarded' },
    ],
    vocab: `emphatically|határozottan|IMFETIKLI
deprivation|megfosztottság, hiány|DEPRIVÉJSÖN
impair|ront, gyengít|IMPER
absenteeism|munkahelyi hiányzás|EBSZENTÍIZM
deteriorate|romlik|DITÍRIORÉJT
pervasive|mindent átható|PERVÉJSZIV`,
},
{
    id: 'lib-c1-the-inheritance-vineyard', level: 'C1', kind: 'Történet', icon: 'fa-wine-bottle',
    title: 'The Vineyard',
    text: `When Márta Szabó inherited her grandfather's vineyard in the Tokaj region, everyone – her husband, her colleagues at the Budapest bank where she worked as a risk analyst, even her own mother – assumed she would sell it. The vines were old, the cellar was damp, the house was in a state of picturesque collapse, and the business, such as it was, had been losing money for a decade. A large wine company had already made an offer.

Márta assumed so too. She drove to Tokaj one October weekend intending only to sign some papers and look round the property one last time.

The elderly neighbour who had been tending the vines since her grandfather's death, a taciturn man named Dénes bácsi, met her at the gate. He did not try to persuade her of anything. He simply walked her through the rows of vines, now heavy with grapes shrivelled and darkened by the noble rot that gives Tokaji aszú its extraordinary sweetness, and told her, in a few words, which slopes received the morning sun and which the afternoon, which vines her grandfather had planted himself and which were older than anyone could remember.

Then he took her into the cellar and drew a glass from a dusty barrel. It was a wine her grandfather had made in the year she was born.

Márta did not sell the vineyard. Over the next three years, she cut her hours at the bank, then left it altogether. She studied oenology through evening courses, borrowed money she was not entirely sure she could repay and made every conceivable mistake. One harvest was ruined by an early frost; another by a fermentation that went catastrophically wrong. Her marriage, under the strain of weekends spent four hundred kilometres apart, very nearly ended.

What sustained her, she later said, was not romance but a peculiar form of stubbornness – and the realisation that the skills she had developed as a risk analyst were surprisingly transferable. She understood cash flow, insurance and long-term planning better than most of her neighbours, and she was willing to experiment.

Seven years later, a wine from her vineyard won a gold medal at an international competition in London. At the ceremony, she was asked what had made the difference.

"Patience," she said. "In banking, you think a year is a long time. Here, a barrel takes ten years to tell you whether you were right."`,
    questions: [
        { q: 'What did everyone expect Márta to do?', options: ['Move to Tokaj', 'Sell the vineyard', 'Give it to Dénes bácsi'], a: 'Sell the vineyard' },
        { q: 'What persuaded her to keep it?', options: ['Dénes bácsi\'s arguments', 'The walk through the vines and a wine from her birth year', 'A high offer from a company'], a: 'The walk through the vines and a wine from her birth year' },
        { q: 'Which problem is NOT mentioned?', options: ['An early frost', 'Strain on her marriage', 'A fire in the cellar'], a: 'A fire in the cellar' },
        { q: 'How did her banking experience help?', options: ['She understood cash flow, insurance and planning.', 'She could get cheap loans.', 'It didn\'t help at all.'], a: 'She understood cash flow, insurance and planning.' },
    ],
    vocab: `picturesque|festői|PIKCSERESZK
taciturn|szűkszavú|TESZITÖRN
shrivelled|összeaszott|SRIVLD
noble rot|nemes rothadás (aszúsodás)|NÓUBL ROT
oenology|borászat (tudomány)|ÍNOLODZSI
stubbornness|makacsság|SZTABÖRNNESZ`,
},
{
    id: 'lib-c1-free-will', level: 'C1', kind: 'Esszé', icon: 'fa-brain',
    title: 'Do We Really Choose?',
    text: `In the early 1980s, the American neuroscientist Benjamin Libet conducted an experiment that continues to provoke heated debate among philosophers and scientists. Participants were asked to flex their wrist whenever they felt the urge to do so, and to note, using a special clock, the precise moment at which they became aware of their decision. Meanwhile, electrodes recorded the electrical activity of their brains.

The results appeared startling. A characteristic pattern of brain activity, known as the "readiness potential", began several hundred milliseconds before participants reported being aware of their intention to move. The brain, it seemed, had "decided" before the conscious mind knew anything about it. Later studies using brain imaging claimed to predict simple choices up to several seconds before participants were aware of making them.

To some commentators, these findings constitute evidence that free will is an illusion: that our sense of consciously choosing is merely a story the brain tells itself after the real decision has already been made by unconscious processes. If this is so, the implications are profound – not only for philosophy, but for law, morality and our very understanding of responsibility.

Yet the interpretation of Libet's work is far from settled. Critics have pointed out that flexing a wrist at a random moment is hardly representative of the deliberate, reasoned decisions that matter most in human life. Others have questioned the reliability of participants' reports about when exactly they became aware of an intention. More recent research has suggested that the readiness potential may not reflect a decision at all, but rather random fluctuations in neural activity that tip the balance at a moment when no particular choice is required. Libet himself, notably, did not conclude that free will was entirely absent; he argued that consciousness might retain a "veto" – the ability to cancel an action already set in motion.

Philosophers have long distinguished between different conceptions of free will. If it means a choice entirely uncaused by any prior physical event, then it may indeed be difficult to reconcile with a scientific view of the world. But if it means the capacity to act according to one's own reasons, values and deliberation, free from external coercion, then the fact that such deliberation is carried out by neurons need not diminish it. After all, the brain is not something separate from us that makes decisions on our behalf; in a meaningful sense, it is us.

The question, in other words, may be less whether we have free will than what we mean when we claim to.`,
    questions: [
        { q: 'What did Libet\'s experiment seem to show?', options: ['Brain activity began before conscious awareness of the decision.', 'People cannot move their wrists voluntarily.', 'Consciousness comes before brain activity.'], a: 'Brain activity began before conscious awareness of the decision.' },
        { q: 'Which criticism of the experiment is mentioned?', options: ['Wrist flexing is not representative of important decisions.', 'The clock was broken.', 'Too many people took part.'], a: 'Wrist flexing is not representative of important decisions.' },
        { q: 'What did Libet himself believe?', options: ['Free will is completely absent.', 'Consciousness might retain a "veto".', 'The brain is separate from us.'], a: 'Consciousness might retain a "veto".' },
        { q: 'What is the writer\'s conclusion?', options: ['Free will definitely does not exist.', 'The key question is what we mean by free will.', 'Science cannot study the brain.'], a: 'The key question is what we mean by free will.' },
    ],
    vocab: `flex|behajlít|FLEKSZ
startling|meghökkentő|SZTÁRTLING
fluctuation|ingadozás|FLAKCSUÉJSÖN
veto|vétó|VÍTÓU
reconcile|összeegyeztet|REKONSZÁJL
coercion|kényszer|KÓÖRSÖN`,
},
{
    id: 'lib-c1-whistle-stop', level: 'C1', kind: 'Történet', icon: 'fa-train',
    title: 'The Stationmaster\'s Daughter',
    text: `The railway line through the village of Kisberek was closed in 1979, and for forty years the little station building stood empty at the end of a lane overgrown with acacia, its windows boarded, its clock stopped at seventeen minutes past four. Nobody in the village could remember why the clock had stopped at that particular time, though several elderly residents claimed, with varying degrees of conviction, that it had something to do with the last train.

When Ilona Bárány bought the station in 2019, with the vague intention of turning it into a holiday home, the villagers regarded her with polite suspicion. She was from Budapest, she was in her fifties, she lived alone, and she asked a great many questions.

The questions were not idle. Ilona's mother, who had died the previous year, had grown up in Kisberek; her grandfather had been the stationmaster. Yet her mother had never once spoken about the village and had refused, with a vehemence Ilona had never understood, ever to return. Among her mother's papers, Ilona had found a single photograph: a young girl, perhaps seventeen, standing on this very platform beside a tall young man in a railway worker's uniform. On the back, in her mother's handwriting, were a date in 1961 and the words "before the four-seventeen".

Over the following months, as she restored the building, Ilona pieced together the story from fragments – a conversation with a retired teacher here, a parish register there, a reluctant confidence from an old woman who had been her mother's classmate. The young man in the photograph had been a railway apprentice named Pál. He and her mother had planned to leave the village together on the four-seventeen train to the city, against the fierce opposition of her grandfather, who had already arranged her marriage to a farmer's son.

Pál had boarded the train. Her mother had not. Nobody knew whether she had changed her mind or been prevented; Ilona suspected she would never know. Pál had never returned. The stationmaster, according to village legend, had stopped the clock that afternoon and never restarted it.

Ilona did not restart it either. When the restoration was complete, she left the hands at seventeen minutes past four, and beneath the clock she hung the photograph of the girl on the platform.

She lives there now, all year round. On summer evenings, villagers sometimes walk down the lane to sit with her on the old platform, and talk, at last, about the things that nobody used to mention.`,
    questions: [
        { q: 'Why did Ilona ask so many questions?', options: ['She was a journalist.', 'Her mother had grown up there but never talked about it.', 'She wanted to buy more property.'], a: 'Her mother had grown up there but never talked about it.' },
        { q: 'What was written on the back of the photograph?', options: ['A love poem', 'A date and "before the four-seventeen"', 'Pál\'s address'], a: 'A date and "before the four-seventeen"' },
        { q: 'What had Pál and Ilona\'s mother planned?', options: ['To get married in the village', 'To leave together on the 4:17 train', 'To buy the station'], a: 'To leave together on the 4:17 train' },
        { q: 'What does Ilona do with the clock?', options: ['She repairs it.', 'She leaves it at 4:17 and hangs the photo below it.', 'She sells it.'], a: 'She leaves it at 4:17 and hangs the photo below it.' },
    ],
    vocab: `overgrown|benőtt|ÓUVERGRÓUN
vehemence|hevesség|VÍEMENSZ
fragment|töredék|FREGMENT
parish register|egyházi anyakönyv|PERIS REDZSISZTER
apprentice|tanonc, inas|EPRENTISZ
legend|legenda|LEDZSEND`,
},
{
    id: 'lib-c1-expertise', level: 'C1', kind: 'Érvelő cikk', icon: 'fa-user-graduate',
    title: 'Who Do We Trust? The Crisis of Expertise',
    text: `"People in this country have had enough of experts," a British politician declared during a referendum campaign in 2016. The remark was widely mocked, but it captured a sentiment that has become increasingly visible across many democracies: a profound scepticism towards scientists, economists, doctors, academics and other professional authorities whose judgements were once accepted with relatively little question.

The causes of this shift are complex. Some are technological. The internet has made specialised information universally accessible, which is in many ways a triumph; but it has also created the impression that a few hours of online research can substitute for years of training. Algorithms that reward engagement amplify confident contrarians over cautious specialists, whose conclusions are inevitably hedged with qualifications and uncertainties.

Other causes are more legitimate. Experts have, on occasion, been spectacularly wrong. Few economists predicted the financial crisis of 2008; official dietary advice has shifted repeatedly; and there have been genuine scandals in which research was distorted by commercial interests. When people perceive that those who claim authority have failed without consequence, or that they belong to a remote and privileged class largely insulated from the effects of their own recommendations, distrust is a rational response rather than a symptom of ignorance.

The consequences of a wholesale rejection of expertise, however, can be severe. The resurgence of measles in several countries where vaccination rates fell provides a stark illustration. Complex modern societies depend on the division of cognitive labour: none of us can personally verify the safety of the bridges we cross, the medicines we take or the aircraft we board. We must, of necessity, trust others.

The question, then, is not whether to trust experts but how to calibrate that trust intelligently. Several principles may help. Consensus among many independent specialists deserves more weight than the opinion of a single individual, however eloquent. Experts deserve trust in proportion to their willingness to acknowledge uncertainty and to revise their views in the light of new evidence – the very qualities that make them appear less authoritative to an impatient public. And transparency about methods, funding and potential conflicts of interest is essential.

For their part, experts might do well to communicate with greater humility, to explain not only what they know but how they know it, and to remember that public trust, once lost, is extraordinarily difficult to rebuild. Authority, in a democratic age, cannot simply be asserted. It has to be earned.`,
    questions: [
        { q: 'How has the internet contributed to scepticism towards experts?', options: ['It has made information harder to find.', 'It suggests online research can replace years of training.', 'It has banned experts.'], a: 'It suggests online research can replace years of training.' },
        { q: 'Why does the writer say some distrust is "rational"?', options: ['Experts have sometimes failed without consequence.', 'Experts are always wrong.', 'People are ignorant.'], a: 'Experts have sometimes failed without consequence.' },
        { q: 'What is the "division of cognitive labour"?', options: ['Experts working fewer hours', 'Relying on others for knowledge we cannot verify ourselves', 'Dividing schools by ability'], a: 'Relying on others for knowledge we cannot verify ourselves' },
        { q: 'What does the writer recommend experts do?', options: ['Speak with more confidence', 'Communicate with greater humility and transparency', 'Avoid the media'], a: 'Communicate with greater humility and transparency' },
    ],
    vocab: `sentiment|érzület, hangulat|SZENTIMENT
contrarian|ellenvéleményt képviselő|KONTRERIEN
hedge|óvatosan fogalmaz, fenntartásokkal él|HEDZS
insulated|elszigetelt, védett|INSZJULÉJTID
resurgence|újbóli felbukkanás|RISZÖRDZSENSZ
calibrate|kalibrál, finomhangol|KELIBRÉJT`,
},
{
    id: 'lib-c1-the-gardener', level: 'C1', kind: 'Történet', icon: 'fa-seedling',
    title: 'The Gardener of Andrássy Avenue',
    text: `Nobody on the street knew exactly when the old man had started tending the neglected strip of earth in front of the derelict mansion at number 47. It had been a dumping ground for as long as most residents could remember – a forlorn rectangle of compacted soil, cigarette ends and discarded bottles, enclosed by a rusting iron railing. The mansion itself, once the home of a wealthy industrialist, had been confiscated in 1949, divided into flats, abandoned in the 1990s and left to decay while its ownership was disputed in the courts.

Then, one spring, the rubbish disappeared. The soil was turned. Small green shoots appeared in neat rows. By midsummer, the strip was ablaze with marigolds, sunflowers and tall blue delphiniums, and passers-by had begun to stop and stare.

The gardener appeared only at dawn, which is why so few people saw him: a tall, stooped man in his eighties, in a threadbare tweed jacket, carrying water in two old buckets from a public tap at the corner. He spoke to no one and, when approached, merely nodded politely and continued his work.

Inevitably, the neighbourhood speculated. Some said he was a retired botanist; others, a homeless man; a few, more romantically, that he was a descendant of the industrialist's family, quietly reclaiming what had been lost. A local journalist attempted to interview him and was ignored.

The truth emerged only after his death, three years later, when a woman in her fifties arrived from Vienna to collect his few possessions from a small rented room nearby. She was his daughter. Her father, she explained to the curious neighbours who gathered, had been the industrialist's gardener as a young man. In 1949, when the family was arrested and deported, he had been ordered to help clear the house. He had refused, been imprisoned for two years and afterwards forbidden to work as a gardener ever again. He had spent the rest of his working life in a factory.

"He never talked about it," she said. "But when he retired, he told me there was one garden he had never finished."

The mansion was eventually sold and restored as offices. The new owners, having heard the story, agreed to preserve the flower bed. Residents of the street now take turns to tend it. Beside the railing there is a small, unobtrusive plaque that bears no name, only a single line: "For the one who finished the garden."`,
    questions: [
        { q: 'What was the strip of earth like before the old man came?', options: ['A beautiful garden', 'A neglected dumping ground', 'A car park'], a: 'A neglected dumping ground' },
        { q: 'Why did few people see the gardener?', options: ['He only worked at night.', 'He only appeared at dawn.', 'He wore a disguise.'], a: 'He only appeared at dawn.' },
        { q: 'What had happened to him in 1949?', options: ['He was imprisoned for refusing to help clear the house.', 'He inherited the mansion.', 'He moved to Vienna.'], a: 'He was imprisoned for refusing to help clear the house.' },
        { q: 'What do residents do now?', options: ['They have built offices there.', 'They take turns to tend the flower bed.', 'They have removed the plaque.'], a: 'They take turns to tend the flower bed.' },
    ],
    vocab: `derelict|lepusztult, elhagyatott|DERELIKT
forlorn|elhagyatott, szomorú|FORLÓRN
confiscate|elkoboz|KONFISZKÉJT
ablaze|lángol, (virágoktól) pompázik|EBLÉJZ
threadbare|kopott|SZREDBER
unobtrusive|feltűnés nélküli, szerény|ANOBTRÚSZIV`,
},
{
    id: 'lib-c1-nostalgia', level: 'C1', kind: 'Esszé', icon: 'fa-clock-rotate-left',
    title: 'The Uses of Nostalgia',
    text: `For much of its history, nostalgia was regarded not as a pleasant sentiment but as a disease. The term was coined in 1688 by a Swiss medical student, Johannes Hofer, who combined the Greek words for "homecoming" and "pain" to describe a condition afflicting Swiss mercenaries serving far from home. Its symptoms reportedly included melancholy, insomnia, loss of appetite and even fever, and it was occasionally said to be fatal. Military doctors debated its causes; some attributed it to the constant clanging of cowbells in the Alpine valleys, which had damaged the soldiers' eardrums and brain cells.

By the twentieth century, nostalgia had largely shed its medical status but retained a faintly disreputable air. It was associated with sentimentality, with an unwillingness to face the present and with politically suspect longings for an idealised past. To call someone nostalgic was rarely a compliment.

In recent decades, however, psychological research has substantially rehabilitated the emotion. Studies conducted by researchers in Britain and elsewhere suggest that nostalgia, far from being a retreat from life, serves a number of important functions. Recalling meaningful past experiences appears to increase people's sense of social connectedness, reminding them that they are loved and that they belong. It can bolster self-esteem and a sense that life has continuity and purpose. Intriguingly, experiments have found that people induced to feel nostalgic subsequently report feeling physically warmer, and that nostalgia tends to arise more frequently on cold days – as though the mind were using memory as a kind of emotional central heating.

Nostalgia also appears to be particularly common during periods of transition and uncertainty: moving to a new city, starting university, entering retirement. In such moments, revisiting the past may help people maintain a stable sense of identity while everything around them changes.

This is not to say that nostalgia is without risks. Collective nostalgia, in which whole societies yearn for a supposed golden age, can be exploited by those who promise to restore a past that never really existed. And individuals who dwell excessively on what has been lost may find it harder to engage with the present.

But the distinction may lie in direction. Nostalgia that keeps us facing backwards is a trap; nostalgia that reminds us of what we value, and of who we have been, can give us the confidence to move forward. The Swiss soldiers, it seems, were not merely ill. They were remembering what they were fighting for.`,
    questions: [
        { q: 'How was nostalgia originally regarded?', options: ['As a pleasant feeling', 'As a disease', 'As a type of music'], a: 'As a disease' },
        { q: 'What functions of nostalgia have psychologists identified?', options: ['It increases social connectedness and self-esteem.', 'It improves physical strength.', 'It cures insomnia.'], a: 'It increases social connectedness and self-esteem.' },
        { q: 'What is said about nostalgia and temperature?', options: ['It makes people feel colder.', 'People feel warmer and it arises more on cold days.', 'There is no connection.'], a: 'People feel warmer and it arises more on cold days.' },
        { q: 'What distinction does the writer make at the end?', options: ['Between individual and collective memory', 'Between nostalgia that traps us and nostalgia that helps us move forward', 'Between Swiss and other soldiers'], a: 'Between nostalgia that traps us and nostalgia that helps us move forward' },
    ],
    vocab: `coin (a term)|megalkot (kifejezést)|KOJN
mercenary|zsoldos|MÖRSZENERI
disreputable|rossz hírű|DISZREPJUTABL
rehabilitate|rehabilitál, visszaállít|RÍABILITÉJT
bolster|megerősít|BÓULSZTER
yearn|vágyakozik|JÖRN`,
},
{
    id: 'lib-c1-the-last-letterpress', level: 'C1', kind: 'Történet', icon: 'fa-print',
    title: 'The Last Printer',
    text: `The printing works occupied the ground floor of a crumbling building in Budapest's eighth district, and from the street it was easy to miss: a narrow doorway, a faded sign, a window so encrusted with dust that the great black machines inside were visible only as looming shapes. For fifty-three years, Ferenc Gál had set type by hand there, letter by metal letter, in the manner that had barely changed since the fifteenth century.

By the time Júlia, a graphic design student, came across the workshop while researching her final-year project, Ferenc was seventy-six and had not taken a commercial order for almost a decade. He continued to come in every morning nonetheless, oiling the presses, sorting type and, occasionally, printing small cards for no one in particular.

She asked if she could watch him work. He agreed with the weary courtesy of a man who had been visited by curious young people before and expected them to lose interest within a week.

Júlia did not lose interest. She returned every day for three months. She learned to read type backwards and upside down, to judge the precise pressure needed to produce a crisp impression without embossing the paper, to mix ink to the right consistency on a glass slab. She learned that a skilled compositor could feel the difference between letters in the dark, and that the space between words – invisible, unremarkable – was in fact the most carefully judged element of all. "Anyone can choose a letter," Ferenc told her. "The art is in what you leave out."

Her final project, a small book of Hungarian poems hand-set and printed on Ferenc's presses, won a national design award. More importantly, it attracted attention. A short documentary followed; then a newspaper article; then a stream of designers, artists and wedding couples wanting handmade invitations. Within two years, the workshop had more orders than it could handle.

Ferenc died in the spring of the third year, peacefully, at the age of seventy-nine. In his will, he left the workshop, the presses and all of the type to Júlia, on a single condition: that she teach at least one apprentice every year.

She now has four. On the wall above the oldest press, she has hung a card that Ferenc printed on her first day in the workshop, which she did not understand at the time. It contains a single line in elegant black type: "Some things are worth doing slowly."`,
    questions: [
        { q: 'What was Ferenc doing when Júlia met him?', options: ['Running a busy business', 'Coming in every day though he had few or no orders', 'Teaching at a university'], a: 'Coming in every day though he had few or no orders' },
        { q: 'What did Ferenc say was "the art" of printing?', options: ['Choosing beautiful letters', 'What you leave out', 'Using strong colours'], a: 'What you leave out' },
        { q: 'What happened after Júlia\'s project won an award?', options: ['The workshop closed.', 'The workshop received many new orders.', 'Ferenc retired to the countryside.'], a: 'The workshop received many new orders.' },
        { q: 'What condition did Ferenc put in his will?', options: ['That she sell the presses', 'That she teach at least one apprentice a year', 'That she keep the shop closed'], a: 'That she teach at least one apprentice a year' },
    ],
    vocab: `encrusted|bevont, lerakódással borított|INKRASZTID
looming|fenyegetően magasodó|LÚMING
set type|szedést készít (nyomdában)|SZET TÁJP
emboss|dombornyomással ellát|IMBOSZ
compositor|betűszedő|KOMPOZITER
apprentice|tanonc|EPRENTISZ`,
},
];
