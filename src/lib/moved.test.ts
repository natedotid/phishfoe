import { describe, it, expect } from 'vitest';
import { hasMovedFlag, withoutMovedFlag } from './moved';

describe('moved flag', () => {
	it('detects the flag', () => expect(hasMovedFlag(new URL('https://phishfoe.com/quiz?moved=1'))).toBe(true));
	it('ignores other values', () => expect(hasMovedFlag(new URL('https://phishfoe.com/?moved=0'))).toBe(false));
	it('strips only the flag', () =>
		expect(withoutMovedFlag(new URL('https://phishfoe.com/scamopedia?category=banking&moved=1#top')))
			.toBe('/scamopedia?category=banking#top'));
	it('leaves a clean path', () => expect(withoutMovedFlag(new URL('https://phishfoe.com/?moved=1'))).toBe('/'));
});
