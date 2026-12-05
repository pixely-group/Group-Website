import type { Metadata } from "next";

import SolutionCTA from "@/components/solutions/SolutionCTA";
import SolutionHero from "@/components/solutions/SolutionHero";
import { Markers } from "@/components/solutions/parts";
import {
  FeatureGrid,
  FlowSteps,
  ServiceBand,
  ServiceShell,
} from "@/components/service/ServicePage";
import { topicHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Pixely — Enterprises",
  description:
    "One control plane over every entity and account: entities, currencies and rails brought into a single ledger with role-based control, while the banks you already work with stay connected underneath.",
};

/**
 * Solutions — Enterprises. UseCases' second audience, expanded with the
 * security architecture's own vocabulary and Algeria's rails from lib/data.
 * Pixely sits above a group's banks; it does not claim to be one.
 */
export default function EnterprisesPage() {
  return (
    <ServiceShell>
      <SolutionHero
        eyebrow="Solutions — Enterprises"
        title="Every entity,"
        serif="governed"
        lede="One control plane over every entity and account. Entities,
          currencies and rails are brought into a single ledger with
          role-based control, while the banks you already work with stay
          connected underneath."
        talk={{ label: "Talk to us", href: `/${topicHref("platform")}` }}
      />

      <ServiceBand
        index="01 — What changes"
        title="One ledger for every entity."
        lede="A group's money is usually spread across subsidiaries, banks
          and spreadsheets, and seen whole once a month. The platform is
          built to show it whole all the time."
        ground="bone"
      >
        <Markers
          items={[
            {
              value: "One ledger",
              label: "Across entities and currencies",
              body: "Every subsidiary and account is written to one ledger, so the group position can be read directly, with no consolidation step.",
            },
            {
              value: "Real time",
              label: "Cash visibility through the day",
              body: "Balances update when the money moves. Treasury sees the position as it stands now.",
            },
            {
              value: "Roles",
              label: "Approvals that match your organisation",
              body: "Who may see, prepare and release a payment is set by entity, by amount and by role, to match how your group is run.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceBand
        index="02 — How it is set up"
        title="Modelled on your organisation."
        lede="Four pieces, each describing something the group already has.
          The platform is configured from them."
        ground="ink"
      >
        <FlowSteps
          steps={[
            {
              title: "Entity graph",
              body: "Parent, subsidiaries and branches, and the accounts each one holds, drawn once as the group really is.",
            },
            {
              title: "Approval matrix",
              body: "Who prepares, who approves and who releases, set per entity and per kind of payment.",
            },
            {
              title: "ERP sync",
              body: "Categorised movements flow into the accounting system you already run, with nothing to key in by hand.",
            },
            {
              title: "Audit export",
              body: "Every action, approval and movement exportable as one record, ready for the people who have to check it.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceBand
        index="03 — Underneath"
        title="Your banks stay where they are."
        lede="Pixely is designed to sit above the banking relationships a
          group already has, and does not replace them. It gives one place
          to see and govern accounts that stay where they are."
        ground="bone"
      >
        <FeatureGrid
          items={[
            {
              label: "Connected to your banks",
              body: "Accounts at the banks you already work with report into the one ledger. Nothing has to move for the group to see it whole.",
            },
            {
              label: "Algeria's own rails",
              body: "Built around the rails the country clears on: ARTS for real-time gross settlement, ATCI for interbank clearing and SWIFT for cross-border.",
            },
            {
              label: "Signed, scoped, recorded",
              body: "Every call signed, scoped and replay-protected, and what happened kept in an append-only, hash-linked record under dual control.",
            },
          ]}
        />
      </ServiceBand>

      <SolutionCTA
        index="04 — Get started"
        titleLines={["See the group", "whole"]}
        lede="Tell us how your group is structured: its entities, its banks
          and who approves what. We will walk you through how the
          platform is built to model it."
        primary={{ label: "Talk to us", href: `/${topicHref("platform")}` }}
      />
    </ServiceShell>
  );
}
