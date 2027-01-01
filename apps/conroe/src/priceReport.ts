import type { Guide } from "@carpet/seo"

// Original price survey for Montgomery County. Every number below was copied
// from a competitor's own website on 2026-11-12 (the full per-business sheet
// is the "Competitor Pricing & Quote Tools" doc linked from project memory).
// It is hosted on this site only: the other city sites keep a one-paragraph
// summary so the report isn't copied across the portfolio. When the survey is
// redone, update the tables, `dataset.collected` and `updated` together.
export const priceReport: Guide = {
  slug: "carpet-cleaning-prices-montgomery-county",
  title: "Carpet cleaning prices in Montgomery County, TX: a 2026 survey",
  summary:
    "Posted carpet cleaning prices from local cleaners in Conroe, The Woodlands, Magnolia, Montgomery and Willis, with add-on costs and how each company quotes.",
  updated: "2027-01-01",
  answer:
    "Five Montgomery County carpet cleaners posted a three-room price on their websites in November 2026: $88, $129, $150, $200 and $225. The middle price was $150, or about $50 a room, and three companies had a $150 minimum. Most local cleaners (37 of 54 we checked) post no price at all.",
  intro: [
    "Most carpet cleaners around Conroe won't tell you a price until you call. To see what the ones who do publish actually charge, we opened the website of every carpet cleaner that showed up in local searches for Conroe, The Woodlands, Montgomery, Willis, Magnolia, Spring and Tomball, and wrote down every price, package and minimum they posted.",
    "This page is the result: the posted prices company by company, what the extras cost, and how local companies hand out quotes. We are not one of the companies listed and none of them paid to be here. The prices are theirs, as posted on November 12, 2026, and may have changed since.",
  ],
  sections: [
    {
      heading: "Posted prices, company by company",
      paragraphs: [
        "These are the Montgomery County cleaners whose websites showed a carpet price. The second column is where each company turned up in local search, not a full list of where it works.",
      ],
      table: {
        caption: "Carpet cleaning prices posted by Montgomery County cleaners, November 12, 2026",
        columns: ["Company", "Found in searches for", "Posted carpet price", "Conditions on the page"],
        rows: [
          ["Safe-Dry Carpet Cleaning of The Woodlands", "The Woodlands, Conroe, Magnolia, Montgomery, Willis", "3 rooms for $88", "Special offer; rugs, upholstery and pet treatment discounted separately"],
          ["Black Tie Carpet Care", "Conroe, Willis, The Woodlands", "2 rooms $99, 3 rooms $129", "Basic, Better and Best packages in its online booking"],
          ["Supreme Clean Chem-Dry", "Magnolia", "$50 a room, 3-room minimum ($150)", "$150 minimum charge; pet urine treatment $60"],
          ["Action Plus Carpet Care", "Conroe, Montgomery", "3 rooms and a hall for $200", "Up to 600 sq ft; pet treatment and protector not included"],
          ["Awesome Guys", "Conroe, Willis", "$80 an area, 3 areas $225", "Hall $20; $150 minimum; a room over 299 sq ft counts as two; price page last edited in 2022"],
          ["Fowler Carpet & Upholstery", "Magnolia", "$99 up to 300 sq ft, $189 up to 600 sq ft, $299 up to 1,000 sq ft", "Minimums apply; stairs extra"],
          ["Oxi Fresh (franchise city pages)", "Conroe, Montgomery, The Woodlands", "Typical job $140 to $250", "Same range on every city page; coupons after you enter a zip code"],
          ["H-Town Chem-Dry", "The Woodlands, Spring", "$150 minimum", "No per-room price posted"],
        ],
      },
    },
    {
      heading: "What three rooms cost",
      paragraphs: [
        "Three rooms is the package most cleaners advertise, so it's the fairest way to line them up. Five county companies posted one: $88, $129, $150, $200 and $225. The middle of those five is $150, and divided by three they run from about $29 to $75 a room.",
        "Fowler prices by area instead of rooms. Its $189 tier for up to 600 square feet covers about three 200-square-foot rooms, which sits in the same band. Oxi Fresh's $140 to $250 is a range for a typical job, not a three-room price, so it isn't counted.",
        "Read the conditions before comparing. Action Plus's $200 includes a hallway while Awesome Guys charges $20 for one, and most specials price pet treatment separately.",
      ],
      table: {
        caption: "Posted three-room carpet prices, Montgomery County vs. nearby Spring and Tomball",
        columns: ["Where", "Prices posted", "Middle price", "Per room"],
        rows: [
          ["Montgomery County (5 companies)", "$88, $129, $150, $200, $225", "$150", "$29 to $75"],
          ["Spring and Tomball, Harris County (4 companies)", "$88, $109.99, $130, $195", "about $120", "$29 to $65"],
          ["All nine together", "$88 to $225", "$130", "$29 to $75"],
        ],
      },
    },
    {
      heading: "What the extras cost",
      paragraphs: [
        "Room packages are only part of the bill. These are the add-on prices local companies posted. Stairs are almost always extra, but no company in the survey put a number on them.",
      ],
      table: {
        caption: "Posted add-on prices, November 12, 2026",
        columns: ["Item", "Posted prices"],
        rows: [
          ["Minimum charge", "$150 at Supreme Clean Chem-Dry, H-Town Chem-Dry and Awesome Guys"],
          ["Pet urine treatment", "$60 at Supreme Clean Chem-Dry; $30 a room at Tex A Clean in Spring"],
          ["Hallway", "Included in most packages; $20 at Awesome Guys"],
          ["Upholstery", "2 pieces $149 (Black Tie); sofa and loveseat $225 (Supreme Clean Chem-Dry); sofa from $120, sectional from $220 (Awesome Guys)"],
          ["Tile and grout", "$0.60 a sq ft (Black Tie) to $0.90 a sq ft (Awesome Guys)"],
          ["Area rugs", "$1.50 a sq ft synthetic, $4 a sq ft wool or natural fiber (Awesome Guys)"],
          ["Large rooms", "Counted as two rooms past about 300 sq ft (Awesome Guys, Fowler's area tiers)"],
        ],
      },
    },
    {
      heading: "How local cleaners hand out prices",
      paragraphs: [
        "Of 54 working websites across the seven towns, 13 showed a carpet price, 4 showed only discounts (for seniors, veterans or repeat customers), and 37 showed neither.",
        "Getting a quote mostly means a phone call or a short contact form. None of the contact forms we found asked how many rooms you have, whether there are stairs, or about pets, which are the three things that move the price most.",
      ],
      list: [
        "About 25 sites had a basic contact form: name, email, phone and a message",
        "11 were phone only, with no form at all",
        "9 sent you to a Housecall Pro booking page",
        "2 gave an instant estimate online (Oxi Fresh by email after a zip code, and My Pro Cleaner's calculator)",
        "1 let you upload a photo of the carpet (Better Than Ever, in Tomball)",
        "2 said how soon you'd hear back: SparkTex in about 2 business hours, Supreme Clean Chem-Dry within 1 business day",
      ],
    },
    {
      heading: "Using these numbers when you get quotes",
      paragraphs: [
        "A posted price is a starting point, not a bill. Before you book, ask each company for one total that covers the same things, then compare those totals.",
      ],
      list: [
        "Count your rooms the way they do: ask their size limit per room and whether halls and closets are included",
        "Say up front if there are stairs, pet spots or a room over about 300 sq ft",
        "Ask whether pre-treatment, deodorizer and protector are in the price",
        "Ask about the minimum charge if you only need one or two rooms",
        "Get the total in writing, or by text or email, before work starts",
      ],
    },
    {
      heading: "How we collected this",
      paragraphs: [
        "On November 12, 2026 we opened 60 web addresses for 56 carpet cleaning businesses that appeared in Google Maps results for seven towns: Conroe, The Woodlands, Montgomery, Willis, Magnolia, Spring and Tomball. Two sites were down, leaving 54. We also read about 20 pricing, specials and booking pages linked from those sites.",
        "Prices are copied as each company posted them. We didn't call anyone or book a cleaning, so a price on a page may not be what you're charged. One company's prices appeared only in a search snippet, not on its site, and are left out. Booking widgets that load only after a click can be missed, so the booking counts are a floor.",
        "Montgomery County rows are companies that turned up in searches for Conroe, The Woodlands, Montgomery, Willis or Magnolia. Spring and Tomball companies are shown separately for comparison. We'll redo the survey and update this page; the date at the top shows when it was last reviewed.",
      ],
    },
  ],
  faqs: [
    {
      q: "What does it cost to clean three rooms of carpet in Conroe?",
      a: "Posted prices from Montgomery County cleaners ran from $88 to $225 for three rooms in November 2026, with a middle price of $150. Stairs, pet treatment and large rooms usually cost extra.",
    },
    {
      q: "Is there a minimum charge for carpet cleaning?",
      a: "Often, yes. Three of the companies in this survey posted a $150 minimum, so cleaning one or two rooms can cost about the same as three.",
    },
    {
      q: "Why do so few carpet cleaners post prices?",
      a: "Most price by the job after they know the rooms, stairs and stains, so they ask you to call. Only 13 of the 54 websites we checked showed any carpet price.",
    },
    {
      q: "Can I use these numbers in an article or post?",
      a: "Yes. Please credit this page and its survey date, November 12, 2026, and link back here so readers can see the full tables.",
    },
  ],
  dataset: {
    name: "Montgomery County, TX carpet cleaning price survey (November 2026)",
    description:
      "Carpet, upholstery, tile and rug cleaning prices posted on the websites of 54 carpet cleaners found in local searches for Conroe, The Woodlands, Montgomery, Willis, Magnolia, Spring and Tomball, Texas, plus how each company takes quote requests.",
    collected: "2026-11-12",
    covers: "Montgomery County, Texas",
  },
}
