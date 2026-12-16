import type { ReactNode } from "react";
import Link from "next/link";
import { Cta, ExternalLink, Table } from "./_parts";

/**
 * Body for "Silver Triangle Studio City: A Neighborhood Guide".
 * Supplied as a Google Doc (December 2026). Prices are asking prices and
 * dated market figures; re-check them when the post is updated.
 */

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is "Silver Triangle" an official neighborhood name?',
    a: "No. It's a local name, and one agent page says it comes from the area's slightly triangular shape. Because the lines aren't official, confirm the exact address with the listing agent or the city.",
  },
  {
    q: "How is it different from Colfax Meadows?",
    a: "Both sit in the Carpenter boundary, but local data shows the hills and flats trade separately. Colfax Meadows has its own film history: Patch says it housed actors and studio workers when Mack Sennett built his studio.",
  },
  {
    q: "How close is it to the studios and the airport?",
    a: "Travel sites list Radford Studio Center (formerly CBS Studio Center) about 0.4 miles away, Universal Studios Hollywood about 2.6 miles, and Hollywood Burbank Airport about 4.6 miles. Treat these as approximate, since the area has no fixed center point.",
  },
  {
    q: "Can I add an ADU or build a bigger home here?",
    a: "Often yes, but rules depend on your lot, slope, and zone. Start with my guide to ADUs in Studio City and the comparison of room additions, remodels and ADUs.",
  },
  {
    q: "Is the Silver Triangle a good area for investors?",
    a: "It's mostly single-family, so income opportunities usually come from ADUs or rebuilds rather than multifamily buildings. Compare current rents with purchase prices and run the numbers first. My house hacking guide shows how.",
  },
];

const AT_A_GLANCE: ReactNode[][] = [
  ["Location", "South of Ventura Boulevard, Studio City, ZIP 91604"],
  ["Common boundaries", "Ventura Boulevard (north), Laurel Canyon (west), Whitsett (east), Laurel Terrace (south)"],
  ["Terrain", "Flat streets near the Boulevard, hillside streets above"],
  ["Elementary school", "Carpenter Community Charter School (LAUSD, K-5). Confirm by address."],
  ["Typical homes", "Small ranches, Tudors, remodels, new construction, a few condos"],
  ["Asking prices in recent listings", "About $1.18 million to $3.15 million"],
  ["Studio City median sale price", "$1,810,000 (Resideline, six months to September 2026)"],
];

const HOMES: ReactNode[][] = [
  ["Fixer or small ranch", "2 bed, 1.5 bath home on Canton Drive, pitched as a project", "$1,179,900"],
  ["Tudor or traditional", "3 bed, 3 bath, 2,337 sq ft Tudor on Hillslope Street", "$1,995,000"],
  ["Lot with approved plans", "Goodland Avenue home with permits for a 6,597 sq ft modern house", "$2,888,000"],
  ["New construction", "6 bed, 6 bath, 5,028 sq ft traditional on Hollyglen Place", "$3,150,000"],
  ["Condo or townhome", "Units near Guerin Street, steps from the Boulevard", "Varies"],
];

const MARKET: ReactNode[][] = [
  ["Studio City median sale price (six months to September 2026)", "$1,810,000", "Resideline"],
  ["Middle half of Studio City sales", "$928,000 to $2,400,000", "Resideline"],
  ["Typical Studio City home value (August 2026)", "$1,568,123, up 3.2% in a year", "Zillow"],
  ["Median sale-to-list ratio", "0.993", "Zillow"],
  ["Silver Triangle median sale price (March 2024)", "$1,975,000", "Redfin"],
];

export default function SilverTriangleStudioCity() {
  return (
    <>
      <p>
        The Silver Triangle in Studio City is the pocket of homes just south of Ventura Boulevard, in{" "}
        <Link href="/blog/studio-city-ca-zip-code">ZIP code 91604</Link>. It sits in the flats, a short walk from the
        Boulevard&apos;s restaurants and shops, before the streets start to climb toward Fryman Canyon.
      </p>
      <p>
        Buyers like it for that mix of walkability and tree-lined streets. It also confuses them, because the name is
        informal, the edges blur, and prices run from fixer-uppers to new builds in the millions.
      </p>
      <p>
        I&apos;m Andrew Liberty, and my office is on Ventura Place in Studio City. This guide covers where the area
        sits, what homes cost, how schools work, and what to check on hillside lots. Every figure is dated and sourced
        so you can verify it yourself.
      </p>

      <h2>Silver Triangle at a Glance</h2>
      <Table label="Silver Triangle at a glance" head={["Item", "Detail"]} rows={AT_A_GLANCE} />
      <p>
        For the wider picture, see my <Link href="/real-estate-agent-in-studio-city">Studio City neighborhood guide</Link>{" "}
        or browse all <Link href="/neighborhoods">Los Angeles neighborhoods I serve</Link>.
      </p>

      <h2>Where Is the Silver Triangle in Studio City?</h2>
      <p>
        No official map exists. The name is local shorthand, so agents and neighbors draw the lines a little
        differently.
      </p>
      <p>
        The most common description puts Ventura Boulevard to the north, Laurel Canyon to the west, Whitsett to the
        east, and Laurel Terrace to the south, as described in a Patch neighborhood post. Ask three people and you may
        get three versions of the southern edge.
      </p>
      <h3>The flats near the Boulevard</h3>
      <p>
        The streets closest to Ventura Boulevard are flat and easy to walk. This is the part most people picture: older
        ranches and Tudors on mid-size lots, with a growing number of new builds mixed in.
      </p>
      <h3>The hillside streets above</h3>
      <p>
        Farther south the streets climb. Listings on these blocks advertise canyon and mountain views, and some sit just
        off Laurel Canyon Boulevard.
      </p>
      <p>
        The split matters when you price a home. One local data page notes that the Fryman and Silver Triangle hills
        trade apart from Colfax Meadows and the flatland blocks, so a comp from one rarely fits the other.
      </p>
      <p>
        To the south you&apos;ll find The Donas and Fryman Canyon. Colfax Meadows sits nearby and, like the Silver
        Triangle, falls inside the Carpenter school boundary according to Patch.
      </p>

      <h2>Silver Triangle Homes and What They Cost</h2>
      <p>
        The housing stock is mixed. You&apos;ll see small ranches from the 1930s, Tudors, remodeled family homes, newer
        construction, and a handful of condos near the Boulevard.
      </p>
      <p>
        The table below shows examples from listing sites. These are asking prices, not sold prices, so treat them as a
        sense of range rather than comps.
      </p>
      <Table label="Silver Triangle home types and asking prices" head={["Home type", "Example", "Asking price"]} rows={HOMES} />
      <p>Sources: listings on Canton Drive, Hillslope Street, Goodland Avenue and Hollyglen Place.</p>
      <p>
        At the top end, a sale at 12100 Hillslope Street was reported as the highest price and price per square foot in
        the Silver Triangle in 10 years. A single record sale doesn&apos;t set the market, but it shows where new
        construction can land.
      </p>
      <p>
        Older homes bring their own checks. A listing portal shows a median year built of 1957 for Studio City, so plan
        inspections for electrical, sewer lines, and foundations.
      </p>

      <h2>Silver Triangle Market Snapshot</h2>
      <p>
        Studio City-wide numbers are the best published anchor, and Silver Triangle figures need a closer look. Here is
        what the sources show.
      </p>
      <Table label="Silver Triangle and Studio City market figures" head={["Measure", "Figure", "Source"]} rows={MARKET} />
      <p>
        The wide Studio City range is the key detail. Condos and townhomes pull the median down, while houses push it
        up. One portal lists a median single-family sale price of $2,284,500 against $924,500 for townhouses.
      </p>
      <p>
        The Silver Triangle is mostly houses, so its numbers usually sit above the all-property figure. The Redfin
        number is old, so use it only as a reference point. Ask me for a current street-by-street comparison before you
        write an offer.
      </p>

      <h2>Schools Serving the Silver Triangle</h2>
      <p>
        Most listings here point to Carpenter Community Charter School, an LAUSD K-5 school at 3909 Carpenter Avenue. A
        local{" "}
        <ExternalLink href="https://patch.com/california/studiocity/best-studio-city-neighborhoods-silver-triangle">
          Patch post
        </ExternalLink>{" "}
        places the area inside the Carpenter boundary.
      </p>
      <p>
        For middle school, Walter Reed Middle School (grades 6 to 8, 4525 Irvine Avenue) is the public option within
        Studio City. Private schools nearby include Harvard-Westlake (grades 10 to 12), Campbell Hall (K-12), and
        Bridges Academy (grades 4 to 12).
      </p>
      <p>
        Check your exact address with LAUSD before you rely on any of this. Charter rules and attendance boundaries can
        change, and a listing&apos;s wording is not a guarantee.
      </p>

      <h2>Daily Life: Walkability, Dining and Parks</h2>
      <p>
        The northern blocks are the walkable part. One Studio City guide calls the stretch of Ventura Boulevard between
        Laurel Canyon Boulevard and Whitsett Avenue the most pedestrian-friendly, and that lines up with the Silver
        Triangle&apos;s edges.
      </p>
      <p>
        You can do coffee, groceries, and dinner on foot from many of these streets. For ideas, see my guide to the{" "}
        <Link href="/blog/best-restaurants-in-studio-city">best restaurants in Studio City</Link>.
      </p>
      <p>
        A car still helps. In a Trulia poll, 83% of respondents said a car is needed in Studio City, even though 85%
        called it walkable to restaurants. Metro Local line 218 runs along Laurel Canyon Boulevard south of Ventura, and
        the Metro B Line stops at Universal City/Studio City.
      </p>
      <h3>Parks and trails</h3>
      <p>
        Outdoor access is a big draw. Wilacre Park covers 128 acres at Fryman Road and Laurel Canyon Boulevard and holds
        the lower trailhead for the Betty B. Dearing trail.
      </p>
      <p>
        Moorpark Park, a small pocket park at Moorpark Street and Laurel Canyon Boulevard, has a play area and picnic
        tables. Fryman Canyon sits just south.
      </p>

      <h2>Hillside, Fire Zone and Insurance Checks</h2>
      <p>
        Slope and fire risk shape both price and insurance on the upper streets. Do these checks early, before you
        remove contingencies.
      </p>
      <ul>
        <li>
          <strong>Fire zone:</strong> Enter the address in the{" "}
          <ExternalLink href="https://osfm.fire.ca.gov/">Cal Fire hazard severity zone viewer</ExternalLink>.
        </li>
        <li>
          <strong>Insurance:</strong> Ask for quotes before you write the offer. If private carriers decline, price in
          the California FAIR Plan and any added coverage.
        </li>
        <li>
          <strong>Slope and drainage:</strong> Look at retaining walls, hillside drainage, and the soils or geology
          reports if the seller has them.
        </li>
        <li>
          <strong>Permit history:</strong> Check zoning and hillside flags on ZIMAS and permit records with LADBS. Older
          additions are often unpermitted.
        </li>
      </ul>
      <p>
        The flats carry fewer of these issues, but the same address checks still apply. My guide to{" "}
        <Link href="/blog/how-to-sell-your-house-in-studio-city">selling a house in Studio City</Link> walks through
        the hillside and fire-zone paperwork sellers should gather.
      </p>

      <h2>Who the Silver Triangle Fits</h2>
      <ul>
        <li>
          <strong>Families:</strong> The Carpenter boundary and walkable blocks are the main draw, though you should
          confirm enrollment by address.
        </li>
        <li>
          <strong>Buyers who want a house and a walkable street:</strong> Few Studio City areas combine both.
        </li>
        <li>
          <strong>Move-up buyers:</strong> Newer construction gives more space, at prices above $3 million in recent
          listings.
        </li>
        <li>
          <strong>Builders and investors:</strong> Lots with approved plans show that rebuilds are active here.
        </li>
      </ul>
      <p>
        It fits less well if your budget is under $1 million and you want a house. A listing portal shows a median
        townhouse sale price of $924,500, so condos and townhomes are the usual entry point.
      </p>
      <p>
        Still choosing between neighborhoods? Read my comparison of{" "}
        <Link href="/blog/studio-city-vs-sherman-oaks">Studio City vs Sherman Oaks</Link>, or see how Studio City
        compares with the{" "}
        <Link href="/blog/most-affordable-places-to-live-in-los-angeles">
          most affordable places to live in Los Angeles
        </Link>
        .
      </p>

      <h2>Buying or Selling in the Silver Triangle: My Notes</h2>
      <h3>If you&apos;re buying</h3>
      <p>
        Compare flats to flats and hills to hills. A hillside sale tells you little about a flat-lot home two streets
        from the Boulevard.
      </p>
      <p>
        For new construction, ask for permits, the builder&apos;s name, and warranty terms. For older homes, budget for
        inspections and read my tips on{" "}
        <Link href="/blog/how-to-negotiate-after-home-inspection-in-california">negotiating after an inspection</Link>{" "}
        and <Link href="/blog/real-estate-negotiation-tips-for-buyers">negotiation for buyers</Link>.
      </p>
      <p>
        If you&apos;re newer to the market, start with my guide to{" "}
        <Link href="/blog/how-to-buy-a-house-in-los-angeles">buying a house in Los Angeles</Link>. To see what&apos;s
        available now, browse <Link href="/blog/property-for-sale-in-studio-city-ca">property for sale in Studio City</Link>.
      </p>
      <h3>If you&apos;re selling</h3>
      <p>
        Buyers here check insurance and fire-zone status early, so have those documents ready before you list. Pricing
        should lean on recent sales of similar homes on your type of street, not on a neighborhood average.
      </p>
      <p>
        Walkability and the school boundary help your marketing, but they don&apos;t replace clean permit records.
        Request a <Link href="/home-valuation">free home valuation</Link> and I&apos;ll pull comparable sales for your
        block. For prep tips, see <Link href="/blog/tips-for-showing-your-house">tips for showing your house</Link>.
      </p>

      <h2>Silver Triangle FAQs</h2>
      {FAQS.slice(0, 1).map((f) => (
        <section key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </section>
      ))}
      <section>
        <h3>{FAQS[1].q}</h3>
        <p>
          Both sit in the Carpenter boundary, but local data shows the hills and flats trade separately. Colfax Meadows
          has its own film history:{" "}
          <ExternalLink href="https://patch.com/california/studiocity/best-studio-city-neighborhoods-colfax-meadows">
            Patch
          </ExternalLink>{" "}
          says it housed actors and studio workers when Mack Sennett built his studio.
        </p>
      </section>
      <section>
        <h3>{FAQS[2].q}</h3>
        <p>{FAQS[2].a}</p>
      </section>
      <section>
        <h3>{FAQS[3].q}</h3>
        <p>
          Often yes, but rules depend on your lot, slope, and zone. Start with my guide to{" "}
          <Link href="/blog/adu-studio-city-rules-costs-and-resale-value">ADUs in Studio City</Link> and the comparison
          of <Link href="/blog/room-addition-studio-city">room additions, remodels and ADUs</Link>.
        </p>
      </section>
      <section>
        <h3>{FAQS[4].q}</h3>
        <p>
          It&apos;s mostly single-family, so income opportunities usually come from ADUs or rebuilds rather than
          multifamily buildings. Compare current rents with purchase prices and run the numbers first. My{" "}
          <Link href="/blog/house-hacking-in-los-angeles">house hacking guide</Link> shows how.
        </p>
      </section>

      <Cta title="Is the Silver Triangle in Studio City Right for You?" label="Contact Andrew" href="/contact">
        It is if you want a house within walking distance of Ventura Boulevard and you can work with higher prices and
        a few hillside checks. If you&apos;re thinking about buying or selling here,{" "}
        <Link href="/contact">contact me</Link> and I&apos;ll pull sold homes for your block. You can also{" "}
        <Link href="/home-valuation">request a free home valuation</Link> or learn more{" "}
        <Link href="/team/andrew-liberty">about Andrew</Link>.
      </Cta>

      <p>
        <em>
          This guide is general information, not legal, tax, insurance or construction advice. Confirm current rules,
          school boundaries and fire-zone status with the relevant agencies before you buy or sell.
        </em>
      </p>
    </>
  );
}
