import type { PageLoad } from './$types';

// ?category= is handled client-side: can't use url.searchParams with prerendering enabled
export const load: PageLoad = () => {
	return {
		categoryParam: null
	};
};
