import { describe, it, expect } from 'vitest';
import { siteUrl, SITE_URL } from './site';

describe('siteUrl', () => {
	it('uses phishfoe.com', () => expect(SITE_URL).toBe('https://phishfoe.com'));
	it('builds absolute URLs', () => expect(siteUrl('/quiz')).toBe('https://phishfoe.com/quiz'));
	it('adds a missing leading slash', () => expect(siteUrl('scams')).toBe('https://phishfoe.com/scams'));
	it('maps root to a trailing-slash origin', () => expect(siteUrl('/')).toBe('https://phishfoe.com/'));
});
