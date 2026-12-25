// Tematikus szokincs A1-C2. A temak listaja itt van, a szavak temankent kulon fajlban (js/data/vocab/t/<id>.js),
// es csak akkor toltodnek be, amikor valaki megnyitja a temat (igy az oldal gyors marad).
// Sor formatum a temafajlokban:  angol | magyar | magyaros kiejtes | szint | emoji | peldamondat | ellentet
// (az utolso harom elhagyhato). Uj tema: ide egy sor + egy fajl a t/ mappaba, majd `node js/data/vocab/count.mjs`.
import { COUNTS, PLAY } from './counts.js';

// C2: ritka, anyanyelvi es szakmai szavak. Csak akkor jelenik meg, ha mar van hozza szo.
const ALL_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const VOCAB_LEVELS = ALL_LEVELS.filter(l => Object.values(COUNTS).some(c => c[l]));

export const VOCAB_GROUPS = [
    { group: 'Emberek és mindennapok', items: [
        { id: 'people', name: 'Család és emberek', emoji: '👨‍👩‍👧' },
        { id: 'ageing', name: 'Időskor, generációk', emoji: '👵' },
        { id: 'parenting', name: 'Gyereknevelés', emoji: '👨‍👩‍👧' },
        { id: 'kids', name: 'Gyerekek, játékok', emoji: '🧸' },
        { id: 'body', name: 'Test', emoji: '🖐️' },
        { id: 'bodyreact', name: 'Testi reakciók (blush, yawn)', emoji: '😳' },
        { id: 'movement', name: 'Mozgás, testhelyzet', emoji: '🧎' },
        { id: 'gestures', name: 'Mozdulatok, testbeszéd', emoji: '🤷' },
        { id: 'mind', name: 'Gondolkodás, emlékezet', emoji: '💭' },
        { id: 'health', name: 'Egészség, orvos', emoji: '🩺' },
        { id: 'lifestyle', name: 'Egészséges életmód', emoji: '🥗' },
        { id: 'feelings', name: 'Érzések, jellem', emoji: '😊' },
        { id: 'feelphr', name: 'Érzések kifejezése (mondatok)', emoji: '😤' },
        { id: 'daily', name: 'Napi rutin, gyakori igék', emoji: '🔁' },
        { id: 'weekend', name: 'Hétvége, szabadidő', emoji: '🎉' },
        { id: 'clothes', name: 'Ruhák, kiegészítők', emoji: '👕' },
        { id: 'fashion', name: 'Divat', emoji: '👗' },
        { id: 'beauty', name: 'Szépségápolás, haj, smink', emoji: '💄' },
        { id: 'toiletries', name: 'Tisztálkodás, piperecikkek', emoji: '🧴' },
        { id: 'hairdresser', name: 'Fodrásznál (mondatok)', emoji: '💇' },
        { id: 'home', name: 'Otthon, lakás', emoji: '🏠' },
        { id: 'moving', name: 'Költözés, albérlet', emoji: '🚚' },
        { id: 'neighbours', name: 'Szomszédok (mondatok)', emoji: '🏘️' },
        { id: 'talk', name: 'Beszélgetés, köszönés', emoji: '💬' },
        { id: 'introductions', name: 'Bemutatkozás (mondatok)', emoji: '👋' },
        { id: 'questions', name: 'Alapkérdések (mondatok)', emoji: '❓' },
        { id: 'likes', name: 'Mit szeretek, mit nem', emoji: '❤️' },
        { id: 'phone', name: 'Telefonálás fordulatai', emoji: '☎️' },
        { id: 'restaurant', name: 'Étteremben, kávézóban (mondatok)', emoji: '🍽️' },
        { id: 'doctor', name: 'Orvosnál, gyógyszertárban (mondatok)', emoji: '🩺' },
        { id: 'pharmacy', name: 'Patikában (mondatok)', emoji: '💊' },
        { id: 'hotel', name: 'Szállodában (mondatok)', emoji: '🏨' },
        { id: 'inshop', name: 'Boltban (mondatok)', emoji: '🛍️' },
        { id: 'supermarket', name: 'Szupermarketben', emoji: '🛒' },
        { id: 'onlineshop', name: 'Online vásárlás', emoji: '📦' },
        { id: 'directions', name: 'Útbaigazítás (mondatok)', emoji: '🧭' },
        { id: 'airport', name: 'Reptéren (mondatok)', emoji: '🛫' },
        { id: 'train', name: 'Vonaton, pályaudvaron', emoji: '🚆' },
        { id: 'interview', name: 'Állásinterjú (mondatok)', emoji: '🤝' },
        { id: 'opinions', name: 'Vélemény, vita (mondatok)', emoji: '🗣️' },
        { id: 'advice', name: 'Tanácsadás (mondatok)', emoji: '💡' },
        { id: 'smalltalk', name: 'Ismerkedés, small talk (mondatok)', emoji: '☕' },
        { id: 'invitations', name: 'Meghívás, megbeszélés (mondatok)', emoji: '📅' },
        { id: 'hosting', name: 'Vendégség, vendéglátás (mondatok)', emoji: '🏡' },
        { id: 'apologies', name: 'Bocsánatkérés, köszönet (mondatok)', emoji: '🙏' },
        { id: 'comfort', name: 'Vigasztalás, bátorítás', emoji: '🤗' },
        { id: 'requests', name: 'Kérés, felajánlás (mondatok)', emoji: '🙏' },
        { id: 'permission', name: 'Engedélykérés (mondatok)', emoji: '🚪' },
        { id: 'reactions', name: 'Reakciók (Really? No way!)', emoji: '😮' },
        { id: 'fillers', name: 'Töltelékszavak, időnyerés', emoji: '🤔' },
        { id: 'relationships', name: 'Kapcsolatok, szerelem, barátság', emoji: '💞' },
        { id: 'personality', name: 'Személyiség, jellem', emoji: '🧠' },
    ] },
    { group: 'Étel és vásárlás', items: [
        { id: 'food', name: 'Ételek, gyümölcs, zöldség', emoji: '🍎' },
        { id: 'kitchen', name: 'Konyha, főzés, étterem', emoji: '🍳' },
        { id: 'recipe', name: 'Recept, főzési utasítások', emoji: '🧑‍🍳' },
        { id: 'shopping', name: 'Vásárlás, pénz', emoji: '🛒' },
        { id: 'market', name: 'Piacon', emoji: '🍅' },
        { id: 'money', name: 'Bank, pénzügyek', emoji: '🏦' },
        { id: 'insurance', name: 'Biztosítás', emoji: '🛡️' },
        { id: 'bankpost', name: 'Bankban, postán', emoji: '📮' },
        { id: 'payments', name: 'Fizetés (mondatok)', emoji: '💳' },
    ] },
    { group: 'Természet', items: [
        { id: 'animals', name: 'Állatok', emoji: '🐾' },
        { id: 'pets', name: 'Háziállatok, gondozás', emoji: '🐕' },
        { id: 'nature', name: 'Természet, táj', emoji: '🌳' },
        { id: 'farm', name: 'Farm, mezőgazdaság', emoji: '🚜' },
        { id: 'camping', name: 'Kemping, túrázás', emoji: '⛺' },
        { id: 'sea', name: 'Tenger, hajózás, vízi élet', emoji: '⚓' },
        { id: 'beach', name: 'Strandon, tengerparton', emoji: '🏖️' },
        { id: 'garden', name: 'Kert, mezőgazdaság', emoji: '🌻' },
        { id: 'space', name: 'Világűr, csillagászat', emoji: '🚀' },
        { id: 'weather', name: 'Időjárás, évszakok', emoji: '🌦️' },
        { id: 'winter', name: 'Tél, téli sportok', emoji: '⛷️' },
        { id: 'disasters', name: 'Természeti katasztrófák', emoji: '🌪️' },
        { id: 'weatherphr', name: 'Időjárás (mondatok)', emoji: '🌦️' },
    ] },
    { group: 'Város, utazás', items: [
        { id: 'city', name: 'Város, épületek', emoji: '🏙️' },
        { id: 'citycountry', name: 'Város vagy vidék', emoji: '🏘️' },
        { id: 'signs', name: 'Feliratok, táblák', emoji: '🪧' },
        { id: 'transport', name: 'Közlekedés', emoji: '🚌' },
        { id: 'driving', name: 'Autózás, vezetés', emoji: '🚗' },
        { id: 'carrental', name: 'Autóbérlés (mondatok)', emoji: '🔑' },
        { id: 'cycling', name: 'Biciklizés', emoji: '🚲' },
        { id: 'garage', name: 'Autószerelőnél (mondatok)', emoji: '🔧' },
        { id: 'travel', name: 'Utazás, szállás', emoji: '✈️' },
        { id: 'tourism', name: 'Turizmus', emoji: '🗽' },
        { id: 'holidayplan', name: 'Nyaralás tervezése', emoji: '🧳' },
        { id: 'countries', name: 'Országok, nyelvek', emoji: '🌍' },
        { id: 'hungary', name: 'Magyarország angolul', emoji: '🇭🇺' },
        { id: 'ukculture', name: 'Brit szokások, kultúra', emoji: '🇬🇧' },
        { id: 'geography', name: 'Földrajz, térkép, domborzat', emoji: '🗺️' },
        { id: 'emergency', name: 'Vészhelyzet, baleset, segítség', emoji: '🚑' },
        { id: 'injuries', name: 'Sérülések', emoji: '🤕' },
    ] },
    { group: 'Tanulás, munka, szabadidő', items: [
        { id: 'school', name: 'Iskola, tanulás', emoji: '🎒' },
        { id: 'highered', name: 'Egyetem, felsőoktatás', emoji: '🎓' },
        { id: 'classroom', name: 'Az órán (mondatok)', emoji: '🧑‍🏫' },
        { id: 'schoollife', name: 'Iskolai élet', emoji: '🏫' },
        { id: 'stationery', name: 'Írószerek, iskolaszerek', emoji: '✏️' },
        { id: 'study', name: 'Tanulási technikák, vizsgázás', emoji: '📝' },
        { id: 'work', name: 'Munka, foglalkozások', emoji: '💼' },
        { id: 'worklife', name: 'Munka és magánélet', emoji: '⚖️' },
        { id: 'office', name: 'Iroda, irodaszerek', emoji: '📎' },
        { id: 'tech', name: 'Technika, internet', emoji: '💻' },
        { id: 'computer', name: 'Számítógép-használat', emoji: '⌨️' },
        { id: 'privacy', name: 'Adatvédelem, MI, online biztonság', emoji: '🔒' },
        { id: 'techhelp', name: 'Számítógépes gondok (mondatok)', emoji: '🖥️' },
        { id: 'social', name: 'Közösségi média, online élet', emoji: '📱' },
        { id: 'gym', name: 'Edzőterem, fitnesz', emoji: '🏋️' },
        { id: 'sport', name: 'Sport', emoji: '⚽' },
        { id: 'olympics', name: 'Olimpia, versenyek', emoji: '🏅' },
        { id: 'hobbies', name: 'Szabadidő, hobbi, kultúra', emoji: '🎸' },
        { id: 'photography', name: 'Fotózás', emoji: '📷' },
        { id: 'gaming', name: 'Játékok, videójáték', emoji: '🎮' },
        { id: 'music', name: 'Zene, hangszerek', emoji: '🎵' },
        { id: 'festival', name: 'Fesztivál, koncert', emoji: '🎪' },
        { id: 'cinema', name: 'Film, mozi, sorozat', emoji: '🎬' },
        { id: 'tickets', name: 'Jegyvásárlás (mondatok)', emoji: '🎟️' },
    ] },
    { group: 'Társadalom és világ', items: [
        { id: 'media', name: 'Média, hírek', emoji: '📰' },
        { id: 'celebrity', name: 'Hírességek, hírnév', emoji: '⭐' },
        { id: 'advertising', name: 'Reklám, fogyasztás', emoji: '📢' },
        { id: 'politics', name: 'Politika, társadalom', emoji: '🏛️' },
        { id: 'rights', name: 'Jogok, tiltakozás', emoji: '✊' },
        { id: 'socialissues', name: 'Társadalmi problémák', emoji: '⚖️' },
        { id: 'migration', name: 'Migráció, külföldön élni', emoji: '🧳' },
        { id: 'crime', name: 'Jog, bűnözés', emoji: '⚖️' },
        { id: 'police', name: 'Rendőrségen (mondatok)', emoji: '🚓' },
        { id: 'officeadmin', name: 'Ügyintézés, hivatalok', emoji: '🗂️' },
        { id: 'military', name: 'Hadsereg, honvédelem', emoji: '🪖' },
        { id: 'beliefs', name: 'Hit, vallás, filozófia', emoji: '🕊️' },
        { id: 'science', name: 'Tudomány, kutatás', emoji: '🔬' },
        { id: 'academic', name: 'Akadémiai szókincs (B2–C1)', emoji: '🎓' },
        { id: 'c1verbs', name: 'C1 igék', emoji: '🚀' },
        { id: 'c1adj', name: 'C1 melléknevek', emoji: '💎' },
        { id: 'register', name: 'Közvetlen és hivatalos szavak', emoji: '🎩' },
        { id: 'synonyms', name: 'Rokon értelmű szavak', emoji: '🔁' },
        { id: 'c1nouns', name: 'C1 főnevek', emoji: '📘' },
        { id: 'intensifiers', name: 'Erősítő szókapcsolatok (deeply concerned)', emoji: '🔊' },
        { id: 'phrasalc1', name: 'C1 vonzatos igék', emoji: '🧗' },
        { id: 'connectorsc1', name: 'C1 kötőszavak (nevertheless, hence)', emoji: '🔗' },
        { id: 'economy', name: 'Gazdaság, üzlet', emoji: '📈' },
        { id: 'trends', name: 'Grafikonok, trendek leírása', emoji: '📊' },
        { id: 'history', name: 'Történelem, háború, béke', emoji: '🏰' },
        { id: 'arts', name: 'Művészet, irodalom', emoji: '🎭' },
        { id: 'museum', name: 'Múzeum, kiállítás', emoji: '🏛️' },
        { id: 'books', name: 'Könyvek, olvasás', emoji: '📚' },
        { id: 'fantasy', name: 'Mesék, fantasy', emoji: '🐉' },
        { id: 'horror', name: 'Horror, rejtély', emoji: '👻' },
        { id: 'detective', name: 'Krimi, nyomozás', emoji: '🕵️' },
        { id: 'scifi', name: 'Sci-fi', emoji: '🚀' },
        { id: 'romance', name: 'Romantika, szerelem', emoji: '💘' },
        { id: 'drama', name: 'Dráma, családi titkok', emoji: '🎭' },
        { id: 'adventure', name: 'Kaland', emoji: '🏴‍☠️' },
        { id: 'thriller', name: 'Thriller, kémtörténet', emoji: '🕶️' },
        { id: 'wealth', name: 'Gazdagság, luxus', emoji: '🤑' },
        { id: 'celebrations', name: 'Ünnepek, szokások, vallás', emoji: '🎄' },
        { id: 'charity', name: 'Jótékonyság, önkéntesség', emoji: '❤️' },
        { id: 'wedding', name: 'Esküvő, családi események', emoji: '💒' },
        { id: 'environment', name: 'Környezetvédelem, energia', emoji: '♻️' },
        { id: 'energy', name: 'Energia, áram', emoji: '⚡' },
    ] },
    { group: 'Nyelvi építőkockák', items: [
        { id: 'phrasal', name: 'Phrasal verbs (igei szerkezetek)', emoji: '🧱' },
        { id: 'linking', name: 'Kötőszavak, szövegépítés', emoji: '🔗' },
        { id: 'storytelling', name: 'Mesélés, történetmondás', emoji: '📖' },
        { id: 'debate', name: 'Érvelés, esszé', emoji: '⚖️' },
        { id: 'idioms', name: 'Szólások, kifejezések', emoji: '💡' },
        { id: 'animalidioms', name: 'Állatos szólások', emoji: '🐒' },
        { id: 'bodyidioms', name: 'Testrészes szólások', emoji: '👀' },
        { id: 'foodidioms', name: 'Ételes szólások', emoji: '🍰' },
        { id: 'colouridioms', name: 'Színes és időjárásos szólások', emoji: '🌈' },
        { id: 'verbs', name: 'Gyakori igék', emoji: '🏃' },
        { id: 'collocations', name: 'Szókapcsolatok (make/do/take…)', emoji: '🧲' },
        { id: 'preps', name: 'Elöljárós kifejezések', emoji: '📍' },
        { id: 'depprep', name: 'Vonzatok (melléknév/ige + elöljáró)', emoji: '🧷' },
        { id: 'verbpatterns', name: 'Igevonzatok (-ing / to)', emoji: '🔀' },
        { id: 'binomials', name: 'Szópárok (salt and pepper)', emoji: '👯' },
        { id: 'nounsphr', name: 'Összetett főnevek (breakdown, outcome)', emoji: '🧱' },
        { id: 'letters', name: 'Levélírás, vizsgafordulatok', emoji: '✉️' },
        { id: 'falsefriends', name: 'Hamis barátok (magyaroknak)', emoji: '🪤' },
        { id: 'confusing', name: 'Gyakran összekevert szavak', emoji: '🔀' },
        { id: 'britam', name: 'Brit és amerikai angol', emoji: '🇬🇧' },
        { id: 'business', name: 'Üzleti angol', emoji: '📈' },
        { id: 'meetings', name: 'Megbeszélések (mondatok)', emoji: '👥' },
        { id: 'presentations', name: 'Prezentáció (mondatok)', emoji: '🎤' },
        { id: 'negotiation', name: 'Tárgyalás, alku', emoji: '🤝' },
        { id: 'timemgmt', name: 'Időbeosztás, határidők', emoji: '⏳' },
        { id: 'wordfamilies', name: 'Szócsaládok (decide, decision…)', emoji: '🌳' },
        { id: 'prefixes', name: 'Előképzők, utóképzők (un-, -ful…)', emoji: '🧬' },
        { id: 'emails', name: 'E-mail fordulatok', emoji: '📧' },
        { id: 'oralexam', name: 'Szóbeli vizsga: képleírás, összehasonlítás', emoji: '🖼️' },
        { id: 'complaints', name: 'Panasz, reklamáció (mondatok)', emoji: '😠' },
        { id: 'customerservice', name: 'Ügyfélszolgálat (mondatok)', emoji: '☎️' },
        { id: 'travelproblems', name: 'Utazási gondok (mondatok)', emoji: '🧳' },
        { id: 'housework', name: 'Házimunka', emoji: '🧹' },
        { id: 'homerepair', name: 'Otthoni javítások', emoji: '🔧' },
    ] },
    { group: 'Szakmai szókincs (B2–C2)', items: [
        { id: 'law', name: 'Jog, bíróság (szakmai)', emoji: '⚖️' },
        { id: 'medicine', name: 'Orvosi szaknyelv', emoji: '🩺' },
        { id: 'finance', name: 'Pénzügy, befektetés', emoji: '💹' },
        { id: 'itpro', name: 'Informatika (szakmai)', emoji: '🖥️' },
        { id: 'engineering', name: 'Műszaki, mérnöki szavak', emoji: '⚙️' },
        { id: 'marketing', name: 'Marketing, értékesítés', emoji: '📣' },
        { id: 'hr', name: 'Munkaügy, HR', emoji: '🧑‍💼' },
        { id: 'psychology', name: 'Pszichológia', emoji: '🧠' },
        { id: 'architecture', name: 'Építészet, belsőépítészet', emoji: '🏛️' },
        { id: 'education', name: 'Oktatás, pedagógia', emoji: '🍎' },
        { id: 'logistics', name: 'Logisztika, szállítmányozás', emoji: '🚚' },
        { id: 'hospitality', name: 'Vendéglátás, szálloda (szakmai)', emoji: '🛎️' },
        { id: 'aviation', name: 'Repülés (szakmai)', emoji: '✈️' },
        { id: 'journalism', name: 'Újságírás, sajtó', emoji: '📰' },
        { id: 'agriculture', name: 'Mezőgazdaság', emoji: '🚜' },
        { id: 'chemistry', name: 'Kémia', emoji: '⚗️' },
        { id: 'biology', name: 'Biológia', emoji: '🧬' },
        { id: 'physics', name: 'Fizika', emoji: '🧲' },
        { id: 'philosophy', name: 'Filozófia, logika', emoji: '🤔' },
        { id: 'linguistics', name: 'Nyelvészet', emoji: '🗣️' },
        { id: 'realestate', name: 'Ingatlan', emoji: '🏘️' },
        { id: 'nursing', name: 'Ápolás, betegellátás', emoji: '👩‍⚕️' },
        { id: 'culinary', name: 'Konyhaművészet (szakmai)', emoji: '🔪' },
        { id: 'cybersecurity', name: 'Kiberbiztonság', emoji: '🛡️' },
        { id: 'datascience', name: 'Adatok, statisztika, MI', emoji: '📊' },
        { id: 'geology', name: 'Földtan', emoji: '🪨' },
        { id: 'astronomy', name: 'Csillagászat', emoji: '🔭' },
        { id: 'nautical', name: 'Hajózás, tengerészet', emoji: '⚓' },
        { id: 'religion', name: 'Vallás', emoji: '🕊️' },
        { id: 'sociology', name: 'Társadalomtudomány', emoji: '👥' },
        { id: 'economics', name: 'Közgazdaságtan', emoji: '📉' },
        { id: 'accounting', name: 'Számvitel, könyvelés', emoji: '🧾' },
        { id: 'retail', name: 'Kiskereskedelem, bolt', emoji: '🏪' },
        { id: 'automotive', name: 'Autóipar, autószerelés', emoji: '🔧' },
        { id: 'telecom', name: 'Távközlés, hálózatok', emoji: '📡' },
        { id: 'filmmaking', name: 'Filmgyártás', emoji: '🎥' },
        { id: 'theatre', name: 'Színház (szakmai)', emoji: '🎭' },
        { id: 'dentistry', name: 'Fogászat', emoji: '🦷' },
        { id: 'veterinary', name: 'Állatorvoslás', emoji: '🐾' },
        { id: 'diplomacy', name: 'Diplomácia, nemzetközi ügyek', emoji: '🌐' },
    ] },
    { group: 'Hobbik részletesen', items: [
        { id: 'sewing', name: 'Varrás, kötés', emoji: '🧵' },
        { id: 'woodwork', name: 'Fafaragás, asztalosság', emoji: '🪚' },
        { id: 'fishing', name: 'Horgászat', emoji: '🎣' },
        { id: 'chess', name: 'Sakk, társasjátékok', emoji: '♟️' },
        { id: 'baking', name: 'Sütés, cukrászat', emoji: '🧁' },
        { id: 'wine', name: 'Bor, borkóstolás', emoji: '🍷' },
        { id: 'coffee', name: 'Kávé, kávézó', emoji: '☕' },
        { id: 'dance', name: 'Tánc', emoji: '💃' },
        { id: 'horseriding', name: 'Lovaglás', emoji: '🐎' },
        { id: 'mountaineering', name: 'Hegymászás, túrázás', emoji: '🧗' },
    ] },
    { group: 'Alapok', items: [
        { id: 'numbers', name: 'Számok, idő, dátum', emoji: '⏰' },
        { id: 'clock', name: 'Az óra, időpontok', emoji: '🕒' },
        { id: 'timeexpr', name: 'Időhatározók', emoji: '⏳' },
        { id: 'maths', name: 'Matematika, mértékegységek', emoji: '📐' },
        { id: 'quantities', name: 'Mennyiségek (a bit, a lot…)', emoji: '⚖️' },
        { id: 'packaging', name: 'Csomagolás, tárolóedények', emoji: '📦' },
        { id: 'colours', name: 'Színek, formák, anyagok', emoji: '🎨' },
        { id: 'patterns', name: 'Minták, színárnyalatok', emoji: '🎨' },
        { id: 'describe', name: 'Leíró szavak, ellentétek', emoji: '⚖️' },
        { id: 'extremeadj', name: 'Erős melléknevek', emoji: '💥' },
        { id: 'tools', name: 'Szerszámok, barkácsolás, autó', emoji: '🔧' },
        { id: 'materials', name: 'Anyagok', emoji: '🧱' },
        { id: 'construction', name: 'Építkezés, felújítás', emoji: '🏗️' },
        { id: 'shapes', name: 'Formák, méretek', emoji: '🔷' },
        { id: 'grammarwords', name: 'Névmások, kérdőszók, elöljárók', emoji: '🧩' },
        { id: 'adverbs', name: 'Határozószók (gyakran, alig…)', emoji: '⏩' },
        { id: 'senses', name: 'Érzékek, hangok, szagok', emoji: '👃' },
        { id: 'sounds', name: 'Hangok, zajok', emoji: '🔊' },
    ] },
];

export const VOCAB_TOPICS = VOCAB_GROUPS.flatMap(g => g.items.map(i => ({ ...i, group: g.group, counts: COUNTS[i.id] || {}, play: PLAY[i.id] || {} })));
export const topicById = (id) => VOCAB_TOPICS.find(t => t.id === id) || null;
export const topicTotal = (t) => Object.values(t.counts || {}).reduce((a, b) => a + b, 0);
export const vocabTotal = () => VOCAB_TOPICS.reduce((a, t) => a + topicTotal(t), 0);

export function parseVocab(raw, topic) {
    const out = [];
    for (const line of String(raw).split('\n')) {
        const s = line.trim();
        if (!s || s.startsWith('#')) continue;
        const [en, hu, ph, level, emoji, ex, opp] = s.split('|').map(x => (x || '').trim());
        if (!en || !hu) continue;
        out.push({ en, hu, ph: ph || '', level: level || 'A1', emoji: emoji || '', ex: ex || '', opp: opp || '', topic });
    }
    return out;
}

// Kulso szoforras (pl. a tanari szavak a kozos bankbol): registerExtraWords(async () => [{ en, hu, ph, level, emoji, ex, opp, topic }])
// A forrast a temak betoltesekor egyszer hivjuk meg; a szavak a sajat temajukhoz (topic = tema-azonosito) fesulodnek,
// az azonos angol szot a beepitett szo felulirja (a beepitett marad).
const EXTRA = [];
let extraWords = null;
export function registerExtraWords(fn) { EXTRA.push(fn); extraWords = null; CACHE.clear(); }
async function Extra() {
    if (extraWords) return extraWords;
    const lists = await Promise.all(EXTRA.map(fn => Promise.resolve().then(fn).catch(() => [])));
    extraWords = lists.flat().filter(w => w && w.en && w.hu && w.topic);
    return extraWords;
}

const CACHE = new Map();
export async function loadTopic(id) {
    if (CACHE.has(id)) return CACHE.get(id);
    const m = await import(`./t/${id}.js`);
    const words = parseVocab(m.RAW, id);
    const have = new Set(words.map(w => w.en.toLowerCase()));
    for (const w of await Extra()) if (w.topic === id && !have.has(w.en.toLowerCase())) {
        have.add(w.en.toLowerCase());
        words.push({ en: w.en, hu: w.hu, ph: w.ph || '', level: w.level || 'A1', emoji: w.emoji || '', ex: w.ex || '', opp: w.opp || '', topic: id, extra: true });
    }
    CACHE.set(id, words);
    return words;
}
export async function loadAll() {
    const all = await Promise.all(VOCAB_TOPICS.map(t => loadTopic(t.id).catch(() => [])));
    return all.flat();
}
