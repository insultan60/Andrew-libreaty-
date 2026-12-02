import type { Metadata } from "next";
import LegalPage, { CONTACT_LINE } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | Andrew Liberty Team",
  description: "The terms that apply when you use andrewliberty.com.",
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>By using andrewliberty.com you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Information on this site</h2>
      <p>
        Listing, market and neighborhood information is provided for general information only. It is deemed reliable but is not
        guaranteed, and may change without notice. Please verify any detail that matters to your decision, such as square
        footage, school boundaries or pricing, independently.
      </p>
      <h2>No professional advice</h2>
      <p>
        Nothing on this site is legal, tax, financial or other professional advice. Please consult a qualified professional
        before making decisions based on it.
      </p>
      <h2>Content</h2>
      <p>
        The text, photos, video and design on this site belong to the Andrew Liberty Team or are used with permission. You may
        not copy or reuse them for commercial purposes without written permission.
      </p>
      <h2>Third-party links</h2>
      <p>
        This site links to other websites, including property search, Compass and social media. We are not responsible for their
        content or practices.
      </p>
      <h2>Fair housing</h2>
      <p>
        The Andrew Liberty Team is committed to the letter and spirit of the federal Fair Housing Act and equal opportunity in
        housing.
      </p>
      <h2>Changes</h2>
      <p>We may update these terms from time to time. Continued use of the site means you accept the current version.</p>
      <h2>Contact</h2>
      <p>{CONTACT_LINE}</p>
    </LegalPage>
  );
}
