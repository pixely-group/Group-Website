import type { Metadata } from "next";

import { ProductHero } from "@/components/product/ProductChrome";
import CheckList, { type Check } from "@/components/service/CheckList";
import {
  FeatureGrid,
  FlowSteps,
  ServiceBand,
  ServiceCTA,
  ServiceShell,
} from "@/components/service/ServicePage";
import HairlineFigure from "@/components/ui/HairlineFigure";

export const metadata: Metadata = {
  title: "Pixely — Identity",
  description:
    "Identity verification and real-time fraud detection for fintechs: MRZ, OCR and NFC document authentication, liveness and face match, with every signal scored in the flow.",
};

/**
 * The Identity service page, built as its five siblings are: the service's
 * own Hairline figure in the hero, then the page in bands.
 *
 * The copy holds the site's standing rule: nothing invented. No
 * certification claims, no accuracy percentages, no latency figures. The
 * page says what each check does and what it stops.
 */

/* The five checks, in the order a verification runs them. */
const CHECKS: Check[] = [
  {
    title: "MRZ read",
    heading: "The machine-readable zone, read and checked.",
    body: "The machine-readable zone (three lines on the back of a national ID, two at the foot of a passport's photo page) is read and checksummed character by character. Alter one field and the arithmetic no longer agrees with the line it is printed on.",
    defeats: ["Reprinted data pages", "Altered dates", "Invented numbers"],
  },
  {
    title: "OCR capture",
    heading: "Every printed field, read off the page.",
    body: "Optical character recognition reads the whole document, the visual zone a human sees as well as the machine lines, and returns it as structured fields. What the page prints, what the MRZ encodes and what the chip holds have to be the same person.",
    defeats: ["Edited fields", "Font substitution", "Zone mismatches"],
  },
  {
    title: "NFC chip",
    heading: "The chip is signed by the issuing state.",
    body: "Biometric documents carry a chip signed by the state that issued them. Lay the phone on the document and the chip answers a live cryptographic challenge, which a copied chip cannot answer correctly.",
    defeats: ["Counterfeit documents", "Cloned chips", "Photo swaps"],
  },
  {
    title: "Liveness",
    heading: "A live face, checked from one capture.",
    body: "Passive liveness reads a single capture for the texture, depth and motion of a real face in a real room. The user is not asked to turn their head. The same check is designed to catch screens, prints, masks and injected video.",
    defeats: ["Printed photos", "Screen replays", "Masks", "Injected video"],
  },
  {
    title: "Face match",
    heading: "The face on the chip is the face in the room.",
    body: "The live face that passed liveness is matched against the portrait read from the document and its chip. With that, the document is genuine, the person is real, and the document belongs to that person.",
    defeats: ["Borrowed documents", "Stolen identities", "Lookalike fraud"],
  },
];

export default function IdentityPage() {
  return (
    <ServiceShell>
      <ProductHero
        eyebrow="Platform — Identity"
        title="Every user,"
        serif="proved"
        lede="Identity verification and real-time fraud detection for
          fintechs. We read the document and authenticate it down to its
          chip, check that the face is live and matches, and score every
          fraud signal while the user is still in the flow."
        figure={<HairlineFigure file="identity.js" name="tablet" />}
        topic="platform"
      />

      <ServiceBand
        index="01 — Know Your Customer"
        title="Five checks on every verification."
        lede="The document is read three ways and the face is checked twice.
          All five run in one pass."
        ground="bone"
      >
        <CheckList checks={CHECKS} />
      </ServiceBand>

      <ServiceBand
        index="02 — Real-time fraud detection"
        title="Fraud is scored during verification."
        lede="Fraud signals are scored during the verification and
          returned with the verdict, so you can decide before the session
          ends."
        ground="ink"
      >
        <FeatureGrid
          items={[
            {
              label: "Document forensics",
              body: "Tamper detection on every capture: replaced portraits, edited text, print artefacts and screen recaptures, judged against how the genuine document is built.",
            },
            {
              label: "Injection defence",
              body: "Virtual cameras, emulators and replayed streams are caught at the capture layer. The feed is authenticated before any frame is trusted.",
            },
            {
              label: "Device intelligence",
              body: "Rooted handsets, emulators, tampered clocks and repeated attempts all count against the session they come from.",
            },
            {
              label: "Velocity and reuse",
              body: "The same face or the same document appearing under different names is caught across your whole user base, as well as within a session.",
            },
            {
              label: "Watchlist screening",
              body: "Sanctions, politically exposed persons and adverse media at onboarding, then re-screened on whatever schedule your policy sets.",
            },
            {
              label: "Your rules, in the loop",
              body: "Every signal streams into your policy engine: approve, refuse or route to review in the same call, with the evidence attached to the verdict.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceBand
        index="03 — How it runs"
        title="From a camera to a verdict."
        lede="Four steps. Once an identity is proved on Pixely, later checks
          reuse the attestation and the user is not asked again."
        ground="bone"
      >
        <FlowSteps
          steps={[
            {
              title: "Capture",
              body: "The kit guides the capture. Glare and focus are checked on the device before anything is sent.",
            },
            {
              title: "Verify",
              body: "All five checks and the fraud signals run in one pass: print, machine lines, chip, face and device judged together.",
            },
            {
              title: "Attest",
              body: "The result is written to the ledger as a signed attestation: who was proved, when, and by which checks.",
            },
            {
              title: "Reuse",
              body: "The next product reads the attestation, so the user is not asked to verify again.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceBand
        index="04 — Beyond the document"
        title="What comes after verification."
        lede="The platform also verifies the companies behind the accounts,
          answers questions about a user without copying their data, and
          works inside your own stack."
        ground="ink"
      >
        <FeatureGrid
          items={[
            {
              label: "Business verification",
              body: "Registry records, beneficial owners and signatories for the companies you onboard, resolved to the people behind them. The same checks, applied to a business.",
            },
            {
              label: "Attribute proofs",
              body: "Answer questions without copying data. Over eighteen, resident, account holder: attested by the platform, carried by the user.",
            },
            {
              label: "APIs and SDKs",
              body: "A REST API and drop-in capture kits for web and mobile.",
            },
          ]}
        />
      </ServiceBand>

      <ServiceCTA
        index="05 — Get started"
        titleLines={["Prove your", "first user"]}
        lede="Create an account and run a verification against the sandbox,
          or talk to an engineer about your documents and your rules."
      />
    </ServiceShell>
  );
}
