export type Post = {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  img: string;
  /**
   * The hero artwork's real pixel size. The article page sizes the hero box
   * from these, so each image shows at its own shape instead of being cropped
   * into one fixed ratio — the artwork carries its title as type, and a crop
   * takes the type first.
   */
  imgWidth: number;
  imgHeight: number;
  slug: string;
  /**
   * SEO copy supplied with the article, when it differs from what the page
   * would otherwise build. `metaTitle` replaces the "<title> — The Liberty
   * Journal | Andrew Liberty Team" pattern outright; `metaDescription`
   * replaces the excerpt in the description and the social cards.
   *
   * These exist because the supplied copy is written for the SERP, where the
   * excerpt is written for the card on /blog. They are different jobs and the
   * same sentence rarely does both well.
   */
  metaTitle?: string;
  metaDescription?: string;
  /** The on-page headline, when it should be longer than `title` (which
   *  also sets the slug and the card heading). */
  h1?: string;
  tags?: string[];
};

/**
 * Titles that something outside this file needs to identify a post by.
 *
 * app/blog/bodies keys its registry on slugify() of these, so a title edited
 * here follows through to the body lookup instead of silently orphaning it.
 */
export const TITLES = {
  tipsForShowing: "Tips for Showing Your House",
  sellInFall: "Tips to Sell Your Home in the Fall",
  sellAsIs: "Selling a House As-Is in California",
  buyDuplexLA: "How to Buy a Duplex in Los Angeles",
  affordableLA: "Most Affordable Places to Live in Los Angeles",
  studioCityVsShermanOaks: "Studio City vs Sherman Oaks",
  rentVsBuy: "Pros and Cons of Renting Vs Buying a House",
  sellLA: "Selling a House in Los Angeles",
  houseHackLA: "House Hacking in Los Angeles",
  negotiateLA: "How to Negotiate a House Price in Los Angeles",
  canIBuyLA: "Can I Buy a House in Los Angeles?",
  buyLA: "How to Buy a House in Los Angeles",
  negotiateInspection: "How to Negotiate After Home Inspection in California",
  negotiationTipsBuyers: "Real Estate Negotiation Tips for Buyers",
  buyCondoLA: "Buying a Condo in Los Angeles",
  topAgentsStudioCity: "Top Real Estate Agents in Studio City",
  propertyStudioCity: "Property for Sale in Studio City, CA",
  sellStudioCity: "How to Sell Your House in Studio City",
  aduStudioCity: "ADU Studio City: Rules, Costs and Resale Value",
  restaurantsStudioCity: "Best Restaurants in Studio City",
  roomAdditionStudioCity: "Room Addition Studio City",
  zipStudioCity: "Studio City CA ZIP Code",
  silverTriangle: "Silver Triangle Studio City",
  venturaNorthSouth: "Ventura Blvd Studio City North vs South",
} as const;

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type RawPost = Omit<Post, "slug">;

/**
 * The Journal's first real article, and currently its only one.
 *
 * Everything that used to sit here and in POSTS_RAW was placeholder copy
 * written to populate the design. It was removed rather than left alongside
 * this: ten "Coming Soon" stubs around one genuine post reads as a site that
 * launched empty, and every one of them was a thin page Google would have been
 * asked to crawl.
 */
const FEATURED_RAW: RawPost = {
  category: "Selling Strategy",
  title: TITLES.tipsForShowing,
  /* Written for the card. The SERP copy supplied with the article is in
     metaDescription — it leads with the keyword, which is right for a search
     result and wrong for a card someone is browsing. */
  excerpt:
    "Clean, bright, clutter-free, and safe — how to get your home ready before buyers walk in, plus a 30-minute checklist you can reuse for every showing.",
  metaTitle: "Tips for Showing Your House | Sell With Confidence",
  metaDescription:
    "Tips for Showing Your House to make a strong first impression. Learn how to clean, declutter, stage, and prepare your home so buyers see its value.",
  date: "Sep 21, 2026",
  read: "9 min read",
  img: "/images/blog/tips-for-showing-your-house.webp",
  imgWidth: 1619,
  imgHeight: 971,
  tags: ["Selling Strategy", "Home Showings", "Open House", "Seller Checklist"],
};

/**
 * Additional articles, beyond the featured one.
 *
 * This is the list /blog's filter-and-grid section and the article page's
 * "Continue Reading" rail read from; both hide themselves while it is empty,
 * and both came back on their own when the second article landed here.
 */
const POSTS_RAW: RawPost[] = [
  {
    category: "Neighborhoods",
    title: TITLES.silverTriangle,
    h1: "Silver Triangle Studio City: A Neighborhood Guide",
    excerpt:
      "Where the Silver Triangle sits south of Ventura Boulevard, what homes cost from fixers to new builds, the Carpenter school boundary, and the hillside checks to run before you buy or sell.",
    metaTitle: "Silver Triangle Studio City: Boundaries, Prices, Schools",
    metaDescription:
      "Learn where the Silver Triangle in Studio City sits, what homes cost, which school serves it, and what to check on hillside lots before you buy or sell.",
    date: "Dec 14, 2026",
    read: "9 min read",
    img: "/images/blog/silver-triangle-studio-city.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Studio City", "Silver Triangle", "Neighborhoods", "Schools", "Hillside"],
  },
  {
    category: "Neighborhoods",
    title: TITLES.venturaNorthSouth,
    h1: "Ventura Blvd Studio City: Living North vs South of the Boulevard",
    excerpt:
      "Hills or flats? How living south of Ventura Boulevard compares with the north side and the Boulevard strip itself: terrain, home types, prices, schools and the risks to check on each side.",
    metaTitle: "Ventura Blvd Studio City: North vs South of the Boulevard",
    metaDescription:
      "Compare living north vs south of Ventura Blvd in Studio City: terrain, home types, prices, schools, risks, and which side fits you.",
    date: "Dec 14, 2026",
    read: "9 min read",
    img: "/images/blog/ventura-blvd-studio-city-north-vs-south.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Studio City", "Ventura Boulevard", "Neighborhoods", "Hillside", "Home Prices"],
  },
  {
    category: "Investment",
    title: TITLES.roomAdditionStudioCity,
    h1: "Room Addition vs Remodel vs ADU: What Adds the Most Value in Studio City",
    excerpt:
      "Room addition, remodel or ADU? How the three compare on cost and resale value in Studio City, with Los Angeles Cost vs. Value data and a simple way to decide.",
    metaTitle: "Room Addition in Studio City vs Remodel vs ADU",
    metaDescription:
      "Planning a room addition in Studio City? Compare cost and resale value against a remodel or ADU, with Los Angeles data and a local agent's view.",
    date: "Dec 10, 2026",
    read: "7 min read",
    img: "/images/blog/room-addition-studio-city.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Studio City", "Room Addition", "Remodeling", "ADU", "Home Value"],
  },
  {
    category: "Neighborhoods",
    title: TITLES.zipStudioCity,
    h1: "Studio City ZIP Codes, Area Code, Population and Sales Tax",
    excerpt:
      "Studio City's ZIP codes, the 818 and 747 area codes, population figures and the current 10.25% sales tax, all in one place for anyone planning a move.",
    metaTitle: "Studio City, CA ZIP Code, Area Code & Sales Tax",
    metaDescription:
      "Studio City, CA ZIP codes are 91604, 91602, 91607 and PO Box 91614. See area codes 818 and 747, population figures and the current 10.25% sales tax.",
    date: "Dec 10, 2026",
    read: "6 min read",
    img: "/images/blog/studio-city-ca-zip-code.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Studio City", "ZIP Codes", "Area Code", "Sales Tax", "Relocation"],
  },
  {
    category: "Neighborhoods",
    title: TITLES.restaurantsStudioCity,
    h1: "Best Restaurants in Studio City",
    excerpt:
      "Where Studio City locals eat: Thai food on Ventura Boulevard, Asanebo for sushi, Black Market for a casual night, and a look back at The Bellwether.",
    metaTitle: "Best Restaurants in Studio City: Where Locals Eat (2026)",
    metaDescription:
      "Looking for the best restaurants in Studio City? See top Thai, sushi and Ventura Blvd picks, plus a look back at The Bellwether.",
    date: "Dec 7, 2026",
    read: "5 min read",
    img: "/images/blog/best-restaurants-in-studio-city.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Studio City", "Neighborhood Guides", "Restaurants", "Ventura Blvd"],
  },
  {
    category: "Selling Strategy",
    title: TITLES.sellStudioCity,
    h1: "How to Sell Your House in Studio City",
    excerpt:
      "What Studio City homes sell for, how long it takes, a sample net sheet, and the hillside, fire-zone and permit issues to sort out before you list.",
    metaTitle: "How to Sell Your House in Studio City: 2026 Guide",
    metaDescription:
      "How to sell a house in Studio City: what homes sell for, how long it takes, costs, hillside and ADU issues, and a sample net sheet from a local agent.",
    date: "Dec 4, 2026",
    read: "9 min read",
    img: "/images/blog/how-to-sell-your-house-in-studio-city.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Selling Strategy", "Studio City", "Net Sheet", "Hillside"],
  },
  {
    category: "Investment",
    /* slugify() gives /blog/adu-studio-city-rules-costs-and-resale-value, the URL
       supplied with the article; the full headline is `h1`. */
    title: TITLES.aduStudioCity,
    h1: "ADUs in Studio City: Rules, Costs and Resale Value",
    excerpt:
      "Studio City ADU rules, the River Overlay and hillside limits, realistic build costs, what an ADU does to resale value and property tax, and what to check when buying or selling one.",
    metaTitle: "ADUs in Studio City: Rules, Costs and Resale Value (2026)",
    metaDescription:
      "ADU rules in Studio City: size limits, the River Overlay, hillside fire-zone limits, costs, resale value and property tax, from a Studio City agent.",
    date: "Dec 4, 2026",
    read: "9 min read",
    img: "/images/blog/adu-studio-city-rules-costs-resale-value.webp",
    imgWidth: 800,
    imgHeight: 533,
    tags: ["Investment", "ADU", "Studio City", "Property Value", "Hillside"],
  },
  {
    category: "Neighborhoods",
    /* slugify() gives /blog/property-for-sale-in-studio-city-ca; the full
       headline is `h1`. */
    title: TITLES.propertyStudioCity,
    h1: "Property for Sale in Studio City, CA: A 2026 Buyer's Guide",
    excerpt:
      "Condos in the $700,000s to hillside estates: what each property type costs, the monthly math, multifamily cap rates, rent rules, Measure ULA and the checks to run before you offer.",
    metaTitle: "Property for Sale in Studio City, CA: 2026 Buyer's Guide",
    metaDescription:
      "Browse property for sale in Studio City, CA. See current prices, home types, hillside and condo tips, and what to check before you offer.",
    date: "Nov 27, 2026",
    read: "10 min read",
    img: "/images/blog/property-for-sale-in-studio-city-ca.webp",
    imgWidth: 1600,
    imgHeight: 1066,
    tags: ["Neighborhoods", "Investment", "Studio City", "Condos", "Multifamily"],
  },
  {
    category: "Buying Tips",
    /* slugify() gives /blog/top-real-estate-agents-in-studio-city (the brief
       suggested the URL without "in"); the full headline is `h1`. */
    title: TITLES.topAgentsStudioCity,
    h1: "Top Real Estate Agents in Studio City, CA (2026 Guide)",
    excerpt:
      "Eight Studio City agents and teams, how they were chosen, what makes a good local agent, and the five checks and six questions to use before you sign with anyone.",
    metaTitle: "Top Real Estate Agents in Studio City, CA (2026 Guide)",
    metaDescription:
      "Meet top real estate agents in Studio City, CA. See who they are, what they are known for, and how to check an agent before you hire.",
    date: "Nov 27, 2026",
    read: "8 min read",
    img: "/images/blog/top-real-estate-agents-in-studio-city.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Buying Tips", "Selling Strategy", "Studio City", "Choosing an Agent"],
  },
  {
    category: "Buying Tips",
    title: TITLES.buyCondoLA,
    excerpt:
      "With a condo you buy the building too: HOA documents, reserve studies, SB 326 balcony reports, soft-story retrofits, FHA approval, the real monthly cost, and what Valley Village condos sell for.",
    metaTitle: "Buying a Condo in Los Angeles: HOA, Costs and Checks",
    metaDescription:
      "Buying a condo in Los Angeles? HOA documents, reserves, balcony reports, soft-story risk, FHA approval, real monthly costs and Valley Village condo prices.",
    date: "Nov 21, 2026",
    read: "15 min read",
    img: "/images/blog/how-to-buy-a-condo-in-los-angeles.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Condos", "HOA", "Valley Village", "First-Time Buyers", "California"],
  },
  {
    category: "Buying Tips",
    /* slugify() gives /blog/real-estate-negotiation-tips-for-buyers; the
       full headline is `h1`. */
    title: TITLES.negotiationTipsBuyers,
    h1: "Real Estate Negotiation Tips for Buyers: Making Offers in Los Angeles",
    excerpt:
      "How much to offer below asking, writing a competitive offer, SCO and BCO counteroffers, which contingencies to shorten, appraisal gaps and escalation clauses, with LA numbers for November 2026.",
    metaTitle: "Real Estate Negotiation Tips for Buyers in Los Angeles",
    metaDescription:
      "Real estate negotiation tips for buyers in LA: how much to offer below asking, writing a competitive offer, counteroffers, contingencies and bidding wars.",
    date: "Nov 21, 2026",
    read: "14 min read",
    img: "/images/blog/real-estate-negotiation-tips-for-buyers.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Negotiation", "Offers", "Bidding Wars", "Contingencies", "California"],
  },
  {
    category: "Buying Tips",
    /* `title` drops the "a" so slugify() gives the agreed URL,
       /blog/how-to-negotiate-after-home-inspection-in-california; the
       headline as written is `h1`. */
    title: TITLES.negotiateInspection,
    h1: "How to Negotiate After a Home Inspection in California",
    excerpt:
      "The 17-day window, the Request for Repair, and whether to take repairs, a credit or a price cut, with the math at 7.11%. What to ask for, how sellers respond, and when to walk away.",
    metaTitle: "How to Negotiate After a Home Inspection in California",
    metaDescription:
      "How to negotiate after a home inspection in California: the Request for Repair, credit vs. price cut, seller replies and when to walk away.",
    date: "Nov 18, 2026",
    read: "12 min read",
    /* A model house held in an open hand, from the valuation artwork already on
       the site, cropped to 16:10. */
    img: "/images/blog/how-to-negotiate-after-home-inspection-in-california.webp",
    imgWidth: 1600,
    imgHeight: 960,
    tags: ["Buying Tips", "Home Inspection", "Negotiation", "Seller Credits", "California"],
  },
  {
    category: "Buying Tips",
    /* The draft's H1 is longer than the agreed URL, so `title` is the part
       before the colon (slugify() gives /blog/how-to-buy-a-house-in-los-angeles)
       and the full headline is `h1`. */
    title: TITLES.buyLA,
    h1: "How to Buy a House in Los Angeles: First-Time Buyer's Guide",
    excerpt:
      "Eight steps from credit check to keys, with real 2026 numbers: what $900,000 costs a month, LIPA and CalHFA help, closing costs, earnest money, inspections, escrow and the supplemental tax bill.",
    metaTitle: "First-Time Home Buyer in Los Angeles: 2026 Guide",
    metaDescription:
      "How to buy a house in Los Angeles as a first-time buyer: budget, loans, down payment help, offers and escrow, from a local agent. Updated for 2026.",
    date: "Nov 3, 2026",
    read: "16 min read",
    /* A couple moving into their first home, holding up the keys
       (Unsplash), cropped to 16:10. */
    img: "/images/blog/first-time-buyers-moving-in.webp",
    imgWidth: 1600,
    imgHeight: 1000,
    tags: ["Buying Tips", "First-Time Buyers", "Down Payment Assistance", "Closing Costs", "Escrow"],
  },
  {
    category: "Buying Tips",
    title: TITLES.canIBuyLA,
    excerpt:
      "Yes, with steady income, a down payment and credit a lender accepts. What you need, what the monthly cost really includes, CalHFA help for first-time buyers and seven steps to the keys.",
    metaTitle: "Can I Buy a House in Los Angeles? Yes, Here’s How",
    metaDescription:
      "Can I buy a house in Los Angeles? Yes. You need steady income, a down payment, and credit a lender accepts, and help exists for first-time buyers.",
    date: "Nov 3, 2026",
    read: "5 min read",
    /* The keys-on-a-railing image supplied with the draft, cropped to 16:10. */
    img: "/images/blog/can-i-buy-a-house-in-los-angeles.webp",
    imgWidth: 1536,
    imgHeight: 960,
    tags: ["Buying Tips", "First-Time Buyers", "Down Payment", "CalHFA"],
  },
  {
    category: "Buying Tips",
    title: TITLES.negotiateLA,
    excerpt:
      "Where the room is on a Los Angeles listing, how to build an offer from adjusted comps, and why a seller credit can save more each month than a price cut at 7% rates.",
    metaTitle: "How to Negotiate a House Price in Los Angeles",
    metaDescription:
      "How to negotiate a house price in Los Angeles: use current market data, smart offer terms, and credits that matter at 7% rates. By Andrew Liberty.",
    date: "Oct 30, 2026",
    read: "9 min read",
    /* An agent talking a buyer through a house, from the stock artwork supplied
       with the project, cropped to 16:10 - see the body file's header. */
    img: "/images/blog/how-to-negotiate-a-house-price-in-los-angeles.webp",
    imgWidth: 1600,
    imgHeight: 1000,
    tags: ["Buying Tips", "Negotiation", "Seller Credits", "Inspections", "Los Angeles"],
  },
  {
    category: "Buying Tips",
    /* The draft's H1 is "House Hacking in Los Angeles: A Numbers-First Guide";
       the title is the part before the colon so slugify() gives the agreed
       URL, /blog/house-hacking-in-los-angeles. The full SERP title is
       metaTitle. */
    title: TITLES.houseHackLA,
    excerpt:
      "Buy a home with a rentable space, live in part of it, and let a tenant cover part of the bill. A worked Valley duplex example, FHA and conventional options, and the LA rent rules to check first.",
    metaTitle: "House Hacking in Los Angeles: A Numbers-First Guide",
    metaDescription:
      "House hacking in Los Angeles: see real numbers, FHA rules, rent control limits, and where it works best in the Valley. By Andrew Liberty.",
    date: "Oct 30, 2026",
    read: "8 min read",
    /* A hand holding a model house, from the stock artwork supplied with the
       project, cropped to 16:10 - see the body file's header. */
    img: "/images/blog/house-hacking-in-los-angeles.webp",
    imgWidth: 1600,
    imgHeight: 1000,
    tags: ["Buying Tips", "House Hacking", "Duplex", "Rent Control", "FHA Loans"],
  },
  {
    category: "Selling Strategy",
    /* The draft's H1 is "Selling a House in Los Angeles: A 2026 Guide From a
       Local Agent"; the title is the part before the colon so slugify() gives
       the agreed URL, /blog/selling-a-house-in-los-angeles. The full SERP
       title is metaTitle. */
    title: TITLES.sellLA,
    excerpt:
      "Transfer taxes, Measure ULA, the disclosures LA sellers need, hillside insurance questions and a sample net sheet. The steps in order, what each one costs, and where sellers get caught off guard.",
    metaTitle: "Selling a House in Los Angeles: 2026 Seller's Guide",
    metaDescription:
      "What it costs to sell a house in Los Angeles in 2026: transfer taxes, Measure ULA, disclosures, timeline and a sample net sheet, from a local agent.",
    date: "Oct 15, 2026",
    read: "19 min read",
    /* A Spanish-style bungalow in Los Angeles by ubeyonroad on
       Unsplash (free under the Unsplash License), cropped to 16:10 - see the
       body file's header. */
    img: "/images/blog/selling-a-house-in-los-angeles.webp",
    imgWidth: 1600,
    imgHeight: 1000,
    tags: ["Selling Strategy", "Los Angeles", "Transfer Tax", "Seller Disclosures", "Net Sheet"],
  },
  {
    category: "Buying Tips",
    title: TITLES.rentVsBuy,
    excerpt:
      "Rent or buy? The pros and cons side by side, a worked $400,000 cost example, how long until buying beats renting, and five questions that point you to your answer.",
    /* The draft's meta title is the article title itself. */
    metaTitle: "Pros and Cons of Renting Vs Buying a House",
    metaDescription:
      "Pros and cons of renting vs buying a house: see them side by side, plus a real $400,000 cost example and a 5-question check to find your answer.",
    date: "Oct 9, 2026",
    read: "7 min read",
    /* The hero that shipped in the draft: a model apartment block and a model
       house, each with its keys. 3:2. */
    img: "/images/blog/pros-and-cons-of-renting-vs-buying-a-house.webp",
    imgWidth: 1536,
    imgHeight: 1024,
    tags: ["Buying Tips", "Renting", "First-Time Buyers", "Home Costs", "Los Angeles"],
  },
  {
    category: "Neighborhoods",
    /* The draft's H1 is "Studio City vs Sherman Oaks: Which Is Better to Live
       In?"; the title is the part before the colon so slugify() gives the
       agreed URL, /blog/studio-city-vs-sherman-oaks. The full SERP title is
       metaTitle. */
    title: TITLES.studioCityVsShermanOaks,
    excerpt:
      "Same boulevard, different feel. Prices, walkability, commutes, schools and hillside risks compared, so you can pick the neighborhood that fits your life and your budget.",
    metaTitle: "Studio City vs Sherman Oaks: Which Is Better to Live In?",
    metaDescription:
      "Studio City vs Sherman Oaks: compare 2026 home prices, walkability, schools, commutes and hillside risks, then see which fits you best.",
    date: "Oct 8, 2026",
    read: "8 min read",
    /* Aerial of the Studio City hills by Logan Voss on Unsplash (free under
       the Unsplash License), cropped to 16:10 - see the body file's header. */
    img: "/images/blog/studio-city-vs-sherman-oaks.webp",
    imgWidth: 1600,
    imgHeight: 1000,
    tags: ["Neighborhoods", "Studio City", "Sherman Oaks", "San Fernando Valley", "Buying Tips"],
  },
  {
    category: "Buying Tips",
    title: TITLES.affordableLA,
    excerpt:
      "Lancaster and Palmdale for houses, Panorama City and Boyle Heights for city living. Typical prices, rents, and the commute trade-off for each, plus the costs to plan for beyond the price.",
    metaTitle: "Most Affordable Places to Live in Los Angeles (2026)",
    metaDescription:
      "The most affordable places to live in Los Angeles, with typical home prices, rents, and commute trade-offs for Lancaster, Palmdale, Panorama City, and more.",
    date: "Oct 7, 2026",
    read: "5 min read",
    img: "/images/blog/most-affordable-places-to-live-in-los-angeles.webp",
    imgWidth: 1264,
    imgHeight: 848,
    tags: ["Buying Tips", "Affordable Housing", "Renting", "Los Angeles", "Neighborhoods"],
  },
  {
    category: "Buying Tips",
    /* The draft's H1 is "How to Buy a Duplex in Los Angeles: A Buyer Guide";
       the title is the part before the colon so slugify() gives the agreed
       URL, /blog/how-to-buy-a-duplex-in-los-angeles. The full SERP title is
       metaTitle. */
    title: TITLES.buyDuplexLA,
    excerpt:
      "Loan options, rent control, and the numbers to check before you buy. How a Los Angeles duplex works for an owner-occupant or an investor, from pre-approval to taking over the tenancy.",
    metaTitle: "How to Buy a Duplex in Los Angeles: Buyer's Guide",
    metaDescription:
      "Learn how to buy a duplex in Los Angeles: loan options, rent control rules, the numbers to check, inspections, and each step from offer to closing.",
    date: "Oct 5, 2026",
    read: "15 min read",
    img: "/images/blog/how-to-buy-a-duplex-in-los-angeles.webp",
    imgWidth: 1600,
    imgHeight: 1065,
    tags: ["Buying Tips", "Duplex", "Rent Control", "Investment Property", "Los Angeles"],
  },
  {
    category: "Selling Strategy",
    title: TITLES.sellAsIs,
    /* Written for the card; the SERP copy supplied with the article is in
       metaTitle / metaDescription below. */
    excerpt:
      "Selling as-is is legal in California, but your disclosure duties don't change. What you must tell buyers, the Los Angeles rules that catch sellers off guard, and how listing compares with a cash offer once fees are counted.",
    metaTitle: "Selling a House As-Is in California | LA Agent Guide",
    metaDescription:
      "Selling a house as-is in California? Learn what you must still disclose, how as-is sales are priced, and how cash and agent offers compare.",
    date: "Oct 2, 2026",
    /* About twice the length of the other two posts, so the label says so. */
    read: "17 min read",
    img: "/images/blog/selling-a-house-as-is-in-california.webp",
    /* Supplied at 1200x630 (1.9:1) with its type close to both edges, so the
       16:10 cards cut "Seller's" and the sign. The webp is that artwork with
       45px of its own flat #0f2a2e background added top and bottom, making it
       5:3 like the other two posts — every card then crops it as gently as
       theirs. */
    imgWidth: 1200,
    imgHeight: 720,
    tags: ["Selling Strategy", "As-Is Sales", "Seller Disclosures", "Cash Offers", "Los Angeles"],
  },
  {
    category: "Selling Strategy",
    title: TITLES.sellInFall,
    /* Written for the card, where someone is browsing and deciding whether to
       open it. The SERP copy supplied with the article is in metaDescription —
       it leads with the keyword, which is right for a search result and wrong
       here. See the note on Post.metaTitle above. */
    excerpt:
      "Shorter days, falling leaves, and busy holiday calendars change how a home shows. How to price, prepare, light, and photograph yours so autumn works in your favour.",
    metaTitle: "Tips to Sell Your Home in the Fall | Seller Guide",
    metaDescription:
      "Tips to Sell Your Home in the Fall with practical advice on pricing, repairs, staging, curb appeal, photos, and showings to attract buyers.",
    date: "Sep 23, 2026",
    /* Same label as the featured post: the two bodies are within ~1% of each
       other on word count, so a different number would just read as noise. */
    read: "9 min read",
    img: "/images/blog/tips-to-sell-your-home-in-the-fall.webp",
    imgWidth: 1619,
    imgHeight: 971,
    tags: ["Selling Strategy", "Fall Market", "Home Staging", "Curb Appeal", "Seller Checklist"],
  },
];

const withSlug = (p: RawPost): Post => ({ ...p, slug: slugify(p.title) });

export const FEATURED: Post = withSlug(FEATURED_RAW);
export const POSTS: Post[] = POSTS_RAW.map(withSlug);
export const ALL: Post[] = [FEATURED, ...POSTS];

export const getPost = (slug: string): Post | undefined => ALL.find((p) => p.slug === slug);

/* `isPublished` used to live here as a hand-kept list of slugs. It now derives
   from the body registry instead — see isPublished() in app/blog/bodies. A post
   is published because it HAS an article, which is the fact the SEO rules
   actually care about; keeping a second list in step with the first was a bug
   waiting to happen. */
