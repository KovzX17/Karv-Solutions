// ─────────────────────────────────────────────────────────────────────────────
// Karv Solutions — central company config. EDIT CONTACT DETAILS + LINKS HERE.
// Everything (header, footer, contact page, CTAs) reads from this one file.
// ─────────────────────────────────────────────────────────────────────────────

export const COMPANY = {
  name: "Karv Solutions",
  legalName: "Karv Solutions",
  tagline: "The people you call when it has to be right.",
  descriptor:
    "Karv Solutions brings together specialist teams in healthcare, marketing, astrology, education, hospitality and technology — each led by people who do only this, and who hold their work to a standard you can feel from the first conversation.",

  // Contact — edit these to change every CTA and the footer/contact page.
  email: "ruchira.kanetkar@gmail.com",
  phoneDisplay: "+91 94055 43053",
  whatsappNumber: "919405543053", // digits only, country code first
  city: "Pune, Maharashtra, India",

  year: 2026,
} as const;

/** WhatsApp deep-link with an optional pre-filled message. */
export function whatsapp(message?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Pre-filled mailto for general enquiries. */
export const CONTACT_MAILTO = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
  "Enquiry — Karv Solutions",
)}`;

// ─── Hospitality links ───────────────────────────────────────────────────────
// The Lonavala home-stay is a single 2BHK flat inside Ramana Eka Valley Resort.
// RESORT_INFO_URL points at the resort itself; HOMESTAY_BOOKING_URL is where the
// "Book your stay" CTA sends people.
//
// TODO: once the Airbnb listing for the flat is live, replace HOMESTAY_BOOKING_URL
// with that Airbnb URL. Until then it routes to WhatsApp so the CTA still works.
export const RESORT_INFO_URL = "https://share.google/8nLWVle524iNTgOJS";
export const HOMESTAY_BOOKING_URL = whatsapp(
  "Hi Karv Hospitality — I'd like to book the Lonavala home-stay (2BHK at Ramana Eka Valley).",
);
