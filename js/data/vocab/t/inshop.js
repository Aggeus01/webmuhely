// inshop. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
Can I help you?|Segíthetek?|KEN ÁJ HELP JÚ|A1|🙋|Good morning, can I help you?
I'm looking for ...|...-t keresek.|ÁJM LUKING FOR|A1|🔍|I'm looking for a black jacket.
Do you have this in a bigger size?|Van ez nagyobb méretben?|DÚ JÚ HEV DZISZ IN E BIGER SZÁJZ|A2|📏|Do you have this in a bigger size?
Can I try it on?|Felpróbálhatom?|KEN ÁJ TRÁJ IT ON|A2|👕|Can I try it on?
Where are the changing rooms?|Hol vannak a próbafülkék?|VER ÁR DZE CSÉJNDZSING RÚMZ|A2|🚪|Where are the changing rooms?
It's too small.|Túl kicsi.|ITSZ TÚ SZMÓL|A1|🤏|It's too small. Have you got a medium?
I'll take it.|Megveszem.|ÁJL TÉJK IT|A2|👍|I like it. I'll take it.
Can I pay by card?|Fizethetek kártyával?|KEN ÁJ PÉJ BÁJ KÁRD|A1|💳|Can I pay by card?
Do you need a bag?|Kér zacskót?|DÚ JÚ NÍD E BEG|A2|🛍️|Do you need a bag? — No, thanks.
Is it on sale?|Le van árazva?|IZ IT ON SZÉJL|B1|🏷️|Is this jacket on sale?
Can I exchange it?|Kicserélhetem?|KEN ÁJ IKSZCSÉJNDZS IT|B1|🔁|It's too big. Can I exchange it?
I'd like a refund.|Szeretném visszakapni a pénzem.|ÁJD LÁJK E RÍFAND|B1|💶|It's broken. I'd like a refund.
Where can I find ...?|Hol találom ...-t?|VER KEN ÁJ FÁJND|A2|🧭|Where can I find the milk?
How much are these?|Mennyibe kerülnek ezek?|HAU MACS ÁR DZÍZ|A1|💰|How much are these apples?
That's too expensive.|Ez túl drága.|DZETSZ TÚ IKSZPENSZIV|A2|😬|That's too expensive for me.
Have you got anything cheaper?|Van valami olcsóbb?|HEV JÚ GOT ENITING CSÍPER|B1|🏷️|Have you got anything cheaper?
It doesn't fit.|Nem jó rám.|IT DAZNT FIT|A2|👖|It doesn't fit. It's too tight.
It suits you.|Jól áll neked.|IT SZÚTSZ JÚ|B1|😍|That colour really suits you.
Just looking, thanks.|Csak nézelődöm, köszönöm.|DZSASZT LUKING TENKSZ|A2|👀|Can I help you? — Just looking, thanks.
Where's the till?|Hol a kassza?|VERZ DZE TIL|B1|💰|Excuse me, where's the till?
Do you deliver?|Házhoz szállítanak?|DÚ JÚ DILIVER|B1|🚚|Do you deliver to Debrecen?
Can you wrap it?|Be tudja csomagolni?|KEN JÚ REP IT|B1|🎁|It's a present. Can you wrap it?
Is there a guarantee?|Van rá garancia?|IZ DZER E GERENTÍ|B2|📄|Is there a guarantee on this?
buy one get one free|kettőt egy áráért|BÁJ VAN GET VAN FRÍ|B2|🎁|Buy one get one free on all juices.
What time do you close?|Hánykor zárnak?|VOT TÁJM DÚ JÚ KLÓZ|A2|🕘|What time do you close today?
I'll think about it.|Majd átgondolom.|ÁJL TINK EBAUT IT|A2|🤔|Thanks, I'll think about it.
Do you have this in blue?|Van ez kékben is?|DU JÚ HEV DZSISZ IN BLÚ|A2|🔵|Do you have this in blue or black?
Can I have a receipt, please?|Kaphatok blokkot?|KEN ÁJ HEV E RISZÍT PLÍZ|A2|🧾|Can I have a receipt, please?
Is this the right size?|Ez a jó méret?|IZ DZSISZ DZSE RÁJT SZÁJZ|A2|📏|Is this the right size for a ten-year-old?
I'm just browsing.|Csak nézelődöm.|ÁJM DZSASZT BRAUZING|B1|👀|No, thank you, I'm just browsing.
Do you accept cash?|Készpénzt elfogadnak?|DU JÚ EKSZEPT KES|A2|💵|Do you accept cash or only cards?
Could you order it for me?|Megrendelné nekem?|KUD JÚ ÓRDÖ IT FÓR MÍ|B1|📦|It's out of stock. Could you order it for me?
It's out of stock.|Kifogyott.|ITSZ AUT OV SZTOK|B1|🚫|Sorry, that model is out of stock.
Is there a discount?|Van kedvezmény?|IZ DZSER E DISZKAUNT|A2|🏷️|Is there a discount for students?
Where can I pay?|Hol fizethetek?|VER KEN ÁJ PÉJ|A1|💳|Excuse me, where can I pay?
Can I have it gift-wrapped?|Becsomagolnák ajándéknak?|KEN ÁJ HEV IT GIFT REPT|B1|🎁|It's a present. Can I have it gift-wrapped?
I'd like to return this.|Szeretném ezt visszahozni.|ÁJD LÁJK TU RITÖRN DZSISZ|A2|↩️|I'd like to return this; it's too big.
Do you have a loyalty card?|Van törzsvásárlói kártyája?|DU JÚ HEV E LOJÖLTI KÁRD|B1|💳|Do you have a loyalty card? You get points.
Do you have this in a different colour?|Van ez más színben is?|DU JU HEV DZISZ IN Ö DIFRÖNT KALER|B2|🎨|I like it. Do you have this in a different colour?
I'm just browsing, thanks.|Csak nézelődöm, köszönöm.|ÁJM DZSASZT BRAUZING TENKSZ|B2|👀|Can I help you? – I'm just browsing, thanks.
Could you put it aside for me?|Félre tudná tenni nekem?|KUD JU PUT IT ÖSZÁJD FOR MÍ|B2|🛍️|Could you put it aside for me until tomorrow?
Is this on sale?|Ez akciós?|IZ DZISZ ON SZÉJL|B2|🏷️|Is this on sale or full price?
Can I get a gift receipt?|Kaphatok ajándékblokkot?|KEN ÁJ GET Ö GIFT RISZÍT|B2|🎁|It's a present. Can I get a gift receipt?
Does it come with a guarantee?|Van rá garancia?|DAZ IT KAM VIDZ Ö GERÖNTÍ|B2|📃|Does it come with a guarantee?
It doesn't suit me.|Nem áll jól nekem.|IT DAZNT SZÚT MÍ|B2|🙅|It's nice, but it doesn't suit me.
Could you gift-wrap it?|Becsomagolná ajándéknak?|KUD JU GIFT REP IT|B2|🎀|Could you gift-wrap it, please?
Would you be able to price-match?|Tudnák a versenytárs árát adni?|VUD JU BÍ ÉJBL TU PRÁJSZ MECS|C1|🏷️|It's cheaper online. Would you be able to price-match?
Is there any wiggle room on the price?|Van mozgástér az árban?|IZ DZER ENI VIGL RÚM ON DZÖ PRÁJSZ|C1|🤏|Is there any wiggle room on the price?
I'll have to think it over.|Át kell gondolnom.|ÁJL HEV TU TINK IT ÓVER|C1|🤔|It's a lot of money. I'll have to think it over.
Do you offer a trade-in?|Beszámítják a régit?|DU JU OFER Ö TRÉJD IN|C1|🔄|Do you offer a trade-in for my old phone?
It's a bit out of my price range.|Kicsit kívül esik az árkategóriámon.|ITSZ Ö BIT AUT OV MÁJ PRÁJSZ RÉJNDZS|C1|💸|It's lovely, but a bit out of my price range.
Is this the last one in stock?|Ez az utolsó darab raktáron?|IZ DZISZ DZÖ LÁSZT VAN IN SZTOK|C1|📦|Is this the last one in stock?
Could you order one in for me?|Rendelnének nekem egyet?|KUD JU ORDER VAN IN FOR MÍ|C1|📋|You don't have my size? Could you order one in for me?
I'm afraid it's faulty.|Sajnos hibás.|ÁJM ÖFRÉJD ITSZ FÓLTI|C1|⚠️|I bought this yesterday. I'm afraid it's faulty.
I was led to believe ...|Úgy tájékoztattak, hogy ...|ÁJ VOZ LED TU BILÍV|C1|🤨|I was led to believe it was waterproof.
Do you have a loyalty scheme?|Van hűségprogramjuk?|DU JU HEV Ö LOJÖLTI SZKÍM|C1|💳|Do you have a loyalty scheme?
How much is it?|Mennyibe kerül?|HAU MACS IZ IT|A1|💲|How much is this bag?
Do you have a bag?|Van zacskója?|DU JU HEV Ö BEG|A1|🛍️|Do you have a bag, please?
I'm just looking.|Csak nézelődöm.|ÁJM DZSASZT LUKING|A1|👀|No thanks, I'm just looking.
Where is the milk?|Hol van a tej?|VER IZ DZÖ MILK|A1|🥛|Excuse me, where is the milk?
Do you have this in a smaller size?|Van ez kisebb méretben?|DU JU HEV DZISZ IN Ö SZMÓLER SZÁJZ|A2|📏|Do you have this in a smaller size?
Can I pay in cash?|Fizethetek készpénzzel?|KEN ÁJ PÉJ IN KES|A2|💵|Can I pay in cash?
Can I get a receipt?|Kaphatok blokkot?|KEN ÁJ GET Ö RISZÍT|A2|🧾|Can I get a receipt, please?
I'm looking for a present.|Ajándékot keresek.|ÁJM LUKING FOR Ö PREZÖNT|A2|🎁|I'm looking for a present for my mum.
Could you gift wrap it?|Becsomagolná ajándéknak?|KUD JU GIFT REP IT|B1|🎀|Could you gift wrap it, please?
`;
