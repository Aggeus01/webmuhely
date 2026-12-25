// hotel. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
I have a reservation.|Foglalásom van.|ÁJ HEV E REZERVÉJSÖN|A2|📋|Good evening, I have a reservation.
under the name ...|... névre|ANDER DZE NÉJM|A2|📛|A room under the name Kovács.
I'd like to book a room.|Szeretnék szobát foglalni.|ÁJD LÁJK TU BUK E RÚM|A2|🛏️|I'd like to book a room for two nights.
single room|egyágyas szoba|SZINGL RÚM|A2|🛏️|A single room, please.
double room|kétszemélyes szoba|DABL RÚM|A2|🛏️|A double room with a sea view.
twin room|kétágyas szoba|TVIN RÚM|B1|🛏️|A twin room for my son and me.
Is breakfast included?|Benne van a reggeli?|IZ BREKFESZT INKLÚDID|A2|🍳|Is breakfast included in the price?
What time is check-out?|Hánykor kell kijelentkezni?|VOT TÁJM IZ CSEK AUT|A2|🕚|What time is check-out?
Can I leave my luggage here?|Itt hagyhatom a csomagomat?|KEN ÁJ LÍV MÁJ LAGIDZS HÍR|B1|🧳|Can I leave my luggage here until 5?
The air conditioning doesn't work.|Nem működik a légkondi.|DZI ER KONDISÖNING DAZNT VÖRK|B1|❄️|Excuse me, the air conditioning doesn't work.
Could I have a wake-up call?|Kérhetnék ébresztést?|KUD ÁJ HEV E VÉJK AP KÓL|B1|⏰|Could I have a wake-up call at 6?
room key|szobakulcs|RÚM KÍ|A2|🔑|I've lost my room key.
reception|recepció|RISZEPSÖN|A2|🛎️|Ask at reception.
lift|lift|LIFT|A1|🛗|Take the lift to the third floor.
room service|szobaszerviz|RÚM SZÖRVISZ|B1|🍽️|Let's order room service.
Do not disturb|Ne zavarjanak|DÚ NOT DISZTÖRB|B1|🚫|Put the "Do not disturb" sign on the door.
fully booked|teltház|FULI BUKT|B2|🈵|Sorry, we're fully booked.
vacancies|szabad szobák|VÉJKENSZIZ|B2|🆓|Do you have any vacancies?
Could you call me a taxi?|Hívna nekem egy taxit?|KUD JÚ KÓL MÍ E TEKSZI|A2|🚕|Could you call me a taxi, please?
The room is very noisy.|Nagyon zajos a szoba.|DZE RÚM IZ VERI NOJZI|B1|🔊|Can I change rooms? The room is very noisy.
key card|kulcskártya|KÍ KÁRD|B1|💳|The key card doesn't work.
minibar|minibár|MINIBÁR|B1|🍫|Did you use the minibar?
sea view|tengerre néző kilátás|SZÍ VJÚ|A2|🌊|A room with a sea view.
late check-out|késői kijelentkezés|LÉJT CSEK AUT|B2|🕐|Can I have a late check-out?
porter|hordár|PORTER|B1|🧳|The porter carried our bags.
half board|félpanzió|HÁF BORD|B2|🍽️|We booked half board.
full board|teljes ellátás|FUL BORD|B2|🍲|Full board includes three meals.
There's no hot water.|Nincs meleg víz.|DZERZ NÓ HOT VÓTER|B1|🚿|Excuse me, there's no hot water.
Could I have an extra towel?|Kaphatnék még egy törölközőt?|KUD ÁJ HEV EN EKSZTRE TAUEL|A2|🧺|Could I have an extra towel, please?
What's the Wi-Fi password?|Mi a wifi jelszó?|VOTSZ DZE VÁJFÁJ PÁSZVÖRD|A2|📶|What's the Wi-Fi password?
Could I see the room first?|Megnézhetném előbb a szobát?|KUD ÁJ SZÍ DZSE RÚM FÖRSZT|B1|👀|Could I see the room first, please?
Is there a safe in the room?|Van széf a szobában?|IZ DZSER E SZÉJF IN DZSE RÚM|A2|🔐|Is there a safe in the room for my passport?
How much is it per night?|Mennyibe kerül egy éjszaka?|HAU MACS IZ IT PÖR NÁJT|A2|💶|How much is it per night with breakfast?
I'd like to extend my stay.|Szeretném meghosszabbítani a tartózkodásomat.|ÁJD LÁJK TU IKSZTEND MÁJ SZTÉJ|B1|📅|I'd like to extend my stay by two nights.
The shower isn't working.|Nem működik a zuhany.|DZSE SAUÖ IZNT VÖRKING|A2|🚿|The shower isn't working in room 12.
Could you change the towels?|Kicserélnék a törölközőket?|KUD JÚ CSÉJNDZS DZSE TAUÖLZ|A2|🧺|Could you change the towels, please?
Where is breakfast served?|Hol van a reggeli?|VER IZ BREKFESZT SZÖRVD|A2|🍳|Where is breakfast served, and when?
deposit|kaució, előleg|DIPOZIT|B1|💳|We need a deposit of fifty euros.
cot|kiságy|KOT|B1|🛏️|Could we have a cot for the baby?
balcony|erkély|BELKÖNI|A2|🌅|Our room has a balcony with a sea view.
I'd like to check out.|Szeretnék kijelentkezni.|ÁJD LÁJK TU CSEK AUT|A2|🧳|Good morning, I'd like to check out.
Can I pay the bill now?|Kifizethetem most a számlát?|KEN ÁJ PÉJ DZSE BIL NAU|A2|💳|Can I pay the bill now? We leave early.
amenities|szolgáltatások, felszereltség|ÖMÍNITIZ|B2|🛎️|The hotel has excellent amenities.
concierge|portás, concierge|KONSZIERZS|B2|🛎️|Ask the concierge to book a taxi.
housekeeping|takarítószolgálat|HAUSZKÍPING|B2|🧹|Housekeeping cleaned the room.
suite|lakosztály|SZVÍT|B2|🛏️|They stayed in the honeymoon suite.
complimentary|ingyenes|KOMPLIMENTÖRI|B2|🎁|There's complimentary breakfast.
turndown service|esti ágyazás|TÖRNDAUN SZÖRVISZ|C1|🛏️|The hotel offers a turndown service.
bellhop|londiner|BELHOP|C1|🧳|The bellhop carried our bags.
boutique hotel|butikhotel|BÚTÍK HÓTEL|C1|🏨|We stayed in a small boutique hotel.
occupancy|kihasználtság|OKJUPÖNSZI|C1|📊|The hotel has 90% occupancy.
upmarket|előkelő|APMÁRKIT|C1|💎|an upmarket hotel
penthouse|tetőtéri lakosztály|PENTHAUSZ|C1|🌆|They booked the penthouse suite.
overbook|túlfoglal|ÓVERBUK|C1|📅|The hotel had overbooked.
sumptuous|pazar|SZAMPCSUÖSZ|C1|✨|a sumptuous breakfast buffet
valet|parkolóinas|VELÉJ|C1|🚗|Valet parking is available.
no-show|meg nem jelenés|NÓ SÓ|C1|🚫|They charge a fee for no-shows.
room|szoba|RÚM|A1|🛏️|a double room
key|kulcs|KÍ|A1|🔑|Here is your key.
bed|ágy|BED|A1|🛏️|a big bed
breakfast|reggeli|BREKFÖSZT|A1|🍳|Breakfast is at eight.
night|éjszaka|NÁJT|A1|🌙|for two nights
shower|zuhany|SAUER|A1|🚿|The shower is hot.
towel|törölköző|TAUÖL|A1|🏖️|a clean towel
TV|tévé|TÍ VÍ|A1|📺|The TV doesn't work.
door|ajtó|DOR|A1|🚪|Close the door.
receptionist|recepciós|RISZEPSÖNISZT|A2|🛎️|Ask the receptionist.
bellboy|londiner|BELBOJ|B2|🧳|The bellboy took our bags.
chambermaid|szobalány|CSÉJMBERMÉJD|B2|🧹|The chambermaid cleaned the room.
safe|széf|SZÉJF|A2|🔒|Put your passport in the safe.
wake-up call|ébresztés|VÉJK AP KÓL|B1|⏰|a wake-up call at six
check in|bejelentkezik|CSEK IN|A2|🏨|We checked in at three.
check out|kijelentkezik|CSEK AUT|A2|🚪|Check out is at eleven.
family room|családi szoba|FEMILI RÚM|A2|👨‍👩‍👧|a family room for four
lobby|előcsarnok|LOBI|B1|🏨|Meet me in the lobby.
buffet breakfast|svédasztalos reggeli|BUFÉJ BREKFÖSZT|A2|🥐|a buffet breakfast
vacancy|szabad szoba|VÉJKÖNSZI|B2|🛏️|Do you have any vacancies?
no vacancies|nincs szabad szoba|NÓ VÉJKÖNSZIZ|B2|🚫|The sign said no vacancies.
cancellation policy|lemondási feltételek|KENSZÖLÉJSÖN POLISZI|B2|📜|What's the cancellation policy?
bathrobe|fürdőköpeny|BÁTHRÓB|A2|🥋|a white bathrobe
hairdryer|hajszárító|HERDRÁJER|A2|💨|Is there a hairdryer?
luggage storage|csomagmegőrző|LAGIDZS SZTORIDZS|B1|🧳|Is there luggage storage?
rooftop bar|tetőbár|RÚFTOP BÁR|B1|🍸|drinks at the rooftop bar
star rating|csillagbesorolás|SZTÁR RÉJTING|B1|⭐|a four-star rating
overbooking|túlfoglalás|ÓVERBUKING|C1|📕|They had problems with overbooking.
tourist tax|idegenforgalmi adó|TURISZT TEKSZ|B1|💶|The tourist tax is extra.
I have a reservation under the name Kovács.|Kovács névre foglaltam.|ÁJ HEV Ö REZERVÉJSÖN ANDER DZSÖ NÉJM KOVÁCS|A2|🏨|I have a reservation under the name Kovács.
The air conditioning isn't working.|Nem működik a légkondi.|DZSI ER KÖNDISÖNING IZNT VÖRKING|B1|❄️|The air conditioning isn't working.
Could I have a wake-up call at six?|Kérhetnék ébresztést hatra?|KUD ÁJ HEV Ö VÉJK AP KÓL ET SZIKSZ|B1|⏰|Could I have a wake-up call at six?
Can you recommend a good restaurant nearby?|Tudna ajánlani egy jó éttermet a közelben?|KEN JÚ REKÖMEND Ö GUD RESZTRONT NÍRBÁJ|B1|🍽️|Can you recommend a good restaurant nearby?
`;
