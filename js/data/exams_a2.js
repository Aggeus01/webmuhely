// Tovabbi A1 es A2 probavizsgak: ECL A1, Origó A1/A2, BME A1/A2, Cambridge A1 Movers formatum. Sajat szovegek.
// Az iras es beszed feladatok a gyakorlo bankbol jonnek (mas-mas feladat minden vizsgaban).
import { PRACTICE_WS } from './practice/ws.js';

const PRE = 'Felkészítő próbavizsga a vizsga feladattípusaival. Ha a vizsgaközpont ezen a szinten nem tart vizsgát, ez akkor is jó lépcső a következő szinthez.';
const ws = (level, skill, i) => {
    const x = PRACTICE_WS.filter(p => p.level === level && p.parts[0].skill === skill)[i];
    return { ...x.parts[0], id: skill === 'writing' ? 'w' + i : 's1', title: (skill === 'writing' ? 'Writing – ' : 'Speaking – ') + x.title };
};
const ch = (q, o, a) => ({ q, o, a });

export const EXAMS_A2 = [
// ======================================================================
{
    id: 'x-ecl-a1', exam: 'ECL', level: 'A1', minutes: 70, title: 'ECL A1 próbavizsga', intro: PRE,
    parts: [
        { id: 'l1', skill: 'listening', kind: 'choice', minutes: 10, title: 'Listening – rövid hirdetések',
          instructions: 'Hallgasd meg a rövid szövegeket, és válaszd ki a helyes választ.',
          script: [['Voice', 'Good morning, shoppers. Today all fruit and vegetables are half price. Come to the back of the shop.'],
                   ['Voice', 'The train to Szeged leaves from platform two at ten past nine.'],
                   ['Voice', 'Hello, this is the dentist. Your appointment is on Thursday at four o\'clock.'],
                   ['Voice', 'The museum is closed on Mondays. From Tuesday to Sunday it is open from ten to six.'],
                   ['Voice', 'Lost: a small brown dog with a red collar. His name is Bobby. Please call Kati.']],
          items: [ch('What is half price today?', ['Bread', 'Fruit and vegetables', 'Milk'], 1),
                  ch('Which platform does the train leave from?', ['One', 'Two', 'Ten'], 1),
                  ch('When is the dentist appointment?', ['Tuesday at four', 'Thursday at four', 'Thursday at two'], 1),
                  ch('When is the museum closed?', ['On Mondays', 'On Sundays', 'On Tuesdays'], 0),
                  ch('What colour is Bobby\'s collar?', ['Brown', 'Red', 'Blue'], 1)] },
        { id: 'r1', skill: 'reading', kind: 'choice', minutes: 15, title: 'Reading – e-mail egy baráttól',
          instructions: 'Olvasd el az e-mailt, és válaszolj a kérdésekre.',
          text: `Hi Petra,

I am in London with my sister for a week. We are staying in a small hotel near Hyde Park. Our room is on the fifth floor, and there is no lift! But the breakfast is very good.

Yesterday we visited the British Museum. It is free, and it is very big. Today it is raining, so we are going to a musical in the evening. Tomorrow we want to go shopping in Oxford Street.

London is expensive. A coffee is four pounds! But I love it here.

See you next Saturday,
Zsuzsa`,
          items: [ch('Who is Zsuzsa with?', ['Her mother', 'Her sister', 'Her friend Petra'], 1),
                  ch('What is the problem with the hotel?', ['There is no lift.', 'The breakfast is bad.', 'It is far from the park.'], 0),
                  ch('How much does the British Museum cost?', ['Four pounds', 'Nothing', 'Ten pounds'], 1),
                  ch('What are they doing this evening?', ['Shopping', 'Going to a musical', 'Visiting a museum'], 1),
                  ch('When is Zsuzsa coming home?', ['Tomorrow', 'Next Saturday', 'In two weeks'], 1)] },
        ws('A1', 'writing', 0), ws('A1', 'writing', 1), ws('A1', 'speaking', 0),
    ],
},
// ======================================================================
{
    id: 'x-or-a1', exam: 'Origó', level: 'A1', minutes: 70, title: 'Origó A1 próbavizsga', intro: PRE,
    parts: [
        { id: 'l1', skill: 'listening', kind: 'choice', minutes: 10, title: 'Listening – telefonbeszélgetés',
          instructions: 'Hallgasd meg a beszélgetést, és válaszd ki a helyes választ.',
          script: [['Anna', 'Hi Dad, it\'s Anna. I\'m at the station.'], ['Dad', 'Hello! Is your train late?'],
                   ['Anna', 'Yes, it\'s forty minutes late. I\'m sorry. I can\'t come for lunch.'], ['Dad', 'No problem. Come for dinner. Mum is making fish soup.'],
                   ['Anna', 'Great! Can I bring my friend Lisa?'], ['Dad', 'Of course. What time does the train arrive?'],
                   ['Anna', 'At half past five.'], ['Dad', 'OK, I can pick you up with the car.']],
          items: [ch('Where is Anna?', ['At home', 'At the station', 'At work'], 1),
                  ch('How late is the train?', ['Fourteen minutes', 'Forty minutes', 'Four hours'], 1),
                  ch('What is Mum making?', ['Fish soup', 'Chicken', 'Pizza'], 0),
                  ch('Who is coming with Anna?', ['Her brother', 'Her friend Lisa', 'Her mum'], 1),
                  ch('How will Anna get home from the station?', ['By bus', 'Her dad will drive her.', 'On foot'], 1)] },
        { id: 'r1', skill: 'reading', kind: 'pick', minutes: 12, title: 'Reading – hirdetések párosítása',
          instructions: 'Kinek melyik hirdetés jó? Válaszd ki a betűt (A–E).',
          text: `A  Piano lessons for children and adults. Saturday mornings. First lesson free!
B  Bike for sale. Blue, good condition. Only 40 euros.
C  Room for rent near the university. Quiet, with a desk and Wi-Fi.
D  Cooking class: learn to make Italian pizza and pasta. Every Tuesday evening.
E  Dog walker wanted. Two hours every afternoon. Good pay.`,
          bank: [['A', 'piano lessons'], ['B', 'bike for sale'], ['C', 'room for rent'], ['D', 'cooking class'], ['E', 'dog walker']],
          items: [{ q: 'Mark is a student. He needs a place to live.', a: 'C' }, { q: 'Lili wants to learn music.', a: 'A' },
                  { q: 'Tom loves animals and needs money.', a: 'E' }, { q: 'Eva wants to go to school by bike.', a: 'B' },
                  { q: 'Gábor wants to make dinner for his friends.', a: 'D' }] },
        ws('A1', 'writing', 2), ws('A1', 'writing', 3), ws('A1', 'speaking', 1),
    ],
},
// ======================================================================
{
    id: 'x-bme-a1', exam: 'BME', level: 'A1', minutes: 70, title: 'BME A1 próbavizsga', intro: PRE,
    parts: [
        { id: 'l1', skill: 'listening', kind: 'choice', minutes: 10, title: 'Listening – az új szomszéd',
          instructions: 'Hallgasd meg a beszélgetést, és válaszd ki a helyes választ.',
          script: [['Woman', 'Hello! Are you the new neighbour?'], ['Man', 'Yes, I\'m Martin. I live at number twelve now.'],
                   ['Woman', 'I\'m Julia, from number fourteen. Welcome! Where are you from?'], ['Man', 'I\'m from Prague. I work at the hospital here.'],
                   ['Woman', 'Oh, are you a doctor?'], ['Man', 'No, I\'m a nurse. And you?'], ['Woman', 'I\'m a teacher at the primary school.'],
                   ['Man', 'Is there a good supermarket near here?'], ['Woman', 'Yes, on Park Street. It\'s open until ten.']],
          items: [ch('Which number does Martin live at?', ['Twelve', 'Fourteen', 'Twenty'], 0),
                  ch('Where is Martin from?', ['Prague', 'Paris', 'Poland'], 0),
                  ch('What is Martin\'s job?', ['Doctor', 'Nurse', 'Teacher'], 1),
                  ch('Where does Julia work?', ['At the hospital', 'At a primary school', 'At a supermarket'], 1),
                  ch('When does the supermarket close?', ['At eight', 'At ten', 'At twelve'], 1)] },
        { id: 'r1', skill: 'reading', kind: 'choice', minutes: 12, title: 'Reading – egy nap a farmon',
          instructions: 'Olvasd el a szöveget, és válaszd ki a helyes választ.',
          text: `My name is Pál. I live on a farm with my parents and my two sisters. We have got cows, chickens, two horses and a very old cat.

I get up at five o'clock every day. First I give food to the animals. Then I have breakfast with my family: bread, eggs and milk from our cows. I go to school by bus at half past seven.

After school I help my father. In summer we work in the fields. In winter it is quieter, and I read books or play cards with my sisters.

I love the farm, but I want to be a vet one day.`,
          items: [ch('How many sisters has Pál got?', ['One', 'Two', 'Three'], 1),
                  ch('What does Pál do first in the morning?', ['He has breakfast.', 'He gives food to the animals.', 'He goes to school.'], 1),
                  ch('How does Pál go to school?', ['By bus', 'By bike', 'On foot'], 0),
                  ch('What does he do in winter?', ['He works in the fields.', 'He reads and plays cards.', 'He swims.'], 1),
                  ch('What does Pál want to be?', ['A farmer', 'A vet', 'A teacher'], 1)] },
        ws('A1', 'writing', 4), ws('A1', 'writing', 5), ws('A1', 'speaking', 2),
    ],
},
// ======================================================================
{
    id: 'x-cam-a1', exam: 'Cambridge', level: 'A1', minutes: 60, title: 'Cambridge A1 (Movers formátum) próbavizsga', intro: 'A Cambridge A1 Movers fiatal tanulóknak szóló vizsga. Ez a próbavizsga a feladattípusait követi, saját szövegekkel.',
    parts: [
        { id: 'l1', skill: 'listening', kind: 'choice', minutes: 10, title: 'Listening – Mia\'s family photo',
          instructions: 'Listen to Mia and her friend talking about a photo. Choose the right answer.',
          script: [['Boy', 'Is this a photo of your family, Mia?'], ['Mia', 'Yes! That\'s my grandpa. He\'s the man with the long white beard.'],
                   ['Boy', 'And who is the girl on the bike?'], ['Mia', 'That\'s my cousin Sophie. She\'s nine.'],
                   ['Boy', 'Who is the woman with the yellow hat?'], ['Mia', 'That\'s my aunt. She\'s a pilot!'],
                   ['Boy', 'Wow! And the baby?'], ['Mia', 'That\'s my little brother, Sam. He\'s sleeping in the garden.']],
          items: [ch('What has Mia\'s grandpa got?', ['Glasses', 'A long white beard', 'A hat'], 1),
                  ch('How old is Sophie?', ['Seven', 'Nine', 'Eleven'], 1),
                  ch('What colour is the aunt\'s hat?', ['Yellow', 'Red', 'Green'], 0),
                  ch('What is the aunt\'s job?', ['Doctor', 'Pilot', 'Teacher'], 1),
                  ch('Where is Sam sleeping?', ['In his bed', 'In the garden', 'In the car'], 1)] },
        { id: 'u1', skill: 'use', kind: 'choice', minutes: 10, title: 'Reading & Writing – story with gaps',
          instructions: 'Choose the right word for each gap.',
          text: `Last Sunday Jack (1) ___ to the zoo with his class. They saw (2) ___ elephants and a very funny monkey. The monkey took Jack's (3) ___ and ran up a tree! Everybody laughed. The zoo keeper (4) ___ a banana to the monkey, and the monkey gave the hat back. Jack said it was the (5) ___ day of the year.`,
          items: [ch('(1)', ['go', 'went', 'goes'], 1), ch('(2)', ['three', 'a', 'an'], 0), ch('(3)', ['hat', 'hats', 'hatted'], 0),
                  ch('(4)', ['give', 'gave', 'giving'], 1), ch('(5)', ['good', 'better', 'best'], 2)] },
        ws('A1', 'writing', 6), ws('A1', 'speaking', 7),
    ],
},
// ======================================================================
{
    id: 'x-or-a2', exam: 'Origó', level: 'A2', minutes: 90, title: 'Origó A2 próbavizsga', intro: PRE,
    parts: [
        { id: 'l1', skill: 'listening', kind: 'choice', minutes: 12, title: 'Listening – a new gym',
          instructions: 'Hallgasd meg a beszélgetést, és válaszd ki a helyes választ.',
          script: [['Receptionist', 'Good afternoon, City Gym. How can I help?'], ['Man', 'Hi. I\'d like some information about membership.'],
                   ['Receptionist', 'Of course. A monthly ticket is thirty pounds, or twenty for students.'], ['Man', 'I\'m not a student, unfortunately. Is the swimming pool included?'],
                   ['Receptionist', 'Yes, the pool and all the classes. But the sauna costs five pounds extra.'], ['Man', 'What time do you open?'],
                   ['Receptionist', 'At six in the morning on weekdays, and eight at the weekend. We close at ten every night.'],
                   ['Man', 'Can I try it first?'], ['Receptionist', 'Yes, your first visit is free. Just bring a towel and a photo ID.']],
          items: [ch('How much will the man pay per month?', ['£20', '£30', '£35'], 1),
                  ch('What costs extra?', ['The pool', 'The classes', 'The sauna'], 2),
                  ch('When does the gym open on Saturdays?', ['At six', 'At eight', 'At ten'], 1),
                  ch('What is free?', ['A towel', 'The first visit', 'The sauna'], 1),
                  ch('What must he bring?', ['A towel and a photo ID', 'A photo and money', 'Shoes and a towel'], 0)] },
        { id: 'r1', skill: 'reading', kind: 'choice', minutes: 18, title: 'Reading – a village without cars',
          instructions: 'Olvasd el a cikket, és válaszd ki a helyes választ.',
          text: `In the Swiss village of Zermatt there are almost no cars. Visitors leave their cars in a town five kilometres away and take a train to the village. In the streets there are only small electric taxis, bicycles and people walking.

The village decided this many years ago. "We want clean air and quiet streets," says the mayor. "Our visitors come for the mountains, not for traffic."

Some people thought tourists would stop coming. But the opposite happened. Today more than two million people visit Zermatt every year. They love the quiet streets and the beautiful view of the Matterhorn mountain.

Life is not always easy for the people who live there. Shopping can be difficult, and big things like furniture have to come by train. But most people say they would never change it. "My children can play in the street," says one mother. "In a city, that is impossible."`,
          items: [ch('How do visitors get to the village?', ['By car', 'By train', 'By plane'], 1),
                  ch('Why did the village choose to have no cars?', ['Cars were too expensive.', 'For clean air and quiet streets.', 'The roads were bad.'], 1),
                  ch('What happened to tourism?', ['Tourists stopped coming.', 'More tourists came.', 'Nothing changed.'], 1),
                  ch('What is difficult for local people?', ['Finding a job', 'Shopping and transporting big things', 'Walking'], 1),
                  ch('Why is the mother happy?', ['Her children can play in the street.', 'Taxis are cheap.', 'The school is near.'], 0)] },
        ws('A2', 'writing', 0), ws('A2', 'writing', 3), ws('A2', 'speaking', 3),
    ],
},
// ======================================================================
{
    id: 'x-bme-a2', exam: 'BME', level: 'A2', minutes: 90, title: 'BME A2 próbavizsga', intro: PRE,
    parts: [
        { id: 'l1', skill: 'listening', kind: 'choice', minutes: 12, title: 'Listening – radio: weekend plans',
          instructions: 'Hallgasd meg a rádióműsort, és válaszd ki a helyes választ.',
          script: [['Presenter', 'Good morning! Here are some ideas for the weekend.'],
                   ['Presenter', 'On Saturday there is a food festival in the old town. More than forty restaurants are cooking in the street, and entry is free.'],
                   ['Presenter', 'For families, the science museum has a special show about space. Children under twelve go in free on Saturday.'],
                   ['Presenter', 'On Sunday morning there is a charity run in the park. You can run five or ten kilometres. The money goes to the children\'s hospital.'],
                   ['Presenter', 'And the weather? Sunny on Saturday, but bring an umbrella on Sunday afternoon.']],
          items: [ch('How many restaurants are at the food festival?', ['More than fourteen', 'More than forty', 'Four'], 1),
                  ch('How much is entry to the food festival?', ['Free', 'Five pounds', 'Ten pounds'], 0),
                  ch('Who goes free to the museum on Saturday?', ['Students', 'Children under twelve', 'Everybody'], 1),
                  ch('Where does the charity money go?', ['To the museum', 'To the children\'s hospital', 'To the park'], 1),
                  ch('What will the weather be like on Sunday afternoon?', ['Sunny', 'Rainy', 'Snowy'], 1)] },
        { id: 'u1', skill: 'use', kind: 'choice', minutes: 12, title: 'Nyelvhelyesség – levél',
          instructions: 'Válaszd ki a hiányzó szót.',
          text: `Dear Ms Wood,

I (1) ___ writing to ask about the English course in July. I am nineteen and I (2) ___ English for three years. I would like to improve my speaking, (3) ___ I am going to work in a hotel next year. Could you tell me how (4) ___ the course costs? Also, (5) ___ there a cheap place to stay near the school?

Thank you,
Réka Molnár`,
          items: [ch('(1)', ['am', 'is', 'have'], 0), ch('(2)', ['have studied', 'study', 'studying'], 0), ch('(3)', ['because', 'but', 'so'], 0),
                  ch('(4)', ['much', 'many', 'long'], 0), ch('(5)', ['is', 'are', 'has'], 0)] },
        ws('A2', 'writing', 5), ws('A2', 'writing', 6), ws('A2', 'speaking', 6),
    ],
},
];
