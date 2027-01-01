import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "About this site",
  summary: "Woodlands Carpet Cleaning is a referral site for The Woodlands, not a cleaning crew. How quote requests are handled and how the site makes money.",
  updated: "2027-01-01",
  intro: [
    "Woodlands Carpet Cleaning is a referral website for the villages of The Woodlands and the towns next to it. It's run independently, and it doesn't employ cleaners, own equipment or send anyone to your door.",
    "Its one job is to turn a few minutes of typing into a useful quote request. You describe the rooms, rugs, stairs and any trouble spots once, and an independent cleaning company that serves The Woodlands receives it, prices it and, if you say yes, does the work.",
  ],
  sections: [
    {
      heading: "The path a request takes",
      paragraphs: [
        "Pressing send stores your request and emails it to the person who runs the site, with a copy sent back to you. It is read by a person, not sorted by software, and handed to a local company that covers your village. That company contacts you with questions and a price. Nothing is booked until you agree, and asking costs nothing.",
      ],
    },
    {
      heading: "Who pays for it",
      paragraphs: [
        "Homeowners don't. Local cleaning companies can pay to get the requests this site collects, much like paying for advertising. Until a company takes calls itself, the site has no phone line, so every request arrives in writing with the details a cleaner needs.",
      ],
    },
    {
      heading: "No borrowed reputations",
      paragraphs: [
        "You won't find reviews, star ratings or claims about how long anyone has been in business. This site hasn't done the cleaning, so it has nothing honest to rate. The company that quotes you should be able to point you to its own reviews.",
      ],
    },
    {
      heading: "How the guides are put together",
      paragraphs: [
        "Advice on rugs, fibers and cleaning methods is drawn from manufacturer care labels and guidance, industry standards and public information about the township. It's written for homes here in general and doesn't replace someone looking at your carpet.",
      ],
    },
    {
      heading: "Local prices",
      requires: "priceRanges",
      paragraphs: [
        "Price ranges on the cost guide come from a November 2026 survey of 54 local cleaners' websites, of which 13 published prices. They're what other companies advertise, not a quote.",
      ],
      link: { href: "/guides/carpet-cleaning-cost-the-woodlands", text: "Carpet cleaning cost in The Woodlands" },
    },
    {
      heading: "Privacy in one line",
      paragraphs: [
        "Your details go to the company pricing your job and nowhere else; photos are deleted within 180 days, and nothing is sold.",
      ],
      link: { href: "/privacy", text: "Read the privacy note" },
    },
    {
      heading: "Corrections",
      paragraphs: [
        "If something here is wrong or out of date, say so in the quote form and begin with \"Site question\".",
      ],
    },
  ],
}
