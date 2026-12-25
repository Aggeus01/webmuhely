// grammarwords. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
I|én|ÁJ|A1|🙋|I am Anna.
you|te, ti, ön|JÚ|A1|👉|You are my friend.
he|ő (férfi)|HÍ|A1|👦|He is my brother.
she|ő (nő)|SÍ|A1|👧|She is a doctor.
it|az, ő (tárgy, állat)|IT|A1|📦|It is a cat.
we|mi|VÍ|A1|👫|We live in Pécs.
they|ők|DZÉJ|A1|👨‍👩‍👧|They are students.
me|engem, nekem|MÍ|A1|🙋|Call me tomorrow.
him|őt, neki (férfi)|HIM|A1|👦|I know him.
her|őt, neki; az ő (nő)|HÖR|A1|👧|I like her.
us|minket, nekünk|ASZ|A1|👫|Help us!
them|őket, nekik|DZEM|A1|👥|I saw them yesterday.
my|az én ...-m|MÁJ|A1|🏠|My house is big.
your|a te ...-d|JOR|A1|🎒|Is this your bag?
his|az ő ...-ja (férfi)|HIZ|A1|🚗|His car is red.
our|a mi ...-nk|AUER|A1|🏡|Our flat is small.
their|az ő ...-juk|DZER|A1|🐶|Their dog is cute.
mine|az enyém|MÁJN|A2|☝️|This book is mine.
yours|a tiéd|JORZ|A2|👉|Is this pen yours?
myself|magam|MÁJSZELF|B1|🪞|I did it myself.
who|ki|HÚ|A1|❓|Who is that man?
what|mi, mit|VOT|A1|❓|What is your name?
where|hol, hová|VER|A1|📍|Where do you live?
when|mikor|VEN|A1|🕒|When is your birthday?
why|miért|VÁJ|A1|🤔|Why are you sad?
how|hogyan|HAU|A1|🔧|How do you spell it?
which|melyik|VICS|A1|👆|Which colour do you like?
whose|kié|HÚZ|A2|🔑|Whose keys are these?
how many|hány (megszámlálható)|HAU MENI|A1|🔢|How many brothers have you got?
how much|mennyi, mennyibe|HAU MACS|A1|💰|How much is it?
how often|milyen gyakran|HAU OFN|A2|🔁|How often do you swim?
how long|mennyi ideig|HAU LONG|A2|⏳|How long does it take?
in|-ban, -ben|IN|A1|📥|The cat is in the box.
on|-on, -en, -ön|ON|A1|🔝|The book is on the table.
under|alatt|ANDER|A1|⬇️|The dog is under the bed.
above|fölött|EBAV|A2|⬆️|A lamp above the table.|below
below|alatt (lejjebb)|BILÓ|A2|⬇️|Five degrees below zero.|above
next to|mellett|NEKSZT TU|A1|↔️|Sit next to me.
behind|mögött|BIHÁJND|A1|🔙|The garden is behind the house.|in front of
in front of|előtt|IN FRANT OV|A1|🔜|Wait in front of the school.|behind
between|között (kettő)|BITVÍN|A2|↔️|Between the bank and the shop.
among|között (több)|EMANG|B1|👥|Among friends.
opposite|szemben|OPOZIT|A2|🔄|The bank is opposite the station.
through|át, keresztül|TRÚ|A2|🚪|Walk through the park.
across|át, keresztül (felszínen)|EKROSZ|A2|🌉|Swim across the river.
towards|felé|TÖVORDZ|B1|➡️|He walked towards me.
during|alatt, során|DJÚRING|B1|🎬|Don't talk during the film.
since|óta|SZINSZ|A2|📅|I've lived here since 2010.
for|-ig (időtartam), -ért|FOR|A2|⏱️|I've waited for two hours.
ago|ezelőtt|EGÓ|A2|⏪|Three years ago.
this|ez|DZISZ|A1|👇|This is my bag.
that|az|DZET|A1|👉|That is your seat.
these|ezek|DZÍZ|A1|👇|These are my shoes.
those|azok|DZÓZ|A1|👉|Those are your keys.
some|néhány, egy kis|SZAM|A1|🍪|Some cookies.
any|bármi, semennyi (kérdés, tagadás)|ENI|A1|❓|Have you got any money?
every|minden|EVRI|A1|🔁|Every day.
each|mindegyik|ÍCS|A2|☝️|Each student has a book.
both|mindkettő|BÓT|A2|✌️|Both answers are correct.
either|bármelyik (kettő közül)|ÁJDZER|B1|↔️|Either day is fine.
neither|egyik sem|NÁJDZER|B1|🚫|Neither of them came.
nobody|senki|NÓBODI|A2|🙅|Nobody knows.|everybody
everybody|mindenki|EVRIBODI|A1|👥|Everybody is here.|nobody
something|valami|SZAMTING|A1|🎁|I want something to eat.
nothing|semmi|NATING|A1|⭕|I have nothing.|everything
anything|bármi|ENITING|A2|❓|Do you need anything?
without|nélkül|VIDZAUT|A2|🚫|Coffee without sugar.|with
with|-val, -vel|VIDZ|A1|🤝|I live with my parents.|without
by|által; mellett; -ig|BÁJ|A2|🚌|By bus. By Monday.
about|-ról, -ről; körülbelül|EBAUT|A1|💬|A book about dogs.
despite|ellenére|DISZPÁJT|B2|💪|Despite the rain, we went out.
beyond|túl|BIJOND|C1|🌄|Beyond the mountains.
adjective|melléknév|EDZSIKTIV|B1|🔤|"Beautiful" is an adjective.
noun|főnév|NAUN|B1|🏷️|"Table" is a noun.
verb|ige|VÖRB|B1|🏃|"Run" is a verb.
adverb|határozószó|EDVÖRB|B1|⚡|"Quickly" is an adverb.
clause|tagmondat|KLÓZ|B2|🔗|A relative clause starts with "who" or "which".
tense|igeidő|TENSZ|B2|⏰|The past perfect is a difficult tense.
participle|melléknévi igenév|PÁRTISZIPL|B2|📝|"Broken" is a past participle.
infinitive|főnévi igenév|INFINITIV|B2|➡️|"To go" is an infinitive.
gerund|-ing alakú főnév|DZSERÖND|B2|🏃|"Swimming" here is a gerund.
pronoun|névmás|PRÓNAUN|B2|👤|"She" is a pronoun.
preposition|elöljárószó|PREPÖZISÖN|B2|📍|"In", "on" and "at" are prepositions.
conjunction|kötőszó|KÖNDZSANKSÖN|B2|🔗|"But" is a conjunction.
passive|szenvedő szerkezet|PESZIV|B2|🔄|Put the sentence into the passive.
subjunctive|kötőmód|SZÖBDZSANKTIV|C1|📝|"If I were you" uses the subjunctive.
inversion|inverzió, szórendcsere|INVÖRZSÖN|C1|🔄|"Never have I seen..." is an example of inversion.
ellipsis|kihagyás (ellipszis)|ILIPSZISZ|C1|…|Ellipsis means leaving words out.
modal|módbeli segédige|MÓDÖL|C1|🔑|"Must" and "might" are modals.
determiner|determináns|DITÖRMINER|C1|🔤|"This" and "some" are determiners.
auxiliary|segédige|ÓGZILIÖRI|C1|🤝|"Do" is an auxiliary verb.
collocation|szókapcsolat|KOLÖKÉJSÖN|C1|🔗|"Heavy rain" is a collocation.
idiom|szólás|IDIÖM|C1|💬|"Break a leg" is an idiom.
cleft|kiemelő szerkezet|KLEFT|C1|☝️|"It was John who called" is a cleft sentence.
`;
