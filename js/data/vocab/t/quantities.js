// quantities. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
a lot of|sok|E LOT OV|A1|📦|A lot of people.
a little|egy kevés (megszámlálhatatlan)|E LITL|A2|🤏|A little sugar.
a few|néhány|E FJÚ|A2|🖐️|A few friends.
many|sok (megszámlálható)|MENI|A1|🔢|Many books.
much|sok (megszámlálhatatlan)|MACS|A1|💧|Not much water.
a bit|egy kicsit|E BIT|A2|🤏|I'm a bit tired.
plenty of|bőven, rengeteg|PLENTI OV|B1|🌾|Plenty of time.
a piece of|egy darab|E PÍSZ OV|A2|🍰|A piece of cake.
a slice of|egy szelet|E SZLÁJSZ OV|A2|🍕|A slice of pizza.
a cup of|egy csésze|E KAP OV|A1|☕|A cup of tea.
a glass of|egy pohár|E GLÁSZ OV|A1|🥛|A glass of water.
a bottle of|egy üveg|E BOTL OV|A2|🍾|A bottle of wine.
a bowl of|egy tál|E BÓL OV|A2|🥣|A bowl of soup.
a loaf of|egy vekni|E LÓF OV|B1|🍞|A loaf of bread.
a bar of|egy tábla (csoki)|E BÁR OV|B1|🍫|A bar of chocolate.
a tin of|egy doboz (konzerv)|E TIN OV|B1|🥫|A tin of tuna.
a packet of|egy csomag|E PEKIT OV|A2|📦|A packet of crisps.
a pinch of|egy csipet|E PINCS OV|B2|🧂|A pinch of salt.
a handful of|egy maroknyi|E HENDFUL OV|B2|✋|A handful of nuts.
a pair of|egy pár|E PER OV|A2|👟|A pair of shoes.
a bunch of|egy csokor, egy fürt|E BANCS OV|B1|💐|A bunch of flowers.
a drop of|egy csepp|E DROP OV|B1|💧|A drop of milk.
a great deal of|rengeteg|E GRÉJT DÍL OV|C1|📈|A great deal of money.
a couple of|egy pár, néhány|E KAPL OV|A2|✌️|A couple of days.
loads of|rengeteg (bizalmas)|LÓDZ OV|B1|🚚|Loads of homework.
none|egy sem|NAN|B1|⭕|None of them came.
a fraction of|töredéke|E FREKSÖN OV|C1|➗|A fraction of the price.
a jar of|egy üveg (befőttes)|E DZSÁR OV|B1|🫙|A jar of honey.
a carton of|egy doboz (tej, lé)|E KÁRTN OV|B1|🧃|A carton of milk.
a kilo of|egy kiló|E KÍLÓ OV|A2|⚖️|A kilo of potatoes.
a spoonful of|egy kanálnyi|E SZPÚNFUL OV|B1|🥄|A spoonful of sugar.
a dozen|egy tucat|E DAZN|A2|🥚|A dozen eggs.
a wide range of|széles választék|E VÁJD RÉJNDZS OV|B2|🌈|A wide range of products.
hardly any|szinte semmi|HÁRDLI ENI|B1|🤏|There's hardly any milk left.
a sheet of paper|egy papírlap|E SÍT OV PÉJPÖ|A2|📄|Can I have a sheet of paper?
a can of cola|egy doboz kóla|E KEN OV KÓLÖ|A2|🥤|I bought a can of cola.
a tube of toothpaste|egy tubus fogkrém|E TJÚB OV TÚSZPÉJSZT|B1|🪥|We need a tube of toothpaste.
a lump of sugar|egy kockacukor|E LAMP OV SUGÖ|B1|🧊|One lump of sugar, please.
a box of chocolates|egy doboz bonbon|E BOKSZ OV CSOKLITSZ|A2|🍫|He gave her a box of chocolates.
a bag of crisps|egy zacskó chips|E BEG OV KRISZPSZ|A2|🥔|Can I have a bag of crisps?
a litre of milk|egy liter tej|E LÍTÖ OV MILK|A1|🥛|Buy a litre of milk, please.
half a kilo|fél kiló|HÁF E KÍLÓ|A2|⚖️|Half a kilo of tomatoes, please.
a crowd of people|tömeg|E KRAUD OV PÍPL|B1|👥|A crowd of people was waiting outside.
a flock of sheep|egy birkanyáj|E FLOK OV SÍP|B1|🐑|We saw a flock of sheep on the hill.
a herd of cows|egy tehéncsorda|E HÖRD OV KAUZ|B1|🐄|A herd of cows blocked the road.
a bit more|egy kicsit több|E BIT MÓR|A2|➕|Could I have a bit more soup?
a heap of|egy halom|Ö HÍP OV|B2|🗑️|There was a heap of clothes on the floor.
a host of|egy sereg|Ö HÓSZT OV|B2|👥|The app offers a host of features.
a wealth of|rengeteg, gazdag|Ö VELTH OV|B2|💎|The book has a wealth of information.
a dash of|egy csepp|Ö DES OV|B2|💧|Add a dash of lemon juice.
a fair amount of|jó adag|Ö FER ÖMAUNT OV|B2|📦|It took a fair amount of work.
a sprinkling of|egy kevés, elszórva|Ö SZPRINKLING OV|B2|🧂|There was a sprinkling of snow on the hills.
a mountain of|egy rakás|Ö MAUNTIN OV|B2|⛰️|I have a mountain of work.
a stack of|egy köteg|Ö SZTEK OV|B2|📚|a stack of books
a modicum of|egy csekély|Ö MODIKÖM OV|C1|🤏|a modicum of common sense
a plethora of|bőség, rengeteg|Ö PLETÖRÖ OV|C1|📚|a plethora of options
a smattering of|egy kevés (tudás)|Ö SZMETERING OV|C1|🗣️|I have a smattering of German.
a dearth of|hiány|Ö DÖRTH OV|C1|🏜️|a dearth of information
a myriad of|számtalan|Ö MIRIÖD OV|C1|✨|a myriad of stars
a raft of|egy sor|Ö RÁFT OV|C1|📋|a raft of new measures
an abundance of|bőség|ÖN ÖBANDÖNSZ OV|C1|🌾|an abundance of food
a trickle of|csepegés, kevés|Ö TRIKL OV|C1|💧|a trickle of visitors
a cup of tea|egy csésze tea|Ö KAP OV TÍ|A1|☕|A cup of tea, please.
a lot|sok|Ö LOT|A1|💯|I eat a lot.
two kilos|két kiló|TÚ KÍLÓZ|A1|⚖️|two kilos of apples
some|néhány, egy kis|SZAM|A1|🍪|some biscuits
any|bármennyi (kérdésben)|ENI|A1|❓|Have you got any milk?
`;
