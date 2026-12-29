// Rossz sorrendnel melyik magyarazat kell. A muveltetesnel a rossz sorrend tobbnyire helyes angol mondat, csak mast jelent:
// have + 3. alak + dolog = magam csinaltam; ilyenkor ezt kell elmondani, nem azt, hogy rossz a sorrend.
export const SWAPPED = {
    'swap-caus': ['have + *mit* + 3. alak', 'Így azt mondod, hogy te magad csináltad: a {have} után rögtön a harmadik alak jön. Ha mással csináltatod, helyet cserél a két szó. A dolog kerül középre: {I had my car repaired.}'],
    'swap-caus-should': ['should have + *mit* + 3. alak', 'Ez is helyes mondat, csak mást jelent. {You should have checked your car.} Neked kellett volna átnézned. {You should have your car checked.} Nézesd át mással! Ott a dolog középre kerül.'],
};
export function orderMistake(key, said, words) {
    const at = words.findIndex(w => /^(have|had|having)$/.test(w)), verb = said[at + 1];
    const moved = key.startsWith('caus') && key !== 'caus-person' && at >= 0 && said[at] === words[at] && words.indexOf(verb) > at + 1;
    const same = moved && said.filter(w => w !== verb).join() === words.filter(w => w !== verb).join();   // csak az ige csuszott elore
    if (!same) return `order-${key}`;
    return key === 'caus-should' ? 'swap-caus-should' : key === 'caus-contpres' ? 'wrong-caus-contpres' : 'swap-caus';
}
