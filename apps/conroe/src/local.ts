import type { AreaDetail } from "@carpet/seo"

/**
 * Local detail for each Conroe neighborhood and town page: facts about the
 * place, the homes and floors there, and the questions people there ask.
 * Every page needs text no other page has (see scripts/uniqueness.mjs).
 * Keep facts checkable; sources are listed next to each entry.
 */
export const areaDetail: AreaDetail = {
  // Opened 2017: grandcentralparktx.com
  "grand-central-park": {
    sections: [
      {
        heading: "Homes built since 2017",
        paragraphs: [
          "Grand Central Park opened in 2017, so even its oldest houses are young. That puts most owners on their first carpet, and the first deep clean is usually the one that decides how long it lasts. Light beige and gray builder carpet hides dust for a while, then shows a gray path from the stairs to the bedrooms all at once.",
          "Homes that back onto the parks and trails see more sand and mud by the back door than the ones facing the street. A mat outside and one inside that door cuts down what reaches the carpet.",
        ],
        link: { href: "/services/stair-carpet-cleaning", text: "How stair cleaning works" },
      },
    ],
    faqs: [
      {
        q: "How soon should new carpet in Grand Central Park get its first cleaning?",
        a: "Within the first 12 to 18 months for most families, and sooner with pets. Cleaning before traffic lanes set in is easier than pulling them out later.",
      },
    ],
  },
  "harpers-preserve": {
    sections: [
      {
        heading: "Pollen, trails and older phases",
        paragraphs: [
          "Harper's Preserve is built around a large green space and trails off Highway 242, and the pine and oak cover means a yellow film of pollen on every surface each spring. That dust settles into carpet near doors and windows, where it shows up as a dull, slightly yellow cast.",
          "The first sections are old enough now that some owners are deciding between a deep clean and new carpet. Cleaning the worst room first is a cheap way to see which way to go before paying for the whole house.",
        ],
        link: { href: "/guides/carpet-cleaning-cost-conroe", text: "What carpet cleaning costs in Conroe" },
      },
    ],
    faqs: [
      {
        q: "When is the best time of year to clean carpet in Harper's Preserve?",
        a: "After the spring pollen drops, usually by late April or May. Cleaning before it ends means the next pollen wave lands on clean carpet.",
      },
    ],
  },
  // Built 1973 on the West Fork of the San Jacinto River: lakeconroe.com/about-lake-conroe
  "lake-conroe": {
    sections: [
      {
        heading: "Humidity in a closed-up lake house",
        paragraphs: [
          "Lake Conroe was built in 1973 on the West Fork of the San Jacinto River, and it covers about 21,000 acres. Houses close to that much water stay damp, and a weekend place shut up for a week in August can smell musty by Friday even when nothing spilled.",
          "That smell usually lives in the pad and in cushions, not the air. Cleaning removes what's feeding it, but the AC or a dehumidifier set to run while you're away is what keeps it from coming back.",
        ],
        link: { href: "/services/upholstery-cleaning", text: "Couch and upholstery cleaning" },
      },
    ],
    faqs: [
      {
        q: "Can the cleaning be done while I'm not at the lake house?",
        a: "Often, yes. Mention how the cleaner can get in, such as a lockbox or door code, and whether the AC can be left running so the carpet dries.",
      },
    ],
  },
  "panorama-village": {
    sections: [
      {
        heading: "Single-story homes and golf-course lots",
        paragraphs: [
          "Panorama Village is its own small city, separate from Conroe, with homes spread along the fairways of its golf course. A lot of the houses are single story, which means carpet in the main living room and halls, not only upstairs. Those rooms carry the whole household's traffic, so lanes show faster than in a two-story house.",
          "Golf course lots also bring in fine grass clippings and sand from the course on shoes and cart tires. Most of it lands within a few feet of the garage door and the patio door.",
        ],
        link: { href: "/services/carpet-cleaning", text: "Whole-home carpet cleaning" },
      },
    ],
    faqs: [
      {
        q: "Is Panorama Village part of Conroe for scheduling?",
        a: "Yes. It's a separate city, but it sits right next to Conroe and is booked the same way.",
      },
    ],
  },
}
