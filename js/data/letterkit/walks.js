// Melyik levélfajtának van végigvezetése (LETTER_TYPES azonosítója szerint).
import { complaint } from './complaint.js';
import { help, info, booking, apply, thanks, sorry } from './formal.js';
import { invite, cancel, advice, news } from './friendly.js';

export const WALKS = { complaint, help, info, booking, apply, thanks, sorry, invite, cancel, advice, news };
