// Egeszseg, orvos. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
health|egészség|HELSZ|A2|🩺|Smoking is bad for your health.
healthy|egészséges|HELSZI|A1|🥗|Vegetables are healthy.|unhealthy
ill|beteg|IL|A1|🤒|I can't come to school, I'm ill.|well
sick|beteg; rosszul van|SZIK|A1|🤢|I feel sick after the boat trip.
doctor|orvos|DOKTER|A1|👨‍⚕️|You should see a doctor.
nurse|ápoló, nővér|NÖRSZ|A1|👩‍⚕️|The nurse took my temperature.
hospital|kórház|HOSZPITL|A1|🏥|She is in hospital with a broken leg.
dentist|fogorvos|DENTISZT|A1|🦷|I go to the dentist twice a year.
medicine|gyógyszer|MEDSZIN|A1|💊|Take this medicine three times a day.
pill|tabletta|PIL|A2|💊|Take one pill after each meal.
chemist|gyógyszertár (brit)|KEMISZT|A2|🏪|You can buy it at the chemist's.
pharmacy|gyógyszertár|FÁRMÖSZI|A2|💊|Is there a pharmacy near here?
headache|fejfájás|HEDÉJK|A1|🤕|I have a terrible headache.
toothache|fogfájás|TÚSZÉJK|A2|🦷|I have toothache, I need a dentist.
stomachache|hasfájás|SZTAMEKÉJK|A2|🤢|Too much chocolate gives me stomachache.
cold|megfázás|KÓULD|A1|🤧|I've got a cold.
flu|influenza|FLÚ|A2|🤒|Half of my class has the flu.
cough|köhögés; köhög|KOF|A2|😷|I have a bad cough.
fever|láz|FÍVER|A2|🌡️|The child has a high fever.
temperature|hőmérséklet; láz|TEMPRÖCSÖR|A2|🌡️|Let me take your temperature.
pain|fájdalom|PÉJN|A2|😣|I have a pain in my side.
hurt|fáj; megsért|HÖRT|A2|🤕|My back hurts.
ache|fáj, sajog|ÉJK|A2|😖|My legs ache after the long walk.
injury|sérülés|INDZSERI|A2|🩹|He has a knee injury.
broken|törött|BRÓUKN|A2|🦴|I think my finger is broken.
accident|baleset|EKSZIDENT|A2|🚑|He had an accident on his bike.
ambulance|mentőautó|EMBJULENSZ|A2|🚑|Call an ambulance!
emergency|vészhelyzet|IMÖRDZSENSZI|A2|🚨|In an emergency, call 112.
appointment|időpont (orvosnál)|EPOJNTMENT|A2|📅|I have an appointment with the doctor at ten.
patient|beteg (páciens)|PÉJSÖNT|A2|🛏️|The doctor has twenty patients today.
tired|fáradt|TÁJERD|A1|🥱|I'm very tired after work.
sleep|alszik; alvás|SZLÍP|A1|😴|You need eight hours of sleep.
rest|pihen; pihenés|RESZT|A2|🛋️|Stay at home and rest.
exercise|testmozgás; edz|EKSZERSZÁJZ|A2|🏃|Regular exercise keeps you fit.
fit|fitt, jó formában|FIT|A2|💪|She runs every day to keep fit.
diet|étrend; diéta|DÁJET|A2|🥦|You need a healthy diet.
weight|testsúly|VÉJT|A2|⚖️|He wants to lose weight.
feel|érez|FÍL|A1|🙂|How do you feel today?
better|jobban|BETER|A1|👍|I feel much better now.|worse
get well|meggyógyul|GET VEL|A2|💐|Get well soon!
blood pressure|vérnyomás|BLAD PRESER|A2|🩺|The nurse checked my blood pressure.
allergic|allergiás|ELÖRDZSIK|A2|🤧|I'm allergic to cats.
symptom|tünet|SZIMPTÖM|B1|📋|What are the symptoms of flu?
disease|betegség|DIZÍZ|B1|🦠|Heart disease is very common.
illness|betegség|ILNISZ|B1|🤒|She missed school because of illness.
infection|fertőzés|INFEKSÖN|B1|🦠|He has an ear infection.
virus|vírus|VÁJRÖSZ|B1|🦠|It's just a virus, it'll go away.
treatment|kezelés|TRÍTMENT|B1|💉|The treatment takes three weeks.
operation|műtét|OPERÉJSÖN|B1|🏥|She had an operation on her knee.
surgeon|sebész|SZÖRDZSÖN|B1|🧑‍⚕️|The surgeon said the operation went well.
prescription|recept (orvosi)|PRISZKRIPSÖN|B1|📝|You need a prescription for this medicine.
injection|injekció|INDZSEKSÖN|B1|💉|The nurse gave me an injection.
vaccine|oltóanyag|VEKSZÍN|B1|💉|Have you had the flu vaccine?
plaster|sebtapasz; gipsz|PLÁSZTER|B1|🩹|Put a plaster on your finger.
bandage|kötés, pólya|BENDIDZS|B1|🩹|The nurse put a bandage on my arm.
wound|seb|VÚND|B1|🩸|Clean the wound with water.
bruise|zúzódás, kék folt|BRÚZ|B1|🟣|I have a big bruise on my leg.
sore|fájó|SZÓR|B1|😷|I have a sore throat.
sprain|kificamít|SZPRÉJN|B1|🦶|I sprained my ankle playing tennis.
sore throat|torokfájás|SZÓR SZRÓUT|B1|😷|Drink hot tea for your sore throat.
runny nose|folyik az orra|RANI NÓUZ|B1|🤧|I've got a runny nose.
dizzy|szédül|DIZI|B1|😵‍💫|I feel dizzy when I stand up.
recover|felépül, meggyógyul|RIKAVER|B1|💪|He recovered quickly after the operation.
cure|gyógyít; gyógymód|KJÚR|B1|💊|There's no cure for the common cold.
stress|stressz|SZTRESZ|B1|😫|Too much stress is bad for you.
depressed|levert, depressziós|DIPRESZT|B1|😞|He felt depressed after losing his job.
mental health|lelki egészség|MENTL HELSZ|B1|🧠|Mental health is as important as physical health.
check-up|kivizsgálás|CSEK AP|B1|🩺|I go for a check-up every year.
pregnant|terhes, várandós|PREGNÖNT|B1|🤰|She's six months pregnant.
disabled|fogyatékkal élő|DISZÉJBLD|B1|♿|The building has access for disabled people.
smoke|dohányzik|SZMÓUK|B1|🚬|He stopped smoking last year.
addicted|függő|EDIKTID|B1|📱|Many teenagers are addicted to their phones.
balanced diet|kiegyensúlyozott étrend|BELÖNSZT DÁJET|B1|🥗|A balanced diet includes fruit and vegetables.
sleepy|álmos|SZLÍPI|B1|😪|I feel sleepy after lunch.
`;
