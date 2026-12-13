/**
 * One ruled line of a card: the label on the left, its particulars on the
 * right, divided by a hairline. The team cards print their facts this way,
 * so the shape lives here rather than inside any one card.
 */
export function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-6 border-b border-(--line) py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
      <dt className="type-label pt-[0.2em] text-(--faint)">{label}</dt>
      <dd className="text-[0.95rem] leading-relaxed">{children}</dd>
    </div>
  );
}
