import SectionHeading from "./SectionHeading";

const reasons = [
  {
    title: "One stop for the whole list",
    text: "Books, school stationery, office supplies and art materials are under one roof, so a long, mixed list is still a single trip.",
  },
  {
    title: "Close to home in Bhogal",
    text: "The shop is on Masjid Road in Shiv Market, within the neighbourhood it serves. Pick things up on the way to school, work or the market.",
  },
  {
    title: "See it before you buy it",
    text: "Feel the paper, check the ruling and compare editions in person. It’s the simplest way to avoid bringing home the wrong notebook.",
  },
  {
    title: "Useful for every kind of buyer",
    text: "Students, parents, teachers, artists, shopkeepers and offices all need different things from a stationer. The range is organised around them.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading
          title="Why choose Madaan Book Store"
          className="lg:sticky lg:top-32 lg:self-start"
        >
          A local shop makes small errands easy. That&rsquo;s the point of this one.
        </SectionHeading>
        <ul className="border-l-2 border-sun">
          {reasons.map(({ title, text }) => (
            <li
              key={title}
              className="reveal border-b border-rule py-7 pl-6 first:pt-0 last:border-0 last:pb-0 sm:pl-10"
            >
              <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
              <p className="mt-2 max-w-[58ch]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
