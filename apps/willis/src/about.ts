import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "Who runs Willis Carpet Cleaning",
  summary: "Willis Carpet Cleaning passes quote requests to a local cleaner; it doesn't clean carpet itself. Who's behind it and how requests are handled.",
  updated: "2027-01-01",
  intro: [
    "Willis Carpet Cleaning is a website, not a cleaning outfit. It's run independently for Willis, the lake neighborhoods east of it and the country roads in between, and its only product is a better quote request.",
    "Instead of phoning several cleaners and describing your house each time, you tell this site once what needs doing. The request goes to an independent local company that cleans carpet around Willis, and that company sets the price and does the job.",
  ],
  sections: [
    {
      heading: "From form to price",
      paragraphs: [
        "Your request is saved and emailed to whoever runs the site, and a copy lands in your inbox. A person reads it, then sends it on to a cleaning company that works your side of Willis. The company contacts you, asks anything it still needs and names a price. You're free to say no. Asking is free.",
      ],
    },
    {
      heading: "How the lights stay on",
      paragraphs: [
        "Cleaning companies can pay to receive requests from this site. People asking for quotes never pay it a cent. The site is form-only for now, with no phone line, so your details reach the cleaner written down and complete.",
      ],
    },
    {
      heading: "Reviews and ratings",
      paragraphs: [
        "There aren't any on this site, on purpose. The site hasn't cleaned a single room, so any stars here would be invented. Check the reviews of the company that quotes you instead.",
      ],
    },
    {
      heading: "Sources",
      paragraphs: [
        "Guides draw on carpet makers' care instructions, public information about Willis and Lake Conroe, and everyday cleaning practice. They're general help, written for the homes here.",
      ],
    },
    {
      heading: "The price survey",
      requires: "priceRanges",
      paragraphs: [
        "Prices mentioned on the cost guide come from 54 local cleaners' websites reviewed in November 2026 (13 showed prices). Treat them as a rough market range, not an offer.",
      ],
      link: { href: "/guides/carpet-cleaning-cost-willis", text: "What carpet cleaning costs in Willis" },
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Your contact details and job notes go only to the company pricing the work. Photos stay private and are deleted after 180 days at most. Nothing gets sold.",
      ],
      link: { href: "/privacy", text: "More on privacy" },
    },
    {
      heading: "Tell us what's wrong",
      paragraphs: [
        "Seen an error? Send it through the quote form with \"Site question\" at the start of the details.",
      ],
    },
  ],
}
