import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoryPages } from "@/data/pages";
import ContactSection from "./ContactSection";
import PageHeader from "./PageHeader";

/** Shared layout for product pages. `children` is the page’s own guide. */
export default function CategoryPage({ slug, children }) {
  const page = categoryPages[slug];
  return (
    <>
      <PageHeader {...page}>
        <ul aria-label="On this page" className="mt-7 flex flex-wrap gap-2.5">
          {page.groups.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-flex min-h-11 items-center rounded-lg bg-white px-4 font-medium text-ink ring-1 ring-inset ring-ink/25 transition hover:ring-ink"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="container-page py-8 lg:py-14">
        {page.groups.map(({ id, title, text, items }) => (
          <section
            key={id}
            id={id}
            className="grid gap-6 border-b border-rule py-12 last:border-0 lg:grid-cols-[1fr_1.4fr] lg:gap-16"
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
              <p className="mt-3 max-w-[48ch]">{text}</p>
            </div>
            <ul className="grid content-start gap-x-10 sm:grid-cols-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="border-b border-rule py-3 font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="rounded-lg bg-sun-soft px-5 py-4 text-ink">
          These lists show what each category usually includes. Stock and brands
          change, so please call or message us to check a specific item.
        </p>
      </div>

      {children}

      <nav aria-label="Related pages" className="container-page py-16 lg:py-20">
        <h2 className="text-3xl font-bold tracking-tight">Also useful</h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {page.related.map((key) => {
            const { path, label, heading } = categoryPages[key];
            return (
              <li key={key}>
                <Link
                  href={path}
                  className="group flex h-full items-center justify-between gap-6 rounded-2xl border border-rule p-6 transition-colors hover:border-ink"
                >
                  <span>
                    <span className="block font-display text-2xl font-bold text-ink">
                      {label}
                    </span>
                    <span className="mt-1 block">{heading}</span>
                  </span>
                  <ArrowRight
                    className="size-6 shrink-0 text-navy transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <ContactSection />
    </>
  );
}
