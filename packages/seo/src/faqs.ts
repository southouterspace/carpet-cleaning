import type { Faq, SiteConfig } from "./types"

/**
 * Every FAQ on the site, grouped for the /faq page: general questions first,
 * then each service's and area's own questions, each with the page it's from.
 */
export function allFaqs(site: SiteConfig): { heading: string; path?: string; faqs: Faq[] }[] {
  const groups: { heading: string; path?: string; faqs: Faq[] }[] = [
    { heading: "General questions", faqs: site.faqs },
    ...site.services
      .filter((s) => s.faqs?.length)
      .map((s) => ({ heading: s.name, path: `/services/${s.slug}`, faqs: s.faqs! })),
    ...(site.guides ?? [])
      .filter((g) => g.faqs?.length)
      .map((g) => ({ heading: g.title, path: `/guides/${g.slug}`, faqs: g.faqs! })),
    ...(site.areas ?? [])
      .filter((a) => a.faqs?.length)
      .map((a) => ({ heading: a.name, path: `/areas/${a.slug}`, faqs: a.faqs! })),
  ]
  return groups.filter((g) => g.faqs.length)
}
