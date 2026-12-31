import { describe, expect, it } from 'vitest';
import { BEFORE_YOU_ACT, HELPLINE, IF_IT_HAPPENED, WARNING_SIGNS } from './checklist';

const text = [...WARNING_SIGNS, ...BEFORE_YOU_ACT.flatMap((s) => [s.title, s.text]), ...IF_IT_HAPPENED].join(' ');

describe('printable checklist', () => {
	it('uses the helpline from the help page', () => {
		expect(HELPLINE?.label).toMatch(/\d{3}-\d{3}-\d{4}/);
		expect(HELPLINE?.note).toBeTruthy();
	});

	it('follows the copy conventions', () => {
		expect(text).not.toContain('—');
		expect(text).not.toMatch(/\b(I|me|my|we|us|our)\b/i);
	});
});
