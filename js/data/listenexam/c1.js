// Rovid hallott helyzetek C1 szinten a hallasvizsgakhoz. Formatum: lasd js/listening/examset.js
export const next = [
`Woman: I gather that the board has shelved your proposal.
Man: For the time being, yes. They want to see next quarter's figures first.
? So it's not dead and buried, then. | You must be thrilled that they've gone for it. | I'd put it on a higher shelf.`,
`Man: Had it not been for your brother, we'd still be standing at the side of that road.
? He'll be pleased to hear that he was of some use. | I'm sorry that he left you there. | I'll ask him to pick you up, then.`,
`Woman: I don't wish to sound ungrateful, but I'd hoped that you'd run it past me before you signed.
? You're right, I overstepped the mark. | Don't mention it, you're welcome. | I've never been much of a runner.`,
`Man: My neighbour's taken to practising the trumpet at six in the morning.
Woman: Have you had a word with him?
? I've dropped a hint or two, but it fell on deaf ears. | He's playing in a concert next week. | I'm afraid I can't read music.`,
`Woman: The reviews were scathing, yet they've been sold out for weeks.
? That just goes to show how little critics matter. | No wonder nobody wants to see it. | They should have advertised it better, then.`,
`Man: I can't for the life of me remember where I put the deeds to the house.
Woman: You haven't thrown them out with the old newspapers, have you?
? Don't even joke about it. | Yes, I've already read today's. | The house was sold years ago.`,
];
export const talks = [
`Woman: I've been reading your report on the housing estate. You're surprisingly kind about it.
Man: Everybody expects architects to be ashamed of the sixties. But when you talk to the residents, it isn't the concrete that they complain about. It's the lifts that nobody repairs.
Woman: So it was neglected rather than badly designed?
Man: Largely, yes. Mind you, whoever put the playground on the north side can't have had children. It hasn't seen the sun since 1967.
Woman: And yet you're against listing it as a monument.
Man: Because then you can't change so much as a window handle. The people who live there need insulation, not admirers.
? According to the man, what is mainly to blame for the estate's problems? | poor maintenance | the choice of material | the behaviour of the residents # It's the lifts that nobody repairs
? Why is he opposed to making it a monument? | It would prevent improvements. | It would attract too many visitors. | It does not deserve the honour. # you can't change so much as a window handle`,
`Man: You gave up your column after eighteen years, at the height of its popularity. Why?
Woman: I noticed that I'd started having opinions on purpose. Something would happen, and before I'd even understood it, I was looking for the angle.
Man: Isn't that simply the job?
Woman: It's a job for somebody. The letters that I got were full of praise, and that was what alarmed me. Readers told me that I'd put into words exactly what they thought. I'd rather have made them think something else.
Man: And what do you do now?
Woman: I teach evening classes for adults who've never learned to read properly. No one there has the slightest idea who I am. It's bliss.
? What made the woman stop writing her column? | Her views had become a matter of routine. | She was running out of subjects. | She had received hostile letters. # I'd started having opinions on purpose
? What does she say about her readers? | They were too ready to agree with her. | They misunderstood her. | They wanted lighter subjects. # that was what alarmed me`,
`Woman: This is the third museum that's asked us to lend them the globe.
Man: And we'll turn them down, as we did the others. It's three hundred and fifty years old. Every journey costs it a year of its life.
Woman: But hardly anyone sees it here. Last Tuesday we had nine visitors, and four of them were sheltering from the rain.
Man: Then we've got a problem with our visitors, not with the globe.
Woman: Couldn't we have it scanned? They could exhibit a copy, and we'd be named as the owners.
Man: A copy. Well, I suppose that nobody could drop it. Find out what it would cost, and I'll think it over.
? Why does the man refuse to lend the globe? | He fears that it would suffer. | He does not trust the other museum. | He wants to attract visitors with it. # Every journey costs it a year of its life
? How does he react to the woman's suggestion? | He is cautiously open to it. | He rejects it outright. | He is enthusiastic about it. # I'll think it over`,
];
export const speakers = {
    title: 'Öt beszélő: hibák, amelyekből lett valami',
    task: 'Öt ember egy munkahelyi hibájáról beszél. Válaszd ki, MI volt a hiba (A–H). Három felesleges.',
    task2: 'Ugyanaz az öt ember. Válaszd ki, mi lett a KÖVETKEZMÉNYE (A–H). Három felesleges.',
    script: `Speaker 1: I was new at the publisher's, and I sent the wrong file to the printer. Not the final version, the one with the author's comments in the margin. "Is this too sentimental?" and so on. Four thousand copies. I'd already cleared my desk when the first reviews came in. They thought that it was a stroke of genius. The author's written all her books like that ever since, and she dedicated the last one to me.
Speaker 2: It was a perfectly ordinary Thursday. I'd misread a nought on the order form, so instead of twenty kilos of lemons, two hundred were delivered. The boss didn't shout. He just handed me a knife. We made marmalade for three nights. It was only meant to get us out of a hole, but these days it earns us more than the restaurant does. I can't stand the smell of it.
Speaker 3: I told a patient's wife that the operation had gone well, and it had, only it wasn't her husband. Two men, the same surname. She'd hugged me. When I had to go back in there, my knees were shaking. Hers came through it too, thank God, an hour later. Since then, every patient in our hospital has worn a coloured band. It was me who proposed it, and I've never told anybody why. Until now.
Speaker 4: I'd overslept. That's all there is to it. The delegation was standing at the airport, and I was in bed. My colleague drove there in my place, in her gardening trousers. She got on so well with one of the visitors that they were married the following spring. I was asked to give a speech. They'd put an alarm clock next to my plate.
Speaker 5: I corrected a professor in front of three hundred people. I was a student, and I was right, but it was the way that I did it. He went quite pale. No one gave me a job at that university, and I had to go abroad. For years I was bitter about it. Then I had students of my own. I've written to him. I said that the figure had been wrong, and so had I. He hasn't replied, and I can understand that.`,
    bank: { A: 'confusing two people', B: 'telling a deliberate lie', C: 'ordering too much', D: 'not getting up in time', E: 'losing an important document', F: 'embarrassing somebody in public', G: 'passing on an unfinished version', H: 'insulting a customer' },
    answers: [['Speaker 1', 'G', 'I sent the wrong file to the printer'], ['Speaker 2', 'C', 'two hundred were delivered'], ['Speaker 3', 'A', 'Two men, the same surname'], ['Speaker 4', 'D', "I'd overslept"], ['Speaker 5', 'F', 'I corrected a professor in front of three hundred people']],
    bank2: { A: 'It led to a marriage.', B: 'The person was dismissed.', C: 'It produced a profitable product.', D: 'A safety measure was introduced.', E: 'The person had to leave the country.', F: 'It shaped an artist\'s style.', G: 'It was reported in the newspapers as a scandal.', H: 'The company had to close.' },
    answers2: [['Speaker 1', 'F', "The author's written all her books like that ever since"], ['Speaker 2', 'C', 'it earns us more than the restaurant does'], ['Speaker 3', 'D', 'every patient in our hospital has worn a coloured band'], ['Speaker 4', 'A', 'they were married the following spring'], ['Speaker 5', 'E', 'I had to go abroad']],
};
