# Per-site redesigns

Each live site gets its own art direction so the portfolio never reads as one template. The directions come from the November 2026 proposal (8 directions, local high school colors used as palettes only, never school names, mascots or logos).

How a site's redesign is built:

- It sits behind the `redesign` flag (docs/flags.md), turned on in that site's `site.config.ts` once it passes Lighthouse.
- The site-wide look lives in `apps/<site>/src/styles/redesign.css`. Every page uses the site's `Page.astro`, which passes it to `RedesignCss` in Layout's `head` slot; that inlines it only when the flag is on, after the base styles, so its `html:root` selectors win.
- Layout pieces that differ from the old home page live in `apps/<site>/src/components/redesign/`, and `index.astro` picks them with `site.flags.redesign`.
- Keep the page's `<h1>` a plain keyword line ("Carpet cleaning in <town>, TX"); a bigger display line can sit under it as a `<p>`.
- No web fonts: display faces come from system stacks (README performance rules). No paid or generated images; hero photos are the ones Justin supplied.
- When a site's redesign has been live for a while, delete its old components and the flag check for that site.

| Site | Direction | Status |
| --- | --- | --- |
| Willis | "Two sides": slab headings, purple/black/white (Willis HS colors) with a road-sign yellow fill, diptych hero split by an I-45 lane stripe, numbered steps, a not-to-scale area diagram, services as a ruled list | On |
| Conroe carpet | "Measured": condensed uppercase headings, Conroe HS black/old gold/white, 12-column hero with a tall photo and a black strip naming what the quote form asks, facts as a ruled table, numbered services on greige | On |
| Woodlands carpet | "Under the pines": book-serif headings, forest green with a deep red accent (The Woodlands HS), full-bleed photo hero with a price panel, one editorial intro paragraph, services as a ruled list, villages as a numbered contents index on green | On |
| Montgomery carpet | "Lake week": deep purple and gold, condensed uppercase headlines with a serif body, wide photo hero with a purple band, an example rental turnover week, services as a ruled list, purple header and footer | On |
| Conroe plumber | "Wayfinding": Grand Oaks HS royal blue with orange as a fill, transit-sign tiles routing each problem to its service page, an orange "turn it off first" sign, monospace labels, blue header and footer | On |
| Conroe electrician | "Panel schedule": dark navy on every page with Oak Ridge HS red and blue, a white quote form card, condensed headings and monospace labels, a schematic-grid hero, services laid out as a breaker panel | On |
| Woodlands plumber | "Field guide": College Park HS navy, silver and green on field-guide paper, serif headings, a village-by-village card of build decades, the photo as a framed plate, three drawn plates (slab leak, polybutylene, attic water heater) | On |
| Spring plumber | "Storm desk": Spring HS green and black on white, a monospace safety bar, the triage question as the headline with outlined problem options, a black desk panel, hard-outlined service cards | On |
