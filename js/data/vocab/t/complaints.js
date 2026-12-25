// complaints. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
I'd like to make a complaint.|Panaszt szeretnék tenni.|ÁJD LÁJK TU MÉJK E KOMPLÉJNT|B1|📢|I'd like to make a complaint about my room.
I'm not happy with ...|Nem vagyok elégedett ...-val.|ÁJM NOT HEPI VIDZ|A2|😞|I'm not happy with the service.
It doesn't work.|Nem működik.|IT DAZNT VÖRK|A1|❌|The heating doesn't work.
It's broken.|Elromlott / eltört.|ITSZ BRÓKEN|A2|💔|The TV is broken.
I'd like to speak to the manager.|A vezetővel szeretnék beszélni.|ÁJD LÁJK TU SZPÍK TU DZE MENIDZSER|B1|🧑‍💼|I'd like to speak to the manager, please.
This is unacceptable.|Ez elfogadhatatlan.|DZISZ IZ ANEKSZEPTEBL|B2|🚫|This is unacceptable!
I was promised ...|Azt ígérték, hogy ...|ÁJ VOZ PROMISZT|B2|🤞|I was promised a room with a view.
I've been waiting for an hour.|Egy órája várok.|ÁJV BÍN VÉJTING FOR EN AUER|B1|⏳|I've been waiting for an hour!
What are you going to do about it?|Mit fognak tenni ellene?|VOT ÁR JÚ GÓING TU DÚ EBAUT IT|B2|❓|What are you going to do about it?
I expect a refund.|Visszatérítést várok.|ÁJ IKSZPEKT E RÍFAND|B2|💶|I expect a full refund.
It's not what I ordered.|Nem ezt rendeltem.|ITSZ NOT VOT ÁJ ORDERD|A2|📦|This is not what I ordered.
The item arrived damaged.|A termék sérülten érkezett.|DZI ÁJTEM ERÁJVD DEMIDZSD|B2|📦|The item arrived damaged.
I'd like to return this.|Ezt szeretném visszahozni.|ÁJD LÁJK TU RITÖRN DZISZ|A2|↩️|I'd like to return this jacket.
Could you look into it?|Utánanézne?|KUD JÚ LUK INTU IT|B2|🔍|Could you look into it, please?
I'm sorry to hear that.|Sajnálattal hallom.|ÁJM SZORI TU HÍR DZET|B1|😔|I'm sorry to hear that. Let me help you.
We'll sort it out.|Elintézzük.|VÍL SZORT IT AUT|B2|🛠️|Don't worry, we'll sort it out.
The room is dirty.|Koszos a szoba.|DZE RÚM IZ DÖRTI|A2|🧹|Excuse me, the room is dirty.
The food was cold.|Hideg volt az étel.|DZE FÚD VOZ KÓLD|A2|🥶|The food was cold when it arrived.
It's too noisy.|Túl zajos.|ITSZ TÚ NOJZI|A2|🔊|It's too noisy. I can't sleep.
I was overcharged.|Többet számoltak fel.|ÁJ VOZ ÓVERCSÁRDZSD|B2|💸|I was overcharged by 20 euros.
This is the third time ...|Ez már a harmadik alkalom ...|DZISZ IZ DZE TÖRD TÁJM|B2|3️⃣|This is the third time I've called.
I would like an apology.|Bocsánatkérést szeretnék.|ÁJ VUD LÁJK EN EPOLODZSI|B2|🙇|I would like an apology from the manager.
The staff were rude.|A személyzet udvariatlan volt.|DZE SZTÁF VÖR RÚD|B1|😤|The staff were very rude.
It's not good enough.|Ez nem elég jó.|ITSZ NOT GUD INAF|B1|👎|I'm sorry, but it's not good enough.
The service was very slow.|A kiszolgálás nagyon lassú volt.|DZSE SZÖRVISZ VOZ VERI SZLÓ|A2|🐢|The service was very slow and nobody apologised.
I've been charged twice.|Kétszer vontak le tőlem.|ÁJV BÍN CSÁRDZSD TVÁJSZ|B1|💳|I've been charged twice for the same room.
The heating doesn't work.|Nem működik a fűtés.|DZSE HÍTING DAZNT VÖRK|A2|🥶|The heating doesn't work in our room.
I'd like to cancel my order.|Szeretném lemondani a rendelésemet.|ÁJD LÁJK TU KENSZL MÁJ ÓRDÖ|B1|❌|I'd like to cancel my order, please.
Nobody answered my emails.|Senki nem válaszolt az e-mailjeimre.|NÓBADI ÁNSZÖD MÁJ ÍMÉJLZ|B1|📧|Nobody answered my emails for two weeks.
I demand a full refund.|Teljes visszatérítést követelek.|ÁJ DIMÁND E FUL RÍFAND|B2|💰|I demand a full refund for the cancelled trip.
It's still under guarantee.|Még garanciális.|ITSZ SZTIL ANDÖ GERENTÍ|B1|📜|It's still under guarantee, so it should be free.
The description was misleading.|A leírás félrevezető volt.|DZSE DISZKRIPSN VOZ MISZLÍDING|B2|🤥|The description on the website was misleading.
I'd like to speak to someone in charge.|Egy felelős személlyel szeretnék beszélni.|ÁJD LÁJK TU SZPÍK TU SZAMVAN IN CSÁRDZS|B1|👔|I'd like to speak to someone in charge, please.
I'm writing to complain about ...|Azért írok, hogy panaszt tegyek ... miatt.|ÁJM RÁJTING TU KOMPLÉJN EBAUT|B1|✍️|I'm writing to complain about the noise.
I look forward to hearing from you.|Várom válaszát.|ÁJ LUK FÓRVÖD TU HÍRING FROM JÚ|B1|📬|I look forward to hearing from you soon.
compensation|kártérítés|KOMPENSZÉJSN|B2|💶|We asked for compensation for the delay.
It's too expensive.|Túl drága.|ITSZ TÚ IKSZPENSZIV|A2|💸|It's too expensive for me.
I wish to lodge a formal complaint.|Hivatalos panaszt kívánok tenni.|ÁJ VIS TU LODZS Ö FORMÖL KÖMPLÉJNT|C1|📝|I wish to lodge a formal complaint about the service.
This falls well short of expectations.|Ez messze elmarad a várakozásoktól.|DZISZ FÓLZ VEL SÓRT OV EKSZPEKTÉJSÖNZ|C1|📉|The hotel falls well short of expectations.
I must insist on a full refund.|Ragaszkodom a teljes visszatérítéshez.|ÁJ MASZT INSZISZT ON Ö FUL RÍFAND|C1|💶|I must insist on a full refund.
I'm appalled by the way I was treated.|Felháborít, ahogy velem bántak.|ÁJM ÖPÓLD BÁJ DZÖ VÉJ ÁJ VOZ TRÍTID|C1|😡|I'm appalled by the way I was treated.
I trust this matter will be resolved promptly.|Bízom benne, hogy az ügyet gyorsan rendezik.|ÁJ TRASZT DZISZ METER VIL BÍ RIZOLVD PROMPTLI|C1|⏱️|I trust this matter will be resolved promptly.
Failing that, I'll take legal action.|Ellenkező esetben jogi lépéseket teszek.|FÉJLING DZET ÁJL TÉJK LÍGL EKSÖN|C1|⚖️|Failing that, I'll take legal action.
This is completely unacceptable.|Ez teljességgel elfogadhatatlan.|DZISZ IZ KÖMPLÍTLI ANÖKSZEPTÖBL|C1|🚫|Waiting three weeks is completely unacceptable.
I'd like this escalated.|Szeretném, ha feljebb vinnék az ügyet.|ÁJD LÁJK DZISZ ESZKÖLÉJTID|C1|⬆️|I'd like this escalated to a manager.
I've been fobbed off.|Lerázták.|ÁJV BÍN FOBD OF|C1|🙄|Every time I call, I've been fobbed off.
redress|jóvátétel|RIDRESZ|C1|⚖️|We are seeking redress for the damage.
It's cold.|Hideg.|ITSZ KÓLD|A1|🥶|My soup is cold.
It's dirty.|Piszkos.|ITSZ DÖRTI|A1|🧽|The room is dirty.
There's no hot water.|Nincs meleg víz.|DZERZ NÓ HOT VÓTER|A1|🚿|There's no hot water in my room.
This is wrong.|Ez nem jó.|DZISZ IZ RONG|A1|❌|This is wrong. I want tea, not coffee.
I'm not happy.|Nem vagyok elégedett.|ÁJM NOT HEPI|A1|😠|I'm not happy with my room.
Can I speak to the manager?|Beszélhetnék a vezetővel?|KEN ÁJ SZPÍK TU DZÖ MENIDZSER|A1|🧑‍💼|Can I speak to the manager, please?
It's too hot.|Túl meleg van.|ITSZ TÚ HOT|A1|🥵|My room is too hot.
It's too small.|Túl kicsi.|ITSZ TÚ SZMÓL|A1|📏|This room is too small.
It's very slow.|Nagyon lassú.|ITSZ VERI SZLÓ|A1|🐢|The Wi-Fi is very slow.
The service was terrible.|Borzasztó volt a kiszolgálás.|DZÖ SZÖRVISZ VOZ TERIBL|A2|😠|The service was terrible.
I've been waiting for ages.|Ezer éve várok.|ÁJV BÍN VÉJTING FOR ÉJDZSIZ|B1|⏳|I've been waiting for ages.
This isn't good enough.|Ez nem elég jó.|DZISZ IZNT GUD INAF|B1|👎|I'm sorry, but this isn't good enough.
The bill is wrong.|A számla rossz.|DZÖ BIL IZ RONG|A2|🧾|Excuse me, the bill is wrong.
It's too expensive for what it is.|Túl drága ahhoz képest, ami.|ITSZ TÚ IKSZPENSZIV FOR VOT IT IZ|B1|💸|It's too expensive for what it is.
There's a hair in my soup.|Van egy hajszál a levesemben.|DZERZ Ö HER IN MÁJ SZÚP|A2|🍲|Excuse me, there's a hair in my soup.
The shower doesn't work.|Nem működik a zuhany.|DZÖ SAUER DAZNT VÖRK|A2|🚿|The shower doesn't work.
I want my money back.|Vissza akarom kapni a pénzem.|ÁJ VONT MÁJ MANI BEK|A2|💰|I want my money back.
I'd like to cancel my subscription.|Le szeretném mondani az előfizetésem.|ÁJD LÁJK TU KENSZL MÁJ SZÖBSZKRIPSÖN|B1|❌|I'd like to cancel my subscription.
I'm extremely disappointed.|Rendkívül csalódott vagyok.|ÁJM IKSZTRÍMLI DISZÖPOJNTID|B2|😞|I'm extremely disappointed with the service.
`;
