import type { IconName } from "@/components/Icons";
import {
  whatsapp,
  HOMESTAY_BOOKING_URL,
  RESORT_INFO_URL,
} from "@/lib/company";

// ─────────────────────────────────────────────────────────────────────────────
// The six Karv verticals. This single source of truth drives the homepage grid,
// the nav mega-menu, and every dedicated service page.
// ─────────────────────────────────────────────────────────────────────────────

export type Offering = {
  icon: IconName;
  title: string;
  body: string;
};

export type Cta = {
  label: string;
  href: string;
  note?: string;
  external?: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type SubService = {
  icon: IconName;
  name: string;
  location?: string;
  body: string;
  bullets: string[];
  cta: Cta;
};

export type Stat = { value: string; label: string };

export type Service = {
  slug: string;
  nav: string; // short nav label
  brand: string; // full brand, e.g. "Karv Health Care"
  category: string; // one-word category
  icon: IconName;
  accent: string; // hex
  accentRgb: string; // "r, g, b"
  short: string; // one-liner for cards/menu
  badge?: string; // small credibility tag on the hero
  hero: string; // hero headline
  heroLead: string; // hero paragraph
  sectionTitle: string; // "What we offer" heading
  sectionLead: string;
  offerings: Offering[];
  highlights: string[]; // "why us" bullets
  stats?: Stat[];
  subServices?: SubService[];
  person?: { name: string; role: string; bio: string };
  testimonials: Testimonial[];
  primaryCta: Cta;
  secondaryCta?: Cta;
};

export const SERVICES: Service[] = [
  // ── 1. HEALTH CARE ────────────────────────────────────────────────────────
  {
    slug: "health",
    nav: "Health Care",
    brand: "Karv Health Care",
    category: "Healthcare",
    icon: "homeHeart",
    accent: "#34D399",
    accentRgb: "52, 211, 153",
    short: "Doctors, counselling & home care — a registered clinical establishment.",
    badge: "Registered clinical establishment",
    hero: "Quality care, wherever you are.",
    heroLead:
      "A registered clinical establishment bringing qualified doctors, counsellors and trained nursing staff to your screen and your doorstep — so getting the right care never means the wait, the travel or the guesswork.",
    sectionTitle: "Care that meets you where you are",
    sectionLead:
      "From a quick video consult to weeks of post-surgery recovery, our clinical team covers the full arc of care.",
    offerings: [
      {
        icon: "video",
        title: "Virtual doctor consultations",
        body: "Tele and video appointments with a team of qualified doctors. Same-day slots, honest advice, and prescriptions where appropriate — all from home.",
      },
      {
        icon: "clipboard",
        title: "Health assessments",
        body: "Structured assessments for insurance processing and corporate wellness programmes, handled end to end with clear, documented reports.",
      },
      {
        icon: "mind",
        title: "Psychology counselling",
        body: "Confidential, judgement-free sessions with trained counsellors — for stress, anxiety, relationships, grief and everything life puts in the way.",
      },
      {
        icon: "homeHeart",
        title: "Post-operative home care",
        body: "Qualified, trained nursing staff for recovery at home: wound care, mobility support, monitoring and daily assistance — under real clinical supervision.",
      },
    ],
    highlights: [
      "Registered clinical establishment — not a directory",
      "Vetted, qualified doctors and counsellors",
      "Trained, background-checked home-care staff",
      "Clear reports for insurance and wellness",
      "Confidential by default",
    ],
    stats: [
      { value: "24/7", label: "Consultation access" },
      { value: "100%", label: "Confidential sessions" },
      { value: "4", label: "Care services under one roof" },
    ],
    testimonials: [
      {
        quote:
          "My father's post-op recovery was handled with such care. The nurse knew exactly what to watch for and kept us calm through all of it.",
        name: "Aditi Ranade",
        role: "Pune",
      },
      {
        quote:
          "Booked a video consult at 9pm on a Sunday. A real doctor, a real prescription, zero drama. This is how healthcare should feel.",
        name: "Rohan Deshpande",
        role: "Patient",
      },
    ],
    primaryCta: {
      label: "Book a consultation",
      href: whatsapp(
        "Hi Karv Health Care — I'd like to book a consultation.",
      ),
      note: "Same-day slots often available.",
      external: true,
    },
    secondaryCta: { label: "Talk to our team", href: "/contact" },
  },

  // ── 2. MARKETING ──────────────────────────────────────────────────────────
  {
    slug: "marketing",
    nav: "Marketing",
    brand: "Karv Marketing Services",
    category: "Marketing",
    icon: "target",
    accent: "#C084FC",
    accentRgb: "192, 132, 252",
    short: "AI video, websites, social & ads that actually move the needle.",
    badge: "Growth studio",
    hero: "Marketing that makes you unignorable.",
    heroLead:
      "AI-powered video, high-converting websites, always-on social and performance ad campaigns — a full growth studio that turns attention into customers and customers into revenue.",
    sectionTitle: "Everything your brand needs to grow",
    sectionLead:
      "One team for the whole funnel — from the first scroll-stopping frame to the click that becomes a sale.",
    offerings: [
      {
        icon: "film",
        title: "AI video production",
        body: "Scroll-stopping video at a speed and price traditional studios can't touch — ads, explainers, reels and product films, powered by AI and finished by humans.",
      },
      {
        icon: "globe",
        title: "Websites that convert",
        body: "Fast, beautiful, mobile-first websites built to sell — designed around your customer's journey, not just to look pretty.",
      },
      {
        icon: "share",
        title: "Social media management",
        body: "Consistent, on-brand posting across every channel. We plan, create, schedule and engage so your feed never goes quiet.",
      },
      {
        icon: "target",
        title: "Performance ad campaigns",
        body: "Meta and Google ads engineered around ROAS — sharp targeting, tested creative and weekly optimisation that spends every rupee where it earns.",
      },
    ],
    highlights: [
      "Strategy first, then creative, then spend",
      "AI speed with human taste",
      "Transparent reporting you can actually read",
      "Built for measurable ROI, not vanity metrics",
      "One team for the entire funnel",
    ],
    stats: [
      { value: "10x", label: "Faster video turnaround" },
      { value: "360°", label: "Full-funnel coverage" },
      { value: "Weekly", label: "Optimisation & reporting" },
    ],
    testimonials: [
      {
        quote:
          "They rebuilt our site and launched our first real ad campaign in three weeks. Leads tripled. We finally look like the company we are.",
        name: "Sneha Kulkarni",
        role: "Founder, D2C brand",
      },
      {
        quote:
          "The AI video work is genuinely next level. We got a month of content in days and it outperformed everything our old agency made.",
        name: "Karan Mehta",
        role: "Marketing Head",
      },
    ],
    primaryCta: {
      label: "Get a free strategy call",
      href: whatsapp(
        "Hi Karv Marketing — I'd like a free strategy call for my business.",
      ),
      note: "No obligation. We'll show you the gaps for free.",
      external: true,
    },
    secondaryCta: { label: "Start a project", href: "/contact" },
  },

  // ── 3. ASTRO CONSULTATION ─────────────────────────────────────────────────
  {
    slug: "astro",
    nav: "Astro",
    brand: "Karv Astro Consultation",
    category: "Astrology",
    icon: "star",
    accent: "#E9C46A",
    accentRgb: "233, 196, 106",
    short: "Vedic astrology with Ruchira Kanetkar. First reading on us.",
    badge: "Complimentary first session",
    hero: "Read the stars. Then move with certainty.",
    heroLead:
      "Authentic Vedic astrology consultations with Ruchira Kanetkar — Kundali, marriage matching, career, gemstones and Vaastu. Thoughtful, grounded guidance for the decisions that matter most. Your first reading is on us.",
    sectionTitle: "Guidance across every chapter of life",
    sectionLead:
      "Rooted in classical Vedic tradition, tailored to the questions you're actually asking.",
    person: {
      name: "Ruchira Kanetkar",
      role: "Vedic Astrologer",
      bio: "A dedicated Vedic astrologer who reads your chart with rigour and warmth — translating ancient science into clear, practical guidance you can act on with confidence.",
    },
    offerings: [
      {
        icon: "scroll",
        title: "Kundali & horoscope",
        body: "A detailed birth-chart reading that maps your strengths, timing and the road ahead — in language you can actually use.",
      },
      {
        icon: "heart",
        title: "Marriage matching",
        body: "Traditional guna-milan compatibility analysis for families and couples, done with care, honesty and discretion.",
      },
      {
        icon: "briefcase",
        title: "Career guidance",
        body: "Understand your natural direction and the most favourable timing for big career moves, changes and ventures.",
      },
      {
        icon: "gem",
        title: "Gemstone recommendation",
        body: "Precise, chart-based gemstone guidance — what to wear, when, and why, with no upselling.",
      },
      {
        icon: "compass",
        title: "Vaastu consultation",
        body: "Align your home or workplace with Vaastu principles for balance, harmony and flow — practical remedies, not superstition.",
      },
    ],
    highlights: [
      "Authentic Vedic tradition",
      "Grounded, practical, no fear-selling",
      "Complete privacy and discretion",
      "Available in person and online",
      "Your first session is complimentary",
    ],
    stats: [
      { value: "Free", label: "First consultation" },
      { value: "5", label: "Areas of guidance" },
      { value: "1:1", label: "Personal readings" },
    ],
    testimonials: [
      {
        quote:
          "Ruchira's reading was so accurate and so calming. She didn't scare me — she gave me clarity and a plan. I left lighter.",
        name: "Meghana Joshi",
        role: "Pune",
      },
      {
        quote:
          "We did the marriage matching for our daughter. Honest, detailed and handled with real sensitivity. Highly recommended.",
        name: "Sudhir Patwardhan",
        role: "Parent",
      },
    ],
    primaryCta: {
      label: "Book your free reading on WhatsApp",
      href: whatsapp(
        "Namaste Ruchira — I'd like to book my complimentary first astrology consultation.",
      ),
      note: "Your first reading is on us.",
      external: true,
    },
    secondaryCta: { label: "Ask a question", href: "/contact" },
  },

  // ── 4. EDUCATION ──────────────────────────────────────────────────────────
  {
    slug: "education",
    nav: "Education",
    brand: "Karv Education",
    category: "Education",
    icon: "book",
    accent: "#60A5FA",
    accentRgb: "96, 165, 250",
    short: "Knowledge Centre — CBSE/ICSE tuition & commerce accounting.",
    badge: "Knowledge Centre · Pune & online",
    hero: "Where marks improve and confidence follows.",
    heroLead:
      "Knowledge Centre by Karv Education — focused tuition for CBSE and ICSE students from Class 5 to 10, plus specialised Commerce Accounting for 11th and 12th. In Pune and online, in small batches that actually get attention.",
    sectionTitle: "Programmes built around real understanding",
    sectionLead:
      "Not rote learning — genuine understanding, steady practice, and teachers who notice when a student is stuck.",
    offerings: [
      {
        icon: "book",
        title: "CBSE & ICSE tuition · Class 5–10",
        body: "Core subjects taught the way each board actually examines them — with concept clarity, regular tests and doubt-solving that keeps students ahead.",
      },
      {
        icon: "calculator",
        title: "Commerce Accounting · Class 11–12",
        body: "Specialised coaching in Accountancy and commerce fundamentals — from journal entries to final accounts — built for board and beyond.",
      },
      {
        icon: "laptop",
        title: "Online & in-person in Pune",
        body: "Join us at our Pune centre or learn live online from anywhere. Same teachers, same rigour, your choice of format.",
      },
      {
        icon: "sparkle",
        title: "Small batches, real attention",
        body: "We keep batches small on purpose. Every student gets seen, questions get answered, and no one hides at the back.",
      },
    ],
    highlights: [
      "CBSE & ICSE, Class 5 to 10",
      "11th–12th Commerce Accounting specialists",
      "Small batches, individual attention",
      "Regular tests and progress updates",
      "Learn in Pune or live online",
    ],
    stats: [
      { value: "5–12", label: "Classes covered" },
      { value: "2", label: "Boards: CBSE & ICSE" },
      { value: "Small", label: "Batch sizes, by design" },
    ],
    testimonials: [
      {
        quote:
          "My daughter went from dreading maths to topping her class test. The teachers explain until it truly clicks. Worth every rupee.",
        name: "Vaishali Kale",
        role: "Parent, Class 8",
      },
      {
        quote:
          "The accounts coaching for 12th was fantastic — clear, patient and exam-focused. I finally understood the subject instead of memorising it.",
        name: "Aryan Shah",
        role: "Commerce student",
      },
    ],
    primaryCta: {
      label: "Book a free demo class",
      href: whatsapp(
        "Hi Knowledge Centre — I'd like to book a free demo class.",
      ),
      note: "Try a class before you commit.",
      external: true,
    },
    secondaryCta: { label: "Ask about batches", href: "/contact" },
  },

  // ── 5. HOSPITALITY ────────────────────────────────────────────────────────
  {
    slug: "hospitality",
    nav: "Hospitality",
    brand: "Karv Hospitality",
    category: "Hospitality",
    icon: "bed",
    accent: "#FB7185",
    accentRgb: "251, 113, 133",
    short: "A loving day care in Pune & a home-stay retreat in Lonavala.",
    badge: "Day care + home-stay",
    hero: "Places that feel like home.",
    heroLead:
      "Two kinds of care under one roof: a warm, safe day care where your child is loved and learns, and a serene home-stay in the Lonavala hills for when you need to breathe. Different needs — the same Karv attention to detail.",
    sectionTitle: "Two experiences, one standard of care",
    sectionLead:
      "Whether it's your little one's day or your own weekend away, we sweat the details so you don't have to.",
    offerings: [], // this vertical uses subServices instead
    subServices: [
      {
        icon: "baby",
        name: "Karv Day Care",
        location: "Dhanori, Pune",
        body: "A nurturing child day care in Dhanori where kids are cared for, taught and kept safe through the day. Structured learning, play and warmth — a place your child looks forward to, and you can trust.",
        bullets: [
          "Safe, supervised, child-friendly space",
          "Learning through play and structure",
          "Caring, trained staff",
          "Located in Dhanori, Pune",
        ],
        cta: {
          label: "Enquire about day care",
          href: whatsapp(
            "Hi Karv Day Care — I'd like details about the Dhanori day care.",
          ),
          external: true,
        },
      },
      {
        icon: "palm",
        name: "Lonavala Home-Stay",
        location: "Ramana Eka Valley, Lonavala",
        body: "Our private 2BHK home-stay inside Ramana Eka Valley Resort, Lonavala — a calm hill retreat for families and small groups. All the space and comfort of home, wrapped in the green quiet of the ghats.",
        bullets: [
          "Private 2BHK flat, sleeps a family or small group",
          "Inside Ramana Eka Valley Resort, Lonavala",
          "Hills, greenery and resort surroundings",
          "Ideal weekend escape from the city",
        ],
        cta: {
          label: "Book your stay",
          href: HOMESTAY_BOOKING_URL,
          note: "Airbnb listing coming soon.",
          external: true,
        },
      },
    ],
    highlights: [
      "Genuine, hands-on care — never outsourced attention",
      "Safe, clean and thoughtfully run",
      "Trusted by Pune families",
      "A retreat and a day care under one name",
    ],
    stats: [
      { value: "2", label: "Distinct experiences" },
      { value: "Pune", label: "Day care in Dhanori" },
      { value: "Lonavala", label: "Hills home-stay" },
    ],
    testimonials: [
      {
        quote:
          "I leave my son at Karv Day Care without a second of worry. He's happy, he's learning, and the staff genuinely love the kids.",
        name: "Priyanka Nene",
        role: "Working parent, Pune",
      },
      {
        quote:
          "The Lonavala flat was spotless and so peaceful. Woke up to the hills every morning. We're already planning to go back.",
        name: "Amit & Neha",
        role: "Weekend guests",
      },
    ],
    primaryCta: {
      label: "Enquire now",
      href: whatsapp("Hi Karv Hospitality — I'd like to know more."),
      external: true,
    },
    secondaryCta: {
      label: "See the resort",
      href: RESORT_INFO_URL,
      external: true,
    },
  },

  // ── 6. TECH SERVICES ──────────────────────────────────────────────────────
  {
    slug: "tech",
    nav: "Tech",
    brand: "Karv Tech Services",
    category: "Technology",
    icon: "code",
    accent: "#22D3EE",
    accentRgb: "34, 211, 238",
    short: "Custom software, AI agents & chatbots, built to ship.",
    badge: "Software & AI studio",
    hero: "Software and AI, built to actually ship.",
    heroLead:
      "Custom software, AI agents, chatbots and everything in between. We design, build and ship the tools that run your business — from a single automation to a full product — with modern engineering and zero jargon.",
    sectionTitle: "From idea to shipped, done right",
    sectionLead:
      "Whatever you need built — web, mobile, AI or automation — we bring the engineering to make it real and the taste to make it good.",
    offerings: [
      {
        icon: "code",
        title: "Custom software development",
        body: "Web and mobile apps, internal tools and platforms — architected to scale, built clean, and delivered on time.",
      },
      {
        icon: "bot",
        title: "AI agents & automation",
        body: "Autonomous AI agents that handle real work — research, operations, support and workflows — wired into the tools you already use.",
      },
      {
        icon: "chip",
        title: "Chatbots & assistants",
        body: "Smart chatbots for support, sales and lead-gen that answer instantly, sound like your brand, and never sleep.",
      },
      {
        icon: "layers",
        title: "Product & platform builds",
        body: "Have an idea? We take it from whiteboard to launched product — design, engineering and the AI layer, under one roof.",
      },
    ],
    highlights: [
      "Modern stack, clean, maintainable code",
      "AI-native — not bolted on as an afterthought",
      "From quick automations to full products",
      "Clear scope, clear timelines, no jargon",
      "Built to scale from day one",
    ],
    stats: [
      { value: "AI-native", label: "By default" },
      { value: "End-to-end", label: "Design to deploy" },
      { value: "Fast", label: "Ship cycles" },
    ],
    testimonials: [
      {
        quote:
          "They built our internal AI agent in weeks and it now does the work of two people. Sharp team, clean code, no hand-holding needed.",
        name: "Nikhil Rao",
        role: "Operations Lead",
      },
      {
        quote:
          "Our support chatbot went live in days and handles 70% of tickets on its own. It sounds exactly like our brand. Incredible.",
        name: "Tanvi Bhat",
        role: "Product Manager",
      },
    ],
    primaryCta: {
      label: "Start your build",
      href: whatsapp(
        "Hi Karv Tech — I have a project idea I'd like to discuss.",
      ),
      note: "Tell us the problem. We'll scope the build.",
      external: true,
    },
    secondaryCta: { label: "Book a scoping call", href: "/contact" },
  },
];

export const SERVICE_BY_SLUG: Record<string, Service> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s]),
);

export function getService(slug: string): Service | undefined {
  return SERVICE_BY_SLUG[slug];
}
