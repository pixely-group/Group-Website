import Image from "next/image";

import { Row } from "@/components/about/Offices";
import { CORE_TEAM, TEAM, type Person } from "@/lib/company";

/**
 * Who leads the company and who builds with them. The founder is set as the
 * office card is set — the name in the display voice, the title in the
 * serif, and the particulars ruled off in hairlines — with the portrait
 * beside it. The core team follows as a ruled grid: a portrait, a name and
 * a title each, and nothing else, because that is all the client has said
 * about them. Every fact and every picture comes from lib/company; nothing
 * on these cards is typed here.
 */

/** A portrait, in the panel's own corner. The pictures are studio shots on
 *  a grey ground, so they are left in their own colour on either ground. */
function Portrait({
  person,
  width,
  height,
  sizes,
}: {
  person: Person;
  width: number;
  height: number;
  sizes: string;
}) {
  if (!person.photo) return null;
  return (
    <Image
      src={person.photo}
      alt={`${person.name}, ${person.role}`}
      width={width}
      height={height}
      sizes={sizes}
      className="block h-auto w-full rounded-(--radius-panel) border border-(--line) bg-(--surface)"
    />
  );
}

function LeaderCard({ person, index }: { person: Person; index: number }) {
  return (
    <article
      aria-labelledby={`person-${index}`}
      className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16"
    >
      <div className="flex flex-col">
        <span
          aria-hidden
          data-draw
          className="block h-px w-full bg-(--line-strong)"
        />
        <div data-fade>
          <p className="type-label mt-5 text-(--faint)">
            {String(index + 1).padStart(2, "0")} — Leadership
          </p>
          <h3
            id={`person-${index}`}
            className="type-display mt-10 text-[clamp(2rem,4.6vw,4.25rem)] leading-[0.94] [overflow-wrap:anywhere]"
          >
            {person.name}
            <span
              aria-hidden
              className="ml-[0.07em] inline-block size-[0.17em] bg-accent"
            />
          </h3>
          <p className="type-serif mt-4 text-[clamp(1.25rem,1.9vw,1.6rem)] text-(--muted)">
            {person.role}
          </p>
        </div>

        <dl data-fade className="mt-10 border-t border-(--line)">
          {person.founded && <Row label="Founded">{person.founded}</Row>}
          {person.background && (
            <Row label="Background">{person.background}</Row>
          )}
          {person.education && (
            <Row label="Education">
              {person.education.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Row>
          )}
        </dl>
      </div>

      {/* Above the card on a phone, beside it from lg: the face first where
          there is one column, the name first where there are two. */}
      <div data-fade className="order-first lg:order-none">
        <Portrait
          person={person}
          width={1200}
          height={900}
          sizes="(min-width: 1024px) 42vw, 100vw"
        />
      </div>
    </article>
  );
}

function MemberCard({ person }: { person: Person }) {
  return (
    <li data-fade className="flex flex-col">
      <Portrait
        person={person}
        width={880}
        height={640}
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
      />
      <p className="mt-5 text-[1.05rem] leading-snug font-medium">
        {person.name}
      </p>
      <p className="type-label mt-1.5 text-(--faint)">{person.role}</p>
    </li>
  );
}

export default function Team() {
  return (
    <div className="grid gap-24">
      <div className="grid gap-20">
        {TEAM.map((person, i) => (
          <LeaderCard key={person.name} person={person} index={i} />
        ))}
      </div>

      {CORE_TEAM.length > 0 && (
        <section aria-labelledby="core-team">
          <span
            aria-hidden
            data-draw
            className="block h-px w-full bg-(--line-strong)"
          />
          <h3
            id="core-team"
            data-fade
            className="type-label mt-5 mb-10 text-(--faint)"
          >
            {String(TEAM.length + 1).padStart(2, "0")} — Core team
          </h3>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_TEAM.map((person) => (
              <MemberCard key={person.name} person={person} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
