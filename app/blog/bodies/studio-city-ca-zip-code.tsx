import type { ReactNode } from "react";
import Link from "next/link";
import { Cta, ExternalLink, Table } from "./_parts";

/**
 * Body for "Studio City ZIP Codes, Area Code, Population and Sales Tax".
 * Supplied as a Google Doc (December 2026). Figures checked December 2026;
 * tax rates and population estimates change, so re-check on update.
 */

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Does my ZIP code decide which school my child attends?",
    a: "No. Public school assignment depends on your exact street address, so confirm it with the Los Angeles Unified School District before you sign a lease or make an offer.",
  },
  {
    q: "Do I need to dial the area code for a local call?",
    a: "Yes. Include the area code even when you call a neighbor, because two codes serve the same streets.",
  },
  {
    q: "Are groceries taxed in Studio City?",
    a: "Most food you buy to prepare at home is exempt from California sales tax. Hot prepared food and restaurant meals are usually taxable.",
  },
  {
    q: "Can I use a 91614 PO Box as my home address?",
    a: "A PO Box receives mail, but it does not show where you live. Banks, schools and government forms often ask for a street address.",
  },
];

const QUICK_FACTS: ReactNode[][] = [
  ["Main ZIP code", "91604"],
  ["Other ZIP codes", "91602, 91607, 91614 (PO Box)"],
  ["Area codes", "818 and 747"],
  ["Population (ZIP 91604)", "30,947 (2020 Census)"],
  ["Sales tax", "10.25%"],
  ["City and county", "City of Los Angeles, Los Angeles County"],
];

const ZIPS: ReactNode[][] = [
  ["91604", "Most of Studio City, including the flats and many hillside streets"],
  ["91602", "Shared with Toluca Lake and North Hollywood"],
  ["91607", "Shared with Valley Village and North Hollywood"],
  ["91614", "PO Boxes only"],
];

const POPULATION: ReactNode[][] = [
  ["2020 Census", "30,947", "ZIP code area 91604"],
  ["2000 Census", "34,034", "Studio City neighborhood boundaries drawn by the Los Angeles Times"],
];

const TAX: ReactNode[][] = [
  ["$100", "$10.25", "$110.25"],
  ["$1,000", "$102.50", "$1,102.50"],
  ["$5,000", "$512.50", "$5,512.50"],
];

export default function StudioCityCaZipCode() {
  return (
    <>
      <p>
        The main Studio City, CA ZIP code is 91604. Parts of the neighborhood also use 91602 and 91607, while 91614 is
        for PO Boxes.
      </p>
      <p>
        I work from an office on Ventura Place, and these questions come up often when people are planning a move.
        Below you will find the ZIP codes, area codes, population and sales tax in one place.
      </p>

      <h2>Studio City Quick Facts</h2>
      <p>These figures were checked in December 2026.</p>
      <Table label="Studio City quick facts" head={["Question", "Short answer"]} rows={QUICK_FACTS} />

      <h2>What Is the Studio City, CA ZIP Code?</h2>
      <p>
        Most homes and businesses in Studio City use 91604. The other codes depend on where the property sits or how
        the mail is delivered.
      </p>
      <Table label="Studio City ZIP codes" head={["ZIP code", "What it covers"]} rows={ZIPS} />
      <p>
        A ZIP code is a mail route, not a neighborhood boundary. Two homes a few blocks apart can have different codes,
        so check the exact address with the{" "}
        <ExternalLink href="https://tools.usps.com/zip-code-lookup.htm">USPS ZIP Code lookup</ExternalLink> before you
        file forms or order insurance quotes.
      </p>

      <h2>Why Some Studio City Addresses Say Los Angeles</h2>
      <p>
        Studio City is a neighborhood inside the City of Los Angeles, not a separate city. That is why a listing or
        public record may show &ldquo;Los Angeles, CA 91604&rdquo; for a home that locals call Studio City.
      </p>
      <p>
        My own listings show this. The condo at 4236 Longridge Avenue appears with a Los Angeles address and the 91604
        ZIP code.
      </p>
      <p>
        When you search for homes, try both the neighborhood name and the ZIP code. Searching one of them alone can
        hide properties you would want to see.
      </p>

      <h2>Studio City Area Code: 818 and 747</h2>
      <p>
        Studio City phone numbers use area codes 818 and 747. The 818 code is the long-time San Fernando Valley number,
        and many residents still treat it as part of the local identity.
      </p>
      <p>
        The California Public Utilities Commission{" "}
        <ExternalLink href="https://docs.cpuc.ca.gov/PUBLISHED/NEWS_RELEASE/81877.htm">
          added 747 to the same region
        </ExternalLink>{" "}
        because 818 was running short of numbers. Existing customers kept their numbers, and new 747 numbers started
        in 2009.
      </p>
      <p>
        You may also meet neighbors with 310 or 323 numbers. Mobile numbers move with their owners, so a phone number
        does not tell you where someone lives.
      </p>

      <h2>Studio City Population</h2>
      <p>
        ZIP code 91604 had 30,947 residents in the 2020 Census. You can explore newer estimates on the{" "}
        <ExternalLink href="https://data.census.gov/profile/ZCTA5_91604?g=860XX00US91604">
          U.S. Census Bureau profile for 91604
        </ExternalLink>
        .
      </p>
      <p>
        You will see other numbers online, and they are not always wrong. They often measure a different area or a
        different year.
      </p>
      <Table label="Studio City population figures" head={["Measure", "Residents", "What it counts"]} rows={POPULATION} />
      <p>
        Do not compare these two figures to judge growth. The neighborhood map and the ZIP code area do not share the
        same edges.
      </p>

      <h2>Studio City Sales Tax Rate</h2>
      <p>
        The sales tax rate in Studio City is 10.25%. Studio City follows the City of Los Angeles rate, which you can
        confirm in the{" "}
        <ExternalLink href="https://cdtfa.ca.gov/taxes-and-fees/rates.aspx">
          California Department of Tax and Fee Administration rate table
        </ExternalLink>
        .
      </p>
      <p>
        The rate rose from 9.75% on October 1, 2026, when Los Angeles County&rsquo;s voter-approved Measure ER added
        half a percent. Many websites still show the older number, so check the date on any rate you find.
      </p>
      <Table label="Sales tax examples at 10.25%" head={["Taxable purchase", "Sales tax at 10.25%", "Total"]} rows={TAX} />
      <h3>Home Sales Pay Transfer Tax Instead</h3>
      <p>
        You do not pay sales tax when you buy or sell a house. Sales in the City of Los Angeles carry a transfer tax,
        and higher-priced properties can also owe Measure ULA tax.
      </p>
      <p>
        Sellers should include both in their net sheet before they list. My guide on{" "}
        <Link href="/blog/how-to-sell-your-house-in-studio-city">how to sell your house in Studio City</Link> walks
        through a local example.
      </p>

      <h2>What the ZIP Code Does Not Tell You About a Home</h2>
      <p>
        A 91604 address covers very different property. A condo near Ventura Boulevard and a view home in the hills
        share the code, yet their prices, insurance and upkeep can be far apart.
      </p>
      <p>
        That is why I price homes by street and property type rather than by ZIP code. My{" "}
        <Link href="/real-estate-agent-in-studio-city">Studio City neighborhood guide</Link> breaks down the local
        pockets, and this comparison of{" "}
        <Link href="/blog/studio-city-vs-sherman-oaks">Studio City and Sherman Oaks</Link> helps if you are weighing
        both.
      </p>

      <h2>Studio City FAQs</h2>
      {FAQS.map((f) => (
        <section key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </section>
      ))}

      <Cta title="Thinking About Moving to Studio City?" label="Contact the Team" href="/contact">
        Knowing the Studio City, CA ZIP code is a good start, but the street you choose matters more. Browse this guide
        to <Link href="/blog/property-for-sale-in-studio-city-ca">property for sale in Studio City</Link> to see what
        different budgets can buy. When you are ready, <Link href="/contact">contact me</Link> or call{" "}
        <a href="tel:+13107090581">(310) 709-0581</a>. I will help you compare homes by location, monthly cost and fit.
      </Cta>

      <p>
        <em>
          Population figures and tax rates change. Verify current details with the linked agencies, and ask a tax
          professional about your own situation.
        </em>
      </p>
    </>
  );
}
