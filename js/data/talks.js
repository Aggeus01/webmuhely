// Hangos magyarazat a nyelvtan tanfolyam lepeseihez: beszelgetos, kozvetlen szoveg, mintha egy tanar mesélne.
// Minden sor egy bekezdes; a {kapcsos zarojelben} levo reszt angol hang olvassa fel, a tobbit magyar hang.
// [[3]] = gondolkodasi szunet masodpercben, miutan a tanar kerdezett valamit.
// Tabla: [[b:szoveg]] felirja (*szo* = piros), [[p:2]] ramutat a 2. sorra (0 = cim), [[clr]] letorli.
export const TALKS = {
    ps: [
        'Szia! Na, figyelj, most nem a táblázatot fogom felolvasni neked. Inkább elmondom, hogyan gondolkodik egy angol, amikor ezt az igeidőt használja. Jó?',
        'Kezdjük egy kérdéssel. Ha valaki megkérdezi tőled egy buliban, hogy mit csinálsz, mit dolgozol, mit felelsz? [[3]] Valami olyasmit, hogy: irodában dolgozom. Ugye?',
        'Na most, te ezt nem éppen abban a pillanatban csinálod. Hiszen épp a buliban állsz. Ez egy általános dolog, a mindennapjaid része. És pont erre való az egyszerű jelen, a {Present Simple}: arra, ami úgy általában igaz rád.',
        'Angolul ez így hangzik: [[b:I work]] {I work in an office.} Hallod? {I work.} Én dolgozom. Semmi toldalék, semmi trükk. Az ige alapalakja.',
        'És ez a jó hír: majdnem mindenkinél így marad. [[b:you / we / they work]] {You work. We work. They work.} Te dolgozol, mi dolgozunk, ők dolgoznak. Magyarul minden személynél más a vége, angolul ugyanaz. Ez könnyebb, mint a magyar, nem?',
        'De van egy csavar. Egyetlen egy. Most próbáld ki: a feleségem irodában dolgozik. Szerinted hogy mondjuk? [[4]]',
        'Így: [[b:she work*s*]] {My wife works in an office.} Hallottad a végén? {works.} Egy kis s betű került az ige végére.',
        'Ezt úgy jegyezd meg, mint egy szabályt a harmadik emberre. [[b:he / she / it  →  *-s*]] Ha nem rólam, nem rólad, nem rólunk beszélek, hanem valaki másról, egyetlen emberről vagy egy dologról, akkor az ige kap egy s-t. {He works. She works. It works.} A kutya alszik: {The dog sleeps.}',
        '[[p:4]] Őszintén megmondom: ezt a kis s betűt még a haladók is elfelejtik. Szóval ha te is elfelejted néha, semmi gond. Csak figyelj rá, és egyre jobban fog menni.',
        'Most jön valami, ami nekünk, magyaroknak furcsa. Mondd magyarul: dolgozom. Kell elé, hogy én? [[2]] Nem kell, a dolgozom szóból tudjuk, ki dolgozik.',
        '[[clr]] Angolul viszont az ige nem árulja el, ki csinálja. [[b:*I* work   (nem: work)]] Ezért az angol mindig kiteszi az alanyt. Mindig. Nem mondhatod, hogy {work in an office.} Csak úgy, hogy {I work in an office.}',
        'Rendben. Most jön a tagadás. Hogy mondanád: nem szeretem a kávét? [[4]]',
        'Így: [[b:I *don’t* like coffee]] {I don\'t like coffee.} Bejött egy segítő szó, a {don\'t}. Az angol nem teheti a {not} szót csak úgy az ige mellé, kell neki egy segítő. Ez a segítő a {do}.',
        'És mi történik a harmadik személynél? Gondolj vissza az s betűre. Ő nem szereti a kávét. [[4]] [[b:she *doesn’t* like  (nem: likes!)]] {She doesn\'t like coffee.} A segítő itt {does} lett, és ő vitte el az s betűt. Ezért az igén már nincs: nem {likes}, hanem {like}.',
        '[[p:3]] Úgy képzeld el, hogy az s betű egy kis csomag. Valakinek vinnie kell, de csak egy valaki viheti. Ha ott van a {does}, ő viszi. Ha nincs ott, az ige viszi.',
        '[[clr]] A kérdés is ugyanígy működik. Itt laksz? [[b:*Do* you live here?]] {Do you live here?} És ő itt lakik? [[3]] [[b:*Does* she live here?]] {Does she live here?} Látod, megint a {does} viszi az s-t, az ige meg alapalakban marad.',
        'Még egy apróság a végére. Amikor elmondod, milyen gyakran csinálsz valamit, mondjuk mindig, általában, soha, ezek a szavak az ige elé kerülnek. [[b:I *always* drink coffee]] {I always drink coffee in the morning.} Mindig kávét iszom reggel.',
        '[[clr]] Na, foglaljuk össze, ahogy egy barátnak mondanám. [[b:I / you / we / they work]] [[b:he / she / it work*s*]] [[b:*don’t* / *doesn’t* + ige]] [[b:*Do* / *Does* ... ?]] Az egyszerű jelen az, ami általában igaz rád. Az ige alapalakban van, kivéve harmadik személyben, ahol kap egy s-t. Tagadáshoz és kérdéshez kell a {do} vagy a {does}. És az alany mindig ott van.',
        'Ennyi. Most próbáld ki a feladatokban, és ha valami nem megy, nyugodtan hallgasd meg újra.'
    ],
    be: [
        'Szia! Ebben a részben egy olyan igéről beszélgetünk, amit a magyarok szinte mind elrontanak az elején. Nem azért, mert nehéz, hanem mert magyarul sokszor el sem mondjuk. Ez a lenni ige, angolul {to be}.',
        'Nézd ezt a magyar mondatot: Péter tanár. Hol van benne az ige? [[3]] Sehol, ugye? Magyarul nem mondjuk, hogy Péter tanár van. Egyszerűen kihagyjuk.',
        'Az angol viszont nem hagyhatja ki. Egy angol mondatban mindig kell ige. Ezért így mondja: {Peter is a teacher.} Péter van tanár, ha szó szerint fordítjuk. Furcsa, de ez a lényeg.',
        'Próbáld ki: fáradt vagyok. Hogy mondanád? [[3]] {I am tired.} Vagy beszédben rövidebben: {I\'m tired.}',
        'A lenni igének három alakja van, és ezt tényleg érdemes egyszer jól megjegyezni. Az énhez {am} tartozik, csak ő. {I am.} Egyetlen emberhez vagy dologhoz {is}: {he is, she is, it is.} És minden máshoz {are}: {you are, we are, they are.}',
        'Egy trükk, ami nekem segített: az {am} az én saját szavam. Az {is} az egy emberé. Az {are} meg a csapaté, a többieké, és a tiéd, mert a {you} az angolban mindig {are}-t kap, akkor is, ha csak egy emberhez beszélsz.',
        'Most jön a jó hír. Emlékszel, a többi igénél kell a {do} a tagadáshoz meg a kérdéshez? A lenni igénél nem kell! Ő elég erős egyedül.',
        'Tagadni úgy tudsz, hogy mögé teszed a {not}-ot. Nem vagyok éhes: [[3]] {I\'m not hungry.} Kérdezni pedig úgy, hogy megfordítod a sorrendet. Te készen vagy: {You are ready.} Készen vagy? [[3]] {Are you ready?}',
        'Még egy fontos dolog, ami meglepő lehet. Az angol néha a lenni igét használja ott, ahol mi egészen mást mondunk. Mondd meg angolul, hány éves vagy. [[3]]',
        'Az angol azt mondja: {I\'m thirty.} Vagyis: harminc vagyok. Nem úgy, hogy harminc évem van. Ugyanígy: éhes vagyok, {I\'m hungry}, fázom, {I\'m cold}, igazad van, {you\'re right.}',
        'Szóval, ha egy dolgot viszel magaddal ebből: angolul a lenni ige nem maradhat ki. Ahol magyarul nincs ige, mert valaki valamilyen vagy valami, ott angolul ott van az {am, is} vagy {are}.',
        'Hallgasd meg nyugodtan még egyszer, aztán jöhet a gyakorlás.'
    ],
    this: [
        'Ebben a leckében két apró, de mindennap használt dolgot nézünk meg: a mutató szavakat és a birtokos szavakat.',
        'A mutató szavak: {this} és {that}. A {this} azt jelenti, ez, ami közel van hozzám. A {that} azt, az, ami távolabb van. {This is my phone. That is your car.}',
        'Többes számban is van alakjuk: {these} ezek, és {those} azok. {These shoes are new.} Ezek a cipők újak.',
        'Miért fontos? Mert boltban, utcán, otthon folyamatosan mutogatunk dolgokra. Ez kell ahhoz, hogy megmondd, mit kérsz.',
        'A birtokos szavak azt mondják meg, kié valami. {my} az enyém, {your} a tiéd, {his} az övé egy férfinál, {her} egy nőnél, {its} egy dolognál, {our} a miénk, {their} az övék.',
        'Magyarul ezt az ige végével vagy a főnév végével jelezzük: a házam. Angolul a szó elé tesszük: {my house}.',
        'Egy gyakori hiba: a {his} és a {her} összekeverése. Magyarul mindkettő az övé, nincs nem szerinti különbség. Angolul viszont figyelni kell: {his sister}, az ő húga, ha egy fiúról van szó. {Her sister}, ha egy lányról.',
        'Nézd át a táblázatot, és már gyakorolhatsz is.'
    ],
    havegot: [
        'Most a {have got} szerkezetről lesz szó, ami azt jelenti: van valamim.',
        'Miért fontos? Mert ezzel mondod el, mi van neked: család, háziállat, autó, vagy akár egy fejfájás. {I\'ve got a brother.} Van egy öcsém. {She\'s got a headache.} Fáj a feje.',
        'Magyarul azt mondjuk: nekem van. Angolul fordítva gondolkodunk: én birtoklok valamit. Ez elsőre furcsa, de gyorsan megszokod.',
        'A képzés: {I have got, you have got}, összevonva {I\'ve got}. Harmadik személyben {has got}, vagyis {she\'s got}.',
        'Tagadás: {I haven\'t got a car.} Nincs autóm. Kérdés: {Have you got a pen?} Van egy tollad?',
        'Fontos tudni, hogy ez főleg brit angol, és főleg beszédben használjuk. Az amerikaiak inkább azt mondják: {I have a car. Do you have a pen?} Mindkettő helyes.',
        'Lássuk a gyakorlást!'
    ],
    articles: [
        'Most jön valami, ami a magyaroknak sokszor fejtörést okoz: a névelők, {a, an} és {the}.',
        'Miért fontos? Mert szinte minden főnév előtt ott van valamelyik, és ha rosszul használod, a mondat azonnal idegenül hangzik.',
        'Az {a} és az {an} azt jelenti: egy. Akkor használjuk, ha valamiről először beszélünk, vagy mindegy, melyikről van szó. {I\'ve got a dog.} Van egy kutyám.',
        'Hogy {a} vagy {an}, azt a kiejtés dönti el, nem a betű. Ha a következő szó magánhangzóval kezdődik kiejtve, akkor {an}: {an apple, an hour.} Különben {a}: {a car, a university.}',
        'A {the} azt jelenti: a, az, vagyis egy konkrét dolog, amiről mindketten tudjuk, melyik az. {The dog is in the garden.} Az a kutya, akiről már beszéltünk.',
        'Egy jó ökölszabály: először {a}, utána {the}. {I saw a film yesterday. The film was great.}',
        'És van, amikor egyik sem kell: általánosságban, többes számban. {I like dogs.} Szeretem a kutyákat. Magyarul itt van névelő, angolul nincs.',
        'Ne ijedj meg, ez gyakorlással jön. Kezdjük el!'
    ],
    pc: [
        'Szia! Most egy olyan dolgot nézünk meg, ami magyarul egyáltalán nincs, ezért kicsit tovább beszélgetünk róla. Ez a folyamatos jelen, angolul {Present Continuous}.',
        'Kezdjük egy helyzettel. Csörög a telefonod, a barátod hív. Megkérdezi: mit csinálsz? Te épp a konyhában állsz, és főzöl. Mit felelsz magyarul? [[3]] Azt, hogy: főzök. Ugye?',
        'És most gondolj vissza az előző leckére. Ha valaki azt kérdezi, mit csinálsz általában a hétvégén, arra is mondhatod: főzök. Ugyanaz a szó, magyarul nincs különbség.',
        'Az angol viszont nagyon is különbséget tesz. Az egyik az, ami általában igaz rád. A másik az, ami éppen most, ebben a pillanatban zajlik. Mintha az angol mindig megkérdezné magától: ez a szokásom, vagy ez történik épp most?',
        'Ha éppen most történik, akkor így mondja: {I\'m cooking.} Hallod? Két rész van benne. Az elején a lenni ige, {I\'m}, a végén pedig az ige, egy {i n g} véggel: {cooking.}',
        'Próbáld ki: éppen olvasok. [[3]] {I\'m reading.} És: éppen tévét néz. [[4]] {She\'s watching TV.} Látod, a lenni ige igazodik az alanyhoz, ahogy tanultuk: {am, is, are.}',
        'Most hasonlítsuk össze a kettőt, mert ez a lényeg. {I work in an office.} Ez a munkám, általában így van. {I\'m working from home today.} Ma, most éppen otthonról dolgozom. Kivételes, ideiglenes dolog.',
        'Egy kép, ami segíthet: az egyszerű jelen olyan, mint egy fénykép az életedről. A folyamatos jelen meg olyan, mint egy élő videó: most, ebben a pillanatban mi történik.',
        'Jó hír: itt sem kell a {do}. A lenni ige van benne, és ő megoldja a tagadást meg a kérdést. Nem figyelsz: {You aren\'t listening.} Figyelsz? [[3]] {Are you listening?}',
        'És egy figyelmeztetés a végére. Vannak igék, amelyek nem cselekvést jelentenek, hanem állapotot. Például: tudni, szeretni, akarni, érteni. Ezek nem szeretik az {i n g} véget. Nem mondjuk, hogy {I\'m knowing}, hanem {I know.} Nem {I\'m wanting}, hanem {I want.}',
        'Miért? Mert a tudás nem egy olyan dolog, amit most éppen csinálsz, aztán abbahagysz. Az egyszerűen van. Ugyanígy a szeretet is.',
        'Összefoglalva: ha valami éppen most zajlik, vagy most ideiglenesen így van, akkor lenni ige plusz {i n g}. Ha általában így van, akkor egyszerű jelen. Mindig kérdezd meg magadtól: fénykép vagy videó?',
        'Na, próbáljuk ki a feladatokban!'
    ],
    someany: [
        'Ebben a részben a mennyiségekről beszélünk: {some, any, much} és {many}.',
        'Miért fontos? Vásárlásnál, étteremben, főzésnél mindig erről van szó: van-e még tej, kérsz-e még kenyeret, hány ember jön.',
        'A {some} azt jelenti: néhány, valamennyi. Állító mondatokban használjuk: {I\'ve got some apples.} Van néhány almám.',
        'Az {any} tagadásban és kérdésben jön: {I haven\'t got any money. Have you got any questions?}',
        'Kivétel: ha kínálunk vagy kérünk valamit, ott kérdésben is {some} a természetes: {Would you like some tea?}',
        'A {much} és a {many} azt jelenti: sok. A különbség: a {many} megszámolható dolgokra megy, {many books}, a {much} pedig megszámolhatatlanokra, {much water, much time}.',
        'Állító mondatban beszédben inkább azt mondjuk: {a lot of}. Ez mindkettőre jó: {a lot of books, a lot of time}.',
        'Kezdjük a gyakorlást!'
    ],
    can: [
        'Most két hasznos dolgot nézünk meg: a {can} szót és a felszólítást.',
        'A {can} azt jelenti: tud, képes valamire, vagy szabad valamit. {I can swim.} Tudok úszni. {Can I open the window?} Kinyithatom az ablakot?',
        'Miért fontos? Mert ezzel kérsz engedélyt, ajánlasz segítséget, vagy mondod el, mire vagy képes. Egy állásinterjún vagy egy boltban is nagyon kell.',
        'A {can} nagyon barátságos szó: minden személyben ugyanaz, nincs s betű a végén, és nem kell mellé {do}. {She can drive. Can you help me?} Tagadásban: {can\'t}.',
        'Utána mindig az ige alapalakja jön, {to} nélkül. Nem {I can to swim}, hanem {I can swim}.',
        'A felszólítás még egyszerűbb: csak az ige alapalakja. {Sit down. Open your books.} Tagadva: {Don\'t touch it.}',
        'Ha udvarias akarsz lenni, tegyél mellé egy {please}-t: {Please, sit down.}',
        'Jöhet a gyakorlás!'
    ],
    prep: [
        'Most a három leggyakoribb elöljárószóról lesz szó: {in, on} és {at}.',
        'Miért fontos? Mert ezekkel mondod meg, mikor és hol történik valami. Időpont egyeztetésnél, útbaigazításnál folyamatosan kellenek.',
        'Időnél van egy jó kép: egy tölcsér. A legnagyobb, legtágabb időkhöz {in} kell: hónap, év, évszak. {in May, in 2024, in summer.}',
        'Napokhoz és dátumokhoz {on}: {on Monday, on my birthday, on the 5th of May.}',
        'A pontos időponthoz pedig {at}: {at seven o\'clock, at noon, at the weekend.}',
        'Helynél hasonló a logika. {in} azt jelenti, benne: {in the box, in London.} {on} azt, rajta, a felületén: {on the table, on the wall.} {at} pedig egy pontot, helyszínt: {at the bus stop, at work.}',
        'Ezeket nem mindig lehet logikával levezetni, néha egyszerűen meg kell tanulni őket. A sok gyakorlás segít.',
        'Kezdjük!'
    ],
    past: [
        'Most a múlt idővel folytatjuk: egyszerű múlt, angolul {Past Simple}.',
        'Miért fontos? Mert ezzel mesélsz. Mit csináltál tegnap, hol voltál nyaralni, mi történt a munkahelyen. Minden történet ebben az igeidőben szól.',
        'Akkor használjuk, ha valami a múltban történt és befejeződött, és általában tudjuk is, mikor: {I visited my grandma yesterday.} Tegnap meglátogattam a nagymamámat.',
        'A szabályos igéknél egyszerű: az ige végére {e d} kerül. {work, worked. play, played.}',
        'Vannak viszont rendhagyó igék, amelyeknek saját múlt idejű alakjuk van. {go, went. see, saw. buy, bought.} Ezeket meg kell tanulni, de a leggyakoribbak hamar rögzülnek.',
        'Jó hír: múlt időben nincs s betű harmadik személyben. Mindenkinél ugyanaz az alak: {I went, she went, they went.}',
        'Tagadásnál és kérdésnél jön a {did}, és utána az ige visszamegy alapalakba. {I didn\'t go. Did you see it?} Nem {did you saw}, hanem {did you see}.',
        'Gyakori időhatározók: {yesterday, last week, two days ago, in 2010.}',
        'Ha ez megy, már el tudod mesélni a hétvégédet angolul. Gyakoroljunk!'
    ],
    pastc: [
        'Most a folyamatos múlt jön, angolul {Past Continuous}.',
        'Miért fontos? Mert ezzel festjük meg a háttért egy történetben. Mi zajlott éppen, amikor valami közbejött.',
        'Képzése: a lenni ige múlt ideje, {was} vagy {were}, és az ige ing-es alakja. {I was reading. They were playing.}',
        'A tipikus mondat így néz ki: {I was cooking when the phone rang.} Éppen főztem, amikor megszólalt a telefon. A főzés a háttér, folyamatos múlt. A csörgés a hirtelen esemény, egyszerű múlt.',
        'Úgy is elképzelheted, mint egy filmet: a folyamatos múlt a hosszú jelenet, az egyszerű múlt egy hirtelen vágás.',
        'Használjuk akkor is, ha egy adott időpontban zajlott valami: {At eight o\'clock I was having dinner.} Nyolckor éppen vacsoráztam.',
        'Jöhet a gyakorlás!'
    ],
    future: [
        'Most a jövőről beszélünk. Angolul két fő módja van: a {will} és a {going to}.',
        'Miért fontos? Mert terveket, ígéreteket, jóslatokat mondunk el vele. Mit csinálsz a hétvégén? Mi lesz holnap?',
        'A {will} a gyors, pillanatnyi döntés, ígéret vagy vélemény. Csörög a telefon, azt mondod: {I\'ll get it.} Majd én felveszem. Vagy: {I think it will rain.} Szerintem esni fog.',
        'A {going to} az előre eltervezett szándék. Már eldöntötted: {I\'m going to visit my parents this weekend.} Ezen a hétvégén meglátogatom a szüleimet.',
        'Akkor is a {going to} jön, ha valamit most látunk jönni: {Look at those clouds! It\'s going to rain.}',
        'A képzés: a {will} után mindig alapalak jön, minden személyben ugyanúgy: {she will go.} Tagadva: {won\'t}. A {going to} előtt pedig ott a lenni ige: {I\'m going to, she\'s going to.}',
        'Ne aggódj, ha néha összekevered. A legtöbb helyzetben megértenek. De a különbség finomságot ad a beszédednek.',
        'Gyakoroljunk!'
    ],
    comp: [
        'Most a fokozásról lesz szó: hogyan mondjuk, hogy valami nagyobb, jobb, a legszebb.',
        'Miért fontos? Mert folyamatosan összehasonlítunk: árakat, helyeket, embereket. Ez a vélemény kifejezésének alapja.',
        'Rövid melléknévnél a végére {e r} kerül, a felsőfoknál {e s t}, elé pedig {the}. {tall, taller, the tallest.} Magas, magasabb, a legmagasabb.',
        'Hosszabb melléknévnél nem toldalékolunk, hanem elé tesszük a {more} és a {most} szót: {beautiful, more beautiful, the most beautiful.}',
        'Összehasonlításnál a magyar mint helyett a {than} szót használjuk: {My brother is taller than me.}',
        'Van néhány rendhagyó alak, ezeket meg kell tanulni: {good, better, the best. bad, worse, the worst.}',
        'Ha két dolog egyforma, az {as} és {as} szerkezet jön: {She is as tall as her mother.} Olyan magas, mint az anyja.',
        'Jöhet a gyakorlás!'
    ],
    must: [
        'Most a kötelességről beszélünk: {must} és {have to}.',
        'Miért fontos? Mert szabályokat, kötelezettségeket, tanácsokat mondunk el vele. Munkahelyen, utazáskor, vizsgán is gyakran előkerül.',
        'Mindkettő azt jelenti: kell. A különbség finom. A {must} inkább belső kényszer, saját vélemény: {I must call my mum.} Fel kell hívnom anyát, én érzem így.',
        'A {have to} inkább külső szabály: {I have to wear a uniform at work.} Egyenruhát kell hordanom, ez a szabály.',
        'Tagadásnál viszont nagy a különbség, erre nagyon figyelj! {You mustn\'t smoke here.} Itt tilos dohányozni. {You don\'t have to come.} Nem muszáj eljönnöd.',
        'Tehát a {mustn\'t} tiltás, a {don\'t have to} pedig azt jelenti: nem kötelező. Ez a magyaroknak gyakori csapda.',
        'Múlt időben csak a {had to} létezik: {I had to work yesterday.}',
        'Gyakoroljunk!'
    ],
    linking: [
        'Ebben a leckében a kötőszavakról lesz szó, amelyekkel mondatokat kapcsolunk össze.',
        'Miért fontos? Mert ettől lesz a beszéded folyékony és felnőttes. Rövid, szaggatott mondatok helyett összefüggő gondolatokat mondasz.',
        'A legalapvetőbbek: {and}, és; {but}, de; {or}, vagy; {so}, ezért; {because}, mert.',
        'Például: {I was tired, so I went to bed.} Fáradt voltam, ezért lefeküdtem. {I went to bed because I was tired.} Lefeküdtem, mert fáradt voltam.',
        'Ellentétre ott van az {although}, bár: {Although it was cold, we went out.} Bár hideg volt, kimentünk.',
        'Időre: {when, while, before, after}. {I\'ll call you when I arrive.}',
        'Írásban, vizsgán különösen fontos, hogy változatosan használd őket. Az értékelők kifejezetten figyelik.',
        'Kezdjük!'
    ],
    tofor: [
        'Most egy kis, de gyakori kérdés jön: {to} vagy {for}?',
        'Miért fontos? Mert mindkettőt magyarul gyakran ugyanúgy fordítjuk, és ezért sokszor összekeverjük.',
        'A {to} irányt jelöl, vagy célt egy igével: {I\'m going to the shop. I came here to learn.} Eljöttem, hogy tanuljak.',
        'A {for} azt jelöli, kinek vagy minek a javára, illetve célt egy főnévvel: {This present is for you. I went out for a walk.}',
        'Egy jó ökölszabály: ha ige jön utána, akkor {to}. Ha főnév, akkor gyakran {for}. Nem úgy mondjuk, hogy {for buy}, hanem {to buy}.',
        'Időtartamnál is a {for} kell: {for two hours}, két órán át.',
        'Gyakoroljunk!'
    ],
    domake: [
        'Most a {do} és a {make} különbsége jön. Mindkettő azt jelenti: csinál.',
        'Miért fontos? Mert rengeteg állandó kifejezésben szerepelnek, és ha rosszat választasz, azonnal hallatszik.',
        'Az alapszabály: a {make} azt jelenti, létrehozunk valamit, ami utána ott van. {make a cake, make a mistake, make a decision.}',
        'A {do} inkább tevékenység, feladat, munka: {do homework, do the washing up, do sport.}',
        'Sok kifejezést viszont egyszerűen meg kell tanulni, mert nem mindig logikus. Például {make the bed}, beágyazni, de {do the shopping}, bevásárolni.',
        'Az a jó, ha kifejezésekként tanulod őket, nem külön szavakként. Erre szolgál a gyakorlás.',
        'Kezdjük!'
    ],
    gerund: [
        'Most egy haladóbb kérdés jön: ige után ing-es alak, vagy {to} és alapalak?',
        'Miért fontos? Mert ha két ige követi egymást, az első ige dönti el, hogy a második milyen alakban jön. És ezt nem lehet kitalálni, meg kell tanulni.',
        'Vannak igék, amelyek után ing jön: {enjoy, finish, mind, avoid.} Például: {I enjoy swimming.} Szeretek úszni.',
        'Mások után {to} és alapalak: {want, decide, hope, plan.} Például: {I want to swim.}',
        'Elöljárószó után mindig ing jön: {I\'m interested in learning English.}',
        'Néhány ige után mindkettő jó, és ugyanazt jelenti, például {like} és {start}. {I like swimming} és {I like to swim} is helyes.',
        'Érdemes listát készíteni, és mondatokban gyakorolni őket. Kezdjük!'
    ],
    pp: [
        'Most egy olyan igeidő jön, amelyet a magyarok a legnehezebbnek tartanak: a befejezett jelen, angolul {Present Perfect}.',
        'Miért nehéz? Mert magyarul nincs ilyen. Mi múlt időt használunk ott, ahol az angol ezt. De ha megérted a logikáját, nem ördöngösség.',
        'A lényeg: a múlt és a jelen összekapcsolása. Valami a múltban történt, de most is számít, most is van hatása.',
        'Például: {I\'ve lost my keys.} Elvesztettem a kulcsom. És most sincs meg, ezért nem tudok bemenni. A hangsúly a jelenlegi helyzeten van.',
        'Életbeli tapasztalatra is ezt használjuk, ha nem mondjuk meg, mikor: {I\'ve been to London.} Voltam már Londonban. Valamikor az életemben.',
        'És akkor is, ha valami a múltban kezdődött, és még most is tart: {I\'ve lived here for ten years.} Tíz éve lakom itt, és még most is.',
        'A képzés: {have} vagy {has}, és az ige harmadik alakja. {I have worked. She has seen.}',
        'Itt a fontos határ: ha konkrét múltbeli időpontot mondasz, mint {yesterday} vagy {last year}, akkor egyszerű múlt kell. Nem {I\'ve seen him yesterday}, hanem {I saw him yesterday}.',
        'Tipikus kísérő szavak: {already, yet, just, ever, never, for, since.}',
        'Ez sok gyakorlást igényel, de megéri. Kezdjük!'
    ],
    ppc: [
        'Most a befejezett jelen egy változata jön: a befejezett folyamatos jelen, angolul {Present Perfect Continuous}.',
        'Miért fontos? Mert ezzel mondjuk el, mióta csinálunk valamit, és ezzel hangsúlyozzuk magát a folyamatot, az időtartamot.',
        'Képzése: {have been} vagy {has been}, és az ing-es alak. {I\'ve been waiting for an hour.} Egy órája várok.',
        'Magyarul ezt jelen idővel mondjuk: egy órája várok. Angolul viszont a jelen idő itt hibás. Nem {I wait for an hour}.',
        'Használjuk akkor is, ha egy most látható eredmény egy folyamat következménye: {You\'re out of breath. Have you been running?} Lihegsz. Futottál?',
        'A különbség a sima befejezett jelentől: az eredményt mondja meg, hogy hányat, mennyit. {I\'ve written three emails.} Ez pedig a folyamatot: {I\'ve been writing emails all morning.}',
        'Gyakoroljunk!'
    ],
    pastp: [
        'Most a befejezett múlt jön, angolul {Past Perfect}.',
        'Miért fontos? Mert ezzel mondjuk el, hogy valami a múltban egy másik múltbeli esemény előtt történt. A múlt múltja.',
        'Képzése egyszerű: {had} és az ige harmadik alakja, minden személyben ugyanúgy. {I had finished. She had left.}',
        'A tipikus mondat: {When I arrived, the train had already left.} Mire odaértem, a vonat már elment. Először a vonat ment el, utána érkeztem én.',
        'Hasonlítsd össze ezzel: {When I arrived, the train left.} Ez azt jelenti, hogy amikor odaértem, akkor indult el. Egészen más!',
        'Történetek mesélésénél, és később a függő beszédben és a feltételes mondatokban is nagyon fontos lesz.',
        'Kezdjük!'
    ],
    usedto: [
        'Most a {used to} szerkezetről beszélünk.',
        'Miért fontos? Mert ezzel mondod el, mi volt régen szokás, de ma már nem így van. Gyerekkori emlékek, régi szokások.',
        'Például: {I used to play football.} Régen fociztam, de már nem. Vagy: {She used to live in Budapest.} Régen Budapesten lakott.',
        'Magyarul ezt gyakran a szokott szóval vagy a régen szóval mondjuk.',
        'Képzése minden személyben ugyanaz: {used to} és az ige alapalakja. Tagadás és kérdés a {did} segítségével: {I didn\'t use to like it. Did you use to smoke?} Figyelj, itt elmarad a d betű a végéről!',
        'Vigyázz, mert van egy hasonló szerkezet, a {be used to}, ami azt jelenti: hozzá van szokva valamihez. {I\'m used to getting up early.} Az egészen más.',
        'Gyakoroljunk!'
    ],
    cond1: [
        'Most a feltételes mondatok jönnek: a nulladik, az első és a második típus.',
        'Miért fontos? Mert ezekkel mondjuk el, mi történik, ha valami teljesül. Tervek, figyelmeztetések, álmok. A vizsgákon is mindig előkerülnek.',
        'A nulladik típus az általános igazság. Mindkét tagban jelen idő: {If you heat water to 100 degrees, it boils.} Ha száz fokra melegíted a vizet, felforr. Ez mindig így van.',
        'Az első típus a valós lehetőség a jövőben. Az {if} után jelen idő, a másik tagban {will}: {If it rains, I\'ll stay at home.} Ha esik, otthon maradok.',
        'Itt a leggyakoribb hiba: az {if} után nem jön {will}! Nem {if it will rain}, hanem {if it rains}. Magyarul is jelen időt mondunk: ha esik.',
        'A második típus a valószerűtlen, elképzelt helyzet. Az {if} után múlt idő, a másik tagban {would}: {If I had a lot of money, I would travel the world.} Ha sok pénzem lenne, beutaznám a világot.',
        'Figyeld meg: itt a múlt idő nem a múltról szól, hanem arról, hogy ez csak képzelet. Magyarul ezt a feltételes móddal mondjuk: lenne, utaznék.',
        'Egy kis extra: a második típusban a lenni igénél gyakran {were} áll minden személyben: {If I were you, I would go.} A helyedben elmennék.',
        'Kezdjük a gyakorlást!'
    ],
    relative: [
        'Most a vonatkozó mondatokról lesz szó, angolul {relative clauses}.',
        'Miért fontos? Mert ezekkel pontosítasz, hogy kiről vagy miről beszélsz. Két rövid mondat helyett egy elegánsat mondasz.',
        'Magyarul ezek az aki, ami, amely kezdetű mondatrészek. Angolul: {who} emberekre, {which} dolgokra, és {that}, ami mindkettőre jó.',
        'Például: {The man who lives next door is a doctor.} A férfi, aki a szomszédban lakik, orvos. {The book which I bought is great.}',
        'A {where} helyre vonatkozik: {This is the house where I was born.} Ez az a ház, ahol születtem. A {whose} birtokot jelöl: {the girl whose father is a pilot.}',
        'Egy gyakori magyar hiba: a {what} használata a {which} helyett. Nem {the book what I read}, hanem {the book which I read} vagy {the book that I read}.',
        'Gyakoroljunk!'
    ],
    passive: [
        'Most a szenvedő szerkezet jön, angolul {Passive Voice}.',
        'Miért fontos? Mert akkor használjuk, ha nem az a fontos, ki csinálta, hanem az, hogy mi történt. Hírekben, hivatalos szövegekben, leírásokban nagyon gyakori.',
        'Például: {The bridge was built in 1849.} A hidat 1849-ben építették. Nem az a lényeg, hogy kik építették, hanem a híd.',
        'Képzése: a lenni ige a megfelelő igeidőben, és a főige harmadik alakja. {English is spoken here.} Itt angolul beszélnek. {The letter was sent yesterday.}',
        'Magyarul ezt gyakran többes szám harmadik személlyel mondjuk: építették, beszélnek. Angolul a szenvedő szerkezet a természetes.',
        'Ha mégis meg akarod mondani, ki csinálta, a {by} szót használod: {The book was written by a famous author.}',
        'Minden igeidőben működik. Csak a lenni igét kell a megfelelő időbe tenni: {is built, was built, has been built, will be built.}',
        'Kezdjük!'
    ],
    reported: [
        'Most a függő beszéd jön, angolul {Reported Speech}.',
        'Miért fontos? Mert ezzel adod tovább, amit valaki más mondott. Pletyka, munkahelyi üzenet, vagy egy telefonbeszélgetés elmesélése.',
        'A lényeg: ha a bevezető ige múlt időben van, mint a {said} vagy a {told}, akkor az idézett mondat igeideje egy lépéssel hátrébb lép.',
        'Például Anna azt mondja: {I am tired.} Te továbbadod: {Anna said that she was tired.} Az {am} lett {was}.',
        'A jelen múlt lesz, a múlt pedig befejezett múlt: {I saw him} helyett {She said she had seen him.} A {will} pedig {would} lesz.',
        'Magyarul ezt nem csináljuk: azt mondta, hogy fáradt. Ezért figyelni kell rá.',
        'A névmások és az időhatározók is változnak a nézőpont szerint: {I} lesz {she}, {tomorrow} lesz {the next day}, {here} lesz {there}.',
        'Kérdéseknél pedig a kérdő szórend kijelentő szórendbe fordul: {Where do you live?} Helyette: {He asked me where I lived.}',
        'Gyakoroljunk!'
    ],
    cond2: [
        'Most a feltételes mondatok haladó része jön: a harmadik típus és a vegyes típus.',
        'Miért fontos? Mert ezzel beszélünk a múltbeli lehetőségekről, megbánásról, arról, mi lett volna, ha. Ez már igazi B2-es szint.',
        'A harmadik típus a múltról szól, ami már nem változtatható meg. Az {if} után befejezett múlt, a másik tagban {would have} és harmadik alak.',
        'Például: {If I had studied harder, I would have passed the exam.} Ha jobban tanultam volna, átmentem volna a vizsgán. De nem tanultam, és nem mentem át.',
        'Egy gyakori hiba: {if I had know}. Helyesen: {if I had known}. Mindig harmadik alak kell!',
        'A vegyes típus a múltat és a jelent köti össze: egy múltbeli dolog hatása a mára. {If I had taken that job, I would be rich now.} Ha elvállaltam volna azt az állást, most gazdag lennék.',
        'Lassan, mondatonként érdemes gyakorolni, és mindig gondold végig: múltról vagy jelenről szól az egyik és a másik tag.',
        'Kezdjük!'
    ],
    wish: [
        'Most a bárcsak mondatok jönnek: {I wish}.',
        'Miért fontos? Mert ezzel fejezzük ki a vágyainkat és a megbánásunkat. Nagyon emberi, és sokat elárul arról, hogyan érzel.',
        'Ha a jelenre vonatkozik a vágy, múlt időt használunk: {I wish I had more time.} Bárcsak több időm lenne. Most nincs.',
        'Ha a múltat bánjuk, befejezett múltat: {I wish I hadn\'t said that.} Bárcsak ne mondtam volna azt.',
        'Ha valaki más viselkedése zavar, és azt szeretnéd, hogy megváltozzon, a {would} jön: {I wish you would stop talking.} Bárcsak abbahagynád a beszédet.',
        'Ugyanígy működik az {If only} is, csak erősebb érzelemmel: {If only I knew the answer!}',
        'Gyakoroljunk!'
    ],
    modals: [
        'Most arról lesz szó, hogyan fejezzük ki a valószínűséget: {must be, can\'t be, might be}.',
        'Miért fontos? Mert gyakran nem tudunk valamit biztosan, csak következtetünk. Ezekkel a szavakkal mondod meg, mennyire vagy biztos a dolgodban.',
        'Ha szinte biztos vagy benne, hogy igaz: {must}. {He must be at home, the lights are on.} Biztosan otthon van, ég a villany.',
        'Ha szinte biztos vagy benne, hogy nem igaz: {can\'t}. {That can\'t be true!} Ez nem lehet igaz!',
        'Ha lehetséges, de nem biztos: {might, may, could}. {She might be late.} Lehet, hogy késik.',
        'A múltra vonatkozóan {have} és harmadik alak jön utána: {He must have forgotten.} Biztosan elfelejtette. {She can\'t have seen us.} Nem láthatott minket.',
        'Kezdjük a gyakorlást!'
    ],
    future2: [
        'Most a jövő idő két haladó formája jön: a folyamatos jövő és a befejezett jövő.',
        'Miért fontos? Mert ezekkel pontosabban beszélhetsz a jövőről. Mi fog éppen zajlani egy adott pillanatban, és mi lesz addigra kész.',
        'A folyamatos jövő: {will be} és ing-es alak. {This time tomorrow I\'ll be lying on the beach.} Holnap ilyenkor a strandon fogok feküdni.',
        'A befejezett jövő: {will have} és harmadik alak. {By next year, I will have finished my studies.} Jövő évre befejezem a tanulmányaimat.',
        'A befejezett jövő tipikus jele a {by}, ami azt jelenti: valamire, valameddig. {By Friday, by the time you arrive.}',
        'Gyakoroljunk!'
    ],
    caus: [
        'Most a műveltetés jön, angolul {causative}.',
        'Miért fontos? Mert gyakran nem mi magunk csinálunk valamit, hanem mással csináltatjuk meg. Fodrászat, autószerelő, takarítás.',
        'A szerkezet: {have} vagy {get}, a tárgy, és a harmadik alak. {I had my hair cut.} Levágattam a hajam. Nem én vágtam le, hanem a fodrász.',
        'Ha azt mondod: {I cut my hair}, az azt jelenti, hogy te magad vágtad le! Nagy különbség.',
        'A {get} egy kicsit lazább, beszélt nyelvi: {I need to get my car repaired.} Meg kell javíttatnom az autómat.',
        'A {make} és a {let} is idetartozik. {make somebody do something}, kényszerít valakit valamire. {let somebody do something}, megenged valakinek valamit. Utána alapalak jön, {to} nélkül.',
        'Kezdjük!'
    ],
    order: [
        'Most egy összefoglaló lecke jön: a szórend minden igeidőben.',
        'Miért fontos? Mert az angol mondat szórendje sokkal kötöttebb, mint a magyar. Magyarul szinte bármilyen sorrendben mondhatod a szavakat, angolul nem.',
        'Az alapszabály: alany, állítmány, tárgy, aztán hely és idő. {I bought a new car in Budapest last year.}',
        'A kérdésben a segédige az alany elé kerül: {Have you seen it? Did she call? Will they come?}',
        'A gyakoriságot jelző szavak a főige elé kerülnek, de a lenni ige mögé: {I always eat breakfast. She is always late.}',
        'Ez a lecke összefoglalja, amit eddig tanultál. Ha itt valami nem megy, nyugodtan menj vissza az adott igeidőhöz.',
        'Kezdjük!'
    ],
    inversion: [
        'Most a legmagasabb szintre lépünk: inverzió és kiemelés.',
        'Miért fontos? Mert ez teszi a beszédet és az írást igazán választékossá. C1-es vizsgán, hivatalos szövegben ez a különbség egy jó és egy kiváló válasz között.',
        'Az inverzió azt jelenti, hogy néhány tagadó vagy korlátozó szó után a mondat kérdő szórendet kap, pedig nem kérdés.',
        'Például: {Never have I seen such a beautiful place.} Soha nem láttam még ilyen gyönyörű helyet. A {never} előre került, és utána fordított a sorrend.',
        'Hasonló szavak: {Rarely, Seldom, Not only, Hardly, No sooner, Under no circumstances.} {Not only did he lie, but he also stole.}',
        'A kiemelésnél egy mondatrészt helyezünk fókuszba: {It was John who broke the window.} János volt az, aki betörte az ablakot. Vagy: {What I need is a holiday.} Amire szükségem van, az egy szabadság.',
        'Ezeket ne erőltesd minden mondatba, de egy-két jól elhelyezett szerkezet nagyon szép hatást kelt. Kezdjük!'
    ],
    all: [
        'Gratulálok, eljutottál a nagy összefoglalóig!',
        'Itt minden szerkezet vegyesen jön, amit eddig tanultál: igeidők, feltételes mondatok, szenvedő szerkezet, függő beszéd, inverzió.',
        'Miért fontos? Mert a valóságban és a vizsgán sem mondja meg senki előre, melyik szabályt kell használni. Neked kell felismerni.',
        'Egy jó módszer: minden mondatnál kérdezd meg magadtól. Mikor történik? Befejeződött már? Valós vagy elképzelt? Ki a fontos, a cselekvő vagy a cselekvés?',
        'Ha valahol elakadsz, nyugodtan menj vissza a megfelelő leckéhez. Ez nem kudarc, hanem így működik a tanulás.',
        'Sok sikert!'
    ]
};

export function talkOf(id) { return TALKS[id] || null; }
