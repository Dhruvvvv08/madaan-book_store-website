import CategoryPage from "@/components/CategoryPage";
import GuideTable from "@/components/GuideTable";
import SectionHeading from "@/components/SectionHeading";
import { categoryPages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const { path, metaTitle, metaDescription } = categoryPages.stationery;

export const metadata = pageMetadata({
  title: metaTitle,
  description: metaDescription,
  path,
});

const rulings = [
  ["Single line", "Essays, notes and most subjects", "The default when a list just says “ruled”"],
  ["Four line", "English handwriting in early classes", "Guides the height of small and capital letters"],
  ["Double line", "Hindi and early handwriting", "Two lines keep letter size even"],
  ["Square line", "Maths", "One digit per box keeps columns aligned"],
  ["Unruled", "Diagrams, drawing and rough work", "Check the paper is thick enough for your pen"],
  ["Interleaf", "Science records and practicals", "Ruled pages alternate with plain ones for diagrams"],
];

export default function StationeryPage() {
  return (
    <CategoryPage slug="stationery">
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading title="Which notebook ruling do you need?">
            Schools often specify the ruling by name. This is what each one is
            for.
          </SectionHeading>
          <div className="mt-8">
            <GuideTable
              caption="Notebook rulings and their uses"
              columns={["Ruling", "Used for", "Good to know"]}
              rows={rulings}
            />
          </div>
        </div>
      </section>
    </CategoryPage>
  );
}
