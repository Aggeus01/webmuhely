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
diagnosis|diagnózis|DÁJÖGNÓUSZISZ|B2|🩺|The doctor made a quick diagnosis.
chronic|krónikus|KRONIK|B2|📆|He suffers from chronic back pain.|acute
contagious|ragályos|KÖNTÉJDZSÖSZ|B2|🦠|Flu is very contagious.
epidemic|járvány|EPIDEMIK|B2|🦠|There was a flu epidemic last winter.
immune system|immunrendszer|IMJÚN SZISZTÖM|B2|🛡️|Vitamin C helps your immune system.
side effect|mellékhatás|SZÁJD IFEKT|B2|⚠️|This medicine has no side effects.
dose|adag (gyógyszer)|DÓUSZ|B2|💊|Don't take more than the recommended dose.
therapy|terápia|SZERÖPI|B2|🛋️|She's having therapy for her depression.
physiotherapy|gyógytorna|FIZIÓUSZERÖPI|B2|🤸|I need physiotherapy for my knee.
paramedic|mentős|PERÖMEDIK|B2|🚑|The paramedics arrived in five minutes.
ward|kórterem, osztály|VÓRD|B2|🛏️|He's in the children's ward.
GP|háziorvos|DZSÍ PÍ|B2|👨‍⚕️|Make an appointment with your GP.
specialist|szakorvos|SZPESÖLISZT|B2|🩺|My GP sent me to a specialist.
x-ray|röntgen|EKSZ RÉJ|B2|🩻|The x-ray showed a broken bone.
blood test|vérvizsgálat|BLAD TESZT|B2|🩸|I need to have a blood test.
heart attack|szívroham|HÁRT ÖTEK|B2|💔|He had a heart attack at 50.
stroke|agyvérzés, sztrók|SZTRÓUK|B2|🧠|My grandfather had a stroke.
cancer|rák (betegség)|KENSZER|B2|🎗️|Smoking causes cancer.
diabetes|cukorbetegség|DÁJÖBÍTÍZ|B2|🩸|She has diabetes and can't eat sugar.
asthma|asztma|ESZMÖ|B2|🫁|He uses an inhaler for his asthma.
rash|kiütés|RES|B2|🔴|I have a rash on my arm.
swollen|dagadt, duzzadt|SZVÓULN|B2|🦶|My ankle is swollen.
unconscious|eszméletlen|ANKONSÖSZ|B2|😵|He was unconscious for two minutes.|conscious
faint|elájul|FÉJNT|B2|😵‍💫|She fainted because of the heat.
vomit|hány|VOMIT|B2|🤮|The child vomited in the car.
insomnia|álmatlanság|INSZOMNIÖ|B2|🌙|She suffers from insomnia.
exhausted|kimerült|IGZÓSZTID|B2|😩|I'm exhausted after the long trip.
heal|begyógyul|HÍL|B2|🩹|The wound healed quickly.
prevent|megelőz|PRIVENT|B2|🛡️|Washing your hands prevents disease.
well-being|jóllét|VEL BÍING|B2|🧘|Exercise improves your well-being.
ailment|betegség (kisebb)|ÉJLMENT|C1|🤒|She suffers from various minor ailments.
affliction|szenvedés, csapás|ÖFLIKSÖN|C1|😣|Blindness is a terrible affliction.
remedy|gyógymód, orvosság|REMÖDI|C1|🌿|Honey is a good remedy for a cough.
prognosis|kórjóslat, prognózis|PROGNÓUSZISZ|C1|📋|The prognosis is good.
terminal|gyógyíthatatlan (végstádiumú)|TÖRMINÖL|C1|🎗️|He has terminal cancer.
benign|jóindulatú|BINÁJN|C1|✅|The tumour was benign.|malignant
malignant|rosszindulatú|MÖLIGNÖNT|C1|⚠️|The tumour was malignant.|benign
relapse|visszaesés|RILEPSZ|C1|📉|She had a relapse after two years.
remission|javulás (betegségben)|RIMISÖN|C1|📈|His cancer is in remission.
outbreak|kitörés (járványé)|AUTBRÉJK|C1|🦠|There was an outbreak of measles.
pandemic|világjárvány|PENDEMIK|C1|🌍|The pandemic changed the world.
quarantine|karantén|KVORÖNTÍN|C1|🏠|He spent two weeks in quarantine.
immunity|védettség, immunitás|IMJÚNITI|C1|🛡️|The vaccine gives long-term immunity.
susceptible|fogékony (betegségre)|SZÖSZEPTIBL|C1|🤧|Children are more susceptible to infections.
fatigue|kimerültség|FÖTÍG|C1|😩|Fatigue is a common symptom.
inflammation|gyulladás|INFLÖMÉJSÖN|C1|🔥|The cream reduces inflammation.
sedative|nyugtató|SZEDÖTIV|C1|💊|The doctor gave him a sedative.
painkiller|fájdalomcsillapító|PÉJNKILER|C1|💊|Take a painkiller for your headache.
anaesthetic|érzéstelenítő|ENÖSZSZETIK|C1|💉|The operation was done under general anaesthetic.
transplant|átültetés|TRENSZPLÁNT|C1|🫀|She had a heart transplant.
rehabilitation|rehabilitáció|RÍHÖBILITÉJSÖN|C1|🤸|He's in rehabilitation after the accident.
holistic|holisztikus|HÓULISZTIK|C1|🧘|A holistic approach to health.
sedentary|ülő (életmód)|SZEDNTERI|C1|🪑|A sedentary lifestyle is unhealthy.|active
hypochondriac|hipochonder|HÁJPÖKONDRIEK|C1|🤒|He's a hypochondriac who thinks every cough is serious.
thermometer|lázmérő|SZÖRMOMITER|B1|🌡️|Where's the thermometer?
tablet|tabletta|TEBLIT|A2|💊|Take two tablets a day.
cough syrup|köhögés elleni szirup|KOF SZIRÖP|B1|🧴|Take cough syrup before bed.
eye drops|szemcsepp|ÁJ DROPSZ|B1|💧|Use these eye drops twice a day.
crutches|mankó|KRACSIZ|B1|🩼|He walked on crutches for a month.
wheelchair|kerekesszék|VÍLCSER|B1|♿|She uses a wheelchair.
stitches|varratok|SZTICSIZ|B2|🪡|He needed five stitches.
sore eyes|fájó szem|SZÓR ÁJZ|B1|👁️|I have sore eyes from the computer.
earache|fülfájás|ÍRÉJK|A2|👂|The child has earache.
backache|hátfájás|BEKÉJK|A2|🔙|I have terrible backache.
food poisoning|ételmérgezés|FÚD POJZNING|B1|🤢|I got food poisoning on holiday.
hay fever|szénanátha|HÉJ FÍVER|B1|🌾|I suffer from hay fever in spring.
chickenpox|bárányhimlő|CSIKINPOKSZ|B1|🔴|My son has chickenpox.
measles|kanyaró|MÍZLZ|B2|🔴|Measles is very contagious.
blister|vízhólyag|BLISZTER|B1|🦶|New shoes gave me a blister.
burn|égés; megéget|BÖRN|A2|🔥|I burned my hand on the oven.
cut|vágás (seb)|KAT|A2|🩸|A small cut on my finger.
first aid|elsősegély|FÖRSZT ÉJD|B1|⛑️|Do you know first aid?
first aid kit|elsősegélydoboz|FÖRSZT ÉJD KIT|B1|🧰|There's a first aid kit in the car.
health insurance|egészségbiztosítás|HELSZ INSÚRENSZ|B1|📄|Do you have health insurance?
surgery|rendelő; műtét|SZÖRDZSERI|B1|🏥|The doctor's surgery opens at eight.
waiting room|váróterem|VÉJTING RÚM|A2|🪑|Please sit in the waiting room.
recovery|felépülés|RIKAVERI|B2|🌱|A quick recovery.
acute|akut, heveny|EKJÚT|C1|⚡|Acute pain.|chronic
outpatient|járóbeteg|AUTPÉJSÖNT|C1|🚶|An outpatient clinic.
obesity|elhízás|ÓBÍSZITI|B2|⚖️|Childhood obesity.
life expectancy|várható élettartam|LÁJF IKSZPEKTENSZI|C1|📈|Life expectancy is rising.
allergy|allergia|ELÖRDZSI|A2|🤧|I have a nut allergy.
fracture|csonttörés|FREKCSER|B2|🦴|a fracture of the wrist
migraine|migrén|MÍGRÉJN|B1|🤕|I've got a migraine.
arthritis|ízületi gyulladás|ÁRTHRÁJTISZ|B2|🦴|My grandma has arthritis.
bronchitis|hörghurut|BRONKÁJTISZ|B2|🫁|a bad case of bronchitis
pneumonia|tüdőgyulladás|NJÚMÓNIÖ|B2|🫁|He's in hospital with pneumonia.
tonsillitis|mandulagyulladás|TONSZILÁJTISZ|B2|👄|I've got tonsillitis.
mumps|mumpsz|MAMPSZ|B2|😷|a mumps vaccine
indigestion|emésztési zavar|INDÁJDZSESZCSÖN|B2|🍽️|Spicy food gives me indigestion.
heartburn|gyomorégés|HÁRTBÖRN|B2|🔥|I get heartburn at night.
constipation|székrekedés|KONSZTIPÉJSÖN|B2|🚽|a remedy for constipation
diarrhoea|hasmenés|DÁJÖRÍÖ|B2|🚽|I've got diarrhoea.
nausea|hányinger|NÓZIÖ|B2|🤢|a feeling of nausea
dizziness|szédülés|DIZINESZ|B2|💫|dizziness and headaches
chills|hidegrázás|CSILZ|B1|🥶|fever and chills
sneeze|tüsszent|SZNÍZ|A2|🤧|Bless you! You sneezed.
stomach ache|hasfájás|SZTAMÖK ÉJK|A2|🤢|I've got a stomach ache.
concussion|agyrázkódás|KÖNKASÖN|B2|🤕|He has concussion.
cholesterol|koleszterin|KÖLESZTÖROL|B2|🩸|high cholesterol
antibiotic|antibiotikum|ENTIBÁJOTIK|B1|💊|a course of antibiotics
ointment|kenőcs|OJNTMÖNT|B2|🧴|Put ointment on the burn.
plaster cast|gipsz|PLÁSZTER KÁSZT|B1|🦴|His leg is in a plaster cast.
stethoscope|sztetoszkóp|SZTETHÖSZKÓP|B2|🩺|The doctor used a stethoscope.
scan|vizsgálat (képalkotó)|SZKEN|B1|🖥️|a brain scan
scar|heg|SZKÁR|B1|🩹|a scar on his face
bacteria|baktériumok|BEKTÍRIÖ|B1|🦠|harmful bacteria
inflamed|gyulladt|INFLÉJMD|B2|🔴|an inflamed knee
itchy|viszkető|ICSI|B1|🦟|itchy skin
numb|zsibbadt|NAM|B2|🥶|My fingers are numb.
CPR|újraélesztés|SZÍ PÍ ÁR|B2|❤️‍🩹|She gave him CPR.
recovery position|stabil oldalfekvés|RIKAVÖRI PÖZISÖN|C1|🧍|Put him in the recovery position.
defibrillator|defibrillátor|DÍFIBRILÉJTER|C1|⚡|a defibrillator at the station
A&E|sürgősségi osztály|ÉJ END Í|B2|🚑|We spent the night in A&E.
intensive care|intenzív osztály|INTENSZIV KER|B2|🏥|He's in intensive care.
anaesthetist|aneszteziológus|ÖNÍSZTHÖTISZT|C1|💉|the anaesthetist
dermatologist|bőrgyógyász|DÖRMÖTOLÖDZSISZT|B2|🧴|see a dermatologist
cardiologist|kardiológus|KÁRDIOLÖDZSISZT|B2|❤️|a heart specialist, a cardiologist
paediatrician|gyermekorvos|PÍDIÖTRISÖN|B2|🧒|the children's paediatrician
psychiatrist|pszichiáter|SZÁJKÁJÖTRISZT|B2|🧠|She sees a psychiatrist.
dietitian|dietetikus|DÁJÖTISÖN|C1|🥗|advice from a dietitian
acupuncture|akupunktúra|EKJUPANKCSER|B2|📍|acupuncture for back pain
herbal remedy|gyógynövényes szer|HÖRBL REMÖDI|B2|🌿|a herbal remedy
vitamins|vitaminok|VITÖMINZ|A2|💊|Take your vitamins.
supplements|étrend-kiegészítők|SZAPLIMÖNTSZ|B2|💊|vitamin supplements
screening|szűrés|SZKRÍNING|B2|🩺|cancer screening
ultrasound|ultrahang|ALTRÖSZAUND|B2|🖥️|an ultrasound scan
blood donor|véradó|BLAD DÓNER|B1|🩸|I'm a blood donor.
organ donor|szervdonor|ORGÖN DÓNER|B2|🫀|Become an organ donor.
chemotherapy|kemoterápia|KÍMÓTHERÖPI|B2|💉|a course of chemotherapy
tumour|daganat|TJÚMER|B2|🎗️|a brain tumour
leukaemia|leukémia|LÚKÍMIÖ|C1|🩸|She has leukaemia.
dementia|demencia|DIMENSÖ|B2|🧠|My grandpa has dementia.
epilepsy|epilepszia|EPILEPSZI|B2|⚡|He has epilepsy.
autism|autizmus|ÓTIZM|B2|🧩|a child with autism
dyslexia|diszlexia|DISZLEKSZIÖ|B2|📖|She has dyslexia.
malnutrition|alultápláltság|MELNJÚTRISÖN|C1|🍽️|children suffering from malnutrition
dehydration|kiszáradás|DÍHÁJDRÉJSÖN|B2|💧|Drink water to avoid dehydration.
hypothermia|kihűlés|HÁJPÖTHÖRMIÖ|C1|🥶|suffering from hypothermia
heatstroke|hőguta|HÍTSZTRÓK|B2|🥵|He got heatstroke.
jet lag|időeltolódás okozta fáradtság|DZSET LEG|B1|✈️|I've got terrible jet lag.
hangover|másnaposság|HENGÓVER|B1|🤕|a bad hangover
burnout|kiégés|BÖRNAUT|B2|🔥|suffering from burnout
panic attack|pánikroham|PENIK ÖTEK|B2|😰|She had a panic attack.
eating disorder|evészavar|ÍTING DISZORDER|B2|🍽️|treatment for an eating disorder
addiction|függőség|ÖDIKSÖN|B2|⛓️|drug addiction
rehab|elvonókúra|RÍHEB|B2|🏥|He's in rehab.
booster jab|emlékeztető oltás|BÚSZTER DZSEB|B2|💉|Get your booster jab.
overdose|túladagolás|ÓVERDÓSZ|B2|💊|a drug overdose
placebo|placebo|PLÖSZÍBÓ|C1|💊|the placebo effect
palliative|tüneti (fájdalomcsillapító)|PELIÖTIV|C2|🕊️|palliative care
congenital|veleszületett|KÖNDZSENITL|C2|👶|a congenital heart defect
contagion|fertőzés (terjedése)|KÖNTÉJDZSÖN|C2|🦠|fear of contagion
haemorrhage|vérzés (súlyos)|HEMÖRIDZS|C2|🩸|a brain haemorrhage
lethargy|levertség|LETHÖRDZSI|C2|😴|tiredness and lethargy
malady|betegség (régies)|MELÖDI|C2|🤒|a mysterious malady
I don't feel very well.|Nem érzem túl jól magam.|ÁJ DÓNT FÍL VERI VEL|A1|🤒|I don't feel very well.
I've got a splitting headache.|Hasogat a fejem.|ÁJV GOT Ö SZPLITING HEDÉJK|B2|🤕|I've got a splitting headache.
I think I'm coming down with something.|Azt hiszem, betegség kerülget.|ÁJ THINK ÁJM KAMING DAUN VIDZS SZAMTHING|B2|🤧|I think I'm coming down with something.
You should see a doctor.|Orvoshoz kellene menned.|JÚ SUD SZÍ Ö DOKTER|A2|🩺|You should see a doctor.
I'm on antibiotics.|Antibiotikumot szedek.|ÁJM ON ENTIBÁJOTIKSZ|B1|💊|I can't drink, I'm on antibiotics.
I've been feeling run-down lately.|Mostanában le vagyok gyengülve.|ÁJV BÍN FÍLING RAN DAUN LÉJTLI|B2|🔋|I've been feeling run-down lately.
Get well soon!|Jobbulást!|GET VEL SZÚN|A1|💐|Get well soon!
I need to cut down on sugar.|Kevesebb cukrot kell ennem.|ÁJ NÍD TU KAT DAUN ON SUGER|B1|🍬|I need to cut down on sugar.
She's making a good recovery.|Szépen gyógyul.|SÍZ MÉJKING Ö GUD RIKAVÖRI|B2|📈|After the operation she's making a good recovery.
I've sprained my ankle.|Kificamodott a bokám.|ÁJV SZPRÉJND MÁJ ENKL|B1|🦶|I've sprained my ankle.
He's as fit as a fiddle.|Makkegészséges.|HÍZ EZ FIT EZ Ö FIDL|C1|💪|At 80, he's as fit as a fiddle.
Prevention is better than cure.|Jobb megelőzni, mint gyógyítani.|PRIVENSÖN IZ BETER DZSEN KJÚR|B2|🛡️|Prevention is better than cure.
`;
