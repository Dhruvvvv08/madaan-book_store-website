import CategoryPage from "@/components/CategoryPage";
import SectionHeading from "@/components/SectionHeading";
import { categoryPages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const { path, metaTitle, metaDescription } = categoryPages["school-supplies"];

export const metadata = pageMetadata({
  title: metaTitle,
  description: metaDescription,
  path,
});

const checklists = [
  {
    stage: "Pre-primary",
    items: ["Crayons", "Drawing book", "Glue stick", "Blunt-tip scissors", "Name labels"],
  },
  {
    stage: "Classes 1 to 5",
    items: ["Pencils, eraser, sharpener", "Four-line and square-line notebooks", "Colour pencils", "15 cm ruler", "Book covers and labels"],
  },
  {
    stage: "Classes 6 to 8",
    items: ["Blue and black pens", "Geometry box", "Single-line notebooks", "Graph book", "Sketch pens and chart paper"],
  },
  {
    stage: "Classes 9 to 12",
    items: ["Long notebooks or registers", "Practical record files", "Highlighters", "Sample papers", "Clear exam pouch"],
  },
];

export default function SchoolSuppliesPage() {
  return (
    <CategoryPage slug="school-supplies">
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading title="Back-to-school checklist">
            A starting point by stage. Tick off what you already have, and
            follow the school&rsquo;s own list wherever it differs.
          </SectionHeading>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {checklists.map(({ stage, items }) => (
              <fieldset
                key={stage}
                className="rounded-2xl border border-rule bg-white p-6"
              >
                <legend className="sr-only">{stage}</legend>
                <h3 className="text-xl font-bold">{stage}</h3>
                <ul className="mt-3">
                  {items.map((item) => (
                    <li key={item} className="border-b border-rule last:border-0">
                      <label className="flex min-h-12 cursor-pointer items-center gap-3 py-2 leading-snug text-ink has-checked:text-body has-checked:line-through">
                        <input
                          type="checkbox"
                          className="size-5 shrink-0 accent-navy"
                        />
                        {item}
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}
          </div>
        </div>
      </section>
    </CategoryPage>
  );
}
