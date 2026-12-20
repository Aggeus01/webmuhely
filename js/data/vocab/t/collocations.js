// Szokapcsolatok (make/do/take/have...). Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
make a mistake|hibát vét|MÉJK Ö MISZTÉJK|A2|❌|Everybody makes mistakes.
make a decision|döntést hoz|MÉJK Ö DISZIZSÖN|B1|✅|We need to make a decision.
make friends|barátokat szerez|MÉJK FRENDZ|A2|🤝|It's easy to make friends here.
make money|pénzt keres|MÉJK MANI|A2|💰|He makes a lot of money.
make a phone call|telefonál|MÉJK Ö FÓUN KÓL|A2|📞|I need to make a phone call.
make an effort|erőfeszítést tesz|MÉJK ÖN EFERT|B1|💪|Please make an effort.
make progress|halad, fejlődik|MÉJK PRÓUGRESZ|B1|📈|You're making good progress.
make a noise|zajt csap|MÉJK Ö NOJZ|A2|🔊|Don't make a noise!
make sure|meggyőződik|MÉJK SÚR|B1|✔️|Make sure you lock the door.
make an appointment|időpontot kér|MÉJK ÖN EPOJNTMENT|B1|📅|Make an appointment with the dentist.
do homework|leckét ír|DÚ HÓUMVÖRK|A1|📚|Do your homework!
do the housework|házimunkát végez|DÚ DZSÖ HAUSZVÖRK|A2|🧹|I do the housework at weekends.
do business|üzletel|DÚ BIZNISZ|B1|💼|We do business with China.
do your best|megtesz minden tőle telhetőt|DÚ JÓR BESZT|A2|🏅|Just do your best.
do exercise|testmozgást végez|DÚ EKSZERSZÁJZ|A2|🏃|Do exercise every day.
do someone a favour|szívességet tesz|DÚ SZAMVAN Ö FÉJVER|B1|🙏|Can you do me a favour?
do damage|kárt okoz|DÚ DEMIDZS|B2|💥|The storm did a lot of damage.
do research|kutat|DÚ RISZÖRCS|B2|🔬|She's doing research on bees.
take a photo|fényképet készít|TÉJK Ö FÓUTÓU|A1|📸|Can you take a photo of us?
take a break|szünetet tart|TÉJK Ö BRÉJK|A2|☕|Let's take a break.
take a seat|helyet foglal|TÉJK Ö SZÍT|A2|🪑|Please take a seat.
take a shower|lezuhanyozik|TÉJK Ö SAUER|A2|🚿|I take a shower every morning.
take an exam|vizsgázik|TÉJK ÖN IGZEM|A2|📝|I'm taking an exam tomorrow.
take part in|részt vesz|TÉJK PÁRT IN|B1|🙋|Take part in the competition.
take place|megtörténik, zajlik|TÉJK PLÉJSZ|B1|📍|The concert takes place in May.
take care of|gondoskodik|TÉJK KER OV|B1|🤲|Take care of your sister.
take advantage of|kihasznál|TÉJK EDVÁNTIDZS OV|B2|🎯|Take advantage of the sale.
take responsibility|felelősséget vállal|TÉJK RISZPONSZIBILITI|B2|📋|Take responsibility for your actions.
take into account|figyelembe vesz|TÉJK INTU ÖKAUNT|C1|🧮|Take the cost into account.
have a good time|jól érzi magát|HEV Ö GUD TÁJM|A2|🥳|Have a good time at the party!
have breakfast|reggelizik|HEV BREKFESZT|A1|🍳|I have breakfast at seven.
have a look|megnéz|HEV Ö LUK|A2|👀|Have a look at this.
have fun|jól szórakozik|HEV FAN|A1|🎉|Have fun!
have an argument|összevesznek|HEV ÖN ÁRGJUMENT|B1|🗯️|We had an argument.
have a chat|beszélget egyet|HEV Ö CSET|B1|💬|Let's have a chat.
have no idea|fogalma sincs|HEV NÓU ÁJDÍÖ|B1|🤷|I have no idea.
pay attention|figyel|PÉJ ÖTENSÖN|B1|👂|Pay attention, please.
pay a visit|meglátogat|PÉJ Ö VIZIT|B2|🏠|Pay us a visit sometime.
pay a compliment|bókol|PÉJ Ö KOMPLIMENT|B2|💐|He paid me a compliment.
catch a cold|megfázik|KECS Ö KÓULD|A2|🤧|I caught a cold.
catch a bus|elcsípi a buszt|KECS Ö BASZ|A2|🚌|I have to catch a bus.
keep a secret|titkot tart|KÍP Ö SZÍKRIT|B1|🤫|Can you keep a secret?
keep in touch|tartja a kapcsolatot|KÍP IN TACS|B1|📱|Let's keep in touch.
keep calm|nyugodt marad|KÍP KÁM|B1|😌|Keep calm and carry on.
break a promise|megszeg egy ígéretet|BRÉJK Ö PROMISZ|B1|💔|Never break a promise.|keep a promise
keep a promise|megtartja az ígéretét|KÍP Ö PROMISZ|B1|🤞|He always keeps his promises.|break a promise
break the law|megszegi a törvényt|BRÉJK DZSÖ LÓ|B2|⚖️|He broke the law.
break a record|rekordot dönt|BRÉJK Ö REKÓRD|B2|🏅|She broke the world record.
save time|időt spórol|SZÉJV TÁJM|A2|⏱️|Take a taxi to save time.
waste time|időt pazarol|VÉJSZT TÁJM|B1|⌛|Don't waste time.
tell the truth|igazat mond|TEL DZSÖ TRÚSZ|A2|✅|Always tell the truth.|tell a lie
tell a lie|hazudik|TEL Ö LÁJ|B1|🤥|He told a lie.|tell the truth
heavy traffic|erős forgalom|HEVI TREFIK|B1|🚗|There was heavy traffic.
heavy rain|heves eső|HEVI RÉJN|B1|🌧️|Heavy rain is expected.
strong coffee|erős kávé|SZTRONG KOFI|A2|☕|I like strong coffee.|weak coffee
fast food|gyorsétel|FÁSZT FÚD|A2|🍔|Fast food is unhealthy.
highly recommended|nagyon ajánlott|HÁJLI REKÖMENDID|B2|⭐|This book is highly recommended.
deeply sorry|mélységesen sajnálja|DÍPLI SZORI|B2|🙏|I'm deeply sorry.
bitterly disappointed|keservesen csalódott|BITERLI DISZEPOJNTID|C1|😞|She was bitterly disappointed.
fully aware|teljesen tudatában van|FULI ÖVER|C1|🧠|I'm fully aware of the risks.
raise awareness|felhívja a figyelmet|RÉJZ ÖVERNISZ|C1|📢|A campaign to raise awareness of cancer.
meet a deadline|tartja a határidőt|MÍT Ö DEDLÁJN|B2|⏰|We must meet the deadline.
reach an agreement|megállapodásra jut|RÍCS ÖN EGRÍMENT|B2|🤝|They reached an agreement.
draw a conclusion|következtetést von le|DRÓ Ö KÖNKLÚZSÖN|C1|🧩|What conclusion can we draw?
pose a threat|fenyegetést jelent|PÓUZ Ö SZRET|C1|⚠️|Climate change poses a threat to us all.
`;
