// Szakmák a „Mi a célod?” kérdéshez (#/start): terület, azon belül a szakma. Új szakma: egy sor ide.
// own: a szakma alapszavai a jobwords.js-ből, topics: a szótár témái, amelyekből utána tanul.
const job = (id, name, topics, own) => ({ id, name, topics: topics.split(' '), own });

export const JOB_AREAS = [
{ id: 'technical', name: 'Műszaki, gyártás', icon: 'fa-gears', jobs: [
    job('engineer', 'Mérnök, gépészmérnök', 'engineering materials maths', 'engineer'),
    job('electrical-engineer', 'Villamosmérnök', 'circuits electrician energy engineering', 'engineer'),
    job('metalworker', 'Hegesztő, lakatos, CNC-s', 'materials tools engineering', 'metalworker'),
    job('operator', 'Gépkezelő, gyári dolgozó', 'tools materials packaging', 'operator'),
    job('mechanic', 'Autószerelő', 'garage carparts automotive tools'),
    job('electrician', 'Villanyszerelő', 'electrician circuits tools homerepair'),
    job('carpenter', 'Asztalos', 'woodwork furniture tools materials'),
] },
{ id: 'building', name: 'Építőipar', icon: 'fa-trowel-bricks', jobs: [
    job('builder', 'Kőműves, építőmunkás', 'construction tools materials'),
    job('civil-engineer', 'Építőmérnök', 'construction architecture engineering', 'engineer'),
    job('architect', 'Építész, belsőépítész', 'architecture interiordesign construction'),
    job('plumber', 'Vízvezeték-szerelő', 'plumbing waterworks homerepair tools'),
    job('painter', 'Festő, burkoló', 'decorating homerepair colours tools'),
] },
{ id: 'it', name: 'Informatika', icon: 'fa-laptop-code', jobs: [
    job('developer', 'Programozó', 'itpro computer tech datascience'),
    job('sysadmin', 'Rendszergazda', 'computer itpro telecom cybersecurity'),
    job('data', 'Adatelemző', 'datascience statistics trends itpro'),
    job('webdesigner', 'Webdizájner', 'webdesign computer photography'),
    job('gamedev', 'Játékfejlesztő', 'gamedev itpro gaming'),
] },
{ id: 'health', name: 'Egészségügy, gondozás', icon: 'fa-user-nurse', jobs: [
    job('doctor', 'Orvos', 'medicine health injuries hospital illnesses'),
    job('nurse', 'Ápoló', 'nursing hospital health injuries', 'carer'),
    job('carer', 'Idősgondozó', 'nursing ageing health housework', 'carer'),
    job('dentist', 'Fogorvos, asszisztens', 'dentistry medicine health'),
    job('pharmacist', 'Gyógyszerész', 'medicines pharmacy illnesses health'),
    job('vet', 'Állatorvos', 'veterinary petcare pets animals'),
    job('psychologist', 'Pszichológus', 'psychology mentalhealth feelings'),
] },
{ id: 'food', name: 'Vendéglátás, turizmus', icon: 'fa-utensils', jobs: [
    job('cook', 'Szakács', 'kitchen culinary recipe food'),
    job('waiter', 'Pincér, pultos', 'restaurant hospitality food cafes cocktails tipping'),
    job('receptionist', 'Szállodai recepciós', 'hotel hospitality booking travel'),
    job('baker', 'Pék, cukrász', 'baking bread desserts recipe'),
    job('barista', 'Barista', 'coffee cafes breakfast food'),
    job('guide', 'Idegenvezető', 'tourism sightseeing hungary museum'),
] },
{ id: 'sales', name: 'Kereskedelem, ügyfelek', icon: 'fa-cart-shopping', jobs: [
    job('shop', 'Bolti eladó', 'shopping retail payments returns discounts'),
    job('salesman', 'Értékesítő, üzletkötő', 'business negotiation marketing'),
    job('marketer', 'Marketinges', 'marketing advertising social business'),
    job('customer-service', 'Ügyfélszolgálatos', 'customerservice phonecalls returns business'),
    job('estate-agent', 'Ingatlanos', 'realestate mortgage home'),
] },
{ id: 'office', name: 'Iroda, pénzügy, jog', icon: 'fa-briefcase', jobs: [
    job('office', 'Irodai munkatárs', 'office worklife phonecalls videocalls'),
    job('accountant', 'Könyvelő', 'accounting tax money finance'),
    job('banker', 'Banki, pénzügyi dolgozó', 'finance money loans economics'),
    job('hr', 'HR-es', 'hr worklife salary jobhunting'),
    job('manager', 'Vezető, projektmenedzser', 'business projectmgmt leadership worklife'),
    job('lawyer', 'Jogász', 'law lawyers crime courtroom'),
] },
{ id: 'transport', name: 'Szállítás, raktár', icon: 'fa-truck', jobs: [
    job('warehouse', 'Raktáros', 'logistics packaging tools', 'warehouse'),
    job('driver', 'Sofőr, kamionos', 'driving traffic breakdown border', 'driver'),
    job('logistics', 'Logisztikus', 'logistics business trade', 'warehouse'),
    job('flight', 'Légiutas-kísérő, reptéri dolgozó', 'aviation airport travel'),
] },
{ id: 'service', name: 'Szolgáltatás', icon: 'fa-scissors', jobs: [
    job('tailor', 'Szabó, varró', 'sewing clothesparts fabrics clothes', 'tailor'),
    job('hairdresser', 'Fodrász', 'beauty colours smalltalk', 'hairdresser'),
    job('beautician', 'Kozmetikus', 'skincare beauty toiletries'),
    job('cleaner', 'Takarító, szobalány', 'housework cleaning toiletries', 'cleaner'),
    job('security', 'Biztonsági őr', 'crime emergency publicjobs', 'security'),
    job('police', 'Rendőr, tűzoltó', 'police crime emergency firefighting'),
    job('photographer', 'Fotós', 'photography colours arts'),
] },
{ id: 'teaching', name: 'Oktatás, gyerekek', icon: 'fa-chalkboard-user', jobs: [
    job('teacher', 'Tanár', 'school education teachers grades'),
    job('nursery', 'Óvodapedagógus', 'kindergarten kids toys toddlers'),
    job('babysitter', 'Bébiszitter', 'parenting baby kids bedtime'),
] },
{ id: 'outdoor', name: 'Mezőgazdaság, kert', icon: 'fa-seedling', jobs: [
    job('farmer', 'Gazdálkodó', 'farm agriculture farmanimals'),
    job('gardener', 'Kertész', 'garden gardening gardentools flowers'),
    job('winemaker', 'Borász', 'winemaking wine farm'),
    job('forester', 'Erdész', 'forestry trees nature'),
] },
];
// akinek a szakmája nincs a listában
export const ANY_JOB = job('any', 'Munka', 'work worklife office jobverbs');

const all = JOB_AREAS.flatMap(a => a.jobs);
export const jobById = (id) => all.find(j => j.id === id) || ANY_JOB;
const flat = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// keresés a szakma nevében, ékezet nélkül is
export const findJobs = (text) => { const q = flat(text.trim()); return q.length < 2 ? [] : all.filter(j => flat(j.name).split(/[ ,-]+/).some(part => part.startsWith(q)) || flat(j.name).includes(q)); };
