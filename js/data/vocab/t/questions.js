// questions. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
What's your name?|Hogy hívnak?|VOTSZ JÓR NÉJM|A1|📛|Hi! What's your name?
Where are you from?|Honnan jöttél?|VER Á JÚ FROM|A1|🌍|Where are you from? – I'm from Hungary.
Where do you live?|Hol laksz?|VER DU JÚ LIV|A1|🏠|Where do you live? – In Debrecen.
How old are you?|Hány éves vagy?|HAU ÓLD Á JÚ|A1|🎂|How old are you? – I'm 25.
What do you do?|Mivel foglalkozol?|VOT DU JÚ DU|A1|💼|What do you do? – I'm a nurse.
What time is it?|Hány óra van?|VOT TÁJM IZ IT|A1|⏰|Excuse me, what time is it?
How much is it?|Mennyibe kerül?|HAU MACS IZ IT|A1|💶|How much is it? – Five pounds.
How are you?|Hogy vagy?|HAU Á JÚ|A1|🙂|How are you? – Fine, thanks.
What's the matter?|Mi a baj?|VOTSZ DZSE METÖ|A2|😟|You look sad. What's the matter?
Why not?|Miért ne?|VÁJ NOT|A1|🤷|Let's go to the cinema. – Why not?
When is your birthday?|Mikor van a születésnapod?|VEN IZ JÓR BÖRSZDÉJ|A1|🎉|When is your birthday? – In May.
Which one do you want?|Melyiket kéred?|VICS VAN DU JÚ VONT|A1|👉|Red or blue? Which one do you want?
Whose bag is this?|Kié ez a táska?|HÚZ BEG IZ DZSISZ|A2|👜|Whose bag is this?
How long does it take?|Mennyi ideig tart?|HAU LONG DAZ IT TÉJK|A2|⏳|How long does it take by bus?
How often do you ...?|Milyen gyakran ...?|HAU OFN DU JÚ|A2|🔁|How often do you go swimming?
How far is it?|Milyen messze van?|HAU FÁR IZ IT|A2|📏|How far is it to the station?
What's the weather like?|Milyen az idő?|VOTSZ DZSE VEDZSÖ LÁJK|A1|🌤️|What's the weather like today?
What does she look like?|Hogy néz ki?|VOT DAZ SÍ LUK LÁJK|A2|👩|What does your sister look like?
What is she like?|Milyen ember?|VOT IZ SÍ LÁJK|A2|💬|What is your boss like? – Very kind.
Do you speak English?|Beszélsz angolul?|DU JÚ SZPÍK INGLIS|A1|🗣️|Excuse me, do you speak English?
Can you help me?|Tudsz segíteni?|KEN JÚ HELP MÍ|A1|🆘|Excuse me, can you help me?
What do you mean?|Hogy érted?|VOT DU JÚ MÍN|A2|❓|What do you mean? I don't understand.
What do you do for a living?|Mivel foglalkozol?|VOT DU JU DU FOR Ö LIVING|B1|💼|What do you do for a living? – I'm a teacher.
How long have you been ...?|Mióta ...?|HAU LONG HEV JU BÍN|B1|⏱️|How long have you been learning English?
Have you ever been to ...?|Voltál már ...?|HEV JU EVER BÍN TU|B1|✈️|Have you ever been to London?
What would you do if ...?|Mit tennél, ha ...?|VOT VUD JU DU IF|B1|🤔|What would you do if you won the lottery?
What are you looking forward to?|Minek örülsz előre?|VOT ÁR JU LUKING FORVÖRD TU|B1|🎉|What are you looking forward to this year?
Do you mind if I ...?|Nem bánod, ha ...?|DU JU MÁJND IF ÁJ|B1|🙏|Do you mind if I open the window?
What's it like living in ...?|Milyen ...ban élni?|VOTSZ IT LÁJK LIVING IN|B1|🏙️|What's it like living in Budapest?
How did it go?|Hogy ment?|HAU DID IT GÓ|B1|📝|You had an exam today. How did it go?
What made you decide to ...?|Mi vette rá, hogy ...?|VOT MÉJD JU DISZÁJD TU|B1|💡|What made you decide to learn English?
Would you rather ... or ...?|Inkább ... vagy ...?|VUD JU RÁDZER ... OR|B1|⚖️|Would you rather live in the city or the country?
Who is that?|Ki az?|HÚ IZ DZET|A2|👤|Who is that man?
Where is the toilet?|Hol a mosdó?|VER IZ DZÖ TOJLET|A2|🚻|Excuse me, where is the toilet?
What are your thoughts on ...?|Mi a véleményed ...ról?|VOT ÁR JOR TÓTSZ ON|B2|💭|What are your thoughts on online learning?
To what extent do you agree?|Mennyire értesz egyet?|TU VOT IKSZTENT DU JU ÖGRÍ|B2|📏|To what extent do you agree with this statement?
How come ...?|Hogy lehet, hogy ...?|HAU KAM|B2|🤨|How come you're still here?
What's the point of ...?|Mi értelme ...?|VOTSZ DZÖ POJNT OV|B2|🤷|What's the point of arguing?
Would you happen to know ...?|Nem tudja véletlenül ...?|VUD JU HEPÖN TU NÓ|B2|🙏|Would you happen to know where the station is?
What if ...?|Mi lenne, ha ...?|VOT IF|B2|💡|What if we took the train instead?
Has it ever occurred to you that ...?|Eszedbe jutott már, hogy ...?|HEZ IT EVER ÖKÖRD TU JU DZET|B2|🤔|Has it ever occurred to you that she might be right?
Why on earth ...?|Mi a csudáért ...?|VÁJ ON ÖRTH|B2|😲|Why on earth did you do that?
How would you go about ...?|Hogy fognál hozzá ...hoz?|HAU VUD JU GÓ ÖBAUT|B2|🛠️|How would you go about finding a flat?
What's it got to do with ...?|Mi köze ehhez ...nak?|VOTSZ IT GOT TU DU VIDZ|B2|❓|What's it got to do with you?
What prompted you to ...?|Mi késztetett arra, hogy ...?|VOT PROMPTID JU TU|C1|💡|What prompted you to change careers?
Would you care to elaborate?|Kifejtené bővebben?|VUD JU KER TU ILEBÖRÉJT|C1|🗣️|Would you care to elaborate on that?
What do you make of ...?|Mit gondolsz ...ról?|VOT DU JU MÉJK OV|C1|🤔|What do you make of the new boss?
How do you account for ...?|Mivel magyarázod ...?|HAU DU JU ÖKAUNT FOR|C1|📊|How do you account for the drop in sales?
To what do I owe the pleasure?|Minek köszönhetem a látogatást?|TU VOT DU ÁJ Ó DZÖ PLEZSER|C1|🎩|Ah, Mr Smith! To what do I owe the pleasure?
Is it fair to say that ...?|Mondhatjuk, hogy ...?|IZ IT FER TU SZÉJ DZET|C1|⚖️|Is it fair to say that you were unhappy?
What are the implications of ...?|Milyen következményei vannak ...?|VOT ÁR DZI IMPLIKÉJSÖNZ OV|C1|🔮|What are the implications of this decision?
Where do you stand on ...?|Mi az álláspontod ...?|VER DU JU SZTEND ON|C1|🧍|Where do you stand on nuclear power?
What's your take on ...?|Mi a véleményed ...ról?|VOTSZ JOR TÉJK ON|C1|💭|What's your take on the election?
Wouldn't you agree that ...?|Nem értesz egyet azzal, hogy ...?|VUDNT JU ÖGRÍ DZET|C1|🤝|Wouldn't you agree that it's too late?
What are you doing?|Mit csinálsz?|VOT ÁR JU DÚING|A2|❓|What are you doing right now?
Where did you go?|Hova mentél?|VER DID JU GÓ|A2|🗺️|Where did you go on holiday?
What happened?|Mi történt?|VOT HEPÖND|A2|😮|What happened? Are you OK?
Who's that?|Ki az?|HÚZ DZET|A2|👤|Who's that woman?
How was it?|Milyen volt?|HAU VOZ IT|A2|💬|How was the film?
Did you have a good time?|Jól érezted magad?|DID JU HEV Ö GUD TÁJM|A2|🎉|Did you have a good time at the party?
How do you spell that?|Hogy betűzöd?|HAU DU JU SZPEL DZET|A2|🔤|How do you spell your name?
Is there a ... near here?|Van itt a közelben ...?|IZ DZER Ö ... NÍR HÍR|A2|📍|Is there a bank near here?
What kind of ... do you like?|Milyen ...-t szeretsz?|VOT KÁJND OV ... DU JU LÁJK|A2|🎵|What kind of music do you like?
How come?|Hogyhogy?|HAU KAM|B1|🤔|You're not coming? How come?
What's it like?|Milyen?|VOTSZ IT LÁJK|A2|🏙️|You live in London? What's it like?
`;
