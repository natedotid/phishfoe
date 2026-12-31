import { HELP_STEPS } from './help';

/** Content of the one-page checklist at /checklist, written to be printed. */

export const WARNING_SIGNS: string[] = [
	"You weren't expecting the call, text, email, or pop-up.",
	'It has to happen right now, or something bad will happen.',
	'You are asked to pay by gift card, wire transfer, payment app, cryptocurrency, gold, or cash.',
	'You are asked for a password, a one-time code, or your Social Security number.',
	'You are told to keep it secret, or to stay on the phone.',
	'You are asked to move your money to keep it safe, or to let someone control your computer.'
];

export interface ChecklistStep {
	title: string;
	text: string;
}

export const BEFORE_YOU_ACT: ChecklistStep[] = [
	{ title: 'Stop.', text: "Hang up. Don't click, reply, or pay." },
	{ title: 'Check.', text: 'Call the company or person yourself. Use the number on your card, a bill, or your own contacts, never one from the message.' },
	{ title: 'Talk.', text: 'Tell someone you trust before you send money or share anything.' }
];

export const IF_IT_HAPPENED: string[] = [
	'Call your bank or card company at the number on your card. Say it is fraud and ask them to stop the payment.',
	'Paid with a gift card? Call the company that issued it, and keep the card and receipt.',
	'Change the password on any account you shared details for, starting with your email.',
	'Report it at ReportFraud.ftc.gov.'
];

// From the help page, so the number and hours only have to be kept right in one place
export const HELPLINE = HELP_STEPS.flatMap((step) => step.links ?? []).find((link) => link.trackId === 'aarp');
