import { business } from "@/data/business";

const rows = [
  ["Name", business.name],
  ["Subject", "Books & stationery"],
  ["Address", "S-8, Shiv Market, Masjid Road, Jangpura, Bhogal"],
];

/** The name label from the cover of a school notebook, filled in for the shop. */
export default function NotebookLabel({ className = "" }) {
  return (
    <div className={`rounded-md bg-white p-2 shadow-xl shadow-ink/20 ${className}`}>
      <dl className="rounded-sm border-2 border-navy px-4 pb-4 pt-2 outline outline-1 -outline-offset-6 outline-navy/40">
        {rows.map(([term, value]) => (
          <div
            key={term}
            className="flex items-baseline gap-3 border-b border-navy/30 px-1 pb-1 pt-2.5 last:border-0"
          >
            <dt className="w-16 shrink-0 text-sm text-body">{term}</dt>
            <dd className="font-display text-base font-semibold leading-snug text-ink">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
