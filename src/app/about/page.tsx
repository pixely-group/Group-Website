import type { Metadata } from "next";

import AboutCTA from "@/components/about/AboutCTA";
import AboutHero from "@/components/about/AboutHero";
import Offices from "@/components/about/Offices";
import Team from "@/components/about/Team";
import { FOUNDED, TEAM } from "@/lib/company";
import {
  FeatureGrid,
  ServiceBand,
  ServiceShell,
} from "@/components/service/ServicePage";

export const metadata: Metadata = {
  title: "Pixely — About",
  description:
    "Pixely builds AI identity verification and fraud prevention, with payments, into one platform for Algeria, and connects it outward. SARL PIXELY, in Algiers.",
};

/**
 * Who Pixely is, in the service template's grammar so it performs like the
 * rest of the site: the statement, what is being built, how, by whom and
 * where, and the way to start a conversation.
 *
 * The standing rule holds: nothing invented. Every service line is the Core
 * services section's own, every principle is the globe's pillars and the
 * network narrative's, and every company fact comes from lib/company. The
 * founder, the founding date and the core team are the client's own
 * statements, kept there too. No figures, customers, partners or licences — and the principles say
 * how the platform is built, not what it is authorised to do.
 */
export default function AboutPage() {
  return (
    <ServiceShell>
      <AboutHero />

      <ServiceBand
        index="01 — What we're building"
        title="Six services, one platform."
        lede="Identity and AI fraud detection, with compliance, payments
          and wallets beside them, and the APIs that let others build on
          them."
        ground="bone"
      >
        <FeatureGrid
          items={[
            {
              label: "Identity",
              body: "Digital identity verification, eKYC and KYB, and authentication built for trust.",
            },
            {
              label: "AI services",
              body: "Fraud detection, intelligent automation and AI-assisted decisioning.",
            },
            {
              label: "Compliance",
              body: "Regulatory compliance, risk management and audit-ready reporting.",
            },
            {
              label: "Payments",
              body: "Real-time payments, transfers and merchant collections.",
            },
            {
              label: "eWallets",
              body: "Secure digital wallets for individuals, businesses and institutions.",
            },
            {
              label: "APIs and SDKs",
              body: "Developer-first APIs and SDKs for straightforward integration.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceBand
        index="02 — How we work"
        title="Four principles we build on."
        lede="In Algeria a payment and an identity still move through paper,
          branches and waiting. These four decide how the platform is
          built instead."
        ground="ink"
      >
        <FeatureGrid
          cols={2}
          items={[
            {
              label: "Settled in real time",
              body: "Person to person, business and merchant payments settle as they happen, without waiting for a nightly batch to clear the next working day.",
            },
            {
              label: "Proved once, trusted after",
              body: "A person or a business proves who they are once, and every service on the platform can rely on it after, so onboarding is not repeated.",
            },
            {
              label: "Compliance built in",
              body: "Compliance, risk management and audit-ready reporting are built into the platform. New services inherit them.",
            },
            {
              label: "Built in Algeria",
              body: "Built in Algeria, for Algeria. Personal data stays under Algerian law, and leaves the country only with the national authority's authorisation.",
            },
          ]}
        />
        <p
          data-fade
          className="type-label mt-14 max-w-3xl text-[0.625rem] leading-relaxed text-(--faint)"
        >
          These describe how the platform is designed and built; they are not
          a licence or a certification.
        </p>
      </ServiceBand>

      <ServiceBand
        index="03 — Who builds it"
        title="Founder-led."
        lede={`Pixely was founded in Algeria in ${FOUNDED} by ${TEAM[0].name}, who leads the company and its core team.`}
        ground="ink"
      >
        <Team />
      </ServiceBand>

      <ServiceBand
        index="04 — The company"
        title="Algiers."
        lede="SARL PIXELY is the company in Algeria, where the platform is
          built, and it operates this website."
        ground="bone"
      >
        <Offices />
      </ServiceBand>

      <AboutCTA index="05 — Get in touch" />
    </ServiceShell>
  );
}
