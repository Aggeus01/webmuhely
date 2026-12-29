// Gyakorló vizsgafeladatok levélfajtánként: [azonosító, cím, helyzet, [a feladat pontjai]]. A címzett a levélfajtából adódik (WHO).
const TASKS = {
    complaint: [
        ['phone', 'Hibás telefon', 'You ordered a phone from an online shop. It arrived three days late and the camera does not work.', ['say what you bought and when', 'describe the two problems', 'say what you have done so far', 'say what you want the shop to do']],
        ['tour', 'Rossz városnézés', 'You took a guided tour of the city last Saturday. The guide was forty minutes late and half of the programme was cancelled.', ['say which tour you took', 'explain what went wrong', 'compare it with another tour you have taken', 'ask for part of your money back']],
        ['kitchen', 'Elrontott konyha', 'A company painted your kitchen last week. They used the wrong colour and damaged a cupboard.', ['say what the company did for you', 'describe the damage', 'say what you were told before the work', 'ask them to repair it, and suggest a day']],
        ['course', 'Csalódás a tanfolyamban', 'You paid for a computer course. There were twenty-five people in the group instead of ten, and the lessons were shorter than promised.', ['say which course you attended', 'explain why you are not satisfied', 'say what you would have done if you had known', 'say what you expect from the school']],
    ],
    help: [
        ['card', 'Letiltott bankkártya', 'You are on holiday and your bank card has stopped working. You have written to the bank once, but nobody has answered.', ['explain your problem', 'say what you have tried', 'ask what you should do', 'ask for a new card and give an address']],
        ['library', 'Elveszett könyv', 'You have lost a library book that must be returned this week.', ['say which book it is', 'explain how you lost it', 'ask how you can pay for it', 'ask if you can still borrow other books']],
        ['account', 'Nem tudok belépni', 'You bought an online language course, but you cannot open the lessons.', ['say what you bought and when', 'describe what happens when you try to log in', 'say what you have already done', 'ask for help before Friday']],
        ['luggage', 'Elveszett bőrönd', 'Your suitcase did not arrive after your flight yesterday.', ['give details of your flight', 'describe your suitcase', 'say what you were told at the airport', 'ask when and where you can get it back']],
    ],
    info: [
        ['volunteer', 'Önkéntes munka', 'You have seen an advertisement for volunteers at an animal shelter.', ['say where you saw the advertisement', 'explain why you are interested', 'ask about the working days', 'ask if you need any experience']],
        ['camp', 'Nyári tábor', 'You would like to send your child to an English summer camp, but there is very little information on the website.', ['say which camp you are interested in', 'say something about your child', 'ask about the daily programme', 'ask about the price and what it includes']],
        ['museum', 'Csoport a múzeumban', 'You are planning to take a group of twenty people to a museum.', ['introduce your group', 'ask about opening hours', 'ask about group tickets', 'ask if there is a guide who speaks English']],
        ['driving', 'Autósiskola', 'You want to learn to drive and you have found a driving school near your home.', ['say how you found the school', 'say why you need a driving licence', 'ask how long the course is', 'ask about evening lessons and prices']],
    ],
    booking: [
        ['family', 'Családi nyaralás', 'You want to spend a week by the sea with your family in August.', ['say when you want to come and how many of you there will be', 'say what kind of rooms you need', 'ask about parking and breakfast', 'ask for the total price']],
        ['dinner', 'Céges vacsora', 'You are organising a dinner for fifteen colleagues.', ['give the date and time', 'explain what the event is', 'ask if there is a separate room', 'say that two people are vegetarian and ask for a menu']],
        ['conference', 'Terem egy megbeszéléshez', 'Your company needs a meeting room for one day.', ['say when you need the room and for how many people', 'say what equipment you need', 'ask about lunch', 'ask if you can see the room before you book it']],
        ['bikes', 'Bicikli a hétvégére', 'You and your friends want to hire bicycles for a weekend trip.', ['say when and how many bicycles you need', 'say where you want to go', 'ask about the price', 'ask what happens if it rains']],
    ],
    apply: [
        ['guide', 'Idegenvezető', 'A travel agency is looking for tour guides for the summer.', ['say where you saw the advertisement', 'describe your experience', 'explain why you would be a good guide', 'ask about the salary and the starting date']],
        ['cafe', 'Munka egy kávézóban', 'A café in your town is looking for part-time staff.', ['say which job you are applying for', 'say when you can work', 'describe your experience with customers', 'ask for an interview']],
        ['scholarship', 'Ösztöndíj', 'A language school offers a free place on a two-week course in Edinburgh.', ['say why you are writing', 'explain why you are learning English', 'say how the course would help you', 'ask a question about the accommodation']],
        ['office', 'Irodai állás', 'An international company needs an office assistant who speaks English.', ['say how you heard about the job', 'describe your education and experience', 'say what you know about the company', 'ask about the working hours']],
    ],
    thanks: [
        ['doctor', 'Köszönet az orvosnak', 'You were ill on holiday, and Ms Brown, the hotel manager, called a doctor for you.', ['thank her for her help', 'describe what happened', 'say how you are now', 'offer something in return']],
        ['wallet', 'Megtalált pénztárca', 'Ms Brown found your wallet on a train and sent it back to you.', ['thank her', 'say why the wallet was important to you', 'say what you had done to find it', 'invite her for a coffee']],
        ['teacher', 'Köszönet a tanárnak', 'You have passed your English exam. Ms Brown was your teacher.', ['tell her your result', 'thank her for her work', 'say which lessons were the most useful', 'say what your plans are']],
        ['event', 'Sikeres rendezvény', 'Ms Brown let you use her garden for a charity event.', ['thank her for the garden', 'say how the event went', 'say how much money you collected', 'ask if you can use the garden again next year']],
    ],
    sorry: [
        ['deadline', 'Lekésett határidő', 'You did not send Ms Brown, your teacher, your project on time.', ['apologise for the delay', 'explain the reason', 'say what you have finished so far', 'ask for two more days']],
        ['window', 'Betört ablak', 'Your son broke a window at your neighbour Ms Brown’s house.', ['apologise', 'explain how it happened', 'say how you will pay for it', 'suggest a time when you can meet']],
        ['noise', 'Hangos ünnepség', 'You had a party at the weekend, and Ms Brown, who lives upstairs, could not sleep.', ['apologise for the noise', 'explain what the party was for', 'say what you will do differently next time', 'offer to make it up to her']],
        ['appointment', 'Elfelejtett időpont', 'You forgot about a meeting with Ms Brown, who works at a bank.', ['say which meeting you missed', 'explain why you did not come', 'say that you tried to contact her', 'ask for a new appointment']],
    ],
    invite: [
        ['garden', 'Kerti parti', 'You are having a garden party to celebrate your new job. Invite your friend Tom.', ['tell him about your new job', 'say when and where the party is', 'say who will be there', 'ask him to bring something']],
        ['visit', 'Hétvége nálam', 'Your friend Tom has never been to Hungary. Invite him for a long weekend.', ['suggest a date', 'say where he can stay', 'describe two things you could do together', 'ask him about his favourite food']],
        ['festival', 'Zenei fesztivál', 'You have got two tickets for a music festival. Invite your friend Tom.', ['say how you got the tickets', 'say when and where the festival is', 'suggest how you could travel there', 'ask for a quick answer']],
        ['wedding', 'Esküvő', 'Your sister is getting married, and you can bring a friend. Invite Tom.', ['say who is getting married', 'give the date and the place', 'explain what people usually wear', 'ask if he can take a day off']],
    ],
    cancel: [
        ['trip', 'Elmarad a túra', 'You promised to go hiking with your friend Tom this weekend, but you have hurt your leg.', ['thank him for organising the trip', 'say why you cannot go', 'say how you feel about it', 'suggest something you can do instead']],
        ['birthday', 'Születésnap nélkülem', 'Your friend Tom has invited you to his birthday dinner, but you will be abroad.', ['thank him for the invitation', 'explain where you will be', 'say what you will miss', 'suggest another day to celebrate']],
        ['move', 'Nem tudok segíteni', 'You promised to help your friend Tom move house, but you have to work on that day.', ['apologise', 'explain what has changed', 'say who could help him instead', 'offer help on another day']],
        ['tickets', 'Koncert helyett', 'Your friend Tom has bought you a concert ticket, but you have an exam on the next day.', ['thank him for the ticket', 'explain why you cannot go', 'suggest who could use the ticket', 'invite him somewhere after your exam']],
    ],
    advice: [
        ['job', 'Két állás között', 'Your friend Tom has got two job offers. One pays more, the other is closer to his home.', ['react to his news', 'say which job you would choose and why', 'tell him about your own experience', 'suggest what he should ask before he decides']],
        ['language', 'Nehezen megy az angol', 'Your friend Tom has been learning a language for a year, but he is afraid to speak.', ['say you understand him', 'tell him about your own mistakes', 'give two pieces of advice', 'offer to practise together']],
        ['sleep', 'Túl sok munka', 'Your friend Tom works too much, sleeps badly and has no time for his friends.', ['say what you think about his situation', 'say what you did in a similar situation', 'give two pieces of advice', 'suggest a day when you can meet']],
        ['dog', 'Legyen-e kutya?', 'Your friend Tom lives in a small flat and wants to buy a dog.', ['react to his plan', 'mention one good and one bad side', 'say what you would do', 'suggest something he can try first']],
    ],
    news: [
        ['move', 'Új városban', 'You moved to a new town a month ago. Write to your friend Tom.', ['say why you moved', 'describe your new home', 'compare the town with your old one', 'invite him to visit you']],
        ['course', 'Új hobbi', 'You have started a new hobby. Write to your friend Tom.', ['say what it is and how you started', 'describe a funny moment', 'say what you like the most about it', 'suggest that he should try it too']],
        ['concert', 'Felejthetetlen este', 'You went to a concert last weekend. Write to your friend Tom.', ['say who you went with', 'describe the best moment', 'compare it with another concert', 'suggest going to the next one together']],
        ['lost', 'Kalandos utazás', 'Something went wrong on your last trip, but it ended well. Write to your friend Tom.', ['say where you were going', 'describe the problem', 'explain who helped you', 'ask him about his last trip']],
    ],
};
const TO = { unknown: 'Write an email.', named: 'Write a letter to Ms Brown.', friend: 'Write an email to Tom.' };

// a levélfajta feladatai a pontozó és a feladatlap számára is kész formában
export const tasksOf = (type) => TASKS[type.id].map(([id, title, situation, points]) => ({ id, title, text: `${situation}\n${TO[type.who]} In your ${type.who === 'named' ? 'letter' : 'email'}:\n${points.map(p => `– ${p}`).join('\n')}` }));
