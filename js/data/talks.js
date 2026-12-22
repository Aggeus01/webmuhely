// Hangos magyarazat a nyelvtan tanfolyam lepeseihez: beszelgetos, kozvetlen szoveg, mintha egy tanar mesélne.
// Minden sor egy bekezdes; a {kapcsos zarojelben} levo reszt angol hang olvassa fel, a tobbit magyar hang.
// [[3]] = gondolkodasi szunet masodpercben, miutan a tanar kerdezett valamit.
// Tabla: [[b:szoveg]] felirja (*szo* = piros), [[p:2]] ramutat a 2. sorra (0 = cim), [[clr]] letorli,
// [[c:full:I do]] bogret rajzol (full / half / empty) felirattal.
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
        '[[clr]] Most mutatok egy képet, ami az egész angol igeidő-rendszer kulcsa. Képzelj el egy bögre teát. [[b:Hol vagy a cselekvéshez képest?]] Az a kérdés: hol vagy te a cselekvéshez képest?',
        'Ha a bögre tele van, a cselekvést kívülről, egészben nézed, mint egy tényt vagy egy szokást. Reggelente teát iszom: [[c:full:I *do*]] {I drink tea every morning.} Ez az egyszerű jelen, és a segítője a {do}.',
        'Ha a bögre félig van, akkor éppen benne vagy, most iszod: [[c:half:I *am*]] {I\'m drinking tea.} Ez a folyamatos jelen, a segítője az {am}. Ezt a következő leckékben alaposan megnézzük.',
        'Ha pedig üres, akkor már kész vagy, és az eredmény most ott van előtted: egy üres bögre. [[c:empty:I *have*]] {I\'ve drunk my tea.} Ez a befejezett jelen, a segítője a {have}.',
        'Három segítő, három kép: {do, am, have.} Ha egy angol mondatot hallasz, kérdezd meg magadtól: hol a bögre? Tele, félig, vagy üres? [[3]]',
        '[[clr]] Na, foglaljuk össze, ahogy egy barátnak mondanám. [[b:I / you / we / they work]] [[b:he / she / it work*s*]] [[b:*don’t* / *doesn’t* + ige]] [[b:*Do* / *Does* ... ?]] Az egyszerű jelen az, ami általában igaz rád. Az ige alapalakban van, kivéve harmadik személyben, ahol kap egy s-t. Tagadáshoz és kérdéshez kell a {do} vagy a {does}. És az alany mindig ott van.',
        'Egy tipp a gyakorláshoz: ma, amikor csinálsz valamit, mondd el magadban angolul. Ne magyarból fordíts, hanem nézd, amit csinálsz, és mondd ki: {I make coffee every morning. Now I\'m making coffee.} Így az angol nem fordítás lesz, hanem a te hangod.',
        'Ennyi. Most próbáld ki a feladatokban, és ha valami nem megy, nyugodtan hallgasd meg újra.'
    ],
    be: [
        'Szia! Ebben a részben egy olyan igéről beszélgetünk, amit a magyarok szinte mind elrontanak az elején. Nem azért, mert nehéz, hanem mert magyarul sokszor el sem mondjuk. Ez a lenni ige, angolul {to be}.',
        'Nézd ezt a magyar mondatot: Péter tanár. Hol van benne az ige? [[3]] Sehol, ugye? Magyarul nem mondjuk, hogy Péter tanár van. Egyszerűen kihagyjuk.',
        'Az angol viszont nem hagyhatja ki. Egy angol mondatban mindig kell ige. Ezért így mondja: [[b:Peter *is* a teacher.]] {Peter is a teacher.} Szó szerint: Péter van tanár. Furcsa, de ez a lényeg.',
        'Próbáld ki: fáradt vagyok. Hogy mondanád? [[3]] [[b:I *am* tired.  =  I’m tired.]] {I am tired.} Vagy beszédben rövidebben: {I\'m tired.}',
        '[[clr]] De mit is jelent valójában ez a kis szó? Nem azt, hogy létezik, és nem is azt, hogy van. Mutatok egy trükköt, ami szerintem sokkal jobban megmagyarázza.',
        'Képzeld el, hogy a világ egy film, és most megnyomod rajta a szünet gombot. Minden megáll, kimerevedik a kép. [[b:*II*  Állítsd meg a filmet!]] Mi igaz ezen a kimerevített képen? [[3]]',
        'Igaz, hogy itt ülsz. Igaz, hogy fáradt vagy. Igaz, hogy Péter tanár. Ezek nem cselekvések, nem kell hozzájuk mozgás. Egyszerűen igazak, abban a pillanatban is, amikor minden áll.',
        'Na, pont ezt mondja a lenni ige: [[b:*BE* = ez most igaz a képen]] ez most igaz. {I am here.} Itt vagyok, igaz a képen. {This is a chair.} Ez egy szék, igaz a képen. {I am a doctor.} Orvos vagyok, igaz a képen.',
        'És figyeld, ez később milyen jól jön! Ha kimerevíted a képet, amikor éppen futsz, mi igaz rajta? Hogy futás közben vagy. Az angol ezt így mondja: [[b:I *am* run*ning*  = a képen épp futok]] {I am running.} A lenni ige mondja, hogy ez most igaz, az {i n g} pedig, hogy éppen benne vagy. Erről a Folyamatos jelennél még bőven beszélünk.',
        '[[clr]] A lenni igének három alakja van, és ezt tényleg érdemes egyszer jól megjegyezni. Az énhez {am} tartozik, csak ő. [[b:I → *am*]] {I am.} Egyetlen emberhez vagy dologhoz {is}: [[b:he / she / it → *is*]] {he is, she is, it is.} És minden máshoz {are}: [[b:you / we / they → *are*]] {you are, we are, they are.}',
        'Egy trükk, ami segít: az {am} az én saját szavam. [[p:1]] Az {is} az egy emberé. [[p:2]] Az {are} meg a csapaté, a többieké, és a tiéd, mert a {you} mindig {are}-t kap, akkor is, ha csak egy emberhez beszélsz. [[p:3]]',
        '[[clr]] Most jön a jó hír. Emlékszel, a többi igénél kell a {do} a tagadáshoz meg a kérdéshez? A lenni igénél nem kell! Ő elég erős egyedül.',
        'Tagadni úgy tudsz, hogy mögé teszed a {not}-ot. Nem vagyok éhes: [[3]] [[b:I’m *not* hungry.]] {I\'m not hungry.} Kérdezni pedig úgy, hogy megfordítod a sorrendet. Te készen vagy: [[b:You are ready.]] {You are ready.} Készen vagy? [[3]] [[b:*Are* you ready?]] {Are you ready?}',
        '[[clr]] Még egy fontos dolog, ami meglepő lehet. Az angol néha a lenni igét használja ott, ahol mi egészen mást mondunk. Mondd meg angolul, hány éves vagy. [[3]]',
        'Az angol azt mondja: [[b:I’m thirty.  (nem: I have 30!)]] {I\'m thirty.} Vagyis: harminc vagyok. Nem úgy, hogy harminc évem van. Ugyanígy: éhes vagyok, [[b:I’m hungry. I’m cold.]] {I\'m hungry}, fázom, {I\'m cold}, igazad van, {you\'re right.}',
        'Szóval, ha egy dolgot viszel magaddal ebből: angolul a lenni ige nem maradhat ki. Ahol magyarul nincs ige, mert valaki valamilyen, vagy valami, ott angolul ott van az {am, is} vagy {are}.',
        'Hallgasd meg nyugodtan még egyszer, aztán jöhet a gyakorlás.'
    ],
    this: [
        'Szia! Most két kis szót nézünk meg, amit naponta százszor használsz: a mutató szavakat és a birtokos szavakat. Rövid lesz, ígérem.',
        'Képzeld el, hogy egy pékségben állsz, és mutatsz a pult felé. Melyiket kéred? Ezt, ami itt van előtted, vagy azt, ott hátul? [[3]]',
        'Az angol ugyanígy gondolkodik. Ami közel van hozzám, az {this}. [[b:*this* = ez (közel)]] Ami távolabb van, az {that}. [[b:*that* = az (távol)]] {This cake, please. No, not this one, that one!}',
        'És ha több darab van? Akkor a {this}-ből {these} lesz, a {that}-ből {those}. [[b:*these* = ezek   *those* = azok]] Próbáld ki: ezek a cipők újak. [[4]] {These shoes are new.}',
        '[[clr]] Most a birtokos szavak. Magyarul úgy mondjuk: a házam, a kocsid. A szó végére teszünk egy kis toldalékot. Az angol ezt nem a végére teszi, hanem a szó elé, egy külön szóval.',
        '[[b:*my* house = a házam]] {my house}, a házam. {your car}, a kocsid. {our flat}, a lakásunk. {their dog}, a kutyájuk. [[b:my, your, our, their]]',
        'És most figyelj, mert itt jön a csapda. Mondd magyarul: az ő húga. Kiderül belőle, hogy fiúról vagy lányról beszélünk? [[3]] Nem derül ki. A magyarban nincs hímnem és nőnem.',
        'Az angolban viszont van! Ha egy fiú húgáról beszélsz: [[b:*his* sister  (egy fiúé)]] {his sister}. Ha egy lányéról: [[b:*her* sister  (egy lányé)]] {her sister}. Tehát mindig gondold végig: kié a dolog, fiúé vagy lányé?',
        'Ennyi az egész. Mutatsz, megmondod, kié. Jöhet a gyakorlás!'
    ],
    havegot: [
        'Szia! Most arról lesz szó, hogyan mondod angolul, hogy van valamid. Van egy testvéred, van egy autód, van egy kutyád.',
        'Mondd magyarul: van egy öcsém. Kinél van az öcs? Nálam, ugye? Magyarul úgy mondjuk, hogy nekem van. Az angol egészen másképp gondolkodik: azt mondja, én birtoklok egy öcsöt.',
        'Így: [[b:I’ve *got* a brother.]] {I\'ve got a brother.} Szó szerint: én megszereztem egy öcsöt. Persze nem így értjük, ez egyszerűen azt jelenti: van egy öcsém.',
        'A teljes alak {I have got}, de beszédben szinte mindig összevonjuk: {I\'ve got}. Harmadik személyben pedig, emlékszel az s betűre? Itt is megjelenik: [[b:she *has* got = she’s got]] {She has got}, röviden {she\'s got}.',
        'Próbáld ki: neki van egy macskája. Egy lányról beszélünk. [[4]] {She\'s got a cat.}',
        '[[clr]] Tagadás: a {have} mögé jön a {not}: [[b:I *haven’t* got a car.]] {I haven\'t got a car.} Nincs autóm. Kérdés: megfordítjuk a sorrendet. Van egy tollad? [[3]] [[b:*Have* you got a pen?]] {Have you got a pen?}',
        'Egy dolgot még érdemes tudni. Ez a szerkezet inkább brit, és inkább beszélt nyelv. Az amerikaiak egyszerűen azt mondják: {I have a car. Do you have a pen?} [[b:US: I have a car.]] Mindkettő helyes, nyugodtan használd bármelyiket.',
        'Jöhet a gyakorlás!'
    ],
    articles: [
        'Szia! Most egy olyan témába vágunk bele, ami a magyaroknak sokszor fejtörést okoz: a névelők. Angolul {a, an} és {the}. De ne ijedj meg, megmutatom a logikáját.',
        'Kezdjük egy történettel. Azt mondom neked: tegnap láttam egy kutyát. Melyik kutyát? [[3]] Nem tudod, ugye? Valamilyen kutyát, egyet a sok közül. Ilyenkor az angol azt mondja: {a}. [[b:*a* dog = egy kutya (valamelyik)]] {I saw a dog yesterday.}',
        'Most folytatom: a kutya nagyon aranyos volt. Most már tudod, melyik kutyáról beszélek? [[3]] Igen! Arról, amelyikről az előbb meséltem. Ilyenkor jön a {the}. [[b:*the* dog = az a kutya (tudjuk, melyik)]] {The dog was very cute.}',
        'Ez a lényeg, egy mondatban: először {a}, utána {the}. Az első említésnél még ismeretlen, utána már ismerős.',
        '[[clr]] És mikor {a}, mikor {an}? Itt nem a betű dönt, hanem a kiejtés. Ha a következő szó magánhangzóval kezdődik kiejtve, akkor {an}, mert így könnyebb kimondani. [[b:*an* apple, *an* hour]] {an apple, an hour.} Az {hour}-ban a h néma, ezért {an}.',
        'Különben {a}: [[b:*a* car, *a* university]] {a car, a university.} A {university} ugyan u betűvel kezdődik, de jú hanggal ejtjük, ezért {a}.',
        '[[clr]] Még egy fontos dolog, ahol a magyar és az angol eltér. Mondd magyarul: szeretem a kutyákat. Van benne névelő? [[3]] Van, a kutyákat. Angolul viszont, ha általában beszélünk valamiről, nincs névelő: [[b:I like dogs.  (nem: the dogs)]] {I like dogs.}',
        'Ha a {the}-t tennéd oda, az azt jelentené: azokat a bizonyos kutyákat szeretem. Nem általában a kutyákat.',
        'Ez gyakorlással jön, nem szabálytanulással. Lássuk a feladatokat!'
    ],
    pc: [
        'Szia! Most egy olyan dolgot nézünk meg, ami magyarul egyáltalán nincs, ezért kicsit tovább beszélgetünk róla. Ez a folyamatos jelen, angolul {Present Continuous}.',
        'Kezdjük egy helyzettel. Csörög a telefonod, a barátod hív. Megkérdezi: mit csinálsz? Te épp a konyhában állsz, és főzöl. Mit felelsz magyarul? [[3]] Azt, hogy: főzök. Ugye?',
        'És most gondolj vissza az előző leckére. Ha valaki azt kérdezi, mit csinálsz általában a hétvégén, arra is mondhatod: főzök. Ugyanaz a szó, magyarul nincs különbség.',
        'Az angol viszont nagyon is különbséget tesz. Az egyik az, ami általában igaz rád. A másik az, ami éppen most, ebben a pillanatban zajlik. Mintha az angol mindig megkérdezné magától: ez a szokásom, vagy ez történik épp most?',
        'Ha éppen most történik, akkor így mondja: [[b:I’*m* cook*ing*.]] {I\'m cooking.} Hallod? Két rész van benne. Az elején a lenni ige, {I\'m}, a végén pedig az ige, egy {i n g} véggel: {cooking.} [[b:am / is / are + ige*-ing*]]',
        'Próbáld ki: éppen olvasok. [[3]] {I\'m reading.} És: éppen tévét néz. [[4]] [[b:She’*s* watch*ing* TV.]] {She\'s watching TV.} Látod, a lenni ige igazodik az alanyhoz, ahogy tanultuk: {am, is, are.}',
        '[[clr]] Most hasonlítsuk össze a kettőt, mert ez a lényeg. [[b:I work in an office.  (általában)]] {I work in an office.} Ez a munkám, általában így van. [[b:I’m working from home today.  (most)]] {I\'m working from home today.} Ma, most éppen otthonról dolgozom. Kivételes, ideiglenes dolog.',
        '[[clr]] És emlékszel a szünet gombra a lenni igénél? Ha kimerevíted a képet, amikor főzöl, mi igaz rajta? Hogy éppen főzés közben vagy. [[b:I *am* cook*ing*  = a képen épp főzök]] Ezért van benne az {am}: ez most igaz. Az {i n g} pedig: benne vagy.',
        '[[clr]] Emlékszel a bögrére? [[c:full:I do]] A tele bögre az egyszerű jelen. [[c:half:I *am*]] A folyamatos jelen a félig teli bögre: éppen iszol belőle, benne vagy a cselekvésben. {I\'m drinking.} Most éppen.',
        'Egy kép, ami segíthet: az egyszerű jelen olyan, mint egy fénykép az életedről. [[p:1]] A folyamatos jelen meg olyan, mint egy élő videó: most, ebben a pillanatban mi történik. [[p:2]]',
        '[[clr]] Jó hír: itt sem kell a {do}. A lenni ige van benne, és ő megoldja a tagadást meg a kérdést. Nem figyelsz: [[b:You *aren’t* listening.]] {You aren\'t listening.} Figyelsz? [[3]] [[b:*Are* you listening?]] {Are you listening?}',
        'És egy figyelmeztetés a végére. Vannak igék, amelyek nem cselekvést jelentenek, hanem állapotot. Például: tudni, szeretni, akarni, érteni. Ezek nem szeretik az {i n g} véget. [[b:I know  (nem: I’m knowing)]] Nem mondjuk, hogy {I\'m knowing}, hanem {I know.} Nem {I\'m wanting}, hanem {I want.}',
        'Miért? Mert a tudás nem egy olyan dolog, amit most éppen csinálsz, aztán abbahagysz. Az egyszerűen van. Ugyanígy a szeretet is.',
        'Összefoglalva: ha valami éppen most zajlik, vagy most ideiglenesen így van, akkor lenni ige plusz {i n g}. Ha általában így van, akkor egyszerű jelen. Mindig kérdezd meg magadtól: fénykép vagy videó?',
        'Na, próbáljuk ki a feladatokban!'
    ],
    someany: [
        'Szia! Most a mennyiségekről beszélgetünk. Vásárlásnál, főzésnél, étteremben folyton erről van szó: van-e még tej, kérsz-e még kenyeret, hány ember jön.',
        'Kezdjük a {some} szóval. Azt jelenti: néhány, egy kevés, valamennyi. Nem mondja meg pontosan, mennyi, csak hogy van. [[b:I’ve got *some* apples.]] {I\'ve got some apples.} Van néhány almám.',
        'Most figyelj, mi történik tagadásban. Nincs pénzem. Hogy mondanád? [[4]] [[b:I haven’t got *any* money.]] {I haven\'t got any money.} A {some} helyett {any} jött.',
        'És kérdésben is általában {any}: Van kérdésetek? [[b:Have you got *any* questions?]] {Have you got any questions?}',
        'Egyszerű szabály: állításban {some}, tagadásban és kérdésben {any}. [[p:1]] [[p:2]] De van egy kedves kivétel. Ha kínálsz valakit, vagy udvariasan kérsz valamit, akkor kérdésben is {some}: [[b:Would you like *some* tea?  (kínálás)]] {Would you like some tea?} Mert azt várod, hogy igent mond.',
        '[[clr]] Most a sok. Erre két szó van: {many} és {much}. Melyik mikor? Gondolj bele: meg tudod számolni? Könyvek: egy, kettő, három. Igen, megszámolható. Ilyenkor {many}: [[b:*many* books  (megszámolható)]] {many books.}',
        'Víz: egy víz, két víz? Nem, ezt nem számoljuk. Ilyenkor {much}: [[b:*much* water, *much* time  (nem számolható)]] {much water, much time.}',
        'És egy titok, amit a tankönyvek nem mindig mondanak el: állító mondatban az angolok szinte sosem mondják, hogy {much}. Inkább azt, hogy {a lot of}. Ez mindkettőre jó! [[b:*a lot of* books / *a lot of* time]] {a lot of books, a lot of time.}',
        'Jöhet a gyakorlás!'
    ],
    can: [
        'Szia! Most egy nagyon barátságos kis szót nézünk meg: a {can}-t. És mellé a felszólítást, mert az is nagyon egyszerű.',
        'A {can} azt jelenti: tud, képes rá, vagy: szabad. Tudok úszni: [[b:I *can* swim.]] {I can swim.} Kinyithatom az ablakot? [[b:*Can* I open the window?]] {Can I open the window?}',
        'Miért mondom, hogy barátságos? Mert nincs vele semmi baj. Nem kap s betűt, harmadik személyben sem. Hogy mondanád: ő tud vezetni? [[4]] [[b:She *can* drive.  (nem: cans, nem: can to)]] {She can drive.} Látod, semmi s, semmi {to}.',
        'Nem kell mellé {do} sem. Tagadásnál csak {can\'t}: {I can\'t swim.} Kérdésnél megfordítod: {Can you help me?}',
        'Egy dologra figyelj: utána az ige mindig alapalakban jön, {to} nélkül. Nem {I can to swim}, hanem {I can swim}. Ez a magyarok kedvenc hibája.',
        '[[clr]] Most a felszólítás. Ez még egyszerűbb: csak az ige alapalakja, alany nélkül. Ülj le: [[b:*Sit* down.]] {Sit down.} Nyisd ki a könyved: {Open your book.}',
        'Tiltásnál elé jön a {don\'t}: Ne nyúlj hozzá! [[3]] [[b:*Don’t* touch it!]] {Don\'t touch it!}',
        'És ha kedves akarsz lenni, tegyél mellé egy {please}-t. [[b:*Please* sit down.]] {Please, sit down.} Ez a kis szó csodákat tesz.',
        'Jöhet a gyakorlás!'
    ],
    prep: [
        'Szia! Most a három legfontosabb elöljárószóról lesz szó: {in, on} és {at}. Ezekkel mondod meg, hol és mikor történik valami.',
        'Kezdjük az idővel, és mondok egy képet, ami nekem nagyon bevált. Képzelj el egy tölcsért. Felül széles, alul keskeny.',
        'A tölcsér tetején vannak a nagy, hosszú időszakok: hónapok, évek, évszakok. Ezekhez {in} kell. [[b:*in* May, *in* 2025, *in* summer]] {in May, in 2025, in summer.}',
        'Lejjebb, a közepén a napok és a dátumok. Ezekhez {on}. [[b:*on* Monday, *on* my birthday]] {on Monday, on my birthday.}',
        'És legalul, a tölcsér csücskében a pontos időpont: hány órakor. Ide {at} kell. [[b:*at* seven o’clock, *at* noon]] {at seven o\'clock, at noon.}',
        'Próbáld ki: hétfőn találkozunk. Melyik kell? [[4]] {on Monday}, mert az egy nap. És: este hétkor? [[3]] {at seven.} Pontos időpont.',
        '[[clr]] Helynél hasonló a logika. Az {in} azt jelenti: benne. [[b:*in* the box, *in* London  (benne)]] A {on}: rajta, a felületén. [[b:*on* the table, *on* the wall  (rajta)]] Az {at} pedig egy pont, egy helyszín, ahol vagy. [[b:*at* the bus stop, *at* work  (pont)]]',
        'Néha ezek nem logikusak, és egyszerűen meg kell tanulni őket. De a tölcsér segít az idővel. Lássuk a feladatokat!'
    ],
    past: [
        'Szia! Most megtanulunk mesélni. Mert minden történet a múltban játszódik: mit csináltál tegnap, hol voltál nyaralni, mi történt a munkahelyen. Ehhez kell az egyszerű múlt, angolul {Past Simple}.',
        'Kérdezek valamit: mit csináltál tegnap este? [[3]] Bármit is feleltél, az már megtörtént, vége van, és tudjuk, mikor: tegnap este. Pontosan ezekre való az egyszerű múlt.',
        'A legtöbb igénél nagyon egyszerű: a végére egy {e d} kerül. [[b:work → work*ed*   play → play*ed*]] {I worked. I played.} Dolgoztam, játszottam.',
        'Na de az angol nem lenne angol, ha nem lennének kivételek. A leggyakoribb igék rendhagyók, saját múlt idejük van. [[b:go → *went*   see → *saw*   buy → *bought*]] {go, went. see, saw. buy, bought.} Ezeket meg kell tanulni, de ne ijedj meg: a gyakoriak pár hét alatt maguktól ragadnak.',
        'És most egy jó hír! Emlékszel a harmadik személyű s betűre jelen időben? Múltban nincs ilyen! Mindenkinél ugyanaz az alak: [[b:I went, she went, they went]] {I went, she went, they went.}',
        '[[clr]] Tagadásnál és kérdésnél jön egy segítő, a {did}. És itt figyelj, mert ez a legfontosabb: ha ott van a {did}, az ige visszamegy alapalakba. Mert a {did} már elvitte a múltat.',
        'Nem mentem el. Hogy mondod? [[4]] [[b:I *didn’t* go.  (nem: didn’t went)]] {I didn\'t go.} Láttad? [[3]] [[b:*Did* you see it?  (nem: did you saw)]] {Did you see it?}',
        'Olyan ez, mint a {does} jelen időben, emlékszel? Csak egy valaki viheti a múltat: vagy az ige, vagy a {did}. [[p:1]] [[p:2]] Kettő egyszerre soha.',
        'Gyakori időhatározók, amikről felismered: {yesterday, last week, two days ago, in 2010.} Ha ilyet hallasz, szinte biztos, hogy egyszerű múlt jön.',
        'Ha ez megy, már el tudod mesélni a hétvégédet angolul. Gyakoroljunk!'
    ],
    pastc: [
        'Szia! Az előbb megtanultál mesélni. Most megtanulod, hogyan fess hátteret a történetednek. Ez a folyamatos múlt, angolul {Past Continuous}.',
        'Képzelj el egy filmet. Egy nő főz a konyhában, nyugodt jelenet, szól a zene. Aztán hirtelen megcsörren a telefon. Két dolog történik: egy hosszú jelenet, és egy hirtelen esemény.',
        'Az angol ezt két különböző igeidővel mondja el. A hosszú jelenet, a háttér a folyamatos múlt: [[b:I *was* cook*ing*  (háttér)]] {I was cooking.} A hirtelen esemény egyszerű múlt: [[b:the phone *rang*  (hirtelen)]] {the phone rang.}',
        'Együtt: [[b:I was cooking *when* the phone rang.]] {I was cooking when the phone rang.} Éppen főztem, amikor megszólalt a telefon.',
        'A képzése: a lenni ige múlt ideje, {was} vagy {were}, és az ige {i n g} alakja. A {was} az énhez és az egy emberhez jár, a {were} a többiekhez. [[b:I / he / she → *was*   you / we / they → *were*]]',
        '[[clr]] Próbáld ki: éppen olvastak, amikor beléptem. [[5]] [[b:They were reading when I came in.]] {They were reading when I came in.}',
        'És van még egy használata: ha egy pontos időpontban mi zajlott. Tegnap este nyolckor mit csináltál? [[3]] [[b:At 8 pm I *was having* dinner.]] {At eight o\'clock I was having dinner.} Nyolckor éppen vacsoráztam.',
        'Szóval: a folyamatos múlt a háttér, a hosszú jelenet. Az egyszerű múlt a hirtelen vágás. Jöhet a gyakorlás!'
    ],
    future: [
        'Szia! Most a jövőről beszélgetünk. Angolul két fő módja van: a {will} és a {going to}. És elárulom, mi a különbség, mert ez a lényeg.',
        'Helyzet: ülsz a kanapén, megszólal a csengő. Azt mondod: majd én kinyitom! Ezt most döntötted el, ebben a pillanatban. Ilyenkor {will}: [[b:I’*ll* get it!  (most döntöm el)]] {I\'ll get it!}',
        'Másik helyzet: már a múlt héten eldöntötted, hogy hétvégén meglátogatod a szüleidet. Ez egy terv. Ilyenkor {going to}: [[b:I’m *going to* visit my parents.  (terv)]] {I\'m going to visit my parents this weekend.}',
        'Tehát: hirtelen döntés, ígéret, vélemény, akkor {will}. [[p:1]] Előre eltervezett szándék, akkor {going to}. [[p:2]]',
        '[[clr]] Van még egy eset. Kinézel az ablakon, és sötét felhőket látsz. Mit mondasz? Esni fog! Ezt látod, van rá bizonyíték. Ilyenkor is {going to}: [[b:Look! It’s *going to* rain.  (látom)]] {Look at those clouds! It\'s going to rain.}',
        'Ha viszont csak úgy gondolod, bizonyíték nélkül: szerintem holnap esni fog. Akkor {will}: [[b:I think it *will* rain tomorrow.  (szerintem)]] {I think it will rain tomorrow.}',
        '[[clr]] A képzés egyszerű. A {will} után mindig alapalak jön, és minden személyben ugyanaz: [[b:she *will* go   (tagadva: won’t)]] {she will go.} Tagadva {won\'t}: {I won\'t tell anyone.}',
        'A {going to} előtt ott a lenni ige, ahogy már ismered: [[b:I’m / she’s / they’re *going to* + ige]] {I\'m going to, she\'s going to, they\'re going to.}',
        'Ne aggódj, ha néha összekevered, a legtöbb helyzetben megértenek. De a különbség finomságot ad a beszédednek. Gyakoroljunk!'
    ],
    comp: [
        'Szia! Most a fokozásról lesz szó: hogyan mondod, hogy valami nagyobb, jobb, a legszebb. Folyton összehasonlítunk: árakat, helyeket, embereket.',
        'A rövid mellékneveknél ugyanazt csináljuk, mint magyarul: teszünk a végére valamit. Magyarul: magas, magasabb. Angolul: [[b:tall → tall*er* → the tall*est*]] {tall, taller, the tallest.}',
        'Próbáld ki: olcsó, olcsóbb, a legolcsóbb. Olcsó angolul {cheap}. [[4]] {cheap, cheaper, the cheapest.}',
        'A hosszú mellékneveknél viszont nem toldalékolunk, mert az túl hosszú lenne. Helyette elé teszünk egy szót: {more}, több, és {most}, leg. [[b:*more* beautiful → the *most* beautiful]] {beautiful, more beautiful, the most beautiful.}',
        '[[clr]] Összehasonlításnál a magyar mint szó helyett {than} kell: Az öcsém magasabb nálam. [[4]] [[b:My brother is taller *than* me.]] {My brother is taller than me.}',
        'Van néhány rendhagyó, ezeket egyszerűen meg kell tanulni, de pont ezeket használod a legtöbbet: [[b:good → *better* → the *best*]] {good, better, the best.} [[b:bad → *worse* → the *worst*]] {bad, worse, the worst.}',
        'És ha két dolog egyforma? Olyan magas, mint az anyja. Ilyenkor {as} és még egy {as}: [[b:*as* tall *as* her mother]] {She is as tall as her mother.}',
        'Jöhet a gyakorlás!'
    ],
    must: [
        'Szia! Most a kötelességről beszélgetünk. Két szó van rá: {must} és {have to}. Mindkettő azt jelenti: kell. De van köztük egy kis különbség, és egy nagy csapda.',
        'A kis különbség: a {must} inkább belülről jön, a saját véleményed. Úgy érzed, hogy kell. [[b:I *must* call my mum.  (én érzem így)]] {I must call my mum.} Fel kell hívnom anyát.',
        'A {have to} inkább kívülről jön, egy szabály, egy főnök, egy törvény. [[b:I *have to* wear a uniform.  (szabály)]] {I have to wear a uniform at work.}',
        'Ez a különbség nem túl fontos, sokszor mindkettő jó. Most jön a csapda, és ez tényleg fontos!',
        '[[clr]] Tagadásnál a két szó mást jelent. Az egyik tiltás, a másik szabadság. Figyeld: [[b:You *mustn’t* smoke here.  = TILOS]] {You mustn\'t smoke here.} Itt tilos dohányozni.',
        'És: [[b:You *don’t have to* come.  = nem muszáj]] {You don\'t have to come.} Nem muszáj eljönnöd. Ha akarsz, jöhetsz, de nem kötelező.',
        'Látod, mekkora a különbség? [[p:1]] Az egyik azt mondja: ne csináld! [[p:2]] A másik: ahogy akarod. Ez a magyarok kedvenc csapdája, mert mindkettőt úgy fordítanánk: nem kell.',
        'Próbáld ki: holnap nem kell dolgoznom, szabadnapos vagyok. Melyik kell? [[5]] {I don\'t have to work tomorrow.} Mert nem tiltás, csak nem kötelező.',
        'Múlt időben pedig csak a {had to} létezik: [[b:I *had to* work yesterday.]] {I had to work yesterday.} Gyakoroljunk!'
    ],
    linking: [
        'Szia! Most arról lesz szó, hogyan kapcsolj össze mondatokat. Mert ettől lesz a beszéded folyékony és felnőttes, nem szaggatott.',
        'Hallgasd meg ezt: fáradt voltam. Lefeküdtem. Kicsit gyerekesen hangzik, ugye? És most így: fáradt voltam, ezért lefeküdtem. Máris jobb!',
        'Az angolban ugyanígy. Az alapszavak: [[b:*and* = és   *but* = de   *or* = vagy]] {and, but, or.} És két nagyon hasznos: [[b:*so* = ezért   *because* = mert]] {so} és {because}.',
        'Figyeld, hogy fordítják meg egymást: [[b:I was tired, *so* I went to bed.]] {I was tired, so I went to bed.} Fáradt voltam, ezért lefeküdtem. [[b:I went to bed *because* I was tired.]] {I went to bed because I was tired.} Lefeküdtem, mert fáradt voltam.',
        '[[clr]] Ha ellentétet akarsz mondani, ott a {but}, de van egy elegánsabb is: {although}, vagyis: bár. [[b:*Although* it was cold, we went out.]] {Although it was cold, we went out.} Bár hideg volt, kimentünk.',
        'Időhöz pedig: [[b:*when* = amikor   *while* = míg   *before / after*]] {when, while, before, after.} Hívlak, amikor megérkezem: [[4]] {I\'ll call you when I arrive.}',
        'Egy tipp a vizsgára: az értékelők kifejezetten figyelik, hogy változatosan használod-e ezeket. Ne mindig {and}-et mondj! Gyakoroljunk!'
    ],
    tofor: [
        'Szia! Most egy apró, de bosszantó kérdés jön: {to} vagy {for}? Mindkettőt gyakran úgy fordítjuk: -nak, -nek, vagy: azért, hogy. Ezért keverjük őket.',
        'Kezdjük a legfontosabb szabállyal, ami a hibák nagy részét megoldja. Ha utána ige jön, akkor {to}. Ha főnév, akkor gyakran {for}.',
        'Nézd: Azért jöttem, hogy tanuljak. Utána ige jön: tanulni. Tehát: [[b:I came here *to* learn.  (+ ige)]] {I came here to learn.}',
        'És: Kimentem sétálni. Itt a séta főnév, {a walk}. Tehát: [[b:I went out *for* a walk.  (+ főnév)]] {I went out for a walk.}',
        'A leggyakoribb hiba: {for buy}. Mondd helyesen: elmentem a boltba, hogy vegyek kenyeret. [[5]] {I went to the shop to buy bread.} Ige jön utána, tehát {to}!',
        '[[clr]] A {to} irányt is jelent: hova mész? [[b:I’m going *to* the shop.  (irány)]] {I\'m going to the shop.} A {for} pedig azt, hogy kinek a javára: [[b:This present is *for* you.  (kinek)]] {This present is for you.}',
        'És egy utolsó: időtartamnál, hogy mennyi ideig, {for} kell: [[b:*for* two hours  = két órán át]] {for two hours.} Gyakoroljunk!'
    ],
    domake: [
        'Szia! Most két ige jön, ami mindkettő azt jelenti: csinál. {do} és {make}. Magyarul egy szó, angolul kettő. Melyik mikor?',
        'Az alapötlet: a {make} azt jelenti, létrehozol valamit, ami utána ott van, meg lehet fogni vagy látni. Sütsz egy tortát: utána ott a torta. [[b:*make* a cake  (lesz valami)]] {make a cake.} Hozol egy döntést: utána ott a döntés. {make a decision.}',
        'A {do} inkább egy tevékenység, egy feladat, egy munka. Megcsinálod a házit: [[b:*do* homework  (feladat)]] {do homework.} Elmosogatsz: {do the washing up.} Sportolsz: {do sport.}',
        'Próbáld ki: hibázni. Létrehozol valamit? Hát, egy hibát, ami utána ott van. [[4]] [[b:*make* a mistake]] {make a mistake.}',
        '[[clr]] Őszintén megmondom: ez nem mindig logikus. Ágyat vetni angolul {make the bed}, bevásárolni pedig {do the shopping}. [[b:*make* the bed   *do* the shopping]] Ezeket egyszerűen meg kell tanulni.',
        'A legjobb módszer: ne külön szavakként tanuld, hanem kifejezésként, párban. Mint egy dalszöveget. Gyakoroljunk!'
    ],
    gerund: [
        'Szia! Most egy haladóbb kérdés jön. Amikor két ige követi egymást, például: szeretek úszni, akkor a második ige milyen alakban jön? {i n g}-vel, vagy {to}-val?',
        'A titok: mindig az első ige dönti el. Olyan, mintha minden igének lenne egy kedvenc párja.',
        'Vannak igék, amelyek az {i n g}-et szeretik. Például {enjoy}, élvezni: [[b:I enjoy swim*ming*.]] {I enjoy swimming.} Ugyanilyen a {finish}, befejezni, és a {mind}, bánni. [[b:enjoy, finish, mind + *-ing*]]',
        'Mások a {to}-t szeretik. Például {want}, akarni: [[b:I want *to* swim.]] {I want to swim.} Ugyanígy: {decide, hope, plan.} [[b:want, decide, hope, plan + *to*]]',
        '[[clr]] Van egy biztos szabály is: elöljárószó után mindig {i n g} jön. Érdekel a tanulás: [[b:I’m interested *in* learn*ing*.]] {I\'m interested in learning English.}',
        'Próbáld ki: alig várom, hogy lássalak! Ez angolul {look forward to}. Vigyázz, itt a {to} elöljárószó! [[5]] [[b:I look forward to see*ing* you.]] {I look forward to seeing you.} Ez a levelek klasszikus zárómondata.',
        'Ezeket érdemes listában gyűjteni, és mondatokban gyakorolni. Kezdjük!'
    ],
    pp: [
        'Szia! Most jön az az igeidő, amitől a magyarok a legjobban félnek: a befejezett jelen, angolul {Present Perfect}. Megmondom őszintén, miért nehéz: mert magyarul nincs ilyen. De ha megérted a gondolatot mögötte, nem ördöngösség.',
        'Kezdjük egy helyzettel. Állsz az ajtó előtt, kotorászol a táskádban, és azt mondod: elvesztettem a kulcsom! Mikor vesztetted el? [[3]] Nem tudod, és nem is érdekes. Ami érdekes: most nincs meg, és nem tudsz bemenni.',
        'Ez a befejezett jelen lényege: valami a múltban történt, de a hangsúly a jelenen van, azon, hogy most mi a helyzet miatta. [[b:I’*ve lost* my keys.  (és most nincs meg!)]] {I\'ve lost my keys.}',
        'A képzése: {have} vagy {has}, és az ige harmadik alakja. [[b:have / has + 3. alak]] {I have worked. She has seen.}',
        '[[clr]] Emlékszel a bögrére? [[c:full:I do]] [[c:half:I am]] [[c:empty:I *have*]] A befejezett jelen az üres bögre. Megittad a teát, és most az eredmény van előtted. {I\'ve drunk my tea.} Nem az számít, mikor ittad meg, hanem hogy most üres.',
        '[[clr]] Második helyzet: valaki megkérdezi, voltál-e már Londonban. Nem az érdekli, mikor, hanem hogy az életed során valaha. Ez is befejezett jelen: [[b:I’ve *been* to London.  (valaha, az életemben)]] {I\'ve been to London.} Ilyenkor jön a {ever} és a {never}: {Have you ever been to London?}',
        'Harmadik helyzet: tíz éve lakom itt. És most is itt lakom, ugye? Magyarul jelen idő. Angolul viszont, ha valami a múltban kezdődött és még most is tart, befejezett jelen: [[b:I’ve lived here *for* ten years.  (és még most is)]] {I\'ve lived here for ten years.}',
        '[[clr]] És most a legfontosabb határ, ezt jegyezd meg jól! Ha konkrét múltbeli időpontot mondasz, mint tegnap vagy tavaly, akkor már nem a jelen számít, hanem az a múltbeli pillanat. Ilyenkor egyszerű múlt kell.',
        'Hogy mondod: tegnap láttam őt. [[4]] [[b:I *saw* him yesterday.  (nem: I’ve seen him yesterday)]] {I saw him yesterday.} Egyszerű múlt, mert ott a {yesterday}.',
        'Tipikus kísérő szavak, amikből felismered a befejezett jelent: [[b:already, yet, just, ever, never, for, since]] {already, yet, just, ever, never, for, since.}',
        'Ez sok gyakorlást kíván, de minden egyes mondattal könnyebb lesz. Kezdjük!'
    ],
    ppc: [
        'Szia! Most a befejezett jelen testvérét nézzük meg: a befejezett folyamatos jelent, angolul {Present Perfect Continuous}. Hosszú név, de egyszerű gondolat.',
        'Helyzet: a barátod késik, és amikor végre megérkezik, azt mondod neki: egy órája várok! Magyarul jelen idő: várok. És mióta? Egy órája. És még most is várok, ugye?',
        'Angolul ezt nem lehet jelen idővel mondani. Ha a hangsúly azon van, hogy mióta csinálsz valamit, és még tart, akkor: [[b:I’ve *been* wait*ing* for an hour.]] {I\'ve been waiting for an hour.}',
        'A képzése: {have been} vagy {has been}, és az ige {i n g} alakja. [[b:have / has + been + ige*-ing*]]',
        'Próbáld ki: két éve tanulok angolul. [[5]] {I\'ve been learning English for two years.}',
        '[[clr]] Van még egy használata. Látod, hogy a barátod liheg, piros az arca. Megkérdezed: futottál? Nem látod a futást, csak az eredményét. [[b:Have you been running?  (látom a nyomát)]] {Have you been running?}',
        'És mi a különbség a sima befejezett jelentől? A sima az eredményt mondja meg: hányat, mennyit. [[b:I’ve written three emails.  (eredmény)]] {I\'ve written three emails.} A folyamatos a folyamatot, az időt: [[b:I’ve been writing emails all morning.  (folyamat)]] {I\'ve been writing emails all morning.}',
        'Gyakoroljunk!'
    ],
    pastp: [
        'Szia! Most a befejezett múlt jön, angolul {Past Perfect}. Ez a múlt múltja. Elmondom, mit jelent.',
        'Helyzet: rohansz az állomásra, odaérsz, és a vonat már nincs ott. Mi történt előbb? [[3]] A vonat ment el előbb, és csak utána értél oda te. Két múltbeli esemény, és az egyik a másik előtt történt.',
        'Az angol ezt pontosan jelöli. Ami korábban történt, az befejezett múlt: [[b:the train *had left*  (előbb)]] Ami később, az egyszerű múlt: [[b:I *arrived*  (utána)]] Együtt: {When I arrived, the train had already left.}',
        'A képzése egyszerű: {had} és az ige harmadik alakja, minden személyben ugyanaz. [[b:had + 3. alak]]',
        '[[clr]] És most figyeld, mekkora a különbség. Ha azt mondod: [[b:When I arrived, the train *left*.]] {When I arrived, the train left.} Ez azt jelenti, hogy amikor odaértél, akkor indult el. Éppen elérted volna!',
        'Ha viszont: [[b:When I arrived, the train *had left*.]] {When I arrived, the train had left.} Akkor már rég elment, mire odaértél. Egészen más történet!',
        'Ez az igeidő később a függő beszédben és a feltételes mondatokban is visszaköszön, úgyhogy érdemes most jól megérteni. Kezdjük!'
    ],
    usedto: [
        'Szia! Most egy nosztalgikus szerkezet jön: a {used to}. Ezzel mondod el, mi volt régen, ami ma már nincs így.',
        'Gondolj a gyerekkorodra. Mit csináltál régen, amit ma már nem? Talán fociztál, vagy minden nyáron a nagymamánál voltál. [[3]]',
        'Angolul ez így hangzik: [[b:I *used to* play football.  (régen, ma már nem)]] {I used to play football.} Régen fociztam. Benne van, hogy már nem.',
        'Magyarul erre néha a szokott szót mondjuk: régen focizni szoktam. A {used to} pont ezt fejezi ki.',
        'Minden személyben ugyanaz, és utána alapalak jön: {She used to live in Budapest.} Régen Budapesten lakott.',
        '[[clr]] Tagadásnál és kérdésnél a {did} jön, és figyelj, eltűnik a d betű a végéről: [[b:I *didn’t use to* like it.]] {I didn\'t use to like it.} [[b:*Did* you *use to* smoke?]] {Did you use to smoke?}',
        'És vigyázz egy hasonló szerkezettel! Ha elé teszed a lenni igét, egészen mást jelent: hozzá vagyok szokva. [[b:I’m *used to* getting up early.  = hozzá vagyok szokva]] {I\'m used to getting up early.} Ez nem a régmúlt, hanem a megszokás.',
        'Gyakoroljunk!'
    ],
    cond1: [
        'Szia! Most a feltételes mondatokról beszélgetünk. Ezekkel mondod el, mi történik, ha valami teljesül. Tervek, figyelmeztetések, álmok. A vizsgákon szinte mindig előkerülnek.',
        'Három típust nézünk meg most, és mindegyikhez adok egy képet. Kezdjük a nulladikkal. Ez a tudomány, a természet: mindig így van.',
        'Ha száz fokra melegíted a vizet, felforr. Ez nem valószínű, hanem biztos, mindig. Ilyenkor mindkét fél jelen idő: [[b:0: If you heat water, it *boils*.  (mindig)]] {If you heat water to 100 degrees, it boils.}',
        'Az első típus egy valós lehetőség a jövőben. Lehet, hogy holnap esik. Ha esik, otthon maradok. Az {if} után jelen idő, a másik oldalon {will}: [[b:1: If it *rains*, I’*ll* stay home.  (lehetséges)]] {If it rains, I\'ll stay at home.}',
        'És itt jön a leggyakoribb hiba, figyelj! Az {if} után nem jön {will}! Nem {if it will rain}. Magyarul is jelen időt mondunk: ha esik, nem úgy, hogy ha esni fog.',
        '[[clr]] A második típus a képzelet, az álom. Valami, ami most nem igaz, csak elképzeled. Ha sok pénzem lenne. De nincs, ugye?',
        'Az {if} után múlt idő, a másik oldalon {would}: [[b:2: If I *had* money, I *would* travel.  (álom)]] {If I had a lot of money, I would travel the world.}',
        'Furcsa, hogy múlt időt használunk, pedig nem a múltról beszélünk. De gondolj rá úgy, hogy a múlt idő itt eltávolít a valóságtól. Magyarul a feltételes mód csinálja ugyanezt: lenne, utaznék.',
        'Próbáld ki: ha lenne időm, többet olvasnék. [[6]] {If I had more time, I would read more.}',
        'Egy kis extra a végére: a lenni igénél ilyenkor gyakran {were} áll minden személyben. A helyedben elmennék: [[b:If I *were* you, I would go.]] {If I were you, I would go.} Ez egy nagyon hasznos tanácsadó mondat.',
        'Kezdjük a gyakorlást!'
    ],
    relative: [
        'Szia! Most a vonatkozó mondatokról lesz szó. Ezek azok az aki, ami, amely kezdetű mondatrészek, amikkel pontosítod, kiről vagy miről beszélsz.',
        'Hallgasd meg ezt: ismerek egy férfit. Ő a szomszédban lakik. Ő orvos. Három rövid mondat. És most így: a férfi, aki a szomszédban lakik, orvos. Egy elegáns mondat.',
        'Angolul ugyanez: [[b:The man *who* lives next door is a doctor.]] {The man who lives next door is a doctor.}',
        'A szavak: emberekre {who}, [[b:*who* = aki (ember)]] dolgokra {which}, [[b:*which* = ami (dolog)]] és van egy, ami mindkettőre jó: {that}. [[b:*that* = mindkettő]]',
        '[[clr]] Most figyelj egy tipikus magyar hibára. Magyarul azt mondjuk: a könyv, amit olvastam. És a magyar fül azt súgja: {what}. De nem! [[b:the book *which* I read  (nem: what!)]] A helyes {which} vagy {that}: {the book which I read.}',
        'Még kettő hasznos: a {where} helyre vonatkozik: [[b:the house *where* I was born]] {This is the house where I was born.} A {whose} pedig birtokot jelöl, akinek a: [[b:the girl *whose* father is a pilot]] {the girl whose father is a pilot.}',
        'Gyakoroljunk!'
    ],
    passive: [
        'Szia! Most a szenvedő szerkezet jön. Kicsit ijesztő a neve, de nagyon hasznos. Arról szól, hogy néha nem az a fontos, ki csinált valamit, hanem az, hogy mi történt.',
        'Gondolj a Lánchídra. Ha mesélsz róla, mit mondasz? Hogy 1849-ben építették. Kik építették? [[3]] Nem tudod, és nem is érdekes. A híd a fontos.',
        'Angolul: [[b:The bridge *was built* in 1849.]] {The bridge was built in 1849.} A híd került előre, mert ő a főszereplő.',
        'A képzés: a lenni ige a megfelelő időben, plusz az ige harmadik alakja. [[b:be + 3. alak]] Jelen: [[b:English *is spoken* here.]] {English is spoken here.} Itt angolul beszélnek.',
        'Figyeld meg: magyarul ezt gyakran úgy mondjuk, hogy beszélnek, építették. Többes szám harmadik személy, alany nélkül. Angolul ilyenkor a szenvedő a természetes.',
        '[[clr]] Ha mégis meg akarod mondani, ki csinálta, a {by} szót használod: [[b:written *by* a famous author]] {The book was written by a famous author.}',
        'És minden igeidőben működik. Csak a lenni igét teszed a megfelelő időbe, a harmadik alak marad: [[b:is built / was built / has been built]] {is built, was built, has been built, will be built.}',
        'Próbáld ki: a levelet tegnap küldték el. [[5]] {The letter was sent yesterday.} Kezdjük!'
    ],
    reported: [
        'Szia! Most a függő beszéd jön. Ezzel adod tovább, amit valaki más mondott. Ez a pletyka nyelvtana!',
        'Helyzet: Anna azt mondja neked: fáradt vagyok. Később elmondod Péternek: Anna azt mondta, hogy fáradt. Magyarul semmi nem változik. Angolul viszont igen!',
        'Anna szavai: [[b:Anna: “I *am* tired.”]] {I am tired.} Amikor továbbadod: [[b:Anna said she *was* tired.]] {Anna said that she was tired.} Az {am}-ből {was} lett.',
        'Miért? Mert mire továbbadod, az már a múlt. Ezért az igeidő egy lépést hátrál. [[clr]] A jelenből múlt lesz, [[b:am / is → *was*]] a múltból befejezett múlt, [[b:saw → *had seen*]] a {will}-ből pedig {would}. [[b:will → *would*]]',
        'Próbáld ki: Péter azt mondta: holnap jövök. Hogy adod tovább? [[6]] {Peter said he would come the next day.} Látod? A {will} lett {would}, és a holnap is megváltozott, mert nézőpont-váltás történt.',
        '[[clr]] Kérdéseknél még egy dolog változik: a kérdő szórend kijelentővé válik. Hol laksz? [[b:“Where *do you live*?”]] {Where do you live?} Továbbadva: [[b:He asked where *I lived*.]] {He asked me where I lived.} Nincs {do}, és normális sorrend.',
        'Gyakoroljunk!'
    ],
    cond2: [
        'Szia! Most a feltételes mondatok haladó része jön: a harmadik típus és a vegyes típus. Ez már igazi B2-es szint, és nagyon emberi: a megbánásról szól, arról, mi lett volna, ha.',
        'Gondolj egy vizsgára, ami nem sikerült. Mit mondasz utána magadban? Ha jobban tanultam volna, átmentem volna. De már nem lehet rajta változtatni, igaz? Ez a múlt.',
        'A harmadik típus pont erre való. Az {if} után befejezett múlt, a másik oldalon {would have} és harmadik alak: [[b:If I *had studied*, I *would have passed*.]] {If I had studied harder, I would have passed the exam.}',
        'Hosszú, tudom. Mondd el velem lassan, darabokban: {If I had studied} [[2]] {I would have passed.}',
        'És egy hiba, amit nagyon sokan elkövetnek: {if I had know}. Helyesen mindig harmadik alak: [[b:if I had *known*  (nem: know)]] {if I had known.}',
        '[[clr]] Most a vegyes típus. Ez a múltat köti össze a jelennel. Egy múltbeli döntés, aminek most is érzed a hatását.',
        'Képzeld el, hogy évekkel ezelőtt kaptál egy jó állásajánlatot, de nem fogadtad el. Ha elfogadtad volna, most gazdag lennél. [[b:If I *had taken* that job,  (múlt)]] [[b:I *would be* rich now.  (most)]] {If I had taken that job, I would be rich now.}',
        'Látod? Az első fele a múltról szól, ezért befejezett múlt. [[p:1]] A második a jelenről, ezért csak {would} és alapalak. [[p:2]]',
        'Mindig kérdezd meg magadtól mindkét félnél: múltról vagy jelenről szól? És aszerint válassz. Kezdjük!'
    ],
    wish: [
        'Szia! Most a bárcsak mondatok jönnek: {I wish}. Nagyon érzelmes szerkezet, a vágyakról és a megbánásról szól.',
        'Kezdjük egy jelenbeli vággyal. Mondjuk, nagyon sok a dolgod. Mit mondasz? Bárcsak több időm lenne! De most nincs, ugye?',
        'Angolul ilyenkor egy lépéssel hátrébb lépünk az időben, ahogy a feltételes mondatoknál is: jelenbeli vágyra múlt idő. [[b:I wish I *had* more time.  (most nincs)]] {I wish I had more time.}',
        'Ha a múltat bánod, még egy lépést hátrálsz: befejezett múlt. Bárcsak ne mondtam volna azt! [[b:I wish I *hadn’t said* that.  (múlt)]] {I wish I hadn\'t said that.}',
        'Próbáld ki: bárcsak tudnám a választ! Ez jelen, tehát? [[5]] {I wish I knew the answer.}',
        '[[clr]] És van egy harmadik eset: ha valaki más viselkedése zavar, és azt szeretnéd, hogy megváltozzon. Ilyenkor {would}: [[b:I wish you *would* stop talking.  (zavar)]] {I wish you would stop talking.} Bárcsak abbahagynád!',
        'Ha még erősebb érzelmet akarsz kifejezni, mondhatod azt is, hogy {If only}: [[b:*If only* I knew!]] {If only I knew the answer!} Ugyanúgy működik, csak drámaibb.',
        'Gyakoroljunk!'
    ],
    modals: [
        'Szia! Most arról beszélgetünk, hogyan fejezd ki, mennyire vagy biztos valamiben. Mert az életben sokszor nem tudunk semmit biztosan, csak következtetünk.',
        'Helyzet: elmész a barátod háza előtt, és ég a villany. Mit gondolsz? Biztosan otthon van! Nem tudod, de szinte biztos vagy benne. Ilyenkor {must}: [[b:He *must* be at home.  (biztosan igen)]] {He must be at home, the lights are on.}',
        'Másik helyzet: valaki azt mondja, látta a barátodat Párizsban, de te tudod, hogy ő most Budapesten van. Ez nem lehet igaz! Ilyenkor {can\'t}: [[b:That *can’t* be true!  (biztosan nem)]] {That can\'t be true!}',
        'Figyelj, itt nem {mustn\'t} van, hanem {can\'t}! A {mustn\'t} tiltás, ezt már tanultuk.',
        'És ha nem tudod, lehet, de nem biztos? Ilyenkor {might}, {may} vagy {could}: [[b:She *might* be late.  (lehet)]] {She might be late.}',
        '[[clr]] Most a múlt. Ha a múltról következtetsz, a szó után {have} és harmadik alak jön. A barátod nem jött el a találkozóra. Biztosan elfelejtette! [[b:He *must have forgotten*.]] {He must have forgotten.}',
        'Próbáld ki: nem láthatott minket, túl sötét volt. [[5]] [[b:She *can’t have seen* us.]] {She can\'t have seen us.}',
        'Kezdjük a gyakorlást!'
    ],
    future2: [
        'Szia! Most a jövő idő két finomabb formáját nézzük meg. Ezekkel nagyon pontosan elmondhatod, mi lesz egy adott pillanatban.',
        'Képzeld el, hogy holnap ilyenkor már a tengerparton leszel. Most csukd be a szemed, és lásd magad: ott fekszel a napon. [[3]] Ez egy kép a jövőből, egy folyamat, ami akkor éppen zajlik.',
        'Erre való a folyamatos jövő: {will be} és {i n g}: [[b:This time tomorrow I’*ll be lying* on the beach.]] {This time tomorrow I\'ll be lying on the beach.}',
        '[[clr]] A másik a befejezett jövő. Ez arról szól, mi lesz kész egy adott időpontra. Jövő nyárra befejezem az egyetemet. Addigra kész lesz.',
        'Ilyenkor {will have} és harmadik alak: [[b:By next year, I *will have finished*.]] {By next year, I will have finished my studies.}',
        'A befejezett jövő tipikus jele a {by}, ami azt jelenti: valamire, valameddig. [[b:*by* Friday, *by* the time you arrive]] {By Friday. By the time you arrive.}',
        'Próbáld ki: mire hazaérsz, megfőzöm a vacsorát. [[6]] {By the time you get home, I will have cooked dinner.} Gyakoroljunk!'
    ],
    caus: [
        'Szia! Most a műveltetés jön. Ez arról szól, amikor nem magad csinálsz valamit, hanem mással csináltatod meg.',
        'Mondd meg: tegnap levágattam a hajam. Ki vágta le? [[3]] A fodrász, ugye? Nem te. Magyarul a -tat, -tet toldalék mutatja ezt.',
        'Angolul így: {have}, a tárgy, és a harmadik alak. [[b:I *had* my hair *cut*.  (a fodrász vágta)]] {I had my hair cut.}',
        'És itt egy vicces csapda! Ha azt mondod: [[b:I cut my hair.  (én magam vágtam!)]] {I cut my hair}, az azt jelenti, hogy te magad vágtad le, a fürdőszobában, ollóval. Nagy különbség!',
        'Beszédben gyakran a {get}-et használjuk a {have} helyett, ugyanígy: [[b:I need to *get* my car *repaired*.]] {I need to get my car repaired.} Meg kell javíttatnom az autót.',
        '[[clr]] És van még két rokon szerkezet. A {make}: rávenni, kényszeríteni valakit. [[b:She *made* me wait.  (kényszerített)]] {She made me wait.} A {let}: megengedni. [[b:They *let* me go.  (megengedték)]] {They let me go.} Ezek után alapalak jön, {to} nélkül!',
        'Kezdjük!'
    ],
    order: [
        'Szia! Ez egy összefoglaló lecke a szórendről. Ez az a terület, ahol a magyar és az angol a legjobban különbözik.',
        'A magyarban szinte bármilyen sorrendben mondhatod a szavakat. Tavaly vettem Budapesten egy új autót. Vagy: Egy új autót vettem tavaly Budapesten. Mindkettő jó. Az angolban nem!',
        'Az angol mondat olyan, mint egy vonat: a kocsik mindig ugyanabban a sorrendben jönnek. [[b:ki? → mit csinál? → mit? → hol? → mikor?]] Alany, ige, tárgy, hely, idő.',
        '[[b:I bought a new car in Budapest last year.]] {I bought a new car in Budapest last year.}',
        '[[clr]] Kérdésben a segédige előre ugrik, az alany elé: [[b:*Have* you seen it?  *Did* she call?]] {Have you seen it? Did she call? Will they come?}',
        'A gyakoriságot jelző szavak, mint az {always} vagy a {never}, a főige elé kerülnek, de a lenni ige mögé: [[b:I *always* eat breakfast.]] {I always eat breakfast.} [[b:She is *always* late.]] {She is always late.}',
        'Ez a lecke mindent összefoglal, amit eddig tanultál. Ha valahol elakadsz, nyugodtan menj vissza az adott igeidőhöz. Kezdjük!'
    ],
    inversion: [
        'Szia! Most a legmagasabb szintre lépünk: inverzió és kiemelés. Ez teszi a beszédet és az írást igazán választékossá. C1-es vizsgán ez a különbség egy jó és egy kiváló válasz között.',
        'Az inverzió azt jelenti, hogy egy tagadó vagy korlátozó szó után a mondat kérdő szórendet kap, pedig nem kérdés. Furcsán hangzik, de nagyon szép hatása van.',
        'Normál mondat: [[b:I have never seen such a place.]] {I have never seen such a beautiful place.} És most drámaian, előre tesszük a {never}-t: [[b:*Never have I* seen such a place.]] {Never have I seen such a beautiful place.}',
        'Hallod a különbséget? Az első egyszerű tény, a második szinte költői.',
        '[[clr]] Ugyanígy működik a {Rarely, Seldom, Not only, Hardly, No sooner} után. Próbáld ki: nemcsak hazudott, hanem lopott is. [[6]] [[b:*Not only did he* lie, but he also stole.]] {Not only did he lie, but he also stole.}',
        '[[clr]] A kiemelésnél egy mondatrészt teszünk reflektorfénybe. János volt az, aki betörte az ablakot. Nem más, hanem ő! [[b:*It was* John *who* broke the window.]] {It was John who broke the window.}',
        'Vagy: amire szükségem van, az egy szabadság. [[b:*What I need is* a holiday.]] {What I need is a holiday.}',
        'Ezeket ne erőltesd minden mondatba, mert akkor mesterkélt lesz. De egy-két jól elhelyezett szerkezet nagyon szép hatást kelt. Kezdjük!'
    ],
    all: [
        'Szia! Gratulálok, eljutottál a nagy összefoglalóig! Ez komoly teljesítmény.',
        'Itt minden szerkezet vegyesen jön, amit eddig tanultál: igeidők, feltételes mondatok, szenvedő szerkezet, függő beszéd, inverzió.',
        'A valóságban és a vizsgán sem mondja meg senki előre, melyik szabályt kell használni. Neked kell felismerni. Ezért adok egy módszert, négy kérdést, amit minden mondatnál feltehetsz magadnak.',
        'Első: mikor történik? [[b:1. Mikor? (múlt / jelen / jövő)]] Második: befejeződött már, vagy még tart? [[b:2. Kész van, vagy tart?]] Harmadik: valós, vagy csak elképzelt? [[b:3. Valós vagy képzelt?]] Negyedik: ki a fontos, a cselekvő, vagy a cselekvés? [[b:4. Ki a fontos?]]',
        'Ez a négy kérdés szinte mindig elvezet a jó megoldáshoz. [[p:1]] [[p:2]] [[p:3]] [[p:4]]',
        'Ha valahol elakadsz, nyugodtan menj vissza a megfelelő leckéhez. Ez nem kudarc, hanem így működik a tanulás. Sok sikert!'
    ]
};

export function talkOf(id) { return TALKS[id] || null; }
