import type { ReactNode } from "react";

/* Shared shell for the footer's legal pages (privacy, terms, accessibility).
   Plain, readable text column; the site header and footer come from the
   layout. */
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="section" style={{ paddingTop: "clamp(140px, 18vh, 200px)", paddingBottom: "clamp(80px, 10vh, 120px)" }}>
      <div className="container" style={{ maxWidth: 780 }}>
        <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", lineHeight: 1.1, margin: 0 }}>{title}</h1>
        <p style={{ marginTop: 12, opacity: 0.6, fontSize: 14 }}>Last updated {updated}</p>
        <div className="legal-body" style={{ marginTop: 40, lineHeight: 1.75, fontSize: 16 }}>
          {children}
        </div>
      </div>
    </main>
  );
}

export const CONTACT_LINE = (
  <>
    Andrew Liberty Team at Compass ·{" "}
    <a href="mailto:andrew.liberty@compass.com">andrew.liberty@compass.com</a> ·{" "}
    <a href="tel:+13107090581">(310) 709-0581</a>
  </>
);
