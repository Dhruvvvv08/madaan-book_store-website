import { testimonials } from "@/data/testimonials";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const empty = testimonials.length === 0;
  return (
    <section className={`border-y border-rule ${empty ? "py-14" : "py-20 lg:py-28"}`}>
      <div className="container-page">
        <SectionHeading title="What customers say">
          {empty
            ? "Customer reviews will appear here once we have them. We only publish real reviews, shared with the customer’s permission."
            : null}
        </SectionHeading>
        {!empty && (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(({ quote, name, source }) => (
              <li key={`${name}-${quote}`} className="rounded-2xl bg-mist p-7">
                <figure>
                  <blockquote className="text-lg text-ink">{quote}</blockquote>
                  <figcaption className="mt-5">
                    <strong className="font-semibold text-ink">{name}</strong>
                    {source && <>, {source}</>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
