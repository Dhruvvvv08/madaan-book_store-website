import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading title="Questions before you visit" />
        <div className="border-t border-rule">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5">
                <h3 className="text-lg font-semibold sm:text-xl">{question}</h3>
                <Plus
                  className="size-6 shrink-0 text-navy transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[62ch] pb-6 pr-10">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
