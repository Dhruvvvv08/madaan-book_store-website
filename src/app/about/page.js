import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import LocationSection from "@/components/LocationSection";
import NotebookLabel from "@/components/NotebookLabel";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Madaan Book Store | Local Shop in Bhogal, Jangpura",
  description:
    "Madaan Book Store is a local book and stationery shop in Shiv Market, Masjid Road, Bhogal. Read who we serve and what you can find at the shop.",
  path: "/about",
});

const link =
  "font-semibold text-ink underline decoration-sun decoration-[3px] underline-offset-4 hover:decoration-ink";

const audiences = [
  {
    title: "Students and parents",
    text: (
      <>
        Notebooks, geometry boxes and project material are on the{" "}
        <Link href="/school-supplies" className={link}>school supplies</Link>{" "}
        page, with a checklist for each stage. Textbooks and workbooks are under{" "}
        <Link href="/books" className={link}>books</Link>.
      </>
    ),
  },
  {
    title: "Offices and shopkeepers",
    text: (
      <>
        Registers, files, printer paper and desk basics are listed under{" "}
        <Link href="/office-supplies" className={link}>office supplies</Link>,
        along with a restocking routine you can copy.
      </>
    ),
  },
  {
    title: "Artists and makers",
    text: (
      <>
        Colours, brushes, drawing books and craft paper are part of our{" "}
        <Link href="/stationery#art" className={link}>art and craft range</Link>.
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        path="/about"
        heading="A book and stationery shop for the neighbourhood"
        intro="Madaan Book Store is in Shiv Market, on Masjid Road in Bhogal. It brings books, school stationery, office supplies and art materials together in one local shop."
        image="/images/craft-table.jpg"
        alt="Table with coloured paper, paint brushes, pencils and scissors"
      />

      <section className="py-20 lg:py-28">
        <div className="container-page grid items-start gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <SectionHeading title="Who the shop is for">
              Bhogal is a busy market area with homes, shops and offices close
              together. People here need different things from a stationer.
            </SectionHeading>
            <ul className="mt-8 border-l-2 border-sun">
              {audiences.map(({ title, text }) => (
                <li
                  key={title}
                  className="border-b border-rule py-6 pl-6 first:pt-0 last:border-0 last:pb-0 sm:pl-10"
                >
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <p className="mt-2 max-w-[58ch]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-ink px-6 py-14 sm:px-10">
            <NotebookLabel className="mx-auto max-w-96 -rotate-2" />
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading title="Why buy stationery in person?">
            Paper weight, pen grip and ruling are hard to judge from a photo.
            At a shop counter you can open the notebook, compare two editions of
            a textbook and leave with exactly what the list asked for.
          </SectionHeading>
        </div>
      </section>

      <LocationSection title="Where to find us" />
      <ContactSection title="Come by with your list" />
    </>
  );
}
