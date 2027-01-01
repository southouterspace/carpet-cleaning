import type { AreaDetail } from "@carpet/seo"

/**
 * Local detail for each Conroe electrical area page. Every page needs text no
 * other page has (see scripts/uniqueness.mjs). Facts are about home age and
 * what that means for wiring. Sources: grandcentralpark.com and
 * harperspreserve.com (newer master-planned communities), artavia.com
 * (community off Highway 242), conroe.org (downtown history). Wiring eras:
 * aluminum branch wiring was used in some homes from about 1965 to 1973
 * (U.S. CPSC "Repairing Aluminum Wiring"); AFCI breakers have been required
 * in bedrooms since the 1999 National Electrical Code and in more rooms since.
 */
export const areaDetail: AreaDetail = {
  "artavia": {
    sections: [
      {
        heading: "Backyards with pools and kitchens",
        paragraphs: [
          "Artavia's lots are built for outdoor living, and that's where most new electrical work goes: a pool pump and lights, a patio fan, an outdoor kitchen with a fridge and outlets, landscape lighting along the fence.",
          "Outdoor circuits need GFCI protection, weatherproof covers that stay closed with a cord plugged in, and wire buried at the right depth. Pools add bonding rules of their own, so it's best to plan the electrical work with the pool builder, not after.",
        ],
        list: [
          "Ask for a separate circuit for each big outdoor load",
          "Put landscape lighting on a timer or photocell switch",
          "Keep a clear path to the outdoor disconnect for the pool equipment",
        ],
        link: { href: "/services/lighting-ceiling-fans", text: "Lighting and ceiling fans" },
      },
    ],
    faqs: [
      {
        q: "Can I add outlets to my patio myself?",
        a: "Texas law lets homeowners do some electrical work on their own house, but outdoor and pool wiring carries real shock risk and usually needs a permit. Most people hire an electrician for it.",
      },
    ],
  },
  "harpers-preserve": {
    sections: [
      {
        heading: "Ready for the next outage",
        paragraphs: [
          "Harper's Preserve is a forested community, and tall pines over power lines mean storm outages can last longer than in open subdivisions. That's why so many owners there ask about generators before anything else.",
          "The two common setups are a portable generator plugged into an inlet box with an interlock on the panel, and a permanent standby generator that starts on its own. The first is far cheaper; the second runs the whole house without anyone stepping outside in the storm.",
        ],
        list: [
          "Decide which circuits you must have: fridge, Wi-Fi, fans, one AC",
          "Check HOA rules on where a standby unit can sit",
          "A standby generator on natural gas needs a gas line sized for it",
        ],
        link: { href: "/guides/generator-options-conroe", text: "Generator options compared" },
      },
    ],
    faqs: [
      {
        q: "Can a portable generator power my AC?",
        a: "Some can run one smaller AC unit, but central AC draws a big surge when it starts. Check the generator's starting watts against the AC's label, or ask the electrician to add a soft-start kit.",
      },
    ],
  },
}
