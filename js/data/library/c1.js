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
];
