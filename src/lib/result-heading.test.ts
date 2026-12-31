import { describe, expect, it } from 'vitest';
import { resultHeading } from './result-heading';

describe('resultHeading', () => {
	it('says what the message was, whatever the answer', () => {
		expect(resultHeading(true, true)).toBe('Right, this one is a scam.');
		expect(resultHeading(false, true)).toBe('Right, this one is real.');
		expect(resultHeading(true, false)).toBe('Not quite. This one is a scam.');
		expect(resultHeading(false, false)).toBe('Not quite. This one is real.');
	});
});
