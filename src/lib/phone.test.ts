import { describe, expect, it } from 'vitest';
import { displayNumber } from './phone';

describe('displayNumber', () => {
	it('formats U.S. numbers', () => {
		expect(displayNumber('+13035550172')).toBe('+1 (303) 555-0172');
	});

	it('leaves short codes, addresses and other numbers alone', () => {
		for (const sender of ['72166', 'alerts@example.com', 'Marketplace seller', '+447700900123', '+1303555']) {
			expect(displayNumber(sender)).toBe(sender);
		}
	});
});
