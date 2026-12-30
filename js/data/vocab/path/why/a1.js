// Miért így? Magyarázat és magyar mondat az alapszavakhoz (A1). Egy sor egy szó: angol szó|miért így|a példamondat magyarul|új angol példamondat, [benne a szó] (csak ha a szótár példája nem egész mondat).
export const LINES = `
the|Arra mutat, amiről mindketten tudjuk, melyik. Magyarul: az a bizonyos.|Nyitva van az ajtó.
be|Magyarul gyakran elhagyjuk, angolul soha: boldog vagyok, I am happy.|Boldog vagyok.|I [am] happy.
to|Irányt mutat: ahová tartasz. Ahol már ott vagy, oda „at” kell.|Iskolába járok.
and|Összeköt két dolgot. Hosszú felsorolásban csak az utolsó elé tedd.|Szeretem a teát és a kávét.
of|A magyar birtok fordítva: a családom fotója, a photo of my family.|Ez egy fotó a családomról.
in|Ha valami körülveszi: dobozban, szobában, városban.|A macska a dobozban van.
I|Mindig nagybetű, a mondat közepén is.|Anna vagyok.
it|Tárgyra és állatra. Időnél, időjárásnál is kell: It is cold.|Ez egy macska.
that|Ami távolabb van. Ami közel, az „this”.|Az a te helyed.
you|Te, ti és ön is ugyanaz a szó, nincs külön magázás.|A barátom vagy.
have|Magyarul nekem van, angolul én birtoklok: I have.|Két macskám van.
on|Ha hozzáér a felületéhez: asztalon, falon. A napok elé is ez jön: on Monday.|A könyv az asztalon van.
with|Akivel vagy amivel. Az ellentéte „without”, nélkül.|A szüleimmel élek.
do|Általános csinál. Kérdésnél és tagadásnál segítő szó is: Do you like it?|Mit csinálsz?
this|Ami közel van, kézzel eléred. Többes száma „these”.|Ez a táskám.
he|Csak férfi. Magyarul az ő mindenkire jó, angolul választani kell.|Ő a bátyám.
will|A jövő jele, utána az ige alapalakja jön: will call.|Holnap felhívlak.
at|Egy pontnál vagy: ajtónál, megállóban. Órával is ez jár: at five.|Most otthon vagyok.|I am [at] home now.
can|Utána „to” nélkül jön az ige: I can swim.|Tudok úszni.
not|A „be” ige után áll: I am not. Más igénél „do not” kell.|Nem vagyok fáradt.
but|Fordulatot jelez: az egyik igaz, de a másik is.|Olcsó, de jó.
from|Ahonnan jössz. A párja a „to”: from Budapest to London.|Magyarországról jöttem.|I am [from] Hungary.
we|Én és még valaki. Az ige elől nem hagyható el, mint magyarul.|Pécsen élünk.
my|Magyarul a szó végén jelöljük: házam. Angolul külön szó előtte: my house.|Nagy a házam.
they|Több ember vagy több tárgy is lehet.|Ők diákok.
or|Választást ad. Kérdésben is ugyanott áll, mint magyarul.|Teát vagy kávét?
your|Tied, tietek, öné: mind ez. A „you're” mást jelent: you are.|Ez a te táskád?
an|Azért van n a végén, hogy könnyebb legyen kimondani: an apple.|Minden nap megeszek egy almát.
all|Mindegyik együtt. Ha egyenként gondolod, akkor „every”.|Minden barátom itt van.
so|Következményt mutat: hideg volt, így kabátot vettem.|Hideg volt, ezért kabátot vettem fel.
get|Sokat tud, de az alapja: hozzád kerül valami. Múlt idő: got.|Kaptam egy levelet a barátomtól.|I [got] a letter from my friend.
his|Férfié. A birtokos neme számít, nem a tárgyé.|Az ő autója piros.
one|Számként egy. Az „a” is egy, de az nem számol: egy bizonyos.|Egy testvérem van.|I have [one] brother.
me|Az „I” párja, ha veled történik valami: call me.|Hívj fel holnap.
if|Feltétel. Utána nem jön „will”: If it rains.|Ha esik, otthon maradunk.
like|Tetszik vagy szereti. A „love” ennél erősebb.|Tetszik ez az ötlet.
make|Létrehozol valamit: teát, ételt. A „do” inkább tevékenység.|Csinálok egy teát.
go|Elmegy innen. Aki felénk tart, arra „come” kell.|Menjünk a parkba.
what|Bármi lehet a válasz. Ha pár dologból választasz, akkor „which”.|Mi a neved?
about|Szám előtt körülbelül. Téma előtt: valamiről.|Körülbelül tízkor érkezünk.|We arrive at [about] ten.
up|Irány: felfelé. Igék mellett is ott van: get up, felkel.|Az árak felmennek.
out|Kifelé, bentről. A párja „in”.|Menjünk el valahová ma este.
there|Ahová mutatsz. „There is” elején viszont azt jelenti: van.|Tedd oda.
when|Időpontra kérdez. Mondat közepén: amikor.|Mikor van a születésnapod?
say|Amit mondasz, az jön utána. Ha az is kell, kinek, akkor „tell”.|Mit mondasz?
time|Idő, és alkalom is: three times, háromszor.|Hány óra van?
who|Emberre kérdez. A w néma: „hú”.|Ki az?
no|Válasz a kérdésre. Főnév előtt is állhat: no money, nincs pénz.|Nem, nem értek egyet.
their|Az övék. Ugyanúgy hangzik, mint a „there”, de ez birtok.|Aranyos a kutyájuk.
she|Csak nő. Az ige s-t kap: she works.|Ő orvos.
her|Őt és az övé is, ha nőről van szó.|Kedvelem őt.
which|Kevés dologból választasz: ebből a háromból melyik?|Melyik színt szereted?
see|Magától látja a szemed. Ha szándékosan nézed: look, watch.|Nem látok a szemüvegem nélkül.
year|Életkornál is ez van: eighty years old.|Nyolcvan éves.
people|Többes szám, bár nincs s a végén: people are.|Sokan szeretik a pizzát.|Many [people] like pizza.
know|A k néma. Tényt tud és embert ismer.|Tudom a választ.
think|Véleményhez jó kezdés: I think. A th-nál a nyelved a fogak közt van.|Azt hiszem, igazad van.
new|Friss, nemrég készült vagy vett. Az ellentéte „old”.|Próbálja ki az új telefonunkat!
take|Innen visz el valamit. Ami ide jön, arra „bring” kell. Múlt idő: took.|Vigyél esernyőt, esik az eső.
how|Módra kérdez. Melléknévvel: how old, how long, milyen.|Hogyan írjuk?
other|A másik a kettőből. Ha még egyet kérsz: another.|Hol van a másik cipő?
some|Néhány vagy egy kevés. Állításban és kínálásnál használd.|Kérek néhány sütit.|I would like [some] cookies.
them|A „they” párja, ha velük történik valami.|Tegnap láttam őket.
also|Az ige elé kerül. A mondat végére inkább „too” jön.|Németül is beszél.
work|Dolgozik, és működik is: The lift doesn't work.|Irodában dolgozom.
want|Kérésnél nyers. Udvariasan: I would like.|Haza akarok menni.
now|Ebben a pillanatban. Gyakran -ing alakkal jár.|Csináld most!
come|Felénk, ide. Múlt idő: came.|Gyere ide, légy szíves.
our|A miénk. Előtte áll: our flat, lakásunk.|Kicsi a lakásunk.
its|Az övé, tárgynál, állatnál. Az „it's” mást jelent: it is.|A kutya az ételét eszi.
look|Odanézel. Ha megnevezed, mire, „at” kell: look at me.|Nézd! Egy lábnyom.
need|Magyarul szükségem van rá, angolul egyetlen ige: I need.|Szükségem van egy új telefonra.
good|Milyen? Jó. Ha azt kérdezed, hogyan, akkor „well”.|Ő jó ember.|She is a [good] person.
only|Korlátoz: ennyi, nem több.|Csak öt fontom van.
day|Egy teljes nap. A nappal is ez, az éjszaka „night”.|Negyven euró egy napra.
first|Sorrend. Elé „the” kell, ha főnév jön utána: the first day.|Én vagyok az első!
him|A „he” párja, ha vele történik valami.|Ismerem őt.
after|Idő szerint utána. Hely szerint „behind”, mögötte.|Iskola után focizom.
into|Mozgás befelé: in és to együtt.|Bement a szobába.
two|A w néma, úgy hangzik, mint a „too”.|Két húgom van.|I have [two] sisters.
over|Fölötte, és rajta át is: over the bridge, át a hídon.|Van egy lámpa az asztal fölött.|There is a lamp [over] the table.
give|Két dolog jön utána: kinek, mit. Give me the book.|Add ide a könyvet, kérlek.
any|Kérdésben és tagadásban váltja a „some” szót.|Van nálad pénz?
then|Ami utána jött. A „than” mást jelent: mint.|És aztán elmentünk.
find|Meglel. Amíg csak keresi, az „look for”. Múlt idő: found.|Nem találom a kulcsaimat.
back|Vissza, oda, ahol volt. Főnévként a hátad.|Gyere vissza hamar!
way|Út és mód is: ahogyan eljutsz valahová vagy valameddig.|Így lehet a legjobban tanulni.
us|A „we” párja, ha velünk történik.|Segítsetek nekünk!
these|A „this” többes száma: közeli dolgok.|Ezek a cipőim.
well|Hogyan? Jól. A „good” dolgot jellemez, a „well” cselekvést.|Szépen énekel.
thing|Bármi, aminek nem tudod a nevét.|Mi ez a dolog?
because|Okot mond: miért? Mert. Vessző nem kell elé.|Otthon maradtam, mert beteg voltam.
right|Jobb oldal és helyes is. „You are right”: igazad van.|A múzeum a jobb oldalon van.
man|Többes száma „men”, nem mans.|Öreg ember.|He is an old [man].
use|A „használt” ebből jön: used.|Használhatom a tollad?
here|Ahol te vagy. A párja „there”, ott.|Gyere ide!
where|Hol és hová is. A „to” nem kell mellé: Where are you going?|Hol laksz?
much|Amit nem számolsz darabra: víz, pénz, idő. Darabokra „many”.|Nincs sok vizünk.|We don't have [much] water.
very|Erősít a melléknév előtt. Igét nem erősít: ahhoz „very much” kell.|Nagyon kedves a szomszédom.|My neighbour is [very] nice.
really|Tényleg, komolyan. Kérdésként is jó: Really?|Tényleg nagyon tetszik.
life|Többes száma „lives”. Az igéje „live”, él.|Szép az élet.
great|Erősebb, mint a „good”. Válaszként is jó: Great!|Ez remek ötlet!
too|Melléknév előtt túl, a mondat végén is.|Túl meleg van.
show|Két dolog jön utána, mint a „give” után: show me the photos.|Mutasd meg a fotóidat.
play|Sporthoz és hangszerhez is ez kell: play tennis, play the piano.|A gyerekek a kertben játszanak.
why|Okra kérdez. A válasz „because” szóval kezdődik.|Miért gondolod ezt?
off|Az „on” ellentéte: lekerül róla, kikapcsol.|Vedd le a cipőd.
before|Idő szerint előtte. Hely szerint „in front of”.|Evés előtt moss kezet.
love|Erős érzés. Ételre, zenére is mondják: imádja.|Szeretlek.
game|Játék, aminek szabályai vannak, meccs is. A játékszer „toy”.|Tetszik ez a számítógépes játék.|I like this computer [game].
world|Mindig „the” jár elé: the world, mert csak egy van.|Be akarja utazni a világot.|She wants to travel around the [world].
tell|Utána kell, kinek: tell me. A „say” után nem.|Elmondta nekem az igazat.|He [told] me the truth.
many|Amit meg tudsz számolni. A többire „much”.|Sok könyvem van.|I have [many] books.
never|Magában tagad, nem kell mellé „not”: I never smoke.|Soha nem dohányzom.
long|Méretre és időre is: How long? Meddig?|Hosszú haja van.
those|A „that” többes száma: távolabbi dolgok.|Azok a te kulcsaid.
call|Telefonon hív, és nevez is: They call me Dani.|Hívj fel ma este.
start|Ugyanaz, mint a „begin”, csak hétköznapibb.|A film nyolckor kezdődik.
high|Falra, hegyre, árra. Emberre „tall” kell.|A fal nagyon magas.|The wall is very [high].
mean|Kérdésben „does” viszi az s-t: What does it mean?|Mit jelent ez a szó?
down|Lefelé. A párja „up”.|Az árak lemennek.
last|Az utolsó, vagy a legutóbbi: last week, múlt héten.|Ez az utolsó busz ma este.
part|Rész az egészből: part of.|Ez a film legjobb része.
home|Otthon, ahol élsz. Mozgásnál nincs „to”: go home.|Otthon vagyok.
help|Kétféleképp jó: help me do vagy help me to do.|Segítünk az embereknek.
best|A „good” legerősebb foka: good, better, best. „The” jár elé.|Ez a legjobb pizza a városban!|This is the [best] pizza in town!
old|Emberre idős, tárgyra régi. Kornál is ez van: ten years old.|Régi házban élünk.|We live in an [old] house.
feel|Melléknév jön utána, nem határozó: I feel good.|Hogy érzed magad ma?
change|Változik magától, és te is változtatod. Főnévként visszajáró pénz.|A dolgok változnak.
something|Állításban ezt mondd. Kérdésben és tagadásban „anything”.|Szeretnék enni valamit.
school|„Go to school”: iskolába jár, „the” nélkül.|Új iskolánk van.|We have a new [school].
same|Mindig „the” jár elé: the same.|Ugyanabba az iskolába járunk.
live|Ahol él, oda „in” kell: live in Budapest.|Egy kis lakásban lakunk.
end|Mind a kettő: a vége, és véget ér. „At the end”: a végén.|Várj a film végéig.
every|Egyes szám jön utána: every day, nem days.|Minden nap tanulok.|I study [every] day.
big|Méretre. A „great” inkább nagyszerű.|Nagy házuk van.|They have a [big] house.
three|A th-nál a nyelved a fogak között van, így nem lesz belőle „tree”, fa.|Három gyerekünk van.|We have [three] children.
between|Kettő között. Több dolog között „among”.|A bank és a posta között van.|It is [between] the bank and the post office.
name|„What's your name?” Név és nevez is.|Mi a könyv címe?
team|Csapat munkában és sportban is.|A csapatunk nagyon jó.|Our [team] is very good.
better|A „good” középső foka. Összehasonlításnál „than” jön utána.|Most sokkal jobban vagyok.
always|Az ige előtt áll, de a „be” után: I am always tired.|Mindig kávét iszom.
house|Az épület. Az otthon, ahol élsz, az „home”.|Van egy házuk vidéken.|They have a [house] in the country.
put|Múlt ideje ugyanaz: put, put, put.|Tedd a táskád a székre.
little|Kicsi és kedves. A „small” csak a méretről szól.|Egy kislány játszik ott.|A [little] girl is playing there.
family|Egy egység, de az igéje többes is lehet: my family are.|Nagy családom van.|I have a big [family].
another|Még egy vagy egy másik. An és other egybeírva.|Kérhetek még egy kávét?
win|Versenyt nyersz. Az ellenfelet „beat”. Múlt idő: won.|Aranyat nyer.
talk|Beszélgettek: talk to vagy with. A l néma.|Órákig beszélgettünk.
ask|Kérdez és kér. Ha kérsz valamit, „for” kell: ask for help.|Megkért, hogy segítsek.
under|Alatta. Kornál is: under eighteen.|A kutya az ágy alatt van.
far|Távol van tőle: far from.|A repülőtér messze van a központtól.
week|Egy hét. „At the weekend” viszont hétvégén.|Jövő héten találkozunk.
number|A telefonszám is „number”.|Írd le a számot.
group|Emberek vagy dolgok együtt: a group of.|Kis csoportokban dolgozunk.
friend|Az i néma: „frend”. „Make friends”: barátkozik.|Ő a legjobb barátom.|He is my best [friend].
read|Múlt ideje ugyanígy írjuk, de „red” a kiejtése.|Olvasd el a szöveget.
next|Ami közvetlenül utána jön. „Next to” viszont mellette.|Ezután add hozzá a tojást.
again|Még egyszer. A mondat végére kerül.|Mondd el újra, kérlek.
second|Második és másodperc is. Rövidítve 2nd.|Ez a második látogatásom.
city|Nagyváros. A kisebb város „town”.|Nagyvárosban élek.
please|Kérésnél szinte kötelező, nélküle udvariatlan.|Két kávét kérek.
mr|A családnév elé tedd, ne a keresztnév elé.|Jó reggelt, Smith úr!
a lot|Mennyit? Sokat. Főnév előtt „a lot of”.|Sokat eszem.
must|Erős kötelesség. A „mustn't” azt jelenti: tilos.|A piros lámpánál meg kell állni.
write|A w néma. Múlt idő: wrote.|Írd ide a neved.
sure|Válaszként is jó: Sure! Persze!|Biztos vagy benne?
pay|Amiért fizetsz, az elé „for” kell: pay for the coffee.|Készpénzzel fizetek.
run|Fut, és működtet is: run a business. Múlt idő: ran.|Fuss! Egy medve!
country|Ország, és „the country” vidék is.|Melyik országból jöttél?
someone|Egyetlen ember, nem tudjuk, ki. Kérdésben „anyone”.|Van valaki az ajtónál.
hold|A kezedben tartod. Múlt idő: held.|Fogd a kezem, kérlek.|[Hold] my hand, please.
stop|Ha abbahagyod, -ing jön utána: stop smoking.|Állj! Rendőrség!
night|„At night”: éjjel. A gh néma.|Éjszaka sötét van.
turn|Fordul. „Turn on”: bekapcsol, „turn off”: kikapcsol.|Fordulj balra.
money|Nincs többes száma: much money, nem many.|Pénzre van szükségem.
free|Ingyenes, szabad és ráérő is.|Vasárnaponként ingyenes.
head|Fej, és vezető is: head of the team.|Fáj a fejem.
hand|A kézfej. A kar „arm”.|Vacsora előtt moss kezet.
order|Rendel, és sorrend is: in order.|Rendelhetnek?
plan|Terv és tervez is. „I plan to” után ige jön.|Mik a terveid?
book|Könyv, igeként foglal: book a table.|Nyisd ki a könyved.
women|A „woman” többes száma. Kiejtve: „vimin”.|Sok nő dolgozik ennél a cégnél.
believe|Hisz neki: believe me. Hisz benne: believe in.|Hiszek Istenben.
few|Kevés darab. Az „a few” már néhány, az jobb hír.|Kevesen tudják ezt.|[Few] people know this.
left|Bal oldal. A „leave”, elmegy múlt ideje is.|Itt fordulj balra.
close|Igeként z-vel ejtjük. Melléknévként közeli, sz-szel.|Csukd be az ajtót, hideg van.
job|Egy állás, meg lehet számolni. A „work” maga a munka.|Új állása van.
line|Vonal és sor is.|Húzz egy vonalat a szó alá.
problem|„No problem”: semmi gond. Válasz a köszönetre is.|Mi a probléma?
month|Hónap. A hold „moon”, ebből jön a szó.|Jövő hónapban költözünk.|We are moving next [month].
hour|A h néma, ezért „an hour”. A falióra „clock”.|Két órát vártam.|I waited for two [hours].
open|Kinyit, és melléknévként nyitva: The shop is open.|Nyisd ki a könyved.
party|Buli, és politikai párt is.|Gyere el a bulimba!
small|Méretre mondjuk. Az ellentéte „big”.|Van egy kis kutyájuk.|They have a [small] dog.
girl|Lánygyerek. A valaki lánya „daughter”.|Ki az a lány?|Who is that [girl]?
person|Egy ember. Többen már „people”.|Nagyon kedves ember.
today|A „mai” is ez: today's news.|Milyen nap van ma?
different|Valamitől más: different from.|Nagyon különbözünk.
watch|Karóra, igeként pedig néz: watch TV.|Új karórám van.|I have a new [watch].
hard|Nehéz és kemény is. Az ellentéte „easy” vagy „soft”.|Ez a feladat nehéz.
question|Kérdést feltesz: ask a question.|Feltehetek egy kérdést?
face|Az arcod. „Face to face”: szemtől szembe.|Mosd meg az arcod.
break|Megtöri a munkát, ezért szünet. Igeként eltör.|Tízkor van szünetünk.|We have a [break] at ten.
early|Melléknév és határozó is, nem kap -ly véget.|Korán kelek.
story|Történet. Többes száma „stories”.|Ez egy régi történet.|This is an old [story].
water|Nem számoljuk darabra: some water, egy kis víz.|Hideg a víz.
word|Szó. A „world” világ, egy l a különbség.|Mit jelent ez a szó?
car|Autóval: by car, „the” nélkül.|Sok autó van.
hear|Magától hallja a füled. Ha figyelsz: listen.|Hallasz engem?
wait|Akire vársz, az elé „for” kell: wait for me.|Várj meg!
player|Play és -er: aki játszik.|Ez kétszemélyes játék.
nothing|Magában tagad: I have nothing. „Not” nem kell mellé.|Semmim sincs.
full|Tele van. „I'm full”: jóllaktam.|Tele volt a busz.
buy|Múlt idő: bought. A párja „sell”, elad.|Vegyél egyet, kapsz egyet ingyen!
understand|Nem kap -ing alakot: I understand, értem.|Nem értem.
everything|Egyes szám: everything is.|Minden kész.
die|Múlt idő: died. A halott „dead”.|Tavaly meghalt.
season|Évszak, és sorozatnál évad is.|Négy évszak van.|There are four [seasons].
bad|Fokozása: bad, worse, worst.|Rossz napom volt.|I had a [bad] day.
four|A „for” ugyanígy hangzik, de az u itt számot jelez.|Négytagú család vagyunk.
white|Fehérbor: white wine. A h néma.|A hó fehér.
study|Tankönyvből, vizsgára. A „learn” az, ha meg is tanulod.|Minden nap tanulok angolul.
music|Nincs többes száma és „a” sem kell elé.|Imádom a zenét.
meet|Találkozik, és megismerkedik: Nice to meet you. Múlt idő: met.|Találkozzunk hatkor.
video|Videó, filmre vesz is.|Nézd meg ezt a videót.|Watch this [video].
young|Fiatal. Fokozása: younger, youngest.|Nagyon fiatal.
send|Küld. Múlt idő: sent. A feladó „sender”.|Levelet küldök.
children|A „child” többes száma, s nélkül.|Segítünk a gyerekeknek.
fall|Esik, elesik. Múlt idő: fell. Az eső viszont „rain”.|Kidőlnek a fák.
kind|„What kind of”: milyen fajta. Emberről: kedves.|Milyen zenét szeretsz?
yes|Udvariasan rövid mondattal: Yes, I do.|Igen, egyetértek.
learn|A végén tudod is. A „study” maga a tanulás folyamata.|Új szavakat tanulunk.
everyone|Egyes szám: everyone likes, bár sokan vannak.|Mindenki kedveli őt.
American|Nemzetiség, mindig nagybetűvel.|Amerikai akcentusa van.
later|Late és -r: későbbre tolódik.|Később találkozunk.
kid|Barátibb, mint a „child”. Hivatalos levélbe ne ezt írd.|Játszanak a gyerekek.|The [kids] are playing.
black|Black coffee: tej nélküli kávé.|Fekete kávét kérek.
body|Az egész test. „Somebody”, valaki is ebből áll.|A mozgás jót tesz a testednek.
late|Elkésik: be late for. Az ellentéte „early”.|Ne késs el!
minute|Kiejtve „minit”. „Wait a minute”: várj egy percet.|Tíz percet vártunk.|We waited ten [minutes].
train|Vonattal: by train. Igeként edz.|Késik a vonat.
idea|„No idea!”: fogalmam sincs.|Ez jó ötlet.
share|Megosztod valakivel: share with.|Oszd meg a játékaidat.
drive|Autót vezet. Kerékpárnál, lónál „ride”. Múlt idő: drove.|Tudok vezetni.
class|Osztály és tanóra is.|Huszonöt diák van az osztályomban.
together|Egy helyen, egyszerre. Az „alone” ellentéte.|Menjünk együtt.
stand|Áll. „Stand up”: feláll. Múlt idő: stood.|Állj be a sorba.
light|Fény és lámpa. Melléknévként könnyű és világos.|Kapcsold fel a lámpát, kérlek.|Turn on the [light], please.
age|Hány éves? How old. Az „age” űrlapon áll.|Írd ide a korodat.|Write your [age] here.
student|Diák, egyetemista is. A „pupil” kisiskolás.|A szegedi egyetem hallgatója.
speak|Nyelvet beszél: speak English. Múlt idő: spoke.|Beszélek angolul.
room|Szoba, és hely is: no room, nincs hely.|Nagy szobám van.|I have a big [room].
five|Az f és a v is számít: „fájv”.|Ötkor nyit a bolt.
office|Munkahely: in the office. A posta „post office”.|Az irodám az ötödiken van.
maybe|A mondat elejére teszed. Egybeírva talán.|Talán legközelebb.
test|Teszt, orvosnál vizsgálat.|Ma tesztet írunk.
remember|Emlékszik, és nem felejt el: Remember to call.|Emlékszem az arcodra.
eye|Kiejtve pont, mint az „I”, én.|Kék szeme van.
grow|Nő, és termeszt is. Múlt idő: grew.|A gyerekek gyorsan nőnek.
food|Általában nem számoljuk, ezért nincs s a végén.|Szeretem az olasz ételeket.|I like Italian [food].
fire|„On fire”: ég, lángol.|Rakj tüzet.
news|S a végén, mégis egyes szám: The news is good.|Jó a hír.|The [news] is good.
important|Fontos valakinek: important to me.|Ez nagyon fontos.
university|„A university”, mert j hanggal kezdődik, nem u-val.|A nővérem Pécsre jár egyetemre.
date|Dátum, és megbeszélt találka is, abból lesz randi.|Hányadika van ma?
cost|Múlt ideje ugyanaz: cost. Kérdésben „does” kell.|Mennyibe kerül?
Information|Soha nem kap s-t, magyarul lehet információk is. A pult neveként nagybetűs.|Kérdezd meg az információs pultnál.
oh|Meglepetés vagy sajnálat, mint az ó.|Ó, nagyon sajnálom!
price|Amit kiírnak. Az igéje „cost”, kerül.|Nézd az árát.
sell|Múlt idő: sold. „Sold out”: elfogyott.|Autókat árulnak.
list|Lista valamiről: a list of.|Írj egy listát a szavakról.
easy|A „difficult” ellentéte. Súlyra „light” kell.|Könnyű volt a teszt.
boy|Fiúgyerek. A valaki fia „son”.|A fiú tízéves.
half|Az l néma. „Half past two” fél három, nem fél kettő!|Fél pizzát ettem.|I ate [half] a pizza.
often|Az ige elé teszed, mint az „always” szót.|Gyakran járunk moziba.
sound|Bármilyen hang. Az emberé „voice”.|Szeretem a tenger hangját.|I love the [sound] of the sea.
true|Az ellentéte „false”. Az igazság „truth”.|Igaz ez?
OK|Beleegyezés. Levélben barátnak írd, hivatalosba ne.|Rendben, áll az alku.
song|Dal. Az igéje „sing”, énekel.|Ez a kedvenc dalom.
south|Égtáj. Melléknévként „southern”.|Magyarország déli részén élünk.|We live in the [south] of Hungary.
history|Múltbeli események. A mese, sztori „story”.|A történelem a kedvenc tantárgyam.
eat|Múlt idő: ate, kiejtve „et” vagy „éjt”.|Reggelit eszem.
wrong|A w néma. „What's wrong?”: mi a baj?|Elnézést, téves szám.
air|Levegő. „By air”: repülővel.|Friss levegőre van szükségem.|I need some fresh [air].
short|Tárgyra rövid, emberre alacsony.|Rövid haja van.
building|A „build”, épít szóból. Az u néma.|Ez egy magas épület.|This is a tall [building].
star|Csillag az égen, és sztár is.|Az a legfényesebb csillag.|That is the brightest [star].
art|Művészet. A művész „artist”.|Rajzórán képeket festettünk.
lost|A „lose”, elveszít múlt ideje. „Get lost”: eltéved.|Eltévedtünk.
nice|Emberre, időre, tárgyra is jó.|Milyen szép nap!
market|Piac, a szupermarket is innen jön.|A piacon veszünk zöldséget.
miss|Angolul én hiányollak: I miss you. Buszt is lekésel vele.|Hiányzol.
happy|Valamivel elégedett: happy with.|Boldogok a vevők!
woman|Többes száma „women”, „vimin”.|Ki az a nő?|Who is that [woman]?
street|Házak között. Városok között „road”.|Mi a neve ennek az utcának?
heart|„By heart”: kívülről tudja.|Szívet rajzolt a lapra.
film|Az amerikai „movie” szót mond.|Szerepel egy új filmben.
phone|A „telephone” rövidítve.|Hívj a telefonomon.
son|Úgy hangzik, mint a „sun”. A lánya „daughter”.|A fiuk orvos.|Their [son] is a doctor.
example|„For example”: például.|Mondanál egy példát?
soon|„As soon as”: amint.|Hamarosan találkozunk.
picture|Kép, rajz és fotó is: take a picture.|Ez egy autó képe.|This is a [picture] of a car.
the future|Elé „the” kell: in the future.|A jövőben az autók repülni fognak.
answer|A w néma. Válasz és válaszol is.|Ez jó válasz.|That is a good [answer].
morning|„In the morning”: reggel. Déltől már „afternoon”.|Reggel futok.|I run in the [morning].
bank|Folyópart is lehet.|A bankba kell mennem.|I need to go to the [bank].
police|Többes szám: the police are here.|Hívd a rendőrséget!
north|Égtáj. Melléknévként „northern”.|Menj északra!|Go [north]!
mother|Megszólításként „Mum”.|Az édesanyja tanár.|Her [mother] is a teacher.
field|Szántóföld, és szakterület is.|A tehenek a mezőn vannak.
red|Piros és vörös is: red hair, vörös haj.|A piros autó az enyém.
third|Nem „threeth”: az első három sorszám rendhagyó.|A harmadikon lakunk.
moment|„At the moment”: épp most.|Várj egy pillanatot, kérlek.
baby|„Have a baby”: gyereke születik.|A baba alszik.
strong|Emberre, kávéra, szélre. A főneve „strength”.|Erős kávét kérek.|I'd like a [strong] coffee.
near|Nem kell utána „to”: near the station.|Van a közelben bank?
father|Megszólításként „Dad”.|Az édesapja orvos.|His [father] is a doctor.
sit|„Sit down”: leül. Múlt idő: sat.|Foglalj helyet.
road|Autóút. Átkelsz rajta: cross the road.|Légy óvatos, amikor átmész az úton.
child|Többes száma „children”.|Ő még gyerek.
board|Tábla. „On board”: a fedélzeten.|A tanár felírta a dátumot a táblára.
movie|Amerikai szó. Az angolok „film” szót mondanak.|Nézzünk meg egy filmet.|Let's watch a [movie].
drink|Ige és főnév is. Múlt idő: drank.|Vizet iszom.
goal|A sportban gól, az életben cél.|Remek gólt rúgott.
lose|Egy o. A „loose” két o-val azt jelenti: laza.|Mindig elveszítem a telefonom.
wear|Ruhát, szemüveget, ékszert is. Múlt idő: wore.|Mit veszel fel ma este?
town|A „city” nagyobb. „In town”: a városban.|Kisvárosban nőttem fel.
parent|Egy szülő. A rokon „relative”.|Az egyik szülőnek alá kell írnia a papírt.
cut|Múlt ideje ugyanaz: cut.|Vágd fel a kenyeret, kérlek.|[Cut] the bread, please.
fun|Élvezetes: It's fun. A „funny” az, amin nevetsz.|Ez jó móka!
fine|Hogy vagy? Jól. Büntetés, bírság is.|Jól vagyok, köszönöm.
March|A hónapok mindig nagybetűsek, és „in” jár eléjük.|Márciusban van a születésnapom.|My birthday is in [March].
enjoy|Utána -ing jön: enjoy reading.|Érezd jól magad a bulin!|[Enjoy] the party!
fast|Hogyan? Az is „fast”, nincs -ly.|Gyors a biciklim.
match|Meccs. Gyufa is, és igeként összeillik.|Láttad tegnap este a meccset?
west|Égtáj. Melléknévként „western”.|A nap nyugaton nyugszik le.|The sun sets in the [west].
finish|Utána -ing jön: finish eating.|Ötkor végzek a munkával.
behind|Hely szerint. Az ellentéte „in front of”.|A kert a ház mögött van.
six|Hat. A hatvan „sixty”, a hangsúly az elején.|Hatkor kelek.
quite|Eléggé. A „quiet” csendes: figyelj az e helyére.|Egész jó.
forget|Múlt idő: forgot. Ha otthon hagytad: left.|Elfelejtettem a házit.|I [forgot] my homework.
fan|Rajongó: a fan of. Ventilátor is.|Nagy rajongód vagyok.|I'm a big [fan] of yours.
ready|Készen áll valamire: ready for.|Kész a vacsora!
sometimes|A mondat elején és az ige előtt is állhat.|Néha főzök.
dog|Azt a kutyát, amelyik a tiéd, nyugodtan hívd „he” vagy „she” szóval.|A kutyánk a kertben alszik.
wife|Többes száma „wives”.|A felesége orvos.
visit|Nem kell utána „to”: visit London.|Meglátogattuk a várat.
walk|Az l néma. „Go for a walk”: sétálni megy.|Az erdőben sétálunk.
colour|Brit írás, amerikaiul „color”.|Milyen színű?
king|A felesége „queen”.|A katonák védik a királyt.|The soldiers protect the [king].
bill|Étteremben ezt kéred. Törvényjavaslat is.|A számlát kérem.
brother|Bátyó és öcs is. „Older” vagy „younger” mondja meg.|A bátyja Bécsben él.|Her [brother] lives in Vienna.
listen|A t néma. Utána „to” kell: listen to music.|Figyelj rám!
outside|Out és side: a kinti oldal.|Játsszunk kint!
summer|„In summer”: nyáron.|Nyáron a tónál vagyunk.|In [summer] we stay at the lake.
park|Főnévként park, igeként parkol.|A parkban focizunk.
page|„On page ten”: a tizedik oldalon.|Nézd a tizedik oldalt.
mum|Brit szó, amerikaiul „mom”.|Anya, hol a cipőm?
round|Kerek. Körbe is: all year round, egész évben.|Kerek asztalunk van a konyhában.
meeting|Munkahelyi megbeszélés. A „meet”, találkozik szóból.|Tízkor megbeszélésem van.|I have a [meeting] at ten.
cool|Hűvös is, de beszédben inkább menő.|Ez menő!
size|„What size?” Ruhánál és cipőnél így kérdezik.|Milyen méretet hordasz?
sleep|Múlt idő: slept. Elalszik: fall asleep.|Nyolc órát alszom.
card|„By card”: kártyával. Üdvözlőlap is.|Fizethetek kártyával?
ship|Nagy hajó. A kicsi „boat”.|Nagy hajót láttam.|I saw a big [ship].
church|„Go to church”: templomba jár, „the” nélkül.|Vasárnap templomba megyünk.
beautiful|Nőre, tájra, zenére. Férfira „handsome”.|Gyönyörű ez a kert.|This garden is [beautiful].
hate|Erős szó. Enyhébben: I don't like.|Utálok korán kelni.
June|Hónap előtt „in”, pontos nap előtt „on”.|Júniusban nyaralunk.|We go on holiday in [June].
perfect|Ennél nincs jobb, ezért nem fokozzuk.|Ez tökéletes!
photo|„Take a photo”: fényképez.|Ez szép fénykép.|This is a nice [photo].
arm|Kar, a válltól a kézig. Csak a kézfej „hand”.|Tízévesen eltörtem a karom.
TV|„On TV”: a tévében, nem in.|A tévében láttam.
paper|Anyagként nem számoljuk: a piece of paper.|Írd a válaszod egy papírra.
key|Amihez tartozik, az elé „to” kell: the key to the car.|Hol a kulcs?
blue|„Feel blue” annyi, mint szomorú.|Kék autóm van.|I have a [blue] car.
hot|Forró, meleg, és csípős is az ételnél.|Nagyon meleg van ma.
science|Az sc-ből a c néma: „szájensz”.|Természettudományból kísérletezünk.
sport|„Do sport”: sportol.|Imádom a sportot.
inside|In és side: a benti oldal.|Gyere be!
teach|Múlt idő: taught. A tanár „teacher”.|Történelmet tanít.
April|A hónapok nagybetűsek.|Áprilisban sokat esik.|It rains a lot in [April].
door|„At the door”: az ajtónál.|Csukd be az ajtót.
online|Hálózaton. Hol? Az is „online”.|Fent vagy a neten?
English|Nyelvként „the” nélkül, mindig nagybetűvel.|Angolul tanulok.
wall|„On the wall”: a falon.|A vár falai régiek.|The castle [walls] are old.
language|Amit beszélsz. A szádban lévő nyelv „tongue”.|Hány nyelven beszélsz?
sorry|Bocsánatkérés és sajnálat is. Ha megszólítasz valakit: excuse me.|Elnézést, nem értettem.
British|Angol, skót és walesi együtt. Az „English” csak az angol.|Brit, de Spanyolországban él.
travel|Az utazás általában. Egy konkrét út „trip”.|Imádok utazni.
gold|Az arany mint anyag. Aranyszínű: golden.|A doboz tele van arannyal.
July|A hangsúly a végén van: dzsuLÁJ.|Júliusban meleg van.|It is hot in [July].
voice|Ember hangja. Más hang „sound”.|Gyönyörű hangja van.|She has a beautiful [voice].
shop|Brit szó, amerikaiul „store”. „Go shopping”: vásárolni megy.|Jöjjön el a boltunkba!
green|Környezetbarát is: green energy.|Zöld a fű.
pull|Ajtón ez a felirat: húzni. A tolni „push”.|Húzd a kötelet!|[Pull] the rope!
favourite|Eleve a legkedvesebb, nem kell elé „most”.|Mi a kedvenc filmed?
east|Égtáj. Melléknévként „eastern”.|A nap keleten kel fel.|The sun rises in the [east].
ball|Labda, és bál is.|Labdázzunk!
cup|Csésze, benne forró ital. Kupa is a sportban.|Eltörte a kedvenc csészémet.
daughter|A gh néma: „dótör”.|A lányom hatéves.|My [daughter] is six.
message|„Leave a message”: üzenetet hagy.|Küldj egy üzenetet.
September|Rövidítve Sept.|Szeptemberben kezdődik az iskola.|School starts in [September].
fly|Múlt idő: flew. Főnévként légy.|Londonba repülünk.
usually|Az ige előtt áll, a „be” után.|Általában gyalog megyek dolgozni.
plant|Növény, ültet, és gyár, üzem is.|Öntözd meg a növényeket.
station|Vonatnál, metrónál. A buszmegálló „bus stop”.|Hogy jutok el az állomásra?
draw|Ceruzával. Festékkel „paint”. Múlt idő: drew.|Tudsz macskát rajzolni?
hospital|„In hospital”: kórházban fekszik.|A kórház az állomás közelében van.
gun|Lőfegyver általában.|Pisztoly volt a táskában.|There was a [gun] in the bag.
code|Kód. A programozó is ezt írja.|Mi a kód?|What is the [code]?
clean|Tiszta, és takarít is.|Tiszta a szobám.|My room is [clean].
deep|Milyen mély? How deep. A mélység „depth”.|A tó nagyon mély.|The lake is very [deep].
letter|Levél és betű is.|Levelet kaptam.|I got a [letter].
dream|Álom és álmodik. Amiről: dream about.|Kövesd az álmodat!|Follow your [dream]!
island|Az s néma: „ájlend”.|Egy kis szigeten élnek.|They live on a small [island].
fit|Emberre jó erőnlétű, ruhára jó a mérete.|Fitt szeretnék lenni.
bed|„Go to bed”: lefekszik, „the” nélkül.|Tízkor lefekszem.|I go to [bed] at ten.
oil|Étolaj és kőolaj is.|Olajat használunk.
animal|Állat. A házi kedvenc „pet”.|A kedvenc állatom az elefánt.
box|Többes száma „boxes”.|Nyisd ki a dobozt.
teacher|Teach és -er: aki tanít.|Kedves a tanárom.
table|Étkezőasztal, és táblázat is. Íróasztal „desk”.|A konyhaasztal új.|The kitchen [table] is new.
hey|Barátnak jó, idegennek inkább „hello”.|Szia, hogy vagy?
poor|Szegény, és sajnálat is: Poor you!|Szegények voltak, de boldogok.
football|Európában foci, Amerikában az „soccer”.|Iskola után focizunk.
blood|Két o, de „blad” a kiejtése.|Ott vér van!
October|A hónapok nagybetűsek.|Októberben színesek a fák.|The trees are colourful in [October].
river|A folyó neve elé „the” kell: the Danube.|A folyó hosszú.
dance|Táncol és tánc is.|Tud táncolni.
hair|Egyes szám, bár sok szál: her hair is long.|Hosszú haja van.
push|Ajtón ez a felirat: tolni.|Told meg az ajtót!|[Push] the door!
November|A hónapok nagybetűsek.|Novemberben hideg van.|It is cold in [November].
August|Kiejtve „ógöszt”.|Augusztusban zárva vagyunk.|We are closed in [August].
address|Két d, két s. E-mail-cím is.|Mi a címed?
text|Szöveg, és sms is. Igeként sms-t ír.|Írj egy üzenetet.
website|„On the website”: a weboldalon.|Jó ez a weboldal.|This [website] is good.
subject|Tantárgy, és e-mailnél a tárgy is.|Mi a kedvenc tantárgyad?
sea|Úgy hangzik, mint a „see”.|A tenger kék.
French|Francia ember, nyelv, étel. Az ország „France”.|A francia étel finom.
January|A hónapok nagybetűsek.|Januárban esik a hó.|It snows in [January].
born|Mindig „was” vagy „were” kell elé: I was born.|1995-ben születtem.
earth|Nagybetűvel a bolygó, kicsivel a talaj.|Szeresd a Földet!
tour|Körbevezetnek valahol. A gyalogtúra „hike”.|Városnézésre mentünk.|We went on a city [tour].
dark|Sötét. Színnél is: dark blue, sötétkék.|Nagyon sötét van itt.
doctor|Név előtt „Dr”. Magyarul doktor úr, angolul elég: Doctor.|Hívj orvost!
bar|Italbár, és rúd, szelet is: a bar of chocolate.|A bárban találkozunk.|We meet at the [bar].
super|Kiejtve „szúpör”.|Szuper!
seven|Hét, a szám. A naptári hét „week”.|Egy héten hét nap van.
tree|Élő fa. Az anyag „wood”.|Van egy nagy fa a kertben.|There is a big [tree] in the garden.
crazy|Őrült. „Crazy about”: megőrül érte.|Ez őrület!
hurt|Fáj és megsérült. Múlt ideje ugyanaz.|Senki sem sérült meg.
sister|Nővér és húg is, nincs külön szó.|Egy lánytestvérem van.
December|A hónapok nagybetűsek.|December a kedvenc hónapom.|[December] is my favourite month.
difficult|A „hard” hivatalosabb párja.|Az angol nyelvtan nehéz.
worker|Work és -er: aki dolgozik.|Jó dolgozó.|He is a good [worker].
count|Számol, darabonként. Aki mellett áll: count on, számít rá.|Számolj el tízig.
brown|Hajra, szemre is ez kell.|Barna szeme van.
welcome|Hová? „Welcome to”. „You're welcome”: szívesen.|Üdvözlünk Londonban!
window|„Shop window”: kirakat.|Az ablak nyitva van.
laugh|Kiejtve „láf”. Kinevet: laugh at.|Sokat nevettünk.
the internet|„On the internet”: az interneten, nem in.|Az internet mindent megváltoztatott.|[The internet] changed everything.
computer|Compute, számol, és -er: számológép volt eredetileg.|A számítógépemet használom.
pain|Főnév. Igeként „hurt”: my leg hurts.|Itt fáj.
seat|Ahová ülsz. A szék mint bútor „chair”.|Ez a te helyed.
husband|Férj. A párja „wife”.|A férje Skóciából való.
ten|„Ten to five”: tíz perc múlva öt.|Tíz percem van.|I have [ten] minutes.
band|Együttes. Szalag, pánt is.|Egy rockzenekarban játszik.|He plays in a rock [band].
tonight|Ma este, ma éjjel. Nem „today night”.|Mit csinálsz ma este?
funny|Amin nevetsz. Ami jó móka, az „fun”.|Ez vicces könyv.|This is a [funny] book.
cold|Hideg és nátha is: I have a cold.|Hideg az éjszaka.
wind|Főnév. A szeles „windy”.|Nagyon erős ma a szél.
tomorrow|Egy m, két r. Holnapután: the day after tomorrow.|Holnap találkozunk.
February|Az első r-t alig ejtjük.|Február rövid.|[February] is short.
hotel|A hangsúly a végén van: hoTEL.|Ötcsillagos szálloda.|It is a five-star [hotel].
feed|A „food” igéje. Múlt idő: fed.|Az anya eteti a kicsinyeit.
quick|Rövid ideig tart. A „fast” nagy sebességű.|Gyorsan! Hívd a 112-t!
radio|„On the radio”: a rádióban.|A rádióban hallottam.|I heard it on the [radio].
spring|Tavasz, és rugó, forrás is.|Húsvét tavasszal van.
eight|A gh néma: „éjt”.|Nyolckor kezdődik az iskola.
peace|Úgy hangzik, mint a „piece”, darab.|Békét akarunk.
ice|Jég. Jégkrém: ice cream.|Jég van az úton.|There is [ice] on the road.
thousand|Szám után nem kap s-t: three thousand.|Háromezer forintba kerül.
trip|Rövidebb út oda és vissza. „Go on a trip”.|Osztálykiránduláson voltunk Egerben.
Chinese|Ember, nyelv, étel. Az ország „China”.|A kínait nehéz megtanulni.
sing|Múlt idő: sang. Az énekes „singer”.|Együtt énekelünk.
floor|Padló és emelet is. A „ground floor” a földszint.|A kulcsok a padlón vannak.
heavy|Súlyra. „Heavy rain”: nagy eső.|Nagyon nehéz a táskám.
sun|Úgy hangzik, mint a „son”. Elé „the” kell.|Forró a nap.
hi|Köszönésnek. Búcsúzni „bye”.|Szia, Péter vagyok.
interesting|Ami érdekes. Akit érdekel, az „interested”.|Nagyon érdekes ez a könyv.
quickly|Quick és -ly: hogyan? Gyorsan.|Gyere gyorsan!
dad|Megszólításként nagybetűvel: Dad.|Apa vacsorát főz.
dollar|A jel az összeg elé kerül: $5.|Öt dollárba kerül.
cry|Sír, és kiált is. „She cries”: y-ból ie lesz.|Sír a baba.
driver|Drive és -er: aki vezet.|Óvatos sofőr.|He is a careful [driver].
ring|Gyűrű. Igeként cseng, csörög.|Gyémántgyűrűt kapott.|She got a diamond [ring].
weekend|Week, hét és end, vége.|Mit csinálsz a hétvégén?
camera|Fényképezőgép is, nem csak kamera.|Mosolyogj a kamerába!
hill|Domb. A „mountain” magasabb.|Felmentünk a dombra.|We climbed the [hill].
dress|Egyberuha nőknek. A ruha általában „clothes”.|Piros ruhát vett a bulira.
map|„On the map”: a térképen.|Megmutatnád a térképen?
slow|Lassú. Lassan: slowly.|Lassú a busz.|The bus is [slow].
Friday|Nap elé „on” kell, és nagybetűs.|Pénteken moziba megyünk.|We go to the cinema on [Friday].
beach|„On the beach”: a strandon.|A strandon fekszünk.|We are lying on the [beach].
gift|Angolul ajándék, németül méreg. Más szóval „present”.|Ez egy születésnapi ajándék.|This is a birthday [gift].
leg|A comb és a lábszár. A lábfej „foot”.|Fáradt a lábam a futás után.
wow|Csodálkozás, kiejtve „vau”.|Hű! Ez bámulatos!
hundred|Szám után nem kap s-t: two hundred.|Százan jöttek el.|A [hundred] people came.
rich|A „poor” ellentéte.|Nagyon gazdag.
wood|Anyag: made of wood. Az élő fa „tree”.|Fából készült.|It is made of [wood].
shape|„In good shape”: jó formában.|Milyen alakú?
cat|A kiscica „kitten”.|A macska a kanapén ül.
winner|Win és -er, két n-nel.|Ő a verseny győztese.|She is the [winner] of the show.
bag|Bármilyen táska, zacskó is.|Ez az én táskám.
jump|Ugrik. „Jump up”: felugrik.|Ugorj tízet.
cent|A dollár és az euró századrésze.|Egy dollár száz cent.
wake|Többnyire „wake up”. Múlt idő: woke.|Általában hatkor ébredek.
sweet|Édes. Többes számban „sweets”: édesség.|Túl édes ez a tea.
queen|A párja „king”.|A gonosz királynő tükörbe néz.|The wicked [queen] looks in the mirror.
plus|Meg. A párja „minus”.|Kettő meg kettő az négy.
German|Német. Az ország „Germany”.|Apa beszél németül.
flight|A „fly”, repül főneve.|Hatkor megy a gépem.
stone|Kő mint anyag és mint egy darab.|Kőfal veszi körül a házat.|There is a [stone] wall around the house.
farm|„On a farm”: tanyán, nem in.|A nagyszüleim tanyán élnek.
library|Ahonnan kölcsönzöl. A könyvesbolt „bookshop”.|A városi könyvtár ma nyitva van.|The city [library] is open today.
horse|„Ride a horse”: lovagol.|Minden hétvégén lovagol.
bear|Úgy hangzik, mint a „bare”, csupasz.|Egy barna medve él az erdőben.
mistake|Hibát „make” igével csinálsz, nem do.|Hibáztam.
writer|Write és -r. A w néma.|Krimiíró.|She is a crime [writer].
screen|Tévé, telefon, mozi: mindnél ez.|Túl kicsi a képernyőm.
cash|„Pay in cash”: készpénzzel fizet.|Nincs nálam készpénz.
yesterday|Múlt időt kér: I saw.|Tegnap láttam őt.
Sunday|Nap elé „on” kell, és nagybetűs.|Vasárnap templomba megyünk.
mountain|Hegységnél többes szám: the mountains.|Megmásszuk a hegyet.
bird|Madár. „Early bird”: korán kelő.|Egy kis madár énekel a fán.
winter|„In winter”: télen.|Télen síelünk.|We ski in [winter].
fish|Többes száma is „fish”: three fish.|Három hal van a tóban.
awesome|Beszélt nyelvi szó, vizsgalevélbe ne írd.|Ez király!
click|Amire kattintasz, az elé „on” kell.|Kattints a linkre.
ticket|„A ticket to London”: jegy Londonba.|Tessék, a jegyem.
hall|Lakásban előszoba, máshol nagy terem.|Hagyd a kabátod az előszobában.
lake|Nevénél nincs „the”: Lake Balaton.|A tóban úszunk.
village|Falu. „In a village”: falun.|Kis faluban nőttem fel.
Christmas|A t néma. „At Christmas”: karácsonykor.|Boldog karácsonyt!
foot|Többes száma „feet”. Gyalog: on foot.|Fáj a bal lábfejem.
bus|„By bus”: busszal. Felszáll: get on.|Busszal megyek.
airport|Air és port: légi kikötő.|A repülőtér húsz kilométerre van a várostól.
garden|Brit szó, amerikaiul „yard”.|Kertes házunk van.|We have a house with a [garden].
programme|Tévéműsor. A számítógépes program „program”.|Ez a kedvenc tévéműsorom.|This is my favourite TV [programme].
square|Négyzet, és tér is a városban.|A négyzetnek négy oldala van.
mrs|Férjezett nő neve előtt. Ha nem tudod: Ms.|Brownné a tanárom.
rose|Rózsa. A „rise”, felkel múlt ideje is.|Kaptam egy piros rózsát.|I got a red [rose].
evening|„Good evening” köszönés, „good night” búcsú.|Este olvasok.|I read in the [evening].
sick|Beteg. „Feel sick”: hányingere van.|A hajóút után rosszul vagyok.
the weather|Mindig „the” jár elé, és nincs többes száma.|És most az időjárás.
Saturday|Nap elé „on” kell, és nagybetűs.|Szombaton focizunk.|We play football on [Saturday].
fat|Emberre bántó, óvatosan használd.|A macskánk kicsit kövér.
dry|Száraz, és szárít is.|Száraz a fű.
metal|Fém, anyagnév.|Fémből van.|It is made of [metal].
mouth|Száj, folyónál torkolat.|Nyisd ki a szád, kérlek.
warm|Kellemesen meleg. A „hot” már forró.|Meleg a szoba.
wave|Hullám. Igeként integet.|Nagyok a hullámok.|The [waves] are big.
nine|Kilenc. A kilencedik „ninth”, e nélkül.|A fiam kilencéves.
flower|Úgy hangzik, mint a „flour”, liszt.|Gyönyörű virágot kaptam.|I got a beautiful [flower].
bridge|A d-t nem ejted külön.|Sok híd van Budapesten.
lock|Kulccsal zár. Csak becsuk: close.|Zárold a telefonod.
coffee|Két f, két e.|Minden reggel megiszom egy kávét.
cheap|Olcsó, néha silány is. Udvariasabban: not expensive.|Olcsó jegyet vettem.|I bought a [cheap] ticket.
everybody|Ugyanaz, mint az „everyone”. Egyes szám.|Mindenki itt van.
walking|Hobbiként: go walking.|A dombok közt túrázunk.
mobile|Brit szó, amerikaiul „cell phone”.|Hol a mobilom?|Where is my [mobile]?
sad|A „happy” ellentéte.|Ez szomorú film.
boat|Kis hajó, csónak. A nagy „ship”.|Csónakkal megyünk.
apple|„An apple”, mert magánhangzóval kezdődik.|Megettem egy piros almát.|I ate a red [apple].
glass|Pohár, anyagként üveg. „Glasses” szemüveg.|Tedd a poharat az asztalra.
actor|Act, játszik, és -or. Nő is lehet.|Híres színész.|He is a famous [actor].
healthy|Health, egészség és -y.|A zöldség egészséges.
restaurant|Franciából jön, a végén a t halk.|Van a közelben egy jó olasz étterem.
email|Főnév és ige is: I'll email you.|Írj egy e-mailt.
fresh|Ételre, levegőre. Édesvíz: fresh water.|Friss kenyeret veszek.|I buy [fresh] bread.
famous|Amiről híres: famous for.|Híres színész.
plane|Az „aeroplane” rövidítve. „By plane”: repülővel.|Késik a gép.
fourth|Négy és -th: így képzed a sorszámokat.|Ez a negyedik kávém.
sentence|Mondat, a bíróságon ítélet.|Írj egész mondatot.
theatre|Brit írás, amerikaiul „theater”.|Színházba megyünk ma este.|We are going to the [theatre] tonight.
boss|Főnök, hétköznapi szó.|Rendes a főnököm.|My [boss] is nice.
somebody|Ugyanaz, mint a „someone”.|Valaki elvitte az esernyőmet.
silver|Ezüst. Az első az „gold”, a harmadik „bronze”.|Ezüst nyaklánca van.|She has a [silver] necklace.
rain|„It's raining”: esik. Az „it” nem marad el.|Esik az eső.
Monday|Nap elé „on” kell, és nagybetűs.|Hétfőn dolgozom.|I work on [Monday].
guest|Az u néma. Akinél vendég: „host”.|Ma este vendégeink vannak.
Japanese|Nyelv, ember, étel. Az ország „Japan”.|Imádom a japán ételeket.
finger|A kézen. A lábujj „toe”.|Gyűrű van az ujján.
dinner|A nap fő étkezése, többnyire este.|Kész a vacsora!
television|„On television”: a tévében.|Jó film megy a tévében.
forest|Nagy erdő. A kisebb „woods”.|Az erdőben sétálnak.
cook|Főz, és szakács is. A „cooker” a tűzhely!|Apa vasárnaponként főz.
chair|Szék. A karosszék „armchair”.|Ez a szék fából van.|This [chair] is made of wood.
holiday|„On holiday”: nyaral. Amerikaiul „vacation”.|Nyaralni vagyunk.|We are on [holiday].
grey|Brit írás, amerikaiul „gray”.|Szürke ma az ég.
dear|Levél elején mindig ezzel kezdesz.|Kedves Anna, hogy vagy?
sky|„In the sky”: az égen, nem on.|Kék az ég.|The [sky] is blue.
kiss|Csókol, puszit is ad.|Jóéjtpuszit adott neki.
lift|Brit szó, amerikaiul „elevator”. Igeként felemel.|Lifttel menj a harmadikra.
wine|Red wine vörösbor, white wine fehérbor.|Szeretem a magyar bort.|I like Hungarian [wine].
fifth|Ve-ből f lesz: five, fifth.|Az ötödiken lakunk.
nurse|Férfi is lehet.|Az ápoló megmérte a lázam.
egg|„An egg”. A tükörtojás: fried egg.|Tojást eszem reggelire.|I have an [egg] for breakfast.
planet|Bolygó. A mi bolygónk: our planet.|A Föld egy bolygó.
museum|A hangsúly a közepén: mjúZÍum.|A múzeum ma zárva van.|The [museum] is closed today.
birthday|Birth, születés és day, nap.|Boldog születésnapot!
pound|Pénz, és súly is, körülbelül fél kiló.|Tíz fontba kerül.|It costs ten [pounds].
flat|Brit szó, amerikaiul „apartment”.|Kis lakásban élünk.
paint|Ecsettel. Ceruzával „draw”.|Virágokat fest.
busy|Emberre elfoglalt, helyre forgalmas.|Ma túl elfoglalt vagyok.
medicine|Bevenni „take” igével kell, nem eat.|Napi háromszor vedd be ezt a gyógyszert.
shirt|Ing. A póló „T-shirt”.|Fehér ing van rajta.
smile|Akire mosolyogsz: smile at.|Gyönyörű a mosolya.
prince|A párja „princess”.|A herceg fehér lovon jött.|The [prince] came on a white horse.
beer|Kiejtve „bír”. A „bear” medve.|Hideg sört kérek.|I'd like a cold [beer].
newspaper|News, hírek és paper, papír.|Nagyapám minden nap újságot olvas.
neighbour|Brit írás, a gh néma.|Nagyon kedvesek az új szomszédaink.
bottle|Palack. Az üveg mint anyag „glass”.|Vigyél magaddal egy üveg vizet.
wash|Kezet és ruhát is.|Moss kezet, kérlek.
pool|A „swimming pool” rövidítve.|Az uszoda este kilencig van nyitva.
lovely|Bár -ly a vége, melléknév.|Milyen szép nap!
tea|„A cup of tea”: egy csésze tea.|Kérsz egy csésze teát?
plate|Lapos tányér. A mély „bowl”.|Vacsora után mosd el a tányérokat.
excited|Örömteli izgalom. Ha ideges, „nervous”.|Annyira izgatott vagyok!
afternoon|After és noon: dél után.|Délután tanulok.|I study in the [afternoon].
girlfriend|Akivel jár. Csak barát: friend.|A barátnője orvos.|His [girlfriend] is a doctor.
moon|„The moon”, mert csak egy van.|Ma telihold van.|There is a full [moon] tonight.
Spanish|Nyelv és melléknév. Az ország „Spain”.|Spanyolul sok országban beszélnek.
ill|Brit szó a betegre. Amerikaiul „sick”.|Betegnek érzem magam.
lesson|Tanóra. „Have a lesson”: órája van.|Angolórám van.|I have an English [lesson].
flag|Zászló.|A magyar zászló piros, fehér és zöld.|The Hungarian [flag] is red, white and green.
circle|„In a circle”: körben.|Rajzolj egy kört.
hello|Bárkinek jó, telefonban is.|Köszönj a szomszédoknak.
clothes|Mindig többes szám. A th-t alig ejted.|Kell néhány új ruha.
useful|Use és -ful: haszonnal teli.|Ez hasznos könyv.|This is a [useful] book.
soft|Tapintásra puha. Üdítő: soft drink.|Ez a pulóver nagyon puha.|This jumper is very [soft].
bone|Csont, a halnál szálka.|A kutyának van egy csontja.
tired|Amiből elege van: tired of.|Fáradt vagyok.
sugar|Az s itt „s”: „sugör”.|Túl sok benne a cukor.|There is too much [sugar] in it.
ear|„Earring”: fülbevaló.|Az elefántoknak nagyon nagy füle van.
yellow|Sárga.|A banán sárga.
afraid|Mindig „be” kell elé, amitől: afraid of.|Félek a pókoktól.
chicken|Állat és hús is.|A csirke minden nap tojik.
pilot|Kiejtve „pájlet”.|A pilóta barátságos.
fruit|Többnyire nem számoljuk: some fruit.|Több gyümölcsöt kellene enned.
snow|„It's snowing”: havazik.|Sok hó van.|There is a lot of [snow].
expensive|Drága. Kedves értelemben „dear”.|Az autók drágák.
reader|Read és -er.|Sokat olvasok.
lunch|„Have lunch”: ebédel.|Egykor ebédelünk.
bell|Csengő és harang. „Ring the bell”: csenget.|Szól a csengő.
spell|Nevednél gyakran megkérdezik.|Hogy írják a nevét?
quiet|A „quite” más: eléggé.|Ez csendes utca.
cute|Babára, állatra. Emberre: vonzó is.|Milyen aranyos kiskutya!
kitchen|A „chicken” csirke, ne keverd.|Nagyon modern a konyha.
button|Ruhán és gépen is.|Nyomd meg a gombot.|Press the [button].
shoes|Pár, ezért többes: a pair of shoes.|Új cipő kell az iskolába.
milk|Nem számoljuk: a glass of milk.|Kérek egy pohár tejet.|I'd like a glass of [milk].
angry|Akire dühös: angry with.|Ne légy dühös.
monster|Szörny.|Szörny van az ágyam alatt!
neck|A torok belül „throat”.|A zsiráfnak hosszú nyaka van.
Italian|Az i rövid: iTEljön. Az ország „Italy”.|Imádom az olasz pizzát.
meat|Ételként. Az élő test húsa „flesh”.|A bátyám nem eszik húst.
orange|Szín és gyümölcs is.|Narancssárga sál van rajta.
cloud|A felhős „cloudy”. Felhőtárhely is ez.|Nagy fekete felhő van az égen.|There is a big black [cloud] in the sky.
concert|„Go to a concert”: koncertre megy.|Koncertre megyünk.|We are going to a [concert].
friendly|Bár -ly a vége, melléknév.|Nagyon barátságosak itt az emberek.
twenty|A húszas évek: the twenties.|Húszéves vagyok.
bike|A „bicycle” rövidítve. „By bike”: biciklivel.|Biciklivel megyek.
salt|Só. A sós „salty”.|Ideadnád a sót?
tower|Torony. Tower Bridge is innen kapta a nevét.|Magas torony áll ott.|There is a tall [tower] there.
hat|Kalap. A baseballsapka „cap”.|Vegyél kalapot.
Tuesday|Nap elé „on” kell, és nagybetűs.|Kedden angolom van.|I have English on [Tuesday].
boyfriend|Akivel jár. Csak barát: friend.|A barátja Bécsben él.|Her [boyfriend] lives in Vienna.
tag|Árcédula: price tag. A csoport tagja „member”.|Nézd meg az árcédulát.|Look at the price [tag].
Thursday|Nap elé „on” kell, th-val kezdődik.|Csütörtökön találkozunk.|We meet on [Thursday].
farmer|Farm és -er.|A gazda minden nap ötkor kel.
false|A „true” ellentéte.|Igaz vagy hamis?
slowly|Slow és -ly: hogyan? Lassan.|Beszélj lassan, kérlek.
shower|„Have” vagy „take a shower”: zuhanyozik.|Reggel zuhanyozom.|I have a [shower] in the morning.
loud|Hangos. Hangosan: loudly.|Nagyon hangos.
voter|Vote, szavaz és -r.|Fiatal szavazó.|He is a young [voter].
pet|Otthon tartott állat, kutya, macska.|Van otthon háziállatod?
breakfast|Break és fast: megtöröd az éjszakai böjtöt.|Hétkor reggelizünk.|We have [breakfast] at seven.
roof|A ház teteje. Más teteje „top”.|Beázik a tető.
cake|„A piece of cake”: szelet torta, és gyerekjáték is.|Születésnapi tortát sütök.|I'm making a birthday [cake].
tall|Emberre, fára, épületre. Hegyre „high”.|Nagyon magas.
singer|Sing és -er.|Híres énekes.
Wednesday|Az első d néma: „venzdéj”.|Szerdán úszom.|I swim on [Wednesday].
scared|Ő fél. Ami ijesztő, az „scary”.|Félek!
bathroom|Amerikaiul a vécét is így mondják.|A fürdőszoba a konyha mellett van.
mirror|„In the mirror”: a tükörben.|Nézz a tükörbe!|Look in the [mirror]!
toy|Játékszer. A szabályos játék „game”.|Ez a kedvenc játékom.|This is my favourite [toy].
cheese|Fényképezésnél ezt mondatják: Say cheese!|Kérek egy sajtos szendvicset.|I'd like a [cheese] sandwich.
careful|Care és -ful: gonddal teli. „Be” kell elé.|Légy óvatos!
bath|„Have a bath”: megfürdik kádban.|Este megfürdöm.|I have a [bath] in the evening.
coat|Hosszabb, télre. A rövid „jacket”.|Régi kabát van rajtam.|I am wearing an old [coat].
teeth|Egy fog „tooth”: oo-ból ee lesz.|Naponta kétszer moss fogat.
wet|A „dry” ellentéte.|Minden vizes.
knee|A k néma.|Térdre estem.
nose|Orr. A „nose” és „knows” ugyanúgy hangzik.|Piros az orrom a hidegtől.
dirty|A „clean” ellentéte.|Piszkos a ruhád.|Your clothes are [dirty].
basketball|Basket, kosár és ball, labda.|Szombaton kosárlabdázunk.|We play [basketball] on Saturday.
coin|Fémpénz. A papírpénz „note”.|Találtam egy régi érmét.|I found an old [coin].
princess|A -ss vég női alak: prince, princess.|A hercegnő a várban él.|The [princess] lives in the castle.
rice|Nem számoljuk, nincs s a végén.|A rizs nagyon népszerű Ázsiában.
sand|Homok. A homokos „sandy”.|Forró a homok.
guitar|Hangszer elé „the” kell: play the guitar.|Gitározni tanulok.
tiger|Kiejtve „tájgör”.|A tigris narancssárga, fekete csíkokkal.
thin|Vékony, emberre sovány. Udvariasabb a „slim”.|Ez vékony könyv.|This is a [thin] book.
pink|Rózsaszín.|Rózsaszín a baba szobája.
lion|Kiejtve „lájön”.|Az oroszlán az állatok királya.
bedroom|Bed, ágy és room, szoba.|A lakásban két hálószoba van.
chocolate|A második o kiesik: „csoklet”.|A csokoládé a kedvenc édességem.
knife|A k néma. Többes száma „knives”.|Vigyázz, éles a kés.
clock|Falon, asztalon. A karon „watch”.|Megállt a konyhai óra.|The kitchen [clock] stopped.
mouse|Többes száma „mice”. A számítógépé is ez.|Az egér fél a macskától.
pen|Toll. A ceruza „pencil”.|Kell egy toll.
bread|Nem számoljuk: a loaf of bread, egy kenyér.|Veszek kenyeret.|I'll buy some [bread].
Greek|Görög. Az ország „Greece”.|Görög salátát kérek.|I'd like a [Greek] salad.
castle|A t néma: „kászl”.|Egerben van egy régi vár.|There is an old [castle] in Eger.
uncle|A párja „aunt”, nagynéni.|Péter bácsikám Londonban él.|My [uncle] Péter lives in London.
actress|A -ss vég női alak. Ma sokszor nőre is „actor”.|Híres színésznő.|She is a famous [actress].
tail|Úgy hangzik, mint a „tale”, mese.|A kutya csóválja a farkát.
desk|Ahol írsz, dolgozol. Ahol eszel, az „table”.|Kicsi az íróasztalom.
pizza|Két z, mint magyarul.|Rendeljünk ma este pizzát.
hungry|Angolul éhes vagyok: „am” kell, nem have.|Éhes vagyok.
gym|„Go to the gym”: edzeni jár.|Hetente háromszor járok edzeni.
exam|„Take an exam” vizsgázik, „pass” átmegy.|Holnap angolvizsgám van.
the telephone|Hivatalosabb, mint a „phone”.|Bell találta fel a telefont.
cooking|Cook és -ing: maga a főzés.|Érdekel a főzés.
ugly|A „beautiful” ellentéte.|Csúnya ez az épület.|This building is [ugly].
brush|Kefe és kefél. Fogkefe: toothbrush.|Reggeli után fogat mosok.
jacket|Rövid kabát és zakó is.|Hozz dzsekit, lehet, hogy esni fog.
brave|Bátor. A „bravo” is innen ismerős.|Bátor katona volt.|He was a [brave] soldier.
robot|Cseh szóból jön, jelentése munka.|A robot tíz nyelven beszél.
tourist|Tour és -ist.|Nyáron Budapest tele van turistákkal.
swimming|Két m. „Go swimming”: úszni megy.|Az úszás jót tesz a hátadnak.
boring|Ami unalmas. Aki unatkozik, az „bored”.|Nagyon unalmas volt a film.
helpful|Help és -ful: segítséggel teli.|Nagyon segítőkész.
butter|„Bread and butter”: vajas kenyér.|Kérek vajat a kenyeremre.|I'd like [butter] on my bread.
duck|Kacsa. Igeként lebukik.|Egy kacsa úszik a tavon.
juice|Az i néma: „dzsúsz”.|Az almalé a kedvenc italom.
stamp|Bélyeg és pecsét is.|Két bélyeget kérek Európába.
grass|„On the grass”: a füvön.|Ne lépj a fűre!
potato|Többes száma „potatoes”, e-vel.|Egy kiló krumpli kell.
toilet|Brit szó. Udvariasan: Where is the toilet, please?|Hol van a vécé?|Where is the [toilet]?
snake|Kígyó.|Vigyázz, az a kígyó veszélyes.
bye|Csak búcsú. Köszönni „hi”.|Szia! Jó hétvégét!
pig|Az állat. A húsa „pork”.|A disznó a sárban hempereg.
sixth|Dátumnál sorszám kell: the sixth of May.|Ma május hatodika van.
thirty|A „thirteen” tizenhárom: ott a vége a hangsúlyos.|Harminc fok van ma.
honey|Méz, és becézés is: drágám.|Mézzel iszom a teát.|I drink tea with [honey].
cow|Az állat. A húsa „beef”.|A tehén tejet ad.
hug|Ölelés és ölel is.|Ölelj meg!
vegetable|A második e kiesik: „vedzstöbl”.|Edd meg a zöldséget!
`;
