import { entries as scamopediaEntries, categories, getEntriesByCategory } from '$lib/scamopedia/entries';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	scamopediaEntries.map((entry) => ({
		entry_id: entry.id
	}));

export const load: PageLoad = ({ params }) => {
	const entry = scamopediaEntries.find((e) => e.id === params.entry_id);
	if (!entry) {
		return { entry: null, category: null, related: [] };
	}
	const category = categories.find((c) => c.id === entry.categoryId);
	const related = getEntriesByCategory(entry.categoryId).filter((e) => e.id !== entry.id);

	return {
		entry,
		category,
		related
	};
};
