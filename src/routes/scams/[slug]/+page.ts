import { getBulletinBySlug, getBulletinSlugs } from '$lib/bulletins';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	getBulletinSlugs().map((slug) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const entry = getBulletinBySlug(params.slug!);
	return { entry };
};
