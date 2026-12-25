// likes. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
I love ...|Imádom ...|ÁJ LAV|A1|❤️|I love chocolate.
I really like ...|Nagyon szeretem ...|ÁJ RÍLI LÁJK|A1|😊|I really like your dress.
I don't like ...|Nem szeretem ...|ÁJ DÓNT LÁJK|A1|👎|I don't like spiders.
I hate ...|Utálom ...|ÁJ HÉJT|A1|😠|I hate getting up early.
I can't stand ...|Ki nem állhatom ...|ÁJ KÁNT SZTEND|B1|🤢|I can't stand loud people.
I'm keen on ...|Lelkes vagyok ... iránt|ÁJM KÍN ON|B1|😃|I'm keen on photography.
I'm a big fan of ...|Nagy rajongója vagyok ...|ÁJM E BIG FEN OV|A2|🙌|I'm a big fan of jazz.
I'm into ...|Bele vagyok zúgva ...-ba (érdekel)|ÁJM INTU|B1|🎧|I'm really into k-pop.
I don't mind ...|Nem bánom ...|ÁJ DÓNT MÁJND|A2|🤷|I don't mind waiting.
It's not my thing.|Nem az én műfajom.|ITSZ NOT MÁJ SZING|B1|🙅|Opera? It's not my thing.
I prefer ... to ...|Jobban szeretem ...-t, mint ...|ÁJ PRIFÖR ... TU|B1|⚖️|I prefer tea to coffee.
I'd rather ...|Inkább ...|ÁJD RÁDZSÖ|B1|🤔|I'd rather stay at home.
My favourite ... is ...|A kedvenc ...-m ...|MÁJ FÉJVRIT ... IZ|A1|⭐|My favourite colour is green.
I enjoy ...|Élvezem ...|ÁJ INDZSOJ|A2|😌|I enjoy cooking.
I'm crazy about ...|Megőrülök ...-ért|ÁJM KRÉJZI EBAUT|B1|🤩|I'm crazy about football.
I'm not very keen on ...|Nem nagyon rajongok ...-ért|ÁJM NOT VERI KÍN ON|B1|😐|I'm not very keen on horror films.
It's OK, I suppose.|Elmegy, azt hiszem.|ITSZ ÓKÉJ ÁJ SZÖPÓZ|B1|😑|The film? It's OK, I suppose.
I'm fond of ...|Kedvelem ...|ÁJM FOND OV|B2|💕|I'm very fond of my grandma.
I adore ...|Imádom ...|ÁJ EDÓR|B2|😍|I adore Italian food.
I loathe ...|Gyűlölöm ...|ÁJ LÓDZS|C1|😤|I loathe ironing.
It's right up my street.|Pont nekem való.|ITSZ RÁJT AP MÁJ SZTRÍT|C1|🎯|A cooking holiday? It's right up my street!
Do you like ...?|Szereted ...?|DU JÚ LÁJK|A1|❓|Do you like dancing?
I'm not a big fan of ...|nem vagyok nagy rajongója ...nak|ÁJM NOT Ö BIG FEN OV|B1|👎|I'm not a big fan of horror films.
I like ...|Szeretem ...|ÁJ LÁJK|A2|👍|I like pizza.
I love it!|Imádom!|ÁJ LAV IT|A2|😍|This song? I love it!
It's great!|Nagyszerű!|ITSZ GRÉJT|A2|🤩|The film? It's great!
It's boring.|Unalmas.|ITSZ BÓRING|A2|🥱|This game is boring.
My favourite is ...|A kedvencem a ...|MÁJ FÉJVÖRIT IZ|A2|⭐|My favourite colour is blue.
I like it a lot.|Nagyon tetszik.|ÁJ LÁJK IT Ö LOT|A2|💯|Your new bag? I like it a lot.
I don't mind.|Nekem mindegy.|ÁJ DÓNT MÁJND|A2|🤷|Tea or coffee? I don't mind.
I'm not overly keen on ...|Nem rajongok túlzottan ...ért|ÁJM NOT ÓVERLI KÍN ON|B2|😐|I'm not overly keen on jazz.
It's not really my cup of tea.|Nem igazán az én világom.|ITSZ NOT RÍLI MÁJ KAP OV TÍ|B2|🍵|Opera is not really my cup of tea.
I've grown to like ...|Megszerettem ...|ÁJV GRÓN TU LÁJK|B2|🌱|I've grown to like spicy food.
I've gone off ...|Már nem szeretem ...|ÁJV GON OF|B2|👎|I've gone off coffee lately.
I've got a soft spot for ...|Gyengém ...|ÁJV GOT Ö SZOFT SZPOT FOR|B2|💗|I've got a soft spot for old films.
... is not to my taste.|... nem az én ízlésem.|IZ NOT TU MÁJ TÉJSZT|B2|🙅|Modern art is not to my taste.
I'm partial to ...|Kedvelem ...|ÁJM PÁRSÖL TU|B2|🍰|I'm partial to a piece of cake.
I'm a sucker for ...|Odavagyok ...ért|ÁJM Ö SZAKER FOR|B2|😍|I'm a sucker for romantic comedies.
I have a penchant for ...|Hajlamom van ...ra, kedvelem|ÁJ HEV Ö PONSON FOR|C1|🍷|I have a penchant for old French films.
It's not really my scene.|Ez nem igazán az én világom.|ITSZ NOT RÍLI MÁJ SZÍN|C1|🎧|Clubbing is not really my scene.
I can take it or leave it.|Nem különösebben izgat.|ÁJ KEN TÉJK IT OR LÍV IT|C1|🤷|Chocolate? I can take it or leave it.
I have an aversion to ...|Irtózom ...tól|ÁJ HEV ÖN ÖVÖRZSÖN TU|C1|🙅|I have an aversion to crowds.
I'm not one for ...|Nem vagyok az a ... típus|ÁJM NOT VAN FOR|C1|🙃|I'm not one for big parties.
It leaves me cold.|Hidegen hagy.|IT LÍVZ MÍ KÓLD|C1|🧊|Modern art leaves me cold.
I'm hooked on ...|Rákattantam ...ra|ÁJM HUKT ON|C1|🎣|I'm hooked on this series.
It's an acquired taste.|Ehhez hozzá kell szokni.|ITSZ ÖN ÖKVÁJERD TÉJSZT|C1|🫒|Olives are an acquired taste.
I like it.|Tetszik.|ÁJ LÁJK IT|A1|👍|I like it very much.
I don't like it.|Nem tetszik.|ÁJ DÓNT LÁJK IT|A1|👎|I don't like it.
I hate it.|Utálom.|ÁJ HÉJT IT|A1|😖|Rain? I hate it.
It's OK.|Elmegy.|ITSZ ÓKÉJ|A1|🤷|Do you like it? – It's OK.
Me too!|Én is!|MÍ TÚ|A1|🙋|I like dogs. – Me too!
I'm not really into ...|Nem igazán vagyok oda ...ért|ÁJM NOT RÍLI INTU|B1|😐|I'm not really into sport.
I quite like ...|Elég szeretem ...|ÁJ KVÁJT LÁJK|A2|🙂|I quite like jazz.
I'm mad about ...|Megőrülök ...ért|ÁJM MED ÖBAUT|B1|😍|I'm mad about horses.
It's my favourite.|Ez a kedvencem.|ITSZ MÁJ FÉJVÖRIT|A2|⭐|Chocolate cake? It's my favourite.
I can't get enough of ...|Nem tudok betelni ...vel|ÁJ KÁNT GET INAF OV|B2|🤤|I can't get enough of this song.
It does nothing for me.|Hidegen hagy.|IT DAZ NATHING FOR MÍ|B2|😶|Modern art does nothing for me.
I've always loved ...|Mindig is szerettem ...|ÁJV ÓLVÉJZ LAVD|A2|❤️|I've always loved cats.
It's not bad.|Nem rossz.|ITSZ NOT BED|A2|👌|The food? It's not bad.
What do you like doing?|Mit szeretsz csinálni?|VOT DU JU LÁJK DÚING|A2|❓|What do you like doing at weekends?
I really enjoy it.|Nagyon élvezem.|ÁJ RÍLI INDZSOJ IT|A2|😊|Swimming? I really enjoy it.
I'm not a fan.|Nem vagyok rajongója.|ÁJM NOT Ö FEN|B1|🙅|Horror films? I'm not a fan.
I'm not keen on ...|Nem rajongok ...|ÁJM NOT KÍN ON|B1|😐|I'm not keen on spicy food.
It's not really my thing.|Nem igazán az én világom.|ITSZ NOT RÍLI MÁJ THING|B1|🤷|Opera's not really my thing.
`;
