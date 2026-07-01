# Karv Solutions

The official marketing website for **Karv Solutions** — a multi-disciplinary group
spanning six verticals:

| Vertical | Brand | What it does |
| --- | --- | --- |
| Healthcare | **Karv Health Care** | Registered clinical establishment: virtual doctor consults, health assessments, psychology counselling, post-operative home care |
| Marketing | **Karv Marketing Services** | AI video, websites, social media & performance ad campaigns |
| Astrology | **Karv Astro Consultation** | Vedic astrology with Ruchira Kanetkar — Kundali, matching, career, gemstones, Vaastu |
| Education | **Karv Education (Knowledge Centre)** | CBSE/ICSE tuition (Class 5–10) & 11–12 Commerce Accounting, Pune & online |
| Hospitality | **Karv Hospitality** | Karv Day Care (Dhanori, Pune) + a Lonavala home-stay (Ramana Eka Valley) |
| Technology | **Karv Tech Services** | Custom software, AI agents & chatbots |

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3** with a bespoke navy + champagne-gold design system
- **framer-motion** for scroll reveals and micro-interactions
- Fully static — no backend or secrets required to run or deploy

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx          # global shell: fonts, metadata, header + footer
│  ├─ page.tsx            # homepage (hero, services grid, why-us, testimonials)
│  ├─ [service]/page.tsx  # dynamic page for each of the six verticals
│  ├─ about/ contact/     # company + contact pages
│  ├─ privacy/ terms/     # legal
│  └─ opengraph-image.tsx # social share image
├─ components/            # Header, Footer, ServicePage, Cards, Icons, etc.
└─ lib/
   ├─ company.ts          # ⭐ contact details, WhatsApp, booking links — EDIT HERE
   └─ services.ts         # ⭐ all six verticals' content — EDIT HERE
```

## Editing content

- **Contact info, phone, WhatsApp, email, booking links** → `src/lib/company.ts`
- **Everything about each service** (copy, offerings, testimonials, CTAs) → `src/lib/services.ts`

### Notes for the owner

- The **Lonavala home-stay** "Book your stay" CTA currently routes to WhatsApp.
  Once the Airbnb listing for the 2BHK flat is live, replace `HOMESTAY_BOOKING_URL`
  in `src/lib/company.ts` with the Airbnb URL.
- Testimonials are illustrative placeholders — swap them for real ones when ready.
