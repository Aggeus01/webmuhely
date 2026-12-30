// Vizsgaszavak: az a száz szó, amely a középfokú (B2) levelekben, esszékben és a szóbelin újra és újra kell. Leckénként öt szó, egy helyzetből.
// Szó: angol | magyar | miért jó, mikor ezt választom | társai: angol = magyar; … | mondat, [így] jelölve a szó | a mondat magyarul | kiejtés (csak ha nincs a 3000 leggyakoribb között)
// text: az öt szó egy szövegben, a diák ezt tölti ki a végén; hu: a szöveg magyarul. A tests/szotanulas.test.mjs ellenőrzi.
export const EXAM_LESSONS = [
{ id: 'gond', title: 'Gond van a rendelésemmel', words: `
regarding|-val, -vel kapcsolatban|Az „about” hivatalos párja. Rögtön a téma jön utána, „with” nem kell mellé.|regarding my order = a rendelésemmel kapcsolatban; regarding your letter = a levelével kapcsolatban|I am writing [regarding] my order.|A rendelésemmel kapcsolatban írok.
purchase|vásárlás; vásárol|A „buy” és a „shopping” hivatalos párja. Panaszlevélben ezt írd.|make a purchase = vásárol; a recent purchase = egy nemrégi vásárlás|I would like to return my [purchase].|Szeretném visszavinni, amit vásároltam.
issue|gond, ügy, kérdés|Udvariasabb, mint a „problem”: gond van, és beszélni kell róla.|an issue with = gond valamivel; raise an issue = szóba hoz egy gondot|There is an [issue] with my room.|Gond van a szobámmal.
item|tétel, darab|Egy darab a rendelésből vagy a listáról, bármi is az. Nem kell megnevezned a tárgyat.|an item on the list = egy tétel a listán; a missing item = egy hiányzó darab|One [item] is missing from the box.|Egy darab hiányzik a dobozból.
refund|visszatérítés|A pénz, amit visszakapsz. Panaszlevél végén ezt kéred.|ask for a refund = visszakéri a pénzét; a full refund = a teljes összeg visszatérítése|I would like a full [refund].|A teljes összeget szeretném visszakapni.|RÍFAND`,
  text: 'I am writing [regarding] my recent [purchase]. There is an [issue] with one [item]: the lamp is broken. I would like a [refund].',
  hu: 'A nemrégi vásárlásommal kapcsolatban írok. Gond van az egyik tétellel: a lámpa törött. Szeretném visszakapni a pénzem.' },
{ id: 'kerdezek', title: 'Kérdezek egy tanfolyamról', words: `
enquire|érdeklődik|Az „ask” hivatalos párja. Érdeklődő levél első mondatába való.|enquire about = érdeklődik valamiről|I am writing to [enquire] about your courses.|A tanfolyamaikról szeretnék érdeklődni.|INKVÁJER
available|szabad, elérhető, kapható|Egy szó mindenre, amihez hozzá lehet jutni: szabad hely, kapható áru, ráérő ember.|available from May = májustól elérhető; still available = még kapható|Is this room [available] in July?|Szabad ez a szoba júliusban?
provide|nyújt, biztosít, ad|A „give” hivatalos párja. A cég, a hotel vagy az iskola nyújtja.|provide information = tájékoztatást ad; provide help = segítséget nyújt|The school [provides] free books.|Az iskola ingyen könyveket ad.
further|további|A „more” hivatalos párja. Leggyakrabban az „information” előtt áll.|further information = további információ; further details = további részletek|Please contact us for [further] details.|További részletekért keressen minket.|FÖRDZER
confirm|megerősít, visszaigazol|Azt kéred vele, hogy mondják ki: biztos.|confirm a booking = visszaigazol egy foglalást; confirm the date = megerősíti az időpontot|Please [confirm] my booking by email.|Kérem, igazolja vissza e-mailben a foglalásomat.`,
  text: 'I would like to [enquire] about your English courses. Are there any places [available] in May? Could you also [provide] some [further] information about the prices? Please [confirm] the start date by email.',
  hu: 'Az angoltanfolyamaikról szeretnék érdeklődni. Van még szabad hely májusban? Tudnának további információt is adni az árakról? Kérem, e-mailben erősítsék meg a kezdés dátumát.' },
{ id: 'allas', title: 'Állásra jelentkezem', words: `
apply|jelentkezik, pályázik|Állásra: apply for. Céghez vagy iskolához: apply to.|apply for a job = állásra jelentkezik; apply to a university = egyetemre jelentkezik|I would like to [apply] for this job.|Szeretnék jelentkezni erre az állásra.
experience|tapasztalat|Ha tapasztalat, nincs többes száma. Ha élmény, akkor lehet: experiences.|work experience = munkatapasztalat; have experience in = van tapasztalata valamiben|I have three years of [experience] in sales.|Három év tapasztalatom van az értékesítésben.
responsible|felelős|Mindig „for” jön utána: amiért felelsz, az a te dolgod.|be responsible for = felel valamiért|I was [responsible] for the bookings.|Én feleltem a foglalásokért.
skill|készség, tudás|Amit megtanultál és meg tudsz csinálni. Többnyire többes számban írjuk.|language skills = nyelvtudás; computer skills = számítógépes ismeretek|This job needs good computer [skills].|Ehhez a munkához jó számítógépes ismeretek kellenek.
opportunity|lehetőség, alkalom|Jó lehetőség, amivel élni lehet. A „possibility” csak azt jelenti: megtörténhet.|a great opportunity = remek lehetőség; have the opportunity to = lehetősége van valamire|I had the [opportunity] to work abroad.|Lehetőségem volt külföldön dolgozni.`,
  text: 'I would like to [apply] for the job of receptionist. I have two years of [experience] in a hotel, where I was [responsible] for bookings. My language [skills] are good, and this job is a great [opportunity] for me.',
  hu: 'A recepciós állásra szeretnék jelentkezni. Két év tapasztalatom van egy szállodában, ahol a foglalásokért feleltem. Jó a nyelvtudásom, és ez az állás remek lehetőség nekem.' },
{ id: 'velemeny', title: 'Elmondom a véleményem', words: `
opinion|vélemény|„In my opinion” után rögtön az állítás jön, „I think” már nem kell.|in my opinion = véleményem szerint; an opinion on = vélemény valamiről|In my [opinion], the city needs more parks.|Véleményem szerint több park kell a városba.
argue|érvel, azt állítja|Esszében érvel, otthon veszekszik. A „some people argue that” a másik oldal véleményét vezeti be.|argue that = amellett érvel, hogy; argue with = veszekszik valakivel|Some people [argue] that cars should be banned.|Egyesek amellett érvelnek, hogy be kellene tiltani az autókat.
benefit|előny, haszon|Ami jót hoz neked. Az „advantage” inkább összehasonlít: ez jobb, mint a másik.|the main benefit = a fő előny; health benefits = egészségügyi előnyök|The main [benefit] of cycling is that it is free.|A kerékpározás fő előnye, hogy ingyen van.
drawback|hátrány|A „benefit” ellentéte. Jól mutat az esszében a „bad thing” helyett.|the main drawback = a fő hátrány; one drawback of = valaminek az egyik hátránya|The only [drawback] is the price.|Az egyetlen hátrány az ára.|DRÓBEK
conclusion|következtetés, összegzés|Az utolsó bekezdés első szavai: In conclusion.|in conclusion = összegezve; come to a conclusion = következtetésre jut|In [conclusion], both sides are right.|Összegezve: mindkét félnek igaza van.`,
  text: 'In my [opinion], working from home is a good idea. Some people [argue] that it is lonely, and this is a real [drawback]. The main [benefit] is that you save time. In [conclusion], I would recommend it to most people.',
  hu: 'Véleményem szerint jó ötlet otthonról dolgozni. Egyesek azt állítják, hogy magányos, és ez valódi hátrány. A fő előny az, hogy időt spórolsz. Összegezve: a legtöbb embernek ajánlanám.' },
{ id: 'osszekotok', title: 'Összekötöm a mondatokat', words: `
however|azonban, viszont|A „but” írásban. Új mondat elején áll, és vessző jön utána.|However, … = Azonban …|The food was good. [However], it was expensive.|Az étel jó volt. Viszont drága volt.
in addition|ezenkívül, ráadásul|Az „and” írásban: még egy dolgot teszel hozzá ugyanahhoz.|In addition, … = Ezenkívül …|The flat is small. [In addition], it is noisy.|A lakás kicsi. Ráadásul zajos.|IN EDISÖN
despite|valaminek ellenére|Főnév vagy -ing jön utána, mondat nem. „Of” sem kell mellé.|despite the rain = az eső ellenére; despite this = ennek ellenére|We went out [despite] the rain.|Az eső ellenére elmentünk.
although|bár, habár|Egész mondat jön utána. Ha így kezded, a másik felébe már nem kell „but”.|although it was late = bár késő volt|[Although] it was late, we went out.|Bár késő volt, elmentünk.
therefore|ezért, így|A „so” írásban: az előző mondat következménye jön.|and therefore = és ezért|The train was late, and [therefore] we missed the film.|Késett a vonat, ezért lemaradtunk a filmről.`,
  text: 'The hotel was cheap. [However], it was far from the centre. [In addition], our room was cold. [Despite] this, we had a good time. [Although] it rained a lot, we went out every day. We liked the city, and [therefore] we will go back.',
  hu: 'A szálloda olcsó volt. Viszont messze volt a központtól. Ráadásul hideg volt a szobánk. Ennek ellenére jól éreztük magunkat. Bár sokat esett, mindennap elmentünk valahová. Tetszett a város, ezért visszamegyünk.' },
{ id: 'okhatas', title: 'Mi miatt, és mi lett belőle', words: `
due to|valami miatt|A „because of” hivatalosabb párja. Főnév jön utána.|due to the weather = az időjárás miatt; due to illness = betegség miatt|The flight was late [due to] fog.|Köd miatt késett a járat.|DJÚ TU
affect|hatással van valamire|Ige: valami hat valamire. A főnév az „effect”. Segítség: Affect = Akció, tehát ige.|affect your health = hat az egészségedre; badly affected = súlyosan érintett|Stress [affects] your sleep.|A stressz hat az alvásodra.
cause|okoz|Mindegy, mekkora a baj: ami előidézi, az „causes”. Utána egyből az jön, amit okoz.|cause problems = gondot okoz; the main cause of = valaminek a fő oka|Smoking [causes] serious illnesses.|A dohányzás súlyos betegségeket okoz.
effect|hatás|Főnév: maga a hatás. Az „on” mutatja, mire hat.|have an effect on = hatással van valamire; side effect = mellékhatás|Music has a good [effect] on me.|A zene jó hatással van rám.
result|eredmény, következmény|„As a result” új mondat elején: ez lett belőle.|as a result = ennek következtében; exam results = vizsgaeredmények|He did not study. As a [result], he failed.|Nem tanult. Ennek következtében megbukott.`,
  text: '[Due to] the roadworks, there is a lot of traffic in our street. The noise [affects] everybody. It [causes] headaches, and it has a bad [effect] on our sleep. As a [result], many people want to move.',
  hu: 'Az útépítés miatt nagy a forgalom az utcánkban. A zaj mindenkire hatással van. Fejfájást okoz, és rossz hatással van az alvásunkra. Ennek következtében sokan el akarnak költözni.' },
{ id: 'valtozas', title: 'Nő, csökken, változik', words: `
recently|mostanában, nemrég|Nem mondod meg, pontosan mikor. Gyakran have + harmadik alak áll mellette.|until recently = egészen a közelmúltig|I have been very busy [recently].|Mostanában nagyon elfoglalt vagyok.
average|átlagos; átlag|Az „usual” a szokásos, az „average” a számok közepe.|the average price = az átlagos ár; on average = átlagosan|The [average] price is ten pounds.|Az átlagos ár tíz font.
amount|mennyiség, összeg|Amit nem darabra számolsz: pénz, idő, víz. Darabra: number.|a large amount of = nagy mennyiségű; the full amount = a teljes összeg|We use a large [amount] of water.|Sok vizet használunk.
increase|nő, növel|A „go up” hivatalos párja. Főnévként is ez: an increase in prices.|increase by 10% = 10%-kal nő; an increase in = növekedés valamiben|Prices have [increased] by ten per cent.|Az árak tíz százalékkal nőttek.
decrease|csökken|Az „increase” ellentéte. Főnévként is használhatod.|decrease by half = a felére csökken; a decrease in = csökkenés valamiben|The number of students has [decreased].|Csökkent a diákok száma.`,
  text: 'Prices have gone up [recently]. The [average] family spends a large [amount] of money on food. Rents have [increased] too, but the number of cheap flats has [decreased].',
  hu: 'Mostanában felmentek az árak. Az átlagos család sok pénzt költ ételre. A bérleti díjak is nőttek, az olcsó lakások száma viszont csökkent.' },
{ id: 'megoldas', title: 'Megoldást keresek', words: `
solve|megold|Gondot vagy feladatot. A baráti „fix” írásban legyen „solve”.|solve a problem = megold egy gondot; solve a crime = felderít egy bűntényt|We [solved] the problem in an hour.|Egy óra alatt megoldottuk a gondot.
suggest|javasol|Utána -ing vagy „that” jön, „to” soha: I suggest going.|suggest going = azt javasolja, hogy menjünk; suggest an idea = felvet egy ötletet|I [suggest] taking the train.|Azt javaslom, menjünk vonattal.
solution|megoldás|A „solve” főneve. A gond megoldása: solution to, nem „of”.|a solution to the problem = a gond megoldása; find a solution = megoldást talál|There is no easy [solution] to this.|Erre nincs egyszerű megoldás.
effort|erőfeszítés, igyekezet|„Make an effort”: igyekszik. A „make” jár hozzá, nem a „do”.|make an effort = igyekszik; worth the effort = megéri a fáradságot|She made an [effort] to be friendly.|Igyekezett barátságos lenni.
succeed|sikerül neki|Aki eléri, amit akart. Utána „in” és -ing: succeed in finding.|succeed in = sikerül neki valami|He [succeeded] in finding a new job.|Sikerült új állást találnia.`,
  text: 'We have to [solve] this problem soon. I [suggest] a simple [solution]: a short meeting every Monday. It takes some [effort], but I am sure we will [succeed].',
  hu: 'Hamarosan meg kell oldanunk ezt a gondot. Egyszerű megoldást javaslok: egy rövid megbeszélést minden hétfőn. Kell hozzá némi erőfeszítés, de biztos vagyok benne, hogy sikerülni fog.' },
{ id: 'kornyezet', title: 'Környezetvédelem', words: `
pollution|szennyezés|Nincs többes száma. Elé teheted, mi szennyeződik: air, water.|air pollution = légszennyezés; reduce pollution = csökkenti a szennyezést|Air [pollution] is worse in winter.|Télen rosszabb a légszennyezés.|PÖLÚSÖN
environment|környezet|A természetről szólva mindig „the” áll előtte.|protect the environment = védi a környezetet; working environment = munkahelyi környezet|Plastic is bad for the [environment].|A műanyag árt a környezetnek.
waste|hulladék; pazarlás|Szemét és pazarlás egyben: amit elhasználunk, de nem kellett volna.|a waste of time = időpazarlás; plastic waste = műanyag hulladék|Restaurants produce a lot of food [waste].|Az éttermekben sok ételhulladék keletkezik.
protect|véd, megvéd|A „from” mutatja, mitől véded.|protect from = megvéd valamitől; protect nature = védi a természetet|Sun cream [protects] your skin.|A naptej védi a bőrödet.
prevent|megelőz, megakadályoz|Előre teszel róla, hogy meg se történjen. A „protect” megvéd, a „prevent” megelőz.|prevent an accident = balesetet előz meg; prevent someone from = megakadályoz valakit valamiben|Seat belts [prevent] serious injuries.|A biztonsági öv megelőzi a súlyos sérüléseket.`,
  text: 'Air [pollution] harms the [environment]. We also produce too much plastic [waste]. If we want to [protect] nature, we must change our habits. New laws can [prevent] further damage.',
  hu: 'A légszennyezés árt a környezetnek. Túl sok műanyag hulladékot is termelünk. Ha védeni akarjuk a természetet, változtatnunk kell a szokásainkon. Új törvények megelőzhetik a további károkat.' },
{ id: 'egeszseg', title: 'Betegség és gyógyulás', words: `
suffer|szenved|Betegségnél „from” jön utána, akkor is, ha magyarul csak annyi: „fáj”.|suffer from = szenved valamiben|Many people [suffer] from back pain.|Sokan szenvednek hátfájástól.
lack|hiány|Valamiből túl kevés van. Főnévként „of” kell mellé.|a lack of time = időhiány; a lack of sleep = kevés alvás|I failed because of a [lack] of practice.|Gyakorlás hiánya miatt buktam meg.
recommend|ajánl|Ajánlasz valamit vagy azt, hogy tegye meg: recommend + -ing.|recommend a book = könyvet ajánl; highly recommend = melegen ajánl|I [recommend] this hotel to everybody.|Mindenkinek ajánlom ezt a szállodát.
treatment|kezelés|Amit az orvos ad. Azt is jelenti, hogyan bánnak valakivel.|medical treatment = orvosi kezelés; receive treatment = kezelést kap|The [treatment] lasted three weeks.|A kezelés három hétig tartott.
recover|felépül, meggyógyul|A „get better” írásban. A betegséget „from” köti hozzá.|recover from = felépül valamiből; fully recover = teljesen felépül|She [recovered] from the operation quickly.|Gyorsan felépült a műtétből.`,
  text: 'Last year I [suffered] from headaches. The cause was a [lack] of sleep. My doctor [recommended] a simple [treatment]: more rest and less coffee. I [recovered] in a month.',
  hu: 'Tavaly fejfájástól szenvedtem. Az ok a kevés alvás volt. Az orvosom egyszerű kezelést ajánlott: több pihenést és kevesebb kávét. Egy hónap alatt meggyógyultam.' },
{ id: 'kapcsolat', title: 'Barátok és bizalom', words: `
relationship|kapcsolat|Emberek között. Dolgok vagy telefonvonal között inkább „connection”.|a good relationship with = jó kapcsolat valakivel|I have a good [relationship] with my parents.|Jó a kapcsolatom a szüleimmel.
trust|bizalom; megbízik|Igeként nem kell mellé elöljáró: I trust you.|trust someone = megbízik valakiben; lose trust = elveszíti a bizalmat|You can [trust] her with your secrets.|Rábízhatod a titkaidat.
support|támogat; támogatás|Mellé áll, akár pénzzel, akár jó szóval. A „help” egy konkrét segítség.|support a friend = támogatja a barátját; financial support = anyagi támogatás|My family always [supports] me.|A családom mindig támogat.
rely on|számít rá, támaszkodik rá|Tudod, hogy nem hagy cserben. Az „on” sosem marad el.|rely on someone = számít valakire; rely on public transport = a tömegközlekedésre van utalva|You can [rely on] this car.|Erre az autóra számíthatsz.|RILÁJ ON
disagree|nem ért egyet|Ige, ezért nem „I am not agree”, hanem „I disagree”.|disagree with = nem ért egyet valakivel; disagree about = másképp lát valamit|I [disagree] with this idea.|Nem értek egyet ezzel az ötlettel.|DISZÖGRÍ`,
  text: 'A good [relationship] is built on [trust]. My best friend always [supports] me, and I can [rely on] her when life is hard. We sometimes [disagree], but we never stay angry for long.',
  hu: 'A jó kapcsolat bizalomra épül. A legjobb barátnőm mindig támogat, és számíthatok rá, ha nehéz az élet. Néha nem értünk egyet, de sosem haragszunk sokáig.' },
{ id: 'technika', title: 'Telefon és technika', words: `
device|eszköz, készülék|Bármilyen kütyü: telefon, tablet, óra. Így nem kell mindet felsorolnod.|a mobile device = mobileszköz; an electronic device = elektronikus készülék|Turn off all electronic [devices], please.|Kérjük, kapcsoljanak ki minden elektronikus készüléket.
allow|lehetővé tesz, megenged|Az, akinek szabad, közvetlenül utána jön, majd „to”: allow me to work.|allow someone to = megengedi valakinek, hogy; be allowed to = szabad neki|My parents [allow] me to stay out late.|A szüleim megengedik, hogy sokáig kimaradjak.
access|hozzáférés, bejutás|Főnévként „to” jön utána: mihez férsz hozzá.|have access to = hozzáfér valamihez; internet access = internetelérés|Guests have free [access] to the pool.|A vendégek ingyen használhatják a medencét.
depend|függ|Mindig „on”: ami eldönti a dolgot, vagy ami nélkül nem megy.|it depends on = attól függ; depend on someone = rá van utalva valakire|It [depends] on the weather.|Az időjárástól függ.
replace|lecserél, pótol|A régi helyére új jön. A „with” mutatja, mire cseréled.|replace with = lecseréli valamire; replace a battery = elemet cserél|We [replaced] the old sofa with a new one.|A régi kanapét újra cseréltük.`,
  text: 'My phone is the [device] I use most. It [allows] me to work anywhere, and I have [access] to all my files. I [depend] on it too much, so I was worried when I had to [replace] it.',
  hu: 'A telefonom az a készülék, amelyet a legtöbbet használok. Lehetővé teszi, hogy bárhol dolgozzak, és minden fájlomhoz hozzáférek. Túlságosan függök tőle, ezért aggódtam, amikor le kellett cserélnem.' },
{ id: 'munkahely', title: 'Munka és fizetés', words: `
employer|munkáltató|Aki a munkát adja. Az -er végű a cselekvő, mint a teacher.|a former employer = korábbi munkáltató|My [employer] pays for my English lessons.|A munkáltatóm fizeti az angolóráimat.
employee|alkalmazott, dolgozó|Akit alkalmaznak. A „worker” hivatalos párja.|a new employee = új dolgozó; full-time employee = teljes állású dolgozó|The company has fifty [employees].|A cégnek ötven dolgozója van.
contract|szerződés|A „sign” jár hozzá: aláírod.|sign a contract = szerződést ír alá; a one-year contract = egyéves szerződés|Read the [contract] before you sign it.|Olvasd el a szerződést, mielőtt aláírod.
require|megkövetel, igényel|A „need” hivatalos párja. Hirdetésben: „required”, vagyis kötelező.|require experience = tapasztalatot igényel; if required = ha szükséges|This job [requires] a driving licence.|Ehhez az álláshoz jogosítvány kell.
salary|fizetés|Havi, fix fizetés. Az órabér vagy heti bér: wage.|a high salary = magas fizetés; monthly salary = havi fizetés|My [salary] is paid every month.|Havonta kapom a fizetésem.`,
  text: 'My [employer] is a small company with ten [employees]. I signed my [contract] last week. The job [requires] good English, but the [salary] is high.',
  hu: 'A munkáltatóm egy kis cég tíz dolgozóval. Múlt héten írtam alá a szerződésem. A munkához jó angoltudás kell, viszont magas a fizetés.' },
{ id: 'idopont', title: 'Időpontot egyeztetek', words: `
inform|tájékoztat, értesít|A „tell” hivatalos párja. „Of” vagy „about” mutatja, miről.|inform someone about = tájékoztat valakit valamiről; inform you that = tájékoztatja, hogy|I am writing to [inform] you about a change.|Egy változásról szeretném tájékoztatni.
delay|késleltet; késés|Ami később lesz a tervezettnél. Hivatalosabb, mint a „late”.|be delayed = késik; a two-hour delay = kétórás késés|Our flight was [delayed] by two hours.|Két órát késett a járatunk.
convenient|megfelelő, alkalmas|Időpontnál: neked jó. Nem a kényelmes szék, az „comfortable”.|convenient for you = önnek megfelelő; a convenient time = alkalmas időpont|Is Friday [convenient] for you?|Megfelel önnek a péntek?|KÖNVÍNIÖNT
arrange|megszervez, megbeszél|Időpontot vagy találkozót hoz össze.|arrange a meeting = találkozót szervez; arrange to meet = megbeszélik, hogy találkoznak|I will [arrange] a meeting for Monday.|Hétfőre megszervezek egy találkozót.
attend|részt vesz, jár valahová|A „go to” hivatalos párja. Nem kell mellé „to”.|attend a meeting = részt vesz egy megbeszélésen; attend a course = tanfolyamra jár|I cannot [attend] the meeting tomorrow.|Holnap nem tudok részt venni a megbeszélésen.`,
  text: 'I am writing to [inform] you about a change. The meeting will be [delayed] by one hour. If this is not [convenient] for you, we can [arrange] a new date. Please let me know if you can [attend].',
  hu: 'Egy változásról szeretném tájékoztatni. A megbeszélés egy órával később lesz. Ha ez önnek nem felel meg, megbeszélhetünk egy új időpontot. Kérem, jelezze, hogy részt tud-e venni.' },
{ id: 'panasz', title: 'Panaszkodom az étteremre', words: `
complain|panaszkodik, panaszt tesz|A dologról: about. Annak, akinek mondod: to.|complain about = panaszkodik valamire; complain to the manager = panaszt tesz a vezetőnél|I would like to [complain] about the noise.|Panaszt szeretnék tenni a zaj miatt.
expect|elvár, számít rá|Azt hiszed, így lesz. A „wait” csak annyi: vársz.|expect good service = jó kiszolgálást vár el; as expected = ahogy várható volt|I [expected] a better room.|Jobb szobára számítottam.
disappointed|csalódott|Te vagy csalódott: -ed. A film csalódást keltő: -ing.|disappointed with = csalódott valamiben; very disappointed = nagyon csalódott|We were [disappointed] with the food.|Csalódottak voltunk az étel miatt.
refuse|megtagad, nem hajlandó|Nemet mond. Ha tettről van szó, „to” jön utána.|refuse to help = nem hajlandó segíteni; refuse an offer = visszautasít egy ajánlatot|He [refused] to give us a table.|Nem volt hajlandó asztalt adni nekünk.
apologise|bocsánatot kér|A „say sorry” hivatalos párja. Amiért kéred: for.|apologise for = bocsánatot kér valamiért; apologise to = bocsánatot kér valakitől|I [apologise] for my late reply.|Elnézést kérek a késői válaszért.`,
  text: 'I am writing to [complain] about your restaurant. I [expected] good service, but I was [disappointed]. The waiter [refused] to bring us water, and nobody [apologised].',
  hu: 'Panaszt szeretnék tenni az éttermükre. Jó kiszolgálásra számítottam, de csalódnom kellett. A pincér nem volt hajlandó vizet hozni nekünk, és senki sem kért bocsánatot.' },
{ id: 'dontes', title: 'Döntés előtt állok', words: `
consider|fontolgat, mérlegel|A „think about” írásban. Utána -ing jön: consider moving.|consider moving = fontolgatja a költözést; consider an offer = mérlegel egy ajánlatot|We are [considering] moving to the country.|Fontolgatjuk, hogy vidékre költözünk.
advantage|előny|Amiben ez jobb a másiknál. Ellentéte: disadvantage.|an advantage of = valaminek az előnye; take advantage of = kihasznál valamit|One [advantage] of the flat is its size.|A lakás egyik előnye a mérete.
avoid|elkerül|Utána -ing jön: avoid making mistakes. „To” nem.|avoid making mistakes = elkerüli a hibákat; avoid traffic = elkerüli a forgalmat|I try to [avoid] eating sugar.|Igyekszem kerülni a cukrot.
decision|döntés|„Make” jár hozzá, nem „do”. Az ige: decide.|make a decision = döntést hoz; a difficult decision = nehéz döntés|I have to make a [decision] today.|Ma kell döntenem.
worth|megér, érdemes|„Is” áll előtte, és -ing jön utána: it is worth seeing.|worth seeing = érdemes megnézni; worth the money = megéri az árát|The museum is [worth] visiting.|A múzeumot érdemes megnézni.`,
  text: 'I am [considering] a new flat. The biggest [advantage] is the garden. I want to [avoid] a quick [decision], but the place is [worth] visiting again.',
  hu: 'Egy új lakáson gondolkodom. A legnagyobb előnye a kert. El akarom kerülni az elhamarkodott döntést, de a helyet érdemes újra megnézni.' },
{ id: 'tarsadalom', title: 'Társadalom és törvények', words: `
crime|bűnözés, bűncselekmény|Általában nincs többes száma: bűnözés. Egy tett: a crime.|commit a crime = bűncselekményt követ el; violent crime = erőszakos bűnözés|There is less [crime] in small towns.|A kisvárosokban kevesebb a bűnözés.
society|társadalom|Általában „the” nélkül áll: in society.|in modern society = a modern társadalomban; a member of society = a társadalom tagja|Old people are an important part of [society].|Az idősek a társadalom fontos részei.
government|kormány|Aki dönt az országban. Esszében jól jön: the government should.|the government should = a kormánynak kellene; local government = önkormányzat|The [government] should build more schools.|A kormánynak több iskolát kellene építenie.
reduce|csökkent|Te csökkented. Ha magától csökken, akkor „decrease” vagy „fall”.|reduce costs = csökkenti a költségeket; reduce stress = csökkenti a stresszt|We must [reduce] our costs.|Csökkentenünk kell a költségeinket.
law|törvény, jog|Egy törvény: a law. A jog, amit mindenki betart: the law.|break the law = törvényt szeg; against the law = törvénybe ütközik|It is against the [law] to drive without a licence.|Jogosítvány nélkül vezetni törvénybe ütközik.`,
  text: '[Crime] is a problem in every [society]. The [government] wants to [reduce] it, so there will be a new [law] next year.',
  hu: 'A bűnözés minden társadalomban gond. A kormány csökkenteni akarja, ezért jövőre új törvény lesz.' },
{ id: 'utazas', title: 'Megérkezem a szállásra', words: `
journey|út, utazás|Maga az út A-ból B-be. A „trip” oda-vissza az egész kirándulás.|a long journey = hosszú út; the journey home = a hazaút|The [journey] takes three hours by train.|Az út vonattal három óra.
reach|odaér, elér|Nem kell mellé „to”: reach the city. Hivatalosabb, mint a „get to”.|reach the hotel = odaér a szállodához; reach a goal = elér egy célt|We [reached] the village at noon.|Délben értünk a faluba.
destination|úti cél|Ahová tartasz. Hirdetésben is ez áll: népszerű úti cél.|a popular destination = népszerű úti cél; reach your destination = megérkezik|Rome is a popular [destination].|Róma népszerű úti cél.
crowded|zsúfolt|Sok az ember. A „busy” is lehet jó, a „crowded” már inkább zavar.|a crowded bus = zsúfolt busz; crowded with tourists = tele turistákkal|The beach was [crowded] with tourists.|A strand tele volt turistákkal.|KRAUDID
accommodation|szállás|Egy szó hotelre, panzióra, kempingre. Két c, két m, és nincs többes száma.|book accommodation = szállást foglal; cheap accommodation = olcsó szállás|The price includes [accommodation].|Az ár tartalmazza a szállást.|EKOMÖDÉJSÖN`,
  text: 'The [journey] was long, but we [reached] our [destination] before dark. The beach was [crowded], but our [accommodation] was quiet and clean.',
  hu: 'Hosszú volt az út, de még sötétedés előtt megérkeztünk az úti célunkhoz. A strand zsúfolt volt, a szállásunk viszont csendes és tiszta.' },
{ id: 'fejlodes', title: 'Tanulok és fejlődöm', words: `
encourage|bátorít, ösztönöz|Akit bátorítasz, rögtön utána jön, majd „to”: encourage me to speak.|encourage someone to = biztat valakit valamire|My parents [encouraged] me to travel.|A szüleim biztattak, hogy utazzak.
knowledge|tudás, ismeret|Nincs többes száma. Amiről tudsz: knowledge of.|knowledge of history = történelmi ismeretek; general knowledge = általános műveltség|His [knowledge] of history is amazing.|Lenyűgöző a történelmi tudása.
improve|fejleszt, javít, javul|A „get better” és a „make better” egy szóban.|improve your English = fejleszti az angolját; improve quickly = gyorsan fejlődik|I want to [improve] my English.|Fejleszteni szeretném az angolomat.
progress|haladás, fejlődés|„Make progress”: halad. Nincs előtte „a”, és nincs többes száma.|make progress = halad, fejlődik; slow progress = lassú haladás|You are making good [progress].|Szépen haladsz.
achieve|elér (célt, eredményt)|Munkával elért cél. Helyre nem jó, oda „reach” kell.|achieve a goal = elér egy célt; achieve success = sikert ér el|She [achieved] excellent results.|Kiváló eredményeket ért el.`,
  text: 'My teacher always [encourages] me to speak. My [knowledge] of grammar was good, but I had to [improve] my speaking. I have made a lot of [progress], and I want to [achieve] my goal this year.',
  hu: 'A tanárom mindig biztat, hogy beszéljek. A nyelvtani tudásom jó volt, de a beszédemet fejlesztenem kellett. Sokat haladtam, és idén el akarom érni a célomat.' },
{ id: 'szembeallitok', title: 'Szembeállítok két dolgot', words: `
such as|mint például|Példát vezet be. Írásban jobb, mint a „like”.|cities such as Paris = olyan városok, mint Párizs|I like quiet hobbies, [such as] reading.|A csendes hobbikat szeretem, például az olvasást.|SZACS EZ
whereas|míg, ezzel szemben|Két dolgot állít szembe egy mondaton belül.|…, whereas I … = …, én viszont …|He is tall, [whereas] his brother is short.|Ő magas, a testvére viszont alacsony.
instead|helyette, inkább|A mondat végén: ezt, és nem azt. Ha megnevezed, mi helyett: instead of.|instead of = valami helyett|There was no tea, so I had coffee [instead].|Nem volt tea, így inkább kávét ittam.
otherwise|különben, máskülönben|Megmondja, mi lesz, ha nem teszed meg.|…, otherwise … = …, különben …|Hurry up, [otherwise] we will miss the bus.|Siess, különben lekéssük a buszt.
unless|hacsak nem, ha nem|Az „if not” egy szóban. Mellette már nem kell „not”.|unless it rains = hacsak nem esik|I will not go [unless] you come too.|Nem megyek, hacsak te is nem jössz.`,
  text: 'My sister loves big cities, [such as] London, [whereas] I prefer small towns. This year we are going to a quiet lake [instead]. We must book soon, [otherwise] it will be expensive. [Unless] we hurry, there will be no rooms left.',
  hu: 'A nővérem a nagyvárosokat szereti, például Londont, én viszont a kisvárosokat. Idén inkább egy csendes tóhoz megyünk. Hamar foglalnunk kell, különben drága lesz. Ha nem sietünk, nem marad szoba.' },
];
