// A rövid szövegek közös helyei a vázban: [szerep, kérdés, a mondat eleje, a vége, a jó választás oka, tipp a beíráshoz].
const CONN = 'I am writing to you in connection with', CONN_FRIEND = 'I’m writing about';
export const thing = (after, friend) => ['thing', 'Mivel kapcsolatban írok?', friend ? CONN_FRIEND : CONN, after, 'Ez az a dolog, amiről az egész levél szól.', 'Csak a dolog kell. Már tudjuk, melyik, ezért the.'];
export const BAD = ['bad', 'Mit vettem észre?', 'I noticed that', '.', 'Ez történt, mire odaértél.', 'A szövegben was vagy were áll. Az írásodban egy lépéssel hátrébb vagy: had been. A your helyett my.'];
export const DONE = ['done', 'Mit tettem már az ügyben?', 'I have', ', but I am still waiting for an answer.', 'Ebből látják, hogy nem először szólsz.', 'A have után a harmadik alak jön. Akinek írtál vagy telefonáltál, annak most írsz: you.'];
export const WANT = ['want', 'Mit kérek?', 'If you', ', I would be very grateful.', 'Ez a kérésed, enélkül nem tudják, mit tegyenek.', 'Az if mellett egy lépéssel hátrébb: múlt idő. Te kéred: me.'];
export const REASON = (before) => ['why', 'Mi az okom?', before, '.', 'Ez az ok. A because után mindig ez áll.', 'Magadról írsz: you helyett I, your helyett my.'];
export const ASK = (before, after) => ['ask', 'Mit kérdezek meg?', before, after, 'Ez a kérdés, erre várod a választ.', 'A kérdésből sima mondat lesz: nincs do, does, és az ige a végére kerül.'];
export const IDEA = (who) => ['idea', 'Mit javaslok?', `Why don’t ${who}`, '?', 'Ez a javaslatod.', 'A don’t után az ige sima alakja jön. A barátodnak írsz: his helyett your.'];
export const FOR = (before) => ['for', 'Mit köszönök meg?', before, '.', 'Ezért vagy hálás, ezzel kezdesz.', 'Itt nem mondat kell, csak a dolog, a your szóval: az övé.'];
// a végigvezetés utolsó kérdése: a mellékes mondat (at: hányadik, what: mi az)
export const skip = (at, what) => ['Melyik mondat nem kell a szövegbe?', at, 'Mi nem kell?', what, 'kihagyom', 'Ez egyik kérdésre sem felel, ezért kihagyod.'];
