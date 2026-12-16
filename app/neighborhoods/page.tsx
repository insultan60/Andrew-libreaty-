import type { Metadata } from "next";
import { ArrowRight } from "../components/icons";
import JsonLd from "../components/JsonLd";
import { abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Neighborhoods — Andrew Liberty Team | Studio City & Los Angeles Real Estate",
  description:
    "The Los Angeles neighborhoods the Andrew Liberty Team knows best — Studio City, Laurel Canyon, the Hollywood Hills, Sherman Oaks, Valley Village and Pasadena.",
  alternates: { canonical: "/neighborhoods" },
};

/* Places, not properties. The band under "Neighborhoods" shows four views that
   are recognisably Los Angeles, and none of them repeat anywhere else on the
   site — an earlier version reused three of the grid's own photos and the
   homepage hero frame, so the page showed the same pictures twice.

   All four are photos from Andrew's own listings (active and sold), pulled
   from his IDX feed: 1156 E Howard St (aerial), 4236 Longridge Ave,
   3170 Larga Ave and 1414 N Avenue 55. File names are kept from the stock
   photos they replaced. */
const HERO_GALLERY = [
  { src: "/images/neighborhoods/hillside-homes-hollywood-sign.jpg", alt: "Aerial view of a tree-lined street around one of Andrew Liberty's sold homes" },
  { src: "/images/neighborhoods/palm-lined-street.jpg", alt: "Living room in one of Andrew Liberty's Studio City listings" },
  { src: "/images/neighborhoods/city-below-the-hills.jpg", alt: "Spanish-style home sold by Andrew Liberty in Los Angeles" },
  { src: "/images/neighborhoods/santa-monica-mountains.jpg", alt: "Arched window and dining room in an Andrew Liberty listing" },
];

type Area = { name: string; img: string; alt: string; href: string; size: "tall" | "short" | "full" };
// Three columns. The first two weave one tall + one short tile (tall-short /
// short-tall) so the middle column's second tile rides up — the Figma masonry.
// The third holds a single tile stretched to the full column height: Pasadena
// used to sit under Hollywood Hills, but it has no page of its own, and every
// tile here links to its neighborhood's page.
const COLUMNS: Area[][] = [
  [
    { name: "Studio City", img: "/images/studio-city.jpg", alt: "Studio City, Los Angeles", href: "/real-estate-agent-in-studio-city", size: "tall" },
    { name: "Sherman Oaks", img: "/images/sold-sherman-oaks.jpg", alt: "Sherman Oaks, Los Angeles", href: "/real-estate-agent-in-sherman-oaks", size: "short" },
  ],
  [
    { name: "Laurel Canyon", img: "/images/laurel-canyon.jpg", alt: "Laurel Canyon, Los Angeles", href: "/real-estate-agent-in-laurel-canyon", size: "short" },
    { name: "Valley Village", img: "/images/sold-valley-village.jpg", alt: "Valley Village, Los Angeles", href: "/real-estate-agent-in-valley-village", size: "tall" },
  ],
  [
    { name: "Hollywood Hills", img: "/images/hollywood-hills.jpg", alt: "Hollywood Hills, Los Angeles", href: "/real-estate-agent-in-hollywood-hills", size: "full" },
  ],
];

// Same order as the client's copy doc. Plain text by the client's call — the
// photo tiles above are the links to each area's page.
const GLANCE: { name: string; homes: string; bestFor: string }[] = [
  { name: "Studio City", homes: "Single-family homes, condos, townhomes", bestFor: "Walkability and dining" },
  { name: "Sherman Oaks", homes: "Flat-street and hillside homes", bestFor: "A suburban feel near Ventura Boulevard" },
  { name: "Laurel Canyon", homes: "Hillside homes", bestFor: "Privacy and a wooded setting" },
  { name: "Valley Village", homes: "Single-family homes, multi-unit properties", bestFor: "Quiet streets near Studio City" },
  { name: "Hollywood Hills", homes: "Hillside homes with views", bestFor: "Views and privacy" },
  { name: "Pasadena, CA", homes: "Historic homes", bestFor: "Historic architecture and a walkable downtown" },
];

/* The guide pages each point back here via isPartOf, so this @id has to match
   the one they reference. Order follows the supplied schema. */
const LISTED_AREAS = [
  { name: "Studio City", path: "/real-estate-agent-in-studio-city", image: "/images/studio-city.jpg" },
  { name: "Sherman Oaks", path: "/real-estate-agent-in-sherman-oaks", image: "/images/sold-sherman-oaks.jpg" },
  { name: "Laurel Canyon", path: "/real-estate-agent-in-laurel-canyon", image: "/images/laurel-canyon.jpg" },
  { name: "Valley Village", path: "/real-estate-agent-in-valley-village", image: "/images/sold-valley-village.jpg" },
  { name: "Hollywood Hills", path: "/real-estate-agent-in-hollywood-hills", image: "/images/hollywood-hills.jpg" },
];

const COLLECTION = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${abs("/neighborhoods")}#webpage`,
  url: abs("/neighborhoods"),
  name: "Studio City & Los Angeles Neighborhood Guide",
  description:
    "Compare Los Angeles neighborhoods by price, home type, and lifestyle, from Studio City and Sherman Oaks to Laurel Canyon and the Hollywood Hills.",
  mainEntity: {
    "@type": "ItemList",
    name: "Studio City and Los Angeles neighborhoods served by Andrew Liberty",
    numberOfItems: LISTED_AREAS.length,
    itemListElement: LISTED_AREAS.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Place", name: a.name, url: abs(a.path), image: abs(a.image) },
    })),
  },
};

export default function NeighborhoodsPage() {
  return (
    <>
      <JsonLd data={COLLECTION} />
      {/* ============ HERO ============ */}
      <section className="hood-hero">
        <div className="container">
          <h1 className="hood-hero-title">Neighborhoods</h1>
          <div className="hood-hero-gallery">
            {HERO_GALLERY.map((g) => (
              <div className="hood-tile" key={g.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} loading="eager" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AREAS OF EXPERTISE ============ */}
      <section className="prop-section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">Areas of Expertise</h2>
            <p className="section-sub">Insight into the areas we know best — and why they make sense.</p>
          </div>
          <div className="areas-grid">
            {COLUMNS.map((col, i) => (
              <div className="areas-col" key={i}>
                {col.map((a) => (
                  <a
                    key={a.name}
                    href={a.href}
                    className={`area-card is-${a.size}`}
                    aria-label={`Explore ${a.name}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.img} alt={a.alt} loading="lazy" />
                    <span className="area-name">{a.name}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AT A GLANCE ============ */}
      <section className="hood-glance">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">Neighborhoods at a Glance</h2>
          </div>
          <div className="hood-glance-card reveal">
            <table className="hood-glance-table">
              <thead>
                <tr>
                  <th scope="col">Neighborhood</th>
                  <th scope="col">Typical homes</th>
                  <th scope="col">Best for</th>
                </tr>
              </thead>
              <tbody>
                {GLANCE.map((n) => (
                  <tr key={n.name}>
                    <th scope="row">
                      {n.name}
                    </th>
                    <td data-label="Typical homes">{n.homes}</td>
                    <td data-label="Best for">{n.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============ NOT SURE WHICH AREA FITS ============ */}
      <section className="prop-searchband-wrap hood-fit-wrap">
        <div className="container">
          <div className="prop-searchband hood-fit-band reveal">
            <div>
              <h2>Not Sure Which Area Fits?</h2>
              <p>
                Tell Andrew your budget, timing, and what you want from a neighborhood. He will
                point you to the areas worth seeing first.
              </p>
            </div>
            <a href="/contact" className="btn btn-gold btn-magnetic">
              <span>Contact Andrew</span>
              <ArrowRight />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
