import type { Metadata } from "next";

import SolutionCTA from "@/components/solutions/SolutionCTA";
import SolutionHero from "@/components/solutions/SolutionHero";
import { Markers, ServiceFigures } from "@/components/solutions/parts";
import {
  FlowSteps,
  ServiceBand,
  ServiceShell,
} from "@/components/service/ServicePage";
import { topicHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Pixely — Startups",
  description:
    "Launch a financial product on one integration: accounts, payments, identity checks and fraud screening behind a single API, with a sandbox to build against and KYC and AML from the first user.",
};

/**
 * Solutions — Startups. The front page's first audience, expanded: its
 * headline, body, markers and rail from UseCases, and the six services from
 * Core services. Nothing invented — no time to first payment, no counts —
 * and the platform is described as what it is built to do.
 */
export default function StartupsPage() {
  return (
    <ServiceShell>
      <SolutionHero
        eyebrow="Solutions — Startups"
        title="Your product,"
        serif="launched"
        lede="Launch a financial product on one integration. Accounts,
          payments, identity checks and fraud screening sit behind a single
          API, so your team can work on the product itself."
        talk={{ label: "Talk to us", href: `/${topicHref("platform")}` }}
      />

      <ServiceBand
        index="01 — What you build on"
        title="One API for the whole platform."
        lede="A young product needs payments, somewhere to keep the money,
          proof of who its users are and a watch for fraud. On Pixely all
          four come through one integration."
        ground="bone"
      >
        <Markers
          items={[
            {
              value: "One API",
              label: "Payments, wallets, identity and AI",
              body: "One set of keys and one set of conventions across every service. A service you add later uses the same integration as the first.",
            },
            {
              value: "Sandbox",
              label: "Simulated rails to build against",
              body: "Every flow can be tested end to end, refusals and delays included, before a real dinar moves.",
            },
            {
              value: "Built in",
              label: "KYC and AML from the first user",
              body: "Identity verification and anti-money-laundering checks run inside the flow from day one.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceBand
        index="02 — How it runs"
        title="From sandbox to first user."
        lede="Four steps, in the order a team takes them. The first is a single
          call; the last is a conversation with us."
        ground="ink"
      >
        <FlowSteps
          steps={[
            {
              title: "Accounts API",
              body: "Users, wallets and accounts are created from your own backend. This is the first call, and the rest depend on it.",
            },
            {
              title: "Sandbox",
              body: "The platform's own endpoints and objects to build against, with no real money involved.",
            },
            {
              title: "Test rails",
              body: "Simulated settlement for transfers and collections, so success, delay and refusal are all met in testing first.",
            },
            {
              title: "Go-live review",
              body: "The integration and its compliance set-up reviewed with the Pixely team before anything moves for real.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceBand
        index="03 — What comes with it"
        title="Six services on one integration."
        lede="The parts a financial product is usually assembled from,
          already put together. Add each one when the product needs it."
        ground="bone"
      >
        <ServiceFigures
          items={[
            {
              file: "payments.js",
              name: "payments",
              label: "Payments",
              body: "Real-time payments, transfers and merchant collections, built to settle as they happen.",
            },
            {
              file: "ewallets.js",
              name: "wallet",
              label: "eWallets",
              body: "Secure digital wallets for your users, whether they are individuals or businesses.",
            },
            {
              file: "identity.js",
              name: "tablet",
              label: "Identity",
              body: "Document, face and fraud signals checked in one pass, so a user only has to be verified once.",
            },
            {
              file: "ai.js",
              name: "chat",
              label: "AI services",
              body: "Fraud detection and AI-assisted decisioning that run inside the transaction.",
            },
            {
              file: "compliance.js",
              name: "vault",
              label: "Compliance",
              body: "Risk management and audit-ready reporting, shared by every service.",
            },
            {
              file: "apis.js",
              name: "modules",
              label: "APIs and SDKs",
              body: "A REST API and drop-in kits for web and mobile, documented for the team that has to ship on them.",
            },
          ]}
        />
      </ServiceBand>

      <SolutionCTA
        index="04 — Get started"
        titleLines={["Build your", "first product"]}
        lede="Tell us what you are building and we will talk through the
          sandbox with you. Or go straight to developer access for the API
          reference and documentation."
        primary={{ label: "Talk to us", href: `/${topicHref("platform")}` }}
        secondary={{ label: "Developer access", href: "/developers" }}
      />
    </ServiceShell>
  );
}
