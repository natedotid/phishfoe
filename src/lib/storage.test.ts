import { afterEach, describe, expect, it, vi } from 'vitest';
import { readSetting, writeSetting } from './storage';

afterEach(() => vi.unstubAllGlobals());

describe('settings storage', () => {
	it('reads back what was written', () => {
		const map = new Map<string, string>();
		vi.stubGlobal('localStorage', {
			getItem: (key: string) => map.get(key) ?? null,
			setItem: (key: string, value: string) => map.set(key, value)
		});
		expect(readSetting('pflearn_theme')).toBeNull();
		writeSetting('pflearn_theme', 'dark');
		expect(readSetting('pflearn_theme')).toBe('dark');
	});

	it('never throws when the browser blocks storage', () => {
		// Blocked browsers throw on the localStorage property itself
		vi.stubGlobal('localStorage', undefined);
		expect(readSetting('pflearn_theme')).toBeNull();
		expect(() => writeSetting('pflearn_theme', 'dark')).not.toThrow();
	});
});
