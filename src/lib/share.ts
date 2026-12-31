/**
 * Sharing a page: the device's own share menu where there is one, otherwise the link is
 * copied. Shared links end in ?ref=shared, a parameter Fathom counts, so visits that come
 * from a shared link show up without identifying who shared it or who opened it.
 */

import { siteUrl } from '$lib/site';

export type ShareResult = 'shared' | 'copied' | 'dismissed' | 'failed';

export interface ShareData {
	title: string;
	text: string;
	path: string;
}

export function sharedLink(path: string): string {
	return `${siteUrl(path)}?ref=shared`;
}

export async function sharePage({ title, text, path }: ShareData): Promise<ShareResult> {
	const url = sharedLink(path);
	if (typeof navigator.share === 'function') {
		try {
			await navigator.share({ title, text, url });
			return 'shared';
		} catch (error) {
			// Closing the menu isn't a failure. Anything else falls through to copying.
			if (error instanceof Error && error.name === 'AbortError') return 'dismissed';
		}
	}
	try {
		await navigator.clipboard.writeText(url);
		return 'copied';
	} catch {
		return 'failed';
	}
}
