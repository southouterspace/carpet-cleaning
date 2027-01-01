import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "Who runs this site",
  summary: "Conroe TX Plumber is an independent request site, not a plumbing company. Who runs it, who does the plumbing and how your request is handled.",
  updated: "2027-01-01",
  intro: [
    "Conroe TX Plumber is an independently run website that collects plumbing requests from Conroe homeowners and passes them to a local plumbing company. It is not a plumbing company, it doesn't hold a plumbing license, and nobody from this site will come to fix a pipe.",
    "The plumber who contacts you works for an independent company. That company diagnoses the problem, gives you the price and does the work under its own license.",
  ],
  sections: [
    {
      heading: "What happens to a request",
      paragraphs: [],
      list: [
        "The form stores your request and emails it to the person who runs the site. You get a copy by email.",
        "Requests marked \"Emergency\" are flagged as urgent, then every request is read by a person and sent to a plumbing company that works in Conroe.",
        "The company contacts you about a time and a price. You choose whether to go ahead, and asking costs nothing.",
      ],
    },
    {
      heading: "If it can't wait",
      paragraphs: [
        "This site has no phone line and can't dispatch anyone. If you smell gas, leave the house and call 911 or the gas company from outside. For a burst pipe, shut off the main valve first, then send the request.",
      ],
      link: { href: "/guides/burst-pipe-what-to-do", text: "What to do when a pipe bursts" },
    },
    {
      heading: "How the site earns money",
      paragraphs: [
        "Plumbing companies can pay to receive requests from the site, the way they might pay for an ad. Homeowners never pay the site.",
      ],
    },
    {
      heading: "Licenses and reviews",
      paragraphs: [
        "In Texas, plumbing has to be done by or under a plumber licensed by the Texas State Board of Plumbing Examiners. Ask the company that quotes you for its license number and check it on the board's website. You also won't see ratings here: reviews belong to the plumber who did the job, so read that company's reviews directly.",
      ],
    },
    {
      heading: "Where the guides come from",
      paragraphs: [
        "The guides are written from public sources, such as the state licensing board, the City of Conroe and equipment makers' manuals, and they are not written or checked by a licensed plumber. Use them to understand a problem, and rely on the plumber on site for the fix.",
      ],
    },
    {
      heading: "Your details",
      paragraphs: [
        "Only the company pricing your job sees what you send. Photos are kept privately for up to 180 days, and nothing is sold.",
      ],
      link: { href: "/privacy", text: "Privacy" },
    },
    {
      heading: "Corrections",
      paragraphs: [
        "Found something wrong? Use the form and start the description with \"Site question\".",
      ],
    },
  ],
}
