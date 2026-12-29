// Melyik levélfajtának van végigvezetése (LETTER_TYPES azonosítója szerint).
import { complaint } from './complaint.js';
import { help, info, booking, apply, thanks, sorry } from './formal.js';
import { invite, cancel, advice, news } from './friendly.js';
import { essay } from './genres/essay.js';
import { article } from './genres/article.js';
import { report } from './genres/report.js';
import { story } from './genres/story.js';

export const WALKS = { complaint, help, info, booking, apply, thanks, sorry, invite, cancel, advice, news, essay, article, report, story };
