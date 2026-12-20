// Sajat, tobb fejezetes konyvek (graded readers) B1–C1 szinten. Minden szoveg eredeti.
// { id, level, icon, title, chapters: [[fejezetcim, szoveg], ...], questions, vocab }

export const BOOKS_B = [
// ---------------------------------------------------------------- B1
{
    id: 'bk-b1-the-vineyard', level: 'B1', icon: 'fa-wine-bottle',
    title: 'The Vineyard on the Hill',
    chapters: [
        ['An Unexpected Letter', `Júlia had lived in London for eight years when the letter arrived. It was from a lawyer in Tokaj, and it was written in very formal Hungarian, which she hadn't read for a long time.

Her great-uncle Ferenc had died at the age of ninety-one. Júlia had met him only twice, both times as a child. She remembered a thin man with enormous hands who smelled of earth and tobacco. And now, according to the letter, he had left her his house and two hectares of vineyard.

"You're not seriously thinking of going?" asked her flatmate, Priya. "You've got a good job. You've got a life here."

Júlia worked in marketing for a company that sold sports drinks. It was a good job, everybody said so. But lately she had been waking up at four in the morning, unable to remember why she did what she did.

"I'm only going to sign some papers," she said. "Two weeks, maximum."`],
        ['The House', `The house stood at the end of a narrow road, half hidden by walnut trees. The roof needed repairing, the garden had become a jungle, and in the kitchen the calendar still showed last October.

The neighbour, a sharp-eyed woman in her sixties called Margit, came over with a jar of plum jam before Júlia had even unpacked.

"So you're the London girl," she said, looking her up and down. "Ferenc talked about you. He said you were the only one in the family who asked him questions."

Júlia didn't remember asking any questions. But that evening, in a drawer in the old man's desk, she found a school notebook full of her own childish handwriting. "Why are the grapes sweet? Why do the leaves change colour? Can wine remember the weather?" Underneath each question, in careful, shaky letters, Ferenc had written an answer.

She sat in the kitchen and read until midnight.`],
        ['The Harvest', `The two weeks became a month. The vines were heavy with grapes, and Margit made it very clear that if nobody picked them, it would be a sin.

So Júlia called her office and asked for unpaid leave. Then, with Margit, Margit's two sons and a group of retired neighbours who seemed to appear from nowhere, she spent ten days on the hillside with a pair of scissors and a plastic bucket.

Her back hurt, her hands were purple and sticky, and she had never been so happy. In the evenings they ate together at a long table outside: bread, bacon, peppers, and Ferenc's old wine from the cellar.

"He made the best wine in the village," said one of the old men. "But nobody knew it. He never sold it in shops. He just gave it to people."

Júlia held up her glass to the light. "Then maybe it's time somebody did."`],
        ['A Decision', `Her company in London gave her a final date: she had to come back by the first of December, or lose her job.

Júlia made lists. She calculated costs. She talked to a bank, to a wine expert in Budapest and to Priya, who said, "You already know what you want. You're just scared of it."

The numbers didn't look good. The house needed a new roof. Selling wine was a hard business, and she knew nothing about making it.

But she knew about marketing. And she had a story that people would want to hear.

On the thirtieth of November, Júlia wrote her resignation letter. Then she walked down to the cellar, where the new wine was quietly working in its barrels, and wrote a label for the first bottle: "Ferenc's Answers – a wine that remembers the weather."

Two years later, it was sold in eleven restaurants in London. And every spring, a group of children from the village school came up the hill to ask her questions.`],
    ],
    questions: [
        { q: 'Why did Júlia first go to Tokaj?', options: ['To start a business', 'To sign some papers about her inheritance', 'To visit her great-uncle'], a: 'To sign some papers about her inheritance' },
        { q: 'How did Júlia feel about her job in London?', options: ['She loved it.', 'She was unsure why she did it.', 'She had just been promoted.'], a: 'She was unsure why she did it.' },
        { q: 'What did she find in Ferenc\'s desk?', options: ['A will', 'Money', 'Her old notebook with his answers'], a: 'Her old notebook with his answers' },
        { q: 'Why did Ferenc\'s wine stay unknown?', options: ['It was bad.', 'He never sold it in shops.', 'He drank it all himself.'], a: 'He never sold it in shops.' },
        { q: 'Which skill helped Júlia with the wine business?', options: ['Marketing', 'Engineering', 'Cooking'], a: 'Marketing' },
        { q: 'What is the name of her wine?', options: ['Tokaj Gold', 'Ferenc\'s Answers', 'The London Girl'], a: 'Ferenc\'s Answers' },
    ],
    vocab: `vineyard|szőlőbirtok|VINJÁRD
great-uncle|nagybácsi (nagyszülő testvére)|GRÉJT ANKL
harvest|szüret, aratás|HÁRVISZT
unpaid leave|fizetés nélküli szabadság|ANPÉJD LÍV
cellar|pince|SZELER
resignation|felmondás, lemondás|REZIGNÉJSN`,
},
{
    id: 'bk-b1-the-missing-painting', level: 'B1', icon: 'fa-magnifying-glass',
    title: 'The Missing Portrait',
    chapters: [
        ['Monday Morning', `Detective Sergeant Anna Vámos had been in the job for only three months when the call came. A small painting had disappeared from the Liszt Street Gallery, a private museum that most people in the city had never heard of.

The director, Mr Halmi, met her at the door. He was a nervous man with a perfect grey suit and a handkerchief he kept touching to his forehead.

"It's a portrait of a young woman," he explained. "Painted in 1902 by an artist called Bánk Rozs. He's not famous, so the painting isn't worth much – perhaps three thousand euros. But it was the founder's favourite. And it was here on Friday evening."

"Who has keys to the building?" Anna asked.

"Four people. Me, the cleaner, our curator, and the security guard."

"Any broken windows? Alarms?"

"Nothing," said Mr Halmi. "That's what I don't understand."`],
        ['Four Suspects', `Anna interviewed each person separately.

The cleaner, Mrs Tóth, had worked there for twenty years. She cleaned on Saturday mornings and said she had noticed nothing, although she admitted she didn't usually look at the paintings.

The security guard, a student called Bálint, worked at night. He said he had checked every room at midnight and at four. He was certain the painting was there at midnight. At four? He hesitated. "I think so. I'm not sure. I was quite tired."

The curator, Dr Nóra Szirmai, was calm and precise. She had left at six on Friday and spent the weekend at a conference in Vienna. She showed Anna her train tickets.

And Mr Halmi himself had been at home with his wife.

Everybody had a reason to be innocent. Anna drove back to the station with a headache.`],
        ['A Small Detail', `That night Anna couldn't sleep. She kept thinking about the empty space on the gallery wall. Something about it was wrong.

On Tuesday she went back. She stood in front of the wall for a long time. Then she saw it: around the empty space, the wallpaper was slightly darker than the rest. That was normal; paintings protect the wall from the light. But the dark area was bigger than the painting's frame – about two centimetres bigger on every side.

"Mr Halmi," she said, "was this portrait always in this frame?"

He frowned. "Now that you mention it... no. Dr Szirmai changed the frame about a month ago. She said the old one was damaged."

Anna asked to see the old frame. It was in the storeroom, behind some boxes. And inside it, carefully covered with brown paper, was another painting.`],
        ['The Truth', `The painting hidden in the old frame was the real portrait. The one that had disappeared from the wall on Friday night was a copy – an excellent one, but a copy.

When Anna showed the evidence to Dr Szirmai, the curator was silent for a long time. Then she sat down and told the story.

She had discovered, while studying the gallery's old documents, that the portrait was not by Bánk Rozs at all. It was an early work by a very famous painter – a painting worth perhaps two million euros. She had made a copy, planning to sell the original secretly abroad. To hide the switch, she had arranged a "theft" of the copy while she was in Vienna, with the help of a friend who had borrowed Bálint's keys.

"Nobody would search for a three-thousand-euro painting," she said quietly. "That was the plan."

"It was a good plan," said Anna. "But you forgot about the wallpaper."

A month later, the portrait went on display at the National Gallery, and the little museum on Liszt Street had more visitors in one week than in the previous ten years.`],
    ],
    questions: [
        { q: 'Why was the missing painting not thought to be valuable?', options: ['It was damaged.', 'The artist was not famous.', 'It was very small.'], a: 'The artist was not famous.' },
        { q: 'What was unusual about the crime scene?', options: ['A window was broken.', 'There was no sign of breaking in.', 'The alarm rang all night.'], a: 'There was no sign of breaking in.' },
        { q: 'Why did the curator seem innocent?', options: ['She was in Vienna at a conference.', 'She was in hospital.', 'She had no keys.'], a: 'She was in Vienna at a conference.' },
        { q: 'What detail helped Anna solve the case?', options: ['A fingerprint', 'The darker wallpaper around the space', 'A security video'], a: 'The darker wallpaper around the space' },
        { q: 'Where was the original painting hidden?', options: ['In the curator\'s flat', 'In Vienna', 'Inside the old frame in the storeroom'], a: 'Inside the old frame in the storeroom' },
        { q: 'Why did the curator arrange the theft?', options: ['To hide that she had switched the original for a copy', 'To get insurance money', 'To make the museum famous'], a: 'To hide that she had switched the original for a copy' },
    ],
    vocab: `portrait|portré|PORTRIT
curator|kurátor, gyűjteményvezető|KJURÉJTER
suspect|gyanúsított|SZASZPEKT
hesitate|habozni|HEZITÉJT
frame|keret|FRÉJM
evidence|bizonyíték|EVIDENSZ`,
},
// ---------------------------------------------------------------- B2
{
    id: 'bk-b2-the-signal', level: 'B2', icon: 'fa-satellite-dish',
    title: 'The Signal from Station Nine',
    chapters: [
        ['Winter Shift', `Research Station Nine sits on a rocky plateau in northern Norway, three hours by snowmobile from the nearest village. In winter the sun doesn't rise for seven weeks, and the four scientists who spend the season there joke that they are the loneliest people in Europe.

Dr Kata Erdős had applied for the post partly to study the atmosphere, and partly to escape from a divorce that had become far more painful than either she or her ex-husband had expected. Silence, she thought, would do her good.

Her colleagues were an elderly Norwegian meteorologist called Henrik, who had spent eleven winters at the station; a young Polish engineer, Tomasz, who maintained the instruments; and Chloé, a French doctoral student who measured something called cosmic ray density and played the accordion badly.

For the first month, nothing happened except snow.`],
        ['Interference', `It was Tomasz who noticed it first. On the night of the fourteenth of December, the station's radio receiver began picking up a faint, regular pulse – three short signals, a pause, then two long ones – repeated every ninety seconds.

"Probably interference from a satellite," Henrik said, without looking up from his coffee. "Happens every few years."

But the signal didn't behave like interference. It didn't move across the sky the way a satellite would. According to Tomasz's calculations, it was coming from somewhere on the ground, roughly twelve kilometres to the north-east – an area of glacier and frozen lake where, as far as anyone knew, there was absolutely nothing.

Chloé was thrilled. Henrik was irritated. Kata, to her own surprise, couldn't stop thinking about it. For the first time in months, she found herself looking forward to something.`],
        ['The Expedition', `They argued about it for three days. Henrik insisted that driving across the glacier in the dark was reckless and that the signal, whatever it was, was not their business. The others pointed out that if someone was in trouble, it was very much their business.

In the end Henrik reluctantly agreed to go, on condition that he led the way and that they turned back the moment the weather worsened.

They set off at what would have been dawn, two snowmobiles roaring through a blue-black landscape lit only by the moon and a pale green flicker of the northern lights. After two hours, Tomasz's handheld receiver began to beep louder.

At the edge of the frozen lake they found it: a small orange emergency beacon, half buried in snow, attached to the wreckage of a light aircraft. The plane had clearly been there for a long time. Inside the cockpit, wrapped in a sleeping bag, was a logbook.`],
        ['The Logbook', `Back at the station, Kata spent the night reading. The logbook belonged to a pilot called Ingrid Solberg, who had disappeared in 1987 while flying medical supplies to a remote community. She had survived the crash and lived for nine days in the wreckage, writing every evening.

The entries were calm, sometimes even funny. She described the colours of the sky, the fox that visited her, the songs she sang to keep awake. On the last page she had written: "If anyone finds this, please tell my daughter that I wasn't afraid. And tell her to stop worrying about things she can't change."

The beacon had probably been activated by the movement of the ice after decades of silence.

It took Henrik two weeks of phone calls to track down Ingrid's daughter, now a sixty-year-old teacher in Tromsø. In February, when the sun finally returned, she came to the station by helicopter. Kata gave her the logbook.

The woman read the last page in silence. Then she looked up and said, "She always told me that. I never listened."

Kata walked out into the first daylight in seven weeks and realised that, for the first time since her divorce, she wasn't worried about things she couldn't change either.`],
    ],
    questions: [
        { q: 'Why did Kata partly choose to work at the station?', options: ['To get away from a painful divorce', 'Because it was well paid', 'To be near her family'], a: 'To get away from a painful divorce' },
        { q: 'Why did Tomasz doubt the satellite explanation?', options: ['The signal came from a fixed point on the ground.', 'Satellites never send signals.', 'Henrik told him so.'], a: 'The signal came from a fixed point on the ground.' },
        { q: 'What was Henrik\'s attitude to the expedition at first?', options: ['Enthusiastic', 'Against it, he thought it was reckless', 'Indifferent'], a: 'Against it, he thought it was reckless' },
        { q: 'What did they find at the lake?', options: ['A lost hiker', 'An old aircraft wreck with a beacon', 'A secret military base'], a: 'An old aircraft wreck with a beacon' },
        { q: 'Why had the beacon probably started working again?', options: ['Someone switched it on.', 'The ice moved.', 'A satellite activated it.'], a: 'The ice moved.' },
        { q: 'What did Ingrid\'s message mean to Kata?', options: ['She decided to become a pilot.', 'She stopped worrying about what she couldn\'t change.', 'She wanted to leave the station.'], a: 'She stopped worrying about what she couldn\'t change.' },
    ],
    vocab: `plateau|fennsík|PLETÓ
interference|zavar (jelben), beavatkozás|INTERFÍRENSZ
reckless|vakmerő, meggondolatlan|REKLESZ
reluctantly|vonakodva|RILAKTENTLI
wreckage|roncs|REKIDZS
beacon|jeladó, jelzőfény|BÍKEN`,
},
{
    id: 'bk-b2-second-chances', level: 'B2', icon: 'fa-graduation-cap',
    title: 'Second Chances',
    chapters: [
        ['The Class', `On the first evening of the adult literacy course, Bea Lukács counted nine students and one cactus. The cactus had been left on the windowsill by a previous teacher, and it was, as far as she could tell, the only thing in the community centre that was thriving.

The students ranged in age from nineteen to seventy-three. There was Rudi, a bus driver who had hidden his reading difficulties from his employer for twenty years; Szilvi, a young mother who wanted to read bedtime stories to her son; and Mr Oláh, a retired bricklayer who sat at the back with his arms folded and announced that he was only there because his wife had made him come.

Bea had trained as a secondary school teacher and had spent six miserable years trying to interest teenagers in poetry. She had taken this evening job mainly for the money. She expected very little from it.`],
        ['Small Victories', `Progress was slow, and often painful. Adults who struggle to read have usually spent years developing strategies to hide it, and those strategies have to be dismantled before anything else can happen. Rudi admitted that he memorised bus routes by the shapes of the words rather than the letters. Szilvi had never filled in a form without someone "helping" her.

Bea threw away most of her lesson plans. Instead, she asked the students to bring what they actually needed to read: a letter from the council, a recipe, the instructions for a new washing machine, a football report.

The breakthroughs, when they came, were small and enormous at the same time. In November, Szilvi read a whole picture book aloud without stopping, and then put her head on the desk and cried. In January, Rudi passed a written test at work that he had been avoiding for a decade.

Mr Oláh still sat at the back. But he had stopped folding his arms.`],
        ['Mr Oláh\'s Secret', `In February, Mr Oláh stayed behind after class. He waited until the others had gone, then took a folded envelope from his jacket pocket.

"My brother sent me this," he said. "In 1974. He'd emigrated to Australia. I never answered it, because I couldn't read it, and I was too proud to ask anyone. He died four years ago."

He placed the envelope on the desk. It had never been opened.

"I want to read it myself," he said. "Not now. When I'm ready. Can you get me ready?"

Bea felt something tighten in her throat. "Yes," she said, although she wasn't at all sure that she could.

From then on, Mr Oláh moved to the front row. He arrived early and stayed late. He practised with the grim determination of a man laying bricks in the rain.`],
        ['The Letter', `The course finished in June with a small celebration. There were sandwiches, a cake that Szilvi's son had decorated with somewhat alarming green icing, and certificates that Bea had printed at home.

Mr Oláh didn't eat anything. When the others had gone, he took out the envelope and opened it with a kitchen knife he had brought specially. Bea offered to leave, but he shook his head.

He read slowly, moving his finger along the lines, sometimes stopping to sound out a word. The letter was short. His brother wrote about the heat, his job in a factory, a girl he had met. At the end he had written: "I'm sorry for what I said when I left. You were right. Write to me when you can. I'll wait."

Mr Oláh folded the letter carefully and put it back in its envelope. For a long time he said nothing.

"Well," he said at last, "I suppose I'd better learn to write as well."

In September, Bea started a new course. She had left her secondary school job over the summer. On the windowsill, for the first time anyone could remember, the cactus had produced a small pink flower.`],
    ],
    questions: [
        { q: 'Why did Bea originally take the evening job?', options: ['She loved adult education.', 'Mainly for the money', 'Her school asked her to.'], a: 'Mainly for the money' },
        { q: 'How had Rudi managed to hide his problem?', options: ['He never drove alone.', 'He memorised the shapes of words.', 'His wife read for him.'], a: 'He memorised the shapes of words.' },
        { q: 'Why did Bea throw away her lesson plans?', options: ['The students found them too easy.', 'She used texts the students really needed to read.', 'The centre had no photocopier.'], a: 'She used texts the students really needed to read.' },
        { q: 'Why had Mr Oláh never opened the letter?', options: ['He was angry with his brother.', 'He couldn\'t read and was too proud to ask.', 'It arrived after his brother died.'], a: 'He couldn\'t read and was too proud to ask.' },
        { q: 'What did the brother say at the end of the letter?', options: ['That he was coming home', 'That he was sorry and would wait for an answer', 'That he was getting married'], a: 'That he was sorry and would wait for an answer' },
        { q: 'What does the flowering cactus suggest at the end?', options: ['That things can grow and change', 'That the centre is closing', 'That Bea likes plants'], a: 'That things can grow and change' },
    ],
    vocab: `literacy|írni-olvasni tudás|LITERESZI
thrive|virágozni, jól fejlődni|SZRÁJV
dismantle|lebontani, szétszedni|DISZMENTL
breakthrough|áttörés|BRÉJKSZRÚ
emigrate|kivándorolni|EMIGRÉJT
determination|eltökéltség|DITÖRMINÉJSN`,
},
// ---------------------------------------------------------------- C1
{
    id: 'bk-c1-the-archivist', level: 'C1', icon: 'fa-box-archive',
    title: 'The Archivist',
    chapters: [
        ['Dust', `For eleven years, Tamás Révész had worked in the basement of the county archive, cataloguing documents that, as a rule, no one would ever ask to see. Land registers, parish accounts, minutes of committee meetings whose members had been dead for a century – he handled them all with the same unhurried care, as though each page might one day be summoned as a witness.

His colleagues regarded him with a mixture of affection and pity. He was courteous, meticulous and entirely without ambition; he lived alone, ate the same sandwich every day and could, if pressed, tell you the price of a cow in 1823 to the nearest kreuzer.

What none of them knew was that Tamás was not, by temperament, a quiet man. He had simply discovered, early in life, that the past was the only place where things stayed where you put them.`],
        ['The Ledger', `The ledger turned up in a box of uncatalogued material transferred from a demolished manor house. It was unremarkable at first glance: a household account book from the 1940s, recording purchases of flour, lamp oil and boot polish in a small, upright hand.

But on the inside of the back cover, Tamás noticed a column of figures that didn't belong. They were not sums of money. They were dates, each followed by a set of initials and a number between one and six.

It took him a fortnight of evenings to understand what he was looking at. The dates corresponded to nights in 1944. The initials matched families listed in the town's deportation records. And the numbers, he eventually realised, were people – children, mostly – who had been hidden somewhere on the estate and moved on before the authorities arrived.

According to the official history of the town, no one had resisted. The ledger suggested that someone had – quietly, repeatedly, and at enormous risk.`],
        ['Living Memory', `Tamás was not in the habit of leaving the archive, still less of knocking on strangers' doors. But over the following months he found himself doing both.

He traced the initials through birth registers, emigration lists and, finally, the internet, which he approached with the wariness of a man handling an unexploded shell. Most of the trails went cold. Three did not.

In a nursing home in Haifa he spoke, by video call, to a woman of eighty-six who remembered a hayloft, a dog that was not allowed to bark, and the smell of the housekeeper's apron. The housekeeper's name, she said, was Juli. She had never known her surname.

The account book had been kept by a housekeeper. Tamás went back to the manor's staff records and found her: Júlia Kertész, employed from 1931 to 1947, after which she vanished from the documents entirely, as if she had stepped out of the page.`],
        ['What Remains', `It was the hardest search Tamás had ever undertaken, and for a long time it seemed hopeless. Then, in the parish records of a village forty kilometres away, he found a burial entry from 1979: Júlia Kertész, spinster, aged seventy-two. Cause of death: heart failure. Next of kin: none.

She had lived out her life as a cleaner in a primary school. As far as he could establish, she had never told anyone what she had done.

Tamás thought about that for a long time – about a courage so complete that it required no audience, not even a grateful one. He had spent his life among records, believing that what mattered was what was written down. Júlia had done the opposite: she had acted, and then erased herself.

The following spring, a small plaque was placed on the wall of the village school. The woman from Haifa sent a message to be read aloud at the ceremony, and two of the other survivors' grandchildren travelled from Canada to attend.

Tamás stood at the back, uncomfortable in a borrowed suit. Afterwards, one of his colleagues asked why he had gone to so much trouble for someone who had, quite deliberately, wanted to be forgotten.

He considered the question with his usual care. "Because she was the only entry in the ledger," he said, "that nobody else was ever going to write."`],
    ],
    questions: [
        { q: 'How do Tamás\'s colleagues see him?', options: ['As ambitious and impatient', 'With affection and some pity', 'As a dangerous rebel'], a: 'With affection and some pity' },
        { q: 'Why does Tamás prefer the past, according to the text?', options: ['It is more exciting.', 'Things in it stay where you put them.', 'He was trained as a historian.'], a: 'Things in it stay where you put them.' },
        { q: 'What did the figures on the back cover record?', options: ['Prices of food', 'Hidden people moved through the estate', 'Workers\' wages'], a: 'Hidden people moved through the estate' },
        { q: 'How did the ledger challenge the official history?', options: ['It showed that someone in the town had resisted.', 'It proved the manor was older.', 'It showed the town was richer.'], a: 'It showed that someone in the town had resisted.' },
        { q: 'What is notable about Júlia Kertész\'s later life?', options: ['She became famous.', 'She never told anyone what she had done.', 'She emigrated to Canada.'], a: 'She never told anyone what she had done.' },
        { q: 'What does Tamás\'s final answer suggest?', options: ['He wanted to become famous.', 'He felt responsible for recording her story.', 'He regretted the search.'], a: 'He felt responsible for recording her story.' },
    ],
    vocab: `meticulous|aprólékos, gondos|METIKJULESZ
ledger|főkönyv, számlakönyv|LEDZSER
deportation|deportálás, kitoloncolás|DÍPORTÉJSN
wariness|óvatosság, gyanakvás|VEÖRINESZ
hayloft|szénapadlás|HÉJLOFT
plaque|emléktábla|PLEK`,
},
{
    id: 'bk-c1-the-algorithm', level: 'C1', icon: 'fa-microchip',
    title: 'The Algorithm That Said No',
    chapters: [
        ['Launch', `When Lumen Health launched its triage algorithm across three regional hospitals, the press release described it as "the most significant advance in emergency care in a generation". The system, trained on twelve million patient records, could assess incoming patients' symptoms in seconds and rank them by urgency with an accuracy that, in trials, had outperformed experienced nurses.

Dr Réka Fehér, the data scientist who had led its development, was not at the launch party. She was at home, re-running a set of figures that had been troubling her for a week.

The algorithm's overall performance was exceptional. But when she broke the results down by postcode, a pattern emerged that she could not explain away. Patients from the city's poorest districts were, on average, assigned lower urgency scores than patients with identical symptoms from wealthier areas. The difference was small – a few percentage points – but in an emergency department, a few percentage points could mean an hour's wait.`],
        ['The Meeting', `Réka presented her findings to the board on a Monday morning. She had expected concern. What she got, instead, was a polite and impenetrable wall of reasonableness.

"The disparity is statistically marginal," said the chief operating officer. "And the algorithm doesn't even see postcodes. It can't be discriminating."

"It doesn't need to see them," Réka replied. "It learned from historical data, and historically, patients from those areas arrived later, saw doctors less often and had fewer previous diagnoses on record. The system has learned to treat an absence of records as an absence of illness."

There was a pause. Then the chief executive thanked her, said the company would "monitor the situation", and moved on to the next item on the agenda: a partnership with a hospital network in Germany.

Réka walked out into the corridor with the distinct impression that she had just been politely erased.`],
        ['Conscience', `For the next month Réka did what she was asked. She produced reports, attended meetings and watched the German contract move steadily towards signature.

She also, in the evenings, built a modified version of the model that corrected for missing historical data. It was slightly less accurate overall, but the gap between rich and poor districts disappeared. She sent it to her manager with a detailed explanation. She received no reply.

The dilemma she faced was not, she reminded herself, a dramatic one. Nobody was being deliberately harmed. The system was, by most measures, an improvement on what had existed before. If she went public, she would almost certainly lose her job, possibly her career, and the company might well survive the scandal unchanged. If she stayed silent, a slightly unfair system would be rolled out across another country, affecting millions of people who would never know.

She thought about her father, who had driven a tram for thirty years in one of those poorer districts, and who had died of a heart condition diagnosed far too late.`],
        ['Disclosure', `Réka did not go to the newspapers. Instead, she wrote to the national health regulator, attaching her original analysis, her corrected model and copies of every email she had sent. She informed her employer that she had done so on the same day.

The response was swift. She was suspended, then quietly dismissed for "breach of confidentiality". For several months she heard nothing, and she began to wonder whether she had sacrificed her career for a file that would sit unread in a government office.

Then, in the spring, the regulator published new guidelines requiring all clinical algorithms to be tested for differences in outcome across social groups before approval. Lumen Health's German contract was postponed. A year later, the company quietly adopted a version of her corrected model – without, of course, acknowledging where it had come from.

Réka now teaches a university course on ethics in machine learning. On the first day of every term, she shows her students the original graph, the one that revealed the gap.

"The machine wasn't biased because it was cruel," she tells them. "It was biased because it was faithful – faithful to a world that was already unfair. The question is never just whether a system works. It's who it works for."`],
    ],
    questions: [
        { q: 'What did Réka discover about the algorithm?', options: ['It was slower than nurses.', 'It gave lower urgency scores to patients from poorer areas.', 'It leaked patient data.'], a: 'It gave lower urgency scores to patients from poorer areas.' },
        { q: 'Why could the algorithm be unfair without seeing postcodes?', options: ['It learned from biased historical data.', 'The nurses entered postcodes by mistake.', 'It was programmed to save money.'], a: 'It learned from biased historical data.' },
        { q: 'How did the board react to her findings?', options: ['They stopped the project.', 'They politely dismissed her concerns.', 'They promoted her.'], a: 'They politely dismissed her concerns.' },
        { q: 'What was the trade-off in her corrected model?', options: ['It was slightly less accurate overall but fairer.', 'It was faster but more expensive.', 'It needed more nurses.'], a: 'It was slightly less accurate overall but fairer.' },
        { q: 'Whom did Réka contact with her evidence?', options: ['A newspaper', 'The national health regulator', 'The German hospital network'], a: 'The national health regulator' },
        { q: 'What is the main message of her final words?', options: ['Machines are cruel.', 'A system can reproduce existing unfairness.', 'Algorithms should never be used in hospitals.'], a: 'A system can reproduce existing unfairness.' },
    ],
    vocab: `triage|betegosztályozás (sürgősség szerint)|TRÍÁZS
disparity|egyenlőtlenség, eltérés|DISZPERITI
impenetrable|áthatolhatatlan|IMPENETREBL
dilemma|dilemma|DILEMA
breach of confidentiality|titoktartás megsértése|BRÍCS OV KONFIDENSIELITI
biased|elfogult, torzított|BÁJESZT`,
},
];
