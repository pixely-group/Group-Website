/**
 * Who Pixely is, in law and on the map: the company, its office and how to
 * reach it. One place, because the footer, the contact section, the About
 * page and three legal documents all print these, and an address that is
 * typed six times is wrong in one of them by the second edit.
 *
 * The Algerian entity is as the client gave it: SARL PIXELY, Zone
 * Industrielle Rouiba, Section 7, Groupe 338, Rouiba, Algiers, registered
 * on the registre de commerce under RC 16/00–1054407 B25.
 *
 * SARL PIXELY operates the website, and its terms are governed by Algerian
 * law.
 */

export type Office = {
  /** The short name an office goes by on the page. */
  city: string;
  country: string;
  /** The legal entity at this address. */
  entity: string;
  /** Address lines, as they would be written on an envelope. */
  address: string[];
  /** Registration, printed as it is officially written. */
  registration: { label: string; value: string; href?: string };
  /** Optional: what the address is in law. */
  note?: string;
  phone?: { display: string; tel: string };
  email?: string;
  /** IANA zone, for the office's local time. */
  tz: string;
};

export const OFFICES: Office[] = [
  {
    city: "Algiers",
    country: "Algeria",
    entity: "SARL PIXELY",
    address: ["Zone Industrielle Rouiba", "Section 7, Groupe 338", "Rouiba, Algiers", "Algeria"],
    registration: { label: "RC", value: "16/00–1054407 B25" },
    phone: { display: "+213 (0) 5565 26391", tel: "+213556526391" },
    email: "contact@pixely.uk",
    tz: "Africa/Algiers",
  },
];

/** When the company was founded, as the founder gave it. */
export const FOUNDED = "December 2025";

export type Person = {
  name: string;
  role: string;
  /** What the person did to start or build the company, in one line. */
  founded?: string;
  /** Professional background, in one line. */
  background?: string;
  /** Where the person studied, one line per school. */
  education?: string[];
  /** Portrait, as a path under /public. */
  photo?: string;
};

/**
 * The people who lead the company, as the client gave them: the founder's
 * name, title, founding date, background and education are his own
 * statements, the last two as his November 2026 presentation prints them.
 * Nothing here is inferred — a person is added when the client names them.
 */
export const TEAM: Person[] = [
  {
    name: "Amine Laissoub",
    role: "Founder & CEO",
    founded: `Pixely, in Algeria, ${FOUNDED}`,
    background:
      "Two decades designing and building digital products for some of the UK’s best-known companies",
    education: [
      "USTHB — Mechanical Engineer, 1995–2002",
      "Bayes Business School, UK — MSc in Financial Technology and Innovation, 2022–2023",
    ],
    photo: "/team/amine-laissoub.jpg",
  },
];

/**
 * The core team, from the same presentation: each name with the title and
 * the portrait it prints there, in the order it prints them.
 */
export const CORE_TEAM: Person[] = [
  { name: "Lyes Terranti", role: "Tech Lead", photo: "/team/lyes-terranti.jpg" },
  { name: "Abdelmounaim Bouakouk", role: "Backend Engineer", photo: "/team/abdelmounaim-bouakouk.jpg" },
  { name: "Mohamed Boumendjel", role: "Frontend Engineer", photo: "/team/mohamed-boumendjel.jpg" },
  { name: "Djawad Ayache", role: "Product Designer", photo: "/team/djawad-ayache.jpg" },
  { name: "Rayane Benyoucef", role: "Software Engineer", photo: "/team/rayane-benyoucef.jpg" },
  { name: "Reda Mouffok", role: "DevOps Engineer", photo: "/team/reda-mouffok.jpg" },
  { name: "Kamel Ayache", role: "Technical Project Manager", photo: "/team/kamel-ayache.jpg" },
];

/** The company that operates the website and whose terms govern its use. */
export const OPERATOR = OFFICES[0];

/** Where the contact form's messages are delivered (CONTACT_INBOX overrides). */
export const CONTACT_INBOX = "hello@pixely.com";

/** The public address for questions about personal data and these documents. */
export const PRIVACY_EMAIL = "contact@pixely.uk";

/** When the legal documents were last revised, printed on each of them. */
export const LEGAL_UPDATED = "11 October 2026";

/** The site's public address: canonical URLs, Open Graph, the sitemap.
 *  www is the canonical host; bare pixely.uk serves the same site. */
export const SITE_URL = "https://www.pixely.uk";
