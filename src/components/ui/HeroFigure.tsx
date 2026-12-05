"use client";

import HairlineFigure from "@/components/ui/HairlineFigure";

/**
 * What the hero holds up now that the site opens on identity and fraud: the
 * Identity figure from Core services, grown to the hero's size. A tablet
 * rises, takes a face in, reads it and answers with a tick, then plays it
 * again; the pointer is the applicant. It is the client's own drawing, on
 * the same engine and unchanged, so the first thing on the page is drawn in
 * the same hand as the six services further down it.
 *
 * One place, because two things mount it and must agree: the travelling
 * wrapper on wide screens, and the hero itself everywhere else.
 */
export default function HeroFigure({ className = "" }: { className?: string }) {
  return (
    <HairlineFigure
      file="identity.js"
      name="tablet"
      solo
      className={className}
    />
  );
}
