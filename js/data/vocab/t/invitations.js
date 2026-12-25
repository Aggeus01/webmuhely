// invitations. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
Are you free on ...?|Ráérsz ...-n?|ÁR JÚ FRÍ ON|A2|📅|Are you free on Saturday?
Would you like to come?|Lenne kedved eljönni?|VUD JÚ LÁJK TU KAM|A2|🎉|We're having a party. Would you like to come?
How about ...?|Mit szólnál ...-hoz?|HAU EBAUT|A2|💡|How about a film tonight?
Let's meet at ...|Találkozzunk ...-kor.|LETSZ MÍT ET|A1|🕖|Let's meet at seven.
I'd love to!|Nagyon szívesen!|ÁJD LAV TU|A2|😍|Dinner on Friday? I'd love to!
Sorry, I can't make it.|Sajnos nem tudok eljönni.|SZORI ÁJ KÁNT MÉJK IT|B1|😕|Sorry, I can't make it on Sunday.
Maybe another time.|Talán máskor.|MÉJBI ENADZER TÁJM|A2|🔜|I'm busy tonight. Maybe another time.
What time suits you?|Mikor jó neked?|VOT TÁJM SZÚTSZ JÚ|B1|🕒|What time suits you best?
Shall we say ...?|Mondjuk ...?|SÁL VÍ SZÉJ|B1|🤝|Shall we say eight o'clock?
I'll pick you up.|Érted megyek.|ÁJL PIK JÚ AP|A2|🚗|I'll pick you up at seven.
Count me in!|Benne vagyok!|KAUNT MÍ IN|B2|🙌|A trip to the lake? Count me in!
Something's come up.|Közbejött valami.|SZAMTINGZ KAM AP|B2|⚠️|I'm sorry, something's come up.
Can we reschedule?|Áttehetjük másik időpontra?|KEN VÍ RÍSEDJÚL|B2|🔁|Can we reschedule for next week?
It's a date!|Megbeszéltük!|ITSZ E DÉJT|B1|✅|Friday at eight? It's a date!
Bring a friend.|Hozz magaddal egy barátot.|BRING E FREND|A2|👫|Bring a friend if you want.
Do you fancy ...?|Lenne kedved ...?|DÚ JÚ FENSZI|B1|😋|Do you fancy a coffee?
Why don't we ...?|Miért ne ...?|VÁJ DÓNT VÍ|A2|💡|Why don't we go to the beach?
I'm afraid I'm busy.|Sajnos elfoglalt vagyok.|ÁJM EFRÉJD ÁJM BIZI|B1|😕|I'm afraid I'm busy on Friday.
That sounds lovely.|Nagyon jól hangzik.|DZET SZAUNDZ LAVLI|A2|🌸|A picnic? That sounds lovely.
Where shall we meet?|Hol találkozzunk?|VER SÁL VÍ MÍT|A2|📍|Where shall we meet?
Thanks for inviting me.|Köszönöm a meghívást.|TENKSZ FOR INVÁJTING MÍ|A2|🙏|Thanks for inviting me!
RSVP|kérjük, jelezzen vissza|ÁR ESZ VÍ PÍ|C1|📩|Please RSVP by Friday.
I'm having a party.|Bulit tartok.|ÁJM HEVING E PÁRTI|A2|🎉|I'm having a party on Saturday.
Are you coming?|Jössz?|ÁR JÚ KAMING|A1|❓|We're going to the cinema. Are you coming?
I'll be there.|Ott leszek.|ÁJL BÍ DZER|A2|✅|Seven o'clock? I'll be there.
Let's say Friday.|Mondjuk péntek.|LETSZ SZÉJ FRÁJDÉJ|B1|📅|Let's say Friday at six.
Some other time, maybe.|Talán máskor.|SZAM ADZER TÁJM MÉJBI|B1|🔜|Sorry, I can't. Some other time, maybe.
It would be my pleasure.|Megtiszteltetés lenne.|IT VUD BÍ MÁJ PLEZSER|B2|🌹|It would be my pleasure to come.
Would you like to join us?|Csatlakoznál hozzánk?|VUD JÚ LÁJK TU DZSOJN ASZ|A2|🙋|We're going for a pizza. Would you like to join us?
What are you up to this weekend?|Mit csinálsz a hétvégén?|VOT Á JÚ AP TU DZSISZ VÍKEND|B1|📅|What are you up to this weekend?
I'd love to, but ...|Nagyon szívesen, de ...|ÁJD LAV TU BAT|A2|😊|I'd love to, but I'm working on Saturday.
Let me check my diary.|Hadd nézzem meg a naptáramat.|LET MÍ CSEK MÁJ DÁJERI|B1|📒|Let me check my diary and I'll tell you.
You're very welcome to come.|Nagyon szívesen látunk.|JÚR VERI VELKAM TU KAM|B1|🤗|You're very welcome to come with your family.
Dress code: smart casual|Öltözet: elegáns hétköznapi|DRESZ KÓD SZMÁRT KEZSUÖL|B2|👔|The invitation says dress code: smart casual.
It's my treat.|Én fizetek. / Meghívlak.|ITSZ MÁJ TRÍT|B1|💳|Put your wallet away, it's my treat.
Shall I bring anything?|Vigyek valamit?|SEL ÁJ BRING ENISZING|A2|🍰|Thanks for inviting me. Shall I bring anything?
I'm looking forward to it.|Már nagyon várom.|ÁJM LUKING FÓRVÖD TU IT|B1|🤩|See you on Friday, I'm looking forward to it.
Let's grab a coffee sometime.|Igyunk meg egyszer egy kávét.|LETSZ GREB E KOFI SZAMTÁJM|B1|☕|It was nice to meet you. Let's grab a coffee sometime.
I'll have to check with my partner.|Meg kell beszélnem a párommal.|ÁJL HEV TU CSEK VIDZS MÁJ PÁRTNÖ|B1|💑|I'll have to check with my partner first.
housewarming party|házavató buli|HAUSZVÓRMING PÁRTI|B2|🏠|We're having a housewarming party on Saturday.
I'd be delighted to come.|Nagy örömmel jövök.|ÁJD BÍ DILÁJTID TU KAM|B2|😊|Thank you, I'd be delighted to come.
I'm afraid I have a prior engagement.|Sajnos már van programom.|ÁJM ÖFRÉJD ÁJ HEV Ö PRÁJER INGÉJDZSMÖNT|B2|📅|I'm afraid I have a prior engagement that evening.
Can I take a rain check?|Halaszthatjuk máskorra?|KEN ÁJ TÉJK Ö RÉJN CSEK|B2|🌧️|I'm busy tonight. Can I take a rain check?
plus-one|kísérő (meghívón)|PLASZ VAN|B2|➕|Can I bring a plus-one?
We request the pleasure of your company.|Szeretettel várjuk.|VÍ RIKVESZT DZÖ PLEZSER OV JOR KAMPÖNI|C1|💌|We request the pleasure of your company at our wedding.
I'm afraid I'll have to decline.|Sajnos le kell mondanom.|ÁJM ÖFRÉJD ÁJL HEV TU DIKLÁJN|C1|🙅|Thank you, but I'm afraid I'll have to decline.
I wouldn't miss it for the world.|A világért sem hagynám ki.|ÁJ VUDNT MISZ IT FOR DZÖ VÖRLD|C1|🌍|Your birthday? I wouldn't miss it for the world.
Dress code: black tie.|Öltözet: szmoking.|DRESZ KÓD BLEK TÁJ|C1|🤵|The invitation says "Dress code: black tie".
Regrets only.|Csak lemondás esetén jelezzen.|RIGRETSZ ÓNLI|C1|📩|The invitation says "Regrets only".
Do drop by if you're in the area.|Ugorj be, ha a környéken jársz.|DU DROP BÁJ IF JUR IN DZI ERIÖ|C1|🏠|Do drop by if you're in the area.
It's a bit of a do.|Elég nagyszabású esemény.|ITSZ Ö BIT OV Ö DÚ|C1|🎉|Wear something nice, it's a bit of a do.
I'd be honoured to attend.|Megtisztelő lenne részt vennem.|ÁJD BÍ ONERD TU ÖTEND|C1|🎖️|Thank you, I'd be honoured to attend.
I regret that I'm unable to attend.|Sajnálom, de nem tudok részt venni.|ÁJ RIGRET DZET ÁJM ANÉJBL TU ÖTEND|C1|😔|I regret that I'm unable to attend.
Come to my party!|Gyere el a bulimra!|KAM TU MÁJ PÁRTI|A1|🎉|Come to my party on Saturday!
Yes, please!|Igen, köszönöm!|JESZ PLÍZ|A1|👍|Do you want to come? – Yes, please!
Sorry, I can't.|Bocs, nem tudok.|SZORI ÁJ KÁNT|A1|😔|Sorry, I can't. I'm busy.
Thank you!|Köszönöm!|THENK JU|A1|🙏|Thank you! I'd love to come.
What time?|Hánykor?|VOT TÁJM|A1|🕗|A party? What time?
Where is it?|Hol lesz?|VER IZ IT|A1|📍|Where is it?
See you there!|Ott találkozunk!|SZÍ JU DZER|A1|👋|OK, see you there!
Can I bring a friend?|Hozhatok egy barátot?|KEN ÁJ BRING Ö FREND|A1|👫|Can I bring a friend?
You're invited!|Meghívunk!|JUR INVÁJTID|A2|💌|You're invited to my birthday party!
Save the date!|Jegyezd fel a dátumot!|SZÉJV DZÖ DÉJT|B1|📅|Save the date: 12 June!
Please RSVP by ...|Kérjük, jelezz vissza ...ig|PLÍZ ÁR ESZ VÍ PÍ BÁJ|B2|✉️|Please RSVP by Friday.
I'll be there!|Ott leszek!|ÁJL BÍ DZER|A2|👍|Saturday at eight? I'll be there!
`;
