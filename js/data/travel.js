// Utazos mondatok helyzetenkent (#/travel). Egy minta: allando resz + egy cserelheto szo (_).
//   # angol minta | magyar minta | mikor mondjuk | varhato valasz angolul | a valasz magyarul
//   a csere | a teljes mondat magyarul | tovabbi keresoszavak
// A kiejtes szavankent keszul (PH, ami nincs itt, a szotarbol), igy uj sorhoz csak az uj szavakat kell felvenni.
import { lookupWord } from './words.js';
import { loadTopic } from './vocab/index.js';

export const PLACES = [
    { id: 'help', name: 'Segítség', icon: 'fa-hand', raw: `
# Could you _, please?|Megtenné, hogy …?|Udvarias kérés bárkihez. A could kedvesebb, mint a can.|Of course. No problem.|Persze. Semmi gond.
help me|Tudna segíteni, kérem?|segítség segítene kérek
speak more slowly|Beszélne lassabban, kérem?|lassan nem értem
say that again|Megismételné, kérem?|ismételje mondja újra még egyszer nem értettem
write it down|Leírná, kérem?|írja le papír
call a taxi|Hívna egy taxit, kérem?|taxi
show me on the map|Megmutatná a térképen, kérem?|térkép mutassa
# I don't _.|Nem …|Ha elakadsz, mondd ki bátran. Utána kérheted, hogy lassabban mondja.|That's OK. I'll say it again.|Semmi baj. Elmondom még egyszer.
understand|Nem értem.|értek mit mond
speak English well|Nem beszélek jól angolul.|angol beszél tudok
know|Nem tudom.|fogalmam sincs
have any cash|Nincs nálam készpénz.|pénz
feel well|Nem érzem jól magam.|rosszul vagyok beteg
# Do you speak _?|Beszél …?|Ezzel kezdd, ha nem vagy biztos benne, hogy megért.|Yes, a little.|Igen, egy kicsit.
English|Beszél angolul?|angol tud
Hungarian|Beszél magyarul?|magyar tud
German|Beszél németül?|német tud
# Excuse me, _.|Elnézést, …|Így szólítasz meg egy idegent. Ha már megzavartál valakit, akkor sorry.|Yes, how can I help?|Igen, miben segíthetek?
I'm lost|Elnézést, eltévedtem.|elvesztem nem találom
I have a question|Elnézést, lenne egy kérdésem.|kérdezni kérdés
is this seat free|Elnézést, szabad ez a hely?|ülés foglalt leülhetek
can I get past|Elnézést, elmehetnék Ön mellett?|átmenni engedjen` },
    { id: 'way', name: 'Merre van?', icon: 'fa-map-location-dot', raw: `
# Where is the _?|Hol van a …?|A leggyakoribb kérdés úton. Csak a hely nevét cseréled.|It's over there, on the left.|Ott van, bal oldalon.
toilet|Hol van a mosdó?|wc vécé illemhely toalett mellékhelyiség pisilni
exit|Hol van a kijárat?|kimenni
station|Hol van az állomás?|pályaudvar vonat
nearest bus stop|Hol van a legközelebbi buszmegálló?|busz megálló
city centre|Hol van a városközpont?|belváros központ
entrance|Hol van a bejárat?|bemenni
# Is there a _ near here?|Van a közelben …?|Akkor jó, ha nem tudod, van-e egyáltalán.|Yes, just around the corner.|Igen, itt a sarkon túl.
cash machine|Van a közelben bankautomata?|atm pénz pénzfelvétel automata készpénz
pharmacy|Van a közelben gyógyszertár?|patika
supermarket|Van a közelben szupermarket?|bolt üzlet élelmiszer
good restaurant|Van a közelben jó étterem?|enni vendéglő
petrol station|Van a közelben benzinkút?|tankolni benzin
# How do I get to _?|Hogyan jutok el … ?|Útvonalat kérsz. A válaszban figyeld: left (bal), right (jobb), straight on (egyenesen).|Go straight on, then turn right.|Menjen egyenesen, aztán forduljon jobbra.
the airport|Hogyan jutok el a reptérre?|repülőtér
the station|Hogyan jutok el az állomásra?|pályaudvar vasútállomás
this address|Hogyan jutok el erre a címre?|cím utca
the beach|Hogyan jutok el a strandra?|tengerpart part
the old town|Hogyan jutok el az óvárosba?|belváros
# I'm looking for _.|… keresem.|Ha belépsz valahova, vagy megállítasz valakit.|It's on the second floor.|A második emeleten van.
my hotel|A szállodámat keresem.|hotel
this street|Ezt az utcát keresem.|cím
the tourist office|A turistairodát keresem.|információ iroda
my friends|A barátaimat keresem.|barát` },
    { id: 'airport', name: 'Reptér', icon: 'fa-plane', raw: `
# I can't find my _.|Nem találom …|A can't után jön, amit nem tudsz megtenni.|When did you last see it?|Mikor látta utoljára?
suitcase|Nem találom a bőröndömet.|csomag poggyász elveszett eltűnt
boarding pass|Nem találom a beszállókártyámat.|beszállókártya jegy
passport|Nem találom az útlevelemet.|elveszett útlevél
gate|Nem találom a kapumat.|beszállás kapu
# Is this the right _ for London?|Ez a jó … Londonhoz?|A London helyére a saját úti célod jön.|Yes, it is. Boarding starts at ten.|Igen. A beszállás tízkor kezdődik.
gate|Ez a jó kapu Londonhoz?|beszállás kapu
queue|Ez a jó sor Londonhoz?|sorban állni sor
terminal|Ez a jó terminál Londonhoz?|terminál
desk|Ez a jó pult Londonhoz?|check-in bejelentkezés becsekkolás
# I'm here _.|… jöttem.|Az útlevél-ellenőrzésnél kérdezik: What is the purpose of your visit?|How long are you staying?|Meddig marad?
on holiday|Nyaralni jöttem.|nyaralás szabadság turista
on business|Üzleti úton vagyok itt.|munka üzlet
for a week|Egy hétre jöttem.|hét meddig
to visit family|Családot látogatni jöttem.|rokon család
# My flight is _.|A gépem …|Az információs pultnál mondd, és kérdezd meg: What can I do?|We can put you on the next flight.|Feltehetjük a következő járatra.
delayed|Késik a gépem.|járat késés repülő
cancelled|Törölték a járatomat.|törölt gép repülő
at six|Hatkor megy a gépem.|mikor indul repülő
# Can I take this _?|Felvihetem ezt …?|Az ellenőrzésnél vagy a check-in pultnál.|Yes, that's fine.|Igen, rendben van.
on the plane|Felvihetem ezt a gépre?|repülő kézipoggyász
through security|Átvihetem ezt az ellenőrzésen?|biztonsági ellenőrzés folyadék` },
    { id: 'transport', name: 'Busz, vonat, taxi', icon: 'fa-bus', raw: `
# A ticket to _, please.|Egy jegyet kérek …|A legrövidebb jegyvásárlás. Oda-vissza jegy: a return ticket.|Single or return?|Csak oda, vagy oda-vissza?
London|Egy jegyet kérek Londonba.|vonatjegy buszjegy venni
the airport|Egy jegyet kérek a reptérre.|repülőtér buszjegy vonatjegy
the city centre|Egy jegyet kérek a városközpontba.|belváros buszjegy
# What time is the _?|Mikor megy …?|A next a következőt, a last az utolsót jelenti.|In ten minutes.|Tíz perc múlva.
next train|Mikor megy a következő vonat?|indul hánykor
next bus|Mikor megy a következő busz?|indul hánykor
last train|Mikor megy az utolsó vonat?|indul hánykor
first bus|Mikor megy az első busz?|indul hánykor reggel
# Does this _ go to the centre?|Ez … a központba megy?|Felszállás előtt kérdezd meg a sofőrtől. A does miatt az ige sima: go.|No, you need number ten.|Nem, a tízes kell Önnek.
bus|Ez a busz a központba megy?|belváros jó busz
train|Ez a vonat a központba megy?|belváros jó vonat
tram|Ez a villamos a központba megy?|belváros
# Where do I get off for _?|Hol kell leszállni …?|Buszról, vonatról: get off. Autóból, taxiból: get out.|It's the next stop.|A következő megállónál.
the museum|Hol kell leszállnom a múzeumhoz?|megálló leszállás
the hospital|Hol kell leszállnom a kórházhoz?|megálló leszállás
the beach|Hol kell leszállnom a strandhoz?|megálló leszállás tengerpart
# Could you drop me off _, please?|Letenne …?|Taxiban, autóban kéred, hogy itt szállhass ki.|Sure. That's twelve pounds.|Persze. Tizenkét font lesz.
here|Itt letenne, kérem?|kiszállok megállni taxi álljon meg
at the hotel|Letenne a szállodánál, kérem?|taxi hotel
at the corner|Letenne a sarkon, kérem?|taxi sarok
at this address|Letenne ennél a címnél, kérem?|taxi cím vigyen el` },
    { id: 'hotel', name: 'Szállás', icon: 'fa-bed', raw: `
# I have a _.|Van …|A recepción ezzel kezded, utána mondd a neved.|What name is it, please?|Milyen névre szól?
reservation|Van foglalásom.|foglaltam szoba bejelentkezés
problem with my room|Gond van a szobámmal.|probléma baj szoba
double room booked|Kétszemélyes szobát foglaltam.|kétágyas foglalás
# Is _ included?|Benne van az árban …?|Mindig kérdezd meg, mielőtt fizetsz.|Yes, it's from seven to ten.|Igen, héttől tízig van.
breakfast|Benne van az árban a reggeli?|reggelizni
parking|Benne van az árban a parkolás?|autó parkoló
the Wi-Fi|Benne van az árban a wifi?|internet
# The _ doesn't work.|Nem működik …|Ugyanaz a mondat mindenre, ami elromlott.|I'll send someone up.|Felküldök valakit.
Wi-Fi|Nem működik a wifi.|internet net rossz
shower|Nem működik a zuhany.|elromlott fürdő rossz
heating|Nem működik a fűtés.|hideg fázom elromlott
air conditioning|Nem működik a légkondi.|klíma meleg elromlott
key card|Nem működik a kulcskártya.|kulcs ajtó nem nyílik
# Could I have _, please?|Kaphatnék …?|Kérés szállodában, étteremben, boltban.|Yes, of course. Just a moment.|Igen, persze. Egy pillanat.
the Wi-Fi password|Megkaphatnám a wifi jelszót?|internet kód net
another towel|Kaphatnék még egy törölközőt?|törülköző
an extra pillow|Kaphatnék még egy párnát?|párna
my key|Megkaphatnám a kulcsomat?|szobakulcs
a quieter room|Kaphatnék egy csendesebb szobát?|zajos hangos másik szoba
# What time is _?|Hánykor van …?|Az időpont elé a válaszban at vagy by (legkésőbb) kerül.|By eleven o'clock.|Legkésőbb tizenegyig.
check-out|Hánykor kell kijelentkezni?|kicsekkolás elhagyni szoba
check-in|Hánytól lehet bejelentkezni?|becsekkolás elfoglalni szoba
breakfast|Hánykor van reggeli?|reggelizni` },
    { id: 'food', name: 'Étterem', icon: 'fa-utensils', raw: `
# A table for _, please.|Egy asztalt kérek … főre.|Az ajtóban, amikor leültetnek.|Do you have a booking?|Van foglalásuk?
two|Két fő részére kérek egy asztalt.|ketten vagyunk
three|Három fő részére kérek egy asztalt.|hárman vagyunk
four|Négy fő részére kérek egy asztalt.|négyen vagyunk
# I'd like _, please.|… szeretnék kérni.|Rendelésnél ezt mondd, az I want nyersen hangzik.|Anything else?|Még valamit?
a coffee|Egy kávét szeretnék.|kávé inni
some water|Vizet szeretnék kérni.|víz inni szomjas
the soup|A levest szeretném kérni.|leves enni
a glass of wine|Egy pohár bort szeretnék.|bor inni
a beer|Egy sört szeretnék.|sör inni
the same|Ugyanezt szeretném kérni.|ugyanaz
# Could we have the _, please?|Kaphatnánk …?|Ha többen vagytok. Egyedül: Could I have…?|I'll bring it right away.|Máris hozom.
menu|Megkaphatnánk az étlapot?|menü étlap
bill|Kérhetjük a számlát?|fizetni fizetnék számla
dessert menu|Megkaphatnánk a desszertlapot?|desszert édesség süti
# I'm allergic to _.|Allergiás vagyok …|Fontos mondat, tanuld meg fejből a sajátodat.|I'll check with the kitchen.|Megkérdezem a konyhán.
nuts|Allergiás vagyok a diófélékre.|dió mogyoró allergia
milk|Allergiás vagyok a tejre.|laktóz tej allergia
eggs|Allergiás vagyok a tojásra.|tojás allergia
fish|Allergiás vagyok a halra.|hal allergia
# Can I pay _?|Fizethetek …?|Kártyával: by card, de készpénzben: in cash.|Yes, of course.|Igen, természetesen.
by card|Fizethetek kártyával?|bankkártya fizetés
in cash|Fizethetek készpénzzel?|készpénz fizetés
in euros|Fizethetek euróval?|euró valuta fizetés` },
    { id: 'shop', name: 'Bolt', icon: 'fa-bag-shopping', raw: `
# How much is _?|Mennyibe kerül …?|Egy dologra: is. Több dologra: How much are these?|It's nine pounds fifty.|Kilenc font ötven.
this|Mennyibe kerül ez?|ára ár mennyi
the ticket|Mennyibe kerül a jegy?|ára ár belépő
a bottle of water|Mennyibe kerül egy üveg víz?|ára ár ásványvíz
it per night|Mennyibe kerül egy éjszaka?|szállás ára ár szoba
# Do you have _?|Van …?|Boltban, patikában, recepción is jó.|Let me check.|Mindjárt megnézem.
a bigger size|Van nagyobb méretben?|méret nagyobb kicsi rám
a smaller size|Van kisebb méretben?|méret kisebb nagy rám
a phone charger|Van telefontöltőjük?|töltő lemerült
a SIM card|Van SIM-kártyájuk?|telefon internet kártya
sun cream|Van naptejük?|naptej napkrém
# Can I _?|… szabad?|Engedélyt kérsz: megnézheted, felpróbálhatod.|Yes, over there.|Igen, ott.
try this on|Felpróbálhatom ezt?|próbafülke próbálni ruha
have a receipt|Kaphatok egy blokkot?|számla nyugta
have a bag|Kaphatok egy zacskót?|szatyor táska
return this|Visszavihetem ezt?|visszaváltani csere
# I'm just _.|Csak …|Ha megkérdezik: Can I help you?|OK. Let me know if you need help.|Rendben. Szóljon, ha segíthetek.
looking|Csak nézelődöm.|nézek körül
waiting for someone|Csak várok valakire.|várni` },
    { id: 'health', name: 'Baj van', icon: 'fa-kit-medical', raw: `
# I need _.|… van szükségem.|Vészhelyzetben nem kell udvariaskodni, ez rövid és érthető. EU-s segélyhívó: 112, brit: 999.|Where are you?|Hol van most?
a doctor|Orvosra van szükségem.|doktor beteg rosszul
an ambulance|Mentőre van szükségem.|mentők baleset hívjon
the police|A rendőrségre van szükségem.|rendőr hívjon
some painkillers|Fájdalomcsillapítóra van szükségem.|gyógyszer fáj
# My _ hurts.|Fáj …|Egy testrész: hurts. Ha kettő fáj: My feet hurt.|How long has it hurt?|Mióta fáj?
stomach|Fáj a hasam.|gyomor has
head|Fáj a fejem.|fejfájás fej
throat|Fáj a torkom.|torok megfáztam
back|Fáj a hátam.|hát
tooth|Fáj a fogam.|fog fogorvos
# I've lost my _.|Elvesztettem …|A múltban történt, de most is baj: I've lost.|You need to go to the police.|A rendőrségre kell mennie.
passport|Elvesztettem az útlevelemet.|útlevél elveszett eltűnt
wallet|Elvesztettem a pénztárcámat.|tárca pénz elveszett
phone|Elvesztettem a telefonomat.|mobil elveszett
suitcase|Elvesztettem a bőröndömet.|csomag poggyász bőrönd elveszett
bank card|Elvesztettem a bankkártyámat.|kártya elveszett
# Someone has stolen my _.|Ellopták …|A rendőrségen ezzel kezdd.|What did it look like?|Hogy nézett ki?
bag|Ellopták a táskámat.|lopás tolvaj táska
wallet|Ellopták a pénztárcámat.|lopás tolvaj tárca pénz
phone|Ellopták a telefonomat.|lopás tolvaj mobil
car|Ellopták az autómat.|lopás tolvaj kocsi
# I have a _.|… van.|A gyógyszertárban vagy az orvosnál.|Take this twice a day.|Ebből naponta kettőt vegyen be.
fever|Lázas vagyok.|láz beteg
cold|Megfáztam.|nátha beteg
bad cough|Nagyon köhögök.|köhögés beteg` },
];

const PH = Object.fromEntries(`
slowly=SZLÓULI down=DAUN call=KÓL taxi=TEKSZI show=SÓU map=MEP don't=DÓUNT well=VEL cash=KES
german=DZSÖRMEN excuse=IKSZKJÚZ i'm=ÁJM lost=LOSZT seat=SZÍT past=PÁSZT toilet=TOJLET exit=EKSZIT station=SZTÉJSÖN
nearest=NÍRISZT bus=BASZ stop=SZTOP centre=SZENTÖR machine=MÖSÍN near=NÍR pharmacy=FÁRMÖSZI supermarket=SZÚPÖRMÁRKIT restaurant=RESZTRONT
airport=ERPÓRT address=ÖDRESZ town=TAUN looking=LUKING hotel=HÓUTEL street=SZTRÍT tourist=TÚRISZT office=OFISZ friends=FRENDZ
can't=KÁNT suitcase=SZÚTKÉJSZ boarding=BÓRDING pass=PÁSZ passport=PÁSZPÓRT gate=GÉJT right=RÁJT london=LANDÖN terminal=TÖRMINÖL
holiday=HOLIDÉJ business=BIZNISZ visit=VIZIT flight=FLÁJT delayed=DILÉJD cancelled=KENSZÖLD six=SZIKSZ plane=PLÉJN security=SZIKJÚRITI
ticket=TIKIT next=NEKSZT train=TRÉJN last=LÁSZT first=FÖRSZT tram=TREM off=OF museum=MJÚZÍÖM hospital=HOSZPITÖL
drop=DROP corner=KÓRNÖR double=DABÖL booked=BUKT breakfast=BREKFÖSZT included=INKLÚDID parking=PÁRKING wi-fi=VÁJFÁJ doesn't=DAZÖNT
heating=HÍTING air=ER conditioning=KÖNDISÖNING card=KÁRD password=PÁSZVÖRD another=ÖNADZSÖR towel=TAUEL extra=EKSZTRÖ pillow=PILÓU
quieter=KVÁJÖTÖR check-in=CSEKIN table=TÉJBÖL two=TÚ three=SZRÍ four=FÓR i'd=ÁJD coffee=KOFI soup=SZÚP
glass=GLÁSZ wine=VÁJN beer=BÍR same=SZÉJM bill=BIL allergic=ÖLÖRDZSIK nuts=NATSZ milk=MILK eggs=EGZ
fish=FIS by=BÁJ euros=JÚRÓUZ bottle=BOTÖL per=PÖR bigger=BIGÖR smaller=SZMÓLÖR charger=CSÁRDZSÖR sim=SZIM
sun=SZAN cream=KRÍM bag=BEG just=DZSASZT waiting=VÉJTING someone=SZAMVAN doctor=DOKTÖR ambulance=EMBJULÖNSZ police=PÖLÍSZ
painkillers=PÉJNKILÖRZ stomach=SZTAMÖK hurts=HÖRTSZ hurt=HÖRT head=HED throat=SZRÓUT back=BEK tooth=TÚSZ i've=ÁJV
bank=BENK stolen=SZTÓULÖN fever=FÍVÖR cough=KOF course=KÓRSZ that's=DZSETSZ ok=ÓUKÉJ i'll=ÁJL little=LITÖL
it's=ITSZ over=ÓUVÖR left=LEFT around=ÖRAUND straight=SZTRÉJT then=DZSEN turn=TÖRN second=SZEKÖND starts=SZTÁRTSZ
ten=TEN staying=SZTÉJING put=PUT fine=FÁJN minutes=MINITSZ number=NAMBÖR sure=SÓR twelve=TVELV pounds=PAUNDZ
name=NÉJM seven=SZEVÖN send=SZEND up=AP moment=MÓUMÖNT eleven=ILEVÖN o'clock=ÖKLOK booking=BUKING anything=ENISZING
else=ELSZ bring=BRING away=ÖVÉJ kitchen=KICSIN nine=NÁJN fifty=FIFTI let=LET if=IF twice=TVÁJSZ
family=FEMILI entrance=ENTRÖNSZ english=INGLIS hungarian=HANGERIÖN again=ÖGEN reservation=REZÖRVÉJSÖN problem=PROBLÖM water=VÓTÖR shower=SAUÖR
dessert=DIZÖRT menu=MENJÚ
`.trim().split(/\s+/).map(l => l.split('=')));

export const Plain = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
// ragozott alaknal a szotar az alapszo kiejteset adja, az itt nem jo
const Word = (w) => { const k = w.toLowerCase().replace(/[^a-z'-]/g, ''), d = PH[k] ? null : lookupWord(k); return PH[k] || (d && !d.base ? d.ph : ''); };
const Phon = (en) => en.split(' ').map(Word).join(' ');

// helyzet -> mintak: { id, place, frame, hu, why, reply, replyHu, replyPh, items: [{ en, swap, hu, ph, kw }] }
for (const p of PLACES) {
    p.patterns = [];
    for (const line of p.raw.trim().split('\n')) {
        const c = line.split('|').map(s => s.trim());
        if (line.startsWith('#')) p.patterns.push({ id: `${p.id}-${p.patterns.length}`, place: p, frame: c[0].slice(1).trim(), hu: c[1], why: c[2], reply: c[3], replyHu: c[4], replyPh: Phon(c[3]), items: [] });
        else {
            const pt = p.patterns.at(-1);
            const en = pt.frame.replace('_', c[0]).replace(/(is this seat free|can I get past)\.$/, '$1?');
            pt.items.push({ en, swap: c[0], hu: c[1], ph: Phon(en), kw: c[2] || '', pattern: pt });
        }
    }
    delete p.raw;
}
export const SENTENCES = PLACES.flatMap(p => p.patterns.flatMap(t => t.items));

// ---------- kereses magyarul: ekezet nelkul, ragozva es elgepelve is ----------
const STOP = new Set('a az egy es is de hogy ez ezt azt kerem kerek szeretnek szeretnem kell van vannak nekem en on lenne lehet itt the to is i you of my me please'.split(' '));
// legfeljebb max elteres (betucsere is egy hibanak szamit)
function Near(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return false;
    let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        const c = [i];
        for (let j = 1; j <= b.length; j++) {
            c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
        }
        p2 = p; p = c;
    }
    return p[b.length] <= max;
}
// q: amit beirtak, w: a mondat egy szava
function Hit(q, w) {
    if (q === w) return 4;
    if (w.startsWith(q) && q.length > 1) return q.length > 2 ? 3 : 1.5;
    if (q.startsWith(w) && w.length > 2 && q.length - w.length <= 4) return 2.5;
    if (q.length > 5 && Near(q, w, 1)) return 2.2;
    let n = 0;
    while (n < q.length && n < w.length && q[n] === w[n]) n++;
    if (n >= 4 && n >= Math.min(q.length, w.length) - 2) return 2;    // rag: bőröndöm / bőröndömet
    if (q.length < 4 || w.length < 3) return 0;
    const max = q.length > 7 ? 2 : 1;
    if (Near(q, w, max)) return 1.5;
    return w.length > q.length && Near(q, w.slice(0, q.length), 1) ? 1.2 : 0;
}
// mas szo ugyanarra (ekezet nelkul)
const SYN = { kolcsonozni: 'berelni', kolcsonzes: 'berelni', hotel: 'szalloda', szallas: 'szalloda', nyugta: 'blokk', mobil: 'telefon', penztarca: 'tarca', szallo: 'szalloda' };
const Index = (s) => ({ s, main: Plain(`${s.hu} ${s.en}`).split(' '), kw: Plain(s.kw || '').split(' ').filter(Boolean) });
const OWN = SENTENCES.map(Index);

// a temaszokincs kesz mondatai (reptér, szalloda, orvos...): ami a mintak kozt nincs meg, itt lehet meg
export const MORE_TOPICS = ['airport', 'hotel', 'restaurant', 'directions', 'transport', 'train', 'tickets', 'travel', 'travelproblems', 'carrental', 'doctor', 'pharmacy', 'police', 'emergency', 'inshop', 'payments', 'beach', 'tourism'];
let more = null;
export function loadMore() {
    more ||= Promise.allSettled(MORE_TOPICS.map(loadTopic)).then(r => {
        const seen = new Set(SENTENCES.map(s => Plain(s.en)));
        const list = r.flatMap(x => x.value || []).filter(w => { const k = Plain(w.en); if (w.en.includes('...') || seen.has(k)) return false; seen.add(k); return true; });
        if (r.some(x => x.status === 'rejected')) more = null;    // legkozelebb ujra
        return list.map(w => Index({ en: w.en, hu: w.hu, ph: w.ph, ex: w.ex }));
    });
    return more;
}

export function search(q, extra = []) {
    const all = Plain(q).split(' ').filter(Boolean), key = all.filter(w => !STOP.has(w)), words = (key.length ? key : all).map(w => [w, SYN[w]].filter(Boolean));
    if (!words.length) return [];
    const Best = (x, forms) => Math.max(0, ...forms.flatMap(w => [...x.main.map(m => Hit(w, m)), ...x.kw.map(k => Hit(w, k) * 0.9)]));
    // elgepeltnek csak akkor vesszuk a szot, ha igazi talalat sehol nincs ra
    const sure = words.map(f => [...OWN, ...extra].some(x => Best(x, f) >= 1.8));
    const Score = (x) => {
        let sum = 0, found = 0;
        words.forEach((f, i) => {
            const s = Best(x, f);
            if (s && !(sure[i] && s < 1.8)) { found++; sum += s; }
        });
        return found ? sum / words.length + (found === words.length ? 3 : 0) - x.main.length * 0.01 : 0;
    };
    const Top = (list, plus) => list.map(x => ({ s: x.s, n: Score(x) + plus })).filter(x => x.n > plus);
    const res = [...Top(OWN, 0.6), ...Top(extra, 0)].sort((a, b) => b.n - a.n);
    return res.filter(x => x.n >= res[0].n * 0.55).slice(0, 8).map(x => x.s);
}
