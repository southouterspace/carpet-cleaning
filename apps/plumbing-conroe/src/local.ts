import type { AreaDetail } from "@carpet/seo"

/**
 * Local detail for each Conroe plumbing area page. Every page needs text no
 * other page has (see scripts/uniqueness.mjs). Facts here are about the age
 * and type of homes, which drive what plumbing they have. Sources:
 * conroe.org (downtown history), riverplantation.org (1970s community on the
 * West Fork of the San Jacinto), grandcentralpark.com (Johnson Development
 * master-planned community), Lake Conroe built 1973 by the San Jacinto River
 * Authority (sjra.net). Pipe eras: polybutylene was common from about 1978 to
 * 1995; PEX became standard in new Texas homes in the 2000s.
 */
export const areaDetail: AreaDetail = {
  "river-plantation": {
    sections: [
      {
        heading: "Fifty years of trees and pipes",
        paragraphs: [
          "River Plantation was laid out in the early 1970s, so the oldest sewer lines there have spent half a century next to oak and pine roots. Roots find the joints in clay and cast iron sewer pipe, and the first sign is often a toilet that gurgles when the washer drains.",
          "Homes from the late 1970s through the 1980s are the ones most likely to have polybutylene supply lines. If you see gray plastic pipe at the water heater or under a sink, it's worth getting a repipe price before it starts leaking.",
        ],
        list: [
          "A camera inspection shows roots, sags and cracks before you pay to dig",
          "Root clogs come back, so ask about clearing schedules or a liner",
          "Check the water heater's label: the date is often in the serial number",
        ],
        link: { href: "/services/sewer-line-repair", text: "Sewer line repair" },
      },
    ],
    faqs: [
      {
        q: "Do homes near the river flood the sewer line?",
        a: "When the river is high, some lower lots see slow drains or backups. A backwater valve on the sewer line keeps city or river water from coming up into the house.",
      },
    ],
  },
  "grand-central-park": {
    sections: [
      {
        heading: "The first few years in a new home",
        paragraphs: [
          "Grand Central Park is still being built out, so many owners are in their first or second year in the house. That's when the builder's warranty matters most: most builders cover plumbing defects for a set time, and a leak inside a wall in year one is usually theirs to fix.",
          "Keep a simple log of anything odd: a drip, a slow drain, a water heater that runs out fast. Builders want a written list, and it helps a plumber spot a pattern if the warranty has run out.",
        ],
        list: [
          "Find your main shut-off now, before you need it in a hurry",
          "Test the water hardness before buying a softener",
          "Flush the water heater once a year to clear sediment",
          "Clean faucet aerators if pressure drops in the first months",
        ],
        link: { href: "/services/water-heater-repair", text: "Water heater service" },
      },
    ],
  },
}
