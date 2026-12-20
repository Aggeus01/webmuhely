// C1 szintu probavizsgak (sajat szovegek, a vizsgak feladattipusai szerint). Formatum: lasd exams.js.
export const EXAMS_C1 = [
// ======================================================================
{
    id: 'x-lc-c1', exam: 'LanguageCert', level: 'C1', minutes: 170,
    title: 'LanguageCert C1 próbavizsga',
    intro: 'Hallás, két olvasás, hivatalos és hosszabb írásfeladat, szóbeli gyakorlás, C1 (Expert) szinten.',
    parts: [
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 15,
            title: 'Listening – vita a munka jövőjéről',
            instructions: 'Két szakértő vitatkozik a mesterséges intelligenciáról a munkahelyeken. Válaszd ki a helyes választ.',
            script: [
                ['Host', 'Joining me are Dr Ruth Ellis, an economist, and Marcus Webb, who runs a recruitment agency. Ruth, should office workers be worried about automation?'],
                ['Ruth', 'Worried is the wrong word, I think. History suggests that technology rarely destroys work altogether; it reshapes it. What tends to disappear are tasks rather than entire professions. The difficulty is that the transition is uneven, and the people whose tasks vanish are not always the ones who benefit from the new ones.'],
                ['Marcus', 'I would go further than that. In my sector we are already seeing employers advertise for fewer junior positions, because the routine work that used to train young people is now done by software. My concern is less about unemployment than about how people will gain experience in the first place.'],
                ['Host', 'That is an interesting point. Ruth, is that a problem economists have anticipated?'],
                ['Ruth', 'Frankly, not enough. We have tended to measure jobs in terms of numbers, not in terms of career ladders. If the bottom rungs are removed, you may have plenty of senior vacancies and nobody qualified to fill them in ten years\' time.'],
                ['Marcus', 'Which is why I keep telling companies that apprenticeships are not a charitable gesture. They are an investment in their own future workforce.'],
                ['Host', 'So what should governments be doing?'],
                ['Ruth', 'Rather than trying to slow the technology down, which seldom works, they should make retraining genuinely accessible – affordable, flexible, and recognised by employers. At the moment, adult education is too often an afterthought.'],
            ],
            items: [
                { q: 'What is Ruth\'s view of automation?', o: ['It will eliminate most office professions.', 'It mainly changes the content of jobs.', 'It benefits everyone equally.'], a: 1 },
                { q: 'What is Marcus most concerned about?', o: ['Rising unemployment among older workers.', 'Young people losing opportunities to learn on the job.', 'Software being too expensive for small firms.'], a: 1 },
                { q: 'Ruth admits that economists have…', o: ['overestimated the speed of change.', 'focused too much on the number of jobs.', 'ignored senior positions.'], a: 1 },
                { q: 'How does Marcus describe apprenticeships?', o: ['As a form of charity.', 'As a long-term benefit for companies.', 'As an outdated system.'], a: 1 },
                { q: 'What does Ruth recommend to governments?', o: ['Slowing down new technology.', 'Making retraining easier and more valued.', 'Reducing adult education budgets.'], a: 1 },
            ],
        },
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 25,
            title: 'Reading – hiányzó mondatok',
            instructions: 'Hat mondatból öt illik a szöveg hiányaiba. Melyik hova?',
            text: `The quiet revolution of the public library

Few institutions have been declared dead as often as the public library. When the internet made information freely available, commentators predicted that libraries would become little more than museums of paper. [1]

What happened instead is that libraries quietly reinvented themselves. Many now lend not only books but tools, musical instruments and even fishing rods. [2] In some cities, the library is the only indoor public space where nobody expects you to buy anything.

This last point is more significant than it may appear. [3] For a teenager with nowhere quiet to study, an elderly person living alone, or a newly arrived family who need help with forms, the library offers something that is increasingly rare: time and space without a price tag.

Librarians themselves have had to acquire a remarkable range of skills. [4] It is not unusual for the same person to run a coding club in the morning and help someone apply for a job in the afternoon.

None of this has made libraries immune to budget cuts, and many have reduced their opening hours or closed altogether. [5] The real question, then, is not whether we need libraries, but whether we are prepared to pay for what they have become.`,
            bank: [
                ['A', 'Others host language cafes, job clubs and workshops on everything from tax returns to 3D printing.'],
                ['B', 'Yet where they survive, visitor numbers have often risen rather than fallen.'],
                ['C', 'Shops and cafes, after all, are welcoming only as long as you are a customer.'],
                ['D', 'Some even suggested that the buildings should be sold off and the money spent elsewhere.'],
                ['E', 'Cataloguing books is now only a small part of a job that increasingly resembles social work.'],
                ['F', 'E-books have since replaced printed books almost entirely.'],
            ],
            items: [{ q: '[1]', a: 'D' }, { q: '[2]', a: 'A' }, { q: '[3]', a: 'C' }, { q: '[4]', a: 'E' }, { q: '[5]', a: 'B' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'pick', minutes: 20,
            title: 'Reading – négy vélemény',
            instructions: 'Négy szakértő ír a négynapos munkahétről. Melyikükre (A–D) igaz az állítás?',
            text: `A – A business owner
We moved to a four-day week two years ago, and productivity has not suffered at all. If anything, meetings have become shorter and more focused, because everyone knows time is limited. I will not pretend it suits every industry, though.

B – A health researcher
The benefits for wellbeing are well documented: less stress, better sleep, more time for family. My reservation is that some firms simply squeeze five days of work into four, which can leave employees more exhausted than before.

C – A trade union representative
For us, the key issue is fairness. A four-day week must not become a privilege reserved for office staff while nurses, drivers and shop workers carry on as before. Any national policy has to address that.

D – An economist
The evidence so far comes mostly from voluntary trials, in which companies that expected to succeed chose to take part. That makes the results encouraging but hardly conclusive. We need larger, more representative studies.`,
            bank: [['A', 'A – business owner'], ['B', 'B – health researcher'], ['C', 'C – union representative'], ['D', 'D – economist']],
            items: [
                { q: 'questions whether existing results can be generalised.', a: 'D' },
                { q: 'warns that the change could make some workers more tired.', a: 'B' },
                { q: 'speaks from first-hand experience of introducing the change.', a: 'A' },
                { q: 'is concerned that some groups of workers may be left out.', a: 'C' },
                { q: 'mentions an unexpected improvement in how people work together.', a: 'A' },
                { q: 'calls for further research.', a: 'D' },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 35, min: 150, max: 200,
            title: 'Writing 1 – hivatalos levél',
            task: 'Your local council has announced plans to close the town\'s only public swimming pool to save money. Write a letter to the council. Explain why the pool is important to the community, challenge the council\'s reasoning, and propose at least one practical alternative that would reduce costs.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 50, min: 250, max: 300,
            title: 'Writing 2 – esszé',
            task: 'Write an essay for an international magazine: "Should universities be free for everyone?" Discuss the arguments on both sides and give your own reasoned opinion.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'What has been the most significant change in your life in the last five years?',
                'To what extent do you think social media shapes people\'s opinions?',
                'A colleague has asked you to take over a project you have no time for. Respond diplomatically.',
                'Talk for two minutes: "The best way to learn something is to teach it." Do you agree?',
                'How might the way we travel change in the next twenty years?',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-ecl-c1', exam: 'ECL', level: 'C1', minutes: 160,
    title: 'ECL C1 próbavizsga',
    intro: 'Két olvasás, két hallás, két írásfeladat és szóbeli gyakorlás, C1 szinten.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'pick', minutes: 25,
            title: 'Olvasás 1 – címek a bekezdésekhez',
            instructions: 'Melyik cím (A–G) melyik bekezdéshez (1–5) illik? Két cím felesleges.',
            text: `Why we keep buying things we do not need

[1] Most of us like to think that our purchases are rational. We compare prices, read reviews and buy what we genuinely require. Behavioural economists, however, have spent decades showing how far this picture is from reality.

[2] Take the simple trick of the "decoy". When a cinema offers a small popcorn for £3 and a large one for £7, most people choose the small one. Add a medium size at £6.50, and suddenly the large looks like a bargain. Nobody wanted the medium; its only purpose was to change how the other options were perceived.

[3] Online shops have refined such techniques to an extraordinary degree. Countdown timers, messages announcing that "only two items are left", and notifications that "fourteen people are looking at this hotel" are all designed to create a sense of urgency that discourages careful thought.

[4] It would be easy to blame consumers for being gullible, but the research suggests otherwise. These effects are remarkably consistent across cultures, incomes and levels of education. Even people who know about them are only partly protected.

[5] What does help is time. Experts recommend a simple rule: wait twenty-four hours before any purchase that is not essential. In many cases the desire simply fades, and the money stays where it belongs – in your account.`,
            bank: [
                ['A', 'A strategy that actually works'],
                ['B', 'The illusion of rational choice'],
                ['C', 'Not a matter of intelligence'],
                ['D', 'Manufactured pressure'],
                ['E', 'How a useless option changes our minds'],
                ['F', 'The history of advertising'],
                ['G', 'Why shops are losing customers'],
            ],
            items: [{ q: '[1]', a: 'B' }, { q: '[2]', a: 'E' }, { q: '[3]', a: 'D' }, { q: '[4]', a: 'C' }, { q: '[5]', a: 'A' }],
        },
        {
            id: 'r2', skill: 'reading', kind: 'pick', minutes: 20,
            title: 'Olvasás 2 – szavak a szövegbe',
            instructions: 'Melyik szó (A–J) illik a hiányokba (1–8)? Két szó felesleges.',
            text: `Urban rewilding – the idea of allowing nature to [1] parts of our cities – has moved from the margins to the mainstream. Councils that once [2] every patch of grass to within a centimetre are now leaving verges uncut and planting wildflowers [3] of neat lawns. The [4] are not merely aesthetic: wilder spaces support insects, absorb rainwater and help to keep streets cooler in summer.

Not everyone is [5], however. Some residents complain that unmown areas look neglected, and that they attract litter. Advocates argue that this is largely a question of [6]; a few signs explaining what is happening can transform an "untidy" corner into a source of local pride. What seems [7] is that the debate is no longer about whether nature belongs in the city, but about how much of it we are willing to [8].`,
            bank: [['A', 'reclaim'], ['B', 'trimmed'], ['C', 'instead'], ['D', 'benefits'], ['E', 'convinced'], ['F', 'communication'], ['G', 'clear'], ['H', 'tolerate'], ['I', 'despite'], ['J', 'disadvantages']],
            items: [{ q: '[1]', a: 'A' }, { q: '[2]', a: 'B' }, { q: '[3]', a: 'C' }, { q: '[4]', a: 'D' }, { q: '[5]', a: 'E' }, { q: '[6]', a: 'F' }, { q: '[7]', a: 'G' }, { q: '[8]', a: 'H' }],
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 15,
            title: 'Hallás 1 – interjú',
            instructions: 'Egy interjút hallasz egy hegymászóval. Válaszd ki a helyes választ.',
            script: [
                ['Interviewer', 'You have climbed some of the highest mountains in the world. What is it that keeps drawing you back?'],
                ['Climber', 'People expect me to say the view from the top, but honestly the summit is the least interesting part. You are exhausted, it is freezing, and you are already worrying about the descent, which is where most accidents happen. What I love is the weeks of preparation and the way a team learns to trust each other.'],
                ['Interviewer', 'You turned back only a hundred metres from the top on your last expedition. Was that difficult?'],
                ['Climber', 'At the time it was heartbreaking. But the weather was changing, and one of my partners was showing early signs of altitude sickness. Ten years ago I might have pushed on. Experience teaches you that the mountain will still be there next year; you might not be.'],
                ['Interviewer', 'Has climbing become too commercial?'],
                ['Climber', 'In some places, yes. There are routes where inexperienced clients pay huge sums to be practically pulled up by guides. That puts everyone at risk, including the local staff, who often take the greatest dangers for the least money.'],
            ],
            items: [
                { q: 'What does the climber enjoy most?', o: ['Reaching the summit.', 'The preparation and teamwork.', 'The view from the top.', 'The descent.'], a: 1 },
                { q: 'Why did she turn back on her last expedition?', o: ['She was injured.', 'Bad weather and a partner\'s health.', 'She ran out of equipment.', 'The guides refused to continue.'], a: 1 },
                { q: 'What does she imply about her younger self?', o: ['She was more careful.', 'She might have taken a greater risk.', 'She was a better climber.', 'She climbed alone.'], a: 1 },
                { q: 'Who, according to her, faces the most danger on commercial routes?', o: ['The paying clients', 'Experienced climbers', 'Local staff', 'Tour organisers'], a: 2 },
            ],
        },
        {
            id: 'l2', skill: 'listening', kind: 'gap', minutes: 10,
            title: 'Hallás 2 – jegyzet kiegészítése',
            instructions: 'Egy konferencia szervezési tájékoztatóját hallod. Egészítsd ki a jegyzetet egy-két szóval.',
            script: [
                ['Organiser', 'Good morning, everyone, and welcome to the conference. A few practical points before we begin.'],
                ['Organiser', 'The keynote speech, originally scheduled for this morning, has been moved to two o\'clock this afternoon, as the speaker\'s flight was delayed.'],
                ['Organiser', 'Workshops will take place on the third floor. Places are limited, so please sign up at the registration desk during the first coffee break.'],
                ['Organiser', 'Lunch will be served in the garden, weather permitting; otherwise in the main hall. And finally, please remember that all sessions are being recorded, so if you ask a question, wait for the microphone.'],
            ],
            items: [
                { q: 'New time of the keynote speech: ___ p.m.', a: ['two', '2', '2 o\'clock'] },
                { q: 'Reason: the speaker\'s ___ was delayed.', a: ['flight'] },
                { q: 'Workshops: on the ___ floor', a: ['third', '3rd', '3'] },
                { q: 'Sign up during the first ___', a: ['coffee break', 'break'] },
                { q: 'Lunch: in the ___, if the weather is good', a: ['garden'] },
                { q: 'Before asking a question, wait for the ___', a: ['microphone', 'mic'] },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 40, min: 200, max: 250,
            title: 'Írás 1 – jelentés',
            task: 'Your company has asked you to write a report on the staff canteen. Describe the current situation (food, prices, atmosphere), summarise the main complaints of employees, and make well-supported recommendations for improvement.',
        },
        {
            id: 'w2', skill: 'writing', kind: 'text', minutes: 30, min: 150, max: 180,
            title: 'Írás 2 – vélemény (komment)',
            task: 'A popular news website has published an article claiming that "children today learn more from screens than from teachers". Write a comment in which you respond to this claim, giving examples and a balanced view.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Beszéd – szóbeli gyakorlás',
            prompts: [
                'How do you think your profession or field will change in the coming decade?',
                'Imagine a photo of a crowded city street at night. What does it tell us about modern urban life?',
                'You are negotiating with a landlord who wants to raise your rent by 20%. Argue your case.',
                'Is it ever right to break a rule? Give examples.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-origo-c1', exam: 'Origó', level: 'C1', minutes: 180,
    title: 'Origó C1 próbavizsga (kétnyelvű)',
    intro: 'Olvasás magyar kérdésekkel, közvetítés angolból magyarra, hallás, érvelő esszé és szóbeli gyakorlás, C1 szinten.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 30,
            title: 'Olvasáskészség – magyar kérdések',
            instructions: 'Olvasd el a szöveget, és válaszolj a magyar kérdésekre.',
            text: `The paradox of choice in modern medicine

Patients today are encouraged, quite rightly, to take an active part in decisions about their own treatment. Gone are the days when doctors simply announced what would happen and expected unquestioning obedience. Yet a growing number of physicians are beginning to ask whether the pendulum has swung too far.

The problem is not that patients are given information, but how that information is presented. Faced with a list of options, each accompanied by percentages and potential side effects, many people feel not empowered but overwhelmed. Studies have shown that anxious patients, in particular, may postpone a decision indefinitely, or choose the option that seems least frightening rather than the one most likely to help them.

Some doctors have responded by returning to a more directive style, but this risks undermining the hard-won principle of informed consent. A more promising approach, known as "shared decision-making", attempts to steer a middle course. The doctor explains the options, but also asks about the patient's priorities – whether, for instance, they value a quick recovery over a lower long-term risk – and then makes a clear recommendation based on those values.

Critics point out that this takes time, a resource in short supply in most health systems. Supporters reply that time spent on a good decision is likely to be repaid many times over in fewer complications and more satisfied patients.`,
            items: [
                { q: 'Mit kérdőjeleznek meg egyre több orvos?', o: ['A betegek tájékoztatásának szükségességét', 'Hogy nem ment-e túl messzire a betegek bevonása', 'Az orvosi képzés minőségét', 'A gyógyszerek hatékonyságát'], a: 1 },
                { q: 'Mi a gond a szöveg szerint?', o: ['A betegek túl kevés információt kapnak.', 'Az információ módja sok beteget inkább megterhel.', 'Az orvosok nem értik a statisztikát.', 'A mellékhatásokat eltitkolják.'], a: 1 },
                { q: 'Hogyan döntenek gyakran a szorongó betegek?', o: ['A leghatékonyabb kezelést választják.', 'Halogatják a döntést, vagy a legkevésbé ijesztőt választják.', 'Mindig az orvosra hagyják a döntést.', 'Második véleményt kérnek.'], a: 1 },
                { q: 'Mi a „közös döntéshozatal” lényege?', o: ['A beteg egyedül dönt.', 'Az orvos dönt a beteg megkérdezése nélkül.', 'Az orvos a beteg értékrendje alapján egyértelmű javaslatot tesz.', 'Egy bizottság dönt.'], a: 2 },
                { q: 'Mi a kritikusok fő ellenvetése?', o: ['Túl drága gyógyszerek', 'Időigényes', 'Jogi kockázatok', 'A betegek nem értik'], a: 1 },
                { q: 'Mit válaszolnak a támogatók?', o: ['Az idő megtérül kevesebb szövődményben és elégedettebb betegekben.', 'Több orvost kell felvenni.', 'Az idő nem számít.', 'Rövidebb konzultációk kellenek.'], a: 0 },
            ],
        },
        {
            id: 'm1', skill: 'mediation', kind: 'text', minutes: 35, min: 100, max: 170, lang: 'hu',
            title: 'Közvetítés – angolból magyarra',
            task: `A munkahelyed vezetője fontolgatja, hogy bevezeti a cégnél a „csendes órákat”. Megkért, hogy foglald össze neki MAGYARUL (kb. 120–150 szóban) az alábbi cikk lényegét: mi a javaslat, milyen eredményeket hozott, és milyen buktatókra kell figyelni.

Source text:
"A growing number of companies are introducing 'quiet hours' – fixed periods, usually in the morning, during which meetings are banned, notifications are switched off and colleagues are asked not to interrupt each other. The aim is to give employees uninterrupted time for complex work. Early results are promising: in one software firm, staff reported completing demanding tasks up to 30% faster, and the number of evening emails fell noticeably. However, managers warn that the system only works if it is respected at every level; when senior staff continue to send urgent messages, the quiet hours quickly lose credibility. Customer-facing teams also need special arrangements, as clients cannot be expected to wait."`,
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 20,
            title: 'Hallott szöveg értése – magyar kérdések',
            instructions: 'Egy rádiós előadásrészletet hallasz a nyelvek kihalásáról. Válaszolj a magyar kérdésekre.',
            script: [
                ['Lecturer', 'Of the roughly seven thousand languages spoken in the world today, linguists estimate that around forty percent are endangered. Many have fewer than a thousand speakers, most of them elderly.'],
                ['Lecturer', 'Languages rarely die because people are forbidden to speak them, although that has happened. More often, parents decide that their children will have better prospects in a dominant language, and simply stop passing on their own.'],
                ['Lecturer', 'Why should this matter to anyone else? Partly because each language encodes knowledge that exists nowhere else – about local plants, for instance, or ways of navigating the sea.'],
                ['Lecturer', 'There are encouraging examples of revival. Welsh, once in steep decline, is now taught in schools and used in public life, and the number of young speakers is growing. The key factor in every successful case has been the same: the community itself must want the language to survive.'],
            ],
            items: [
                { q: 'A nyelvek kb. hány százaléka veszélyeztetett?', o: ['10%', '25%', '40%', '70%'], a: 2 },
                { q: 'Mi a nyelvek kihalásának leggyakoribb oka?', o: ['Betiltják őket.', 'A szülők nem adják tovább gyerekeiknek.', 'Háborúk', 'Járványok'], a: 1 },
                { q: 'Miért fontos ez mindenkinek az előadó szerint?', o: ['Mert minden nyelv egyedi tudást őriz.', 'Mert gazdasági haszna van.', 'Mert a turizmus miatt kell.', 'Mert a tudósok így kapnak munkát.'], a: 0 },
                { q: 'Mi a sikeres újraélesztés legfontosabb feltétele?', o: ['Állami pénz', 'A közösség akarata', 'Iskolai kötelező oktatás', 'Nemzetközi támogatás'], a: 1 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 50, min: 230, max: 270,
            title: 'Íráskészség – érvelő esszé',
            task: 'Write an argumentative essay for an online magazine: "Working from home should become a legal right for all office workers." Present arguments for and against, address possible counter-arguments, and conclude with your own position.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Beszédkészség – szóbeli gyakorlás',
            prompts: [
                'What qualities make a good leader? Give an example from your experience.',
                'Should famous people be expected to be role models?',
                'You are at a job interview. Explain a gap in your CV positively.',
                'Present your view: "Tourism destroys what it loves." Then consider the opposite view.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-bme-c1', exam: 'BME', level: 'C1', minutes: 180,
    title: 'BME C1 próbavizsga (kétnyelvű)',
    intro: 'Olvasás, nyelvhelyesség, fordítás magyarról angolra, hallás, hivatalos levél és szóbeli gyakorlás, C1 szinten.',
    parts: [
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 25,
            title: 'Olvasás – igaz, hamis, nincs benne',
            instructions: 'Igaz (True), hamis (False), vagy nem derül ki (Not stated)?',
            text: `Sleep: the most underrated performance enhancer

Athletes spend fortunes on equipment, nutrition and coaching, yet many neglect the one thing that is free: sleep. Research conducted with university basketball players found that when they extended their sleep to around ten hours a night for several weeks, their sprint times improved and their shooting accuracy rose by roughly nine percent.

The benefits are not limited to sport. Sleep plays a central role in consolidating memory, which is why students who stay up all night before an exam often perform worse than those who revise less but sleep well. Chronic sleep deprivation has also been linked to a weakened immune system and an increased risk of heart disease.

Despite this, surveys suggest that a third of adults in many developed countries regularly sleep less than the recommended seven hours. Long working hours are part of the explanation, but so are smartphones: the light from screens delays the release of melatonin, the hormone that signals to the body that it is time to sleep.

Sleep specialists recommend a consistent bedtime, a cool and dark bedroom, and at least an hour without screens before going to bed – advice that is simple to give, but surprisingly difficult to follow.`,
            items: [
                { q: 'The basketball players slept about ten hours a night during the study.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'Their shooting accuracy improved by about nineteen percent.', o: ['True', 'False', 'Not stated'], a: 1 },
                { q: 'Students who sleep well before exams may do better than those who study all night.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'The players were also given a special diet.', o: ['True', 'False', 'Not stated'], a: 2 },
                { q: 'Around a third of adults in many developed countries sleep less than recommended.', o: ['True', 'False', 'Not stated'], a: 0 },
                { q: 'Screen light speeds up the release of melatonin.', o: ['True', 'False', 'Not stated'], a: 1 },
                { q: 'Experts say their advice is easy to put into practice.', o: ['True', 'False', 'Not stated'], a: 1 },
            ],
        },
        {
            id: 'u1', skill: 'use', kind: 'gap', minutes: 15,
            title: 'Nyelvhelyesség – egy szó a hiányba',
            instructions: 'Írj egy-egy szót a hiányokba.',
            items: [
                { q: 'Not ___ did he arrive late, but he also forgot the documents.', a: ['only'] },
                { q: 'Had I known about the strike, I ___ have taken a taxi.', a: ['would', 'could', 'might'] },
                { q: 'She is said ___ have been one of the best pianists of her generation.', a: ['to'] },
                { q: 'It is high time we ___ something about the problem.', a: ['did'] },
                { q: 'The project was a success, ___ the lack of funding.', a: ['despite'] },
                { q: 'Hardly ___ we sat down when the fire alarm went off.', a: ['had'] },
                { q: 'You can borrow my car ___ long as you return it by Friday.', a: ['as', 'so'] },
                { q: 'The report, ___ was published yesterday, has caused controversy.', a: ['which'] },
            ],
        },
        {
            id: 't1', skill: 'translation', kind: 'text', minutes: 40, min: 90, max: 200,
            title: 'Fordítás – magyarról angolra',
            task: `Fordítsd le angolra az alábbi szöveget:

„Egy friss felmérés szerint a magyar fiatalok több mint fele el tudná képzelni, hogy néhány évig külföldön dolgozzon. A legtöbben a jobb fizetést és a nyelvtanulás lehetőségét említették okként, de sokakat a szakmai tapasztalatszerzés is vonz. Ugyanakkor a megkérdezettek kétharmada azt mondta, hogy hosszú távon Magyarországon szeretne élni, a család és a barátok közelében. A szakértők szerint a munkáltatóknak érdemes lenne rugalmasabb munkafeltételekkel és szakmai fejlődési lehetőségekkel itthon tartaniuk a tehetséges fiatalokat.”`,
        },
        {
            id: 'l1', skill: 'listening', kind: 'gap', minutes: 15,
            title: 'Hallás – jegyzet kiegészítése',
            instructions: 'Egy egyetemi tájékoztatót hallasz. Egészítsd ki a jegyzetet egy-két szóval vagy számmal.',
            script: [
                ['Speaker', 'Welcome to the information session on our international exchange programme. This year we can offer places at twenty-four partner universities in fifteen countries.'],
                ['Speaker', 'To be eligible, you must have completed at least two semesters and have an average grade of four or above. You will also need a language certificate at B2 level or higher.'],
                ['Speaker', 'The application deadline is the fifteenth of March. Applications must be submitted online, together with a motivation letter of no more than one page.'],
                ['Speaker', 'Successful applicants will receive a monthly grant, the amount of which depends on the cost of living in the host country. Interviews will be held in the first week of April.'],
            ],
            items: [
                { q: 'Number of partner universities: ___', a: ['twenty-four', 'twenty four', '24'] },
                { q: 'Minimum completed semesters: ___', a: ['two', '2'] },
                { q: 'Required language level: ___ or higher', a: ['b2'] },
                { q: 'Deadline: 15th of ___', a: ['march'] },
                { q: 'Motivation letter: maximum one ___', a: ['page'] },
                { q: 'The grant depends on the cost of ___ in the host country.', a: ['living'] },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 45, min: 200, max: 250,
            title: 'Írás – hivatalos levél',
            task: 'You attended a professional training course that was very different from its description (the trainer was replaced, half of the topics were missing, and the materials were outdated). Write a formal letter to the training company. Describe the discrepancies, explain the consequences for you and your employer, and state clearly what remedy you expect.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Beszéd – szóbeli gyakorlás',
            prompts: [
                'How has your attitude to work or study changed over the years?',
                'Should governments be allowed to tax unhealthy food? Argue your position.',
                'Your team has missed an important deadline. Explain to your manager what happened and how you will prevent it in future.',
                'Compare the advantages of living abroad with those of staying in your home country.',
            ],
        },
    ],
},
// ======================================================================
{
    id: 'x-cae-c1', exam: 'Cambridge', level: 'C1', minutes: 200,
    title: 'Cambridge C1 Advanced próbavizsga',
    intro: 'A Use of English négy feladattípusa, egy olvasás, egy hallás, esszé és szóbeli gyakorlás, C1 szinten.',
    parts: [
        {
            id: 'u1', skill: 'use', kind: 'choice', minutes: 12,
            title: 'Use of English 1 – feleletválasztós szövegkiegészítés',
            instructions: 'Válaszd ki a mondatba illő szót (A–D).',
            items: [
                { q: 'The new policy has ___ a great deal of criticism from teachers.', o: ['drawn', 'pulled', 'taken', 'brought'], a: 0 },
                { q: 'She was ___ aware of the risks involved.', o: ['wholly', 'fully', 'utterly', 'entirely'], a: 1 },
                { q: 'The negotiations came to a ___ when neither side would compromise.', o: ['standstill', 'standpoint', 'standby', 'stand-off'], a: 0 },
                { q: 'His argument does not ___ up to close examination.', o: ['hold', 'stand', 'keep', 'bear'], a: 1 },
                { q: 'The company is on the ___ of bankruptcy.', o: ['edge', 'verge', 'border', 'rim'], a: 1 },
                { q: 'I have no ___ of resigning, whatever happens.', o: ['purpose', 'aim', 'intention', 'plan'], a: 2 },
                { q: 'The film failed to ___ up to expectations.', o: ['live', 'come', 'catch', 'make'], a: 0 },
                { q: 'He was ___ with a difficult decision.', o: ['confronted', 'opposed', 'challenged', 'encountered'], a: 0 },
            ],
        },
        {
            id: 'u2', skill: 'use', kind: 'gap', minutes: 12,
            title: 'Use of English 2 – nyitott szövegkiegészítés',
            instructions: 'Írj EGY szót minden hiányba.',
            items: [
                { q: '___ as it may seem, the plan actually worked.', a: ['strange', 'odd', 'surprising', 'unlikely', 'incredible'] },
                { q: 'On no ___ should you open this door.', a: ['account'] },
                { q: 'He talks as ___ he knew everything.', a: ['if', 'though'] },
                { q: 'The house is in need ___ urgent repair.', a: ['of'] },
                { q: 'There is no point ___ arguing about it now.', a: ['in'] },
                { q: '___ you need any help, just call me.', a: ['should'] },
                { q: 'She would rather you ___ not tell anyone.', a: ['did'] },
                { q: 'The results were far ___ impressive than we had hoped.', a: ['less', 'more'] },
            ],
        },
        {
            id: 'u3', skill: 'use', kind: 'gap', minutes: 12,
            title: 'Use of English 3 – szóképzés',
            instructions: 'A zárójelben lévő szóból képezd a mondatba illő alakot.',
            items: [
                { q: 'The museum\'s collection is of enormous historical ___. (SIGNIFY)', a: ['significance'] },
                { q: 'Her explanation was clear and ___. (CONVINCE)', a: ['convincing'] },
                { q: 'The proposal was approved ___ – not a single member voted against it. (UNANIMOUS)', a: ['unanimously'] },
                { q: 'There has been widespread ___ with the government. (SATISFY)', a: ['dissatisfaction'] },
                { q: 'The ___ of the two companies was announced today. (MERGE)', a: ['merger'] },
                { q: 'His comments were completely ___ to the discussion. (RELEVANT)', a: ['irrelevant'] },
                { q: 'The town is famous for its ___ hospitality. (LEGEND)', a: ['legendary'] },
                { q: 'We were impressed by the ___ of her research. (THOROUGH)', a: ['thoroughness'] },
            ],
        },
        {
            id: 'u4', skill: 'use', kind: 'gap', minutes: 15,
            title: 'Use of English 4 – átalakítás kulcsszóval',
            instructions: 'Fejezd be a második mondatot úgy, hogy ugyanazt jelentse. Használd a NAGYBETŰS szót, ne változtasd meg, és 3–6 szót írj.',
            items: [
                { q: 'I didn\'t realise how difficult the job was until I started it. (ONLY)\n___ how difficult the job was.', a: ['only when i started it did i realise', 'only after i started it did i realise', 'only when i had started it did i realise'] },
                { q: 'It\'s possible that the meeting will be cancelled. (CHANCE)\nThere ___ the meeting will be cancelled.', a: ['is a chance that', 'is a chance'] },
                { q: 'People believe that the painting was stolen last year. (BELIEVED)\nThe painting ___ stolen last year.', a: ['is believed to have been'] },
                { q: 'She didn\'t mind at all that she had to wait. (OBJECTION)\nShe had ___ to wait.', a: ['no objection to having', 'no objection at all to having'] },
                { q: 'He regrets not taking the job in London. (WISHES)\nHe ___ the job in London.', a: ['wishes he had taken', "wishes he'd taken"] },
                { q: 'They postponed the match because of the storm. (PUT)\nThe match ___ because of the storm.', a: ['was put off'] },
            ],
        },
        {
            id: 'r1', skill: 'reading', kind: 'choice', minutes: 20,
            title: 'Reading – feleletválasztós szövegértés',
            instructions: 'Olvasd el a szöveget, és válaszd ki a helyes választ.',
            text: `In praise of boredom

There was a time when boredom was an unavoidable part of life. Waiting for a train, sitting in a doctor's waiting room or lying awake on a rainy Sunday morning, people had little choice but to let their minds wander. Today, that emptiness is filled almost instantly by the device in our pocket, and boredom has become something to be eliminated at all costs.

Psychologists are increasingly suggesting that this may be a mistake. In one widely cited experiment, participants who first completed a deliberately tedious task – copying numbers from a telephone directory – subsequently produced more original ideas in a creativity test than those who had gone straight to the test. The researchers concluded that boredom pushes the mind to seek stimulation internally, a process that can lead to unexpected connections.

This is not to romanticise tedium. Chronic boredom, particularly among teenagers, has been associated with risk-taking and poor mental health. The distinction, it seems, lies between boredom that is a temporary pause and boredom that reflects a lack of meaning or purpose in one's life.

Perhaps the most useful lesson is a modest one: that not every quiet moment needs to be filled. Allowing children – and ourselves – a little unstructured time may be one of the simplest ways to encourage the kind of thinking that no app can provide.`,
            items: [
                { q: 'According to the first paragraph, what has changed?', o: ['People now have more free time.', 'Empty moments are now quickly filled by technology.', 'Trains and waiting rooms are less common.', 'People are bored more often.'], a: 1 },
                { q: 'What did the experiment suggest?', o: ['Boring tasks reduce creativity.', 'A dull task beforehand can increase originality.', 'Telephone directories are useful for creativity tests.', 'Creativity cannot be measured.'], a: 1 },
                { q: 'Why does the writer mention teenagers?', o: ['To show that boredom is always harmful.', 'To point out that some forms of boredom are problematic.', 'To argue that teenagers use phones too much.', 'To criticise schools.'], a: 1 },
                { q: 'What is the writer\'s main conclusion?', o: ['Boredom should be avoided entirely.', 'Apps can teach creative thinking.', 'Some unstructured time can be valuable.', 'Children need more organised activities.'], a: 2 },
            ],
        },
        {
            id: 'l1', skill: 'listening', kind: 'choice', minutes: 15,
            title: 'Listening – rövid részletek',
            instructions: 'Hallgasd meg a részleteket, és válaszd ki a helyes választ.',
            script: [
                ['Woman', 'Extract one. I was sceptical when the company introduced flexible hours. I assumed people would take advantage of it. But, if anything, my team is more committed than ever. I suppose being trusted makes you want to deserve that trust.'],
                ['Man', 'Extract two. The novel has been praised for its style, and I can see why – some of the sentences are beautiful. But I finished it feeling oddly empty. The characters never really came alive for me; it was like admiring a house in which nobody lives.'],
                ['Woman', 'Extract three. Moving back to my home town after fifteen years abroad was harder than leaving in the first place. Everyone expected me to be the same person, and I had changed in ways I could not easily explain.'],
            ],
            items: [
                { q: '1. How does the woman now feel about flexible hours?', o: ['She still doubts they work.', 'She thinks they have increased commitment.', 'She believes staff abuse them.'], a: 1 },
                { q: '2. What is the man\'s main criticism of the novel?', o: ['The style is poor.', 'The characters lack depth.', 'It is too long.'], a: 1 },
                { q: '3. What made returning home difficult?', o: ['She could not find a job.', 'People did not recognise how she had changed.', 'The town had changed completely.'], a: 1 },
            ],
        },
        {
            id: 'w1', skill: 'writing', kind: 'text', minutes: 45, min: 220, max: 260,
            title: 'Writing – esszé',
            task: 'Your class has attended a panel discussion on how governments can encourage healthier lifestyles. You made the notes below. Write an essay discussing TWO of the methods, explaining which is more effective and giving reasons. Methods: taxing unhealthy food; public information campaigns; investing in sports facilities.',
        },
        {
            id: 's1', skill: 'speaking', kind: 'speak', minutes: 15,
            title: 'Speaking – szóbeli gyakorlás',
            prompts: [
                'What do you find most rewarding about the work or studies you do?',
                'Imagine two photos: one of a busy open-plan office, one of a person working alone in a cafe. Compare them and say which environment encourages better work.',
                'Some people say that success is mainly a matter of luck. How far do you agree?',
                'Should museums return objects that were taken from other countries in the past?',
            ],
        },
    ],
},
];
