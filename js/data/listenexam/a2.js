// Rovid hallott helyzetek A2 szinten a hallasvizsgakhoz. Formatum: lasd js/listening/examset.js
export const next = [
`Woman: I'm sorry I'm late. I missed the bus.
? Don't worry, we haven't started yet. | Yes, the bus is late. | You can take the bus.`,
`Man: Shall we go to the cinema tonight?
? I'd love to, but I have to work. | Yes, I went there last night. | The film was too long.`,
`Man: How long have you lived here?
? Since 2019. | Next year. | Two streets from here.`,
`Woman: This soup is cold!
? I'm so sorry, I'll bring you another one. | Yes, it's cold outside. | Would you like some ice in it?`,
`Man: I've got my driving test tomorrow.
? Good luck! | Well done! | Drive me home, please.`,
`Woman: Could you turn the music down, please? I'm on the phone.
? Oh, sorry. Is that better? | Yes, I like this song. | No, it isn't my phone.`,
`Man: Which of these jackets do you like best?
? The blue one, I think. | Yes, I like them. | It's in my bag.`,
];
export const short = [
`Man: How was your holiday, Jane? Did you go to the mountains again?
Woman: Not this year. We wanted to go to the sea, but it was too expensive. So we stayed on a farm.
Man: That sounds nice.
? Where did Jane go on holiday? | to a farm | to the sea | to the mountains # So we stayed on a farm`,
`Woman: The train to York leaves at quarter past four. Shall we meet at four?
Man: That's too late. I have to buy a ticket first. Let's meet at quarter to four.
Woman: Fine.
? What time are they going to meet? | 3.45 | 4.00 | 4.15 # Let's meet at quarter to four`,
`Girl: Dad, I can't find my school bag.
Man: Is it in the kitchen? You had breakfast there.
Girl: No. And it isn't in my bedroom. Oh, I remember! I left it in the car yesterday.
? Where is the bag? | in the car | in the kitchen | in the bedroom # I left it in the car yesterday`,
`Man: What shall we get Peter for his birthday? A book?
Woman: He never reads. What about a T-shirt?
Man: We gave him one last year. He's just bought a bike, so he needs a helmet.
Woman: Perfect!
? What are they going to give Peter? | a helmet | a book | a T-shirt # he needs a helmet`,
`Woman: Good morning, this is the dentist's. I'm phoning about your appointment on Monday. I'm afraid the dentist is ill. Can you come on Thursday at the same time? Please call us before Wednesday.
? When is the new appointment? | on Thursday | on Monday | on Wednesday # Can you come on Thursday`,
`Woman: Why weren't you at the match on Sunday? Were you ill?
Boy: No, I felt fine. My grandmother came to visit us, and I wanted to see her.
? Why did the boy miss the match? | He had a visitor. | He was ill. | He had homework. # My grandmother came to visit us`,
`Man: Can I have the chicken with rice, please?
Woman: I'm sorry, we haven't got any more rice. You can have it with chips or with salad.
Man: I had chips yesterday. Salad, please.
? What does the man have with his chicken? | salad | rice | chips # Salad, please`,
`Woman: Is your new flat bigger than the old one?
Man: No, it's smaller, and it isn't cheap. But it's five minutes from my office, so I can get up later!
? Why does the man like his new flat? | It is near his work. | It is big. | It is cheap. # it's five minutes from my office`,
`Man: Attention, please. The museum closes in fifteen minutes. The shop is still open, but the café is already closed. Please collect your coats from the ground floor.
? What can visitors still do? | buy something in the shop | have a coffee | stay for an hour # The shop is still open`,
`Woman: You look tired, Ben. Did you work late?
Man: No. I went to bed at ten, but my neighbour's dog was barking all night.
Woman: Poor you!
? Why is Ben tired? | because of a dog | because of his job | because of a party # my neighbour's dog was barking all night`,
];
export const talks = [
`Woman: Hello, I bought this lamp here last week, and it doesn't work.
Man: Let me see. Have you changed the bulb?
Woman: Yes, twice.
Man: Hmm. We don't have the same lamp any more. I can give you your money back.
Woman: That's fine. Here's the receipt.
? What is the problem? | The lamp is broken. | The lamp is the wrong colour. | The lamp was too expensive. # it doesn't work
? What will the woman get? | her money | a new lamp | a new bulb # I can give you your money back`,
`Man: Hi, Zoe. How's the new job?
Woman: Great! I'm a waitress in the café by the river. The people are friendly.
Man: And the money?
Woman: Not very good. But I get free lunch every day.
Man: Do you work at weekends?
Woman: Only on Sundays. On Saturdays I've got my dance class.
? What does Zoe not like about the job? | the pay | the people | the food # Not very good
? What does she do on Saturdays? | She dances. | She works. | She goes to the river. # On Saturdays I've got my dance class`,
`Boy: Excuse me, is this the way to the stadium?
Woman: No, you're going in the wrong direction. It's behind you, about three kilometres.
Boy: Three kilometres! The concert starts in twenty minutes.
Woman: Don't walk, then. Take the number 6 tram from over there. It only takes five minutes.
Boy: Thank you!
? Why is the boy going to the stadium? | to hear some music | to watch a match | to meet a friend # The concert starts in twenty minutes
? How will he get there? | by tram | on foot | by taxi # Take the number 6 tram`,
];
export const speakers = {
    title: 'Ki mit hoz a kirándulásra?',
    task: 'Nina és Paul egy kirándulást szervez. Ki mit hoz? Válaszd ki a listából (A–H). Három felesleges.',
    script: `Paul: Nina, let's talk about the picnic on Sunday. Who's bringing what?
Nina: Well, my sister Anna wanted to make sandwiches, but she's working on Saturday. She'll bring some fruit.
Paul: OK. And George? He makes wonderful cakes.
Nina: He does, but his oven is broken. He's going to bring the plates and glasses.
Paul: Good. What about Lisa? Can she bring the drinks?
Nina: She hasn't got a car, and drinks are heavy. She's got a guitar, so she'll bring that. We can sing!
Paul: Lovely. Then Tom can bring the drinks. He's got a car.
Nina: Tom's car is full of children! I've asked him for a ball, for the little ones.
Paul: So I'll bring the drinks. And you, Nina?
Nina: I'm making the sandwiches. Twenty of them!`,
    bank: { A: 'a ball', B: 'a cake', C: 'a camera', D: 'drinks', E: 'fruit', F: 'a guitar', G: 'plates and glasses', H: 'chairs' },
    answers: [['Anna', 'E', "She'll bring some fruit"], ['George', 'G', "He's going to bring the plates and glasses"], ['Lisa', 'F', "She's got a guitar"], ['Tom', 'A', "I've asked him for a ball"], ['Paul', 'D', "So I'll bring the drinks"]],
};
// a hosszu gyakorlokhoz irt tovabbi kerdesek, hogy a vizsgan megszokott szam meglegyen: [hanyadik kerdes utan, kerdes]
export const more = {
    'xp-ll-a2-looking-after-a-house': [
        [0, 'When is the family leaving? | on Saturday | on Sunday | on Monday # On Saturday morning, very early'],
        [6, 'Where should Kevin put the letters? | on a table | in the fridge | in the letter box # Just put them on the table in the hall'],
    ],
    'xp-ll-a2-a-job-interview': [
        [1, "What has Ella got in her room? | a lot of plants | a computer | a basketball # I've got more than fifty in my room"],
        [5, 'How many days of holiday are there in a year? | 25 | 20 | 15 # Twenty-five days a year'],
    ],
    'xp-ll-a2-the-walking-tour': [[8, 'What does the guide ask people to drink? = water / enough water # please drink enough water']],
    'xp-ll-a2-lost-at-the-airport': [
        [6, "What is the dog's name? = Rocky # our dog Rocky"],
        [6, "Where is Toby sitting? = on the floor / the floor / floor # he's sitting on the floor"],
    ],
};
