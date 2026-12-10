export const MOVED_PARAM = 'moved';

export function hasMovedFlag(url: URL): boolean {
	return url.searchParams.get(MOVED_PARAM) === '1';
}

/** The same path + query + hash, minus the moved flag (relative, for goto). */
export function withoutMovedFlag(url: URL): string {
	const copy = new URL(url.href);
	copy.searchParams.delete(MOVED_PARAM);
	return copy.pathname + copy.search + copy.hash;
}
