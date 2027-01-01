import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "Who runs Spring Texas Plumber",
  summary: "Spring Texas Plumber is a referral site for plumbing jobs in Spring and Klein, not a plumbing company. Who's behind it and where requests go.",
  updated: "2027-01-01",
  intro: [
    "Spring Texas Plumber is a referral website, run independently, for households in Spring, Klein and the neighborhoods along Cypress Creek. It is not a plumbing business and isn't licensed to do plumbing.",
    "Your request goes to an independent local plumbing company. That company, not this site, inspects the problem, sets the price and does the work.",
  ],
  sections: [
    {
      heading: "What happens next",
      paragraphs: [],
      list: [
        "The form saves your request and emails it to the person who runs the site; a copy goes to you.",
        "A person reads it, marks emergencies as urgent, and passes it to a plumbing company that serves your area.",
        "The company reaches out about a time and a price. You decide, and there's no charge for asking.",
      ],
    },
    {
      heading: "For emergencies",
      paragraphs: [
        "Nobody at this site can be sent out. If you smell gas, leave and call 911 or your gas company from outside. If sewage is backing up during a storm, stop running water in the house and keep everyone away from the drain.",
      ],
      link: { href: "/guides/sewer-backs-up-when-it-rains", text: "Why the sewer backs up when it rains" },
    },
    {
      heading: "How it's funded",
      paragraphs: [
        "Plumbing companies can pay to receive requests from this site. If you're asking for a quote, the site never charges you.",
      ],
    },
    {
      heading: "Licenses, not ratings",
      paragraphs: [
        "Plumbing in Texas must be done by or under a plumber licensed by the Texas State Board of Plumbing Examiners, so ask for the number and check it online. You won't see stars or testimonials here: the site doesn't fix anything, so read the plumber's own reviews.",
      ],
    },
    {
      heading: "Sources for the guides",
      paragraphs: [
        "Guides on freezes, storms and sewer lines are written from public sources such as the licensing board, the county and manufacturers. They weren't written or reviewed by a licensed plumber and are meant as background only.",
      ],
    },
    {
      heading: "Your details",
      paragraphs: [
        "Only the company pricing your job sees your details. Photos are deleted within 180 days, and nothing is sold.",
      ],
      link: { href: "/privacy", text: "Privacy" },
    },
    {
      heading: "Fixing mistakes",
      paragraphs: [
        "If something is off, use the form and put \"Site question\" first.",
      ],
    },
  ],
}
