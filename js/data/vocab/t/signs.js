// signs. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
No entry|Behajtani tilos / Belépni tilos|NÓ ENTRI|A2|⛔|The sign on the door says 'No entry'.
Exit|Kijárat|EKSZIT|A1|🚪|Where's the exit?
Entrance|Bejárat|ENTRENSZ|A1|🚪|The entrance is round the corner.
Push|Tolni|PUS|A1|👐|The door says 'Push', not 'Pull'.
Pull|Húzni|PUL|A1|🤲|Pull the door to open it.
Out of order|Nem működik|AUT OV ÓRDÖ|A2|🚫|The lift is out of order.
Keep off the grass|Fűre lépni tilos|KÍP OF DZSE GRÁSZ|B1|🌱|There's a sign: 'Keep off the grass'.
Wet paint|Frissen festve|VET PÉJNT|B1|🎨|Don't touch the bench, wet paint!
No smoking|Tilos a dohányzás|NÓ SZMÓKING|A1|🚭|This is a no smoking area.
Mind the gap|Vigyázat, rés (peron és vonat között)|MÁJND DZSE GEP|B1|🚇|In London you always hear 'Mind the gap'.
Beware of the dog|Vigyázz, a kutya harap|BIVER OV DZSE DOG|B1|🐕|The gate says 'Beware of the dog'.
Closed for refurbishment|Felújítás miatt zárva|KLÓZD FÓR RÍFÖRBISMENT|B2|🔨|The museum is closed for refurbishment.
Sold out|Elfogyott / Minden jegy elkelt|SZÓLD AUT|A2|🎟️|The concert is sold out.
Staff only|Csak személyzet|SZTÁF ÓNLI|A2|🧑‍🍳|You can't go in there, it's staff only.
Fragile|Törékeny|FREDZSÁJL|B1|📦|The box is marked 'Fragile'.
Caution: slippery floor|Vigyázat, csúszós padló|KÓSN SZLIPÖRI FLÓR|B1|⚠️|Caution: slippery floor near the pool.
Emergency exit|Vészkijárat|IMÖRDZSENSZI EKSZIT|A2|🟩|Don't block the emergency exit.
Please queue here|Kérjük, itt álljon sorba|PLÍZ KJÚ HÍR|B1|🧍|Please queue here for tickets.
No parking|Parkolni tilos|NÓ PÁRKING|A2|🅿️|You can't leave the car here, it says 'No parking'.
Opening hours|Nyitvatartás|ÓPNING AUÖZ|A2|🕘|Check the opening hours on the door.
Do not lean out of the window|Kihajolni veszélyes|DU NOT LÍN AUT OV DZSE VINDÓ|B1|🪟|On old trains: 'Do not lean out of the window'.
Lost and found|Talált tárgyak|LOSZT END FAUND|A2|🔎|Ask at the lost and found office.
Keep left|Balra tarts|KÍP LEFT|B1|⬅️|The sign says "Keep left".
No through road|Zsákutca|NÓ TRÚ RÓD|B1|🚫|We can't go this way, it's no through road.
Open|Nyitva|ÓPEN|A2|🟢|The sign says "Open".
Closed|Zárva|KLÓZD|A2|🔴|Sorry, the shop is closed.
Toilets|Mosdók|TOJLETSZ|A2|🚻|The toilets are on the left.
No loitering|Tilos ácsorogni|NÓ LOJTERING|B2|🚫|The sign said "No loitering".
Trespassers will be prosecuted|Belépni tilos, feljelentjük|TRESZPESZERZ VIL BÍ PROSZIKJÚTID|B2|⚠️|The sign on the gate said "Trespassers will be prosecuted".
CCTV in operation|Kamerával megfigyelt terület|SZÍ SZÍ TÍ VÍ IN OPÖRÉJSÖN|B2|📹|There's a sign saying "CCTV in operation".
Give way|Elsőbbségadás kötelező|GIV VÉJ|B2|🔻|You must stop at the "Give way" sign.
No vacancies|Nincs szabad szoba|NÓ VÉJKÖNSZIZ|B2|🏨|The hotel sign said "No vacancies".
Pay and display|Parkolójegyet a szélvédő mögé|PÉJ END DISZPLÉJ|B2|🅿️|This is a pay and display car park.
Out of bounds|Belépni tilos (terület)|AUT OV BAUNDZ|B2|🚷|The beach is out of bounds today.
Slow down|Lassíts|SZLÓ DAUN|B2|🐢|"Slow down – school ahead"
Handle with care|Óvatosan kezelendő|HENDL VIDZ KER|B2|📦|The box said "Handle with care".
Authorised personnel only|Csak jogosult személyzet|ÓTÖRÁJZD PÖRSZÖNEL ÓNLI|C1|🚷|The door said: Authorised personnel only.
Proceed with caution|Óvatosan haladjon|PRÖSZÍD VIDZ KÓSÖN|C1|⚠️|Road works ahead: proceed with caution.
No liability accepted|Felelősséget nem vállalunk|NÓ LÁJÖBILITI ÖKSZEPTID|C1|🚫|Cars parked here at owner's risk. No liability accepted.
Refrain from feeding the animals|Kérjük, ne etesse az állatokat|RIFRÉJN FROM FÍDING DZI ENIMÖLZ|C1|🦆|Please refrain from feeding the animals.
Premises under surveillance|Az épület megfigyelés alatt áll|PREMISZIZ ANDER SZÖRVÉJLÖNSZ|C1|📹|Warning: premises under surveillance.
Strictly no admittance|Belépni szigorúan tilos|SZTRIKTLI NÓ ÖDMITÖNSZ|C1|⛔|Strictly no admittance beyond this point.
Penalty for improper use|Indokolatlan használatért bírság|PENÖLTI FOR IMPROPER JÚSZ|C1|🚨|Emergency cord: penalty for improper use.
Subject to availability|A készlet erejéig|SZABDZSEKT TU ÖVÉJLÖBILITI|C1|📦|All offers are subject to availability.
Diversion|Terelőút|DÁJVÖRZSÖN|C1|↪️|Diversion: follow the yellow signs.
Alight here for the museum|Itt szálljon le a múzeumhoz|ÖLÁJT HÍR FOR DZÖ MJÚZIÖM|C1|🚏|Alight here for the museum.
Stop|Állj|SZTOP|A1|🛑|The sign says Stop.
Bus stop|Buszmegálló|BASZ SZTOP|A1|🚏|Wait at the bus stop.
Hospital|Kórház|HOSZPITL|A1|🏥|The sign says Hospital.
Danger|Veszély|DÉJNDZSER|A1|⚠️|Danger! Keep out!
Taxi|Taxi|TEKSZI|A1|🚕|Taxi rank this way.
Information|Információ|INFÖRMÉJSÖN|A1|ℹ️|Ask at Information.
Please wait here|Kérjük, itt várjon|PLÍZ VÉJT HÍR|A2|✋|Please wait here to be seated.
No mobile phones|Mobiltelefon használata tilos|NÓ MÓBÁJL FÓNZ|A2|📵|No mobile phones in the library.
Ring bell for service|Csengessen a kiszolgálásért|RING BEL FOR SZÖRVISZ|B1|🔔|Ring bell for service.
Lift out of service|A lift nem működik|LIFT AUT OV SZÖRVISZ|B1|🛗|Lift out of service. Use the stairs.
Mind your head|Vigyázz a fejedre|MÁJND JOR HED|B1|⚠️|Low ceiling. Mind your head.
Please close the gate|Kérjük, csukja be a kaput|PLÍZ KLÓZ DZÖ GÉJT|A2|🚪|Please close the gate.
Cyclists dismount|Kerékpárosok szálljanak le|SZÁJKLISZTSZ DISZMAUNT|B2|🚲|Cyclists dismount on the bridge.
No dogs allowed|Kutyát bevinni tilos|NÓ DOGZ ÖLAUD|A2|🐕|No dogs allowed in the shop.
Self-service|Önkiszolgáló|SZELF SZÖRVISZ|A2|🛒|Self-service checkout
Pedestrians only|Csak gyalogosoknak|PÖDESZTRIÖNZ ÓNLI|B1|🚶|Pedestrians only beyond this point.
Now open|Most nyitottunk|NAU ÓPÖN|A2|🎉|New café – now open!
Keep off the grass.|Fűre lépni tilos.|KÍP OF DZSÖ GRÁSZ|B1|🚫|The sign says: Keep off the grass.
Mind the gap.|Vigyázat, rés!|MÁJND DZSÖ GEP|B1|⚠️|Mind the gap between the train and the platform.
Out of order.|Nem működik.|AUT OV ORDER|A2|🚧|The lift is out of order.
`;
