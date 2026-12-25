// Erzesek, jellem. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
happy|boldog, vidám|HEPI|A1|😊|I'm so happy to see you!|sad
sad|szomorú|SZED|A1|😢|Why are you sad?|happy
angry|dühös|ENGRI|A1|😠|My mum was angry because I was late.|calm
afraid|fél (valamitől)|EFRÉJD|A1|😨|I'm afraid of spiders.|brave
scared|megijedt, fél|SZKERD|A2|😱|The children were scared of the dark.
worried|aggódó|VARID|A2|😟|I'm worried about my exam.|relaxed
nervous|ideges, izgul|NÖRVÖSZ|A2|😬|I always feel nervous before a test.|calm
calm|nyugodt|KÁM|A2|😌|Stay calm and listen.|nervous
bored|unatkozik|BÓRD|A1|🥱|I'm bored. Let's go out.
boring|unalmas|BÓRING|A1|😴|The film was really boring.|interesting
interesting|érdekes|INTRESZTING|A1|🤔|This book is very interesting.|boring
excited|izgatott|IKSZÁJTID|A2|🤩|The kids are excited about the trip.
surprised|meglepett|SZÖRPRÁJZD|A2|😮|I was surprised to see him there.
proud|büszke|PRAUD|A2|🏅|I'm proud of you!
lonely|magányos|LÓUNLI|A2|😔|She felt lonely in the big city.
glad|örül|GLED|A2|😀|I'm glad you came.
upset|elkeseredett, ideges|APSZET|A2|😞|He was upset when he lost the match.
embarrassed|zavarban van|IMBERÖSZT|A2|😳|I was so embarrassed when I fell.
jealous|féltékeny|DZSELÖSZ|A2|😒|He's jealous of his brother's new car.
feeling|érzés|FÍLING|A2|💭|I have a strange feeling about this.
kind|kedves|KÁJND|A1|🤗|It was very kind of you to help.|unkind
friendly|barátságos|FRENDLI|A1|😊|The people here are very friendly.|unfriendly
nice|kedves, jó|NÁJSZ|A1|🙂|Have a nice day!
funny|vicces|FANI|A1|🤣|My uncle is very funny.|serious
serious|komoly|SZÍRIÖSZ|A2|😐|Don't be so serious!|funny
shy|félénk|SÁJ|A2|🙈|She's very shy with new people.|confident
confident|magabiztos|KONFIDENT|A2|😎|He looks confident in the interview.|shy
polite|udvarias|PÖLÁJT|A2|🎩|Please be polite to the guests.|rude
rude|udvariatlan, bunkó|RÚD|A2|😤|It's rude to talk with your mouth full.|polite
lazy|lusta|LÉJZI|A1|🛌|My cat is very lazy.|hard-working
hard-working|szorgalmas|HÁRD VÖRKING|A2|🐝|She's a hard-working student.|lazy
clever|okos|KLEVER|A1|🧠|Dolphins are very clever.|stupid
stupid|buta, ostoba|SZTJÚPID|A2|🤪|That was a stupid mistake.|clever
honest|őszinte, becsületes|ONISZT|A2|🤝|Please be honest with me.|dishonest
patient|türelmes|PÉJSÖNT|A2|⏳|A good teacher is patient.|impatient
generous|nagylelkű|DZSENERÖSZ|A2|🎁|My grandparents are very generous.|mean
brave|bátor|BRÉJV|A2|🦁|The firefighter was very brave.|afraid
crazy|őrült|KRÉJZI|A2|🤪|You're crazy! It's freezing outside.
like|szeret, kedvel|LÁJK|A1|👍|I like chocolate.|dislike
hate|utál|HÉJT|A1|👎|I hate getting up early.|love
hope|remél; remény|HÓUP|A2|🤞|I hope you feel better soon.
worry|aggódik|VARI|A2|😟|Don't worry, everything will be fine.
miss|hiányzik; lekésik|MISZ|A2|💔|I miss my friends from school.
enjoy|élvez|INDZSOJ|A2|😄|Did you enjoy the party?
anxious|szorongó, aggódó|ENKSÖSZ|B1|😰|She felt anxious before the interview.
annoyed|bosszús|ENOJD|B1|😒|I was annoyed because he was late again.
disappointed|csalódott|DISZEPOJNTID|B1|😞|I was disappointed with my results.
frightened|megrémült|FRÁJTND|B1|😱|The child was frightened by the noise.
grateful|hálás|GRÉJTFUL|B1|🙏|I'm very grateful for your help.
relieved|megkönnyebbült|RILÍVD|B1|😌|I was relieved when I passed the exam.
satisfied|elégedett|SZETISZFÁJD|B1|😊|Are you satisfied with the service?|dissatisfied
confused|zavarodott|KÖNFJÚZD|B1|😕|I'm confused. Can you explain again?
curious|kíváncsi|KJÚRIÖSZ|B1|🧐|Children are curious about everything.
furious|dühöngő|FJÚRIÖSZ|B1|🤬|My dad was furious when I crashed the car.
ashamed|szégyelli magát|ÖSÉJMD|B1|😳|I'm ashamed of what I said.
homesick|honvágya van|HÓUMSZIK|B1|🏠|I felt homesick during my first month abroad.
mood|hangulat|MÚD|B1|🌤️|She's in a good mood today.
emotion|érzelem|IMÓUSÖN|B1|🎭|He doesn't show his emotions.
fear|félelem|FÍR|B1|😨|She has a fear of flying.
anger|düh, harag|ENGER|B1|😡|He couldn't hide his anger.
joy|öröm|DZSOJ|B1|😄|She cried with joy.
pity|szánalom; kár|PITI|B1|😔|What a pity you can't come!
cheerful|vidám|CSÍRFUL|B1|😁|She's always cheerful in the morning.
moody|szeszélyes|MÚDI|B1|🌦️|Teenagers can be very moody.
selfish|önző|SZELFIS|B1|🙄|Don't be so selfish!|generous
reliable|megbízható|RILÁJÖBL|B1|🤝|He's very reliable, he's never late.|unreliable
sensible|józan, értelmes|SZENSZIBL|B1|🧠|That's a sensible idea.|silly
sensitive|érzékeny|SZENSZITIV|B1|🥺|She's very sensitive, don't criticise her.
ambitious|becsvágyó, ambiciózus|EMBISÖSZ|B1|🚀|He's very ambitious and wants to be a manager.
easy-going|lezser, könnyed|ÍZI GÓUING|B1|😎|My dad is very easy-going.
stubborn|makacs|SZTABÖRN|B1|🐐|He's too stubborn to say sorry.
mean|fukar; gonosz|MÍN|B1|😠|Don't be mean to your sister.|generous
silly|buta, bolondos|SZILI|B1|🤪|Don't be silly!|sensible
trust|megbízik; bizalom|TRASZT|B1|🤝|I trust you completely.
regret|megbán|RIGRET|B1|😔|I regret not studying harder.
calm down|megnyugszik|KÁM DAUN|B1|😌|Calm down and tell me what happened.
cheer up|felvidul|CSÍR AP|B1|🙂|Cheer up! It's not the end of the world.
thrilled|el van ragadtatva|SZRILD|B2|🤩|I'm thrilled with my new job.
delighted|nagyon boldog, elragadtatott|DILÁJTID|B2|😄|We're delighted to hear your news.
overwhelmed|elárasztott (érzelmileg)|ÓUVERVELMD|B2|😵|I felt overwhelmed by all the work.
frustrated|frusztrált|FRASZTRÉJTID|B2|😤|I get frustrated when my computer is slow.
irritated|ingerült|IRITÉJTID|B2|😠|He was irritated by the noise.
devastated|lesújtott|DEVÖSZTÉJTID|B2|😭|She was devastated by the news.
desperate|kétségbeesett|DESZPERÖT|B2|😩|I'm desperate for a holiday.
envious|irigy|ENVIÖSZ|B2|😒|I'm envious of your long holidays.
guilty|bűnös; bűntudatos|GILTI|B2|😔|I feel guilty about forgetting her birthday.|innocent
insecure|bizonytalan (önmagában)|INSZIKJÚR|B2|😟|She feels insecure about her looks.|secure
nostalgic|nosztalgikus|NOSZTELDZSIK|B2|📻|Old songs make me nostalgic.
optimistic|optimista|OPTIMISZTIK|B2|🌞|I'm optimistic about the future.|pessimistic
pessimistic|pesszimista|PESZIMISZTIK|B2|🌧️|Don't be so pessimistic.|optimistic
enthusiastic|lelkes|INSZJÚZIESZTIK|B2|🙌|The students were very enthusiastic.
indifferent|közömbös|INDIFRENT|B2|😐|He seemed indifferent to the result.
tense|feszült|TENSZ|B2|😬|The atmosphere was very tense.|relaxed
arrogant|arrogáns, beképzelt|ERÖGÖNT|B2|😤|He's so arrogant!|modest
modest|szerény|MODISZT|B2|🙂|She's very modest about her success.|arrogant
considerate|figyelmes|KÖNSZIDERÖT|B2|🤗|It was considerate of you to call.|inconsiderate
thoughtful|figyelmes, elgondolkodó|SZÓTFUL|B2|💭|What a thoughtful present!
determined|elszánt|DITÖRMIND|B2|💪|She's determined to pass the exam.
witty|szellemes|VITI|B2|😏|He's very witty and makes everyone laugh.
bossy|parancsolgató|BOSZI|B2|👉|My older sister is very bossy.
outgoing|nyitott, társaságkedvelő|AUTGÓUING|B2|🥳|She's very outgoing and loves parties.|reserved
reserved|tartózkodó|RIZÖRVD|B2|🤐|He's quiet and reserved.|outgoing
mature|érett|MÖCSÚR|B2|🧑|She's very mature for her age.|immature
naive|naiv|NÁJÍV|B2|🙈|It was naive of me to believe him.
tolerant|toleráns|TOLERÖNT|B2|🤝|We should be tolerant of other cultures.|intolerant
cope with|megbirkózik|KÓUP VISZ|B2|💪|How do you cope with stress?
get over|túlteszi magát|GET ÓUVER|B2|❤️‍🩹|It took her months to get over him.
look forward to|alig várja|LUK FÓRVÖRD TU|B2|🤩|I'm looking forward to the holiday.
apprehensive|aggodalmas|EPRIHENSZIV|C1|😟|I'm apprehensive about the operation.
exhilarated|felvillanyozott|IGZILÖRÉJTID|C1|🤩|We felt exhilarated after the climb.
elated|ujjongó|ILÉJTID|C1|🥳|She was elated by the news.
dismayed|megdöbbent, elkeseredett|DISZMÉJD|C1|😧|We were dismayed by the results.
indignant|felháborodott|INDIGNÖNT|C1|😤|She was indignant at the accusation.
resentful|neheztelő|RIZENTFUL|C1|😒|He felt resentful about being ignored.
bewildered|megzavarodott|BIVILDERD|C1|😵‍💫|She looked bewildered by the question.
content|elégedett|KÖNTENT|C1|😌|He seemed content with his life.|discontented
wistful|vágyakozó, mélabús|VISZTFUL|C1|🥺|She gave a wistful smile.
melancholy|mélabú|MELÖNKOLI|C1|🌧️|A feeling of melancholy came over him.
complacent|önelégült|KÖMPLÉJSZNT|C1|😏|We can't afford to be complacent.
conscientious|lelkiismeretes|KONSIENSÖSZ|C1|📋|She's a conscientious worker.
diligent|szorgalmas|DILIDZSENT|C1|🐝|A diligent student.|lazy
meticulous|aprólékos|MÖTIKJULÖSZ|C1|🔍|He's meticulous about details.|careless
resilient|rugalmas, ellenálló|RIZILIÖNT|C1|💪|Children are very resilient.
compassionate|együttérző|KÖMPESÖNÖT|C1|🤗|A compassionate nurse.|callous
empathy|empátia|EMPÖSZI|C1|💞|A good doctor shows empathy.
assertive|határozott, magabiztos|ÖSZÖRTIV|C1|🗣️|You need to be more assertive at work.|timid
timid|bátortalan|TIMID|C1|🐭|He was a timid child.|bold
gullible|hiszékeny|GALIBL|C1|🙈|Don't be so gullible!
cynical|cinikus|SZINIKÖL|C1|🙄|He's cynical about politics.
eccentric|különc|IKSZENTRIK|C1|🎩|My eccentric uncle collects old clocks.
temperamental|szeszélyes, lobbanékony|TEMPRÖMENTL|C1|🌋|She's very temperamental.
impulsive|meggondolatlan, hirtelen|IMPALSZIV|C1|⚡|It was an impulsive decision.|cautious
cautious|óvatos|KÓSÖSZ|C1|⚠️|Be cautious when you invest money.|reckless
reckless|vakmerő, felelőtlen|REKLESZ|C1|🏎️|Reckless driving causes accidents.|careful
vulnerable|sebezhető|VALNERÖBL|C1|🥀|She felt vulnerable and alone.
miserable|nyomorult, boldogtalan|MIZERÖBL|B2|😢|The weather made me miserable.|cheerful
amused|jól szórakozó|ÖMJÚZD|B1|😄|She looked amused.
depressed|lehangolt|DIPRESZT|B1|😞|I feel a bit depressed.
disgusted|undorodó|DISZGASZTID|B1|🤢|I was disgusted.
ecstatic|eksztázisban, boldog|IKSZTETIK|C1|🤩|She was ecstatic about the news.
gloomy|komor|GLÚMI|B2|☁️|a gloomy mood
heartbroken|összetört szívű|HÁRTBRÓKÖN|B2|💔|She was heartbroken.
hopeful|reménykedő|HÓPFUL|B1|🤞|I'm hopeful about the future.
hopeless|reménytelen|HÓPLESZ|B1|😩|I feel hopeless.
horrified|elborzadt|HORIFÁJD|B2|😱|We were horrified.
impatient|türelmetlen|IMPÉJSÖNT|B1|⏱️|Don't be so impatient.
inspired|ihletett|INSZPÁJERD|B2|💡|I felt inspired.
moved|meghatott|MÚVD|B2|🥹|I was deeply moved.
puzzled|értetlen|PAZLD|B2|🤔|He looked puzzled.
restless|nyugtalan|RESZTLESZ|B2|🌀|I feel restless.
shocked|megdöbbent|SOKT|B1|😲|I was shocked by the news.
stressed|stresszes|SZTRESZT|A2|😫|I'm so stressed.
suspicious|gyanakvó|SZÖSZPISÖSZ|B2|🤨|I'm suspicious of him.
terrified|rémült|TERIFÁJD|B1|😱|I'm terrified of spiders.
thankful|hálás|THENKFUL|B1|🙏|I'm thankful for my friends.
touched|meghatódott|TACST|B2|🥹|I was touched by her letter.
uneasy|nyugtalan, feszeng|ANÍZI|B2|😬|I feel uneasy about it.
jaded|kiégett, unott|DZSÉJDID|C1|😑|a jaded traveller
smug|önelégült|SZMAG|C1|😏|a smug smile
sheepish|szégyenlős (bűnös)|SÍPIS|C1|😅|a sheepish grin
forlorn|elhagyatott, búskomor|FÖRLORN|C1|🥀|a forlorn figure
giddy|szédült (örömtől)|GIDI|C1|😵‍💫|giddy with excitement
flustered|zavart, ideges|FLASZTERD|C1|😳|She got flustered.
petrified|halálra rémült|PETRIFÁJD|B2|😨|I was petrified.
crestfallen|lesújtott|KRESZTFÓLÖN|C1|😞|He looked crestfallen.
on edge|feszült|ON EDZS|B2|😬|I'm a bit on edge today.
at ease|nyugodt, felszabadult|ET ÍZ|B2|😌|I feel at ease with her.
fed up|elege van|FED AP|B1|😤|I'm fed up with waiting.
over the moon|a hetedik mennyországban|ÓVER DZÖ MÚN|B2|🌙|She was over the moon.
down in the dumps|lehangolt|DAUN IN DZÖ DAMPSZ|C1|😞|He's down in the dumps.
in a bad mood|rossz kedvében|IN Ö BED MÚD|A2|😠|Dad is in a bad mood.
in a good mood|jó kedvében|IN Ö GUD MÚD|A2|😊|I'm in a good mood today.
on top of the world|a világ tetején érzi magát|ON TOP OV DZÖ VÖRLD|B2|🏔️|I feel on top of the world.
at your wits' end|a végét járja (idegileg)|ET JOR VITSZ END|C1|🤯|I'm at my wits' end.
beside yourself|magán kívül|BISZÁJD JORSZELF|C1|😫|She was beside herself with worry.
scared stiff|halálra rémült|SZKERD SZTIF|B2|😨|I was scared stiff.
bored stiff|halálra unja magát|BORD SZTIF|B2|🥱|I was bored stiff.
worried sick|halálra aggódja magát|VARID SZIK|B2|😟|We were worried sick.
tickled pink|nagyon örül|TIKLD PINK|C1|🩷|She was tickled pink.
chuffed|nagyon elégedett|CSAFT|C1|😁|I'm chuffed to bits!
gutted|nagyon csalódott|GATID|B2|😩|I was gutted when we lost.
knackered|hulla fáradt|NEKERD|B2|😴|I'm knackered.
shattered|kimerült|SETERD|B2|🥱|I'm absolutely shattered.
stressed out|stresszes|SZTRESZT AUT|B1|😫|I'm so stressed out.
freaked out|kiborult|FRÍKT AUT|B2|😱|I was totally freaked out.
choked up|elérzékenyült|CSÓKT AP|C1|🥹|I got choked up at the wedding.
blown away|lenyűgözött|BLÓN ÖVÉJ|B2|🤯|I was blown away by the show.
overjoyed|nagyon boldog|ÓVERDZSOJD|B2|🥳|We were overjoyed.
distraught|feldúlt|DISZTRÓT|C1|😭|She was distraught.
disillusioned|kiábrándult|DISZILÚZSÖND|C1|😔|disillusioned with politics
exasperated|elkeseredett, felbosszantott|IGZÁSZPERÉJTID|C1|😤|I was exasperated.
infuriated|feldühödött|INFJURIÉJTID|C1|😡|He was infuriated.
livid|dühös|LIVID|C1|🤬|Mum was livid.
irate|ingerült|ÁJRÉJT|C1|😠|an irate customer
mortified|megszégyenült|MORTIFÁJD|C1|😳|I was mortified.
humiliated|megalázott|HJUMILIÉJTID|B2|😞|He felt humiliated.
appalled|megdöbbent|ÖPÓLD|C1|😧|I was appalled.
aghast|elképedt|ÖGÁSZT|C1|😱|She stared aghast.
startled|megriadt|SZTÁRTLD|B2|😯|The noise startled me.
astonished|elképedt|ÖSZTONIST|B2|😮|I was astonished.
flabbergasted|teljesen megdöbbent|FLEBERGÁSZTID|C1|😲|I was flabbergasted.
dumbfounded|elképedt, szóhoz sem jut|DAMFAUNDID|C1|😶|We were dumbfounded.
perplexed|tanácstalan|PÖRPLEKSZT|C1|🤔|She looked perplexed.
baffled|értetlen|BEFLD|C1|🤷|I'm baffled.
intrigued|kíváncsi, érdeklődő|INTRÍGD|C1|🧐|I'm intrigued.
fascinated|elbűvölt|FESZINÉJTID|B2|🤩|I'm fascinated by space.
enthralled|elragadtatott|INTHRÓLD|C1|😍|The audience was enthralled.
euphoric|eufórikus|JÚFORIK|C1|🥳|a euphoric crowd
jubilant|ujjongó|DZSÚBILÖNT|C1|🎉|jubilant fans
serene|derűs, nyugodt|SZÖRÍN|C1|😌|a serene smile
apathetic|közönyös|EPÖTHETIK|C1|😑|apathetic voters
wary|óvatos|VERI|C1|👀|I'm wary of strangers.
bashful|szemérmes|BESFUL|C1|☺️|a bashful smile
self-conscious|gátlásos|SZELF KONSÖSZ|B2|😳|I feel self-conscious.
remorseful|bűnbánó|RIMORSZFUL|C1|😔|He was remorseful.
regretful|sajnálkozó|RIGRETFUL|C1|😞|a regretful look
despondent|csüggedt|DISZPONDÖNT|C1|😞|She grew despondent.
dejected|levert|DIDZSEKTID|C1|😔|He looked dejected.
grief-stricken|gyászba borult|GRÍF SZTRIKÖN|C1|🖤|a grief-stricken family
disgruntled|elégedetlen, morcos|DISZGRANTLD|C2|😒|disgruntled employees
lugubrious|gyászos, komor|LUGÚBRIÖSZ|C2|😔|a lugubrious face
morose|mogorva|MÖRÓSZ|C2|😑|a morose teenager
petulant|duzzogó|PECSULÖNT|C2|😤|a petulant child
querulous|panaszkodó|KVERULÖSZ|C2|😩|a querulous voice
rapturous|elragadtatott|REPCSERÖSZ|C2|🤩|rapturous applause
sanguine|derűlátó|SZENGVIN|C2|🌞|He is sanguine about the future.
skittish|ijedős|SZKITIS|C2|🐎|a skittish horse
smitten|fülig szerelmes|SZMITN|C2|😍|He's completely smitten.
vexed|bosszús|VEKSZT|C2|😠|a vexed question
woebegone|bánatos|VÓBIGON|C2|😢|a woebegone expression
I'm so happy for you!|Nagyon örülök neked!|ÁJM SZÓ HEPI FOR JÚ|A1|😊|You got the job? I'm so happy for you!
I'm a bit nervous.|Kicsit ideges vagyok.|ÁJM Ö BIT NÖRVÖSZ|A2|😬|I'm a bit nervous about the exam.
I'm fed up with this.|Elegem van ebből.|ÁJM FED AP VIDZS DZSISZ|B1|😤|I'm fed up with this weather.
I'm over the moon.|Madarat lehetne velem fogatni.|ÁJM ÓVER DZSÖ MÚN|B2|🌙|I passed! I'm over the moon.
I feel a bit down today.|Ma kicsit le vagyok törve.|ÁJ FÍL Ö BIT DAUN TUDÉJ|B1|😔|I feel a bit down today.
That really gets on my nerves.|Ez nagyon az idegeimre megy.|DZSET RIÖLI GETSZ ON MÁJ NÖRVZ|B2|😠|That noise really gets on my nerves.
I can't wait!|Alig várom!|ÁJ KÁNT VÉJT|A2|🤩|We're going to Paris tomorrow. I can't wait!
I was scared to death.|Halálra rémültem.|ÁJ VÖZ SZKERD TU DETH|B2|😱|I was scared to death.
I'm torn between the two.|Őrlődöm a kettő között.|ÁJM TORN BITVÍN DZSÖ TÚ|C1|⚖️|I'm torn between the two jobs.
It breaks my heart.|Ez összetöri a szívem.|IT BRÉJKSZ MÁJ HÁRT|B2|💔|It breaks my heart to see him like this.
gleeful|kárörvendő, vidám|GLÍFUL|C2|😁|a gleeful laugh
buoyant|derűs, bizakodó|BOJÖNT|C2|🎈|in a buoyant mood
tranquil|nyugodt, csendes|TRENKVIL|C1|🕊️|a tranquil lake
disheartened|elkedvetlenedett|DISZHÁRTND|C1|😞|Don't be disheartened.
desolate|vigasztalan, elhagyatott|DESZÖLÖT|C2|🏜️|She felt desolate.
bereft|megfosztott, gyászoló|BIREFT|C2|🖤|bereft after her death
anguished|gyötrődő|ENGVIST|C2|😫|an anguished cry
inconsolable|vigasztalhatatlan|INKÖNSZÓLÖBL|C2|😭|She was inconsolable.
jittery|ideges, remegő|DZSITÖRI|C1|😬|I feel jittery before exams.
edgy|feszült, ideges|EDZSI|C1|😠|He's been edgy all day.
fraught|feszült (helyzet)|FRÓT|C2|⚡|a fraught meeting
overwrought|túlfeszített|ÓVERRÓT|C2|😵|She was overwrought.
frazzled|kimerült, zaklatott|FREZLD|C2|😵‍💫|frazzled parents
rattled|zaklatott, ideges|RETLD|C1|😧|He was rattled by the question.
perturbed|nyugtalan|PÖRTÖRBD|C2|😟|She seemed perturbed.
unnerved|elbizonytalanodott|ANNÖRVD|C2|😨|The silence unnerved him.
stunned|döbbent|SZTAND|B2|😳|a stunned silence
nonplussed|zavarba jött|NONPLASZT|C2|😶|He looked nonplussed.
incensed|feldühödött|INSZENSZT|C2|😡|Residents are incensed.
seething|forrongó (dühtől)|SZÍDZSING|C2|🌋|He was seething with anger.
peeved|bosszús|PÍVD|C2|😒|She was a bit peeved.
miffed|sértődött|MIFT|C2|😤|He was miffed about it.
put out|megbántott, bosszús|PUT AUT|C1|😕|She felt a bit put out.
chagrined|bosszús, csalódott|SÖGRIND|C2|😣|He was chagrined to lose.
contrite|bűnbánó|KÖNTRÁJT|C2|😔|a contrite apology
rueful|bánatos, szomorkás|RÚFUL|C2|😕|a rueful smile
besotted|szerelemtől elvakult|BISZOTID|C2|😍|He's besotted with her.
infatuated|bele van zúgva|INFECSUÉJTID|C1|💘|She's infatuated with him.
enamoured|elbűvölt, szerelmes|INEMERD|C2|😍|enamoured of the city
begrudging|irigykedő, kelletlen|BIGRADZSING|C2|😒|begrudging respect
spiteful|rosszindulatú|SZPÁJTFUL|C1|😈|a spiteful comment
vindictive|bosszúálló|VINDIKTIV|C1|🗡️|a vindictive ex
leery|gyanakvó|LÍRI|C2|🤨|leery of strangers
sceptical|szkeptikus|SZKEPTIKL|B2|🤨|I'm sceptical about it.
ambivalent|kettős érzésű|EMBIVÖLÖNT|C1|⚖️|I feel ambivalent about moving.
listless|bágyadt|LISZTLESZ|C1|🥱|She felt listless.
weary|fáradt, megfáradt|VÍRI|C1|😩|a weary traveller
world-weary|életunt|VÖRLD VÍRI|C2|🥀|a world-weary detective
`;
