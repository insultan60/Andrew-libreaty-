import type { Metadata } from "next";
import LegalPage, { CONTACT_LINE } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility | Andrew Liberty Team",
  description: "Our commitment to making andrewliberty.com usable for everyone.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility" updated="December 2026">
      <p>
        The Andrew Liberty Team wants everyone to be able to use this website, including people who use assistive technology. We
        aim to follow the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, and we keep improving the site as we update
        it.
      </p>
      <h2>What we do</h2>
      <p>
        We use clear headings, descriptive image text, readable color contrast and pages that work with a keyboard and screen
        readers. Some content, such as the property search provided by a third party, may not yet fully meet these standards.
      </p>
      <h2>Need help or found a problem?</h2>
      <p>
        If any part of this site is hard to use, please tell us. We will help you get the information you need another way and
        work to fix the issue.
      </p>
      <p>{CONTACT_LINE}</p>
    </LegalPage>
  );
}
