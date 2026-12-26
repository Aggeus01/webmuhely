// Milyen gyakoriak a kifejezesek: negy csoport, azon belul is a leggyakoribb van elol. Kisbetuvel, zaro irasjel nelkul.
// Alapja: elofordulasok szama 222 millio szonyi hetkoznapi angol szovegben (internetes kerdes-valaszok es velemenyek).
// Hatarok egymillio szora: 20 felett nagyon gyakori, 2 felett gyakori, 0,2 felett ritkabb. Ahol a szamlalas felrevisz
// (elo beszed, brit szavak, szo szerint is hasznalt alakok), ott kezzel igazitott. Uj kifejezest a megfelelo helyre kell beirni.
const RAW = {
    1: `
actually | look for | kind of | at least | look at | you know | used to | go on | make sure | find out | of course | check out |
go back | feel like | look like | instead of | i mean | come back | come out | anyway | think about | get in | end up | pay for |
go out | go for | deal with | come from | put on | get out | pick up | for example | come in | go with | come up | go through |
get back | all the time | in fact | figure out | make up | work on | get into | interested in | set up | i'm not sure | work out |
good for | in love | get on | ask for | for free | take care of | take out | no longer | listen to | so far | show up | get rid of
| come on | full of | talk about | give up | agree with | not really | hang out | at the same time | why not | look up |
by the way | the thing is | wake up | for sure | move on | at the end of | wait for | take care | believe in | go up | grow up |
go down | care about | in general | for a while | have no idea | take off | at first | get up | i agree | worry about | turn out |
on my own | similar to | have fun | turn on | sit down | get over | in advance | take over | break up | get married | to be honest
| you're welcome | never mind | what's up | what do you mean | that makes sense | sounds good | or something | best friend |
take away | turn off | on the other hand | get off | good at | back up | come up with | it depends | search for | turn into |
in case | get better | in the end | stick to | go away | run out | make sense | right away | take on | keep up | tired of |
no problem | keep on | on the phone | put up | do nothing | ready for | take up | bring up | in time | aware of | try out |
come over | fall in love | stand for | point out | make out | stand up | big deal | do well | move in | get away | bring back |
look into | take back | take place | break down | responsible for | hard time | look forward to | different from | go wrong |
look good | hear from | go home | check in | clean up | by far | have trouble | get to know
`,
    2: `
feel better | make money | go ahead | lose weight | call in | pay attention | bring in | take advantage of | fill out | come home
| shut down | have time | move out | get through | go over | on time | fast food | run out of | afraid of | slow down | go for it
| get home | get together | call back | come across | look around | worried about | cheers | turn around | cut off | bring out |
on the way | put down | take a look | go off | not necessarily | put out | pay off | rely on | give out | depend on |
at the moment | write down | fill up | give in | spend time | capable of | how come | get worse | next door | hold on | run into |
not at all | if possible | fall out | fill in | feel free | get ready | come off | call on | in charge | proud of | carry out |
in person | in public | stand out | hang up | do without | keep going | fall asleep | for sale | plug in | complain about |
throw away | give away | i'm afraid | leave out | get away with | hold up | look out | get started | in trouble | get a job |
turn down | i can't wait | that being said | throw up | drop off | in a row | give it a try | once in a while | let down |
make fun of | dream of | spend on | make up for | what do you do | hand in | try on | get used to | go well | from time to time |
carry on | let in | come first | go to bed | do your best | addicted to | watch out | warm up | common sense | pick out |
good for you | have a good time | leave behind | all of a sudden | make a difference | married to | pass out | run away | get by |
take your time | allergic to | dress up | come down to | fall for | fall apart | put up with | more or less | in common |
belong to | big fan | cut out | smell of | come along | get tired | do business | well done | now and then | get stuck | blow up |
give back | run down | mix up | spend money | speed up | look over | make a mistake | take down | hard work | high quality |
turn up | i was wondering if | break in | come to mind | bring down | on average | keep up with | feel guilty | have a baby |
sell out | get hurt | go crazy | count on | live up to | go to sleep | break out | run through | say hello | as soon as possible |
lie down | put off | last minute | log in | make an appointment | on fire | suffer from | in charge of | get lost | no wonder |
main reason | get a chance | hold back | look through | concentrate on | pros and cons | laugh at | break into | keep to |
excited about | feel sorry for | let out | join in | pass away | tell the truth | show off | save money | bad at | calm down |
in a hurry | make friends | get bored | as far as i know | say sorry | consist of | keep track of | use up | do the trick |
sort out | bless you | come true | have a look | turn over | turn back | on sale | split up | give off | ask a question |
go without | late for | pay back | break off | have dinner | get in touch | run over | keep out | on purpose | up to date |
change your mind | if i were you | waste time | make a decision | give birth | fall down | hang on a second | you're joking |
i can't stand it | i'm really looking forward to it | how's it going | what have you been up to | keep your fingers crossed |
give someone a hand | make progress | do homework | do someone a favour | take a photo | take a seat | take an exam | catch a cold
| heavy traffic | go for a walk | have an impact | take in | take to | go by | call for | tidy up | wash up | eat out | look after
| step by step | have a feeling | take a break | stay up | take into account | crazy about | set out | get angry | take a shower |
say thank you | famous for | insist on | rule out | surprised at | sorry about | go online | kick off | sold out | go bad |
break someone's heart | take a chance | feel sick | arrive at | say goodbye | would you mind | what a relief | waste money |
under pressure | tell the time | tell a story | tell a lie | tell a joke | take turns | take medicine | take a risk | take a nap |
take a message | take a deep breath | take a day off | take a bus | strong coffee | special offer | something like that |
solve a problem | small talk | shout at | set the table | set the alarm | save time | rush hour | run out of time | run late |
remind of | quick question | put on weight | public transport | pay in cash | pay by card | on holiday | on foot | not bad, thanks
| my pleasure | miss the bus | miss a chance | make the bed | make dinner | make coffee | make an impression | make an excuse |
make an exception | make a suggestion | make a reservation | make a promise | make a plan | make a phone call | make a noise |
make a mess | make a joke | lose touch | look tired | long weekend | lend to | keep someone waiting | keep quiet | keep fit |
keep calm | keep a promise | keen on | just a moment | it's not worth it | i'll get back to you | i suppose so |
i really appreciate it | i didn't catch that | i can't believe it | have breakfast | have an argument | have a shower |
have a rest | have a lot in common | have a headache | have a chat | good mood | go swimming | go on holiday | go on a trip |
go on a diet | go for a run | go for a drink | go abroad | give your opinion | give an example | give advice | give a lift |
give a hug | give a hand | give a call | get well soon | get the joke | get the bill | get some sleep | get some rest |
get on well | get on my nerves | get into trouble | get hungry | get divorced | fully booked | feel at home | does that make sense
| do the laundry | do the housework | do the dishes | do the cooking | do the cleaning | do sport | do exercise |
could you say that again | catch a bus | by heart | break the rules | borrow from | bad mood | bad habit | ask a favour |
jealous of | have a bad day | sum up | keep off | on the whole | settle down | take something seriously | set aside | go shopping
| get along with | bad luck | tell the difference | speak up | by accident | don't worry about it | cut up | by hand |
catch up with | thank goodness | do research | face to face | on a diet | set off | put through | cut down on | hold your breath |
make up your mind | put away | at last | take responsibility | take after | highly recommended | by chance | free time |
bring about | do up | have a party | on behalf of | close friend | have lunch | lay off | make an effort | in danger |
i had no idea | on the house | hold out | you shouldn't have | break the law | get on with | wear off | sooner or later |
keep an eye on | cheer up | disappointed with | on business | take part in | leave a message | in a nutshell | bored with |
lose your job | get down to | a rule of thumb | ask for help | take action | fed up with | have a drink | drop by | switch on |
pay the bill | have a cold | get wet | make a list | bear in mind | get across | hold hands | come to an end | look down on |
hurry up | angry with | by mistake | let me see | take it easy | fall over | take notes | have a dream | get the message |
get nervous | ups and downs | could be better | answer the phone | it's up to you | hang in there | look up to | on duty |
lose interest | out of work | succeed in | get dressed | take a walk | out of the blue
`,
    3: `
up in the air | make things worse | catch someone's eye | put aside | make a living | out of date | come in handy | run after |
lucky you | get on someone's nerves | sick and tired | help yourself | out of order | fall through | make room | give it a go |
run a business | in the red | the best of both worlds | take apart | switch off | do your hair | give someone a hard time |
bring along | what a shame | opt out | drag on | turn red | make a choice | no kidding | in the same boat | think over |
come to think of it | green light | tell off | trial and error | keep an open mind | have doubts | make a deal | go missing |
i'd rather not | day by day | put pressure on | have a point | blind date | second-hand | keep warm | these things happen |
take lessons | keep busy | hard worker | catch fire | on strike | do damage | lose hope | give an answer | keep in touch |
to be on the same page | for what it's worth | jump at | a piece of cake | fair enough | look back on | get the hang of |
get out of hand | in hot water | fall behind | call off | shrug off | come down with | tell me about it | fingers crossed |
bits and pieces | have a go | break the ice | show around | wind down | read out | make ends meet | same here | go the extra mile
| the last straw | keep away from | i'm just looking | brush up on | turn a blind eye | the icing on the cake | a dime a dozen |
make a complaint | by and large | once in a blue moon | food for thought | have second thoughts | hit the road | out of breath |
add insult to injury | hit the nail on the head | call it a day | put your foot down | red tape | peace and quiet | put forward |
easier said than done | pay a visit | don't mention it | it's on me | i beg your pardon | let's agree to disagree |
how shall i put it | as i was saying | i'm fed up with it | i'm worried sick | i feel a bit down | i'm dying to see it |
i feel like crying | it made my day | i'd better be going | say hello to ... for me | long time no see | it's been ages |
i've got your back | take something with a pinch of salt | it's not my cup of tea | learn by heart | catch someone red-handed |
pay a compliment | break a promise | meet a deadline | draw a conclusion | do the shopping | make for | a far cry from |
beat around the bush | come round | throw a party | keep someone company | see off | it drives me crazy | that reminds me |
a guinea pig | keep your word | practice makes perfect | let it out | an early bird | lose your temper | cut corners |
get something off your chest | iron out | make a wish | make a fuss | let me get this straight | a dark horse |
read between the lines | the black sheep | get the ball rolling | the tip of the iceberg | small world | poor you |
i couldn't care less | miss the boat | zip up | i couldn't agree more | throw in the towel | give permission | over the moon |
break the news | keep a secret | actions speak louder than words | that's not the point | what's the word | lose your way |
cost an arm and a leg | pay through the nose | jump on the bandwagon | fall ill | a blessing in disguise | gloss over |
a couch potato | set an example | wide awake | see eye to eye | a night owl | what a coincidence | look ahead | heavy rain |
do harm | feel blue | under the weather | take sides | you've got a point there | well-paid | that's the spirit | strong accent |
sorry to interrupt, but | set a goal | save energy | miss a deadline | low battery | lose track of time | lose patience |
keep the change | keep a diary | i won't keep you | i owe you one | i didn't see that coming | high season | heavy sleeper |
give a warning | give a discount | get a move on | fast asleep | do the maths | do the ironing | do overtime | do a course |
break a record | break a habit | time flies | a pain in the neck | pull someone's leg | look on the bright side |
have a sweet tooth | a hot potato | in a pickle | come as a surprise | have your hands full | don't judge a book by its cover |
apologise for | do badly | a grey area | heavy smoker | burst into tears | half-baked | safe and sound | keep your chin up |
not lift a finger | call an ambulance | light sleeper | kill two birds with one stone | break a leg | before i forget |
back to square one | where was i | mull over | spill the beans | a white lie | better late than never | give a presentation |
i'm not in the mood
`,
    4: `
butter someone up | a needle in a haystack | the lion's share | head over heels in love | when pigs fly | get round to |
have a word with | reach an agreement | the best thing since sliced bread | go bananas | take offence | on cloud nine |
a golden opportunity | look round | the ball is in your court | strike a balance | keep a low profile | sit on the fence |
green with envy | play it by ear | on the tip of my tongue | bark up the wrong tree | i'm all ears | hit the books |
let the cat out of the bag | the apple of my eye | see red | get cold feet | a wild goose chase | smell a rat | eat like a horse |
a penny for your thoughts | have a big mouth | born with a silver spoon | let sleeping dogs lie | cool as a cucumber |
steal someone's thunder | have butterflies in your stomach | by the skin of your teeth | in the doghouse | eat like a bird |
hold your horses | crocodile tears | like a fish out of water | bring home the bacon | it's raining cats and dogs |
straight from the horse's mouth | a cat nap | the early bird catches the worm | a drop in the ocean | the elephant in the room |
every cloud has a silver lining | the writing is on the wall | put your foot in it | take a rain check | leave no stone unturned |
be all thumbs | sell like hot cakes | have bigger fish to fry | like a bull in a china shop | burn the midnight oil |
bite off more than you can chew | a little bird told me | as busy as a bee | as stubborn as a mule | it never rains but it pours |
a storm in a teacup
`,
};

export const FREQ_NAMES = { 1: 'Nagyon gyakori', 2: 'Gyakori', 3: 'Ritkább', 4: 'Ritka' };
const MAP = new Map();
for (const b of [1, 2, 3, 4]) for (const k of RAW[b].split('|')) MAP.set(k.replace(/\s+/g, ' ').trim(), { freq: b, rank: MAP.size });
export const freqOf = (key) => MAP.get(key) || { freq: 4, rank: MAP.size };
