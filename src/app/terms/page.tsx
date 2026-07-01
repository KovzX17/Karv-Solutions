// ⚠️ TEMPLATE — a sensible starting Terms of Service. Review with a professional
// before scaling. Contact details come from src/lib/company.ts.

import type { Metadata } from "next";
import LegalDoc, { LegalSection } from "@/components/Legal";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <LegalDoc
      title="Terms of Service"
      lastUpdated="July 2026"
      intro={
        <>
          These Terms govern your use of {COMPANY.name} and the services we
          provide. By engaging any of our services, you agree to these Terms. If
          you don&apos;t agree, please don&apos;t use the services.
        </>
      }
    >
      <LegalSection heading="Our services">
        <p>
          {COMPANY.name} operates several service lines, including Karv Health
          Care, Karv Marketing Services, Karv Astro Consultation, Karv Education
          (Knowledge Centre), Karv Hospitality and Karv Tech Services. Each
          service has its own scope, which we&apos;ll confirm with you before we
          begin.
        </p>
      </LegalSection>

      <LegalSection heading="Healthcare disclaimer">
        <p>
          Karv Health Care is a registered clinical establishment. Virtual
          consultations, assessments and counselling are provided by qualified
          professionals but are not a substitute for emergency care. In a medical
          emergency, contact your local emergency services immediately.
        </p>
      </LegalSection>

      <LegalSection heading="Astrology & guidance">
        <p>
          Astrology consultations are offered for guidance and reflection. Any
          decisions you take based on a reading remain your own responsibility.
        </p>
      </LegalSection>

      <LegalSection heading="Bookings & payments">
        <p>
          Fees, schedules and deliverables are agreed with you before work begins
          or a booking is confirmed. Specific terms — including for the Lonavala
          home-stay and day-care services — will be shared at the time of booking.
        </p>
      </LegalSection>

      <LegalSection heading="Your responsibilities">
        <p>
          You agree to provide accurate information, to use our services lawfully,
          and to treat our staff and other clients with respect. For services
          involving children, you agree to complete any consent and safety
          formalities we request.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          Our services are provided in good faith and to a professional standard.
          To the fullest extent permitted by law, {COMPANY.legalName} is not
          liable for indirect or consequential losses arising from your use of our
          services.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these Terms">
        <p>
          We may update these Terms from time to time. Continued use of our
          services after changes means you accept the updated Terms.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these Terms? Email{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or message us on
          WhatsApp at {COMPANY.phoneDisplay}.
        </p>
      </LegalSection>
    </LegalDoc>
  );
}
