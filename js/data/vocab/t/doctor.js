// doctor. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
I don't feel well.|Nem érzem jól magam.|ÁJ DÓNT FÍL VEL|A2|🤒|I don't feel well today.
I've got a headache.|Fáj a fejem.|ÁJV GOT E HEDÉJK|A1|🤕|I've got a terrible headache.
I've got a sore throat.|Fáj a torkom.|ÁJV GOT E SZÓR TRÓT|A2|😷|I've got a sore throat and a cough.
I've got a temperature.|Lázam van.|ÁJV GOT E TEMPRECSER|A2|🌡️|I've got a temperature.
It hurts here.|Itt fáj.|IT HÖRTSZ HÍR|A2|👉|It hurts here, on the left.
How long have you had it?|Mióta van?|HAU LONG HEV JÚ HED IT|B1|⏳|How long have you had the pain?
I feel dizzy.|Szédülök.|ÁJ FÍL DIZI|B1|😵‍💫|I feel dizzy when I stand up.
I feel sick.|Hányingerem van.|ÁJ FÍL SZIK|A2|🤢|I feel sick after lunch.
I'm allergic to penicillin.|Allergiás vagyok a penicillinre.|ÁJM ELÖRDZSIK TU PENISZILIN|B2|💊|I'm allergic to penicillin.
Take a deep breath.|Vegyen mély levegőt.|TÉJK E DÍP BRET|B1|🌬️|Take a deep breath, please.
Do I need a prescription?|Kell hozzá recept?|DÚ ÁJ NÍD E PRISZKRIPSÖN|B1|📄|Do I need a prescription for this?
How often should I take it?|Milyen gyakran szedjem?|HAU OFN SUD ÁJ TÉJK IT|B1|⏰|How often should I take these tablets?
twice a day|naponta kétszer|TVÁJSZ E DÉJ|A2|2️⃣|Take one tablet twice a day.
before meals|étkezés előtt|BIFÓR MÍLZ|B1|🍽️|Take it before meals.
I'd like to make an appointment.|Szeretnék időpontot kérni.|ÁJD LÁJK TU MÉJK EN EPOJNTMENT|B1|📅|I'd like to make an appointment with Dr Nagy.
Get well soon!|Jobbulást!|GET VEL SZÚN|A2|💐|Get well soon!
sick note|orvosi igazolás|SZIK NÓT|B2|📝|I need a sick note for work.
painkiller|fájdalomcsillapító|PÉJNKILER|B1|💊|Take a painkiller.
I've been vomiting.|Hánytam.|ÁJV BÍN VOMITING|B2|🤮|I've been vomiting all night.
I've sprained my ankle.|Kificamítottam a bokám.|ÁJV SZPRÉJND MÁJ ENKL|B2|🦶|I've sprained my ankle.
I've got a cough.|Köhögök.|ÁJV GOT E KOF|A2|😷|I've got a bad cough.
I've got a stomach ache.|Fáj a hasam.|ÁJV GOT E SZTAMEK ÉJK|A2|🤢|I've got a stomach ache.
I can't sleep.|Nem tudok aludni.|ÁJ KÁNT SZLÍP|A2|😴|I can't sleep at night.
Is it serious?|Komoly?|IZ IT SZÍRIÖSZ|B1|😟|Is it serious, doctor?
Lie down here, please.|Feküdjön le ide, kérem.|LÁJ DAUN HÍR PLÍZ|B1|🛏️|Lie down here, please.
blood test|vérvétel|BLAD TESZT|B1|🩸|You need a blood test.
X-ray|röntgen|EKSZ RÉJ|B1|🦴|We'll take an X-ray.
I've got a rash.|Kiütésem van.|ÁJV GOT E RES|B1|🔴|I've got a rash on my arm.
My nose is blocked.|Eldugult az orrom.|MÁJ NÓZ IZ BLOKT|B1|👃|My nose is blocked and I can't sleep.
I've cut my finger.|Megvágtam az ujjam.|ÁJV KAT MÁJ FINGÖ|A2|🩸|I've cut my finger with a knife.
Are you taking any medication?|Szed valamilyen gyógyszert?|Á JÚ TÉJKING ENI MEDIKÉJSN|B1|💊|Are you taking any medication at the moment?
Roll up your sleeve, please.|Tűrje fel az ingujját, kérem.|RÓL AP JÓR SZLÍV PLÍZ|B1|💉|Roll up your sleeve, please. Just a small injection.
I've broken my arm.|Eltörtem a karom.|ÁJV BRÓKN MÁJ ÁRM|A2|🦴|I fell off my bike and I've broken my arm.
I've got a runny nose.|Folyik az orrom.|ÁJV GOT E RANI NÓZ|A2|🤧|I've got a runny nose and a cough.
Open your mouth and say 'ah'.|Nyissa ki a száját, és mondja: á.|ÓPN JÓR MAUSZ END SZÉJ Á|A2|👄|Open your mouth and say 'ah', please.
It's nothing serious.|Semmi komoly.|ITSZ NASZING SZÍRIÖSZ|A2|😌|Don't worry, it's nothing serious.
You need to rest.|Pihennie kell.|JÚ NÍD TU RESZT|A2|🛌|You need to rest for a few days.
Drink plenty of fluids.|Igyon sok folyadékot.|DRINK PLENTI OV FLÚIDZ|B1|💧|Drink plenty of fluids and stay in bed.
I've got high blood pressure.|Magas a vérnyomásom.|ÁJV GOT HÁJ BLAD PRESÖ|B1|🩺|I've got high blood pressure, so I take tablets.
referral|beutaló|RIFÖRÖL|B2|📝|You need a referral to see a specialist.
diagnosis|diagnózis|DÁJÖGNÓSZISZ|B2|🩺|The diagnosis was good news.
symptoms|tünetek|SZIMPTÖMZ|B2|🤒|What are your symptoms?
specialist|szakorvos|SZPESÖLISZT|B2|👨‍⚕️|She was sent to a specialist.
I've been feeling under the weather.|Nem érzem jól magam mostanában.|ÁJV BÍN FÍLING ANDER DZÖ VEDZER|B2|🤒|I've been feeling under the weather for a week.
Is it anything serious?|Valami komoly?|IZ IT ENITING SZÍRIÖSZ|B2|😟|Is it anything serious, doctor?
prognosis|prognózis|PROGNÓSZISZ|C1|📋|The prognosis is good.
chronic|krónikus|KRONIK|C1|⏳|She suffers from chronic pain.
benign|jóindulatú|BINÁJN|C1|✅|The tumour was benign.
malignant|rosszindulatú|MÖLIGNÖNT|C1|⚠️|The tests showed it was malignant.
relapse|visszaesés|RILEPSZ|C1|🔁|He had a relapse last month.
I'd like a second opinion.|Szeretnék egy második szakvéleményt.|ÁJD LÁJK Ö SZEKÖND ÖPINJÖN|C1|🩺|Before the operation, I'd like a second opinion.
What are the treatment options?|Milyen kezelési lehetőségek vannak?|VOT ÁR DZÖ TRÍTMÖNT OPSÖNZ|C1|💊|What are the treatment options, doctor?
Is it hereditary?|Örökletes?|IZ IT HIREDITERI|C1|🧬|Is this condition hereditary?
contraindication|ellenjavallat|KONTRÖINDIKÉJSÖN|C1|⚠️|Pregnancy is a contraindication for this drug.
remission|remisszió|RIMISÖN|C1|🌱|Her cancer is in remission.
I'm ill.|Beteg vagyok.|ÁJM IL|A1|🤒|Doctor, I'm ill.
I have a headache.|Fáj a fejem.|ÁJ HEV Ö HEDÉJK|A1|🤕|I have a headache.
I have a cold.|Megfáztam.|ÁJ HEV Ö KÓLD|A1|🤧|I have a cold.
My stomach hurts.|Fáj a hasam.|MÁJ SZTAMÖK HÖRTSZ|A1|🤢|My stomach hurts.
I have a temperature.|Lázas vagyok.|ÁJ HEV Ö TEMPRÖCSER|A1|🌡️|I have a temperature.
Where does it hurt?|Hol fáj?|VER DAZ IT HÖRT|A1|👆|Where does it hurt?
Take this medicine.|Vedd be ezt a gyógyszert.|TÉJK DZISZ MEDSZIN|A1|💊|Take this medicine twice a day.
Stay in bed.|Maradj ágyban.|SZTÉJ IN BED|A1|🛏️|Stay in bed for two days.
I have a cough.|Köhögök.|ÁJ HEV Ö KOF|A1|😷|I have a cough.
How long have you had these symptoms?|Mióta vannak ezek a tünetei?|HAU LONG HEV JÚ HED DZSÍZ SZIMPTÖMZ|B1|🩺|How long have you had these symptoms?
Take two tablets twice a day.|Naponta kétszer két tablettát vegyen be.|TÉJK TÚ TEBLITSZ TVÁJSZ Ö DÉJ|A2|💊|Take two tablets twice a day.
It hurts when I breathe.|Fáj, amikor levegőt veszek.|IT HÖRTSZ VEN ÁJ BRÍDZS|A2|🫁|It hurts when I breathe.
Are you allergic to anything?|Allergiás valamire?|ÁR JÚ ÖLÖRDZSIK TU ENITHING|A2|🤧|Are you allergic to anything?
I'll refer you to a specialist.|Beutalom egy szakorvoshoz.|ÁJL RIFÖR JÚ TU Ö SZPESÖLISZT|B2|📄|I'll refer you to a specialist.
`;
