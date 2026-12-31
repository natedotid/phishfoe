import { HELP_STEPS } from './help';

/** Content of the one-page checklist at /checklist, written to be printed. */

export const WARNING_SIGNS: string[] = [
	"You weren't expecting to hear from them.",
	'They want it done right now, and say something bad will happen if you wait.',
	'They want to be paid by gift card, wire transfer, payment app, cryptocurrency, gold, or cash.',
	'They ask for a password, a one-time code, or your Social Security number.',
	'They tell you to keep it secret, or to stay on the phone.',
	'They tell you to move your money to keep it safe, or want to control your computer.'
];

export const BEFORE_YOU_ACT: string[] = [
	"Hang up, or leave the message alone. Don't click, reply, or pay.",
	'Call the company or person yourself. Use a number from your card, a bill, or your own contacts, never one from the message.',
	'Tell someone you trust before you send money or share anything.'
];

export const IF_IT_HAPPENED: string[] = [
	'Call your bank or card company at the number on your card. Say it is fraud and ask them to stop the payment.',
	'If you paid with a gift card, call the company that issued it. Keep the card and the receipt.',
	'Change the password on any account you shared details for, starting with your email.',
	'Report it at ReportFraud.ftc.gov.'
];

// From the help page, so the number and hours only have to be kept right in one place
export const HELPLINE = HELP_STEPS.flatMap((step) => step.links ?? []).find((link) => link.trackId === 'aarp');
