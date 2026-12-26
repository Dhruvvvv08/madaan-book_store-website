import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import LocationSection from "@/components/LocationSection";
import PageHeader from "@/components/PageHeader";
import { business } from "@/data/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Directions | Madaan Book Store, Jangpura",
  description:
    "Find Madaan Book Store at S-8, Shiv Market, Masjid Road, Jangpura, Bhogal, New Delhi 110014. Get directions and plan your visit to the shop.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        path="/contact"
        heading="Contact and directions"
        intro="The shop is at S-8, Shiv Market, on Masjid Road in Bhogal. Here’s how to reach us and what to bring."
      />
      <ContactSection title="Visit, call or message" />
      <LocationSection title="Getting to the shop" />
      <section className="border-y border-rule bg-mist py-14">
        <div className="container-page">
          <h2 className="text-3xl font-bold tracking-tight">Opening hours</h2>
          {business.hours ? (
            <dl className="mt-5 max-w-lg">
              {business.hours.map(({ label, opens, closes }) => (
                <div
                  key={label}
                  className="flex justify-between gap-6 border-b border-rule py-3 text-ink"
                >
                  <dt>{label}</dt>
                  <dd>
                    {opens} to {closes}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 max-w-[58ch]">
              We&rsquo;ll list our opening hours here once they&rsquo;re
              confirmed.
            </p>
          )}
        </div>
      </section>
      <FAQ />
    </>
  );
}
