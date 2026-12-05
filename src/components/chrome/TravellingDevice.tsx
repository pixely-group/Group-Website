"use client";

import { useEffect, useRef } from "react";
import HeroFigure from "@/components/ui/HeroFigure";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";

/** Where the travel begins, as a fraction of the hero's height scrolled. */
const BEGIN = 0.14;
/** How far from the seam the figure parks; negative is above it. Its centre
 *  lands a little above the join, so the whole drawing stands clear of the
 *  manifesto's scrim and of the copy under it. The wallet phone this used to
 *  carry parked 120 below and sank into that scrim: a tall device read well
 *  half-submerged, and a drawing with its story in the middle does not. */
const DROP = -18;
/** Scale on arrival. It comes forward a little as it reaches the centre of
 *  the page, where it is the only thing on the screen. */
const LANDED = 1.12;

/**
 * The hero's figure is fixed to the viewport rather than parked inside the
 * hero, because it has to outlive it — an element positioned inside a
 * section cannot leave that section.
 *
 * In the hero it is untouched: the Identity figure playing its story beside
 * the copy, answering the pointer. Scrolling carries it to the centre of the
 * screen, and it arrives on the seam between the hero and the manifesto.
 *
 * Then it stops. Not held against the viewport — actually stopped, pinned to
 * that point on the page, so it scrolls away with everything else instead of
 * following the reader down the document.
 *
 * Driven from one ticker rather than scrubbed tweens: position, scale and
 * the stop are all functions of the same scroll value, and reading them in
 * one tick is the only way they cannot disagree. Lenis runs on this clock
 * too, so the smoothing is already applied by the time we read it.
 *
 * The name is the wallet phone's, which made this journey first; the journey
 * is the same one.
 */
export default function TravellingDevice() {
  const holderRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  /* The travelling figure is the wide-and-landscape experience: it flies
     down a column beside the copy, which only exists when there is a column
     beside the copy. Portrait — including a 1024pt tablet held upright —
     gets the hero's own inline figure instead. Same rule the globe keeps. */
  const enabled = useMediaQuery(
    "(min-width: 1024px) and (orientation: landscape)",
  );

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder || !enabled || reduced) return;

    const hero = document.querySelector("#top");
    const manifesto = document.querySelector("#manifesto");
    if (!hero || !manifesto) return;

    let begin = 0;
    let stop = 0;
    let dx = 0;
    let dy = 0;

    const measure = () => {
      /* Read with the tween's own transform removed, or each measurement
         starts from wherever the last one left the figure. */
      const prev = holder.style.transform;
      holder.style.transform = "none";
      const box = holder.getBoundingClientRect();
      holder.style.transform = prev;

      const y = window.scrollY;
      const heroH = hero.getBoundingClientRect().height;
      const seam = manifesto.getBoundingClientRect().top + y;

      begin = heroH * BEGIN;
      /* Stops when the seam reaches the middle of the screen, which puts the
         figure's own centre on the seam — between the hero and section 01 —
         less DROP. */
      stop = seam - window.innerHeight / 2 + DROP;
      dx = window.innerWidth / 2 - (box.left + box.width / 2);
      dy = window.innerHeight / 2 - (box.top + box.height / 2);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(holder);
    measure();
    window.addEventListener("resize", measure);

    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    /* Eased on the way in so it leaves the hero gently and lands without a
       hard stop; the scroll itself is linear. */
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const draw = () => {
      const y = window.scrollY;
      const p = ease(clamp01((y - begin) / Math.max(1, stop - begin)));
      /* Past the stop the figure counter-scrolls one for one, which is what
         "stopped" means from the reader's side: it holds its place on the
         page and the page carries it away. */
      const past = Math.max(0, y - stop);
      const scale = 1 + (LANDED - 1) * p;

      holder.style.transform =
        `translate3d(${dx * p}px, ${dy * p - past}px, 0) scale(${scale})`;
    };

    draw();
    gsap.ticker.add(draw);
    ScrollTrigger.addEventListener("refresh", measure);

    return () => {
      gsap.ticker.remove(draw);
      ScrollTrigger.removeEventListener("refresh", measure);
      window.removeEventListener("resize", measure);
      ro.disconnect();
      holder.style.transform = "";
    };
  }, [enabled, reduced]);

  if (!enabled) return null;

  return (
    /* The right-hand column the hero leaves beside its copy, on the page's
       own margin. Under the navigation, which it passes beneath on its way
       off the top.

       The band is the full viewport and the figure is centred in it — its
       centre is the screen's centre at every browser height. The drawing
       fills the middle of its five-by-four box and leaves the edges empty,
       so the box may come up to the end of the headline's first line while
       the drawing itself stays well clear of it. */
    /* Under reduced motion there is no journey, so there is no reason to be
       fixed: pinned to the viewport it simply hung over every chapter down to
       the footer. Anchored to the top of the page instead, it stays where the
       journey would have started, beside the hero's copy, and leaves with
       the hero like any still picture. */
    <div
      className={`pointer-events-none right-[2%] z-30 hidden items-center beside:flex ${
        reduced ? "absolute top-0 h-[100svh]" : "fixed inset-y-0"
      }`}
    >
      <div
        ref={holderRef}
        className="pointer-events-auto relative w-[clamp(380px,40vw,680px)]"
        style={{ willChange: "transform" }}
      >
        <HeroFigure />
      </div>
    </div>
  );
}
