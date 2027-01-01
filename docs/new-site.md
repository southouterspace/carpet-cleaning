# Adding a site

Carpet sites copy `apps/conroe`. Sites for another trade copy the closest trade site instead (`apps/plumbing-conroe`, `apps/electric-conroe`) and name the app `<trade>-<town>` (`plumbing-willis`), with the Worker, package and D1 site id named the same. Set `trade` in `site.config.ts`; that switches the business type, the quote form's fields and the shared wording. Repair trades are phone-first: with `phoneCalls` on they lead with the call button and show a call strip above the header, and the form always offers an "Emergency" choice that shows the trade's safety steps. When you add the D1 row, set its `trade` too.

For other trades, don't state license numbers, response times, 24/7 service, warranties or prices until the renter confirms them. General, checkable facts (Texas licenses plumbers through TSBPE and electricians through TDLR) are fine.

## Carpet steps

1. Copy the reference site: `cp -r apps/conroe apps/<town>` and remove `dist`, `.astro` and `node_modules` from the copy.
2. In `apps/<town>/package.json`, rename the package to `@carpet/<town>`.
3. In `wrangler.jsonc`, set `name` to `carpet-cleaning-<town>`. That makes the site's URL `https://carpet-cleaning-<town>.southouterspace.workers.dev`.
4. In `astro.config.mjs`, set `site` to the new origin.
5. Rewrite `src/site.config.ts` for the town: id, name, url, phone (only shown once the `phoneCalls` flag is on for that site), service area, neighborhoods, theme colors, and service and FAQ copy written for that town. Don't reuse Conroe's wording; near-duplicate pages across sites hurt all of them.
6. Change the look so it reads as its own business: theme colors, `public/favicon.svg`, hero copy and section order. Site-specific markup and styles go in the app itself: `src/components/Page.astro` wraps the shared Layout and pulls in `src/styles/site.css` (fonts, radius, tints), and the app can have its own hero and local sections. See `apps/woodlands` (serif, rounded, split hero, village grid), `apps/montgomery` (brick band hero, form first, lake-house section), `apps/magnolia` (plum, steps panel hero, area chips), `apps/willis` (navy slanted hero, numbered cards), `apps/tomball` (light parchment hero, dashed cards, uppercase headings) and `apps/spring` (underlined heading, form first, services as a list) for different takes.
7. Add the site to D1 with a new migration in `apps/leads/migrations`:
   `INSERT INTO sites (id, domain, name) VALUES ('<town>', '<domain or workers.dev hostname>', '<name>');`
   Also add that hostname to the `carpet-cleaning` Turnstile widget.
8. Add `{ "path": "./apps/<town>/tsconfig.json" }` and `./apps/<town>/tsconfig.worker.json` to `references` in the root `tsconfig.json` (`bun run check` fails until you do).
9. `bun install`, `bun run check`, `bun run build`, `bun run uniqueness`, `bun run lighthouse`, then deploy the site.
10. Before launch, take the site off `DRAFT_SITES` in `scripts/uniqueness.mjs` and fix every page it reports as thin.

## Who runs this site

Every site has an `/about` page (`src/about.ts`, set as `about` in `site.config.ts`) that says plainly that the site is an independent quote-request service, not the company doing the work, how a request is handled, and that companies can pay to receive requests. Write it fresh for each site (the uniqueness check fails copies), keep names and addresses out until the owner agrees, and never claim a license, reviews or years in business.

## Service, area and guide pages

Each site keeps its longer copy in `src/content.ts`: extra `sections` for each service, extra services, `areas` (pages at `/areas/<slug>`) and `guides` (pages at `/guides/<slug>`). `/faq` collects every FAQ on the site, and `/llms-full.txt` has all of it as plain text for AI agents. The page templates live in each app (`src/pages/areas`, `src/pages/guides`, `src/pages/faq.astro`) so each site can lay them out its own way.

- Keep area pages few: two to four per site, each for a place people search by name (check Search Console's queries for the page). Don't write a page for the site's own downtown or any place whose searches are just the city-wide ones; that page competes with the home page. Google's November and December 2026 updates hit sites with one templated page per neighborhood. When a page is cut, add `/areas/<slug> / 301` to `public/_redirects` (the site Worker serves those redirects) and keep the name in `serviceArea.neighborhoods` so the home page still lists it.
- Write area pages only for places this site should own. Don't add a page for a town that has, or will get, its own site (Montgomery on the Conroe site, Magnolia, Willis and so on), so the sites don't compete with each other.
- An area's `name` should match its entry in `serviceArea.neighborhoods` (or `towns`) so the home page links to it.
- Keep facts about a neighborhood general and checkable: rough age of homes, type of housing, where it is. No invented landmarks, prices or statistics.
- Each area's local detail (a section about the homes and floors there, local questions, a link to the most related page) goes in `src/local.ts`, merged in by `withAreaDetail`. Note the source of each fact in a comment.
- Every indexable page needs enough text of its own. `bun run uniqueness` (also in CI) fails when a page shares more than 25% of its text with a page on another site, more than 55% with a page on the same site, or has less than 45% (or fewer than 120 five-word phrases) of its own. `bun run uniqueness --report` lists every page.
- A section with `requires: "<flag>"` only shows when that flag is on.

## Rules for content

- Only state what's true for the renter. No made-up reviews, ratings, years in business, certifications or addresses.
- Add `operator` (legal name, real staffed address, Google Business Profile link) only once a renter signs and confirms it.
- Prices go in `priceFrom` only when the renter commits to them.
