import { entries } from '$lib/scamopedia/entries';
import { scenarios } from '$lib/scenarios';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	scenarioCount: scenarios.length,
	articleCount: entries.length
});
