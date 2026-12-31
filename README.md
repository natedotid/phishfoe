# PhishFoe

PhishFoe is a free way to practice spotting phishing and scam messages, at [phishfoe.com](https://phishfoe.com). There's no account, and your progress stays on your device.

## What's in it

- The quiz: 186 realistic emails, texts, calls, social media messages and web pages, a mix of scams and real messages, with feedback on every answer. Rounds are ten questions, or five on a single topic.
- The Scamopedia: 43 articles in 14 categories, each with the red flags, examples, and what to do, plus a search box.
- The Bulletins: summaries of current scam alerts from official sources, each linking to the original alert.
- The "Think you've been scammed?" guide: what to do after a scam, from stopping a payment to reporting it.
- A one-page checklist to print.
- Stats: your quiz accuracy and the scam categories you missed, with links to the matching Scamopedia articles.

## Privacy

- It's a static site. There are no accounts and no server-side code.
- Quiz progress is stored in the browser's IndexedDB, and settings in localStorage. Neither leaves the device. Resetting progress on the Stats page deletes it.
- Analytics: Fathom (cookieless page views and named actions, no personal data) is included only when `VITE_FATHOM_SITE_ID` is set at build time.
- The contact form sends the name, email and message to Formspree, only when someone sends it, and only appears when `VITE_CONTACT_FORM_ENDPOINT` is set at build time.

## Running locally

Install the Node version from `.nvmrc`, then:

```
npm ci
npm run dev
```

The dev server is at http://localhost:5173.

`npm run build` writes the static site to `build/`. `npm run preview` serves SvelteKit's output before the post-build steps run, so to test the final files, serve `build/` with any static file server.

## Checks

```
npm run check
npm run lint
npm run test:unit
npm run build
```

CI runs the same four commands on every push and pull request.

## How the build works

`vite.config.ts` runs three post-build steps after the static site is generated:

1. Service worker versioning: the cache name in `build/sw.js` is replaced with a timestamped value. Every deploy produces a new service worker, so users rebuild their cache instead of serving stale pages.
2. Absolute asset paths: relative `_app/` paths in the prerendered HTML are rewritten to absolute paths, and the dehydrated `base` on nested pages (for example `/scamopedia/<entry>`) is pinned to an empty string. SvelteKit emits a location-dependent expression there, which breaks client-side route matching on trailing-slash URLs.
3. Directory restructure: each flat `page.html` becomes `page/index.html`, so hosts that map one directory per URL can serve route-specific HTML when a visitor opens the URL directly.

## Deploying

Any static host can serve `build/`, as long as it maps an extensionless URL like `/quiz` to `/quiz/index.html` and serves `/404.html` with status 404 for unknown paths.

For S3 + CloudFront:

1. Create a private bucket and a CloudFront distribution with origin access control to it.
2. Add `cloudfront-func.js` as a viewer-request function on the `cloudfront-js-1.0` runtime (ES5 only). It maps extensionless URLs to `index.html`, and it also redirects a former hostname and the `www` hostname to `phishfoe.com`; remove or change that branch for your own deployment. For the `www` redirect, add `www.phishfoe.com` to the distribution's alternate domain names and its certificate.
3. Set custom error responses for 403 and 404 to serve `/404.html` with status code 404, so an unknown address shows the "Page not found" page. S3 answers 403 for a missing file when the bucket is private, so both are needed.
4. Copy `deploy.env.example` to `deploy.env` and fill in your bucket name and distribution ID, plus the build-time values you want (Fathom site ID, contact form endpoint).
5. Run `./deploy.sh`. It builds, syncs `build/` to the bucket, sets the cache headers below, and invalidates the distribution.

The cache headers matter: browsers and in-app web views fetch fresh CSS and HTML only when the headers tell them to. `deploy.sh` sets `public, max-age=31536000, immutable` on content-hashed `_app/immutable/*` files and `max-age=0, must-revalidate` on everything else.

Deploying needs `s3:ListBucket`, `s3:PutObject` and `s3:DeleteObject` on the bucket, and `cloudfront:CreateInvalidation` on the distribution.

### Security headers

phishfoe.com uses AWS's managed `SecurityHeadersPolicy`, attached to the CloudFront distribution's default behavior. It sends:

| Header | Value |
|--------|-------|
| `Strict-Transport-Security` | `max-age=31536000` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `SAMEORIGIN` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-XSS-Protection` | `1; mode=block` |

The Content-Security-Policy is set by a `<meta>` tag in `src/app.html`, so it applies wherever the site is hosted. It allows inline scripts because SvelteKit starts each prerendered page with an inline script, and the post-build steps in `vite.config.ts` edit those scripts, so hashes computed at build time wouldn't match. If you use a different analytics provider or contact form service, change the Fathom and Formspree hosts in that tag and in `src/lib/csp.test.ts`.

On your own deployment you can use the managed policy too, or a custom response headers policy if your CloudFront plan allows one. A custom policy can also send `Permissions-Policy` and `frame-ancestors`, which a `<meta>` tag can't.

## Project layout

- `src/routes/`: one folder per URL (home, quiz, scamopedia, scams, help, stats, settings), plus the sitemap.
- `src/lib/`: the app logic. `scenarios/`, `scamopedia/` and `bulletins/` are plain TypeScript data; `db/` wraps IndexedDB; `ui/` holds the Svelte components; `help.ts`, `contact.ts`, `config.ts` and `site.ts` are small single-purpose modules.
- Pure logic lives in `src/lib/`, with co-located tests.
- `src/styles/`: design tokens and global styles.
- `public/`: the service worker, icons, manifest, and other files copied to the build as-is.
- `vite.config.ts`: the SvelteKit configuration plus the three post-build steps.
- `cloudfront-func.js`: the CloudFront viewer-request function; it runs on AWS, not in the build.

## Contributing and security

Read `CONTRIBUTING.md` before opening an issue or pull request, and `SECURITY.md` if you think you've found a vulnerability.

## License

The code is under the MIT License (see `LICENSE`). The written content (the quiz messages and their feedback in `src/lib/scenarios/`, the Scamopedia articles and categories in `src/lib/scamopedia/`, the bulletins in `src/lib/bulletins/` and the help guide in `src/lib/help.ts`) is under the Creative Commons Attribution 4.0 International license (see `LICENSE-CONTENT.txt`). If you reuse it, credit "PhishFoe (phishfoe.com)" and link to the source.

Bulletins summarize the public alert each one links to. Most come from U.S. government agencies, whose work is in the public domain. Wording drawn from other publishers, such as AARP or the Better Business Bureau, remains theirs and isn't covered by this license.

Company and agency names in the quiz show what impersonation looks like. They belong to their owners, and PhishFoe isn't affiliated with any of them. The PhishFoe name and logo aren't covered by either license.

Icons are from [Lucide](https://lucide.dev), under the ISC License.
