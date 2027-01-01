import type { AreaDetail } from "@carpet/seo"

/**
 * Local detail for each village and nearby town page. Every page needs text
 * no other page has (see scripts/uniqueness.mjs). Village opening years come
 * from visitthewoodlands.com/about/history and thewoodlands.com/community/history.
 */
export const areaDetail: AreaDetail = {
  "creekside-park": {
    sections: [
      {
        heading: "The newest village, in Harris County",
        paragraphs: [
          "Creekside Park opened in 2007 across Spring Creek, and it's the only village in Harris County. Its village center opened in 2015, and building continued for years after, so homes range from about 18 years old down to just finished.",
          "In the newest sections, construction dust from lots still being built keeps finding its way inside. A fine gray layer near the front door and on window sills is a sign it's reached the carpet too.",
        ],
        link: { href: "/services/carpet-cleaning", text: "Whole-home carpet cleaning" },
      },
    ],
  },
  shenandoah: {
    sections: [
      {
        heading: "A small city between two big ones",
        paragraphs: [
          "Shenandoah is a separate city of a few square miles, wedged between The Woodlands and Conroe along I-45. Its homes run from older single-story houses on quiet streets to townhomes built in the last decade, with hospitals and medical offices close by along the freeway.",
          "If you work shifts, a weekday morning or a slot right after a night shift may suit you better than a Saturday. Say which days and times work in your request.",
        ],
        link: { href: "/services/upholstery-cleaning", text: "Sofa and upholstery cleaning" },
      },
    ],
    faqs: [
      {
        q: "Do you schedule early morning cleanings in Shenandoah?",
        a: "Early slots depend on the cleaner's day. Ask for one in your request and you'll hear what's open when the price comes back.",
      },
    ],
  },
  "oak-ridge-north": {
    sections: [
      {
        heading: "Wooded lots and long-time owners",
        paragraphs: [
          "Oak Ridge North sits on the east side of I-45 across from The Woodlands, with tall pines over most of its streets. Many owners have been in the same house for decades, and some of the carpet here has been down for 20 years or more.",
          "Carpet that age usually still has a solid pad unless pets have been at it. Deep cleaning plus targeted odor work can buy it several more years.",
        ],
        link: { href: "/services/pet-stain-odor-treatment", text: "Pet stain and odor treatment" },
      },
    ],
  },
}
