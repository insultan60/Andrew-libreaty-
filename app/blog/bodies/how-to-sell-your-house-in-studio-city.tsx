import type { ReactNode } from "react";
import Link from "next/link";
import { Cta, ExternalLink, Table } from "./_parts";

/**
 * Body for "How to Sell Your House in Studio City: 2026 Guide".
 * Supplied as a Google Doc (December 2026). Market figures are fall 2026
 * (Resideline, Zillow, Redfin); the net sheet's non-tax lines are estimates.
 */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "How long does it take to sell a house in Studio City?",
    a: "Plan on roughly three months from prep to funding. Market data shows about 35 to 40 days to get under contract, plus about 30 days in escrow. Hillside and higher-priced homes can take longer.",
  },
  {
    q: "Do I have to make the repairs a buyer asks for?",
    a: "No. A repair list is a request. You can accept it, counter with a credit, or decline, and each choice changes your net.",
  },
  {
    q: "Do Studio City sellers pay transfer tax?",
    a: "Yes. Inside the City of Los Angeles, the combined county and city transfer tax is 0.56%, or $5,600 per $1,000,000.",
  },
  {
    q: "Is a hillside home harder to sell?",
    a: "It can be, mainly because of insurance and inspections. A clear zone, insurance and hardening record makes it easier to put under contract.",
  },
  {
    q: "Can I sell a home with an unpermitted ADU?",
    a: "You can, but you must disclose it. Talk to your agent first about legalizing it, pricing around it, or selling to a buyer who wants the project.",
  },
  {
    q: "Do I need an agent to sell in Studio City?",
    a: "California does not require one. Selling alone means handling pricing, disclosures, marketing and negotiation yourself. Get at least one agent’s net sheet first so you can compare.",
  },
];

const QUICK_FACTS: ReactNode[][] = [
  ["Typical sold price", "$1.78 million median over the last six months (Resideline). Zillow’s typical home value is about $1.57 million."],
  ["Time to sell", "About 35 days to contract (Resideline) or 40 days to pending (Zillow), plus about 30 days in escrow"],
  ["How homes sell vs. list", "Zillow shows 29.7% sold over list and 53.4% under, with a typical ratio of 0.993"],
  ["Transfer tax", "0.56% in the City of Los Angeles, or about $10,000 on $1.78 million"],
  ["Measure ULA", "Applies only above $5,400,000 in the City of Los Angeles"],
  ["Local issues", "Fire zones, hillside insurance, permits for additions and ADUs"],
];

const NET_SHEET: ReactNode[][] = [
  ["Sale price", "$1,780,000", ""],
  ["Total agent compensation (5%)", "−$89,000", "Negotiable. Illustrative rate"],
  ["County transfer tax", "−$1,958", "$0.55 per $500"],
  ["City base transfer tax", "−$8,010", "$2.25 per $500"],
  ["Measure ULA", "$0", "Price is under the $5.4M threshold"],
  ["Escrow and title, combined", "−$7,000", "Estimate. Get a quote"],
  ["LADBS report, pest and hazard reports", "−$700", "Estimate"],
  ["Repair credit after inspection", "−$15,000", "Estimate. Could be zero or much more"],
  [<strong key="s">Subtotal after costs</strong>, <strong key="v">$1,658,332</strong>, "About 6.8% of the price in costs"],
];

export default function HowToSellYourHouseInStudioCity() {
  return (
    <>
      <p>
        Selling a house in Studio City follows the same path as selling anywhere in Los Angeles: price it, disclose
        it, market it, negotiate, close. What changes is the map. A flat-lot cottage near Ventura Boulevard, a condo
        off Moorpark and a hillside view home sit in the same ZIP code and sell as three different markets.
      </p>
      <p>
        This guide covers what Studio City homes are selling for, what you will net, and the local issues that trip
        up sellers: hillside insurance, fire-zone paperwork and unpermitted additions. For the general steps, see my{" "}
        <Link href="/blog/selling-a-house-in-los-angeles">Los Angeles seller’s guide</Link>.
      </p>

      <h2>Quick Facts for Studio City Sellers</h2>
      <p>Figures are current as of fall 2026. Sources measure differently, so ranges appear where they disagree.</p>
      <Table label="Studio City seller quick facts" head={["Question", "Short answer"]} rows={QUICK_FACTS} />

      <h2>Is Now a Good Time to Sell in Studio City?</h2>
      <p>
        It is a workable market, not a frantic one. Zillow’s data through August 2026 shows a typical home value of
        about $1.57 million, up 3.2% over the year. Nearly 30% of homes sold over list price, but more than half sold
        under it.
      </p>
      <p>
        Both are true at once. Well-priced homes sell near asking, and overpriced ones sit and get cut. Zillow also
        counted 189 homes for sale against 46 new listings, so your home competes with a lot of inventory.
      </p>
      <p>
        Time on market depends on who is counting. Resideline measures about 35 days to contract, Zillow 40 to
        pending, and Redfin has shown about 62 days. They use different home types and date ranges, so compare like
        with like. For timing and seasonality, see my{" "}
        <Link href="/blog/selling-a-house-in-los-angeles">seller’s guide</Link> and{" "}
        <Link href="/blog/tips-to-sell-your-home-in-the-fall">fall selling tips</Link>.
      </p>

      <h2>What Is Your Studio City Home Worth?</h2>
      <p>
        A neighborhood median cannot price your house. In Resideline’s data, the middle half of Studio City sales
        closed between $975,000 and $2,350,000. That range comes from several different markets:
      </p>
      <ul>
        <li>
          <strong>Flats.</strong> Character homes from the 1920s to 1940s and postwar ranches on tree-lined streets
          behind Ventura Boulevard.
        </li>
        <li>
          <strong>Hillside and canyon streets.</strong> View lots, stepped construction and mid-century
          architecture, where access and insurance shape value.
        </li>
        <li>
          <strong>Condos and townhomes.</strong> Concentrated along and just off Ventura, often the entry point into
          the neighborhood.
        </li>
        <li>
          <strong>New construction and luxury.</strong> Large builds and estates, concentrated in the hills and
          Longridge area.
        </li>
      </ul>
      <p>
        Sales on my <Link href="/real-estate-agent-in-studio-city">Studio City page</Link> range from condos in the
        $700,000s to homes above $3 million. Price from the right pocket, not the average.
      </p>
      <p>A good comparative market analysis for Studio City:</p>
      <ul>
        <li>Uses sales from the last 60 to 90 days on the same street pattern or school boundary.</li>
        <li>Adjusts for lot, condition, parking, pool, views and a permitted ADU.</li>
        <li>
          Notes the Ventura Boulevard effect. Homes within walking distance of the boulevard carry a premium, and the
          streets closest to it carry noise.
        </li>
        <li>Checks the school boundary. LAUSD attendance depends on the exact address, and buyers ask.</li>
        <li>Looks at what did not sell. Expired and cancelled listings show where buyers stopped.</li>
      </ul>
      <p>
        Want a first read? Start with my <Link href="/home-valuation">home valuation page</Link>, and I will follow
        up with actual comparable sales.
      </p>

      <h2>What You Will Net: A Studio City Example</h2>
      <p>
        This is an example of the math, not a quote. Only the transfer tax is calculated from the City’s rates.
        Every other line is an estimate.
      </p>
      <p>
        <strong>Assumptions:</strong> a $1,780,000 sale (the recent Studio City median) inside the City of Los
        Angeles, and a 5% total commission.
      </p>
      <Table label="Sample Studio City seller net sheet" head={["Item", "Amount", "Note"]} rows={NET_SHEET} />
      <p>
        Your loan payoff comes out of this same number. The lines that move the result most are the commission you
        negotiate, the credits you agree to during escrow, and whether ULA applies. I run a net sheet before listing
        and again before accepting an offer. For the full cost breakdown, see the{" "}
        <Link href="/blog/selling-a-house-in-los-angeles">seller’s guide</Link>.
      </p>

      <Cta title="Want Your Own Net Sheet?" label="Get a Free Valuation" href="/home-valuation">
        I will price your home from recent sales on your street and show what you would keep.
      </Cta>

      <h2>Hillside, Fire Zone and Insurance Issues</h2>
      <p>
        Hillside streets climb toward Mulholland, and buyers ask about insurance on them before they ask about the
        kitchen. Cal Fire’s 2025 maps now show moderate, high and very high hazard zones, and the very high areas in
        Southern California grew.
      </p>
      <p>Before you list a hillside or canyon home:</p>
      <ul>
        <li>
          <strong>Check your zone</strong> on{" "}
          <ExternalLink href="https://osfm.fire.ca.gov/what-we-do/community-wildfire-preparedness-and-mitigation/fire-hazard-severity-zones">
            Cal Fire’s viewer
          </ExternalLink>
          . The Natural Hazard Disclosure report will also state it.
        </li>
        <li>
          <strong>Order defensible-space paperwork early</strong> if your zone requires it, so it does not hold up
          escrow.
        </li>
        <li>
          <strong>Gather hardening details:</strong> roof type, vents, siding and any ember-resistant upgrades.
        </li>
        <li>
          <strong>Know your insurance history,</strong> including whether you were renewed or dropped. A buyer’s
          agent will want to estimate the carrying cost.
        </li>
        <li>
          <strong>Review retaining walls and drainage</strong> before the buyer’s inspector does.
        </li>
      </ul>
      <p>
        The flats of Studio City raise these questions less often, but they still come up. My{" "}
        <Link href="/blog/selling-a-house-in-los-angeles">seller’s guide</Link> covers the disclosure rules and
        insurance data in more depth.
      </p>

      <h2>Permits, ADUs and Unpermitted Work</h2>
      <p>
        Many Studio City homes date from the 1920s through the 1960s, and decades of owners add rooms. Garage
        conversions, enclosed patios and backyard units built without permits show up in inspections and in City
        records.
      </p>
      <ul>
        <li>
          <strong>A permitted ADU</strong> can add value, but only if it is documented. State law makes second units
          easier on many lots, and{" "}
          <ExternalLink href="https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units">
            HCD publishes the current rules
          </ExternalLink>
          . My guide to{" "}
          <Link href="/blog/adu-studio-city-rules-costs-and-resale-value">ADUs in Studio City</Link> covers the local
          rules, costs and resale value.
        </li>
        <li>
          <strong>An unpermitted unit</strong> has to be disclosed. You can sometimes legalize it, price around it,
          or sell to a buyer who wants the project.
        </li>
        <li>
          <strong>Tell your agent before you list.</strong> It changes pricing, marketing and timing.
        </li>
      </ul>
      <p>
        If the home needs work you would rather not do, see my guide to{" "}
        <Link href="/blog/selling-a-house-as-is-in-california">selling a house as-is in California</Link>.
      </p>

      <h2>Preparing and Marketing Your Home</h2>
      <p>Spend where an inspector and the listing photos will look:</p>
      <ul>
        <li>
          <strong>Fix what an inspector will flag,</strong> such as leaks, electrical hazards and an old water
          heater.
        </li>
        <li>
          <strong>Treat the yard as living space.</strong> In Studio City, a usable yard or patio is part of the
          floor plan.
        </li>
        <li>
          <strong>Paint, clean and declutter.</strong> Neutral paint and clean windows do more per dollar than most
          renovations.
        </li>
        <li>
          <strong>Skip a major remodel right before listing.</strong> Ask for recent sales with and without the work
          first.
        </li>
        <li>
          <strong>Use professional photos,</strong> and ask how any edited images will be labeled under California’s
          2026 rule.
        </li>
      </ul>
      <p>
        My <Link href="/blog/tips-for-showing-your-house">tips for showing your house</Link> cover what to do once
        buyers start touring.
      </p>

      <h2>Questions to Ask a Studio City Listing Agent</h2>
      <ul>
        <li>How many Studio City homes like mine did you sell in the last year, and on which streets?</li>
        <li>What is my net after every cost, not just the list price?</li>
        <li>How do you handle hillside, fire-zone or unpermitted-work issues?</li>
        <li>What is your plan if the first two weeks bring no offer?</li>
        <li>What do you charge, and what is negotiable?</li>
      </ul>
      <p>Meet at least two agents before you decide.</p>

      <h2>FAQs</h2>
      {FAQS.map((f) => (
        <section key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </section>
      ))}

      <h2>Thinking About Selling in Studio City?</h2>
      <p>
        Get a price built from recent sales on your street and a net sheet that shows what you would keep.{" "}
        <Link href="/home-valuation">Request a Free Home Valuation</Link> or{" "}
        <Link href="/contact">schedule a consultation</Link>.
      </p>
      <p>
        <em>
          This is general information, not legal or tax advice. For an estate, trust, divorce or known major defect,
          talk to a real estate attorney.
        </em>
      </p>
    </>
  );
}
