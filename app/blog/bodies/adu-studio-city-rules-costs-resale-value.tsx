import type { ReactNode } from "react";
import Link from "next/link";
import { Cta, ExternalLink, Table } from "./_parts";

/**
 * Body for "ADUs in Studio City: Rules, Costs and Resale Value".
 * Supplied as a Google Doc (December 2026). Rules were in flux when written:
 * the City's ADU ordinance update went before the Planning Commission in
 * November 2026, so re-check the hillside and condo points when editing.
 */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Can I build an ADU in Studio City?",
    a: "Most lots zoned for homes can, but the River Overlay, hillside fire-zone limits and the Mulholland plan can add steps or restrictions. Check your parcel first.",
  },
  {
    q: "How big can a Studio City ADU be?",
    a: "Detached up to 1,200 sq ft, attached up to half the house (1,200 sq ft max), and junior ADUs up to 500 sq ft. Lot rules can reduce those, but an 800 sq ft unit is generally protected.",
  },
  {
    q: "Do I need a permit?",
    a: "Yes. LADBS issues permits for ADUs in the City of Los Angeles, and unpermitted units create problems at sale.",
  },
  {
    q: "Is a garage conversion cheaper?",
    a: "Usually, by roughly a third to a half, because the structure already exists. You also lose the garage.",
  },
  {
    q: "Can I build an ADU on a hillside lot?",
    a: "It depends. The City's ordinance has restricted ADUs on lots in both a Very High Fire Hazard zone and a Hillside Area, and that rule is being revisited. Verify with LADBS.",
  },
  {
    q: "Will an ADU raise my property taxes?",
    a: "The new construction is generally reassessed at market value, but the rest of your assessment stays the same. Ask the County Assessor.",
  },
];

const AT_A_GLANCE: ReactNode[][] = [
  ["Who sets the rules?", "The City of Los Angeles, through LADBS and City Planning, under state law"],
  ["Typical size limits", "Detached up to 1,200 sq ft; attached up to half the house (1,200 sq ft max); junior ADU up to 500 sq ft"],
  ["Protected minimum", "The City generally can’t block an 800 sq ft unit with 4 ft side and rear setbacks"],
  ["Studio City twists", "River Improvement Overlay review, hillside fire-zone limits, Mulholland plan area"],
  ["Cost", "Roughly $250 to $450 per sq ft for a new detached unit; conversions cost less"],
  ["Time", "About 18 months from permit to completion on average in the City"],
  ["Property tax", "New construction is reassessed at market value, for the new portion only"],
  ["Rules in flux", "The City is rewriting its ADU ordinance"],
];

const COSTS: ReactNode[][] = [
  ["Garage conversion", "About $120 to $300 per sq ft", "Often 30% to 50% cheaper because the structure exists"],
  ["New detached, one story", "About $250 to $450 per sq ft", "Valley builders often quote $250 to $350"],
  ["Two-story or hillside", "Higher", "Engineering, access and grading push costs up"],
];

export default function AduStudioCityRulesCostsResaleValue() {
  return (
    <>
      <p>
        An accessory dwelling unit, or ADU, is a second home on your lot: a backyard cottage, a converted garage or
        a unit attached to the house. Studio City owners build them for family, for rent and for flexibility.
        Whether one pays off at resale is less clear than the sales pitches suggest.
      </p>
      <p>
        This guide covers the Studio City rules, realistic costs, what an ADU does to value and property tax, and
        what to check when you buy or sell a home with one. Rules are changing right now, so I flag where to verify.
      </p>

      <h2>ADUs in Studio City at a Glance</h2>
      <Table label="Studio City ADUs at a glance" head={["Question", "Short answer"]} rows={AT_A_GLANCE} />

      <h2>What Counts as an ADU?</h2>
      <p>There are three common types:</p>
      <ul>
        <li>
          <strong>Detached ADU.</strong> A separate backyard unit.
        </li>
        <li>
          <strong>Attached ADU or conversion.</strong> Part of the house, or a garage turned into living space.
        </li>
        <li>
          <strong>Junior ADU (JADU).</strong> Up to 500 sq ft inside the existing house, often a converted bedroom
          with its own entrance.
        </li>
      </ul>
      <p>
        For a live-in-one, rent-the-other example, see my{" "}
        <Link href="/blog/house-hacking-in-los-angeles">house hacking guide</Link>.
      </p>

      <h2>Studio City ADU Rules</h2>
      <p>Studio City follows the City of Los Angeles ADU ordinance and California state law. The basics:</p>
      <ul>
        <li>
          <strong>No minimum lot size,</strong> as long as a home exists or is proposed.
        </li>
        <li>
          <strong>4 ft side and rear setbacks</strong> for new construction.
        </li>
        <li>
          <strong>LADBS issues the permit.</strong> State law gives the City 60 days to approve or deny a complete
          application.
        </li>
        <li>
          <strong>An 800 sq ft unit is protected.</strong> Even where floor-area limits would cut it, local rules
          generally can’t block an 800 sq ft unit at 16 ft tall with 4 ft setbacks.
        </li>
      </ul>
      <p>Three Studio City issues change the plan:</p>
      <ol>
        <li>
          <strong>The River Improvement Overlay.</strong> Studio City’s flats run along the LA River, and many lots
          sit in the River Improvement Overlay. For a new build or exterior addition, City Planning issues an
          administrative clearance before LADBS will permit. Put it at the start of your schedule. Interior
          conversions are generally treated differently.
        </li>
        <li>
          <strong>Hillside and fire zones.</strong> The City’s ordinance has barred ADUs on lots in both a Very High
          Fire Hazard Severity Zone and a Hillside Area, with exceptions. California’s housing department told the
          City in 2024 that this conflicts with state law, so the rule is being revisited. If you own or want to buy
          a hillside lot, verify with LADBS, not a blog.
        </li>
        <li>
          <strong>The Mulholland Specific Plan area.</strong> Lots near Mulholland can face extra design review.
          Check your parcel on the City’s ZIMAS map before you plan.
        </li>
      </ol>

      <h3>The Rules Are Changing</h3>
      <p>
        The City is updating its ADU ordinance. The proposed update would align local rules with state law, allow
        ADUs to be sold as condominiums under AB 1033, and address hillside fire zones. A draft went before the City
        Planning Commission in November 2026. Check the{" "}
        <ExternalLink href="https://planning.lacity.gov/missing-middle-la-public-hearing">
          City Planning update page
        </ExternalLink>{" "}
        for the current status before you design anything.
      </p>

      <h2>What an ADU Costs</h2>
      <p>Published Los Angeles figures come mostly from builders, so treat them as ranges, not quotes.</p>
      <Table label="Studio City ADU costs" head={["Type", "Typical range", "Notes"]} rows={COSTS} />
      <p>
        Smaller units cost more per square foot, because design, engineering, permits and utility connections get
        spread over fewer feet. Always ask a builder what a quote includes. Many exclude design, permits, appliances
        and site work.
      </p>
      <p>
        <strong>Example:</strong> a 660 sq ft detached unit, about the size of a typical small Studio City ADU, at
        $300 to $450 per sq ft comes to roughly $198,000 to $297,000 in construction, before design, permits and
        fees.
      </p>
      <p>
        How long it takes: the City of Los Angeles averaged about 18 months from permit to completion for ADUs,
        according to a USC Lusk Center analysis reported by the Daily News. Plan for design and permitting before
        that clock starts.
      </p>

      <h2>Does an ADU Add Resale Value?</h2>
      <p>Yes, usually, but not dollar for dollar, and nobody has a reliable single number.</p>
      <ul>
        <li>
          <strong>Loan officers’ rule of thumb.</strong> The LA Times has quoted an investor who heard about 55
          cents of appraised value per dollar spent.
        </li>
        <li>
          <strong>Builder claims.</strong> Some builders say an ADU adds more than it costs. Those are marketing
          numbers.
        </li>
        <li>
          <strong>Why it varies.</strong> Appraisers lean on comparable sales, and ADU comps are scarce.
        </li>
      </ul>
      <p>Value usually holds up best when the unit:</p>
      <ul>
        <li>Is permitted and finaled, with a certificate of occupancy.</li>
        <li>Has a private entrance, its own utilities and its own parking or street access.</li>
        <li>Doesn’t swallow the yard.</li>
        <li>Fits the finish level of the main house.</li>
      </ul>
      <p>
        It holds up worst when the unit is unpermitted, shares walls with the main house or is a conversion buyers
        see as lost garage space.
      </p>
      <p>
        <strong>Should you build right before selling?</strong> Usually not. At 18 months to complete, the timing
        rarely works, and a new unit may not return its cost in the sale price. It makes more sense if you will hold
        the home for years, want family space, or want rental income. My{" "}
        <Link href="/blog/how-to-sell-your-house-in-studio-city">selling guide</Link> explains why I’m cautious
        about big projects right before listing.
      </p>

      <h2>Property Tax and Rent Rules</h2>
      <ul>
        <li>
          <strong>Property tax.</strong> Under Proposition 13, completed new construction is generally reassessed at
          market value, but only the new portion. The rest of the property keeps its existing assessed value. Ask
          the LA County Assessor how your project will be treated, and whether any exclusion applies.
        </li>
        <li>
          <strong>Rent rules.</strong> Rent stabilization and just-cause rules can apply depending on the unit type
          and the age of the main house. Confirm with the Los Angeles Housing Department before you underwrite rent.
        </li>
        <li>
          <strong>Rent comps.</strong> Pull current rents for similar Studio City units before you count on a
          number.
        </li>
      </ul>

      <h2>Buying or Selling a Home With an ADU</h2>
      <p>
        <strong>If you are buying,</strong> verify:
      </p>
      <ul>
        <li>The unit has a final permit and a certificate of occupancy.</li>
        <li>It has its own utilities, and any shared systems are documented.</li>
        <li>Insurance covers it, especially on a hillside.</li>
        <li>There is rental history you can verify, and the tenant situation is clear.</li>
      </ul>
      <p>
        <strong>If you are selling,</strong> know whether your unit is permitted. If it isn’t, don’t hide it. You
        can sometimes legalize it, price around it, or sell to a buyer who wants the project. LADBS has a{" "}
        <ExternalLink href="https://dbs.lacity.gov/sites/default/files/efs/forms/pc17/IB-P-BC-161-PermittingofUnpermittedDwellingUnderAB2533.pdf">
          streamlined process for certain unpermitted units under AB 2533
        </ExternalLink>
        , so ask about eligibility. For more, see my{" "}
        <Link href="/blog/how-to-sell-your-house-in-studio-city">selling guide</Link> and the guide to{" "}
        <Link href="/blog/selling-a-house-as-is-in-california">selling a house as-is in California</Link>.
      </p>

      <h2>What About Multifamily Lots?</h2>
      <p>
        Studio City has duplexes and small apartment buildings near the boulevard. Lots with an existing multifamily
        building can often convert non-living space, such as storage rooms or garages, and add detached units under
        the multifamily rules. The number depends on the building, so get a feasibility check before you count
        units.
      </p>

      <Cta title="Buying or Selling a Home With an ADU?" label="Talk to Andrew">
        I can pull comparable sales and check whether a lot’s rules fit your plan.
      </Cta>

      <h2>Is an ADU Right for You?</h2>
      <ul>
        <li>
          <strong>It fits if</strong> you will hold the home for years and want rental income or family space.
        </li>
        <li>
          <strong>Think twice if</strong> you plan to sell within a couple of years, or the lot is on a hillside in
          a fire zone.
        </li>
        <li>
          <strong>Get a feasibility check first</strong> if you are near the river, on a hillside, or in the
          Mulholland plan area.
        </li>
      </ul>

      <h2>FAQs</h2>
      {FAQS.map((f) => (
        <section key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </section>
      ))}

      <h2>Thinking About an ADU, or Buying a Home With One?</h2>
      <p>
        Andrew can pull comparable sales, check whether a lot’s rules fit your plan, and help you decide whether to
        build, buy or sell. <Link href="/contact">Talk to Andrew</Link> or{" "}
        <Link href="/home-valuation">request a free home valuation</Link>.
      </p>
      <p>
        <em>
          This is general information, not legal, tax or construction advice. Confirm current rules with LADBS and
          City Planning.
        </em>
      </p>
    </>
  );
}
