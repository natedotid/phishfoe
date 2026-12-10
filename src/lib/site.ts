/** Public origin of the site, no trailing slash. The single source of truth for absolute URLs. */
export const SITE_URL = 'https://phishfoe.com';
/** Product name shown to users. */
export const SITE_NAME = 'PhishFoe';
/** Social sharing image. */
export const OG_IMAGE = `${SITE_URL}/icons/og-image.png`;

/** Absolute URL for a site path, e.g. siteUrl('/quiz') → 'https://phishfoe.com/quiz'. */
export function siteUrl(path: string): string {
	if (path === '' || path === '/') return `${SITE_URL}/`;
	return SITE_URL + (path.startsWith('/') ? path : `/${path}`);
}
