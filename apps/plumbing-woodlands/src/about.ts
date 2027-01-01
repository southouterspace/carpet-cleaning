import type { About } from "@carpet/seo"

/** The /about page. Only facts that are true today; no names or addresses. */
export const about: About = {
  heading: "About this site",
  summary: "Woodlands TX Plumber sends your plumbing request to an independent local company. It's not a plumber itself. Who runs it and how it's paid for.",
  updated: "2027-01-01",
  intro: [
    "Woodlands TX Plumber is a request website for homes in The Woodlands, run independently and not by a plumbing company. The site has no plumbers, no license of its own and no service trucks.",
    "It exists so you can explain a leak, a water heater or a slow drain once, in detail, and have that land with an independent local plumbing company. The company is the one that calls you back, prices the repair and does it.",
  ],
  sections: [
    {
      heading: "After you send it",
      paragraphs: [
        "The request is saved and emailed to the person running the site, with a copy to you. Urgent requests are marked as emergencies. A person reads it and forwards it to a plumbing company covering your village, which gets in touch about a time and a price. Nothing happens without your go-ahead, and asking is free.",
      ],
    },
    {
      heading: "Don't wait on a form",
      paragraphs: [
        "This site can't dispatch a plumber. Smell gas? Get out and call 911 or the gas company from outside. Water pouring in? Shut off the main valve, often in the garage or in the box by the water meter, before anything else.",
      ],
      link: { href: "/guides/leaving-town-plumbing-checklist", text: "Leaving-town plumbing checklist" },
    },
    {
      heading: "Who pays",
      paragraphs: [
        "Local plumbing companies can pay to receive the site's requests. Homeowners pay the site nothing.",
      ],
    },
    {
      heading: "What to check",
      paragraphs: [
        "Texas plumbers are licensed by the Texas State Board of Plumbing Examiners. Get the company's license number and look it up online. There are no reviews or ratings on this site, because it doesn't do repairs; the company's own reviews are what count.",
      ],
    },
    {
      heading: "Where the information comes from",
      paragraphs: [
        "Pages about polybutylene pipe, tankless heaters and slab plumbing rely on public sources, including the licensing board, manufacturers and local utility and township information. No licensed plumber has reviewed them, so treat them as background, not a diagnosis.",
      ],
    },
    {
      heading: "Privacy",
      paragraphs: [
        "Your details reach only the company pricing the job. Photos are kept privately and deleted after 180 days at most; nothing is sold.",
      ],
      link: { href: "/privacy", text: "Privacy note" },
    },
    {
      heading: "Something wrong?",
      paragraphs: [
        "Tell us through the form, starting with \"Site question\".",
      ],
    },
  ],
}
