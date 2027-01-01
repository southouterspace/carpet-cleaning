import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "Who's behind this site",
  summary: "Conroe TX Electric is a request site that hands jobs to a local electrical contractor. It isn't an electrician. How it works and who pays.",
  updated: "2027-01-01",
  intro: [
    "Conroe TX Electric is a website run independently to help Conroe households reach a local electrician with a clear description of the job. The site itself isn't an electrical contractor. It holds no electrical license and sends no one to your panel.",
    "The electrician you hear from works for an independent contracting company. That company looks at the problem, prices it and does the work under its own Texas license.",
  ],
  sections: [
    {
      heading: "How a request moves",
      paragraphs: [
        "Your request is stored and emailed to the person who runs the site, and you're sent a copy. Anything marked \"Emergency\" is flagged as urgent. A person reads each one and passes it to an electrical contractor that works in Conroe, who then contacts you about timing and price. You decide whether to hire them; the quote is free.",
      ],
    },
    {
      heading: "When it's dangerous",
      paragraphs: [
        "The site can't send help. If you see sparks, smell burning, or an outlet or panel is hot, turn off the main breaker if you can do it safely and call 911. If a line is down outside, stay away from it and call 911 and the power company.",
      ],
      link: { href: "/guides/breaker-keeps-tripping", text: "Why a breaker keeps tripping" },
    },
    {
      heading: "Who pays for the site",
      paragraphs: [
        "Electrical contractors can pay to get the requests sent here. You don't pay the site anything, now or later.",
      ],
    },
    {
      heading: "Check the license yourself",
      paragraphs: [
        "Electrical work in Texas is licensed by the Texas Department of Licensing and Regulation. Ask the contractor for its TECL number and look it up on TDLR's website before work starts. This site shows no ratings because it hasn't done the work; read the contractor's own reviews.",
      ],
    },
    {
      heading: "About the guides",
      paragraphs: [
        "Guides are based on public sources such as TDLR, the utility and manufacturers' instructions, and they haven't been reviewed by a licensed electrician. They explain what might be going on; the electrician who comes out decides what's actually wrong.",
      ],
    },
    {
      heading: "Privacy",
      paragraphs: [
        "What you send goes only to the contractor pricing your job. Photos are private and deleted within 180 days. Nothing is sold.",
      ],
      link: { href: "/privacy", text: "How your details are used" },
    },
    {
      heading: "Report an error",
      paragraphs: [
        "Send it through the request form and begin with \"Site question\".",
      ],
    },
  ],
}
