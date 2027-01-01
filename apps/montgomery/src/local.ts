import type { AreaDetail } from "@carpet/seo"

/**
 * Local detail for each Montgomery-area page. Every page needs text no other
 * page has (see scripts/uniqueness.mjs). Sources: lakeconroe.com/about-lake-conroe
 * (town history, lake), sjpjgroup.com/lake-conroe-living-willis-montgomery (Bentwater).
 */
export const areaDetail: AreaDetail = {
  "walden-on-lake-conroe": {
    sections: [
      {
        heading: "One of the lake's first communities",
        paragraphs: [
          "Walden dates to the 1970s, when Lake Conroe was new, and it was one of the oldest communities on its shore. That makes many of its homes and condos 40 or more years old, with carpet and furniture that have been through a lot of summers.",
          "Older condos often have carpet in bedrooms over a concrete slab. Moisture from the slab plus the lake air can keep a faint musty smell in the pad, and that's worth mentioning when you ask for a price.",
        ],
        link: { href: "/services/lake-house-rental-cleaning", text: "Lake house and rental cleaning" },
      },
    ],
  },
  bentwater: {
    sections: [
      {
        heading: "About 1,400 gated acres on the west shore",
        paragraphs: [
          "Bentwater covers roughly 1,400 acres on the Montgomery side of the lake, and its property owners association dates to 1987. Golf, waterfront and wooded lots mean a mix of large family homes and lock-and-leave weekend houses. Larger homes often have finishes worth naming in a quote request:",
        ],
        list: [
          "Light-colored wool or wool-blend carpet in formal rooms",
          "Silk or viscose rugs, which water can damage",
          "Performance fabric and leather on outdoor-facing furniture",
          "Several staircases in two- and three-story homes",
        ],
        link: { href: "/services/upholstery-cleaning", text: "Upholstery cleaning by fabric code" },
      },
    ],
    faqs: [
      {
        q: "Can viscose or silk rugs be cleaned?",
        a: "Yes, but carefully. Viscose loses its shine and can brown if it gets too wet, so it's cleaned with very little water or taken off-site. Say what the label says in your request.",
      },
    ],
  },
  woodforest: {
    sections: [
      {
        heading: "Older phases and newer streets",
        paragraphs: [
          "Woodforest was built in phases south of downtown Montgomery, around its own golf course. The first phases are old enough that their carpet has seen a full round of kids and pets, while the newest streets are still on builder carpet.",
          "Busy homes here tend to need spot work more than anything: juice, mud and dog accidents. Pre-treating each spot before the hot water rinse is what gets those out instead of spreading them.",
        ],
        link: { href: "/guides/get-dog-hair-out-of-carpet", text: "How to get dog hair out of carpet" },
      },
    ],
    faqs: [
      {
        q: "Should builder carpet in a newer Woodforest home be cleaned differently?",
        a: "Not really, but it needs a thorough rinse. Builder carpet has a thin pile that holds soil near the top, so a quick surface clean leaves it looking flat again within weeks.",
      },
    ],
  },
}
