/**
 * A numbered list of checks, set as type and ruled in hairlines: the number
 * and the name on the left, what the check does in the middle, and what it
 * stops on the right. No drawing, because the words are the content here.
 * The rules and the rows reveal with the band they sit in.
 */
export type Check = {
  /** The short name, e.g. "NFC chip". */
  title: string;
  /** One sentence saying what the check is. */
  heading: string;
  body: string;
  /** What the check stops, as a short list. */
  defeats: string[];
};

export default function CheckList({ checks }: { checks: Check[] }) {
  return (
    <ol>
      {checks.map((check, i) => (
        <li key={check.title}>
          <span
            aria-hidden
            data-draw
            className="block h-px w-full bg-(--line-strong)"
          />
          <div
            data-fade
            className="grid gap-x-10 gap-y-5 py-10 lg:grid-cols-12 lg:py-12"
          >
            <p className="flex items-baseline gap-4 lg:col-span-2">
              <span className="type-mono text-[0.8rem] text-(--faint)">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="type-label text-(--fg)">{check.title}</span>
            </p>
            <h3 className="type-headline max-w-[20ch] text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.12] text-balance lg:col-span-5">
              {check.heading}
            </h3>
            <div className="lg:col-span-5">
              <p className="max-w-[52ch] text-[0.95rem] leading-relaxed text-(--muted)">
                {check.body}
              </p>
              <p className="type-label mt-6 text-(--faint)">Stops</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.85rem] text-(--fg)">
                {check.defeats.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      ))}
      <li aria-hidden>
        <span data-draw className="block h-px w-full bg-(--line-strong)" />
      </li>
    </ol>
  );
}
