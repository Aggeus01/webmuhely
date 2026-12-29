// Az igeidők egyenlete: [ige alakja a mondatban, magyarul] idő (mögöttem, nálam, előttem) és mód szerint.
export const EGYENLET = {
    egyszeru: [[['cooked'], 'Vacsorát főztem.'], [['cook'], 'Vacsorát főzök.'], [['will', 'cook'], 'Vacsorát fogok főzni.']],
    folyamat: [[['was', 'cooking'], 'Éppen a vacsorát főztem.'], [['am', 'cooking'], 'Éppen a vacsorát főzöm.'], [['will be', 'cooking'], 'Éppen a vacsorát fogom főzni.']],
    kesz: [[['had', 'cooked'], 'Addigra megfőztem a vacsorát.'], [['have', 'cooked'], 'Megfőztem a vacsorát, kész van.'], [['will have', 'cooked'], 'Addigra megfőzöm a vacsorát.']],
};
// [magyar mondat, jó megoldások, a kirakható szavak]
export const MONDATOK = [
    ['Tegnap vacsorát főztem.', ['I cooked dinner yesterday', 'yesterday I cooked dinner'], 'I cooked dinner yesterday cook will'],
    ['Éppen a vacsorát főzöm.', ['I am cooking dinner'], 'I am cooking dinner cooked was'],
    ['Már megfőztem a vacsorát, kész van.', ['I have cooked dinner'], 'I have cooked dinner am cooking'],
    ['Holnap vacsorát fogok főzni.', ['I will cook dinner tomorrow', 'tomorrow I will cook dinner'], 'I will cook dinner tomorrow cooked was'],
    ['Éppen főztem, amikor hívtál.', ['I was cooking when you called', 'when you called I was cooking'], 'I was cooking when you called am'],
];
