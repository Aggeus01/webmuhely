// Vizsgagyakorlo: levelek es cikkek 10 hiannyal (a/b/c), magyar magyarazattal. B2–C1. Sajat szovegek.
import { U } from './build.js';

const LC = 'LanguageCert', ECL = 'ECL', OR = 'Origó', BME = 'BME', CA = 'Cambridge';
const Lt = (level, exam, title, text, gaps) => U(level, exam, title, text, gaps.map(([o, why]) => [o, 0, why]));

export const LETTERS_CLOZE_2 = [
// ------------------------------------------------------------------ B2
Lt('B2', LC, 'Formal email: a delayed refund', `Dear Customer Services,

I am writing (1) ___ regard to order number 48213, which I returned to you on 2nd March. (2) ___ your returns policy, refunds should be processed within fourteen days of receiving the goods. However, more than five weeks have now passed, and I have still not received my money.

I have contacted your helpline on three separate occasions. Each time I was assured that the matter would be dealt (3) ___ "as a priority", but nothing has happened. On the last occasion I was kept (4) ___ hold for over forty minutes before the call was disconnected.

I have attached proof of postage, which clearly shows that the parcel was (5) ___ by your warehouse on 4th March. I would therefore be grateful if you could (6) ___ the full refund of £129.99 within the next seven days.

Should I not receive a satisfactory response by then, I will have no (7) ___ but to take the matter further, (8) ___ by contacting my bank or a consumer protection organisation.

I trust that this will not be necessary and look forward to (9) ___ this matter resolved promptly.

Yours (10) ___,
Gábor Fekete`, [
    ['with|in|for', 'with regard to = valamivel kapcsolatban.'],
    ['According to|Due to|Regarding to', 'According to = valami szerint.'],
    ['with|about|by', 'deal with = elintéz, foglalkozik valamivel.'],
    ['on|in|at', 'be kept on hold = tartásban várakoztatnak.'],
    ['received|receiving|receipt', 'Szenvedő szerkezet: was received.'],
    ['issue|give out|hand', 'issue a refund = visszatérítést kiad (hivatalos).'],
    ['choice|option to|way', 'have no choice but to = nincs más választásom, mint.'],
    ['possibly|perhaps of|maybe by', 'possibly by = esetleg azzal, hogy…'],
    ['seeing|see|be seen', 'look forward to + -ing: seeing.'],
    ['faithfully|sincerely|truly', 'Dear Customer Services (név nélkül) → Yours faithfully.'],
]),
Lt('B2', ECL, 'Informal email: news from abroad', `Hi Réka,

It's been ages since I last wrote – sorry! Life in Copenhagen has been so busy that I've hardly had a moment to (1) ___ my breath.

The job is going really well. I was nervous at first because everyone seemed so experienced, but my team have been incredibly supportive. My manager has even (2) ___ me in charge of a small project, which is a bit scary but exciting.

The biggest challenge has been the weather. You (3) ___ believe how dark it gets in winter – the sun sets at about half past three! The Danes deal with it by lighting candles everywhere and making their homes really cosy. They have a word for it, "hygge", (4) ___ is impossible to translate.

I've also started learning Danish. It's much harder than I expected, mainly because the pronunciation is so different (5) ___ the spelling. Most people here speak perfect English, so it's tempting to give (6) ___, but I'm determined to keep going.

(7) ___ about you? Are you still thinking of changing jobs? Last time we spoke you sounded (8) ___ fed up.

By the way, I've got a spare room now, so if you ever fancy a trip to Scandinavia, you'd be more (9) ___ welcome. Spring is lovely here, apparently!

Write soon and tell me (10) ___!
Anna`, [
    ['catch|take|get', 'catch one\'s breath = kifújja magát.'],
    ['put|made|given', 'put someone in charge of = megbíz valamivel.'],
    ['wouldn\'t|won\'t|didn\'t', 'You wouldn\'t believe = el sem hinnéd.'],
    ['which|that|what', 'Vessző után csak "which" lehet.'],
    ['from|to|than', 'different from = különbözik valamitől.'],
    ['up|in|out', 'give up = feladja.'],
    ['What|How|And', 'What about you? = És veled mi van?'],
    ['really|very much|so much', 'Melléknév előtt: really fed up.'],
    ['than|then|as', 'more than welcome = nagyon szívesen látunk.'],
    ['everything|all|anything', 'tell me everything = mesélj el mindent.'],
]),
Lt('B2', OR, 'Article: The comeback of board games', `Just a few years ago, many people predicted that board games would soon (1) ___ out completely, replaced by video games and smartphone apps. (2) ___, the opposite has happened. Sales of board games have risen steadily for over a decade, and board game cafés have opened in cities all over the world.

So what lies (3) ___ this surprising revival? According to experts, one reason is that people are spending so much time in front of screens that they are actively (4) ___ for activities that bring them together face to face. "There's something about sitting round a table with friends that a video call simply can't (5) ___," says game designer Laura Weiss.

Another factor is the enormous variety of games now available. Modern board games go far (6) ___ the classic family games many of us grew up with. There are cooperative games, in (7) ___ players work together against the game itself, as well as complex strategy games that can take several hours to complete.

The internet has also played a part. Online reviews and video tutorials have made it much easier for newcomers to discover games that (8) ___ their tastes.

(9) ___ the growing popularity, some critics warn that the hobby is becoming expensive, with some games costing well over a hundred euros. Nevertheless, for many fans, the experience is worth every cent. As one café owner put it, "People don't come here for the games. They come (10) ___ each other."`, [
    ['die|dead|death', 'die out = kihal, eltűnik.'],
    ['Instead|Despite|Although', 'Instead = ehelyett.'],
    ['behind|after|beyond', 'What lies behind…? = mi áll a háttérben?'],
    ['looking|searching|finding', 'look for = keres.'],
    ['replace|change|exchange', 'replace = pótol, helyettesít.'],
    ['beyond|over|across', 'go far beyond = messze túlmegy rajta.'],
    ['which|that|what', 'Elöljárószó után: in which.'],
    ['suit|fit|match with', 'suit one\'s tastes = megfelel az ízlésének.'],
    ['Despite|Although|However', 'Despite + főnév: Despite the popularity.'],
    ['for|to|by', 'come for each other = egymás miatt jönnek.'],
]),
Lt('B2', CA, 'Email: applying for a volunteer role', `Dear Ms Clarke,

I am writing to apply for the position of volunteer guide at the Riverside Nature Reserve, (1) ___ advertised on your website.

I am a 21-year-old biology student at the University of Debrecen, and I have a particular interest (2) ___ wetland ecosystems. Last summer I spent two months working on a bird (3) ___ project in the Hortobágy National Park, where I was responsible for recording species and leading small groups of visitors.

I believe I would be well (4) ___ to the role for several reasons. Firstly, I enjoy explaining scientific ideas to people of all ages, and I have been (5) ___ that I am a patient and enthusiastic communicator. Secondly, my English is at an advanced level, (6) ___ I also speak some German.

I am available from 1st July (7) ___ the end of September and would be happy to work weekends if necessary. I would, however, be grateful for some information about accommodation, as I would need to find somewhere to stay (8) ___ the reserve.

I have attached my CV and a reference from my supervisor in Hortobágy. I would welcome the opportunity to discuss my application further and can be (9) ___ at any time by email.

Thank you for (10) ___ my application.

Yours sincerely,
Eszter Nagy`, [
    ['as|like|which', 'as advertised = ahogy meghirdették.'],
    ['in|for|on', 'interest in = érdeklődés valami iránt.'],
    ['monitoring|watching|looking', 'monitoring project = megfigyelő program.'],
    ['suited|fitted|matched', 'well suited to = alkalmas valamire.'],
    ['told|said|spoken', 'I have been told = azt mondták rólam.'],
    ['and|but|so', 'Hozzáadás: and I also speak…'],
    ['until|by|since', 'from … until … = -tól -ig.'],
    ['near|next|nearby to', 'near the reserve = a rezervátum közelében.'],
    ['contacted|connected|reached to', 'can be contacted = elérhető vagyok.'],
    ['considering|consider|consideration', 'Thank you for + -ing.'],
]),
Lt('B2', BME, 'Letter: complaint to a language school', `Dear Director,

I am writing to express my (1) ___ with the intensive English course I attended at your school in August.

Your brochure stated that classes would have (2) ___ maximum of eight students. In reality, there were fourteen people in my group, which meant that we had very (3) ___ opportunity to speak. Moreover, the course was described as being suitable for B2 learners, but at least half of the students were clearly at a much lower level. (4) ___ a result, the teacher spent most of the time revising basic grammar.

I also have concerns (5) ___ the materials. We were promised a course book and online practice, but the book did not arrive until the second week, and the online platform never worked properly.

I raised these issues with the course coordinator (6) ___ the first week, but she simply told me that "every group is different". I found this response (7) ___ unhelpful.

Given that I paid over 600 euros for the course, I feel I am (8) ___ to at least a partial refund. I would appreciate it if you could look into this matter and let me know what steps you intend to take.

I look forward to hearing from you at your (9) ___ convenience.

Yours (10) ___,
Dávid Horváth`, [
    ['dissatisfaction|unsatisfied|disappointing', 'express dissatisfaction = elégedetlenségét fejezi ki (főnév kell).'],
    ['a|the|an', 'a maximum of = legfeljebb.'],
    ['little|few|less', 'Megszámlálhatatlan (opportunity itt elvont): very little.'],
    ['As|So|For', 'As a result = ennek eredményeként.'],
    ['about|on|for', 'concerns about = aggályok valamivel kapcsolatban.'],
    ['during|while|meanwhile', 'during + főnév: during the first week.'],
    ['extremely|extreme|extremity', 'Határozószó a melléknév előtt: extremely unhelpful.'],
    ['entitled|allowed|deserved', 'be entitled to = jogosult valamire.'],
    ['earliest|first|soonest', 'at your earliest convenience = mielőbb.'],
    ['faithfully|sincerely|truly', 'Dear Director (név nélkül) → Yours faithfully.'],
]),
Lt('B2', LC, 'Article: Learning to say no', `For many people, the word "no" is one of the hardest to say. We agree to extra work, social events and favours we don't really have time for, and then (1) ___ up feeling exhausted and resentful.

Psychologists say this habit often (2) ___ from a desire to be liked. Saying "yes" can feel like a way of avoiding conflict, especially for people who worry about letting (3) ___ down. In the short term, it may make life easier. In the long term, however, it can lead to stress, burnout and even damaged relationships.

The good news is that saying no is a skill that can be learned. Experts suggest starting small, (4) ___ example by turning down a minor request from a friend. It also helps to give yourself time to think. Instead of answering immediately, you can say, "Let me check my diary and get back (5) ___ you."

When you do refuse, it is important to be clear but polite. There is no need to give a long explanation; in fact, too many excuses can make you sound (6) ___ convincing. A simple "I'm sorry, but I can't take that (7) ___ at the moment" is usually enough.

Many people find that, (8) ___ their fears, others respect them more when they set clear boundaries. As one therapist puts it, "Every time you say no to something that doesn't matter, you are saying yes to something that (9) ___."

So next time you feel the word "yes" rising automatically, take a breath. You may find that "no" is (10) ___ easier than you think.`, [
    ['end|finish|stop', 'end up + -ing/melléknév = végül valahogy alakul.'],
    ['stems|comes out|grows', 'stem from = ered valamiből.'],
    ['others|the other|another', 'let others down = cserbenhagy másokat.'],
    ['for|as|by', 'for example = például.'],
    ['to|at|for', 'get back to someone = visszajelez valakinek.'],
    ['less|fewer|lower', 'less convincing = kevésbé meggyőző.'],
    ['on|in|over', 'take something on = elvállal valamit.'],
    ['contrary to|despite of|opposite', 'contrary to = ellentétben valamivel.'],
    ['does|is|do', 'Visszautal az igére (something that matters) → does.'],
    ['much|very|more', 'Középfok erősítése: much easier.'],
]),
// ------------------------------------------------------------------ C1
Lt('C1', CA, 'Article: The quiet revolution in libraries', `Not long ago, it was widely assumed that public libraries had had their day. With almost unlimited information available online, who would (1) ___ to borrow a book? Yet libraries have not only survived; in many places they are thriving, (2) ___ in a form their founders would barely recognise.

The modern library is (3) ___ a warehouse for books than a community hub. Alongside traditional collections, visitors can now find coding clubs, language exchanges, job-seeking workshops and even tool-lending schemes. In some cities, libraries have become the (4) ___ free indoor public space where people can spend time without being expected to buy something.

This transformation has not been without (5) ___. Some long-standing users complain that libraries have become noisy and that reading has been pushed to the margins. Librarians, for their part, argue that they are simply responding to the needs of the communities they serve, many of (6) ___ lack reliable internet access at home.

Funding remains a (7) ___ issue. Budget cuts over the past decade have forced many branches to reduce their opening hours or close altogether, and volunteers are increasingly (8) ___ upon to fill the gaps.

Nevertheless, the libraries that have embraced change offer a (9) ___ example of how public institutions can adapt without abandoning their core purpose. As one librarian observed, "We were never really about books. We were about access – and that has never been more important (10) ___ it is now."`, [
    ['bother|mind|care', 'bother to do = veszi a fáradságot.'],
    ['albeit|although|despite', 'albeit = bár (rövidített mondatrész előtt).'],
    ['less|more|rather', 'less a … than a … = kevésbé …, mint inkább…'],
    ['last|latest|final', 'the last free space = az utolsó, ami még ingyenes.'],
    ['controversy|controversial|contrary', 'without controversy = vita nélkül (főnév).'],
    ['whom|which|who', 'Személyekre elöljárószó után: many of whom.'],
    ['contentious|contented|contending', 'contentious issue = vitatott kérdés.'],
    ['called|relied|depended', 'be called upon to = felkérik, hogy…'],
    ['compelling|compulsory|competing', 'compelling example = meggyőző példa.'],
    ['than|then|as', 'never been more important than = soha nem volt fontosabb, mint.'],
]),
Lt('C1', ECL, 'Formal letter: proposal to a city council', `Dear Councillors,

I am writing on (1) ___ of the Eastside Residents' Association to propose a scheme that we believe would (2) ___ improve the quality of life in our district.

As you will be aware, the former tram depot on Kossuth Street has stood (3) ___ for almost a decade. In its current state, it is not only an eyesore but also a magnet for vandalism. We propose that the site be (4) ___ into a community garden and outdoor learning centre.

The benefits of such a project would be considerable. Local schools, (5) ___ of which have no green space of their own, could use the garden for science and environmental lessons. Older residents, many of whom live alone, would have a place to meet and (6) ___ a sense of purpose. Furthermore, studies consistently show that urban green spaces reduce both air temperature and stress levels.

We are (7) ___ that funding is limited. For this reason, we have already secured pledges of support from two local businesses and a national environmental charity, which together would cover (8) ___ to sixty per cent of the estimated costs. Members of our association have also volunteered to maintain the garden.

We would welcome the opportunity to present our proposal in more detail at the next council meeting. (9) ___ you require any further information in the meantime, please do not hesitate to contact me.

Yours faithfully,
Judit Varga
Chair, Eastside Residents' Association
(10) ___: Project outline and letters of support`, [
    ['behalf|part|name', 'on behalf of = valakinek a nevében.'],
    ['significantly|significant|signify', 'Ige módosítása határozószóval: significantly improve.'],
    ['empty|emptily|emptiness', 'stand empty = üresen áll (melléknév).'],
    ['converted|changed|transformed to', 'be converted into = átalakítják valamivé.'],
    ['several|much|plenty', 'several of which = melyek közül több.'],
    ['regain|return|recover back', 'regain a sense of purpose = újra értelmet talál.'],
    ['aware|conscious of|knowing', 'We are aware that = tisztában vagyunk vele, hogy.'],
    ['up|over|close', 'up to = akár, legfeljebb.'],
    ['Should|Would|Could', 'Fordított feltételes: Should you require = ha szüksége lenne…'],
    ['Enclosures|Inclusions|Attachings', 'Enclosures = mellékletek (hivatalos levél végén).'],
]),
Lt('C1', OR, 'Essay extract: Does social media harm democracy?', `It has become something of a commonplace to blame social media for the (1) ___ state of public debate. Platforms designed to maximise engagement, critics argue, reward outrage over nuance and (2) ___ users in "echo chambers" where they encounter only views that confirm their own.

There is undoubtedly some truth in this. Algorithms do tend to (3) ___ content that provokes strong emotional reactions, and false stories have been shown to spread faster than accurate ones. (4) ___, the picture is more complicated than the headlines suggest.

For one thing, research on echo chambers has produced (5) ___ results. Several large studies have found that most social media users are in fact exposed to a wider range of political opinions than people who rely solely on traditional media. The problem may be not that we never encounter opposing views, but that we encounter them in their most (6) ___ and least persuasive forms.

Moreover, it would be naive to imagine that public discourse was a model of calm rationality before the internet. Partisan newspapers, demagogic politicians and conspiracy theories all (7) ___ social media by centuries.

None of this is to (8) ___ the real risks that digital platforms pose. Rather, it suggests that the solution lies not in nostalgia for an imaginary golden age, but in practical measures: greater transparency about how algorithms work, stronger media literacy education, and regulation that holds platforms (9) ___ for the content they promote.

Social media did not create the divisions in our societies. But it may well be (10) ___ them – and that alone is reason enough to act.`, [
    ['deteriorating|deteriorated|deterioration', 'Folyamatban lévő romlás melléknévként: deteriorating state.'],
    ['trap|hold|catch', 'trap users in = bezárja a felhasználókat.'],
    ['amplify|enlarge|increase', 'amplify content = felerősít, szélesebb körben terjeszt.'],
    ['Nevertheless|Despite|Although', 'Nevertheless = mindazonáltal (mondat elején).'],
    ['mixed|mixing|mix', 'mixed results = vegyes eredmények.'],
    ['extreme|extremely|extremist', 'Melléknév a most után: most extreme.'],
    ['predate|precede to|anticipate', 'predate = korábbi valaminél.'],
    ['deny|refuse|reject to', 'None of this is to deny = ezzel nem tagadjuk…'],
    ['accountable|responsible to|liable on', 'hold someone accountable = felelősségre von.'],
    ['deepening|deepen|deepened', 'may be + -ing (folyamat): may be deepening them.'],
]),
Lt('C1', BME, 'Informal letter: congratulations and advice', `Dear Tamás,

I was absolutely (1) ___ to hear that you've been offered a place on the medical programme in Edinburgh. Congratulations! After all the hard work you've put in, nobody (2) ___ it more than you.

Since you asked for my advice about living abroad, here are a few thoughts – take them (3) ___ a pinch of salt, as everyone's experience is different.

First, don't be surprised if the first few months are tougher than you expect. Even if your English is excellent, it can be exhausting to function in a second language all day. I remember (4) ___ completely drained after lectures in my first term. It does get easier, I promise.

Second, make an effort to mix with local students rather than sticking (5) ___ to other Hungarians. It's tempting, especially when you're homesick, but you'll get far more (6) ___ of the experience if you step outside your comfort zone. Joining a club or society is the (7) ___ way to do this.

Third – and I can't stress this enough – keep an eye on your budget. Edinburgh is a lovely city, but it isn't cheap, and it's all too easy to (8) ___ through your money in the first few weeks.

Finally, (9) ___ in touch with home, but not too much. Daily video calls with your parents might feel comforting, but they can also make it harder to settle in.

I'm so proud of you. Let me know when you're (10) ___, and I'll come and visit!

Lots of love,
Kati`, [
    ['delighted|delightful|delight', 'Érzés: delighted = nagyon örülök.'],
    ['deserves|deserved|is deserving', 'Jelen idő, általános érvény: nobody deserves it more.'],
    ['with|by|in', 'take with a pinch of salt = fenntartással kezel.'],
    ['feeling|to feel|feel', 'remember + -ing = emlékszik arra, hogy (múltbeli élmény).'],
    ['exclusively|exclusive|excluding', 'Határozószó: sticking exclusively to.'],
    ['out|from|off', 'get more out of = többet kihoz valamiből.'],
    ['ideal|idealist|ideally', 'the ideal way = az ideális mód (melléknév).'],
    ['run|go|spend', 'run through money = gyorsan elkölti a pénzt.'],
    ['keep|hold|stay with', 'keep in touch = tartja a kapcsolatot.'],
    ['settled|settling|settle', 'when you\'re settled = ha már berendezkedtél.'],
]),
Lt('C1', LC, 'Report extract: staff wellbeing survey', `Introduction
The (1) ___ of this report is to summarise the findings of the staff wellbeing survey carried out in March and to make recommendations for improvement.

Response rate
A total of 214 employees took part, representing 68% of the workforce. This is a significant increase (2) ___ last year's figure of 45%, which suggests that staff are increasingly willing to share their views.

Main findings
(3) ___ most employees reported being generally satisfied with their work, a number of concerns were raised. The most frequently (4) ___ issue was workload: almost half of respondents stated that they regularly worked beyond their contracted hours. Many attributed this (5) ___ staff shortages in key departments.

A second area of concern was communication. Several respondents felt that decisions were made without (6) ___ consultation and that they learned about important changes "at the last minute".

On a more positive note, the flexible working policy introduced last year was widely praised, (7) ___ 82% of respondents rating it as "good" or "excellent".

Recommendations
In the (8) ___ of these findings, it is recommended that the company:
- conducts a review of staffing levels in the departments most (9) ___;
- introduces regular team briefings to keep staff informed of upcoming changes;
- continues to support flexible working arrangements.

If these measures are implemented, it is likely that both wellbeing and productivity will improve (10) ___ the coming year.`, [
    ['aim|goal to|target', 'The aim of this report = a jelentés célja.'],
    ['on|from|to', 'an increase on = növekedés valamihez képest.'],
    ['Although|However|Despite', 'Although + teljes mondat = bár.'],
    ['mentioned|mentioning|mention', 'Szenvedő melléknévi igenév: the most frequently mentioned.'],
    ['to|for|on', 'attribute something to = valaminek tulajdonít.'],
    ['adequate|adequately|adequacy', 'Melléknév a főnév előtt: adequate consultation.'],
    ['with|by|for', 'with 82% rating = úgy, hogy 82% értékelte…'],
    ['light|view|sight', 'in the light of = valami fényében.'],
    ['affected|effected|affecting', 'most affected = leginkább érintett.'],
    ['over|during the|along', 'over the coming year = a következő év során.'],
]),
];
