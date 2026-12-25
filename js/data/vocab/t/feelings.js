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
`;
