import { entries } from '$lib/scamopedia/entries';
import { getBulletinSlugs } from '$lib/bulletins';
import { SITE_URL } from '$lib/site';
import type { RequestHandler } from './$types';

interface SitemapEntry {
	path: string;
	changefreq: string;
	priority: number;
}

function buildEntries(): SitemapEntry[] {
	const staticEntries: SitemapEntry[] = [
		{ path: '/', changefreq: 'weekly', priority: 1.0 },
		{ path: '/quiz', changefreq: 'weekly', priority: 0.9 },
		{ path: '/scamopedia', changefreq: 'weekly', priority: 0.8 },
		{ path: '/scams', changefreq: 'weekly', priority: 0.8 },
		{ path: '/help', changefreq: 'monthly', priority: 0.8 },
		{ path: '/checklist', changefreq: 'monthly', priority: 0.8 },
		{ path: '/stats', changefreq: 'monthly', priority: 0.5 },
		{ path: '/settings', changefreq: 'monthly', priority: 0.3 }
	];

	const entryPages: SitemapEntry[] = entries.map((e) => ({
		path: `/scamopedia/${e.id}`,
		changefreq: 'weekly' as const,
		priority: 0.7
	}));

	const bulletinPages: SitemapEntry[] = getBulletinSlugs().map((slug) => ({
		path: `/scams/${slug}`,
		changefreq: 'weekly' as const,
		priority: 0.7
	}));

	return [...staticEntries, ...entryPages, ...bulletinPages];
}

function toXml(items: SitemapEntry[]): string {
	return items
		.map(
			(item) =>
				`  <url>
    <loc>${SITE_URL}${item.path}</loc>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority.toFixed(1)}</priority>
  </url>`
		)
		.join('\n');
}

export const prerender = true;

export const GET: RequestHandler = () => {
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${toXml(buildEntries())}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml'
		}
	});
};
