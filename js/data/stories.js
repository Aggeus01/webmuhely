// Sajat, szintezett tortenetek (graded readers) – minden szoveg eredeti, sajat szereplokkel es cselekmennyel.
// Szokincs es nyelvtan a szinthez igazitva. Ugyanaz a formatum, mint a READINGS (content.js).

export const STORIES = [
// ---------------------------------------------------------------- A1
{
    id: 'st-a1-red-umbrella', level: 'A1', topic: 'Történet', icon: 'fa-umbrella', story: true,
    title: 'The Red Umbrella', sub: 'Történet · kb. 220 szó',
    text: `It is Monday morning. It is raining. Lena is at the bus stop. She has got a big red umbrella.

A man comes to the bus stop. He has not got an umbrella. His coat is wet and his hair is wet. He is not happy.

"Hello," says Lena. "Come under my umbrella. It is very big."

"Thank you," says the man. "You are very kind. My name is Tom."

"I am Lena. Nice to meet you."

The bus is late. Lena and Tom talk. Tom is a cook. He works in a small restaurant in the city centre. Lena is a teacher. She works at a school near the river.

"Do you like your job?" asks Lena.

"Yes, I love it," says Tom. "I cook Italian food. Do you like pizza?"

"Oh yes! Pizza is my favourite food."

The bus comes. Lena and Tom get on the bus. They sit together and talk.

At the city centre Tom gets off. "Goodbye, Lena! Thank you for the umbrella. Come to my restaurant on Friday. The pizza is free for you!"

On Friday it is sunny. Lena goes to the restaurant. Tom is there. He makes a big pizza for her. On the pizza there is a small red umbrella – made of tomato!

Lena laughs. "It is beautiful, Tom!"

"It is not beautiful," says Tom. "It is delicious!"`,
    questions: [
        { q: 'What is the weather like on Monday?', options: ['It is sunny.', 'It is raining.', 'It is snowing.'], a: 'It is raining.' },
        { q: 'What is Tom\'s job?', options: ['He is a teacher.', 'He is a bus driver.', 'He is a cook.'], a: 'He is a cook.' },
        { q: 'Where does Lena work?', options: ['At a school', 'In a restaurant', 'At the bus station'], a: 'At a school' },
        { q: 'What is on Lena\'s pizza?', options: ['A small umbrella made of tomato', 'Her name', 'A sun'], a: 'A small umbrella made of tomato' },
    ],
},
{
    id: 'st-a1-new-dog', level: 'A1', topic: 'Történet', icon: 'fa-dog', story: true,
    title: 'Max Has a New Home', sub: 'Történet · kb. 230 szó',
    text: `Anna is ten years old. She lives in a small house with her mum and dad. She has not got a brother or a sister. She is sometimes lonely.

On Saturday Anna and her dad go to an animal home. There are a lot of dogs and cats there. Some dogs are big and some dogs are small. Some dogs are very loud.

In the last room there is a small brown dog. He is very quiet. He is sitting in the corner. He has got big brown eyes and one white ear.

"What is his name?" asks Anna.

"His name is Max," says the woman. "He is three years old. He is very shy."

Anna sits on the floor. She does not speak. She waits. After five minutes Max comes to her. He smells her hand. Then he puts his head on her knee.

"Dad," says Anna, "I want this dog. Please!"

Dad smiles. "OK. Max can come home with us."

Now Max lives with Anna. Every morning Anna gives him breakfast. Every afternoon they walk in the park. Max loves the park, and he loves balls.

In the evening Max sleeps next to Anna's bed. Anna is not lonely now. She has got a best friend – a small brown dog with one white ear.`,
    questions: [
        { q: 'How old is Anna?', options: ['Eight', 'Ten', 'Twelve'], a: 'Ten' },
        { q: 'What is Max like at the animal home?', options: ['Loud and big', 'Quiet and shy', 'Angry'], a: 'Quiet and shy' },
        { q: 'What does Anna do first?', options: ['She calls Max.', 'She sits on the floor and waits.', 'She gives Max a ball.'], a: 'She sits on the floor and waits.' },
        { q: 'Where does Max sleep?', options: ['In the garden', 'In the kitchen', 'Next to Anna\'s bed'], a: 'Next to Anna\'s bed' },
    ],
},
// ---------------------------------------------------------------- A2
{
    id: 'st-a2-wrong-train', level: 'A2', topic: 'Történet', icon: 'fa-train', story: true,
    title: 'The Wrong Train', sub: 'Történet · kb. 330 szó',
    text: `Peter was very tired. He worked late every day that week, and on Friday evening he wanted to go home to his parents' village for the weekend. He bought a ticket, found a seat by the window and fell asleep before the train left the station.

When he woke up, it was dark outside. He looked at his watch. Two hours! The journey to his village usually took only one hour. He looked out of the window, but he did not recognise anything. There were mountains everywhere.

"Excuse me," he said to an old woman opposite him. "Where are we?"

"We're near the border," she said. "This is the train to the mountains. The next stop is Highfield."

Peter's face went white. He was on the wrong train! There were two trains on the same platform, and he got on the wrong one.

At Highfield he got off. The station was very small, and there were no more trains that night. It was cold and he did not have a warm coat. He phoned his mother.

"Don't worry," said his mother. "Is there a hotel?"

There was only one small guesthouse near the station. The owner, a friendly man with a big beard, gave him a room and a bowl of hot soup. "You aren't the first," he laughed. "Every month somebody falls asleep on that train."

In the morning Peter opened the window. The view was fantastic: snowy mountains, a blue lake and a little church. He decided to stay one more day. He walked around the lake, took photos and ate the best apple cake of his life.

On Sunday he finally arrived at his parents' house.

"So, how was your trip?" asked his father.

"Long," said Peter, "but wonderful. Next month I'm going to take the wrong train again – on purpose!"`,
    questions: [
        { q: 'Why did Peter fall asleep?', options: ['The train was very slow.', 'He was very tired after a long week.', 'He read a boring book.'], a: 'He was very tired after a long week.' },
        { q: 'Why was Peter on the wrong train?', options: ['He bought the wrong ticket.', 'Two trains were on the same platform.', 'The train changed direction.'], a: 'Two trains were on the same platform.' },
        { q: 'What did the guesthouse owner say?', options: ['It often happens to people.', 'The hotel was full.', 'There was another train.'], a: 'It often happens to people.' },
        { q: 'What did Peter do on Saturday?', options: ['He went home.', 'He stayed in Highfield and walked around.', 'He worked.'], a: 'He stayed in Highfield and walked around.' },
        { q: 'What does Peter plan to do next month?', options: ['Take the same train on purpose', 'Buy a car', 'Never travel by train'], a: 'Take the same train on purpose' },
    ],
},
{
    id: 'st-a2-cooking-competition', level: 'A2', topic: 'Történet', icon: 'fa-kitchen-set', story: true,
    title: 'Grandma\'s Secret', sub: 'Történet · kb. 340 szó',
    text: `Every summer there is a cooking competition in the small town of Brookville. The winner gets a prize of five hundred pounds and their photo in the local newspaper.

This year, sixteen-year-old Sam decided to enter. He wasn't a great cook, but he had a secret: his grandmother's recipe for chicken soup. Everybody in the family said it was the best soup in the world.

There was one problem. Grandma never wrote her recipes down. "It's all in my head," she always said.

So Sam went to her house on Saturday morning. "Grandma, can you teach me your soup?"

Grandma smiled. "Of course. But you must watch carefully."

They spent the whole morning in the kitchen. Grandma chopped carrots, onions and celery. She added the chicken, some water and salt. Then she did something strange: she took a small brown bottle from the cupboard and put three drops into the soup.

"What's that?" asked Sam.

"That's the secret," said Grandma, and she put the bottle back.

On the day of the competition Sam cooked the soup exactly like his grandmother. But he forgot one thing – the secret drops! He was very nervous. The soup was good, but was it good enough?

The judges tasted every dish. They liked Sam's soup, but they gave first prize to a woman who made a beautiful chocolate cake. Sam came third.

That evening he told his grandmother about the competition. "I forgot the secret drops," he said sadly.

Grandma laughed. She took the brown bottle from the cupboard and gave it to him. Sam read the label: WATER.

"There is no secret, Sam," she said. "The secret is time and love. And you had both today."

Sam didn't win the money. But next year, he says, he is going to win – with or without the bottle.`,
    questions: [
        { q: 'What does the winner of the competition get?', options: ['A trip to London', 'Money and a photo in the newspaper', 'A new kitchen'], a: 'Money and a photo in the newspaper' },
        { q: 'Why did Sam visit his grandmother?', options: ['She was ill.', 'He wanted to learn her soup recipe.', 'It was her birthday.'], a: 'He wanted to learn her soup recipe.' },
        { q: 'What did Sam forget on the day of the competition?', options: ['The chicken', 'The salt', 'The drops from the bottle'], a: 'The drops from the bottle' },
        { q: 'What was in the brown bottle?', options: ['A special oil', 'Water', 'Lemon juice'], a: 'Water' },
        { q: 'What was the real secret, according to Grandma?', options: ['Time and love', 'Expensive chicken', 'A lot of salt'], a: 'Time and love' },
    ],
},
// ---------------------------------------------------------------- B1
{
    id: 'st-b1-lighthouse', level: 'B1', topic: 'Történet', icon: 'fa-tower-observation', story: true,
    title: 'The Last Lighthouse Keeper', sub: 'Történet · kb. 480 szó',
    text: `For thirty-two years, Walter Grey had lived alone on a small rocky island off the coast of Scotland. He was the keeper of the lighthouse, and every night he climbed the hundred and twelve steps to the top to make sure the light was working. Ships depended on it to avoid the dangerous rocks below.

Then, one spring morning, a letter arrived with the supply boat. The lighthouse was going to become automatic. A computer would control the light, and the keeper would no longer be needed. Walter had three months to leave.

He read the letter twice, folded it carefully and put it in his pocket. He did not tell anyone how he felt, because there was nobody to tell.

In the weeks that followed, Walter started to pack. It was harder than he had expected. Every object had a story: the old radio that had kept him company during winter storms, the chair his late wife had painted blue, the notebooks in which he had recorded every ship that had passed the island.

One evening in June, a terrible storm hit the coast. The wind was so strong that the windows shook. At about midnight, Walter noticed something strange: the new automatic system had failed, and the light had gone out.

He did not hesitate. He grabbed his torch, ran up the hundred and twelve steps and started the old engine by hand, just as he had done a thousand times before. Through the rain, he saw the lights of a small fishing boat. It was heading straight for the rocks. Slowly, as the beam of light swept across the water, the boat turned away and found the safe route into the harbour.

The next day, the story was in all the newspapers. The fishermen came to the island to thank him. "Without you," said the captain, "we would all be at the bottom of the sea."

The company that ran the lighthouse sent an engineer to repair the computer. But they also sent another letter. They had decided that, at least for a few more years, the island needed a person as well as a machine. Would Walter consider staying?

Walter read the letter on the bench outside his front door, looking at the sea. Then he went inside, opened his boxes and began to unpack.`,
    questions: [
        { q: 'Why was Walter going to lose his job?', options: ['He was too old.', 'The lighthouse was going to be controlled by a computer.', 'The island was going to be sold.'], a: 'The lighthouse was going to be controlled by a computer.' },
        { q: 'Why was packing difficult for him?', options: ['He had too many heavy things.', 'His things were full of memories.', 'There were no boxes on the island.'], a: 'His things were full of memories.' },
        { q: 'What happened during the storm?', options: ['Walter fell down the stairs.', 'The automatic light stopped working.', 'A ship hit the lighthouse.'], a: 'The automatic light stopped working.' },
        { q: 'How did Walter save the fishing boat?', options: ['He called the coastguard.', 'He started the light by hand.', 'He went out in his own boat.'], a: 'He started the light by hand.' },
        { q: 'What did the second letter say?', options: ['Walter had to leave immediately.', 'Walter could stay for a few more years.', 'The lighthouse would close.'], a: 'Walter could stay for a few more years.' },
    ],
},
{
    id: 'st-b1-exchange', level: 'B1', topic: 'Történet', icon: 'fa-suitcase-rolling', story: true,
    title: 'Six Months in Lisbon', sub: 'Történet · kb. 470 szó',
    text: `When Dóra was offered a place on a student exchange programme in Lisbon, she almost said no. She was twenty, she had never lived away from home, and she didn't speak a word of Portuguese. Her English was good, but she worried that it wouldn't be enough.

"You'll regret it if you don't go," said her best friend, Eszter. So, in the end, Dóra packed two suitcases and got on the plane.

The first week was difficult. Her room in the student residence was small and noisy, the university buildings were confusing, and everyone seemed to know each other already. On the third day, she got lost on her way to a lecture and arrived twenty minutes late. She sat at the back, feeling embarrassed and very far from home.

After the lecture, a tall boy with curly hair came over to her. "You're new, aren't you? I'm Lucas, from Brazil. Don't worry – I got lost every day for a month."

Lucas introduced her to his friends: Mei from Taiwan, Jonas from Germany and Inês, who was from Lisbon and knew every café in the city. They all spoke English together, with different accents and plenty of mistakes, and nobody seemed to mind. For the first time, Dóra realised that she didn't need perfect English. She just needed to be brave enough to speak.

The group met every Thursday for dinner, and each week a different person cooked a dish from their country. When it was Dóra's turn, she was nervous. She made lecsó, a simple Hungarian dish of peppers, tomatoes and onions, the way her grandmother did. To her surprise, everyone asked for more, and Inês even wanted the recipe.

Slowly, Lisbon began to feel like home. Dóra learned enough Portuguese to order coffee and to chat with the woman at the bakery. She discovered the old yellow trams, the steep streets and the sunset over the river.

At the end of the six months, she gave a short presentation in English about her experience. Her teacher told her that her English had improved enormously. But Dóra knew that the most important change wasn't in her language skills. It was in her confidence.

"Was it worth it?" Eszter asked when Dóra came home.

Dóra smiled. "I nearly said no to the best decision of my life."`,
    questions: [
        { q: 'Why did Dóra almost refuse the exchange?', options: ['It was too expensive.', 'She was worried about living abroad and the language.', 'Her parents did not agree.'], a: 'She was worried about living abroad and the language.' },
        { q: 'What happened on her third day?', options: ['She got lost and was late for a lecture.', 'She lost her passport.', 'She moved to a new room.'], a: 'She got lost and was late for a lecture.' },
        { q: 'What did Dóra realise when she met Lucas\'s friends?', options: ['Her English was the worst in the group.', 'She did not need perfect English to communicate.', 'Everybody spoke Portuguese.'], a: 'She did not need perfect English to communicate.' },
        { q: 'How did the others react to her lecsó?', options: ['They did not like it.', 'They wanted more.', 'They thought it was too spicy.'], a: 'They wanted more.' },
        { q: 'According to Dóra, what was the most important change?', options: ['Her Portuguese', 'Her confidence', 'Her cooking'], a: 'Her confidence' },
    ],
},
// ---------------------------------------------------------------- B2
{
    id: 'st-b2-painting', level: 'B2', topic: 'Történet', icon: 'fa-palette', story: true,
    title: 'The Painting in the Attic', sub: 'Történet · kb. 600 szó',
    text: `Clara had been putting off clearing out her late aunt's attic for months. Aunt Ruth had been a retired music teacher who never threw anything away, and the attic was a museum of broken lamps, yellowing sheet music and boxes of letters tied with string. Clara had promised the estate agent that the house would be empty by the end of the month, so one rainy Saturday she finally climbed the narrow ladder with a torch and a roll of rubbish bags.

It was nearly dark when she found it. Behind a wardrobe, wrapped in an old blanket, was a small oil painting of a woman sitting by a window, reading a letter. The colours were soft and warm, and the light from the window seemed almost real. In the bottom corner there was a signature she couldn't quite make out.

Clara knew nothing about art, but something about the painting made her stop. She took it downstairs, cleaned the dust off with a soft cloth and propped it against the kitchen wall. The more she looked at it, the more convinced she became that it wasn't the work of an amateur.

On Monday she took it to an auction house in the city. The specialist, a quiet man called Mr Hale, examined it for a long time through a magnifying glass. Then he took off his glasses and asked her to sit down.

"I can't be certain yet," he said carefully, "but I believe this may be a lost work by a nineteenth-century Dutch painter. Several of his paintings disappeared during the war. If I'm right, it could be worth a great deal of money."

For the next three weeks, experts studied the painting. They analysed the paint, compared the brushstrokes with other works and searched through old catalogues. Meanwhile, Clara went back to her aunt's boxes of letters, hoping to find out how the painting had ended up in the attic.

The answer was in a bundle of letters written in German. With the help of an online translator and a lot of patience, Clara pieced the story together. In 1944, Aunt Ruth's mother had hidden a Jewish family in her house for eight months. When the family left, they had nothing to give her except a small painting – the only thing they had managed to save from their home. "Keep it safe for us," the father had written. "One day we will come back for it." They never did.

The experts confirmed that the painting was genuine. Mr Hale estimated that it would sell for several hundred thousand pounds at auction. Clara, who was still paying off her student loan, spent a sleepless night thinking about what that money could mean.

In the morning, she made a different decision. With the help of an organisation that reunites families with lost property, she began searching for the family named in the letters. It took almost a year, but eventually she found a granddaughter living in Canada – an elderly woman who had grown up hearing stories about a painting of a woman reading by a window.

When they finally met, the woman held the painting for a long time without saying anything. Then she turned to Clara. "My grandfather always said that the people who helped them were the bravest people he had ever known," she said. "It seems that bravery runs in your family."

Clara didn't become rich. But she gained something she valued far more: a friendship, and a story that she would one day tell her own children.`,
    questions: [
        { q: 'Why did Clara finally clear out the attic?', options: ['She wanted to find valuable things.', 'The house had to be empty by the end of the month.', 'Her aunt asked her to.'], a: 'The house had to be empty by the end of the month.' },
        { q: 'What did Mr Hale suspect?', options: ['The painting was a copy.', 'It might be a lost work by a famous painter.', 'Clara had stolen it.'], a: 'It might be a lost work by a famous painter.' },
        { q: 'How had the painting come into the family?', options: ['Aunt Ruth bought it at an auction.', 'A family that had been hidden during the war left it with them.', 'It was painted by Aunt Ruth\'s mother.'], a: 'A family that had been hidden during the war left it with them.' },
        { q: 'Why did Clara spend a sleepless night?', options: ['She was afraid of thieves.', 'She was thinking about what the money could mean to her.', 'She was translating the letters.'], a: 'She was thinking about what the money could mean to her.' },
        { q: 'What did Clara decide to do?', options: ['Sell the painting', 'Give it to a museum', 'Find the original family and return it'], a: 'Find the original family and return it' },
    ],
},
{
    id: 'st-b2-app', level: 'B2', topic: 'Történet', icon: 'fa-mobile-screen', story: true,
    title: 'The Perfect Match', sub: 'Történet · kb. 560 szó',
    text: `Daniel had always been sceptical about dating apps, so nobody was more surprised than him when he found himself testing one for a living. The start-up he had joined promised something revolutionary: an algorithm that could predict, with ninety-five percent accuracy, whether two people would still be together in five years.

His job was simple. He had to check that the matches the system produced made sense. Every morning he scrolled through hundreds of profiles, looking for errors. Most of the time, the algorithm seemed uncannily good. People it matched had similar values, compatible habits and, according to the follow-up surveys, they were remarkably happy.

The problems began when Daniel decided, half as a joke, to create a profile for himself. He answered all two hundred questions honestly – about his love of early mornings, his fear of dogs, his habit of reading three books at once. The next day, the algorithm presented him with his perfect match: a woman called Rebecca, ninety-eight percent compatible.

They met for coffee. Rebecca was intelligent, funny and, just as the app had predicted, she also loved early mornings and disliked dogs. They had a perfectly pleasant conversation. And yet, as Daniel walked home, he felt strangely empty. It had been like talking to a mirror.

A week later, his bicycle got a flat tyre on the way to work. While he was struggling to fix it, a woman with a large, enthusiastic dog stopped to help. Her name was Nora. She was a night-shift nurse, she hated getting up before noon, and she admitted that she hadn't finished a book since school. They argued about almost everything during the twenty minutes it took to repair the tyre – and Daniel couldn't remember the last time he had laughed so much.

Out of curiosity, he looked her up in the database. She had a profile. Their compatibility score was eleven percent.

Daniel began to look at his work differently. He noticed that the algorithm was very good at finding people who were similar, but it had no way of measuring the things that had made his twenty minutes with Nora so memorable: surprise, challenge, the pleasure of seeing the world through someone else's eyes.

He wrote a long report suggesting that the company should add a feature that occasionally matched people who were very different. His manager read it and frowned. "Our users pay for certainty," she said. "Nobody wants to be told that their perfect match is someone they have nothing in common with."

Daniel left the company six months later. He now works for a charity that organises language exchanges, where people from completely different backgrounds meet to talk. He says the job pays less but makes him much happier.

As for Nora, they have been together for three years. They still disagree about almost everything – including whether to get a second dog.`,
    questions: [
        { q: 'What did the start-up claim its algorithm could do?', options: ['Find people a job', 'Predict long-term relationship success', 'Write dating profiles'], a: 'Predict long-term relationship success' },
        { q: 'How did Daniel feel after meeting Rebecca?', options: ['Excited', 'Strangely empty, as if talking to himself', 'Angry'], a: 'Strangely empty, as if talking to himself' },
        { q: 'What does the compatibility score of eleven percent show?', options: ['The algorithm was broken.', 'The algorithm could not measure everything that matters.', 'Nora had lied in her profile.'], a: 'The algorithm could not measure everything that matters.' },
        { q: 'Why did the manager reject Daniel\'s idea?', options: ['It was too expensive.', 'Users want certainty, not surprises.', 'It was technically impossible.'], a: 'Users want certainty, not surprises.' },
        { q: 'What is the irony at the end of the story?', options: ['Daniel now owns a dog and disagrees with Nora about getting another.', 'Daniel married Rebecca.', 'Daniel returned to the company.'], a: 'Daniel now owns a dog and disagrees with Nora about getting another.' },
    ],
},
// ---------------------------------------------------------------- C1
{
    id: 'st-c1-translator', level: 'C1', topic: 'Történet', icon: 'fa-language', story: true,
    title: 'The Translator', sub: 'Történet · kb. 680 szó',
    text: `Ilona had translated over forty novels in her career, but she had never been asked to translate a book whose author was still in the room.

The publisher had arranged the meeting as a courtesy. Marek Novák, a reclusive writer whose debut had become an unexpected international success, insisted on meeting every translator of his work in person. He sat across the table from her in a café in Budapest, stirring a coffee he never drank, and asked a single question: "What will you lose?"

Ilona was used to journalists asking what was "lost in translation", usually with a faint air of triumph, as though they had caught her out. But Novák asked it with genuine curiosity, almost tenderness, as if enquiring after a sick relative.

"Your rhythm, in places," she admitted. "Czech allows you sentences that coil back on themselves in a way English resists. And the jokes that depend on dialect. I can find equivalents, but they'll be my jokes, not yours."

He nodded slowly. "And what will you add?"

Nobody had ever asked her that. She considered the question for longer than was polite. "I suppose," she said eventually, "a second reading. Every translation is an interpretation. When I choose a word, I am deciding what I believe you meant. Readers in English will be reading your book through my understanding of it."

"Then I hope you understand it better than I do," he said, and for the first time he smiled.

Over the following months, they exchanged dozens of emails. Ilona would send him a passage with a list of questions – Was the old woman's silence in chapter four meant to be hostile or merely tired? Did the recurring image of the broken clock refer to a specific historical event? – and Novák would reply, often days later, with answers that were maddeningly evasive. "What do you think?" he would write. Or: "I wasn't sure myself."

At first this frustrated her. She had always regarded fidelity to the author's intentions as the cardinal virtue of her profession. But gradually she began to suspect that Novák was not being difficult for the sake of it. He genuinely did not regard his own reading of the novel as definitive. The book, he seemed to believe, had passed out of his hands the moment it was published.

Halfway through the project, she reached the novel's final scene, in which the narrator returns to his childhood home and finds it occupied by strangers. The last line, in Czech, was deceptively simple: four words that could mean either "Nobody recognised me" or "I recognised nobody". The ambiguity was the whole point; in Czech, the grammar allowed both readings at once. In English, she would have to choose.

She wrote to Novák. For the first time, he answered within the hour. "I have been waiting for this question," he wrote. "Every translator has asked it. The Germans chose the first meaning; the French chose the second. The Japanese translator wrote me a letter of six pages and then chose both, which I am told is possible in Japanese. What will you choose?"

Ilona spent a week on those four words. She wrote both versions on index cards and pinned them above her desk. She read the final chapter aloud in Czech and in English, at different times of day, in different moods. In the end she chose neither. She restructured the last paragraph so that the narrator and the strangers stood facing each other across a doorway, and ended with: "And there was no recognition."

It was not what Novák had written. It was, she believed, what he had meant – or at least what the book meant to her.

When the English edition was published, a reviewer singled out the final line as "a perfect example of the original's haunting ambiguity". Ilona read the review twice, then forwarded it to Novák without comment.

His reply arrived the next morning. It contained only one sentence: "Now you know what you added."`,
    questions: [
        { q: 'What made Novák\'s question different from journalists\' questions?', options: ['It was more aggressive.', 'It was asked with sincere interest rather than a sense of triumph.', 'It was about money.'], a: 'It was asked with sincere interest rather than a sense of triumph.' },
        { q: 'What did Ilona say translation adds?', options: ['Better jokes', 'A second interpretation of the text', 'Historical notes'], a: 'A second interpretation of the text' },
        { q: 'Why were Novák\'s answers "maddeningly evasive"?', options: ['He did not see his own interpretation as the only correct one.', 'He had forgotten the book.', 'He did not trust Ilona.'], a: 'He did not see his own interpretation as the only correct one.' },
        { q: 'What was the problem with the last line?', options: ['It contained a spelling mistake.', 'Its Czech grammar allowed two meanings at once.', 'It was too long.'], a: 'Its Czech grammar allowed two meanings at once.' },
        { q: 'What does Novák\'s final sentence imply?', options: ['That Ilona had made a mistake', 'That her creative choice was her own contribution to the book', 'That he disliked the review'], a: 'That her creative choice was her own contribution to the book' },
    ],
},
{
    id: 'st-c1-island', level: 'C1', topic: 'Történet', icon: 'fa-water', story: true,
    title: 'Rising Water', sub: 'Történet · kb. 640 szó',
    text: `The first time the sea came into the village school, the children thought it was an adventure. They took off their shoes and splashed between the desks while the teacher, Mrs Taufa, tried in vain to rescue the exercise books from the lowest shelves. By the afternoon the water had retreated, leaving a thin line of salt on the walls and a smell that never quite went away.

That was eleven years ago. Since then, the high tides that the islanders call "king tides" have reached the school so often that lessons are now held in the church, which stands on the only hill on the island – a hill that is, in fact, barely four metres above sea level.

Mele Taufa, the teacher's daughter, was one of the children splashing in the classroom that day. She is now twenty-three, and she has just returned from university in New Zealand with a degree in environmental engineering. Her plan, as she explained to the village council on the evening of her return, was ambitious: to raise the most important buildings on concrete platforms, to restore the mangrove forests that had once protected the coastline, and to build a system for collecting rainwater, since the island's underground freshwater was slowly being contaminated by salt.

The council listened politely. When she had finished, the oldest member, a fisherman named Sione, asked the question that everyone had been thinking. "And when the sea rises another metre? What then?"

Mele had anticipated this. The honest answer – the one supported by most of the projections she had studied – was that her plan might buy the island twenty, perhaps thirty years. After that, unless the world dramatically reduced its emissions, the island would probably become uninhabitable.

"Then we will have had thirty more years here," she said. "Thirty years in which our children grow up speaking our language, learning our songs and knowing where they come from. That is not nothing."

There was a long silence. Some of the younger council members exchanged glances; several families had already left for Auckland or Sydney, and many more were considering it. Mele knew that some of them regarded her project as an expensive way of delaying the inevitable.

It was Sione who spoke first. "My grandfather planted mangroves on the north shore," he said. "When I was a boy, they were taller than this church. Then the company came for the timber, and we let them take it because we needed the money." He paused. "I will help you plant them again. I may not see them grow, but my grandchildren might."

The work began the following month. The government in the capital provided some of the funding; an international climate fund paid for the concrete; the rest came from the islanders themselves, many of whom donated not money but labour. Children collected mangrove seedlings from the neighbouring atolls. Retired builders taught teenagers how to mix concrete.

Mele does not pretend that the project will save the island. When journalists visit – and they come more often now – she is careful to describe it as "adaptation, not rescue". What she wants them to understand is that the people of the island are not simply victims waiting to be relocated. They are making decisions about how, and for how long, they will continue to live in the place their ancestors chose.

"People in rich countries talk about climate change as a future problem," she told one reporter. "For us it is a present problem. But it is also a question of dignity. We would like to be the ones who decide what happens to us."

The new school building, raised two metres on concrete pillars, opened last spring. On the first day, the children ran to the windows to look at the sea. It was calm and blue, and for now it stayed where it belonged.`,
    questions: [
        { q: 'Why are lessons now held in the church?', options: ['The school burned down.', 'The church is on higher ground than the school.', 'There are too few children.'], a: 'The church is on higher ground than the school.' },
        { q: 'What is the honest assessment of Mele\'s plan?', options: ['It will save the island permanently.', 'It might keep the island habitable for a few decades.', 'It will fail immediately.'], a: 'It might keep the island habitable for a few decades.' },
        { q: 'Why does Mele think the extra years are worth it?', options: ['They allow the community to preserve its culture and identity.', 'Property prices will rise.', 'The sea level will fall again.'], a: 'They allow the community to preserve its culture and identity.' },
        { q: 'Why did the original mangrove forests disappear?', options: ['A storm destroyed them.', 'They were cut down for timber.', 'They died because of salt water.'], a: 'They were cut down for timber.' },
        { q: 'What does Mele mean by "adaptation, not rescue"?', options: ['The project will move people to another country.', 'The project helps people live with change but cannot stop it.', 'The project is only for scientists.'], a: 'The project helps people live with change but cannot stop it.' },
    ],
},
];
