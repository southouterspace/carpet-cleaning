# Local service sites (rank-and-rent)

A monorepo of standalone local service websites, one per trade and town, built to rank in local search, read cleanly to AI agents, and turn visits into calls and quote requests. Each site is rented to a local business (rank-and-rent).

It started with carpet cleaning, which is why the repo, package scope (`@carpet/*`) and lead Worker (`carpet-cleaning-leads`) carry that name. Renaming them would touch every import and the live Workers for no visitor-facing gain, so they stay. Sites now cover five trades, set by `trade` in each `site.config.ts`: `carpet` (the default), `plumbing`, `electrical`, `hvac` and `garage-door`. The trade picks the schema.org business type, the quote-form fields, how the pro is named in shared copy and whether the site is phone-first (`packages/seo/src/trades.ts`).

Everything runs on Cloudflare: each site is a static Astro build served by Workers static assets, and one shared Worker takes quote requests and stores them in D1.

## Layout

```
apps/
  conroe/        Conroe site (the reference site): conroetxcarpetcleaners.com
  woodlands/     The Woodlands site: woodlandscarpetcleaning.com
  montgomery/    Montgomery site: montgomerycarpetcleaning.com
  magnolia/      Magnolia site: magnoliatxcarpetcleaning.com
  willis/        Willis site: williscarpetcleaning.com
  tomball/       Tomball site: tomballtxcarpetcleaning.com
  spring/        Spring site: springtxcarpetcleaners.com
  plumbing-conroe/     Conroe plumber: conroetxplumber.com
  electric-conroe/     Conroe electrician: conroetxelectric.com
  plumbing-woodlands/  The Woodlands plumber: woodlandstxplumber.com
  plumbing-spring/     Spring plumber: springtexasplumber.com
  hvac-conroe/         Conroe AC repair: conroetxac.com
  electric-woodlands/  The Woodlands electrician: woodlandstxelectrician.com
  electric-spring/     Spring electrician: springtxelectric.com
  plumbing-magnolia/   Magnolia plumber: magnoliatxplumbing.com
  plumbing-montgomery/ Montgomery plumber: montgomerytxplumber.com
  plumbing-willis/     Willis plumber: willisplumber.com
  garage-conroe/       Conroe garage door repair: conroetxgaragedoor.com
  leads/         Shared lead Worker: validates, stores in D1, emails the renter
  schedule/      Cleaner scheduling app (Worker + D1). Not deployed yet; see its README
packages/
  seo/           SiteConfig type, JSON-LD builders, llms.txt and robots.txt
  ui/            Shared Astro components: layout, hero, services, quote form, FAQ
```

Each site's content lives in one file, `apps/<site>/src/site.config.ts`. Pages, structured data, `llms.txt` and the sitemap are all generated from it.

## How a lead flows

1. A visitor submits the quote form: contact details plus the trade's details (rooms, stairs and pets for carpet; property, year built and urgency for repair trades), so the pro can price or plan the job before calling back. Picking "Emergency" flags the lead email as URGENT and shows the trade's safety steps. Sites are form-only for now; the phone number shows only when a site turns on the `phoneCalls` flag (docs/flags.md), for when a renter's forwarding number rings them directly.
2. The form posts same-origin to `/api/lead`. The site's tiny edge Worker (`apps/<site>/worker.ts`) hands `/api/*` to the `carpet-cleaning-leads` Worker through a service binding; every other request is served straight from static assets.
3. `carpet-cleaning-leads` checks the honeypot and Turnstile, saves the lead in D1, and emails the renter and you through Cloudflare Email Service.
4. Without JavaScript the form still works: the Worker redirects to `/thanks`.

## Commands

```bash
bun install
bun run dev          # all apps
bun run build        # build every site
bun run check        # bun check: every app, worker and package, .astro files included (about 1s)
bun run test         # every unit test, in random order
bun run lint         # bun lint; --max-warnings only goes down (fix one, lower it)
bun run lighthouse   # Lighthouse on every built site, fails below 100 in any category (add site names to run fewer)
bun run uniqueness   # fails when pages copy each other (run after build)
```

Run one site and the lead Worker together, with a local D1:

```bash
cd apps/leads && bunx wrangler d1 migrations apply carpet-cleaning-leads --local
cd ../conroe && bun run build && bunx wrangler dev -c wrangler.jsonc -c ../leads/wrangler.jsonc --persist-to ../leads/.wrangler/state
```

## Performance rules

These keep every page at 100 in Lighthouse and pass Core Web Vitals:

- No web fonts (system font stack), no images above the fold unless sized and optimized through `astro:assets`.
- CSS is inlined (`build.inlineStylesheets: "always"`); no stylesheet requests.
- No client JS except the quote form's small inline script. Turnstile loads only after the visitor touches the form.
- No third-party tags (analytics, chat widgets, pixels) without measuring them first. Use Cloudflare Web Analytics if needed.
- CI runs Lighthouse against every built site on every PR (3 runs per page, median run must score 100; see scripts/lighthouse.mjs).

Git hooks (installed by `bun install`): pre-commit lints staged files, pre-push runs `bun run check` and the tests your changes reach. Both take under 2s.

## How we work

Trunk-based: small branches merge to `main` fast, `main` deploys, and unfinished work ships dark behind feature flags. See [docs/flags.md](docs/flags.md).

## Adding a site

See [docs/new-site.md](docs/new-site.md).

## First deploy

The D1 database (`carpet-cleaning-leads`) and a Turnstile widget already exist in the admin Cloudflare account.

1. `cd apps/leads && bun run db:migrate`
2. Onboard each site's domain to Email Sending (`bunx wrangler email sending enable <domain>`). Leads and customer confirmations go out as `quotes@<site domain>`. Set your inbox with `bunx wrangler secret put OWNER_EMAIL` in `apps/leads`.
3. Add the site's hostname to the `carpet-cleaning` Turnstile widget. Put the site key in `site.config.ts` and run `bunx wrangler secret put TURNSTILE_SECRET` in `apps/leads`.
4. `bun run deploy` deploys the lead Worker, then every site.

Each site is served on its own domain (a zone in the admin account) through a custom-domain route in its `wrangler.jsonc`, with `workers_dev` off. `www` redirects to the apex with a zone redirect rule. A new site can start on workers.dev (`carpet-cleaning-<city>.southouterspace.workers.dev`) until its domain is ready. To move it, add the custom-domain route, update `site` and `url`, and update the `sites.domain` row in D1 with a migration.

After the first manual deploy works, set the repository variable `DEPLOY_ENABLED=true` and the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets so every push to `main` deploys.
