import type { SiteConfig } from "./types"

export type { About, Area, Fact, Faq, Guide, GuideDataset, Section, Service, SiteConfig, Table } from "./types"
export {
  areaService,
  article,
  breadcrumbs,
  dataset,
  place,
  faqPage,
  graph,
  howTos,
  localBusiness,
  pageGraph,
  webPage,
  service,
  website,
} from "./jsonld"
export { answerOf, formatDate, updatedOf, visibleFacts, visibleSections, withAnswers } from "./sections"
export { DESCRIPTION_MAX, TITLE_MAX, metaDescription, metaTitle, withAreaDetail, type AreaDetail } from "./meta"
export { AI_CRAWLERS, buildLlmsFullTxt, buildLlmsTxt, buildPageMarkdown, buildRobotsTxt } from "./llms"
export { allFaqs } from "./faqs"
export {
  BUILT_CHOICES,
  PROPERTY_CHOICES,
  TRADES,
  tradeOf,
  type QuoteField,
  type Trade,
  type TradeInfo,
} from "./trades"
export { FLAG_DEFAULTS, flagEnvName, resolveFlags, type FlagName, type Flags } from "./flags"

/** The number to show and call, or undefined when calls are off or no number is set. */
export function callNumber(site: SiteConfig): string | undefined {
  return site.flags.phoneCalls && site.phone ? site.phone : undefined
}

/** Formats "+19365550100" as "(936) 555-0100" for display. */
export function formatPhone(e164: string): string {
  const d = e164.replace(/\D/g, "").replace(/^1/, "")
  if (d.length !== 10) return e164
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}
