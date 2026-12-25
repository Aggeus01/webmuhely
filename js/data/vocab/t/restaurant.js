// restaurant. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
A table for two, please.|Egy asztalt két főre, kérem.|E TÉJBL FOR TÚ PLÍZ|A1|🍽️|Good evening. A table for two, please.
Can I see the menu?|Megnézhetem az étlapot?|KEN ÁJ SZÍ DZE MENJÚ|A1|📜|Excuse me, can I see the menu?
Are you ready to order?|Rendelnének?|ÁR JÚ REDI TU ORDER|A2|📝|Are you ready to order?
I'll have ...|...-t kérek.|ÁJL HEV|A1|🍲|I'll have the soup, please.
What do you recommend?|Mit ajánl?|VOT DÚ JÚ REKOMEND|A2|👨‍🍳|What do you recommend today?
Is service included?|Benne van a felszolgálási díj?|IZ SZÖRVISZ INKLÚDID|B1|💶|Is service included in the bill?
Can we have the bill, please?|Kérhetnénk a számlát?|KEN VÍ HEV DZE BIL PLÍZ|A2|🧾|Can we have the bill, please?
Keep the change.|A többi a magáé.|KÍP DZE CSÉJNDZS|A2|🪙|Here you are. Keep the change.
I'm allergic to ...|Allergiás vagyok ...-ra.|ÁJM ELÖRDZSIK TU|B1|⚠️|I'm allergic to nuts.
Still or sparkling?|Szénsavmentes vagy szénsavas?|SZTIL OR SZPÁRKLING|B1|💧|Still or sparkling water?
How would you like your steak?|Hogyan kéri a steaket?|HAU VUD JÚ LÁJK JOR SZTÉJK|B1|🥩|How would you like your steak? — Medium, please.
rare|véres (steak)|RER|B1|🥩|A rare steak.|well done
well done|jól átsütött|VEL DAN|B1|🔥|Well done, please.|rare
Could I have the recipe?|Elkérhetném a receptet?|KUD ÁJ HEV DZE RESZIPI|B2|📋|This was delicious. Could I have the recipe?
to take away|elvitelre|TU TÉJK EVÉJ|A2|🥡|Two coffees to take away.
to eat in|helyben fogyasztásra|TU ÍT IN|A2|🪑|Is it to eat in or take away?
This isn't what I ordered.|Nem ezt rendeltem.|DZISZ IZNT VOT ÁJ ORDERD|B1|❌|Excuse me, this isn't what I ordered.
The food is cold.|Hideg az étel.|DZE FÚD IZ KÓLD|A2|🥶|I'm sorry, but the food is cold.
Enjoy your meal!|Jó étvágyat!|INDZSOJ JOR MÍL|A2|😋|Here's your pasta. Enjoy your meal!
Cheers!|Egészségedre!|CSÍRZ|A2|🥂|Cheers, everyone!
Is this table free?|Szabad ez az asztal?|IZ DZISZ TÉJBL FRÍ|A2|🪑|Excuse me, is this table free?
the dish of the day|napi ajánlat|DZE DIS OV DZE DÉJ|B1|🍛|What's the dish of the day?
Can I have some more bread?|Kaphatnék még kenyeret?|KEN ÁJ HEV SZAM MÓR BRED|A2|🍞|Can I have some more bread, please?
We'd like to split the bill.|Külön szeretnénk fizetni.|VÍD LÁJK TU SZPLIT DZE BIL|B1|➗|We'd like to split the bill.
Do you have a vegetarian menu?|Van vegetáriánus menü?|DÚ JÚ HEV E VEDZSETERIEN MENJÚ|A2|🥗|Do you have a vegetarian menu?
It was delicious, thank you.|Nagyon finom volt, köszönöm.|IT VOZ DILISÖSZ TENK JÚ|A2|😋|It was delicious, thank you.
Could we have the menu, please?|Kérhetnénk az étlapot?|KUD VÍ HEV DZE MENJÚ PLÍZ|A2|📜|Could we have the menu, please?
Is it spicy?|Csípős?|IZ IT SZPÁJSZI|A2|🌶️|Is the chicken spicy?
What's in it?|Mi van benne?|VOTSZ IN IT|A2|🥘|What's in the salad?
No ice, please.|Jég nélkül, kérem.|NÓ ÁJSZ PLÍZ|A2|🧊|A cola, no ice, please.
Could we have a table by the window?|Kaphatnánk egy ablak melletti asztalt?|KUD VÍ HEV E TÉJBL BÁJ DZSE VINDÓ|B1|🪟|Could we have a table by the window?
I've booked a table for four.|Foglaltam asztalt négy főre.|ÁJV BUKT E TÉJBL FÓR FÓR|A2|📅|I've booked a table for four at eight.
Can I have the dessert menu?|Kérhetem a desszertlapot?|KEN ÁJ HEV DZSE DIZÖRT MENJÚ|A2|🍨|Can I have the dessert menu, please?
starter|előétel|SZTÁRTÖ|A2|🥗|I'll have the soup as a starter.
main course|főétel|MÉJN KÓRSZ|A2|🍝|For the main course, I'd like the fish.
medium|közepesen átsütve|MÍDIÖM|B1|🥩|I'd like my steak medium, please.
side dish|köret|SZÁJD DIS|B1|🍟|What side dish comes with the chicken?
tip|borravaló|TIP|A2|💰|We left a ten percent tip.
waiter|pincér|VÉJTÖ|A1|🤵|The waiter brought us the menu.
It's on me.|Ezt én fizetem.|ITSZ ON MÍ|B1|💳|Put your money away, it's on me.
Could I have a glass of tap water?|Kaphatnék egy pohár csapvizet?|KUD ÁJ HEV E GLÁSZ OV TEP VÓTÖ|B1|🚰|Could I have a glass of tap water, please?
gluten-free|gluténmentes|GLÚTN FRÍ|B1|🌾|Do you have any gluten-free dishes?
Could we see the wine list?|Megnézhetnénk a borlapot?|KUD VÍ SZÍ DZÖ VÁJN LISZT|B2|🍷|Could we see the wine list, please?
I'm allergic to nuts.|Allergiás vagyok a diófélékre.|ÁJM ÖLÖRDZSIK TU NATSZ|B2|🥜|Does this contain nuts? I'm allergic to nuts.
Could we split the bill?|Külön fizethetünk?|KUD VÍ SZPLIT DZÖ BIL|B2|➗|Could we split the bill, please?
My compliments to the chef.|Gratulálok a séfnek.|MÁJ KOMPLIMÖNTSZ TU DZÖ SEF|B2|👏|Delicious! My compliments to the chef.
We'd like a table for four.|Négyfős asztalt szeretnénk.|VÍD LÁJK Ö TÉJBL FOR FOR|B2|🪑|Good evening, we'd like a table for four.
sommelier|borpincér|SZOMELIÉJ|B2|🍷|Ask the sommelier for advice.
Could we have the bill, please?|Kérhetnénk a számlát?|KUD VÍ HEV DZÖ BIL PLÍZ|B2|🧾|That was lovely. Could we have the bill, please?
I'll have the same.|Én is ugyanazt kérem.|ÁJL HEV DZÖ SZÉJM|B2|👍|I'll have the same, please.
Is it suitable for vegetarians?|Alkalmas vegetáriánusoknak?|IZ IT SZÚTÖBL FOR VEDZSITERIÖNZ|B2|🥗|Is the soup suitable for vegetarians?
amuse-bouche|ínyencfalat|ÖMJÚZ BÚS|C1|🥄|The chef sent an amuse-bouche.
degustation|kóstolómenü|DÍGASZTÉJSÖN|C1|🍽️|We had the degustation menu.
corkage|dugópénz|KORKIDZS|C1|🍾|There's a corkage fee if you bring wine.
à la carte|étlap szerint|Á LÁ KÁRT|C1|📜|We ordered à la carte.
palate cleanser|ízsemlegesítő|PELÖT KLENZER|C1|🍧|a lemon sorbet as a palate cleanser
Could we have the table by the window?|Kaphatnánk az ablak melletti asztalt?|KUD VÍ HEV DZÖ TÉJBL BÁJ DZÖ VINDÓ|C1|🪟|Could we have the table by the window?
I'm afraid this is overcooked.|Sajnos ez túl van sütve.|ÁJM ÖFRÉJD DZISZ IZ ÓVERKUKT|C1|🔥|I'm afraid this steak is overcooked.
We'd like to see the dessert menu.|Megnéznénk a desszertlapot.|VÍD LÁJK TU SZÍ DZÖ DIZÖRT MENJÚ|C1|🍰|We'd like to see the dessert menu, please.
Is there a service charge?|Van szervizdíj?|IZ DZER Ö SZÖRVISZ CSÁRDZS|C1|🧾|Is there a service charge included?
Compliments to the chef!|Gratulálok a séfnek!|KOMPLIMÖNTSZ TU DZÖ SEF|C1|👨‍🍳|Delicious! Compliments to the chef!
menu|étlap|MENJÚ|A1|📜|The menu, please.
water|víz|VÓTER|A1|💧|A glass of water, please.
soup|leves|SZÚP|A1|🍲|tomato soup
chicken|csirke|CSIKIN|A1|🍗|chicken and rice
fish|hal|FIS|A1|🐟|fish and chips
bill|számla|BIL|A1|🧾|The bill, please.
`;
