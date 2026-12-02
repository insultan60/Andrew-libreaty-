import type { Metadata } from "next";
import LegalPage, { CONTACT_LINE } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Andrew Liberty Team",
  description: "How the Andrew Liberty Team collects, uses and protects the information you share through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains what information the Andrew Liberty Team collects through andrewliberty.com and how it is used. By
        using this site, you agree to the practices described here.
      </p>
      <h2>Information you give us</h2>
      <p>
        When you fill in a contact, home valuation or search form, we collect the details you enter, such as your name, email
        address, phone number, property address and message. We use them only to reply to you, provide the real estate services
        you ask about, and keep you informed about properties and market updates you have requested.
      </p>
      <h2>Information collected automatically</h2>
      <p>
        Like most websites, this site and its service providers may record basic technical information such as your browser type,
        pages visited and approximate location, using cookies and similar tools. This helps us understand how the site is used
        and improve it. You can block or delete cookies in your browser settings.
      </p>
      <h2>Property search</h2>
      <p>
        Home search and listing pages are provided by a third-party IDX provider. Information you enter there, such as saved
        searches or account details, is also handled under that provider&rsquo;s own privacy policy.
      </p>
      <h2>Sharing</h2>
      <p>
        We do not sell your personal information. We may share it with Compass and with service providers who help us run the
        site or serve you (for example, email and hosting providers), or when required by law.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us to update or delete the information you have given us, or stop receiving emails at any time by using the
        unsubscribe link or contacting us. California residents may have additional rights under the California Consumer
        Privacy Act.
      </p>
      <h2>Contact</h2>
      <p>{CONTACT_LINE}</p>
    </LegalPage>
  );
}
