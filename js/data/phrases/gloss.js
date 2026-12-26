// Egy-egy szo alapjelentese az egyenlet dobozai ala (get = jut, up = fel). A teljes jelentes a kifejezesnel van.
const Map1 = (s) => Object.fromEntries(s.trim().split(/\s*[|\n]\s*/).map(x => x.split('=')));

export const VERB_HU = Map1(`
have=van neki|do=csinál|get=jut, kerül|go=megy|make=készít|take=vesz, visz|come=jön|look=néz|give=ad|call=hív
keep=tart|put=tesz|run=fut|turn=fordul|bring=hoz|set=állít|break=tör|hold=tart|fall=esik|cut=vág
find=talál|check=ellenőriz|end=végződik|deal=foglalkozik|pick=szed|figure=kiszámol|work=dolgozik|show=mutat|hang=lóg|wake=ébred
move=mozog|grow=nő|sit=ül|back=hátrál|stick=ragad|try=próbál|stand=áll|point=mutat|hear=hall|clean=tisztít
fill=tölt|shut=csuk|slow=lassul|pay=fizet|rely=számít rá|write=ír|carry=visz|plug=dug|throw=dob|leave=hagy
drop=ejt|let=enged|hand=nyújt|watch=figyel|warm=melegít|pass=halad|dress=öltözik|blow=fúj|mix=kever|speed=siet
sell=elad|count=számol|live=él|lie=fekszik|join=csatlakozik|calm=nyugszik|use=használ|sort=rendez|split=hasít|tidy=rendez
wash=mos|eat=eszik|stay=marad|kick=rúg|sum=összegez|settle=letelepszik|speak=beszél|catch=elkap|lay=fektet|wear=visel
cheer=éljenez|switch=kapcsol|hurry=siet|opt=választ|drag=húz|think=gondol|tell=mond|jump=ugrik|shrug=vállat von|wind=teker
read=olvas|brush=kefél|see=lát|iron=vasal|mull=töpreng|rule=szabályoz
feel=érez|say=mond|save=megtakarít|spend=költ, tölt|waste=pazarol|miss=lekés|lose=elveszít|ask=kérdez, kér|solve=megold|answer=válaszol|change=változtat|log=naplóz|zip=cipzároz|gloss=fényez`);

export const SMALL_HU = Map1(`
up=fel|down=le|on=rá, tovább|off=le, el|out=ki|in=be|away=el|back=vissza|over=át|through=keresztül
for=-ért|at=-nál, rá|with=-val, -vel|from=-tól, -ről|into=bele|to=-hoz, felé|of=-ból, -ről|about=-ról|ahead=előre|forward=előre
together=össze|across=át|around=körbe|round=körbe|without=nélkül|behind=mögött|by=mellett|apart=szét|along=végig, mentén|after=után|aside=félre`);
