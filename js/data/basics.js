// Az alapok gyors attekintese a modszerrel, harom alkalomra osztva (#/course/basics). Annak valo, aki mar tud angolul,
// de szeretne a meglevo tudasat a helyere tenni. Az eq... azonositok az egyenlet lepesei (js/data/equation.js).
import { eqById } from './equation.js';

export const BASICS = [
    { title: '1. alkalom: az egyenlet alapja', about: 'Hol van hozzám képest, ki csinálja, tagadás, kérdés, és az -ing.', steps: ['eq1', 'eq2', 'eq3', 'eq4'] },
    { title: '2. alkalom: minden igeidő cserével', about: 'Két csere, és kész a befejezett jelen. Mire való a do, és mikor nem kell be.', steps: ['eq5', 'eq6', 'eq7', 'eq8'] },
    { title: '3. alkalom: a teljes egyenlet', about: 'would, can, must, aztán a kivételek, a szenvedő és a műveltetés.', steps: ['eq9', 'eq10', 'eqk', 'eqp', 'eqm'] },
].map(b => ({ ...b, steps: b.steps.map(eqById) }));

// a kovetkezo, meg nem kesz lepes; done(lepes) mondja meg, mi van kesz
export const nextBasics = (done) => BASICS.flatMap(b => b.steps).find(e => !done(e)) || null;
