// Ket szotari sor ugyanazt jelenti-e: a magyar jelentesek kozul legalabb egy kozos (a zarojeles megjegyzes nem szamit).
export const meanings = (hu) => hu.toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;/]/).map(x => x.trim()).filter(Boolean);
export const sharesMeaning = (a, b) => meanings(a.hu).some(m => meanings(b.hu).includes(m));
// "to go" -> "go", "a dog" -> "dog": igy szerepel a szo a gyakorisagi listaban
export const bareWord = (en) => en.toLowerCase().replace(/’/g, "'").replace(/^(to|an?|the) (?=[a-z'-]+$)/, '');
