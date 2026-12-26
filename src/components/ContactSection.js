import { MessageCircle, Navigation, Phone } from "lucide-react";
import { directionsUrl, phoneDisplay, phoneUrl, whatsappUrl } from "@/data/business";
import Button from "./Button";
import { Address } from "./LocationSection";

/** Shows a real link when the detail is verified, or a neutral placeholder. */
function ContactAction({ href, icon: Icon, pending, children }) {
  if (href) {
    return (
      <Button href={href} icon={Icon} className="w-full">
        {children}
      </Button>
    );
  }
  return (
    <p className="flex min-h-12 items-center justify-center gap-2.5 rounded-lg border-2 border-dashed border-ink/45 px-6 py-2.5 font-medium text-ink">
      <Icon className="size-5 shrink-0" aria-hidden="true" />
      {pending}
    </p>
  );
}

export default function ContactSection({
  title = "Need something for school, work or a project?",
}) {
  return (
    <section id="contact" className="bg-sun py-16 text-ink lg:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h2 className="max-w-[18ch] text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg">
            Call or message to check an item, or bring your list to the shop and pick out what you need in person.
          </p>
          <Address className="mt-6" />
        </div>
        <div className="flex flex-col gap-3">
          <ContactAction
            href={phoneUrl}
            icon={Phone}
            pending="Phone number coming soon"
          >
            Call {phoneDisplay}
          </ContactAction>
          <ContactAction
            href={whatsappUrl}
            icon={MessageCircle}
            pending="WhatsApp coming soon"
          >
            Message on WhatsApp
          </ContactAction>
          <Button href={directionsUrl} icon={Navigation} className="w-full">
            Get Directions
          </Button>
        </div>
      </div>
    </section>
  );
}
