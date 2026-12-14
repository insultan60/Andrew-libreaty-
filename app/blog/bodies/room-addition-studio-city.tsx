import type { ReactNode } from "react";
import Link from "next/link";
import { Cta, ExternalLink, Table } from "./_parts";

/**
 * Body for "Room Addition vs Remodel vs ADU: What Adds the Most Value in Studio City".
 * Supplied as a Google Doc (December 2026). Cost figures are published Los
 * Angeles estimates; re-check them when the post is updated.
 */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Should I renovate before selling or sell as is?",
    a: "It depends on the condition of the home and how much time you have. Price both routes, including carrying costs and the risk of delays, then compare what you would keep.",
  },
  {
    q: "Does unpermitted space count in an appraisal?",
    a: "It can, but it gets extra scrutiny. Under Fannie Mae appraisal rules, an appraiser must comment on the quality of an unpermitted addition and any effect on market value.",
  },
  {
    q: "Can I live at home during construction?",
    a: "Often yes, for a limited project that stays outside your main living areas. Plan to move out or set up a temporary kitchen if utilities, the roof or large walls will be open.",
  },
  {
    q: "Is a garage conversion a good idea before a sale?",
    a: "Be careful. Some buyers will welcome the extra room, while others will miss covered parking and storage.",
  },
];

const AT_A_GLANCE: ReactNode[][] = [
  ["What you get", "More space in the main house", "Better use of existing space", "A separate living unit"],
  ["Rough cost", "$300 to $650 per sq ft", "About $30,000 for a minor kitchen update", "$250 to $450 per sq ft for a new detached unit"],
  ["Resale outlook", "Often returns less than it costs", "Strongest when kept modest", "Depends on permits, layout and buyer"],
  ["Best for", "Growing households staying put", "Dated homes, especially before a sale", "Rental income or family housing"],
];

const COST_VS_VALUE: ReactNode[][] = [
  ["Minor kitchen remodel", "$29,765", "$37,768", "126.9%"],
  ["Bathroom remodel", "$27,143", "$24,312", "89.6%"],
  ["Major kitchen remodel", "$86,214", "$49,079", "56.9%"],
  ["Primary suite addition", "$182,518", "$58,271", "31.9%"],
];

const DECIDE: ReactNode[][] = [
  ["Selling within a year", "Repairs, paint, landscaping and a minor kitchen or bath update"],
  ["Staying five years or more and short on space", "A room addition"],
  ["Wanting rent or a place for family", "An ADU"],
  ["Unsure about moving", "Compare the project cost with the price of a larger home"],
];

export default function RoomAdditionStudioCity() {
  return (
    <>
      <p>
        A small remodel usually returns more per dollar than a room addition in Studio City or a new ADU. An addition
        makes sense when your home truly lacks space, and an ADU fits owners who want rent or room for family.
      </p>
      <p>
        The right choice depends on your lot, your budget and how long you plan to stay. Here is how the three compare
        before you hire anyone.
      </p>

      <h2>Room Addition vs Remodel vs ADU at a Glance</h2>
      <Table
        label="Room addition, remodel and ADU compared"
        head={["Question", "Room addition", "Remodel", "ADU"]}
        rows={AT_A_GLANCE}
      />
      <p>Costs are published Los Angeles estimates, not quotes. Your design, soil and finishes can move them a lot.</p>

      <h2>Which Adds the Most Value?</h2>
      <p>
        For resale return, a minor kitchen remodel leads the three options. The{" "}
        <ExternalLink href="https://www.jlconline.com/cost-vs-value/2025/pacific/los-angeles-ca/">
          2025 Cost vs. Value Report for Los Angeles
        </ExternalLink>{" "}
        compares what a project costs with what it adds at sale.
      </p>
      <Table
        label="2025 Cost vs. Value figures for Los Angeles"
        head={["Midrange project in Los Angeles", "Job cost", "Resale value added", "Cost recouped"]}
        rows={COST_VS_VALUE}
      />
      <p>
        These are metro-wide survey averages, so they do not price your house. Still, the pattern is useful: the larger
        and more custom the project, the less of the money tends to come back.
      </p>
      <p>
        The report does not measure ADUs in this comparison. A loan officer&rsquo;s rule of thumb, quoted in the Los
        Angeles Times, puts it near 55 cents of appraised value per dollar spent, which is a rough guide rather than a
        matching study.
      </p>

      <h2>Room Addition in Studio City: Cost and Payoff</h2>
      <p>
        A room addition expands your main house with a bedroom, bathroom, family room or second story. It solves a
        space problem that new cabinets and paint cannot.
      </p>
      <h3>What It Costs</h3>
      <p>
        Los Angeles builders commonly publish estimates of about $300 to $500 per square foot for ground-floor work.
        Second-story additions often run $400 to $650, because the existing structure may need reinforcement.
      </p>
      <p>
        At those rates, a 300 square foot ground-floor addition would cost roughly $90,000 to $150,000. Bathrooms,
        kitchens and hillside foundations push a project higher, so collect at least three written bids.
      </p>
      <h3>When It Pays Off</h3>
      <p>
        An addition is easier to justify when your home is clearly smaller than its neighbors. Going from two bedrooms
        to three can bring the house into a wider pool of buyers.
      </p>
      <p>
        It is harder to justify when you would end up with the biggest, most expensive home on the block. Nearby sales
        limit what buyers will pay, no matter what you spent.
      </p>
      <p>
        The floor plan matters too. A bedroom you reach through another bedroom, or an addition that wipes out the
        yard, can cost you more appeal than it adds.
      </p>

      <h2>Remodeling the Space You Already Have</h2>
      <p>
        A remodel improves your home without making it bigger. It is usually faster, cheaper and less risky than new
        construction.
      </p>
      <h3>Kitchen: Minor vs Major</h3>
      <p>
        A minor update keeps the layout and refreshes what buyers see, such as cabinet fronts, counters, hardware and
        appliances. A major remodel can move walls, plumbing and wiring, and the Los Angeles figures above show how
        quickly the return falls.
      </p>
      <p>
        If you are selling within a year or two, I would start small. Choose clean, neutral finishes that a wide range
        of buyers can live with.
      </p>
      <h3>Bathrooms</h3>
      <p>
        A midrange bathroom remodel recovers most of its cost in the same report. Fix leaks, failed grout and poor
        ventilation first, because buyers and inspectors notice them.
      </p>

      <h2>Building an ADU</h2>
      <p>
        An accessory dwelling unit is a second home on your lot, with its own kitchen and bathroom. It can be a
        detached cottage, an attached unit or a converted garage.
      </p>
      <p>
        New detached units run about $250 to $450 per square foot before design and fees, while garage conversions are
        often cheaper. The process can also take well over a year, so it rarely suits an owner who plans to sell soon.
      </p>
      <p>
        Rental income is the main reason to build one. My guide to{" "}
        <Link href="/blog/adu-studio-city-rules-costs-and-resale-value">ADUs in Studio City</Link> covers size limits,
        local overlays, rent rules and resale in detail.
      </p>

      <h2>Flats vs Hills: How Your Lot Changes the Answer</h2>
      <p>
        In the flats, a single-story addition or detached ADU is often simpler to plan. Yard size, setbacks and lot
        coverage still decide how much you can build.
      </p>
      <p>
        The hills south of Ventura Boulevard are different. Slopes can call for soils reports, retaining walls,
        caissons and limited construction access, and fire zone rules may restrict an ADU.
      </p>
      <p>
        Prices also change from one pocket to the next. My{" "}
        <Link href="/real-estate-agent-in-studio-city">Studio City neighborhood guide</Link> explains those
        differences, which matter when you judge how far you can improve a home.
      </p>

      <h2>Permits and Property Tax</h2>
      <h3>Permits</h3>
      <p>
        Studio City projects go through the{" "}
        <ExternalLink href="https://ladbs.org/services/core-services/plan-check-permit">
          Los Angeles Department of Building and Safety
        </ExternalLink>
        . Additions, conversions and structural remodels need permits, and larger jobs go through plan check before
        work starts.
      </p>
      <p>Keep the approved plans and final inspection sign-off. A future buyer is likely to ask for them.</p>
      <h3>Property Tax</h3>
      <p>
        Under California rules,{" "}
        <ExternalLink href="https://www.boe.ca.gov/proptaxes/newconstructionproperty.htm">
          new construction can raise your assessed value
        </ExternalLink>
        , but only for the new work. The rest of your property keeps its existing Proposition 13 value.
      </p>
      <p>
        Normal repairs and like-for-like replacements generally do not count. A garage conversion or a remodel that
        makes the home substantially like new can, so ask the Los Angeles County Assessor before you begin.
      </p>

      <h2>How to Decide Before You Spend</h2>
      <p>Start with your timeline, then match the project to it.</p>
      <Table label="Choosing a project by timeline" head={["Your plan", "What I would consider first"]} rows={DECIDE} />
      <p>
        Next, look at recent sales of homes that already have what you want to build. If buyers on your street are not
        paying much more for that extra room, treat the project as a lifestyle purchase.
      </p>

      <h2>Frequently Asked Questions</h2>
      <section>
        <h3>{FAQS[0].q}</h3>
        <p>{FAQS[0].a}</p>
      </section>
      <section>
        <h3>{FAQS[1].q}</h3>
        <p>
          It can, but it gets extra scrutiny. Under{" "}
          <ExternalLink href="https://selling-guide.fanniemae.com/sel/b4-1.3-05/improvements-section-appraisal-report">
            Fannie Mae appraisal rules
          </ExternalLink>
          , an appraiser must comment on the quality of an unpermitted addition and any effect on market value.
        </p>
      </section>
      {FAQS.slice(2).map((f) => (
        <section key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </section>
      ))}

      <Cta title="Thinking About a Room Addition in Studio City?" label="Get a Free Home Valuation" href="/home-valuation">
        Get a clear picture of what your home is worth today before you draw plans. Request a{" "}
        <Link href="/home-valuation">free home valuation</Link>, and I will help you weigh the project against recent
        sales near you. If moving makes more sense, my guide on{" "}
        <Link href="/blog/how-to-sell-your-house-in-studio-city">how to sell your house in Studio City</Link> shows
        what to expect.
      </Cta>

      <p>
        <em>
          Cost and resale figures are estimates and change over time. This article is general information, not
          construction, tax or legal advice.
        </em>
      </p>
    </>
  );
}
