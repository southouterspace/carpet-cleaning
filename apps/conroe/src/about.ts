import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "Who runs this site",
  summary: "Conroe TX Carpet Cleaners is an independent quote-request site, not a cleaning company. Here is who runs it and what happens to your request.",
  updated: "2027-01-01",
  intro: [
    "Conroe TX Carpet Cleaners is a small, independently run website for people in Conroe and the towns around it who want a carpet cleaning price without calling around. It is not a carpet cleaning company. Nobody who runs this site owns a truck-mounted machine or comes to your house.",
    "What the site does is take a detailed quote request, the rooms, stairs, spots, pets and timing, and put it in front of an independent local cleaning company that can price it. That company quotes you, books the visit and does the cleaning.",
  ],
  sections: [
    {
      heading: "What happens after you press send",
      paragraphs: [],
      list: [
        "Your request is saved and emailed to the person who runs this site, and you get an email copy of what you sent.",
        "A person reads it and passes it to a local cleaning company that works in your part of the Conroe area.",
        "That company gets in touch to confirm the details and give you a price. You decide whether to book; there's no obligation and no charge for asking.",
      ],
    },
    {
      heading: "How the site is paid for",
      paragraphs: [
        "You never pay this site anything. Cleaning companies can pay to receive the requests sent through it, the same way a company might pay for an ad. That is also why there is no phone number here yet: calls would have nowhere useful to go until a company answers them directly.",
      ],
    },
    {
      heading: "Why you won't see star ratings",
      paragraphs: [
        "Reviews belong to the company that did the work, and this site hasn't cleaned anyone's carpet. So there are no ratings, testimonials or \"years in business\" claims here. Ask the company that quotes you for its reviews, and check them on Google or Yelp yourself.",
      ],
    },
    {
      heading: "Where the advice and numbers come from",
      paragraphs: [
        "The guides are written from carpet and rug manufacturers' care instructions, public local sources such as city and community websites, and common practice in the trade. They are general advice, not an inspection of your home.",
      ],
    },
    {
      heading: "About the price ranges",
      requires: "priceRanges",
      paragraphs: [
        "The local price ranges come from a November 2026 look at 54 carpet cleaners' websites around Conroe and the nearby towns, 13 of which list prices. They are other companies' advertised prices, not a quote from anyone.",
      ],
      link: { href: "/guides/carpet-cleaning-cost-conroe", text: "What carpet cleaning costs in Conroe" },
    },
    {
      heading: "Your details and photos",
      paragraphs: [
        "Your name, number and job details go only to the company pricing the job. Photos you attach are kept privately for up to 180 days. Nothing is sold or used for advertising.",
      ],
      link: { href: "/privacy", text: "Privacy details" },
    },
    {
      heading: "Spotted a mistake?",
      paragraphs: [
        "Send it through the quote form and start the details box with \"Site question\". Corrections are made as soon as they're checked.",
      ],
    },
  ],
}
