// Idozitett ismetles (Leitner dobozok). Jo valasz: egy dobozzal feljebb, hosszabb szunet.
// Rossz valasz: vissza az elejere, holnap ujra.

const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30, 60];

export function nextReview(box, correct) {
    const newBox = correct ? Math.min(box + 1, INTERVAL_DAYS.length - 1) : 0;
    const days = correct ? INTERVAL_DAYS[newBox] : 1;
    const due = new Date();
    due.setDate(due.getDate() + days);
    due.setHours(4, 0, 0, 0);
    return { box: newBox, due_at: due.toISOString() };
}

export function isDue(g) { return !g.due_at || new Date(g.due_at) <= new Date(); }

export function dueCount(list) { return list.filter(isDue).length; }

// "Emlekeztess": holnap reggel ujra elojon, akarhol tart
export function remindTomorrow() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(4, 0, 0, 0);
    return d.toISOString();
}

export function boxLabel(box) {
    return ['új', '1 nap', '3 nap', '1 hét', '2 hét', '1 hónap', 'megtanulva'][box] || '';
}
