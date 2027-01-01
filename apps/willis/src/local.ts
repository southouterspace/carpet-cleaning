import type { AreaDetail } from "@carpet/seo"

/**
 * Local detail for each Willis neighborhood page. Every page needs text no
 * other page has (see scripts/uniqueness.mjs). Sources:
 * lakeconroe.com/about-lake-conroe (Willis history, lake neighborhoods),
 * 10federalstorage.com/blog/best-neighborhoods-in-willis-tx (The Woodlands Hills).
 */
export const areaDetail: AreaDetail = {
  "seven-coves": {
    sections: [
      {
        heading: "Coves, docks and long weekends",
        paragraphs: [
          "Seven Coves is one of the long-standing neighborhoods on the Lake Conroe shoreline, named for the coves its streets wind around. Plenty of lots back onto the water with a private dock, so the back door, not the front, is the main way in all summer.",
        ],
        list: [
          "Wet swimsuits on couch cushions leave water rings on some fabrics",
          "Lake mud dries into a fine silt that settles deep in carpet",
          "Fish and bait smells cling to rugs by the back door",
          "Closed-up weekend homes can smell musty after a hot week",
        ],
        link: { href: "/services/upholstery-cleaning", text: "Upholstery cleaning" },
      },
    ],
  },
  "point-aquarius": {
    sections: [
      {
        heading: "Mixed floors in older lake homes",
        paragraphs: [
          "Point Aquarius is among the older Lake Conroe neighborhoods near Willis, and homes there have been redone room by room over the years. It's common to find tile in the kitchen and baths, carpet in the bedrooms and a big rug in the living room, all in one house.",
          "Each surface takes a different method. Tile and grout get a pressure rinse, rugs are cleaned by fiber, and carpet gets hot water extraction, so say which rooms have which floor when you ask for a price.",
        ],
        link: { href: "/services/tile-grout-cleaning", text: "Tile and grout cleaning" },
      },
    ],
    faqs: [
      {
        q: "Can tile, rugs and carpet all be done in one visit?",
        a: "Usually, yes. Bundling them saves a second trip and often costs less than booking each one on its own.",
      },
    ],
  },
}
