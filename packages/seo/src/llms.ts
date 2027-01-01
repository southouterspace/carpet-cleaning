import { allFaqs } from "./faqs"
import { answerOf, visibleFacts, visibleSections } from "./sections"
import type { Section, SiteConfig, Table } from "./types"

/**
 * Builds /llms.txt: a plain summary AI agents can read to answer
 * "who does <trade> in <city>" and to find the right page or phone number.
 * Format follows https://llmstxt.org (H1, blockquote summary, link sections).
 */
export function buildLlmsTxt(site: SiteConfig): string {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.tagline}`,
    "",
    `- Serves: ${site.serviceArea.towns.join(", ")}, ${site.region}`,
  ]
  if (site.flags.phoneCalls && site.phone) lines.push(`- Phone: ${site.phone}`)
  if (site.serviceArea.zips.length) {
    lines.push(`- ZIP codes: ${site.serviceArea.zips.join(", ")}`)
  }
  if (site.hours.length) lines.push(`- Hours: ${site.hours.join("; ")}`)
  if (site.priceFrom) {
    lines.push(`- Pricing: from $${site.priceFrom.amount} (${site.priceFrom.unit})`)
  }
  for (const f of visibleFacts(site)) lines.push(`- ${f.label}: ${f.value}`)
  lines.push(`- Free quote: ${site.url}/#quote`)
  if (site.updated) lines.push(`- Last updated: ${site.updated}`)
  lines.push("", "## Services", "")
  for (const s of site.services) {
    lines.push(`- [${s.name}](${site.url}/services/${s.slug}): ${s.summary}`)
  }
  if (site.areas?.length) {
    lines.push("", "## Areas", "")
    for (const a of site.areas) lines.push(`- [${a.name}](${site.url}/areas/${a.slug}): ${a.summary}`)
  }
  if (site.guides?.length) {
    lines.push("", "## Guides", "")
    for (const g of site.guides) lines.push(`- [${g.title}](${site.url}/guides/${g.slug}): ${g.summary}`)
  }
  if (site.faqs.length) {
    lines.push("", "## Common questions", "")
    for (const f of site.faqs) lines.push(`- **${f.q}** ${f.a}`)
  }
  lines.push(
    "",
    "## Optional",
    "",
    ...(site.about ? [`- [${site.about.heading}](${site.url}/about): ${site.about.summary}`] : []),
    `- [All questions and answers](${site.url}/faq): every FAQ on the site in one page`,
    `- [Full text](${site.url}/llms-full.txt): every service, area and guide page as plain text`
  )
  return lines.join("\n") + "\n"
}

const sectionText = (site: SiteConfig, sections?: Section[]) =>
  visibleSections(site, sections).flatMap((sec) => [
    `### ${sec.heading}`,
    "",
    ...sec.paragraphs.flatMap((p) => [p, ""]),
    ...(sec.list?.length ? [...sec.list.map((l) => `- ${l}`), ""] : []),
    ...(sec.table ? tableText(sec.table) : []),
  ])

const cell = (c: string) => c.replace(/\|/g, "\\|")

/** A Markdown table with its caption in bold above it. */
const tableText = (t: Table) => [
  `**${t.caption}**`,
  "",
  `| ${t.columns.map(cell).join(" | ")} |`,
  `| ${t.columns.map(() => "---").join(" | ")} |`,
  ...t.rows.map((r) => `| ${r.map(cell).join(" | ")} |`),
  "",
]

const faqText = (faqs?: { q: string; a: string }[]) =>
  faqs?.length ? ["### Questions", "", ...faqs.flatMap((f) => [`**${f.q}** ${f.a}`, ""])] : []

const shortAnswer = (site: SiteConfig, item: { answer?: string; pricedAnswer?: string }) => {
  const a = answerOf(site, item)
  return a ? [`**Short answer:** ${a}`, ""] : []
}

type PageItem = { answer?: string; pricedAnswer?: string; sections?: Section[]; faqs?: { q: string; a: string }[] }

/** One service, area or guide as Markdown, starting at `level` ("#" for its own page, "##" inside llms-full.txt). */
function itemMarkdown(site: SiteConfig, level: string, title: string, url: string, body: string[], item: PageItem, reviewed?: string): string[] {
  return [
    `${level} ${title}`,
    "",
    `URL: ${url}`,
    ...(reviewed ? [`Last reviewed: ${reviewed}`] : []),
    "",
    ...shortAnswer(site, item),
    ...body.flatMap((p) => [p, ""]),
    ...sectionText(site, item.sections),
    ...faqText(item.faqs),
  ]
}

const tidy = (lines: string[]) => lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n"

/**
 * Builds /llms-full.txt: the whole site as one Markdown file, so an AI agent
 * can answer from the content without crawling every page.
 */
export function buildLlmsFullTxt(site: SiteConfig): string {
  const out: string[] = [buildLlmsTxt(site).trimEnd(), "", "# Services", ""]
  for (const s of site.services) {
    out.push(...itemMarkdown(site, "##", s.name, `${site.url}/services/${s.slug}`, s.body, s))
  }
  if (site.areas?.length) {
    out.push("# Areas", "")
    for (const a of site.areas) out.push(...itemMarkdown(site, "##", a.name, `${site.url}/areas/${a.slug}`, a.intro, a))
  }
  if (site.guides?.length) {
    out.push("# Guides", "")
    for (const g of site.guides) {
      out.push(...itemMarkdown(site, "##", g.title, `${site.url}/guides/${g.slug}`, g.intro, g, g.updated))
    }
  }
  if (site.about) {
    out.push("# About", "")
    out.push(...itemMarkdown(site, "##", site.about.heading, `${site.url}/about`, site.about.intro, site.about, site.about.updated))
  }
  return tidy(out)
}

/**
 * A Markdown copy of every page, keyed by the page's path without an
 * extension ("index" for the home page). Each is written to `<path>.md`, and
 * the site Worker serves it to clients that send `Accept: text/markdown`.
 */
export function buildPageMarkdown(site: SiteConfig): Record<string, string> {
  const pages: Record<string, string> = { index: buildLlmsTxt(site) }
  for (const s of site.services) {
    pages[`services/${s.slug}`] = tidy(itemMarkdown(site, "#", s.name, `${site.url}/services/${s.slug}`, s.body, s))
  }
  for (const a of site.areas ?? []) {
    pages[`areas/${a.slug}`] = tidy(itemMarkdown(site, "#", a.name, `${site.url}/areas/${a.slug}`, a.intro, a))
  }
  for (const g of site.guides ?? []) {
    pages[`guides/${g.slug}`] = tidy(itemMarkdown(site, "#", g.title, `${site.url}/guides/${g.slug}`, g.intro, g, g.updated))
  }
  if (site.about) {
    const a = site.about
    pages.about = tidy(itemMarkdown(site, "#", a.heading, `${site.url}/about`, a.intro, a, a.updated))
  }
  pages.faq = tidy([
    `# Questions and answers: ${site.name}`,
    "",
    `URL: ${site.url}/faq`,
    "",
    ...allFaqs(site).flatMap((group) => [
      `## ${group.heading}`,
      "",
      ...(group.path ? [`Page: ${site.url}${group.path}`, ""] : []),
      ...group.faqs.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
    ]),
  ])
  return pages
}

/**
 * Search and AI crawlers named outright, so a stricter default added later
 * (or a host that blocks unknown bots) can't quietly shut them out. A named
 * group replaces the * group for that bot, so each one repeats the rules.
 */
export const AI_CRAWLERS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
  "CCBot",
]

/** robots.txt that welcomes search and AI crawlers and points at the sitemap. */
export function buildRobotsTxt(site: SiteConfig): string {
  // Content Signals (contentsignals.org): search indexing, answering from the
  // page and model training are all welcome, so the sites can be found and cited.
  const rules = ["Content-Signal: search=yes, ai-input=yes, ai-train=yes", "Allow: /", "Disallow: /thanks"]
  return [
    "# Search engines and AI assistants are welcome to read and cite this site.",
    ...AI_CRAWLERS.map((bot) => `User-agent: ${bot}`),
    ...rules,
    "",
    "User-agent: *",
    ...rules,
    "",
    `Sitemap: ${site.url}/sitemap-index.xml`,
    "",
  ].join("\n")
}
