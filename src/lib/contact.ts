import { CONTACT_FORM_ENDPOINT } from './config';

export const MAX_MESSAGE_LENGTH = 5000;

export interface ContactFields {
	name: string;
	email: string;
	message: string;
	/** Honeypot: real people leave this empty. */
	gotcha: string;
}

export type ContactResult = 'sent' | 'invalid' | 'failed';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns a plain-English problem with the fields, or null when they're fine. */
export function validateContact(f: ContactFields): string | null {
	if (!f.name.trim()) return 'Please enter your name.';
	if (!EMAIL_RE.test(f.email.trim())) return 'Please enter a valid email address.';
	if (!f.message.trim()) return 'Please write a message.';
	if (f.message.length > MAX_MESSAGE_LENGTH) return `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`;
	return null;
}

/** Send the message via Formspree. Never throws. */
export async function sendContact(
	f: ContactFields,
	fetchImpl: typeof fetch = fetch,
	endpoint: string = CONTACT_FORM_ENDPOINT
): Promise<ContactResult> {
	if (!endpoint) return 'failed';
	if (validateContact(f)) return 'invalid';
	if (f.gotcha) return 'sent'; // bot: pretend it worked, send nothing
	try {
		const res = await fetchImpl(endpoint, {
			method: 'POST',
			headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
			body: JSON.stringify({ name: f.name.trim(), email: f.email.trim(), message: f.message.trim() })
		});
		return res.ok ? 'sent' : 'failed';
	} catch {
		return 'failed';
	}
}
