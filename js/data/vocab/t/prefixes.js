// prefixes. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
un-|nem, -tlan (pl. unhappy)|AN|A2|🧬|Unhappy, unkind, unusual.
dis-|nem, el- (pl. disagree)|DISZ|B1|🧬|Disagree, dislike, disappear.
im- / in-|nem, -tlan (pl. impossible)|IM / IN|B1|🧬|Impossible, incorrect, invisible.
il- / ir-|nem (pl. illegal, irregular)|IL / IR|B2|🧬|Illegal, irregular, irresponsible.
re-|újra (pl. rewrite)|RÍ|B1|🔁|Rewrite, rebuild, reuse.
pre-|elő- (pl. preview)|PRÍ|B2|⏮️|Preview, prehistoric, prepay.
over-|túl- (pl. overeat)|ÓVER|B2|⬆️|Overeat, overwork, overpriced.
under-|alul- (pl. underpaid)|ANDER|B2|⬇️|Underpaid, underestimate.
mis-|félre-, rosszul (pl. misunderstand)|MISZ|B2|❌|Misunderstand, mislead, misspell.
co-|társ- (pl. co-worker)|KÓ|B2|🤝|Co-worker, co-author.
ex-|volt (pl. ex-wife)|EKSZ|B1|🔙|Ex-wife, ex-boss.
multi-|több- (pl. multicultural)|MALTI|B2|🔢|Multicultural, multinational.
-ful|-teli, -os (pl. careful)|FUL|A2|🧬|Careful, helpful, beautiful.
-less|-talan, -telen (pl. careless)|LESZ|B1|🧬|Careless, homeless, useless.
-ness|-ság, -ség (pl. kindness)|NESZ|B1|🧬|Kindness, sadness, happiness.
-ment|-ás, -és (pl. agreement)|MENT|B2|🧬|Agreement, development, payment.
-tion|-ás, -és (pl. information)|SÖN|B1|🧬|Information, education, decision.
-able|-ható, -hető (pl. washable)|EBL|B2|🧬|Washable, readable, comfortable.
-ish|-szerű, -es (pl. greenish)|IS|B2|🧬|Greenish, childish, fiftyish.
-er / -or|-ó, -ő (cselekvő; pl. teacher)|ER|A2|🧑‍🏫|Teacher, actor, driver.
-ly|-an, -en (határozószó; pl. quickly)|LI|A2|⚡|Quickly, slowly, carefully.
self-|ön- (pl. self-confident)|SZELF|C1|🪞|Self-confident, self-employed.
anti-|ellen- (pl. antivirus)|ENTI|B2|🛡️|Antivirus, antisocial.
non-|nem- (pl. non-smoker)|NON|B2|🚭|Non-smoker, non-fiction.
out-|felül-, túl- (pl. outrun)|AUT|C1|🏃|Outrun, outnumber, outweigh.
semi-|fél- (pl. semi-final)|SZEMI|B2|½|Semi-final, semi-detached.
-hood|-kor, -ság (pl. childhood)|HUD|B2|🧒|Childhood, neighbourhood.
-ship|-ság, -ség (pl. friendship)|SIP|B2|🤝|Friendship, leadership.
-ise / -ize|-ít, -osít (pl. modernise)|ÁJZ|C1|🔧|Modernise, organise.
-ous|-os, -es (pl. dangerous)|ÖSZ|B1|⚠️|Dangerous, famous, nervous.
-ment (agreement)|-ás/-és főnévképző (megegyezés)|MENT|B1|🧬|Agree → agreement, enjoy → enjoyment.
-ity (ability)|-ság/-ség főnévképző|ITI|B2|🧬|Able → ability, real → reality.
-al (natural)|-i, -ális melléknévképző|ÖL|B1|🧬|Nature → natural, music → musical.
-ive (creative)|-ó/-ő, -ív melléknévképző|IV|B2|🧬|Create → creative, act → active.
-y (sunny)|-s melléknévképző|I|A2|🧬|Sun → sunny, rain → rainy.
-en (darken)|-ít, -odik igeképző|EN|B2|🧬|Dark → darken, short → shorten.
-ist (artist)|-ista, foglalkozás|ISZT|B1|🧬|Art → artist, piano → pianist.
-ee (employee)|akivel a cselekvés történik|Í|B2|🧬|Employ → employee, train → trainee.
-dom (freedom)|-ság/-ség állapot|DÖM|B2|🧬|Free → freedom, king → kingdom.
mid- (midnight)|közép-|MID|B1|🧬|Midnight, midday, midweek.
inter- (international)|nemzetközi, köz-|INTÖ|B2|🧬|International, interact, internet.
sub- (subway)|al-, alatti|SZAB|B2|🧬|Subway, submarine, subtitle.
unhappy|boldogtalan|ANHEPI|B1|😞|She looked unhappy.
impossible|lehetetlen|IMPOSZIBL|B1|🚫|It's impossible to finish today.
dislike|nem kedvel|DISZLÁJK|B1|👎|I dislike cold weather.
rewrite|újraír|RÍRÁJT|B1|✏️|Please rewrite this paragraph.
incorrect|helytelen|INKÖREKT|B1|❌|Your answer is incorrect.
misunderstand|félreért|MISZANDERSZTEND|B1|🤔|Sorry, I misunderstood you.
untidy|rendetlen|ANTÁJDI|A2|🧦|My brother's room is very untidy.
unfriendly|barátságtalan|ANFRENDLI|A2|😒|The waiter was unfriendly.
redo|újracsinál|RÍDÚ|A2|🔄|Please redo this exercise.
unlock|kinyit (zárat)|ANLOK|A2|🔓|Unlock the door, please.
unkind|nem kedves|ANKÁJND|A2|😠|Don't be unkind to your sister.
impolite|udvariatlan|IMPÖLÁJT|A2|🙅|It's impolite to talk with your mouth full.
dishonest|becstelen|DISZONISZT|A2|🤥|He was dishonest with me.
counterproductive|kontraproduktív|KAUNTERPRÖDAKTIV|C1|🔄|Punishment can be counterproductive.
hyperactive|hiperaktív|HÁJPERÖKTIV|C1|⚡|a hyperactive child
pseudoscience|áltudomány|SZJÚDÓSZÁJÖNSZ|C1|🔮|Astrology is a pseudoscience.
megalomaniac|nagyzási hóbortos|MEGÖLÓMÉJNIEK|C1|👑|a megalomaniac dictator
malpractice|műhiba|MELPREKTISZ|C1|⚕️|medical malpractice
omnipresent|mindenütt jelen lévő|OMNIPREZÖNT|C1|🌐|Phones are omnipresent.
transatlantic|transzatlanti|TRENZÖTLENTIK|C1|🌊|a transatlantic flight
unwell|beteg, rosszul|ANVEL|A1|🤒|I feel unwell.
unpack|kicsomagol|ANPEK|A1|🧳|Unpack your bag.
replay|újrajátszik|RÍPLÉJ|A1|🔁|Replay the video.
useful|hasznos|JÚSZFUL|A1|👍|a useful book
helpful|segítőkész|HELPFUL|A1|🤝|She's very helpful.
careful|óvatos|KERFUL|A1|⚠️|Be careful!
quickly|gyorsan|KVIKLI|A1|💨|Come quickly!
slowly|lassan|SZLÓLI|A1|🐢|Speak slowly, please.
singer|énekes|SZINGER|A1|🎤|She's a singer.
teacher|tanár|TÍCSER|A1|👩‍🏫|My teacher is nice.
`;
