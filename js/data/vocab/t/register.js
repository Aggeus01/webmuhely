// register. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
buy → purchase|vesz → vásárol (hivatalos)|BÁJ / PÖRCSESZ|B2|🛒|Tickets can be purchased online.
get → receive|kap → kézhez vesz (hivatalos)|GET / RISZÍV|B2|📬|We received your letter.
help → assist|segít → segítséget nyújt|HELP / ESZISZT|B2|🤝|How may I assist you?
ask for → request|kér → kérelmez|ÁSZK FÓR / RIKVESZT|B2|📝|I would like to request a refund.
tell → inform|mond → tájékoztat|TEL / INFÓRM|B2|📢|We regret to inform you that...
start → commence|kezd → megkezd|SZTÁRT / KÖMENSZ|C1|▶️|The ceremony will commence at 10.
end → terminate|befejez → megszüntet|END / TÖRMINÉJT|C1|⏹️|The contract was terminated.
need → require|kell → igényel|NÍD / RIKVÁJÖ|B2|📋|Passengers are required to show ID.
check → verify|ellenőriz → igazol|CSEK / VERIFÁJ|C1|✅|Please verify your email address.
enough → sufficient|elég → elegendő|INAF / SZÖFISNT|C1|📏|There is not sufficient evidence.
try → attempt|próbál → megkísérel|TRÁJ / ETEMPT|B2|💪|He attempted to escape.
show → demonstrate|mutat → bemutat, bizonyít|SÓ / DEMÖNSZTRÉJT|B2|🧑‍🏫|The data demonstrates a clear trend.
about → approximately|körülbelül → megközelítőleg|EBAUT / EPROKSZIMÖTLI|B2|≈|Approximately 200 people attended.
sorry → we apologise|bocs → elnézést kérünk|SZORI / VÍ EPOLÖDZSÁJZ|B1|🙏|We apologise for the delay.
mistake → error|hiba → tévedés (hivatalos)|MISZTÉJK / ERÖ|B2|❌|There was an error in the invoice.
answer → reply|válasz → válasz (levélre)|ÁNSZÖ / RIPLÁJ|B1|💬|I look forward to your reply.
give → provide|ad → biztosít|GIV / PRÖVÁJD|B2|🎁|We provide free parking.
keep → retain|megtart → megőriz|KÍP / RITÉJN|C1|🗃️|Please retain your receipt.
go up → increase|felmegy → növekszik|GÓ AP / INKRÍSZ|B2|📈|Prices have increased.
put off → postpone|elhalaszt (közvetlen) → elhalaszt (hivatalos)|PUT OF / PÓSZTPÓN|B2|📅|The meeting has been postponed.
find out → discover|kideríti → felfedez, megállapít|FÁJND AUT / DISZKAVÖ|B2|🔍|We discovered the cause of the problem.
Hi → Dear Sir or Madam|Szia → Tisztelt Hölgyem/Uram|HÁJ / DÍR SZÖR ÓR MEDÖM|B1|✉️|Dear Sir or Madam, I am writing to...
get in touch → contact|felveszi a kapcsolatot|GET IN TACS → KONTEKT|B1|📞|Please contact us if you have any questions.
want → wish|szeretne|VONT → VIS|B1|🙏|I wish to make a complaint.
say sorry → apologise|bocsánatot kér|SZÉJ SZORI → ÖPOLÖDZSÁJZ|B1|😔|We apologise for the delay.
look into → investigate|kivizsgál|LUK INTU → INVESZTIGÉJT|B1|🔍|We will investigate the problem.
more → additional|további|MÓR → ÖDISÖNL|B1|➕|Additional information is available online.
let → allow|enged, megenged|LET → ÖLAU|B1|✅|Smoking is not allowed in the building.
because of → due to|... miatt|BIKOZ OV → DJÚ TU|B1|🔗|The train was late due to bad weather.
hi → hello|szia → jó napot|HÁJ → HELÓ|A2|👋|Hello, Mrs Smith. (not "Hi")
yeah → yes|aha → igen|JEÖ → JESZ|A2|✅|Yes, I understand. (not "Yeah")
thanks → thank you|kösz → köszönöm|TENKSZ → TENK JU|A2|🙏|Thank you very much.
bye → goodbye|szia → viszontlátásra|BÁJ → GUDBÁJ|A2|👋|Goodbye, and thank you.
kid → child|kölyök → gyerek|KID → CSÁJLD|A2|🧒|Each child gets a book.
mum → mother|anyu → anya|MAM → MADZER|A2|👩|My mother is a doctor.
gonna → going to|fogok (beszélt) → fogok|GONÖ → GÓING TU|A2|➡️|I'm going to call you tomorrow.
wanna → want to|akarok (beszélt) → akarok|VONÖ → VONT TU|A2|🙋|I want to ask a question.
OK → all right|oké → rendben|ÓKÉJ → ÓL RÁJT|A2|👌|All right, I'll do it.
loads of → a lot of|rengeteg → sok|LÓDZ OV → Ö LOT OV|A2|📦|We have a lot of work.
commence → begin|megkezd|KÖMENSZ → BIGIN|C1|▶️|The meeting will commence at nine.
endeavour → try|igyekszik|INDEVER → TRÁJ|C1|💪|We will endeavour to reply within 24 hours.
reside → live|lakik|RIZÁJD → LIV|C1|🏠|Where do you currently reside?
ascertain → find out|megállapít|ESZERTÉJN → FÁJND AUT|C1|🔍|We need to ascertain the facts.
deem → consider|ítél, tart|DÍM → KÖNSZIDER|C1|⚖️|Do whatever you deem necessary.
dad → father|apu → apa|DED → FÁDZER|A1|👨|my dad / my father
want → would like|akar → szeretne|VONT → VUD LÁJK|A1|🙋|I want tea. / I would like tea.
nope → no|nem → nem (udvarias)|NÓP → NÓ|A1|❌|Nope! / No, thank you.
hiya → good morning|szia → jó reggelt|HÁJJÖ → GUD MORNING|A1|🌅|Hiya! / Good morning.
cheers → thank you|kösz → köszönöm|CSÍRZ → THENK JU|A1|🙏|Cheers! / Thank you.
see ya → goodbye|szia → viszontlátásra|SZÍ JÖ → GUDBÁJ|A1|👋|See ya! / Goodbye.
lots of → many|sok|LOTSZ OV → MENI|A1|💯|lots of people / many people
guy → man|srác → férfi|GÁJ → MEN|A1|👨|a nice guy / a nice man
yep → yes|aha → igen|JEP → JESZ|A1|✅|Yep! / Yes, of course.
bye-bye → goodbye|pápá → viszontlátásra|BÁJBÁJ → GUDBÁJ|A1|👋|Bye-bye! / Goodbye.
`;
