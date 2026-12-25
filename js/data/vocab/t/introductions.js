// introductions. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
My name is ...|A nevem ...|MÁJ NÉJM IZ|A1|📛|Hello, my name is Anna.
I'm from ...|...-ból jöttem.|ÁJM FROM|A1|🌍|I'm from Hungary.
I live in ...|...-ban lakom.|ÁJ LIV IN|A1|🏠|I live in Szeged.
I'm ... years old.|... éves vagyok.|ÁJM ... JÍRZ ÓLD|A1|🎂|I'm thirty years old.
I work as a ...|...-ként dolgozom.|ÁJ VÖRK EZ E|A2|💼|I work as a teacher.
I'm a student.|Diák vagyok.|ÁJM E SZTJÚDENT|A1|🎒|I'm a student at university.
I'm married.|Házas vagyok.|ÁJM MERID|A1|💍|I'm married with two kids.
I'm single.|Egyedülálló vagyok.|ÁJM SZINGL|A1|🙋|I'm single.
I've got two children.|Két gyerekem van.|ÁJV GOT TÚ CSILDRÖN|A1|👧👦|I've got two children.
In my free time I ...|Szabadidőmben ...|IN MÁJ FRÍ TÁJM ÁJ|A2|🎨|In my free time I play the guitar.
I'm learning English because ...|Azért tanulok angolul, mert ...|ÁJM LÖRNING INGLIS BIKOZ|A2|📚|I'm learning English because I want to travel.
Nice to meet you.|Örülök, hogy megismerhetlek.|NÁJSZ TU MÍT JÚ|A1|🤝|Hi, I'm Tom. – Nice to meet you.
Let me introduce ...|Hadd mutassam be ...|LET MÍ INTRÖDJÚSZ|A2|👋|Let me introduce my friend Kate.
This is my friend ...|Ő a barátom, ...|DZSISZ IZ MÁJ FREND|A1|🧑‍🤝‍🧑|This is my friend Peter.
Call me ...|Szólíts ...-nak.|KÓL MÍ|A2|📣|My name is Elizabeth, but call me Liz.
I was born in ...|...-ban születtem.|ÁJ VOZ BÓRN IN|A1|👶|I was born in 1995.
I grew up in ...|...-ban nőttem fel.|ÁJ GRÚ AP IN|A2|🌱|I grew up in a small village.
I speak a little English.|Beszélek egy kicsit angolul.|ÁJ SZPÍK E LITL INGLIS|A1|🗣️|I speak a little English.
My hobby is ...|A hobbim ...|MÁJ HOBI IZ|A1|⚽|My hobby is football.
I'm interested in ...|... érdekel.|ÁJM INTRESZTID IN|A2|🤔|I'm interested in history.
What about you?|És te?|VOT EBAUT JÚ|A1|👉|I love pizza. What about you?
I'm here on holiday.|Nyaralni vagyok itt.|ÁJM HÍR ON HOLIDÉJ|A2|🏖️|I'm here on holiday for a week.
I'm originally from ...|eredetileg ... vagyok, ...-ból jöttem|ÁJM ÖRIDZSINÖLI FROM|B1|🌍|I'm originally from Hungary, but I live in Vienna.
I've been living here for ...|... óta élek itt|ÁJV BÍN LIVING HÍR FOR|B1|🏡|I've been living here for three years.
I'm currently working as ...|jelenleg ...ként dolgozom|ÁJM KARENTLI VÖRKING EZ|B1|💼|I'm currently working as a nurse.
I'd describe myself as ...|...nak írnám le magam|ÁJD DISZKRÁJB MÁJSZELF EZ|B1|🪞|I'd describe myself as a calm and friendly person.
I studied ... at university.|...t tanultam az egyetemen.|ÁJ SZTADID ... ET JÚNIVÖRSZITI|B1|🎓|I studied history at university.
in my spare time|a szabadidőmben|IN MÁJ SZPER TÁJM|B1|⏳|In my spare time I play the guitar.
I've always wanted to ...|mindig is ...akartam|ÁJV ÓLVÉJZ VONTID TU|B1|✨|I've always wanted to visit Japan.
I've been learning English for ...|... óta tanulok angolul|ÁJV BÍN LÖRNING INGLIS FOR|B1|📚|I've been learning English for two years.
People say I'm ...|azt mondják rólam, hogy ...|PÍPL SZÉJ ÁJM|B1|🗣️|People say I'm a good listener.
That's a bit about me.|Ennyit magamról.|DZETSZ Ö BIT ÖBAUT MÍ|B1|🙂|So, that's a bit about me. What about you?
I'm ... too.|Én is ...|ÁJM ... TÚ|A2|🙂|I'm a teacher too.
Where are you from?|Honnan jöttél?|VER ÁR JU FROM|A2|🌍|Hi! Where are you from?
Allow me to introduce myself.|Engedje meg, hogy bemutatkozzam.|ÖLAU MÍ TU INTRÖDJÚSZ MÁJSZELF|B2|🤝|Allow me to introduce myself. I'm the new manager.
I don't think we've met.|Nem hiszem, hogy találkoztunk már.|ÁJ DÓNT TINK VÍV MET|B2|🙂|Hello, I don't think we've met. I'm Kata.
I've heard a lot about you.|Sokat hallottam rólad.|ÁJV HÖRD Ö LOT ÖBAUT JU|B2|👂|Nice to meet you, I've heard a lot about you.
I specialise in ...|...ra szakosodtam|ÁJ SZPESÖLÁJZ IN|B2|🎯|I'm a lawyer. I specialise in family law.
I'm responsible for ...|Én felelek ...ért|ÁJM RISZPONSZIBL FOR|B2|📋|I'm responsible for marketing.
My background is in ...|...ban van a hátterem|MÁJ BEKGRAUND IZ IN|B2|🎓|My background is in engineering.
I'm passionate about ...|Szenvedélyesen szeretem ...|ÁJM PESÖNÖT ÖBAUT|B2|❤️|I'm passionate about music.
I've recently moved here from ...|Nemrég költöztem ide ...ból|ÁJV RÍSZÖNTLI MÚVD HÍR FROM|B2|🧳|I've recently moved here from Debrecen.
I'm in my final year of ...|...utolsó évét járom|ÁJM IN MÁJ FÁJNL JÍR OV|B2|🎓|I'm in my final year of medical school.
Please, call me Anna.|Kérlek, szólíts Annának.|PLÍZ KÓL MÍ ENÖ|B2|🙂|Please, call me Anna. No need to be formal.
I'm by trade a ...|Szakmám szerint ... vagyok|ÁJM BÁJ TRÉJD Ö|C1|🛠️|I'm a carpenter by trade.
I hail from ...|...ból származom|ÁJ HÉJL FROM|C1|🌍|I hail from a small village near Pécs.
I've spent the bulk of my career in ...|Pályafutásom nagy részét ...ban töltöttem|ÁJV SZPENT DZÖ BALK OV MÁJ KÖRÍR IN|C1|💼|I've spent the bulk of my career in banking.
I'm something of a ...|Afféle ... vagyok|ÁJM SZAMTING OV Ö|C1|🎨|I'm something of a film buff.
I dabble in ...|Belekóstolok ...ba|ÁJ DEBL IN|C1|🖌️|I dabble in photography.
I'm a ... at heart.|Szívem szerint ... vagyok.|ÁJM Ö ... ET HÁRT|C1|❤️|I'm a country girl at heart.
I've been fortunate enough to ...|Szerencsém volt ...|ÁJV BÍN FORCSÖNÖT INAF TU|C1|🍀|I've been fortunate enough to travel a lot.
I wear many hats.|Sok szerepet töltök be.|ÁJ VER MENI HETSZ|C1|🎩|In a small company, I wear many hats.
I'm a ... through and through.|Ízig-vérig ... vagyok.|ÁJM Ö ... TRÚ END TRÚ|C1|💯|I'm a Budapester through and through.
I'll spare you my life story.|Megkímélem az élettörténetemtől.|ÁJL SZPER JU MÁJ LÁJF SZTÓRI|C1|😄|I'll spare you my life story, but in short...
I'm a teacher.|Tanár vagyok.|ÁJM Ö TÍCSER|A2|👩‍🏫|Hi, I'm Anna. I'm a teacher.
I have one brother.|Van egy fiútestvérem.|ÁJ HEV VAN BRADZER|A2|👦|I have one brother and no sisters.
I love cooking.|Imádok főzni.|ÁJ LAV KUKING|A2|🍳|I love cooking and travelling.
I'm thirty-five.|Harmincöt éves vagyok.|ÁJM THÖRTI FÁJV|A2|🎂|I'm thirty-five.
I work in a bank.|Bankban dolgozom.|ÁJ VÖRK IN Ö BENK|A2|🏦|I work in a bank in Budapest.
I'm a big fan of ...|Nagy rajongója vagyok ...|ÁJM Ö BIG FEN OV|B1|⭐|I'm a big fan of jazz.
I've just moved here.|Most költöztem ide.|ÁJV DZSASZT MÚVD HÍR|B1|📦|I've just moved here from Pécs.
I'm the youngest in my family.|Én vagyok a legfiatalabb a családban.|ÁJM DZÖ JANGISZT IN MÁJ FEMILI|B1|👶|I'm the youngest in my family.
I'm an only child.|Egyke vagyok.|ÁJM ÖN ÓNLI CSÁJLD|B1|🧒|I'm an only child.
`;
