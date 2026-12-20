// Vizsgagyakorlo: vizsgahosszu olvasasok (R), vegyes kerdesekkel (feleletvalasztos + igaz/hamis/nincs benne).
import { R } from './build.js';

const LC = 'LanguageCert', ECL = 'ECL', OR = 'Origó', BME = 'BME', CA = 'Cambridge';
const TF = ['True', 'False', 'Not given'];
const T = 0, F = 1, NG = 2;

export const PRACTICE_READING = [
// ------------------------------------------------------------------ A1
R('A1', LC, 'Welcome to Green Street Sports Centre', `GREEN STREET SPORTS CENTRE

Welcome! We are open every day from 7 a.m. to 10 p.m. On Sundays we close at 6 p.m.

Swimming pool
The pool is 25 metres long. There are swimming lessons for children on Monday and Wednesday at 4 p.m. Adults can swim at any time. Please wear a swimming cap.

Gym
Our gym has got new machines. A trainer is there every evening from 6 to 9. You must be 16 or older to use the gym.

Café
Our café sells sandwiches, salads, fruit juice and coffee. It is open from 9 a.m. to 8 p.m.

Prices
One visit: £5. One month: £35. Students pay £25 a month.

Please bring a towel and a lock for your locker. You can buy a lock at reception for £2.`,
    [['When does the centre close on Sundays?', ['6 p.m.', '10 p.m.', '8 p.m.'], 0],
     ['When are the children\'s swimming lessons?', ['Every day', 'Monday and Wednesday', 'At the weekend'], 1],
     ['Who can use the gym?', ['Everybody', 'People who are 16 or older', 'Only students'], 1],
     ['How much does a student pay for one month?', ['£5', '£25', '£35'], 1],
     ['What can you buy at reception?', ['A towel', 'A swimming cap', 'A lock'], 2],
     ['The café is open in the evening until 10 p.m.', TF, F],
     ['There is a trainer in the gym in the morning.', TF, NG]]),
R('A1', CA, 'Jamie\'s new school', `Hi Grandma,

How are you? I'm fine. I started at my new school last week. It's very big – there are 900 students! My class has got 24 students. My teacher is called Mr Price. He's tall and funny and he's got a black beard.

School starts at half past eight and finishes at three o'clock. My favourite subject is science, because we do experiments. I don't like maths very much, but it's OK.

At lunch I eat in the canteen. The food is good, but the pizza on Friday is the best. I've got a new friend. His name is Omar. He sits next to me and he likes football too. We play every day after lunch.

On Saturday Mum and I are coming to your house. Can you make your apple cake, please?

Love,
Jamie`,
    [['How many students are in Jamie\'s class?', ['24', '900', '30'], 0],
     ['What does Mr Price look like?', ['Short with blond hair', 'Tall with a black beard', 'Old with glasses'], 1],
     ['Why does Jamie like science?', ['The teacher is funny.', 'They do experiments.', 'It is easy.'], 1],
     ['What is the best food at school?', ['The pasta on Monday', 'The pizza on Friday', 'The soup'], 1],
     ['What do Jamie and Omar do after lunch?', ['Read books', 'Play football', 'Do homework'], 1],
     ['Jamie is visiting his grandmother on Sunday.', TF, F],
     ['Omar is in Jamie\'s class.', TF, T],
     ['Jamie\'s grandmother lives in another country.', TF, NG]]),
R('A1', LC, 'Lost and found', `LOST! Small black cat. Her name is Luna. She has got green eyes and a white nose. She is two years old and very friendly. She has got a red collar. We lost her on Tuesday near Hill Park. Please call Sara on 07700 900 123.

FOUND! A blue bike near the library on Market Street. It is a child's bike with a bell. Call the library on 01632 960 441 and say what colour the bell is.

FOR SALE! Two tickets for the Sunday concert at the Town Hall. 7 p.m. £10 each. I can't go because I'm working. Email Ben: ben.music@mail.com`,
    [['What colour are Luna\'s eyes?', ['Black', 'White', 'Green'], 2],
     ['Where did they lose Luna?', ['Near the library', 'Near Hill Park', 'At the Town Hall'], 1],
     ['Where is the bike now?', ['At the library', 'In Hill Park', 'At Ben\'s house'], 0],
     ['Why must you say the colour of the bell?', ['To show that the bike is yours', 'Because it is a rule', 'To buy the bike'], 0],
     ['How much are the two tickets together?', ['£7', '£10', '£20'], 2],
     ['Ben can\'t go to the concert because he is ill.', TF, F],
     ['Luna has got a red collar.', TF, T]]),
// ------------------------------------------------------------------ A2
R('A2', ECL, 'The town that turned off its lights', `Every year in September, the small town of Hollin in the north of England does something unusual: for one night, it turns off all its lights. There are no street lights, no shop signs and no lights in people's windows. The event is called "Dark Sky Night", and it started eight years ago.

The idea came from a retired science teacher, Margaret Hall. "When I was a child, I could see thousands of stars from my garden," she says. "Today most children have never seen the Milky Way. I wanted to give them that experience."

At first, some people in the town were worried. They thought it was dangerous to walk in the dark, and shop owners did not want to turn off their signs. But the council agreed to try it for one year. Volunteers with small red torches helped people to walk safely, and the police were there too.

The first Dark Sky Night was a big success. About 300 people came to the park on the hill to look at the sky. Margaret and her old students brought telescopes. People saw planets, shooting stars and the Milky Way. Many of them had never seen it before.

Now the event is famous. Last year more than 2,000 visitors came from other towns, and the local hotels and restaurants were full. There is music in the afternoon, and children can make their own simple telescopes in a workshop.

Some scientists say the event is important for nature too. Light at night is a problem for birds, insects and bats. "Even one dark night is a small help," says Margaret. "But it also makes people think. Maybe we don't need so many lights all year."`,
    [['Who started Dark Sky Night?', ['The town council', 'A retired teacher', 'A group of scientists'], 1],
     ['Why did she start it?', ['To save electricity', 'So that children could see the stars', 'To bring tourists to the town'], 1],
     ['What were some people worried about at first?', ['Safety in the dark', 'The cost', 'The noise'], 0],
     ['How did volunteers help?', ['They sold telescopes.', 'They helped people walk safely.', 'They closed the shops.'], 1],
     ['What happens in the afternoon?', ['A football match', 'Music and a workshop for children', 'A talk about birds'], 1],
     ['The first Dark Sky Night was eight years ago.', TF, T],
     ['The event is bad for local hotels.', TF, F],
     ['Margaret thinks one dark night will solve the problem for animals.', TF, F],
     ['The police were paid extra money for the night.', TF, NG]]),
R('A2', CA, 'My job: dog walker', `Five years ago, Kasia Nowak worked in a bank in the centre of Manchester. Today she spends six hours a day outside, in all kinds of weather, with up to eight dogs. "My friends think I'm crazy," she laughs. "But I've never been happier."

Kasia started walking dogs as a hobby. Her neighbour was in hospital for a month, and Kasia offered to take care of his dog, Bruno. Other neighbours saw her in the park and asked her to walk their dogs too. Soon she had more dogs than free time. "One day I sat at my desk at the bank and thought: why am I here? I wanted to be in the park."

She left her job and started her own business. It wasn't easy at first. She had to buy a van, get insurance and learn about dog first aid. In the first year she earned much less money than at the bank. "I ate a lot of pasta," she says.

Now she has more than forty regular customers and a waiting list. She picks the dogs up from their homes in the morning and takes them to a big park outside the city. She always walks small dogs and big dogs separately, because big dogs can sometimes play too roughly.

What is the hardest part of the job? "Winter," Kasia says immediately. "When it's raining and dark at four o'clock, and you have eight wet dogs in your van – that isn't fun." And the best part? "Every single dog is happy to see me. No customer at the bank was ever that happy to see me!"`,
    [['What was Kasia\'s job five years ago?', ['She worked in a bank.', 'She was a nurse.', 'She worked in a park.'], 0],
     ['How did she start walking dogs?', ['She saw an advert.', 'She helped a neighbour who was in hospital.', 'Her family had a dog.'], 1],
     ['What does "I ate a lot of pasta" tell us?', ['She loves Italian food.', 'She didn\'t have much money.', 'She had no time to cook.'], 1],
     ['Why does she walk small and big dogs separately?', ['Big dogs can play too roughly.', 'Small dogs are faster.', 'Customers ask her to.'], 0],
     ['What is the most difficult part of her job?', ['Finding customers', 'Driving in the city', 'Winter weather'], 2],
     ['Kasia has more customers than she can take.', TF, T],
     ['She takes the dogs to a park in the city centre.', TF, F],
     ['Kasia has a dog of her own.', TF, NG]]),
// ------------------------------------------------------------------ B1
R('B1', ECL, 'Why we should all learn to be bored', `When was the last time you were truly bored? Not waiting impatiently for a bus while scrolling through your phone, but sitting with nothing to do, nothing to look at and nothing to listen to? For many people, especially young people, the honest answer is: they can't remember.

Psychologists are beginning to think this may be a problem. In one well-known experiment, researchers asked people to sit alone in an empty room for fifteen minutes. The only thing in the room was a button that gave a small but unpleasant electric shock. Surprisingly, a large number of participants – two thirds of the men and a quarter of the women – chose to give themselves a shock rather than simply sit and think.

Why are we so uncomfortable with boredom? Partly, experts say, because we have lost practice. Smartphones mean that we never have to experience even a minute without entertainment. Every gap in the day – queuing in a shop, waiting for a friend, travelling to work – is now filled with messages, videos and news.

But boredom, it seems, has an important purpose. When the mind has nothing to focus on, it begins to wander. It makes unexpected connections, remembers forgotten ideas and imagines new possibilities. In another study, people who had first done a very boring task – copying numbers from a telephone directory – later came up with more creative ideas than people who had not.

Teachers have noticed the effect too. Some primary schools in Britain have introduced "quiet time", when children sit without books, screens or toys for ten minutes. At first many of them found it very difficult. After a few weeks, however, teachers reported that the children were calmer and their stories were more imaginative.

None of this means that we should throw away our phones. But it might be worth leaving them in a pocket next time we are waiting for a bus. Boredom, it turns out, is not wasted time. It may be where some of our best ideas come from.`,
    [['What does the writer suggest about scrolling through your phone?', ['It is a real form of boredom.', 'It is not the same as being truly bored.', 'It is the best way to relax.'], 1],
     ['What did the electric shock experiment show?', ['Most people enjoy sitting alone.', 'Many people preferred a shock to thinking alone.', 'Women were more bored than men.'], 1],
     ['According to experts, why do we find boredom difficult?', ['We are more stressed than in the past.', 'We are out of practice because of smartphones.', 'Our work is more boring.'], 1],
     ['What happens when the mind wanders?', ['It becomes tired.', 'It forgets things.', 'It makes new connections.'], 2],
     ['In the second study, the people who did the boring task first…', ['had more creative ideas.', 'wanted to stop the experiment.', 'remembered more numbers.'], 0],
     ['What did teachers notice after a few weeks of "quiet time"?', ['Children read more books.', 'Children were calmer and more imaginative.', 'Children asked for longer breaks.'], 1],
     ['The writer thinks we should stop using smartphones.', TF, F],
     ['All the children enjoyed quiet time from the first day.', TF, F],
     ['The quiet time project will be introduced in secondary schools next year.', TF, NG]]),
R('B1', OR, 'A café where nobody pays for the coffee', `On a busy street in the centre of Lyon there is a small café that looks completely ordinary: wooden tables, a blackboard menu, the smell of fresh bread. But there is one important difference. Nothing on the menu has a price.

The café, called Le Partage ("sharing"), works on a "pay what you can" system. Customers eat and drink, and when they leave, they put whatever they think is fair into a box by the door – or nothing at all. Some leave twenty euros for a coffee; others leave a few coins, or offer an hour of their time washing dishes instead.

The idea came from Claire Moreau, a former social worker. "I met so many people who were lonely, not just poor," she explains. "Older people living alone, students far from home, people who had lost their jobs. They didn't only need a cheap meal. They needed somewhere to sit with other people without feeling ashamed."

When she opened the café three years ago, many people told her it would fail within months. Surely, they said, everyone would simply eat for free. In fact, the opposite happened. On average, customers pay slightly more than they would in a normal café. "When you trust people, most of them want to show that your trust was right," says Claire.

That does not mean the café is easy to run. Claire depends on about thirty volunteers, and a local bakery gives her its unsold bread every evening. In winter, when more people come in to stay warm, money is sometimes short. Last January she had to ask regular customers for extra help, and within a week they had raised enough to pay the heating bills.

For many of the customers, the café has become a second home. Robert, a retired train driver, comes every morning. "I used to talk to nobody all day," he says. "Now I know half the street. And I've learned to make a very good cappuccino."`,
    [['What makes the café unusual?', ['It only serves bread.', 'There are no prices on the menu.', 'It is only open in winter.'], 1],
     ['Apart from money, how can customers pay?', ['By bringing food', 'By working, for example washing dishes', 'By writing a review'], 1],
     ['Why did Claire open the café?', ['She wanted to become rich.', 'She saw that many people were lonely.', 'She lost her job.'], 1],
     ['What did people predict when the café opened?', ['It would become famous.', 'Customers would not pay and it would fail.', 'It would be too expensive.'], 1],
     ['How much do customers pay on average?', ['Nothing', 'Much less than in a normal café', 'A little more than in a normal café'], 2],
     ['What happened last January?', ['The café closed for a week.', 'Regular customers helped to pay the heating bills.', 'The bakery stopped giving bread.'], 1],
     ['Claire used to work as a social worker.', TF, T],
     ['Robert works at the café as a paid employee.', TF, F],
     ['Claire is planning to open a second café in Paris.', TF, NG]]),
// ------------------------------------------------------------------ B2
R('B2', CA, 'The hidden cost of free returns', `For many online shoppers, free returns have become an expectation rather than a perk. Order three sizes of the same jacket, keep the one that fits and send the rest back – it costs nothing and takes a few minutes. Retailers have encouraged the habit, knowing that customers who can return items easily are more likely to buy in the first place. But behind the convenience lies a problem that the industry has been reluctant to talk about.

In some categories, particularly fashion, as many as 40 per cent of items bought online are returned. Each of those parcels has to be collected, transported, inspected, cleaned and repackaged before it can be sold again – if it can be sold again at all. According to logistics experts, processing a return often costs a retailer more than the profit it made on the original sale. Items that are slightly damaged, out of season or simply too expensive to handle are frequently sold in bulk to discount companies, shipped abroad or, in the worst cases, sent to landfill.

The environmental impact is considerable. Returned goods may travel thousands of kilometres more than items that are kept, and much of that transport happens by road. One recent estimate suggested that returns in the United States alone generate as much carbon dioxide each year as several million cars.

Retailers are now beginning to change course. A number of large fashion brands have introduced small charges for returns sent by post, while keeping returns to physical shops free. Others are investing in technology designed to reduce the need for returns in the first place: detailed size guides, virtual fitting rooms and customer reviews that report whether an item runs large or small.

Not everyone is convinced that charging customers is the answer. Consumer groups argue that it penalises people who live far from shops, and that it is retailers' inaccurate sizing, not customers' behaviour, that is mainly to blame. Some analysts also warn that companies which drop free returns risk losing customers to competitors who keep them.

What seems clear is that the era of completely consequence-free shopping is coming to an end. As one industry consultant put it, "Free returns were never really free. Somebody was always paying – and increasingly, it's the planet."`,
    [['According to the first paragraph, why do retailers offer free returns?', ['They are required to by law.', 'It makes customers more willing to buy.', 'Returned items are easy to resell.'], 1],
     ['What does the writer say about the cost of processing returns?', ['It is usually covered by delivery charges.', 'It can be higher than the profit from the sale.', 'It has fallen thanks to technology.'], 1],
     ['What happens to some returned items, according to paragraph 2?', ['They are always resold at full price.', 'They are given to charity.', 'They may end up in landfill.'], 2],
     ['Which new approach do some fashion brands use?', ['Charging for postal returns but not for returns to shops', 'Banning returns completely', 'Offering discounts to customers who never return items'], 0],
     ['What do consumer groups argue?', ['Retailers\' poor sizing is the main cause of returns.', 'Customers should pay more.', 'Virtual fitting rooms are too expensive.'], 0],
     ['What is the consultant\'s main point in the last paragraph?', ['Online shopping will soon disappear.', 'The real cost of free returns has always been paid by someone.', 'Customers should shop only in physical stores.'], 1],
     ['Fashion has a higher return rate than some other categories.', TF, T],
     ['Most returned goods in the US are transported by plane.', TF, NG],
     ['All analysts agree that charging for returns will increase profits.', TF, F]]),
R('B2', ECL, 'Should we let rivers run wild?', `For most of the twentieth century, engineers treated rivers as problems to be solved. Meandering channels were straightened to drain farmland, banks were lined with concrete to prevent erosion, and thousands of small dams were built to control floods and power mills. The result was a landscape that was tidy, predictable and, as ecologists now recognise, deeply impoverished.

Across Europe, attitudes are shifting. Under a growing movement known as "rewilding", conservation groups and some governments are removing barriers, reconnecting rivers with their floodplains and allowing water to find its own course. Since 2020, more than four thousand dams and weirs have been dismantled across the continent, the majority of them small structures that no longer served any purpose.

The ecological benefits can be dramatic. When a weir is removed, fish such as salmon and eels are able to migrate upstream for the first time in decades. Gravel and sediment that had been trapped behind the barrier begin to move again, creating spawning grounds and new habitats. Within a few years, birds, insects and plants return in numbers that surprise even the scientists monitoring them.

Perhaps more unexpectedly, wilder rivers may also protect people. A straight, fast-flowing channel carries floodwater quickly downstream, where it can overwhelm towns. A winding river with access to wetlands and meadows, by contrast, slows the water down and stores it temporarily, reducing the peak of a flood. Several towns in Germany and the Netherlands now deliberately allow certain fields to flood in order to keep water away from homes.

Rewilding is not without its critics, however. Farmers sometimes lose productive land when rivers are allowed to spread, and compensation schemes are often slow and complicated. Owners of historic mills argue that dams are part of the cultural heritage of the countryside. Others point out that rivers cannot simply be returned to a "natural" state, since the landscape around them has changed so profoundly that nobody is quite sure what natural would mean.

Supporters accept that compromises are necessary. "We're not trying to turn the clock back to some imaginary wilderness," says one Dutch hydrologist. "We're trying to give rivers enough space to do what rivers do. In the long run, that's cheaper and safer than fighting them."`,
    [['How did 20th-century engineers view rivers?', ['As sources of beauty', 'As problems to be controlled', 'As protected areas'], 1],
     ['Most of the dams removed in Europe since 2020 were…', ['large hydroelectric dams.', 'small and no longer useful.', 'built in the last ten years.'], 1],
     ['What happens to gravel and sediment after a weir is removed?', ['It is taken away by trucks.', 'It starts to move and creates new habitats.', 'It blocks the river.'], 1],
     ['How can a winding river reduce flooding?', ['By carrying water away faster', 'By slowing water down and storing it', 'By making the river deeper'], 1],
     ['Why do some mill owners oppose rewilding?', ['They see dams as part of cultural heritage.', 'They need the electricity.', 'They want compensation for fish.'], 0],
     ['What is the hydrologist\'s view?', ['Rivers should be returned to a completely wild state.', 'Giving rivers space is safer and cheaper in the long run.', 'Rewilding is too expensive.'], 1],
     ['Fish returned to some rivers within a few years.', TF, T],
     ['Compensation for farmers is usually quick and simple.', TF, F],
     ['Rewilding projects are funded mainly by the European Union.', TF, NG]]),
// ------------------------------------------------------------------ C1
R('C1', CA, 'The tyranny of the to-do list', `There is a peculiar satisfaction in crossing an item off a list. Psychologists have a name for the tension we feel about unfinished tasks – the Zeigarnik effect, after the Soviet researcher who observed that waiters remembered unpaid orders far better than settled ones – and the small surge of relief that accompanies completion is, for many of us, one of the more reliable pleasures of an otherwise unremarkable working day. It is little wonder, then, that the productivity industry has built an empire on lists: apps, planners, methods and gurus, each promising that with the right system, everything can eventually be done.

The trouble, as a growing number of writers on work and time have pointed out, is that everything cannot be done. The average knowledge worker's list of obligations is not a finite set of tasks awaiting completion but a perpetually replenishing stream. Every email answered generates further emails; every efficiency gained is promptly absorbed by new demands. Those who become more productive tend not to work less but to be given more work, a phenomenon economists might recognise as a cousin of the Jevons paradox, in which improvements in efficiency increase rather than reduce overall consumption.

Seen in this light, the to-do list becomes less a tool of liberation than an instrument of quiet torment. It presents the illusion of a future in which all obligations have been met and one is finally free to attend to what matters – a future that, by definition, never arrives. Meanwhile, the tasks most likely to be postponed are precisely those that are important but not urgent: the difficult conversation, the ambitious project, the long-neglected friendship. These rarely make it onto a list, and when they do, they tend to sit there accusingly for months.

The alternative proposed by critics is not to abandon planning but to change its premise. Rather than asking how to get everything done, one might ask which few things are worth doing at all, and accept – with something closer to relief than despair – that most of the rest will remain undone. Some recommend keeping a deliberately short list of no more than three or four active priorities, adding a new item only when an existing one is finished or consciously abandoned. Others suggest a "done list", recording at the end of each day what was actually accomplished, as a corrective to the perpetual sense of falling behind.

None of these techniques will eliminate the anxiety of having more to do than time allows; that, the critics concede, is simply a condition of finite lives in an infinite world. But they may help shift attention from the impossible goal of completion to the more modest and more meaningful question of what to do with the limited time one actually has.`,
    [['Why does the writer mention the Zeigarnik effect?', ['To explain why unfinished tasks create tension', 'To criticise Soviet research methods', 'To show that waiters have good memories'], 0],
     ['According to paragraph 2, what happens when people become more productive?', ['They are able to work fewer hours.', 'They tend to receive more work.', 'Their lists eventually become empty.'], 1],
     ['The reference to the Jevons paradox is used to suggest that…', ['efficiency can lead to greater overall demand.', 'economists have solved the problem of overwork.', 'technology always reduces consumption.'], 0],
     ['Which tasks does the writer say are most likely to be postponed?', ['Urgent but unimportant ones', 'Important but non-urgent ones', 'Tasks assigned by managers'], 1],
     ['What is the purpose of a "done list"?', ['To plan tomorrow\'s tasks', 'To counter the feeling of always falling behind', 'To report progress to colleagues'], 1],
     ['What is the overall attitude of the critics described in the text?', ['Planning should be abandoned entirely.', 'Accepting that not everything can be done can be liberating.', 'Better apps will eventually solve the problem.'], 1],
     ['The writer believes that the anxiety of having too much to do can be completely eliminated.', TF, F],
     ['Some critics recommend limiting active priorities to a small number.', TF, T],
     ['The productivity industry earns more from apps than from books.', TF, NG]]),
R('C1', OR, 'Museums and the question of return', `For much of the past two centuries, the great museums of Europe presented themselves as universal institutions: repositories of human achievement in which objects from every continent could be studied side by side, preserved from neglect and made accessible to all. The British Museum's founding principle, that its collections belonged to "the world", was for a long time accepted with little question. That consensus has now fractured, perhaps irreparably.

The catalyst has been a sustained campaign by governments, scholars and communities in Africa, Asia, Oceania and the Americas for the return of objects removed during the colonial era. Some were purchased, at least nominally; others were taken as spoils of war, extracted under unequal treaties or acquired through intermediaries whose methods would not withstand scrutiny today. The Benin Bronzes, looted by a British punitive expedition in 1897 and dispersed across collections worldwide, have become the most prominent symbol of the debate.

The arguments for retention, once advanced with confidence, now sound increasingly defensive. Museums have long contended that their legal ownership is secure, that objects are better conserved in well-funded institutions, and that their presence in major cities allows millions of people to encounter cultures they might otherwise never see. Critics counter that the first point merely restates the law that permitted the original removal; that the second is patronising, given the existence of capable museums in the countries of origin; and that the third ignores the people for whom these objects are not curiosities but sacred or ancestral possessions.

In recent years, the tide has begun to turn in practice as well as in rhetoric. Germany has transferred ownership of hundreds of Benin Bronzes to Nigeria; France has returned treasures to Benin and Senegal; and a number of universities and smaller museums in Britain and the United States have quietly repatriated human remains and religious objects. Larger national institutions, constrained in some cases by legislation that forbids them from disposing of their collections, have tended to propose long-term loans instead – an offer that many claimant communities regard as an insult, since it presupposes the borrower's continued ownership.

What is at stake, ultimately, is not only the location of particular objects but the question of who has the authority to tell their story. A bronze head displayed in a glass case in London speaks of conquest and collection, whatever the label beside it says. The same head returned to the palace for which it was made may speak of continuity, loss and survival. Neither narrative is neutral, and museums that once believed they could stand outside history are discovering that they are, inescapably, part of it.`,
    [['What does the writer mean by saying the consensus has "fractured"?', ['Museums have lost much of their funding.', 'The idea of the universal museum is no longer widely accepted.', 'Museums have stopped collecting objects.'], 1],
     ['Why are the Benin Bronzes mentioned?', ['As an example of objects bought fairly', 'As the most prominent symbol of the debate', 'As objects already returned by Britain'], 1],
     ['How do critics respond to the argument about better conservation?', ['They consider it patronising.', 'They agree with it.', 'They say conservation is unimportant.'], 0],
     ['Why do some large institutions offer loans rather than returns?', ['Loans are more profitable.', 'Laws may prevent them from giving away collections.', 'Claimant communities prefer loans.'], 1],
     ['Why do many communities see long-term loans as insulting?', ['The loans are too short.', 'They assume the museum still owns the objects.', 'They require payment.'], 1],
     ['What is the main point of the final paragraph?', ['Objects tell the same story wherever they are displayed.', 'Museums are part of history, not neutral observers.', 'Labels can solve the problem of interpretation.'], 1],
     ['France has returned objects to Benin and Senegal.', TF, T],
     ['All the objects in European museums were taken by force.', TF, F],
     ['The British Museum plans to change its founding principle next year.', TF, NG]]),
];
