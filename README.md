# Pixely website

The public website of SARL PIXELY, served at [www.pixely.uk](https://www.pixely.uk/).

Pixely is an Algerian company building a platform for identity verification and fraud
prevention, with compliance, payments, e-wallets and developer APIs alongside. This
repository holds the marketing site only. No product code lives here.

## Stack

- Next.js (App Router) and React, written in TypeScript
- Tailwind CSS for styling
- GSAP and Lenis for scroll and motion
- Deployed on Vercel

## Running it locally

```bash
npm install
npm run dev
```

The site is then at http://localhost:3000.

```bash
npm run build
```

builds the production version.

## Where things are

- `src/app` holds the routes: the home page, the platform and solutions pages, the company
  pages and the legal documents.
- `src/components` holds the sections and the shared interface pieces.
- `src/lib` holds the content that several pages share: company details (`company.ts`), the
  menu (`menu.ts`) and the laws the legal framework page cites (`laws.ts`).
- `public/hairline` holds the line drawings used in the hero and under Core services.
- `public/team` holds the team portraits.

Company details are written once in `src/lib/company.ts` and read everywhere else, so an
address or a registration number only ever needs changing in one place.

## Contact

contact@pixely.uk
