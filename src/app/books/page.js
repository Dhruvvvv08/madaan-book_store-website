import CategoryPage from "@/components/CategoryPage";
import SectionHeading from "@/components/SectionHeading";
import { categoryPages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const { path, metaTitle, metaDescription } = categoryPages.books;

export const metadata = pageMetadata({
  title: metaTitle,
  description: metaDescription,
  path,
});

const details = [
  ["Exact title and author", "Many textbooks share a subject name. The author or series tells them apart."],
  ["Publisher", "Schools under the same board can still choose different publishers."],
  ["Class and board", "For example, Class 8, CBSE. Mention the medium too, English or Hindi."],
  ["Edition or year", "Page numbers and exercises can change between editions."],
  ["ISBN, if you have it", "The 10 or 13-digit number near the barcode identifies one exact edition."],
];

export default function BooksPage() {
  return (
    <CategoryPage slug="books">
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading title="Get the right book the first time">
            Note these details before you visit, or take a photo of the old
            copy&rsquo;s cover and barcode.
          </SectionHeading>
          <dl className="rounded-2xl border border-rule bg-white px-6 sm:px-8">
            {details.map(([term, text]) => (
              <div key={term} className="border-b border-rule py-5 last:border-0">
                <dt className="font-display text-xl font-bold text-ink">{term}</dt>
                <dd className="mt-1">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </CategoryPage>
  );
}
