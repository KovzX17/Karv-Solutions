// ⚠️ TEMPLATE — a sensible starting Privacy Policy. Review with a professional
// before scaling. Contact details come from src/lib/company.ts.

import type { Metadata } from "next";
import LegalDoc, { LegalSection } from "@/components/Legal";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <LegalDoc
      title="Privacy Policy"
      lastUpdated="July 2026"
      intro={
        <>
          This Privacy Policy explains how {COMPANY.name} (&quot;we&quot;,
          &quot;us&quot;) handles the information you share when you contact us or
          use our services across healthcare, marketing, astrology, education,
          hospitality and technology.
        </>
      }
    >
      <LegalSection heading="Information we collect">
        <p>
          We collect only the information you choose to give us — such as your
          name, phone number, email and the details of your enquiry — when you
          contact us via WhatsApp, email, our contact form, or in person. For
          specific services (for example healthcare or education), we may collect
          additional details necessary to deliver that service, always with your
          knowledge.
        </p>
        <p>
          Our website may collect basic, anonymised technical data (such as page
          views) to help us improve it. We do not sell your personal data.
        </p>
      </LegalSection>

      <LegalSection heading="How we use your information">
        <p>
          We use your information solely to respond to your enquiry, provide the
          service you&apos;ve asked for, and keep you updated about it. Sensitive
          information shared for healthcare or counselling services is treated
          with strict confidentiality and used only for your care.
        </p>
      </LegalSection>

      <LegalSection heading="Sharing">
        <p>
          We do not sell or rent your personal information. We share it only with
          the specific Karv team handling your request, and with trusted service
          providers (such as messaging or hosting platforms) strictly to the
          extent needed to serve you.
        </p>
      </LegalSection>

      <LegalSection heading="Confidentiality">
        <p>
          Consultations — medical, psychological and astrological alike — are
          confidential. We do not disclose the content of your sessions to anyone
          without your consent, except where required by law.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <p>
          You can ask us to update or delete the information we hold about you at
          any time by contacting us at{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. You can also opt
          out of any updates we send.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about privacy? Email us at{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or message us on
          WhatsApp at {COMPANY.phoneDisplay}.
        </p>
      </LegalSection>
    </LegalDoc>
  );
}
