// localStorage for settings. A browser that blocks site storage throws on every
// access, so reads fall back to null and writes are skipped.

export function readSetting(key: string): string | null {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}

export function writeSetting(key: string, value: string): void {
	try {
		localStorage.setItem(key, value);
	} catch {
		// Storage unavailable or full: the setting lasts until the page is closed
	}
}
