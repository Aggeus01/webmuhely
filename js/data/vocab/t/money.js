// Bank, penzugyek. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
bank|bank|BENK|A1|🏦|I go to the bank.
cash|készpénz|KES|A2|💵|Can I pay in cash?
coin|érme|KOJN|A2|🪙|A one-euro coin.
note|bankjegy|NÓT|A2|💶|A 10,000-forint note.
credit card|hitelkártya|KREDIT KÁRD|A2|💳|Do you take credit cards?
cash machine|bankautomata|KES MESÍN|A2|🏧|Is there a cash machine near here?
bank account|bankszámla|BENK EKAUNT|B1|🏦|I opened a bank account.
PIN|PIN-kód|PIN|A2|🔢|Enter your PIN.
withdraw|pénzt kivesz|VIDZDRÓ|B1|💸|I withdrew 50,000 forints.|deposit
deposit|befizet, betét|DIPOZIT|B1|💰|I deposited my salary.|withdraw
transfer|átutal, átutalás|TRENSZFÖR|B1|🔁|I'll transfer the money today.
savings|megtakarítás|SZÉJVINGZ|B1|🐷|I keep my savings in the bank.
interest rate|kamatláb|INTRESZT RÉJT|B2|📊|The interest rate is 5%.
loan|kölcsön, hitel|LÓN|B1|📝|We need a loan for the house.
debt|adósság|DET|B1|⛓️|He's in debt.
bill|számla|BIL|A2|🧾|I paid the electricity bill.
pocket money|zsebpénz|POKIT MANI|A2|👛|I get pocket money every week.
budget|költségvetés|BADZSIT|B1|📒|We're on a tight budget.
pension|nyugdíj|PENSÖN|B1|👵|My grandma lives on her pension.
tax|adó|TEKSZ|B1|🏛️|We pay a lot of tax.
online banking|netbank|ONLÁJN BENKING|B1|💻|I use online banking.
bank statement|számlakivonat|BENK SZTÉJTMENT|B2|📄|Check your bank statement.
overdraft|folyószámlahitel|ÓVERDRÁFT|B2|➖|I'm £100 in my overdraft.
insurance|biztosítás|INSURENSZ|B2|🛡️|Travel insurance.
invest|befektet|INVESZT|B2|📈|She invests in shares.
cryptocurrency|kriptovaluta|KRIPTÓKARENSZI|C1|🪙|Bitcoin is a cryptocurrency.
broke|leégett (nincs pénze)|BRÓK|B2|🪫|I'm broke until payday.
payday|fizetésnap|PÉJDÉJ|B2|📅|Payday is on the 10th.
instalment|részlet (fizetés)|INSZTÓLMENT|C1|📆|We pay in monthly instalments.
collateral|fedezet (hitelhez)|KOLETERÖL|C1|🏠|The house was collateral for the loan.
price|ár|PRÁJSZ|A1|🏷️|What's the price?
change|visszajáró, apró|CSÉJNDZS|A2|🪙|Keep the change.
wallet|pénztárca|VOLIT|A2|👛|My wallet is empty.
spend|költ|SZPEND|A2|💸|Don't spend too much.|save
save|spórol|SZÉJV|A2|🐷|I save 10% of my salary.|spend
waste|elpazarol|VÉJSZT|B1|🗑️|Don't waste your money.
wealthy|gazdag|VELTI|B2|💎|A wealthy family.|poor
salary|fizetés|SZELERI|B1|💼|A good salary.
income|jövedelem|INKAM|B1|💰|A low income.
expenses|kiadások|IKSZPENSZIZ|B2|📉|Our monthly expenses are high.
receipt|blokk|RISZÍT|A2|🧾|Keep the receipt.
fee|díj|FÍ|B1|💳|A small fee.
contactless|érintésmentes|KONTEKTLESZ|B1|📶|Pay contactless.
exchange office|pénzváltó|IKSZCSÉJNDZS OFISZ|B1|💱|Change money at the exchange office.
in the red|mínuszban|IN DZE RED|C1|🔴|Our account is in the red.
make a fortune|vagyont keres|MÉJK E FORCSÚN|B2|🤑|He made a fortune in IT.
coins|érmék|KOJNZ|A2|🪙|I have some coins.
banknote|bankjegy|BENKNÓT|B1|💵|A 20,000-forint banknote.
interest|kamat|INTRESZT|B1|📈|The bank pays 3% interest.
credit|hitel|KREDIT|B1|💳|Buy on credit.
cashback|pénzvisszatérítés|KESBEK|B2|💰|2% cashback on purchases.
bank transfer|banki átutalás|BENK TRENSZFÖR|B1|🔁|Pay by bank transfer.
direct debit|csoportos beszedés|DIREKT DEBIT|C1|🔄|Pay bills by direct debit.
savings account|takarékszámla|SZÉJVINGZ EKAUNT|B2|🐷|Open a savings account.
financial advisor|pénzügyi tanácsadó|FÁJNENSL EDVÁJZER|C1|🧑‍💼|Talk to a financial advisor.
lend money|pénzt kölcsönad|LEND MANI|A2|🤲|Can you lend me some money?
austerity|megszorítás|OSZTERITI|C1|📉|The government introduced austerity measures.
windfall|váratlan nyereség|VINDFÓL|C1|💰|They received a tax windfall.
fiscal|költségvetési|FISZKÖL|C1|🏛️|fiscal policy
liquidity|likviditás|LIKVIDITI|C1|💧|The firm has a liquidity problem.
bankrupt|csődbe ment|BENKRAPT|C1|📉|The company went bankrupt.
euro|euró|JÚRÓ|A1|💶|ten euros
cheap|olcsó|CSÍP|A1|💲|It's cheap.
money|pénz|MANI|A1|💰|I have money.
buy|vesz|BÁJ|A1|🛒|I buy a T-shirt.
pound|font|PAUND|A1|💷|five pounds
pay|fizet|PÉJ|A1|💳|I pay by card.
poor|szegény|PÚR|A1|🪙|They are poor.
bank card|bankkártya|BENK KÁRD|A1|💳|my bank card
allowance|zsebpénz|ÖLAUÖNSZ|B1|💶|a weekly allowance
splurge|szórja a pénzt|SZPLÖRDZS|C1|🛍️|I splurged on a new bag.
frugal|takarékos|FRÚGÖL|C1|🐜|a frugal lifestyle
I'm broke.|Le vagyok égve.|ÁJM BRÓK|B1|🪙|I can't come out, I'm broke.
Can you lend me twenty euros?|Kölcsön tudsz adni húsz eurót?|KEN JÚ LEND MÍ TVENTI JÚRÓZ|A2|💶|Can you lend me twenty euros?
I'm saving up for a car.|Autóra spórolok.|ÁJM SZÉJVING AP FOR Ö KÁR|B1|🐷|I'm saving up for a car.
It cost a fortune.|Egy vagyonba került.|IT KOSZT Ö FORCSÚN|B1|💰|That watch cost a fortune.
We split the bill.|Megfeleztük a számlát.|VÍ SZPLIT DZSÖ BIL|B1|➗|We split the bill.
Money doesn't grow on trees.|A pénz nem a fán terem.|MANI DAZNT GRÓ ON TRÍZ|B2|🌳|Money doesn't grow on trees.
`;
