// phone. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
Hello, this is ...|Halló, ... vagyok.|HELÓ DZISZ IZ|A1|📞|Hello, this is Anna.
Can I speak to ...?|Beszélhetnék ...-val?|KEN ÁJ SZPÍK TU|A2|☎️|Can I speak to Mr Kovács?
Who's calling?|Ki keresi?|HÚZ KÓLING|A2|❓|Who's calling, please?
Hold on, please.|Tartsa, kérem.|HÓLD ON PLÍZ|A2|⏳|Hold on, please. I'll get him.
I'll put you through.|Kapcsolom.|ÁJL PUT JÚ TRÚ|B1|🔀|One moment, I'll put you through.
He's not available.|Nem elérhető.|HÍZ NOT EVÉJLEBL|B1|🚫|Sorry, he's not available right now.
Can I take a message?|Átadjak valamit?|KEN ÁJ TÉJK E MESZIDZS|B1|📝|He's out. Can I take a message?
I'll call you back.|Visszahívlak.|ÁJL KÓL JÚ BEK|A2|🔁|I'm busy, I'll call you back.
You're breaking up.|Szaggat a vonal.|JÚR BRÉJKING AP|B2|📶|Sorry, you're breaking up.
Wrong number.|Rossz számot hívott.|RONG NAMBER|A2|❌|Sorry, wrong number.
leave a message|üzenetet hagy|LÍV E MESZIDZS|A2|📼|Please leave a message after the beep.
hang up|leteszi a telefont|HENG AP|B1|📴|Don't hang up!
pick up|felveszi (telefont)|PIK AP|A2|📲|She didn't pick up.
missed call|nem fogadott hívás|MISZT KÓL|A2|📵|I have three missed calls.
voicemail|hangposta|VOJSZMÉJL|B1|📬|I left a voicemail.
dial|tárcsáz|DÁJEL|B1|🔢|Dial 112.
ring|cseng; felhív|RING|A2|🔔|The phone is ringing.
engaged|foglalt (vonal)|INGÉJDZSD|B1|🚫|The line is engaged.
speaker|kihangosító|SZPÍKER|B1|🔊|Put it on speaker.
Thanks for calling.|Köszönöm a hívást.|TENKSZ FOR KÓLING|A2|🙏|Thanks for calling. Goodbye!
Speaking.|Én vagyok az. (telefonon)|SZPÍKING|B1|📞|Can I speak to Anna? — Speaking.
The line is busy.|Foglalt a vonal.|DZE LÁJN IZ BIZI|B1|🚫|The line is busy, I'll call later.
Could you speak up?|Beszélne hangosabban?|KUD JÚ SZPÍK AP|B1|🔊|Could you speak up, please?
I'm running out of battery.|Mindjárt lemerül a telefonom.|ÁJM RANING AUT OV BETERI|B1|🪫|Sorry, I'm running out of battery.
text|SMS-t ír|TEKSZT|A2|💬|Text me when you arrive.
I'll text you.|Írok SMS-t.|ÁJL TEKSZT JÚ|A2|💬|I'll text you the address.
Can I call you later?|Hívhatlak később?|KEN ÁJ KÓL JÚ LÉJTER|A2|⏰|I'm busy now. Can I call you later?
There's no signal.|Nincs térerő.|DZERZ NÓ SZIGNL|B1|📵|Sorry, there's no signal here.
What's your number?|Mi a számod?|VOTSZ JOR NAMBER|A1|🔢|What's your phone number?
Could you repeat that, please?|Megismételné, kérem?|KUD JÚ RIPÍT DZSET PLÍZ|A2|🔁|Sorry, could you repeat that, please?
Can you spell that?|Betűzné?|KEN JÚ SZPEL DZSET|A2|🔤|Can you spell your surname, please?
I'm calling about ...|... ügyében telefonálok.|ÁJM KÓLING EBAUT|B1|📞|I'm calling about the job advert.
The battery is low.|Lemerülőben van az akku.|DZSE BETÖRI IZ LÓ|A2|🔋|I have to go, the battery is low.
charger|töltő|CSÁRDZSÖ|A2|🔌|Can I borrow your charger?
video call|videóhívás|VIDIÓ KÓL|A2|📹|Let's have a video call on Sunday.
Sorry, I've got another call.|Bocs, másik hívásom van.|SZORI ÁJV GOT ENADZSÖ KÓL|B1|📲|Sorry, I've got another call. Can I ring you back?
Is this a good time to talk?|Most alkalmas beszélni?|IZ DZSISZ E GUD TÁJM TU TÓK|B1|🕐|Hi, is this a good time to talk?
put on speakerphone|kihangosít|PUT ON SZPÍKÖFÓN|B1|🔊|Put me on speakerphone so everyone can hear.
call back|visszahív|KÓL BEK|A2|↩️|I'll call back in ten minutes.
area code|körzetszám|ERIÖ KÓD|B1|☎️|What's the area code for Budapest?
I'll send you a message.|Küldök neked üzenetet.|ÁJL SZEND JÚ E MESZIDZS|A2|💬|I'll send you a message with the address.
Can I put you on hold?|Tarthatom?|KEN ÁJ PUT JU ON HÓLD|B2|⏸️|Can I put you on hold for a moment?
Who's calling, please?|Ki keresi?|HÚZ KÓLING PLÍZ|B2|❓|Who's calling, please?
I think you've got the wrong number.|Szerintem rossz számot hívott.|ÁJ TINK JUV GOT DZÖ RONG NAMBER|B2|🔢|I think you've got the wrong number.
I'm afraid he's not available.|Sajnos nem elérhető.|ÁJM ÖFRÉJD HÍZ NOT ÖVÉJLÖBL|B2|🙅|I'm afraid he's not available. Can I take a message?
Can I leave a message?|Hagyhatok üzenetet?|KEN ÁJ LÍV Ö MESZIDZS|B2|📝|He's out? Can I leave a message?
The line is engaged.|Foglalt a vonal.|DZÖ LÁJN IZ INGÉJDZSD|B2|📵|I tried to call, but the line is engaged.
My battery is about to die.|Mindjárt lemerül a telefonom.|MÁJ BETÖRI IZ ÖBAUT TU DÁJ|B2|🪫|Quick, my battery is about to die!
I've got no signal here.|Nincs térerőm itt.|ÁJV GOT NÓ SZIGNÖL HÍR|B2|📶|I've got no signal here, I'll call you later.
Sorry, I must have dialled the wrong number.|Elnézést, rossz számot tárcsáztam.|SZORI ÁJ MASZT HEV DÁJÖLD DZÖ RONG NAMBER|B2|☎️|Sorry, I must have dialled the wrong number.
I'm afraid you've caught me at a bad time.|Sajnos rosszkor hívsz.|ÁJM ÖFRÉJD JUV KÓT MÍ ET Ö BED TÁJM|C1|⏰|I'm afraid you've caught me at a bad time.
I'll text you the details.|Átküldöm SMS-ben a részleteket.|ÁJL TEKSZT JU DZÖ DÍTÉJLZ|C1|💬|I'll text you the details later.
Let's touch base next week.|Jövő héten beszéljünk.|LETSZ TACS BÉJSZ NEKSZT VÍK|C1|📞|Let's touch base next week.
I'm being cut off.|Megszakad a vonal.|ÁJM BÍING KAT OF|C1|📵|Sorry, I'm being cut off.
I'll be brief.|Rövid leszek.|ÁJL BÍ BRÍF|C1|⏱️|I'll be brief, I know you're busy.
Could you hold the line?|Tartaná a vonalat?|KUD JU HÓLD DZÖ LÁJN|C1|⏸️|Could you hold the line, please?
I'm returning your call.|Visszahívom.|ÁJM RITÖRNING JOR KÓL|C1|📞|Hello, I'm returning your call from this morning.
It went straight to voicemail.|Rögtön a hangposta jelentkezett.|IT VENT SZTRÉJT TU VOJSZMÉJL|C1|📭|I called, but it went straight to voicemail.
screen calls|szűri a hívásokat|SZKRÍN KÓLZ|C1|📱|I always screen calls from unknown numbers.
butt-dial|véletlen hívás (zsebből)|BAT DÁJÖL|C1|🤦|Sorry, that was a butt-dial.
call|hív|KÓL|A1|📞|Call me tonight.
phone|telefon|FÓN|A1|📱|my phone
number|szám|NAMBER|A1|🔢|What's your number?
Hello?|Halló?|HELÓ|A1|📞|Hello? Who is it?
message|üzenet|MESZIDZS|A1|💬|Send me a message.
Bye!|Szia!|BÁJ|A1|👋|OK, bye!
mobile|mobil|MÓBÁJL|A1|📱|my mobile
call me|hívj fel|KÓL MÍ|A1|📞|Call me tonight.
Sorry, you're breaking up.|Bocs, szakadozik a vonal.|SZORI JOR BRÉJKING AP|B2|📶|Sorry, you're breaking up.
I'll call you back later.|Később visszahívlak.|ÁJL KÓL JÚ BEK LÉJTER|A2|🔁|I'm busy, I'll call you back later.
He hung up on me.|Lecsapta a telefont.|HÍ HANG AP ON MÍ|B2|😠|He hung up on me!
`;
