# Londinium – angol nyelvvizsga-felkészítő

Mobilbarát angoltanuló oldal A1-től C1-ig, magyar tanulóknak, a nulláról a nyelvvizsgáig.

- **Nyelvtan magyarul**: 26 lecke a szórendtől az inverzióig, azonnali ellenőrzéssel, mondatépítő (összefűzős) gyakorlással.
- **Olvasás**: minden szóra rá lehet koppintani: jelentés, magyaros kiejtés (pl. *you = JÚ*), felolvasás, „Szótárfüzetbe” és „Emlékeztess” gomb. A lebegő segítő gomb „Mit jelent?” pontjával bármelyik oldalon, feladatok válaszgombjain is lekérhető és elmenthető egy szó.
- **Saját szótárfüzet és ismétlés**: időzített ismétlés (1, 3, 7, 14, 30 nap), gyakorlás leírással, kimondással (mikrofon) és mondatalkotással.
- **Kifejezések** (#/phrases, #/phrasal, #/base): áttekintő táblák kis fülekkel: fordulatok, szólások, szókapcsolatok, phrasal verbs és sokjelentésű igék magyar magyarázattal, életszerű mondattal, saját gyűjteménnyel és gyakorlással.
- **Írás és beszéd**: levélíró hasznos fordulatokkal, az AI kijavítja és magyarul elmagyarázza a hibákat, az elírt szavakat a szótárfüzetbe teszi.
- **5 perces kör** (#/quick, közvetlen indítás: #/quick/5 és #/quick/10, csak a mai szavak: #/quick/3): akinek csak pár perce van, pár új szót és egy rövid nyelvtani részt kap, minden válasz után magyarázattal. A válaszok a nyelvtani leckék haladásába is beszámítanak.
- **Hibafigyelő**: a rossz válaszok témánként gyűlnek (to/for, névelő, igeidő…), ezekből célzott gyakorlást lehet kérni.
- **Szerepkörök**: admin (felhasználók, szerepek), tanár (diákok, modulok kiosztása, haladás, hibák, írások), diák (a szintjéig mindent lát + a kiosztottakat, vagy csak a kiosztottakat).
- **Felkészülés tanár nélkül** (#/solo): a szóbeli és a levélírás útja lépésenként, az AI kérdez, javít és pontoz. A szóbeli átiratból kap pontot (a kiejtés nem számít bele), a kiejtést az AI külön, felvett hangból hallgatja meg (`js/hear.js`, `hear_speech` mód, csak Geminivel; a felvételt nem tároljuk). Új AI-mód vagy szempont után a `supabase/functions/ai/index.ts` kódját újra kell telepíteni.
- **Csak nálunk** (#/plus): AI szóbeli vizsgáztató hanggal vizsgánként (kedves/szigorú/siető), vizsganap-szimulátor szigorú idővel és hivatalos szempontú AI-javítással, „Mi lesz a jegyem?” becslés, személyes hibaprofil napi 10 perces gyakorlóval, magyar-angol tükörmondatok és Hunglish-szűrő, kiejtésjavító mikrofonnal, élő párbaj ranglistával (Supabase Realtime, `supabase/parbaj.sql`), szóbeli puska rólad, fordított óra.
- **AI segítő** minden oldalon (jobb alsó gomb), tudja, mit nézel éppen.
- Telefonra telepíthető (PWA), napi emlékeztető értesítéssel (saját időpont, bármikor kikapcsolható).

A kinézet a PLM portál stílusát követi (sötét fejléc, piros kiemelés, csempék, lebegő, áthúzható és elrejthető segítő gomb).

## 1. Kipróbálás azonnal (bemutató mód)

Ha a `js/config.js`-ben a Supabase mezők üresek, az oldal bemutató módban fut: belépés helyett szerepkört választasz (admin, tanár, két diák), az adatok csak a böngésződben maradnak, AI nincs.

**GitHub Pages bekapcsolása:** a repó *Settings → Pages* oldalán *Source: Deploy from a branch*, *Branch: main*, mappa: */ (root)*. Pár perc múlva elérhető: `https://aggeus01.github.io/webmuhely/`

Saját gépen: a mappában `python3 -m http.server 8000`, majd `http://localhost:8000`.

## 2. Valódi belépés és adatbázis (Supabase, ingyenes)

1. Regisztrálj a [supabase.com](https://supabase.com) oldalon, és hozz létre egy projektet (régió: Frankfurt).
2. *SQL Editor → New query*: másold be a [`supabase/schema.sql`](supabase/schema.sql) teljes tartalmát, és futtasd (*Run*). Újra futtatható.
3. *Authentication → URL Configuration*: a *Site URL* és a *Redirect URLs* is legyen a GitHub Pages címed (pl. `https://aggeus01.github.io/webmuhely/`). Ide irányít vissza a megerősítő és a jelszó-visszaállító levél linkje.
   *Authentication → Sign In / Providers → Email*: a *Confirm email* legyen bekapcsolva (alapból az), így csak megerősített e-mail címmel lehet belépni.
   *Levélküldő (kötelező):* a Supabase saját levélküldője csak a projekt csapattagjainak kézbesít, óránként 2 levelet, „Supabase Auth” feladónévvel, és ingyenes csomagban a sablonok sem szerkeszthetők vele. Ezért az *Authentication → Emails → SMTP Settings* alatt kapcsold be az *Enable custom SMTP*-t:
   - *Sender name*: `Londinium` (ezt látja a címzett feladóként), *Sender email*: a küldő cím.
   - Saját domain nélkül, Gmail-fiókkal: *Host* `smtp.gmail.com`, *Port* `465`, *Username* a Gmail-cím, *Password* egy Google alkalmazásjelszó (nem a fiók jelszava). A *Sender email* ugyanez a Gmail-cím legyen.
   - Saját domainnel: Brevo (`smtp-relay.brevo.com`, `587`) a Brevóban hitelesített domainnel.

   *Levélsablonok:* az *Authentication → Emails → Templates* alatt a *Confirm signup* és a *Reset password* sablonhoz másold be a [`supabase/email-templates`](supabase/email-templates) mappa két fájljának teljes tartalmát; a tárgy a fájlok elején áll. A levelek képei az `img/email` mappából, az élő oldalról töltődnek be: ezeket a fájlokat ne nevezd át és ne töröld, mert a már elküldött levelekből is eltűnnének. A levélben lévő app-link az `app.html` oldalra visz; ha az app nyilvános lesz, elég azt átírni. Ha az oldal címe megváltozik, a sablonokban is cseréld le.
4. *Project Settings → API*: másold ki a *Project URL*-t és az *anon public* kulcsot a `js/config.js`-be:
   ```js
   SUPABASE_URL: 'https://xxxx.supabase.co',
   SUPABASE_ANON_KEY: 'eyJ...',
   ```
   Az anon kulcs nyilvános kulcs, a jogokat az adatbázis szabályai védik. A *service_role* kulcsot soha ne tedd a kódba!
5. **Az első regisztráló felhasználó automatikusan admin lesz.** Ő az *Admin* menüben tud tanári jogot adni. A tanár a *Tanári* menüben e-mail címmel veszi fel a diákjait, és kioszthat nekik modulokat.

## 3. AI bekapcsolása (Google Gemini vagy Claude)

Az AI egy Supabase szerverfüggvényen keresztül megy, így az API-kulcs nem kerül a böngészőbe. Két szolgáltató közül választhatsz: ha a `GEMINI_API_KEY` titok be van állítva, a Gemini-t használja, különben a Claude-ot.

1. Kulcs:
   - **Gemini:** [aistudio.google.com](https://aistudio.google.com) → *Get API key*. (Az új kulcsok `AQ.` kezdetűek, ez rendben van.)
   - **Claude:** [console.anthropic.com](https://console.anthropic.com) → *API Keys*.
2. A Supabase felületén: *Edge Functions → Deploy a new function → Via Editor*, a neve legyen **`ai`**, és másold be a [`supabase/functions/ai/index.ts`](supabase/functions/ai/index.ts) tartalmát.
   (Parancssorból: `supabase functions deploy ai`.)
3. *Edge Functions → Secrets*: add hozzá:
   - `GEMINI_API_KEY` = a Gemini kulcsod, **vagy** `ANTHROPIC_API_KEY` = a Claude kulcsod
   - `AI_MODEL` (nem kötelező) – alapból `gemini-3.8-flash`, illetve `claude-opus-5-5`.
   - `AI_DAILY_LIMIT` (nem kötelező) – napi AI-hívás felhasználónként, alapból 150.

A kulcsot soha ne írd a kódba vagy a `config.js`-be: a repó nyilvános. Claude esetén a függvény bekapcsolja az Anthropic szerveroldali tartalék modelljét (`fallbacks: "default"`). A költséget a szolgáltató számlázza a használat után; a napi keret ezt korlátozza.

## Felépítés

### Mappák

```
index.html, app.html     a weboldal kerete; app.html: az Android app letöltő oldala
js/                      a weboldal működése (részletesen lent)
js/views/                képernyők: egy fájl = egy menüpont vagy oldal (#/utvonal)
js/data/                 tananyag: könyvek, szavak, leckék, vizsgák; itt nincs működés, csak tartalom
js/store/                mentés, betöltés, belépés témánként; tartalomjegyzéke a js/store.js
js/settings/             az admin Beállítások oldalának dobozai
js/groups/               az admin Csoportok oldalának részei: csomagok, szerepkörök, tagok
js/editor/               a tanári tartalomszerkesztő űrlapjai és mentése
js/listening/            a hallásfeladat válaszellenőrzése és a diktálás
js/escape/               a Szabadulószoba 30 szobája; a lista: rooms.js, a rejtvényfajták: puzzles.js, a rajzok: props.js
js/blocks/               a Háztömb játék szabályai és kérdései
lib/                     külső csomagok (Bootstrap, ikonok, Supabase); kézzel nem szerkesztjük
css/                     kinézet; app.css a közös, a többi egy-egy témáé, londinium.css az arculat
supabase/                adatbázis: schema.sql az alap, a többi .sql egy-egy funkcióé
supabase/functions/      a szerveren futó programok: ai, emlekezteto, ugyfelszolgalat, weekly-report
mobil/                   az önálló Android app (saját felület, a weboldal tananyagával)
szofutar/                a Szófutár játék
android/                 a korábbi Android app
tools/                   segédprogramok, amelyek tananyagot, képet vagy hangot készítenek
tests/                   automatikus ellenőrzések (lásd lent)
sw.js                    net nélküli működés és értesítések
```

### Hol keressem? (js/)

| Mit szeretnék | Fájl |
|---|---|
| Indulás, útvonalak: melyik cím melyik képernyőt nyitja | `app.js` |
| Menüpontok, ki mit láthat | `features.js` |
| Mentés, betöltés, belépés (Supabase vagy bemutató mód) | `store.js` (tartalomjegyzék), témánként a `store/` mappában; beállítások: `config.js` |
| Folytatás másik eszközön | `sync.js` |
| Közös segédfüggvények (keverés, tárolás a böngészőben) | `util.js` |
| Közös képernyőelemek (üzenet, felolvasás) | `ui.js` |
| AI segítő ablaka, a lebegő gomb | `ai.js`, `help.js` |
| „Kérdezek” gomb a rajzolt tanár mellett | `askteacher.js` (ablak), `answervoice.js` (a válasz felolvasása), `store/askteacher.js` (adatok), `views/teacherquestions.js` (admin), SQL: `supabase/tanari-kerdesek.sql` |
| Segítség nyelvtani gyakorlás közben: kérdés a feladatról, átnézés ajánlása | `practicehelp.js` |
| AI-kérések állapota | `aijobs.js` |
| „Mit jelent?” szókártya, magyaros kiejtés | `wordpop.js`, `phonetic.js` |
| Szavak időzített ismétlése | `srs.js` |
| Napi pontok, napi terv, a diák célja | `activity.js`, `goal.js` |
| Nyelvtan tanfolyam | `courseprogress.js` (haladás, szintlépés), képernyője: `views/course.js` |
| Reels videók | `reelplayer.js` (lejátszó), képernyője: `views/reels.js` |
| Admin beállítások | dobozonként egy fájl a `settings/` mappában, képernyője: `views/settings.js` |
| Tanári tartalomszerkesztő | `editor/forms.js` (űrlapok), `editor/build.js` (mentés), `editor/book.js` (könyvborító), képernyője: `views/editor.js` |
| Időpontfoglalás | `views/booking.js` |
| Szótárfüzet (#/glossary): minden szó listában, kiejtéssel, múlt idővel, fokozással | `views/wordbook.js`, `views/wordbookparts.js`; az alakok: `wordforms.js`, `data/verbs.js`, `data/verbs_rare.js`, `data/vocab/wordforms.js` (generált, szótárbővítés után: `tools/szoalakok.py`) |
| A legfontosabb szavak (#/vocab/top) és a „gyakori” jelölés | `views/vocabtop.js`, `data/vocab/top/`; a sorrendet a `tools/gyakori-szavak.py` készíti (wordfreq, CC BY-SA 4.0), szótárbővítés után: `node js/data/vocab/count.mjs` |
| 5 perces kör és a mai szavak | `quickround.js`, képernyője: `views/quick.js`; napi szószám, tempó: `wordpath.js`, `views/dailywords.js`; a szavak sorrendje és a vizsgaszavak magyarázata: `data/vocab/path/`, a többi szó magyarázata és magyar mondata: `data/vocab/path/why/` (a szakmai, utazós és más témák szavaié témánként: `why/t/`) |
| Mi a célod? (#/start) és a célhoz tartozó szócsomag | `goal.js`, `wordgoal.js` (hol tart, próbavizsga ajánlása), `views/start.js`, `views/goalask.js`; szakmák: `data/vocab/path/jobs.js`, alapszavaik magyarázattal: `jobwords.js`, összeállítás: `goalwords.js` |
| Szintfelmérő | `placementtest.js` (számítás), `placementai.js` (értékelés), `placement.js` (eredmény), `levelhistory.js` (haladás), `views/placement.js` |
| Melyik nyelvvizsga való nekem? | `examfit.js` (számítás), `examfitai.js` (AI-elemzés), `data/examfit.js` (a vizsgák adatai) |
| Levélírás vázzal (#/letterkit) | `lettercheck.js` (mondatellenőrző), `letterkitprogress.js` (haladás), `data/letterkit/` (mondatok; `types/`: a minták, `walks/`: feladatok és végigvezetés, `teach/`: a tanár magyarázata), `views/letterkit*.js` |
| Hallásvizsga (#/listening/xl-…) | `data/listenexam/sets.js` (melyik vizsga miből áll), `data/listenexam/a1.js`…`c1.js` (rövid felvételek), `listening/examset.js` (összerakás), `views/listenexam.js` (a vizsga menete) |
| Csalás elleni szabályok | `fairplay.js`, `ownwords.js` |
| Admin: a fülek kerete, felhasználók listája, egy felhasználó adatlapja | `views/adminshell.js`, `views/admin.js`, `views/adminuser.js`, adatai: `store/admin.js` |
| Felhasználó keresése egy űrlapon | `userpicker.js` |
| Új változat csendes betöltése nyitva hagyott lapon, adatvesztés nélkül | `newversion.js`, `sending.js`, `unsaved.js` |
| Kitiltás | `ban.js` (üzenet), `store/ban.js` (ellenőrzés) |
| Kiléptetés tétlenség után | `idle.js` |
| Megnyitott oldalak naplózása | `pagelog.js`, az oldal neve: `setAiContext` (`ai.js`), megjelenítés: `views/log.js`, SQL: `supabase/oldalnaplo.sql` |
| Napi emlékeztető és a szövegei | `reminder.js`, `encourage.js`, `comeback.js` |
| Ügyfélszolgálat, csatolmányok | `views/contact.js`, `views/support.js`, `supportui.js`, `attach.js`, tudástár: `data/help.js` |
| Hang, mikrofon, rajzolt tanár | `voice.js`, `mic.js`, `talk.js`, `teacher.js` |
| Kifejezések táblája, a tanár végigvezetése rajta | `views/phraseboard.js`, `views/phrasewalk.js`, a szövege: `data/phrases/walk/` |
| Képleírás vázlattal: a saját kép, a lépések és a tanár végigvezetése | `views/picture.js`, `picturescene.js`, `data/picture.js` |
| Londinium oktatási anyagok (#/decks): a tanár bemutatói, feltöltés, csere | `views/decks.js`, `deckname.js` (sorszám és cím a fájlnévből), `store/decks.js`, SQL: `supabase/bemutatok.sql` |
| Könnyen összekevert szópárok (to vagy for, say vagy tell…): magyarázat és gyakorlás egy fájlban | `data/pairs/` (új pár felvétele: `index.js`), röviden: `data/gramsum_pairs.js` |
| Nyelvtan röviden: nagy tábla (`tenseboard.js`): levezetés, helycserék, a kimondott angol példák | `data/gramsum_start.js` (Alapok fül: ki az, am/is/are, do/does/did), `data/gramsum_be.js` (honnan jön a being, a szenvedő és a műveltetés párjai), `data/gramsum_moves.js` (mi ugrik előre), `data/gramsum_notes.js`, `data/gramsum_signs.js` (időhatározók), `data/gramsum_span.js` (for vagy since), `data/gramsum_future.js` (will vagy going to), `data/gramsum_bare.js` (will + szótári alak), `data/gramsum_basics.js` (alapszabályok: alany és it, hova nem kell am, -ed kiejtése, he’s), `data/gramsum_words.js` (emlékeztető a szavakra), `data/gramsum_care.js` (mire vigyázz: cellánként egy csapda), `data/gramsum_terms.js` (szakszavak jelentése koppintásra) |
| Nyelvtan röviden: megállók feladatokkal | `data/gramsum_practice.js`, `views/gramsum_practice.js`; bevezetők: `data/gramsum_stops.js`; további mondatok: `data/gramsum_more.js`; ne ismétlődjön: `freshtasks.js`; a hibák magyarázata: `data/gramsum_mistakes.js`, `data/gramsum_wrong.js`, `data/gramsum_order.js`; a két mondat összevetése: `sentencediff.js`; was cooking vagy had cooked: `data/gramsum_three.js`, `threeart.js`; az angol nevek: `data/gramsum_names.js` |
| Nyelvtan röviden: szenvedő és műveltetés; Keverés és a tíz mondat | `data/gramsum_voice.js`; `data/gramsum_mix.js`, `data/gramsum_ten.js`, `views/gramsum_ten.js` |
| Nyelvtani gyakorlók (feladatok, tesztek, haladás); magyarázat a nagy táblán, csak a to be és a have got leckéje maradt itt | `views/course.js`, `courseprogress.js`, `data/course.js`, `views/lessonplay.js` |
| AI-könyvek és könyvrajzok | `bookgen.js`, `bookart.js` |

Minden fájl első sorai leírják, mire való.

### Szabályok a kódhoz

- Ha egy segédfüggvény két helyen is kell, a `js/util.js`-be kerül, nem másoljuk.
- Ami már nem kell, azt töröljük, nem hagyjuk benne; a régi változat a Git előzményeiben megvan.
- A `supabase/functions/ai/index.ts` szándékosan egyetlen nagy fájl, mert a Supabase felületén egyben kell bemásolni.

### Ellenőrzés

`node --test tests/*.test.mjs` (Node 22, telepíteni nem kell semmit). Megnézi, hogy minden hivatkozott fájl és függvény létezik-e, és hogy a mentés, az ismétlés és a feladatkészítés jól működik-e.

Új tananyag: a `js/data/grammar.js` és `js/data/content.js` fájlokba kell új elemet tenni ugyanabban a formában. A nyelvtani útvonal sorrendjét a `GRAMMAR_ORDER` adja.

## Tananyag forrása

A nyelvtani leckék sorrendje egy magyar nyelvtani jegyzet (Londinium A füzet) témasorrendjét követi, de minden magyarázat és feladat saját, átfogalmazott szöveg. Az olvasmányok és vizsgafeladatok saját szövegek, a LanguageCert B2 vizsga felépítéséhez és témaköreihez igazodva; jogvédett könyvből nem tartalmaznak szöveget.

## Böngészők

Felolvasás minden modern böngészőben működik. A beszédfelismerés (kimondás gyakorlása) Chrome-ban, Edge-ben és Androidon a legjobb; iPhone-on korlátozottabb, ott be is gépelhető a válasz.

## Heti jelentés e-mailben (szülőnek / tanárnak)

A Heti jelentés oldal alján megadható e-mail címekre minden héten automatikus összefoglaló megy. Beállítás egyszer:

1. **SQL:** a Supabase SQL Editorban futtasd le a `supabase/heti-email.sql`, utána a `supabase/vedelem.sql` fájlt. Levelet csak az kap, aki a neki küldött felkérő levélben (`level.html`) elfogadta.
2. **Brevo (ingyenes, napi 300 levél):** regisztrálj a brevo.com-on, a *Senders* résznél hitelesítsd a feladó címet (megerősítő levél jön rá), majd az *SMTP & API* résznél készíts egy API-kulcsot.
3. **Titkok** (Supabase > Edge Functions > Secrets): `BREVO_API_KEY` (a Brevo kulcs), `REPORT_FROM` (a hitelesített feladó cím), `CRON_SECRET` (egy hosszú, tetszőleges jelszó), `SITE_URL` (`https://aggeus01.github.io/webmuhely/`).
4. **Függvény:** Edge Functions > Deploy a new function > Via Editor, a neve legyen `weekly-report`, a tartalma a `supabase/functions/weekly-report/index.ts`. A beállításoknál a *Verify JWT* kapcsolót kapcsold KI (a függvény maga ellenőrzi a bejelentkezést, és a leiratkozó linknek is működnie kell).
5. **Időzítés:** Integrations > Cron > Create job: heti egyszer (pl. vasárnap 18:00, cron: `0 17 * * 0`, UTC), típus *Supabase Edge Function*, függvény `weekly-report`, metódus POST, fejléc `x-cron-secret: <a CRON_SECRET értéke>`.

A „Küldés most (próba)” gombbal azonnal kipróbálható.

## „Nem vagyok robot” ellenőrzés

A belépés, a regisztráció és az új jelszó kérése előtt fut (`js/captcha.js`, Cloudflare Turnstile). Kulcs nélkül ki van kapcsolva.

1. Cloudflare > Turnstile > Add widget: a két cím `aggeus01.github.io` és `appassets.androidplatform.net` (az app), a mód *Managed*.
2. A *Site Key* a `js/config.js` `CAPTCHA_SITE_KEY` mezőjébe kerül (nyilvános). Várd meg, amíg az új oldal és az új app is kint van.
3. Supabase > Authentication > Bot and Abuse Protection > Enable CAPTCHA protection: *Turnstile*, és ide a *Secret Key*. Innentől a régi appból nem lehet belépni, ezért ez az utolsó lépés.

## Napi emlékeztető a telefonra

Az Android app az első megnyitáskor egyszer megkérdezi az engedélyt, és elfogadás után az emlékeztető magától bekapcsol (18:00). Böngészőben a tanuló a kezdőlapon vagy a Beállításokban kapcsolja be. Az időpont átállítható, és bármikor kikapcsolható. Minden nap egy rövid, személyes értesítést kap (mit csinált meg legutóbb, mi van hátra, hány % kell még az alap- vagy középfokig, hány nap van a vizsgáig), koppintásra pedig a „Ma ezt csináld” feladat nyílik meg. Aki aznap már gyakorolt, annak nem szól.

Egyszeri beállítás (titkot nem kell felvenni):
1. SQL Editor: futtasd le a `supabase/emlekezteto.sql` fájlt.
2. Edge Functions → Deploy a new function → Via Editor: a neve legyen `emlekezteto`, a tartalma a `supabase/functions/emlekezteto/index.ts`. A *Verify JWT* kapcsolót kapcsold KI.

Az üzeneteket az oldal egy hónapra előre megírja (`js/encourage.js`), és a `user_state` táblában hagyja (`supabase/folytatas.sql`); a szerver onnan küldi, az önálló app a telefonon tárolja.

Legfeljebb 5 perc múlva magától elindul, és a kezdőlapon megjelenik az ajánlat. A Beállításokban a „Próba most” gomb azonnal küld egy értesítést.

## Ügyfélszolgálat: azonnali AI-válasz és levelek

Ha valaki a Kapcsolat oldalon vagy a fórumban ír, az `ugyfelszolgalat` függvény azonnal elindul. Ha a tudástárban (`js/data/help.js`, `js/data/pages.js`, és a kezelők által jóváhagyott válaszok) van rá megoldás, az AI válaszol, különben a kérés a *Beérkezett kérések* oldalra (#/support) kerül. A beküldő visszaigazoló levelet kap, a kezelők és a küldő fiók postaládája (`MAIL_USER`) értesítést, és a kézi válasz is megy levélben. Fórumválaszról témánként óránként legfeljebb egy levél megy.

Egyszeri beállítás:
1. SQL Editor: futtasd le sorban a `supabase/kapcsolat.sql`, `supabase/forum.sql`, `supabase/ugyfelszolgalat.sql` fájlt.
2. Edge Functions → Deploy a new function → Via Editor: a neve legyen `ugyfelszolgalat`, a tartalma a `supabase/functions/ugyfelszolgalat/index.ts`. A *Verify JWT* kapcsolót kapcsold KI.
3. Edge Functions → Secrets: `MAIL_USER` (a küldő Gmail-cím) és `MAIL_PASS` (alkalmazásjelszó, ugyanaz, mint az SMTP-beállításnál).

Hibakódok a Beérkezett kérések oldalon: `DB-ugyfelszolgalat` (az SQL hiányzik), `UGYF-1` (a függvény még nem futott), `MAIL-1` (nincs MAIL_USER/MAIL_PASS), `MAIL-2` (a küldés hibázik, az oka: `support_config.mail_error`), `MAIL-3` (a Gmail nem fogadja el a `MAIL_PASS` jelszót). A kimaradt levelek a javítás után maguktól elmennek, ha 2 napnál nem régebbiek.

Csatolmányok: a kéréshez és a válaszokhoz kép (újrakódolva, legfeljebb 2000 képpont), PDF, Word- és szövegfájl csatolható (`js/attach.js`), egyszerre 5, egyenként 10 MB-ig. A `bejelentes` zárt tárhelyre kerülnek, csak a kérdező és a kezelők nyithatják meg. A képet és a PDF-et az AI is látja. A gazdátlan fájlokat a függvény naponta törli.

Minden kérés és fórumtéma sorszámot kap (`ticket_no`), ez az oldalon és a levelekben `LON-1001` alakban látszik.

## Kérdezés a rajzolt tanártól

Magyarázat és nyelvtani gyakorlás közben a **Kérdezek** gombra a tanár megáll, válaszol, aztán ugyanott folytatja. A diák megmondja, segített-e a válasz. Amelyik segített, azt ugyanennél a magyarázatnál ugyanarra a kérdésre a következő diák AI-hívás nélkül kapja meg; hasonló kérdésnél rákérdez, hogy erre gondolt-e. Nem adjuk tovább, ha személyes adat van benne, ha a jó értékelés nem legalább háromszorosa a rossznak, vagy ha a magyarázat szövege azóta megváltozott. Az admin a *Kérdések a tanárnak* fülön (#/questions) látja a kérdéseket, javíthatja, jóváhagyhatja vagy elrejtheti a válaszokat; a jóváhagyott válasz szövegváltozás után is érvényes.

A választ a tanár fel is olvassa (`teacher_voice` mód, csak Geminivel, alapból a `gemini-3.8-flash-tts` modell, felülírható az `AI_TTS_MODEL` titokkal). A szöveg azonnal látszik, a hang utána indul, és a nyilvános `tanar` tárolóba kerül, így a következő diáknál már nem kell AI. A személyes válasz hangját nem tároljuk. A hangot az admin a *Kérdések a tanárnak* fülön választja ki; a hangok listája az `index.ts`-ben (`TTS_VOICES`) és a `views/teacherquestions.js`-ben is szerepel.

Egyszeri beállítás:
1. SQL Editor: futtasd le a `supabase/tanari-kerdesek.sql` fájlt.
2. Edge Functions → **hyper-processor**: másold be a `supabase/functions/ai/index.ts` új kódját, és telepítsd újra.

## AI-kérések állapota, szerveren futó könyvírás

Minden AI-kérés (könyvírás, levél- és esszépontozás, AI tanár, olvasmány, szóbeli vizsgáztató stb.) bekerül egy naplóba. A felhasználó a jobb felső menüben az **AI-kéréseim** oldalon (#/ai-jobs) látja, mi fut, mi készült el, és ha valami elakadt, miért (pl. megszakadt a kapcsolat, lezárult a képernyő, elfogyott a napi keret, a függvény nincs telepítve), és mit tegyen. Elakadt könyvnél **Folytatom**, más kérésnél **Újrapróbálom** gomb van. Az admin az Admin → AI-kérések (mindenkié) alatt mindenki kéréseit látja.

Az AI-könyv a **szerveren** készül fejezetről fejezetre: a böngésző bezárása vagy a telefon lezárása után is halad. Átmeneti AI-hibánál magától újrapróbálja (15, 30, 45, 60 mp múlva), utána leírja az okát.

Egyszeri beállítás:
1. SQL Editor: futtasd le a `supabase/ai-kerelmek.sql` fájlt (az `ai_requests` táblát hozza létre), utána a `supabase/vedelem.sql`-t (a keretek pontos könyvelése).
2. Edge Functions → **hyper-processor**: másold be a `supabase/functions/ai/index.ts` új kódját, és telepítsd újra.
3. Ajánlott biztonsági háló: Integrations → Cron → Create job: név `linguaport-jobs`, ütemezés `*/3 * * * *`, típus *Supabase Edge Function*, függvény `hyper-processor`, metódus POST, fejléc `x-cron-secret: <a CRON_SECRET értéke>`, törzs `{"task":"jobs"}`. Ez 3 percenként újraindítja az esetleg megakadt könyvírást (AI-t nem hív, ha nincs elakadt munka).

Amíg az 1–2. lépés nincs kész, az oldal a régi módon működik: a könyvet a böngésző írja, és a kérések csak abban a böngészőben látszanak.

## Automatikus kiléptetés

Aki egy ideig nem használja az oldalt, azt az oldal kilépteti (js/idle.js). Alapból az admin és a tanár 30 perc, a diák böngészőben 2 óra, a telefonos appban 7 nap után lép ki; Admin → Beállítások → *Automatikus kiléptetés* alatt állítható, külön SQL nem kell hozzá. Egy perccel előtte figyelmeztetés jön. Ilyenkor a szokásos belépő oldal jön rövid üzenettel; a helyet és a begépelt, még el nem mentett szöveget a js/unsaved.js őrzi meg, így visszalépve minden folytatható. Vizsga, játék, felolvasás és AI-kérés közben nem léptet ki, de érintés nélkül legfeljebb 3 óráig. Csak az adott készülék lép ki, és a napi emlékeztető bekapcsolva marad.

## Módosítás gomb és tevékenységnapló

**Módosítás gomb zárral** (mint egy céges PLM-ben): az admin és tanári űrlapok (Beállítások részei, Felhasználók, egy diák beállításai és kiosztott moduljai, egy meglévő anyag szerkesztése) alapból csak olvashatók. A **Módosítás** gomb 10 percre lefoglalja az űrlapot (lakat és visszaszámláló látszik), ilyenkor más nem szerkesztheti: aki próbálja, azt látja, ki szerkeszti és meddig. Csak a **Mentés** ment, a **Mégse** eldobja a változást. Amíg dolgozol, a zár magától hosszabbodik; ha lejár, vagy mentés nélkül elnavigálsz, a változás nem mentődik, és ez bekerül a naplóba.

**Tevékenységnapló** (Admin → Tevékenységnapló, #/log): ki mit csinált és mikor. Belépés, kilépés, regisztráció, beállítás- és szerepkör-változások (előtte/utána), új, szerkesztett, jóváhagyott, elutasított, törölt anyagok, Módosítás megkezdve / mentve / elvetve / félbehagyva / lejárt, mentési hibák, és minden AI-kérés állapota (fut, kész, elakadt, hol állt meg és miért). Bekerül az is, ki melyik oldalt nyitotta meg és mennyi ideig használta (`js/pagelog.js`); ezek a sorok 90 nap után törlődnek. Szűrhető időszakra, személyre, területre, csak a hibákra; a szerver keres és lapoz; CSV-be letölthető. A beállítások, szerepkörök és tartalmak változását az adatbázis triggerei írják, így az is látszik, ami nem a weboldalról jött.

Egyszeri beállítás: SQL Editor → futtasd le a `supabase/naplo.sql`, majd a `supabase/oldalnaplo.sql` fájlt. Enélkül az oldal zár és napló nélkül működik tovább (a Módosítás gomb ilyenkor is megvan).

## Felhasználók kezelése, kitiltás, törlés

Az Admin fülekből áll (`js/views/adminshell.js`): Felhasználók, Csoportok, Beérkezett kérések, Beállítások, Tevékenységnapló, Közös feladatbank. A felhasználókat a szerver keresi, szűri és lapozza (`admin_users`, 25-ösével), mert az oldal soha nem töltheti be az összes felhasználót. Új űrlapon, ahol felhasználót kell választani, a `js/userpicker.js` keresőjét használd.

- **Kitiltás** 1, 3, 5, 10 napra, 1 hónapra vagy visszavonásig. A szerver nem engedi belépni, a meglévő belépéseit törli; a nyitva lévő oldal legfeljebb két perc múlva kiírja, meddig tart. Amíg a tiltás él, ugyanabból a böngészőből vagy appból új fiókot sem nyithat. Ezt a készülék jegyzi meg (`lp_ban`), a szerver nem tárol készülék-azonosítót.
- **Törlés**: végleges, minden adattal együtt. Az admin saját magát nem tilthatja ki és nem törölheti.
- Mindkettő bekerül a tevékenységnaplóba.

Egyszeri beállítás, SQL Editor: `supabase/felhasznalok.sql` (a `naplo.sql`, `vedelem.sql`, `kapcsolat.sql` és `bank.sql` után). Enélkül a Felhasználók fül a DB-felhasznalok hibakódot írja ki.

## Heti bajnokság

`#/cup`: naponta 10 kérdés a tanuló saját szintjén, ranglista becenévvel, hétfőnként új hét. A napi kihívás kérdéseit, idejét és pontját a szerver kezeli; a játékok (párbaj, témakvíz, stressztréner stb.) naponta legfeljebb 60 pontot adnak. Verseny közben az AI segítő és a szókártya nem használható (`js/fairplay.js`).

Egyszeri beállítás, SQL Editor:
1. `supabase/bajnoksag.sql` (táblák és függvények).
2. A kérdésbank SQL-je. Ez a helyes válaszokat is tartalmazza, ezért nincs a repóban; előállítása: `node tools/bajnoksag-bank.mjs <kimenet.sql>`.

A Háztömb ranglistájához ezután a `supabase/haztomb.sql` kell (a becenév a bajnokságból jön). Nélküle a játék működik, csak ranglista nincs. A Szófutáréhoz ugyanígy a `supabase/szofutar.sql`.

A Szófutár (`#/runner`) külön lap a `szofutar/` mappában. Szólistája a szótárból készül: `python3 tools/szofutar-szavak.py` (szótárbővítés után újra).

Új játék bekötése: két `lp:game` esemény (leírás: `js/cup.js`) és egy sor a `cup_game_rule` függvényben.

## Fórum

`#/forum`: a belépett tanulók témát nyithatnak (hiba, ötlet, kérdés, egyéb), és egymásnak válaszolhatnak. Becenévvel írnak, ugyanazzal, mint a bajnokságban; a teljes nevet csak az admin látja. Az admin bármit törölhet, állapotot állíthat (nyitott, dolgozunk rajta, kész), és a „Jelentett” fülön látja, mit jelentettek. Kitiltás: Admin → Beállítások → egyéni beállítás, *Fórum* kikapcsolva (a szerver is ellenőrzi).

Egyszeri beállítás, SQL Editor: `supabase/forum.sql` (a `bajnoksag.sql` után). A weboldal és az app ugyanazokat a `forum_*` függvényeket hívja.

## Próbavizsgák: a helyes válaszok a szerveren

A próbavizsgák (#/exam/…, vizsganap-szimulátor) helyes válaszai **nincsenek** a weboldal kódjában, így a böngésző fejlesztői eszközével (Inspector) sem lehet megnézni őket. Beadáskor a Supabase `grade_exam` függvénye pontoz, rögzíti az eredményt (`exam_results`), és csak ekkor küldi vissza a megoldást. A tanár a házi feladatoknál ezt a szerveren rögzített pontszámot is látja (első beadás, beadások száma).

Egyszeri beállítás:
1. SQL Editor: futtasd le a `supabase/valaszkulcs.sql` fájlt.
2. SQL Editor: futtasd le a válaszkulcsokat feltöltő **titkos** SQL-t (nincs a repóban, a projekt privát mappájában van).

A próbavizsgák teljes forrása (válaszokkal) a privát mappában van. A teljes hosszúságúak a `teli/*.txt` fájlokban: a formátum a `tools/vizsga-szoveg.mjs` elején, a vizsgák szerkezete a `tools/vizsga-sablonok.mjs`-ben. Módosítás után: `node tools/vizsgakulcs.mjs <forrás-mappa> <kulcsok.sql>` – ez újragenerálja a `js/data/exams_list.js`-t és a `js/data/exams/` mappát (válaszok nélkül) és a kulcsok SQL-jét, amit újra le kell futtatni.

A vizsgahosszú gyakorló feladatok (külön olvasás és hallás) forrása a `tools/gyakorlo/*.txt`; módosítás után: `node tools/gyakorlo.mjs` – ez újragenerálja a `js/data/practice/long/` mappát és a listáját.

A vizsgagyakorló rövid feladatai, a nyelvtani és szókincs gyakorlók és az AI által készített feladatok megoldása továbbra is a böngészőben van: ezek gyakorlásra valók, és azonnal visszajeleznek.

## Automatikus éjszakai tartalomgyártás

Az Admin → Beállítások → *Automatikus tartalomgyártás* résznél kapcsolható be. Ott pipálható be, miből mennyi készüljön (olvasmány, hallás, nyelvtan, szavak, levél, vizsgafeladat, teljes próbavizsga, könyv) és milyen szinteken. Oda készül új, ahol a tanulóknak a legkevesebb megoldatlan feladat maradt. A megoldásokat egy második AI-hívás a kulcs nélkül is kiszámolja; ami nem egyezik, kimarad. Ami átment, rögtön jóváhagyva kerül a közös bankba. A havi AI-plafon 85%-a felett, vagy napi 12 sikertelen próbálkozás után a gyártás leáll.

A próbavizsga részenként készül, a szerkezetét egy meglévő próbavizsga adja (az oldalról tölti le, ezért költözés után a `SITE_URL` titokba az új cím kell). A kulcsa csak az `exam_keys` táblába kerül. Rossz próbavizsgát az admin a Közös feladatbank → Próbavizsgák alatt utasíthat el.

Egyszeri beállítás:
0. SQL Editor: futtasd le a `supabase/ejszakai-gyartas.sql` fájlt.
1. Edge Functions → **hyper-processor**: másold be a `supabase/functions/ai/index.ts` új kódját, és telepítsd újra.
2. Edge Functions → Secrets: kell egy `CRON_SECRET` (hosszú, tetszőleges jelszó; a heti e-mailhez felvett is jó).
3. Integrations → Cron → Create job: név `linguaport-autogen`, ütemezés `*/5 0-4 * * *` (UTC), típus *Supabase Edge Function*, függvény `hyper-processor`, metódus POST, fejléc `x-cron-secret: <a CRON_SECRET értéke>`, törzs `{}`.

Minden hívás egy lépést tesz: egy anyagot, egy könyvtervet vagy egy könyvfejezetet. A költség az admin AI-használatánál látszik, „Automatikus: …” néven. Az időzítés UTC, azaz magyar idő szerint télen 1 és 6 óra között fut, egy éjszaka kb. 60 lépés.

## Hibakódok az oldalon

Az oldal nem ír ki technikai teendőt, csak egy hibakódot. Jelentésük a fejlesztőnek:

| Kód | Teendő |
|---|---|
| AI-1 | A `hyper-processor` Edge Function nincs telepítve, vagy más a neve (`js/config.js` → `AI_FUNCTION`). |
| AI-2 | A `hyper-processor` régi változata fut: a `supabase/functions/ai/index.ts` kódját újra kell telepíteni. |
| AI-3 | A `hyper-processor` függvénynél ki kell kapcsolni a „Verify JWT” kapcsolót. |
| AI-4 | A `GEMINI_API_KEY` titok hiányzik vagy hibás. |
| DB-*név* | A `supabase/<név>.sql` fájlt le kell futtatni az SQL Editorban. |

## Csoportok: előfizetési csomagok és szerepkörök

Admin → Csoportok (`#/groups`), kétoldalas fa: balra a csoportok, jobbra a kiválasztott csoport tartalma és tagjai. Egy dolgot egy hely dönt el:

- **Csomag: mit lát** a felhasználó (menüpontok, tananyag akár igeidőnként), és mennyi a napi AI-kerete. A fát és a szabályokat a `js/packages.js` adja; új funkció vagy lecke magától bekerül a fába. Mindenkinek legalább egy csomagja van (az adminnak nem kell, ő mindent lát). Több csomag összeadódik, az AI-keretnél a legnagyobb számít. Az **alapcsomagot** kapja, aki regisztrál, és az is, akitől az utolsó csomagját elveszik; a neve és a tartalma szabadon átírható. A **tanárok csomagját** az kapja meg, aki tanár lesz.
- **Szerepkör: mit kezelhet.** Mindenkinek pontosan egy van: diák, tanár, admin, vagy egy itt felvett szerepkör a `js/rights.js` jogaiból (pl. Ügyfélszolgálat). A szerver is ellenőrzi (`has_right`). Szerepkört csak admin szerkeszthet és adhat.

Szerepkörönkénti vagy egyéni menübeállítás nincs: akinek más kell, annak külön csomag készül.

**Ár és előfizetés:** ugyanaz a csomag 1, 2, 3, 4 hétre (havi), negyedévre, fél évre vagy egy évre is kiadható, időtartamonként saját árral (`access_groups.prices`; amelyik időtartam hiányzik belőle, az annál a csomagnál nem választható). Hogy egy felhasználó mennyi időre kapja, az a kiadáskor dől el (`group_members.weeks`, `expires_at`; `js/groups/term.js`). A magától megújuló előfizetést (`renews`) a szerver tudja, de az Adminban nem választható: azt majd a fizetés állítja be. Az egyszeri a végén lejár, és a felhasználó visszakerül az alapcsomagba, a haladása megmarad; a rendszeres megújul. Ezt óránként a `packages_expire()` végzi (pg_cron). Online fizetés nincs, a csomagot az admin adja. Az alapcsomagnak is van időtartama és ára, de amíg fizetés nincs, aki regisztrál, lejárat nélkül kapja. A tanárok és az admin csomagja nem jár le.

**Tanár és Admin csomag:** csak a szerepkörrel jár, külön nem adható, azt pedig csak admin állíthatja. Regisztrálni csak diákként lehet, az alapcsomaggal; ezt a szerver tartja be (`handle_new_user`, `role_apply`, `packages_by_role`).

Egyszeri beállítás, SQL Editor: `supabase/csoportok.sql` (a `felhasznalok.sql`, `oldalnaplo.sql`, `ugyfelszolgalat.sql` után), utána az `ai` függvény újratelepítése. A régi csomagokat, menübeállításokat és jogköröket átveszi. Enélkül a Csoportok fül a DB-csoportok hibakódot írja ki.

## Londinium oktatási anyagok

A tanár PowerPoint-bemutatói (#/decks) sorszám szerint. A fájlok nem a repóban, hanem a zárt `bemutatok` tárhelyen vannak; feltölteni, cserélni, átnevezni és törölni ugyanazon az oldalon lehet, annak, aki admin, vagy a szerepkörében benne van a „Londinium oktatási anyagok feltöltése és cseréje” jog. A bemutatót a Microsoft ingyenes megjelenítője mutatja egy keretben, egy 15 percig érvényes címről.

Egyszeri beállítás, SQL Editor: `supabase/bemutatok.sql` (a `csoportok.sql` után). Enélkül az oldal üres, feltöltéskor a DB-bemutatok hibakódot írja ki.

## Folytatás másik készüléken

Ami korábban csak a böngészőben volt meg (a nyelvtani lecke állása, a könyv oldala, a szókártyák ismétlési ideje, a félbehagyott próbavizsga, a piszkozatok), azt a `js/sync.js` a közös adatbázisba is felteszi, így a gépen elkezdett tanulás a telefonon ugyanott folytatható, és fordítva.

Egyszeri beállítás: SQL Editor → futtasd le a `supabase/folytatas.sql` fájlt. Enélkül minden a régi módon, készülékenként külön marad.

Új képernyőnél, amely a `localStorage`-ba ment folytatható állapotot, a kulcsot fel kell venni a `js/sync.js` `KULCS` listájába.

## Android app (`mobil/`)

Önálló app saját felülettel; a tananyag és az adatbázis közös a weboldallal. A felület a `mobil/www`, az Androidos rész a `mobil/android` mappában van. A tananyag az app csomagjába kerül, ezért az új tartalom az appban új kiadással jelenik meg.

```
cd mobil && npm install        # ffmpeg is kell: a tanár hangját kisebb Opus fájlokká alakítja
node build.mjs --demo          # böngészőben kipróbálható változat: mobil/kesz-demo
node build.mjs                 # a valódi felület az Android projektbe
cd android && gradle assembleRelease bundleRelease
```

Az aláíró kulcs soha nem kerül a repóba: a helyét és a jelszavát a `LON_KULCS` környezeti változóban megadott fájl tartalmazza (`fajl`, `tarjelszo`, `nev`, `kulcsjelszo` sorok). Új kiadásnál a `mobil/android/app/build.gradle` `versionCode` értékét növelni kell. Ha a Playen újabb verzió van a telepítettnél, az app a kezdőképernyőn szól, és egy gombbal frissíthető (`Frissites.java`); ez csak a Playről telepített appban működik.
