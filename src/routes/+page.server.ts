import { getAllBulletins, isCurrent } from '$lib/bulletins';
import type { PageServerLoad } from './$types';

// Runs at build time, so the home page gets one title instead of every bulletin
export const load: PageServerLoad = () => {
	const newest = getAllBulletins()[0];
	return { latestBulletin: newest && isCurrent(newest.published) ? newest.title : null };
};
