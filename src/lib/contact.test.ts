import { describe, it, expect, vi } from 'vitest';
import { sendContact, validateContact, type ContactFields } from './contact';

const ok: ContactFields = { name: 'Ann', email: 'ann@example.com', message: 'Hi', gotcha: '' };
const ENDPOINT = 'https://forms.example.com/f/test';

describe('validateContact', () => {
	it('accepts complete fields', () => expect(validateContact(ok)).toBeNull());
	it('rejects a blank name', () => expect(validateContact({ ...ok, name: ' ' })).not.toBeNull());
	it('rejects a bad email', () => expect(validateContact({ ...ok, email: 'ann@' })).not.toBeNull());
	it('rejects a blank message', () => expect(validateContact({ ...ok, message: '' })).not.toBeNull());
});

describe('sendContact', () => {
	it('posts JSON to the endpoint and reports success', async () => {
		const f = vi.fn().mockResolvedValue({ ok: true });
		expect(await sendContact(ok, f as unknown as typeof fetch, ENDPOINT)).toBe('sent');
		expect(f).toHaveBeenCalledOnce();
		expect(f.mock.calls[0][0]).toBe(ENDPOINT);
		expect(JSON.parse(f.mock.calls[0][1].body)).toEqual({ name: 'Ann', email: 'ann@example.com', message: 'Hi' });
	});
	it('reports failure on a non-OK response', async () => {
		const f = vi.fn().mockResolvedValue({ ok: false });
		expect(await sendContact(ok, f as unknown as typeof fetch, ENDPOINT)).toBe('failed');
	});
	it('reports failure when the network throws', async () => {
		const f = vi.fn().mockRejectedValue(new Error('offline'));
		expect(await sendContact(ok, f as unknown as typeof fetch, ENDPOINT)).toBe('failed');
	});
	it('silently drops honeypot submissions', async () => {
		const f = vi.fn();
		expect(await sendContact({ ...ok, gotcha: 'spam' }, f as unknown as typeof fetch, ENDPOINT)).toBe('sent');
		expect(f).not.toHaveBeenCalled();
	});
	it('does not send invalid input', async () => {
		const f = vi.fn();
		expect(await sendContact({ ...ok, email: 'x' }, f as unknown as typeof fetch, ENDPOINT)).toBe('invalid');
		expect(f).not.toHaveBeenCalled();
	});
	it('fails without calling fetch when the endpoint is empty', async () => {
		const f = vi.fn();
		expect(await sendContact(ok, f as unknown as typeof fetch, '')).toBe('failed');
		expect(f).not.toHaveBeenCalled();
	});
});
