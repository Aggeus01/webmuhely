// Kapcsolatok. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
friend|barát|FREND|A1|🤝|She is my best friend.|enemy
best friend|legjobb barát|BESZT FREND|A1|👯|Anna is my best friend.
boyfriend|barát (fiú, párkapcsolat)|BOJFREND|A1|👦|Her boyfriend is from Spain.
girlfriend|barátnő|GÖRLFREND|A1|👧|His girlfriend is a nurse.
love|szeret, szerelem|LAV|A1|❤️|I love you.|hate
kiss|csók, megcsókol|KISZ|A1|💋|He kissed her goodnight.
hug|ölelés, megölel|HAG|A2|🤗|Give me a hug!
date|randi|DÉJT|A2|🌹|They went on a date.
partner|partner, élettárs|PÁRTNER|A2|💑|My partner and I live together.
husband|férj|HAZBEND|A1|🤵|Her husband is a doctor.|wife
wife|feleség|VÁJF|A1|👰|His wife is a teacher.|husband
get on well|jól kijön vkivel|GET ON VEL|A2|😊|I get on well with my sister.
argue|veszekszik|ÁRGJÚ|B1|😠|They argue about money.
make up|kibékül|MÉJK AP|B1|🤝|They argued but made up quickly.
trust|bízik, bizalom|TRASZT|B1|🔐|I trust you completely.
relationship|kapcsolat|RILÉJSÖNSIP|B1|💞|They have a good relationship.
split up|szakít|SZPLIT AP|B1|💔|They split up last year.
divorce|válás, elválik|DIVORSZ|B1|📄|Her parents got divorced.
propose|megkéri a kezét|PRÖPÓZ|B1|💍|He proposed on the beach.
fall out with|összevész vkivel|FÓL AUT VIDZ|B2|😤|I fell out with my best friend.
cheat on|megcsal|CSÍT ON|B2|🐍|He cheated on his girlfriend.
loyal|hűséges|LOJÖL|B2|🐕|A loyal friend.|disloyal
close friend|közeli barát|KLÓSZ FREND|B1|🫂|We are close friends.
crush|plátói szerelem|KRAS|B2|😍|I had a crush on my teacher.
flirt|flörtöl|FLÖRT|B2|😉|He flirts with everyone.
soulmate|lelki társ|SZÓLMÉJT|B2|💫|She is my soulmate.
ex|volt (párja)|EKSZ|B1|🙄|My ex called me yesterday.
blind date|vakrandi|BLÁJND DÉJT|B2|🙈|My friend set me up on a blind date.
long-distance relationship|távkapcsolat|LONG DISZTENSZ RILÉJSÖNSIP|B2|🌍|A long-distance relationship is hard.
commitment|elköteleződés|KOMITMENT|C1|🔗|He's afraid of commitment.
betray|elárul|BITRÉJ|C1|🗡️|She betrayed my trust.
reconcile|kibékít, kibékül|REKONSZÁJL|C1|🕊️|They were finally reconciled.
peer pressure|kortárs nyomás|PÍR PRESER|C1|👥|Teens often face peer pressure.
bond|kötelék|BOND|B2|🔗|A strong bond between brothers.
neighbour|szomszéd|NÉJBER|A1|🏡|Our neighbour is very friendly.
couple|pár|KAPL|A2|💑|They're a lovely couple.
engaged|jegyes|INGÉJDZSD|B1|💍|They got engaged in May.
wedding anniversary|házassági évforduló|VEDING ENIVÖRSZERI|B1|🥂|Our tenth wedding anniversary.
get to know|megismer|GET TU NÓ|A2|🤝|I want to get to know you better.
have a lot in common|sok a közös bennük|HEV E LOT IN KOMÖN|B1|🧩|We have a lot in common.
break up with|szakít vkivel|BRÉJK AP VIDZ|B1|💔|She broke up with him.
go out with|jár vkivel|GÓ AUT VIDZ|A2|❤️|He's going out with Kate.
fall for|beleesik vkibe|FÓL FOR|B2|😍|I fell for her immediately.
jealousy|féltékenység|DZSELÖSZI|B2|💚|Jealousy ruined their marriage.
apologise|bocsánatot kér|EPOLODZSÁJZ|B1|🙏|He apologised to her.
forgive|megbocsát|FORGIV|B1|🕊️|Please forgive me.
support|támogat|SZÖPORT|B1|🫶|My friends always support me.
gossip|pletyka, pletykál|GOSZIP|B1|🗣️|Don't believe the gossip.
childhood friend|gyerekkori barát|CSÁJLDHUD FREND|B1|🧸|He's my childhood friend.
colleague|kolléga|KOLÍG|A2|👔|I had lunch with a colleague.
mutual friend|közös barát|MJÚCSUEL FREND|B2|👥|We met through a mutual friend.
on the rocks|válságban (kapcsolat)|ON DZE ROKSZ|C1|🪨|Their marriage is on the rocks.
tie the knot|összeházasodik|TÁJ DZE NOT|C1|🪢|They tied the knot last summer.
mother|anya|MADZER|A2|👩|My mother is kind.
father|apa|FÁDZER|A2|👨|My father works a lot.
brother|fiútestvér|BRADZER|A2|👦|I have one brother.
cousin|unokatestvér|KAZÖN|A2|🧑|My cousin lives in Debrecen.
estranged|elhidegült|ISZTRÉJNDZSD|B2|💔|She is estranged from her father.
rapport|jó viszony|REPÓR|B2|🤝|She has a good rapport with her students.
codependent|társfüggő|KÓDIPENDÖNT|C1|🔗|a codependent relationship
platonic|plátói|PLÖTONIK|C1|🤝|Our friendship is purely platonic.
estrangement|elhidegülés|ISZTRÉJNDZSMÖNT|C1|💔|years of estrangement
reconciliation|kibékülés|REKÖNSZILIÉJSÖN|C1|🕊️|There's no hope of reconciliation.
kinship|rokonság|KINSIP|C1|👪|a sense of kinship
family|család|FEMILI|A1|👪|my family
We've been together for five years.|Öt éve vagyunk együtt.|VÍV BÍN TÖGEDZSER FOR FÁJV JÍRZ|A2|💑|We've been together for five years.
They broke up last month.|Múlt hónapban szakítottak.|DZSÉJ BRÓK AP LÁSZT MANTH|B1|💔|They broke up last month.
He asked her out.|Randira hívta.|HÍ ÁSZKT HER AUT|B1|🌹|He finally asked her out.
We drifted apart.|Eltávolodtunk egymástól.|VÍ DRIFTID ÖPÁRT|C1|🌊|We were close but we drifted apart.
She's the love of my life.|Ő életem szerelme.|SÍZ DZSÖ LAV OV MÁJ LÁJF|B1|❤️|She's the love of my life.
They made up after the argument.|A veszekedés után kibékültek.|DZSÉJ MÉJD AP ÁFTER DZSI ÁRGJUMÖNT|B1|🤝|They made up after the argument.
`;
