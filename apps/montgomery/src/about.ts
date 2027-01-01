import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "Who's behind this site",
  summary: "Montgomery Carpet Cleaning is a quote-request site, not a cleaning business. Who runs it, who does the work and what happens to your details.",
  updated: "2027-01-01",
  intro: [
    "This site is run independently to help people in Montgomery and around the west side of Lake Conroe get carpet cleaning quotes. It is not itself a carpet cleaner. There's no crew, no van and no shop behind it.",
    "When you fill in the form, the details go to an independent local company that cleans carpet in this area. That company is the one that prices your job and, if you hire it, cleans your home.",
  ],
  sections: [
    {
      heading: "Step by step",
      paragraphs: [],
      list: [
        "You describe the job: rooms, stairs, rugs or furniture, pets, spots and when you'd like it done.",
        "The request is stored and emailed to the person who runs the site; you get a copy by email.",
        "Someone reads it and passes it to a cleaning company that covers Montgomery, including the lake communities.",
        "The company contacts you and gives you a price. Booking is your choice, and the quote is free.",
      ],
    },
    {
      heading: "Money, plainly",
      paragraphs: [
        "The site earns its keep when cleaning companies pay to receive its requests. You pay nothing to the site. There's no phone number listed yet because, for now, requests are handled in writing.",
      ],
    },
    {
      heading: "What you won't find here",
      paragraphs: [
        "Made-up reviews, star ratings, a storefront address or years-in-business claims. Those would belong to the cleaning company, not to this site. Ask whoever quotes you for references and read its reviews yourself.",
      ],
    },
    {
      heading: "The guides",
      paragraphs: [
        "The how-to and cost guides are based on manufacturers' care guidance, public information about Montgomery and the lake communities, and standard cleaning practice. They're a starting point, not a substitute for a cleaner seeing the carpet.",
      ],
    },
    {
      heading: "Where the prices come from",
      requires: "priceRanges",
      paragraphs: [
        "Price ranges quoted on this site come from the websites of 54 cleaners in the area, checked in November 2026; 13 of them list prices. They're advertised prices from other companies, shown for comparison.",
      ],
      link: { href: "/guides/carpet-cleaning-cost-montgomery", text: "Carpet cleaning cost in Montgomery" },
    },
    {
      heading: "Your information",
      paragraphs: [
        "Only the company pricing your job sees your details. Photos are kept private and deleted within 180 days. Nothing is sold or shared with advertisers.",
      ],
      link: { href: "/privacy", text: "Privacy" },
    },
    {
      heading: "Questions about the site",
      paragraphs: [
        "Use the quote form and begin the details with \"Site question\". Errors get fixed once they're confirmed.",
      ],
    },
  ],
}
