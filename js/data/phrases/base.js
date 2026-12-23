// Sokjelentesu alapigek. "= ige | mult ido | 3. alak | a lenyege egy mondatban", alatta az onallo jelentesei:
// jelentes | mikor | angol pelda | magyarul | szint. Az igek gyakorisag szerint allnak, a leggyakoribb elol.
// A kis szavas valtozatok (get up, get on...) es a szokapcsolatok (make a mistake) a tobbi fajlbol jonnek, az ige alapjan.
const RAW = `
= have|had|had|Van neked valamid. Sok állandó kapcsolatban viszont „eszik”, „csinál” a jelentése.
van neki|Tárgy, család, tulajdonság.|I have two brothers.|Két fiútestvérem van.|A1
eszik, iszik|Étkezésnél gyakoribb, mint az *eat*.|What did you have for lunch?|Mit ebédeltél?|A1
kell|*have to + ige*: külső szabály vagy kényszer.|I have to work on Saturday.|Szombaton dolgoznom kell.|A2
megcsináltat|*have + dolog + 3. alak*: más végzi el neked.|I had my car repaired.|Megjavíttattam az autómat.|B2
eltűr|Tagadva: *won't have it*.|I won't have shouting in this house.|Ebben a házban nem tűröm a kiabálást.|C1

= do|did|done|Végzel egy tevékenységet. A feladat, munka, sport többnyire *do*.
csinál|Ha nem mondod meg pontosan, mit.|What are you doing?|Mit csinálsz?|A1
elvégez|Feladatot, házimunkát.|I have to do the washing.|Ki kell mosnom.|A2
tanul egy tárgyat|Brit szóhasználat iskoláról.|She's doing biology at university.|Biológiát tanul az egyetemen.|B1
megy a sora, teljesít|Jól vagy rosszul.|How did you do in the exam?|Hogy sikerült a vizsgád?|B1
megteszi, elég lesz|*will do, won't do*.|Any pen will do.|Bármilyen toll megteszi.|B2
hangsúlyoz|Állító mondatban: tényleg, igenis.|I do like it!|De igenis tetszik!|B2

= get|got|got|Mozgás egy új állapot felé: hozzád kerül valami, vagy te kerülsz valahova.
kap|Ajándékot, levelet, hírt.|I got a book for my birthday.|Könyvet kaptam a születésnapomra.|A1
szerez, vesz|Beszerzel valamit, akár pénzért is.|I'll get some milk on the way home.|Hazafelé veszek tejet.|A2
hoz|Odamész érte, és elhozod.|Can you get me a glass of water?|Hoznál nekem egy pohár vizet?|A2
megérkezik|A hely előtt *to* áll, de *home, here, there* előtt nem.|What time did you get home?|Hánykor értél haza?|A2
válik valamilyenné|Melléknévvel: változik az állapotod. *get tired, get angry, get better*|It's getting dark.|Sötétedik.|A2
megért|Beszédben, rövid válaszokban.|I don't get it. Can you explain?|Nem értem. Elmagyaráznád?|B1
rávesz valakit|*get + ember + to + ige*: rábeszéled, hogy megtegye.|I got him to help me.|Rávettem, hogy segítsen.|B2
megcsináltat|*get + dolog + 3. alak*: nem te csinálod, más végzi el neked.|I need to get my hair cut.|Le kell vágatnom a hajam.|B2
lehetősége lesz rá|*get to + ige*: olyasmire, amit szeretnél.|We got to meet the actors.|Találkozhattunk a színészekkel.|B2

= go|went|gone|Elmozdulsz innen. A *come* felénk tart, a *go* tőlünk el.
megy|*go to school*, de *go home*, *to* nélkül.|We go to the cinema on Fridays.|Péntekenként moziba megyünk.|A1
elmegy csinálni valamit|*go + -ing*: sport és szabadidő.|Let's go swimming.|Menjünk úszni!|A1
válik valamilyenné|Többnyire rossz irányba: *go bad, go bald, go crazy*.|The milk has gone sour.|Megsavanyodott a tej.|B1
sikerül, alakul|Hogyan zajlott valami.|How did the interview go?|Hogy ment az interjú?|B1
működik|Gépről, óráról.|My watch isn't going.|Nem jár az órám.|B2
eltűnik, elfogy|*be gone*: már nincs ott.|When I came back, my bike was gone.|Mire visszaértem, eltűnt a biciklim.|B1

= make|made|made|Létrehozol valamit, ami előtte nem volt. A *do* tevékenység, a *make* eredmény.
készít|Ételt, tárgyat, tervet.|I'm making dinner.|Vacsorát készítek.|A1
valamiből készült|*made of*: látszik az anyag, *made from*: átalakult.|This table is made of wood.|Ez az asztal fából van.|A2
valamilyenné tesz|*make + ember + melléknév*.|This song makes me happy.|Ez a dal boldoggá tesz.|B1
rákényszerít|*make + ember + ige*, *to* nélkül!|My parents made me study.|A szüleim tanulásra kényszerítettek.|B1
keres (pénzt)|Fizetésről.|She makes 2,000 euros a month.|Havi 2000 eurót keres.|B1
odaér, sikerül neki|*make it*: időben odaérsz, vagy el tudsz jönni.|We just made it to the airport.|Épphogy kiértünk a reptérre.|B2

= take|took|taken|Megfogsz valamit, és magaddal viszed. A *bring* ide hoz, a *take* innen elvisz.
visz|Innen máshova. Ide *bring* kell.|Take an umbrella with you.|Vigyél magaddal esernyőt!|A1
megfog, elvesz|A kezedbe veszed.|He took my hand.|Megfogta a kezem.|A2
közlekedik valamivel|Busz, vonat, taxi.|I take the bus to work.|Busszal járok dolgozni.|A1
tart valameddig|Mennyi idő kell hozzá. Az alany gyakran *it*.|It takes an hour to get there.|Egy óra odaérni.|A2
bevesz gyógyszert|Gyógyszerre nem *eat* vagy *drink* kell.|Take this pill after dinner.|Vacsora után vedd be ezt a tablettát!|A2
elfogad|Ajánlatot, kártyát, tanácsot.|Do you take cards?|Elfogadnak kártyát?|B1
igényel, kell hozzá|Bátorság, türelem, erő.|It takes courage to say no.|Bátorság kell a nemet mondáshoz.|B2

= come|came|come|Felénk mozog valami, vagy eljut egy állapotba.
jön|Oda, ahol a beszélő vagy a hallgató van.|Are you coming to my party?|Jössz a bulimba?|A1
érkezik, sorra kerül|Sorrendben.|My birthday comes after yours.|Az én születésnapom a tiéd után jön.|A2
kapható valamilyen formában|Méret, szín, csomagolás.|This shirt comes in three colours.|Ez az ing három színben kapható.|B2
valóra válik|*come true*: álom, kívánság.|My dream has come true.|Valóra vált az álmom.|B1
eljut oda, hogy|*come to + ige*: lassan, idővel.|I came to understand him.|Idővel megértettem őt.|B2

= look|looked|looked|Irányítod a tekinteted. A *see* magától történik, a *look* szándékos.
néz|Tárgy előtt *at* kell.|Look at the board.|Nézz a táblára!|A1
kinéz valahogy|Melléknév áll utána: *look good, look happy*.|You look tired.|Fáradtnak tűnsz.|A2
hasonlít|*look like + főnév*.|She looks like her mother.|Hasonlít az anyjára.|A2
úgy tűnik|*it looks like* vagy *it looks as if*.|It looks as if it's going to rain.|Úgy néz ki, esni fog.|B2

= give|gave|given|Tőled a másikhoz kerül valami.
ad|*give me the book* vagy *give the book to me*.|Give me your hand.|Add a kezed!|A1
tart (beszédet, órát)|*give a talk, give a lesson, give a party*.|She gave a talk about bees.|Előadást tartott a méhekről.|B1
okoz|Érzést, bajt, fejfájást.|The noise gave me a headache.|Megfájdult a fejem a zajtól.|B1
tesz egy mozdulatot|*give someone a hug, a kiss, a smile*.|He gave me a hug.|Megölelt.|B1

= call|called|called|Megszólítasz valakit, hangosan vagy telefonon.
felhív|Nincs *to* utána: *call me*.|Call me when you arrive.|Hívj fel, ha megérkezel!|A1
hív, nevez|Név vagy vélemény.|They called the baby Anna.|Annának nevezték el a babát.|A2
odahív, kihív|Orvost, taxit, rendőrt.|Shall I call a taxi?|Hívjak egy taxit?|A2
összehív|Értekezletet, választást.|The boss called a meeting.|A főnök értekezletet hívott össze.|B2

= keep|kept|kept|Nem engeded, hogy változzon: megmarad, folytatódik.
megtart|Nem adod vissza.|Keep the change.|Tartsa meg az aprót!|A2
tart valahol|A helye.|Where do you keep the sugar?|Hol tartod a cukrot?|B1
marad valamilyen|Melléknévvel: *keep calm, keep warm, keep fit*.|Keep quiet, please.|Maradjatok csendben, kérlek!|B1
állandóan csinál|*keep + -ing*: újra és újra.|He keeps losing his keys.|Állandóan elveszíti a kulcsait.|B1
tartja a szavát|Ígéret, titok.|She always keeps her word.|Mindig megtartja a szavát.|B2
eláll|Ételről.|Milk doesn't keep long in summer.|Nyáron nem áll el sokáig a tej.|B2

= put|put|put|Egy helyre teszel valamit. Mindhárom alakja ugyanaz.
tesz, rak|Mindig meg kell mondani, hova.|Put the keys on the table.|Tedd a kulcsot az asztalra!|A1
beír, ráír|Nevet, dátumot.|Put your name at the top.|Írd fel felülre a neved!|A2
megfogalmaz|Hogyan mondod ki.|I don't know how to put this.|Nem tudom, hogyan mondjam ezt el.|B2
valamilyen helyzetbe hoz|*put someone in danger, put pressure on someone*.|You put us all in danger.|Mindannyiunkat veszélybe sodortál.|B2

= run|ran|run|Gyorsan vagy folyamatosan mozog, működik valami.
fut|Sport, sietség.|I run every morning.|Minden reggel futok.|A1
vezet, működtet|Céget, tanfolyamot, háztartást.|She runs a small hotel.|Egy kis szállodát vezet.|B1
jár, közlekedik|Busz, vonat menetrend szerint.|The buses run every ten minutes.|Tízpercenként járnak a buszok.|B1
működik, megy|Motor, program.|The engine is running.|Jár a motor.|B2
folyik|Víz, orr, festék.|My nose is running.|Folyik az orrom.|B2

= turn|turned|turned|Elfordul vagy átváltozik valami.
fordul|Irány.|Turn left at the corner.|A sarkon fordulj balra!|A2
fordít|Kulcsot, lapot, fejet.|He turned the key in the lock.|Elfordította a kulcsot a zárban.|B1
válik valamivé|Színnel és melléknévvel.|The leaves are turning yellow.|Sárgulnak a levelek.|B1
betölt egy életkort|Névelő és *years old* nélkül.|My son turned ten last week.|A fiam múlt héten töltötte be a tízet.|B2
sor kerül rá|Főnévként: *it's my turn*.|It's your turn to cook.|Te jössz a főzéssel.|A2

= bring|brought|brought|Ide hozol valamit. Innen el: *take*.
hoz|Oda, ahol a beszélő vagy a hallgató van.|Can you bring your guitar?|El tudod hozni a gitárod?|A1
okoz, elhoz|Változást, örömet, szerencsét.|This ring brings me luck.|Szerencsét hoz nekem ez a gyűrű.|B1
rászánja magát|*can't bring myself to + ige*: képtelen rá.|I couldn't bring myself to tell him.|Nem vitt rá a lélek, hogy elmondjam neki.|C1

= set|set|set|Beállítasz vagy elhelyezel valamit, hogy készen álljon. Mindhárom alakja ugyanaz.
beállít|Órát, hőfokot, ébresztőt.|I set the alarm for six.|Hatra állítottam az ébresztőt.|B1
megterít|*set the table*.|Can you set the table, please?|Megterítenél, kérlek?|B1
kijelöl|Célt, határidőt, feladatot.|Set yourself a goal.|Tűzz ki magadnak egy célt!|B2
játszódik|Szenvedőben, filmről, könyvről.|The film is set in Paris.|A film Párizsban játszódik.|B2
lenyugszik|A nap. Ellentéte: *rise*.|The sun sets at eight.|Nyolckor megy le a nap.|B1

= break|broke|broken|Megszakad vagy eltörik valami, ami addig egyben volt.
eltör, eltörik|Tárgy, csont.|I broke my leg.|Eltörtem a lábam.|A2
elromlik, elront|Kisebb gép.|Who broke the printer?|Ki rontotta el a nyomtatót?|A2
megszeg|Törvényt, szabályt, ígéretet.|He broke his promise.|Megszegte az ígéretét.|B1
szünetet tart|*break for lunch*.|Let's break for lunch.|Tartsunk ebédszünetet!|B2
közöl (rossz hírt)|*break the news to someone*.|The doctor broke the news to her.|Az orvos közölte vele a hírt.|B2

= hold|held|held|A kezedben vagy egy helyzetben tartasz valamit.
fog, tart|Kézben.|Can you hold my bag?|Megfognád a táskámat?|A2
befogad, belefér|Mennyi hely van benne.|The bottle holds two litres.|Két liter fér az üvegbe.|B2
megtart, rendez|Értekezletet, választást, versenyt.|The meeting was held in London.|Londonban tartották az értekezletet.|B2
vonalban marad|Telefonon: *hold the line*.|Please hold the line.|Kérem, tartsa a vonalat!|B1

= fall|fell|fallen|Lefelé mozog valami, vagy hirtelen egy állapotba kerül.
esik|Tárgy, ember, hó.|The glass fell off the table.|Leesett a pohár az asztalról.|A2
csökken|Ár, szám, hőmérséklet.|Prices fell by ten per cent.|Tíz százalékkal csökkentek az árak.|B1
hirtelen valamilyen lesz|*fall asleep, fall ill, fall in love*.|He fell ill on holiday.|Nyaralás közben megbetegedett.|B1
esik valamilyen napra|Ünnepről.|Christmas falls on a Monday this year.|A karácsony idén hétfőre esik.|B2

= cut|cut|cut|Éles eszközzel választasz szét valamit, vagy kevesebbet hagysz belőle. Mindhárom alakja ugyanaz.
vág|Kés, olló.|Cut the bread, please.|Vágd fel a kenyeret, kérlek!|A2
megvágja magát|Visszaható névmással.|I cut myself with a knife.|Megvágtam magam egy késsel.|A2
csökkent|Költséget, adót, állást.|The company is cutting jobs.|A cég leépít.|B2
lerövidít, kihagy|Szöveget, jelenetet.|They cut two scenes from the film.|Két jelenetet kivágtak a filmből.|B2
`;

export const BASE_VERBS = [];
for (const line of RAW.split('\n')) {
    const s = line.trim();
    if (!s) continue;
    const f = s.replace(/^=\s*/, '').split('|').map(x => x.trim());
    if (s.startsWith('=')) BASE_VERBS.push({ v1: f[0], v2: f[1], v3: f[2], core: f[3], senses: [] });
    else BASE_VERBS[BASE_VERBS.length - 1].senses.push({ hu: f[0], why: f[1], ex: f[2], exHu: f[3], level: f[4] });
}
export const baseVerb = (v) => BASE_VERBS.find(b => b.v1 === v) || null;

// A kis szavak iranya: ebbol sokszor kitalalhato a jelentes. szo | mit ad hozza | peldak
export const PARTICLES = [
    ['up', 'fel, vagy teljesen, a végéig', 'get up, fill up, use up'],
    ['down', 'le, vagy kevesebb lesz', 'sit down, slow down, cut down on'],
    ['on', 'rá, bekapcsolva, vagy folytatódik', 'put on, turn on, carry on'],
    ['off', 'le, el, kikapcsolva', 'take off, turn off, set off'],
    ['out', 'ki, vagy kiderül, elfogy', 'go out, find out, run out of'],
    ['in', 'be', 'come in, check in, hand in'],
    ['away', 'el, távolra', 'go away, throw away, run away'],
    ['back', 'vissza', 'give back, call back, pay back'],
    ['over', 'át, újra végig', 'come over, think over, go over'],
    ['through', 'keresztül, végig', 'go through, look through, get through'],
];
