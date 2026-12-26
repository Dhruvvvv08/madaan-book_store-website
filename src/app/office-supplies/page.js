import CategoryPage from "@/components/CategoryPage";
import GuideTable from "@/components/GuideTable";
import SectionHeading from "@/components/SectionHeading";
import { categoryPages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const { path, metaTitle, metaDescription } = categoryPages["office-supplies"];

export const metadata = pageMetadata({
  title: metaTitle,
  description: metaDescription,
  path,
});

const restock = [
  ["Printer paper", "Weekly", "Reorder when you open the last ream"],
  ["Pens and markers", "Monthly", "Keep one unopened box in reserve"],
  ["Staples, clips and tape", "Monthly", "Note the staple size on your list"],
  ["Files and folders", "Quarterly", "Buy ahead of the April financial year"],
  ["Registers and account books", "Yearly", "Start new ones with the new financial year"],
];

export default function OfficeSuppliesPage() {
  return (
    <CategoryPage slug="office-supplies">
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading title="A simple restocking routine">
            Checking supplies on a schedule means fewer urgent trips. Adjust the
            timing to the size of your office.
          </SectionHeading>
          <div className="mt-8">
            <GuideTable
              caption="Suggested office restocking schedule"
              columns={["Item", "Check", "Tip"]}
              rows={restock}
            />
          </div>
        </div>
      </section>
    </CategoryPage>
  );
}
