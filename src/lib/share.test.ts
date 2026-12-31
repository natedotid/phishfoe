import { afterEach, describe, expect, it, vi } from 'vitest';
import { sharePage, sharedLink } from './share';

const page = { title: 'Quiz', text: 'Can you tell?', path: '/quiz' };
const link = 'https://phishfoe.com/quiz?ref=shared';

function named(name: string): Error {
	const error = new Error(name);
	error.name = name;
	return error;
}

describe('sharing', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('marks shared links, including the home page', () => {
		expect(sharedLink('/quiz')).toBe(link);
		expect(sharedLink('/')).toBe('https://phishfoe.com/?ref=shared');
	});

	it("uses the device's share menu when there is one", async () => {
		const share = vi.fn().mockResolvedValue(undefined);
		vi.stubGlobal('navigator', { share });
		expect(await sharePage(page)).toBe('shared');
		expect(share).toHaveBeenCalledWith({ title: 'Quiz', text: 'Can you tell?', url: link });
	});

	it('does nothing more when the menu is closed', async () => {
		const writeText = vi.fn();
		vi.stubGlobal('navigator', { share: vi.fn().mockRejectedValue(named('AbortError')), clipboard: { writeText } });
		expect(await sharePage(page)).toBe('dismissed');
		expect(writeText).not.toHaveBeenCalled();
	});

	it('copies the link when sharing is missing or refused', async () => {
		const writeText = vi.fn().mockResolvedValue(undefined);
		vi.stubGlobal('navigator', { clipboard: { writeText } });
		expect(await sharePage(page)).toBe('copied');
		vi.stubGlobal('navigator', { share: vi.fn().mockRejectedValue(named('NotAllowedError')), clipboard: { writeText } });
		expect(await sharePage(page)).toBe('copied');
		expect(writeText).toHaveBeenCalledWith(link);
	});

	it('reports when neither works', async () => {
		vi.stubGlobal('navigator', {});
		expect(await sharePage(page)).toBe('failed');
	});
});
