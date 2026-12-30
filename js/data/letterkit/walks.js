// Végigvezetések: egy valódi vizsgafeladat megfejtése és a hozzá írt levél. Fajtánként egy fájl van a walks/ mappában.
// exam: a vizsgafeladat azonosítója; base: az alaptéma neve; optional: ezek a sorok elhagyhatók, ha kevés a szó;
// task: a feladat mondatai (két mondat helyzet, a kérés, és a négy pont); from: melyik sor melyik feladatmondatra felel;
// clues: [kérdés, melyik feladatmondat, rövid név, a válasz magyarul, ami a levélben áll, miért, [[rossz olvasat, miért nem jó]…]];
// cases: ugyanaz a levél más témával; gaps, texts: rövid szövegek, amelyekből ki kell szedni a döntő infót (gaps.js).
import { complaint } from './walks/complaint.js';
import { help } from './walks/help.js';
import { info } from './walks/info.js';
import { booking } from './walks/booking.js';
import { apply } from './walks/apply.js';
import { thanks } from './walks/thanks.js';
import { sorry } from './walks/sorry.js';
import { invite } from './walks/invite.js';
import { cancel } from './walks/cancel.js';
import { advice } from './walks/advice.js';
import { news } from './walks/news.js';
import { essay } from './walks/essay.js';
import { article } from './walks/article.js';
import { report } from './walks/report.js';
import { story } from './walks/story.js';

export const WALKS = { complaint, help, info, booking, apply, thanks, sorry, invite, cancel, advice, news, essay, article, report, story };
