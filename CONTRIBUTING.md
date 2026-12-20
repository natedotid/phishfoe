# Contributing

PhishFoe is a small project maintained in spare time, so replies to issues and pull requests may be slow.

Issues are welcome, including corrections to the content and ideas for new quiz messages or Scamopedia articles. Open an issue before a pull request.

Run the checks before opening a pull request:

```
npm run check
npm run lint
npm run test:unit
npm run build
```

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## Content rules

Some of these are enforced by tests:

- Feedback, articles and page text use plain language, no em dashes, and no first-person words like "I", "we" or "us". Quoted scam messages are the exception.
- A scam has 2 to 4 red flags; a real message has none.
- Any claim that an organization "will never" do something must match that organization's own published guidance, with a link in the pull request.
- Message text uses timeless dates ("Tuesday", "next month"), not calendar dates.
- Bulletins summarize a public alert from an official source and link to it; suggest one in an issue.

## Privacy rules

No accounts, no new network requests, and no analytics, cookies or storage beyond what's there. If a change would alter that, discuss it in an issue first.

## Licensing

Contributions are accepted under the same licenses as the repo: MIT for code, CC BY 4.0 for content.

## Tone

Be kind in issues and reviews.
