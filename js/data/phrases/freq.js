// Milyen gyakoriak a kifejezesek: negy csoport, azon belul is a leggyakoribb van elol. Kisbetuvel, zaro irasjel nelkul.
// Alapja: elofordulasok szama 222 millio szonyi hetkoznapi angol szovegben (internetes kerdes-valaszok es velemenyek).
// Hatarok egymillio szora: 20 felett nagyon gyakori, 2 felett gyakori, 0,2 felett ritkabb. Ahol a szamlalas felrevisz
// (elo beszed, brit szavak, szo szerint is hasznalt alakok), ott kezzel igazitott. Uj kifejezest a megfelelo helyre kell beirni.
const RAW = {
    1: `
actually | look for | kind of | look at | you know | go on | make sure | find out | check out | go back | i mean | come back |
come out | anyway | get in | end up | go out | go for | deal with | come from | put on | get out | pick up | come in | go with |
come up | go through | get back | figure out | make up | work on | get into | set up | work out | get on | take care of | take out
| show up | get rid of | come on | give up | hang out | look up | by the way | wake up | move on | take care | go up | grow up |
go down | have no idea | take off | get up | turn out | turn on | sit down | get over | in advance | take over | break up |
get married | to be honest | you're welcome | never mind | what's up | what do you mean | that makes sense | sounds good |
or something | take away | turn off | on the other hand | get off | back up | come up with | it depends | turn into | in the end |
stick to | go away | run out | take on | keep up | keep on | put up | take up | bring up | try out | come over | fall in love |
stand for | point out | make out | stand up | move in | get away | bring back | look into | take back | take place | break down |
look forward to | hear from | check in | clean up
`,
    2: `
make money | go ahead | call in | pay attention | bring in | take advantage of | fill out | shut down | move out | get through |
go over | on time | run out of | slow down | get together | call back | come across | look around | cheers | turn around | cut off
| bring out | put down | go off | put out | pay off | rely on | give out | write down | fill up | give in | hold on | run into |
fall out | fill in | come off | call on | carry out | stand out | hang up | do without | fall asleep | for sale | plug in |
throw away | give away | i'm afraid | leave out | get away with | hold up | look out | turn down | that being said | throw up |
drop off | let down | make up for | what do you do | hand in | try on | carry on | let in | do your best | watch out | warm up |
pick out | good for you | have a good time | leave behind | make a difference | pass out | run away | get by | take your time |
dress up | come down to | fall for | fall apart | put up with | more or less | cut out | come along | well done | now and then |
blow up | give back | run down | mix up | speed up | look over | make a mistake | take down | turn up | break in | bring down |
keep up with | sell out | count on | live up to | break out | run through | lie down | put off | log in | make an appointment |
in charge of | get lost | hold back | look through | pros and cons | break into | keep to | let out | join in | pass away |
tell the truth | show off | calm down | make friends | as far as i know | use up | sort out | bless you | have a look | turn over
| turn back | split up | give off | go without | pay back | break off | run over | keep out | on purpose | if i were you |
waste time | make a decision | fall down | hang on a second | you're joking | i can't stand it | i'm really looking forward to it
| how's it going | what have you been up to | keep your fingers crossed | give someone a hand | make progress | do homework |
do someone a favour | take a photo | take a seat | take an exam | catch a cold | heavy traffic | go for a walk | have an impact |
take in | take to | go by | call for | tidy up | wash up | eat out | look after | take a break | stay up | take into account |
set out | rule out | kick off | break someone's heart | sum up | keep off | on the whole | settle down | set aside |
get along with | speak up | by accident | cut up | catch up with | thank goodness | do research | set off | put through |
cut down on | make up your mind | put away | take after | highly recommended | bring about | do up | on behalf of | lay off |
make an effort | on the house | hold out | get on with | wear off | sooner or later | cheer up | take part in | in a nutshell |
get down to | a rule of thumb | drop by | switch on | bear in mind | get across | look down on | hurry up | by mistake |
let me see | take it easy | fall over | take notes | ups and downs | it's up to you | hang in there | look up to | out of the blue
`,
    3: `
up in the air | catch someone's eye | put aside | make a living | out of date | run after | lucky you | get on someone's nerves |
sick and tired | help yourself | out of order | fall through | in the red | the best of both worlds | take apart | switch off |
bring along | what a shame | opt out | drag on | no kidding | in the same boat | think over | come to think of it | green light |
tell off | trial and error | keep in touch | to be on the same page | for what it's worth | jump at | a piece of cake |
fair enough | look back on | get the hang of | get out of hand | in hot water | fall behind | call off | shrug off |
come down with | tell me about it | fingers crossed | bits and pieces | have a go | break the ice | show around | wind down |
read out | make ends meet | same here | go the extra mile | the last straw | keep away from | i'm just looking | brush up on |
turn a blind eye | the icing on the cake | a dime a dozen | make a complaint | by and large | once in a blue moon |
food for thought | have second thoughts | hit the road | out of breath | add insult to injury | hit the nail on the head |
call it a day | put your foot down | red tape | peace and quiet | put forward | easier said than done | pay a visit |
don't mention it | it's on me | i beg your pardon | let's agree to disagree | how shall i put it | as i was saying |
i'm fed up with it | i'm worried sick | i feel a bit down | i'm dying to see it | i feel like crying | it made my day |
i'd better be going | say hello to ... for me | long time no see | it's been ages | i've got your back |
take something with a pinch of salt | it's not my cup of tea | learn by heart | catch someone red-handed | pay a compliment |
break a promise | meet a deadline | draw a conclusion | do the shopping | make for | a far cry from | beat around the bush |
come round | throw a party | see off | it drives me crazy | a guinea pig | practice makes perfect | let it out | an early bird |
lose your temper | cut corners | get something off your chest | iron out | make a fuss | a dark horse | read between the lines |
the black sheep | get the ball rolling | the tip of the iceberg | small world | poor you | i couldn't care less | miss the boat |
zip up | i couldn't agree more | throw in the towel | over the moon | keep a secret | actions speak louder than words |
what's the word | cost an arm and a leg | pay through the nose | jump on the bandwagon | a blessing in disguise | gloss over |
a couch potato | set an example | see eye to eye | a night owl | look ahead | heavy rain | feel blue | under the weather |
time flies | a pain in the neck | pull someone's leg | look on the bright side | have a sweet tooth | a hot potato | in a pickle |
have your hands full | don't judge a book by its cover | a grey area | burst into tears | half-baked | safe and sound |
keep your chin up | not lift a finger | kill two birds with one stone | break a leg | back to square one | where was i | mull over
| spill the beans | a white lie | better late than never | i'm not in the mood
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
