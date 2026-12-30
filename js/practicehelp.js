// Segítség nyelvtani gyakorlás közben: „Kérdezek” a tanártól az éppen megoldott feladatról, és ha valami többször nem megy,
// kedves ajánlat, hogy nézzük át újra a magyarázatot (Nyelvtan röviden, nagy tábla). Magától semmi nem indul el.
import * as store from './store.js';
import { featureOn } from './features.js';
import { cellOf, talkLine } from './data/gramsum.js';
import { noteAnswers } from './weakgrammar.js';
import { askButton, askTeacher, plainTalk } from './askteacher.js';

const LOOK_BACK = 5, MANY_WRONG = 3;       // az utolsó 5 válaszból 3 rossz (egyszerre ellenőrzött feladatsornál a fele): ajánljuk az átnézést

// a feladat a tanárnak; said: a diák válasza, üres, amíg nem válaszolt
export const taskText = ({ ask, good, said, why = '' }) => (said ? `${ask}\nA tanuló válasza: ${said}\nA helyes válasz: ${good}\n${why}` : `${ask}\nMég nem válaszolt rá.`).trim();
// kérdés egy cella magyarázatáról és az éppen megoldott feladatról. Amíg nincs válasz, a cella neve sem látszik, mert az elárulná a megoldást.
export function askAboutTask(key, task, speakers = []) {
    const entry = cellOf(key), open = !task.said;
    askTeacher({ topic: 'sum:' + key, title: entry.cell.name[0], page: plainTalk(talkLine(entry)), task: taskText(task), hidden: open, speakers, talking: speakers.length > 0, back: 'Vissza a feladathoz' });
}

// key: melyik cella magyarázza el ('' = nincs a nagy táblán); lesson: ha nincs cella, { id, title, page }: a lecke szövege
export function practiceHelp(key, lesson = null) {
    const { app, mine } = store.settingsNow(), board = key && featureOn('gramsum', store.currentUser(), app, mine) ? key : '';
    let last = [];
    return {
        button: board || key || lesson ? askButton('data-help="ask"', 'btn-outline-secondary') : '',
        ask(task) {
            if (key) askAboutTask(key, task);
            else askTeacher({ topic: 'lesson:' + lesson.id, title: lesson.title, page: lesson.page, task: taskText(task), hidden: !task.said, speakers: [], talking: false, back: 'Vissza a feladathoz' });
        },
        // egy válasz után: az ajánlat, ha már sokszor nem ment; különben üres. Ajánlat után elölről számolunk, hogy ne ismételgesse.
        offer(...answers) {
            noteAnswers(board, ...answers);
            last = [...last, ...answers].slice(-Math.max(LOOK_BACK, answers.length));
            const wrong = last.filter(good => !good).length;
            if (wrong < MANY_WRONG || wrong < last.length / 2 || !(board || lesson?.replay)) return '';
            last = [];
            const look = '<i class="fa-solid fa-chalkboard-user me-2" aria-hidden="true"></i>Nézzük át újra';
            return `<div class="at-offer" role="status"><p><b>Ez most nehezebben megy, és ezzel nincs semmi baj.</b> Nézzük át újra a magyarázatot, utána könnyebb lesz. Ha csak egy dolog nem világos, kérdezz rá.</p>
                ${board ? `<a class="btn btn-ink" href="#/summary/${board}">${look}</a>` : `<button type="button" class="btn btn-ink" data-help="replay">${look}</button>`}${this.button}</div>`;
        },
    };
}
